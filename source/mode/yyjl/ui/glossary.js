/**
 * 《永夜将临》v2 统一名词词典、自动高亮注解、悬浮/点击解释气泡（Popover）与图鉴弹窗
 * 适配无名杀原生肉鸽体系：战技与强化、遗物、随身战备道具、核心机制、敌方词条
 */

import { YYJL_CUSTOM_SKILLS, YYJL_BOONS, YYJL_START_EQUIPS, BOON_RARITY_META } from '../data/boons.js';
import { YYJL_RELICS } from '../data/relics.js';
import { YYJL_SUPPLIES } from '../data/supplies.js';
import { YYJL_ENEMY_AFFIXES } from '../data/enemies.js';

export const GLOSSARY_CATEGORIES = [
	{ id: 'all', label: '全部名词', color: '#e9d5ff' },
	{ id: 'skill', label: '永夜战技', color: '#67e8f9' },
	{ id: 'boon', label: '强化与契约', color: '#69f0ae' },
	{ id: 'relic', label: '遗物图鉴', color: '#d8b4fe' },
	{ id: 'supply', label: '战备道具', color: '#ffd166' },
	{ id: 'mechanic', label: '核心机制', color: '#93c5fd' },
	{ id: 'enemy', label: '敌方词条', color: '#ff8787' },
];

export const RELIC_RARITY_META = {
	starter: { label: '起始遗物', color: '#67e8f9' },
	common: { label: '普通遗物', color: '#cbd5e1' },
	uncommon: { label: '罕见遗物', color: '#60a5fa' },
	rare: { label: '稀有遗物', color: '#ffd166' },
	boss: { label: '首领遗物', color: '#f472b6' },
};

export function escapeHtml(str) {
	return String(str ?? '')
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

function escapeRegExp(str) {
	return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

let cachedGlossary = null;
let cachedMatcher = null;

/**
 * 构建完整 v2 名词词典
 */
export function getYyjlGlossary() {
	if (cachedGlossary) return cachedGlossary;

	const map = new Map();
	const add = entry => {
		if (!entry?.key) return;
		map.set(entry.key, {
			aliases: [],
			...entry,
		});
	};

	// 1. 核心机制
	add({
		key: 'mechanic:hujia',
		category: 'mechanic',
		categoryLabel: '核心机制',
		name: '护甲',
		icon: '🛡️',
		color: '#60a5fa',
		desc: '优先抵消等量伤害（无法抵挡体力流失）。每场战斗开始自动获得你的开局基础护甲；自第 2 回合起，你的回合开始时护甲自然衰减 1 点（遗物「星铁徽章」可免疫流失）。',
		aliases: ['基础护甲', '临时护甲'],
	});
	add({
		key: 'mechanic:supply',
		category: 'mechanic',
		categoryLabel: '核心机制',
		name: '战备道具',
		icon: '🎒',
		color: '#ffd166',
		desc: '随身携带的一次性道具（默认上限 3 件）。在战斗内己方出牌阶段空闲时，点击战备道具栏即可立即发动并消耗，不占用出牌次数。',
		aliases: ['随身战备道具'],
	});
	add({
		key: 'mechanic:refine',
		category: 'mechanic',
		categoryLabel: '核心机制',
		name: '精炼',
		icon: '✨',
		color: '#69f0ae',
		desc: '在篝火营地或特定事件中，可将命途核心技及永夜原创战技由 Lv1 精炼至 Lv2，大幅增强战斗收益。',
		aliases: ['精炼顿悟', 'Lv2'],
	});
	add({
		key: 'mechanic:equip_contract',
		category: 'mechanic',
		categoryLabel: '核心机制',
		name: '开局装备契约',
		icon: '⚔️',
		color: '#f5c451',
		desc: '每场战斗开局摸牌后，自动为你装备对应的武器、防具或坐骑；同类装备槽位以最新契约覆盖。',
		aliases: ['开局装备'],
	});

	// 2. 永夜原创战技
	for (const sk of Object.values(YYJL_CUSTOM_SKILLS)) {
		const rar = BOON_RARITY_META[sk.rarity] || BOON_RARITY_META.uncommon;
		add({
			key: `skill:${sk.id}`,
			category: 'skill',
			categoryLabel: sk.isPathCore ? '命途核心技' : '永夜战技',
			name: sk.name,
			icon: sk.icon || '⚡',
			color: rar.color,
			desc: `Lv1：${sk.descLv1}`,
			extra: `Lv2（精炼）：${sk.descLv2}`,
			descLv1: sk.descLv1,
			descLv2: sk.descLv2,
		});
	}

	// 3. 常驻强化词条 & 开局装备契约
	for (const b of Object.values(YYJL_BOONS)) {
		const rar = BOON_RARITY_META[b.rarity] || BOON_RARITY_META.common;
		add({
			key: `boon:${b.id}`,
			category: 'boon',
			categoryLabel: `常驻强化 · ${rar.label}`,
			name: b.name,
			icon: b.icon || '✨',
			color: rar.color,
			desc: b.desc,
		});
	}
	for (const eq of Object.values(YYJL_START_EQUIPS)) {
		const rar = BOON_RARITY_META[eq.rarity] || BOON_RARITY_META.uncommon;
		add({
			key: `equip:${eq.id}`,
			category: 'boon',
			categoryLabel: `开局${eq.slotLabel} · ${rar.label}`,
			name: eq.name,
			icon: eq.icon || '🗡️',
			color: rar.color,
			desc: eq.desc,
		});
	}

	// 4. 遗物
	for (const r of Object.values(YYJL_RELICS)) {
		const rar = RELIC_RARITY_META[r.rarity] || RELIC_RARITY_META.common;
		add({
			key: `relic:${r.id}`,
			category: 'relic',
			categoryLabel: rar.label,
			name: r.name,
			icon: r.icon || '💎',
			color: rar.color,
			rarity: r.rarity,
			desc: r.desc,
		});
	}

	// 5. 随身战备道具
	for (const s of Object.values(YYJL_SUPPLIES)) {
		add({
			key: `supply:${s.id}`,
			category: 'supply',
			categoryLabel: '战备道具',
			name: s.name,
			icon: s.icon || '💊',
			color: s.color || '#ffd166',
			desc: s.desc,
		});
	}

	// 6. 敌方词条（纯无名杀风格）
	for (const aff of Object.values(YYJL_ENEMY_AFFIXES)) {
		add({
			key: `affix:${aff.id}`,
			category: 'enemy',
			categoryLabel: '敌方词条',
			name: aff.name,
			icon: aff.icon || '⚡',
			color: '#fbbf24',
			desc: aff.desc,
		});
	}

	cachedGlossary = map;
	return map;
}

export function getGlossaryEntry(key) {
	if (!key) return null;
	return getYyjlGlossary().get(key) || null;
}

function getTermMatcher() {
	if (cachedMatcher) return cachedMatcher;
	const glossary = getYyjlGlossary();
	const tokenToEntry = new Map();
	const tokens = [];

	for (const entry of glossary.values()) {
		const names = [entry.name, ...(entry.aliases || [])].filter(Boolean);
		for (const t of names) {
			if (t.length < 2) continue;
			if (!tokenToEntry.has(t)) {
				tokenToEntry.set(t, entry);
				tokens.push(t);
			}
		}
	}

	tokens.sort((a, b) => b.length - a.length);
	const regex = tokens.length ? new RegExp(tokens.map(escapeRegExp).join('|'), 'g') : null;
	cachedMatcher = { regex, tokenToEntry };
	return cachedMatcher;
}

/**
 * 将纯文本中的永夜将临专有名词自动包裹为可点击/悬停解释的高亮标签
 */
export function annotateGlossaryHtml(text, opts = {}) {
	const str = String(text ?? '');
	if (!str) return '';
	const { regex, tokenToEntry } = getTermMatcher();
	if (!regex) return escapeHtml(str);

	const excludeSet = new Set(opts.excludeKeys || []);
	regex.lastIndex = 0;
	let out = '';
	let lastIdx = 0;
	let match;

	while ((match = regex.exec(str)) !== null) {
		const word = match[0];
		const entry = tokenToEntry.get(word);
		if (!entry || excludeSet.has(entry.key)) continue;

		if (match.index > lastIdx) {
			out += escapeHtml(str.slice(lastIdx, match.index));
		}
		out += `<span class="yyjl-term" data-yyjl-term="${escapeHtml(entry.key)}" role="button" tabindex="0" style="--yyjl-term-color:${entry.color || '#d8b4fe'}">${escapeHtml(word)}</span>`;
		lastIdx = match.index + word.length;
	}
	if (lastIdx < str.length) {
		out += escapeHtml(str.slice(lastIdx));
	}
	return out;
}

export function hasGlossaryTerms(text) {
	const { regex } = getTermMatcher();
	if (!regex) return false;
	regex.lastIndex = 0;
	return regex.test(String(text ?? ''));
}

export function extractRelatedTerms(text, excludeKeys = [], limit = 3) {
	const str = String(text ?? '');
	if (!str) return [];
	const { regex, tokenToEntry } = getTermMatcher();
	if (!regex) return [];

	const exclude = new Set(excludeKeys);
	const seen = new Set();
	const related = [];
	regex.lastIndex = 0;
	let match;
	while ((match = regex.exec(str)) !== null) {
		const entry = tokenToEntry.get(match[0]);
		if (!entry || exclude.has(entry.key) || seen.has(entry.key)) continue;
		seen.add(entry.key);
		related.push(entry);
		if (related.length >= limit) break;
	}
	return related;
}

// ===== 悬浮/点击名词解释气泡（Popover） =====
let activePopoverEl = null;
let activeAnchorEl = null;
let isPinned = false;
let hoverCloseTimer = null;
let eventsInstalled = false;

function isCoarsePointer() {
	return Boolean(window.matchMedia?.('(pointer: coarse)')?.matches || 'ontouchstart' in window);
}

function positionPopover(popEl, anchorEl) {
	if (!popEl || !anchorEl) return;
	const rect = anchorEl.getBoundingClientRect();
	const vw = window.innerWidth;
	const vh = window.innerHeight;
	const margin = 10;

	popEl.style.left = '0px';
	popEl.style.top = '0px';
	const pw = popEl.offsetWidth || 300;
	const ph = popEl.offsetHeight || 120;

	let left = rect.left + rect.width / 2 - pw / 2;
	left = Math.max(margin, Math.min(vw - pw - margin, left));

	let top = rect.bottom + 8;
	if (top + ph > vh - margin) {
		top = rect.top - ph - 8;
	}
	top = Math.max(margin, Math.min(vh - ph - margin, top));

	popEl.style.left = `${Math.round(left)}px`;
	popEl.style.top = `${Math.round(top)}px`;
}

export function showGlossaryPopover(anchorEl, entry, opts = {}) {
	if (!anchorEl || !entry) return;
	clearTimeout(hoverCloseTimer);
	hideYyjlPopover();

	const pop = document.createElement('div');
	pop.className = 'yyjl-popover';
	pop.style.setProperty('--yyjl-pop-accent', entry.color || 'rgba(216, 180, 254, 0.65)');

	const counterText = opts.counter
		? `<div class="yyjl-popover-live">当前充能进度：<b>${escapeHtml(opts.counter)}</b></div>`
		: '';
	const extraHtml = entry.extra
		? `<div class="yyjl-popover-upgrade">${escapeHtml(entry.extra)}</div>`
		: '';
	const closeBtnHtml = opts.pin
		? `<button type="button" class="yyjl-popover-close" aria-label="关闭">×</button>`
		: '';

	const related = extractRelatedTerms(`${entry.desc || ''} ${entry.extra || ''}`, [entry.key], 3);
	const relatedHtml = related.length
		? `<div class="yyjl-popover-related">
			${related
				.map(
					r => `<div class="yyjl-popover-sub">
					<div class="yyjl-popover-sub-head">
						<span style="color:${r.color || '#d8b4fe'};">${r.icon || '✦'} ${escapeHtml(r.name)}</span>
						<span class="yyjl-popover-badge" style="color:${r.color || '#d8b4fe'};border-color:${r.color || '#d8b4fe'}">${escapeHtml(r.categoryLabel || '关联词条')}</span>
					</div>
					<div class="yyjl-popover-sub-desc">${escapeHtml(r.desc)}</div>
				</div>`
				)
				.join('')}
		</div>`
		: '';

	pop.innerHTML = `
		<div class="yyjl-popover-main">
			<div class="yyjl-popover-head">
				<span class="yyjl-popover-title" style="color:${entry.color || '#e9d5ff'};">
					<span class="yyjl-popover-icon">${entry.icon || '✦'}</span>
					<span>${escapeHtml(entry.name)}</span>
				</span>
				<div style="display:flex;align-items:center;gap:6px;">
					<span class="yyjl-popover-badge" style="color:${entry.color || '#d8b4fe'};border-color:${entry.color || '#d8b4fe'}">${escapeHtml(entry.categoryLabel || '说明')}</span>
					${closeBtnHtml}
				</div>
			</div>
			${counterText}
			<div class="yyjl-popover-desc">${escapeHtml(entry.desc || '')}</div>
			${extraHtml}
		</div>
		${relatedHtml}
	`;

	pop.querySelector('.yyjl-popover-close')?.addEventListener('click', e => {
		e.stopPropagation();
		hideYyjlPopover();
	});
	pop.addEventListener('mouseenter', () => clearTimeout(hoverCloseTimer));
	pop.addEventListener('mouseleave', () => {
		if (!isPinned) {
			hoverCloseTimer = setTimeout(() => hideYyjlPopover(), 140);
		}
	});
	pop.addEventListener('click', e => e.stopPropagation());

	document.body.appendChild(pop);
	activePopoverEl = pop;
	activeAnchorEl = anchorEl;
	isPinned = Boolean(opts.pin);
	positionPopover(pop, anchorEl);
}

export function hideYyjlPopover() {
	clearTimeout(hoverCloseTimer);
	if (activePopoverEl) {
		activePopoverEl.remove();
		activePopoverEl = null;
	}
	activeAnchorEl = null;
	isPinned = false;
}

export function installYyjlGlossaryEvents() {
	if (eventsInstalled) return;
	eventsInstalled = true;

	document.addEventListener(
		'pointerover',
		e => {
			if (isCoarsePointer() || isPinned) return;
			const target = e.target?.closest?.('[data-yyjl-term]');
			if (!target) return;
			const entry = getGlossaryEntry(target.dataset.yyjlTerm);
			if (!entry) return;
			showGlossaryPopover(target, entry, {
				pin: false,
				counter: target.dataset.yyjlCounter || '',
			});
		},
		true
	);

	document.addEventListener(
		'pointerout',
		e => {
			if (isCoarsePointer() || isPinned) return;
			const target = e.target?.closest?.('[data-yyjl-term]');
			if (!target) return;
			const toEl = e.relatedTarget;
			if (activePopoverEl && toEl && activePopoverEl.contains(toEl)) return;
			hoverCloseTimer = setTimeout(() => hideYyjlPopover(), 140);
		},
		true
	);

	document.addEventListener(
		'click',
		e => {
			const termEl = e.target?.closest?.('[data-yyjl-term]');
			if (termEl) {
				e.preventDefault();
				e.stopPropagation();
				const entry = getGlossaryEntry(termEl.dataset.yyjlTerm);
				if (!entry) return;
				if (isPinned && activeAnchorEl === termEl) {
					hideYyjlPopover();
				} else {
					showGlossaryPopover(termEl, entry, {
						pin: true,
						counter: termEl.dataset.yyjlCounter || '',
					});
				}
				return;
			}
			if (activePopoverEl && !activePopoverEl.contains(e.target)) {
				hideYyjlPopover();
			}
		},
		true
	);
}

const GLOSSARY_SVG_ICONS = {
	shield: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M12 3l7 3v5.4c0 4.5-3 7.9-7 9.6-4-1.7-7-5.1-7-9.6V6l7-3z" /></svg>`,
	bag: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>`,
	refine: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><polygon points="12 3 19.5 12 12 21 4.5 12" /><polygon points="12 7.5 15.8 12 12 16.5 8.2 12" /></svg>`,
	swords: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M19 5l-9.5 9.5M19 5h-4.5M19 5v4.5" /><path d="M7.5 12.5l4 4M8.5 15.5L5 19" /><path d="M5 5l6 6M15.5 15.5L19 19" /></svg>`,
	blade: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M19.5 4.5L9.5 14.5M19.5 4.5L15 5l-7 7M19.5 4.5L19 9l-7 7" /><path d="M6.5 11.5l6 6M7.5 16.5L4.5 19.5" /></svg>`,
	spark: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M12 3v18M3 12h18" /><path d="M7 7l10 10M17 7L7 17" /></svg>`,
	moon: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M18.5 14.8A7.5 7.5 0 0 1 9.2 5.5a7.5 7.5 0 1 0 9.3 9.3z" /></svg>`,
	drop: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M12 3.5c3.8 5 6 8 6 11a6 6 0 1 1-12 0c0-3 2.2-6 6-11z" /></svg>`,
	dawn: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M4 17h16" /><path d="M7.5 17a4.5 4.5 0 0 1 9 0" /><line x1="12" y1="5" x2="12" y2="9" /><line x1="6" y1="8.5" x2="8.2" y2="10.7" /><line x1="18" y1="8.5" x2="15.8" y2="10.7" /></svg>`,
	scroll: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4z" /><line x1="9" y1="8.5" x2="15" y2="8.5" /><line x1="9" y1="12.5" x2="15" y2="12.5" /></svg>`,
	relic: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M7 4h10v4a5 5 0 0 1-10 0V4z" /><line x1="12" y1="13" x2="12" y2="19" /><line x1="8" y1="19" x2="16" y2="19" /></svg>`,
	enemy: `<svg class="yyjl-card-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><polygon points="12 3 20 8 18 18 12 21 6 18 4 8" /><line x1="9" y1="11" x2="11" y2="11" /><line x1="13" y1="11" x2="15" y2="11" /><line x1="10" y1="15.5" x2="14" y2="15.5" /></svg>`,
};

function getGlossarySvgIcon(item) {
	const key = String(item?.key || '');
	if (key === 'mechanic:hujia') return GLOSSARY_SVG_ICONS.shield;
	if (key === 'mechanic:supply') return GLOSSARY_SVG_ICONS.bag;
	if (key === 'mechanic:refine') return GLOSSARY_SVG_ICONS.refine;
	if (key === 'mechanic:equip_contract') return GLOSSARY_SVG_ICONS.swords;
	if (key.includes('blade_chain')) return GLOSSARY_SVG_ICONS.blade;
	if (key.includes('arcane_flow')) return GLOSSARY_SVG_ICONS.spark;
	if (key.includes('bulwark_guard')) return GLOSSARY_SVG_ICONS.shield;
	if (key.includes('eclipse_reap')) return GLOSSARY_SVG_ICONS.moon;
	if (key.includes('blood_siphon')) return GLOSSARY_SVG_ICONS.drop;
	if (key.includes('first_strike')) return GLOSSARY_SVG_ICONS.dawn;
	if (key.startsWith('equip:')) return GLOSSARY_SVG_ICONS.shield;
	if (item?.category === 'boon') return GLOSSARY_SVG_ICONS.refine;
	if (item?.category === 'relic') return GLOSSARY_SVG_ICONS.relic;
	if (item?.category === 'supply') return GLOSSARY_SVG_ICONS.swords;
	if (item?.category === 'enemy') return GLOSSARY_SVG_ICONS.enemy;
	if (item?.category === 'skill') return GLOSSARY_SVG_ICONS.blade;
	return GLOSSARY_SVG_ICONS.scroll;
}

/**
 * 弹出《永夜图鉴与规则手册》浮层弹窗（极简单层重构版）
 */
export function openGlossaryModal(opts = {}) {
	hideYyjlPopover();
	document.querySelectorAll('.yyjl-glossary-modal-root').forEach(el => el.remove());

	const ownedRelicSet = new Set(opts.ownedRelics || []);
	const allEntries = Array.from(getYyjlGlossary().values());

	let activeCat = 'all';
	let keyword = '';

	const backdrop = document.createElement('div');
	backdrop.className = 'yyjl-v3-modal-backdrop yyjl-glossary-modal-root';
	backdrop.setAttribute('role', 'dialog');
	backdrop.setAttribute('aria-modal', 'true');
	backdrop.setAttribute('aria-label', '永夜图鉴与规则手册');

	const modal = document.createElement('section');
	modal.className = 'yyjl-modal-shell yyjl-modal-shell--glossary';

	const renderBody = () => {
		const kw = keyword.trim().toLowerCase();
		const filtered = allEntries.filter(item => {
			if (activeCat !== 'all' && item.category !== activeCat) return false;
			if (!kw) return true;
			const hay = `${item.name} ${item.desc || ''} ${item.extra || ''} ${item.descLv1 || ''} ${item.descLv2 || ''} ${item.categoryLabel || ''}`.toLowerCase();
			return hay.includes(kw);
		});

		const listEl = modal.querySelector('[data-role="glossary-list"]');
		if (!filtered.length) {
			listEl.innerHTML = `<div class="yyjl-glossary-empty">未找到匹配的图鉴条目</div>`;
			return;
		}
		listEl.innerHTML = filtered
			.map(item => {
				const ownedTag =
					item.category === 'relic' && ownedRelicSet.has(item.key.replace(/^relic:/, ''))
						? `<span class="yyjl-tag yyjl-tag--accent">已持有</span>`
						: '';

				let bodyHtml = '';
				if (item.descLv1 && item.descLv2) {
					bodyHtml = `
						<div class="yyjl-glossary-levels">
							<div class="yyjl-glossary-level">
								<span class="yyjl-level-label">Lv1</span>
								<p class="yyjl-glossary-card-desc">${escapeHtml(item.descLv1)}</p>
							</div>
							<div class="yyjl-glossary-level">
								<span class="yyjl-level-label yyjl-level-label--refined"><span class="yyjl-num">Lv2</span> 精炼</span>
								<p class="yyjl-glossary-card-desc">${escapeHtml(item.descLv2)}</p>
							</div>
						</div>`;
				} else if (item.extra) {
					const cleanExtra = String(item.extra).replace(/^Lv2（精炼）：/, '');
					bodyHtml = `
						<div class="yyjl-glossary-levels">
							<div class="yyjl-glossary-level">
								<p class="yyjl-glossary-card-desc">${escapeHtml(item.desc)}</p>
							</div>
							<div class="yyjl-glossary-level">
								<span class="yyjl-level-label yyjl-level-label--refined"><span class="yyjl-num">Lv2</span> 精炼</span>
								<p class="yyjl-glossary-card-desc">${escapeHtml(cleanExtra)}</p>
							</div>
						</div>`;
				} else {
					bodyHtml = `<p class="yyjl-glossary-card-desc">${escapeHtml(item.desc)}</p>`;
				}

				return `
				<article class="yyjl-glossary-card">
					<div class="yyjl-glossary-card-head">
						<div class="yyjl-glossary-card-title-wrap">
							${getGlossarySvgIcon(item)}
							<h3 class="yyjl-glossary-card-name">${escapeHtml(item.name)}</h3>
						</div>
						<div class="yyjl-glossary-card-tags">
							${ownedTag}
							<span class="yyjl-tag">${escapeHtml(item.categoryLabel)}</span>
						</div>
					</div>
					${bodyHtml}
				</article>`;
			})
			.join('');
	};

	modal.innerHTML = `
		<header class="yyjl-modal-header">
			<div class="yyjl-modal-header-left">
				<div class="yyjl-modal-title-row">
					<h2 class="yyjl-modal-title">永夜图鉴与规则手册</h2>
				</div>
				<p class="yyjl-modal-subtitle">查看全部永夜战技、常驻强化、开局装备契约、遗物、战备道具与敌方词条</p>
			</div>
			<button type="button" class="yyjl-modal-close">
				<span>关闭</span>
				<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
					<line x1="2" y1="2" x2="10" y2="10" />
					<line x1="10" y1="2" x2="2" y2="10" />
				</svg>
			</button>
		</header>
		<div class="yyjl-glossary-toolbar">
			<div class="yyjl-glossary-tabs" data-role="cats" role="tablist" aria-label="图鉴分类">
				${GLOSSARY_CATEGORIES.map(
					c =>
						`<button type="button" class="yyjl-glossary-tab${c.id === activeCat ? ' is-active' : ''}" role="tab" aria-selected="${c.id === activeCat}" data-cat="${c.id}">${escapeHtml(c.label)}</button>`
				).join('')}
			</div>
			<div class="yyjl-glossary-search">
				<svg class="yyjl-glossary-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true">
					<circle cx="10.5" cy="10.5" r="6.5" />
					<line x1="15.4" y1="15.4" x2="20.5" y2="20.5" />
				</svg>
				<input type="text" class="yyjl-glossary-search-input" data-role="search" placeholder="搜索名词或效果..." autocomplete="off" />
				<button type="button" class="yyjl-glossary-search-clear is-hidden" data-role="search-clear" aria-label="清空搜索">
					<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
						<line x1="2.5" y1="2.5" x2="9.5" y2="9.5" />
						<line x1="9.5" y1="2.5" x2="2.5" y2="9.5" />
					</svg>
				</button>
			</div>
		</div>
		<div class="yyjl-modal-body">
			<div class="yyjl-glossary-grid" data-role="glossary-list"></div>
		</div>
	`;

	const onKeyDown = e => {
		if (e.key === 'Escape') close();
	};
	const close = () => {
		document.removeEventListener('keydown', onKeyDown);
		hideYyjlPopover();
		backdrop.remove();
		opts.onClose?.();
	};
	document.addEventListener('keydown', onKeyDown);
	modal.querySelector('.yyjl-modal-close').addEventListener('click', close);
	backdrop.addEventListener('click', e => {
		if (e.target === backdrop) close();
	});

	modal.querySelectorAll('[data-cat]').forEach(btn => {
		btn.addEventListener('click', () => {
			activeCat = btn.dataset.cat;
			modal.querySelectorAll('[data-cat]').forEach(b => {
				const active = b.dataset.cat === activeCat;
				b.classList.toggle('is-active', active);
				b.setAttribute('aria-selected', String(active));
			});
			renderBody();
		});
	});

	const searchInput = modal.querySelector('[data-role="search"]');
	const searchClear = modal.querySelector('[data-role="search-clear"]');
	searchInput.addEventListener('input', e => {
		keyword = e.target.value || '';
		searchClear.classList.toggle('is-hidden', !keyword);
		renderBody();
	});
	searchClear.addEventListener('click', () => {
		keyword = '';
		searchInput.value = '';
		searchClear.classList.add('is-hidden');
		searchInput.focus();
		renderBody();
	});

	renderBody();
	backdrop.appendChild(modal);
	document.body.appendChild(backdrop);
	return backdrop;
}
