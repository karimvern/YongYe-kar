/**
 * 《永夜将临》v2 统一名词词典、自动高亮注解、悬浮/点击解释气泡（Popover）与图鉴弹窗
 * 适配无名杀原生肉鸽体系：战技与强化、遗物、随身战备道具、核心机制、敌方词条
 */

import {
	YYJL_CUSTOM_SKILLS,
	YYJL_CLASSIC_SKILLS,
	YYJL_BOONS,
	YYJL_START_EQUIPS,
	BOON_RARITY_META,
	ZHANFA_RARITY_META,
	getSkillDisplayInfo,
	getZhanfaDisplayInfo,
} from '../data/boons.js';
import { YYJL_ZHANFA_BOND_LIST, formatBondTiersPlainText } from '../data/bonds.js';
import { YYJL_RELICS } from '../data/relics.js';
import { YYJL_SUPPLIES } from '../data/supplies.js';
import { YYJL_ENEMY_AFFIXES } from '../data/enemies.js';
import { YYJL_SHADOW_CARD, YYJL_WEATHERS, YYJL_CHARGE_SKILLS } from '../data/curses.js';
import { getSemanticIconSpec } from './semanticIcons.js';
import {
	getSkillPortraitCandidates,
	getZhanfaImageCandidates,
	bindMediaCardFallbacks,
} from './cardMedia.js';

export const GLOSSARY_CATEGORIES = [
	{ id: 'all', label: '全部名词', color: '#e9d5ff' },
	{ id: 'skill', label: '永夜战技', color: '#67e8f9' },
	{ id: 'zhanfa', label: '永夜战法', color: '#c084fc' },
	{ id: 'bond', label: '战法羁绊', color: '#f59e0b' },
	{ id: 'classic_skill', label: '经典技能', color: '#60a5fa' },
	{ id: 'boon', label: '强化与契约', color: '#69f0ae' },
	{ id: 'relic', label: '遗物图鉴', color: '#d8b4fe' },
	{ id: 'supply', label: '战备道具', color: '#ffd166' },
	{ id: 'mechanic', label: '核心机制', color: '#93c5fd' },
	{ id: 'enemy', label: '敌方词条', color: '#ff8787' },
];

const SUBFILTER_CONFIGS = {
	zhanfa: [
		{ id: 'all', label: '全部稀有度' },
		{ id: 'common', label: '普通' },
		{ id: 'rare', label: '稀有' },
		{ id: 'epic', label: '史诗' },
		{ id: 'legend', label: '传说' },
	],
	classic_skill: [
		{ id: 'all', label: '全部稀有度' },
		{ id: 'common', label: '普通' },
		{ id: 'uncommon', label: '罕见' },
		{ id: 'rare', label: '稀有' },
	],
};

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
		desc: '优先抵消等量伤害（无法抵挡体力流失）。每场战斗开始自动获得等同于开局基础护甲的护甲；自第 2 回合起，你的回合开始时护甲自然衰减 1 点（遗物「星铁徽章」可免疫流失）；敌方护甲不会自然衰减。',
		aliases: ['基础护甲'],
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
		key: 'mechanic:zhanfa',
		category: 'mechanic',
		categoryLabel: '核心机制',
		name: '永夜战法',
		icon: '✦',
		color: '#c084fc',
		desc: '独立于技能槽之外的持续战斗增益（分为普通 / 稀有 / 史诗 / 传说四档），可通过战后三选一与永夜商铺获取，在每场战斗开局自动生效。',
		extra: '可在篝火营地「战法升阶」及特定事件中选择可升阶的已拥有永夜战法升至更高阶形态。',
		aliases: ['战法升阶'],
	});
	add({
		key: 'mechanic:enchant',
		category: 'mechanic',
		categoryLabel: '核心机制',
		name: '附魔卡牌',
		icon: '✨',
		color: '#69f0ae',
		desc: '通过「星辉符印」「星纹刻笔」「织星秘匣」等遗物为手牌赋予可见附魔标签（增伤 / 结算 / 回复 / 摸牌），使用该牌时自动触发并消耗附魔效果。',
		extra: '增伤：伤害+1（仅附魔伤害牌）；结算：额外结算一次（仅附魔基本牌或普通锦囊牌）；回复：回复1点体力；摸牌：摸2张牌。',
		aliases: ['附魔', '增伤', '结算'],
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
	add({
		key: 'mechanic:shadow',
		category: 'mechanic',
		categoryLabel: '永夜侵蚀',
		name: '蚀影',
		icon: '🌑',
		color: '#c084fc',
		desc: YYJL_SHADOW_CARD.desc,
		extra: '击杀携带【蚀影】词条的敌方自动消散 1 张；使用战备道具【净夜清光符】或战技【炼影为刃】可主动净化；首领遗物【噬影提灯】可将【蚀影】转化为增伤与护甲。',
		aliases: ['【蚀影】', '永夜侵蚀'],
	});
	add({
		key: 'mechanic:charge',
		category: 'mechanic',
		categoryLabel: '核心机制',
		name: '永夜蓄能',
		icon: '⚡',
		color: '#fbbf24',
		desc: '携带蓄能技的敌人每回合开始蓄能 +1；蓄能满时将立即释放强力终结技。普通战斗的敌人也携带蓄能技，但其蓄能层数 +1（触发门槛更高）。',
		extra: '单回合对其造成 ≥2 点伤害，或击穿其护甲归零即可触发【破防打断】！',
		aliases: ['蓄能'],
	});
	add({
		key: 'mechanic:break',
		category: 'mechanic',
		categoryLabel: '核心机制',
		name: '破防',
		icon: '💥',
		color: '#67e8f9',
		desc: '敌方蓄能层数>0时，单回合对其造成 ≥2 点伤害或将其护甲击穿至 0，立即清空其当前蓄能并令其下回合摸牌阶段摸牌数 -1；同时你摸 1 张牌，该敌人随机 1 个非锁定技本回合失效，并陷入【破防】状态（受到伤害 +1），持续至该敌方下回合开始前。',
		extra: '破防持续时间：持续至该敌方下回合开始前解除（其下回合摸牌 -1 仍正常结算）。战备道具【破阵雷楔】可直接对全体敌方触发破防；破防态下的深渊双子无法触发双生复活。',
		aliases: ['破防打断'],
	});
	add({
		key: 'mechanic:weather',
		category: 'mechanic',
		categoryLabel: '核心机制',
		name: '战场天象',
		icon: '🌌',
		color: '#a78bfa',
		desc: '在地图节点提前预告的环境异变规则，进入战斗后持续作用于全场，考验玩家临场变阵与路线取舍。',
	});
	add({
		key: 'mechanic:disable_equip',
		category: 'mechanic',
		categoryLabel: '永夜侵蚀',
		name: '废除装备栏',
		icon: '🔨',
		color: '#fb923c',
		desc: '装备栏被废除后，该栏位无法再置入装备牌。敌人/天象/A16 施加的废除仅持续本场战斗；事件契约施加的废除可在篝火营地净化修复。',
	});
	add({
		key: 'mechanic:squad',
		category: 'mechanic',
		categoryLabel: '远征小队',
		name: '星穹征召',
		icon: '👥',
		color: '#c8b38a',
		desc: '第一幕开局将从将池随机抽取 3 名武将供你征召 1 名替补（全队上限 1 主将 + 1 替补），共享全套远征构筑。可在地图随时战前换将。',
		aliases: ['远征小队', '战前换将'],
	});
	add({
		key: 'mechanic:relay',
		category: 'mechanic',
		categoryLabel: '远征小队',
		name: '濒死接力',
		icon: '🔄',
		color: '#67e8f9',
		desc: '主将在战斗中濒死无法自救时，若替补存活则自动临危接力：原主将力竭退场，替补携带共享构筑登场、净化手牌【蚀影】、获得 2 点护甲并补牌至 4 张；敌方存活全员同步获 1 甲摸 1 牌以维持平衡。',
		extra: '力竭成员可于篝火营地「星火复苏」复活，或于跨幕休整时自动复苏。',
	});
	add({
		key: 'mechanic:solo',
		category: 'mechanic',
		categoryLabel: '远征小队',
		name: '孤勇旅者',
		icon: '⚔️',
		color: '#f5c451',
		desc: '在第一幕星穹征召中放弃招募替补（或开启异象【孤星独行】），保持单将独行：战后金币 +20% 并立即获赠 1 件随机战备道具。',
		aliases: ['孤勇独行'],
	});
	add({
		key: 'mechanic:anomaly',
		category: 'mechanic',
		categoryLabel: '长线挑战',
		name: '永夜异象',
		icon: '✦',
		color: '#d8b4fe',
		desc: '开局可自由叠加的特殊规则词条（共 10 种），可提升挑战星级并解锁成就墙里程碑；每日/每周星穹试炼也会固定携带特定异象组合。',
		aliases: ['星穹试炼'],
	});
	add({
		key: 'mechanic:seat_order',
		category: 'mechanic',
		categoryLabel: '核心机制',
		name: '随机座次与后手护佑',
		icon: '🎲',
		color: '#fbbf24',
		desc: '除第一幕第 1 层热身战外，普通战斗将随机打乱敌方站位与 1 号位先手角色；精英与首领战固定敌方先手。',
		extra: '在普通战斗中，仅当玩家随机到 3 号位及以后时触发【后手护佑】：开局额外摸 2 张牌。',
		aliases: ['随机座次', '后手护佑'],
	});
	add({
		key: 'mechanic:bounty',
		category: 'mechanic',
		categoryLabel: '核心机制',
		name: '战局悬赏',
		icon: '⭐',
		color: '#34d399',
		desc: '约半数普通战斗开局随机附带 1 条可选副目标（3 轮速胜 / 无伤取胜 / 单回合 ≥3 伤 / 破防或无蚀影），达成后战后自动发放额外金币、战备道具、回复或稀有度升级。',
		extra: '悬赏为纯额外奖励，未达成不会受到任何惩罚。',
		aliases: ['悬赏'],
	});

	// 2. 永夜原创战技（初始即为满级强度）
	for (const sk of Object.values(YYJL_CUSTOM_SKILLS)) {
		const rar = BOON_RARITY_META[sk.rarity] || BOON_RARITY_META.uncommon;
		add({
			key: `skill:${sk.id}`,
			category: 'skill',
			categoryLabel: sk.isPathCore ? '命途核心技' : '永夜战技',
			name: sk.name,
			icon: sk.icon || '⚡',
			color: rar.color,
			desc: sk.desc,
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
			extra: r.tradeoff || '',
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

	// 6. 敌方词条（10 种纯无名杀风格）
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

	// 7. 敌方蓄能技
	for (const ch of Object.values(YYJL_CHARGE_SKILLS)) {
		add({
			key: `charge:${ch.id}`,
			category: 'enemy',
			categoryLabel: '永夜蓄能技',
			name: ch.name,
			icon: '⚡',
			color: ch.color || '#fbbf24',
			desc: ch.desc,
			extra: '破防条件（其蓄能>0时）：单回合对其造成 ≥2 伤害，或将其护甲击穿归零即可清空蓄能并令其下回合摸牌 -1；破防后你摸 1 张牌，该敌人随机 1 个非锁定技本回合失效，且破防状态（受到伤害 +1）持续至该敌方下回合开始前。',
		});
	}

	// 8. 战场天象
	for (const w of Object.values(YYJL_WEATHERS)) {
		add({
			key: `weather:${w.id}`,
			category: 'mechanic',
			categoryLabel: '战场天象',
			name: w.name,
			icon: '🌌',
			color: w.color || '#c084fc',
			desc: w.desc,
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
	pop.style.setProperty('--yyjl-pop-accent', entry.color || '#c8b38a');

	const counterBadgeHtml = opts.counter
		? `<span class="yyjl-popover-title-counter">${escapeHtml(opts.counter)}</span>`
		: '';
	const extraHtml = entry.extra
		? `<div class="yyjl-popover-upgrade">${escapeHtml(entry.extra)}</div>`
		: '';
	const closeBtnHtml = opts.pin
		? `<button type="button" class="yyjl-popover-close" aria-label="关闭">×</button>`
		: '';

	const related = extractRelatedTerms(`${entry.desc || ''} ${entry.extra || ''}`, [entry.key], 3);
	const entryIconSpec = getSemanticIconSpec(entry.key, '', {
		rarity: entry.rarity,
		color: entry.color,
		className: 'yyjl-popover-svg-icon',
	});
	const relatedHtml = related.length
		? `<div class="yyjl-popover-related">
			${related
				.map(r => {
					const rSpec = getSemanticIconSpec(r.key, '', {
						rarity: r.rarity,
						color: r.color,
						className: 'yyjl-popover-sub-svg-icon',
					});
					return `<div class="yyjl-popover-sub" style="--yyjl-pop-accent:${rSpec.color}">
					<div class="yyjl-popover-sub-head">
						<span class="yyjl-popover-sub-name"><span class="yyjl-popover-sub-icon">${rSpec.svg}</span><span>${escapeHtml(r.name)}</span></span>
						<span class="yyjl-popover-badge">${escapeHtml(r.categoryLabel || '关联词条')}</span>
					</div>
					<div class="yyjl-popover-sub-desc">${escapeHtml(r.desc)}</div>
				</div>`;
				})
				.join('')}
		</div>`
		: '';

	pop.innerHTML = `
		<div class="yyjl-popover-main">
			<div class="yyjl-popover-head">
				<span class="yyjl-popover-title">
					<span class="yyjl-popover-icon" style="--yyjl-icon-accent:${entryIconSpec.color}">${entryIconSpec.svg}</span>
					<span>${escapeHtml(entry.name)}</span>
					${counterBadgeHtml}
				</span>
				<div class="yyjl-popover-head-right">
					<span class="yyjl-popover-badge">${escapeHtml(entry.categoryLabel || '说明')}</span>
					${closeBtnHtml}
				</div>
			</div>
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

function getGlossaryIconHtml(item) {
	const spec = getSemanticIconSpec(item?.key || '', '', {
		rarity: item?.rarity,
		color: item?.color,
	});
	return `<span class="yyjl-glossary-card-icon" style="--yyjl-icon-accent:${escapeHtml(spec.color)}" aria-hidden="true">${spec.svg}</span>`;
}

/**
 * 构建图鉴弹窗专用的永夜战法条目（不注入全局自动高亮词典）
 */
function buildZhanfaGlossaryEntries(lib) {
	const mgr = lib?.yyZhanfa || globalThis?.lib?.yyZhanfa;
	if (!mgr || typeof mgr.getList !== 'function') return [];
	const ids = mgr.getList(false).filter(id => !mgr.isYyjlBanned?.(id));
	return ids.map(id => {
		const info = getZhanfaDisplayInfo(id, lib);
		const rarMeta = ZHANFA_RARITY_META[info.rarity] || ZHANFA_RARITY_META.common;
		const extra = info.upgradeTarget
			? `可升阶 → ${info.upgradeTarget.name}（${info.upgradeTarget.rarityLabel}）：${info.upgradeTarget.desc}`
			: '';
		return {
			key: `zhanfa:${info.id}`,
			itemId: info.id,
			category: 'zhanfa',
			categoryLabel: `${rarMeta.label}战法`,
			name: info.name,
			rarity: info.rarity,
			color: rarMeta.color,
			desc: info.desc,
			extra,
			extraLabel: '升阶',
			tags: info.tags || [],
			tagBadges: info.tagBadges || [],
			media: {
				kind: 'zhanfa',
				candidates: getZhanfaImageCandidates(info, lib),
				alt: `永夜战法：${info.name}`,
			},
		};
	});
}

/**
 * 构建图鉴弹窗专用的战法羁绊条目
 */
function buildBondGlossaryEntries(lib) {
	const mgr = lib?.yyZhanfa || globalThis?.lib?.yyZhanfa;
	return YYJL_ZHANFA_BOND_LIST.map(def => {
		const memberIds = mgr?.getByTag ? mgr.getByTag(def.id, false) : [];
		const familySet = new Set();
		for (const id of memberIds) {
			if (mgr?.isYyjlBanned?.(id)) continue;
			const fam = mgr?.getFamily ? mgr.getFamily(id, true) : id;
			familySet.add(fam || id);
		}
		const tierNums = (def.tiers || []).map(t => t.count).join('/');
		const catLabel =
			def.category === 'specialty' ? '精专羁绊' : def.category === 'faction' ? '阵营羁绊' : '主轴羁绊';
		return {
			key: `bond:${def.id}`,
			itemId: def.id,
			category: 'bond',
			categoryLabel: `${catLabel} · ${tierNums}`,
			name: `羁绊 · ${def.name}`,
			rarity: def.category === 'faction' ? 'legend' : def.category === 'specialty' ? 'rare' : 'epic',
			color: def.color,
			desc: formatBondTiersPlainText(def.id, 0).replace(/\n/g, ' ｜ '),
			extra: `${def.desc}${familySet.size ? `（当前池收录 ${familySet.size} 组战法）` : ''}`,
			extraLabel: def.subtitle || '说明',
		};
	});
}

/**
 * 构建图鉴弹窗专用的经典技能池条目（不注入全局自动高亮词典）
 */
function buildClassicSkillGlossaryEntries(lib) {
	const entries = [];
	for (const sk of YYJL_CLASSIC_SKILLS) {
		if (lib?.skill && !lib.skill[sk.id]) continue;
		const info = getSkillDisplayInfo(sk.id, 1, lib);
		const rarMeta = BOON_RARITY_META[sk.rarity] || BOON_RARITY_META.uncommon;
		entries.push({
			key: `skill:${sk.id}`,
			itemId: sk.id,
			category: 'classic_skill',
			categoryLabel: `${rarMeta.label}技能`,
			name: info.name,
			rarity: sk.rarity,
			color: rarMeta.color,
			desc: info.desc,
			media: {
				kind: 'portrait',
				candidates: getSkillPortraitCandidates(sk.id, lib),
				alt: `经典技能：${info.name}`,
			},
		});
	}
	return entries;
}

/**
 * 弹出《永夜图鉴与规则手册》浮层弹窗（极简单层重构版）
 */
export function openGlossaryModal(opts = {}) {
	hideYyjlPopover();
	document.querySelectorAll('.yyjl-glossary-modal-root').forEach(el => el.remove());

	const lib = opts.lib || globalThis?.lib || null;
	const ownedRelicSet = new Set(opts.ownedRelics || []);
	const ownedZhanfaSet = new Set(opts.ownedZhanfas || []);
	const ownedSkillSet = new Set(opts.ownedSkills || []);

	const baseEntries = Array.from(getYyjlGlossary().values());
	const zhanfaEntries = buildZhanfaGlossaryEntries(lib);
	const bondEntries = buildBondGlossaryEntries(lib);
	const classicSkillEntries = buildClassicSkillGlossaryEntries(lib);
	const allEntries = [...baseEntries, ...zhanfaEntries, ...bondEntries, ...classicSkillEntries];

	let activeCat = GLOSSARY_CATEGORIES.some(c => c.id === opts.initialCat) ? opts.initialCat : 'all';
	let activeSubRarity = 'all';
	let activeSubBond = 'all';
	let keyword = '';

	const backdrop = document.createElement('div');
	backdrop.className = 'yyjl-v3-modal-backdrop yyjl-glossary-modal-root';
	backdrop.setAttribute('role', 'dialog');
	backdrop.setAttribute('aria-modal', 'true');
	backdrop.setAttribute('aria-label', '永夜图鉴与规则手册');

	const modal = document.createElement('section');
	modal.className = 'yyjl-modal-shell yyjl-modal-shell--glossary';

	const renderSubbar = () => {
		const subbarEl = modal.querySelector('[data-role="glossary-subbar"]');
		if (!subbarEl) return;
		const chips = SUBFILTER_CONFIGS[activeCat];
		if (!chips) {
			subbarEl.classList.add('is-hidden');
			subbarEl.innerHTML = '';
			return;
		}
		const catEntries = allEntries.filter(item => item.category === activeCat);
		const countMap = { all: catEntries.length };
		for (const item of catEntries) {
			countMap[item.rarity] = (countMap[item.rarity] || 0) + 1;
		}
		let bondFilterHtml = '';
		if (activeCat === 'zhanfa') {
			const bondCounts = { all: catEntries.length };
			for (const item of catEntries) {
				for (const t of item.tags || []) {
					bondCounts[t] = (bondCounts[t] || 0) + 1;
				}
			}
			const bondChips = [
				{ id: 'all', label: '全部羁绊', color: '' },
				...YYJL_ZHANFA_BOND_LIST.map(b => ({ id: b.id, label: b.name, color: b.color })),
			];
			bondFilterHtml = `
				<div class="yyjl-glossary-subchips yyjl-glossary-bondchips" role="tablist" aria-label="羁绊筛选">
					${bondChips
						.map(
							chip =>
								`<button type="button" class="yyjl-glossary-subchip${activeSubBond === chip.id ? ' is-active' : ''}" data-sub-bond="${chip.id}" role="tab" aria-selected="${activeSubBond === chip.id}"${chip.color ? ` style="--bond-color:${escapeHtml(chip.color)}"` : ''}>${escapeHtml(chip.label)} <span class="yyjl-glossary-subchip-num">${bondCounts[chip.id] || 0}</span></button>`
						)
						.join('')}
				</div>
			`;
		}
		subbarEl.classList.remove('is-hidden');
		subbarEl.innerHTML = `
			<div class="yyjl-glossary-subbar-rows">
				<div class="yyjl-glossary-subbar-top">
					<div class="yyjl-glossary-subchips" role="tablist" aria-label="稀有度筛选">
						${chips
							.map(
								chip =>
									`<button type="button" class="yyjl-glossary-subchip${activeSubRarity === chip.id ? ' is-active' : ''}" data-sub-rarity="${chip.id}" role="tab" aria-selected="${activeSubRarity === chip.id}">${escapeHtml(chip.label)} <span class="yyjl-glossary-subchip-num">${countMap[chip.id] || 0}</span></button>`
							)
							.join('')}
					</div>
					<span class="yyjl-glossary-subcount" data-role="glossary-count"></span>
				</div>
				${bondFilterHtml}
			</div>
		`;
		subbarEl.querySelectorAll('[data-sub-rarity]').forEach(btn => {
			btn.addEventListener('click', () => {
				activeSubRarity = btn.dataset.subRarity || 'all';
				renderSubbar();
				renderBody();
			});
		});
		subbarEl.querySelectorAll('[data-sub-bond]').forEach(btn => {
			btn.addEventListener('click', () => {
				activeSubBond = btn.dataset.subBond || 'all';
				renderSubbar();
				renderBody();
			});
		});
	};

	const renderBody = () => {
		const kw = keyword.trim().toLowerCase();
		const filtered = allEntries.filter(item => {
			if (activeCat !== 'all' && item.category !== activeCat) return false;
			if (SUBFILTER_CONFIGS[activeCat] && activeSubRarity !== 'all' && item.rarity !== activeSubRarity) {
				return false;
			}
			if (activeCat === 'zhanfa' && activeSubBond !== 'all') {
				if (!Array.isArray(item.tags) || !item.tags.includes(activeSubBond)) return false;
			}
			if (!kw) return true;
			const tagNames = (item.tagBadges || []).map(b => b.name).join(' ');
			const hay = `${item.name} ${item.desc || ''} ${item.extra || ''} ${item.categoryLabel || ''} ${tagNames}`.toLowerCase();
			return hay.includes(kw);
		});

		const countEl = modal.querySelector('[data-role="glossary-count"]');
		if (countEl) {
			countEl.textContent = `显示 ${filtered.length} 项`;
		}

		const listEl = modal.querySelector('[data-role="glossary-list"]');
		if (!filtered.length) {
			listEl.innerHTML = `<div class="yyjl-glossary-empty">未找到匹配的图鉴条目</div>`;
			return;
		}
		listEl.innerHTML = filtered
			.map(item => {
				const isOwned =
					(item.category === 'relic' && ownedRelicSet.has(item.key.replace(/^relic:/, ''))) ||
					(item.category === 'zhanfa' && ownedZhanfaSet.has(item.itemId)) ||
					((item.category === 'skill' || item.category === 'classic_skill') &&
						ownedSkillSet.has(item.itemId || item.key.replace(/^skill:/, '')));
				const ownedTag = isOwned ? `<span class="yyjl-tag yyjl-tag--accent">已持有</span>` : '';

				let bodyHtml = '';
				if (item.extra) {
					const extraLabel = item.extraLabel || (item.category === 'relic' ? '代价' : '说明');
					bodyHtml = `
						<div class="yyjl-glossary-levels">
							<div class="yyjl-glossary-level">
								<p class="yyjl-glossary-card-desc">${escapeHtml(item.desc)}</p>
							</div>
							<div class="yyjl-glossary-level">
								<span class="yyjl-level-label yyjl-level-label--refined">${escapeHtml(extraLabel)}</span>
								<p class="yyjl-glossary-card-desc">${escapeHtml(item.extra)}</p>
							</div>
						</div>`;
				} else {
					bodyHtml = `<p class="yyjl-glossary-card-desc">${escapeHtml(item.desc)}</p>`;
				}

				if (item.media) {
					const candidates = Array.isArray(item.media.candidates) ? item.media.candidates : [];
					const firstSrc = candidates[0] || '';
					const hasImg = Boolean(firstSrc);
					const spec = getSemanticIconSpec(item.key || '', '', {
						rarity: item.rarity,
						color: item.color,
					});
					const cardCls = ['yyjl-glossary-card', 'yyjl-glossary-card--media'];
					if (!hasImg) cardCls.push('is-fallback');
					if (spec.color) cardCls.push('has-icon-accent');
					const accentStyle = spec.color
						? ` style="--yyjl-icon-accent:${escapeHtml(spec.color)}"`
						: '';
					return `
					<article class="${cardCls.join(' ')}" data-media-kind="${escapeHtml(item.media.kind || '')}" data-candidates="${escapeHtml(JSON.stringify(candidates))}"${accentStyle}>
						<div class="yyjl-glossary-card-media">
							${
								hasImg
									? `<img class="yyjl-glossary-card-media-img" src="${escapeHtml(firstSrc)}" alt="${escapeHtml(item.media.alt || item.name)}" loading="lazy" decoding="async" draggable="false" />`
									: ''
							}
							<span class="yyjl-glossary-card-media-fallback" aria-hidden="true">${spec.svg}</span>
						</div>
						<div class="yyjl-glossary-card-main">
							<div class="yyjl-glossary-card-head">
								<div class="yyjl-glossary-card-title-wrap">
									<h3 class="yyjl-glossary-card-name">${escapeHtml(item.name)}</h3>
								</div>
								<div class="yyjl-glossary-card-tags">
									${(item.tagBadges || [])
										.map(
											b =>
												`<span class="yyjl-tag yyjl-tag--bond" style="--bond-color:${escapeHtml(b.color)};--bond-accent:${escapeHtml(b.accent)}">${escapeHtml(b.name)}</span>`
										)
										.join('')}
									${ownedTag}
									<span class="yyjl-tag">${escapeHtml(item.categoryLabel)}</span>
								</div>
							</div>
							${bodyHtml}
						</div>
					</article>`;
				}

				return `
				<article class="yyjl-glossary-card">
					<div class="yyjl-glossary-card-head">
						<div class="yyjl-glossary-card-title-wrap">
							${getGlossaryIconHtml(item)}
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

		bindMediaCardFallbacks(listEl, '.yyjl-glossary-card--media', '.yyjl-glossary-card-media-img');
	};

	modal.innerHTML = `
		<header class="yyjl-modal-header">
			<div class="yyjl-modal-header-left">
				<div class="yyjl-modal-title-row">
					<h2 class="yyjl-modal-title">永夜图鉴与规则手册</h2>
				</div>
				<p class="yyjl-modal-subtitle">查看全部永夜战技、永夜战法、经典技能池、常驻强化、遗物、战备道具与敌方词条</p>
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
		<div class="yyjl-glossary-subbar is-hidden" data-role="glossary-subbar"></div>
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
			activeSubRarity = 'all';
			activeSubBond = 'all';
			modal.querySelectorAll('[data-cat]').forEach(b => {
				const active = b.dataset.cat === activeCat;
				b.classList.toggle('is-active', active);
				b.setAttribute('aria-selected', String(active));
			});
			renderSubbar();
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

	renderSubbar();
	renderBody();
	backdrop.appendChild(modal);
	document.body.appendChild(backdrop);
	return backdrop;
}
