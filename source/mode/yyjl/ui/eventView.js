/**
 * 《永夜将临》第三批重构：通用事件与抉择界面
 * 同时覆盖「开局/跨幕赐福（永夜先知 / 星穹古神）」与「局内随机事件（?）」两类场景，
 * 完整包含“选择态”与“结算态”，并导出极简单层词条 Tooltip 供顶栏命途图标复用。
 */

import { lib as coreLib, _status } from '../../../../../../noname.js';
import { YYJL_RELICS } from '../data/relics.js';
import {
	YYJL_BOONS,
	YYJL_START_EQUIPS,
	YYJL_CLASSIC_SKILLS,
	getSkillDisplayInfo,
	getZhanfaDisplayInfo,
} from '../data/boons.js';
import { YYJL_SUPPLIES } from '../data/supplies.js';
import { getUpgradableZhanfas } from '../core/runState.js';
import { openZhanfaUpgradeModal } from './topBar.js';
import { getYyjlGlossary, hideYyjlPopover, escapeHtml } from './glossary.js';

// =====================================================================
// 1. 抽象几何线性 SVG 暗纹库（严格单色细线，仅作左区 4% 透明度背景托底）
// =====================================================================
const WATERMARK_SVGS = {
	opening: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square">
		<circle cx="200" cy="200" r="168" stroke-dasharray="3 9" />
		<circle cx="200" cy="200" r="126" />
		<circle cx="200" cy="200" r="56" />
		<path d="M36 200 Q200 76 364 200 Q200 324 36 200 Z" />
		<polygon points="200,144 256,200 200,256 144,200" />
		<line x1="200" y1="16" x2="200" y2="384" stroke-dasharray="2 10" />
		<line x1="16" y1="200" x2="384" y2="200" stroke-dasharray="2 10" />
		<circle cx="200" cy="200" r="14" />
	</svg>`,
	scrolls: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square">
		<rect x="64" y="64" width="272" height="272" />
		<rect x="104" y="104" width="192" height="192" stroke-dasharray="4 8" />
		<polygon points="200,32 368,200 200,368 32,200" />
		<line x1="140" y1="64" x2="140" y2="336" />
		<line x1="200" y1="64" x2="200" y2="336" />
		<line x1="260" y1="64" x2="260" y2="336" />
		<circle cx="200" cy="200" r="78" />
		<circle cx="200" cy="200" r="22" />
	</svg>`,
	altar: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square">
		<circle cx="200" cy="200" r="158" stroke-dasharray="4 8" />
		<polygon points="200,48 332,276 68,276" />
		<polygon points="200,352 332,124 68,124" />
		<circle cx="200" cy="200" r="62" />
		<circle cx="200" cy="200" r="16" />
	</svg>`,
	armorer: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square">
		<circle cx="200" cy="200" r="150" stroke-dasharray="3 9" />
		<line x1="72" y1="72" x2="328" y2="328" />
		<line x1="328" y1="72" x2="72" y2="328" />
		<polygon points="200,64 292,156 200,336 108,156" />
		<rect x="156" y="156" width="88" height="88" />
	</svg>`,
	vault: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square">
		<rect x="56" y="56" width="288" height="288" />
		<rect x="96" y="96" width="208" height="208" />
		<circle cx="200" cy="200" r="88" stroke-dasharray="4 8" />
		<circle cx="200" cy="200" r="34" />
		<line x1="200" y1="56" x2="200" y2="166" />
		<line x1="200" y1="234" x2="200" y2="344" />
		<line x1="56" y1="200" x2="166" y2="200" />
		<line x1="234" y1="200" x2="344" y2="200" />
	</svg>`,
	spring: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square">
		<circle cx="200" cy="200" r="164" stroke-dasharray="3 9" />
		<circle cx="200" cy="200" r="120" />
		<circle cx="200" cy="200" r="76" stroke-dasharray="2 6" />
		<circle cx="200" cy="200" r="32" />
		<path d="M52 248 Q126 212 200 248 T348 248" />
		<path d="M76 284 Q138 256 200 284 T324 284" />
	</svg>`,
};

// =====================================================================
// 2. 单色线性 SVG 图标集（零 Emoji）
// =====================================================================
const OUTCOME_ICONS = {
	hp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><path d="M12 20.2L4.6 13.1a4.6 4.6 0 0 1 6.5-6.5L12 7.5l.9-.9a4.6 4.6 0 0 1 6.5 6.5L12 20.2z" /></svg>`,
	armor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><path d="M12 3l7 3v5.4c0 4.5-3 7.9-7 9.6-4-1.7-7-5.1-7-9.6V6l7-3z" /></svg>`,
	gold: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><circle cx="12" cy="12" r="8.5" /><rect x="9.2" y="9.2" width="5.6" height="5.6" /></svg>`,
	skill: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><polygon points="12 3 20 12 12 21 4 12" /><polygon points="12 8 15.5 12 12 16 8.5 12" /></svg>`,
	relic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><polygon points="12 3 19 8 16 20 8 20 5 8" /><line x1="5" y1="8" x2="19" y2="8" /></svg>`,
	slot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><rect x="4" y="4" width="16" height="16" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" /></svg>`,
	boon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><polygon points="12 3 14.8 9.2 21 12 14.8 14.8 12 21 9.2 14.8 3 12 9.2 9.2" /></svg>`,
	supply: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" /></svg>`,
	leave: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="13 6 19 12 13 18" /></svg>`,
};

const INFO_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
	<circle cx="12" cy="12" r="9" />
	<line x1="12" y1="10.5" x2="12" y2="16" />
	<line x1="12" y1="7.5" x2="12.01" y2="7.5" />
</svg>`;

const ARROW_RIGHT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
	<path d="M5 12h14M13 6l6 6-6 6" />
</svg>`;

// =====================================================================
// 3. 全局单例极简单层 Tooltip（供事件高亮词条与顶栏命途图标共用）
// =====================================================================
let tooltipEl = null;
let tooltipTitleEl = null;
let tooltipCatEl = null;
let tooltipDescEl = null;
let tooltipTiersEl = null;
let tooltipExtraEl = null;
let activeAnchorEl = null;
let isTooltipPinned = false;
let globalListenersReady = false;

function ensureTooltipDom() {
	if (tooltipEl && document.body.contains(tooltipEl)) return tooltipEl;
	tooltipEl = document.createElement('div');
	tooltipEl.className = 'yyjl-ev-tooltip';
	tooltipEl.setAttribute('role', 'tooltip');
	tooltipEl.setAttribute('aria-hidden', 'true');
	tooltipEl.innerHTML = `
		<div class="yyjl-ev-tooltip-head">
			<span class="yyjl-ev-tooltip-title"></span>
			<span class="yyjl-ev-tooltip-cat"></span>
		</div>
		<p class="yyjl-ev-tooltip-desc"></p>
		<div class="yyjl-ev-tooltip-tiers is-hidden"></div>
		<p class="yyjl-ev-tooltip-extra is-hidden"></p>
	`;
	tooltipTitleEl = tooltipEl.querySelector('.yyjl-ev-tooltip-title');
	tooltipCatEl = tooltipEl.querySelector('.yyjl-ev-tooltip-cat');
	tooltipDescEl = tooltipEl.querySelector('.yyjl-ev-tooltip-desc');
	tooltipTiersEl = tooltipEl.querySelector('.yyjl-ev-tooltip-tiers');
	tooltipExtraEl = tooltipEl.querySelector('.yyjl-ev-tooltip-extra');
	document.body.appendChild(tooltipEl);

	if (!globalListenersReady) {
		globalListenersReady = true;
		document.addEventListener('click', e => {
			if (!isTooltipPinned) return;
			if (tooltipEl && tooltipEl.contains(e.target)) return;
			if (activeAnchorEl && activeAnchorEl.contains(e.target)) return;
			hideMinimalTooltip(true);
		});
		document.addEventListener('keydown', e => {
			if (e.key === 'Escape') hideMinimalTooltip(true);
		});
		window.addEventListener('resize', () => {
			if (activeAnchorEl && tooltipEl?.classList.contains('is-visible')) {
				positionMinimalTooltip(activeAnchorEl);
			}
		});
	}
	return tooltipEl;
}

function positionMinimalTooltip(anchorEl) {
	if (!tooltipEl || !anchorEl) return;
	const rect = anchorEl.getBoundingClientRect();
	const pad = 12;
	const tipW = tooltipEl.offsetWidth || 304;
	const tipH = tooltipEl.offsetHeight || 110;

	let left = rect.left + rect.width / 2 - tipW / 2;
	left = Math.max(pad, Math.min(window.innerWidth - tipW - pad, left));

	// 优先展示在词条上方；空间不足则翻转至下方
	let top = rect.top - tipH - 10;
	if (top < 56) {
		top = rect.bottom + 10;
	}
	top = Math.max(pad, Math.min(window.innerHeight - tipH - pad, top));

	tooltipEl.style.left = `${Math.round(left)}px`;
	tooltipEl.style.top = `${Math.round(top)}px`;
}

export function showMinimalTooltip(anchorEl, entry, pinned = false) {
	if (!anchorEl || !entry) return;
	ensureTooltipDom();

	if (activeAnchorEl && activeAnchorEl !== anchorEl) {
		activeAnchorEl.classList.remove('is-active');
	}
	activeAnchorEl = anchorEl;
	isTooltipPinned = Boolean(pinned);
	activeAnchorEl.classList.add('is-active');

	tooltipTitleEl.textContent = stripEmojis(entry.title || entry.name || '');
	tooltipCatEl.textContent = stripEmojis(entry.category || entry.categoryLabel || '词条');

	const bondTiers = entry.bondTiers;
	if (bondTiers && Array.isArray(bondTiers.tiers) && bondTiers.tiers.length) {
		tooltipDescEl.textContent = '';
		tooltipDescEl.classList.add('is-hidden');
		if (bondTiers.color) {
			tooltipTiersEl.style.setProperty('--bond-color', bondTiers.color);
		} else {
			tooltipTiersEl.style.removeProperty('--bond-color');
		}
		if (bondTiers.accent) {
			tooltipTiersEl.style.setProperty('--bond-accent', bondTiers.accent);
		} else {
			tooltipTiersEl.style.removeProperty('--bond-accent');
		}
		tooltipTiersEl.innerHTML = bondTiers.tiers
			.map(t => {
				const cls = t.active ? 'yyjl-ev-tooltip-tier is-active' : 'yyjl-ev-tooltip-tier';
				const text = stripEmojis(t.desc || '');
				return `<div class="${cls}"><span class="yyjl-ev-tooltip-tier-num">(${escapeHtml(t.count)})</span><span class="yyjl-ev-tooltip-tier-desc">${escapeHtml(text)}</span></div>`;
			})
			.join('');
		tooltipTiersEl.classList.remove('is-hidden');
	} else {
		tooltipTiersEl.innerHTML = '';
		tooltipTiersEl.classList.add('is-hidden');
		const descLines = String(entry.desc || '')
			.split('\n')
			.map(line => stripEmojis(line))
			.join('\n');
		tooltipDescEl.textContent = descLines;
		tooltipDescEl.classList.remove('is-hidden');
	}

	const extraText = stripEmojis(entry.extra || '');
	if (extraText) {
		tooltipExtraEl.textContent = extraText;
		tooltipExtraEl.classList.remove('is-hidden');
	} else {
		tooltipExtraEl.classList.add('is-hidden');
	}

	tooltipEl.classList.toggle('is-pinned', isTooltipPinned);
	tooltipEl.classList.add('is-visible');
	tooltipEl.setAttribute('aria-hidden', 'false');
	positionMinimalTooltip(anchorEl);
}

export function hideMinimalTooltip(force = false) {
	if (isTooltipPinned && !force) return;
	if (activeAnchorEl) {
		activeAnchorEl.classList.remove('is-active');
		activeAnchorEl = null;
	}
	isTooltipPinned = false;
	if (tooltipEl) {
		tooltipEl.classList.remove('is-visible', 'is-pinned');
		tooltipEl.setAttribute('aria-hidden', 'true');
	}
}

/**
 * 为任意锚点元素绑定极简 Tooltip（悬停预览 + 点击固定，严格阻止冒泡）
 */
export function bindMinimalTooltip(anchorEl, getEntry) {
	if (!anchorEl || typeof getEntry !== 'function') return;
	anchorEl.addEventListener('mouseenter', () => {
		if (isTooltipPinned) return;
		const entry = getEntry();
		if (entry) showMinimalTooltip(anchorEl, entry, false);
	});
	anchorEl.addEventListener('mouseleave', () => {
		if (!isTooltipPinned) hideMinimalTooltip(false);
	});
	anchorEl.addEventListener('click', e => {
		e.stopPropagation();
		e.preventDefault();
		if (isTooltipPinned && activeAnchorEl === anchorEl) {
			hideMinimalTooltip(true);
		} else {
			const entry = getEntry();
			if (entry) showMinimalTooltip(anchorEl, entry, true);
		}
	});
	anchorEl.addEventListener('keydown', e => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.stopPropagation();
			e.preventDefault();
			if (isTooltipPinned && activeAnchorEl === anchorEl) {
				hideMinimalTooltip(true);
			} else {
				const entry = getEntry();
				if (entry) showMinimalTooltip(anchorEl, entry, true);
			}
		}
	});
}

// =====================================================================
// 4. 文案清洗、选项拆分与词条自动解析（兼容现有 events.js 数据结构）
// =====================================================================
const EMOJI_STRIP_RE = /[\uD83C-\uDBFF][\uDC00-\uDFFF]\uFE0F?|[\u2600-\u27BF]\uFE0F?|\uFE0F/g;

function stripEmojis(str) {
	return String(str ?? '')
		.replace(EMOJI_STRIP_RE, '')
		.replace(/「\s+/g, '「')
		.replace(/\s+」/g, '」')
		.replace(/\s{2,}/g, ' ')
		.trim();
}

function stripHtmlTags(html) {
	return String(html ?? '')
		.replace(/<br\s*\/?>/gi, ' ')
		.replace(/<[^>]+>/g, '')
		.replace(/\s{2,}/g, ' ')
		.trim();
}

function escapeRegExp(str) {
	return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseOptionLabel(rawLabel) {
	const cleaned = stripEmojis(rawLabel);
	const m = cleaned.match(/^【([^】]+)】\s*(.*)$/);
	if (m) {
		return {
			name: m[1].trim(),
			effect: m[2].trim() || '不触发额外效果，直接离开',
		};
	}
	return {
		name: cleaned || '执行抉择',
		effect: '',
	};
}

let cachedClassicSkillById = null;
let cachedPooledSkillNameIndex = null;
let cachedClassicSkillMap = null;

const CLASSIC_SKILL_EXTRA = '装配后占用 1 格额外技能槽位；可于永夜商铺遗忘替换。';

function buildClassicSkillEntry(skillId, lib) {
	if (!skillId || !lib?.translate || !lib.skill?.[skillId]) return null;
	const title = lib.translate[skillId];
	const info = lib.translate[`${skillId}_info`];
	if (typeof title !== 'string' || !title || typeof info !== 'string' || !info) return null;
	return {
		title,
		category: '经典技能',
		desc: stripHtmlTags(info),
		extra: CLASSIC_SKILL_EXTRA,
	};
}

function getClassicSkillEntryById(skillId, lib) {
	if (!skillId) return null;
	if (!cachedClassicSkillById) cachedClassicSkillById = new Map();
	if (!cachedClassicSkillById.has(skillId)) {
		cachedClassicSkillById.set(skillId, buildClassicSkillEntry(skillId, lib));
	}
	return cachedClassicSkillById.get(skillId);
}

function getPooledSkillIdByName(name, lib) {
	if (!cachedPooledSkillNameIndex) {
		cachedPooledSkillNameIndex = new Map();
		for (const sk of YYJL_CLASSIC_SKILLS) {
			if (!sk?.id || !lib?.skill?.[sk.id]) continue;
			const label = lib.translate?.[sk.id] || sk.fallbackName;
			if (label && !cachedPooledSkillNameIndex.has(label)) {
				cachedPooledSkillNameIndex.set(label, sk.id);
			}
		}
	}
	return cachedPooledSkillNameIndex.get(name) || null;
}

/**
 * 兼容旧逻辑：仅在永夜技能池无同名条目时回退到全局 translate 扫描
 */
function getLegacyClassicSkillMap(lib) {
	if (cachedClassicSkillMap) return cachedClassicSkillMap;
	cachedClassicSkillMap = new Map();
	const tr = lib?.translate;
	if (!tr) return cachedClassicSkillMap;
	for (const key of Object.keys(tr)) {
		if (key.endsWith('_info') || key.endsWith('_ab') || key.endsWith('_bg')) continue;
		const entry = buildClassicSkillEntry(key, lib);
		if (!entry) continue;
		const label = entry.title;
		if (label.length < 2 || label.length > 8) continue;
		if (!cachedClassicSkillMap.has(label)) cachedClassicSkillMap.set(label, entry);
	}
	return cachedClassicSkillMap;
}

/**
 * 解析经典技能提示词：优先使用事件实际给予的技能 ID，其次查永夜技能池，
 * 避免被活动武将等扩展中的同名技能（如活动武将的「裸衣」）抢占
 */
function lookupClassicSkillByName(name, libRef, preferredSkillId = null) {
	const lib = libRef || coreLib;
	if (!name || !lib?.translate) return null;

	const trySkillId = skillId => {
		const entry = getClassicSkillEntryById(skillId, lib);
		return entry && entry.title === name ? entry : null;
	};

	if (preferredSkillId) {
		const hinted = trySkillId(preferredSkillId);
		if (hinted) return hinted;
	}

	const pooledId = getPooledSkillIdByName(name, lib);
	if (pooledId) {
		const pooled = trySkillId(pooledId);
		if (pooled) return pooled;
	}

	return getLegacyClassicSkillMap(lib).get(name) || null;
}

/**
 * 构建事件文案内的高亮词条匹配器：合并永夜词典 + 本次文案「」中出现的经典技能
 */
function buildTermAnnotator(texts, libRef, skillTerms = []) {
	const glossary = getYyjlGlossary();
	const tokenToEntry = new Map();
	const tokens = [];
	const hintedIdByName = new Map();
	for (const term of Array.isArray(skillTerms) ? skillTerms : []) {
		if (term?.name && term?.id) hintedIdByName.set(term.name, term.id);
	}

	const registerToken = (word, entry) => {
		if (!word || word.length < 2 || tokenToEntry.has(word)) return;
		tokenToEntry.set(word, entry);
		tokens.push(word);
	};

	for (const entry of glossary.values()) {
		const normalized = {
			title: entry.name,
			category: entry.categoryLabel || '词条',
			desc: entry.desc || '',
			extra: entry.extra || '',
		};
		const names = [entry.name, ...(entry.aliases || [])].filter(Boolean);
		for (const t of names) {
			registerToken(t, normalized);
		}
	}

	// 自动识别文案「技能名」中的无名杀经典技能（如「制衡」「观星」）
	const quoteRe = /「([^」]{2,8})」/g;
	for (const raw of texts) {
		const cleaned = stripEmojis(raw);
		let m;
		quoteRe.lastIndex = 0;
		while ((m = quoteRe.exec(cleaned)) !== null) {
			const candidate = m[1].trim();
			if (!candidate || tokenToEntry.has(candidate)) continue;
			const classic = lookupClassicSkillByName(candidate, libRef, hintedIdByName.get(candidate));
			if (classic) registerToken(candidate, classic);
		}
	}

	tokens.sort((a, b) => b.length - a.length);
	const regex = tokens.length ? new RegExp(tokens.map(escapeRegExp).join('|'), 'g') : null;
	const renderedEntries = [];

	const annotate = rawText => {
		const str = stripEmojis(rawText);
		if (!str || !regex) return escapeHtml(str);
		regex.lastIndex = 0;
		let out = '';
		let lastIdx = 0;
		let match;
		while ((match = regex.exec(str)) !== null) {
			const word = match[0];
			const entry = tokenToEntry.get(word);
			if (!entry) continue;
			if (match.index > lastIdx) {
				out += escapeHtml(str.slice(lastIdx, match.index));
			}
			const idx = renderedEntries.push(entry) - 1;
			out += `<span class="yyjl-ev-term" data-ev-term-idx="${idx}" role="button" tabindex="0">${escapeHtml(word)}</span>`;
			lastIdx = match.index + word.length;
		}
		if (lastIdx < str.length) {
			out += escapeHtml(str.slice(lastIdx));
		}
		return out;
	};

	return { annotate, renderedEntries };
}

function resolveEventPresentation(eventObj) {
	const id = String(eventObj?.id || '');
	if (id === 'yyjl_blessing_opening') {
		return {
			categoryCn: '启程馈赠',
			categoryEn: 'OPENING BLESSING',
			watermarkKey: 'opening',
			resultTag: 'BLESSING',
		};
	}
	if (id.startsWith('yyjl_blessing_')) {
		return {
			categoryCn: '跨幕赐福',
			categoryEn: 'ACT BLESSING',
			watermarkKey: 'opening',
			resultTag: 'BLESSING',
		};
	}
	const watermarkMap = {
		evt_ancient_scrolls: 'scrolls',
		evt_star_altar: 'altar',
		evt_wandering_armorer: 'armorer',
		evt_abandoned_vault: 'vault',
		evt_purify_spring: 'spring',
	};
	return {
		categoryCn: '奇遇事件',
		categoryEn: 'UNKNOWN EVENT',
		watermarkKey: watermarkMap[id] || 'scrolls',
		resultTag: 'RESOLVED',
	};
}

// =====================================================================
// 5. 自动前后状态对比：为任意事件选项生成清晰的收益/代价摘要条
// =====================================================================
function snapshotRunState(state) {
	return {
		hp: Number(state.hp || 0),
		maxHp: Number(state.maxHp || 0),
		baseHujia: Number(state.baseHujia || 0),
		nextBattleHujia: Number(state.nextBattleHujia || 0),
		gold: Number(state.gold || 0),
		maxSkills: Number(state.maxSkills || 4),
		skills: (state.skills || []).map(s => ({ id: s.id, level: s.level || 1 })),
		zhanfas: [...(state.zhanfas || [])],
		relics: [...(state.relics || [])],
		boons: { ...(state.boons || {}) },
		startEquips: { ...(state.startEquips || {}) },
		potions: [...(state.potions || [])],
	};
}

function buildOutcomeSummary(before, after, libRef) {
	const lib = libRef || coreLib;
	const rows = [];

	const hpDelta = Number(after.hp || 0) - before.hp;
	if (hpDelta < 0) {
		rows.push({ icon: 'hp', label: '体力代价', value: `${hpDelta}`, tone: 'loss' });
	} else if (hpDelta > 0) {
		rows.push({
			icon: 'hp',
			label: '体力回复',
			value: `+${hpDelta}（${after.hp}/${after.maxHp}）`,
			tone: 'gain',
		});
	}

	const baseArmorDelta = Number(after.baseHujia || 0) - before.baseHujia;
	if (baseArmorDelta > 0) {
		rows.push({
			icon: 'armor',
			label: '基础护甲',
			value: `+${baseArmorDelta}（当前 ${after.baseHujia}）`,
			tone: 'gain',
		});
	}

	const tempArmorDelta = Number(after.nextBattleHujia || 0) - before.nextBattleHujia;
	if (tempArmorDelta > 0) {
		rows.push({
			icon: 'armor',
			label: '下战额外护甲',
			value: `+${tempArmorDelta}`,
			tone: 'gain',
		});
	}

	const goldDelta = Number(after.gold || 0) - before.gold;
	if (goldDelta > 0) {
		rows.push({ icon: 'gold', label: '永夜古币', value: `+${goldDelta}`, tone: 'gain' });
	} else if (goldDelta < 0) {
		rows.push({ icon: 'gold', label: '金币消耗', value: `${goldDelta}`, tone: 'loss' });
	}

	const maxSkillDelta = Number(after.maxSkills || 4) - before.maxSkills;
	if (maxSkillDelta > 0) {
		rows.push({
			icon: 'slot',
			label: '技能槽位上限',
			value: `+${maxSkillDelta}（当前 ${after.maxSkills}）`,
			tone: 'gain',
		});
	}

	// 新增技能
	const prevSkillIds = new Set(before.skills.map(s => s.id));
	for (const entry of after.skills || []) {
		if (!prevSkillIds.has(entry.id)) {
			const info = getSkillDisplayInfo(entry.id, entry.level || 1, lib);
			rows.push({
				icon: 'skill',
				label: '习得技能',
				value: stripEmojis(info?.name || entry.id),
				tone: 'gain',
			});
		}
	}

	// 新增或升阶的永夜战法
	const beforeZhanfas = Array.isArray(before.zhanfas) ? before.zhanfas : [];
	const afterZhanfas = Array.isArray(after.zhanfas) ? after.zhanfas : [];
	const beforeZfSet = new Set(beforeZhanfas);
	const afterZfSet = new Set(afterZhanfas);
	const removedZfs = beforeZhanfas.filter(id => !afterZfSet.has(id));
	const addedZfs = afterZhanfas.filter(id => !beforeZfSet.has(id));
	if (removedZfs.length && addedZfs.length) {
		const oldInfo = getZhanfaDisplayInfo(removedZfs[0], lib);
		const newInfo = getZhanfaDisplayInfo(addedZfs[0], lib);
		rows.push({
			icon: 'boon',
			label: '战法升阶',
			value: `${stripEmojis(oldInfo.name)} → ${stripEmojis(newInfo.name)}`,
			tone: 'gain',
		});
	} else {
		for (const zfId of addedZfs) {
			const zfInfo = getZhanfaDisplayInfo(zfId, lib);
			rows.push({
				icon: 'boon',
				label: '获得永夜战法',
				value: stripEmojis(zfInfo.name),
				tone: 'gain',
			});
		}
	}

	// 新增遗物
	const prevRelicSet = new Set(before.relics);
	for (const rid of after.relics || []) {
		if (!prevRelicSet.has(rid)) {
			const relic = YYJL_RELICS[rid];
			rows.push({
				icon: 'relic',
				label: '获得遗物',
				value: stripEmojis(relic?.name || rid),
				tone: 'gain',
			});
		}
	}

	// 新增/叠加常驻强化词条
	for (const [bid, stacks] of Object.entries(after.boons || {})) {
		const prevStacks = Number(before.boons[bid] || 0);
		if (Number(stacks || 0) > prevStacks) {
			const boon = YYJL_BOONS[bid];
			rows.push({
				icon: 'boon',
				label: '常驻强化',
				value: stripEmojis(boon?.name || bid),
				tone: 'gain',
			});
		}
	}

	// 新增/变更开局装备契约
	for (const [slot, cardName] of Object.entries(after.startEquips || {})) {
		if (cardName && before.startEquips[slot] !== cardName) {
			const eq = Object.values(YYJL_START_EQUIPS).find(item => item.cardName === cardName);
			rows.push({
				icon: 'armor',
				label: '开局装备',
				value: stripEmojis(eq?.name || cardName),
				tone: 'gain',
			});
		}
	}

	// 新增随身战备道具
	if ((after.potions || []).length > before.potions.length) {
		const added = (after.potions || []).slice(before.potions.length);
		for (const sid of added) {
			const sup = YYJL_SUPPLIES[sid];
			rows.push({
				icon: 'supply',
				label: '战备道具',
				value: stripEmojis(sup?.name || sid),
				tone: 'gain',
			});
		}
	}

	if (!rows.length) {
		rows.push({ icon: 'leave', label: '状态变化', value: '无变动', tone: 'neutral' });
	}

	return rows;
}

// =====================================================================
// 6. 通用事件与抉择视图主渲染器
// =====================================================================
export function renderEventView(runState, eventObj, onComplete) {
	hideYyjlPopover();
	hideMinimalTooltip(true);
	document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());

	const overlay = document.createElement('div');
	overlay.className = 'yyjl-overlay yyjl-main-screen yyjl-with-topbar yyjl-event-viewport';

	const pres = resolveEventPresentation(eventObj);
	const rawOptions = Array.isArray(eventObj?.options) ? eventObj.options : [];
	const parsedOptions = rawOptions.map((opt, idx) => ({
		idx,
		opt,
		...parseOptionLabel(opt.label),
		tag: stripEmojis(opt.tag || ''),
	}));

	const allTexts = [
		eventObj?.desc || '',
		...parsedOptions.map(p => `${p.name} ${p.effect}`),
	];
	const eventSkillTerms = rawOptions.flatMap(opt => (Array.isArray(opt?.skillTerms) ? opt.skillTerms : []));
	const { annotate, renderedEntries } = buildTermAnnotator(allTexts, coreLib, eventSkillTerms);

	const bindTermsInside = rootEl => {
		rootEl.querySelectorAll('[data-ev-term-idx]').forEach(termEl => {
			const idx = Number(termEl.dataset.evTermIdx);
			const entry = renderedEntries[idx];
			if (!entry) return;
			bindMinimalTooltip(termEl, () => entry);
		});
	};

	const countStr = String(parsedOptions.length).padStart(2, '0');
	const watermarkSvg = WATERMARK_SVGS[pres.watermarkKey] || WATERMARK_SVGS.scrolls;

	overlay.innerHTML = `
		<main class="yyjl-event-stage">
			<section class="yyjl-narrative-pane" aria-label="事件叙事">
				<div class="yyjl-narrative-watermark" aria-hidden="true">${watermarkSvg}</div>
				<div class="yyjl-narrative-content">
					<div class="yyjl-event-eyebrow">
						<span>${escapeHtml(pres.categoryCn)}</span>
						<span class="yyjl-event-eyebrow-sep" aria-hidden="true"></span>
						<span>${escapeHtml(pres.categoryEn)}</span>
					</div>
					<h1 class="yyjl-event-title">${escapeHtml(stripEmojis(eventObj?.title || '未知事件'))}</h1>
					<div class="yyjl-event-rule" aria-hidden="true"></div>
					<p class="yyjl-event-desc">${annotate(eventObj?.desc || '')}</p>
				</div>
			</section>

			<aside class="yyjl-action-sidebar" aria-label="事件抉择与结算">
				<div class="yyjl-sidebar-pane" data-role="choice-pane">
					<div class="yyjl-sidebar-head">
						<span class="yyjl-sidebar-kicker">做出抉择 · DECIDE</span>
						<span class="yyjl-sidebar-count">${countStr} OPTIONS</span>
					</div>

					<div class="yyjl-option-scroll">
						<div class="yyjl-option-list" role="list" data-role="option-list"></div>
					</div>

					<div class="yyjl-sidebar-foot">
						${INFO_ICON_SVG}
						<span>悬停或点击高亮词条可查看详情</span>
					</div>
				</div>

				<div class="yyjl-sidebar-pane is-hidden" data-role="result-pane" aria-live="polite">
					<div class="yyjl-sidebar-head">
						<span class="yyjl-sidebar-kicker">抉择已定 · OUTCOME</span>
						<span class="yyjl-sidebar-count" data-role="result-tag">${escapeHtml(pres.resultTag)}</span>
					</div>

					<div class="yyjl-result-body">
						<div class="yyjl-result-inner">
							<div class="yyjl-result-choice-echo">
								<span>已选</span>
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
	const resultPane = overlay.querySelector('[data-role="result-pane"]');
	const optionListEl = overlay.querySelector('[data-role="option-list"]');
	const resultChoiceNameEl = overlay.querySelector('[data-role="result-choice-name"]');
	const resultNarrativeEl = overlay.querySelector('[data-role="result-narrative"]');
	const outcomeSummaryEl = overlay.querySelector('[data-role="outcome-summary"]');

	// 绑定左侧正文中的词条提示
	bindTermsInside(overlay.querySelector('.yyjl-narrative-content'));

	// 渲染选择态选项列表
	optionListEl.innerHTML = parsedOptions
		.map(item => {
			const classes = ['yyjl-option-item'];
			if (item.opt.danger) classes.push('is-danger');
			if (item.opt.disabled) classes.push('is-disabled');
			const sfxType = item.opt.danger ? 'danger' : 'click';
			return `
				<div
					class="${classes.join(' ')}"
					role="button"
					tabindex="${item.opt.disabled ? '-1' : '0'}"
					aria-disabled="${item.opt.disabled ? 'true' : 'false'}"
					data-idx="${item.idx}"
					data-sfx="${sfxType}"
				>
					<div class="yyjl-option-top">
						<span class="yyjl-option-name">${escapeHtml(item.name)}</span>
						${item.tag ? `<span class="yyjl-option-tag">${escapeHtml(item.tag)}</span>` : ''}
					</div>
					${item.effect ? `<p class="yyjl-option-effect">${annotate(item.effect)}</p>` : ''}
				</div>
			`;
		})
		.join('');

	bindTermsInside(optionListEl);

	const showSettlement = (item, resultText, outcomes) => {
		hideYyjlPopover();
		hideMinimalTooltip(true);

		// 立即刷新顶部状态栏，让玩家在结算态直观看到数值/构筑槽位变化
		_status.yyjlRefreshTopBar?.();

		const optionSkillTerms = Array.isArray(item.opt?.skillTerms) ? item.opt.skillTerms : [];
		const { annotate: annotateResult, renderedEntries: resultEntries } = buildTermAnnotator(
			[resultText],
			coreLib,
			optionSkillTerms
		);

		choicePane.classList.add('is-hidden');
		resultPane.classList.remove('is-hidden');

		resultChoiceNameEl.textContent = item.name;
		resultNarrativeEl.innerHTML = annotateResult(resultText);
		outcomeSummaryEl.innerHTML = outcomes
			.map(
				row => `
				<div class="yyjl-outcome-row is-${row.tone || 'neutral'}">
					<span class="yyjl-outcome-label">
						${OUTCOME_ICONS[row.icon] || OUTCOME_ICONS.leave}
						<span>${escapeHtml(row.label)}</span>
					</span>
					<span class="yyjl-outcome-value">${escapeHtml(row.value)}</span>
				</div>
			`
			)
			.join('');

		resultPane.querySelectorAll('[data-ev-term-idx]').forEach(termEl => {
			const idx = Number(termEl.dataset.evTermIdx);
			const entry = resultEntries[idx];
			if (!entry) return;
			bindMinimalTooltip(termEl, () => entry);
		});
	};

	let settled = false;
	optionListEl.querySelectorAll('.yyjl-option-item').forEach(btn => {
		const executeOptionApply = (item, selectedZhanfaId = null) => {
			settled = true;
			const before = snapshotRunState(runState);
			const resultText = item.opt.apply(runState, selectedZhanfaId) || '已完成抉择。';
			const outcomes = buildOutcomeSummary(before, runState, coreLib);
			showSettlement(item, resultText, outcomes);
		};

		const triggerOption = () => {
			if (settled || btn.classList.contains('is-disabled')) return;
			const item = parsedOptions[Number(btn.dataset.idx)];
			if (!item) return;

			if (item.opt.pickZhanfaUpgrade && getUpgradableZhanfas(runState, coreLib).length > 0) {
				openZhanfaUpgradeModal(runState, coreLib, {
					title: item.opt.pickTitle || `${item.name} · 选择升阶战法`,
					subtitle: item.opt.pickSubtitle || '选择 1 项已拥有的永夜战法升阶，点取消不产生任何消耗',
					onSelect: entry => executeOptionApply(item, entry.id),
				});
				return;
			}

			executeOptionApply(item, null);
		};

		btn.addEventListener('click', e => {
			if (e.target.closest?.('[data-ev-term-idx]')) return;
			triggerOption();
		});

		btn.addEventListener('keydown', e => {
			if (e.target.closest?.('[data-ev-term-idx]')) return;
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				triggerOption();
			}
		});
	});

	overlay.querySelector('[data-act="done"]').addEventListener('click', () => {
		hideYyjlPopover();
		hideMinimalTooltip(true);
		overlay.remove();
		onComplete?.();
	});

	document.body.appendChild(overlay);
	return overlay;
}
