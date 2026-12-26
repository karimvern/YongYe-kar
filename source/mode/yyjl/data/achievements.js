/**
 * 《永夜将临》v3 · P2 局外成就墙数据库（4 大分类 × 6 项 = 24 项里程碑成就）
 * 普通模式点亮暗金印记；抽卡模式每项可一次性领取对应永夜晶钻奖励
 */

import { YYJL_RELICS } from './relics.js';
import { YYJL_BOSSES } from './enemies.js';
import { YYJL_EVENTS } from './events.js';
import { YYJL_WEATHERS } from './curses.js';
import { computeAnomalyStars } from './anomalies.js';

export const ACHIEVEMENT_CATEGORIES = [
	{ id: 'all', label: '全部成就' },
	{ id: 'progression', label: '征途里程' },
	{ id: 'mechanics', label: '机制大师' },
	{ id: 'collection', label: '博物图鉴' },
	{ id: 'trials', label: '试炼与异象' },
];

const getTotalRelics = () => Object.keys(YYJL_RELICS).length;
const getTotalBosses = () => Object.keys(YYJL_BOSSES).length;
const getTotalEvents = () => Object.keys(YYJL_EVENTS).length;
const getTotalWeathers = () => Object.keys(YYJL_WEATHERS).length;

function countClearedHeroes(meta) {
	return Object.values(meta?.characterRecords || {}).filter(r => (r?.wins || 0) > 0).length;
}

function hasClearedA20(meta) {
	if (Object.values(meta?.characterRecords || {}).some(r => (r?.wins || 0) > 0 && (r?.bestAscension ?? -1) >= 20)) {
		return true;
	}
	return (meta?.history || []).some(
		h => h?.victory && (Number(h.ascension) || 0) >= 20 && !(h.anomalies || []).includes('anom_draft_blessing')
	);
}

function maxEffectiveAnomalyStarsCleared(meta) {
	let best = 0;
	for (const h of meta?.history || []) {
		if (!h?.victory) continue;
		const info = computeAnomalyStars(h.anomalies || []);
		if (info.effectiveStars > best) best = info.effectiveStars;
	}
	return best;
}

function countClearedTrials(meta, mode) {
	return Object.values(meta?.trialRecords?.[mode] || {}).filter(r => Boolean(r?.cleared)).length;
}

export const YYJL_ACHIEVEMENTS = [
	// ===== 1. 征途里程（6 项） =====
	{
		id: 'ach_first_win',
		category: 'progression',
		name: '初破永夜',
		desc: '首次通关三幕《永夜将临》远征。',
		rewardDiamonds: 160,
		check: meta => (meta?.totalWins || 0) >= 1,
		progress: meta => ({ current: Math.min(1, meta?.totalWins || 0), target: 1 }),
	},
	{
		id: 'ach_unlock_a5',
		category: 'progression',
		name: '踏足深渊',
		desc: '解锁进阶难度 A5。',
		rewardDiamonds: 240,
		check: meta => (meta?.maxAscensionUnlocked || 0) >= 5,
		progress: meta => ({ current: Math.min(5, meta?.maxAscensionUnlocked || 0), target: 5 }),
	},
	{
		id: 'ach_unlock_a10',
		category: 'progression',
		name: '星穹征服者',
		desc: '解锁进阶难度 A10。',
		rewardDiamonds: 320,
		check: meta => (meta?.maxAscensionUnlocked || 0) >= 10,
		progress: meta => ({ current: Math.min(10, meta?.maxAscensionUnlocked || 0), target: 10 }),
	},
	{
		id: 'ach_clear_a20',
		category: 'progression',
		name: '永夜之主',
		desc: '在最高进阶 A20 下通关远征（不开启娱乐异象）。',
		rewardDiamonds: 640,
		check: meta => hasClearedA20(meta),
		progress: meta => ({ current: hasClearedA20(meta) ? 1 : 0, target: 1 }),
	},
	{
		id: 'ach_50_battles',
		category: 'progression',
		name: '百战老兵',
		desc: '累计赢得 50 场永夜战斗胜利。',
		rewardDiamonds: 240,
		check: meta => (meta?.lifetimeStats?.totalBattlesWon || 0) >= 50,
		progress: meta => ({ current: Math.min(50, meta?.lifetimeStats?.totalBattlesWon || 0), target: 50 }),
	},
	{
		id: 'ach_1hp_boss',
		category: 'progression',
		name: '绝境破晓',
		desc: '以恰好 1 点剩余体力击败任意幕末首领。',
		rewardDiamonds: 240,
		check: (meta, run) => Boolean(run?.stats?.lowHpBossWin) || (meta?.history || []).some(h => h?.stats?.lowHpBossWin),
		progress: meta => ({
			current: (meta?.history || []).some(h => h?.stats?.lowHpBossWin) ? 1 : 0,
			target: 1,
		}),
	},

	// ===== 2. 机制大师（6 项） =====
	{
		id: 'ach_30_breaks',
		category: 'mechanics',
		name: '破阵专家',
		desc: '累计触发 30 次【破防打断】清空敌方蓄能。',
		rewardDiamonds: 240,
		check: meta => (meta?.lifetimeStats?.totalBreaks || 0) >= 30,
		progress: meta => ({ current: Math.min(30, meta?.lifetimeStats?.totalBreaks || 0), target: 30 }),
	},
	{
		id: 'ach_shadow_boss',
		category: 'mechanics',
		name: '暗影行者',
		desc: '在手牌携有至少 2 张【蚀影】的状态下击败任意幕末首领。',
		rewardDiamonds: 240,
		check: (meta, run) => Boolean(run?.stats?.shadowBossWin) || (meta?.history || []).some(h => h?.stats?.shadowBossWin),
		progress: meta => ({
			current: (meta?.history || []).some(h => h?.stats?.shadowBossWin) ? 1 : 0,
			target: 1,
		}),
	},
	{
		id: 'ach_20_purges',
		category: 'mechanics',
		name: '净夜使者',
		desc: '累计销毁或净化 20 张永夜侵蚀牌【蚀影】。',
		rewardDiamonds: 240,
		check: meta => (meta?.lifetimeStats?.totalShadowsPurged || 0) >= 20,
		progress: meta => ({ current: Math.min(20, meta?.lifetimeStats?.totalShadowsPurged || 0), target: 20 }),
	},
	{
		id: 'ach_empty_equip_boss',
		category: 'mechanics',
		name: '空手宗师',
		desc: '在至少 2 个装备栏被废除的状态下击败任意幕末首领。',
		rewardDiamonds: 240,
		check: (meta, run) =>
			Boolean(run?.stats?.emptyEquipBossWin) || (meta?.history || []).some(h => h?.stats?.emptyEquipBossWin),
		progress: meta => ({
			current: (meta?.history || []).some(h => h?.stats?.emptyEquipBossWin) ? 1 : 0,
			target: 1,
		}),
	},
	{
		id: 'ach_relay_win',
		category: 'mechanics',
		name: '同舟共济',
		desc: '在战斗中触发【濒死接力】并最终赢得该场战斗。',
		rewardDiamonds: 240,
		check: (meta, run) => Boolean(run?.stats?.relayWin) || (meta?.history || []).some(h => h?.stats?.relayWin),
		progress: meta => ({
			current: (meta?.history || []).some(h => h?.stats?.relayWin) ? 1 : 0,
			target: 1,
		}),
	},
	{
		id: 'ach_armor_dmg',
		category: 'mechanics',
		name: '雷壁震岳',
		desc: '累计通过护甲爆破或重壁反击造成 20 点伤害。',
		rewardDiamonds: 240,
		check: meta => (meta?.lifetimeStats?.totalArmorDmg || 0) >= 20,
		progress: meta => ({ current: Math.min(20, meta?.lifetimeStats?.totalArmorDmg || 0), target: 20 }),
	},

	// ===== 3. 博物图鉴（6 项） =====
	{
		id: 'ach_relics_half',
		category: 'collection',
		name: '遗物藏家',
		desc: '收集图鉴中至少一半的永夜遗物。',
		rewardDiamonds: 240,
		check: meta => (meta?.seenRelics || []).filter(id => Boolean(YYJL_RELICS[id])).length >= Math.ceil(getTotalRelics() * 0.5),
		progress: meta => {
			const target = Math.ceil(getTotalRelics() * 0.5);
			return {
				current: Math.min(target, (meta?.seenRelics || []).filter(id => Boolean(YYJL_RELICS[id])).length),
				target,
			};
		},
	},
	{
		id: 'ach_relics_all',
		category: 'collection',
		name: '全图鉴藏家',
		desc: '集齐全部永夜遗物图鉴。',
		rewardDiamonds: 480,
		check: meta => (meta?.seenRelics || []).filter(id => Boolean(YYJL_RELICS[id])).length >= getTotalRelics(),
		progress: meta => {
			const target = getTotalRelics();
			return {
				current: Math.min(target, (meta?.seenRelics || []).filter(id => Boolean(YYJL_RELICS[id])).length),
				target,
			};
		},
	},
	{
		id: 'ach_all_bosses',
		category: 'collection',
		name: '首领猎手',
		desc: `击败三幕全部 ${getTotalBosses()} 位机制首领。`,
		rewardDiamonds: 480,
		check: meta => (meta?.defeatedBosses || []).filter(id => Boolean(YYJL_BOSSES[id])).length >= getTotalBosses(),
		progress: meta => {
			const target = getTotalBosses();
			return {
				current: Math.min(target, (meta?.defeatedBosses || []).filter(id => Boolean(YYJL_BOSSES[id])).length),
				target,
			};
		},
	},
	{
		id: 'ach_all_events',
		category: 'collection',
		name: '奇遇旅者',
		desc: '遭遇全部 16 个残昼未知事件。',
		rewardDiamonds: 320,
		check: meta => (meta?.seenEvents || []).filter(id => Boolean(YYJL_EVENTS[id])).length >= getTotalEvents(),
		progress: meta => {
			const target = getTotalEvents();
			return {
				current: Math.min(target, (meta?.seenEvents || []).filter(id => Boolean(YYJL_EVENTS[id])).length),
				target,
			};
		},
	},
	{
		id: 'ach_5_heroes',
		category: 'collection',
		name: '群星齐聚',
		desc: '使用 5 名不同武将各自通关至少 1 次远征。',
		rewardDiamonds: 320,
		check: meta => countClearedHeroes(meta) >= 5,
		progress: meta => ({ current: Math.min(5, countClearedHeroes(meta)), target: 5 }),
	},
	{
		id: 'ach_all_weathers',
		category: 'collection',
		name: '万象遍历',
		desc: `经历全部 ${getTotalWeathers()} 种战场天象。`,
		rewardDiamonds: 160,
		check: meta => (meta?.seenWeathers || []).filter(id => Boolean(YYJL_WEATHERS[id])).length >= getTotalWeathers(),
		progress: meta => {
			const target = getTotalWeathers();
			return {
				current: Math.min(target, (meta?.seenWeathers || []).filter(id => Boolean(YYJL_WEATHERS[id])).length),
				target,
			};
		},
	},

	// ===== 4. 试炼与异象（6 项） =====
	{
		id: 'ach_daily_clear',
		category: 'trials',
		name: '初试星穹',
		desc: '通关任意 1 期每日星穹试炼。',
		rewardDiamonds: 240,
		check: meta => countClearedTrials(meta, 'daily') >= 1,
		progress: meta => ({ current: Math.min(1, countClearedTrials(meta, 'daily')), target: 1 }),
	},
	{
		id: 'ach_weekly_clear',
		category: 'trials',
		name: '周常征服',
		desc: '通关任意 1 期每周星穹试炼。',
		rewardDiamonds: 320,
		check: meta => countClearedTrials(meta, 'weekly') >= 1,
		progress: meta => ({ current: Math.min(1, countClearedTrials(meta, 'weekly')), target: 1 }),
	},
	{
		id: 'ach_anom_3',
		category: 'trials',
		name: '异象行者',
		desc: '开启至少 3★ 有效永夜异象并通关远征。',
		rewardDiamonds: 320,
		check: meta => maxEffectiveAnomalyStarsCleared(meta) >= 3,
		progress: meta => ({ current: Math.min(3, maxEffectiveAnomalyStarsCleared(meta)), target: 3 }),
	},
	{
		id: 'ach_anom_6',
		category: 'trials',
		name: '噩梦主宰',
		desc: '开启至少 6★ 有效永夜异象并通关远征。',
		rewardDiamonds: 480,
		check: meta => maxEffectiveAnomalyStarsCleared(meta) >= 6,
		progress: meta => ({ current: Math.min(6, maxEffectiveAnomalyStarsCleared(meta)), target: 6 }),
	},
	{
		id: 'ach_solo_a5',
		category: 'trials',
		name: '孤星破晓',
		desc: '以「孤勇旅者」单将独行通关进阶 A5 或以上远征。',
		rewardDiamonds: 320,
		check: (meta, run, victory) =>
			Boolean(victory && run?.isSoloRun && (run?.ascension || 0) >= 5 && !(run?.anomalies || []).includes('anom_draft_blessing')) ||
			(meta?.history || []).some(
				h => h?.victory && h?.isSoloRun && (Number(h.ascension) || 0) >= 5 && !(h.anomalies || []).includes('anom_draft_blessing')
			),
		progress: meta => ({
			current: (meta?.history || []).some(
				h => h?.victory && h?.isSoloRun && (Number(h.ascension) || 0) >= 5 && !(h.anomalies || []).includes('anom_draft_blessing')
			)
				? 1
				: 0,
			target: 1,
		}),
	},
	{
		id: 'ach_no_shop',
		category: 'trials',
		name: '极简苦行',
		desc: '整局未在永夜商铺购买任何商品或服务并通关远征。',
		rewardDiamonds: 320,
		check: (meta, run, victory) =>
			Boolean(victory && (run?.stats?.shopPurchases || 0) === 0 && !(run?.anomalies || []).includes('anom_draft_blessing')) ||
			(meta?.history || []).some(
				h => h?.victory && (h?.stats?.shopPurchases || 0) === 0 && !(h.anomalies || []).includes('anom_draft_blessing')
			),
		progress: meta => ({
			current: (meta?.history || []).some(
				h => h?.victory && (h?.stats?.shopPurchases || 0) === 0 && !(h.anomalies || []).includes('anom_draft_blessing')
			)
				? 1
				: 0,
			target: 1,
		}),
	},
];

/**
 * 扫描并解锁所有新达成的成就（写入 meta.unlockedAchievements），返回新解锁成就列表
 */
export function evaluateAndUnlockAchievements(meta, runState = null, victory = false) {
	if (!meta) return [];
	meta.unlockedAchievements = meta.unlockedAchievements || {};
	const newlyUnlocked = [];
	const now = Date.now();
	for (const ach of YYJL_ACHIEVEMENTS) {
		if (meta.unlockedAchievements[ach.id]) continue;
		try {
			if (ach.check(meta, runState, victory)) {
				meta.unlockedAchievements[ach.id] = { at: now, claimed: false };
				newlyUnlocked.push(ach);
			}
		} catch {}
	}
	return newlyUnlocked;
}

/**
 * 统计可领取晶钻奖励的已解锁成就数量与总金额
 */
export function getClaimableAchievementStats(meta) {
	const unlocked = meta?.unlockedAchievements || {};
	let count = 0;
	let diamonds = 0;
	for (const ach of YYJL_ACHIEVEMENTS) {
		const rec = unlocked[ach.id];
		if (rec && !rec.claimed) {
			count += 1;
			diamonds += Number(ach.rewardDiamonds) || 0;
		}
	}
	return { count, diamonds };
}

/**
 * 计算综合局外图鉴完成度百分比（遗物 + 首领 + 事件 + 天象 + 成就）
 */
export function computeCompendiumSummary(meta) {
	const relicsFound = (meta?.seenRelics || []).filter(id => Boolean(YYJL_RELICS[id])).length;
	const bossesFound = (meta?.defeatedBosses || []).filter(id => Boolean(YYJL_BOSSES[id])).length;
	const eventsFound = (meta?.seenEvents || []).filter(id => Boolean(YYJL_EVENTS[id])).length;
	const weathersFound = (meta?.seenWeathers || []).filter(id => Boolean(YYJL_WEATHERS[id])).length;
	const achUnlocked = YYJL_ACHIEVEMENTS.filter(a => Boolean(meta?.unlockedAchievements?.[a.id])).length;

	const totalRelics = getTotalRelics();
	const totalBosses = getTotalBosses();
	const totalEvents = getTotalEvents();
	const totalWeathers = getTotalWeathers();
	const got = relicsFound + bossesFound + eventsFound + weathersFound + achUnlocked;
	const total = totalRelics + totalBosses + totalEvents + totalWeathers + YYJL_ACHIEVEMENTS.length;
	const percent = total > 0 ? Math.min(100, Math.round((got / total) * 100)) : 0;

	return {
		relicsFound,
		totalRelics,
		bossesFound,
		totalBosses,
		eventsFound,
		totalEvents,
		weathersFound,
		totalWeathers,
		achUnlocked,
		totalAchievements: YYJL_ACHIEVEMENTS.length,
		percent,
	};
}
