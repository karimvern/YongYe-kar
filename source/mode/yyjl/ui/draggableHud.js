/**
 * 《永夜将临》战斗 HUD 部件通用拖拽与位置记忆管理器
 * - 支持鼠标与触屏（Pointer Events）
 * - 5px 拖动阈值防误触（松手后自动拦截本次 click，不影响正常点击打开卡组/牌堆）
 * - 自动视口边界钳制，防止窗口缩放导致部件飞出屏幕
 * - 位置双备份持久化至 lib.config + localStorage
 */

export const HUD_POS_STORAGE_KEY = 'yyjl_hud_positions_v1';

export function loadHudPositions(lib) {
	let data = lib?.config?.[HUD_POS_STORAGE_KEY];
	if (!data || typeof data !== 'object') {
		try {
			const raw = localStorage.getItem(HUD_POS_STORAGE_KEY);
			if (raw) data = JSON.parse(raw);
		} catch {}
	}
	return data && typeof data === 'object' ? { ...data } : {};
}

export function saveHudPosition(lib, game, key, pos) {
	const all = loadHudPositions(lib);
	all[key] = { left: Math.round(pos.left), top: Math.round(pos.top) };
	if (lib?.config) lib.config[HUD_POS_STORAGE_KEY] = all;
	if (typeof game?.saveConfig === 'function') {
		game.saveConfig(HUD_POS_STORAGE_KEY, all);
	}
	try {
		localStorage.setItem(HUD_POS_STORAGE_KEY, JSON.stringify(all));
	} catch {}
}

export function clearHudPositions(lib, game) {
	if (lib?.config) lib.config[HUD_POS_STORAGE_KEY] = {};
	if (typeof game?.saveConfig === 'function') {
		game.saveConfig(HUD_POS_STORAGE_KEY, {});
	}
	try {
		localStorage.removeItem(HUD_POS_STORAGE_KEY);
	} catch {}
}

function clampPosition(left, top, el) {
	const vw = window.innerWidth || 1280;
	const vh = window.innerHeight || 720;
	const rect = el.getBoundingClientRect();
	const w = rect.width || 80;
	const h = rect.height || 34;
	const maxLeft = Math.max(4, vw - w - 4);
	const maxTop = Math.max(4, vh - h - 4);
	return {
		left: Math.min(maxLeft, Math.max(4, left)),
		top: Math.min(maxTop, Math.max(4, top)),
	};
}

/**
 * 计算战斗内 HUD 部件的默认位置（紧贴己方角色牌上方，右对齐堆叠：上为操作栏，下为战备栏）
 */
export function getDefaultBattleHudPosition(key, el, game) {
	const vw = window.innerWidth || 1280;
	const vh = window.innerHeight || 720;
	const rect = el?.getBoundingClientRect?.();
	const w = rect?.width || 300;
	const h = rect?.height || 42;
	const gap = 10;
	const meGap = 96;

	const supplyEl = document.querySelector('.yyjl-supply-dock');
	const supplyRect = supplyEl?.getBoundingClientRect?.();
	const supplyH = supplyRect && supplyRect.height > 10 ? supplyRect.height : key === 'hud_supply_bar' ? h : 42;

	const meEl = game?.me;
	const meRect = meEl?.getBoundingClientRect?.();
	const hasMeRect = Boolean(meRect && meRect.width > 20 && meRect.height > 20);

	const anchorRight = hasMeRect ? Math.min(vw - 12, meRect.right) : vw - 16;
	const baseTop = hasMeRect ? meRect.top - meGap : vh - 302;

	if (key === 'hud_supply_bar') {
		return {
			left: anchorRight - w,
			top: baseTop - h,
		};
	}
	if (key === 'hud_topbar_right') {
		return {
			left: anchorRight - w,
			top: baseTop - supplyH - gap - h,
		};
	}
	return null;
}

/**
 * 将已保存坐标应用到目标元素（若无保存值且提供了默认坐标回调，则应用默认坐标）
 */
export function applySavedHudPosition(el, key, lib, enabled = true, getDefaultPos = null) {
	if (!el) return;
	if (!enabled) {
		el.classList.remove('yyjl-hud-floating');
		el.style.left = '';
		el.style.top = '';
		el.style.right = '';
		el.style.bottom = '';
		return;
	}
	const saved = loadHudPositions(lib)[key];
	const targetPos =
		saved && typeof saved.left === 'number' && typeof saved.top === 'number'
			? saved
			: typeof getDefaultPos === 'function'
				? getDefaultPos(el)
				: null;
	if (targetPos && typeof targetPos.left === 'number' && typeof targetPos.top === 'number') {
		el.classList.add('yyjl-hud-floating');
		const clamped = clampPosition(targetPos.left, targetPos.top, el);
		el.style.left = `${clamped.left}px`;
		el.style.top = `${clamped.top}px`;
		el.style.right = 'auto';
		el.style.bottom = 'auto';
	} else {
		el.classList.remove('yyjl-hud-floating');
		el.style.left = '';
		el.style.top = '';
		el.style.right = '';
		el.style.bottom = '';
	}
}

/**
 * 为指定 DOM 部件绑定可拖拽能力并自动记忆位置
 * @param {HTMLElement} el
 * @param {string} key - 唯一位置键名
 * @param {Object} ctx - { lib, game, isEnabled?: () => boolean }
 */
export function makeHudDraggable(el, key, ctx = {}) {
	if (!el || el.dataset.yyjlDragBound === key) return;
	el.dataset.yyjlDragBound = key;
	el.classList.add('yyjl-draggable-hud');

	let dragging = false;
	let moved = false;
	let activePointerId = null;
	let startX = 0;
	let startY = 0;
	let originLeft = 0;
	let originTop = 0;
	let suppressClickUntil = 0;

	const isEnabled = () => (typeof ctx.isEnabled === 'function' ? ctx.isEnabled() : true);

	// 捕获阶段拦截拖拽结束瞬间的 click，防止松手误触发按钮点击
	el.addEventListener(
		'click',
		e => {
			if (Date.now() < suppressClickUntil) {
				e.preventDefault();
				e.stopPropagation();
			}
		},
		true
	);

	const onPointerMove = e => {
		if (!dragging || e.pointerId !== activePointerId) return;
		const dx = e.clientX - startX;
		const dy = e.clientY - startY;
		if (!moved && Math.hypot(dx, dy) < 6) return;

		if (!moved) {
			moved = true;
			el.classList.add('yyjl-dragging', 'yyjl-hud-floating');
			el.style.right = 'auto';
			el.style.bottom = 'auto';
			// 仅在真正进入拖动（位移 >= 6px）后才捕获指针，避免劫持子按钮的正常 click
			try {
				el.setPointerCapture(e.pointerId);
			} catch {}
		}

		const next = clampPosition(originLeft + dx, originTop + dy, el);
		el.style.left = `${next.left}px`;
		el.style.top = `${next.top}px`;
		e.preventDefault();
	};

	const endDrag = e => {
		if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
		dragging = false;
		window.removeEventListener('pointermove', onPointerMove);
		window.removeEventListener('pointerup', endDrag);
		window.removeEventListener('pointercancel', endDrag);

		if (moved) {
			try {
				if (el.hasPointerCapture?.(e.pointerId)) {
					el.releasePointerCapture(e.pointerId);
				}
			} catch {}
			el.classList.remove('yyjl-dragging');
			suppressClickUntil = Date.now() + 260;
			window.__yyjlSuppressClickUntil = suppressClickUntil;
			const rect = el.getBoundingClientRect();
			saveHudPosition(ctx.lib, ctx.game, key, { left: rect.left, top: rect.top });
		}
		moved = false;
		activePointerId = null;
	};

	el.addEventListener('pointerdown', e => {
		if (!isEnabled()) return;
		if (e.button !== undefined && e.button !== 0) return;

		const rect = el.getBoundingClientRect();
		dragging = true;
		moved = false;
		activePointerId = e.pointerId;
		startX = e.clientX;
		startY = e.clientY;
		originLeft = rect.left;
		originTop = rect.top;

		window.addEventListener('pointermove', onPointerMove);
		window.addEventListener('pointerup', endDrag);
		window.addEventListener('pointercancel', endDrag);
	});
}
