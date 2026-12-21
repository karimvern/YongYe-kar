/**
 * 《永夜将临》v2 起始命途流派配置
 * 决定玩家初始命途核心技（可于篝火升级至 Lv2）、1 件专属起始遗物与战后技能/强化流派权重
 */

export const YYJL_PATHS = {
	blade: {
		id: 'blade',
		name: '锋刃·连斩',
		subtitle: '菜刀连击 · 爆发斩杀',
		color: '#ff6b6b',
		accent: 'rgba(255, 107, 107, 0.18)',
		icon: '⚔️',
		desc: '强化【杀】的输出与连击收益，适合追求快速压血与爆发斩杀的武将。',
		coreSkill: 'yyjl_skill_blade_chain',
		starterRelic: 'yyjl_relic_crimson_tassel',
		bonusBaseHujia: 0,
	},
	arcane: {
		id: 'arcane',
		name: '织秘·锦囊',
		subtitle: '锦囊连携 · 高频过牌',
		color: '#5ec8ff',
		accent: 'rgba(94, 200, 255, 0.18)',
		icon: '✨',
		desc: '围绕普通锦囊与手牌调度运转，持续扩大牌差并拉开资源优势。',
		coreSkill: 'yyjl_skill_arcane_flow',
		starterRelic: 'yyjl_relic_astral_prism',
		bonusBaseHujia: 0,
	},
	bulwark: {
		id: 'bulwark',
		name: '壁垒·铁壁',
		subtitle: '护甲续航 · 稳健反制',
		color: '#f5c451',
		accent: 'rgba(245, 196, 81, 0.18)',
		icon: '🛡️',
		desc: '每场战斗自带额外护甲并跨回合保留，兼顾高容错爬塔与防反过牌。',
		coreSkill: 'yyjl_skill_bulwark_guard',
		starterRelic: 'yyjl_relic_stariron_emblem',
		bonusBaseHujia: 1,
	},
	eclipse: {
		id: 'eclipse',
		name: '蚀夜·奇谋',
		subtitle: '拆迁压制 · 残局收割',
		color: '#c77dff',
		accent: 'rgba(199, 125, 255, 0.18)',
		icon: '🌙',
		desc: '通过破坏敌方手牌与触发濒死收割掌控节奏，在多敌遭遇中极具统治力。',
		coreSkill: 'yyjl_skill_eclipse_reap',
		starterRelic: 'yyjl_relic_night_lantern',
		bonusBaseHujia: 0,
	},
};

export const YYJL_PATH_LIST = Object.values(YYJL_PATHS);
