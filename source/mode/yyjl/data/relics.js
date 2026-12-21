/**
 * 《永夜将临》v2 遗物数据库（100% 适配无名杀默认牌堆与 3~5 血原生尺度）
 * 严禁遗物大幅增加 maxHp，生存向遗物统一采用护甲、战后回复或开局摸牌等原生机制
 */

import { rollRandomSupply } from './supplies.js';

export const YYJL_RELICS = {
	// ===== 4 件命途起始遗物 =====
	yyjl_relic_crimson_tassel: {
		id: 'yyjl_relic_crimson_tassel',
		name: '猩红剑穗',
		icon: '⚔️',
		rarity: 'starter',
		desc: '每场战斗你首次使用【杀】不计入出杀次数，且此次伤害 +1。',
	},
	yyjl_relic_astral_prism: {
		id: 'yyjl_relic_astral_prism',
		name: '星穹棱镜',
		icon: '💎',
		rarity: 'starter',
		desc: '你使用锦囊牌无距离限制；每场战斗首回合摸牌阶段额外摸 1 张牌。',
	},
	yyjl_relic_stariron_emblem: {
		id: 'yyjl_relic_stariron_emblem',
		name: '星铁徽章',
		icon: '🛡️',
		rarity: 'starter',
		desc: '每场战斗开始时额外获得 1 点护甲；你的护甲不会随回合自然流失。',
	},
	yyjl_relic_night_lantern: {
		id: 'yyjl_relic_night_lantern',
		name: '永夜提灯',
		icon: '🏮',
		rarity: 'starter',
		desc: '每回合限一次，当敌方在你的回合内失去牌或进入濒死时，你摸 2 张牌。',
	},

	// ===== 普通遗物 =====
	yyjl_relic_dawn_chalice: {
		id: 'yyjl_relic_dawn_chalice',
		name: '晨露圣杯',
		icon: '🍷',
		rarity: 'common',
		price: 135,
		desc: '每场战斗胜利后，额外回复 1 点体力。',
	},
	yyjl_relic_iron_bracer: {
		id: 'yyjl_relic_iron_bracer',
		name: '玄铁护腕',
		icon: '🦾',
		rarity: 'common',
		price: 140,
		desc: '每场战斗你的首个回合开始时，获得 2 点护甲。',
	},
	yyjl_relic_swift_feather: {
		id: 'yyjl_relic_swift_feather',
		name: '星隼之羽',
		icon: '🪶',
		rarity: 'common',
		price: 145,
		desc: '每场战斗第 1 回合摸牌阶段额外摸 2 张牌。',
	},
	yyjl_relic_gilded_coin: {
		id: 'yyjl_relic_gilded_coin',
		name: '星辉古币',
		icon: '🪙',
		rarity: 'common',
		price: 125,
		desc: '战后获得的金币 +25%。',
	},
	yyjl_relic_supply_belt: {
		id: 'yyjl_relic_supply_belt',
		name: '星旅补给带',
		icon: '🧰',
		rarity: 'common',
		price: 130,
		desc: '战备道具携带上限 +1，并立即获得 1 件随机战备道具。',
		onAcquire(runState) {
			runState.maxPotions = Math.min(5, (runState.maxPotions || 3) + 1);
			if ((runState.potions || []).length < runState.maxPotions) {
				const s = rollRandomSupply(['common', 'uncommon']);
				if (s) runState.potions.push(s.id);
			}
		},
	},

	// ===== 罕见遗物 =====
	yyjl_relic_obsidian_blade: {
		id: 'yyjl_relic_obsidian_blade',
		name: '黑曜斩魄',
		icon: '🗡️',
		rarity: 'uncommon',
		price: 210,
		desc: '每当你累计使用 2 张【杀】时，摸 1 张牌且此【杀】无视目标防具。',
		counterMax: 2,
	},
	yyjl_relic_mithril_hourglass: {
		id: 'yyjl_relic_mithril_hourglass',
		name: '秘银沙漏',
		icon: '⏳',
		rarity: 'uncommon',
		price: 210,
		desc: '你的回合结束时，若你的手牌数不超过 4 张，摸 2 张牌。',
	},
	yyjl_relic_thorn_crown: {
		id: 'yyjl_relic_thorn_crown',
		name: '荆棘王冠',
		icon: '👑',
		rarity: 'uncommon',
		price: 205,
		desc: '每轮限一次，当你受到敌方造成的伤害后，令伤害来源失去 1 点体力。',
	},
	yyjl_relic_merchant_vip: {
		id: 'yyjl_relic_merchant_vip',
		name: '永夜商会契',
		icon: '📜',
		rarity: 'uncommon',
		price: 175,
		desc: '永夜商铺所有商品与服务享受 75 折优惠。',
	},

	// ===== 稀有 / Boss 遗物 =====
	yyjl_relic_tactic_pouch: {
		id: 'yyjl_relic_tactic_pouch',
		name: '天机锦囊袋',
		icon: '🎒',
		rarity: 'rare',
		price: 250,
		desc: '每场战斗开始时，你额外获得 1 张【无中生有】。',
	},
	yyjl_relic_celestial_anvil: {
		id: 'yyjl_relic_celestial_anvil',
		name: '星锻神砧',
		icon: '🔨',
		rarity: 'rare',
		price: 260,
		desc: '技能槽位上限 +1，并立即将你的命途核心技精炼至 Lv2（若已满级则获 120 金币）。',
		onAcquire(runState) {
			runState.maxSkills = Math.min(6, (runState.maxSkills || 4) + 1);
			if ((runState.pathSkillLevel || 1) < 2) {
				runState.pathSkillLevel = 2;
				runState.stats.skillsUpgraded = (runState.stats.skillsUpgraded || 0) + 1;
			} else {
				runState.gold = (runState.gold || 0) + 120;
			}
		},
	},
	yyjl_relic_eternal_heart: {
		id: 'yyjl_relic_eternal_heart',
		name: '永夜之心',
		icon: '💜',
		rarity: 'boss',
		price: 290,
		desc: '每场战斗开局基础护甲 +2；出牌阶段出杀次数 +1。',
		onAcquire(runState) {
			runState.baseHujia = Math.min(6, (runState.baseHujia || 1) + 2);
		},
	},
	yyjl_relic_void_mirror: {
		id: 'yyjl_relic_void_mirror',
		name: '虚渊星镜',
		icon: '🪞',
		rarity: 'boss',
		price: 290,
		desc: '每回合摸牌阶段摸牌数 +1，手牌上限 +2。',
	},
};

export function rollRandomRelic(ownedRelicIds = [], allowedRarities = ['common', 'uncommon', 'rare']) {
	const owned = new Set(ownedRelicIds);
	const pool = Object.values(YYJL_RELICS).filter(
		r => !owned.has(r.id) && allowedRarities.includes(r.rarity)
	);
	if (!pool.length) return null;
	return pool[Math.floor(Math.random() * pool.length)];
}
