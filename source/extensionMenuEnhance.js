import { lib, game, ui, _status } from '../../../noname.js';

/** 开关配置键（默认开启） */
export const EXTENSION_MENU_ENHANCE_KEY = 'extension_永夜之境_extension_menu_enhance';
/** 记忆上次选中的扩展 mode */
const LAST_MODE_CONFIG_KEY = 'yyzj_extmenu_last_mode';
/** 记忆左侧扩展列表滚动条位置 */
const SCROLL_TOP_CONFIG_KEY = 'yyzj_extmenu_scroll_top';
/** 本体扩展显示排序配置键 */
const SORT_CONFIG_KEY = 'extensionSort';

let initialized = false;
let attachedParts = null;
let activeController = null;

export function isExtensionMenuEnhanceEnabled() {
	return lib.config?.[EXTENSION_MENU_ENHANCE_KEY] !== false;
}

function findExtensionMenuParts() {
	const menuContainer = ui.menuContainer;
	if (!menuContainer) return null;
	const menuMain = menuContainer.querySelector('.menu.main');
	const menuContent = menuMain?.querySelector('.menu-content');
	if (!menuMain || !menuContent) return null;

	const tabs = menuMain.querySelectorAll('.menu-tab > div');
	let extTab = null;
	for (let i = 0; i < tabs.length; i++) {
		if (tabs[i].textContent?.trim() === '扩展') {
			extTab = tabs[i];
			break;
		}
	}
	const start = extTab?._link;
	const leftPane = start?.firstChild;
	const rightPane = start?.lastChild;
	if (!start || !leftPane || !rightPane) return null;

	return {
		menuContainer,
		menuContent,
		extTab,
		start,
		leftPane,
		rightPane,
	};
}

function isDraggableNode(node, leftPane) {
	return Boolean(
		node &&
		node.nodeType === 1 &&
		node.parentNode === leftPane &&
		node.mode &&
		node.mode !== 'create' &&
		node.mode !== 'get'
	);
}

/**
 * 修正本体 extensionSort 对未记录的新装扩展返回 -1 导致排到最顶端的行为：
 * 已排序扩展按 extensionSort 顺序排列，新增扩展自然排在末尾（制作扩展/获取扩展之前）。
 */
function reconcileExtensionOrder(leftPane) {
	const savedSort = lib.config?.[SORT_CONFIG_KEY];
	if (!Array.isArray(savedSort) || !savedSort.length) return;

	const sortMap = new Map(savedSort.map((mode, idx) => [mode, idx]));
	const draggable = [];
	let tailAnchor = null;

	for (let i = 0; i < leftPane.childNodes.length; i++) {
		const child = leftPane.childNodes[i];
		if (child.nodeType !== 1) continue;
		if (isDraggableNode(child, leftPane)) {
			draggable.push(child);
		} else if (!tailAnchor) {
			tailAnchor = child;
		}
	}
	if (draggable.length <= 1) return;

	const sorted = draggable.slice().sort((a, b) => {
		const idxA = sortMap.has(a.mode) ? sortMap.get(a.mode) : Number.MAX_SAFE_INTEGER;
		const idxB = sortMap.has(b.mode) ? sortMap.get(b.mode) : Number.MAX_SAFE_INTEGER;
		return idxA - idxB;
	});

	let changed = false;
	for (let i = 0; i < draggable.length; i++) {
		if (draggable[i] !== sorted[i]) {
			changed = true;
			break;
		}
	}
	if (!changed) return;

	for (let i = 0; i < sorted.length; i++) {
		leftPane.insertBefore(sorted[i], tailAnchor);
	}
}

function createMenuController(parts) {
	const { menuContainer, menuContent, start, leftPane, rightPane } = parts;

	let savedScrollTop =
		typeof lib.config?.[SCROLL_TOP_CONFIG_KEY] === 'number' && Number.isFinite(lib.config[SCROLL_TOP_CONFIG_KEY])
			? lib.config[SCROLL_TOP_CONFIG_KEY]
			: null;
	let lastSavedMode = typeof lib.config?.[LAST_MODE_CONFIG_KEY] === 'string' ? lib.config[LAST_MODE_CONFIG_KEY] : null;
	let isRestoringScroll = false;
	let restoreSeq = 0;
	let restoreTimer = null;
	let isApplyingSavedActive = false;
	let scrollSaveTimer = null;
	let dragState = null;
	let pending = null;
	let longPressTimer = null;

	const flushScrollSave = () => {
		if (scrollSaveTimer) {
			clearTimeout(scrollSaveTimer);
			scrollSaveTimer = null;
		}
		if (typeof savedScrollTop === 'number' && Number.isFinite(savedScrollTop)) {
			game.saveConfig(SCROLL_TOP_CONFIG_KEY, Math.round(savedScrollTop));
		}
	};

	const scheduleScrollSave = () => {
		if (scrollSaveTimer) {
			clearTimeout(scrollSaveTimer);
		}
		scrollSaveTimer = setTimeout(flushScrollSave, 150);
	};

	const saveExtensionSort = () => {
		const sortList = [];
		for (let i = 0; i < leftPane.childNodes.length; i++) {
			const child = leftPane.childNodes[i];
			if (isDraggableNode(child, leftPane)) {
				sortList.push(child.mode);
			}
		}
		if (Array.isArray(lib.config?.[SORT_CONFIG_KEY])) {
			for (const existing of lib.config[SORT_CONFIG_KEY]) {
				if (!sortList.includes(existing)) {
					sortList.push(existing);
				}
			}
		}
		game.saveConfig(SORT_CONFIG_KEY, sortList);
	};

	const refreshCursorState = () => {
		const enabled = isExtensionMenuEnhanceEnabled();
		for (let i = 0; i < leftPane.childNodes.length; i++) {
			const child = leftPane.childNodes[i];
			if (isDraggableNode(child, leftPane)) {
				child.style.cursor = enabled ? 'grab' : '';
			}
		}
	};

	const getPaneScaleY = () => {
		if (!leftPane.clientHeight) return 1;
		const rect = leftPane.getBoundingClientRect();
		return rect.height > 0 ? rect.height / leftPane.clientHeight : 1;
	};

	const isNodeVisibleInPane = node => {
		if (!node || !leftPane.isConnected || leftPane.clientHeight === 0) return false;
		const paneRect = leftPane.getBoundingClientRect();
		const nodeRect = node.getBoundingClientRect();
		if (paneRect.height <= 0 || nodeRect.height <= 0) return false;
		const scaleY = getPaneScaleY();
		const pad = 4 * scaleY;
		return nodeRect.top >= paneRect.top + pad && nodeRect.bottom <= paneRect.bottom - pad;
	};

	const scrollNodeToCenter = node => {
		if (!node || !leftPane.isConnected || leftPane.clientHeight === 0) return false;
		const paneRect = leftPane.getBoundingClientRect();
		const nodeRect = node.getBoundingClientRect();
		if (paneRect.height <= 0) return false;
		const scaleY = getPaneScaleY();
		const nodeTopInContent = leftPane.scrollTop + (nodeRect.top - paneRect.top) / scaleY;
		const nodeHeight = nodeRect.height / scaleY;
		const targetTop = nodeTopInContent - (leftPane.clientHeight - nodeHeight) / 2;
		const maxScroll = Math.max(0, leftPane.scrollHeight - leftPane.clientHeight);
		leftPane.scrollTop = Math.min(Math.max(0, targetTop), maxScroll);
		return true;
	};

	const cancelPendingRestore = () => {
		restoreSeq++;
		if (restoreTimer) {
			clearTimeout(restoreTimer);
			restoreTimer = null;
		}
		isRestoringScroll = false;
	};

	const restoreScrollPosition = () => {
		if (!leftPane.isConnected) return;
		cancelPendingRestore();
		const seq = restoreSeq;
		isRestoringScroll = true;

		const applyScroll = () => {
			if (seq !== restoreSeq || !leftPane.isConnected || leftPane.clientHeight === 0) return;
			const maxScroll = Math.max(0, leftPane.scrollHeight - leftPane.clientHeight);
			if (typeof savedScrollTop === 'number' && Number.isFinite(savedScrollTop)) {
				leftPane.scrollTop = Math.min(Math.max(0, savedScrollTop), maxScroll);
			}
			// 始终保证当前选中的左侧扩展按钮在视野内，避免左侧列表与右侧页面不同步
			const currentActive = leftPane.querySelector('.active');
			if (currentActive && !isNodeVisibleInPane(currentActive)) {
				if (scrollNodeToCenter(currentActive)) {
					savedScrollTop = leftPane.scrollTop;
					flushScrollSave();
				}
			}
		};

		applyScroll();
		requestAnimationFrame(() => {
			if (seq !== restoreSeq) return;
			applyScroll();
			restoreTimer = setTimeout(() => {
				restoreTimer = null;
				if (seq !== restoreSeq) return;
				applyScroll();
				requestAnimationFrame(() => {
					if (seq === restoreSeq) {
						isRestoringScroll = false;
					}
				});
			}, 60);
		});
	};

	const ensureNodeVisible = node => {
		if (!node || !leftPane.isConnected || leftPane.clientHeight === 0) return;
		if (!isNodeVisibleInPane(node)) {
			if (scrollNodeToCenter(node)) {
				savedScrollTop = leftPane.scrollTop;
				flushScrollSave();
			}
		}
	};

	const restoreLastActiveMode = () => {
		if (!lastSavedMode) return;
		let target = null;
		for (let i = 0; i < leftPane.childNodes.length; i++) {
			const child = leftPane.childNodes[i];
			if (child.nodeType === 1 && child.mode === lastSavedMode) {
				target = child;
				break;
			}
		}
		if (!target) return;

		const currentActive = leftPane.querySelector('.active');
		if (currentActive === target) return;

		isApplyingSavedActive = true;
		try {
			if (currentActive) {
				currentActive.classList.remove('active');
				currentActive.link?.remove();
			}
			target.classList.add('active');
			if (!target.link && typeof target._initLink === 'function') {
				target._initLink();
			}
			if (target.link) {
				rightPane.appendChild(target.link);
			}
		} finally {
			queueMicrotask(() => {
				isApplyingSavedActive = false;
			});
		}
	};

	const findDraggableTarget = el => {
		while (el && el !== leftPane) {
			if (el.parentNode === leftPane) {
				return isDraggableNode(el, leftPane) ? el : null;
			}
			el = el.parentNode;
		}
		return null;
	};

	const createGhost = (node, startRect, nodeRect, scaleX, scaleY) => {
		const ghost = node.cloneNode(true);
		const cs = window.getComputedStyle(node);
		ghost.className = 'yyzj-ext-drag-ghost';
		const copyProps = [
			'backgroundImage',
			'backgroundColor',
			'backgroundSize',
			'backgroundRepeat',
			'backgroundPosition',
			'color',
			'fontFamily',
			'fontSize',
			'fontWeight',
			'fontStyle',
			'letterSpacing',
			'textShadow',
			'textAlign',
			'lineHeight',
			'paddingTop',
			'paddingRight',
			'paddingBottom',
			'paddingLeft',
			'borderTop',
			'borderRight',
			'borderBottom',
			'borderLeft',
			'borderRadius',
			'whiteSpace',
			'overflow',
			'textOverflow',
			'display',
			'alignItems',
			'justifyContent',
		];
		for (let i = 0; i < copyProps.length; i++) {
			ghost.style[copyProps[i]] = cs[copyProps[i]];
		}
		const srcImgs = node.querySelectorAll('img');
		const dstImgs = ghost.querySelectorAll('img');
		for (let j = 0; j < srcImgs.length && j < dstImgs.length; j++) {
			const imgCs = window.getComputedStyle(srcImgs[j]);
			dstImgs[j].style.display = imgCs.display;
			dstImgs[j].style.maxWidth = imgCs.maxWidth;
			dstImgs[j].style.maxHeight = imgCs.maxHeight;
			dstImgs[j].style.width = imgCs.width;
			dstImgs[j].style.height = imgCs.height;
			dstImgs[j].style.margin = imgCs.margin;
		}
		ghost.style.boxSizing = 'border-box';
		ghost.style.position = 'absolute';
		ghost.style.margin = '0';
		ghost.style.left = `${(nodeRect.left - startRect.left) / scaleX}px`;
		ghost.style.top = `${(nodeRect.top - startRect.top) / scaleY}px`;
		ghost.style.width = `${nodeRect.width / scaleX}px`;
		ghost.style.height = `${nodeRect.height / scaleY}px`;
		ghost.style.zIndex = '9999';
		ghost.style.pointerEvents = 'none';
		ghost.style.opacity = '0.95';
		ghost.style.transform = 'scale(1.04)';
		ghost.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.55), 0 0 0 2px rgba(255, 215, 120, 0.9)';
		ghost.style.transition = 'none';
		return ghost;
	};

	const updateDropPosition = clientY => {
		if (!dragState) return;
		const pointerCenterY = clientY - dragState.grabOffsetY;
		let beforeNode = null;
		let tailAnchor = null;

		for (let i = 0; i < leftPane.childNodes.length; i++) {
			const child = leftPane.childNodes[i];
			if (child === dragState.node || child.nodeType !== 1) continue;
			if (!isDraggableNode(child, leftPane)) {
				if (!tailAnchor) tailAnchor = child;
				continue;
			}
			const rect = child.getBoundingClientRect();
			if (pointerCenterY < rect.top + rect.height / 2) {
				beforeNode = child;
				break;
			}
		}

		const targetRef = beforeNode || tailAnchor;
		if (dragState.node.nextSibling !== targetRef) {
			leftPane.insertBefore(dragState.node, targetRef);
			dragState.moved = true;
		}
	};

	const updateGhostAndAutoScroll = clientY => {
		if (!dragState) return;
		dragState.lastClientY = clientY;
		const startRect = start.getBoundingClientRect();
		const paneRect = leftPane.getBoundingClientRect();
		const scaleY = start.offsetHeight ? startRect.height / start.offsetHeight : 1;
		const rawTop = dragState.initialGhostTop + (clientY - dragState.startClientY) / scaleY;
		const minTop = (paneRect.top - startRect.top) / scaleY - dragState.ghostHeight * 0.25;
		const maxTop = (paneRect.bottom - startRect.top) / scaleY - dragState.ghostHeight * 0.75;
		dragState.ghost.style.top = `${Math.min(Math.max(rawTop, minTop), maxTop)}px`;

		updateDropPosition(clientY);

		const edgeSize = Math.min(54, paneRect.height * 0.2);
		if (clientY < paneRect.top + edgeSize) {
			const ratioUp = Math.min(1.8, Math.max(0.15, (paneRect.top + edgeSize - clientY) / edgeSize));
			dragState.scrollSpeed = -Math.round(4 + 14 * ratioUp);
		} else if (clientY > paneRect.bottom - edgeSize) {
			const ratioDown = Math.min(1.8, Math.max(0.15, (clientY - (paneRect.bottom - edgeSize)) / edgeSize));
			dragState.scrollSpeed = Math.round(4 + 14 * ratioDown);
		} else {
			dragState.scrollSpeed = 0;
		}
	};

	const autoScrollStep = () => {
		if (!dragState) return;
		if (dragState.scrollSpeed !== 0) {
			const prev = leftPane.scrollTop;
			leftPane.scrollTop += dragState.scrollSpeed;
			if (leftPane.scrollTop !== prev) {
				updateDropPosition(dragState.lastClientY);
			}
		}
		dragState.rafId = requestAnimationFrame(autoScrollStep);
	};

	const clearPending = () => {
		if (longPressTimer) {
			clearTimeout(longPressTimer);
			longPressTimer = null;
		}
		pending = null;
	};

	const beginDrag = (node, clientY, isTouch) => {
		if (dragState || !node || !leftPane.isConnected || !isExtensionMenuEnhanceEnabled()) return;
		const startRect = start.getBoundingClientRect();
		const nodeRect = node.getBoundingClientRect();
		const scaleX = start.offsetWidth ? startRect.width / start.offsetWidth : 1;
		const scaleY = start.offsetHeight ? startRect.height / start.offsetHeight : 1;
		const ghost = createGhost(node, startRect, nodeRect, scaleX, scaleY);
		start.appendChild(ghost);

		dragState = {
			node,
			ghost,
			isTouch,
			moved: false,
			originalNextSibling: node.nextSibling,
			startClientY: clientY,
			lastClientY: clientY,
			initialGhostTop: (nodeRect.top - startRect.top) / scaleY,
			ghostHeight: nodeRect.height / scaleY,
			grabOffsetY: clientY - (nodeRect.top + nodeRect.height / 2),
			scrollSpeed: 0,
			rafId: 0,
			prevStyles: {
				opacity: node.style.opacity,
				outline: node.style.outline,
				outlineOffset: node.style.outlineOffset,
				transition: node.style.transition,
				pointerEvents: node.style.pointerEvents,
				cursor: node.style.cursor,
			},
			prevBodyUserSelect: document.body.style.userSelect,
			prevBodyCursor: document.body.style.cursor,
		};

		node.style.transition = 'none';
		node.style.opacity = '0.28';
		node.style.outline = '2px dashed rgba(255, 215, 120, 0.85)';
		node.style.outlineOffset = '-2px';
		node.style.pointerEvents = 'none';
		document.body.style.userSelect = 'none';
		document.body.style.cursor = 'grabbing';

		if (isTouch) {
			_status.dragged = true;
		}
		dragState.rafId = requestAnimationFrame(autoScrollStep);
	};

	const finishDrag = cancel => {
		if (!dragState) return;
		const state = dragState;
		dragState = null;

		if (state.rafId) {
			cancelAnimationFrame(state.rafId);
		}
		if (state.ghost?.parentNode) {
			state.ghost.remove();
		}
		if (cancel && state.originalNextSibling !== state.node.nextSibling) {
			if (!state.originalNextSibling || state.originalNextSibling.parentNode === leftPane) {
				leftPane.insertBefore(state.node, state.originalNextSibling);
			}
		}

		state.node.style.opacity = state.prevStyles.opacity;
		state.node.style.outline = state.prevStyles.outline;
		state.node.style.outlineOffset = state.prevStyles.outlineOffset;
		state.node.style.transition = state.prevStyles.transition;
		state.node.style.pointerEvents = state.prevStyles.pointerEvents;
		state.node.style.cursor = isExtensionMenuEnhanceEnabled() ? 'grab' : '';
		document.body.style.userSelect = state.prevBodyUserSelect;
		document.body.style.cursor = state.prevBodyCursor;

		// 捕获阶段拦截拖拽松手后的合成 click，防止误切扩展或松手出界时关闭菜单
		const blockNextClick = ev => {
			ev.preventDefault();
			ev.stopPropagation();
			ev.stopImmediatePropagation();
		};
		window.addEventListener('click', blockNextClick, { capture: true, once: true });
		setTimeout(() => {
			window.removeEventListener('click', blockNextClick, true);
		}, 80);

		if (!cancel && state.moved) {
			saveExtensionSort();
		}
		if (leftPane.isConnected && leftPane.clientHeight > 0) {
			savedScrollTop = leftPane.scrollTop;
			flushScrollSave();
		}
	};

	const cleanupMouseListeners = () => {
		window.removeEventListener('mousemove', onMouseMove);
		window.removeEventListener('mouseup', onMouseUp);
		window.removeEventListener('blur', onWindowBlur);
		window.removeEventListener('keydown', onKeyDown);
	};

	const cleanupTouchListeners = () => {
		window.removeEventListener('touchmove', onTouchMove);
		window.removeEventListener('touchend', onTouchEnd);
		window.removeEventListener('touchcancel', onTouchCancel);
		window.removeEventListener('blur', onWindowBlur);
	};

	const onMouseMove = e => {
		if (dragState) {
			e.preventDefault();
			updateGhostAndAutoScroll(e.clientY);
			return;
		}
		if (!pending || pending.isTouch) return;
		if (Math.hypot(e.clientX - pending.startX, e.clientY - pending.startY) >= 6) {
			const targetNode = pending.node;
			const startY = pending.startY;
			clearPending();
			beginDrag(targetNode, startY, false);
			updateGhostAndAutoScroll(e.clientY);
		}
	};

	const onMouseUp = () => {
		cleanupMouseListeners();
		clearPending();
		if (dragState && !dragState.isTouch) {
			finishDrag(false);
		}
	};

	const onTouchMove = e => {
		if (dragState && dragState.isTouch) {
			if (e.touches.length > 0) {
				e.preventDefault();
				e.stopPropagation();
				_status.dragged = true;
				updateGhostAndAutoScroll(e.touches[0].clientY);
			}
			return;
		}
		if (!pending || !pending.isTouch || e.touches.length === 0) return;
		const touch = e.touches[0];
		pending.lastY = touch.clientY;
		if (Math.hypot(touch.clientX - pending.startX, touch.clientY - pending.startY) > 10) {
			cleanupTouchListeners();
			clearPending();
		}
	};

	const onTouchEnd = () => {
		cleanupTouchListeners();
		clearPending();
		if (dragState && dragState.isTouch) {
			_status.dragged = true;
			finishDrag(false);
		}
	};

	const onTouchCancel = () => {
		cleanupTouchListeners();
		clearPending();
		if (dragState && dragState.isTouch) {
			finishDrag(true);
		}
	};

	const onWindowBlur = () => {
		cleanupMouseListeners();
		cleanupTouchListeners();
		clearPending();
		if (dragState) {
			finishDrag(true);
		}
	};

	const onKeyDown = e => {
		if (e.key === 'Escape' && dragState) {
			e.preventDefault();
			cleanupMouseListeners();
			clearPending();
			finishDrag(true);
		}
	};

	leftPane.addEventListener('wheel', cancelPendingRestore, { passive: true });

	leftPane.addEventListener('mousedown', e => {
		cancelPendingRestore();
		if (!isExtensionMenuEnhanceEnabled()) return;
		if (e.button !== 0 || dragState) return;
		const target = findDraggableTarget(e.target);
		if (!target) return;
		pending = {
			node: target,
			startX: e.clientX,
			startY: e.clientY,
			isTouch: false,
		};
		window.addEventListener('mousemove', onMouseMove);
		window.addEventListener('mouseup', onMouseUp);
		window.addEventListener('blur', onWindowBlur);
		window.addEventListener('keydown', onKeyDown);
	});

	leftPane.addEventListener(
		'touchstart',
		e => {
			cancelPendingRestore();
			if (!isExtensionMenuEnhanceEnabled()) return;
			if (dragState || e.touches.length !== 1) return;
			const target = findDraggableTarget(e.target);
			if (!target) return;
			const touch = e.touches[0];
			pending = {
				node: target,
				startX: touch.clientX,
				startY: touch.clientY,
				lastY: touch.clientY,
				isTouch: true,
			};
			longPressTimer = setTimeout(() => {
				if (!pending || !pending.isTouch) return;
				const targetNode = pending.node;
				const currentY = pending.lastY;
				clearPending();
				beginDrag(targetNode, currentY, true);
			}, 350);
			window.addEventListener('touchmove', onTouchMove, { passive: false });
			window.addEventListener('touchend', onTouchEnd);
			window.addEventListener('touchcancel', onTouchCancel);
			window.addEventListener('blur', onWindowBlur);
		},
		{ passive: true }
	);

	leftPane.addEventListener('scroll', () => {
		if (dragState) {
			updateDropPosition(dragState.lastClientY);
		}
		if (!isRestoringScroll && leftPane.isConnected && leftPane.clientHeight > 0) {
			savedScrollTop = leftPane.scrollTop;
			scheduleScrollSave();
		}
	});

	// 监听左侧扩展项 .active 切换，保存最后选中的扩展（常驻生效）
	const activeObserver = new MutationObserver(() => {
		if (isApplyingSavedActive) return;
		const currentActive = leftPane.querySelector('.active');
		if (!currentActive || currentActive.parentNode !== leftPane || !currentActive.mode) return;
		if (currentActive.mode !== lastSavedMode) {
			lastSavedMode = currentActive.mode;
			game.saveConfig(LAST_MODE_CONFIG_KEY, lastSavedMode);
		}
		if (leftPane.isConnected && leftPane.clientHeight > 0 && !isRestoringScroll) {
			savedScrollTop = leftPane.scrollTop;
			flushScrollSave();
		}
	});
	activeObserver.observe(leftPane, {
		subtree: true,
		attributes: true,
		attributeFilter: ['class'],
	});

	// 监听菜单内容区切换标签页（切入扩展页时恢复滚动条，切出时取消拖拽并落盘）
	const contentObserver = new MutationObserver(() => {
		if (start.isConnected) {
			restoreScrollPosition();
		} else {
			cancelPendingRestore();
			if (dragState) {
				cleanupMouseListeners();
				cleanupTouchListeners();
				clearPending();
				finishDrag(true);
			}
			flushScrollSave();
		}
	});
	contentObserver.observe(menuContent, { childList: true });

	// 监听整个主菜单打开/关闭
	const containerObserver = new MutationObserver(() => {
		if (menuContainer.classList.contains('hidden')) {
			cancelPendingRestore();
			if (dragState) {
				cleanupMouseListeners();
				cleanupTouchListeners();
				clearPending();
				finishDrag(true);
			}
			flushScrollSave();
		} else if (start.isConnected) {
			restoreScrollPosition();
		}
	});
	containerObserver.observe(menuContainer, {
		attributes: true,
		attributeFilter: ['class'],
	});

	window.addEventListener('beforeunload', flushScrollSave);
	window.addEventListener('pagehide', flushScrollSave);

	// 包装 ui.click.extensionTab，外部代码跳转指定扩展时保证滚入视野
	if (typeof ui.click?.extensionTab === 'function' && !ui.click.extensionTab.__yyzjEnhanced) {
		const origExtensionTab = ui.click.extensionTab;
		const wrappedExtensionTab = function (name) {
			const res = origExtensionTab.apply(this, arguments);
			for (let i = 0; i < leftPane.childElementCount; i++) {
				if (leftPane.childNodes[i].innerHTML == name) {
					ensureNodeVisible(leftPane.childNodes[i]);
					break;
				}
			}
			return res;
		};
		wrappedExtensionTab.__yyzjEnhanced = true;
		ui.click.extensionTab = wrappedExtensionTab;
	}

	// 排序修正与上次位置记忆常驻生效；开关仅控制是否允许拖拽排序
	reconcileExtensionOrder(leftPane);
	restoreLastActiveMode();
	if (start.isConnected) {
		restoreScrollPosition();
	}
	refreshCursorState();

	return {
		onToggle(enabled) {
			if (!enabled) {
				cleanupMouseListeners();
				cleanupTouchListeners();
				clearPending();
				if (dragState) finishDrag(true);
			}
			refreshCursorState();
		},
		resetSort() {
			game.saveConfig(SORT_CONFIG_KEY, null);
			const defaultOrder = Object.keys(lib.extensionMenu || {});
			const orderMap = new Map(defaultOrder.map((mode, idx) => [mode, idx]));
			const draggable = [];
			let tailAnchor = null;
			for (let i = 0; i < leftPane.childNodes.length; i++) {
				const child = leftPane.childNodes[i];
				if (child.nodeType !== 1) continue;
				if (isDraggableNode(child, leftPane)) {
					draggable.push(child);
				} else if (!tailAnchor) {
					tailAnchor = child;
				}
			}
			draggable.sort((a, b) => {
				const idxA = orderMap.has(a.mode) ? orderMap.get(a.mode) : Number.MAX_SAFE_INTEGER;
				const idxB = orderMap.has(b.mode) ? orderMap.get(b.mode) : Number.MAX_SAFE_INTEGER;
				return idxA - idxB;
			});
			for (let i = 0; i < draggable.length; i++) {
				leftPane.insertBefore(draggable[i], tailAnchor);
			}
			const currentActive = leftPane.querySelector('.active');
			if (currentActive) {
				ensureNodeVisible(currentActive);
			}
		},
	};
}

function tryAttach() {
	const parts = findExtensionMenuParts();
	if (!parts) return false;
	if (attachedParts && attachedParts.leftPane === parts.leftPane) {
		return true;
	}
	attachedParts = parts;
	activeController = createMenuController(parts);
	return true;
}

/**
 * 实时开关「扩展列表记忆与拖拽排序」
 * @param {boolean} enabled
 */
export function applyExtensionMenuEnhance(enabled) {
	if (activeController) {
		activeController.onToggle(Boolean(enabled));
	} else if (enabled) {
		tryAttach();
	}
}

/**
 * 重置自定义扩展显示排序（立即恢复默认顺序并清除配置）
 */
export function resetExtensionMenuSort() {
	if (activeController) {
		activeController.resetSort();
	} else {
		game.saveConfig(SORT_CONFIG_KEY, null);
	}
}

/**
 * 初始化扩展列表位置记忆与拖拽排序（零本体修改）
 */
export function initExtensionMenuEnhance() {
	if (!initialized) {
		initialized = true;
		if (typeof ui.create?.menu === 'function' && !ui.create.menu.__yyzjExtEnhanceWrapped) {
			const origCreateMenu = ui.create.menu;
			const wrappedCreateMenu = function (connectMenu) {
				const res = origCreateMenu.apply(this, arguments);
				if (!connectMenu) {
					tryAttach();
				}
				return res;
			};
			wrappedCreateMenu.__yyzjExtEnhanceWrapped = true;
			ui.create.menu = wrappedCreateMenu;
		}
	}
	if (!tryAttach() && Array.isArray(lib.onfree)) {
		lib.onfree.push(() => {
			tryAttach();
		});
	}
}
