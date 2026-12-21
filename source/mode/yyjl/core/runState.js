/**
 * 《永夜将临》v2 远征存档（RunState）与局外档案（MetaProfile）状态管理
 * 回归无名杀原生血量与默认牌堆，构筑数据围绕「命途核心技 / 额外技能槽 / 常驻强化词条 / 开局装备 / 遗物 / 战备道具」运转
 */

import { YYJL_PATHS } from '../data/paths.js';
import { YYJL_RELICS } from '../data/relics.js';
import { YYJL_CUSTOM_SKILLS, YYJL_BOONS, YYJL_START_EQUIPS } from '../data/boons.js';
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
	{ level: 1, label: 'A1', desc: '地图精英节点刷新率提升（12% → 16%）' },
	{ level: 2, label: 'A2', desc: '精英敌人开局额外获得 +1 点护甲' },
	{ level: 4, label: 'A4', desc: '首领体力上限 +1' },
	{ level: 5, label: 'A5', desc: '跨幕休整不再回满体力，改为恢复已损体力的 75%（至少 +1）' },
	{ level: 7, label: 'A7', desc: '精英与首领开局额外摸 1 张牌' },
	{ level: 8, label: 'A8', desc: '首领开局额外获得 +1 点护甲' },
	{ level: 10, label: 'A10', desc: '击败首领后取消默认回血；首领随从体力上限 +1' },
	{ level: 12, label: 'A12', desc: '首领体力上限再 +1（累计 +2），终幕首领二阶段复活体力 +1' },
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
}) {
	const path = YYJL_PATHS[pathId] || YYJL_PATHS.blade;
	const nativeMaxHp = Math.max(1, Math.round(Number(baseMaxHp) || 4));
	const parsedStartHp = baseHp === null || baseHp === undefined ? nativeMaxHp : Math.round(Number(baseHp));
	const nativeHp =
		Number.isFinite(parsedStartHp) && parsedStartHp > 0
			? Math.min(nativeMaxHp, parsedStartHp)
			: nativeMaxHp;
	const baseHujia = Math.max(0, Math.min(6, (Number(startShield) || 0) + (path.bonusBaseHujia || 0)));
	const map = generateActMap(1, seed, ascension);

	const runState = {
		version: 2,
		gachaMode: Boolean(gachaMode),
		seed,
		startedAt: Date.now(),
		character,
		pathId: path.id,
		pathCoreSkill: path.coreSkill,
		pathSkillLevel: 1,
		ascension,
		act: 1,
		floor: 0,
		maxHp: nativeMaxHp,
		hp: nativeHp,
		baseHujia,
		nextBattleHujia: 0,
		gold: 99,
		maxSkills: 4,
		skills: [], // [{ id, level, isCustom }]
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
			boonsAcquired: 0,
			suppliesUsed: 0,
			damageDealt: 0,
			gachaDiamondsEarned: 0,
			gachaPullsEarned: 0,
		},
	};

	return runState;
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
 * 读取指定技能在当前远征中的等级（1 或 2）
 */
export function getSkillLevelInRun(runState, skillId) {
	if (!runState || !skillId) return 1;
	if (runState.pathCoreSkill === skillId) {
		return runState.pathSkillLevel || 1;
	}
	const entry = (runState.skills || []).find(s => s.id === skillId);
	return entry?.level || 1;
}

/**
 * 列出当前远征中可在篝火精炼（Lv1 -> Lv2）的所有永夜原创战技
 */
export function getUpgradableCustomSkills(runState) {
	const list = [];
	if (!runState) return list;
	if (runState.pathCoreSkill && YYJL_CUSTOM_SKILLS[runState.pathCoreSkill] && (runState.pathSkillLevel || 1) < 2) {
		list.push({ id: runState.pathCoreSkill, isPathCore: true, level: runState.pathSkillLevel || 1 });
	}
	for (const entry of runState.skills || []) {
		if (entry && YYJL_CUSTOM_SKILLS[entry.id] && (entry.level || 1) < 2) {
			list.push({ id: entry.id, isPathCore: false, level: entry.level || 1 });
		}
	}
	return list;
}

/**
 * 装配一个新技能（若槽位未满且未重复）
 */
export function addSkillToRun(runState, skillId) {
	if (!runState || !skillId) return { ok: false, reason: 'invalid' };
	if (getOwnedSkillIds(runState).includes(skillId)) {
		return { ok: false, reason: 'duplicate' };
	}
	if ((runState.skills || []).length >= (runState.maxSkills || 4)) {
		return { ok: false, reason: 'skill_slots_full' };
	}
	runState.skills.push({
		id: skillId,
		level: 1,
		isCustom: Boolean(YYJL_CUSTOM_SKILLS[skillId]),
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
	runState.skills[idx] = {
		id: newSkillId,
		level: 1,
		isCustom: Boolean(YYJL_CUSTOM_SKILLS[newSkillId]),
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
 * 统一应用一条战后/商店/事件奖励 offer（{ kind: 'skill' | 'boon' | 'equip', id }）
 */
export function applyOfferToRun(runState, offer) {
	if (!runState || !offer) return { applied: false, reason: 'invalid' };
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
 * 获得一件遗物并触发其 onAcquire 回调
 */
export function grantRelicToRun(runState, relicId) {
	if (!relicId || runState.relics.includes(relicId)) return false;
	runState.relics.push(relicId);
	const def = YYJL_RELICS[relicId];
	if (def && typeof def.onAcquire === 'function') {
		def.onAcquire(runState);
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
	runState.act += 1;
	runState.currentNodeId = null;
	runState.visitedNodeIds = [];
	// 跨幕回血（A5+ 恢复已损失体力的 75%，至少回 1 点；否则回满）
	if (runState.ascension >= 5 && runState.hp < runState.maxHp) {
		const missing = runState.maxHp - runState.hp;
		runState.hp = Math.min(runState.maxHp, runState.hp + Math.max(1, Math.round(missing * 0.75)));
	} else {
		runState.hp = runState.maxHp;
	}
	runState.map = generateActMap(runState.act, runState.seed, runState.ascension);
	runState.nodeCache = {};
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

export function loadMetaProfile(lib, gachaMode = undefined) {
	const useGacha = resolveGachaFlag(lib, gachaMode);
	const key = useGacha ? GACHA_META_PROFILE_KEY : META_PROFILE_KEY;
	const raw = lib.config[key];
	if (raw && typeof raw === 'object') {
		return {
			maxAscensionUnlocked: raw.maxAscensionUnlocked || 0,
			totalRuns: raw.totalRuns || 0,
			totalWins: raw.totalWins || 0,
			seenRelics: Array.isArray(raw.seenRelics) ? raw.seenRelics : [],
			history: Array.isArray(raw.history) ? raw.history : [],
		};
	}
	return {
		maxAscensionUnlocked: 0,
		totalRuns: 0,
		totalWins: 0,
		seenRelics: [],
		history: [],
	};
}

export function recordRunResult(lib, game, runState, victory, gachaMode = undefined) {
	const useGacha = resolveGachaFlag(lib, gachaMode, runState);
	const key = useGacha ? GACHA_META_PROFILE_KEY : META_PROFILE_KEY;
	const profile = loadMetaProfile(lib, useGacha);
	profile.totalRuns += 1;
	if (victory) {
		profile.totalWins += 1;
		if (runState.ascension >= profile.maxAscensionUnlocked && profile.maxAscensionUnlocked < 20) {
			profile.maxAscensionUnlocked = Math.min(20, runState.ascension + 1);
		}
	}
	for (const r of runState.relics || []) {
		if (!profile.seenRelics.includes(r)) profile.seenRelics.push(r);
	}
	profile.history.unshift({
		at: Date.now(),
		victory,
		character: runState.character,
		pathId: runState.pathId,
		ascension: runState.ascension,
		act: runState.act,
		floor: runState.floor,
		skillCount: (runState.skills || []).length,
		relics: [...(runState.relics || [])],
		stats: { ...runState.stats },
	});
	profile.history = profile.history.slice(0, 30);
	lib.config[key] = profile;
	game.saveConfig(key, profile);
	return profile;
}
