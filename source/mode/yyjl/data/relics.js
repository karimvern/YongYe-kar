/**
 * 《永夜将临》v2 遗物数据库（100% 适配无名杀默认牌堆与 3~5 血原生尺度）
 * 严禁遗物大幅增加 maxHp，生存向遗物统一采用护甲、战后回复或开局摸牌等机制
 */

import { rollRandomSupply } from './supplies.js';

/**
 * 旧版【蚀影】遗物 ID → 新版附魔卡牌遗物 ID 自动迁移映射（兼容旧存档与局外图鉴）
 */
export const LEGACY_RELIC_ID_MAP = {
	yyjl_relic_ink_censer: 'yyjl_relic_enchant_seal',
	yyjl_relic_eclipse_chalice: 'yyjl_relic_enchant_quill',
	yyjl_relic_purge_bell: 'yyjl_relic_enchant_tome',
};

export function migrateLegacyRelicId(id) {
	return LEGACY_RELIC_ID_MAP[id] || id;
}

/**
 * 血祭王冠代价：你的体力上限 -1（全队成员生效，最低 1；幂等，旧存档迁移复用）
 */
export function applyBloodCrownMaxHpPenalty(runState) {
	if (!runState || runState.bloodCrownMaxHpApplied) return false;
	if (!Array.isArray(runState.relics) || !runState.relics.includes('yyjl_relic_blood_crown')) return false;
	runState.bloodCrownMaxHpApplied = true;
	const members = Array.isArray(runState.squad) ? runState.squad : [];
	if (members.length) {
		for (const member of members) {
			if (!member) continue;
			member.maxHp = Math.max(1, (Number(member.maxHp) || 1) - 1);
			member.hp = Math.max(0, Math.min(member.maxHp, Number(member.hp) || 0));
			if (member.alive && member.hp <= 0) member.alive = false;
		}
		const idx = Math.max(0, Math.min(members.length - 1, Number(runState.activeSquadIndex) || 0));
		const active = members[idx] || members[0];
		if (active) {
			runState.maxHp = active.maxHp;
			runState.hp = active.hp;
		}
	} else {
		runState.maxHp = Math.max(1, (Number(runState.maxHp) || 4) - 1);
		runState.hp = Math.max(0, Math.min(runState.maxHp, Number(runState.hp) || 0));
	}
	return true;
}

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
		desc: '你使用锦囊牌无距离限制；每场战斗你的首个回合摸牌阶段额外摸 1 张牌。',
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
		desc: '每回合限一次，当敌方在你的回合内失去牌或进入濒死时，你摸 1 张牌。',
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
		desc: '每场战斗你的首个回合开始时，获得 1 点护甲。',
	},
	yyjl_relic_swift_feather: {
		id: 'yyjl_relic_swift_feather',
		name: '星隼之羽',
		icon: '🪶',
		rarity: 'common',
		price: 140,
		desc: '每场战斗你的首个回合摸牌阶段额外摸 1 张牌。',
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
	yyjl_relic_enchant_seal: {
		id: 'yyjl_relic_enchant_seal',
		name: '星辉符印',
		icon: '✦',
		rarity: 'common',
		price: 135,
		desc: '战斗开始时，随机为你手牌中的 3 张牌附魔。',
	},
	/* yyjl_relic_sunder_drum: {
		id: 'yyjl_relic_sunder_drum',
		name: '裂阵战鼓',
		icon: '🥁',
		rarity: 'common',
		price: 240,
		desc: '你对处于【破防】状态的敌方造成的伤害额外 +1（与破防基础易伤叠加）。',
	}, */
	yyjl_relic_bare_hand_band: {
		id: 'yyjl_relic_bare_hand_band',
		name: '素手禅带',
		icon: '🥋',
		rarity: 'common',
		price: 135,
		desc: '若你的武器栏为空或被废除，你使用【杀】无距离限制且每回合首张【杀】伤害 +1。',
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
		price: 260,
		desc: '你的回合开始时，对一名随机敌方造成 1 点固定伤害，不受增伤影响。',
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
		desc: '永夜商铺所有商品与服务享受 5 折优惠。',
	},
	yyjl_relic_enchant_quill: {
		id: 'yyjl_relic_enchant_quill',
		name: '星纹刻笔',
		icon: '✒️',
		rarity: 'uncommon',
		price: 210,
		desc: '你的回合开始时，随机为你手牌中的 1 张牌附魔。',
	},
	yyjl_relic_shatter_lens: {
		id: 'yyjl_relic_shatter_lens',
		name: '碎星棱镜',
		icon: '🔮',
		rarity: 'uncommon',
		price: 220,
		desc: '每场战斗前 2 次，你对可破防敌方触发【破防】所需的单回合伤害阈值 -1（至多降至 1）。',
	},
	yyjl_relic_void_mantle: {
		id: 'yyjl_relic_void_mantle',
		name: '无相星袍',
		icon: '🧥',
		rarity: 'uncommon',
		price: 215,
		desc: '若防具栏为空或被废除，回合结束时自动获得 1 点护甲（至多 4 点）；每有 1 个被废除的装备栏，摸牌阶段额外摸 1 张牌（至多 +2）。',
	},
	yyjl_relic_aegis_core: {
		id: 'yyjl_relic_aegis_core',
		name: '星壁核心',
		icon: '🛡️',
		rarity: 'uncommon',
		price: 210,
		desc: '每回合限一次，当你本回合累计失去（受伤害抵消或主动消耗）至少 2 点护甲时，摸 2 张牌。',
	},

	// ===== 稀有 / Boss 遗物 =====
	yyjl_relic_bastion_spike: {
		id: 'yyjl_relic_bastion_spike',
		name: '重壁尖刺',
		icon: '⚡',
		rarity: 'rare',
		price: 255,
		desc: '每回合限两次，当你拥有护甲并受到敌方伤害后，对伤害来源造成 1 点雷电伤害。',
	},
	yyjl_relic_tactic_pouch: {
		id: 'yyjl_relic_tactic_pouch',
		name: '天机锦囊袋',
		icon: '🎒',
		rarity: 'rare',
		price: 400,
		desc: '每场战斗开始时，你额外获得 1 张【无中生有】。',
	},
	yyjl_relic_celestial_anvil: {
		id: 'yyjl_relic_celestial_anvil',
		name: '星锻神砧',
		icon: '🔨',
		rarity: 'rare',
		price: 260,
		desc: '技能槽位上限 +1，并立即令你 1 项可升阶的永夜战法升阶（若无可升阶战法则随机获得 1 项史诗或稀有永夜战法）。',
		onAcquire(runState, lib = null) {
			runState.maxSkills = Math.min(6, (runState.maxSkills || 4) + 1);
			const mgr = lib?.yyZhanfa || globalThis?.lib?.yyZhanfa;
			runState.zhanfas = Array.isArray(runState.zhanfas) ? runState.zhanfas : [];
			if (mgr) {
				const upgradableId = runState.zhanfas.find(id => {
					if (mgr.isYyjlBanned?.(id)) return false;
					const next = mgr.getUpgradeTarget(id);
					return Boolean(next && !mgr.isYyjlBanned?.(next));
				});
				if (upgradableId) {
					const nextId = mgr.getUpgradeTarget(upgradableId);
					if (nextId && !mgr.isYyjlBanned?.(nextId)) {
						const idx = runState.zhanfas.indexOf(upgradableId);
						if (idx !== -1) {
							if (runState.zhanfas.includes(nextId)) {
								runState.zhanfas.splice(idx, 1);
							} else {
								runState.zhanfas[idx] = nextId;
							}
							if (runState.stats) {
								runState.stats.zhanfasUpgraded = (runState.stats.zhanfasUpgraded || 0) + 1;
							}
							return;
						}
					}
				}
				const ownedIds = new Set(runState.zhanfas);
				const ownedFamilies = new Set(
					runState.zhanfas.map(id => mgr.getFamily(id, true)).filter(Boolean)
				);
				const [rolled] = mgr.rollRandom({
					count: 1,
					excludeIds: Array.from(ownedIds),
					excludeFamilies: Array.from(ownedFamilies),
					rarityWeights: { common: 0, rare: 45, epic: 55, legend: 0 },
					useYyjlFamily: true,
					filter: rec => !rec.yyjlBan && (rec.rarity === 'epic' || rec.rarity === 'rare'),
				});
				if (rolled) {
					runState.zhanfas.push(rolled);
					if (runState.stats) {
						runState.stats.zhanfasAcquired = (runState.stats.zhanfasAcquired || 0) + 1;
					}
					return;
				}
			}
			runState.gold = (runState.gold || 0) + 120;
		},
	},
	yyjl_relic_break_crest: {
		id: 'yyjl_relic_break_crest',
		name: '破阵星纹',
		icon: '⚡',
		rarity: 'rare',
		price: 445,
		desc: '每当你触发【破防打断】时，立即摸 1 张牌并对该敌人造成 1 点雷电伤害（该伤害同样享受破防易伤 +1）。',
	},
	yyjl_relic_enchant_tome: {
		id: 'yyjl_relic_enchant_tome',
		name: '织星秘匣',
		icon: '📖',
		rarity: 'rare',
		price: 235,
		desc: '你的回合开始时，从牌堆随机获得 1 张牌并为其附魔。',
	},

	// ===== 首领遗物（经典 + 6 件双刃剑规则改写型） =====
	yyjl_relic_eternal_heart: {
		id: 'yyjl_relic_eternal_heart',
		name: '永夜之心',
		icon: '💜',
		rarity: 'boss',
		price: 300,
		desc: '每场战斗开局基础护甲 +1。',
		onAcquire(runState) {
			runState.baseHujia = Math.min(8, (runState.baseHujia || 1) + 1);
		},
	},
	yyjl_relic_void_mirror: {
		id: 'yyjl_relic_void_mirror',
		name: '虚渊星镜',
		icon: '🪞',
		rarity: 'boss',
		price: 290,
		desc: '手牌上限 +2。',
	},
	yyjl_relic_abyss_hourglass: {
		id: 'yyjl_relic_abyss_hourglass',
		name: '虚渊沙漏',
		icon: '⏳',
		rarity: 'boss',
		price: 300,
		desc: '摸牌阶段额外摸 3 张牌。',
		tradeoff: '代价：你的手牌上限锁定为 3。',
	},
	yyjl_relic_blood_crown: {
		id: 'yyjl_relic_blood_crown',
		name: '血祭王冠',
		icon: '👑',
		rarity: 'boss',
		price: 300,
		desc: '每场战斗开局基础护甲 +2，且每回合首次造成伤害 +1。',
		tradeoff: '代价：你的体力上限 -1。',
		onAcquire(runState) {
			runState.baseHujia = Math.min(8, (runState.baseHujia || 0) + 2);
			applyBloodCrownMaxHpPenalty(runState);
		},
	},
	yyjl_relic_empty_codex: {
		id: 'yyjl_relic_empty_codex',
		name: '空匣圣典',
		icon: '📖',
		rarity: 'boss',
		price: 300,
		desc: '每回合摸牌阶段额外摸 1 张牌，且每回合首张普通锦囊牌额外结算一次。',
		tradeoff: '代价：每场战斗开局废除你的武器栏与防具栏。',
	},
	yyjl_relic_shadow_lantern: {
		id: 'yyjl_relic_shadow_lantern',
		name: '噬影提灯',
		icon: '🏮',
		rarity: 'boss',
		price: 300,
		desc: '你每回合首次造成的伤害 +X、回合结束时获得 X 点护甲，X等于你手牌中【蚀影】的数量（至多 +3）。',
		tradeoff: '代价：每场战斗开局向你的手牌塞入 2 张【蚀影】。',
	},
	yyjl_relic_gambler_dice: {
		id: 'yyjl_relic_gambler_dice',
		name: '孤注骰盅',
		icon: '🎲',
		rarity: 'boss',
		price: 290,
		desc: '战后获得金币 +100%，且永夜商铺所有商品享 5 折优惠。',
		tradeoff: '代价：战后构筑奖励由 3 选 1 缩减为 2 选 1。',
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

/**
 * 抽取击败 Act 1 / Act 2 首领后的「首领遗物 3 选 1」候选（优先双刃剑规则改写型首领遗物，不重复）
 */
export function rollBossRelicChoices(ownedRelicIds = [], count = 3) {
	const owned = new Set(ownedRelicIds);
	const bossPool = Object.values(YYJL_RELICS).filter(r => !owned.has(r.id) && r.rarity === 'boss');
	const rareFallback = Object.values(YYJL_RELICS).filter(r => !owned.has(r.id) && r.rarity === 'rare');

	const shuffle = arr => {
		const copy = [...arr];
		for (let i = copy.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[copy[i], copy[j]] = [copy[j], copy[i]];
		}
		return copy;
	};

	const picked = shuffle(bossPool).slice(0, count);
	if (picked.length < count) {
		for (const r of shuffle(rareFallback)) {
			if (picked.length >= count) break;
			picked.push(r);
		}
	}
	return picked;
}
