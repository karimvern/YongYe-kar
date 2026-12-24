/**
 * 《永夜将临》UI 重构：永夜篝火营地界面
 * 严格复用第三批事件页 16:9 左右分屏骨架（.yyjl-event-viewport + .yyjl-topbar）
 * 与 tokens.css / event.css 全部设计变量，包含：
 * - 选择态（整备护盾/休整、精炼顿悟、拓展经脉，单色线性 SVG、克制小签、清晰禁用态）
 * - 精炼子选态（右侧侧栏内联展示 Lv1 → Lv2 对比，无遮罩弹窗、可返回）
 * - 结算态（保持左右分屏不塌缩，顶栏数值实时同步，底部唯一强调色主按钮）
 */

import { lib as coreLib, _status } from '../../../../../../noname.js';
import {
	getUpgradableZhanfas,
	upgradeZhanfaInRun,
	cleanseCursedEquipSlot,
	cleanseRunShadowCurse,
	ensureSquadNormalized,
	syncActiveSquadMember,
	reviveSquadMember,
} from '../core/runState.js';
import { getEquipSlotLabel } from '../data/curses.js';
import { hideYyjlPopover, escapeHtml } from './glossary.js';
import { bindMinimalTooltip, hideMinimalTooltip } from './eventView.js';

const EXPAND_SLOT_COST = 60;
const MAX_SKILL_SLOTS = 6;

// =====================================================================
// 1. 单色线性 SVG 暗纹与图标集（零 Emoji、零发光）
// =====================================================================
const CAMPFIRE_WATERMARK_SVG = `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square" stroke-linejoin="miter">
	<circle cx="200" cy="196" r="164" stroke-dasharray="3 9" />
	<circle cx="200" cy="196" r="118" />
	<line x1="200" y1="22" x2="200" y2="366" stroke-dasharray="2 10" />
	<line x1="42" y1="286" x2="358" y2="286" stroke-dasharray="3 8" />
	<polygon points="200,74 260,186 200,264 140,186" />
	<polygon points="200,118 234,190 200,242 166,190" />
	<polygon points="200,164 214,194 200,220 186,194" />
	<line x1="112" y1="304" x2="288" y2="256" />
	<line x1="288" y1="304" x2="112" y2="256" />
	<line x1="138" y1="316" x2="262" y2="316" />
	<polygon points="200,44 205,52 200,60 195,52" />
	<polygon points="154,112 158,118 154,124 150,118" />
	<polygon points="248,126 252,132 248,138 244,132" />
</svg>`;

const ACTION_ICONS = {
	shield: `<svg class="yyjl-option-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 3l7 3v5.4c0 4.5-3 7.9-7 9.6-4-1.7-7-5.1-7-9.6V6l7-3z" />
		<line x1="12" y1="8.2" x2="12" y2="15.8" />
		<line x1="8.5" y1="12" x2="15.5" y2="12" />
	</svg>`,
	heal: `<svg class="yyjl-option-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 20.2L4.6 13.1a4.6 4.6 0 0 1 6.5-6.5L12 7.5l.9-.9a4.6 4.6 0 0 1 6.5 6.5L12 20.2z" />
	</svg>`,
	refine: `<svg class="yyjl-option-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="12 3 14.3 9.7 21 12 14.3 14.3 12 21 9.7 14.3 3 12 9.7 9.7" />
	</svg>`,
	expand: `<svg class="yyjl-option-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<rect x="4" y="4" width="6.5" height="6.5" />
		<rect x="13.5" y="4" width="6.5" height="6.5" />
		<rect x="4" y="13.5" width="6.5" height="6.5" />
		<line x1="16.75" y1="13.5" x2="16.75" y2="20" />
		<line x1="13.5" y1="16.75" x2="20" y2="16.75" />
	</svg>`,
	blade: `<svg class="yyjl-option-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M19.5 4.5L10 14M19.5 4.5L15 5l-7.5 7.5M19.5 4.5L19 9l-7.5 7.5" />
		<path d="M6.5 11.5l6 6M7.5 16.5L4.5 19.5" />
	</svg>`,
	arcane: `<svg class="yyjl-option-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="12 3 20 12 12 21 4 12" />
		<polygon points="12 7.5 16 12 12 16.5 8 12" />
	</svg>`,
	bulwark: `<svg class="yyjl-option-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3z" />
		<line x1="12" y1="7" x2="12" y2="17" />
		<line x1="8" y1="11.5" x2="16" y2="11.5" />
	</svg>`,
	eclipse: `<svg class="yyjl-option-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M18.5 14.8A7.5 7.5 0 0 1 9.2 5.5a7.8 7.8 0 1 0 9.3 9.3z" />
		<line x1="15.5" y1="6.5" x2="19.5" y2="6.5" />
		<line x1="17.5" y1="4.5" x2="17.5" y2="8.5" />
	</svg>`,
	dawn: `<svg class="yyjl-option-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<line x1="3" y1="17" x2="21" y2="17" />
		<path d="M7.5 17a4.5 4.5 0 0 1 9 0" />
		<line x1="12" y1="5" x2="12" y2="8.5" />
		<line x1="5.6" y1="10.2" x2="7.8" y2="12.2" />
		<line x1="18.4" y1="10.2" x2="16.2" y2="12.2" />
	</svg>`,
	cleanse: `<svg class="yyjl-option-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<circle cx="12" cy="12" r="7.5" />
		<polygon points="12 7 14 12 12 17 10 12" />
	</svg>`,
	revive: `<svg class="yyjl-option-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 4v16M4 12h16" />
		<circle cx="12" cy="12" r="7.5" />
	</svg>`,
};

const OUTCOME_ICONS = {
	hp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><path d="M12 20.2L4.6 13.1a4.6 4.6 0 0 1 6.5-6.5L12 7.5l.9-.9a4.6 4.6 0 0 1 6.5 6.5L12 20.2z" /></svg>`,
	armor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><path d="M12 3l7 3v5.4c0 4.5-3 7.9-7 9.6-4-1.7-7-5.1-7-9.6V6l7-3z" /></svg>`,
	gold: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><circle cx="12" cy="12" r="8.5" /><rect x="9.2" y="9.2" width="5.6" height="5.6" /></svg>`,
	refine: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><polygon points="12 3 14.3 9.7 21 12 14.3 14.3 12 21 9.7 14.3 3 12 9.7 9.7" /></svg>`,
	slot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><rect x="4" y="4" width="16" height="16" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" /></svg>`,
};

const INFO_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
	<circle cx="12" cy="12" r="9" />
	<line x1="12" y1="10.5" x2="12" y2="16" />
	<line x1="12" y1="7.5" x2="12.01" y2="7.5" />
</svg>`;

const SPARK_FOOT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
	<polygon points="12 3 14.4 9.6 21 12 14.4 14.4 12 21 9.6 14.4 3 12 9.6 9.6" />
</svg>`;

const ARROW_LEFT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true">
	<path d="M19 12H5M11 6l-6 6 6 6" />
</svg>`;

const ARROW_RIGHT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
	<path d="M5 12h14M13 6l6 6-6 6" />
</svg>`;

// =====================================================================
// 2. 营地高频词条 Tooltip 数据
// =====================================================================
const CAMPFIRE_TERMS = {
	next_armor: {
		title: '下战额外护甲',
		category: '营地整备',
		desc: '仅于下一场战斗开始时叠加至你的初始护甲中。护甲优先抵消等量伤害，但无法抵挡体力流失。',
		extra: '自第 2 回合起，你的回合开始时护甲自然衰减 1 点（遗物「星铁徽章」可免疫流失）。',
	},
	yy_zhanfa: {
		title: '永夜战法',
		category: '远征构筑',
		desc: '独立于技能槽之外的持续战斗增益，每场战斗开局自动生效。可在篝火营地或特定事件中选择可升阶的永夜战法升阶至更高阶形态。',
		extra: '已达最高阶或单阶战法不可继续升阶。',
	},
	skill_slot: {
		title: '额外技能槽位',
		category: '远征构筑',
		desc: '用于承载战斗外习得的经典技能与永夜战技，初始上限 4 格，可通过篝火营地或特定事件拓展至最高 6 格。',
	},
};

function bindCampfireTerms(rootEl) {
	if (!rootEl) return;
	rootEl.querySelectorAll('[data-cf-term]').forEach(termEl => {
		if (termEl.dataset.cfTermBound === '1') return;
		termEl.dataset.cfTermBound = '1';
		const key = termEl.dataset.cfTerm;
		const entry = CAMPFIRE_TERMS[key];
		if (!entry) return;
		bindMinimalTooltip(termEl, () => entry);
	});
}

// =====================================================================
// 3. 永夜篝火营地视图主渲染器
// =====================================================================
export function renderCampfireView(runState, lib, onDone) {
	const libRef = lib || coreLib;
	hideYyjlPopover();
	hideMinimalTooltip(true);
	document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());

	ensureSquadNormalized(runState);
	const hp = Number(runState.hp || 0);
	const maxHp = Number(runState.maxHp || 1);
	const gold = Number(runState.gold || 0);
	const maxSkills = Number(runState.maxSkills || 4);
	const ascension = Number(runState.ascension || 0);
	const healAmount = ascension >= 15 ? 1 : 2;
	const hasNoCampfireHealAnom = Array.isArray(runState.anomalies) && runState.anomalies.includes('anom_no_campfire_heal');
	const blockHeal = Boolean(runState.relics?.includes('yyjl_relic_blood_crown') || hasNoCampfireHealAnom);
	const cursedEquipCount = (runState.cursedEquipSlots || []).length;
	const runShadowCount = Number(runState.startShadowCount || 0);
	const hasCorruption = cursedEquipCount > 0 || runShadowCount > 0;
	const fallenMemberIdx = (runState.squad || []).findIndex(m => m && (!m.alive || m.hp <= 0));
	const fallenMember = fallenMemberIdx >= 0 ? runState.squad[fallenMemberIdx] : null;
	const fallenName = fallenMember
		? String(libRef?.translate?.[fallenMember.charId] || fallenMember.charId).replace(/<[^>]+>/g, '')
		: '';

	const isFullHp = hp >= maxHp;
	const upgradable = getUpgradableZhanfas(runState, libRef);
	const canRefine = upgradable.length > 0;
	const isMaxSlot = maxSkills >= MAX_SKILL_SLOTS;
	const hasEnoughGold = gold >= EXPAND_SLOT_COST;
	const canExpand = !isMaxSlot && hasEnoughGold;

	// 默认推荐项：有侵蚀时优先提醒，未满血且可回血推荐休整，否则推荐精炼或整备
	const recommendedId = !isFullHp && !blockHeal ? 'rest' : canRefine ? 'refine' : 'rest';

	const restOption =
		isFullHp || blockHeal
			? {
					id: 'rest',
					name: '整备护盾',
					icon: ACTION_ICONS.shield,
					tag: '护甲',
					recommended: recommendedId === 'rest',
					disabled: false,
					effectHtml: blockHeal
						? `${hasNoCampfireHealAnom ? '永夜异象【熄火荒原】' : '持有【血祭王冠】'}无法休整回血，改为下场战斗开始额外获得 2 点 <span class="yyjl-ev-term" data-cf-term="next_armor" role="button" tabindex="0">护甲</span>`
						: `当前已满血（${hp}/${maxHp}），下场战斗开始额外获得 2 点 <span class="yyjl-ev-term" data-cf-term="next_armor" role="button" tabindex="0">护甲</span>`,
					metaLeft: blockHeal ? '回血已禁用 · 改为战前护甲整备' : '当前满血，休整转为战前护甲整备',
					metaRight: `体力 ${hp}/${maxHp}`,
			  }
			: {
					id: 'rest',
					name: '休整',
					icon: ACTION_ICONS.heal,
					tag: '回复',
					recommended: recommendedId === 'rest',
					disabled: false,
					effectHtml: `在星火旁调息止伤，立即回复 ${healAmount} 点体力（当前 ${hp}/${maxHp}${ascension >= 15 ? ' · A15 减半' : ''}）`,
					metaLeft: '恢复体力至安全线，稳固后续推进',
					metaRight: `回复后 ${Math.min(maxHp, hp + healAmount)}/${maxHp}`,
			  };

	const refineOption = {
		id: 'refine',
		name: '战法升阶',
		icon: ACTION_ICONS.refine,
		tag: '升阶',
		recommended: recommendedId === 'refine' && canRefine,
		disabled: !canRefine,
		effectHtml: canRefine
			? `选择 1 项已拥有的 <span class="yyjl-ev-term" data-cf-term="yy_zhanfa" role="button" tabindex="0">永夜战法</span> 升阶至下一阶（共 ${upgradable.length} 项可升阶）`
			: '当前构筑中暂无可升阶的永夜战法',
		metaLeft: canRefine ? '点击选择要升阶的永夜战法' : '无可升阶战法 · 暂不可用',
		metaRight: canRefine ? `${upgradable.length} 项可升阶` : '0 项可升阶',
	};

	let expandDisabledReason = '';
	if (isMaxSlot) {
		expandDisabledReason = `已达槽位上限（${maxSkills}/${MAX_SKILL_SLOTS}）· 暂不可用`;
	} else if (!hasEnoughGold) {
		expandDisabledReason = `金币不足（需 ${EXPAND_SLOT_COST}，当前 ${gold}）· 暂不可用`;
	}

	const expandOption = {
		id: 'expand',
		name: '拓展经脉',
		icon: ACTION_ICONS.expand,
		tag: '扩槽',
		recommended: false,
		disabled: !canExpand,
		effectHtml: `消耗 ${EXPAND_SLOT_COST} 金币，<span class="yyjl-ev-term" data-cf-term="skill_slot" role="button" tabindex="0">额外技能槽位</span> 上限 +1（当前 ${maxSkills}/${MAX_SKILL_SLOTS} 槽，金币 ${gold}）`,
		metaLeft: canExpand ? `消耗 ${EXPAND_SLOT_COST} 金币永久扩充构筑容量` : expandDisabledReason,
		metaRight: `${maxSkills}/${MAX_SKILL_SLOTS} 槽 · ${gold} 金`,
	};

	const options = [restOption, refineOption, expandOption];
	if (fallenMember) {
		const reviveHp = Math.max(1, Math.ceil((fallenMember.maxHp || 4) * 0.5));
		options.push({
			id: 'revive',
			name: '星火复苏',
			icon: ACTION_ICONS.revive,
			tag: '复苏',
			recommended: false,
			disabled: false,
			effectHtml: `以星火唤醒力竭队员「${escapeHtml(fallenName)}」，使其恢复作战能力（回复至 ${reviveHp}/${fallenMember.maxHp} 体力）`,
			metaLeft: '复活后可在地图战前换将或触发濒死接力',
			metaRight: `回复至 ${reviveHp}/${fallenMember.maxHp}`,
		});
	}
	if (hasCorruption) {
		const targetDesc =
			cursedEquipCount > 0
				? `免费修复被废除的「${getEquipSlotLabel(runState.cursedEquipSlots[0])}」`
				: '免费驱散 1 层开局持久【影】侵蚀';
		options.push({
			id: 'cleanse',
			name: '净化永夜侵蚀',
			icon: ACTION_ICONS.cleanse,
			tag: '净化',
			recommended: false,
			disabled: false,
			effectHtml: `借星火驱散身上的永夜诅咒：${escapeHtml(targetDesc)}`,
			metaLeft: `当前侵蚀：废除装备栏 ${cursedEquipCount} · 持久影 ${runShadowCount}`,
			metaRight: '免费净化',
		});
	}
	const availableCount = options.filter(o => !o.disabled).length;
	const totalCountStr = String(options.length).padStart(2, '0');

	const overlay = document.createElement('div');
	overlay.className = 'yyjl-overlay yyjl-main-screen yyjl-with-topbar yyjl-event-viewport yyjl-campfire-viewport';

	overlay.innerHTML = `
		<main class="yyjl-event-stage">
			<section class="yyjl-narrative-pane" aria-label="营地叙事氛围">
				<div class="yyjl-narrative-watermark is-campfire" aria-hidden="true">${CAMPFIRE_WATERMARK_SVG}</div>
				<div class="yyjl-narrative-content">
					<div class="yyjl-event-eyebrow">
						<span>营地休整</span>
						<span class="yyjl-event-eyebrow-sep" aria-hidden="true"></span>
						<span>CAMPFIRE</span>
					</div>
					<h1 class="yyjl-event-title">永夜篝火营地</h1>
					<div class="yyjl-event-rule" aria-hidden="true"></div>
					<p class="yyjl-event-desc">在微弱跃动的星火旁稍作喘息，选择一项营地行动。</p>
				</div>
			</section>

			<aside class="yyjl-action-sidebar" aria-label="营地行动与结算">
				<!-- 选择态 -->
				<div class="yyjl-sidebar-pane" data-role="choice-pane">
					<div class="yyjl-sidebar-head">
						<span class="yyjl-sidebar-kicker">营地行动 · ACTIONS</span>
						<span class="yyjl-sidebar-count">${String(availableCount).padStart(2, '0')} / ${totalCountStr} AVAILABLE</span>
					</div>

					<div class="yyjl-option-scroll">
						<div class="yyjl-option-list" role="list" data-role="option-list"></div>
					</div>

					<div class="yyjl-sidebar-foot">
						${INFO_ICON_SVG}
						<span>每次营地仅可执行一项行动 · 悬停高亮词条查看说明</span>
					</div>
				</div>

				<!-- 战法升阶内联子选态 -->
				<div class="yyjl-sidebar-pane is-hidden" data-role="refine-pane" aria-label="选择升阶战法">
					<div class="yyjl-sidebar-head">
						<span class="yyjl-sidebar-kicker">战法升阶 · UPGRADE</span>
						<button type="button" class="yyjl-sidebar-back" data-act="refine-back">
							${ARROW_LEFT_SVG}
							<span>返回行动</span>
						</button>
					</div>

					<p class="yyjl-refine-intro">选择 1 项已拥有的永夜战法进行升阶，立即替换为高阶形态并完成本次营地休整。</p>

					<div class="yyjl-option-scroll">
						<div class="yyjl-option-list" role="list" data-role="refine-list"></div>
					</div>

					<div class="yyjl-sidebar-foot">
						${SPARK_FOOT_SVG}
						<span>升阶后的永夜战法将于后续所有战斗永久生效</span>
					</div>
				</div>

				<!-- 结算态（保持左右分屏不塌缩） -->
				<div class="yyjl-sidebar-pane is-hidden" data-role="result-pane" aria-live="polite">
					<div class="yyjl-sidebar-head">
						<span class="yyjl-sidebar-kicker">休整已毕 · RESOLVED</span>
						<span class="yyjl-sidebar-count" data-role="result-tag">RESOLVED</span>
					</div>

					<div class="yyjl-result-body">
						<div class="yyjl-result-inner">
							<div class="yyjl-result-choice-echo">
								<span>已执行</span>
								<strong data-role="result-choice-name"></strong>
							</div>
							<p class="yyjl-result-text" data-role="result-narrative"></p>
							<div class="yyjl-outcome-summary" data-role="outcome-summary"></div>
							<div class="yyjl-result-footer">
								<button type="button" class="yyjl-primary-btn" data-act="done">
									<span>继续前进</span>
									${ARROW_RIGHT_SVG}
								</button>
							</div>
						</div>
					</div>
				</div>
			</aside>
		</main>
	`;

	const choicePane = overlay.querySelector('[data-role="choice-pane"]');
	const refinePane = overlay.querySelector('[data-role="refine-pane"]');
	const resultPane = overlay.querySelector('[data-role="result-pane"]');
	const optionListEl = overlay.querySelector('[data-role="option-list"]');
	const refineListEl = overlay.querySelector('[data-role="refine-list"]');
	const resultTagEl = overlay.querySelector('[data-role="result-tag"]');
	const resultChoiceNameEl = overlay.querySelector('[data-role="result-choice-name"]');
	const resultNarrativeEl = overlay.querySelector('[data-role="result-narrative"]');
	const outcomeSummaryEl = overlay.querySelector('[data-role="outcome-summary"]');

	let settled = false;

	const showPane = paneName => {
		hideYyjlPopover();
		hideMinimalTooltip(true);
		choicePane.classList.toggle('is-hidden', paneName !== 'choice');
		refinePane.classList.toggle('is-hidden', paneName !== 'refine');
		resultPane.classList.toggle('is-hidden', paneName !== 'result');
	};

	const showSettlement = ({ optionName, resultTag, narrativeHtml, outcomes }) => {
		settled = true;
		_status.yyjlRefreshTopBar?.();

		resultTagEl.textContent = resultTag || 'RESOLVED';
		resultChoiceNameEl.textContent = optionName;
		resultNarrativeEl.innerHTML = narrativeHtml;
		outcomeSummaryEl.innerHTML = (outcomes || [])
			.map(
				row => `
				<div class="yyjl-outcome-row is-${row.tone || 'neutral'}">
					<span class="yyjl-outcome-label">
						${OUTCOME_ICONS[row.icon] || OUTCOME_ICONS.slot}
						<span>${escapeHtml(row.label)}</span>
					</span>
					<span class="yyjl-outcome-value">${escapeHtml(row.value)}</span>
				</div>
			`
			)
			.join('');

		showPane('result');
		bindCampfireTerms(resultPane);
	};

	// 渲染 3 项营地行动
	optionListEl.innerHTML = options
		.map(opt => {
			const classes = ['yyjl-option-item'];
			if (opt.recommended && !opt.disabled) classes.push('is-recommended');
			if (opt.disabled) classes.push('is-disabled');
			const sfxType = opt.id === 'rest' ? 'buff' : opt.id === 'expand' ? 'coin' : 'click';
			return `
				<div
					class="${classes.join(' ')}"
					role="button"
					tabindex="${opt.disabled ? '-1' : '0'}"
					aria-disabled="${opt.disabled ? 'true' : 'false'}"
					data-act="${opt.id}"
					data-sfx="${sfxType}"
				>
					<div class="yyjl-option-top">
						<span class="yyjl-option-title-wrap">
							${opt.icon}
							<span class="yyjl-option-name">${escapeHtml(opt.name)}</span>
						</span>
						<span class="yyjl-option-tag">${escapeHtml(opt.tag)}</span>
					</div>
					<p class="yyjl-option-effect">${opt.effectHtml}</p>
					<div class="yyjl-option-meta">
						<span>${escapeHtml(opt.metaLeft)}</span>
						<span class="yyjl-option-meta-num">${escapeHtml(opt.metaRight)}</span>
					</div>
				</div>
			`;
		})
		.join('');

	bindCampfireTerms(optionListEl);

	// 渲染战法升阶子选列表（仅当存在可升阶永夜战法时）
	if (canRefine) {
		refineListEl.innerHTML = upgradable
			.map((entry, idx) => {
				const cur = entry.current;
				const nxt = entry.next;
				return `
					<div
						class="yyjl-option-item${idx === 0 ? ' is-recommended' : ''}"
						role="button"
						tabindex="0"
						data-zhanfa-id="${escapeHtml(entry.id)}"
						data-sfx="buff"
					>
						<div class="yyjl-option-top">
							<span class="yyjl-option-title-wrap">
								${ACTION_ICONS.refine}
								<span class="yyjl-option-name">${escapeHtml(cur.name)} → ${escapeHtml(nxt.name)}</span>
							</span>
							<span class="yyjl-option-tag">${escapeHtml(cur.rarityLabel)} → ${escapeHtml(nxt.rarityLabel)}</span>
						</div>
						<div class="yyjl-refine-compare">
							<div class="yyjl-refine-row is-before">
								<span class="yyjl-refine-lv">当前</span>
								<span class="yyjl-refine-desc">${escapeHtml(cur.desc)}</span>
							</div>
							<div class="yyjl-refine-row is-after">
								<span class="yyjl-refine-lv">升阶</span>
								<span class="yyjl-refine-desc">${escapeHtml(nxt.desc)}</span>
							</div>
						</div>
					</div>
				`;
			})
			.join('');

		refineListEl.querySelectorAll('[data-zhanfa-id]').forEach(cardEl => {
			const pickZhanfa = () => {
				if (settled) return;
				const zfId = cardEl.dataset.zhanfaId;
				const res = upgradeZhanfaInRun(runState, zfId, libRef);
				if (!res.ok) return;
				showSettlement({
					optionName: `战法升阶 · ${res.newName}`,
					resultTag: 'UPGRADED',
					narrativeHtml: `你在星火映照下重演兵势脉络，战法威能节节攀升。<span class="yyjl-ev-term" data-cf-term="yy_zhanfa" role="button" tabindex="0">永夜战法</span>「${escapeHtml(res.oldName)}」已成功升阶为「${escapeHtml(res.newName)}」。`,
					outcomes: [
						{ icon: 'refine', label: '战法升阶', value: `${res.oldName} → ${res.newName}`, tone: 'gain' },
						{ icon: 'slot', label: '强化效果', value: '永久生效', tone: 'neutral' },
					],
				});
			};

			cardEl.addEventListener('click', pickZhanfa);
			cardEl.addEventListener('keydown', e => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					pickZhanfa();
				}
			});
		});
	}

	// 绑定主行动点击与键盘事件
	optionListEl.querySelectorAll('.yyjl-option-item').forEach(itemEl => {
		const triggerAction = () => {
			if (settled || itemEl.classList.contains('is-disabled')) return;
			const act = itemEl.dataset.act;

			if (act === 'rest') {
				if (!blockHeal && runState.hp < runState.maxHp) {
					const beforeHp = Number(runState.hp || 0);
					runState.hp = Math.min(runState.maxHp, beforeHp + healAmount);
					const healed = runState.hp - beforeHp;
					syncActiveSquadMember(runState);
					// 存活替补在篝火休整时同步回复 1 点体力
					let benchRestoredName = null;
					for (let i = 0; i < (runState.squad || []).length; i++) {
						if (i === runState.activeSquadIndex) continue;
						const m = runState.squad[i];
						if (m && m.alive && m.hp > 0 && m.hp < m.maxHp) {
							m.hp = Math.min(m.maxHp, m.hp + 1);
							benchRestoredName = String(libRef?.translate?.[m.charId] || m.charId).replace(/<[^>]+>/g, '');
						}
					}
					const outcomes = [
						{
							icon: 'hp',
							label: '体力回复',
							value: `+${healed}（当前 ${runState.hp}/${runState.maxHp}）`,
							tone: 'gain',
						},
					];
					if (benchRestoredName) {
						outcomes.push({
							icon: 'hp',
							label: `替补休整 · ${benchRestoredName}`,
							value: '+1 体力',
							tone: 'gain',
						});
					}
					showSettlement({
						optionName: '休整',
						resultTag: 'RESTED',
						narrativeHtml: '火堆劈啪轻响，寒意被一点点逼出四肢。短暂调息后，你的伤势已稳步平复，足以继续深入长夜。',
						outcomes,
					});
				} else {
					runState.nextBattleHujia = (runState.nextBattleHujia || 0) + 2;
					showSettlement({
						optionName: '整备护盾',
						resultTag: 'FORTIFIED',
						narrativeHtml: '你在微光下细细检视并扣紧甲片，寒铁映出星火微芒。下一场战斗打响时，你将在开局额外获得 2 点 <span class="yyjl-ev-term" data-cf-term="next_armor" role="button" tabindex="0">护甲</span>。',
						outcomes: [
							{ icon: 'armor', label: '下战额外护甲', value: '+2', tone: 'gain' },
							{ icon: 'hp', label: '体力状态', value: `${runState.hp}/${runState.maxHp}`, tone: 'neutral' },
						],
					});
				}
			} else if (act === 'revive' && fallenMemberIdx >= 0) {
				const res = reviveSquadMember(runState, fallenMemberIdx, 0.5);
				if (res.ok) {
					showSettlement({
						optionName: `星火复苏 · ${fallenName}`,
						resultTag: 'REVIVED',
						narrativeHtml: `微弱星火重新点燃了「${escapeHtml(fallenName)}」的战意，其已脱离力竭状态，随时可在地图换上阵或临危接力。`,
						outcomes: [
							{
								icon: 'hp',
								label: `复苏队员 · ${fallenName}`,
								value: `体力 ${res.restoredHp}/${res.member.maxHp}`,
								tone: 'gain',
							},
						],
					});
				}
			} else if (act === 'cleanse') {
				if ((runState.cursedEquipSlots || []).length > 0) {
					const repaired = cleanseCursedEquipSlot(runState);
					showSettlement({
						optionName: '净化永夜侵蚀',
						resultTag: 'CLEANSED',
						narrativeHtml: `星火灼烧着封锁器物的暗影裂痕，你被废除的「${escapeHtml(getEquipSlotLabel(repaired))}」终于恢复如初。`,
						outcomes: [
							{
								icon: 'slot',
								label: '装备栏修复',
								value: getEquipSlotLabel(repaired),
								tone: 'gain',
							},
						],
					});
				} else if ((runState.startShadowCount || 0) > 0) {
					cleanseRunShadowCurse(runState, 1);
					showSettlement({
						optionName: '净化永夜侵蚀',
						resultTag: 'CLEANSED',
						narrativeHtml: '温暖火光驱散了萦绕指尖的暗影，你成功清除了 1 层持久的开局【影】侵蚀。',
						outcomes: [
							{
								icon: 'refine',
								label: '开局持久【影】',
								value: `-1（剩余 ${runState.startShadowCount}）`,
								tone: 'gain',
							},
						],
					});
				}
			} else if (act === 'refine') {
				if (!canRefine) return;
				showPane('refine');
			} else if (act === 'expand') {
				if (!canExpand) return;
				runState.gold = Math.max(0, Number(runState.gold || 0) - EXPAND_SLOT_COST);
				runState.maxSkills = Math.min(MAX_SKILL_SLOTS, Number(runState.maxSkills || 4) + 1);
				showSettlement({
					optionName: '拓展经脉',
					resultTag: 'EXPANDED',
					narrativeHtml: `古币在炉火旁化作一丝温润灵息汇入周身。随着经脉拓宽，你的 <span class="yyjl-ev-term" data-cf-term="skill_slot" role="button" tabindex="0">额外技能槽位</span> 上限已永久提升至 ${runState.maxSkills} 格。`,
					outcomes: [
						{ icon: 'gold', label: '金币消耗', value: `-${EXPAND_SLOT_COST}`, tone: 'loss' },
						{
							icon: 'slot',
							label: '技能槽位上限',
							value: `+1（当前 ${runState.maxSkills}/${MAX_SKILL_SLOTS}）`,
							tone: 'gain',
						},
					],
				});
			}
		};

		itemEl.addEventListener('click', e => {
			if (e.target.closest?.('[data-cf-term]')) return;
			triggerAction();
		});

		itemEl.addEventListener('keydown', e => {
			if (e.target.closest?.('[data-cf-term]')) return;
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				triggerAction();
			}
		});
	});

	// 精炼子选返回按钮
	overlay.querySelector('[data-act="refine-back"]')?.addEventListener('click', () => {
		if (settled) return;
		showPane('choice');
	});

	// 结算态继续前进主按钮
	overlay.querySelector('[data-act="done"]')?.addEventListener('click', () => {
		hideYyjlPopover();
		hideMinimalTooltip(true);
		overlay.remove();
		onDone?.();
	});

	document.body.appendChild(overlay);
	return overlay;
}
