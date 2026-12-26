/**
 * 《永夜将临》v2 战斗内精简无名杀风格 HUD：
 * 1. 可拖拽记忆位置的「随身战备道具栏」（己方出牌阶段点击即可无阻塞发动，严格走原生 chooseToUse 协程）
 * 2. 精英/Boss 简洁词条徽章（重甲 / 棘甲 / 迅捷 / 骁勇），移除明牌意图与尖塔状态标记
 */

import { makeHudDraggable, applySavedHudPosition, getDefaultBattleHudPosition } from './draggableHud.js';
import { YYJL_ENEMY_AFFIXES, getBattleBountyDef } from '../data/enemies.js';
import { YYJL_SUPPLIES } from '../data/supplies.js';
import { getWeatherDef, getChargeSkillDef } from '../data/curses.js';
import { getFallbackAliveSquadIndex, discardSupplyFromRun } from '../core/runState.js';
import { hideYyjlPopover, installYyjlGlossaryEvents, escapeHtml } from './glossary.js';
import { showMinimalTooltip, hideMinimalTooltip } from './eventView.js';
import { getSemanticIconSpec } from './semanticIcons.js';
import { YyjlSfx } from '../core/uiSfx.js';

// 单色线性 SVG 图标库（与顶部通用状态栏 .yyjl-topbar 完全同源，零 Emoji）
const SUPPLY_BAR_ICON_SVG = `<svg class="yyjl-supply-label-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
</svg>`;

// 圆形收纳球图标（与战备栏标签同源）与面板收起箭头
const ORB_ICON_SVG = SUPPLY_BAR_ICON_SVG.replace('class="yyjl-supply-label-icon"', 'class="yyjl-orb-icon"');

const COLLAPSE_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<path d="M6 9l6 6 6-6" />
</svg>`;

const SUPPLY_ITEM_ICONS = {
	supply_heal_dew: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 20.2L4.6 13.1a4.6 4.6 0 0 1 6.5-6.5L12 7.5l.9-.9a4.6 4.6 0 0 1 6.5 6.5L12 20.2z" />
	</svg>`,
	supply_iron_aegis: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 3l7 3v5.4c0 4.5-3 7.9-7 9.6-4-1.7-7-5.1-7-9.6V6l7-3z" />
	</svg>`,
	supply_tactic_scroll: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4z" />
		<line x1="9" y1="8.5" x2="15" y2="8.5" />
		<line x1="9" y1="12.5" x2="15" y2="12.5" />
	</svg>`,
	supply_crossbow_box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M19.5 4.5L10 14M19.5 4.5L15 5l-7.5 7.5M19.5 4.5L19 9l-7.5 7.5" />
		<path d="M6.5 11.5l6 6M7.5 16.5L4.5 19.5" />
	</svg>`,
	supply_meteor_flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 3.5c3.5 3.6 6 6.7 6 10.2a6 6 0 1 1-12 0c0-2.4 1.1-4.6 3-6.7.2 1.6 1 2.7 2.2 3.2C10.8 7.8 11.2 5.4 12 3.5z" />
	</svg>`,
	supply_thunder_seal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="13 2.5 5.5 13 11.5 13 10.5 21.5 18.5 11 12.5 11 13 2.5" />
	</svg>`,
	supply_purify_light: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="12 3 14.4 9.6 21 12 14.4 14.4 12 21 9.6 14.4 3 12 9.6 9.6" />
	</svg>`,
	supply_break_wedge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 3v18M6.5 8.5L12 3l5.5 5.5M8 14h8" />
	</svg>`,
};

const WEATHER_ICON_SVG = `<svg class="yyjl-weather-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<circle cx="12" cy="12" r="7.5" />
	<path d="M12 4.5v15M4.5 12h15" />
</svg>`;

const BOUNTY_ICON_SVG = `<svg class="yyjl-weather-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<polygon points="12 3.5 14.7 9 20.8 9.8 16.4 14.1 17.4 20.2 12 17.3 6.6 20.2 7.6 14.1 3.2 9.8 9.3 9 12 3.5" />
</svg>`;

const SUPPLY_DEFAULT_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<polygon points="12 3 20 12 12 21 4 12" />
	<polygon points="12 8 15.5 12 12 16 8.5 12" />
</svg>`;

// 小队接力「换阵」图标（双向换位箭头）
const SWAP_ICON_SVG = `<svg class="yyjl-squad-swap-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<path d="M4.5 8.5h14M15 5l3.5 3.5L15 12" />
	<path d="M19.5 15.5h-14M9 12l-3.5 3.5L9 19" />
</svg>`;

const SWAP_CONFIRM_WINDOW_MS = 3000;
const DISCARD_CONFIRM_WINDOW_MS = 3000;

function guardBadgePropagation(el) {
	if (!el) return;
	el.addEventListener('mousedown', e => e.stopPropagation());
	el.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
	el.addEventListener('touchend', e => e.stopPropagation());
}

export class YyjlBattleHud {
	constructor(lib, game, ui, _status) {
		this.lib = lib;
		this.game = game;
		this.ui = ui;
		this._status = _status;
		this.supplyDock = null;
		this.supplyOrb = null;
		this.supplyPanel = null;
		this.orbCountEl = null;
		this.orbDotEl = null;
		this.supplyExpanded = false;
		this.toastEl = null;
		this._toastTimer = null;
		this._swapArmedUntil = 0;
		this._mode = 'battle';
		this._onShopSupplyDiscard = null;
		this._discardArmedSlot = -1;
		this._discardArmedUntil = 0;
		this._discardArmTimer = null;
	}

	isVisible() {
		return Boolean(this.supplyDock && this.supplyDock.style.display !== 'none');
	}

	_clearDiscardArm() {
		this._discardArmedSlot = -1;
		this._discardArmedUntil = 0;
		if (this._discardArmTimer) {
			clearTimeout(this._discardArmTimer);
			this._discardArmTimer = null;
		}
		this.supplyPanel?.querySelectorAll('.yyjl-supply-slot.is-armed-discard').forEach(btn => {
			btn.classList.remove('is-armed-discard');
			const tagEl = btn.querySelector('.yyjl-supply-discard-tag');
			if (tagEl) tagEl.textContent = '丢弃';
		});
	}

	_getDefaultShopPosition(el) {
		const vw = window.innerWidth || 1280;
		const vh = window.innerHeight || 720;
		const rect = el?.getBoundingClientRect?.();
		const w = rect?.width || 52;
		const h = rect?.height || 52;
		return {
			left: vw - w - 24,
			top: vh - h - 24,
		};
	}

	_ensureDock() {
		if (this.supplyDock) return;
		const dock = document.createElement('div');
		dock.className = 'yyjl-supply-dock';
		dock.style.display = 'none';
		dock.innerHTML = `
			<button type="button" class="yyjl-supply-orb" data-sfx="tick" aria-expanded="false" aria-label="战备道具栏">
				${ORB_ICON_SVG}
				<span class="yyjl-orb-count">0/0</span>
				<span class="yyjl-orb-weather-dot is-hidden" aria-hidden="true"></span>
			</button>
			<div class="yyjl-supply-panel" role="group" aria-label="随身战备道具栏"></div>
		`;
		document.body.appendChild(dock);

		this.supplyDock = dock;
		this.supplyOrb = dock.querySelector('.yyjl-supply-orb');
		this.supplyPanel = dock.querySelector('.yyjl-supply-panel');
		this.orbCountEl = dock.querySelector('.yyjl-orb-count');
		this.orbDotEl = dock.querySelector('.yyjl-orb-weather-dot');

		// 点击收纳球展开 / 收起
		this.supplyOrb.addEventListener('click', () => this.setSupplyExpanded(!this.supplyExpanded));

		// 面板内收起按钮（事件委托，renderSupplies 重绘后依然有效）
		this.supplyPanel.addEventListener('click', e => {
			if (e.target?.closest?.('.yyjl-supply-collapse')) {
				e.stopPropagation();
				this.setSupplyExpanded(false);
			}
		});

		// 点击面板外或按 Esc 自动收起
		document.addEventListener(
			'pointerdown',
			e => {
				if (!this.supplyExpanded) return;
				if (this.supplyDock?.contains(e.target)) return;
				this.setSupplyExpanded(false);
			},
			true
		);
		document.addEventListener('keydown', e => {
			if (e.key === 'Escape' && this.supplyExpanded) this.setSupplyExpanded(false);
		});

		// 视口变化时把收纳球钳制回屏内并重算面板翻折方向
		window.addEventListener('resize', () => this._syncDockViewport());

		makeHudDraggable(dock, 'hud_supply_bar', {
			lib: this.lib,
			game: this.game,
			onPositionChange: () => this._layoutPanel(),
		});
	}

	/**
	 * 展开 / 收起战备面板（收起态为圆形收纳球）
	 */
	setSupplyExpanded(next) {
		const val = Boolean(next);
		if (this.supplyExpanded === val) return;
		this.supplyExpanded = val;
		if (!this.supplyDock) return;
		this.supplyDock.classList.toggle('is-expanded', val);
		this.supplyOrb?.setAttribute('aria-expanded', val ? 'true' : 'false');
		if (val) {
			this._layoutPanel();
		} else {
			this._clearDiscardArm();
			hideMinimalTooltip(true);
		}
	}

	/**
	 * 依据收纳球位置自适应面板展开方向（上 / 下、左 / 右），并夹紧在视口内
	 */
	_layoutPanel() {
		const dock = this.supplyDock;
		const panel = this.supplyPanel;
		if (!dock || !panel || dock.style.display === 'none') return;
		const r = dock.getBoundingClientRect();
		if (!r.width) return;
		const pw = panel.offsetWidth;
		const ph = panel.offsetHeight;
		if (!pw || !ph) return;

		panel.style.left = '';
		panel.style.right = '';
		panel.style.marginTop = '';

		const gap = 10;
		const vw = window.innerWidth || 1280;
		const vh = window.innerHeight || 720;
		const minTop = this._mode === 'shop' ? 56 : 8;
		const openDown = r.top - gap - ph < minTop;
		const alignLeft = r.right - pw < 8;
		dock.classList.toggle('is-open-down', openDown);
		dock.classList.toggle('is-align-left', alignLeft);

		// 依据理论矩形夹紧（不依赖 transform 动画中间态）
		const left = alignLeft ? r.left : r.right - pw;
		const top = openDown ? r.bottom + gap : r.top - gap - ph;
		let shiftX = 0;
		if (left < 8) shiftX = 8 - left;
		else if (left + pw > vw - 8) shiftX = vw - 8 - (left + pw);
		if (shiftX) {
			if (alignLeft) panel.style.left = `${shiftX}px`;
			else panel.style.right = `${-shiftX}px`;
		}
		if (top < minTop) panel.style.marginTop = `${minTop - top}px`;
		else if (top + ph > vh - 8) panel.style.marginTop = `${vh - 8 - (top + ph)}px`;
	}

	/**
	 * 窗口缩放后把收纳球钳制回视口内（仅在已处于浮动定位时生效）
	 */
	_syncDockViewport() {
		const dock = this.supplyDock;
		if (!dock || dock.style.display === 'none') return;
		if (!dock.classList.contains('yyjl-hud-floating')) return;
		const r = dock.getBoundingClientRect();
		if (!r.width) return;
		const vw = window.innerWidth || 1280;
		const vh = window.innerHeight || 720;
		const minTop = this._mode === 'shop' ? 56 : 4;
		const left = Math.min(Math.max(4, vw - r.width - 4), Math.max(4, r.left));
		const top = Math.min(Math.max(minTop, vh - r.height - 4), Math.max(minTop, r.top));
		dock.style.left = `${left}px`;
		dock.style.top = `${top}px`;
		dock.style.right = 'auto';
		dock.style.bottom = 'auto';
		this._layoutPanel();
	}

	showToast(message) {
		if (!this.toastEl) {
			this.toastEl = document.createElement('div');
			this.toastEl.className = 'yyjl-battle-toast';
			document.body.appendChild(this.toastEl);
		}
		this.toastEl.textContent = message;
		this.toastEl.classList.add('is-visible');
		clearTimeout(this._toastTimer);
		this._toastTimer = setTimeout(() => {
			this.toastEl?.classList.remove('is-visible');
		}, 2000);
	}

	show(runState, opts = {}) {
		installYyjlGlossaryEvents();
		this._ensureDock();
		const isShopMode = opts?.mode === 'shop';
		this._mode = isShopMode ? 'shop' : 'battle';
		this._onShopSupplyDiscard = isShopMode && typeof opts?.onDiscard === 'function' ? opts.onDiscard : null;
		this.supplyDock.classList.toggle('is-shop-mode', isShopMode);
		this.supplyDock.style.display = 'block';
		this.renderSupplies(runState);

		requestAnimationFrame(() => {
			if (!this.isVisible()) return;
			applySavedHudPosition(this.supplyDock, 'hud_supply_bar', this.lib, true, el =>
				isShopMode ? this._getDefaultShopPosition(el) : getDefaultBattleHudPosition('hud_supply_bar', el, this.game)
			);
			if (isShopMode) {
				const curTop = parseFloat(this.supplyDock.style.top);
				if (Number.isFinite(curTop) && curTop < 56) {
					this.supplyDock.style.top = '56px';
				}
			}
			this._layoutPanel();
		});

		if (!isShopMode) {
			this.refreshAffixBadges();
		}
	}

	hide() {
		hideYyjlPopover();
		hideMinimalTooltip(true);
		this._clearDiscardArm();
		this._mode = 'battle';
		this._onShopSupplyDiscard = null;
		this.setSupplyExpanded(false);
		if (this.supplyDock) {
			this.supplyDock.classList.remove('is-shop-mode');
			this.supplyDock.style.display = 'none';
		}
		if (this.toastEl) this.toastEl.classList.remove('is-visible');
		document.querySelectorAll('.yyjl-status-bar').forEach(el => el.remove());
	}

	/**
	 * 渲染圆形收纳球（数量 / 天象色点）与可展开的战备面板（槽位 + 天象胶囊 + 收起按钮）
	 */
	renderSupplies(runState) {
		if (!this.supplyDock || !runState) return;
		hideMinimalTooltip(true);
		this._clearDiscardArm();
		this._swapArmedUntil = 0;
		const isShopMode = this._mode === 'shop';
		const potions = runState.potions || [];
		const maxSlots = runState.maxPotions || 3;

		const slotsHtml = [];
		for (let i = 0; i < maxSlots; i++) {
			const sid = potions[i];
			const def = sid ? YYJL_SUPPLIES[sid] : null;
			if (def) {
				const supplySpec = getSemanticIconSpec('supply', def.id, {
					color: def.color,
					rarity: def.rarity,
					className: '',
				});
				slotsHtml.push(`
					<button
						type="button"
						class="yyjl-supply-slot is-filled${isShopMode ? ' is-discardable' : ''}"
						data-slot="${i}"
						data-supply-id="${escapeHtml(def.id)}"
						data-sfx="none"
						aria-label="${escapeHtml(def.name)}：${escapeHtml(def.desc)}${isShopMode ? '（点击可主动丢弃）' : ''}"
					>
						<span class="yyjl-supply-icon" style="color:${escapeHtml(supplySpec.color)}" aria-hidden="true">${supplySpec.svg}</span>
						<span class="yyjl-supply-name">${escapeHtml(def.name)}</span>
						${isShopMode ? '<span class="yyjl-supply-discard-tag" aria-hidden="true">丢弃</span>' : ''}
					</button>
				`);
			} else {
				slotsHtml.push(`
					<div class="yyjl-supply-slot is-empty" aria-label="空战备槽位">
						<span>空槽</span>
					</div>
				`);
			}
		}

		const weatherDef = isShopMode ? null : getWeatherDef(this._status?.yyjlActiveWeather);
		const weatherSpec = weatherDef
			? getSemanticIconSpec('weather', weatherDef.id, {
					color: weatherDef.color,
					className: 'yyjl-weather-icon',
				})
			: null;
		const weatherHtml = weatherDef
			? `
				<span class="yyjl-supply-sep" aria-hidden="true"></span>
				<span
					class="yyjl-weather-pill"
					data-weather-id="${escapeHtml(weatherDef.id)}"
					tabindex="0"
					style="--yyjl-weather-color:${escapeHtml(weatherDef.color || '#c084fc')}"
				>
					${weatherSpec?.svg || WEATHER_ICON_SVG}
					<span>天象·${escapeHtml(weatherDef.shortLabel || weatherDef.name)}</span>
				</span>
			`
			: '';

		const bountyDef = isShopMode ? null : getBattleBountyDef(this._status?.yyjlActiveBounty);
		let bountyStateClass = '';
		let bountyStateNote = '进行中';
		if (bountyDef) {
			const rounds = this.game?.roundNumber || 1;
			if (bountyDef.id === 'bounty_swift') {
				if (rounds > 3) {
					bountyStateClass = ' is-failed';
					bountyStateNote = `已超 3 轮（当前第 ${rounds} 轮）`;
				} else {
					bountyStateNote = `当前第 ${rounds}/3 轮`;
				}
			} else if (bountyDef.id === 'bounty_unscathed') {
				if (this._status?.yyjlPlayerTookHpLoss) {
					bountyStateClass = ' is-failed';
					bountyStateNote = '已损失体力（未达成）';
				} else {
					bountyStateNote = '当前保持无伤';
				}
			} else if (bountyDef.id === 'bounty_burst') {
				const maxDmg = Number(this._status?.yyjlPlayerMaxTurnDmg || 0);
				if (maxDmg >= 3) {
					bountyStateClass = ' is-done';
					bountyStateNote = `已达成（单回合最高 ${maxDmg} 伤）`;
				} else {
					bountyStateNote = `当前单回合最高 ${maxDmg}/3 伤`;
				}
			} else if (bountyDef.id === 'bounty_tactician') {
				const breaks = Number(this._status?.yyjlBattleBreaksCount || 0);
				if (breaks >= 1) {
					bountyStateClass = ' is-done';
					bountyStateNote = `已触发破防（×${breaks}）`;
				} else {
					bountyStateNote = '需破防或取胜时无【蚀影】';
				}
			}
		}
		const bountyHtml = bountyDef
			? `
				<span class="yyjl-supply-sep" aria-hidden="true"></span>
				<span
					class="yyjl-bounty-pill${bountyStateClass}"
					data-bounty-id="${escapeHtml(bountyDef.id)}"
					tabindex="0"
					style="--yyjl-bounty-color:${escapeHtml(bountyDef.color || '#fbbf24')}"
				>
					${BOUNTY_ICON_SVG}
					<span>悬赏·${escapeHtml(bountyDef.shortLabel || bountyDef.name)}</span>
				</span>
			`
			: '';

		// 小队接力「换阵」按钮（仅 1 主将 + 1 替补小队渲染，每两轮限一次）
		const squad = Array.isArray(runState.squad) ? runState.squad : [];
		const backupIdx = squad.length > 1 ? getFallbackAliveSquadIndex(runState) : -1;
		const backupMember = backupIdx >= 0 ? squad[backupIdx] : null;
		const currentRound = this.game?.roundNumber || 1;
		const lastSwapRound = Number(this._status?.yyjlSquadSwapUsedRound) || 0;
		const swapUsed = lastSwapRound > 0 && currentRound - lastSwapRound < 2;
		const swapAvailable = Boolean(backupMember) && !swapUsed;
		const backupName = backupMember ? this._getCharName(backupMember.charId) : '';
		const swapHtml =
			!isShopMode && squad.length > 1
				? `
				<span class="yyjl-supply-sep" aria-hidden="true"></span>
				<button
					type="button"
					class="yyjl-squad-swap-btn${swapAvailable ? '' : ' is-disabled'}"
					data-squad-swap="1"
					data-sfx="none"
					aria-disabled="${swapAvailable ? 'false' : 'true'}"
					aria-label="换阵"
				>
					${SWAP_ICON_SVG}
					<span>换阵</span>
				</button>
			`
				: '';

		// 收纳球：数量与天象/悬赏色点
		if (this.orbCountEl) this.orbCountEl.textContent = `${potions.length}/${maxSlots}`;
		if (this.orbDotEl) {
			const hasHighlight = Boolean(weatherDef || bountyDef);
			this.orbDotEl.classList.toggle('is-hidden', !hasHighlight);
			if (weatherDef) {
				this.orbDotEl.style.setProperty('--yyjl-weather-color', weatherDef.color || '#c084fc');
			} else if (bountyDef) {
				this.orbDotEl.style.setProperty('--yyjl-weather-color', bountyDef.color || '#fbbf24');
			}
		}
		this.supplyOrb?.setAttribute(
			'aria-label',
			`战备道具栏：${potions.length}/${maxSlots}，点击${this.supplyExpanded ? '收起' : isShopMode ? '展开整理与丢弃' : '展开'}`
		);

		const panel = this.supplyPanel;
		if (!panel) return;
		panel.innerHTML = `
			<span class="yyjl-supply-label" title="按住空白处可拖动战备栏位置">
				${SUPPLY_BAR_ICON_SVG}
				<span>战备</span>
				<span class="yyjl-supply-count">${potions.length}/${maxSlots}</span>
				${isShopMode ? '<span class="yyjl-supply-mode-hint">点击丢弃</span>' : ''}
			</span>
			<span class="yyjl-supply-sep" aria-hidden="true"></span>
			<div class="yyjl-supply-slots">${slotsHtml.join('')}</div>
			${swapHtml}
			${weatherHtml}
			${bountyHtml}
			<button type="button" class="yyjl-supply-collapse" data-sfx="back" aria-label="收起战备栏">${COLLAPSE_ICON_SVG}</button>
		`;

		const swapBtn = panel.querySelector('.yyjl-squad-swap-btn');
		if (swapBtn) {
			const swapStateNote = swapUsed
				? `换阵冷却中（第 ${lastSwapRound + 2} 轮起可再次使用）`
				: backupMember
				? `替补「${backupName}」当前体力 ${backupMember.hp}/${backupMember.maxHp}`
				: '小队中没有可替换的存活替补';
			swapBtn.addEventListener('mouseenter', () => {
				showMinimalTooltip(
					swapBtn,
					{
						title: '换阵',
						category: '远征小队',
						desc: backupMember
							? `每两轮限一次：你可以将武将牌切换为替补武将「${backupName}」（保留其当前体力登场），当前武将保留其当前体力回后台待命；手牌、装备与护甲保持不变。`
							: '每两轮限一次：你可以将武将牌切换为替补武将（保留其当前体力登场），当前武将回后台待命。',
						extra: `${swapStateNote} · 己方出牌阶段空闲时点击发动`,
					},
					false
				);
			});
			swapBtn.addEventListener('mouseleave', () => hideMinimalTooltip(false));
			swapBtn.addEventListener('click', e => {
				e.stopPropagation();
				hideMinimalTooltip(true);
				this._trySwapSquad(swapBtn);
			});
		}

		const weatherEl = panel.querySelector('.yyjl-weather-pill');
		if (weatherEl && weatherDef) {
			guardBadgePropagation(weatherEl);
			weatherEl.addEventListener('mouseenter', () => {
				showMinimalTooltip(
					weatherEl,
					{
						title: weatherDef.name,
						category: '战场天象',
						desc: weatherDef.desc,
						extra: '本场战斗持续生效的环境规则',
					},
					false
				);
			});
			weatherEl.addEventListener('mouseleave', () => hideMinimalTooltip(false));
		}

		const bountyEl = panel.querySelector('.yyjl-bounty-pill');
		if (bountyEl && bountyDef) {
			guardBadgePropagation(bountyEl);
			bountyEl.addEventListener('mouseenter', () => {
				showMinimalTooltip(
					bountyEl,
					{
						title: `${bountyDef.name}（${bountyStateNote}）`,
						category: '战局悬赏',
						desc: bountyDef.desc,
						extra: `达成奖励：${bountyDef.rewardText}（未达成无惩罚）`,
					},
					false
				);
			});
			bountyEl.addEventListener('mouseleave', () => hideMinimalTooltip(false));
		}

		panel.querySelectorAll('.yyjl-supply-slot.is-filled').forEach(btn => {
			const def = YYJL_SUPPLIES[btn.dataset.supplyId];
			if (def) {
				btn.addEventListener('mouseenter', () => {
					showMinimalTooltip(
						btn,
						{
							title: def.name,
							category: isShopMode ? '战备道具 · 商铺整理' : '战备道具',
							desc: def.desc,
							extra: isShopMode
								? '商铺中点击两次可主动丢弃该战备，腾出槽位（不返还金币）'
								: '一次性消耗品 · 己方出牌阶段点击即可发动',
						},
						false
					);
				});
				btn.addEventListener('mouseleave', () => {
					hideMinimalTooltip(false);
				});
			}
			btn.addEventListener('click', e => {
				e.stopPropagation();
				hideMinimalTooltip(true);
				const slotIdx = Number(btn.dataset.slot);
				if (isShopMode) {
					this._tryDiscardSupplyInShop(slotIdx, btn);
				} else {
					this._tryActivateSupply(slotIdx, btn);
				}
			});
		});

		this._layoutPanel();
	}

	/**
	 * 商店界面内点击战备主动丢弃（二次点击确认，避免误触）
	 */
	_tryDiscardSupplyInShop(slotIdx, btnEl = null) {
		const run = this._status?.yyjlRun;
		const supplyId = run?.potions?.[slotIdx];
		if (!run || !supplyId) return;
		const def = YYJL_SUPPLIES[supplyId];
		const name = def?.name || supplyId;
		const now = Date.now();

		if (this._discardArmedSlot !== slotIdx || now > this._discardArmedUntil) {
			this._clearDiscardArm();
			this._discardArmedSlot = slotIdx;
			this._discardArmedUntil = now + DISCARD_CONFIRM_WINDOW_MS;
			if (btnEl) {
				btnEl.classList.add('is-armed-discard');
				const tagEl = btnEl.querySelector('.yyjl-supply-discard-tag');
				if (tagEl) tagEl.textContent = '确认丢弃';
			}
			this._discardArmTimer = setTimeout(() => {
				this._clearDiscardArm();
				this._layoutPanel();
			}, DISCARD_CONFIRM_WINDOW_MS);
			this._layoutPanel();
			YyjlSfx.play('tick', this.lib);
			this.showToast(`再点一次确认丢弃「${name}」`);
			return;
		}

		this._clearDiscardArm();
		const removedId = discardSupplyFromRun(run, slotIdx);
		if (!removedId) return;
		YyjlSfx.play('danger', this.lib);
		this.showToast(`已丢弃战备「${name}」`);
		this.renderSupplies(run);
		this._onShopSupplyDiscard?.(removedId, slotIdx);
	}

	/**
	 * 安全通过无名杀原生 chooseToUse -> useResult 协程发动战备道具（一次性消耗）
	 */
	_tryActivateSupply(slotIdx, btnEl = null) {
		const { game, ui, _status } = this;
		const run = _status.yyjlRun;
		if (!run || !run.potions?.[slotIdx]) return;
		if (typeof _status.yyjlPendingSupplySlot === 'number') return;

		const evt = _status.event;
		const canUseNow =
			_status.yyjlBattleActive &&
			_status.paused &&
			evt &&
			evt.name === 'chooseToUse' &&
			evt.type === 'phase' &&
			evt.player === game.me &&
			game.me?.isAlive();

		if (!canUseNow) {
			YyjlSfx.play('denied', this.lib);
			this.showToast('请在己方出牌阶段空闲时点击发动战备道具');
			return;
		}

		// 若玩家正处于选中某个技能的中间态，提示先取消以免与技能取消流程冲突
		if (evt.skill) {
			YyjlSfx.play('denied', this.lib);
			this.showToast('请先取消当前技能选择后再发动战备道具');
			return;
		}

		YyjlSfx.play('buff', this.lib);
		if (btnEl) {
			btnEl.disabled = true;
		}
		_status.yyjlPendingSupplySlot = slotIdx;
		evt.result = {
			bool: true,
			skill: 'yyjl_use_supply_action',
			cards: [],
			targets: [],
		};
		try {
			game.uncheck();
		} catch {}
		try {
			ui.confirm?.close?.();
		} catch {}
		game.resume();
	}

	/**
	 * 读取武将展示名（去除富文本标签）
	 */
	_getCharName(charId) {
		if (!charId) return '';
		const raw = this.lib?.translate?.[charId] || charId;
		return String(raw).replace(/<[^>]+>/g, '');
	}

	/**
	 * 安全通过无名杀原生 chooseToUse -> useResult 协程发动小队「换阵」（每两轮限一次）
	 */
	_trySwapSquad(btnEl = null) {
		const { game, ui, _status } = this;
		const run = _status.yyjlRun;
		if (!run) return;
		const currentRound = game.roundNumber || 1;
		const lastSwapRound = Number(_status.yyjlSquadSwapUsedRound) || 0;
		if (lastSwapRound > 0 && currentRound - lastSwapRound < 2) {
			YyjlSfx.play('denied', this.lib);
			this.showToast(`换阵冷却中（第 ${lastSwapRound + 2} 轮起可再次使用）`);
			return;
		}
		const backupIdx = getFallbackAliveSquadIndex(run);
		if (backupIdx === -1) {
			YyjlSfx.play('denied', this.lib);
			this.showToast('小队中没有可替换的存活替补');
			return;
		}
		if (_status.yyjlPendingSquadSwap || typeof _status.yyjlPendingSupplySlot === 'number') return;

		const evt = _status.event;
		const canUseNow =
			_status.yyjlBattleActive &&
			_status.paused &&
			evt &&
			evt.name === 'chooseToUse' &&
			evt.type === 'phase' &&
			evt.player === game.me &&
			game.me?.isAlive();

		if (!canUseNow) {
			YyjlSfx.play('denied', this.lib);
			this.showToast('请在己方出牌阶段空闲时点击发动换阵');
			return;
		}

		// 若玩家正处于选中某个技能的中间态，提示先取消以免与技能取消流程冲突
		if (evt.skill) {
			YyjlSfx.play('denied', this.lib);
			this.showToast('请先取消当前技能选择后再发动换阵');
			return;
		}

		// 每两轮仅一次，发动前需二次点击确认以免误触浪费
		const now = Date.now();
		if (!this._swapArmedUntil || now > this._swapArmedUntil) {
			this._swapArmedUntil = now + SWAP_CONFIRM_WINDOW_MS;
			btnEl?.classList.add('is-armed');
			YyjlSfx.play('tick', this.lib);
			const backupName = this._getCharName(run.squad?.[backupIdx]?.charId);
			this.showToast(`再点一次确认换阵：切换为替补「${backupName}」`);
			return;
		}
		this._swapArmedUntil = 0;
		btnEl?.classList.remove('is-armed');

		YyjlSfx.play('buff', this.lib);
		if (btnEl) {
			btnEl.disabled = true;
		}
		_status.yyjlPendingSquadSwap = true;
		evt.result = {
			bool: true,
			skill: 'yyjl_squad_swap_action',
			cards: [],
			targets: [],
		};
		try {
			game.uncheck();
		} catch {}
		try {
			ui.confirm?.close?.();
		} catch {}
		game.resume();
	}

	/**
	 * 在敌方头像旁渲染机制词条、永夜蓄能进度（蓄能 x/y）与破防状态徽章
	 */
	refreshAffixBadges() {
		const { game } = this;
		if (!Array.isArray(game.players)) return;
		for (const p of game.players) {
			p.querySelectorAll?.('.yyjl-status-bar').forEach(el => el.remove());
			if (p === game.me || !p.isAlive()) continue;
			const affixes = p.yyjlAffixes || [];
			const chargeDef = getChargeSkillDef(p.yyjlChargeSkill);
			const hasCharge = Boolean(chargeDef && (p.yyjlChargeMax || 0) > 0);
			const isBroken = Boolean(p.yyjlBrokenThisTurn);
			const burnMarks = Number(p.yyjlBurnMarks || 0);
			const mirroredCnt = Array.isArray(p.storage?.yyjlMirroredCards) ? p.storage.yyjlMirroredCards.length : 0;
			if (!affixes.length && !hasCharge && !isBroken && burnMarks <= 0 && mirroredCnt <= 0) continue;

			const chips = [];
			if (hasCharge) {
				const cur = Number(p.yyjlCharge || 0);
				const max = Number(p.yyjlChargeMax || 3);
				const isImminent = cur >= max - 1;
				chips.push(
					`<span class="yyjl-status-chip yyjl-charge-chip${isImminent ? ' is-imminent' : ''}" data-yyjl-term="charge:${escapeHtml(chargeDef.id)}" data-yyjl-counter="${cur}/${max}" role="button" tabindex="0">蓄能 ${cur}/${max}</span>`
				);
			}
			if (isBroken) {
				chips.push(
					`<span class="yyjl-status-chip yyjl-broken-chip" data-yyjl-term="mechanic:break" role="button" tabindex="0">破防</span>`
				);
			}
			if (burnMarks > 0) {
				chips.push(
					`<span class="yyjl-status-chip yyjl-special-mark-chip" data-yyjl-term="mechanic:break" role="button" tabindex="0">焚印 ${burnMarks}/2</span>`
				);
			}
			if (mirroredCnt > 0) {
				chips.push(
					`<span class="yyjl-status-chip yyjl-special-mark-chip" data-yyjl-term="mechanic:break" role="button" tabindex="0">摄魂 ×${mirroredCnt}</span>`
				);
			}
			for (const affixId of affixes) {
				const aff = YYJL_ENEMY_AFFIXES[affixId];
				if (!aff) continue;
				let label = aff.name;
				if (affixId === 'looter') {
					const stolen = Number(p.yyjlStolenGold || 0);
					label = stolen > 0 ? `窃金 ${stolen}G` : '窃金·3轮遁';
				} else if (affixId === 'escalate' && (p.yyjlEscalateStacks || 0) > 0) {
					label = `狂热 ×${p.yyjlEscalateStacks}`;
				} else if (affixId === 'stance' && p.yyjlStanceMode) {
					label = p.yyjlStanceMode === 'defend' ? '守势·龟守' : '守势·破锋';
				} else if (affixId === 'act3_half_discard' && (p.storage?.yyjlAct3DiscardDrawTurn || 0) > 0) {
					label = `掠手 +${p.storage.yyjlAct3DiscardDrawTurn}`;
				} else if (affixId === 'act3_even_immune' && (game.roundNumber || 1) % 2 === 0) {
					label = '晦免·生效';
				}
				chips.push(
					`<span class="yyjl-status-chip yyjl-affix-chip" data-yyjl-term="affix:${affixId}" role="button" tabindex="0">${escapeHtml(label)}</span>`
				);
			}
			if (!chips.length) continue;

			const bar = document.createElement('div');
			bar.className = 'yyjl-status-bar';
			bar.innerHTML = chips.join('');
			bar.querySelectorAll('.yyjl-status-chip').forEach(guardBadgePropagation);
			p.appendChild(bar);
		}
	}
}
