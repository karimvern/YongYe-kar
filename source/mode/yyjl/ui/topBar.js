/**
 * 《永夜将临》v2 常驻顶部肉鸽状态栏 + 远征构筑总览弹窗 + 技能/强化卡片渲染器
 */

import { game } from '../../../../../../noname.js';
import { YYJL_PATHS } from '../data/paths.js';
import { YYJL_RELICS } from '../data/relics.js';
import { YYJL_ACTS } from '../data/enemies.js';
import {
	YYJL_BOONS,
	YYJL_CUSTOM_SKILLS,
	YYJL_START_EQUIPS,
	getCharacterNativeSkills,
	getSkillDisplayInfo,
	getZhanfaDisplayInfo,
	getRewardOfferDisplay,
} from '../data/boons.js';
import { getUpgradableZhanfas } from '../core/runState.js';
import { YYJL_SUPPLIES } from '../data/supplies.js';
import { makeHudDraggable, applySavedHudPosition, getDefaultBattleHudPosition } from './draggableHud.js';
import {
	annotateGlossaryHtml,
	openGlossaryModal,
	hideYyjlPopover,
	installYyjlGlossaryEvents,
	RELIC_RARITY_META,
	escapeHtml,
} from './glossary.js';
import { bindMinimalTooltip, hideMinimalTooltip } from './eventView.js';
import { showMapView } from './mapView.js';

const TOPBAR_PATH_SVGS = {
	blade: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M19.5 4.5L10 14M19.5 4.5L15 5l-7.5 7.5M19.5 4.5L19 9l-7.5 7.5" />
		<path d="M6.5 11.5l6 6M7.5 16.5L4.5 19.5" />
	</svg>`,
	arcane: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="12 3 20 12 12 21 4 12" />
		<polygon points="12 7.5 16 12 12 16.5 8 12" />
		<line x1="12" y1="3" x2="12" y2="7.5" />
		<line x1="12" y1="16.5" x2="12" y2="21" />
	</svg>`,
	bulwark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3z" />
		<line x1="12" y1="7" x2="12" y2="17" />
		<line x1="8" y1="11.5" x2="16" y2="11.5" />
	</svg>`,
	eclipse: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M18.5 14.8A7.5 7.5 0 0 1 9.2 5.5a7.8 7.8 0 1 0 9.3 9.3z" />
		<line x1="15.5" y1="6.5" x2="19.5" y2="6.5" />
		<line x1="17.5" y1="4.5" x2="17.5" y2="8.5" />
	</svg>`,
};

const TOPBAR_ICONS = {
	hp: `<svg class="yyjl-topbar-stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M12 20.2L4.6 13.1a4.6 4.6 0 0 1 6.5-6.5L12 7.5l.9-.9a4.6 4.6 0 0 1 6.5 6.5L12 20.2z" /></svg>`,
	armor: `<svg class="yyjl-topbar-stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M12 3l7 3v5.4c0 4.5-3 7.9-7 9.6-4-1.7-7-5.1-7-9.6V6l7-3z" /></svg>`,
	gold: `<svg class="yyjl-topbar-stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><rect x="9.2" y="9.2" width="5.6" height="5.6" /></svg>`,
	progress: `<svg class="yyjl-topbar-progress-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><polygon points="12 3 21 12 12 21 3 12" /><circle cx="12" cy="12" r="2" /></svg>`,
	glossary: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4z" /><line x1="9" y1="8.5" x2="15" y2="8.5" /><line x1="9" y1="12.5" x2="15" y2="12.5" /></svg>`,
	build: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" /><rect x="13.5" y="4" width="6.5" height="6.5" /><rect x="4" y="13.5" width="6.5" height="6.5" /><rect x="13.5" y="13.5" width="6.5" height="6.5" /></svg>`,
	lobby: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M4 10.5L12 4l8 6.5V20H4v-9.5z" /><path d="M9.5 20v-5.5h5V20" /></svg>`,
};

/**
 * 渲染单张技能 / 强化词条 / 开局装备卡片（供战后 3 选 1、商店统一复用）
 */
export function renderOfferCardElement(offer, lib, opts = {}) {
	const info = getRewardOfferDisplay(offer, lib);
	const el = document.createElement('div');
	el.className = `yyjl-boon-card yyjl-boon-rarity-${info?.rarity || 'common'}`;
	if (!info) return el;

	const priceHtml =
		typeof opts.price === 'number'
			? `<span class="yyjl-deck-card-tag" style="color:#ffd666;border-color:rgba(255,214,102,0.55)">🪙 ${opts.price}</span>`
			: '';

	el.innerHTML = `
		<div class="yyjl-boon-card-head">
			<span class="yyjl-boon-card-icon">${info.icon}</span>
			<div style="flex:1;min-width:0;">
				<div class="yyjl-boon-card-title" style="color:${info.color};">${escapeHtml(info.name)}</div>
				<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:3px;">
					<span class="yyjl-popover-badge" style="color:${info.color};border-color:${info.color}">${escapeHtml(info.rarityLabel)}</span>
					<span class="yyjl-popover-badge" style="color:#cbd5e1;border-color:rgba(203,213,225,0.4)">${escapeHtml(info.tagLabel)}</span>
					${priceHtml}
				</div>
			</div>
		</div>
		<div class="yyjl-boon-card-desc">${annotateGlossaryHtml(info.desc)}</div>
		${info.subDesc ? `<div class="yyjl-boon-card-sub">${annotateGlossaryHtml(info.subDesc)}</div>` : ''}
	`;

	if (typeof opts.onClick === 'function') {
		el.addEventListener('click', () => opts.onClick(offer, el));
	}
	return el;
}

const MODAL_SVG_ICONS = {
	hp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M12 20.2L4.6 13.1a4.6 4.6 0 0 1 6.5-6.5L12 7.5l.9-.9a4.6 4.6 0 0 1 6.5 6.5L12 20.2z" /></svg>`,
	armor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M12 3l7 3v5.4c0 4.5-3 7.9-7 9.6-4-1.7-7-5.1-7-9.6V6l7-3z" /></svg>`,
	slots: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" /><rect x="13.5" y="4" width="6.5" height="6.5" /><rect x="4" y="13.5" width="6.5" height="6.5" /><rect x="13.5" y="13.5" width="6.5" height="6.5" /></svg>`,
	relicMetric: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><polygon points="12 3 19 8 16 20 8 20 5 8" /><line x1="5" y1="8" x2="19" y2="8" /></svg>`,
	bag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>`,
	close: `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><line x1="2" y1="2" x2="10" y2="10" /><line x1="10" y1="2" x2="2" y2="10" /></svg>`,
	map: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><circle cx="6" cy="17.5" r="2.2" /><circle cx="18" cy="6.5" r="2.2" /><path d="M8 16.2C12.5 15 11.5 9 16 7.6" /></svg>`,
	blade: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M19.5 4.5L9.5 14.5M19.5 4.5L15 5l-7 7M19.5 4.5L19 9l-7 7" /><path d="M6.5 11.5l6 6M7.5 16.5L4.5 19.5" /></svg>`,
	spark: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M12 3v18M3 12h18" /><path d="M7 7l10 10M17 7L7 17" /></svg>`,
	shield: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M12 3l7 3v5.4c0 4.5-3 7.9-7 9.6-4-1.7-7-5.1-7-9.6V6l7-3z" /></svg>`,
	moon: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M18.5 14.8A7.5 7.5 0 0 1 9.2 5.5a7.5 7.5 0 1 0 9.3 9.3z" /></svg>`,
	drop: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M12 3.5c3.8 5 6 8 6 11a6 6 0 1 1-12 0c0-3 2.2-6 6-11z" /></svg>`,
	dawn: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M4 17h16" /><path d="M7.5 17a4.5 4.5 0 0 1 9 0" /><line x1="12" y1="5" x2="12" y2="9" /><line x1="6" y1="8.5" x2="8.2" y2="10.7" /><line x1="18" y1="8.5" x2="15.8" y2="10.7" /></svg>`,
	scroll: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4z" /><line x1="9" y1="8.5" x2="15" y2="8.5" /><line x1="9" y1="12.5" x2="15" y2="12.5" /></svg>`,
	refine: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><polygon points="12 3 19.5 12 12 21 4.5 12" /><polygon points="12 7.5 15.8 12 12 16.5 8.2 12" /></svg>`,
	swords: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M19 5l-9.5 9.5M19 5h-4.5M19 5v4.5" /><path d="M7.5 12.5l4 4M8.5 15.5L5 19" /><path d="M5 5l6 6M15.5 15.5L19 19" /></svg>`,
	relic: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><polygon points="12 3 19 8 16 20 8 20 5 8" /><line x1="5" y1="8" x2="19" y2="8" /></svg>`,
	native: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><circle cx="12" cy="12" r="7.5" /><polygon points="12 7.5 15 12 12 16.5 9 12" /></svg>`,
};

const SKILL_PORTRAIT_MAP = {
	mashu: ['re_machao', 'machao'],
	qicai: ['re_huangyueying', 'huangyueying'],
	keji: ['re_lvmeng', 'lvmeng'],
	wusheng: ['re_guanyu', 'guanyu'],
	tiandu: ['re_guojia', 'guojia'],
	wushuang: ['re_lvbu', 'lvbu'],
	jijiu: ['huatuo'],
	kongcheng: ['zhugeliang'],
	tieji: ['re_machao', 'machao'],
	longdan: ['re_zhaoyun', 'zhaoyun'],
	guanxing: ['zhugeliang'],
	jianxiong: ['re_caocao', 'caocao'],
	ganglie: ['re_xiahoudun', 'xiahoudun'],
	jizhi: ['re_huangyueying', 'huangyueying'],
	fankui: ['re_simayi', 'simayi'],
	yingzi: ['re_zhouyu', 'zhouyu'],
	biyue: ['re_diaochan', 'diaochan'],
	zhiheng: ['re_sunquan', 'sunquan'],
	yiji: ['re_guojia', 'guojia'],
};

function stripModalPlainText(str) {
	return String(str || '')
		.replace(/<[^>]+>/g, '')
		.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '')
		.trim();
}

function getSkillSvgIcon(skillId, isCustom = false) {
	const id = String(skillId || '');
	if (id.includes('blade_chain') || id.includes('break_pursuit')) return MODAL_SVG_ICONS.blade;
	if (id.includes('arcane_flow') || id.includes('empty_zen')) return MODAL_SVG_ICONS.spark;
	if (id.includes('bulwark_guard') || id.includes('shadow_shield') || id.includes('armor_slam')) return MODAL_SVG_ICONS.shield;
	if (id.includes('eclipse_reap') || id.includes('shadow_forge') || id.includes('eclipse_brand')) return MODAL_SVG_ICONS.moon;
	if (id.includes('blood_siphon')) return MODAL_SVG_ICONS.drop;
	if (id.includes('first_strike')) return MODAL_SVG_ICONS.dawn;
	return isCustom ? MODAL_SVG_ICONS.blade : MODAL_SVG_ICONS.scroll;
}

function getSkillPortraitCandidates(skillId, lib) {
	if (!skillId || YYJL_CUSTOM_SKILLS[skillId]) return [];
	const base = lib?.assetURL || '';
	const resolveCharUrl = charId => {
		const info = lib?.character?.[charId];
		if (info && !Array.isArray(info) && typeof info.img === 'string' && info.img) {
			return info.img.startsWith('http') || info.img.startsWith('data:') || info.img.startsWith(base)
				? info.img
				: `${base}${info.img}`;
		}
		return `${base}image/character/${charId}.jpg`;
	};

	const mapped = SKILL_PORTRAIT_MAP[skillId];
	if (mapped && mapped.length) {
		return mapped.map(resolveCharUrl);
	}
	if (lib?.character) {
		for (const [charId, info] of Object.entries(lib.character)) {
			const skills = Array.isArray(info) ? info[3] : info?.skills;
			if (Array.isArray(skills) && skills.includes(skillId)) {
				return [resolveCharUrl(charId)];
			}
		}
	}
	return [];
}

function renderSkillCircleBadge(skillId, isCustom, lib, { accent = false, altName = '' } = {}) {
	const candidates = getSkillPortraitCandidates(skillId, lib);
	const firstSrc = candidates[0] || '';
	const hasImg = Boolean(firstSrc);
	const fallbackSvg = getSkillSvgIcon(skillId, isCustom);
	const classes = ['yyjl-skill-badge'];
	if (accent) classes.push('yyjl-skill-badge--accent');
	if (!hasImg) classes.push('is-fallback');

	return `
		<div class="${classes.join(' ')}" data-skill-badge data-candidates="${escapeHtml(JSON.stringify(candidates))}">
			<div class="yyjl-skill-badge-core">
				${hasImg ? `<img class="yyjl-skill-badge-img" src="${escapeHtml(firstSrc)}" alt="${escapeHtml(altName)}" draggable="false" />` : ''}
				<span class="yyjl-skill-badge-fallback" aria-hidden="true">${fallbackSvg}</span>
			</div>
		</div>
	`;
}

function bindSkillBadgeFallbacks(root) {
	root.querySelectorAll('[data-skill-badge]').forEach(badge => {
		const img = badge.querySelector('.yyjl-skill-badge-img');
		if (!img) {
			badge.classList.add('is-fallback');
			return;
		}
		let candidates = [];
		try {
			candidates = JSON.parse(badge.dataset.candidates || '[]');
		} catch {}
		let idx = 0;
		const onErr = () => {
			idx += 1;
			if (idx < candidates.length) {
				img.src = candidates[idx];
				return;
			}
			badge.classList.add('is-fallback');
		};
		img.addEventListener('error', onErr);
		if (img.complete && img.naturalWidth === 0) {
			onErr();
		}
	});
}

/**
 * 弹出技能槽替换 / 选择弹窗（2 列自适应网格，支持 4~6+ 扩槽滚动与待习得对比横条）
 */
export function openSkillSelectModal(skillEntries, lib, opts = {}) {
	document.querySelectorAll('.yyjl-deck-modal-root').forEach(el => el.remove());

	const entries = Array.isArray(skillEntries) ? skillEntries : [];
	const incomingId = opts.incomingSkillId || opts.incomingOffer?.id || null;
	const incomingInfo = incomingId
		? getSkillDisplayInfo(incomingId, opts.incomingSkillLevel || 1, lib)
		: null;
	const actionLabel = opts.actionLabel || (incomingInfo ? '点击替换' : '点击选择');
	const maxSlots = Number(opts.maxSlots) > 0 ? Number(opts.maxSlots) : entries.length;
	const modalTitle = incomingInfo
		? opts.shortTitle || '技能槽已满 · 选择替换目标'
		: opts.title || '选择一项技能';
	const modalSubtitle =
		opts.subtitle ||
		(incomingInfo
			? '点击要被替换的已有额外技能即可完成替换并返回地图，或点击取消返回重选'
			: '点击目标技能以确认操作');

	const backdrop = document.createElement('div');
	backdrop.className = 'yyjl-v3-modal-backdrop yyjl-deck-modal-root';
	backdrop.setAttribute('role', 'dialog');
	backdrop.setAttribute('aria-modal', 'true');
	backdrop.setAttribute('aria-label', modalTitle);

	const incomingHtml = incomingInfo
		? `
		<div class="yyjl-replace-incoming-wrap">
			<div class="yyjl-replace-incoming">
				${renderSkillCircleBadge(incomingId, incomingInfo.isCustom, lib, {
					accent: true,
					altName: stripModalPlainText(incomingInfo.name),
				})}
				<div class="yyjl-replace-incoming-info">
					<div class="yyjl-replace-incoming-top">
						<span class="yyjl-tag yyjl-tag--accent">待习得新技能</span>
						<span class="yyjl-replace-incoming-name">${escapeHtml(stripModalPlainText(incomingInfo.name))}</span>
						<span class="yyjl-tag">${incomingInfo.isCustom ? '永夜战技' : '经典技能'}</span>
					</div>
					<p class="yyjl-replace-incoming-desc">${annotateGlossaryHtml(stripModalPlainText(incomingInfo.desc))}</p>
				</div>
			</div>
		</div>`
		: '';

	const modal = document.createElement('section');
	modal.className = 'yyjl-modal-shell yyjl-modal-shell--replace';
	modal.innerHTML = `
		<header class="yyjl-modal-header">
			<div class="yyjl-modal-header-left">
				<div class="yyjl-modal-title-row">
					<h2 class="yyjl-modal-title">${escapeHtml(stripModalPlainText(modalTitle))}</h2>
				</div>
				<p class="yyjl-modal-subtitle">${escapeHtml(stripModalPlainText(modalSubtitle))}</p>
			</div>
			<button type="button" class="yyjl-modal-close">
				<span>取消</span>
			</button>
		</header>
		${incomingHtml}
		<div class="yyjl-modal-body">
			<div class="yyjl-replace-grid-head">
				<span class="yyjl-build-section-title">${escapeHtml(opts.listTitle || '已有额外技能')}</span>
				<span class="yyjl-build-section-rule" aria-hidden="true"></span>
				<span class="yyjl-build-section-count">${entries.length} / ${maxSlots} 槽位</span>
			</div>
			<div class="yyjl-replace-grid" data-role="replace-grid"></div>
		</div>
	`;

	const onKeyDown = e => {
		if (e.key === 'Escape' && opts.allowClose !== false) close();
	};
	const close = () => {
		document.removeEventListener('keydown', onKeyDown);
		hideYyjlPopover();
		backdrop.remove();
	};
	document.addEventListener('keydown', onKeyDown);
	modal.querySelector('.yyjl-modal-close').addEventListener('click', close);
	backdrop.addEventListener('click', e => {
		if (e.target === backdrop && opts.allowClose !== false) close();
	});

	const grid = modal.querySelector('[data-role="replace-grid"]');
	if (!entries.length) {
		grid.innerHTML = `<div class="yyjl-glossary-empty">暂无可选择的技能</div>`;
	} else {
		for (const entry of entries) {
			const info = getSkillDisplayInfo(entry.id, entry.level || 1, lib);
			const card = document.createElement('button');
			card.type = 'button';
			card.className = 'yyjl-replace-card';
			card.dataset.sfx = opts.selectSfx || 'buff';
			const tag = entry.isPathCore
				? '命途核心技'
				: info.isCustom
				? `永夜战技${(entry.level || 1) >= 2 ? ' · Lv2' : ''}`
				: '经典技能';
			const upgradeHtml =
				opts.showUpgradePreview && info.nextDesc
					? `
					<div class="yyjl-replace-card-upgrade">
						<span class="yyjl-level-label yyjl-level-label--refined"><span class="yyjl-num">Lv2</span> 精炼</span>
						<p class="yyjl-replace-card-desc">${annotateGlossaryHtml(stripModalPlainText(info.nextDesc))}</p>
					</div>`
					: '';

			card.innerHTML = `
				<span class="yyjl-replace-action-badge" aria-hidden="true">${escapeHtml(actionLabel)}</span>
				<div class="yyjl-replace-card-head">
					${renderSkillCircleBadge(entry.id, info.isCustom, lib, {
						altName: stripModalPlainText(info.name),
					})}
					<div class="yyjl-replace-card-meta">
						<span class="yyjl-replace-card-name">${escapeHtml(stripModalPlainText(info.name))}</span>
						<span class="yyjl-tag">${escapeHtml(tag)}</span>
					</div>
				</div>
				<p class="yyjl-replace-card-desc">${annotateGlossaryHtml(stripModalPlainText(info.desc))}</p>
				${upgradeHtml}
			`;
			card.addEventListener('click', () => {
				close();
				opts.onSelect?.(entry);
			});
			grid.appendChild(card);
		}
	}

	bindSkillBadgeFallbacks(modal);
	backdrop.appendChild(modal);
	document.body.appendChild(backdrop);
	return backdrop;
}

/**
 * 弹出「永夜战法升阶」自选弹窗（供事件等场景复用，展示当前阶 → 下一阶效果对比；取消不产生消耗）
 */
export function openZhanfaUpgradeModal(runState, lib, opts = {}) {
	document.querySelectorAll('.yyjl-deck-modal-root').forEach(el => el.remove());

	const upgradable = getUpgradableZhanfas(runState, lib);
	const modalTitle = opts.title || '永夜战法 · 升阶选择';
	const modalSubtitle =
		opts.subtitle || '选择 1 项已拥有的可升阶永夜战法立即升阶，或点击取消返回';
	const actionLabel = opts.actionLabel || '点击升阶';

	const backdrop = document.createElement('div');
	backdrop.className = 'yyjl-v3-modal-backdrop yyjl-deck-modal-root';
	backdrop.setAttribute('role', 'dialog');
	backdrop.setAttribute('aria-modal', 'true');
	backdrop.setAttribute('aria-label', modalTitle);

	const modal = document.createElement('section');
	modal.className = 'yyjl-modal-shell yyjl-modal-shell--replace';
	modal.innerHTML = `
		<header class="yyjl-modal-header">
			<div class="yyjl-modal-header-left">
				<div class="yyjl-modal-title-row">
					<h2 class="yyjl-modal-title">${escapeHtml(stripModalPlainText(modalTitle))}</h2>
				</div>
				<p class="yyjl-modal-subtitle">${escapeHtml(stripModalPlainText(modalSubtitle))}</p>
			</div>
			<button type="button" class="yyjl-modal-close">
				<span>取消</span>
			</button>
		</header>
		<div class="yyjl-modal-body">
			<div class="yyjl-replace-grid-head">
				<span class="yyjl-build-section-title">可升阶的永夜战法</span>
				<span class="yyjl-build-section-rule" aria-hidden="true"></span>
				<span class="yyjl-build-section-count">${upgradable.length} 项可升阶</span>
			</div>
			<div class="yyjl-replace-grid" data-role="zhanfa-upgrade-grid"></div>
		</div>
	`;

	let resolved = false;
	const onKeyDown = e => {
		if (e.key === 'Escape' && opts.allowClose !== false) close(true);
	};
	const close = (cancelled = false) => {
		document.removeEventListener('keydown', onKeyDown);
		hideYyjlPopover();
		backdrop.remove();
		if (cancelled && !resolved) {
			resolved = true;
			opts.onCancel?.();
		}
	};
	document.addEventListener('keydown', onKeyDown);
	modal.querySelector('.yyjl-modal-close').addEventListener('click', () => close(true));
	backdrop.addEventListener('click', e => {
		if (e.target === backdrop && opts.allowClose !== false) close(true);
	});

	const grid = modal.querySelector('[data-role="zhanfa-upgrade-grid"]');
	if (!upgradable.length) {
		grid.innerHTML = `<div class="yyjl-glossary-empty">当前没有可升阶的永夜战法</div>`;
	} else {
		for (const entry of upgradable) {
			const cur = entry.current;
			const nxt = entry.next;
			const card = document.createElement('button');
			card.type = 'button';
			card.className = 'yyjl-replace-card';
			card.dataset.sfx = opts.selectSfx || 'buff';

			card.innerHTML = `
				<span class="yyjl-replace-action-badge" aria-hidden="true">${escapeHtml(actionLabel)}</span>
				<div class="yyjl-replace-card-head">
					<div class="yyjl-skill-badge is-fallback">
						<div class="yyjl-skill-badge-core">
							<span class="yyjl-skill-badge-fallback" aria-hidden="true">${MODAL_SVG_ICONS.refine}</span>
						</div>
					</div>
					<div class="yyjl-replace-card-meta">
						<span class="yyjl-replace-card-name">${escapeHtml(cur.name)} → ${escapeHtml(nxt.name)}</span>
						<span class="yyjl-tag">${escapeHtml(cur.rarityLabel)} → ${escapeHtml(nxt.rarityLabel)}</span>
					</div>
				</div>
				<p class="yyjl-replace-card-desc">${escapeHtml(cur.desc)}</p>
				<div class="yyjl-replace-card-upgrade">
					<span class="yyjl-level-label yyjl-level-label--refined">升阶后 · ${escapeHtml(nxt.name)}</span>
					<p class="yyjl-replace-card-desc">${escapeHtml(nxt.desc)}</p>
				</div>
			`;
			card.addEventListener('click', () => {
				if (resolved) return;
				resolved = true;
				close(false);
				opts.onSelect?.(entry);
			});
			grid.appendChild(card);
		}
	}

	backdrop.appendChild(modal);
	document.body.appendChild(backdrop);
	return backdrop;
}

/**
 * 弹出当前远征构筑总览弹窗（原技能 + 命途核心技 + 额外技能槽 + 开局装备 + 常驻强化 + 战备道具）
 */
export function openBuildModal(runState, lib) {
	document.querySelectorAll('.yyjl-deck-modal-root').forEach(el => el.remove());
	if (!runState) return null;

	const backdrop = document.createElement('div');
	backdrop.className = 'yyjl-v3-modal-backdrop yyjl-deck-modal-root';
	backdrop.setAttribute('role', 'dialog');
	backdrop.setAttribute('aria-modal', 'true');
	backdrop.setAttribute('aria-label', '当前远征构筑总览');

	const charName = stripModalPlainText(lib?.translate?.[runState.character] || runState.character);
	const nativeSkillIds = getCharacterNativeSkills(runState.character, lib);
	const coreInfo = runState.pathCoreSkill
		? getSkillDisplayInfo(runState.pathCoreSkill, 2, lib)
		: null;

	const extraSkills = runState.skills || [];
	const maxSkills = runState.maxSkills || 4;
	const zhanfaIds = Array.isArray(runState.zhanfas) ? runState.zhanfas : [];
	const relicList = (runState.relics || []).map(rid => YYJL_RELICS[rid]).filter(Boolean);
	const potions = runState.potions || [];
	const maxPotions = runState.maxPotions || 3;

	const renderBuildCard = ({ name, tag, iconSvg, desc, annotate = true }) => `
		<article class="yyjl-build-card">
			<div class="yyjl-build-card-head">
				<div class="yyjl-build-card-title-wrap">
					${iconSvg}
					<h3 class="yyjl-build-card-name">${escapeHtml(stripModalPlainText(name))}</h3>
				</div>
				${tag ? `<span class="yyjl-tag">${escapeHtml(tag)}</span>` : ''}
			</div>
			<p class="yyjl-build-card-desc">${annotate ? annotateGlossaryHtml(stripModalPlainText(desc)) : escapeHtml(stripModalPlainText(desc))}</p>
		</article>
	`;

	const renderSection = (title, countText, cardsHtml, emptyNotes = []) => `
		<section class="yyjl-build-section">
			<div class="yyjl-build-section-head">
				<h3 class="yyjl-build-section-title">${escapeHtml(title)}</h3>
				<span class="yyjl-build-section-rule" aria-hidden="true"></span>
				${countText ? `<span class="yyjl-build-section-count">${escapeHtml(countText)}</span>` : ''}
			</div>
			${cardsHtml ? `<div class="yyjl-build-grid">${cardsHtml}</div>` : ''}
			${emptyNotes.map(note => `<p class="yyjl-build-empty-note">${escapeHtml(note)}</p>`).join('')}
		</section>
	`;

	// 1. 命途核心技
	const coreSectionHtml = coreInfo
		? renderSection(
				'命途核心技',
				'初始满级',
				renderBuildCard({
					name: coreInfo.name,
					tag: '命途核心',
					iconSvg: getSkillSvgIcon(runState.pathCoreSkill, true),
					desc: coreInfo.desc,
				})
		  )
		: '';

	// 2. 已装配额外技能
	const extraCardsHtml = extraSkills
		.map(entry => {
			const info = getSkillDisplayInfo(entry.id, 2, lib);
			const tag = info.isCustom ? '永夜战技' : '经典技能';
			return renderBuildCard({
				name: info.name,
				tag,
				iconSvg: getSkillSvgIcon(entry.id, info.isCustom),
				desc: info.desc,
			});
		})
		.join('');
	const extraSectionHtml = renderSection(
		'已装配额外技能',
		`${extraSkills.length} / ${maxSkills} 槽位`,
		extraCardsHtml,
		extraSkills.length ? [] : ['尚未习得额外技能，战胜精英/首领或探索事件即可获取']
	);

	// 2.5 已拥有永夜战法
	const zhanfaCardsHtml = zhanfaIds
		.map(zfId => {
			const info = getZhanfaDisplayInfo(zfId, lib);
			const tag = info.canUpgrade ? `${info.rarityLabel} · 可升阶` : info.rarityLabel;
			const descText = info.upgradeTarget
				? `${info.desc}（下一阶：${info.upgradeTarget.name}）`
				: info.desc;
			return renderBuildCard({
				name: info.name,
				tag,
				iconSvg: MODAL_SVG_ICONS.refine,
				desc: descText,
				annotate: false,
			});
		})
		.join('');
	const zhanfaSectionHtml = renderSection(
		'已拥有永夜战法',
		`${zhanfaIds.length} 项`,
		zhanfaCardsHtml,
		zhanfaIds.length ? [] : ['尚未获得永夜战法，击败敌人或造访商铺即可获取']
	);

	// 3. 已携带遗物
	const relicCardsHtml = relicList
		.map(relic => {
			const rarLabel = RELIC_RARITY_META[relic.rarity]?.label || '遗物';
			return renderBuildCard({
				name: relic.name,
				tag: rarLabel,
				iconSvg: MODAL_SVG_ICONS.relic,
				desc: relic.desc,
			});
		})
		.join('');
	const relicSectionHtml = renderSection(
		'已携带遗物',
		`${relicList.length} 件`,
		relicCardsHtml,
		relicList.length ? [] : ['尚未获得遗物，开启秘宝宝箱、击败精英或造访商铺即可获取']
	);

	// 3. 开局装备契约与常驻词条
	const equipList = Object.values(runState.startEquips || {})
		.map(cardName => Object.values(YYJL_START_EQUIPS).find(eq => eq.cardName === cardName))
		.filter(Boolean);
	const boonEntries = Object.entries(runState.boons || {}).filter(([, v]) => v > 0);
	const contractCardsHtml = [
		...equipList.map(eq =>
			renderBuildCard({
				name: eq.name,
				tag: eq.slotLabel || '装备',
				iconSvg: MODAL_SVG_ICONS.shield,
				desc: eq.desc,
			})
		),
		...boonEntries
			.map(([bid, stacks]) => {
				const b = YYJL_BOONS[bid];
				if (!b) return '';
				return renderBuildCard({
					name: b.name,
					tag: stacks > 1 ? `常驻 ×${stacks}` : '常驻强化',
					iconSvg: MODAL_SVG_ICONS.refine,
					desc: b.desc,
				});
			})
			.filter(Boolean),
	].join('');
	const contractNotes = [];
	if (!equipList.length) contractNotes.push('暂无开局装备契约');
	if (!boonEntries.length) contractNotes.push('暂无常驻强化词条');
	const contractSectionHtml = renderSection(
		'开局装备契约与常驻词条',
		String(equipList.length + boonEntries.length),
		contractCardsHtml,
		contractNotes
	);

	// 4. 随身战备道具
	const supplyCardsHtml = potions
		.map(sid => {
			const s = YYJL_SUPPLIES[sid];
			if (!s) return '';
			return renderBuildCard({
				name: s.name,
				tag: '一次性',
				iconSvg: MODAL_SVG_ICONS.swords,
				desc: s.desc,
			});
		})
		.filter(Boolean)
		.join('');
	const supplySectionHtml = renderSection(
		'随身战备道具',
		`${potions.length} / ${maxPotions}`,
		supplyCardsHtml,
		potions.length ? [] : ['暂无随身战备道具（战斗中己方出牌阶段空闲时可点击发动）']
	);

	// 0. 远征小队概览
	const squadList = Array.isArray(runState.squad) ? runState.squad : [];
	const squadCardsHtml = squadList
		.map((m, idx) => {
			const isActive = idx === (runState.activeSquadIndex || 0);
			const mName = stripModalPlainText(lib?.translate?.[m.charId] || m.charId);
			const statusTag = isActive ? '当前主战' : m.alive && m.hp > 0 ? '待命替补' : '力竭';
			return renderBuildCard({
				name: mName,
				tag: `${statusTag} · ${m.hp}/${m.maxHp}`,
				iconSvg: MODAL_SVG_ICONS.native,
				desc: isActive
					? '当前出战主将，继承全部远征技能、强化词条与遗物。'
					: m.alive && m.hp > 0
						? '可在地图左侧随时免费换上阵；主将濒死时自动临危接力（敌方全员获 1 甲摸 1 牌平衡）。'
						: '已在本幕战斗中力竭，可于篝火营地「星火复苏」或跨幕自动复苏。',
				accent: isActive,
				annotate: false,
			});
		})
		.join('');
	const squadSectionHtml =
		squadList.length > 1 || runState.isSoloRun
			? renderSection(
					runState.isSoloRun ? '孤勇旅者（单将独行）' : '远征小队',
					runState.isSoloRun ? '1 / 1' : `${squadList.length} / 2`,
					squadCardsHtml,
					runState.isSoloRun ? ['已激活「孤勇旅者」：战后金币 +20%'] : []
			  )
			: '';

	// 5. 武将原生技能
	const nativeCardsHtml = nativeSkillIds
		.map(sid => {
			const info = getSkillDisplayInfo(sid, 1, lib);
			return renderBuildCard({
				name: info.name,
				tag: '原生技',
				iconSvg: MODAL_SVG_ICONS.native,
				desc: info.desc,
				annotate: false,
			});
		})
		.join('');
	const nativeSectionHtml = renderSection(
		'武将原生技能',
		String(nativeSkillIds.length),
		nativeCardsHtml,
		nativeSkillIds.length ? [] : ['该武将暂无原生技能']
	);

	// 只读地图入口：仅在已生成路线图时提供，层数文案与地图视图保持一致
	const mapNodes = runState.map?.nodes || null;
	const currentMapNode = runState.currentNodeId ? mapNodes?.[runState.currentNodeId] : null;
	const hasMap = Boolean(mapNodes);
	const mapFloorText = currentMapNode
		? currentMapNode.type === 'boss'
			? '幕末首领'
			: `第 ${currentMapNode.row + 1} 层`
		: '';

	const modal = document.createElement('section');
	modal.className = 'yyjl-modal-shell yyjl-modal-shell--build';
	modal.innerHTML = `
		<header class="yyjl-modal-header">
			<div class="yyjl-modal-header-left">
				<div class="yyjl-modal-title-row">
					<h2 class="yyjl-modal-title">当前远征构筑总览</h2>
					<span class="yyjl-modal-title-sub">· ${escapeHtml(charName)}</span>
				</div>
				<div class="yyjl-build-metrics">
					<span class="yyjl-build-metric">
						${MODAL_SVG_ICONS.hp}
						<span>体力</span>
						<span class="yyjl-build-metric-val">${runState.hp}/${runState.maxHp}</span>
					</span>
					<span class="yyjl-build-metric-sep" aria-hidden="true"></span>
					<span class="yyjl-build-metric">
						${MODAL_SVG_ICONS.armor}
						<span>开局基础护甲</span>
						<span class="yyjl-build-metric-val">${runState.baseHujia || 0}</span>
						${runState.nextBattleHujia ? `<span class="yyjl-build-metric-extra">+${runState.nextBattleHujia} 临时</span>` : ''}
					</span>
					<span class="yyjl-build-metric-sep" aria-hidden="true"></span>
					<span class="yyjl-build-metric">
						${MODAL_SVG_ICONS.slots}
						<span>额外技能槽</span>
						<span class="yyjl-build-metric-val">${extraSkills.length}/${maxSkills}</span>
					</span>
					<span class="yyjl-build-metric-sep" aria-hidden="true"></span>
					<span class="yyjl-build-metric">
						${MODAL_SVG_ICONS.refine}
						<span>永夜战法</span>
						<span class="yyjl-build-metric-val">${zhanfaIds.length}</span>
					</span>
					<span class="yyjl-build-metric-sep" aria-hidden="true"></span>
					<span class="yyjl-build-metric">
						${MODAL_SVG_ICONS.relicMetric}
						<span>遗物</span>
						<span class="yyjl-build-metric-val">${relicList.length}</span>
					</span>
					<span class="yyjl-build-metric-sep" aria-hidden="true"></span>
					<span class="yyjl-build-metric">
						${MODAL_SVG_ICONS.bag}
						<span>战备道具</span>
						<span class="yyjl-build-metric-val">${potions.length}/${maxPotions}</span>
					</span>
				</div>
			</div>
			<div class="yyjl-modal-header-actions">
				${
					hasMap
						? `<button type="button" class="yyjl-modal-map-btn" data-act="open-map">
							${MODAL_SVG_ICONS.map}
							<span>地图</span>
							${mapFloorText ? `<span class="yyjl-modal-map-btn-floor">${escapeHtml(mapFloorText)}</span>` : ''}
						</button>`
						: ''
				}
				<button type="button" class="yyjl-modal-close">
					<span>关闭</span>
					${MODAL_SVG_ICONS.close}
				</button>
			</div>
		</header>
		<div class="yyjl-modal-body">
			<div class="yyjl-build-sections">
				${squadSectionHtml}
				${coreSectionHtml}
				${extraSectionHtml}
				${zhanfaSectionHtml}
				${relicSectionHtml}
				${contractSectionHtml}
				${supplySectionHtml}
				${nativeSectionHtml}
			</div>
		</div>
	`;

	// 只读地图预览：悬浮于构筑弹窗之上，关闭后构筑弹窗与滚动位置原样保留
	let mapPreviewOpen = false;
	const openMapPreview = () => {
		if (mapPreviewOpen) return;
		const overlay = showMapView(runState, null, {
			lib,
			preview: true,
			backLabel: '返回构筑',
			onClose: () => {
				mapPreviewOpen = false;
			},
		});
		if (!overlay) return;
		mapPreviewOpen = true;
	};

	const onKeyDown = e => {
		// 地图预览打开时 Esc 交给地图层处理（仅关闭地图，构筑弹窗保持）
		if (mapPreviewOpen) return;
		if (e.key === 'Escape') close();
	};
	const close = () => {
		document.removeEventListener('keydown', onKeyDown);
		hideYyjlPopover();
		backdrop.remove();
	};
	document.addEventListener('keydown', onKeyDown);
	modal.querySelector('.yyjl-modal-close').addEventListener('click', close);
	modal.querySelector('[data-act="open-map"]')?.addEventListener('click', openMapPreview);
	backdrop.addEventListener('click', e => {
		if (e.target === backdrop) close();
	});

	backdrop.appendChild(modal);
	document.body.appendChild(backdrop);
	return backdrop;
}

export class YyjlTopBar {
	constructor(lib, callbacks = {}) {
		this.lib = lib;
		this.callbacks = callbacks;
		this.el = null;
	}

	mount() {
		if (this.el) return;
		installYyjlGlossaryEvents();
		this.el = document.createElement('div');
		this.el.className = 'yyjl-topbar';
		this.el.style.display = 'none';

		this.leftBox = document.createElement('div');
		this.leftBox.className = 'yyjl-topbar-left';

		this.rightBox = document.createElement('div');
		this.rightBox.className = 'yyjl-topbar-right';

		this.el.appendChild(this.leftBox);
		this.el.appendChild(this.rightBox);
		document.body.appendChild(this.el);

		const isBattle = () => document.body.dataset.yyjlBattle === '1';
		makeHudDraggable(this.rightBox, 'hud_topbar_right', { lib: this.lib, game, isEnabled: isBattle });
	}

	show() {
		this.mount();
		this.el.style.display = 'flex';
	}

	hide() {
		hideMinimalTooltip(true);
		if (this.el) this.el.style.display = 'none';
	}

	render(runState, liveHp = null, displayFloor = null) {
		if (!runState) {
			this.hide();
			return;
		}
		this.show();
		hideMinimalTooltip(true);

		const charName = this.lib.translate[runState.character] || runState.character;
		const actInfo = YYJL_ACTS[runState.act] || YYJL_ACTS[1];
		const hpNow = liveHp !== null ? liveHp : runState.hp;
		const floorNow = displayFloor !== null ? displayFloor : runState.floor;
		const shieldText = runState.nextBattleHujia
			? `${runState.baseHujia || 0}+${runState.nextBattleHujia}`
			: `${runState.baseHujia || 0}`;
		const progressText = `${actInfo.name} · 第 ${floorNow} 层${runState.ascension > 0 ? ` · A${runState.ascension}` : ''}`;

		const pathDef = YYJL_PATHS[runState.pathId] || YYJL_PATHS.blade;
		const pathSvg = TOPBAR_PATH_SVGS[pathDef.id] || TOPBAR_PATH_SVGS.blade;

		this.leftBox.innerHTML = `
			<span class="yyjl-topbar-char">${escapeHtml(charName)}</span>
			<span class="yyjl-topbar-sep" aria-hidden="true"></span>
			<div class="yyjl-topbar-stats">
				<span class="yyjl-topbar-stat" title="当前体力 / 体力上限">
					${TOPBAR_ICONS.hp}
					<span>${hpNow}/${runState.maxHp}</span>
				</span>
				<span class="yyjl-topbar-stat" title="每场战斗开局自带的基础护甲">
					${TOPBAR_ICONS.armor}
					<span class="yyjl-topbar-stat-label">甲</span>
					<span>${shieldText}</span>
				</span>
				<span class="yyjl-topbar-stat" title="当前持有的永夜古币">
					${TOPBAR_ICONS.gold}
					<span>${runState.gold}</span>
				</span>
			</div>
			<span class="yyjl-topbar-sep yyjl-topbar-sep-progress" aria-hidden="true"></span>
			<span class="yyjl-topbar-progress">
				${TOPBAR_ICONS.progress}
				<span>${escapeHtml(progressText)}</span>
			</span>
			<button
				type="button"
				class="yyjl-topbar-path"
				data-role="path-badge"
				aria-label="当前命途：${escapeHtml(pathDef.name)}"
			>${pathSvg}</button>
		`;

		const pathBadge = this.leftBox.querySelector('[data-role="path-badge"]');
		if (pathBadge) {
			const coreSk = YYJL_CUSTOM_SKILLS[pathDef.coreSkill];
			const starterRelic = YYJL_RELICS[pathDef.starterRelic];
			const relicCount = (runState.relics || []).length;
			const extraParts = [];
			if (coreSk) extraParts.push(`命途技「${coreSk.name}」`);
			if (starterRelic) extraParts.push(`起始遗物「${starterRelic.name}」`);
			if (relicCount > 0) extraParts.push(`已携带遗物 ${relicCount} 件`);
			bindMinimalTooltip(pathBadge, () => ({
				title: pathDef.name,
				category: '当前命途',
				desc: `${pathDef.subtitle}。${pathDef.desc}`,
				extra: extraParts.join(' · '),
			}));
		}

		const skillCount = (runState.skills || []).length;
		const maxSkills = runState.maxSkills || 4;
		this.rightBox.innerHTML = `
			<button type="button" class="yyjl-topbar-btn" data-act="glossary">
				${TOPBAR_ICONS.glossary}
				<span>图鉴</span>
			</button>
			<button type="button" class="yyjl-topbar-btn" data-act="build">
				${TOPBAR_ICONS.build}
				<span>构筑</span>
				<span class="yyjl-topbar-btn-num">(${skillCount}/${maxSkills})</span>
			</button>
			<button type="button" class="yyjl-topbar-btn" data-act="lobby" data-sfx="back">
				${TOPBAR_ICONS.lobby}
				<span>大厅</span>
			</button>
		`;

		this.rightBox.querySelector('[data-act="glossary"]')?.addEventListener('click', () => {
			hideMinimalTooltip(true);
			openGlossaryModal({
				lib: this.lib,
				ownedRelics: runState.relics || [],
			});
		});
		this.rightBox.querySelector('[data-act="build"]')?.addEventListener('click', () => {
			hideMinimalTooltip(true);
			openBuildModal(runState, this.lib);
		});
		this.rightBox.querySelector('[data-act="lobby"]')?.addEventListener('click', () => {
			hideYyjlPopover();
			hideMinimalTooltip(true);
			this.callbacks.onReturnLobby?.();
		});

		const inBattle = document.body.dataset.yyjlBattle === '1';
		applySavedHudPosition(this.leftBox, 'hud_topbar_left', this.lib, false);
		const syncRightBoxPos = () => {
			const nowInBattle = document.body.dataset.yyjlBattle === '1';
			applySavedHudPosition(
				this.rightBox,
				'hud_topbar_right',
				this.lib,
				nowInBattle,
				nowInBattle ? el => getDefaultBattleHudPosition('hud_topbar_right', el, game) : null
			);
		};
		syncRightBoxPos();
		if (inBattle) {
			requestAnimationFrame(syncRightBoxPos);
		}
	}
}
