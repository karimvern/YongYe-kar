/**
 * 《永夜将临》v2 远征存档（RunState）与局外档案（MetaProfile）状态管理
 * 回归无名杀原生血量与默认牌堆，构筑数据围绕「命途核心技 / 额外技能槽 / 常驻强化词条 / 开局装备 / 遗物 / 战备道具」运转
 */

import { YYJL_PATHS } from '../data/paths.js';
import { YYJL_RELICS, migrateLegacyRelicId, applyBloodCrownMaxHpPenalty } from '../data/relics.js';
import { YYJL_CUSTOM_SKILLS, YYJL_BOONS, YYJL_START_EQUIPS, getZhanfaDisplayInfo } from '../data/boons.js';
import { rollRandomSupply } from '../data/supplies.js';
import { SINGLE_PULL_COST, CHARACTER_BOUNTY_TIERS } from '../data/gachaConfig.js';
import { YYJL_ACHIEVEMENTS, evaluateAndUnlockAchievements } from '../data/achievements.js';
import { grantBonusDiamonds, loadGachaProfile } from './gachaState.js';
import { calculateTrialScore } from './trialEngine.js';
import { generateActMap } from './mapGenerator.js';

export const SAVE_RUN_KEY = 'yyjl_save_run_v2';
export const LEGACY_SAVE_RUN_KEY = 'yyjl_save_run_v1';
export const META_PROFILE_KEY = 'yyjl_meta_profile_v1';

export const GACHA_SAVE_RUN_KEY = 'yyjl_gacha_save_run_v2';
export const GACHA_META_PROFILE_KEY = 'yyjl_gacha_meta_profile_v1';
export const GACHA_MODE_CONFIG_KEY = 'extension_永夜之境_yyjl_gacha_mode';
export const SELECTED_ASCENSION_KEY = 'yyjl_selected_ascension_v1';
export const GACHA_SELECTED_ASCENSION_KEY = 'yyjl_gacha_selected_ascension_v1';

/**
 * 进阶等级实际生效的机制变化节点（严格对应战斗/地图/跨幕真实逻辑，随等级累加生效）
 */
export const YYJL_ASCENSION_EFFECTS = [
	{ level: 1, label: 'A1', desc: '地图精英节点刷新率提升（14% → 18%）' },
	{ level: 2, label: 'A2', desc: '精英敌人开局额外获得 +1 点护甲' },
	{ level: 3, label: 'A3', desc: '第 2/3 幕普通战斗首名敌人开局获得 +1 点护甲' },
	{ level: 4, label: 'A4', desc: '首领体力上限 +1' },
	{ level: 5, label: 'A5', desc: '跨幕休整不再回满体力，改为恢复已损体力的 75%（至少 +1）' },
	{ level: 6, label: 'A6', desc: '【永夜侵蚀】每场战斗开局，玩家手牌统一加入 1 张不可弃置的【蚀影】' },
	{ level: 7, label: 'A7', desc: '精英与首领开局额外摸 1 张牌' },
	{ level: 8, label: 'A8', desc: '首领开局额外获得 +1 点护甲' },
	{ level: 9, label: 'A9', desc: '第 2/3 幕精英敌人必定携带至少 2 条词条' },
	{ level: 10, label: 'A10', desc: '击败首领后取消默认回血；首领随从体力上限 +1' },
	{ level: 11, label: 'A11', desc: '精英与首领的蓄能技满能回合 -1（最低为 2 轮）' },
	{ level: 12, label: 'A12', desc: '首领体力上限再 +1（累计 +2），双阶段首领二阶段复活体力 +1' },
	{ level: 13, label: 'A13', desc: '战后掉落金币减少 15%' },
	{ level: 14, label: 'A14', desc: '永夜商铺所有商品与服务价格上浮 15%' },
	{ level: 15, label: 'A15', desc: '篝火休整回复体力由 2 点降至 1 点' },
	{ level: 16, label: 'A16', desc: '精英与首领战开局，随机临时废除玩家 1 个装备栏（仅本战生效）' },
	{ level: 17, label: 'A17', desc: '第 2/3 幕所有普通战斗必定触发战场天象' },
	{ level: 18, label: 'A18', desc: '敌方「噬牌」与首领用牌反制触发阈值 -1（5 张 → 4 张）' },
	{ level: 19, label: 'A19', desc: '精英敌人体力上限 +1' },
	{ level: 20, label: 'A20', desc: '【永夜终临】开局【蚀影】再 +1（累计 2 张），终幕首领二阶段蓄能强化；第三幕首领战变为两场连续战斗（击破首批首领后紧接着迎战剩余首领）' },
];

/**
 * 生成指定进阶等级的简要文字说明（供悬停提示/原生 title 复用）
 */
export function getAscensionEffectsSummary(level) {
	const lv = Math.max(0, Math.min(20, Math.floor(Number(level) || 0)));
	if (lv === 0) return '进阶 A0（标准）：无额外敌方强化，跨幕休整回满体力，击败首领默认回复 1 点体力。';
	const active = YYJL_ASCENSION_EFFECTS.filter(item => item.level <= lv);
	if (!active.length) return `进阶 A${lv}`;
	return `进阶 A${lv} 生效变化（累加）：\n` + active.map(item => `· ${item.label}：${item.desc}`).join('\n');
}

/**
 * 读取上次记忆的进阶难度选择（按普通模式 / 抽卡模式隔离，并自动钳制在 [0, maxAsc]）
 */
export function loadSelectedAscension(lib, gachaMode = undefined, maxAsc = 20) {
	const cap = Math.max(0, Math.min(20, Math.floor(Number(maxAsc) || 0)));
	if (cap <= 0) return 0;
	const useGacha = resolveGachaFlag(lib, gachaMode);
	const key = useGacha ? GACHA_SELECTED_ASCENSION_KEY : SELECTED_ASCENSION_KEY;
	let raw = lib?.config?.[key];
	if (raw === undefined || raw === null || raw === '') {
		try {
			raw = localStorage.getItem(key);
		} catch {}
	}
	const parsed = Number(raw);
	if (!Number.isFinite(parsed)) return 0;
	return Math.max(0, Math.min(cap, Math.floor(parsed)));
}

/**
 * 持久化当前选中的进阶难度（按普通模式 / 抽卡模式隔离）
 */
export function saveSelectedAscension(lib, game, ascension, gachaMode = undefined) {
	const useGacha = resolveGachaFlag(lib, gachaMode);
	const key = useGacha ? GACHA_SELECTED_ASCENSION_KEY : SELECTED_ASCENSION_KEY;
	const val = Math.max(0, Math.min(20, Math.floor(Number(ascension) || 0)));
	if (lib?.config) lib.config[key] = val;
	try {
		game?.saveConfig?.(key, val);
	} catch {}
	try {
		localStorage.setItem(key, String(val));
	} catch {}
	return val;
}

/**
 * 判断当前配置是否开启了《永夜将临》抽卡模式
 */
export function isGachaModeEnabled(lib) {
	return Boolean(lib?.config?.[GACHA_MODE_CONFIG_KEY]);
}

function resolveGachaFlag(lib, gachaMode, runState = null) {
	if (typeof gachaMode === 'boolean') return gachaMode;
	if (runState && typeof runState.gachaMode === 'boolean') return runState.gachaMode;
	return isGachaModeEnabled(lib);
}

/**
 * 统一解析武将原生体力与上限（兼容数组、对象与 "3/4" 字符串格式）
 */
export function parseCharacterNativeHp(charId, lib = null, get = null) {
	const charInfo = lib?.character?.[charId];
	let parsedHp;
	let parsedMaxHp;
	if (charInfo && !Array.isArray(charInfo) && typeof charInfo.maxHp === 'number') {
		parsedMaxHp = charInfo.maxHp;
		parsedHp = typeof charInfo.hp === 'number' ? charInfo.hp : charInfo.maxHp;
	} else {
		const rawHp = Array.isArray(charInfo)
			? charInfo[2]
			: charInfo?.[2] ?? charInfo?.maxHp ?? charInfo?.hp;
		parsedMaxHp =
			typeof get?.infoMaxHp === 'function'
				? get.infoMaxHp(rawHp)
				: typeof rawHp === 'string' && rawHp.includes('/')
					? Number(rawHp.split('/')[1])
					: Number(rawHp);
		parsedHp =
			typeof get?.infoHp === 'function'
				? get.infoHp(rawHp)
				: typeof rawHp === 'string' && rawHp.includes('/')
					? Number(rawHp.split('/')[0])
					: Number(rawHp);
	}
	const maxHp = Number.isFinite(parsedMaxHp) && parsedMaxHp > 0 ? Math.round(parsedMaxHp) : 4;
	const hp = Number.isFinite(parsedHp) && parsedHp > 0 ? Math.min(maxHp, Math.round(parsedHp)) : maxHp;
	return { hp, maxHp };
}

/**
 * 创建一局全新的远征状态（原生血量，绝不倍率膨胀 maxHp）
 */
export function createNewRunState({
	character,
	pathId,
	baseHp = null,
	baseMaxHp = 4,
	startShield = 1,
	ascension = 0,
	seed = Date.now(),
	gachaMode = false,
	anomalies = [],
	trialMeta = null,
	initialBackup = null,
}) {
	const path = YYJL_PATHS[pathId] || YYJL_PATHS.blade;
	const anomalyList = Array.isArray(anomalies) ? Array.from(new Set(anomalies.filter(Boolean))) : [];
	const hasBloodPact = anomalyList.includes('anom_blood_pact');
	const rawMaxHp = Math.max(1, Math.round(Number(baseMaxHp) || 4));
	const nativeMaxHp = hasBloodPact ? Math.max(2, rawMaxHp - 1) : rawMaxHp;
	const parsedStartHp = baseHp === null || baseHp === undefined ? nativeMaxHp : Math.round(Number(baseHp));
	const nativeHp =
		Number.isFinite(parsedStartHp) && parsedStartHp > 0
			? Math.min(nativeMaxHp, parsedStartHp)
			: nativeMaxHp;
	const baseHujia = Math.max(0, Math.min(6, (Number(startShield) || 0) + (path.bonusBaseHujia || 0)));
	const map = generateActMap(1, seed, ascension, anomalyList);

	const squad = [
		{
			charId: character,
			hp: nativeHp,
			maxHp: nativeMaxHp,
			alive: true,
			participated: true,
		},
	];
	let pendingRecruit = !anomalyList.includes('anom_lone_wolf');
	let isSoloRun = false;

	if (initialBackup?.charId && initialBackup.charId !== character && !anomalyList.includes('anom_lone_wolf')) {
		const bMaxRaw = Math.max(1, Math.round(Number(initialBackup.maxHp || initialBackup.baseMaxHp) || 4));
		const bMax = hasBloodPact ? Math.max(2, bMaxRaw - 1) : bMaxRaw;
		const bHpRaw = initialBackup.hp ?? initialBackup.baseHp ?? bMax;
		const bHp = Math.max(1, Math.min(bMax, Math.round(Number(bHpRaw) || bMax)));
		squad.push({
			charId: initialBackup.charId,
			hp: bHp,
			maxHp: bMax,
			alive: true,
			participated: false,
		});
		pendingRecruit = false;
	}

	const runState = {
		version: 2,
		gachaMode: Boolean(gachaMode),
		seed,
		startedAt: Date.now(),
		character,
		pathId: path.id,
		pathCoreSkill: path.coreSkill,
		pathSkillLevel: 2,
		ascension,
		anomalies: anomalyList,
		trialMeta: trialMeta ? JSON.parse(JSON.stringify(trialMeta)) : null,
		act: 1,
		floor: 0,
		maxHp: nativeMaxHp,
		hp: nativeHp,
		squad,
		activeSquadIndex: 0,
		isSoloRun,
		pendingRecruit,
		recruitCache: null,
		baseHujia,
		nextBattleHujia: 0,
		cursedEquipSlots: [], // 远征级废除装备栏（如 ['equip1']），可在篝火净化
		startShadowCount: 0, // 事件等来源施加的远征级开局【蚀影】数量，可在篝火净化
		nextBattleShadowCount: 0, // 仅下场战斗生效的额外【蚀影】数量
		seenEventIds: [], // 本局已触发的未知事件 ID，避免短时间重复
		seenEncounterIds: [], // 本幕已遭遇的普通战模板 ID，跨幕重置防连重
		seenEliteIds: [], // 本幕已遭遇的精英战模板 ID，跨幕重置防连重
		defeatedBossIds: [], // 本局击败过的首领 ID
		encounteredWeatherIds: [], // 本局经历过的天象 ID
		gold: 99,
		maxSkills: 4,
		skills: [], // [{ id, level, isCustom }]
		zhanfas: [], // yyzf_* ID 列表
		boons: {}, // { boonId: stacks }
		startEquips: {}, // { equip1: 'qinggang', ... }
		relics: [path.starterRelic],
		relicCounters: {},
		potions: [], // supplyId[]
		maxPotions: 3,
		map,
		currentNodeId: null,
		visitedNodeIds: [],
		nodeCache: {},
		blessingCache: {},
		pendingBlessing: true,
		gachaRewardedActs: [],
		stats: {
			battlesWon: 0,
			elitesWon: 0,
			bossesWon: 0,
			skillsAcquired: 0,
			skillsUpgraded: 0,
			zhanfasAcquired: 0,
			zhanfasUpgraded: 0,
			boonsAcquired: 0,
			suppliesUsed: 0,
			damageDealt: 0,
			breaksTriggered: 0,
			shadowsPurged: 0,
			relaysTriggered: 0,
			armorDamageDealt: 0,
			shopPurchases: 0,
			lowHpBossWin: false,
			shadowBossWin: false,
			emptyEquipBossWin: false,
			relayWin: false,
			gachaDiamondsEarned: 0,
			gachaPullsEarned: 0,
		},
	};

	if (anomalyList.includes('anom_lone_wolf')) {
		chooseSoloExpedition(runState);
	}
	if (anomalyList.includes('anom_draft_blessing')) {
		runState.gold += 150;
		for (let i = 0; i < 2; i++) {
			const owned = new Set(runState.relics);
			const pool = Object.values(YYJL_RELICS).filter(
				r => !owned.has(r.id) && ['common', 'uncommon', 'rare'].includes(r.rarity)
			);
			if (pool.length) {
				const pick = pool[Math.floor(Math.random() * pool.length)];
				grantRelicToRun(runState, pick.id);
			}
		}
	}

	return runState;
}

/**
 * 规范化远征小队结构（确保旧存档与新状态均具备 1~2 人 squad 并与 character/hp/maxHp 同步）
 */
export function ensureSquadNormalized(runState) {
	if (!runState) return [];
	if (!Array.isArray(runState.squad) || !runState.squad.length) {
		runState.squad = [
			{
				charId: runState.character,
				hp: Math.max(0, Number(runState.hp) || 1),
				maxHp: Math.max(1, Number(runState.maxHp) || 4),
				alive: (Number(runState.hp) || 0) > 0,
				participated: true,
			},
		];
		runState.activeSquadIndex = 0;
	}
	const idx = Math.max(0, Math.min(runState.squad.length - 1, Number(runState.activeSquadIndex) || 0));
	runState.activeSquadIndex = idx;
	const active = runState.squad[idx];
	if (active) {
		active.charId = active.charId || runState.character;
		active.maxHp = Math.max(1, Number(active.maxHp || runState.maxHp) || 4);
		active.hp = Math.max(0, Math.min(active.maxHp, Number(runState.hp ?? active.hp) || 0));
		active.alive = active.hp > 0;
		active.participated = true;
		runState.character = active.charId;
		runState.hp = active.hp;
		runState.maxHp = active.maxHp;
	}
	return runState.squad;
}

/**
 * 将当前 runState.hp / maxHp 同步回写到当前出战小队成员
 */
export function syncActiveSquadMember(runState) {
	if (!runState) return null;
	ensureSquadNormalized(runState);
	const active = runState.squad[runState.activeSquadIndex];
	if (!active) return null;
	active.maxHp = Math.max(1, Number(runState.maxHp) || active.maxHp || 4);
	active.hp = Math.max(0, Math.min(active.maxHp, Number(runState.hp) || 0));
	active.alive = active.hp > 0;
	active.participated = true;
	return active;
}

/**
 * 招募 1 名替补入队（全队最多 1 主将 + 1 替补）
 */
export function addSquadBackupMember(runState, { charId, baseHp = null, baseMaxHp = 4 } = {}) {
	if (!runState || !charId) return { ok: false, reason: 'invalid' };
	ensureSquadNormalized(runState);
	if (runState.squad.length >= 2) return { ok: false, reason: 'squad_full' };
	if (runState.squad.some(m => m.charId === charId)) return { ok: false, reason: 'duplicate' };
	const hasBloodPact = Array.isArray(runState.anomalies) && runState.anomalies.includes('anom_blood_pact');
	const hasBloodCrown = Array.isArray(runState.relics) && runState.relics.includes('yyjl_relic_blood_crown');
	const rawMax = Math.max(1, Math.round(Number(baseMaxHp) || 4));
	const maxHp = Math.max(1, (hasBloodPact ? Math.max(2, rawMax - 1) : rawMax) - (hasBloodCrown ? 1 : 0));
	const parsedHp = baseHp === null || baseHp === undefined ? maxHp : Math.round(Number(baseHp));
	const hp = Number.isFinite(parsedHp) && parsedHp > 0 ? Math.min(maxHp, parsedHp) : maxHp;
	const member = {
		charId,
		hp,
		maxHp,
		alive: true,
		participated: false,
	};
	runState.squad.push(member);
	runState.isSoloRun = false;
	runState.pendingRecruit = false;
	return { ok: true, member };
}

/**
 * 放弃替补征召，开启「孤勇独行」分支（战后金币 +20%，并立即获赠 1 件随机战备道具）
 */
export function chooseSoloExpedition(runState) {
	if (!runState) return { ok: false, supply: null, bonusGold: 0 };
	ensureSquadNormalized(runState);
	runState.isSoloRun = true;
	runState.pendingRecruit = false;
	const supply = rollRandomSupply(['common', 'uncommon']);
	let grantedSupply = null;
	let bonusGold = 0;
	if (supply && addSupplyToRun(runState, supply.id)) {
		grantedSupply = supply;
	} else {
		runState.gold = (Number(runState.gold) || 0) + 30;
		bonusGold = 30;
	}
	return { ok: true, supply: grantedSupply, bonusGold };
}

/**
 * 战前换将：在地图界面将存活替补切换为当前出战主将（共享全部远征构筑）
 */
export function switchActiveSquadMember(runState, targetIdx) {
	if (!runState) return { ok: false, reason: 'invalid' };
	ensureSquadNormalized(runState);
	if (targetIdx === runState.activeSquadIndex) return { ok: false, reason: 'same' };
	const target = runState.squad[targetIdx];
	if (!target) return { ok: false, reason: 'not_found' };
	if (!target.alive || target.hp <= 0) return { ok: false, reason: 'dead' };
	syncActiveSquadMember(runState);
	runState.activeSquadIndex = targetIdx;
	target.participated = true;
	runState.character = target.charId;
	runState.hp = target.hp;
	runState.maxHp = target.maxHp;
	return { ok: true, active: target };
}

/**
 * 返回当前可触发濒死接力的存活替补索引（无可用替补返回 -1）
 */
export function getFallbackAliveSquadIndex(runState) {
	if (!runState || !Array.isArray(runState.squad) || runState.squad.length < 2) return -1;
	for (let i = 0; i < runState.squad.length; i++) {
		if (i === runState.activeSquadIndex) continue;
		const m = runState.squad[i];
		if (m && m.alive && m.hp > 0) return i;
	}
	return -1;
}

/**
 * 战斗内「换阵」：将当前出战成员与指定存活替补互换
 * 原成员保留其战斗内当前体力回后台待命（不力竭），替补保留其自身当前体力登场
 */
export function swapActiveSquadMemberInBattle(runState, targetIdx, { outgoingHp, outgoingMaxHp } = {}) {
	if (!runState) return { ok: false, reason: 'invalid' };
	ensureSquadNormalized(runState);
	const oldIdx = runState.activeSquadIndex || 0;
	if (targetIdx === oldIdx) return { ok: false, reason: 'same' };
	const target = runState.squad[targetIdx];
	if (!target) return { ok: false, reason: 'not_found' };
	if (!target.alive || target.hp <= 0) return { ok: false, reason: 'dead' };

	// 原成员：以战斗内当前体力 / 上限回写，回后台待命
	const outgoing = runState.squad[oldIdx];
	if (outgoing) {
		const maxHp = Math.max(1, Number(outgoingMaxHp) || Number(outgoing.maxHp) || 4);
		const hp = Math.max(1, Math.min(maxHp, Number(outgoingHp) || 1));
		outgoing.maxHp = maxHp;
		outgoing.hp = hp;
		outgoing.alive = true;
		outgoing.participated = true;
	}

	// 替补：保留其当前体力登场
	runState.activeSquadIndex = targetIdx;
	target.participated = true;
	runState.character = target.charId;
	runState.maxHp = Math.max(1, Number(target.maxHp) || 4);
	runState.hp = Math.max(1, Math.min(runState.maxHp, Number(target.hp) || 1));
	target.hp = runState.hp;
	return { ok: true, active: target, outgoing, outgoingIdx: oldIdx };
}

/**
 * 篝火「星火复苏」或跨幕复活指定力竭队员
 */
export function reviveSquadMember(runState, targetIdx, hpRatio = 0.5) {
	if (!runState) return { ok: false, reason: 'invalid' };
	ensureSquadNormalized(runState);
	const member = runState.squad[targetIdx];
	if (!member) return { ok: false, reason: 'not_found' };
	if (member.alive && member.hp > 0) return { ok: false, reason: 'already_alive' };
	const restoredHp = Math.max(1, Math.min(member.maxHp, Math.ceil(member.maxHp * hpRatio)));
	member.alive = true;
	member.hp = restoredHp;
	if (targetIdx === runState.activeSquadIndex) {
		runState.hp = restoredHp;
	}
	return { ok: true, member, restoredHp };
}

/**
 * 获取当前已装配的所有额外技能 ID（含命途核心技）
 */
export function getOwnedSkillIds(runState) {
	const list = [];
	if (runState?.pathCoreSkill) list.push(runState.pathCoreSkill);
	for (const s of runState?.skills || []) {
		if (s?.id && !list.includes(s.id)) list.push(s.id);
	}
	return list;
}

/**
 * 读取指定技能在当前远征中的等级（永夜原创战技初始即满级 2，经典技能为 1）
 */
export function getSkillLevelInRun(runState, skillId) {
	if (!runState || !skillId) return 1;
	if (YYJL_CUSTOM_SKILLS[skillId]) return 2;
	if (runState.pathCoreSkill === skillId) return 2;
	const entry = (runState.skills || []).find(s => s.id === skillId);
	return entry?.level || 1;
}

/**
 * 兼容旧接口：永夜战技已取消升级（初始满级），始终返回空数组
 */
export function getUpgradableCustomSkills() {
	return [];
}

/**
 * 获取当前已拥有的全部永夜战法 ID 列表
 */
export function getOwnedZhanfaIds(runState) {
	return Array.isArray(runState?.zhanfas) ? [...runState.zhanfas] : [];
}

/**
 * 向远征构筑中添加 1 项永夜战法：
 * - 若已拥有同系列低阶战法，自动原地升阶替换
 * - 若已拥有同系列同阶其他战法（如《永夜将临》中的「拂衣去」系列），单局最多持有 1 项，领取新项会原地替换旧项
 * - 若已拥有同系列更高阶战法则判重
 */
export function addZhanfaToRun(runState, zhanfaId, lib = null) {
	if (!runState || !zhanfaId) return { ok: false, reason: 'invalid' };
	runState.zhanfas = Array.isArray(runState.zhanfas) ? runState.zhanfas : [];
	const mgr = lib?.yyZhanfa || globalThis?.lib?.yyZhanfa;
	const incomingRec = mgr?.get(zhanfaId);
	const targetId = incomingRec?.id || zhanfaId;
	if (runState.zhanfas.includes(targetId)) {
		return { ok: false, reason: 'duplicate' };
	}
	if (incomingRec?.yyjlBan) {
		return { ok: false, reason: 'yyjl_banned' };
	}
	const incomingFamily = mgr?.getFamily
		? mgr.getFamily(targetId, true)
		: incomingRec?.yyjlFamily || incomingRec?.family || null;
	if (incomingRec && incomingFamily) {
		const incomingTier = incomingRec.tier || 1;
		const matchedIndices = [];
		for (let i = 0; i < runState.zhanfas.length; i++) {
			const ownedId = runState.zhanfas[i];
			const ownedRec = mgr.get(ownedId);
			const ownedFamily = mgr?.getFamily
				? mgr.getFamily(ownedId, true)
				: ownedRec?.yyjlFamily || ownedRec?.family || null;
			if (!ownedRec || ownedFamily !== incomingFamily) continue;
			matchedIndices.push({ index: i, id: ownedId, tier: ownedRec.tier || 1 });
		}
		if (matchedIndices.length) {
			const maxOwnedTier = matchedIndices.reduce((m, x) => Math.max(m, x.tier), 0);
			if (maxOwnedTier > incomingTier) {
				return { ok: false, reason: 'already_higher_or_equal' };
			}
			const primary = matchedIndices[0];
			runState.zhanfas[primary.index] = targetId;
			for (let j = matchedIndices.length - 1; j >= 1; j--) {
				runState.zhanfas.splice(matchedIndices[j].index, 1);
			}
			if (incomingTier > maxOwnedTier) {
				if (runState.stats) {
					runState.stats.zhanfasUpgraded = (runState.stats.zhanfasUpgraded || 0) + 1;
				}
				return { ok: true, upgradedFrom: primary.id, replacedFrom: primary.id, id: targetId };
			}
			if (runState.stats) {
				runState.stats.zhanfasAcquired = (runState.stats.zhanfasAcquired || 0) + 1;
			}
			return { ok: true, replacedFrom: primary.id, id: targetId };
		}
	}
	runState.zhanfas.push(targetId);
	if (runState.stats) {
		runState.stats.zhanfasAcquired = (runState.stats.zhanfasAcquired || 0) + 1;
	}
	return { ok: true, id: targetId };
}

/**
 * 列出当前远征中所有可升阶的已拥有永夜战法及其下一阶详情
 */
export function getUpgradableZhanfas(runState, lib = null) {
	if (!runState || !Array.isArray(runState.zhanfas) || !runState.zhanfas.length) return [];
	const mgr = lib?.yyZhanfa || globalThis?.lib?.yyZhanfa;
	if (!mgr) return [];
	const ownedSet = new Set(runState.zhanfas);
	const list = [];
	for (const id of runState.zhanfas) {
		if (mgr.isYyjlBanned?.(id)) continue;
		const nextId = mgr.getUpgradeTarget(id);
		if (!nextId || ownedSet.has(nextId) || mgr.isYyjlBanned?.(nextId)) continue;
		list.push({
			id,
			nextId,
			current: getZhanfaDisplayInfo(id, lib),
			next: getZhanfaDisplayInfo(nextId, lib),
		});
	}
	return list;
}

/**
 * 将指定已拥有永夜战法原地升阶为下一阶
 */
export function upgradeZhanfaInRun(runState, oldId, lib = null) {
	if (!runState || !oldId || !Array.isArray(runState.zhanfas)) return { ok: false, reason: 'invalid' };
	const idx = runState.zhanfas.indexOf(oldId);
	if (idx === -1) return { ok: false, reason: 'not_owned' };
	const mgr = lib?.yyZhanfa || globalThis?.lib?.yyZhanfa;
	if (mgr?.isYyjlBanned?.(oldId)) return { ok: false, reason: 'yyjl_banned' };
	const nextId = mgr?.getUpgradeTarget(oldId);
	if (!nextId) return { ok: false, reason: 'not_upgradable' };
	if (mgr?.isYyjlBanned?.(nextId)) return { ok: false, reason: 'yyjl_banned' };
	const oldInfo = getZhanfaDisplayInfo(oldId, lib);
	const nextInfo = getZhanfaDisplayInfo(nextId, lib);
	if (runState.zhanfas.includes(nextId)) {
		runState.zhanfas.splice(idx, 1);
	} else {
		runState.zhanfas[idx] = nextId;
	}
	if (runState.stats) {
		runState.stats.zhanfasUpgraded = (runState.stats.zhanfasUpgraded || 0) + 1;
	}
	return {
		ok: true,
		oldId,
		newId: nextId,
		oldName: oldInfo.name,
		newName: nextInfo.name,
	};
}

/**
 * 自动升阶首个可升阶的永夜战法（返回升阶结果对象，无可升阶项返回 null）
 */
export function upgradeAnyZhanfaInRun(runState, lib = null) {
	const list = getUpgradableZhanfas(runState, lib);
	if (!list.length) return null;
	const res = upgradeZhanfaInRun(runState, list[0].id, lib);
	return res.ok ? res : null;
}

/**
 * 装配一个新技能（若槽位未满且未重复；永夜原创战技初始即为满级）
 */
export function addSkillToRun(runState, skillId) {
	if (!runState || !skillId) return { ok: false, reason: 'invalid' };
	if (getOwnedSkillIds(runState).includes(skillId)) {
		return { ok: false, reason: 'duplicate' };
	}
	if ((runState.skills || []).length >= (runState.maxSkills || 4)) {
		return { ok: false, reason: 'skill_slots_full' };
	}
	const isCustom = Boolean(YYJL_CUSTOM_SKILLS[skillId]);
	runState.skills.push({
		id: skillId,
		level: isCustom ? 2 : 1,
		isCustom,
	});
	runState.stats.skillsAcquired = (runState.stats.skillsAcquired || 0) + 1;
	return { ok: true };
}

/**
 * 满槽时用新技能替换指定旧技能
 */
export function replaceSkillInRun(runState, oldSkillId, newSkillId) {
	if (!runState || !oldSkillId || !newSkillId) return false;
	const idx = (runState.skills || []).findIndex(s => s.id === oldSkillId);
	if (idx === -1) return false;
	const isCustom = Boolean(YYJL_CUSTOM_SKILLS[newSkillId]);
	runState.skills[idx] = {
		id: newSkillId,
		level: isCustom ? 2 : 1,
		isCustom,
	};
	runState.stats.skillsAcquired = (runState.stats.skillsAcquired || 0) + 1;
	return true;
}

/**
 * 遗忘一个已装配的额外技能（命途核心技不可遗忘）
 */
export function removeSkillFromRun(runState, skillId) {
	if (!runState || !skillId) return false;
	const idx = (runState.skills || []).findIndex(s => s.id === skillId);
	if (idx === -1) return false;
	runState.skills.splice(idx, 1);
	return true;
}

/**
 * 精炼升级指定永夜原创战技（Lv1 -> Lv2）
 */
export function upgradeSkillInRun(runState, skillId) {
	if (!runState || !skillId || !YYJL_CUSTOM_SKILLS[skillId]) return false;
	if (runState.pathCoreSkill === skillId) {
		if ((runState.pathSkillLevel || 1) >= 2) return false;
		runState.pathSkillLevel = 2;
		runState.stats.skillsUpgraded = (runState.stats.skillsUpgraded || 0) + 1;
		return true;
	}
	const entry = (runState.skills || []).find(s => s.id === skillId);
	if (!entry || (entry.level || 1) >= 2) return false;
	entry.level = 2;
	runState.stats.skillsUpgraded = (runState.stats.skillsUpgraded || 0) + 1;
	return true;
}

/**
 * 自动精炼首个未满级的永夜原创战技，返回其名称（若全部满级则返回 null）
 */
export function upgradeAnyCustomSkillInRun(runState) {
	const list = getUpgradableCustomSkills(runState);
	if (!list.length) return null;
	const target = list[0];
	if (upgradeSkillInRun(runState, target.id)) {
		return YYJL_CUSTOM_SKILLS[target.id]?.name || target.id;
	}
	return null;
}

/**
 * 远征级侵蚀管理：废除装备栏与持久【蚀影】诅咒（支持篝火净化）
 */
export function addCursedEquipSlot(runState, slot) {
	if (!runState || !slot) return false;
	runState.cursedEquipSlots = Array.isArray(runState.cursedEquipSlots) ? runState.cursedEquipSlots : [];
	if (runState.cursedEquipSlots.includes(slot)) return false;
	runState.cursedEquipSlots.push(slot);
	return true;
}

export function cleanseCursedEquipSlot(runState, slot = null) {
	if (!runState || !Array.isArray(runState.cursedEquipSlots) || !runState.cursedEquipSlots.length) {
		return null;
	}
	if (slot) {
		const idx = runState.cursedEquipSlots.indexOf(slot);
		if (idx === -1) return null;
		return runState.cursedEquipSlots.splice(idx, 1)[0];
	}
	return runState.cursedEquipSlots.shift();
}

export function addRunShadowCurse(runState, count = 1) {
	if (!runState || count <= 0) return 0;
	runState.startShadowCount = Math.min(4, (Number(runState.startShadowCount) || 0) + count);
	return runState.startShadowCount;
}

export function cleanseRunShadowCurse(runState, count = 1) {
	if (!runState || count <= 0) return 0;
	const cur = Number(runState.startShadowCount) || 0;
	if (cur <= 0) return 0;
	const removed = Math.min(cur, count);
	runState.startShadowCount = cur - removed;
	return removed;
}

/**
 * 统一计算永夜商铺价格倍率（综合 A14 涨价、荒年行商异象、永夜商会契 75 折、孤注骰盅 5 折）
 */
export function getShopPriceMultiplier(runState) {
	let mult = 1;
	if ((runState?.ascension || 0) >= 14) mult *= 1.15;
	if ((runState?.anomalies || []).includes('anom_famine_market')) mult *= 1.35;
	if (runState?.relics?.includes('yyjl_relic_merchant_vip')) mult *= 0.5;
	if (runState?.relics?.includes('yyjl_relic_gambler_dice')) mult *= 0.5;
	return mult;
}

/**
 * 叠加一项常驻强化词条
 */
export function applyBoonToRun(runState, boonId) {
	const def = YYJL_BOONS[boonId];
	if (!runState || !def) return false;
	runState.boons = runState.boons || {};
	const cur = runState.boons[boonId] || 0;
	if (cur >= (def.maxStacks || 1)) return false;
	runState.boons[boonId] = cur + 1;
	if (boonId === 'boon_base_hujia') {
		runState.baseHujia = Math.min(6, (runState.baseHujia || 0) + 1);
	}
	runState.stats.boonsAcquired = (runState.stats.boonsAcquired || 0) + 1;
	return true;
}

/**
 * 签订开局装备契约（同装备槽自动替换）
 */
export function applyStartEquipToRun(runState, equipId) {
	const eq = YYJL_START_EQUIPS[equipId];
	if (!runState || !eq) return false;
	runState.startEquips = runState.startEquips || {};
	runState.startEquips[eq.slot] = eq.cardName;
	runState.stats.boonsAcquired = (runState.stats.boonsAcquired || 0) + 1;
	return true;
}

/**
 * 统一应用一条战后/商店/事件奖励 offer（{ kind: 'skill' | 'zhanfa' | 'boon' | 'equip', id }）
 */
export function applyOfferToRun(runState, offer, lib = null) {
	if (!runState || !offer) return { applied: false, reason: 'invalid' };
	if (offer.kind === 'zhanfa') {
		const res = addZhanfaToRun(runState, offer.id, lib);
		return {
			applied: res.ok,
			reason: res.reason,
			upgradedFrom: res.upgradedFrom || null,
			replacedFrom: res.replacedFrom || null,
		};
	}
	if (offer.kind === 'skill') {
		const res = addSkillToRun(runState, offer.id);
		return { applied: res.ok, reason: res.reason };
	}
	if (offer.kind === 'equip') {
		const ok = applyStartEquipToRun(runState, offer.id);
		return { applied: ok, reason: ok ? null : 'invalid_equip' };
	}
	if (offer.kind === 'boon') {
		const ok = applyBoonToRun(runState, offer.id);
		return { applied: ok, reason: ok ? null : 'max_stacks' };
	}
	return { applied: false, reason: 'unknown_kind' };
}

/**
 * 添加 1 件随身战备道具
 */
export function addSupplyToRun(runState, supplyId) {
	if (!runState || !supplyId) return false;
	runState.potions = runState.potions || [];
	if (runState.potions.length >= (runState.maxPotions || 3)) return false;
	runState.potions.push(supplyId);
	return true;
}

/**
 * 消耗指定槽位的随身战备道具
 */
export function consumeSupplyFromRun(runState, slotIndex) {
	if (!runState || !Array.isArray(runState.potions)) return null;
	if (slotIndex < 0 || slotIndex >= runState.potions.length) return null;
	const [supplyId] = runState.potions.splice(slotIndex, 1);
	runState.stats.suppliesUsed = (runState.stats.suppliesUsed || 0) + 1;
	return supplyId || null;
}

/**
 * 主动丢弃指定槽位的随身战备道具（不计入已使用统计）
 */
export function discardSupplyFromRun(runState, slotIndex) {
	if (!runState || !Array.isArray(runState.potions)) return null;
	if (slotIndex < 0 || slotIndex >= runState.potions.length) return null;
	const [supplyId] = runState.potions.splice(slotIndex, 1);
	return supplyId || null;
}

/**
 * 获得一件遗物并触发其 onAcquire 回调
 */
export function grantRelicToRun(runState, relicId, lib = null) {
	const migratedId = migrateLegacyRelicId(relicId);
	if (!migratedId || runState.relics.includes(migratedId)) return false;
	runState.relics.push(migratedId);
	const def = YYJL_RELICS[migratedId];
	if (def && typeof def.onAcquire === 'function') {
		def.onAcquire(runState, lib);
	}
	return true;
}

/**
 * 计算当前可选的下一批地图节点 ID
 */
export function getAvailableNextNodeIds(runState) {
	if (!runState?.map) return [];
	if (!runState.currentNodeId) {
		return [...runState.map.startNodeIds];
	}
	const curr = runState.map.nodes[runState.currentNodeId];
	return curr ? [...curr.children] : [];
}

/**
 * 进入下一幕（Act 1 -> 2, Act 2 -> 3）
 */
export function advanceToNextAct(runState) {
	ensureSquadNormalized(runState);
	syncActiveSquadMember(runState);
	runState.act += 1;
	runState.currentNodeId = null;
	runState.visitedNodeIds = [];
	// 跨幕回血与力竭队员复苏（存活成员：A5+ 恢复已损 75% 至少 +1，否则回满；力竭成员：A5+ 复苏至 1 血，否则半血）
	for (const member of runState.squad) {
		if (!member.alive || member.hp <= 0) {
			member.alive = true;
			member.hp =
				runState.ascension >= 5
					? 1
					: Math.max(1, Math.ceil(member.maxHp * 0.5));
		} else if (runState.ascension >= 5 && member.hp < member.maxHp) {
			const missing = member.maxHp - member.hp;
			member.hp = Math.min(member.maxHp, member.hp + Math.max(1, Math.round(missing * 0.75)));
		} else {
			member.hp = member.maxHp;
		}
	}
	const active = runState.squad[runState.activeSquadIndex];
	if (active) {
		runState.hp = active.hp;
		runState.maxHp = active.maxHp;
	}
	runState.map = generateActMap(runState.act, runState.seed, runState.ascension, runState.anomalies || []);
	runState.nodeCache = {};
	runState.seenEncounterIds = [];
	runState.seenEliteIds = [];
	runState.nextBattleShadowCount = 0;
	runState.pendingBlessing = true;
}

/**
 * 持久化读写（使用无名杀 lib.config + game.saveConfig，兼容桌面与移动端）
 * 自动按普通模式 / 抽卡模式路由至完全隔离的存储键
 */
export function saveRunState(lib, game, runState, gachaMode = undefined) {
	const useGacha = resolveGachaFlag(lib, gachaMode, runState);
	const key = useGacha ? GACHA_SAVE_RUN_KEY : SAVE_RUN_KEY;
	const snapshot = runState ? JSON.parse(JSON.stringify(runState)) : null;
	if (snapshot) snapshot.gachaMode = useGacha;
	lib.config[key] = snapshot;
	game.saveConfig(key, snapshot);
}

export function loadRunState(lib, gachaMode = undefined) {
	const useGacha = resolveGachaFlag(lib, gachaMode);
	const key = useGacha ? GACHA_SAVE_RUN_KEY : SAVE_RUN_KEY;
	const raw = lib.config[key];
	if (!raw || typeof raw !== 'object' || raw.version !== 2 || !raw.map || !Array.isArray(raw.skills)) {
		return null;
	}
	const cloned = JSON.parse(JSON.stringify(raw));
	cloned.gachaMode = useGacha;
	// v2 -> v3 旧存档兼容字段补全
	if (!Array.isArray(cloned.cursedEquipSlots)) cloned.cursedEquipSlots = [];
	if (typeof cloned.startShadowCount !== 'number') cloned.startShadowCount = 0;
	if (typeof cloned.nextBattleShadowCount !== 'number') cloned.nextBattleShadowCount = 0;
	if (!Array.isArray(cloned.seenEventIds)) cloned.seenEventIds = [];
	if (!Array.isArray(cloned.seenEncounterIds)) cloned.seenEncounterIds = [];
	if (!Array.isArray(cloned.seenEliteIds)) cloned.seenEliteIds = [];
	if (!Array.isArray(cloned.defeatedBossIds)) cloned.defeatedBossIds = [];
	if (!Array.isArray(cloned.encounteredWeatherIds)) cloned.encounteredWeatherIds = [];
	if (!Array.isArray(cloned.anomalies)) cloned.anomalies = [];
	if (!Array.isArray(cloned.zhanfas)) cloned.zhanfas = [];
	// 兼容旧存档：同系列（含永夜将临专属 yyjlFamily）战法单局最多保留 1 项（高阶优先，同阶保留较新一项）
	const zfMgr = lib?.yyZhanfa || globalThis?.lib?.yyZhanfa;
	if (zfMgr && cloned.zhanfas.length > 1) {
		const keptByFamily = new Map();
		const deduped = [];
		for (const id of cloned.zhanfas) {
			if (!id) continue;
			const rec = zfMgr.get(id);
			const fam = zfMgr.getFamily
				? zfMgr.getFamily(id, true)
				: rec?.yyjlFamily || rec?.family || null;
			if (!fam) {
				if (!deduped.includes(id)) deduped.push(id);
				continue;
			}
			const existing = keptByFamily.get(fam);
			if (!existing) {
				keptByFamily.set(fam, { id, tier: rec?.tier || 1, index: deduped.length });
				deduped.push(id);
			} else if ((rec?.tier || 1) >= existing.tier) {
				deduped[existing.index] = id;
				existing.id = id;
				existing.tier = rec?.tier || 1;
			}
		}
		cloned.zhanfas = deduped;
	}
	// 永夜原创战技统一为满级（兼容旧存档 Lv1）
	cloned.pathSkillLevel = 2;
	for (const entry of cloned.skills || []) {
		if (entry && YYJL_CUSTOM_SKILLS[entry.id]) {
			entry.level = 2;
			entry.isCustom = true;
		}
	}
	// 旧版【蚀影】遗物 ID 自动迁移至新版附魔遗物 ID（去重）
	if (Array.isArray(cloned.relics)) {
		cloned.relics = Array.from(new Set(cloned.relics.map(migrateLegacyRelicId).filter(Boolean)));
	} else {
		cloned.relics = [];
	}
	if (typeof cloned.pendingRecruit !== 'boolean') cloned.pendingRecruit = false;
	if (typeof cloned.isSoloRun !== 'boolean') cloned.isSoloRun = false;
	if (!cloned.stats || typeof cloned.stats !== 'object') cloned.stats = {};
	if (typeof cloned.stats.zhanfasAcquired !== 'number') cloned.stats.zhanfasAcquired = 0;
	if (typeof cloned.stats.zhanfasUpgraded !== 'number') cloned.stats.zhanfasUpgraded = 0;
	// 旧存档中已叠加的强化词条层数按当前 maxStacks 上限钳制
	if (cloned.boons && typeof cloned.boons === 'object') {
		for (const boonId of Object.keys(cloned.boons)) {
			const cap = YYJL_BOONS[boonId]?.maxStacks || 1;
			if ((Number(cloned.boons[boonId]) || 0) > cap) cloned.boons[boonId] = cap;
		}
	}
	ensureSquadNormalized(cloned);
	// 旧存档兼容：若已持有【血祭王冠】但尚未扣除体力上限，则补扣一次（幂等）
	applyBloodCrownMaxHpPenalty(cloned);
	return cloned;
}

export function clearRunState(lib, game, gachaMode = undefined) {
	const useGacha = resolveGachaFlag(lib, gachaMode);
	saveRunState(lib, game, null, useGacha);
	if (!useGacha && lib.config[LEGACY_SAVE_RUN_KEY]) {
		lib.config[LEGACY_SAVE_RUN_KEY] = null;
		game.saveConfig(LEGACY_SAVE_RUN_KEY, null);
	}
}

function createEmptyLifetimeStats() {
	return {
		totalBattlesWon: 0,
		totalElitesWon: 0,
		totalBossesWon: 0,
		totalBreaks: 0,
		totalShadowsPurged: 0,
		totalRelays: 0,
		totalArmorDmg: 0,
		highestTrialScore: 0,
	};
}

export function loadMetaProfile(lib, gachaMode = undefined) {
	const useGacha = resolveGachaFlag(lib, gachaMode);
	const key = useGacha ? GACHA_META_PROFILE_KEY : META_PROFILE_KEY;
	const raw = lib.config[key];
	if (raw && typeof raw === 'object') {
		const history = Array.isArray(raw.history) ? raw.history : [];
		const characterRecords =
			raw.characterRecords && typeof raw.characterRecords === 'object'
				? JSON.parse(JSON.stringify(raw.characterRecords))
				: {};

		// 兼容旧存档：若尚未建立 characterRecords，从历史战绩自动回填基础记录（不重复发旧钻）
		if (!Object.keys(characterRecords).length && history.length) {
			for (const h of history) {
				if (!h?.character) continue;
				const rec = characterRecords[h.character] || {
					runs: 0,
					wins: 0,
					bestAscension: -1,
					claimedTiers: [],
					firstClearAt: null,
				};
				rec.runs += 1;
				if (h.victory) {
					rec.wins += 1;
					const asc = Math.max(0, Number(h.ascension) || 0);
					if (asc > rec.bestAscension) rec.bestAscension = asc;
					if (!rec.firstClearAt) rec.firstClearAt = h.at || Date.now();
				}
				characterRecords[h.character] = rec;
			}
		}

		const lifetimeRaw = raw.lifetimeStats && typeof raw.lifetimeStats === 'object' ? raw.lifetimeStats : {};
		const trialRaw = raw.trialRecords && typeof raw.trialRecords === 'object' ? raw.trialRecords : {};
		const migratedHistory = history.map(item =>
			item && Array.isArray(item.relics)
				? {
						...item,
						relics: Array.from(new Set(item.relics.map(migrateLegacyRelicId).filter(Boolean))),
					}
				: item
		);
		return {
			maxAscensionUnlocked: raw.maxAscensionUnlocked || 0,
			totalRuns: raw.totalRuns || 0,
			totalWins: raw.totalWins || 0,
			seenRelics: Array.isArray(raw.seenRelics)
				? [...new Set(raw.seenRelics.map(migrateLegacyRelicId).filter(Boolean))]
				: [],
			defeatedBosses: Array.isArray(raw.defeatedBosses) ? [...new Set(raw.defeatedBosses)] : [],
			bossKillCounts:
				raw.bossKillCounts && typeof raw.bossKillCounts === 'object' ? { ...raw.bossKillCounts } : {},
			seenEvents: Array.isArray(raw.seenEvents) ? [...new Set(raw.seenEvents)] : [],
			seenWeathers: Array.isArray(raw.seenWeathers) ? [...new Set(raw.seenWeathers)] : [],
			seenCustomSkills: Array.isArray(raw.seenCustomSkills) ? [...new Set(raw.seenCustomSkills)] : [],
			characterRecords,
			unlockedAchievements:
				raw.unlockedAchievements && typeof raw.unlockedAchievements === 'object'
					? JSON.parse(JSON.stringify(raw.unlockedAchievements))
					: {},
			trialRecords: {
				daily: trialRaw.daily && typeof trialRaw.daily === 'object' ? { ...trialRaw.daily } : {},
				weekly: trialRaw.weekly && typeof trialRaw.weekly === 'object' ? { ...trialRaw.weekly } : {},
			},
			lifetimeStats: {
				...createEmptyLifetimeStats(),
				...lifetimeRaw,
			},
			history: migratedHistory,
		};
	}
	return {
		maxAscensionUnlocked: 0,
		totalRuns: 0,
		totalWins: 0,
		seenRelics: [],
		defeatedBosses: [],
		bossKillCounts: {},
		seenEvents: [],
		seenWeathers: [],
		seenCustomSkills: [],
		characterRecords: {},
		unlockedAchievements: {},
		trialRecords: { daily: {}, weekly: {} },
		lifetimeStats: createEmptyLifetimeStats(),
		history: [],
	};
}

export function saveMetaProfile(lib, game, profile, gachaMode = undefined) {
	const useGacha = resolveGachaFlag(lib, gachaMode);
	const key = useGacha ? GACHA_META_PROFILE_KEY : META_PROFILE_KEY;
	const snapshot = JSON.parse(JSON.stringify(profile));
	lib.config[key] = snapshot;
	game?.saveConfig?.(key, snapshot);
	return snapshot;
}

/**
 * 计算单个武将已达成的最高星标等级（0=未首通，1=首通，2=A5+，3=A10+，4=A20冠冕）
 */
export function getCharacterMasteryTier(record) {
	if (!record || (record.wins || 0) <= 0) return 0;
	const best = Number(record.bestAscension ?? -1);
	if (best >= 20) return 4;
	if (best >= 10) return 3;
	if (best >= 5) return 2;
	return 1;
}

/**
 * 结算本局所有实际出场小队武将（participated === true）的通关记录与首通/高进阶赏金
 */
export function evaluateCharacterBounties(profile, runState, victory) {
	ensureSquadNormalized(runState);
	const participatedIds = [];
	const seen = new Set();
	for (const m of runState.squad || []) {
		if (m?.charId && m.participated && !seen.has(m.charId)) {
			seen.add(m.charId);
			participatedIds.push(m.charId);
		}
	}
	if (!participatedIds.length && runState.character) {
		participatedIds.push(runState.character);
	}

	const asc = Math.max(0, Number(runState.ascension) || 0);
	const unlockedBounties = [];
	let totalDiamonds = 0;
	let totalPulls = 0;
	const now = Date.now();
	const isDraftFunAnom = Array.isArray(runState.anomalies) && runState.anomalies.includes('anom_draft_blessing');

	profile.characterRecords = profile.characterRecords || {};
	for (const charId of participatedIds) {
		const rec = profile.characterRecords[charId] || {
			runs: 0,
			wins: 0,
			bestAscension: -1,
			claimedTiers: [],
			firstClearAt: null,
		};
		if (!Array.isArray(rec.claimedTiers)) rec.claimedTiers = [];
		rec.runs += 1;

		if (victory && !isDraftFunAnom) {
			rec.wins += 1;
			if (asc > (Number(rec.bestAscension) ?? -1)) {
				rec.bestAscension = asc;
			}
			if (!rec.firstClearAt) rec.firstClearAt = now;

			const newlyClaimed = [];
			let charDiamonds = 0;
			let charPulls = 0;
			for (const tier of CHARACTER_BOUNTY_TIERS) {
				if (asc >= tier.minAsc && !rec.claimedTiers.includes(tier.id)) {
					rec.claimedTiers.push(tier.id);
					const tierDiamonds = (tier.pulls || 0) * SINGLE_PULL_COST;
					newlyClaimed.push({
						id: tier.id,
						label: tier.label,
						stars: tier.stars,
						pulls: tier.pulls,
						diamonds: tierDiamonds,
					});
					charDiamonds += tierDiamonds;
					charPulls += tier.pulls || 0;
				}
			}
			if (newlyClaimed.length) {
				unlockedBounties.push({
					charId,
					tiers: newlyClaimed,
					diamonds: charDiamonds,
					pulls: charPulls,
				});
				totalDiamonds += charDiamonds;
				totalPulls += charPulls;
			}
		}
		profile.characterRecords[charId] = rec;
	}

	return {
		participatedIds,
		unlockedBounties,
		totalDiamonds,
		totalPulls,
	};
}

export function recordRunResultDetailed(lib, game, runState, victory, gachaMode = undefined) {
	const useGacha = resolveGachaFlag(lib, gachaMode, runState);
	const profile = loadMetaProfile(lib, useGacha);
	const anomalies = Array.isArray(runState.anomalies) ? runState.anomalies : [];
	const isDraftFunAnom = anomalies.includes('anom_draft_blessing');

	profile.totalRuns += 1;
	if (victory) {
		profile.totalWins += 1;
		if (!isDraftFunAnom && runState.ascension >= profile.maxAscensionUnlocked && profile.maxAscensionUnlocked < 20) {
			profile.maxAscensionUnlocked = Math.min(20, runState.ascension + 1);
		}
	}

	// 收集度更新：遗物 / 首领 / 事件 / 天象 / 原创战技
	for (const r of runState.relics || []) {
		if (!profile.seenRelics.includes(r)) profile.seenRelics.push(r);
	}
	for (const bId of runState.defeatedBossIds || []) {
		if (!profile.defeatedBosses.includes(bId)) profile.defeatedBosses.push(bId);
		profile.bossKillCounts[bId] = (profile.bossKillCounts[bId] || 0) + 1;
	}
	for (const eId of runState.seenEventIds || []) {
		if (!profile.seenEvents.includes(eId)) profile.seenEvents.push(eId);
	}
	for (const wId of runState.encounteredWeatherIds || []) {
		if (!profile.seenWeathers.includes(wId)) profile.seenWeathers.push(wId);
	}
	for (const sId of getOwnedSkillIds(runState)) {
		if (YYJL_CUSTOM_SKILLS[sId] && !profile.seenCustomSkills.includes(sId)) {
			profile.seenCustomSkills.push(sId);
		}
	}

	// 生涯累计统计
	const st = runState.stats || {};
	const lt = profile.lifetimeStats;
	lt.totalBattlesWon = (lt.totalBattlesWon || 0) + (st.battlesWon || 0);
	lt.totalElitesWon = (lt.totalElitesWon || 0) + (st.elitesWon || 0);
	lt.totalBossesWon = (lt.totalBossesWon || 0) + (st.bossesWon || 0);
	lt.totalBreaks = (lt.totalBreaks || 0) + (st.breaksTriggered || 0);
	lt.totalShadowsPurged = (lt.totalShadowsPurged || 0) + (st.shadowsPurged || 0);
	lt.totalRelays = (lt.totalRelays || 0) + (st.relaysTriggered || 0);
	lt.totalArmorDmg = (lt.totalArmorDmg || 0) + (st.armorDamageDealt || 0);

	// 武将首通 / 高进阶赏金结算
	const bountySummary = evaluateCharacterBounties(profile, runState, victory);

	// 星穹试炼评分与首通记录结算
	let trialSummary = null;
	if (runState.trialMeta && runState.trialMeta.mode && runState.trialMeta.key) {
		const mode = runState.trialMeta.mode === 'weekly' ? 'weekly' : 'daily';
		const key = runState.trialMeta.key;
		const score = calculateTrialScore(runState, victory);
		profile.trialRecords = profile.trialRecords || { daily: {}, weekly: {} };
		profile.trialRecords[mode] = profile.trialRecords[mode] || {};
		const prev = profile.trialRecords[mode][key] || { cleared: false, bestScore: 0, claimed: false };
		const isNewBest = score > (Number(prev.bestScore) || 0);
		let rewardedDiamonds = 0;
		if (victory && !prev.claimed) {
			prev.claimed = true;
			rewardedDiamonds = Number(runState.trialMeta.rewardDiamonds) || 0;
		}
		if (victory) prev.cleared = true;
		prev.bestScore = Math.max(Number(prev.bestScore) || 0, score);
		profile.trialRecords[mode][key] = prev;
		if (score > (lt.highestTrialScore || 0)) {
			lt.highestTrialScore = score;
		}
		trialSummary = {
			mode,
			key,
			title: runState.trialMeta.title || (mode === 'weekly' ? '每周星穹试炼' : '每日星穹试炼'),
			score,
			isNewBest,
			rewardedDiamonds,
			cleared: prev.cleared,
		};
	}

	const buildSnapshot = {
		pathCoreSkill: runState.pathCoreSkill || YYJL_PATHS[runState.pathId]?.coreSkill || null,
		hp: Number.isFinite(Number(runState.hp)) ? Number(runState.hp) : 0,
		maxHp: Math.max(1, Number(runState.maxHp) || 4),
		baseHujia: Math.max(0, Number(runState.baseHujia) || 0),
		nextBattleHujia: Math.max(0, Number(runState.nextBattleHujia) || 0),
		maxSkills: Math.max(1, Number(runState.maxSkills) || 4),
		skills: (runState.skills || [])
			.filter(s => s?.id)
			.map(s => ({
				id: s.id,
				level: s.level || 2,
				isCustom: Boolean(s.isCustom),
			})),
		zhanfas: Array.isArray(runState.zhanfas) ? [...runState.zhanfas] : [],
		boons: runState.boons && typeof runState.boons === 'object' ? { ...runState.boons } : {},
		startEquips:
			runState.startEquips && typeof runState.startEquips === 'object' ? { ...runState.startEquips } : {},
		potions: Array.isArray(runState.potions) ? [...runState.potions] : [],
		maxPotions: Math.max(1, Number(runState.maxPotions) || 3),
		activeSquadIndex: Math.max(0, Number(runState.activeSquadIndex) || 0),
		squad: (runState.squad || []).map(m => ({
			charId: m.charId,
			hp: Number.isFinite(Number(m.hp)) ? Number(m.hp) : 0,
			maxHp: Math.max(1, Number(m.maxHp) || 4),
			alive: Boolean(m.alive),
			participated: Boolean(m.participated),
		})),
	};

	profile.history.unshift({
		at: Date.now(),
		victory,
		character: runState.character,
		squad: (runState.squad || []).map(m => m.charId),
		isSoloRun: Boolean(runState.isSoloRun),
		pathId: runState.pathId,
		ascension: runState.ascension,
		anomalies: [...anomalies],
		trialMeta: runState.trialMeta ? { ...runState.trialMeta } : null,
		act: runState.act,
		floor: runState.floor,
		skillCount: (runState.skills || []).length,
		zhanfaCount: (runState.zhanfas || []).length,
		relics: [...(runState.relics || [])],
		stats: { ...runState.stats },
		buildSnapshot,
	});
	profile.history = profile.history.slice(0, 30);

	// 扫描并解锁新达成的局外成就
	const newlyUnlockedAchievements = evaluateAndUnlockAchievements(profile, runState, victory);

	saveMetaProfile(lib, game, profile, useGacha);
	return {
		profile,
		bountySummary,
		trialSummary,
		newlyUnlockedAchievements,
	};
}

/**
 * 领取单条已解锁成就的晶钻奖励（抽卡模式自动发钻，普通模式仅标记已阅/已领）
 */
export function claimAchievementReward(lib, game, achId, gachaMode = undefined) {
	const useGacha = resolveGachaFlag(lib, gachaMode);
	const profile = loadMetaProfile(lib, useGacha);
	const rec = profile.unlockedAchievements?.[achId];
	const def = YYJL_ACHIEVEMENTS.find(a => a.id === achId);
	if (!rec || rec.claimed || !def) {
		return { ok: false, awarded: 0, profile };
	}
	rec.claimed = true;
	saveMetaProfile(lib, game, profile, useGacha);
	let awarded = 0;
	let balance = null;
	if (useGacha && (def.rewardDiamonds || 0) > 0) {
		const granted = grantBonusDiamonds(lib, game, def.rewardDiamonds, `ach_${achId}`, loadGachaProfile(lib));
		awarded = granted.awarded;
		balance = granted.balance;
	}
	return { ok: true, awarded, balance, profile };
}

/**
 * 一键领取全部已解锁但未领取的成就晶钻奖励
 */
export function claimAllAchievementRewards(lib, game, gachaMode = undefined) {
	const useGacha = resolveGachaFlag(lib, gachaMode);
	const profile = loadMetaProfile(lib, useGacha);
	let count = 0;
	let totalDiamonds = 0;
	for (const def of YYJL_ACHIEVEMENTS) {
		const rec = profile.unlockedAchievements?.[def.id];
		if (rec && !rec.claimed) {
			rec.claimed = true;
			count += 1;
			totalDiamonds += Number(def.rewardDiamonds) || 0;
		}
	}
	if (count <= 0) {
		return { ok: false, count: 0, awarded: 0, balance: null, profile };
	}
	saveMetaProfile(lib, game, profile, useGacha);
	let awarded = 0;
	let balance = null;
	if (useGacha && totalDiamonds > 0) {
		const granted = grantBonusDiamonds(lib, game, totalDiamonds, 'ach_claim_all', loadGachaProfile(lib));
		awarded = granted.awarded;
		balance = granted.balance;
	}
	return { ok: true, count, awarded, balance, profile };
}

export function recordRunResult(lib, game, runState, victory, gachaMode = undefined) {
	return recordRunResultDetailed(lib, game, runState, victory, gachaMode).profile;
}
