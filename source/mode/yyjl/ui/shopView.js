/**
 * 《永夜将临》UI 重构：永夜商铺界面
 *
 * 严格遵循预览定稿规范与 tokens.css / shop.css 设计变量：
 * - 16:9 固定全屏无外框布局，承接第三批通用顶栏（.yyjl-topbar）
 * - 三层横向逐行紧凑陈列（技能与强化秘卷 3 列 / 随身战备道具 3 列 / 奇珍遗物与商铺服务 4 列）
 * - 复用第四批「圆形来源头像徽章」（经典技能→武将头像，装备契约→卡牌图，无图/失败自动回退单色线性 SVG）
 * - 1px 细描边克制价格按钮，「遗忘一项技能」使用低饱和暗绯红（--yyjl-danger）细描边区分
 * - 完整保留防 SL 货架缓存（cacheObj）、永夜商会契 75 折、满槽技能替换弹窗、遗忘技能弹窗与实时存档
 */

import { YYJL_RELICS, rollRandomRelic } from '../data/relics.js';
import { getShopOfferBasePrice, rollShopTier1Offers } from '../data/boons.js';
import { computeZhanfaBonds, getYyjlBondDef, buildBondTiersTooltip } from '../data/bonds.js';
import { YYJL_SUPPLIES, rollRandomSupply } from '../data/supplies.js';
import {
	applyOfferToRun,
	replaceSkillInRun,
	removeSkillFromRun,
	addSupplyToRun,
	grantRelicToRun,
	getShopPriceMultiplier,
	syncActiveSquadMember,
} from '../core/runState.js';
import { openSkillSelectModal } from './topBar.js';
import { hideYyjlPopover, RELIC_RARITY_META, escapeHtml } from './glossary.js';
import { bindMinimalTooltip, hideMinimalTooltip } from './eventView.js';
import { resolveOfferCardMeta } from './rewardView.js';
import { getSemanticIconSpec } from './semanticIcons.js';
import { YyjlSfx } from '../core/uiSfx.js';

const SHOP_OFFER_PRICE_VERSION = 3;

// =====================================================================
// 1. 单色线性 SVG 图标集（严格零 Emoji、零渐变）
// =====================================================================
const COIN_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<circle cx="12" cy="12" r="8.5" />
	<rect x="9.2" y="9.2" width="5.6" height="5.6" />
</svg>`;

const ARROW_RIGHT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true">
	<path d="M5 12h14M13 6l6 6-6 6" />
</svg>`;

const OFFER_FALLBACK_ICONS = {
	skill: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M5 4h11a2.5 2.5 0 0 1 2.5 2.5V20H7.5A2.5 2.5 0 0 0 5 22.5V4z" />
		<polygon points="12 8.5 14.8 11.5 12 14.5 9.2 11.5" />
		<line x1="9" y1="17" x2="15" y2="17" />
	</svg>`,
	mount: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M7 20v-5l2.5-3-1-3.8 2.8-3.2 1.4 1.8 3.4.7 2 3-2.4 2-2.4-.7-1.4 2.4 4.1 3V20" />
		<line x1="5" y1="20" x2="19" y2="20" />
	</svg>`,
	equip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="12 3 19 6 19 13 12 21 5 13 5 6" />
		<circle cx="12" cy="11.5" r="3" />
		<line x1="12" y1="3" x2="12" y2="8.5" />
	</svg>`,
	affix: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="12 3 20 12 12 21 4 12" />
		<polygon points="12 7.5 16 12 12 16.5 8 12" />
	</svg>`,
	zhanfa: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="12 2.5 19.5 7 19.5 17 12 21.5 4.5 17 4.5 7" />
		<polygon points="12 6.8 16 12 12 17.2 8 12" />
		<circle cx="12" cy="12" r="1.4" />
	</svg>`,
};

const SUPPLY_ICONS = {
	supply_heal_dew: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 3.5c3.2 4.1 6 7 6 10.7a6 6 0 0 1-12 0c0-3.7 2.8-6.6 6-10.7z" />
		<line x1="12" y1="11" x2="12" y2="16.5" />
		<line x1="9.3" y1="13.8" x2="14.7" y2="13.8" />
	</svg>`,
	supply_iron_aegis: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 3l7 3v5.4c0 4.5-3 7.9-7 9.6-4-1.7-7-5.1-7-9.6V6l7-3z" />
		<line x1="12" y1="7.5" x2="12" y2="15.5" />
	</svg>`,
	supply_tactic_scroll: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M6 4h12v16H6z" />
		<path d="M4 7h2M4 17h2M18 7h2M18 17h2" />
		<line x1="9" y1="9" x2="15" y2="9" />
		<line x1="9" y1="12.5" x2="15" y2="12.5" />
		<line x1="9" y1="16" x2="13" y2="16" />
	</svg>`,
	supply_crossbow_box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M19 5L5 19M19 5l-5.5.5M19 5l-.5 5.5" />
		<path d="M7 9l8 8" />
		<line x1="5" y1="5" x2="9.5" y2="9.5" />
	</svg>`,
	supply_meteor_flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 3c2.4 3.2 5.8 5.6 5.8 10a5.8 5.8 0 0 1-11.6 0c0-2.5 1.1-4.5 2.6-6.2.3 1.6 1.2 2.4 2.2 2.8C10.5 7.2 11.1 5 12 3z" />
		<path d="M12 19a2.5 2.5 0 0 0 2.5-2.5c0-1.4-1-2.4-2.5-3.8-1.5 1.4-2.5 2.4-2.5 3.8A2.5 2.5 0 0 0 12 19z" />
	</svg>`,
	supply_thunder_seal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="13.5 2.5 5.5 13.5 11.5 13.5 10.5 21.5 18.5 10.5 12.5 10.5" />
	</svg>`,
	supply_purify_light: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="12 3 14.4 9.6 21 12 14.4 14.4 12 21 9.6 14.4 3 12 9.6 9.6" />
	</svg>`,
	supply_break_wedge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 3v18M6.5 8.5L12 3l5.5 5.5M8 14h8" />
	</svg>`,
	default: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
	</svg>`,
};

const RELIC_ICONS = {
	yyjl_relic_dawn_chalice: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M6.5 4h11v4.5a5.5 5.5 0 0 1-11 0V4z" />
		<line x1="12" y1="14" x2="12" y2="19.5" />
		<line x1="8" y1="19.5" x2="16" y2="19.5" />
		<line x1="9" y1="8" x2="15" y2="8" />
	</svg>`,
	yyjl_relic_iron_bracer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M6 7h12v10H6z" />
		<line x1="9" y1="7" x2="9" y2="17" />
		<line x1="15" y1="7" x2="15" y2="17" />
		<line x1="6" y1="12" x2="18" y2="12" />
	</svg>`,
	yyjl_relic_swift_feather: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M19.5 4.5C13 4.5 7 9.2 5.5 16.5L4.5 19.5l3-1c7.3-1.5 12-7.5 12-14z" />
		<line x1="5.5" y1="18.5" x2="16.5" y2="7.5" />
	</svg>`,
	yyjl_relic_gilded_coin: COIN_SVG,
	yyjl_relic_supply_belt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<rect x="4" y="8" width="16" height="10" />
		<path d="M9 8V5.5h6V8" />
		<line x1="4" y1="12.5" x2="20" y2="12.5" />
		<rect x="10.5" y="11" width="3" height="3" />
	</svg>`,
	yyjl_relic_obsidian_blade: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M19.5 4.5L9.5 14.5M19.5 4.5L15 5l-7.5 7.5M19.5 4.5L19 9l-7.5 7.5" />
		<path d="M6.5 11.5l6 6M7.5 16.5L4.5 19.5" />
	</svg>`,
	yyjl_relic_mithril_hourglass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<line x1="6" y1="3.5" x2="18" y2="3.5" />
		<line x1="6" y1="20.5" x2="18" y2="20.5" />
		<path d="M7.5 3.5v3.2L12 12l4.5-5.3V3.5" />
		<path d="M7.5 20.5v-3.2L12 12l4.5 5.3v3.2" />
	</svg>`,
	yyjl_relic_thorn_crown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M4 17.5L5.5 8l4.5 4 2-5.5 2 5.5 4.5-4 1.5 9.5H4z" />
		<line x1="4" y1="19.5" x2="20" y2="19.5" />
	</svg>`,
	yyjl_relic_merchant_vip: SUPPLY_ICONS.supply_tactic_scroll,
	yyjl_relic_tactic_pouch: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M8.5 7h7l2.5 5.5a6.5 6.5 0 0 1-12 0L8.5 7z" />
		<path d="M9.5 7L8 4h8l-1.5 3" />
		<line x1="8" y1="10.5" x2="16" y2="10.5" />
	</svg>`,
	yyjl_relic_celestial_anvil: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M4 7.5h16v3.5l-4 2.5H8L4 11V7.5z" />
		<path d="M9 13.5v4h6v-4" />
		<line x1="6" y1="19.5" x2="18" y2="19.5" />
	</svg>`,
	yyjl_relic_eternal_heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M12 20.2L4.6 13.1a4.6 4.6 0 0 1 6.5-6.5L12 7.5l.9-.9a4.6 4.6 0 0 1 6.5 6.5L12 20.2z" />
	</svg>`,
	yyjl_relic_void_mirror: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="12 3 19 8.5 16.5 19.5 7.5 19.5 5 8.5" />
		<polygon points="12 7.5 15.5 12 12 16.5 8.5 12" />
	</svg>`,
	yyjl_relic_enchant_seal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<circle cx="12" cy="12" r="8" />
		<polygon points="12 6 14 10 18 12 14 14 12 18 10 14 6 12 10 10" />
	</svg>`,
	yyjl_relic_enchant_quill: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M19 4C13.5 4.5 9.5 8 7.5 14l-2 5.5 5.5-2c6-2 9.5-6 8-13.5z" />
		<line x1="6.5" y1="18.5" x2="14.5" y2="10.5" />
		<line x1="14" y1="18.5" x2="20" y2="18.5" />
	</svg>`,
	yyjl_relic_enchant_tome: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<rect x="4.5" y="4.5" width="15" height="15" />
		<polygon points="12 7.5 14.8 12 12 16.5 9.2 12" />
		<line x1="4.5" y1="8.5" x2="19.5" y2="8.5" />
	</svg>`,
	default: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="12 3 19 8 16 20 8 20 5 8" />
		<line x1="5" y1="8" x2="19" y2="8" />
	</svg>`,
};

const SERVICE_ICONS = {
	forget: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="12 3.5 20.5 12 12 20.5 3.5 12" />
		<line x1="9" y1="9" x2="15" y2="15" />
		<line x1="15" y1="9" x2="9" y2="15" />
	</svg>`,
	heal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<rect x="4" y="4" width="16" height="16" />
		<line x1="12" y1="8" x2="12" y2="16" />
		<line x1="8" y1="12" x2="16" y2="12" />
	</svg>`,
};

// =====================================================================
// 2. 辅助工具函数
// =====================================================================
function stripPlainText(str) {
	return String(str || '')
		.replace(/<[^>]+>/g, '')
		.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '')
		.trim();
}

function renderRarityMarks(rarity) {
	const isLegend = rarity === 'legend';
	const isEpic = rarity === 'epic';
	const isRare = rarity === 'rare' || rarity === 'boss';
	const isUncommon = rarity === 'uncommon';
	const count = isLegend ? 4 : isEpic ? 3 : isRare || isUncommon ? 2 : 1;
	const cls = isLegend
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
	return `<span class="yyjl-rarity-marks${cls}" aria-hidden="true">${diamonds}</span>`;
}

function renderSourceBadge(meta) {
	const fallbackSvg = meta.semanticIconSvg || OFFER_FALLBACK_ICONS[meta.iconType] || OFFER_FALLBACK_ICONS.skill;
	const firstSrc = meta.imgCandidates?.[0] || '';
	const hasImg = Boolean(firstSrc);
	const accentStyle =
		!hasImg && meta.semanticIconColor
			? ` style="--yyjl-icon-accent:${escapeHtml(meta.semanticIconColor)}"`
			: '';
	const accentCls = !hasImg && meta.semanticIconColor ? ' has-icon-accent' : '';
	const imgClass =
		meta.imgKind === 'card'
			? 'yyjl-source-badge-img is-card'
			: meta.imgKind === 'zhanfa'
				? 'yyjl-source-badge-img is-zhanfa'
				: 'yyjl-source-badge-img';
	const focusStyle =
		meta.imgKind === 'card' && meta.imgFocus
			? ` style="--yyjl-card-fx:${Number(meta.imgFocus.x) || 50}%;--yyjl-card-fy:${Number(meta.imgFocus.y) || 50}%"`
			: '';
	const imgHtml = hasImg
		? `<img class="${imgClass}"${focusStyle} src="${escapeHtml(firstSrc)}" alt="${escapeHtml(meta.sourceAlt || meta.name)}" draggable="false" />`
		: '';

	return `
		<div class="yyjl-source-badge${hasImg ? '' : ' is-fallback'}${accentCls}"${accentStyle}>
			<div class="yyjl-source-badge-core">
				${imgHtml}
				<span class="yyjl-source-badge-fallback" aria-hidden="true">${fallbackSvg}</span>
			</div>
		</div>
	`;
}

function renderPriceButton({ price, disabled, statusText, isSold, isDanger, dataAttr, ariaLabel }) {
	const classes = ['yyjl-price-btn'];
	if (isDanger && !disabled) classes.push('is-danger');
	if (statusText) classes.push('is-status-text');
	if (isSold) classes.push('is-sold-stamp');

	const inner = statusText
		? `<span>${escapeHtml(statusText)}</span>`
		: `${COIN_SVG}<span>${price}</span>`;

	return `
		<button
			type="button"
			class="${classes.join(' ')}"
			${dataAttr}
			data-sfx="none"
			data-sfx-denied="1"
			${disabled ? 'disabled' : ''}
			aria-label="${escapeHtml(ariaLabel)}"
		>
			${inner}
		</button>
	`;
}

function buildOfferCaption(meta, sold) {
	if (sold) return '已收入构筑';
	if (meta.offer?.kind === 'zhanfa') {
		if (meta.replacesZhanfa) {
			return meta.replacesZhanfaMode === 'swap'
				? '同系列战法 · 领取将替换旧项'
				: '高阶战法 · 自动升阶替换';
		}
		return '永夜战法 · 不占技能槽';
	}
	if (meta.offer?.kind === 'skill') {
		if (meta.sourceAlt && meta.sourceAlt.startsWith('来源武将：')) {
			return `来源 · ${meta.sourceAlt.slice(5)}`;
		}
		return '原创战技 · 占技能槽';
	}
	if (meta.offer?.kind === 'equip') {
		return '装备契约 · 不占技能槽';
	}
	return '强化词条 · 不占技能槽';
}

// =====================================================================
// 3. 永夜商铺主渲染入口
// =====================================================================
export function renderShopView(runState, lib, onRefreshTopBar, onDone, cacheObj = null, onPersist = null) {
	hideYyjlPopover();
	hideMinimalTooltip(true);
	document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());

	// 1. 防 SL 货架缓存初始化与价格版本迁移
	if (!cacheObj || !cacheObj.initialized) {
		const offers = rollShopTier1Offers(runState, lib);
		const supplies = [];
		const usedSup = new Set();
		for (let i = 0; i < 3; i++) {
			let picked = rollRandomSupply(['common', 'uncommon', 'rare']);
			for (let retry = 0; retry < 6 && usedSup.has(picked.id); retry++) {
				picked = rollRandomSupply(['common', 'uncommon', 'rare']);
			}
			usedSup.add(picked.id);
			supplies.push({ supplyId: picked.id, basePrice: picked.price || 55, sold: false });
		}
		const relics = [];
		const tempOwned = [...(runState.relics || [])];
		for (let i = 0; i < 2; i++) {
			const r = rollRandomRelic(tempOwned, ['common', 'uncommon', 'rare']);
			if (r) {
				tempOwned.push(r.id);
				relics.push({ relicId: r.id, basePrice: r.price || 150, sold: false });
			}
		}
		const fresh = {
			initialized: true,
			priceVersion: SHOP_OFFER_PRICE_VERSION,
			offers,
			supplies,
			relics,
			forgetUsed: false,
			healUsed: false,
		};
		if (cacheObj) {
			Object.assign(cacheObj, fresh);
			onPersist?.();
		} else {
			cacheObj = fresh;
		}
	} else if (cacheObj.priceVersion !== SHOP_OFFER_PRICE_VERSION && Array.isArray(cacheObj.offers)) {
		const hasLegacyNonZhanfa = cacheObj.offers.some(
			item => !item?.sold && item?.offer && (item.offer.kind === 'equip' || item.offer.kind === 'boon')
		);
		if (hasLegacyNonZhanfa) {
			const soldItems = cacheObj.offers.filter(item => item?.sold);
			const freshOffers = rollShopTier1Offers(runState, lib);
			cacheObj.offers = [...soldItems, ...freshOffers].slice(0, 3);
		} else {
			for (const item of cacheObj.offers) {
				if (item?.offer) {
					item.basePrice = getShopOfferBasePrice(item.offer);
				}
			}
		}
		cacheObj.priceVersion = SHOP_OFFER_PRICE_VERSION;
		onPersist?.();
	}

	const shopOffers = cacheObj.offers || [];
	const shopSupplies = (cacheObj.supplies || [])
		.map((raw, idx) => ({ raw, idx, supply: YYJL_SUPPLIES[raw.supplyId] }))
		.filter(entry => entry.supply);
	const shopRelics = (cacheObj.relics || [])
		.map((raw, idx) => ({ raw, idx, relic: YYJL_RELICS[raw.relicId] }))
		.filter(entry => entry.relic);

	const overlay = document.createElement('div');
	overlay.className = 'yyjl-overlay yyjl-main-screen yyjl-with-topbar yyjl-shop-viewport';
	document.body.appendChild(overlay);

	const render = () => {
		const discount = getShopPriceMultiplier(runState);
		const priceOf = base => Math.max(10, Math.round(base * discount));
		const bondSummary = computeZhanfaBonds(runState.zhanfas || [], lib);
		const forgetReward = 50;
		const healPrice = priceOf(55);
		const forgetUsed = Boolean(cacheObj.forgetUsed);
		const healUsed = Boolean(cacheObj.healUsed);

		const gold = runState.gold || 0;
		const skillsCount = (runState.skills || []).length;
		const maxSkills = runState.maxSkills || 4;
		const suppliesCount = (runState.potions || []).length;
		const maxSupplies = runState.maxPotions || 3;
		const skillFull = skillsCount >= maxSkills;
		const bagFull = suppliesCount >= maxSupplies;

		onRefreshTopBar?.();

		// 1. 解析第一层：技能与强化秘卷（3 列）
		const resolvedOffers = shopOffers
			.map((item, idx) => {
				const meta = resolveOfferCardMeta(item.offer, lib, runState);
				return meta ? { item, idx, meta } : null;
			})
			.filter(Boolean);

		const offersHtml = resolvedOffers.length
			? resolvedOffers
					.map(({ item, idx, meta }) => {
						const price = priceOf(item.basePrice);
						const sold = Boolean(item.sold);
						const unaffordable = !sold && gold < price;
						const cardCls = [
							'yyjl-offer-card',
							sold ? 'is-sold' : '',
							unaffordable ? 'is-unaffordable' : '',
						].filter(Boolean).join(' ');

						const rarityCls =
							meta.rarity === 'legend'
								? ' is-legend'
								: meta.rarity === 'epic'
									? ' is-epic'
									: meta.rarity === 'rare' || meta.rarity === 'boss'
										? ' is-rare'
										: meta.rarity === 'uncommon'
											? ' is-uncommon'
											: '';
						const typeLabel = stripPlainText(meta.disp?.tagLabel || meta.categoryLabel || '');
						const bondTagsHtml =
							Array.isArray(meta.bondBadges) && meta.bondBadges.length
								? `<div class="yyjl-shop-bond-tags">${meta.bondBadges
										.map(
											b =>
												`<span class="yyjl-shop-bond-tag" data-shop-bond-tip="${escapeHtml(b.id)}" style="--bond-color:${escapeHtml(b.color)};--bond-accent:${escapeHtml(b.accent)}"><span class="yyjl-shop-bond-dot" aria-hidden="true"></span>${escapeHtml(b.name)}</span>`
										)
										.join('')}</div>`
								: '';
						let bondDeltaHtml = '';
						if (!sold && meta.bondDelta?.changes?.length) {
							const deltaParts = meta.bondDelta.changes.map(ch =>
								ch.unlockedTier > 0
									? `<span class="is-unlock" style="--bond-color:${escapeHtml(ch.color)}">★购入激活 ${escapeHtml(ch.name)}(${ch.unlockedTier})</span>`
									: `<span style="--bond-color:${escapeHtml(ch.color)}">${escapeHtml(ch.name)} ${ch.beforeCount}→${ch.afterCount}</span>`
							);
							bondDeltaHtml = `<p class="yyjl-shop-bond-delta${meta.bondDelta.unlocked.length ? ' is-unlock' : ''}">${deltaParts.join(' · ')}</p>`;
						}
						const noteHtml = meta.note
							? `<p class="yyjl-offer-note${meta.replaceEquip || meta.replacesZhanfa ? ' is-replace' : ''}">${escapeHtml(meta.note)}</p>`
							: '';

						const btnHtml = renderPriceButton({
							price,
							disabled: sold || unaffordable,
							statusText: sold ? '已售罄' : '',
							isSold: sold,
							isDanger: false,
							dataAttr: `data-buy-offer="${idx}"`,
							ariaLabel: sold ? `${meta.name} 已售罄` : `花费 ${price} 金币购买 ${meta.name}`,
						});

						return `
							<article class="${cardCls}" data-offer-card-idx="${idx}">
								<div class="yyjl-offer-head">
									${renderSourceBadge(meta)}
									<div class="yyjl-offer-title-group">
										<h3 class="yyjl-offer-name">${escapeHtml(meta.name)}</h3>
										<div class="yyjl-meta-row">
											${renderRarityMarks(meta.rarity)}
											<span class="yyjl-rarity-label${rarityCls}">${escapeHtml(meta.rarityLabel)}</span>
											${typeLabel ? `<span class="yyjl-meta-dot" aria-hidden="true">·</span><span class="yyjl-meta-type">${escapeHtml(typeLabel)}</span>` : ''}
										</div>
										${bondTagsHtml}
									</div>
								</div>

								<div class="yyjl-offer-body">
									<div class="yyjl-desc-scroll">
										<p class="yyjl-offer-desc">${escapeHtml(meta.desc)}</p>
									</div>
									${bondDeltaHtml}
									${noteHtml}
								</div>

								<div class="yyjl-card-foot">
									<span class="yyjl-foot-caption">${escapeHtml(buildOfferCaption(meta, sold))}</span>
									${btnHtml}
								</div>
							</article>
						`;
					})
					.join('')
			: '<div class="yyjl-shop-empty-cell">本期技能与永夜战法已全部售罄。</div>';

		// 2. 第二层：随身战备道具（3 列）
		const suppliesHtml = shopSupplies.length
			? shopSupplies
					.map(({ raw, idx, supply }) => {
						const price = priceOf(raw.basePrice);
						const sold = Boolean(raw.sold);
						const unaffordable = !sold && !bagFull && gold < price;
						const disabled = sold || bagFull || unaffordable;
						const statusText = sold ? '已售罄' : bagFull ? '道具栏已满' : '';
						const cardCls = [
							'yyjl-item-card',
							sold ? 'is-sold' : '',
							bagFull && !sold ? 'is-disabled' : '',
							unaffordable ? 'is-unaffordable' : '',
						].filter(Boolean).join(' ');

						const name = stripPlainText(supply.name);
						const desc = stripPlainText(supply.desc);
						const supplySpec = getSemanticIconSpec('supply', supply.id, {
							color: supply.color,
							rarity: supply.rarity,
							className: '',
						});

						const btnHtml = renderPriceButton({
							price,
							disabled,
							statusText,
							isSold: sold,
							isDanger: false,
							dataAttr: `data-buy-supply="${idx}"`,
							ariaLabel: sold
								? `${name} 已售罄`
								: bagFull
									? `道具栏已满，无法购买 ${name}`
									: `花费 ${price} 金币购买 ${name}`,
						});

						return `
							<article class="${cardCls}">
								<div class="yyjl-item-head">
									<div class="yyjl-item-title-wrap">
										<span class="yyjl-line-icon has-icon-accent" style="--yyjl-icon-accent:${escapeHtml(supplySpec.color)}" aria-hidden="true">${supplySpec.svg}</span>
										<h3 class="yyjl-item-name">${escapeHtml(name)}</h3>
									</div>
									<span class="yyjl-item-tag">一次性战备</span>
								</div>
								<div class="yyjl-item-body">
									<div class="yyjl-desc-scroll">
										<p class="yyjl-item-desc">${escapeHtml(desc)}</p>
									</div>
								</div>
								<div class="yyjl-card-foot">
									<span class="yyjl-foot-caption">${sold ? '已装入随身囊' : '战斗内随时使用'}</span>
									${btnHtml}
								</div>
							</article>
						`;
					})
					.join('')
			: '<div class="yyjl-shop-empty-cell">本期随身战备道具已售罄。</div>';

		// 3. 第三层：奇珍遗物（2 项） + 商铺服务（2 项）
		const relicsHtml = shopRelics
			.map(({ raw, idx, relic }) => {
				const price = priceOf(raw.basePrice);
				const sold = Boolean(raw.sold);
				const unaffordable = !sold && gold < price;
				const rar = RELIC_RARITY_META[relic.rarity] || RELIC_RARITY_META.common;
				const cardCls = [
					'yyjl-item-card',
					sold ? 'is-sold' : '',
					unaffordable ? 'is-unaffordable' : '',
				].filter(Boolean).join(' ');

				const name = stripPlainText(relic.name);
				const desc = stripPlainText(relic.desc);
				const relicSpec = getSemanticIconSpec('relic', relic.id, {
					rarity: relic.rarity,
					className: '',
				});

				const btnHtml = renderPriceButton({
					price,
					disabled: sold || unaffordable,
					statusText: sold ? '已售罄' : '',
					isSold: sold,
					isDanger: false,
					dataAttr: `data-buy-relic="${idx}"`,
					ariaLabel: sold ? `${name} 已售罄` : `花费 ${price} 金币购买 ${name}`,
				});

				return `
					<article class="${cardCls}">
						<div class="yyjl-item-head">
							<div class="yyjl-item-title-wrap">
								<span class="yyjl-line-icon has-icon-accent" style="--yyjl-icon-accent:${escapeHtml(relicSpec.color)}" aria-hidden="true">${relicSpec.svg}</span>
								<h3 class="yyjl-item-name">${escapeHtml(name)}</h3>
							</div>
							<span class="yyjl-item-tag">
								${renderRarityMarks(relic.rarity)}
								<span>${escapeHtml(rar.label)}</span>
							</span>
						</div>
						<div class="yyjl-item-body">
							<div class="yyjl-desc-scroll">
								<p class="yyjl-item-desc">${escapeHtml(desc)}</p>
							</div>
						</div>
						<div class="yyjl-card-foot">
							<span class="yyjl-foot-caption">${sold ? '已纳入藏品' : '全远征生效'}</span>
							${btnHtml}
						</div>
					</article>
				`;
			})
			.join('');

		// 服务 1：遗忘一项技能（遗忘后获得金币）
		const noExtraSkills = skillsCount <= 0;
		const forgetDisabled = forgetUsed || noExtraSkills;
		const forgetStatus = forgetUsed ? '本次已用' : noExtraSkills ? '无额外技能' : '';
		const forgetCls = [
			'yyjl-item-card',
			'is-danger',
			forgetUsed ? 'is-sold' : '',
			noExtraSkills ? 'is-disabled' : '',
		].filter(Boolean).join(' ');

		const forgetBtn = renderPriceButton({
			price: `+${forgetReward}`,
			disabled: forgetDisabled,
			statusText: forgetStatus,
			isSold: forgetUsed,
			isDanger: true,
			dataAttr: 'data-act="forget"',
			ariaLabel: forgetUsed
				? '遗忘一项技能本次已用'
				: noExtraSkills
					? '无额外技能可遗忘'
					: `遗忘一项技能可获得 ${forgetReward} 金币`,
		});

		// 服务 2：紧急医疗包扎
		const isFullHp = runState.hp >= runState.maxHp;
		const healUnaffordable = !healUsed && !isFullHp && gold < healPrice;
		const healDisabled = healUsed || isFullHp || healUnaffordable;
		const healStatus = healUsed ? '本次已用' : isFullHp ? '已满血' : '';
		const healCls = [
			'yyjl-item-card',
			healUsed ? 'is-sold' : '',
			isFullHp && !healUsed ? 'is-disabled' : '',
			healUnaffordable ? 'is-unaffordable' : '',
		].filter(Boolean).join(' ');

		const healBtn = renderPriceButton({
			price: healPrice,
			disabled: healDisabled,
			statusText: healStatus,
			isSold: healUsed,
			isDanger: false,
			dataAttr: 'data-act="heal"',
			ariaLabel: healUsed
				? '紧急医疗包扎本次已用'
				: isFullHp
					? '当前已满血'
					: `花费 ${healPrice} 金币回复 2 点体力`,
		});

		const discountHtml =
			discount < 1
				? '<span class="yyjl-shop-discount-tag">已享永夜商会契 75 折</span>'
				: '<span class="yyjl-shop-gold-note">点击价格即刻成交 · 离开后货架刷新</span>';

		const shopBondsBarHtml = bondSummary.present.length
			? `<div class="yyjl-shop-bond-strip" aria-label="当前战法羁绊">${bondSummary.present
					.map(e => {
						const targetTier = e.nextTier || e.maxTier;
						return `<span class="yyjl-shop-bond-pill${e.isActive ? ' is-active' : ''}" data-shop-bond-tip="${escapeHtml(e.id)}" tabindex="0" style="--bond-color:${escapeHtml(e.color)};--bond-accent:${escapeHtml(e.accent)}"><span class="yyjl-shop-bond-dot" aria-hidden="true"></span><span>${escapeHtml(e.name)}</span><span class="yyjl-shop-bond-num">${e.count}${targetTier ? `/${targetTier}` : ''}</span></span>`;
					})
					.join('')}</div>`
			: '';

		overlay.innerHTML = `
			<main class="yyjl-shop-stage">
				<section class="yyjl-shop-header" aria-label="永夜商铺页头">
					<div class="yyjl-shop-header-left">
						<h1 class="yyjl-shop-title">永夜商铺</h1>
						<div class="yyjl-shop-gold-sync${gold < 135 ? ' is-low' : ''}" aria-live="polite">
							<span>当前持有</span>
							<svg class="yyjl-shop-gold-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
								<circle cx="12" cy="12" r="8.5" />
								<rect x="9.2" y="9.2" width="5.6" height="5.6" />
							</svg>
							<span class="yyjl-shop-gold-val">${gold}</span>
							${discountHtml}
						</div>
						${shopBondsBarHtml}
					</div>

					<button type="button" class="yyjl-leave-btn" data-act="leave">
						<span>离开商铺</span>
						${ARROW_RIGHT_SVG}
					</button>
				</section>

				<div class="yyjl-shop-tiers">
					<section class="yyjl-tier-offers" aria-label="技能与永夜战法">
						<div class="yyjl-shop-section-head">
							<h2 class="yyjl-shop-section-title">技能与永夜战法</h2>
							<span class="yyjl-shop-section-meta">
								额外技能槽
								<span class="yyjl-shop-section-meta-num${skillFull ? ' is-full' : ''}">${skillsCount}/${maxSkills}</span>
								· 已拥有战法
								<span class="yyjl-shop-section-meta-num">${(runState.zhanfas || []).length}</span>
							</span>
						</div>
						<div class="yyjl-offers-grid">${offersHtml}</div>
					</section>

					<div class="yyjl-shelf-divider" aria-hidden="true"></div>

					<section class="yyjl-tier-supplies" aria-label="随身战备道具">
						<div class="yyjl-shop-section-head">
							<h2 class="yyjl-shop-section-title">随身战备道具</h2>
							<span class="yyjl-shop-section-meta">
								一次性消耗 · 当前
								<span class="yyjl-shop-section-meta-num${bagFull ? ' is-full' : ''}">${suppliesCount}/${maxSupplies}</span>${bagFull ? ' · 可打开战备栏点击丢弃' : ''}
							</span>
						</div>
						<div class="yyjl-supplies-grid">${suppliesHtml}</div>
					</section>

					<div class="yyjl-shelf-divider" aria-hidden="true"></div>

					<section class="yyjl-tier-bottom" aria-label="奇珍遗物与商铺服务">
						<div class="yyjl-shop-section-head">
							<h2 class="yyjl-shop-section-title">奇珍遗物与商铺服务</h2>
							<span class="yyjl-shop-section-meta">遗物全远征生效 · 服务每处商铺限用一次</span>
						</div>
						<div class="yyjl-bottom-grid">
							${relicsHtml}
							<article class="${forgetCls}">
								<div class="yyjl-item-head">
									<div class="yyjl-item-title-wrap">
										<span class="yyjl-line-icon" aria-hidden="true">${SERVICE_ICONS.forget}</span>
										<h3 class="yyjl-item-name">遗忘一项技能</h3>
									</div>
									<span class="yyjl-item-tag">槽位整理</span>
								</div>
								<div class="yyjl-item-body">
									<div class="yyjl-desc-scroll">
										<p class="yyjl-item-desc">移除 1 项已装配的额外技能，获得 ${forgetReward} 金币并腾出槽位。</p>
									</div>
								</div>
								<div class="yyjl-card-foot">
									<span class="yyjl-foot-caption">${forgetUsed ? '已整理槽位' : `当前额外技能 ${skillsCount}/${maxSkills}`}</span>
									${forgetBtn}
								</div>
							</article>

							<article class="${healCls}">
								<div class="yyjl-item-head">
									<div class="yyjl-item-title-wrap">
										<span class="yyjl-line-icon" aria-hidden="true">${SERVICE_ICONS.heal}</span>
										<h3 class="yyjl-item-name">紧急医疗包扎</h3>
									</div>
									<span class="yyjl-item-tag">体力回复</span>
								</div>
								<div class="yyjl-item-body">
									<div class="yyjl-desc-scroll">
										<p class="yyjl-item-desc">立即回复 2 点体力（当前 <span class="yyjl-hp-inline">${runState.hp}/${runState.maxHp}</span>）。</p>
									</div>
								</div>
								<div class="yyjl-card-foot">
									<span class="yyjl-foot-caption">${healUsed ? '已完成包扎' : isFullHp ? '体力状态完好' : '商铺补给'}</span>
									${healBtn}
								</div>
							</article>
						</div>
					</section>
				</div>
			</main>
		`;

		// 为圆形来源徽章绑定多级路径回退与单色线性 SVG 兜底
		resolvedOffers.forEach(({ idx, meta }) => {
			const cardEl = overlay.querySelector(`[data-offer-card-idx="${idx}"]`);
			const imgEl = cardEl?.querySelector('.yyjl-source-badge-img');
			if (!imgEl) return;
			let candidateIdx = 0;
			const handleImgError = () => {
				candidateIdx += 1;
				if (candidateIdx < meta.imgCandidates.length) {
					imgEl.src = meta.imgCandidates[candidateIdx];
					return;
				}
				const badge = imgEl.closest('.yyjl-source-badge');
				if (badge) badge.classList.add('is-fallback');
			};
			imgEl.addEventListener('error', handleImgError);
			if (imgEl.complete && imgEl.naturalWidth === 0) {
				handleImgError();
			}
		});

		// 绑定商铺内羁绊标签与羁绊进度条悬浮说明
		overlay.querySelectorAll('[data-shop-bond-tip]').forEach(el => {
			const bondId = el.dataset.shopBondTip;
			const def = getYyjlBondDef(bondId);
			const entry = bondSummary.byId[bondId];
			if (!def) return;
			bindMinimalTooltip(el, () => ({
				title: `羁绊 · ${def.name}${entry ? `（当前 ${entry.count} 项${entry.activeTier ? ` · 已激活 ${entry.activeTier} 档` : ''}）` : ''}`,
				category: def.subtitle || '永夜战法羁绊',
				bondTiers: buildBondTiersTooltip(bondId, entry?.activeTier || 0),
				extra: def.desc,
			}));
		});

		// 绑定第一层：技能与强化秘卷购买（含满槽替换流程）
		overlay.querySelectorAll('[data-buy-offer]').forEach(btn => {
			btn.addEventListener('click', () => {
				const idx = Number(btn.dataset.buyOffer);
				const item = shopOffers[idx];
				if (!item || item.sold) return;
				const price = priceOf(item.basePrice);
				if ((runState.gold || 0) < price) return;

				const res = applyOfferToRun(runState, item.offer, lib);
				if (res.applied) {
					runState.gold -= price;
					runState.stats.shopPurchases = (runState.stats.shopPurchases || 0) + 1;
					item.sold = true;
					YyjlSfx.play('coin');
					onPersist?.();
					render();
				} else if (res.reason === 'skill_slots_full') {
					YyjlSfx.play('click');
					openSkillSelectModal(runState.skills || [], lib, {
						shortTitle: '技能槽已满 · 选择替换目标',
						subtitle: `确认替换后将消耗 ${price} 金币并习得新技能`,
						incomingSkillId: item.offer.id,
						maxSlots: runState.maxSkills || 4,
						actionLabel: '点击替换',
						selectSfx: 'coin',
						onSelect: oldEntry => {
							runState.gold -= price;
							runState.stats.shopPurchases = (runState.stats.shopPurchases || 0) + 1;
							replaceSkillInRun(runState, oldEntry.id, item.offer.id);
							item.sold = true;
							onPersist?.();
							render();
						},
					});
				}
			});
		});

		// 绑定第二层：随身战备道具购买
		overlay.querySelectorAll('[data-buy-supply]').forEach(btn => {
			btn.addEventListener('click', () => {
				const idx = Number(btn.dataset.buySupply);
				const raw = cacheObj.supplies?.[idx];
				const supply = raw ? YYJL_SUPPLIES[raw.supplyId] : null;
				if (!raw || !supply || raw.sold) return;
				const price = priceOf(raw.basePrice);
				if ((runState.gold || 0) < price) return;
				if (!addSupplyToRun(runState, supply.id)) {
					YyjlSfx.play('denied');
					return;
				}
				runState.gold -= price;
				runState.stats.shopPurchases = (runState.stats.shopPurchases || 0) + 1;
				raw.sold = true;
				YyjlSfx.play('coin');
				onPersist?.();
				render();
			});
		});

		// 绑定第三层：奇珍遗物购买
		overlay.querySelectorAll('[data-buy-relic]').forEach(btn => {
			btn.addEventListener('click', () => {
				const idx = Number(btn.dataset.buyRelic);
				const raw = cacheObj.relics?.[idx];
				const relic = raw ? YYJL_RELICS[raw.relicId] : null;
				if (!raw || !relic || raw.sold) return;
				const price = priceOf(raw.basePrice);
				if ((runState.gold || 0) < price) return;
				runState.gold -= price;
				runState.stats.shopPurchases = (runState.stats.shopPurchases || 0) + 1;
				raw.sold = true;
				grantRelicToRun(runState, relic.id, lib);
				YyjlSfx.play('coin');
				onPersist?.();
				render();
			});
		});

		// 绑定服务：遗忘一项技能
		overlay.querySelector('[data-act="forget"]')?.addEventListener('click', () => {
			if (cacheObj.forgetUsed || !(runState.skills || []).length) return;
			YyjlSfx.play('click');
			openSkillSelectModal(runState.skills || [], lib, {
				title: '选择 1 项额外技能永久遗忘',
				subtitle: `遗忘后获得 ${forgetReward} 金币并腾出技能槽位（命途核心技不会受到影响）`,
				maxSlots: runState.maxSkills || 4,
				actionLabel: '点击遗忘',
				selectSfx: 'coin',
				onSelect: picked => {
					runState.gold = (runState.gold || 0) + forgetReward;
					runState.stats.shopPurchases = (runState.stats.shopPurchases || 0) + 1;
					removeSkillFromRun(runState, picked.id);
					cacheObj.forgetUsed = true;
					onPersist?.();
					render();
				},
			});
		});

		// 绑定服务：紧急医疗包扎
		overlay.querySelector('[data-act="heal"]')?.addEventListener('click', () => {
			if (cacheObj.healUsed || runState.hp >= runState.maxHp || (runState.gold || 0) < healPrice) return;
			runState.gold -= healPrice;
			runState.stats.shopPurchases = (runState.stats.shopPurchases || 0) + 1;
			runState.hp = Math.min(runState.maxHp, runState.hp + 2);
			syncActiveSquadMember(runState);
			cacheObj.healUsed = true;
			YyjlSfx.play('coin');
			onPersist?.();
			render();
		});

		// 绑定离开商铺
		overlay.querySelector('[data-act="leave"]')?.addEventListener('click', () => {
			hideYyjlPopover();
			hideMinimalTooltip(true);
			overlay.remove();
			onDone?.();
		});
	};

	overlay.yyjlRefreshShop = render;
	render();
	return overlay;
}
