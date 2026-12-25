/**
 * 《永夜将临》统一语义线性 SVG 图标系统
 * - 统一 24×24 几何线框风格（stroke-width="1.5"），适配暗黑极简 UI
 * - 覆盖：遗物、随身战备道具、永夜战技、常驻强化、开局装备契约、敌方词条、蓄能技、战场天象、核心机制
 * - 供构筑总览（topBar.js）、图鉴手册与悬浮解释（glossary.js）、局外图鉴（compendiumModal.js）统一复用
 */

const SVG_ATTRS =
	'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"';

const ICON_PATHS = {
	blade: `<path d="M19.5 4.5L9.5 14.5M19.5 4.5L15 5l-7 7M19.5 4.5L19 9l-7 7" /><path d="M6.5 11.5l6 6M7.5 16.5L4.5 19.5" />`,
	swords: `<path d="M19 5l-9.5 9.5M19 5h-4.5M19 5v4.5" /><path d="M7.5 12.5l4 4M8.5 15.5L5 19" /><path d="M5 5l6 6M15.5 15.5L19 19" />`,
	dagger: `<path d="M18.5 4.5L11 12l-3.5 1.5L9 10l7.5-7.5 2 2z" /><path d="M6.5 14.5l3 3" /><path d="M5 19l3-3" />`,
	frostBlade: `<path d="M18.5 5.5L9.5 14.5M7 12l5 5M7.5 16.5L4.5 19.5" /><path d="M13 5h5.5v5.5" /><line x1="15" y1="9" x2="18.5" y2="12.5" /><line x1="11.5" y1="5.5" x2="15" y2="9" />`,
	shield: `<path d="M12 3l7 3v5.4c0 4.5-3 7.9-7 9.6-4-1.7-7-5.1-7-9.6V6l7-3z" />`,
	shieldCore: `<path d="M12 3l7 3v5.4c0 4.5-3 7.9-7 9.6-4-1.7-7-5.1-7-9.6V6l7-3z" /><polygon points="12 8 15 11.5 12 15 9 11.5" />`,
	shieldSpike: `<path d="M12 3.5l6.5 2.8v4.9c0 4.2-2.8 7.4-6.5 9-3.7-1.6-6.5-4.8-6.5-9V6.3L12 3.5z" /><line x1="12" y1="1.5" x2="12" y2="3.5" /><line x1="3" y1="9.5" x2="5.5" y2="10.2" /><line x1="21" y1="9.5" x2="18.5" y2="10.2" /><line x1="12" y1="8.5" x2="12" y2="14.5" /><line x1="9" y1="11.5" x2="15" y2="11.5" />`,
	prism: `<polygon points="12 3 20 12 12 21 4 12" /><polygon points="12 7.5 15.8 12 12 16.5 8.2 12" /><line x1="12" y1="3" x2="12" y2="7.5" /><line x1="12" y1="16.5" x2="12" y2="21" />`,
	lantern: `<line x1="12" y1="3" x2="12" y2="6" /><line x1="8.5" y1="6" x2="15.5" y2="6" /><path d="M8.5 6L7 10.5v5L9.5 19h5L17 15.5v-5L15.5 6" /><line x1="9" y1="19" x2="15" y2="19" /><line x1="12" y1="10" x2="12" y2="15" />`,
	chalice: `<path d="M7 4h10v4.5a5 5 0 0 1-10 0V4z" /><line x1="12" y1="13.5" x2="12" y2="19.5" /><line x1="8" y1="19.5" x2="16" y2="19.5" />`,
	bracer: `<path d="M6.5 6.5h11l1.5 11H5l1.5-11z" /><line x1="6" y1="10.5" x2="18" y2="10.5" /><line x1="5.5" y1="14" x2="18.5" y2="14" />`,
	feather: `<path d="M19.5 4.5c-4.5.3-8.7 2.8-11.5 6.8L5 19l7.7-3c4-2.8 6.5-7 6.8-11.5z" /><line x1="5" y1="19" x2="15.5" y2="8.5" />`,
	coin: `<circle cx="12" cy="12" r="8.5" /><rect x="9.2" y="9.2" width="5.6" height="5.6" />`,
	bag: `<path d="M6 8h12l1 12H5L6 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /><line x1="9.5" y1="13" x2="14.5" y2="13" />`,
	seal: `<polygon points="12 3 14.5 9.5 21 12 14.5 14.5 12 21 9.5 14.5 3 12 9.5 9.5" /><circle cx="12" cy="12" r="1.8" />`,
	drum: `<ellipse cx="12" cy="7.5" rx="7.5" ry="3" /><path d="M4.5 7.5v9c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-9" /><path d="M6.5 11.5l3 3.5 2.5-3 2.5 3 3-3.5" />`,
	hourglass: `<line x1="6.5" y1="4" x2="17.5" y2="4" /><line x1="6.5" y1="20" x2="17.5" y2="20" /><path d="M7.5 4v3.5L12 12l4.5-4.5V4" /><path d="M7.5 20v-3.5L12 12l4.5 4.5V20" />`,
	crown: `<path d="M4 17.5L5.5 8l4.5 4L12 6.5 14 12l4.5-4 1.5 9.5H4z" /><line x1="4.5" y1="20" x2="19.5" y2="20" />`,
	scroll: `<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4z" /><line x1="9" y1="8.5" x2="15" y2="8.5" /><line x1="9" y1="12.5" x2="15" y2="12.5" />`,
	quill: `<path d="M19.5 4.5c-4.5.5-8.5 3-11 7.2L6 18l6.3-2.5c4.2-2.5 6.7-6.5 7.2-11z" /><line x1="4.5" y1="19.5" x2="13.5" y2="10.5" /><line x1="12" y1="19.5" x2="19.5" y2="19.5" />`,
	mantle: `<path d="M8.5 4.5L12 6.5l3.5-2L19 9l-1.8 11H6.8L5 9l3.5-4.5z" /><line x1="12" y1="6.5" x2="12" y2="14" />`,
	anvil: `<path d="M4 7.5h16v3.5l-4 2H8l-4-2V7.5z" /><path d="M9 13v4l-2.5 2.5h11L15 17v-4" />`,
	bolt: `<polygon points="13.5 3 5.5 13 11.5 13 10.5 21 18.5 11 12.5 11" />`,
	tome: `<path d="M5.5 4.5h11.5v15H5.5a1.5 1.5 0 0 1-1.5-1.5V6a1.5 1.5 0 0 1 1.5-1.5z" /><line x1="8" y1="4.5" x2="8" y2="19.5" /><line x1="19" y1="7" x2="19" y2="19.5" /><line x1="11" y1="9.5" x2="14.5" y2="9.5" /><line x1="11" y1="13" x2="14.5" y2="13" />`,
	heart: `<path d="M12 20.2L4.6 13.1a4.6 4.6 0 0 1 6.5-6.5L12 7.5l.9-.9a4.6 4.6 0 0 1 6.5 6.5L12 20.2z" />`,
	mirror: `<ellipse cx="12" cy="10.5" rx="6" ry="7" /><line x1="9.5" y1="8" x2="13.5" y2="12" /><line x1="12" y1="17.5" x2="12" y2="21" /><line x1="8.5" y1="21" x2="15.5" y2="21" />`,
	dice: `<rect x="4.5" y="4.5" width="15" height="15" /><circle cx="9" cy="9" r="1" /><circle cx="15" cy="9" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="9" cy="15" r="1" /><circle cx="15" cy="15" r="1" />`,
	potion: `<line x1="9" y1="4" x2="15" y2="4" /><path d="M10 4v4.5L6 15.5A3.5 3.5 0 0 0 9 20h6a3.5 3.5 0 0 0 3-4.5l-4-7V4" /><line x1="7.5" y1="14.5" x2="16.5" y2="14.5" />`,
	flame: `<path d="M12 3.5c2.5 3 5.5 5.8 5.5 9.8a5.5 5.5 0 0 1-11 0c0-2.1 1-4.1 2.4-5.7.2 1.5 1 2.4 2.1 2.8-.6-2.4-.2-4.8 1-6.9z" />`,
	spark: `<path d="M12 3v18M3 12h18" /><path d="M7 7l10 10M17 7L7 17" />`,
	trident: `<line x1="12" y1="4" x2="12" y2="20" /><path d="M6.5 6.5v4.5a5.5 5.5 0 0 0 11 0V6.5" /><polyline points="9.5 6.5 12 4 14.5 6.5" />`,
	moon: `<path d="M18.5 14.8A7.5 7.5 0 0 1 9.2 5.5a7.5 7.5 0 1 0 9.3 9.3z" />`,
	drop: `<path d="M12 3.5c3.8 5 6 8 6 11a6 6 0 1 1-12 0c0-3 2.2-6 6-11z" />`,
	dawn: `<path d="M4 17h16" /><path d="M7.5 17a4.5 4.5 0 0 1 9 0" /><line x1="12" y1="5" x2="12" y2="9" /><line x1="6" y1="8.5" x2="8.2" y2="10.7" /><line x1="18" y1="8.5" x2="15.8" y2="10.7" />`,
	burst: `<polygon points="12 3 14.2 8.2 19.8 6.5 16.5 11.2 21 14.5 15.4 15.2 14.5 21 11.2 16.5 6 18.8 8.2 13.4 3.5 10.5 9 9.2" />`,
	horse: `<path d="M18 19H6v-3l3-3.5V9l3.5-4h2l1 2.5 3 2-1 2.5-2.5-.5-1.5 2.5L18 16v3z" /><circle cx="14" cy="8.5" r="0.8" />`,
	bagua: `<polygon points="8.5 3.5 15.5 3.5 20.5 8.5 20.5 15.5 15.5 20.5 8.5 20.5 3.5 15.5 3.5 8.5" /><circle cx="12" cy="12" r="4.2" /><path d="M12 7.8a2.1 2.1 0 0 1 0 4.2 2.1 2.1 0 0 0 0 4.2" />`,
	lion: `<polygon points="12 3.5 18.5 7 19.5 14 15.5 19.5 8.5 19.5 4.5 14 5.5 7" /><line x1="9" y1="11" x2="10.5" y2="11" /><line x1="13.5" y1="11" x2="15" y2="11" /><polyline points="10 15 12 13.5 14 15" />`,
	flag: `<line x1="6.5" y1="4" x2="6.5" y2="20" /><polygon points="6.5 5 18.5 7.5 15.5 11 18.5 14.5 6.5 14.5" />`,
	vortex: `<path d="M12 4.5a7.5 7.5 0 1 1-6.5 11.2" /><path d="M12 7.8a4.2 4.2 0 1 1-3.6 6.3" /><circle cx="12" cy="12" r="1.4" />`,
	surge: `<polyline points="4.5 17.5 10 12 13.5 15 19.5 7" /><polyline points="14.5 7 19.5 7 19.5 12" />`,
	scales: `<line x1="12" y1="4.5" x2="12" y2="19.5" /><line x1="6" y1="7.5" x2="18" y2="7.5" /><line x1="8.5" y1="19.5" x2="15.5" y2="19.5" /><path d="M6 7.5L3.8 13h4.4L6 7.5z" /><path d="M18 7.5L15.8 13h4.4L18 7.5z" />`,
	chain: `<rect x="4" y="9" width="7.5" height="6" /><rect x="12.5" y="9" width="7.5" height="6" /><line x1="9" y1="12" x2="15" y2="12" />`,
	lock: `<rect x="5.5" y="10.5" width="13" height="9.5" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" /><line x1="12" y1="14" x2="12" y2="16.8" />`,
	star: `<polygon points="12 3.5 14.6 9.1 20.5 9.8 16.1 13.9 17.3 19.8 12 16.9 6.7 19.8 7.9 13.9 3.5 9.8 9.4 9.1" />`,
	squad: `<circle cx="9" cy="8.5" r="2.8" /><path d="M4.5 18.5c.4-3 2.2-4.5 4.5-4.5s4.1 1.5 4.5 4.5" /><circle cx="16" cy="9.5" r="2.2" /><path d="M15.5 14.5c2 0 3.5 1.3 4 4" />`,
	relay: `<path d="M5 10a7 7 0 0 1 12-3.5" /><polyline points="17 3.5 17 7 13.5 7" /><path d="M19 14a7 7 0 0 1-12 3.5" /><polyline points="7 20.5 7 17 10.5 17" />`,
	weather: `<circle cx="12" cy="12" r="3" /><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-25 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(25 12 12)" />`,
	relic: `<polygon points="12 3 19 8 16 20 8 20 5 8" /><line x1="5" y1="8" x2="19" y2="8" />`,
	enemy: `<polygon points="12 3 20 8 18 18 12 21 6 18 4 8" /><line x1="9" y1="11" x2="11" y2="11" /><line x1="13" y1="11" x2="15" y2="11" /><line x1="10" y1="15.5" x2="14" y2="15.5" />`,
};

/**
 * 柔和低饱和稀有度/分类色板（适配暗黑极简风格）
 */
export const SEMANTIC_RARITY_COLORS = {
	starter: '#7dd3fc',
	common: '#cbd5e1',
	uncommon: '#7aa8e8',
	rare: '#e6c677',
	epic: '#c49bf2',
	legend: '#f0c76e',
	boss: '#e082a8',
};

const CATEGORY_DEFAULT_COLORS = {
	relic: '#cbd5e1',
	supply: '#e6c677',
	skill: '#7dd3fc',
	boon: '#86d9b1',
	equip: '#d6bc84',
	affix: '#e5948c',
	charge: '#e8b86d',
	weather: '#b49be8',
	mechanic: '#9cb8d9',
	zhanfa: '#c49bf2',
};

/**
 * 32 件遗物 → 语义图标名
 */
const RELIC_ICON_MAP = {
	// 起始遗物
	yyjl_relic_crimson_tassel: 'blade',
	yyjl_relic_astral_prism: 'prism',
	yyjl_relic_stariron_emblem: 'shield',
	yyjl_relic_night_lantern: 'lantern',
	// 普通遗物
	yyjl_relic_dawn_chalice: 'chalice',
	yyjl_relic_iron_bracer: 'bracer',
	yyjl_relic_swift_feather: 'feather',
	yyjl_relic_gilded_coin: 'coin',
	yyjl_relic_supply_belt: 'bag',
	yyjl_relic_enchant_seal: 'seal',
	yyjl_relic_sunder_drum: 'drum',
	yyjl_relic_bare_hand_band: 'bracer',
	// 罕见遗物
	yyjl_relic_obsidian_blade: 'dagger',
	yyjl_relic_mithril_hourglass: 'hourglass',
	yyjl_relic_thorn_crown: 'crown',
	yyjl_relic_merchant_vip: 'scroll',
	yyjl_relic_enchant_quill: 'quill',
	yyjl_relic_shatter_lens: 'prism',
	yyjl_relic_void_mantle: 'mantle',
	yyjl_relic_aegis_core: 'shieldCore',
	// 稀有遗物
	yyjl_relic_bastion_spike: 'shieldSpike',
	yyjl_relic_tactic_pouch: 'bag',
	yyjl_relic_celestial_anvil: 'anvil',
	yyjl_relic_break_crest: 'bolt',
	yyjl_relic_enchant_tome: 'tome',
	// 首领遗物
	yyjl_relic_eternal_heart: 'heart',
	yyjl_relic_void_mirror: 'mirror',
	yyjl_relic_abyss_hourglass: 'hourglass',
	yyjl_relic_blood_crown: 'crown',
	yyjl_relic_empty_codex: 'tome',
	yyjl_relic_shadow_lantern: 'lantern',
	yyjl_relic_gambler_dice: 'dice',
};

/**
 * 8 件随身战备道具 → 语义图标名
 */
const SUPPLY_ICON_MAP = {
	supply_heal_dew: 'potion',
	supply_iron_aegis: 'shield',
	supply_tactic_scroll: 'scroll',
	supply_crossbow_box: 'swords',
	supply_meteor_flame: 'flame',
	supply_thunder_seal: 'bolt',
	supply_purify_light: 'spark',
	supply_break_wedge: 'trident',
};

/**
 * 12 项永夜战技 → 语义图标名
 */
const SKILL_ICON_MAP = {
	yyjl_skill_blade_chain: 'blade',
	yyjl_skill_arcane_flow: 'spark',
	yyjl_skill_bulwark_guard: 'shield',
	yyjl_skill_eclipse_reap: 'moon',
	yyjl_skill_blood_siphon: 'drop',
	yyjl_skill_first_strike: 'dawn',
	yyjl_skill_shadow_forge: 'dagger',
	yyjl_skill_shadow_shield: 'shieldCore',
	yyjl_skill_break_pursuit: 'bolt',
	yyjl_skill_empty_zen: 'prism',
	yyjl_skill_armor_slam: 'burst',
	yyjl_skill_eclipse_brand: 'flame',
};

/**
 * 9 项常驻强化 → 语义图标名
 */
const BOON_ICON_MAP = {
	boon_base_hujia: 'shield',
	boon_extra_sha: 'swords',
	boon_extra_draw: 'tome',
	boon_hand_limit: 'bag',
	boon_start_draw: 'spark',
	boon_post_heal: 'drop',
	boon_first_dmg: 'trident',
	boon_break_draw: 'bolt',
	boon_shadow_draw: 'moon',
};

/**
 * 7 项开局装备契约 → 语义图标名
 */
const EQUIP_ICON_MAP = {
	equip_chitu: 'horse',
	equip_dilu: 'horse',
	equip_qinggang: 'blade',
	equip_hanbing: 'frostBlade',
	equip_bagua: 'bagua',
	equip_renwang: 'shield',
	equip_baiyin: 'lion',
};

/**
 * 敌方词条 → 语义图标名
 */
const AFFIX_ICON_MAP = {
	armored: 'shield',
	thorns: 'shieldSpike',
	swift: 'feather',
	fierce: 'swords',
	shadowed: 'moon',
	sunder: 'anvil',
	resilient: 'flame',
	devour: 'vortex',
	rally: 'flag',
	warded: 'shieldCore',
	looter: 'coin',
	escalate: 'surge',
	stance: 'scales',
	healer: 'heart',
	volatile: 'burst',
	chained: 'chain',
};

/**
 * 8 项敌方蓄能技 → 语义图标名
 */
const CHARGE_ICON_MAP = {
	charge_meteor: 'bolt',
	charge_shadow_burst: 'moon',
	charge_sunder_equip: 'anvil',
	charge_blood_roar: 'burst',
	charge_void_siphon: 'drop',
	charge_hellfire: 'flame',
	charge_seal_hand: 'lock',
	charge_thunder_trib: 'bolt',
};

/**
 * 12 项战场天象 → 语义图标名
 */
const WEATHER_ICON_MAP = {
	weather_blood_moon: 'moon',
	weather_silent_night: 'lock',
	weather_shatter_arms: 'anvil',
	weather_shadow_tide: 'moon',
	weather_astral_haste: 'surge',
	weather_thorn_field: 'shieldSpike',
	weather_lightning_sky: 'bolt',
	weather_iron_chain: 'chain',
	weather_armory_drop: 'swords',
	weather_last_stand: 'blade',
	weather_first_blood: 'flag',
	weather_mist_ambush: 'vortex',
};

/**
 * 核心机制词条 → 语义图标名
 */
const MECHANIC_ICON_MAP = {
	hujia: 'shield',
	supply: 'bag',
	zhanfa: 'seal',
	enchant: 'seal',
	equip_contract: 'swords',
	shadow: 'moon',
	charge: 'bolt',
	break: 'trident',
	weather: 'weather',
	disable_equip: 'anvil',
	squad: 'squad',
	relay: 'relay',
	solo: 'blade',
	anomaly: 'prism',
	seat_order: 'dice',
	bounty: 'star',
};

/**
 * 根据语义图标名生成标准 SVG 字符串
 */
export function renderSemanticSvg(iconName, className = 'yyjl-card-svg-icon') {
	const body = ICON_PATHS[iconName] || ICON_PATHS.scroll;
	const clsAttr = className ? ` class="${className}"` : '';
	return `<svg${clsAttr} ${SVG_ATTRS}>${body}</svg>`;
}

/**
 * 归一化解析类型与 ID，支持传入 glossary key（如 'relic:yyjl_relic_xxx'）或分离参数
 */
function resolveKindAndId(kindOrKey, id) {
	if (typeof kindOrKey === 'string' && kindOrKey.includes(':') && !id) {
		const idx = kindOrKey.indexOf(':');
		return {
			kind: kindOrKey.slice(0, idx),
			id: kindOrKey.slice(idx + 1),
		};
	}
	return { kind: String(kindOrKey || ''), id: String(id || '') };
}

/**
 * 查找对应条目的语义图标名
 */
export function resolveSemanticIconName(kindOrKey, id = '') {
	const { kind, id: itemId } = resolveKindAndId(kindOrKey, id);
	switch (kind) {
		case 'relic':
			return RELIC_ICON_MAP[itemId] || 'relic';
		case 'supply':
			return SUPPLY_ICON_MAP[itemId] || 'bag';
		case 'skill':
			return SKILL_ICON_MAP[itemId] || (itemId.startsWith('yyjl_skill_') ? 'blade' : 'scroll');
		case 'boon':
			return BOON_ICON_MAP[itemId] || 'seal';
		case 'equip':
			return EQUIP_ICON_MAP[itemId] || 'shield';
		case 'affix':
			return AFFIX_ICON_MAP[itemId] || 'enemy';
		case 'charge':
			return CHARGE_ICON_MAP[itemId] || 'bolt';
		case 'weather':
			return WEATHER_ICON_MAP[itemId] || 'weather';
		case 'mechanic':
			return MECHANIC_ICON_MAP[itemId] || 'scroll';
		case 'zhanfa':
			return 'prism';
		default:
			return 'scroll';
	}
}

/**
 * 获取统一语义图标规格：{ iconName, svg, color }
 * - color 优先使用显式传入 color，其次按 rarity 映射，最后按分类默认柔和色
 */
export function getSemanticIconSpec(kindOrKey, id = '', opts = {}) {
	const { kind, id: itemId } = resolveKindAndId(kindOrKey, id);
	const iconName = resolveSemanticIconName(kind, itemId);
	const color =
		opts.color ||
		(opts.rarity ? SEMANTIC_RARITY_COLORS[opts.rarity] : '') ||
		CATEGORY_DEFAULT_COLORS[kind] ||
		'#cbd5e1';
	const className = opts.className !== undefined ? opts.className : 'yyjl-card-svg-icon';
	return {
		iconName,
		color,
		svg: renderSemanticSvg(iconName, className),
	};
}
