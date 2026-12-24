/**
 * 《永夜将临》战斗 HUD 部件通用拖拽与位置记忆管理器
 * - 支持鼠标与触屏（Pointer Events）
 * - 5px 拖动阈值防误触（松手后自动拦截本次 click，不影响正常点击打开卡组/牌堆）
 * - 自动视口边界钳制，防止窗口缩放导致部件飞出屏幕
 * - 位置双备份持久化至 lib.config + localStorage
 */

export const HUD_POS_STORAGE_KEY = 'yyjl_hud_positions_v1';

// 坐标语义版本：v3 起战备栏默认落位改为「紧贴己方角色牌上方」、操作栏默认落位改为「右上角菜单按钮下方」，
// 旧版（v1 长条形战备栏 / v2 堆叠在角色牌上方）坐标一律回落到新默认位置
const HUD_POS_VERSION = 3;
const LEGACY_RESET_KEYS = new Set(['hud_supply_bar', 'hud_topbar_right']);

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
	all[key] = { left: Math.round(pos.left), top: Math.round(pos.top), v: HUD_POS_VERSION };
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
 * 探测本体右上角「菜单 / 系统」按钮的底边，供操作栏默认落位避让
 * @returns {number} 菜单按钮底边（未探测到则为 0）
 */
function getTopRightMenuBottom(vw, vh) {
	const selectors = ['#system', '#system1', '#system2', '.menubutton'];
	let bottom = 0;
	for (const sel of selectors) {
		let nodes;
		try {
			nodes = document.querySelectorAll(sel);
		} catch {
			continue;
		}
		nodes.forEach(node => {
			const r = node.getBoundingClientRect?.();
			if (!r || r.width < 4 || r.height < 4) return;
			// 仅统计位于右上角区域的小部件，避免误判敌方角色牌等大块元素
			if (r.left < vw * 0.55 || r.top > vh * 0.3) return;
			bottom = Math.max(bottom, r.bottom);
		});
	}
	return bottom;
}

/**
 * 计算战斗内 HUD 部件的默认位置
 * - 战备收纳球：紧贴己方角色牌正上方（间距 6px），水平与角色牌居中对齐
 * - 顶栏右侧操作栏（图鉴 / 构筑 / 大厅）：屏幕右上角，位于本体「菜单」按钮下方并右对齐
 */
export function getDefaultBattleHudPosition(key, el, game) {
	const vw = window.innerWidth || 1280;
	const vh = window.innerHeight || 720;
	const rect = el?.getBoundingClientRect?.();
	const w = rect?.width || 52;
	const h = rect?.height || 52;

	if (key === 'hud_supply_bar') {
		const gap = 6;
		const meRect = game?.me?.getBoundingClientRect?.();
		if (meRect && meRect.width > 20 && meRect.height > 20) {
			return {
				left: meRect.left + (meRect.width - w) / 2,
				top: meRect.top - gap - h,
			};
		}
		return { left: vw - w - 16, top: Math.max(4, vh - h - 300) };
	}

	if (key === 'hud_topbar_right') {
		const right = 16;
		const gap = 12;
		const menuBottom = getTopRightMenuBottom(vw, vh);
		return {
			left: vw - w - right,
			top: Math.max(76, menuBottom + gap),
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
	const usable =
		saved &&
		typeof saved.left === 'number' &&
		typeof saved.top === 'number' &&
		(!LEGACY_RESET_KEYS.has(key) || saved.v === HUD_POS_VERSION);
	const targetPos = usable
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
 * @param {Object} ctx - { lib, game, isEnabled?: () => boolean, onPositionChange?: (el) => void }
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
		if (typeof ctx.onPositionChange === 'function') {
			try {
				ctx.onPositionChange(el);
			} catch {}
		}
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
			if (typeof ctx.onPositionChange === 'function') {
				try {
					ctx.onPositionChange(el);
				} catch {}
			}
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
