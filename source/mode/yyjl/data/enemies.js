/**
 * 《永夜将临》v4 三幕多首领池（3幕×4首领=12位机制Boss）、16种无名杀机制词条、24套特色遭遇模板（15普通+9精英）与战局悬赏
 * 保留无名杀原生血量尺度，通过「蓄能/破防」「【蚀影】侵蚀」「废除装备栏」「用牌反制」「窃金/狂热/守势/连环/悬赏/随机座次」构造差异化战斗考题
 */

import { YYJL_CHARGE_SKILLS, pickWeatherId } from './curses.js';

export const YYJL_ACTS = {
	1: {
		act: 1,
		name: '第一幕 · 残昼回廊',
		subtitle: '昼夜交替的古代废墟',
		themeColor: '#69c0ff',
		bossId: 'yyjl_boss_frostwarden',
		bossPool: [
			'yyjl_boss_frostwarden',
			'yyjl_boss_shadowhunter',
			'yyjl_boss_ironwarden',
			'yyjl_boss_plagueweaver',
		],
	},
	2: {
		act: 2,
		name: '第二幕 · 星穹裂隙',
		subtitle: '星轨崩裂的异象回廊',
		themeColor: '#b37feb',
		bossId: 'yyjl_boss_stararbiter',
		bossPool: [
			'yyjl_boss_stararbiter',
			'yyjl_boss_armbreaker',
			'yyjl_boss_chronoweaver',
			'yyjl_boss_mirrorlord',
		],
	},
	3: {
		act: 3,
		name: '第三幕 · 永夜王座',
		subtitle: '长夜终焉的至暗之巅',
		themeColor: '#ff85c0',
		bossId: 'yyjl_boss_changyeyue',
		bossPool: [
			'yyjl_boss_changyeyue',
			'yyjl_boss_twineclipse',
			'yyjl_boss_voidcore',
			'yyjl_boss_crimsonsovereign',
		],
	},
};

function createDetRng(seed) {
	let t = (seed >>> 0) || 987654321;
	return function () {
		t += 0x6d2b79f5;
		let r = Math.imul(t ^ (t >>> 15), 1 | t);
		r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
		return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
	};
}

/**
 * 各幕首领同场数量：第一幕 1 首领，第二幕 2 首领，第三幕 2 首领
 */
export function getActBossCount(act = 1) {
	if (act >= 2) return 2;
	return 1;
}

/**
 * 依据幕次与远征种子确定性抽取本幕同场首领 ID 列表（供地图生成与开幕预告复用，防 SL）
 */
export function pickActBossIds(act = 1, seed = 1) {
	const actInfo = YYJL_ACTS[act] || YYJL_ACTS[1];
	const pool = Array.isArray(actInfo.bossPool) && actInfo.bossPool.length ? [...actInfo.bossPool] : [actInfo.bossId];
	const rng = createDetRng((Number(seed) || 1) + act * 2654435761);
	for (let i = pool.length - 1; i > 0; i--) {
		const j = Math.floor(rng() * (i + 1));
		[pool[i], pool[j]] = [pool[j], pool[i]];
	}
	const targetCount = Math.min(getActBossCount(act), pool.length);
	return pool.slice(0, targetCount);
}

/**
 * 依据幕次与远征种子确定性抽取本幕主首领 ID（兼容旧存档/旧调用）
 */
export function pickActBossId(act = 1, seed = 1) {
	return pickActBossIds(act, seed)[0] || (YYJL_ACTS[act] || YYJL_ACTS[1]).bossId;
}

/**
 * A20 终幕连战第 2 场：从本幕首领池中排除第 1 场已登场首领，确定性抽取剩余首领
 */
export function pickRemainingActBossIds(act = 3, excludeBossIds = [], seed = 1) {
	const actInfo = YYJL_ACTS[act] || YYJL_ACTS[3];
	const fullPool = Array.isArray(actInfo.bossPool) && actInfo.bossPool.length ? [...actInfo.bossPool] : [actInfo.bossId];
	const excluded = new Set(Array.isArray(excludeBossIds) ? excludeBossIds : []);
	const remaining = fullPool.filter(id => !excluded.has(id));
	const rng = createDetRng((Number(seed) || 1) + act * 1597334677 + 20);
	for (let i = remaining.length - 1; i > 0; i--) {
		const j = Math.floor(rng() * (i + 1));
		[remaining[i], remaining[j]] = [remaining[j], remaining[i]];
	}
	const targetCount = Math.min(getActBossCount(act), fullPool.length);
	const picked = remaining.slice(0, targetCount);
	for (const id of fullPool) {
		if (picked.length >= targetCount) break;
		if (!picked.includes(id)) picked.push(id);
	}
	return picked;
}

/**
 * 16 种纯无名杀风格的敌方机制词条（原 10 种精英/通用词条 + 6 种高辨识度战斗原型词条）
 */
export const YYJL_ENEMY_AFFIXES = {
	armored: {
		id: 'armored',
		name: '重甲',
		icon: '🛡️',
		desc: '回合开始时，若护甲少于 3 点，获得 1 点护甲。',
	},
	thorns: {
		id: 'thorns',
		name: '棘甲',
		icon: '🌵',
		desc: '受到【杀】造成的伤害后，令来源弃置 2 张非【蚀影】牌（无牌则失去 1 点体力）。',
	},
	swift: {
		id: 'swift',
		name: '迅捷',
		icon: '🪶',
		desc: '摸牌阶段额外摸 2 张牌。',
	},
	fierce: {
		id: 'fierce',
		name: '骁勇',
		icon: '⚔️',
		desc: '出牌阶段使用【杀】的次数上限 +3。',
	},
	shadowed: {
		id: 'shadowed',
		name: '蚀影',
		icon: '🌑',
		desc: '战斗开始时及每逢偶数轮开始时，向玩家手牌置入 1 张不可弃置的【蚀影】；此敌阵亡时自动消散 1 张【蚀影】。',
	},
	sunder: {
		id: 'sunder',
		name: '裂器',
		icon: '🔨',
		desc: '每场战斗限一次，对玩家造成伤害后，随机废除玩家 1 个未废除的装备栏。',
	},
	resilient: {
		id: 'resilient',
		name: '不屈',
		icon: '🔥',
		desc: '每场战斗限一次，首次进入濒死状态时回复体力至 2 点并获得 1 点护甲。',
	},
	devour: {
		id: 'devour',
		name: '噬牌',
		icon: '🌀',
		desc: '玩家单回合内每使用满 5 张牌（A18+ 为 4 张），该敌人摸 2 张牌，若其护甲不足 4 点则获得 1 点护甲。',
	},
	rally: {
		id: 'rally',
		name: '同仇',
		icon: '🚩',
		desc: '每当友方阵亡时，回复 1 点体力并摸 2 张牌。',
	},
	warded: {
		id: 'warded',
		name: '秘壁',
		icon: '💠',
		desc: '每轮限一次，成为玩家普通锦囊牌目标时，令此锦囊对你无效。',
	},
	looter: {
		id: 'looter',
		name: '窃金',
		icon: '💰',
		desc: '回合开始时窃取 75 金币；第 3 轮其回合结束时若存活则携款逃跑（不返还被窃金币）；逃跑前击杀则全额返还并额外掉落 +25 金币。',
	},
	escalate: {
		id: 'escalate',
		name: '狂热',
		icon: '📈',
		desc: '每到其回合开始叠加 1 层【狂热】（至多 3 层）：1 层起摸牌阶段额定摸牌数 +1；2 层起【杀】伤害 +1；3 层时出【杀】次数上限 +1。',
	},
	stance: {
		id: 'stance',
		name: '守势',
		icon: '⚖️',
		desc: '奇数轮【龟守】（回合开始若护甲不足 4 点则获得 1 点护甲，受到【杀】伤害后令来源弃置 1 张非【蚀影】手牌）；偶数轮【破锋】（回合开始清空自身护甲，本回合出【杀】次数上限 +2 且首张【杀】伤害 +1）。',
	},
	healer: {
		id: 'healer',
		name: '续命',
		icon: '💚',
		desc: '结束阶段，若存在已受伤的其他存活友方，令其中体力值最低者回复 1 点体力；否则令护甲值最低的其他存活友方获得 1 点护甲（其护甲需不足 4 点）。',
	},
	volatile: {
		id: 'volatile',
		name: '殉爆',
		icon: '💥',
		desc: '阵亡时触发亡语：对玩家造成 1 点火焰伤害（护甲可抵挡），并令双方所有存活角色各摸 1 张牌。',
	},
	chained: {
		id: 'chained',
		name: '焚锁',
		icon: '⛓️',
		desc: '战斗开始时令全场角色进入【连环】状态；其每回合使用的首张普通【杀】视为火【杀】。',
	},
	// ===== 第三幕终幕首领专属随机强化词条（4 选 2，不进入普通/精英随机补抽池） =====
	act3_dmg_cap: {
		id: 'act3_dmg_cap',
		name: '坚壁',
		icon: '🧱',
		desc: '你受到大于 1 的伤害时，将伤害改为 1。',
	},
	act3_five_draw: {
		id: 'act3_five_draw',
		name: '汲牌',
		icon: '🃏',
		desc: '玩家单回合内每使用 5 张牌，你摸 2 张牌。',
	},
	act3_half_discard: {
		id: 'act3_half_discard',
		name: '掠手',
		icon: '🖐️',
		desc: '玩家出牌阶段开始时，你随机弃置其一半非【蚀影】手牌（向下取整），该回合结束时你摸等量张牌。',
	},
	act3_even_immune: {
		id: 'act3_even_immune',
		name: '晦免',
		icon: '🌒',
		desc: '偶数轮内，当你的体力值减少时，防止之。',
	},
};

/**
 * 第三幕首领专属随机强化池（每场第三幕首领战中随机 1 位首领从中随机获得 2 项）
 */
export const ACT3_BOSS_ELITE_BUFF_POOL = [
	'act3_dmg_cap',
	'act3_five_draw',
	'act3_half_discard',
	'act3_even_immune',
];

/**
 * 可用于随机补抽的通用精英/高压词条池（排除依赖专属多人/逃跑结构的特殊词条）
 */
const RANDOM_EXTRA_AFFIX_POOL = [
	'armored',
	'thorns',
	'swift',
	'fierce',
	'shadowed',
	'sunder',
	'resilient',
	'devour',
	'warded',
	'escalate',
	'volatile',
];

/**
 * 4 种「战局悬赏」可选副目标（约 50% 普通战斗附带，达成获额外正反馈奖励，未达成无惩罚）
 */
export const YYJL_BATTLE_BOUNTIES = {
	bounty_swift: {
		id: 'bounty_swift',
		name: '疾风破敌',
		shortLabel: '3轮速胜',
		color: '#fbbf24',
		desc: '第 3 轮结束前赢得本场战斗。',
		rewardText: '额外 +25 金币',
	},
	bounty_unscathed: {
		id: 'bounty_unscathed',
		name: '金身不破',
		shortLabel: '无伤取胜',
		color: '#60a5fa',
		desc: '本战自身未损失体力（护甲抵挡不计入体力损失）。',
		rewardText: '额外掉落 1 件随机战备道具',
	},
	bounty_burst: {
		id: 'bounty_burst',
		name: '重创先声',
		shortLabel: '单回合≥3伤',
		color: '#f87171',
		desc: '任意单个己方回合内，对敌方累计造成至少 3 点伤害。',
		rewardText: '战后构筑奖励升级为精英级稀有倾向',
	},
	bounty_tactician: {
		id: 'bounty_tactician',
		name: '破阵净影',
		shortLabel: '破防或无蚀影',
		color: '#34d399',
		desc: '本战触发至少 1 次【破防】，或获胜时手牌不含【蚀影】。',
		rewardText: '额外 +20 金币并回复 1 点体力（满血则下战护甲 +1）',
	},
};

export const YYJL_BATTLE_BOUNTY_LIST = Object.values(YYJL_BATTLE_BOUNTIES);

export function getBattleBountyDef(bountyId) {
	return bountyId ? YYJL_BATTLE_BOUNTIES[bountyId] || null : null;
}

export function rollBattleBountyId(runState, node) {
	if (!node || node.type !== 'monster') return null;
	// 第一幕第 1 层保持纯净热身体验
	if ((runState?.act || 1) === 1 && (node.row ?? 0) === 0) return null;
	if (Math.random() >= 0.52) return null;
	const picked = YYJL_BATTLE_BOUNTY_LIST[Math.floor(Math.random() * YYJL_BATTLE_BOUNTY_LIST.length)];
	return picked?.id || null;
}

/**
 * 12 位三幕机制 Boss 定义（每幕 4 位，开幕即于地图预告）
 */
export const YYJL_BOSSES = {
	// ===== 第一幕 · 残昼回廊 =====
	yyjl_boss_frostwarden: {
		id: 'yyjl_boss_frostwarden',
		act: 1,
		name: '守夜人·霜骸',
		title: '第一幕首领',
		shortTip: '昼夜双姿态交替：奇数轮叠甲，偶数轮首杀必中且增伤',
		fallbackCharacters: ['xinx_xiao', 'xinx_jingliu', 'sp_caocao', 'caocao'],
		baseHp: 6,
		baseHujia: 2,
		affixes: ['armored'],
		extraSkills: ['yyjl_boss_skill_daynight'],
		minions: 0,
		desc: '昼/夜双姿态交替：奇数轮开始获得 1 点护甲；偶数轮首张【杀】不可闪避且伤害 +1。',
	},
	yyjl_boss_shadowhunter: {
		id: 'yyjl_boss_shadowhunter',
		act: 1,
		name: '蚀影猎手·无光',
		title: '第一幕首领',
		shortTip: '持续塞入【蚀影】压缩手牌上限，手牌含 ≥2 张【蚀影】时杀伤 +1',
		fallbackCharacters: ['xinx_huangquan', 'xinx_kafuka', 'sp_jiaxu', 'jiaxu'],
		baseHp: 6,
		baseHujia: 1,
		affixes: ['swift'],
		extraSkills: ['yyjl_boss_skill_shadowhunter'],
		chargeSkill: 'charge_shadow_burst',
		chargeMax: 3,
		minions: 0,
		desc: '开局与偶数轮开始向玩家手牌塞入 1 张【蚀影】；若玩家手牌中至少有 2 张【蚀影】，其【杀】伤害 +1。携蓄能技【永夜侵袭】。',
	},
	yyjl_boss_ironwarden: {
		id: 'yyjl_boss_ironwarden',
		act: 1,
		name: '裂甲铁卫·镇岳',
		title: '第一幕首领',
		shortTip: '护甲 ≥3 减免【杀】伤，但击穿护甲破防后当回合承受伤害额外 +1！',
		fallbackCharacters: ['xinx_gepade', 'xinx_shajin', 're_caoren', 'caoren'],
		baseHp: 6,
		baseHujia: 3,
		affixes: ['armored', 'thorns'],
		extraSkills: ['yyjl_boss_skill_ironwarden'],
		chargeSkill: 'charge_meteor',
		chargeMax: 3,
		minions: 0,
		desc: '携厚甲与【陨星轰击】蓄能：护甲 ≥3 时受到【杀】的伤害 -1，结束阶段护甲犹存则摸 1 牌；但破防当回合其受到的所有伤害 +2（破防基础易伤 +1 与本技能额外 +1 叠加）！',
	},
	yyjl_boss_plagueweaver: {
		id: 'yyjl_boss_plagueweaver',
		act: 1,
		name: '厄运织命师·墨鸦',
		title: '第一幕首领',
		shortTip: '偶数轮向判定区置入【兵粮/乐不思蜀】并携【天劫落雷】，破防可一键清判定区',
		fallbackCharacters: ['xinx_kafuka', 'xinx_heita', 'sp_jiaxu', 're_xuhuang'],
		baseHp: 6,
		baseHujia: 2,
		affixes: ['warded'],
		extraSkills: ['yyjl_boss_skill_plague'],
		chargeSkill: 'charge_thunder_trib',
		chargeMax: 2,
		minions: 0,
		desc: '偶数轮开始向玩家判定区随机置入【乐不思蜀】或【兵粮寸断】（满则塞【蚀影】），玩家被兵/乐生效时墨鸦摸 2 牌；对其触发【破防】立即清空你的判定区！',
	},

	// ===== 第二幕 · 星穹裂隙 =====
	yyjl_boss_stararbiter: {
		id: 'yyjl_boss_stararbiter',
		act: 2,
		name: '星穹裁决官',
		title: '第二幕首领',
		shortTip: '友方存活时大额伤害 -1，友方受伤时呼应获甲摸牌（每轮 1 次）',
		fallbackCharacters: ['xinx_xingqiri', 'xinx_jingyuan', 'shen_simayi', 'simayi'],
		baseHp: 7,
		baseHujia: 2,
		affixes: ['swift', 'warded'],
		extraSkills: ['yyjl_boss_skill_starshield'],
		minions: 1,
		minionName: '星械哨卫',
		minionChargeSkill: 'charge_blood_roar',
		minionChargeMax: 2,
		desc: '存在其他存活敌方时，裁决官受到大于 1 的伤害 -1；每轮首次有友方受到伤害后，裁决官获 1 甲并摸 1 牌。',
	},
	yyjl_boss_armbreaker: {
		id: 'yyjl_boss_armbreaker',
		act: 2,
		name: '断兵铸魔·赤霄',
		title: '第二幕首领',
		shortTip: '开局废除武器栏并蓄能【碎甲断兵】持续破坏装备区',
		fallbackCharacters: ['xinx_ren', 'xinx_liuying', 'shen_guanyu', 'lvbu'],
		baseHp: 7,
		baseHujia: 2,
		affixes: ['fierce', 'sunder'],
		extraSkills: ['yyjl_boss_skill_armbreaker'],
		chargeSkill: 'charge_sunder_equip',
		chargeMax: 3,
		minions: 0,
		desc: '开局即废除玩家武器栏，并携带【碎甲断兵】蓄能持续废除装备栏；每废除玩家 1 个装备栏，赤霄摸牌阶段摸牌数 +1（至多 +3）。',
	},
	yyjl_boss_chronoweaver: {
		id: 'yyjl_boss_chronoweaver',
		act: 2,
		name: '时序织者·刻漏',
		title: '第二幕首领',
		shortTip: '克制多牌连击：单回合用满 4 牌后每牌给首领叠甲摸牌并触发雷罚',
		fallbackCharacters: ['xinx_heita', 'xinx_ruanmei', 'shen_zhugeliang', 'zhugeliang'],
		baseHp: 7,
		baseHujia: 2,
		affixes: ['warded'],
		extraSkills: ['yyjl_boss_skill_chronoweaver'],
		chargeSkill: 'charge_void_siphon',
		chargeMax: 3,
		minions: 0,
		desc: '玩家单回合内使用第 4 张牌起，每再使用 1 张牌，刻漏摸 1 牌并获 1 点护甲；刻漏回合开始时若护甲 ≥ 3，对玩家造成 1 点雷电伤害。',
	},
	yyjl_boss_mirrorlord: {
		id: 'yyjl_boss_mirrorlord',
		act: 2,
		name: '镜渊幻主·无相',
		title: '第二幕首领',
		shortTip: '定期摄取玩家手牌强化自身【杀】；触发【破防】或击杀立即全额返还并补牌',
		fallbackCharacters: ['xinx_zhigengniao', 'xinx_xier', 'shen_lvmeng', 're_simayi'],
		baseHp: 7,
		baseHujia: 2,
		affixes: ['swift'],
		extraSkills: ['yyjl_boss_skill_mirrorlord'],
		chargeSkill: 'charge_seal_hand',
		chargeMax: 3,
		minions: 0,
		desc: '第 1 轮与每 3 轮开始，暂扣玩家随机 1 张非【蚀影】手牌（上限 2 张）；持有被扣牌期间出【杀】+1 且【杀】伤 +1。对其【破防】或击杀立即返还全部被扣牌并摸 1 牌！',
	},

	// ===== 第三幕 · 永夜王座 =====
	yyjl_boss_changyeyue: {
		id: 'yyjl_boss_changyeyue',
		act: 3,
		name: '长夜月·永夜将临',
		title: '终幕首领 · 双阶段',
		shortTip: '双阶段+用牌反制，二阶段永夜觉醒并启动【虚渊虹吸】',
		fallbackCharacters: ['xinx_changyeyue'],
		avatarChar: 'xinxnew_changyeyue',
		avatarImage: 'extension/永夜之境/image/xinxnew_changyeyue.png',
		baseHp: 8,
		baseHujia: 2,
		affixes: ['fierce', 'devour'],
		extraSkills: ['yyjl_boss_skill_eternalnight'],
		chargeSkill: 'charge_void_siphon',
		chargeMax: 3,
		minions: 2,
		minionName: '永夜侍卫',
		twoPhase: true,
		phase2Hp: 6,
		desc: '双阶段终焉首领：玩家高频用牌为其充能护甲；首次濒死触发永夜觉醒进入二阶段并激活高频【虚渊虹吸】！',
	},
	yyjl_boss_twineclipse: {
		id: 'yyjl_boss_twineclipse',
		act: 3,
		name: '深渊双子·晦明',
		title: '终幕首领 · 双生共命',
		shortTip: '另一方存活时濒死复活至 3 血，须控血连续斩杀或破防绝杀',
		fallbackCharacters: ['xinx_xier', 'xinx_buluoniya', 'shen_zhouyu', 'shen_lvmeng'],
		twinFallbackCharacters: ['xinx_zhigengniao', 'xinx_xingqiri', 'shen_zhaoyun', 'shen_caocao'],
		baseHp: 6,
		baseHujia: 2,
		affixes: ['shadowed'],
		twinAffixes: ['armored', 'swift'],
		extraSkills: ['yyjl_boss_skill_twineclipse'],
		chargeSkill: 'charge_shadow_burst',
		twinChargeSkill: 'charge_meteor',
		chargeMax: 3,
		twinBoss: true,
		minions: 0,
		desc: '只要场上另一名首领存活且血量 >1、且本方未处于【破防】状态，濒死时会回复至 3 血并令搭档失去 1 血！须控血连续斩杀或破防后终结。',
	},
	yyjl_boss_voidcore: {
		id: 'yyjl_boss_voidcore',
		act: 3,
		name: '万寂古神·永夜核',
		title: '终幕首领 · 双阶段',
		shortTip: '开局废除 1 装备栏 + 塞入 2 张【蚀影】，二阶段蓄能加速',
		fallbackCharacters: ['xinx_liuying', 'xinx_huangquan', 'shen_simayi', 'shen_caocao'],
		baseHp: 8,
		baseHujia: 3,
		affixes: ['armored', 'warded'],
		extraSkills: ['yyjl_boss_skill_voidcore'],
		chargeSkill: 'charge_shadow_burst',
		chargeMax: 3,
		minions: 1,
		minionName: '虚渊触须',
		minionChargeSkill: 'charge_sunder_equip',
		minionChargeMax: 3,
		twoPhase: true,
		phase2Hp: 6,
		desc: '开局即随机废除玩家 1 个装备栏并置入 2 张【蚀影】；首次濒死进入二阶段永夜核心，获 3 甲且蓄能上限永久 -1！',
	},
	yyjl_boss_crimsonsovereign: {
		id: 'yyjl_boss_crimsonsovereign',
		act: 3,
		name: '血月天君·焚世',
		title: '终幕首领 · 双阶段',
		shortTip: '全场连环 + 属性伤/破甲叠【焚印】灼烧（破防清空），二阶段天雷焚世',
		fallbackCharacters: ['xinx_huangquan', 'xinx_ren', 'shen_zhouyu', 'shen_lvbu'],
		baseHp: 8,
		baseHujia: 2,
		affixes: ['chained', 'fierce'],
		extraSkills: ['yyjl_boss_skill_crimsonsovereign'],
		chargeSkill: 'charge_hellfire',
		chargeMax: 3,
		twoPhase: true,
		phase2Hp: 6,
		minions: 0,
		desc: '开局全场【连环】；任意角色受属性伤害或护甲归零时焚世叠 1 层【焚印】（上限 2，破防清空），其结束阶段按层数造成火焰伤害并消耗 1 层；二阶段降下【闪电】且蓄能加速！',
	},
};

/**
 * 24 套特色遭遇战模板（普通 15 套 + 精英 9 套，适配 10 层地图节奏）
 */
export const YYJL_ENCOUNTER_TEMPLATES = {
	monster: [
		// ===== 第一幕前期池（1~3 层，4 套风格迥异的热身/机制考题） =====
		{
			id: 'm_act1_scout',
			name: '孤影斥候',
			acts: [1],
			minFloor: 1,
			maxFloor: 3,
			slots: [{ role: '斥候', hpDelta: 0, minHp: 3, maxHp: 4, hujia: 0, affixes: [] }],
		},
		{
			id: 'm_act1_looter',
			name: '窃金夜盗',
			acts: [1],
			minFloor: 1,
			maxFloor: 5,
			slots: [{ role: '夜盗', hpDelta: 0, minHp: 3, maxHp: 4, hujia: 1, affixes: ['looter'] }],
		},
		{
			id: 'm_act1_cultist',
			name: '永夜信徒',
			acts: [1],
			minFloor: 1,
			maxFloor: 6,
			slots: [{ role: '狂热信徒', hpDelta: 0, minHp: 4, maxHp: 4, hujia: 0, affixes: ['escalate'] }],
		},
		{
			id: 'm_act1_swarm',
			name: '残昼游兵群',
			acts: [1],
			minFloor: 2,
			maxFloor: 8,
			slots: [
				{ role: '游兵甲', hpDelta: -2, minHp: 2, maxHp: 2, hujia: 0, affixes: [] },
				{ role: '游兵乙', hpDelta: -2, minHp: 2, maxHp: 2, hujia: 0, affixes: [] },
				{ role: '游兵丙', hpDelta: -2, minHp: 2, maxHp: 2, hujia: 0, affixes: [] },
			],
		},
		// ===== 第一幕中后期 & 第二幕池 =====
		{
			id: 'm_act1_shadow_ambush',
			name: '双影伏击',
			acts: [1, 2],
			minFloor: 3,
			maxFloor: 10,
			slots: [
				{ role: '蚀影刺客', hpDelta: -1, minHp: 3, maxHp: 4, hujia: 0, affixes: ['shadowed'] },
				{ role: '夜行游兵', hpDelta: -1, minHp: 3, maxHp: 4, hujia: 0, affixes: [] },
			],
		},
		{
			id: 'm_act1_shield_spear',
			name: '盾矛协阵',
			acts: [1, 2],
			minFloor: 3,
			maxFloor: 10,
			slots: [
				{ role: '盾卫', hpDelta: 0, minHp: 3, maxHp: 4, hujia: 1, affixes: ['armored'] },
				{ role: '锋矛手', hpDelta: -1, minHp: 3, maxHp: 4, hujia: 0, affixes: ['fierce'] },
			],
		},
		{
			id: 'm_act1_stance_guard',
			name: '昼夜守卫',
			acts: [1, 2],
			minFloor: 3,
			maxFloor: 10,
			slots: [{ role: '变阵铁卫', hpDelta: 1, minHp: 4, maxHp: 5, hujia: 1, affixes: ['stance'] }],
		},
		{
			id: 'm_act2_fire_chain',
			name: '连环火攻营',
			acts: [2, 3],
			minFloor: 1,
			maxFloor: 10,
			slots: [
				{ role: '焚锁火兵', hpDelta: 0, minHp: 4, maxHp: 4, hujia: 1, affixes: ['chained'] },
				{ role: '爆裂死士', hpDelta: -1, minHp: 3, maxHp: 3, hujia: 0, affixes: ['volatile'] },
			],
		},
		{
			id: 'm_act2_medic_duo',
			name: '医卫双阵',
			acts: [2, 3],
			minFloor: 1,
			maxFloor: 10,
			slots: [
				{ role: '骁勇先锋', hpDelta: 0, minHp: 4, maxHp: 5, hujia: 1, affixes: ['fierce'] },
				{ role: '续命医官', hpDelta: -1, minHp: 3, maxHp: 4, hujia: 1, affixes: ['healer'] },
			],
		},
		{
			id: 'm_act2_charge_turret',
			name: '星炮哨阵',
			acts: [2, 3],
			minFloor: 1,
			maxFloor: 10,
			slots: [
				{ role: '护阵铁卫', hpDelta: 0, minHp: 4, maxHp: 5, hujia: 1, affixes: ['armored'] },
				{
					role: '星陨炮手',
					hpDelta: -1,
					minHp: 3,
					maxHp: 4,
					hujia: 1,
					affixes: [],
					chargeSkill: 'charge_meteor',
					chargeMax: 3,
				},
			],
		},
		{
			id: 'm_act2_raider_pack',
			name: '劫掠游骑',
			acts: [2, 3],
			minFloor: 1,
			maxFloor: 10,
			slots: [
				{ role: '断兵游骑', hpDelta: 0, minHp: 4, maxHp: 5, hujia: 1, affixes: ['sunder'] },
				{ role: '迅影斥候', hpDelta: -1, minHp: 3, maxHp: 4, hujia: 0, affixes: ['swift'] },
			],
		},
		{
			id: 'm_act2_looter_duo',
			name: '黑市双盗',
			acts: [2],
			minFloor: 1,
			maxFloor: 10,
			slots: [
				{ role: '黑市贼首', hpDelta: 0, minHp: 4, maxHp: 4, hujia: 1, affixes: ['looter'] },
				{ role: '掩护盾手', hpDelta: -1, minHp: 3, maxHp: 4, hujia: 2, affixes: ['armored'] },
			],
		},
		// ===== 第三幕高压池 =====
		{
			id: 'm_act3_warded_guard',
			name: '秘壁禁卫',
			acts: [3],
			minFloor: 1,
			maxFloor: 10,
			slots: [
				{
					role: '秘壁统领',
					hpDelta: 0,
					minHp: 4,
					maxHp: 5,
					hujia: 2,
					affixes: ['warded'],
					chargeSkill: 'charge_blood_roar',
					chargeMax: 3,
				},
				{ role: '棘甲护卫', hpDelta: 0, minHp: 4, maxHp: 5, hujia: 1, affixes: ['thorns'] },
			],
		},
		{
			id: 'm_act3_eclipse_pair',
			name: '蚀夜猎群',
			acts: [3],
			minFloor: 1,
			maxFloor: 10,
			slots: [
				{
					role: '蚀夜猎主',
					hpDelta: 0,
					minHp: 4,
					maxHp: 5,
					hujia: 1,
					affixes: ['shadowed'],
					chargeSkill: 'charge_shadow_burst',
					chargeMax: 3,
				},
				{ role: '同仇死士', hpDelta: 0, minHp: 4, maxHp: 5, hujia: 1, affixes: ['rally'] },
			],
		},
		{
			id: 'm_act3_chaos_trio',
			name: '永夜三煞',
			acts: [3],
			minFloor: 1,
			maxFloor: 10,
			slots: [
				{ role: '狂热狂徒', hpDelta: -1, minHp: 3, maxHp: 3, hujia: 1, affixes: ['escalate'] },
				{ role: '续命祭司', hpDelta: -1, minHp: 3, maxHp: 3, hujia: 1, affixes: ['healer'] },
				{ role: '殉爆死士', hpDelta: -1, minHp: 3, maxHp: 3, hujia: 0, affixes: ['volatile'] },
			],
		},
	],
	elite: [
		{
			id: 'e_executioner',
			name: '永夜处刑者',
			acts: [1, 2, 3],
			slots: [
				{
					role: '处刑者',
					fixedHpByAct: { 1: 5, 2: 6, 3: 7 },
					hujia: 2,
					affixes: ['armored', 'fierce'],
					chargeSkill: 'charge_meteor',
					chargeMax: 3,
				},
			],
		},
		{
			id: 'e_shadow_twins',
			name: '蚀影双煞',
			acts: [1, 2, 3],
			slots: [
				{
					role: '蚀影左煞',
					fixedHpByAct: { 1: 4, 2: 4, 3: 5 },
					hujia: 1,
					affixes: ['shadowed'],
					chargeSkill: 'charge_shadow_burst',
					chargeMax: 3,
				},
				{
					role: '同仇右煞',
					fixedHpByAct: { 1: 3, 2: 4, 3: 5 },
					hujia: 1,
					affixes: ['rally'],
				},
			],
		},
		{
			id: 'e_sunder_phalanx',
			name: '碎甲重阵',
			acts: [1, 2, 3],
			slots: [
				{
					role: '裂器先锋',
					fixedHpByAct: { 1: 5, 2: 5, 3: 6 },
					hujia: 2,
					affixes: ['sunder', 'thorns'],
					chargeSkill: 'charge_sunder_equip',
					chargeMax: 3,
				},
				{
					role: '重甲卫士',
					fixedHpByAct: { 1: 0, 2: 4, 3: 5 }, // Act 1 仅出 1 人
					hujia: 1,
					affixes: ['armored'],
				},
			],
		},
		{
			id: 'e_devour_arbiter',
			name: '噬牌裁决组',
			acts: [2, 3],
			slots: [
				{
					role: '噬牌司仪',
					fixedHpByAct: { 1: 5, 2: 5, 3: 6 },
					hujia: 2,
					affixes: ['devour', 'warded'],
					chargeSkill: 'charge_void_siphon',
					chargeMax: 3,
				},
				{
					role: '迅捷随从',
					fixedHpByAct: { 1: 0, 2: 4, 3: 4 },
					hujia: 1,
					affixes: ['swift'],
				},
			],
		},
		{
			id: 'e_blood_berserker',
			name: '血宴狂战',
			acts: [1, 2, 3],
			slots: [
				{
					role: '不屈狂战',
					fixedHpByAct: { 1: 5, 2: 6, 3: 6 },
					hujia: 1,
					affixes: ['resilient', 'fierce'],
					chargeSkill: 'charge_blood_roar',
					chargeMax: 2,
				},
			],
		},
		// ===== v4 新增 4 套高辨识度机制精英 =====
		{
			id: 'e_slaver_trio',
			name: '永夜狩猎组',
			acts: [1, 2, 3],
			slots: [
				{
					role: '锁链猎手',
					fixedHpByAct: { 1: 3, 2: 4, 3: 4 },
					hujia: 1,
					affixes: ['sunder'],
				},
				{
					role: '驱影猎官',
					fixedHpByAct: { 1: 3, 2: 4, 3: 4 },
					hujia: 1,
					affixes: ['shadowed'],
					chargeSkill: 'charge_thunder_trib',
					chargeMax: 3,
				},
				{
					role: '狂热打手',
					fixedHpByAct: { 1: 3, 2: 4, 3: 4 },
					hujia: 0,
					affixes: ['escalate'],
				},
			],
		},
		{
			id: 'e_mirror_phantom',
			name: '镜渊影魔',
			acts: [1, 2, 3],
			slots: [
				{
					role: '影魔',
					fixedHpByAct: { 1: 5, 2: 6, 3: 7 },
					hujia: 2,
					affixes: ['stance'],
					extraSkills: ['yyjl_elite_skill_mirror'],
					chargeSkill: 'charge_seal_hand',
					chargeMax: 3,
				},
			],
		},
		{
			id: 'e_sentinel_pillars',
			name: '残昼双柱阵',
			acts: [1, 2, 3],
			slots: [
				{
					role: '星陨左柱',
					fixedHpByAct: { 1: 4, 2: 5, 3: 5 },
					hujia: 2,
					affixes: ['armored'],
					extraSkills: ['yyjl_elite_skill_pillar'],
					chargeSkill: 'charge_meteor',
					chargeMax: 3,
				},
				{
					role: '暗影右柱',
					fixedHpByAct: { 1: 4, 2: 5, 3: 5 },
					hujia: 2,
					affixes: ['warded'],
					extraSkills: ['yyjl_elite_skill_pillar'],
					chargeSkill: 'charge_shadow_burst',
					chargeMax: 3,
				},
			],
		},
		{
			id: 'e_flame_warden',
			name: '焚狱阵主',
			acts: [2, 3],
			slots: [
				{
					role: '焚狱主将',
					fixedHpByAct: { 1: 5, 2: 5, 3: 6 },
					hujia: 2,
					affixes: ['chained', 'armored'],
					chargeSkill: 'charge_hellfire',
					chargeMax: 3,
				},
				{
					role: '业火医卫',
					fixedHpByAct: { 1: 0, 2: 4, 3: 5 },
					hujia: 1,
					affixes: ['volatile', 'healer'],
				},
			],
		},
	],
};

function getNativeMaxHp(charId, lib, fallback = 4) {
	const info = lib?.character?.[charId];
	if (!info) return fallback;
	if (!Array.isArray(info) && typeof info.maxHp === 'number') {
		return Number.isFinite(info.maxHp) && info.maxHp > 0 ? info.maxHp : fallback;
	}
	const rawHp = Array.isArray(info) ? info[2] : info.maxHp ?? info[2] ?? info.hp;
	const parsed =
		typeof rawHp === 'string' && rawHp.includes('/')
			? Number(rawHp.split('/')[1])
			: Number(rawHp);
	return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function clamp(val, min, max) {
	return Math.max(min, Math.min(max, val));
}

function adjustChargeMax(baseMax, ascension) {
	if (!baseMax) return 0;
	const reduced = ascension >= 11 ? baseMax - 1 : baseMax;
	return Math.max(2, reduced);
}

function shuffleInPlace(arr) {
	for (let i = arr.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[arr[i], arr[j]] = [arr[j], arr[i]];
	}
	return arr;
}

/**
 * 依据幕数、层数、节点类型与 A0~A20 进阶构建本场战斗的完整遭遇配置
 */
export function buildEncounterConfig(runState, node, availableCharPool, lib = null, options = null) {
	const act = runState.act || 1;
	const floor = (node?.row ?? 0) + 1;
	const ascension = runState.ascension || 0;
	const anomalies = Array.isArray(runState.anomalies) ? runState.anomalies : [];
	const hasIronFoes = anomalies.includes('anom_iron_foes');
	const hasEliteHorde = anomalies.includes('anom_elite_horde');
	const ironFoesBonus = hasIronFoes ? 2 : 0;
	const pool = availableCharPool.length ? availableCharPool : ['caocao', 'liubei', 'sunquan', 'lvbu'];

	const bossHpBonus = ascension >= 4 ? (ascension >= 12 ? 2 : 1) : 0;
	const eliteHujiaBonus = ascension >= 2 ? 1 : 0;
	const extraStartDraw = ascension >= 7 ? 1 : 0;
	const chargeKeys = Object.keys(YYJL_CHARGE_SKILLS);

	const pickChar = exclude => {
		const filtered = pool.filter(c => !exclude.includes(c));
		const src = filtered.length ? filtered : pool;
		return src[Math.floor(Math.random() * src.length)];
	};

	const pickExtraAffix = existing => {
		const cands = RANDOM_EXTRA_AFFIX_POOL.filter(k => !existing.includes(k));
		return cands.length ? cands[Math.floor(Math.random() * cands.length)] : null;
	};

	// ===== 1. 首领战（第一幕 1 首领 / 第二幕 2 首领同场 / 第三幕 2 首领同场） =====
	if (node.type === 'boss') {
		const actInfo = YYJL_ACTS[act] || YYJL_ACTS[1];
		const actPool = Array.isArray(actInfo.bossPool) && actInfo.bossPool.length ? actInfo.bossPool : [actInfo.bossId];
		const targetCount = Math.min(getActBossCount(act), actPool.length);

		let bossIds = [];
		if (Array.isArray(options?.overrideBossIds) && options.overrideBossIds.length) {
			bossIds = options.overrideBossIds.filter(id => Boolean(YYJL_BOSSES[id]));
		} else if (Array.isArray(node.bossIds) && node.bossIds.length) {
			bossIds = node.bossIds.filter(id => Boolean(YYJL_BOSSES[id]));
		} else if (Array.isArray(runState?.map?.actBossIds) && runState.map.actBossIds.length) {
			bossIds = runState.map.actBossIds.filter(id => Boolean(YYJL_BOSSES[id]));
		} else {
			const primaryId = node.bossId || runState?.map?.actBossId;
			const rolled = pickActBossIds(act, runState?.seed || 1);
			if (primaryId && YYJL_BOSSES[primaryId]) {
				bossIds = [primaryId, ...rolled.filter(id => id !== primaryId)];
			} else {
				bossIds = rolled;
			}
		}
		// 兼容旧存档：若数量不足本幕规定首领数，从本幕首领池补齐
		for (const candidateId of actPool) {
			if (bossIds.length >= targetCount) break;
			if (!bossIds.includes(candidateId) && YYJL_BOSSES[candidateId]) {
				bossIds.push(candidateId);
			}
		}
		bossIds = bossIds.slice(0, targetCount);
		if (!bossIds.length) {
			bossIds = [actInfo.bossId || 'yyjl_boss_frostwarden'];
		}

		const isMultiBoss = bossIds.length >= 2;
		const hpScalePenalty = bossIds.length >= 3 ? 2 : bossIds.length === 2 ? 1 : 0;
		const hujiaScalePenalty = isMultiBoss ? 1 : 0;
		const phase2Penalty = bossIds.length >= 3 ? 2 : bossIds.length === 2 ? 1 : 0;

		const enemies = [];
		const used = [runState.character];
		const bossDefs = [];

		for (const bId of bossIds) {
			const boss = YYJL_BOSSES[bId] || YYJL_BOSSES.yyjl_boss_frostwarden;
			bossDefs.push(boss);
			const bossChar =
				(boss.fallbackCharacters || []).find(c => pool.includes(c) && !used.includes(c)) ||
				pickChar(used);
			used.push(bossChar);

			const scaledMaxHp = Math.max(4, boss.baseHp - hpScalePenalty) + bossHpBonus;
			const scaledHujia =
				Math.max(1, (boss.baseHujia || 1) - hujiaScalePenalty) +
				(ascension >= 8 ? 1 : 0) +
				ironFoesBonus;
			const scaledPhase2Hp = boss.phase2Hp
				? Math.max(3, boss.phase2Hp - phase2Penalty) + (ascension >= 12 ? 1 : 0)
				: 0;

			enemies.push({
				charId: bossChar,
				avatarChar: boss.avatarChar || null,
				avatarImage: boss.avatarImage || null,
				displayName: boss.name,
				isBoss: true,
				bossId: boss.id,
				rankBadge: boss.rankBadge || null,
				maxHp: scaledMaxHp,
				hujia: scaledHujia,
				extraStartDraw,
				affixes: [...(boss.affixes || [])],
				extraSkills: [...(boss.extraSkills || [])],
				chargeSkill: boss.chargeSkill || null,
				chargeMax: boss.chargeSkill ? adjustChargeMax(boss.chargeMax || 3, ascension) : 0,
				twoPhase: Boolean(boss.twoPhase),
				phase2Hp: scaledPhase2Hp,
			});
		}

		// 第三幕首领战：从本场登场的其中一位首领随机抽取 2 项终幕专属强化词条（4 选 2；若已有噬牌则排除汲牌）
		if (act >= 3 && enemies.length > 0) {
			const buffedIdx = Math.floor(Math.random() * enemies.length);
			const targetEnemy = enemies[buffedIdx];
			const hasDevour = targetEnemy.affixes.includes('devour');
			const buffPool = shuffleInPlace([...ACT3_BOSS_ELITE_BUFF_POOL]);
			const pickedBuffs = buffPool
				.filter(id => !targetEnemy.affixes.includes(id) && !(hasDevour && id === 'act3_five_draw'))
				.slice(0, 2);
			targetEnemy.affixes.push(...pickedBuffs);
			targetEnemy.act3RandomBuffs = pickedBuffs;
		}

		const primaryBoss = bossDefs[0] || YYJL_BOSSES.yyjl_boss_frostwarden;
		const combinedNames = bossDefs.map(b => b.name).join(' / ');
		const waveSuffix =
			options?.waveTotal > 1 && options?.waveIndex
				? `（第 ${options.waveIndex}/${options.waveTotal} 战）`
				: '';
		const actTitle =
			act >= 3
				? `终幕首领 ×${bossDefs.length}${waveSuffix}`
				: act === 2
				? `第二幕首领 ×${bossDefs.length}`
				: primaryBoss.title;

		const weatherId = node.weatherId || (act >= 2 ? pickWeatherId(act) : null);
		return {
			title: `${actTitle} · ${combinedNames}`,
			encounterName: combinedNames,
			nodeType: 'boss',
			bossId: primaryBoss.id,
			bossIds,
			weatherId,
			bountyId: null,
			firstActorIndex: 1, // 首领战固定敌方首领先手
			enemies,
		};
	}

	// ===== 2. 精英战（9 套特色模板，支持专属机制技与同幕防重） =====
	if (node.type === 'elite') {
		const seenElites = Array.isArray(runState?.seenEliteIds) ? runState.seenEliteIds : [];
		const eligible = YYJL_ENCOUNTER_TEMPLATES.elite.filter(t => t.acts.includes(act));
		const freshEligible = eligible.filter(t => !seenElites.includes(t.id));
		const pickPool = freshEligible.length ? freshEligible : eligible;
		const tpl = pickPool[Math.floor(Math.random() * pickPool.length)] || YYJL_ENCOUNTER_TEMPLATES.elite[0];
		const used = [runState.character];
		const enemies = [];

		for (const slot of tpl.slots) {
			const hpFromAct = slot.fixedHpByAct?.[act];
			if (hpFromAct === 0) continue; // 该幕省略副怪
			const charId = pickChar(used);
			used.push(charId);
			const affixes = [...(slot.affixes || [])];
			// A9+ 第 2/3 幕或异象【群魔乱舞】：精英必定携带至少 2 条词条
			if (((ascension >= 9 && act >= 2) || hasEliteHorde) && affixes.length < 2) {
				const extra = pickExtraAffix(affixes);
				if (extra) affixes.push(extra);
			}
			// A19+：精英体力上限 +1
			const baseEliteHp = hpFromAct || (act === 1 ? 5 : 6);
			enemies.push({
				charId,
				displayName: null,
				roleTag: slot.role || '精英',
				isElite: true,
				rankBadge: slot.rankBadge || tpl.rankBadge || null,
				maxHp: baseEliteHp + (ascension >= 19 ? 1 : 0),
				hujia: (slot.hujia || 1) + eliteHujiaBonus + ironFoesBonus,
				extraStartDraw,
				affixes,
				extraSkills: [...(slot.extraSkills || [])],
				chargeSkill: slot.chargeSkill || null,
				chargeMax: slot.chargeSkill ? adjustChargeMax(slot.chargeMax || 3, ascension) : 0,
			});
		}

		const weatherId = node.weatherId || pickWeatherId(act);
		return {
			title: `精英遭遇 · ${tpl.name}`,
			encounterName: tpl.name,
			nodeType: 'elite',
			templateId: tpl.id,
			weatherId,
			bountyId: null,
			firstActorIndex: 1, // 精英战固定精英先手
			enemies,
		};
	}

	// ===== 3. 普通战斗（15 套差异化模板 + 同幕防重 + 随机座次 + 战局悬赏） =====
	const seenMonsters = Array.isArray(runState?.seenEncounterIds) ? runState.seenEncounterIds : [];
	const eligibleMonsters = YYJL_ENCOUNTER_TEMPLATES.monster.filter(
		t =>
			t.acts.includes(act) &&
			(t.minFloor == null || floor >= t.minFloor) &&
			(t.maxFloor == null || floor <= t.maxFloor)
	);
	const freshMonsters = eligibleMonsters.filter(t => !seenMonsters.includes(t.id));
	const monsterPool = freshMonsters.length ? freshMonsters : eligibleMonsters;
	const tpl =
		monsterPool.length > 0
			? monsterPool[Math.floor(Math.random() * monsterPool.length)]
			: YYJL_ENCOUNTER_TEMPLATES.monster[0];

	const used = [runState.character];
	const enemies = [];
	tpl.slots.forEach((slot, idx) => {
		const charId = pickChar(used);
		used.push(charId);
		const nativeHp = getNativeMaxHp(charId, lib, 4);
		const maxHp = clamp(nativeHp + (slot.hpDelta || 0), slot.minHp || 2, slot.maxHp || 5);
		const baseHujia = slot.hujia || 0;
		const ascHujia = ascension >= 3 && act >= 2 && idx === 0 ? 1 : 0;

		const affixes = [...(slot.affixes || [])];
		// 普通战斗所有敌人都携带蓄能技，但蓄能层数 +1（触发门槛比精英/首领更高）
		let chargeSkill = slot.chargeSkill || null;
		let chargeMax = 0;
		if (chargeSkill) {
			chargeMax = adjustChargeMax(slot.chargeMax || 3, ascension) + 1;
		} else {
			chargeSkill = chargeKeys[Math.floor(Math.random() * chargeKeys.length)];
			chargeMax = adjustChargeMax(3, ascension) + 1;
		}

		enemies.push({
			charId,
			displayName: null,
			roleTag: slot.role || '敌军',
			isElite: false,
			maxHp,
			hujia: baseHujia + ascHujia + ironFoesBonus,
			extraStartDraw: 0,
			affixes,
			extraSkills: [...(slot.extraSkills || [])],
			chargeSkill,
			chargeMax,
		});
	});

	// 普通战斗（除第 1 幕第 1 层热身战外）：随机打乱敌人座次顺序，并从全体参战者中随机决定 1 号位先手
	const isWarmupFloor = act === 1 && floor <= 1;
	if (!isWarmupFloor && enemies.length > 1) {
		shuffleInPlace(enemies);
	}
	const totalParticipants = 1 + enemies.length;
	const firstActorIndex = isWarmupFloor ? 0 : Math.floor(Math.random() * totalParticipants);
	const bountyId = rollBattleBountyId(runState, node);

	const weatherId =
		node.weatherId || (ascension >= 17 && act >= 2 ? pickWeatherId(act) : null);

	return {
		title: `${tpl.name} · 第 ${floor} 层`,
		encounterName: tpl.name,
		nodeType: 'monster',
		templateId: tpl.id,
		weatherId,
		bountyId,
		firstActorIndex,
		enemies,
	};
}
