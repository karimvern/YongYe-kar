/**
 * @fileoverview 手牌拖拽排序模块（移植自《十周年UI》并优化手感）
 * - 水平在手牌区内拖动：排序手牌
 * - 向上/斜上拖动、边缘牌向外拖、或从排序中拖出手牌区：无缝接管并恢复本体拖拽出牌
 * - 修复点击牌面上方拖动时因卡牌选中上弹 20px 导致的本体误取消问题
 * - 同时兼容《十周年UI》手牌布局与无名杀本体手牌布局
 */

import { lib, game, ui, get, _status } from "../../../noname.js";

/** 扩展配置键 */
export const CARD_DRAG_CONFIG_KEY = "extension_永夜之境_card_drag_sort";

/** 触发拖拽判定的最小移动距离（px） */
const DRAG_THRESHOLD = 8;
/** 排序模式下向上脱离的位移阈值（px） */
const ESCAPE_UP_THRESHOLD = 36;
/** 斜向上方直接判定为拖拽出牌的最小坡度（absDy / absDx，约 17°） */
const UPWARD_DRAG_SLOPE = 0.3;
/** 手牌左右外扩缓冲，超出即视为拖出手牌区 */
const HAND_SIDE_ESCAPE_MARGIN = 16;
/** 选中上弹防误取消保护带的上方高度（px） */
const BOUNCE_GUARD_TOP_MARGIN = 40;
/** 选中上弹防误取消保护带的侧边宽度（px） */
const BOUNCE_GUARD_SIDE_MARGIN = 24;

const DRAG_MODE = { NONE: null, SORT: "sort", ESCAPED: "escaped" };

const isMobile = /(iPhone|iPod|Android|ios|iPad|Mobile)/i.test(navigator.userAgent);
const hasPointer = "PointerEvent" in window;
const evts = hasPointer
	? ["pointerdown", "pointermove", "pointerup"]
	: isMobile
		? ["touchstart", "touchmove", "touchend"]
		: ["mousedown", "mousemove", "mouseup"];
const cancelEvt = hasPointer ? "pointercancel" : isMobile ? "touchcancel" : null;

const state = {
	dragMode: DRAG_MODE.NONE,
	sourceNode: null,
	movedNode: null,
	startX: 0,
	startY: 0,
	startPageX: 0,
	startPageY: 0,
	currentTx: 0,
	initialTransform: { x: 0, y: 0, scale: 1 },
	originalPointerEvents: null,
	savedWaitingForDrag: null,
	wasSelectedBeforeStart: false,
	canNativeDrag: false,
	isLeftmost: false,
	isRightmost: false,
	cardRect: null,
	handTop: 0,
	cardsLeft: 0,
	cardsRight: 0,
	guardingBounce: false,
	nativeHandoffDone: false,
};

let initTimer = null;
let boundTarget = null;

const raf = fn => new Promise(r => requestAnimationFrame(() => r(fn())));
const getPoint = e => (hasPointer ? e : (e.touches?.[0] ?? e.changedTouches?.[0] ?? e));
const getCard = t => t?.closest?.(".card") ?? null;
const isDecadeHandLayout = () => typeof window.decadeUI?.layout?.updateHand === "function";

/**
 * 当前是否开启卡牌拖拽
 * @returns {boolean}
 */
export function isCardDragSortEnabled() {
	return lib.config[CARD_DRAG_CONFIG_KEY] !== false;
}

/**
 * 停用十周年UI自带的手牌拖拽监听，避免与本模块重复响应或开关冲突
 */
const suppressDecadeUICardDrag = () => {
	window.decadeUI?.destroyCardDragSwap?.();
};

/**
 * 检查手牌容器是否处于横向滚动模式
 * @returns {boolean}
 */
const isScrollable = () => {
	const container = ui?.handcards1Container;
	if (!container) return false;
	return container.classList.contains("scrollh") || getComputedStyle(container).overflowX === "scroll";
};

/**
 * 判断当前是否处于“多选卡牌”交互中（如弃牌阶段 0/2、制衡/仁德等技能多选牌）。
 * 此时水平滑过手牌是本体自带的“划横线快捷多选牌”手势，手牌拖拽排序自动让行。
 * @returns {boolean}
 */
const isMultiCardSelecting = () => {
	if (!lib.config.enable_drag) return false;
	if (!ui.arena?.classList.contains("selecting")) return false;
	const evt = _status.event;
	if (!evt?.isMine?.()) return false;
	try {
		if (evt.filterCard && evt.selectCard !== undefined) {
			const range = get.select(evt.selectCard);
			if (Array.isArray(range) && range[1] > 1) return true;
		}
		if (evt.skill) {
			const info = get.info(evt.skill);
			if (info?.selectCard !== undefined) {
				const range = get.select(info.selectCard);
				if (Array.isArray(range) && range[1] > 1) return true;
			}
		}
	} catch {}
	return false;
};

/**
 * 判断该卡牌当前是否允许触发本体拖拽出牌
 * @param {HTMLElement} card
 * @returns {boolean}
 */
const canCardTriggerNativeDrag = card => {
	if (!lib.config.enable_drag) return false;
	if (!ui.arena?.classList.contains("selecting")) return false;
	if (!_status.event?.isMine?.()) return false;
	if (card.classList.contains("noclick")) return false;
	return card.classList.contains("selectable") || card.classList.contains("selected");
};

/**
 * 刷新手牌布局（兼容十周年UI与本体UI）
 */
const updateHandLayout = () => {
	if (isDecadeHandLayout()) {
		window.decadeUI.layout.updateHand();
	} else if (typeof ui?.updatehl === "function") {
		ui.updatehl();
	}
};

/**
 * 同步读取元素当前变换矩阵（零延迟，避免 rAF 期间漏掉初始移动）
 * @param {HTMLElement} el
 * @returns {{x: number, y: number, scale: number}}
 */
const getTransformSync = el => {
	try {
		const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
		return { x: m.m41, y: m.m42, scale: m.m11 };
	} catch {
		return { x: 0, y: 0, scale: 1 };
	}
};

/**
 * 计算当前手牌实际占用的屏幕边界及目标牌是否位于最左/最右端
 * @param {HTMLElement} card
 */
const measureHandGeometry = card => {
	const cardRect = card.getBoundingClientRect();
	const container = ui.handcards1;
	const cards = container
		? Array.from(container.childNodes).filter(c => c.nodeType === 1 && !c.classList.contains("removing"))
		: [card];

	let cardsLeft = cardRect.left;
	let cardsRight = cardRect.right;
	let handTop = cardRect.top;

	for (const c of cards) {
		const r = c === card ? cardRect : c.getBoundingClientRect();
		if (r.width === 0 && r.height === 0) continue;
		if (r.left < cardsLeft) cardsLeft = r.left;
		if (r.right > cardsRight) cardsRight = r.right;
		if (r.top < handTop) handTop = r.top;
	}

	const idx = cards.indexOf(card);
	return {
		cardRect,
		handTop,
		cardsLeft,
		cardsRight,
		isLeftmost: idx === 0,
		isRightmost: idx === cards.length - 1,
	};
};

/**
 * 判断光标是否已离开卡牌初始边界
 * @param {number} clientX
 * @param {number} clientY
 * @returns {boolean}
 */
const isOutsideCardRect = (clientX, clientY) => {
	const r = state.cardRect;
	if (!r) return true;
	return clientY < r.top || clientX < r.left || clientX > r.right || clientY > r.bottom;
};

/**
 * 判断光标是否已远离卡牌上弹保护带（脱离后恢复 pointerEvents，允许拖回原牌取消）
 * @param {number} clientX
 * @param {number} clientY
 * @returns {boolean}
 */
const isClearOfBounceZone = (clientX, clientY) => {
	const r = state.cardRect;
	if (!r) return true;
	return (
		clientY < r.top - BOUNCE_GUARD_TOP_MARGIN ||
		clientX < r.left - BOUNCE_GUARD_SIDE_MARGIN ||
		clientX > r.right + BOUNCE_GUARD_SIDE_MARGIN ||
		clientY > r.bottom + BOUNCE_GUARD_SIDE_MARGIN
	);
};

/**
 * 清除本体残留的拖拽指示线画布
 */
const clearDragCanvas = () => {
	if (ui.canvas && ui.arena) {
		ui.canvas.width = ui.arena.offsetWidth;
		ui.canvas.height = ui.arena.offsetHeight;
	}
};

/**
 * 设置卡牌变换（十周年UI平滑交换用）
 * @param {HTMLElement} card
 * @param {number} tx
 * @param {number} ty
 * @param {number} scale
 */
const setTransform = async (card, tx, ty, scale = card?.scale ?? 1) => {
	if (!card || !Number.isFinite(tx) || !Number.isFinite(ty)) return;
	await raf(() => {
		card.tx = tx;
		card.ty = ty;
		card.style.transform = card._transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
	});
};

/**
 * 恢复并无缝交接给本体拖拽出牌（同时兼容 PC 鼠标与触屏）
 * @param {HTMLElement} card
 * @param {Event} pointerEvt
 * @param {number} clientX
 * @param {number} clientY
 */
const handoffToNativeDrag = (card, pointerEvt, clientX, clientY) => {
	if (!canCardTriggerNativeDrag(card)) return false;

	// 若尚未选中，主动触发一次选中（支持从排序中途无缝切回出牌）
	if (!card.classList.contains("selected")) {
		_status.clicked = false;
		ui.click.card.call(card);
	}
	if (!card.classList.contains("selected")) return false;

	const outside = isOutsideCardRect(clientX, clientY);

	// 离开原牌面后，短暂关闭该牌 pointerEvents，防止选中上弹 20px 撞到光标触发本体误取消
	if (outside) {
		card.style.pointerEvents = "none";
		state.guardingBounce = true;
	}

	const originPos = {
		clientX: state.startX,
		clientY: state.startY,
		pageX: state.startPageX,
		pageY: state.startPageY,
	};

	_status.mousedragging = originPos;
	_status.mousedragorigin = card;
	_status.mouseleft = outside;
	_status.selectionfull = false;
	_status.multitarget = false;
	_status.dragstatuschanged = null;
	_status.lastmouseutc = get.utc();
	ui.arena.classList.add("dragging");
	delete card._waitingfordrag;

	if (outside) {
		game.check();
		for (let i = 0; i < ui.selected.cards.length; i++) {
			ui.selected.cards[i].updateTransform(true);
		}
	}

	state.nativeHandoffDone = true;

	// PC 端立即同步绘制一次指示线与目标判定，消除首帧延迟
	if (pointerEvt && !pointerEvt.touches && pointerEvt.pointerType !== "touch" && typeof ui.click?.windowmousemove === "function") {
		ui.click.windowmousemove(pointerEvt);
	}

	return true;
};

/**
 * 从当前状态切换到脱离模式（交由本体拖拽出牌）
 * @param {HTMLElement} card
 * @param {Event} e
 * @param {number} clientX
 * @param {number} clientY
 * @param {boolean} fromSort - 是否从排序模式中途脱离
 */
const escapeToNativeDrag = (card, e, clientX, clientY, fromSort) => {
	if (fromSort) {
		Object.assign(card.style, {
			transition: "",
			opacity: "1",
			zIndex: "",
			pointerEvents: state.originalPointerEvents ?? "",
		});
		if (!state.movedNode) {
			card.style.transform = `translate(${state.initialTransform.x}px, ${state.initialTransform.y}px) scale(${state.initialTransform.scale})`;
		}
		updateHandLayout();
	}

	state.dragMode = DRAG_MODE.ESCAPED;
	_status.dragged = null;

	const handedOff = handoffToNativeDrag(card, e, clientX, clientY);
	if (!handedOff) {
		if (state.savedWaitingForDrag) card._waitingfordrag = state.savedWaitingForDrag;
		cleanup(true);
		return;
	}

	// 若此时光标已完全离开上弹保护带，无需再保驾，立即恢复 pointerEvents 并收尾
	if (state.guardingBounce && isClearOfBounceZone(clientX, clientY)) {
		card.style.pointerEvents = state.originalPointerEvents ?? "";
		state.guardingBounce = false;
		cleanup(true);
	}
};

/**
 * 清理拖拽状态
 * @param {boolean} [skipLayout=false]
 */
const cleanup = (skipLayout = false) => {
	const card = state.sourceNode;
	const mode = state.dragMode;

	document.removeEventListener(evts[1], onMove);
	document.removeEventListener(evts[2], onEnd);
	if (cancelEvt) document.removeEventListener(cancelEvt, onEnd);
	window.removeEventListener("blur", onEnd);

	if (card) {
		if (mode === DRAG_MODE.SORT) {
			if (!state.movedNode) {
				card.style.transform = `translate(${state.initialTransform.x}px, ${state.initialTransform.y}px) scale(${state.initialTransform.scale})`;
			}
			Object.assign(card.style, {
				transition: "",
				pointerEvents: state.originalPointerEvents ?? "",
				opacity: "1",
				zIndex: "",
			});
		} else if (state.guardingBounce) {
			card.style.pointerEvents = state.originalPointerEvents ?? "";
		}
	}

	Object.assign(state, {
		sourceNode: null,
		movedNode: null,
		dragMode: DRAG_MODE.NONE,
		savedWaitingForDrag: null,
		cardRect: null,
		guardingBounce: false,
		nativeHandoffDone: false,
	});

	if (!skipLayout && mode === DRAG_MODE.SORT) {
		raf(updateHandLayout);
	}
	if (mode === DRAG_MODE.SORT) {
		_status.dragged = null;
	}
};

/**
 * 拖拽开始处理（捕获阶段委托在 document，按实时 ui.handcards1Container 过滤，
 * 兼容无名杀换人、十周年UI接管及永夜将临无刷新切战重建手牌容器）
 * @param {Event} e
 */
const onStart = e => {
	const handContainer = ui?.handcards1Container;
	if (!handContainer || !handContainer.contains(e.target)) return;
	suppressDecadeUICardDrag();
	if (!isCardDragSortEnabled()) return;
	if (isMultiCardSelecting()) return;
	if (game.me?.hasSkillTag("noSortCard")) return;
	if (e.button === 2) return;
	if (isScrollable()) return;
	if (state.sourceNode) cleanup(true);

	const card = getCard(e.target);
	if (!card || !ui?.handcards1 || card.parentNode !== ui.handcards1) return;

	const { clientX, clientY, pageX, pageY } = getPoint(e);
	const t = getTransformSync(card);
	const geom = measureHandGeometry(card);

	Object.assign(state, {
		sourceNode: card,
		movedNode: null,
		startX: clientX,
		startY: clientY,
		startPageX: pageX ?? clientX,
		startPageY: pageY ?? clientY,
		currentTx: t.x,
		initialTransform: { x: t.x, y: t.y, scale: t.scale },
		dragMode: DRAG_MODE.NONE,
		originalPointerEvents: card.style.pointerEvents || "",
		savedWaitingForDrag: lib.config.enable_drag ? card._waitingfordrag || { clientX, clientY } : null,
		wasSelectedBeforeStart: card.classList.contains("selected"),
		canNativeDrag: canCardTriggerNativeDrag(card),
		cardRect: geom.cardRect,
		handTop: geom.handTop,
		cardsLeft: geom.cardsLeft,
		cardsRight: geom.cardsRight,
		isLeftmost: geom.isLeftmost,
		isRightmost: geom.isRightmost,
		guardingBounce: false,
		nativeHandoffDone: false,
	});

	card.scale = t.scale;

	document.addEventListener(evts[1], onMove, { passive: false });
	document.addEventListener(evts[2], onEnd, { passive: false });
	if (cancelEvt) document.addEventListener(cancelEvt, onEnd, { passive: false });
	window.addEventListener("blur", onEnd, { once: true });
};

/**
 * 拖拽移动处理
 * @param {Event} e
 */
const onMove = async e => {
	const card = state.sourceNode;
	if (!card || !card.isConnected) return cleanup(true);
	if (isScrollable()) return cleanup();

	const { clientX, clientY } = getPoint(e);

	// 已交接给本体拖拽出牌：仅维护上弹保护带，离开牌面后立刻放手
	if (state.dragMode === DRAG_MODE.ESCAPED) {
		if (!state.guardingBounce) {
			if (isOutsideCardRect(clientX, clientY)) {
				card.style.pointerEvents = "none";
				state.guardingBounce = true;
				if (_status.mousedragorigin === card && _status.mousedragging && !_status.mouseleft) {
					_status.mouseleft = true;
					game.check();
					for (let i = 0; i < ui.selected.cards.length; i++) {
						ui.selected.cards[i].updateTransform(true);
					}
				}
			}
		} else if (isClearOfBounceZone(clientX, clientY)) {
			card.style.pointerEvents = state.originalPointerEvents ?? "";
			state.guardingBounce = false;
			cleanup(true);
		}
		return;
	}

	const dx = clientX - state.startX;
	const dy = clientY - state.startY;
	const absDx = Math.abs(dx);
	const absDy = Math.abs(dy);

	if (!state.dragMode) {
		// 若点击在卡牌上缘或最左/最右牌外缘，尚未走满阈值就已离开牌面，立即保护并交接本体，防止上弹 20px 导致误取消
		if (
			state.canNativeDrag &&
			state.cardRect &&
			(clientY < state.cardRect.top ||
				(state.isLeftmost && clientX < state.cardRect.left) ||
				(state.isRightmost && clientX > state.cardRect.right))
		) {
			escapeToNativeDrag(card, e, clientX, clientY, false);
			return;
		}

		if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;

		// 可出牌时，优先识别“拖向战场目标”意图，避免抢占本体拖拽
		if (state.canNativeDrag) {
			const isUpwardIntent = dy < 0 && absDy >= absDx * UPWARD_DRAG_SLOPE;
			const exitedHandStrip =
				clientY < state.handTop ||
				clientX < state.cardsLeft - HAND_SIDE_ESCAPE_MARGIN ||
				clientX > state.cardsRight + HAND_SIDE_ESCAPE_MARGIN;
			const edgeCardOutward = (state.isRightmost && dx > 0) || (state.isLeftmost && dx < 0);

			if (isUpwardIntent || exitedHandStrip || edgeCardOutward) {
				escapeToNativeDrag(card, e, clientX, clientY, false);
				return;
			}
		}

		// 进入水平手牌排序模式
		state.dragMode = DRAG_MODE.SORT;
		_status.dragged = true;
		e.preventDefault();
		e.stopPropagation();

		_status.mousedragging = null;
		_status.mousedragorigin = null;
		_status.mouseleft = false;
		ui.arena?.classList.remove("dragging");
		clearDragCanvas();
		delete card._waitingfordrag;

		Object.assign(card.style, { pointerEvents: "none", transition: "none", opacity: "0.5", zIndex: "99" });
	}

	if (state.dragMode === DRAG_MODE.SORT) {
		// 排序中途若拖出手牌区（上/左/右），自动无缝切换回本体拖拽出牌
		if (state.canNativeDrag) {
			const escapedOut =
				clientY < state.handTop - 4 ||
				dy < -ESCAPE_UP_THRESHOLD ||
				clientX < state.cardsLeft - HAND_SIDE_ESCAPE_MARGIN ||
				clientX > state.cardsRight + HAND_SIDE_ESCAPE_MARGIN;

			if (escapedOut) {
				escapeToNativeDrag(card, e, clientX, clientY, true);
				return;
			}
		}

		e.preventDefault();
		e.stopPropagation();

		const zoom = game?.documentZoom ?? 1;
		state.currentTx = state.initialTransform.x + dx / zoom;
		card.style.transform = `translate(${state.currentTx}px, ${state.initialTransform.y}px) scale(${card.scale})`;

		const target = getCard(document.elementFromPoint(clientX, clientY));
		if (target && target !== card && target.parentNode === ui.handcards1 && state.movedNode !== target) {
			state.movedNode = target;
			await swapCards(card, target);
		}
	}
};

/**
 * 交换两张卡牌位置
 * @param {HTMLElement} src
 * @param {HTMLElement} tgt
 */
const swapCards = async (src, tgt) => {
	const container = ui.handcards1;
	if (!container) return;
	const children = Array.from(container.childNodes);
	const srcIdx = children.indexOf(src);
	const tgtIdx = children.indexOf(tgt);
	if (srcIdx === -1 || tgtIdx === -1) return;

	const moveLeft = srcIdx > tgtIdx;
	container.insertBefore(src, moveLeft ? tgt : tgt.nextSibling);

	if (isDecadeHandLayout()) {
		const scale = window.decadeUI?.boundsCaches?.hand?.cardScale ?? 1;
		const srcTx = Number.isFinite(src.tx) ? src.tx : state.initialTransform.x;
		await setTransform(src, tgt.tx, state.initialTransform.y, scale);
		await setTransform(tgt, srcTx, tgt.ty, scale);

		const [start, end] = moveLeft ? [tgtIdx + 1, srcIdx] : [srcIdx, tgtIdx - 1];
		const updated = Array.from(container.childNodes);

		await Promise.all(
			updated.slice(start, end + 1).map(async c => {
				if (!c || c === src || c.tx === undefined) return;
				const neighbor = children[children.indexOf(c) + (moveLeft ? -1 : 1)];
				if (neighbor) await setTransform(c, neighbor.tx, c.ty, scale);
			})
		);

		raf(updateHandLayout);
	} else {
		if (typeof ui?.updatehl === "function") {
			ui.updatehl();
		}
		if (state.sourceNode === src && state.dragMode === DRAG_MODE.SORT) {
			src.style.transform = `translate(${state.currentTx}px, ${state.initialTransform.y}px) scale(${src.scale})`;
		}
	}
};

/**
 * 拖拽结束处理
 * @param {Event} e
 */
const onEnd = e => {
	if (state.dragMode === DRAG_MODE.SORT) {
		e?.preventDefault?.();
		e?.stopPropagation?.();
		e?.stopImmediatePropagation?.();
		_status.mousedragging = null;
		_status.mousedragorigin = null;
		_status.mouseleft = false;
		_status.clicked = true;
		ui.arena?.classList.remove("dragging");
		clearDragCanvas();
		if (state.sourceNode) {
			delete state.sourceNode._waitingfordrag;
			if (!state.wasSelectedBeforeStart && state.sourceNode.classList.contains("selected")) {
				state.sourceNode.classList.remove("selected");
				const idx = ui.selected.cards.indexOf(state.sourceNode);
				if (idx > -1) ui.selected.cards.splice(idx, 1);
				game.uncheck();
				game.check();
			}
		}
		cleanup(false);
		return;
	}

	cleanup(true);
};

/**
 * 绑定监听（捕获阶段委托在 document，避免无刷新模式重建 ui.handcards1Container 后监听失效）
 */
const bindContainer = () => {
	if (initTimer) {
		clearTimeout(initTimer);
		initTimer = null;
	}
	suppressDecadeUICardDrag();

	if (boundTarget === document) return;
	if (boundTarget) {
		boundTarget.removeEventListener(evts[0], onStart, true);
	}
	document.removeEventListener(evts[0], onStart, true);
	document.addEventListener(evts[0], onStart, { passive: false, capture: true });
	boundTarget = document;
};

/**
 * 销毁拖拽排序状态
 */
export function destroyCardDragSort() {
	if (initTimer) {
		clearTimeout(initTimer);
		initTimer = null;
	}
	cleanup(true);
	suppressDecadeUICardDrag();
}

/**
 * 按开关应用手牌拖拽排序
 * @param {boolean} enabled
 */
export function applyCardDragSort(enabled) {
	suppressDecadeUICardDrag();
	if (!enabled) {
		destroyCardDragSort();
		// 保持捕获阶段拦截器以防原版十周年UI延迟挂载后绕过开关
		if (window.decadeUI?.destroyCardDragSwap) {
			bindContainer();
		} else if (boundTarget) {
			boundTarget.removeEventListener(evts[0], onStart, true);
			boundTarget = null;
		}
		return;
	}
	bindContainer();
}

/**
 * 初始化手牌拖拽排序（在 arenaReady 中调用）
 */
export function initCardDragSort() {
	applyCardDragSort(isCardDragSortEnabled());
}
