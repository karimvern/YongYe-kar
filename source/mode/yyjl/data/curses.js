/**
 * 《永夜将临》v3 永夜侵蚀（【蚀影】牌与装备栏废除）、战场天象与敌方蓄能终结技数据库
 * 纯无名杀原生规则扩展，不魔改默认牌堆
 */

export const YYJL_SHADOW_CARD = {
	id: 'yyjl_shadow',
	name: '蚀影',
	desc: '永夜侵蚀牌。不可主动使用、打出或弃置，占用你的手牌上限；此牌离开手牌后自动销毁。',
};

export const YYJL_EQUIP_SLOT_LABELS = {
	equip1: '武器栏',
	equip2: '防具栏',
	equip3: '防御坐骑栏',
	equip4: '进攻坐骑栏',
	equip5: '宝物栏',
};

export const YYJL_EQUIP_SLOT_NUMS = {
	equip1: 1,
	equip2: 2,
	equip3: 3,
	equip4: 4,
	equip5: 5,
};

/**
 * 12 种战场天象与奇变（提前在地图节点预告，开战后双方或特定时机生效）
 */
export const YYJL_WEATHERS = {
	weather_blood_moon: {
		id: 'weather_blood_moon',
		name: '血月悬空',
		shortLabel: '血月',
		color: '#f87171',
		acts: [1, 2, 3],
		desc: '每回合，当前回合角色造成的首次【杀】伤害 +1。',
	},
	weather_silent_night: {
		id: 'weather_silent_night',
		name: '永夜静默',
		shortLabel: '静默',
		color: '#a78bfa',
		acts: [1, 2, 3],
		desc: '每名角色每回合至多使用 2 张锦囊牌。',
	},
	weather_shatter_arms: {
		id: 'weather_shatter_arms',
		name: '碎兵风暴',
		shortLabel: '碎兵',
		color: '#fb923c',
		acts: [1, 2, 3],
		desc: '战斗开始时，双方武器栏被临时废除（仅本战生效）。',
	},
	weather_shadow_tide: {
		id: 'weather_shadow_tide',
		name: '暗影潮汐',
		shortLabel: '影潮',
		color: '#c084fc',
		acts: [1, 2, 3],
		desc: '第 1 轮与第 3 轮开始时，玩家手牌中加入 1 张【蚀影】。',
	},
	weather_astral_haste: {
		id: 'weather_astral_haste',
		name: '星轨加速',
		shortLabel: '星速',
		color: '#67e8f9',
		acts: [2, 3],
		desc: '所有角色摸牌阶段摸牌数 +1，但手牌上限 -1。',
	},
	weather_thorn_field: {
		id: 'weather_thorn_field',
		name: '荆棘焦土',
		shortLabel: '焦土',
		color: '#fbbf24',
		acts: [2, 3],
		desc: '回合结束时，若当前回合角色手牌数大于体力值，其须弃置 1 张非【蚀影】手牌（无牌则失去 1 点护甲）。',
	},
	weather_lightning_sky: {
		id: 'weather_lightning_sky',
		name: '天雷降世',
		shortLabel: '天雷',
		color: '#38bdf8',
		acts: [1, 2, 3],
		desc: '战斗开始时，将 1 张【闪电】置入 1 号位角色的判定区（敌我共享天雷风险与顺拆/改判博弈）。',
	},
	weather_iron_chain: {
		id: 'weather_iron_chain',
		name: '铁索连营',
		shortLabel: '连营',
		color: '#fb7185',
		acts: [1, 2, 3],
		desc: '战斗开始时，全场所有角色进入【连环】状态；每当角色造成属性伤害后，伤害来源摸 1 张牌（每回合至多 2 次）。',
	},
	weather_armory_drop: {
		id: 'weather_armory_drop',
		name: '遗兵古库',
		shortLabel: '遗兵',
		color: '#facc15',
		acts: [1, 2, 3],
		desc: '战斗开始时，全场每名角色随机装备 1 件基础武器或防具（不覆盖玩家开局契约，冲突时改为摸 1 张牌）。',
	},
	weather_last_stand: {
		id: 'weather_last_stand',
		name: '背水决死',
		shortLabel: '背水',
		color: '#f97316',
		acts: [1, 2, 3],
		desc: '任意角色手牌数不大于 1 时，其使用的【杀】伤害 +1 且不可被【闪】响应。',
	},
	weather_first_blood: {
		id: 'weather_first_blood',
		name: '先登夺旗',
		shortLabel: '先登',
		color: '#34d399',
		acts: [1, 2, 3],
		desc: '每轮全场首次造成伤害的角色立即摸 2 张牌。',
	},
	weather_mist_ambush: {
		id: 'weather_mist_ambush',
		name: '浓雾迷阵',
		shortLabel: '浓雾',
		color: '#94a3b8',
		acts: [2, 3],
		desc: '奇数轮所有角色计算与其他角色的距离 +1；偶数轮所有角色出牌阶段使用【杀】的次数上限 +1。',
	},
};

export const YYJL_WEATHER_LIST = Object.values(YYJL_WEATHERS);

/**
 * 8 种敌方「永夜蓄能」终结技（单回合造成 >=2 伤害或击穿护甲即可触发【破防】清空蓄能并令其下回合摸牌 -1）
 */
export const YYJL_CHARGE_SKILLS = {
	charge_meteor: {
		id: 'charge_meteor',
		name: '陨星轰击',
		defaultMax: 3,
		color: '#fbbf24',
		desc: '蓄能满时（敌方回合开始）：对玩家造成 2 点雷电伤害。',
	},
	charge_shadow_burst: {
		id: 'charge_shadow_burst',
		name: '永夜侵袭',
		defaultMax: 3,
		color: '#c084fc',
		desc: '蓄能满时（敌方回合开始）：令玩家获得 2 张【蚀影】，并随机弃置玩家 1 张非【蚀影】手牌。',
	},
	charge_sunder_equip: {
		id: 'charge_sunder_equip',
		name: '碎甲断兵',
		defaultMax: 3,
		color: '#fb923c',
		desc: '蓄能满时（敌方回合开始）：随机废除玩家 1 个未废除的装备栏，且自身获得 2 点护甲。',
	},
	charge_blood_roar: {
		id: 'charge_blood_roar',
		name: '血宴狂潮',
		defaultMax: 2,
		color: '#f87171',
		desc: '蓄能满时（敌方回合开始）：自身回复 1 点体力、摸 2 张牌，且本回合出【杀】次数上限 +1。',
	},
	charge_void_siphon: {
		id: 'charge_void_siphon',
		name: '虚渊虹吸',
		defaultMax: 3,
		color: '#f472b6',
		desc: '蓄能满时（敌方回合开始）：令玩家失去 1 点体力，自身获得 2 点护甲并摸 1 张牌。',
	},
	charge_hellfire: {
		id: 'charge_hellfire',
		name: '焚天业火',
		defaultMax: 3,
		color: '#fb7185',
		desc: '蓄能满时（敌方回合开始）：令全场进入【连环】状态并对玩家造成 1 点火焰伤害；若玩家无护甲，额外随机弃置 1 张非【蚀影】手牌。',
	},
	charge_seal_hand: {
		id: 'charge_seal_hand',
		name: '永夜禁咒',
		defaultMax: 3,
		color: '#818cf8',
		desc: '蓄能满时（敌方回合开始）：向玩家置入 1 张【蚀影】并令其下回合手牌上限 -2，释放者摸 2 张牌。',
	},
	charge_thunder_trib: {
		id: 'charge_thunder_trib',
		name: '天劫落雷',
		defaultMax: 2,
		color: '#38bdf8',
		desc: '蓄能满时（敌方回合开始）：向玩家判定区置入 1 张【闪电】；若玩家判定区已有【闪电】，改为造成 1 点雷电伤害并令自身回复 1 点体力。',
	},
};

export const YYJL_CHARGE_SKILL_LIST = Object.values(YYJL_CHARGE_SKILLS);

export function getWeatherDef(weatherId) {
	return weatherId ? YYJL_WEATHERS[weatherId] || null : null;
}

export function getChargeSkillDef(chargeId) {
	return chargeId ? YYJL_CHARGE_SKILLS[chargeId] || null : null;
}

export function getEquipSlotLabel(slot) {
	return YYJL_EQUIP_SLOT_LABELS[slot] || slot;
}

/**
 * 按幕次确定性抽取 1 条战场天象 ID（支持传入外部 PRNG，便于地图防 SL）
 */
export function pickWeatherId(act = 1, rng = Math.random) {
	const pool = YYJL_WEATHER_LIST.filter(w => !Array.isArray(w.acts) || w.acts.includes(act));
	const src = pool.length ? pool : YYJL_WEATHER_LIST;
	return src[Math.floor(rng() * src.length)]?.id || 'weather_blood_moon';
}

/**
 * 统计角色当前手牌中的【蚀影】牌列表
 */
export function getShadowCardsInHand(player) {
	if (!player || typeof player.getCards !== 'function') return [];
	return player.getCards('h', c => c?.name === YYJL_SHADOW_CARD.id);
}

/**
 * 获取角色当前尚未被废除的装备槽列表
 */
export function getEnabledEquipSlots(player, candidateSlots = ['equip1', 'equip2', 'equip3', 'equip4', 'equip5']) {
	if (!player) return [];
	const enabled = [];
	for (const slot of candidateSlots) {
		try {
			if (typeof player.isDisabled === 'function') {
				if (!player.isDisabled(slot)) enabled.push(slot);
			} else if (typeof player.isDisabledEquip === 'function') {
				if (!player.isDisabledEquip(slot)) enabled.push(slot);
			} else {
				enabled.push(slot);
			}
		} catch {
			enabled.push(slot);
		}
	}
	return enabled;
}

/**
 * 挑选一个当前仍可用的装备栏（供敌人裂器/蓄能/天象废除使用）
 */
export function pickEnabledEquipSlot(player, preferredSlots = ['equip1', 'equip2', 'equip3', 'equip4', 'equip5']) {
	const avail = getEnabledEquipSlots(player, preferredSlots);
	if (!avail.length) return null;
	return avail[Math.floor(Math.random() * avail.length)];
}

/**
 * 安全废除角色指定装备栏（兼容数字与 equipN 字符串）
 */
export async function disablePlayerEquipSlot(player, slot, source = null, { game } = {}) {
	if (!player || !player.isAlive() || !slot) return false;
	const slotKey = typeof slot === 'number' ? `equip${slot}` : slot;
	const enabled = getEnabledEquipSlots(player, [slotKey]);
	if (!enabled.length) return false;
	const slotNum = YYJL_EQUIP_SLOT_NUMS[slotKey] || parseInt(String(slotKey).replace('equip', ''), 10);
	if (!slotNum || typeof player.disableEquip !== 'function') return false;
	if (game) {
		game.log(player, '的', `#y【${getEquipSlotLabel(slotKey)}】`, '被永夜之力废除！');
	}
	await player.disableEquip(slotNum);
	return true;
}

/**
 * 向目标玩家手牌置入指定张数的永夜侵蚀牌【蚀影】
 */
export async function grantShadowCards(player, count = 1, { game } = {}, reasonText = null) {
	if (!player || !player.isAlive() || count <= 0 || !game?.createCard2) return [];
	const cards = [];
	for (let i = 0; i < count; i++) {
		const card = game.createCard2(YYJL_SHADOW_CARD.id, 'spade', 1);
		if (card) {
			card.classList?.add?.('yyjl-shadow-card');
			if (card.dataset) card.dataset.cardName = YYJL_SHADOW_CARD.id;
			cards.push(card);
		}
	}
	if (!cards.length) return [];
	if (reasonText) {
		game.log(player, '因', `#p${reasonText}`, '获得了', cards.length, '张', '#p【蚀影】');
	} else {
		game.log(player, '的手牌被侵蚀，加入了', cards.length, '张', '#p【蚀影】');
	}
	await player.gain(cards, 'gain2');
	return cards;
}

/**
 * 销毁玩家手中至多 maxCount 张【蚀影】牌（彻底移除不入弃牌堆），返回实际销毁数量
 */
export async function purgeShadowCards(player, maxCount = 99, { game, ui } = {}) {
	if (!player || !player.isAlive() || maxCount <= 0) return 0;
	const shadows = getShadowCardsInHand(player);
	if (!shadows.length) return 0;
	const toRemove = shadows.slice(0, maxCount);
	if (typeof player.lose === 'function' && ui?.special) {
		await player.lose(toRemove, ui.special);
	}
	for (const card of toRemove) {
		try {
			card.fix?.();
			card.remove?.();
			card.destroyed = 'yyjl_shadow';
		} catch {}
	}
	if (game) {
		game.log(player, '净化并消散了', toRemove.length, '张', '#p【蚀影】');
	}
	return toRemove.length;
}
