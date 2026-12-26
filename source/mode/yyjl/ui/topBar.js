/**
 * 《永夜将临》v2 常驻顶部肉鸽状态栏 + 远征构筑总览弹窗 + 技能/强化卡片渲染器
 */

import { game, _status } from '../../../../../../noname.js';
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
import { computeZhanfaBonds } from '../data/bonds.js';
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
import { getSemanticIconSpec } from './semanticIcons.js';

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

	const semanticKind =
		offer?.kind === 'skill'
			? 'skill'
			: offer?.kind === 'boon'
				? 'boon'
				: offer?.kind === 'equip'
					? 'equip'
					: offer?.kind === 'zhanfa'
						? 'zhanfa'
						: '';
	const iconHtml = semanticKind
		? getSemanticIconSpec(semanticKind, offer.id, { rarity: info.rarity, color: info.color }).svg
		: info.icon;

	el.innerHTML = `
		<div class="yyjl-boon-card-head">
			<span class="yyjl-boon-card-icon" style="color:${escapeHtml(info.color || '#cbd5e1')}">${iconHtml}</span>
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
	// —— 其他经典技能显式来源映射（避免扫描全部武将时被扩展/活动武将抢占） ——
	xinliegong: ['re_huangzhong', 'huangzhong', 'ol_huangzhong'], // 烈弓 → 黄忠
	dangxian: ['liaohua', 're_liaohua'], // 当先 → 廖化
	olbenxi: ['wuyi', 'ol_wuyi'], // 奔袭 → 吴懿
	rechengxiang: ['re_caochong', 'caochong'], // 称象 → 曹冲
	chengxiang: ['caochong', 're_caochong'],
	decadejingce: ['re_guohuai', 'guohuai'], // 精策 → 郭淮
	huituo: ['re_caorui', 'caorui'], // 恢拓 → 曹叡
};

// 与无名杀原生 _status.skillOwner（chooseButton skill 按钮）保持一致的官方武将包优先级
const OFFICIAL_PACK_PRIORITY = [
	'standard',
	'shenhua',
	'yijiang',
	'refresh',
	'extra',
	'sp',
	'xinghuoliaoyuan',
	'sp2',
	'mobile',
	'tw',
	'yingbian',
	'offline',
	'sb',
	'clan',
	'huicui',
	'shiji',
	'bingshi',
	'xianding',
	'jsrg',
	'onlyOL',
	'newjiang',
	'sixiang',
	'sxrm',
];

function stripModalPlainText(str) {
	return String(str || '')
		.replace(/<[^>]+>/g, '')
		.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '')
		.trim();
}

function getSkillSvgIcon(skillId, isCustom = false) {
	const id = String(skillId || '');
	if (isCustom || id.startsWith('yyjl_skill_')) {
		return getSemanticIconSpec('skill', id).svg;
	}
	return getSemanticIconSpec('skill', id).svg;
}

function normalizeAssetUrl(src, lib) {
	if (!src || typeof src !== 'string') return '';
	const base = lib?.assetURL || '';
	if (/^(?:https?:|data:|blob:|file:)/.test(src) || (base && src.startsWith(base))) return src;
	return `${base}${src}`;
}

/**
 * 生成立绘候选 URL 列表（顺序与本体 setBackground 保持一致）：
 * 1. 已装备皮肤 → 2. 武将 img 字段 → 3. trashBin 图片标记（扩展武将数组格式常用 ext:/img:/mode:）
 * → 4. 本体默认路径 image/character/<id>.jpg → 5. 性别默认剪影
 */
function resolveCharacterPortraitCandidates(charId, lib) {
	if (!charId) return [];
	const urls = [];
	const seen = new Set();
	const push = src => {
		const url = normalizeAssetUrl(src, lib);
		if (!url || seen.has(url)) return;
		seen.add(url);
		urls.push(url);
	};

	const info = lib?.character?.[charId];
	// 1. 已装备皮肤（与本体 setBackground 一致）
	const skinSrc = lib?.config?.skin?.[charId]?.[1];
	if (typeof skinSrc === 'string' && skinSrc) push(skinSrc);

	if (info) {
		// 2. 武将自带 img（扩展武将对象格式 / 自定义立绘覆盖）
		if (typeof info.img === 'string' && info.img) push(info.img);
		// 3. Character.trashBin 中的图片指令
		const trashBin = Array.isArray(info) ? info[4] : info.trashBin;
		if (Array.isArray(trashBin)) {
			for (const tag of trashBin) {
				if (typeof tag !== 'string') continue;
				if (tag.startsWith('img:')) {
					push(tag.slice(4));
					break;
				}
				if (tag.startsWith('ext:')) {
					push(tag.replace(/^ext:/, 'extension/'));
					break;
				}
				if (tag.startsWith('mode:')) {
					push(`image/mode/${tag.slice(5)}/character/${charId}.jpg`);
					break;
				}
				if (tag.startsWith('character:')) {
					push(`image/character/${tag.slice(10)}.jpg`);
					break;
				}
				if (tag.startsWith('db:')) {
					// 图片存于 IndexedDB，无法直接生成 URL，继续走默认路径兜底
					break;
				}
			}
		}
	}

	// 4. 本体默认立绘路径（即使对应武将包未启用，磁盘上存在即可显示）
	push(`image/character/${charId}.jpg`);
	// 5. 性别默认剪影兜底
	const sex = info ? (Array.isArray(info) ? info[0] : info.sex) : '';
	if (lib?.characterDefaultPicturePath && ['male', 'female', 'double'].includes(sex)) {
		push(`${lib.characterDefaultPicturePath}${sex}.jpg`);
	}
	return urls;
}

function resolveCharacterPortraitUrl(charId, lib) {
	const candidates = resolveCharacterPortraitCandidates(charId, lib);
	return candidates[0] || normalizeAssetUrl(`image/character/${charId}.jpg`, lib);
}

function getCharacterSkillList(info) {
	if (!info) return [];
	if (Array.isArray(info)) return Array.isArray(info[3]) ? info[3] : [];
	return Array.isArray(info.skills) ? info.skills : [];
}

function isCharacterUnseen(info) {
	if (!info) return true;
	const tags = Array.isArray(info) ? info[4] : info?.tags;
	return Array.isArray(tags) && tags.includes('unseen');
}

function isExtensionCharacter(info) {
	if (!info) return false;
	const tags = Array.isArray(info) ? info[4] : info?.tags;
	if (
		Array.isArray(tags) &&
		tags.some(
			tag =>
				typeof tag === 'string' &&
				(tag.startsWith('ext:') || tag.startsWith('db:extension') || tag.startsWith('extension:'))
		)
	) {
		return true;
	}
	const img = info.img;
	return typeof img === 'string' && (img.startsWith('extension/') || img.includes('/extension/'));
}

/**
 * 查找经典技能的来源武将：优先复用无名杀原生技能拥有者表与官方武将包优先级，
 * 避免扫描全部武将时被扩展 / 活动武将抢占（例如烈弓被错配成扩展武将）。
 */
function findSkillOwnerCharacter(skillId, lib) {
	if (!skillId || !lib) return null;

	// 1. 无名杀原生 _status.skillOwner（按官方武将包优先级生成，扩展武将排在最后）
	const nativeOwner = _status?.skillOwner?.[skillId] || globalThis?._status?.skillOwner?.[skillId];
	if (nativeOwner && nativeOwner !== 'shibing' && lib.character?.[nativeOwner]) {
		return nativeOwner;
	}

	// 2. 按武将包优先级遍历 lib.characterPack：官方包在前，扩展包排在最后兜底
	//    （官方包里的武将能匹配到的技能优先，只有官方包完全没有的技能才会落到扩展武将）
	if (lib.characterPack && typeof lib.characterPack === 'object') {
		const packOrder = [...OFFICIAL_PACK_PRIORITY].reverse();
		const packs = Object.keys(lib.characterPack).sort(
			(a, b) => packOrder.indexOf(b) - packOrder.indexOf(a)
		);
		for (const packName of packs) {
			const pack = lib.characterPack[packName];
			if (!pack || typeof pack !== 'object') continue;
			for (const charId of Object.keys(pack)) {
				const info = lib.character?.[charId] || pack[charId];
				if (isCharacterUnseen(info)) continue;
				if (getCharacterSkillList(info).includes(skillId)) return charId;
			}
		}
	}

	// 3. 最终兜底：直接遍历 lib.character（无 characterPack 的环境），同样排除扩展武将
	if (lib.character) {
		const entries = Object.entries(lib.character);
		for (const [charId, info] of entries) {
			if (isCharacterUnseen(info) || isExtensionCharacter(info)) continue;
			if (getCharacterSkillList(info).includes(skillId)) return charId;
		}
	}
	return null;
}

function buildPortraitCandidates(charIds, lib) {
	const urls = [];
	const seen = new Set();
	for (const charId of charIds) {
		if (!charId) continue;
		for (const url of resolveCharacterPortraitCandidates(charId, lib)) {
			if (!url || seen.has(url)) continue;
			seen.add(url);
			urls.push(url);
		}
	}
	return urls;
}

function getSkillPortraitCandidates(skillId, lib) {
	if (!skillId || YYJL_CUSTOM_SKILLS[skillId]) return [];
	const mapped = SKILL_PORTRAIT_MAP[skillId];
	if (mapped && mapped.length) {
		return buildPortraitCandidates(mapped, lib);
	}
	const ownerCharId = findSkillOwnerCharacter(skillId, lib);
	return ownerCharId ? buildPortraitCandidates([ownerCharId], lib) : [];
}

/**
 * 构筑卡左侧图片栏元数据
 * - 技能：经典技能取引用来历武将立绘；永夜原创战技暂无图片，走线性 SVG 兜底
 * - 战法：取 lib.yyZhanfa 注册的卡图（image/zhanfa/zf_*.png）
 * - 其余（遗物 / 契约 / 词条 / 战备道具）：无图片字段，走线性 SVG 兜底
 */
function getSkillCardMedia(skillId, isCustom, lib, altName = '') {
	if (isCustom) return { kind: 'none', candidates: [], alt: '' };
	return {
		kind: 'portrait',
		candidates: getSkillPortraitCandidates(skillId, lib),
		alt: altName ? `来源武将立绘：${altName}` : '',
	};
}

function getCharacterCardMedia(charId, lib, altName = '') {
	return {
		kind: 'portrait',
		candidates: resolveCharacterPortraitCandidates(charId, lib),
		alt: altName ? `武将立绘：${altName}` : '',
	};
}

function getZhanfaCardMedia(zhanfaInfo, lib, altName = '') {
	const base = lib?.assetURL || '';
	return {
		kind: 'zhanfa',
		candidates: zhanfaInfo?.image ? [`${base}${zhanfaInfo.image}`] : [],
		alt: altName ? `永夜战法：${altName}` : '',
	};
}

/**
 * 构筑卡图片多级候选回退：候选全部加载失败后落到线性 SVG 兜底
 */
function bindBuildCardMediaFallbacks(root) {
	root.querySelectorAll('.yyjl-build-card--media').forEach(card => {
		const img = card.querySelector('.yyjl-build-card-media-img');
		if (!img) {
			card.classList.add('is-fallback');
			return;
		}
		let candidates = [];
		try {
			candidates = JSON.parse(card.dataset.candidates || '[]');
		} catch {}
		let idx = 0;
		const onErr = () => {
			idx += 1;
			if (idx < candidates.length) {
				img.src = candidates[idx];
				return;
			}
			card.classList.add('is-fallback');
		};
		img.addEventListener('error', onErr);
		if (img.complete && img.naturalWidth === 0) {
			onErr();
		}
	});
}

function renderSkillCircleBadge(skillId, isCustom, lib, { accent = false, altName = '' } = {}) {
	const candidates = getSkillPortraitCandidates(skillId, lib);
	const firstSrc = candidates[0] || '';
	const hasImg = Boolean(firstSrc);
	const customDef = YYJL_CUSTOM_SKILLS[skillId];
	const spec = getSemanticIconSpec('skill', skillId, { rarity: customDef?.rarity });
	const fallbackSvg = spec.svg;
	const classes = ['yyjl-skill-badge'];
	if (accent) classes.push('yyjl-skill-badge--accent');
	if (!hasImg) classes.push('is-fallback');
	if (!hasImg && (isCustom || customDef)) classes.push('has-icon-accent');
	const accentStyle =
		!hasImg && (isCustom || customDef) && spec.color
			? ` style="--yyjl-icon-accent:${escapeHtml(spec.color)}"`
			: '';

	return `
		<div class="${classes.join(' ')}" data-skill-badge data-candidates="${escapeHtml(JSON.stringify(candidates))}"${accentStyle}>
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
 * 也支持历史战绩模式（options.historyMode = true），展示某场历史远征的最终构筑
 */
export function openBuildModal(runState, lib, options = {}) {
	document.querySelectorAll('.yyjl-deck-modal-root').forEach(el => el.remove());
	if (!runState) return null;

	const isHistoryMode = Boolean(options?.historyMode);
	const isLegacySnapshot = Boolean(options?.legacySnapshot);
	const historyMeta = options?.historyMeta || null;
	const recordedSkillCount = Math.max(0, Number(historyMeta?.recordedSkillCount) || 0);

	const backdrop = document.createElement('div');
	backdrop.className = 'yyjl-v3-modal-backdrop yyjl-deck-modal-root';
	backdrop.setAttribute('role', 'dialog');
	backdrop.setAttribute('aria-modal', 'true');
	backdrop.setAttribute('aria-label', isHistoryMode ? '历史远征构筑总览' : '当前远征构筑总览');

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

	const renderBuildCard = ({ name, tag, tags = null, iconSvg, iconColor = '', desc, annotate = true, media = null }) => {
		const candidates = (Array.isArray(media?.candidates) ? media.candidates : []).filter(Boolean);
		const firstSrc = candidates[0] || '';
		const kind = media?.kind || 'none';
		const plainName = stripModalPlainText(name);
		const accentStyle = iconColor ? ` style="--yyjl-icon-accent:${escapeHtml(iconColor)}"` : '';
		const accentCls = iconColor ? ' has-icon-accent' : '';
		const tagItems = Array.isArray(tags) && tags.length
			? tags
			: tag
				? [{ label: tag }]
				: [];
		const tagsHtml = tagItems.length
			? `<div class="yyjl-build-card-tags">${tagItems
					.map(t => {
						if (t.variant === 'bond') {
							return `<span class="yyjl-tag yyjl-tag--bond" style="--bond-color:${escapeHtml(t.color || '')};--bond-accent:${escapeHtml(t.accent || '')}">${escapeHtml(t.label)}</span>`;
						}
						const cls = t.variant ? `yyjl-tag yyjl-tag--${escapeHtml(t.variant)}` : 'yyjl-tag';
						return `<span class="${cls}">${escapeHtml(t.label)}</span>`;
					})
					.join('')}</div>`
			: '';
		return `
		<article class="yyjl-build-card yyjl-build-card--media${firstSrc ? '' : ' is-fallback'}${accentCls}" data-kind="${escapeHtml(kind)}" data-candidates="${escapeHtml(JSON.stringify(candidates))}"${accentStyle}>
			<div class="yyjl-build-card-media">
				${firstSrc ? `<img class="yyjl-build-card-media-img" src="${escapeHtml(firstSrc)}" alt="${escapeHtml(media?.alt || plainName)}" draggable="false" />` : ''}
				<span class="yyjl-build-card-media-fallback" aria-hidden="true">${iconSvg || ''}</span>
			</div>
			<div class="yyjl-build-card-main">
				<div class="yyjl-build-card-head">
					<div class="yyjl-build-card-title-wrap">
						<h3 class="yyjl-build-card-name">${escapeHtml(plainName)}</h3>
					</div>
					${tagsHtml}
				</div>
				<p class="yyjl-build-card-desc">${annotate ? annotateGlossaryHtml(stripModalPlainText(desc)) : escapeHtml(stripModalPlainText(desc))}</p>
			</div>
		</article>
	`;
	};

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
	const coreIconSpec = runState.pathCoreSkill
		? getSemanticIconSpec('skill', runState.pathCoreSkill, { rarity: 'starter' })
		: null;
	const coreSectionHtml = coreInfo
		? renderSection(
				'命途核心技',
				'初始满级',
				renderBuildCard({
					name: coreInfo.name,
					tag: '命途核心',
					iconSvg: coreIconSpec?.svg || getSkillSvgIcon(runState.pathCoreSkill, true),
					iconColor: coreIconSpec?.color || '',
					desc: coreInfo.desc,
					media: getSkillCardMedia(runState.pathCoreSkill, coreInfo.isCustom, lib, stripModalPlainText(coreInfo.name)),
				})
		  )
		: '';

	// 2. 已装配额外技能
	const extraCardsHtml = extraSkills
		.map(entry => {
			const info = getSkillDisplayInfo(entry.id, 2, lib);
			const tag = info.isCustom ? '永夜战技' : '经典技能';
			const customDef = YYJL_CUSTOM_SKILLS[entry.id];
			const spec = getSemanticIconSpec('skill', entry.id, { rarity: customDef?.rarity });
			return renderBuildCard({
				name: info.name,
				tag,
				iconSvg: spec.svg,
				iconColor: info.isCustom ? spec.color : '',
				desc: info.desc,
				media: getSkillCardMedia(entry.id, info.isCustom, lib, stripModalPlainText(info.name)),
			});
		})
		.join('');
	const extraSectionHtml = renderSection(
		'已装配额外技能',
		isLegacySnapshot && !extraSkills.length
			? recordedSkillCount > 0
				? `${recordedSkillCount} 个（未存明细）`
				: '未存明细'
			: `${extraSkills.length} / ${maxSkills} 槽位`,
		extraCardsHtml,
		extraSkills.length
			? []
			: [
					isLegacySnapshot
						? recordedSkillCount > 0
							? `早期战绩未保存技能明细（本局共装配 ${recordedSkillCount} 个额外技能）`
							: '早期战绩未保存额外技能明细'
						: '尚未习得额外技能，战胜精英/首领或探索事件即可获取',
				]
	);

	// 2.45 永夜战法羁绊总览
	const bondSummary = computeZhanfaBonds(zhanfaIds, lib);
	const bondCardsHtml = bondSummary.present
		.map(entry => {
			const tiersHtml = (entry.def.tiers || [])
				.map(t => {
					const unlocked = entry.activeTier >= t.count;
					return `<div class="yyjl-build-bond-tier${unlocked ? ' is-unlocked' : ''}"><span class="yyjl-build-bond-tier-num">${t.count}</span><span>${escapeHtml(t.desc)}</span></div>`;
				})
				.join('');
			const targetTier = entry.nextTier || entry.maxTier;
			const statusLabel = entry.isActive
				? `已激活 ${entry.activeTier} 档 · ${entry.count}${targetTier ? `/${targetTier}` : ''}`
				: `未激活 · ${entry.count}${targetTier ? `/${targetTier}` : ''}`;
			return `
				<article class="yyjl-build-bond-card${entry.isActive ? ' is-active' : ''}" style="--bond-color:${escapeHtml(entry.color)};--bond-accent:${escapeHtml(entry.accent)}">
					<div class="yyjl-build-bond-head">
						<div class="yyjl-build-bond-title">
							<span class="yyjl-build-bond-dot" aria-hidden="true"></span>
							<span class="yyjl-build-bond-name">${escapeHtml(entry.name)}</span>
							<span class="yyjl-build-bond-sub">${escapeHtml(entry.def.subtitle || '')}</span>
						</div>
						<span class="yyjl-build-bond-status">${escapeHtml(statusLabel)}</span>
					</div>
					<div class="yyjl-build-bond-tiers">${tiersHtml}</div>
				</article>
			`;
		})
		.join('');
	const bondSectionHtml = renderSection(
		'永夜战法羁绊',
		bondSummary.active.length
			? `已激活 ${bondSummary.active.length} 项`
			: bondSummary.present.length
				? `筹备中 ${bondSummary.present.length} 项`
				: '暂无',
		bondCardsHtml,
		bondSummary.present.length
			? []
			: ['收集带有相同羁绊标签的永夜战法（2/4/6 项）即可激活对应羁绊效果']
	);

	// 2.5 已拥有永夜战法
	const zhanfaCardsHtml = zhanfaIds
		.map(zfId => {
			const info = getZhanfaDisplayInfo(zfId, lib);
			const zhanfaTags = [];
			if (Array.isArray(info.tagBadges)) {
				for (const b of info.tagBadges) {
					zhanfaTags.push({
						label: b.name,
						variant: 'bond',
						color: b.color,
						accent: b.accent,
					});
				}
			}
			if (info.yyjlBan) {
				zhanfaTags.push({
					label: info.rarityLabel ? `${info.rarityLabel} · 永夜将临失效` : '永夜将临失效',
					variant: 'danger',
				});
			} else {
				const baseTag = info.canUpgrade
					? info.rarityLabel
						? `${info.rarityLabel} · 可升阶`
						: '可升阶'
					: info.rarityLabel;
				if (baseTag) {
					zhanfaTags.push({ label: baseTag });
				}
			}
			/* if (info.yyjlBan) {
				zhanfaTags.push({ label: '永夜将临失效', variant: 'danger' });
			} else if (info.canUpgrade) {
				zhanfaTags.push({ label: '可升阶', variant: 'accent' });
			}
			if (info.rarityLabel) {
				zhanfaTags.push({ label: info.rarityLabel });
			} */
			const descText =
				!info.yyjlBan && info.upgradeTarget
					? `${info.desc}（下一阶：${info.upgradeTarget.name}）`
					: info.desc;
			const spec = getSemanticIconSpec('zhanfa', zfId, { rarity: info.rarity });
			return renderBuildCard({
				name: info.name,
				tags: zhanfaTags,
				iconSvg: spec.svg,
				iconColor: spec.color,
				desc: descText,
				annotate: false,
				media: getZhanfaCardMedia(info, lib, stripModalPlainText(info.name)),
			});
		})
		.join('');
	const zhanfaSectionHtml = renderSection(
		'已拥有永夜战法',
		isLegacySnapshot && !zhanfaIds.length ? '未存明细' : `${zhanfaIds.length} 项`,
		zhanfaCardsHtml,
		zhanfaIds.length
			? []
			: [isLegacySnapshot ? '早期战绩未保存永夜战法明细' : '尚未获得永夜战法，击败敌人或造访商铺即可获取']
	);

	// 3. 已携带遗物
	const relicCardsHtml = relicList
		.map(relic => {
			const rarLabel = RELIC_RARITY_META[relic.rarity]?.label || '遗物';
			const spec = getSemanticIconSpec('relic', relic.id, { rarity: relic.rarity });
			return renderBuildCard({
				name: relic.name,
				tag: rarLabel,
				iconSvg: spec.svg,
				iconColor: spec.color,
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
		...equipList.map(eq => {
			const spec = getSemanticIconSpec('equip', eq.id, { rarity: eq.rarity });
			return renderBuildCard({
				name: eq.name,
				tag: eq.slotLabel || '装备',
				iconSvg: spec.svg,
				iconColor: spec.color,
				desc: eq.desc,
			});
		}),
		...boonEntries
			.map(([bid, stacks]) => {
				const b = YYJL_BOONS[bid];
				if (!b) return '';
				const spec = getSemanticIconSpec('boon', b.id, { rarity: b.rarity });
				return renderBuildCard({
					name: b.name,
					tag: stacks > 1 ? `常驻 ×${stacks}` : '常驻强化',
					iconSvg: spec.svg,
					iconColor: spec.color,
					desc: b.desc,
				});
			})
			.filter(Boolean),
	].join('');
	const contractNotes = [];
	if (isLegacySnapshot && !equipList.length && !boonEntries.length) {
		contractNotes.push('早期战绩未保存开局装备契约与常驻词条明细');
	} else {
		if (!equipList.length) contractNotes.push('暂无开局装备契约');
		if (!boonEntries.length) contractNotes.push('暂无常驻强化词条');
	}
	const contractSectionHtml = renderSection(
		'开局装备契约与常驻词条',
		isLegacySnapshot && !equipList.length && !boonEntries.length
			? '未存明细'
			: String(equipList.length + boonEntries.length),
		contractCardsHtml,
		contractNotes
	);

	// 4. 随身战备道具
	const supplyCardsHtml = potions
		.map(sid => {
			const s = YYJL_SUPPLIES[sid];
			if (!s) return '';
			const spec = getSemanticIconSpec('supply', s.id, { color: s.color, rarity: s.rarity });
			return renderBuildCard({
				name: s.name,
				tag: '一次性',
				iconSvg: spec.svg,
				iconColor: spec.color,
				desc: s.desc,
			});
		})
		.filter(Boolean)
		.join('');
	const supplySectionHtml = renderSection(
		'随身战备道具',
		isLegacySnapshot && !potions.length ? '未存明细' : `${potions.length} / ${maxPotions}`,
		supplyCardsHtml,
		potions.length
			? []
			: [
					isLegacySnapshot
						? '早期战绩未保存战备道具明细'
						: '暂无随身战备道具（战斗中己方出牌阶段空闲时可点击发动）',
				]
	);

	// 0. 远征小队概览
	const squadList = Array.isArray(runState.squad) ? runState.squad : [];
	const squadCardsHtml = squadList
		.map((m, idx) => {
			const isActive = idx === (runState.activeSquadIndex || 0);
			const mName = stripModalPlainText(lib?.translate?.[m.charId] || m.charId);
			const hasHp = Number.isFinite(Number(m.hp)) && Number.isFinite(Number(m.maxHp));
			const statusTag = isActive
				? isHistoryMode
					? '出战主将'
					: '当前主战'
				: !hasHp
					? '小队替补'
					: m.alive && m.hp > 0
						? '待命替补'
						: '力竭';
			return renderBuildCard({
				name: mName,
				tag: hasHp ? `${statusTag} · ${m.hp}/${m.maxHp}` : statusTag,
				iconSvg: MODAL_SVG_ICONS.native,
				desc: isActive
					? '出战主将，继承全部远征技能、强化词条与遗物。'
					: !hasHp || (m.alive && m.hp > 0)
						? '远征小队替补成员，共享全套远征构筑。'
						: '已在本幕战斗中力竭，可于篝火营地「星火复苏」或跨幕自动复苏。',
				media: getCharacterCardMedia(m.charId, lib, mName),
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
				media: getCharacterCardMedia(runState.character, lib, charName),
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

	const historyBannerHtml =
		isHistoryMode && historyMeta
			? `<div class="yyjl-build-history-meta">
				<span class="yyjl-build-history-badge${historyMeta.victory ? ' is-win' : ' is-loss'}">${historyMeta.victory ? '通关' : '失败'}</span>
				${historyMeta.pathName ? `<span class="yyjl-build-history-pill">${escapeHtml(historyMeta.pathName)}</span>` : ''}
				<span class="yyjl-build-history-pill is-num">A${Math.max(0, Number(historyMeta.ascension) || 0)}</span>
				${historyMeta.progress ? `<span class="yyjl-build-history-pill">${escapeHtml(historyMeta.progress)}</span>` : ''}
				${historyMeta.timeText ? `<span class="yyjl-build-history-time">${escapeHtml(historyMeta.timeText)}</span>` : ''}
			</div>`
			: '';

	const legacyNoticeHtml = isLegacySnapshot
		? `<div class="yyjl-build-legacy-note">该场为早期战绩记录，仅保存了武将、命途、小队与遗物数据；新完成的远征将完整保存额外技能、永夜战法、装备契约、常驻词条与战备道具。</div>`
		: '';

	const metricsHtml = isLegacySnapshot
		? `
			<span class="yyjl-build-metric">
				${MODAL_SVG_ICONS.slots}
				<span>额外技能</span>
				<span class="yyjl-build-metric-val">${recordedSkillCount}</span>
			</span>
			<span class="yyjl-build-metric-sep" aria-hidden="true"></span>
			<span class="yyjl-build-metric">
				${MODAL_SVG_ICONS.relicMetric}
				<span>遗物</span>
				<span class="yyjl-build-metric-val">${relicList.length}</span>
			</span>
		`
		: `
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
				${runState.nextBattleHujia ? `<span class="yyjl-build-metric-extra">+${runState.nextBattleHujia} 额外护甲</span>` : ''}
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
		`;

	const modal = document.createElement('section');
	modal.className = 'yyjl-modal-shell yyjl-modal-shell--build';
	modal.innerHTML = `
		<header class="yyjl-modal-header">
			<div class="yyjl-modal-header-left">
				<div class="yyjl-modal-title-row">
					<h2 class="yyjl-modal-title">${isHistoryMode ? '历史远征构筑总览' : '当前远征构筑总览'}</h2>
					<span class="yyjl-modal-title-sub">· ${escapeHtml(charName)}</span>
				</div>
				${historyBannerHtml}
				<div class="yyjl-build-metrics">
					${metricsHtml}
				</div>
			</div>
			<div class="yyjl-modal-header-actions">
				${
					hasMap && !isHistoryMode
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
				${legacyNoticeHtml}
				${squadSectionHtml}
				${coreSectionHtml}
				${extraSectionHtml}
				${bondSectionHtml}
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
		if (e.key === 'Escape') {
			e.stopPropagation();
			close();
		}
	};
	const close = () => {
		document.removeEventListener('keydown', onKeyDown);
		hideYyjlPopover();
		backdrop.remove();
		options?.onClose?.();
	};
	document.addEventListener('keydown', onKeyDown);
	modal.querySelector('.yyjl-modal-close').addEventListener('click', close);
	modal.querySelector('[data-act="open-map"]')?.addEventListener('click', openMapPreview);
	backdrop.addEventListener('click', e => {
		if (e.target === backdrop) close();
	});

	backdrop.appendChild(modal);
	document.body.appendChild(backdrop);
	bindBuildCardMediaFallbacks(modal);
	return backdrop;
}

/**
 * 从历史战绩条目打开该场远征的构筑总览弹窗（兼容新快照与早期记录）
 */
export function openHistoryBuildModal(entry, lib, options = {}) {
	if (!entry) return null;
	const snap = entry.buildSnapshot && typeof entry.buildSnapshot === 'object' ? entry.buildSnapshot : null;
	const pathInfo = YYJL_PATHS[entry.pathId];
	const pathName = pathInfo?.name ? pathInfo.name.split('·')[0] || pathInfo.name : entry.pathId || '';
	const isWin = Boolean(entry.victory);
	const progress = isWin
		? '通关'
		: `止步 第 ${Math.max(1, Number(entry.act) || 1)} 幕 · 第 ${Math.max(0, Number(entry.floor) || 0)} 层`;

	const formatTime = ts => {
		const d = new Date(ts);
		if (Number.isNaN(d.getTime())) return '';
		const pad = n => String(n).padStart(2, '0');
		return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
	};

	const fallbackSquadIds = Array.isArray(entry.squad) && entry.squad.length
		? entry.squad
		: entry.character
			? [entry.character]
			: [];
	const squad =
		Array.isArray(snap?.squad) && snap.squad.length
			? snap.squad.map(m => ({ ...m }))
			: fallbackSquadIds.map((charId, idx) => ({
					charId,
					hp: null,
					maxHp: null,
					alive: true,
					participated: idx === 0,
				}));

	const syntheticRunState = {
		character: entry.character,
		pathId: entry.pathId,
		pathCoreSkill: snap?.pathCoreSkill || pathInfo?.coreSkill || null,
		hp: snap ? snap.hp : 0,
		maxHp: snap ? snap.maxHp : 4,
		baseHujia: snap ? snap.baseHujia : 0,
		nextBattleHujia: snap ? snap.nextBattleHujia : 0,
		maxSkills: snap ? snap.maxSkills : 4,
		skills: Array.isArray(snap?.skills) ? snap.skills.map(s => ({ ...s })) : [],
		zhanfas: Array.isArray(snap?.zhanfas) ? [...snap.zhanfas] : [],
		relics: Array.isArray(entry.relics) ? [...entry.relics] : [],
		boons: snap?.boons && typeof snap.boons === 'object' ? { ...snap.boons } : {},
		startEquips: snap?.startEquips && typeof snap.startEquips === 'object' ? { ...snap.startEquips } : {},
		potions: Array.isArray(snap?.potions) ? [...snap.potions] : [],
		maxPotions: snap ? snap.maxPotions : 3,
		squad,
		activeSquadIndex: snap ? Math.max(0, Number(snap.activeSquadIndex) || 0) : 0,
		isSoloRun: Boolean(entry.isSoloRun),
		map: null,
	};

	return openBuildModal(syntheticRunState, lib, {
		...options,
		historyMode: true,
		legacySnapshot: !snap,
		historyMeta: {
			victory: isWin,
			ascension: Math.max(0, Number(entry.ascension) || 0),
			progress,
			pathName,
			timeText: formatTime(entry.at),
			recordedSkillCount: Math.max(0, Number(entry.skillCount) || 0),
		},
	});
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
				ownedZhanfas: runState.zhanfas || [],
				ownedSkills: (runState.skills || []).map(s => s?.id).filter(Boolean),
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
