/**
 * 《永夜将临》第四批重构：战后奖励三选一界面
 *
 * 严格遵循预览定稿规范：
 * - 战后金币（及精英/Boss 掉落的遗物、战备道具）进入界面时自动入库，彻底省去「领取金币」按钮与区块
 * - 一步式交互：单击卡片选中 → 点击右下角「确认领取 →」直接返回地图（满槽技能自动进入替换流程）
 * - 卡片上部标题区采用 68px 双环「圆形来源徽章」：经典技能展示来源武将头像，装备契约展示卡牌图，
 *   无来源图或加载失败时自动回退至同尺寸单色线性 SVG 图标
 */

import { _status } from '../../../../../../noname.js';
import {
	YYJL_CUSTOM_SKILLS,
	YYJL_START_EQUIPS,
	YYJL_EQUIP_CARD_IMG_FOCUS,
	getSkillDisplayInfo,
	getZhanfaDisplayInfo,
	getRewardOfferDisplay,
	rollZhanfaOffers,
} from '../data/boons.js';
import {
	computeZhanfaBonds,
	previewZhanfaBondDelta,
	getYyjlBondDef,
	buildBondTiersTooltip,
} from '../data/bonds.js';
import {
	applyOfferToRun,
	replaceSkillInRun,
	addSupplyToRun,
	grantRelicToRun,
} from '../core/runState.js';
import { FIVE_PULL_COST } from '../core/gachaState.js';
import { openSkillSelectModal } from './topBar.js';
import { hideYyjlPopover, escapeHtml } from './glossary.js';
import { bindMinimalTooltip, hideMinimalTooltip } from './eventView.js';
import { getSemanticIconSpec } from './semanticIcons.js';
import { YyjlSfx } from '../core/uiSfx.js';

// =====================================================================
// 1. 单色线性 SVG 图标库（零 Emoji、零渐变）
// =====================================================================
const CATEGORY_ICONS = {
	skill: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M9 6h15a3 3 0 0 1 3 3v21H12a3 3 0 0 0-3 3V6z" />
		<path d="M12 27h15" />
		<polygon points="18 11.5 21.5 15.5 18 19.5 14.5 15.5" />
		<line x1="14" y1="23" x2="22" y2="23" />
	</svg>`,
	mount: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M11 29v-7.5l3.5-4.5-1.5-5.5 4-4.5 2 2.5 5 1 3 4.5-3.5 3-3.5-1-2 3.5 6 4.5V29" />
		<line x1="8" y1="29" x2="28" y2="29" />
		<circle cx="20.5" cy="12" r="0.9" fill="currentColor" stroke="none" />
	</svg>`,
	equip: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M18 5.5l10 4v7.8c0 6.2-4.2 10.9-10 13.2-5.8-2.3-10-7-10-13.2V9.5l10-4z" />
		<polygon points="18 12.5 22 17.5 18 22.5 14 17.5" />
	</svg>`,
	affix: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="18 4.5 30 18 18 31.5 6 18" />
		<polygon points="18 10.5 24 18 18 25.5 12 18" />
		<line x1="18" y1="4.5" x2="18" y2="10.5" />
		<line x1="18" y1="25.5" x2="18" y2="31.5" />
		<line x1="6" y1="18" x2="12" y2="18" />
		<line x1="24" y1="18" x2="30" y2="18" />
	</svg>`,
	zhanfa: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="18 4 29 11 29 25 18 32 7 25 7 11" />
		<polygon points="18 10 24 18 18 26 12 18" />
		<circle cx="18" cy="18" r="2.2" />
	</svg>`,
};

const DROP_ICONS = {
	relic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><polygon points="12 3 19 8 16 20 8 20 5 8" /><line x1="5" y1="8" x2="19" y2="8" /></svg>`,
	supply: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" /></svg>`,
	diamond: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><polygon points="12 3 20 12 12 21 4 12" /><polygon points="12 8 15.5 12 12 16 8.5 12" /></svg>`,
	heal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><path d="M12 20.2L4.6 13.1a4.6 4.6 0 0 1 6.5-6.5L12 7.5l.9-.9a4.6 4.6 0 0 1 6.5 6.5L12 20.2z" /></svg>`,
};

const ARROW_RIGHT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
	<path d="M5 12h14M13 6l6 6-6 6" />
</svg>`;

const BOND_FLAG_ICONS = {
	activate: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.2L9.7 6.3L14.8 8L9.7 9.7L8 14.8L6.3 9.7L1.2 8L6.3 6.3Z" /></svg>`,
	upgrade: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M3.5 11.5L8 7L12.5 11.5" /><path d="M3.5 6.8L8 2.3L12.5 6.8" /></svg>`,
};

// =====================================================================
// 2. 经典技能 → 来源武将优先映射（优先选用沉稳画质的界限突破立绘，含双级回退）
// =====================================================================
const CLASSIC_SKILL_SOURCE_MAP = {
	mashu: { chars: ['re_machao', 'machao'], name: '马超' },
	qicai: { chars: ['re_huangyueying', 'huangyueying'], name: '黄月英' },
	keji: { chars: ['re_lvmeng', 'lvmeng'], name: '吕蒙' },
	wusheng: { chars: ['re_guanyu', 'guanyu'], name: '关羽' },
	tiandu: { chars: ['re_guojia', 'guojia'], name: '郭嘉' },
	wushuang: { chars: ['re_lvbu', 'lvbu'], name: '吕布' },
	jijiu: { chars: ['huatuo'], name: '华佗' },
	kongcheng: { chars: ['zhugeliang'], name: '诸葛亮' },
	tieji: { chars: ['re_machao', 'machao'], name: '马超' },
	longdan: { chars: ['re_zhaoyun', 'zhaoyun'], name: '赵云' },
	guanxing: { chars: ['zhugeliang'], name: '诸葛亮' },
	jianxiong: { chars: ['re_caocao', 'caocao'], name: '曹操' },
	ganglie: { chars: ['re_xiahoudun', 'xiahoudun'], name: '夏侯惇' },
	jizhi: { chars: ['re_huangyueying', 'huangyueying'], name: '黄月英' },
	fankui: { chars: ['re_simayi', 'simayi'], name: '司马懿' },
	yingzi: { chars: ['re_zhouyu', 'zhouyu'], name: '周瑜' },
	biyue: { chars: ['re_diaochan', 'diaochan'], name: '貂蝉' },
	zhiheng: { chars: ['re_sunquan', 'sunquan'], name: '孙权' },
	yiji: { chars: ['re_guojia', 'guojia'], name: '郭嘉' },
};

function stripPlainText(str) {
	return String(str || '')
		.replace(/<[^>]+>/g, '')
		.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '')
		.trim();
}

function getCharacterImgUrl(charId, lib) {
	const base = lib?.assetURL || '';
	const info = lib?.character?.[charId];
	if (info && !Array.isArray(info) && typeof info.img === 'string' && info.img) {
		return info.img.startsWith('http') || info.img.startsWith('data:') || info.img.startsWith(base)
			? info.img
			: `${base}${info.img}`;
	}
	return `${base}image/character/${charId}.jpg`;
}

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

function isCharacterUnseen(info) {
	if (!info) return true;
	const tags = Array.isArray(info) ? info[4] : info.tags;
	return Array.isArray(tags) && tags.includes('unseen');
}

function getCharacterSkills(info) {
	if (!info) return null;
	return Array.isArray(info) ? info[3] : info.skills;
}

function buildOwnerEntry(charId, lib) {
	const rawName = lib?.translate?.[charId] || charId;
	return {
		chars: [charId],
		name: stripPlainText(rawName) || charId,
	};
}

function findDynamicSkillOwner(skillId, lib) {
	if (!skillId || !lib?.character) return null;

	// 1. 优先复用无名杀原生 _status.skillOwner（与 chooseButton [list, "skill"] 一致）
	const nativeOwner = _status?.skillOwner?.[skillId];
	if (nativeOwner && nativeOwner !== 'shibing' && lib.character[nativeOwner]) {
		return buildOwnerEntry(nativeOwner, lib);
	}

	// 2. 兜底：按官方武将包优先级遍历 lib.characterPack，避免扩展/活动武将抢占
	if (lib.characterPack && typeof lib.characterPack === 'object') {
		const packOrder = [...OFFICIAL_PACK_PRIORITY].reverse();
		const packs = Object.keys(lib.characterPack).sort(
			(a, b) => packOrder.indexOf(b) - packOrder.indexOf(a)
		);
		for (const packName of packs) {
			const pack = lib.characterPack[packName];
			if (!pack || typeof pack !== 'object') continue;
			for (const charId of Object.keys(pack)) {
				const info = lib.character[charId] || pack[charId];
				if (isCharacterUnseen(info)) continue;
				const skills = getCharacterSkills(info);
				if (Array.isArray(skills) && skills.includes(skillId)) {
					return buildOwnerEntry(charId, lib);
				}
			}
		}
	}

	// 3. 最终兜底：直接遍历 lib.character（无 characterPack 的单测环境）
	for (const [charId, info] of Object.entries(lib.character)) {
		if (isCharacterUnseen(info)) continue;
		const skills = getCharacterSkills(info);
		if (Array.isArray(skills) && skills.includes(skillId)) {
			return buildOwnerEntry(charId, lib);
		}
	}
	return null;
}

/**
 * 解析单张奖励卡的徽章图片、回退图标、来源名称与渲染元数据
 */
export function resolveOfferCardMeta(offer, lib, runState = null) {
	const disp = getRewardOfferDisplay(offer, lib);
	if (!disp) return null;

	const assetBase = lib?.assetURL || '';
	let iconType = 'affix';
	let imgCandidates = [];
	let imgKind = 'portrait'; // 'portrait' | 'card'
	let imgFocus = null;
	let sourceAlt = '';
	let categoryLabel = disp.tagLabel || '';
	let occupiesSkillSlot = false;
	let replaceEquip = null; // 装备契约：同槽位将被替换的现有契约
	let replacesZhanfa = false;
	let replacesZhanfaMode = null;
	let zhanfaNoteOverride = null;
	let bondBadges = [];
	let bondDelta = null;

	if (offer.kind === 'zhanfa') {
		iconType = 'zhanfa';
		occupiesSkillSlot = false;
		if (disp.image) {
			imgCandidates = [`${assetBase}${disp.image}`];
		}
		imgKind = 'zhanfa';
		sourceAlt = `永夜战法：${disp.name}`;
		categoryLabel = `永夜战法 · ${disp.rarityLabel}`;
		bondBadges = Array.isArray(disp.tagBadges) ? disp.tagBadges : [];
		bondDelta = previewZhanfaBondDelta(runState?.zhanfas || [], offer.id, lib);

		const mgr = lib?.yyZhanfa || globalThis?.lib?.yyZhanfa;
		let replaceId = null;
		let replaceMode = offer.replaceMode || null;
		if (Array.isArray(runState?.zhanfas) && mgr) {
			const incomingRec = mgr.get(offer.id);
			const incomingFam = mgr.getFamily
				? mgr.getFamily(offer.id, true)
				: incomingRec?.yyjlFamily || incomingRec?.family || null;
			if (incomingRec && incomingFam) {
				const ownedSameFam = runState.zhanfas
					.map(id => mgr.get(id))
					.find(rec => {
						if (!rec || rec.id === incomingRec.id) return false;
						const fam = mgr.getFamily ? mgr.getFamily(rec.id, true) : rec.yyjlFamily || rec.family;
						return fam === incomingFam;
					});
				if (ownedSameFam) {
					replaceId = ownedSameFam.id;
					replaceMode = (incomingRec.tier || 1) > (ownedSameFam.tier || 1) ? 'upgrade' : 'swap';
				}
			}
		} else if (offer.replacesZhanfaId) {
			replaceId = offer.replacesZhanfaId;
			replaceMode = offer.replaceMode || 'upgrade';
		}

		replacesZhanfa = Boolean(replaceId);
		replacesZhanfaMode = replaceId ? replaceMode || 'upgrade' : null;
		if (replaceId) {
			const oldInfo = getZhanfaDisplayInfo(replaceId, lib);
			zhanfaNoteOverride =
				replacesZhanfaMode === 'swap'
					? `将替换现有同系列战法「${oldInfo.name}」`
					: `将升阶替换现有战法「${oldInfo.name}」`;
		} else if (Array.isArray(runState?.zhanfas) && offer.replacesZhanfaId) {
			zhanfaNoteOverride = disp.upgradeTarget ? `可升阶：下一阶为「${disp.upgradeTarget.name}」` : '';
		}
	} else if (offer.kind === 'skill') {
		iconType = 'skill';
		occupiesSkillSlot = true;
		const isCustom = Boolean(YYJL_CUSTOM_SKILLS[offer.id]);
		if (!isCustom) {
			const mapped = CLASSIC_SKILL_SOURCE_MAP[offer.id] || findDynamicSkillOwner(offer.id, lib);
			if (mapped) {
				imgCandidates = mapped.chars.map(cid => getCharacterImgUrl(cid, lib));
				imgKind = 'portrait';
				sourceAlt = `来源武将：${mapped.name}`;
				if (mapped.name) {
					categoryLabel = `${disp.tagLabel} · ${mapped.name}`;
				}
			}
		}
	} else if (offer.kind === 'equip') {
		const eq = YYJL_START_EQUIPS[offer.id];
		const isMount = eq?.slot === 'equip3' || eq?.slot === 'equip4';
		iconType = isMount ? 'mount' : 'equip';
		if (eq?.cardName) {
			imgCandidates = [`${assetBase}image/card/${eq.cardName}.png`];
			imgKind = 'card';
			imgFocus = YYJL_EQUIP_CARD_IMG_FOCUS[eq.cardName] || null;
			const cardLabel = stripPlainText(lib?.translate?.[eq.cardName] || eq.name.replace(/契约$/, ''));
			sourceAlt = `来源装备：${cardLabel}`;
			if (cardLabel) {
				categoryLabel = `${disp.tagLabel} · ${cardLabel}`;
			}
			// 同装备槽位已有其他契约时，记录将被替换的现有契约名
			const ownedCardName = runState?.startEquips?.[eq.slot];
			if (ownedCardName && ownedCardName !== eq.cardName) {
				const ownedEq = Object.values(YYJL_START_EQUIPS).find(e => e.cardName === ownedCardName);
				if (ownedEq) {
					replaceEquip = { slot: eq.slot, slotLabel: eq.slotLabel, id: ownedEq.id, name: ownedEq.name };
				}
			}
		}
	} else {
		iconType = 'affix';
	}

	const semanticKind =
		offer.kind === 'skill'
			? 'skill'
			: offer.kind === 'boon'
				? 'boon'
				: offer.kind === 'equip'
					? 'equip'
					: offer.kind === 'zhanfa'
						? 'zhanfa'
						: '';
	const semanticSpec = semanticKind
		? getSemanticIconSpec(semanticKind, offer.id, {
				rarity: disp.rarity,
				className: '',
			})
		: null;

	return {
		offer,
		disp,
		name: stripPlainText(disp.name),
		desc: stripPlainText(disp.desc),
		note: replaceEquip
			? `将替换现有装备契约「${replaceEquip.name}」。`
			: zhanfaNoteOverride !== null
				? stripPlainText(zhanfaNoteOverride)
				: stripPlainText(disp.subDesc || ''),
		replaceEquip,
		replacesZhanfa,
		replacesZhanfaMode,
		bondBadges,
		bondDelta,
		rarity: disp.rarity || 'common',
		rarityLabel: disp.rarityLabel || '普通',
		iconType,
		semanticIconSvg: semanticSpec?.svg || '',
		semanticIconColor: semanticSpec?.color || '',
		imgCandidates,
		imgKind,
		imgFocus,
		sourceAlt,
		categoryLabel: stripPlainText(categoryLabel),
		occupiesSkillSlot,
	};
}

function renderRarityMarks(rarity, rarityLabel) {
	const isLegend = rarity === 'legend';
	const isEpic = rarity === 'epic';
	const isRare = rarity === 'rare';
	const isUncommon = rarity === 'uncommon';
	const count = isLegend ? 4 : isEpic ? 3 : isRare || isUncommon ? 2 : 1;
	const modClass = isLegend
		? ' is-legend'
		: isEpic
			? ' is-epic'
			: isRare
				? ' is-rare'
				: isUncommon
					? ' is-uncommon'
					: '';
	const diamonds = Array.from(
		{ length: count },
		() => '<span class="yyjl-rarity-diamond" aria-hidden="true"></span>'
	).join('');
	return `<div class="yyjl-rarity-marks${modClass}" title="稀有度：${escapeHtml(rarityLabel)}" aria-label="稀有度：${escapeHtml(rarityLabel)}">${diamonds}</div>`;
}

function renderBadge(meta) {
	const iconSvg = meta.semanticIconSvg || CATEGORY_ICONS[meta.iconType] || CATEGORY_ICONS.skill;
	const firstSrc = meta.imgCandidates[0] || '';
	const hasImg = Boolean(firstSrc);
	const accentStyle =
		!hasImg && meta.semanticIconColor
			? ` style="--yyjl-icon-accent:${escapeHtml(meta.semanticIconColor)}"`
			: '';
	const accentCls = !hasImg && meta.semanticIconColor ? ' has-icon-accent' : '';
	const imgClass =
		meta.imgKind === 'card'
			? 'yyjl-card-badge-img is-card'
			: meta.imgKind === 'zhanfa'
				? 'yyjl-card-badge-img is-zhanfa'
				: 'yyjl-card-badge-img is-portrait';
	const focusStyle =
		meta.imgKind === 'card' && meta.imgFocus
			? ` style="--yyjl-card-fx:${Number(meta.imgFocus.x) || 50}%;--yyjl-card-fy:${Number(meta.imgFocus.y) || 50}%"`
			: '';

	const imgHtml = hasImg
		? `<img class="${imgClass}"${focusStyle} src="${escapeHtml(firstSrc)}" alt="${escapeHtml(meta.sourceAlt || meta.name)}" draggable="false" />`
		: '';

	return `
		<div class="yyjl-card-badge${hasImg ? '' : ' is-fallback'}${accentCls}"${accentStyle}>
			<div class="yyjl-card-badge-core">
				${imgHtml}
				<span class="yyjl-card-badge-fallback" aria-hidden="true">${iconSvg}</span>
			</div>
		</div>
	`;
}

/**
 * 渲染第四批重构版【战后奖励三选一界面】
 */
const REWARD_ZHANFA_REROLL_COST = 25;

function renderBondTagsRowHtml(badges) {
	if (!Array.isArray(badges) || !badges.length) return '';
	return `
		<div class="yyjl-bond-tags-row" aria-label="战法羁绊标签">
			${badges
				.map(
					b =>
						`<span class="yyjl-bond-tag" data-bond-tip="${escapeHtml(b.id)}" style="--bond-color:${escapeHtml(b.color)};--bond-accent:${escapeHtml(b.accent)}"><span class="yyjl-bond-tag-dot" aria-hidden="true"></span>${escapeHtml(b.name)}</span>`
				)
				.join('')}
		</div>
	`;
}

function buildBondUnlockFlagHtml(meta) {
	const unlocked = meta?.bondDelta?.unlocked;
	if (!Array.isArray(unlocked) || !unlocked.length) return '';

	const isSingle = unlocked.length === 1;
	const allUpgrade = unlocked.every(u => u.beforeTier > 0);
	const allActivate = unlocked.every(u => u.beforeTier === 0);
	const iconSvg = allUpgrade ? BOND_FLAG_ICONS.upgrade : BOND_FLAG_ICONS.activate;

	let label = '';
	if (isSingle) {
		const u = unlocked[0];
		const verb = u.beforeTier > 0 ? '升级' : '激活';
		const prefix = u.name && u.name.length <= 2 ? u.name : '羁绊';
		label = `${prefix}${verb}`;
	} else if (unlocked.length === 2) {
		label = allUpgrade ? '双羁绊升级' : allActivate ? '双羁绊激活' : '双羁绊进阶';
	} else {
		label = allUpgrade ? `羁绊升级×${unlocked.length}` : `羁绊激活×${unlocked.length}`;
	}

	const styleAttr = isSingle
		? ` style="--bond-flag-color:${escapeHtml(unlocked[0].color)};--bond-flag-accent:${escapeHtml(unlocked[0].accent)}"`
		: '';
	const ariaText = unlocked
		.map(
			u =>
				`${u.name} ${u.beforeCount}→${u.afterCount}，${u.beforeTier > 0 ? '升级至' : '激活'} ${u.unlockedTier} 档羁绊`
		)
		.join('；');

	return `
		<span
			class="yyjl-card-bond-flag${allUpgrade ? ' is-upgrade' : ' is-activate'}"
			data-bond-unlock-flag="1"
			tabindex="0"
			aria-label="${escapeHtml(ariaText)}"${styleAttr}
		>
			<span class="yyjl-card-bond-flag-icon" aria-hidden="true">${iconSvg}</span>
			<span class="yyjl-card-bond-flag-text">${escapeHtml(label)}</span>
		</span>
	`;
}

export function renderRewardView(
	runState,
	reward,
	lib,
	onDone,
	{ gachaActReward = null, _stageIndex = 0, nodeCache = null, onPersist = null } = {}
) {
	hideYyjlPopover();
	hideMinimalTooltip(true);
	document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());

	const safeReward = reward || {};

	// 1. 战后固定战利品（金币 / 遗物 / 战备道具 / 悬赏道具）直接自动入库（幂等防重入）
	let supplySoldForGold = Boolean(safeReward._supplySoldForGold);
	let bountySupplySoldForGold = Boolean(safeReward._bountySupplySoldForGold);
	if (!safeReward._autoClaimed) {
		safeReward._autoClaimed = true;
		if (safeReward.gold > 0) {
			runState.gold = (runState.gold || 0) + safeReward.gold;
		}
		if (safeReward.relic?.id) {
			grantRelicToRun(runState, safeReward.relic.id, lib);
		}
		if (safeReward.supply?.id) {
			if (!addSupplyToRun(runState, safeReward.supply.id)) {
				runState.gold = (runState.gold || 0) + 30;
				supplySoldForGold = true;
				safeReward._supplySoldForGold = true;
			}
		}
		if (safeReward.bountySupply?.id) {
			if (!addSupplyToRun(runState, safeReward.bountySupply.id)) {
				runState.gold = (runState.gold || 0) + 30;
				bountySupplySoldForGold = true;
				safeReward._bountySupplySoldForGold = true;
			}
		}
	}

	// 立即刷新顶部通用状态栏（金币/体力/构筑与遗物数据即时同步）
	_status.yyjlRefreshTopBar?.();

	// 2. 解析多阶段战后抉择队列（普通战：1 步战法三选一；精英/首领战：技能三选一 → 战法三选一）
	const stages =
		Array.isArray(safeReward.rewardStages) && safeReward.rewardStages.length
			? safeReward.rewardStages
			: [
					{
						kind: 'mixed',
						title: '战斗胜利',
						subtitle: '选择 1 项构筑奖励',
						offers: Array.isArray(safeReward.offers) ? safeReward.offers : [],
					},
				];
	const stageIdx = Math.max(0, Math.min(stages.length - 1, Number(_stageIndex) || 0));
	const currentStage = stages[stageIdx];
	const hasNextStage = stageIdx + 1 < stages.length;

	// 防 SL：若缓存里已有本次重随后的战法列表，优先恢复
	if (currentStage?.kind === 'zhanfa' && nodeCache) {
		if (Array.isArray(nodeCache.rewardZhanfaOffers) && nodeCache.rewardZhanfaOffers.length) {
			currentStage.offers = nodeCache.rewardZhanfaOffers;
		} else if (Array.isArray(currentStage.offers) && currentStage.offers.length) {
			nodeCache.rewardZhanfaOffers = currentStage.offers;
		}
	}

	const offersMeta = (Array.isArray(currentStage?.offers) ? currentStage.offers : [])
		.map(offer => resolveOfferCardMeta(offer, lib, runState))
		.filter(Boolean);

	const skillCount = (runState.skills || []).length;
	const maxSkills = runState.maxSkills || 4;
	const zhanfaCount = (runState.zhanfas || []).length;
	const isSlotFull = skillCount >= maxSkills;
	const isBoss = Boolean(safeReward.isBoss);
	const isSkillStage = currentStage?.kind === 'skill';
	const isZhanfaStage = currentStage?.kind === 'zhanfa';
	const bondSummary = isZhanfaStage ? computeZhanfaBonds(runState.zhanfas || [], lib) : null;
	const rerollUsed = Boolean(nodeCache ? nodeCache.zhanfaRerollUsed : safeReward._zhanfaRerollUsed);
	const canAffordReroll = (runState.gold || 0) >= REWARD_ZHANFA_REROLL_COST;

	// 2. 精英 / Boss 额外掉落与跨幕奖励轻提示（普通战仅金币时不渲染，保持绝对纯净）
	const dropSegments = [];
	if (safeReward.relic) {
		const relicName = stripPlainText(safeReward.relic.name);
		const relicSpec = getSemanticIconSpec('relic', safeReward.relic.id, {
			rarity: safeReward.relic.rarity,
			className: '',
		});
		dropSegments.push(`
			<span class="yyjl-reward-drop-item">
				<span class="yyjl-reward-drop-icon" style="--yyjl-icon-accent:${escapeHtml(relicSpec.color)}" aria-hidden="true">${relicSpec.svg}</span>
				<span>遗物</span>
				<span class="yyjl-reward-drop-term" data-drop-term="relic" tabindex="0">${escapeHtml(relicName)}</span>
			</span>
		`);
	}
	if (safeReward.supply) {
		const supplyName = stripPlainText(safeReward.supply.name);
		const suffix = supplySoldForGold ? '（栏满已折算 +30 金币）' : '';
		const supplySpec = getSemanticIconSpec('supply', safeReward.supply.id, {
			color: safeReward.supply.color,
			rarity: safeReward.supply.rarity,
			className: '',
		});
		dropSegments.push(`
			<span class="yyjl-reward-drop-item">
				<span class="yyjl-reward-drop-icon" style="--yyjl-icon-accent:${escapeHtml(supplySpec.color)}" aria-hidden="true">${supplySpec.svg}</span>
				<span>道具</span>
				<span class="yyjl-reward-drop-term" data-drop-term="supply" tabindex="0">${escapeHtml(supplyName)}</span>${suffix ? `<span>${suffix}</span>` : ''}
			</span>
		`);
	}
	if (gachaActReward && gachaActReward.awarded > 0) {
		const balanceHint =
			gachaActReward.balance >= FIVE_PULL_COST
				? '可五连抽'
				: `余额 ${gachaActReward.balance}`;
		dropSegments.push(`
			<span class="yyjl-reward-drop-item">
				${DROP_ICONS.diamond}
				<span>第 ${gachaActReward.act} 幕通关 +${gachaActReward.awarded} 晶钻（${gachaActReward.pulls} 抽 · ${balanceHint}）</span>
			</span>
		`);
	}
	if (safeReward.bountyResult?.completed) {
		const bName = stripPlainText(safeReward.bountyResult.name);
		const bExtra =
			safeReward.bountySupply
				? `（已获道具「${stripPlainText(safeReward.bountySupply.name)}」${bountySupplySoldForGold ? '，栏满折算 +30 金币' : ''}）`
				: safeReward.bountyShieldBonus > 0
				? '（已获 +20 金币、下战护甲 +1）'
				: `（${stripPlainText(safeReward.bountyResult.rewardText)}）`;
		dropSegments.push(`
			<span class="yyjl-reward-drop-item">
				${DROP_ICONS.diamond}
				<span>悬赏达成·${escapeHtml(bName)}${escapeHtml(bExtra)}</span>
			</span>
		`);
	}
	if (safeReward.looterBonusGold > 0) {
		dropSegments.push(`
			<span class="yyjl-reward-drop-item">
				${DROP_ICONS.diamond}
				<span>缉盗缴获 +${safeReward.looterBonusGold} 金币</span>
			</span>
		`);
	}
	if (safeReward.stolenGoldLost > 0) {
		dropSegments.push(`
			<span class="yyjl-reward-drop-item">
				<span>夜盗携 ${safeReward.stolenGoldLost} 金币逃遁</span>
			</span>
		`);
	}
	if (safeReward.postHeal > 0) {
		dropSegments.push(`
			<span class="yyjl-reward-drop-item">
				${DROP_ICONS.heal}
				<span>战后休整回复 ${safeReward.postHeal} 点体力</span>
			</span>
		`);
	}

	const dropsBarHtml = dropSegments.length
		? `
			<div class="yyjl-reward-drops" aria-label="战后已自动入库的战利品">
				<span class="yyjl-reward-drop-label">已入库</span>
				<span class="yyjl-reward-drop-sep" aria-hidden="true"></span>
				${dropSegments.join('<span class="yyjl-reward-drop-sep" aria-hidden="true"></span>')}
			</div>
		`
		: '';

	// 3. 挂载全屏舞台
	const overlay = document.createElement('div');
	overlay.className = 'yyjl-overlay yyjl-main-screen yyjl-with-topbar yyjl-reward-viewport';

	const skipLabel = hasNextStage
		? '跳过此步 · 下一抉择'
		: isBoss && Array.isArray(safeReward.bossRelicOffers) && safeReward.bossRelicOffers.length
			? '跳过并进入首领秘宝'
			: isBoss
				? '跳过并进入下一阶段'
				: '跳过并返回地图';
	const gridCountClass =
		offersMeta.length === 1 ? ' is-count-1' : offersMeta.length === 2 ? ' is-count-2' : '';
	const stagePillHtml =
		stages.length > 1
			? `<span class="yyjl-reward-stage-pill">阶段 ${stageIdx + 1} / ${stages.length}</span>`
			: '';
	const headerTitleText =
		stages.length > 1 ? currentStage.title || '战斗胜利' : isZhanfaStage ? '战斗胜利 · 永夜战法' : '战斗胜利';
	const subtitleMain =
		currentStage?.subtitle ||
		(isZhanfaStage ? '选择 1 项永夜战法加入构筑' : isSkillStage ? '选择 1 项武将技能加入构筑' : '选择 1 项构筑奖励');
	const subtitleCounterHtml = isZhanfaStage
		? `<span>已拥有永夜战法 <span class="yyjl-reward-slot-num">${zhanfaCount}</span> 项</span>`
		: `<span>额外技能槽 <span class="yyjl-reward-slot-num${isSlotFull ? ' is-full' : ''}">${skillCount}/${maxSkills}</span></span>`;

	overlay.innerHTML = `
		<main class="yyjl-reward-stage">
			<section class="yyjl-reward-header" aria-label="战后奖励标题">
				<div class="yyjl-reward-title-row">
					<h1 class="yyjl-reward-title">${escapeHtml(headerTitleText)}</h1>
					${stagePillHtml}
				</div>
				<p class="yyjl-reward-subtitle">
					<span>${escapeHtml(subtitleMain)}</span>
					<span class="yyjl-reward-subtitle-dot" aria-hidden="true">·</span>
					${subtitleCounterHtml}
				</p>
				${stageIdx === 0 ? dropsBarHtml : ''}
				${isZhanfaStage ? `<div class="yyjl-bond-strip" data-role="reward-bond-strip" aria-label="当前永夜战法羁绊进度"></div>` : ''}
			</section>

			<section class="yyjl-reward-grid-wrap" aria-label="战后构筑奖励选项">
				${
					offersMeta.length
						? `<div class="yyjl-reward-grid${gridCountClass}" data-role="reward-grid" role="radiogroup" aria-label="战后奖励三选一"></div>`
						: `<div class="yyjl-reward-empty">当前构筑池已无更多可领取项，请直接继续远征。</div>`
				}
			</section>

			<footer class="yyjl-reward-footer" aria-label="确认与跳过操作">
				<div class="yyjl-footer-status" data-role="footer-status" aria-live="polite">
					<span class="yyjl-footer-status-mark" aria-hidden="true"></span>
					<span class="yyjl-footer-status-text" data-role="footer-status-text"></span>
				</div>

				<div class="yyjl-footer-actions">
					${
						isZhanfaStage
							? `<button type="button" class="yyjl-secondary-btn yyjl-reroll-btn" data-act="reroll" ${rerollUsed || !canAffordReroll ? 'disabled' : ''}>${
									rerollUsed
										? '本战已重随'
										: `重随战法 · ${REWARD_ZHANFA_REROLL_COST} 金币`
								}</button>`
							: ''
					}
					<button type="button" class="yyjl-secondary-btn" data-act="skip">${skipLabel}</button>
					<button type="button" class="yyjl-primary-btn" data-act="confirm" data-sfx="none" data-sfx-denied="1" disabled>
						<span>确认领取</span>
						${ARROW_RIGHT_SVG}
					</button>
				</div>
			</footer>
		</main>
	`;

	const gridEl = overlay.querySelector('[data-role="reward-grid"]');
	const bondStripEl = overlay.querySelector('[data-role="reward-bond-strip"]');
	const footerStatusEl = overlay.querySelector('[data-role="footer-status"]');
	const footerStatusTextEl = overlay.querySelector('[data-role="footer-status-text"]');
	const rerollBtn = overlay.querySelector('[data-act="reroll"]');
	const skipBtn = overlay.querySelector('[data-act="skip"]');
	const confirmBtn = overlay.querySelector('[data-act="confirm"]');

	const renderBondStrip = (previewMeta = null) => {
		if (!bondStripEl || !bondSummary) return;
		const deltaMap = new Map();
		if (previewMeta?.bondDelta?.changes) {
			for (const ch of previewMeta.bondDelta.changes) {
				deltaMap.set(ch.bondId, ch);
			}
		}
		const shownIds = new Set(bondSummary.present.map(e => e.id));
		for (const bondId of deltaMap.keys()) {
			shownIds.add(bondId);
		}
		if (!shownIds.size) {
			bondStripEl.innerHTML = `<span class="yyjl-bond-strip-empty">当前暂无战法羁绊 · 收集同标签战法即可激活 2/4/6 羁绊效果</span>`;
			return;
		}
		const items = Array.from(shownIds)
			.map(id => bondSummary.byId[id])
			.filter(Boolean)
			.sort((a, b) => {
				const da = deltaMap.get(a.id);
				const db = deltaMap.get(b.id);
				if (Boolean(da?.unlockedTier) !== Boolean(db?.unlockedTier)) return da?.unlockedTier ? -1 : 1;
				if (Boolean(da) !== Boolean(db)) return da ? -1 : 1;
				if (a.activeTier !== b.activeTier) return b.activeTier - a.activeTier;
				return b.count - a.count;
			});

		bondStripEl.innerHTML = items
			.map(entry => {
				const ch = deltaMap.get(entry.id);
				const targetTier = ch
					? ch.nextTierAfter || entry.maxTier
					: entry.nextTier || entry.maxTier;
				const countHtml = ch
					? `<span class="yyjl-bond-pill-num">${ch.beforeCount}→${ch.afterCount}${targetTier ? `/${targetTier}` : ''}</span>`
					: `<span class="yyjl-bond-pill-num">${entry.count}${targetTier ? `/${targetTier}` : ''}</span>`;
				const cls = [
					'yyjl-bond-pill',
					entry.isActive || (ch && ch.afterTier > 0) ? 'is-active' : '',
					ch?.unlockedTier ? 'is-preview-unlock' : ch?.lostTier ? 'is-preview-loss' : ch ? 'is-preview-step' : '',
				]
					.filter(Boolean)
					.join(' ');
				const suffix = ch?.unlockedTier ? `<span class="yyjl-bond-pill-star">★</span>` : '';
				return `<span class="${cls}" data-bond-pill="${escapeHtml(entry.id)}" tabindex="0" style="--bond-color:${escapeHtml(entry.color)};--bond-accent:${escapeHtml(entry.accent)}"><span class="yyjl-bond-pill-dot" aria-hidden="true"></span><span>${escapeHtml(entry.name)}</span>${countHtml}${suffix}</span>`;
			})
			.join('');

		bondStripEl.querySelectorAll('[data-bond-pill]').forEach(pillEl => {
			const bondId = pillEl.dataset.bondPill;
			const def = getYyjlBondDef(bondId);
			const entry = bondSummary.byId[bondId];
			if (!def || !entry) return;
			bindMinimalTooltip(pillEl, () => ({
				title: `羁绊 · ${def.name}（当前 ${entry.count} 项${entry.activeTier ? ` · 已激活 ${entry.activeTier} 档` : ' · 未激活'}）`,
				category: def.subtitle || '永夜战法羁绊',
				bondTiers: buildBondTiersTooltip(bondId, entry.activeTier),
				extra: def.desc,
			}));
		});
	};
	renderBondStrip(null);

	// 绑定自动入库轻提示中的遗物/道具极简 Tooltip
	const relicDropTerm = overlay.querySelector('[data-drop-term="relic"]');
	if (relicDropTerm && safeReward.relic) {
		bindMinimalTooltip(relicDropTerm, () => ({
			title: stripPlainText(safeReward.relic.name),
			category: '战后遗物',
			desc: stripPlainText(safeReward.relic.desc),
			extra: '已自动收入行囊，可在顶栏「构筑」或「图鉴」随时查阅。',
		}));
	}
	const supplyDropTerm = overlay.querySelector('[data-drop-term="supply"]');
	if (supplyDropTerm && safeReward.supply) {
		bindMinimalTooltip(supplyDropTerm, () => ({
			title: stripPlainText(safeReward.supply.name),
			category: '战备道具',
			desc: stripPlainText(safeReward.supply.desc),
			extra: supplySoldForGold
				? '道具栏已满，本件战备道具已自动折算为 +30 金币入库。'
				: '已自动存入随身道具栏，战斗中随时可用。',
		}));
	}

	let selectedIdx = -1;

	const finishAndExit = () => {
		hideYyjlPopover();
		hideMinimalTooltip(true);
		_status.yyjlRefreshTopBar?.();
		overlay.remove();
		// 精英/首领双阶段抉择：阶段 1（技能）完成后无缝切入阶段 2（永夜战法）
		if (hasNextStage) {
			renderRewardView(runState, safeReward, lib, onDone, {
				gachaActReward: null,
				_stageIndex: stageIdx + 1,
				nodeCache,
				onPersist,
			});
			return;
		}
		// 若本战击败 Act 1 / Act 2 首领且存在尚未抉择的「首领遗物 3 选 1」，无缝切入首领遗物阶段
		if (
			Array.isArray(safeReward.bossRelicOffers) &&
			safeReward.bossRelicOffers.length > 0 &&
			!safeReward._bossRelicResolved
		) {
			safeReward._bossRelicResolved = true;
			renderBossRelicSelectStage(runState, safeReward.bossRelicOffers, onDone, lib);
			return;
		}
		onDone?.();
	};

	const updateFooter = () => {
		const selected = selectedIdx >= 0 ? offersMeta[selectedIdx] : null;
		footerStatusEl.classList.toggle('has-selection', Boolean(selected));
		confirmBtn.disabled = !selected;

		if (!selected) {
			if (!offersMeta.length) {
				footerStatusTextEl.textContent = '暂无可选构筑奖励，请直接继续前进';
			} else if (isSlotFull && !isZhanfaStage) {
				footerStatusTextEl.innerHTML =
					'<span class="yyjl-footer-status-warn">额外技能槽已满，领取新技能将进入替换流程</span>';
			} else {
				footerStatusTextEl.textContent = isZhanfaStage
					? '请选择 1 项永夜战法，或直接跳过'
					: '请选择 1 项构筑奖励，或直接跳过';
			}
			return;
		}

		// 满槽态下仅选中技能类卡片才提示替换流程；装备契约/高阶战法明确提示替换对象
		if (isSlotFull && selected.occupiesSkillSlot) {
			footerStatusTextEl.innerHTML =
				`已选择：<span class="yyjl-footer-status-strong">${escapeHtml(selected.name)}</span>` +
				`<span class="yyjl-footer-status-warn"> · 额外技能槽已满，确认后将进入技能替换流程</span>`;
		} else if (selected.replaceEquip) {
			footerStatusTextEl.innerHTML =
				`已选择：<span class="yyjl-footer-status-strong">${escapeHtml(selected.name)}</span>` +
				`<span class="yyjl-footer-status-warn"> · 将替换现有装备契约「${escapeHtml(selected.replaceEquip.name)}」</span>`;
		} else if (selected.replacesZhanfa && selected.note) {
			footerStatusTextEl.innerHTML =
				`已选择：<span class="yyjl-footer-status-strong">${escapeHtml(selected.name)}</span>` +
				`<span class="yyjl-footer-status-warn"> · ${escapeHtml(selected.note)}</span>`;
		} else {
			footerStatusTextEl.innerHTML = `已选择：<span class="yyjl-footer-status-strong">${escapeHtml(selected.name)}</span>`;
		}
	};

	const syncSelectionVisuals = () => {
		if (!gridEl) return;
		gridEl.classList.toggle('has-selection', selectedIdx >= 0);
		gridEl.querySelectorAll('.yyjl-reward-card').forEach(cardEl => {
			const idx = Number(cardEl.dataset.offerIdx);
			const isSelected = idx === selectedIdx;
			cardEl.classList.toggle('is-selected', isSelected);
			cardEl.setAttribute('aria-checked', isSelected ? 'true' : 'false');
		});
	};

	if (gridEl) {
		gridEl.innerHTML = offersMeta
			.map((meta, idx) => {
				const noteHtml = meta.note
					? `<p class="yyjl-card-note${meta.replaceEquip || meta.replacesZhanfa ? ' is-replace' : ''}">${escapeHtml(meta.note)}</p>`
					: '';
				const rarCardCls =
					meta.rarity === 'legend'
						? ' is-legend'
						: meta.rarity === 'epic'
							? ' is-epic'
							: '';
				return `
					<article
						class="yyjl-reward-card${rarCardCls}"
						role="radio"
						tabindex="0"
						aria-checked="false"
						data-offer-idx="${idx}"
					>
						<span class="yyjl-card-anchor" aria-hidden="true"></span>
						${buildBondUnlockFlagHtml(meta)}

						<div class="yyjl-card-head">
							${renderBadge(meta)}
							<h2 class="yyjl-card-name">${escapeHtml(meta.name)}</h2>
							${renderRarityMarks(meta.rarity, meta.rarityLabel)}
							${renderBondTagsRowHtml(meta.bondBadges)}
						</div>

						<div class="yyjl-card-body">
							<div class="yyjl-card-desc-scroll">
								<p class="yyjl-card-desc">${escapeHtml(meta.desc)}</p>
							</div>
							${noteHtml}
						</div>

						<div class="yyjl-card-foot">
							<span class="yyjl-card-category">${escapeHtml(meta.categoryLabel)}</span>
						</div>
					</article>
				`;
			})
			.join('');

		// 为圆形徽章图片绑定多级路径回退与 SVG 兜底
		gridEl.querySelectorAll('.yyjl-reward-card').forEach(cardEl => {
			const idx = Number(cardEl.dataset.offerIdx);
			const meta = offersMeta[idx];
			const imgEl = cardEl.querySelector('.yyjl-card-badge-img');
			if (imgEl && meta) {
				let candidateIdx = 0;
				const handleImgError = () => {
					candidateIdx += 1;
					if (candidateIdx < meta.imgCandidates.length) {
						imgEl.src = meta.imgCandidates[candidateIdx];
						return;
					}
					const badge = imgEl.closest('.yyjl-card-badge');
					if (badge) badge.classList.add('is-fallback');
				};
				imgEl.addEventListener('error', handleImgError);
				if (imgEl.complete && imgEl.naturalWidth === 0) {
					handleImgError();
				}
			}

			const toggleSelect = () => {
				selectedIdx = selectedIdx === idx ? -1 : idx;
				syncSelectionVisuals();
				updateFooter();
				renderBondStrip(selectedIdx >= 0 ? offersMeta[selectedIdx] : null);
			};

			cardEl.addEventListener('mouseenter', () => {
				if (isZhanfaStage && selectedIdx < 0) {
					renderBondStrip(meta);
				}
			});
			cardEl.addEventListener('mouseleave', () => {
				if (isZhanfaStage) {
					renderBondStrip(selectedIdx >= 0 ? offersMeta[selectedIdx] : null);
				}
			});

			cardEl.querySelectorAll('[data-bond-tip]').forEach(tagEl => {
				const bondId = tagEl.dataset.bondTip;
				const def = getYyjlBondDef(bondId);
				const entry = bondSummary?.byId?.[bondId];
				if (!def) return;
				bindMinimalTooltip(tagEl, () => ({
					title: `羁绊 · ${def.name}${entry ? `（当前 ${entry.count} 项）` : ''}`,
					category: def.subtitle || '永夜战法羁绊',
					bondTiers: buildBondTiersTooltip(bondId, entry?.activeTier || 0),
					extra: def.desc,
				}));
			});

			const unlockFlagEl = cardEl.querySelector('[data-bond-unlock-flag]');
			if (unlockFlagEl && meta?.bondDelta?.unlocked?.length) {
				const unlockedList = meta.bondDelta.unlocked;
				bindMinimalTooltip(unlockFlagEl, () => {
					const lines = unlockedList.map(u => {
						const def = getYyjlBondDef(u.bondId);
						const tierDef = def?.tiers?.find(t => t.count === u.unlockedTier);
						const action = u.beforeTier > 0 ? `升级至 (${u.unlockedTier}) 档` : `激活 (${u.unlockedTier}) 档`;
						const effectText = tierDef?.desc || tierDef?.summary || '';
						return `${u.name} ${u.beforeCount}→${u.afterCount} · ${action}${effectText ? `\n${effectText}` : ''}`;
					});
					const isMulti = unlockedList.length > 1;
					const allUp = unlockedList.every(u => u.beforeTier > 0);
					const title = isMulti
						? allUp
							? '可升级多项羁绊'
							: '可激活 / 升级多项羁绊'
						: `羁绊${unlockedList[0].beforeTier > 0 ? '升级' : '激活'} · ${unlockedList[0].name}(${unlockedList[0].unlockedTier})`;
					return {
						title,
						category: '永夜战法羁绊',
						desc: lines.join('\n\n'),
						extra: '领取此战法后立即生效，可在顶部羁绊栏查看完整档位。',
					};
				});
			}

			cardEl.addEventListener('click', toggleSelect);
			cardEl.addEventListener('keydown', e => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					toggleSelect();
				}
			});
		});
	}

	// 4. 底部一步式确认 / 重随 / 跳过交互
	if (rerollBtn && isZhanfaStage) {
		rerollBtn.addEventListener('click', () => {
			if (rerollBtn.disabled) return;
			if ((runState.gold || 0) < REWARD_ZHANFA_REROLL_COST) return;
			const prevIds = (currentStage.offers || []).map(o => o?.id).filter(Boolean);
			const nextCount = currentStage.offerCount || Math.max(1, prevIds.length || 3);
			const freshOffers = rollZhanfaOffers(runState, lib, nextCount, {
				boostRarity: Boolean(currentStage.boostRarity),
				excludeExtraIds: prevIds,
			});
			if (!freshOffers.length) return;
			runState.gold = Math.max(0, (runState.gold || 0) - REWARD_ZHANFA_REROLL_COST);
			currentStage.offers = freshOffers;
			if (nodeCache) {
				nodeCache.zhanfaRerollUsed = true;
				nodeCache.rewardZhanfaOffers = freshOffers;
			} else {
				safeReward._zhanfaRerollUsed = true;
			}
			onPersist?.();
			YyjlSfx.play('click');
			hideMinimalTooltip(true);
			_status.yyjlRefreshTopBar?.();
			overlay.remove();
			renderRewardView(runState, safeReward, lib, onDone, {
				gachaActReward,
				_stageIndex: stageIdx,
				nodeCache,
				onPersist,
			});
		});
	}

	skipBtn.addEventListener('click', finishAndExit);

	confirmBtn.addEventListener('click', () => {
		const selected = selectedIdx >= 0 ? offersMeta[selectedIdx] : null;
		if (!selected) return;

		const res = applyOfferToRun(runState, selected.offer, lib);
		if (res.applied) {
			YyjlSfx.play('buff');
			finishAndExit();
			return;
		}

		if (res.reason === 'skill_slots_full') {
			YyjlSfx.play('click');
			openSkillSelectModal(runState.skills || [], lib, {
				shortTitle: '技能槽已满 · 选择替换目标',
				subtitle: '点击要被替换的已有额外技能即可完成替换并返回地图，或点击取消返回重选',
				incomingSkillId: selected.offer.id,
				maxSlots: runState.maxSkills || 4,
				actionLabel: '点击替换',
				onSelect: oldEntry => {
					replaceSkillInRun(runState, oldEntry.id, selected.offer.id);
					finishAndExit();
				},
			});
		}
	});

	updateFooter();
	document.body.appendChild(overlay);
	return overlay;
}

/**
 * 渲染击败 Act 1 / Act 2 首领后的「首领遗物 3 选 1」抉择舞台（复用 16:9 三卡格局，突出双刃剑代价）
 */
function renderBossRelicSelectStage(runState, bossRelics, onDone, lib = null) {
	hideYyjlPopover();
	hideMinimalTooltip(true);
	document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());

	const list = (Array.isArray(bossRelics) ? bossRelics : []).filter(Boolean);
	if (!list.length) {
		onDone?.();
		return null;
	}

	const overlay = document.createElement('div');
	overlay.className = 'yyjl-overlay yyjl-main-screen yyjl-with-topbar yyjl-reward-viewport yyjl-boss-relic-stage';

	const gridCountClass = list.length === 1 ? ' is-count-1' : list.length === 2 ? ' is-count-2' : '';

	overlay.innerHTML = `
		<main class="yyjl-reward-stage">
			<section class="yyjl-reward-header" aria-label="首领秘宝三选一">
				<h1 class="yyjl-reward-title">首领秘宝 · 抉择</h1>
				<p class="yyjl-reward-subtitle">
					<span>从 3 件首领遗物中选择 1 件带入下一幕</span>
					<span class="yyjl-reward-subtitle-dot" aria-hidden="true">·</span>
					<span>规则改写型遗物往往伴随严苛代价</span>
				</p>
			</section>

			<section class="yyjl-reward-grid-wrap" aria-label="首领遗物候选">
				<div class="yyjl-reward-grid${gridCountClass}" data-role="boss-relic-grid" role="radiogroup" aria-label="首领遗物三选一"></div>
			</section>

			<footer class="yyjl-reward-footer" aria-label="确认或跳过首领遗物">
				<div class="yyjl-footer-status" data-role="boss-footer-status" aria-live="polite">
					<span class="yyjl-footer-status-mark" aria-hidden="true"></span>
					<span class="yyjl-footer-status-text" data-role="boss-footer-text">请选择 1 件首领遗物，或放弃并踏入下一幕</span>
				</div>

				<div class="yyjl-footer-actions">
					<button type="button" class="yyjl-secondary-btn" data-act="boss-skip">跳过秘宝</button>
					<button type="button" class="yyjl-primary-btn" data-act="boss-confirm" data-sfx="none" data-sfx-denied="1" disabled>
						<span>收入行囊</span>
						${ARROW_RIGHT_SVG}
					</button>
				</div>
			</footer>
		</main>
	`;

	const gridEl = overlay.querySelector('[data-role="boss-relic-grid"]');
	const statusEl = overlay.querySelector('[data-role="boss-footer-status"]');
	const statusTextEl = overlay.querySelector('[data-role="boss-footer-text"]');
	const skipBtn = overlay.querySelector('[data-act="boss-skip"]');
	const confirmBtn = overlay.querySelector('[data-act="boss-confirm"]');

	let selectedIdx = -1;

	const finish = () => {
		hideYyjlPopover();
		hideMinimalTooltip(true);
		_status.yyjlRefreshTopBar?.();
		overlay.remove();
		onDone?.();
	};

	const syncUi = () => {
		const picked = selectedIdx >= 0 ? list[selectedIdx] : null;
		statusEl.classList.toggle('has-selection', Boolean(picked));
		confirmBtn.disabled = !picked;
		gridEl.classList.toggle('has-selection', Boolean(picked));
		gridEl.querySelectorAll('.yyjl-reward-card').forEach(el => {
			const i = Number(el.dataset.bossIdx);
			const active = i === selectedIdx;
			el.classList.toggle('is-selected', active);
			el.setAttribute('aria-checked', active ? 'true' : 'false');
		});
		if (!picked) {
			statusTextEl.textContent = '请选择 1 件首领遗物，或放弃并踏入下一幕';
		} else if (picked.tradeoff) {
			statusTextEl.innerHTML =
				`已选择：<span class="yyjl-footer-status-strong">${escapeHtml(stripPlainText(picked.name))}</span>` +
				`<span class="yyjl-footer-status-warn"> · 含规则代价，请谨慎权衡</span>`;
		} else {
			statusTextEl.innerHTML = `已选择：<span class="yyjl-footer-status-strong">${escapeHtml(stripPlainText(picked.name))}</span>`;
		}
	};

	gridEl.innerHTML = list
		.map((relic, idx) => {
			const name = stripPlainText(relic.name);
			const desc = stripPlainText(relic.desc);
			const tradeoff = relic.tradeoff ? stripPlainText(relic.tradeoff) : '';
			const isBossRar = relic.rarity === 'boss';
			const tagText = tradeoff ? '首领遗物 · 双刃剑' : isBossRar ? '首领遗物' : '稀有遗物';
			const relicSpec = getSemanticIconSpec('relic', relic.id, {
				rarity: relic.rarity,
				className: '',
			});
			return `
				<article
					class="yyjl-reward-card yyjl-boss-relic-card${tradeoff ? ' has-tradeoff' : ''}"
					role="radio"
					tabindex="0"
					aria-checked="false"
					data-boss-idx="${idx}"
				>
					<span class="yyjl-card-anchor" aria-hidden="true"></span>
					<div class="yyjl-card-head">
						<div class="yyjl-card-badge is-fallback has-icon-accent" style="--yyjl-icon-accent:${escapeHtml(relicSpec.color)}">
							<div class="yyjl-card-badge-core">
								<span class="yyjl-card-badge-fallback" aria-hidden="true">${relicSpec.svg}</span>
							</div>
						</div>
						<h2 class="yyjl-card-name">${escapeHtml(name)}</h2>
						${renderRarityMarks('rare', isBossRar ? '首领' : '稀有')}
					</div>
					<div class="yyjl-card-body">
						<div class="yyjl-card-desc-scroll">
							<p class="yyjl-card-desc">${escapeHtml(desc)}</p>
						</div>
						${tradeoff ? `<p class="yyjl-card-tradeoff">${escapeHtml(tradeoff)}</p>` : ''}
					</div>
					<div class="yyjl-card-foot">
						<span class="yyjl-card-category">${escapeHtml(tagText)}</span>
					</div>
				</article>
			`;
		})
		.join('');

	gridEl.querySelectorAll('.yyjl-reward-card').forEach(cardEl => {
		const idx = Number(cardEl.dataset.bossIdx);
		const toggle = () => {
			selectedIdx = selectedIdx === idx ? -1 : idx;
			syncUi();
		};
		cardEl.addEventListener('click', toggle);
		cardEl.addEventListener('keydown', e => {
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				toggle();
			}
		});
	});

	skipBtn.addEventListener('click', finish);
	confirmBtn.addEventListener('click', () => {
		const picked = selectedIdx >= 0 ? list[selectedIdx] : null;
		if (!picked) return;
		grantRelicToRun(runState, picked.id, lib);
		YyjlSfx.play('buff');
		finish();
	});

	syncUi();
	document.body.appendChild(overlay);
	return overlay;
}
