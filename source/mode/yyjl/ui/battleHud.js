/**
 * 《永夜将临》v2 战斗内精简无名杀风格 HUD：
 * 1. 可拖拽记忆位置的「随身战备道具栏」（己方出牌阶段点击即可无阻塞发动，严格走原生 chooseToUse 协程）
 * 2. 精英/Boss 简洁词条徽章（重甲 / 棘甲 / 迅捷 / 骁勇），移除明牌意图与尖塔状态标记
 */

import { makeHudDraggable, applySavedHudPosition, getDefaultBattleHudPosition } from './draggableHud.js';
import { YYJL_ENEMY_AFFIXES } from '../data/enemies.js';
import { YYJL_SUPPLIES } from '../data/supplies.js';
import { hideYyjlPopover, installYyjlGlossaryEvents, escapeHtml } from './glossary.js';
import { showMinimalTooltip, hideMinimalTooltip } from './eventView.js';
import { YyjlSfx } from '../core/uiSfx.js';

// 单色线性 SVG 图标库（与顶部通用状态栏 .yyjl-topbar 完全同源，零 Emoji）
const SUPPLY_BAR_ICON_SVG = `<svg class="yyjl-supply-label-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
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
};

const SUPPLY_DEFAULT_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<polygon points="12 3 20 12 12 21 4 12" />
	<polygon points="12 8 15.5 12 12 16 8.5 12" />
</svg>`;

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
		this.toastEl = null;
		this._toastTimer = null;
	}

	_ensureDock() {
		if (!this.supplyDock) {
			this.supplyDock = document.createElement('div');
			this.supplyDock.className = 'yyjl-supply-dock';
			this.supplyDock.style.display = 'none';
			document.body.appendChild(this.supplyDock);
			makeHudDraggable(this.supplyDock, 'hud_supply_bar', { lib: this.lib, game: this.game });
		}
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

	show(runState) {
		installYyjlGlossaryEvents();
		this._ensureDock();
		this.supplyDock.style.display = 'flex';
		this.renderSupplies(runState);

		requestAnimationFrame(() => {
			applySavedHudPosition(this.supplyDock, 'hud_supply_bar', this.lib, true, el =>
				getDefaultBattleHudPosition('hud_supply_bar', el, this.game)
			);
		});

		this.refreshAffixBadges();
	}

	hide() {
		hideYyjlPopover();
		hideMinimalTooltip(true);
		if (this.supplyDock) this.supplyDock.style.display = 'none';
		if (this.toastEl) this.toastEl.classList.remove('is-visible');
		document.querySelectorAll('.yyjl-status-bar').forEach(el => el.remove());
	}

	/**
	 * 渲染随身战备道具槽位（支持拖拽栏位 + 一次性点击消耗发动）
	 */
	renderSupplies(runState) {
		if (!this.supplyDock || !runState) return;
		hideMinimalTooltip(true);
		const potions = runState.potions || [];
		const maxSlots = runState.maxPotions || 3;

		const slotsHtml = [];
		for (let i = 0; i < maxSlots; i++) {
			const sid = potions[i];
			const def = sid ? YYJL_SUPPLIES[sid] : null;
			if (def) {
				const iconSvg = SUPPLY_ITEM_ICONS[def.id] || SUPPLY_DEFAULT_ICON_SVG;
				slotsHtml.push(`
					<button
						type="button"
						class="yyjl-supply-slot is-filled"
						data-slot="${i}"
						data-supply-id="${escapeHtml(def.id)}"
						data-sfx="none"
						aria-label="${escapeHtml(def.name)}：${escapeHtml(def.desc)}"
					>
						<span class="yyjl-supply-icon" aria-hidden="true">${iconSvg}</span>
						<span class="yyjl-supply-name">${escapeHtml(def.name)}</span>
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

		this.supplyDock.innerHTML = `
			<span class="yyjl-supply-label" title="按住空白处可拖动战备栏位置">
				${SUPPLY_BAR_ICON_SVG}
				<span>战备</span>
				<span class="yyjl-supply-count">${potions.length}/${maxSlots}</span>
			</span>
			<span class="yyjl-supply-sep" aria-hidden="true"></span>
			<div class="yyjl-supply-slots">${slotsHtml.join('')}</div>
		`;

		this.supplyDock.querySelectorAll('.yyjl-supply-slot.is-filled').forEach(btn => {
			const def = YYJL_SUPPLIES[btn.dataset.supplyId];
			if (def) {
				btn.addEventListener('mouseenter', () => {
					showMinimalTooltip(
						btn,
						{
							title: def.name,
							category: '战备道具',
							desc: def.desc,
							extra: '一次性消耗品 · 己方出牌阶段点击即可发动',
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
				this._tryActivateSupply(slotIdx, btn);
			});
		});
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
	 * 仅在精英/Boss 头像旁渲染纯无名杀风格的机制词条徽章（重甲 / 棘甲 / 迅捷 / 骁勇）
	 */
	refreshAffixBadges() {
		const { game } = this;
		if (!Array.isArray(game.players)) return;
		for (const p of game.players) {
			p.querySelectorAll?.('.yyjl-status-bar').forEach(el => el.remove());
			if (p === game.me || !p.isAlive()) continue;
			const affixes = p.yyjlAffixes || [];
			if (!affixes.length) continue;

			const chips = [];
			for (const affixId of affixes) {
				const aff = YYJL_ENEMY_AFFIXES[affixId];
				if (!aff) continue;
				chips.push(
					`<span class="yyjl-status-chip yyjl-affix-chip" data-yyjl-term="affix:${affixId}" role="button" tabindex="0">${aff.icon || '⚡'}${escapeHtml(aff.name)}</span>`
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
