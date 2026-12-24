/**
 * 《永夜将临》v3 · P2 每日 / 每周固定种子「星穹试炼」确定性引擎
 * 纯本地 FNV-1a + Mulberry32 算法，零服务端依赖，确保同日 / 同周全球一致种子、命途、异象与推荐小队
 */

import { YYJL_PATH_LIST } from '../data/paths.js';
import { getTrialEligibleAnomalies, computeAnomalyStars } from '../data/anomalies.js';
import {
	DAILY_TRIAL_REWARD_DIAMONDS,
	WEEKLY_TRIAL_REWARD_DIAMONDS,
} from '../data/gachaConfig.js';
import { getIsoWeekBoundary, YONGYE_PACK_IDS, getPackValidCharacters } from './gachaState.js';

function hashString(str) {
	let h = 2166136261 >>> 0;
	for (let i = 0; i < str.length; i++) {
		h ^= str.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return h >>> 0;
}

function createMulberry32(seed) {
	let a = (seed >>> 0) || 135792468;
	return function () {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

function shuffleWithRng(list, rng) {
	const copy = [...list];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(rng() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}

function getDailyBoundary(now = new Date()) {
	const d = new Date(now.getTime());
	const y = d.getFullYear();
	const m = String(d.getMonth() + 1).padStart(2, '0');
	const day = String(d.getDate()).padStart(2, '0');
	const dateKey = `${y}-${m}-${day}`;
	const nextDayStart = new Date(y, d.getMonth(), d.getDate() + 1, 0, 0, 0, 0);
	return {
		dateKey,
		compactKey: `${y}${m}${day}`,
		dayOfWeek: d.getDay(), // 0=Sun..6=Sat
		resetAt: nextDayStart.getTime(),
		remainingMs: Math.max(0, nextDayStart.getTime() - d.getTime()),
	};
}

function collectDeterministicTrialPool(lib) {
	const seen = new Set();
	const pool = [];
	for (const packId of YONGYE_PACK_IDS) {
		for (const cid of getPackValidCharacters(lib, packId)) {
			if (!seen.has(cid)) {
				seen.add(cid);
				pool.push(cid);
			}
		}
	}
	if (pool.length < 8 && lib?.character) {
		for (const cid of Object.keys(lib.character)) {
			if (seen.has(cid)) continue;
			const info = lib.character[cid];
			if (!info || info.isUnseen || info.isMinskin || (info.isBoss && !info.isBossAllowed)) continue;
			seen.add(cid);
			pool.push(cid);
			if (pool.length >= 40) break;
		}
	}
	pool.sort();
	return pool.length ? pool : ['caocao', 'liubei'];
}

/**
 * 生成当日确定性「每日星穹试炼」配置
 */
export function getDailyTrialConfig(lib, now = new Date()) {
	const boundary = getDailyBoundary(now);
	const seedStr = `yyjl_daily_trial_v3_${boundary.dateKey}`;
	const seed = hashString(seedStr);
	const rng = createMulberry32(seed);

	const path = YYJL_PATH_LIST[Math.floor(rng() * YYJL_PATH_LIST.length)] || YYJL_PATH_LIST[0];
	const ascSchedule = [10, 0, 2, 4, 6, 8, 5]; // 周日 A10，周一~周六递进
	const ascension = ascSchedule[boundary.dayOfWeek] ?? 2;

	const eligibleAnoms = getTrialEligibleAnomalies().filter(a => a.id !== 'anom_lone_wolf');
	const pickedAnoms = shuffleWithRng(eligibleAnoms, rng).slice(0, 2).map(a => a.id);

	const pool = collectDeterministicTrialPool(lib);
	const pickedSquad = shuffleWithRng(pool, rng).slice(0, 2);
	const mainChar = pickedSquad[0] || 'caocao';
	const backupChar = pickedSquad[1] && pickedSquad[1] !== mainChar ? pickedSquad[1] : null;
	const starInfo = computeAnomalyStars(pickedAnoms);

	return {
		mode: 'daily',
		title: '每日星穹试炼',
		key: boundary.dateKey,
		seedCode: `DAILY-${boundary.compactKey}`,
		seed,
		pathId: path.id,
		ascension,
		anomalies: pickedAnoms,
		anomalyStars: starInfo.totalStars,
		mainChar,
		backupChar,
		rewardDiamonds: DAILY_TRIAL_REWARD_DIAMONDS,
		remainingMs: boundary.remainingMs,
	};
}

/**
 * 生成本周确定性「每周星穹试炼」高难配置（周一 00:00 刷新）
 */
export function getWeeklyTrialConfig(lib, now = new Date()) {
	const boundary = getIsoWeekBoundary(now);
	const seedStr = `yyjl_weekly_trial_v3_${boundary.weekKey}`;
	const seed = hashString(seedStr);
	const rng = createMulberry32(seed);

	const path = YYJL_PATH_LIST[Math.floor(rng() * YYJL_PATH_LIST.length)] || YYJL_PATH_LIST[0];
	const ascension = 10;

	const eligibleAnoms = getTrialEligibleAnomalies().filter(a => a.id !== 'anom_lone_wolf');
	const pickedAnoms = shuffleWithRng(eligibleAnoms, rng).slice(0, 3).map(a => a.id);

	const pool = collectDeterministicTrialPool(lib);
	const pickedSquad = shuffleWithRng(pool, rng).slice(0, 2);
	const mainChar = pickedSquad[0] || 'caocao';
	const backupChar = pickedSquad[1] && pickedSquad[1] !== mainChar ? pickedSquad[1] : null;
	const starInfo = computeAnomalyStars(pickedAnoms);

	return {
		mode: 'weekly',
		title: '每周星穹试炼',
		key: boundary.weekKey,
		seedCode: `WEEKLY-${boundary.weekKey.replace('-', '')}`,
		seed,
		pathId: path.id,
		ascension,
		anomalies: pickedAnoms,
		anomalyStars: starInfo.totalStars,
		mainChar,
		backupChar,
		rewardDiamonds: WEEKLY_TRIAL_REWARD_DIAMONDS,
		remainingMs: boundary.remainingMs,
	};
}

/**
 * 计算星穹试炼结算评分
 */
export function calculateTrialScore(runState, victory) {
	if (!runState) return 0;
	const st = runState.stats || {};
	const asc = Math.max(0, Number(runState.ascension) || 0);
	const starInfo = computeAnomalyStars(runState.anomalies || []);
	const base = victory ? 1000 : 180;
	const ascScore = asc * 60;
	const anomScore = starInfo.totalStars * 150;
	const battleScore = (st.battlesWon || 0) * 25 + (st.elitesWon || 0) * 80 + (st.bossesWon || 0) * 140;
	const hpRatio = runState.maxHp > 0 ? Math.max(0, Math.min(1, (runState.hp || 0) / runState.maxHp)) : 0;
	const hpScore = victory ? Math.round(hpRatio * 200) : 0;
	const breakBonus = Math.min(200, (st.breaksTriggered || 0) * 20);
	return Math.max(0, base + ascScore + anomScore + battleScore + hpScore + breakBonus);
}
