/**
 * 《永夜将临》抽卡模式核心引擎与独立档案管理
 * - 独立抽卡档案（初始赠送 2000 钻、已拥有武将、永夜晶钻、抽卡记录、初始四包状态）
 * - 初始四卡包（永夜之始 / 杏雅三国 / 风雨如晦 / 武将修改各随机 1 将，持久化防 SL）
 * - 每周限免引擎（ISO 周确定性种子，每周一 00:00 自动从永夜之境四包随机 5 将）
 * - 可配抽卡将池（默认继承当前游戏/人机将池，同身份/对决；支持仅永夜、全量、自选将包）
 * - 等概率五连抽（800 钻）+ 重复自动返还 50% 单抽钻石（+80 钻）+ 分幕通关奖励（数值统一在 data/gachaConfig.js 中配置）
 */

import {
	SINGLE_PULL_COST,
	ACT_CLEAR_REWARD_PULLS,
	INITIAL_GACHA_DIAMONDS,
	DUPLICATE_REFUND_RATE,
	WEEKLY_FREE_COUNT,
	UP_PITY_THRESHOLD,
	UP_PACK_BONUS_RATE,
	UP_CHAR_BONUS_RATE,
	UP_PITY_CHAR_CHANCE,
	MIN_GACHA_POOL_SIZE,
	STARDUST_PER_DUPLICATE,
	STARDUST_EXCHANGE_COST,
} from '../data/gachaConfig.js';

export {
	SINGLE_PULL_COST,
	ACT_CLEAR_REWARD_PULLS,
	INITIAL_GACHA_DIAMONDS,
	DUPLICATE_REFUND_RATE,
	WEEKLY_FREE_COUNT,
	UP_PITY_THRESHOLD,
	UP_PACK_BONUS_RATE,
	UP_CHAR_BONUS_RATE,
	UP_PITY_CHAR_CHANCE,
	MIN_GACHA_POOL_SIZE,
	STARDUST_PER_DUPLICATE,
	STARDUST_EXCHANGE_COST,
};

export const GACHA_PROFILE_KEY = 'yyjl_gacha_profile_v1';
export const GACHA_POOL_SCOPE_CONFIG_KEY = 'extension_永夜之境_yyjl_gacha_pool_scope';
export const GACHA_ENABLE_CUSTOM_POOL_CONFIG_KEY = 'extension_永夜之境_yyjl_gacha_enable_custom_pool';
export const GACHA_CUSTOM_PACKS_KEY = 'yyjl_gacha_custom_packs_v1';

export const FIVE_PULL_COST = SINGLE_PULL_COST * 5;
export const DUPLICATE_REFUND = Math.round(SINGLE_PULL_COST * DUPLICATE_REFUND_RATE);
export const ACT_CLEAR_REWARD_DIAMONDS = {
	1: SINGLE_PULL_COST * (ACT_CLEAR_REWARD_PULLS[1] || 0),
	2: SINGLE_PULL_COST * (ACT_CLEAR_REWARD_PULLS[2] || 0),
	3: SINGLE_PULL_COST * (ACT_CLEAR_REWARD_PULLS[3] || 0),
};
export const CLEAR_REWARD_DIAMONDS =
	ACT_CLEAR_REWARD_DIAMONDS[1] + ACT_CLEAR_REWARD_DIAMONDS[2] + ACT_CLEAR_REWARD_DIAMONDS[3];

export const YONGYE_PACK_IDS = ['xinx2', 'xinx1', 'xinxfenyu', 'xinxhuaijiu'];

export const YONGYE_STARTER_PACKS = [
	{
		packId: 'xinx2',
		name: '永夜之始',
		enName: 'STARLIGHT GENESIS',
		badge: '始源星轨包',
		theme: 'starlight',
		tagline: '星穹启幕 · 异世旅者',
	},
	{
		packId: 'xinx1',
		name: '杏雅三国',
		enName: 'AZURE CHRONICLES',
		badge: '杏雅典藏包',
		theme: 'celadon',
		tagline: '青瓷墨韵 · 乱世群英',
	},
	{
		packId: 'xinxfenyu',
		name: '风雨如晦',
		enName: 'STORM & ECLIPSE',
		badge: '风雨雷霆包',
		theme: 'storm',
		tagline: '风雨交织 · 暗夜惊雷',
	},
	{
		packId: 'xinxhuaijiu',
		name: '武将修改',
		enName: 'REFORGED LEGACY',
		badge: '重铸典籍包',
		theme: 'ember',
		tagline: '旧将新锋 · 炽焰重塑',
	},
];

export const GACHA_POOL_SCOPE_LABELS = {
	inherit: '当前游戏将池（同身份/对决）',
	yongye_only: '仅永夜之境武将',
	all: '全部已载入武将',
	custom: '自定义勾选将包',
};

export const GACHA_RARITY_META = {
	legend: {
		id: 'legend',
		label: '传说',
		stars: 5,
		rank: 4,
		color: '#ffd666',
		glow: 'rgba(255, 206, 84, 0.85)',
		beam: 'linear-gradient(180deg, rgba(255, 246, 204, 0.98), rgba(255, 196, 61, 0.72), rgba(245, 130, 32, 0))',
		particleColors: ['#fff6cc', '#ffd666', '#ffb703', '#ff8c42'],
		meteorHead: '#fff9db',
		meteorTail: '#ffb703',
	},
	epic: {
		id: 'epic',
		label: '史诗',
		stars: 4,
		rank: 3,
		color: '#d8b4fe',
		glow: 'rgba(192, 132, 252, 0.85)',
		beam: 'linear-gradient(180deg, rgba(245, 224, 255, 0.96), rgba(186, 104, 255, 0.72), rgba(124, 58, 237, 0))',
		particleColors: ['#f5e0ff', '#d8b4fe', '#a855f7', '#e879f9'],
		meteorHead: '#f5e0ff',
		meteorTail: '#a855f7',
	},
	rare: {
		id: 'rare',
		label: '精品',
		stars: 3,
		rank: 2,
		color: '#7dd3fc',
		glow: 'rgba(56, 189, 248, 0.8)',
		beam: 'linear-gradient(180deg, rgba(224, 247, 255, 0.95), rgba(56, 189, 248, 0.68), rgba(14, 116, 144, 0))',
		particleColors: ['#e0f7ff', '#7dd3fc', '#38bdf8', '#67e8f9'],
		meteorHead: '#e0f7ff',
		meteorTail: '#38bdf8',
	},
	common: {
		id: 'common',
		label: '普通',
		stars: 2,
		rank: 1,
		color: '#6ee7b7',
		glow: 'rgba(52, 211, 153, 0.72)',
		beam: 'linear-gradient(180deg, rgba(220, 252, 231, 0.92), rgba(52, 211, 153, 0.58), rgba(16, 185, 129, 0))',
		particleColors: ['#dcfce7', '#6ee7b7', '#34d399', '#a7f3d0'],
		meteorHead: '#dcfce7',
		meteorTail: '#34d399',
	},
	junk: {
		id: 'junk',
		label: '凡品',
		stars: 2,
		rank: 0,
		color: '#cbd5e1',
		glow: 'rgba(148, 163, 184, 0.65)',
		beam: 'linear-gradient(180deg, rgba(241, 245, 249, 0.9), rgba(148, 163, 184, 0.5), rgba(71, 85, 105, 0))',
		particleColors: ['#f8fafc', '#cbd5e1', '#94a3b8'],
		meteorHead: '#f8fafc',
		meteorTail: '#94a3b8',
	},
};

/**
 * 简易可复现哈希与 Mulberry32 PRNG（用于每周限免确定性抽取）
 */
function hashString(str) {
	let h = 2166136261 >>> 0;
	for (let i = 0; i < str.length; i++) {
		h ^= str.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return h >>> 0;
}

function createMulberry32(seed) {
	let a = seed >>> 0;
	return function () {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/**
 * 计算本地时间 ISO 周标识（每周一 00:00 切换）以及距下周一 00:00 的剩余毫秒数
 */
export function getIsoWeekBoundary(now = new Date()) {
	const d = new Date(now.getTime());
	const dayOfWeek = (d.getDay() + 6) % 7; // Monday = 0, Sunday = 6
	const weekStart = new Date(d.getFullYear(), d.getMonth(), d.getDate() - dayOfWeek, 0, 0, 0, 0);
	const nextWeekStart = new Date(
		weekStart.getFullYear(),
		weekStart.getMonth(),
		weekStart.getDate() + 7,
		0,
		0,
		0,
		0
	);

	// ISO 周数计算：取本周周四所在的年份与周序
	const thursday = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 3);
	const isoYear = thursday.getFullYear();
	const jan4 = new Date(isoYear, 0, 4);
	const jan4Day = (jan4.getDay() + 6) % 7;
	const firstMonday = new Date(isoYear, 0, 4 - jan4Day);
	const weekNo = Math.floor((weekStart.getTime() - firstMonday.getTime()) / (7 * 86400000)) + 1;
	const weekKey = `${isoYear}-W${String(weekNo).padStart(2, '0')}`;

	return {
		weekKey,
		weekStartAt: weekStart.getTime(),
		resetAt: nextWeekStart.getTime(),
		remainingMs: Math.max(0, nextWeekStart.getTime() - d.getTime()),
	};
}

export function formatRemainingTime(ms) {
	const totalSec = Math.max(0, Math.floor(ms / 1000));
	const days = Math.floor(totalSec / 86400);
	const hours = Math.floor((totalSec % 86400) / 3600);
	const mins = Math.floor((totalSec % 3600) / 60);
	if (days > 0) return `${days}天 ${hours}小时`;
	if (hours > 0) return `${hours}小时 ${mins}分`;
	return `${Math.max(1, mins)}分钟`;
}

/**
 * 解析武将原生稀有度（legend / epic / rare / common / junk）
 */
export function getCharacterRarity(lib, game, charId) {
	if (!charId) return 'common';
	try {
		if (typeof game?.getRarity === 'function') {
			const r = game.getRarity(charId);
			if (r && GACHA_RARITY_META[r]) return r;
		}
	} catch {}

	const rank = lib?.rank?.rarity;
	if (rank) {
		for (const key of ['legend', 'epic', 'rare', 'junk', 'common']) {
			if (Array.isArray(rank[key]) && rank[key].includes(charId)) {
				return key;
			}
		}
	}

	const info = lib?.character?.[charId];
	const tags = Array.isArray(info) ? info[4] || [] : info?.trashBin || [];
	if (Array.isArray(tags)) {
		for (const key of ['legend', 'epic', 'rare', 'junk', 'common']) {
			if (tags.includes(key)) return key;
		}
	}
	return 'common';
}

export function getRarityMeta(rarity) {
	return GACHA_RARITY_META[rarity] || GACHA_RARITY_META.common;
}

/**
 * 基础可出战武将过滤（剔除隐藏将、Boss 将、小皮将与全局禁将）
 */
function isPlayableCharacter(lib, charId, bannedSet, { checkForbidAi = false, checkDisabled = false } = {}) {
	const info = lib?.character?.[charId];
	if (!info) return false;
	if (bannedSet?.has(charId)) return false;

	if (info.isMinskin || info.isHiddenInStoneMode || info.isUnseen) return false;
	if ((info.isBoss || info.isHiddenBoss) && !info.isBossAllowed) return false;

	const tags = Array.isArray(info) ? info[4] || [] : info.trashBin || [];
	if (Array.isArray(tags)) {
		if (tags.includes('unseen') || tags.includes('minskin')) return false;
		if (tags.includes('boss') && !info.isBossAllowed) return false;
		if (checkForbidAi && tags.includes('forbidai')) return false;
	}

	if (checkDisabled && typeof lib?.filter?.characterDisabled === 'function') {
		try {
			if (lib.filter.characterDisabled(charId)) return false;
		} catch {}
	}
	return true;
}

/**
 * 读取指定武将包中的有效可出战武将（不依赖 lib.config.characters 是否勾选，用于永夜初始四包与每周限免）
 */
export function getPackValidCharacters(lib, packId) {
	const pack = lib?.characterPack?.[packId];
	if (!pack) return [];
	const bannedSet = new Set(lib?.config?.banned || []);
	const list = [];
	for (const charId of Object.keys(pack)) {
		if (isPlayableCharacter(lib, charId, bannedSet, { checkForbidAi: false, checkDisabled: false })) {
			list.push(charId);
		}
	}
	return list;
}

/**
 * 读取当前每周限免的 5 名永夜之境武将（每周一 00:00 按确定性种子自动刷新）
 */
export function getWeeklyFreeInfo(lib, now = new Date()) {
	const boundary = getIsoWeekBoundary(now);
	const seen = new Set();
	const allYongye = [];
	for (const packId of YONGYE_PACK_IDS) {
		for (const charId of getPackValidCharacters(lib, packId)) {
			if (!seen.has(charId)) {
				seen.add(charId);
				allYongye.push(charId);
			}
		}
	}
	allYongye.sort();

	const rng = createMulberry32(hashString(`yyjl_gacha_weekly_v1_${boundary.weekKey}`));
	const copy = [...allYongye];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(rng() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}

	const characters = copy.slice(0, Math.min(WEEKLY_FREE_COUNT, copy.length));
	return {
		...boundary,
		characters,
		totalYongyeCount: allYongye.length,
	};
}

/**
 * 检查扩展设置中是否启用了原版「自定义勾选抽卡将包」自由模式（默认关闭）
 */
export function isCustomGachaPoolEnabled(lib) {
	return Boolean(lib?.config?.[GACHA_ENABLE_CUSTOM_POOL_CONFIG_KEY]);
}

/**
 * 获取抽卡底池范围配置与自定义将包列表
 */
export function getGachaPoolScope(lib) {
	const raw = lib?.config?.[GACHA_POOL_SCOPE_CONFIG_KEY];
	if (raw === 'custom' && !isCustomGachaPoolEnabled(lib)) {
		return 'inherit';
	}
	if (raw && GACHA_POOL_SCOPE_LABELS[raw]) return raw;
	return 'inherit';
}

export function setGachaPoolScope(lib, game, scope) {
	let valid = GACHA_POOL_SCOPE_LABELS[scope] ? scope : 'inherit';
	if (valid === 'custom' && !isCustomGachaPoolEnabled(lib)) {
		valid = 'inherit';
	}
	lib.config[GACHA_POOL_SCOPE_CONFIG_KEY] = valid;
	game.saveConfig(GACHA_POOL_SCOPE_CONFIG_KEY, valid);
	return valid;
}

export function getGachaCustomPacks(lib) {
	const raw = lib?.config?.[GACHA_CUSTOM_PACKS_KEY];
	return Array.isArray(raw) ? raw.filter(Boolean) : [];
}

export function setGachaCustomPacks(lib, game, packIds) {
	const unique = Array.from(new Set((Array.isArray(packIds) ? packIds : []).filter(Boolean)));
	lib.config[GACHA_CUSTOM_PACKS_KEY] = unique;
	game.saveConfig(GACHA_CUSTOM_PACKS_KEY, unique);
	return unique;
}

/**
 * 列出所有可供「自选将包」勾选的武将包元数据
 */
export function listAllSelectableGachaPacks(lib) {
	const packs = [];
	const seen = new Set();
	const bannedSet = new Set(lib?.config?.banned || []);

	const pushPack = packId => {
		if (!packId || seen.has(packId)) return;
		const pack = lib?.characterPack?.[packId];
		if (!pack) return;
		let count = 0;
		for (const charId of Object.keys(pack)) {
			if (isPlayableCharacter(lib, charId, bannedSet)) count++;
		}
		if (count <= 0) return;
		seen.add(packId);
		const labelHtml = lib?.translate?.[`${packId}_character_config`] || packId;
		packs.push({
			id: packId,
			labelHtml,
			count,
			isYongye: YONGYE_PACK_IDS.includes(packId),
		});
	};

	// 永夜四包置顶便于快速勾选
	for (const id of YONGYE_PACK_IDS) pushPack(id);
	for (const id of lib?.config?.all?.characters || []) pushPack(id);
	for (const id of lib?.config?.characters || []) pushPack(id);
	for (const id of Object.keys(lib?.characterPack || {})) pushPack(id);

	return packs;
}

/**
 * 构建当前抽卡池子的详细信息（有效底池 + 底池过小保护 + UP 将包并集）
 * 规则：
 * - 常规 3 档底池（inherit / yongye_only / all）若有效武将不足 MIN_GACHA_POOL_SIZE(30)，自动补入永夜四包兜底
 * - 当扩展设置开启原版自定义勾选将包并选中 custom 时，尊重用户手动勾选不强制补池（空池除外）
 * - 若已设置 UP 将包，最终有效抽卡池 = 底池 ∪ UP 将包
 */
export function getGachaPoolDetails(
	lib,
	{ scopeOverride = null, customPacksOverride = null, upPackId = undefined, profile = null } = {}
) {
	const customEnabled = isCustomGachaPoolEnabled(lib);
	let scope = scopeOverride || getGachaPoolScope(lib);
	if (scope === 'custom' && !customEnabled) {
		scope = 'inherit';
	}
	const enabledPacks = Array.isArray(lib?.config?.characters) ? lib.config.characters : [];
	const customPacks = Array.isArray(customPacksOverride) ? customPacksOverride : getGachaCustomPacks(lib);
	const effectiveScope = scope === 'custom' && !customPacks.length ? 'inherit' : scope;

	const bannedSet = new Set(
		effectiveScope === 'inherit'
			? [
					...(lib?.config?.forbidai || []),
					...(lib?.config?.forbidai_user || []),
					...(lib?.config?.identity_banned || []),
					...(lib?.config?.versus_banned || []),
					...(lib?.config?.banned || []),
			  ]
			: [...(lib?.config?.banned || [])]
	);

	const checkStrict = effectiveScope === 'inherit';
	const seenBase = new Set();
	const basePool = [];

	for (const [packName, pack] of Object.entries(lib?.characterPack || {})) {
		if (!pack) continue;
		if (effectiveScope === 'yongye_only' && !YONGYE_PACK_IDS.includes(packName)) continue;
		if (effectiveScope === 'custom' && !customPacks.includes(packName)) continue;
		if (effectiveScope === 'inherit' && enabledPacks.length && !enabledPacks.includes(packName)) {
			continue;
		}
		for (const charId of Object.keys(pack)) {
			if (seenBase.has(charId)) continue;
			if (
				!isPlayableCharacter(lib, charId, bannedSet, {
					checkForbidAi: checkStrict,
					checkDisabled: checkStrict,
				})
			) {
				continue;
			}
			seenBase.add(charId);
			basePool.push(charId);
		}
	}

	let minPoolProtected = false;
	const rawBaseCount = basePool.length;
	const needsMinProtection = effectiveScope !== 'custom' && basePool.length < MIN_GACHA_POOL_SIZE;

	if (needsMinProtection || !basePool.length) {
		const beforeCount = basePool.length;
		for (const packId of YONGYE_PACK_IDS) {
			for (const charId of getPackValidCharacters(lib, packId)) {
				if (!seenBase.has(charId)) {
					seenBase.add(charId);
					basePool.push(charId);
				}
			}
		}
		if (needsMinProtection && basePool.length > beforeCount) {
			minPoolProtected = true;
		}
	}

	if (!basePool.length) {
		for (const charId of Object.keys(lib?.character || {})) {
			if (isPlayableCharacter(lib, charId, new Set())) {
				basePool.push(charId);
				seenBase.add(charId);
				if (basePool.length >= 60) break;
			}
		}
	}

	// 合并当前 UP 将包（底池 ∪ UP 包）
	const resolvedProfile = upPackId === undefined ? profile || loadGachaProfile(lib) : null;
	const targetUpPackId = upPackId !== undefined ? upPackId : resolvedProfile?.upPackId || null;
	const upPackChars = targetUpPackId ? getPackValidCharacters(lib, targetUpPackId) : [];
	const validUpPackId = upPackChars.length > 0 ? targetUpPackId : null;

	const seenAll = new Set(seenBase);
	const pool = [...basePool];
	for (const charId of upPackChars) {
		if (!seenAll.has(charId)) {
			seenAll.add(charId);
			pool.push(charId);
		}
	}

	if (typeof lib?.sort?.character === 'function') {
		basePool.sort(lib.sort.character);
		upPackChars.sort(lib.sort.character);
		pool.sort(lib.sort.character);
	}

	return {
		pool,
		basePool,
		rawBaseCount,
		upPackId: validUpPackId,
		upPackChars,
		effectiveScope,
		minPoolProtected,
	};
}

/**
 * 构建当前抽卡池子的有效武将列表（兼容原有签名，自动包含底池保护与 UP 将包并集）
 */
export function getGachaPool(lib, scopeOverride = null, customPacksOverride = null) {
	return getGachaPoolDetails(lib, { scopeOverride, customPacksOverride }).pool;
}

/**
 * 创建/读写/重置抽卡模式独立档案（向后兼容 v1 老存档，自动补齐 UP 定轨与永夜星屑字段）
 */
export function createEmptyGachaProfile() {
	return {
		version: 1,
		starterClaimed: false,
		starterPending: null, // [{ packId, charId, opened }]
		diamonds: INITIAL_GACHA_DIAMONDS,
		stardust: 0,
		totalStardustEarned: 0,
		upPackId: null,
		upCharId: null,
		upPity: 0,
		upCharGuaranteed: false,
		ownedCharacters: [],
		totalPulls: 0,
		totalDuplicates: 0,
		totalDiamondsEarned: INITIAL_GACHA_DIAMONDS,
		history: [], // [{ at, charId, rarity, isNew, refund, stardust, source }]
	};
}

export function loadGachaProfile(lib) {
	const raw = lib?.config?.[GACHA_PROFILE_KEY];
	if (raw && typeof raw === 'object' && raw.version === 1) {
		const maxPity = Math.max(0, UP_PITY_THRESHOLD - 1);
		return {
			version: 1,
			starterClaimed: Boolean(raw.starterClaimed),
			starterPending: Array.isArray(raw.starterPending)
				? raw.starterPending.map(item => ({ ...item }))
				: null,
			diamonds: Math.max(0, Number(raw.diamonds) || 0),
			stardust: Math.max(0, Math.floor(Number(raw.stardust) || 0)),
			totalStardustEarned: Math.max(0, Math.floor(Number(raw.totalStardustEarned) || 0)),
			upPackId: typeof raw.upPackId === 'string' && raw.upPackId ? raw.upPackId : null,
			upCharId: typeof raw.upCharId === 'string' && raw.upCharId ? raw.upCharId : null,
			upPity: Math.max(0, Math.min(maxPity, Math.floor(Number(raw.upPity) || 0))),
			upCharGuaranteed: Boolean(raw.upCharGuaranteed),
			ownedCharacters: Array.isArray(raw.ownedCharacters) ? [...new Set(raw.ownedCharacters)] : [],
			totalPulls: Math.max(0, Number(raw.totalPulls) || 0),
			totalDuplicates: Math.max(0, Number(raw.totalDuplicates) || 0),
			totalDiamondsEarned: Math.max(0, Number(raw.totalDiamondsEarned) || 0),
			history: Array.isArray(raw.history) ? raw.history.map(h => ({ ...h })) : [],
		};
	}
	return createEmptyGachaProfile();
}

export function saveGachaProfile(lib, game, profile) {
	const snapshot = JSON.parse(JSON.stringify(profile || createEmptyGachaProfile()));
	lib.config[GACHA_PROFILE_KEY] = snapshot;
	game.saveConfig(GACHA_PROFILE_KEY, snapshot);
	return snapshot;
}

export function resetGachaProfile(lib, game) {
	return saveGachaProfile(lib, game, createEmptyGachaProfile());
}

/**
 * 从抽卡模式「已拥有武将」中删除指定武将（即时落库）
 */
export function removeOwnedCharacter(lib, game, charId, profile = null) {
	if (!charId) return { ok: false, reason: 'invalid' };
	const target = profile || loadGachaProfile(lib);
	const list = Array.isArray(target.ownedCharacters) ? target.ownedCharacters : [];
	const idx = list.indexOf(charId);
	if (idx === -1) {
		return { ok: false, reason: 'not_owned', profile: target };
	}
	list.splice(idx, 1);
	target.ownedCharacters = list;
	saveGachaProfile(lib, game, target);
	return {
		ok: true,
		removed: charId,
		profile: target,
	};
}

/**
 * 从抽卡模式「已拥有武将」中批量删除多名武将（单次落库）
 */
export function removeOwnedCharacters(lib, game, charIds, profile = null) {
	const ids = Array.isArray(charIds) ? charIds.filter(Boolean) : [];
	if (!ids.length) return { ok: false, reason: 'invalid', removed: [] };
	const target = profile || loadGachaProfile(lib);
	const list = Array.isArray(target.ownedCharacters) ? target.ownedCharacters : [];
	const removeSet = new Set(ids);
	const removed = [];
	const nextList = [];
	for (const id of list) {
		if (removeSet.has(id)) {
			removed.push(id);
		} else {
			nextList.push(id);
		}
	}
	if (!removed.length) {
		return { ok: false, reason: 'not_owned', removed: [], profile: target };
	}
	target.ownedCharacters = nextList;
	saveGachaProfile(lib, game, target);
	return {
		ok: true,
		removed,
		profile: target,
	};
}

/**
 * 准备初次进入的 4 个初始卡包（持久化防 SL）
 * 严格从 永夜之始 / 杏雅三国 / 风雨如晦 / 武将修改 各抽 1 名有效武将
 */
export function prepareStarterPacks(lib, game, profile) {
	const fallbackPool = getGachaPool(lib, 'yongye_only');
	const used = new Set();

	const hasValidPending =
		Array.isArray(profile.starterPending) &&
		profile.starterPending.length === YONGYE_STARTER_PACKS.length &&
		profile.starterPending.every(p => p?.charId && lib?.character?.[p.charId]);

	if (!hasValidPending) {
		const pending = YONGYE_STARTER_PACKS.map(meta => {
			let candidates = getPackValidCharacters(lib, meta.packId).filter(id => !used.has(id));
			if (!candidates.length) {
				candidates = getPackValidCharacters(lib, meta.packId);
			}
			if (!candidates.length) {
				candidates = fallbackPool.filter(id => !used.has(id));
			}
			if (!candidates.length) {
				candidates = Object.keys(lib?.character || {});
			}
			const charId = candidates[Math.floor(Math.random() * candidates.length)] || 'caocao';
			used.add(charId);
			return {
				packId: meta.packId,
				charId,
				opened: false,
			};
		});
		profile.starterPending = pending;
		saveGachaProfile(lib, game, profile);
	}

	return profile.starterPending.map((entry, index) => {
		const packMeta = YONGYE_STARTER_PACKS[index] || YONGYE_STARTER_PACKS[0];
		const rarity = getCharacterRarity(lib, game, entry.charId);
		return {
			index,
			packId: packMeta.packId,
			packName: packMeta.name,
			packEnName: packMeta.enName,
			packBadge: packMeta.badge,
			packTagline: packMeta.tagline,
			theme: packMeta.theme,
			charId: entry.charId,
			rarity,
			rarityMeta: getRarityMeta(rarity),
			isNew: true,
			refund: 0,
			opened: Boolean(entry.opened),
		};
	});
}

/**
 * 标记单个初始包已撕开（即时落库，刷新不丢进度）
 */
export function markStarterPackOpened(lib, game, profile, index) {
	if (!Array.isArray(profile.starterPending) || !profile.starterPending[index]) return;
	profile.starterPending[index].opened = true;
	const charId = profile.starterPending[index].charId;
	if (charId && !profile.ownedCharacters.includes(charId)) {
		profile.ownedCharacters.push(charId);
	}
	saveGachaProfile(lib, game, profile);
}

/**
 * 提交全部 4 个初始卡包并完成新手引导
 */
export function commitStarterPacks(lib, game, profile) {
	const now = Date.now();
	for (const entry of profile.starterPending || []) {
		if (!entry?.charId) continue;
		if (!profile.ownedCharacters.includes(entry.charId)) {
			profile.ownedCharacters.push(entry.charId);
		}
		const alreadyLogged = profile.history.some(
			h => h.source === 'starter' && h.charId === entry.charId
		);
		if (!alreadyLogged) {
			profile.history.unshift({
				at: now,
				charId: entry.charId,
				rarity: getCharacterRarity(lib, game, entry.charId),
				isNew: true,
				refund: 0,
				source: 'starter',
			});
		}
	}
	profile.starterClaimed = true;
	profile.starterPending = null;
	profile.history = profile.history.slice(0, 200);
	saveGachaProfile(lib, game, profile);
	return profile;
}

/**
 * 设置或清空当前 UP 将包与包内指定 UP 武将（即时落库）
 * 规则：
 * - 切换 UP 将包时保留 50 抽保底水位（upPity）不惩罚玩家
 * - 更换指定 UP 武将或清空 UP 将包时，重置大保底标记（upCharGuaranteed）防垫刀套利
 */
export function setGachaUpTarget(lib, game, { upPackId = null, upCharId = null } = {}, profile = null) {
	const target = profile || loadGachaProfile(lib);
	const prevPackId = target.upPackId || null;
	const prevCharId = target.upCharId || null;

	let nextPackId = null;
	let nextPackChars = [];
	if (typeof upPackId === 'string' && upPackId) {
		const validChars = getPackValidCharacters(lib, upPackId);
		if (validChars.length > 0) {
			nextPackId = upPackId;
			nextPackChars = validChars;
		}
	}

	let nextCharId = null;
	if (nextPackId && typeof upCharId === 'string' && upCharId && nextPackChars.includes(upCharId)) {
		nextCharId = upCharId;
	}

	if (nextPackId !== prevPackId || nextCharId !== prevCharId || !nextCharId) {
		target.upCharGuaranteed = false;
	}

	target.upPackId = nextPackId;
	target.upCharId = nextCharId;
	saveGachaProfile(lib, game, target);

	return {
		ok: true,
		upPackId: nextPackId,
		upCharId: nextCharId,
		upPity: target.upPity || 0,
		upCharGuaranteed: Boolean(target.upCharGuaranteed),
		profile: target,
	};
}

/**
 * 读取当前 UP 定轨实时状态（供抽卡大厅、UP 设置弹窗与卡池详情统一展示）
 */
export function getGachaUpStatus(lib, profile = null) {
	const target = profile || loadGachaProfile(lib);
	const ownedSet = new Set(target?.ownedCharacters || []);
	const rawPackId = target?.upPackId || null;
	const packChars = rawPackId ? getPackValidCharacters(lib, rawPackId) : [];
	const hasUpPack = packChars.length > 0;
	const upPackId = hasUpPack ? rawPackId : null;
	const upPackLabelHtml = upPackId ? lib?.translate?.[`${upPackId}_character_config`] || upPackId : null;
	const upPackOwnedCount = hasUpPack ? packChars.filter(id => ownedSet.has(id)).length : 0;
	const upPackTotalCount = packChars.length;
	const upPackUnownedCount = Math.max(0, upPackTotalCount - upPackOwnedCount);

	const rawCharId = target?.upCharId || null;
	const upCharId = hasUpPack && rawCharId && packChars.includes(rawCharId) ? rawCharId : null;
	const upCharOwned = Boolean(upCharId && ownedSet.has(upCharId));
	const upPity = Math.max(0, Math.min(UP_PITY_THRESHOLD - 1, Math.floor(Number(target?.upPity) || 0)));
	const pityRemaining = Math.max(1, UP_PITY_THRESHOLD - upPity);
	const upCharGuaranteed = UP_PITY_CHAR_CHANCE < 1 && Boolean(target?.upCharGuaranteed && upCharId && !upCharOwned);

	return {
		hasUpPack,
		upPackId,
		upPackLabelHtml,
		upPackChars: packChars,
		upPackOwnedCount,
		upPackTotalCount,
		upPackUnownedCount,
		upCharId,
		upCharOwned,
		upPity,
		pityThreshold: UP_PITY_THRESHOLD,
		pityRemaining,
		upCharGuaranteed,
	};
}

/**
 * 消耗永夜星屑自选兑换当前有效卡池中任意 1 名未拥有武将（即时落库）
 */
export function exchangeCharacterWithStardust(lib, game, charId, profile = null) {
	if (!charId || !lib?.character?.[charId]) {
		return { ok: false, reason: 'invalid_character' };
	}
	const target = profile || loadGachaProfile(lib);
	const currentStardust = Math.max(0, Math.floor(Number(target.stardust) || 0));
	if (currentStardust < STARDUST_EXCHANGE_COST) {
		return {
			ok: false,
			reason: 'insufficient_stardust',
			required: STARDUST_EXCHANGE_COST,
			current: currentStardust,
		};
	}
	if ((target.ownedCharacters || []).includes(charId)) {
		return { ok: false, reason: 'already_owned' };
	}
	const poolDetails = getGachaPoolDetails(lib, { profile: target });
	if (!poolDetails.pool.includes(charId)) {
		return { ok: false, reason: 'not_in_pool' };
	}

	target.stardust = currentStardust - STARDUST_EXCHANGE_COST;
	target.ownedCharacters = Array.isArray(target.ownedCharacters) ? target.ownedCharacters : [];
	target.ownedCharacters.push(charId);
	if (charId === target.upCharId) {
		target.upCharGuaranteed = false;
	}

	const rarity = getCharacterRarity(lib, game, charId);
	target.history = Array.isArray(target.history) ? target.history : [];
	target.history.unshift({
		at: Date.now(),
		charId,
		rarity,
		isNew: true,
		refund: 0,
		stardust: -STARDUST_EXCHANGE_COST,
		source: 'stardust_exchange',
	});
	target.history = target.history.slice(0, 200);
	saveGachaProfile(lib, game, target);

	return {
		ok: true,
		charId,
		rarity,
		cost: STARDUST_EXCHANGE_COST,
		stardustAfter: target.stardust,
		profile: target,
	};
}

/**
 * 执行 1 次五连抽（立即扣钻并落库防 SL）
 * 规则：
 * - 有效卡池 = 底池 ∪ UP 将包（常规底池不足 30 将时自动补入永夜四包）
 * - 克制 UP 提升：指定 UP 单将每抽 +0.1% 直出，UP 将包每抽 +0.6% 提升，其余走有效卡池等概率
 * - 50 抽保底：每 50 抽必出 1 名 UP 未拥有武将；若已指定未拥有 UP 武将，触发保底时 100% 必出该武将，且抽到 UP 包内其他武将不重置保底（仅提前出该指定 UP 武将或触发保底时重置）
 * - 重复武将：返还 80 钻 + 1 枚永夜星屑（不重置 50 抽保底）
 */
export function executeFivePull(lib, game, profile) {
	if (!profile || profile.diamonds < FIVE_PULL_COST) {
		return { ok: false, reason: 'insufficient_diamonds', required: FIVE_PULL_COST };
	}
	const poolDetails = getGachaPoolDetails(lib, { profile });
	const pool = poolDetails.pool;
	if (!pool.length) {
		return { ok: false, reason: 'empty_pool' };
	}

	const upPackChars = poolDetails.upPackChars;
	const hasUpPack = upPackChars.length > 0;
	const upPackSet = new Set(upPackChars);
	const upCharId = hasUpPack && profile.upCharId && upPackSet.has(profile.upCharId) ? profile.upCharId : null;

	profile.diamonds -= FIVE_PULL_COST;
	profile.stardust = Math.max(0, Math.floor(Number(profile.stardust) || 0));
	profile.totalStardustEarned = Math.max(0, Math.floor(Number(profile.totalStardustEarned) || 0));
	profile.upPity = Math.max(0, Math.min(UP_PITY_THRESHOLD - 1, Math.floor(Number(profile.upPity) || 0)));
	profile.upCharGuaranteed = Boolean(profile.upCharGuaranteed);

	const ownedSet = new Set(profile.ownedCharacters);
	const results = [];
	let totalRefund = 0;
	let totalStardustEarned = 0;
	let newCount = 0;
	let upPityTriggeredCount = 0;
	let highestRarity = 'common';
	let highestRank = -1;
	const now = Date.now();

	for (let i = 0; i < 5; i++) {
		const nextPity = profile.upPity + 1;
		const unownedInUp = hasUpPack ? upPackChars.filter(id => !ownedSet.has(id)) : [];
		const unownedInPool = pool.filter(id => !ownedSet.has(id));
		const upCharUnowned = Boolean(upCharId && !ownedSet.has(upCharId));

		let charId = null;
		let source = 'five_pull';
		let triggeredUpPity = false;

		if (hasUpPack && nextPity >= UP_PITY_THRESHOLD) {
			if (unownedInUp.length > 0) {
				triggeredUpPity = true;
				upPityTriggeredCount += 1;
				if (upCharUnowned) {
					if (UP_PITY_CHAR_CHANCE >= 1 || profile.upCharGuaranteed || Math.random() < UP_PITY_CHAR_CHANCE) {
						charId = upCharId;
						source = UP_PITY_CHAR_CHANCE < 1 && profile.upCharGuaranteed ? 'up_guaranteed' : 'up_pity_char';
						profile.upCharGuaranteed = false;
					} else {
						const others = unownedInUp.filter(id => id !== upCharId);
						if (others.length > 0) {
							charId = others[Math.floor(Math.random() * others.length)];
							profile.upCharGuaranteed = true;
							source = 'up_pity';
						} else {
							charId = upCharId;
							profile.upCharGuaranteed = false;
							source = 'up_pity_char';
						}
					}
				} else {
					charId = unownedInUp[Math.floor(Math.random() * unownedInUp.length)];
					source = 'up_pity';
				}
			} else if (unownedInPool.length > 0) {
				triggeredUpPity = true;
				upPityTriggeredCount += 1;
				charId = unownedInPool[Math.floor(Math.random() * unownedInPool.length)];
				source = 'pool_pity';
			} else {
				charId = pool[Math.floor(Math.random() * pool.length)];
				source = 'five_pull';
			}
		} else {
			const r = Math.random();
			const charBonus = upCharId ? UP_CHAR_BONUS_RATE : 0;
			const packBonus = hasUpPack ? UP_PACK_BONUS_RATE : 0;
			if (charBonus > 0 && r < charBonus) {
				charId = upCharId;
				source = 'up_char_rate';
			} else if (packBonus > 0 && r < charBonus + packBonus) {
				charId = upPackChars[Math.floor(Math.random() * upPackChars.length)];
				source = 'up_pack_rate';
			} else {
				charId = pool[Math.floor(Math.random() * pool.length)];
				source = 'five_pull';
			}
		}

		const rarity = getCharacterRarity(lib, game, charId);
		const rarityMeta = getRarityMeta(rarity);
		const isNew = !ownedSet.has(charId);
		let refund = 0;
		let stardustGain = 0;

		if (isNew) {
			ownedSet.add(charId);
			profile.ownedCharacters.push(charId);
			newCount += 1;

			if (upCharUnowned) {
				if (charId === upCharId || triggeredUpPity) {
					profile.upPity = 0;
					profile.upCharGuaranteed = false;
				} else if (hasUpPack) {
					profile.upPity = nextPity >= UP_PITY_THRESHOLD ? 0 : nextPity;
				}
			} else if (hasUpPack && upPackSet.has(charId)) {
				profile.upPity = 0;
			} else if (source === 'pool_pity') {
				profile.upPity = 0;
			} else if (hasUpPack) {
				profile.upPity = nextPity >= UP_PITY_THRESHOLD ? 0 : nextPity;
			}
		} else {
			refund = DUPLICATE_REFUND;
			stardustGain = STARDUST_PER_DUPLICATE;
			totalRefund += refund;
			totalStardustEarned += stardustGain;
			profile.diamonds += refund;
			profile.stardust += stardustGain;
			profile.totalStardustEarned += stardustGain;
			profile.totalDuplicates += 1;
			if (hasUpPack) {
				profile.upPity = nextPity >= UP_PITY_THRESHOLD ? 0 : nextPity;
			}
		}

		if (rarityMeta.rank > highestRank) {
			highestRank = rarityMeta.rank;
			highestRarity = rarity;
		}

		profile.totalPulls += 1;
		profile.history.unshift({
			at: now,
			charId,
			rarity,
			isNew,
			refund,
			stardust: stardustGain,
			source,
		});

		const isFromUpPack = hasUpPack && upPackSet.has(charId);
		const isDesignatedUpChar = Boolean(upCharId && charId === upCharId);

		results.push({
			index: i,
			charId,
			rarity,
			rarityMeta,
			isNew,
			refund,
			stardustGain,
			source,
			triggeredUpPity,
			isFromUpPack,
			isDesignatedUpChar,
			packName: triggeredUpPity ? '星轨定轨包' : '星轨跃迁包',
			packEnName: triggeredUpPity ? 'UP GUARANTEE PACK' : 'ETERNAL WARP PACK',
			packBadge: triggeredUpPity ? 'UP 保底星匣' : `${rarityMeta.label}星匣`,
			packTagline: triggeredUpPity
				? '定轨回应 · 未拥有降临'
				: isNew
					? '未知星辉 · 即将降临'
					: '共鸣星辉 · 即将显现',
			theme: `rarity_${rarity}`,
		});
	}

	profile.history = profile.history.slice(0, 200);
	saveGachaProfile(lib, game, profile);

	return {
		ok: true,
		results,
		highestRarity,
		highestRarityMeta: getRarityMeta(highestRarity),
		newCount,
		duplicateCount: 5 - newCount,
		totalRefund,
		totalStardustEarned,
		upPityTriggeredCount,
		diamondsAfter: profile.diamonds,
		stardustAfter: profile.stardust,
		upPityAfter: profile.upPity,
		upCharGuaranteedAfter: profile.upCharGuaranteed,
	};
}

/**
 * 读取指定幕通关奖励配置（数值来自 data/gachaConfig.js 的 ACT_CLEAR_REWARD_PULLS）
 */
export function getActClearRewardInfo(act) {
	const actNum = Math.max(1, Math.min(3, Math.round(Number(act) || 1)));
	const pulls = ACT_CLEAR_REWARD_PULLS[actNum] || 0;
	const diamonds = ACT_CLEAR_REWARD_DIAMONDS[actNum] || 0;
	return { act: actNum, pulls, diamonds };
}

/**
 * 通关《永夜将临》指定幕时发放对应抽数晶钻奖励
 */
export function grantActClearDiamonds(lib, game, act, profile) {
	const { act: actNum, pulls, diamonds } = getActClearRewardInfo(act);
	const target = profile || loadGachaProfile(lib);
	target.diamonds = (Number(target.diamonds) || 0) + diamonds;
	target.totalDiamondsEarned = (Number(target.totalDiamondsEarned) || 0) + diamonds;
	saveGachaProfile(lib, game, target);
	return {
		act: actNum,
		pulls,
		awarded: diamonds,
		balance: target.diamonds,
	};
}

/**
 * 兼容导出：通关第三幕奖励发放
 */
export function grantClearDiamonds(lib, game, profile) {
	return grantActClearDiamonds(lib, game, 3, profile);
}

/**
 * 通用晶钻奖励发放（武将首通/进阶赏金、星穹试炼、成就墙里程碑统一调用）
 */
export function grantBonusDiamonds(lib, game, amount, sourceTag = 'bonus', profile = null) {
	const diamonds = Math.max(0, Math.round(Number(amount) || 0));
	const target = profile || loadGachaProfile(lib);
	if (diamonds > 0) {
		target.diamonds = (Number(target.diamonds) || 0) + diamonds;
		target.totalDiamondsEarned = (Number(target.totalDiamondsEarned) || 0) + diamonds;
		saveGachaProfile(lib, game, target);
	}
	return {
		awarded: diamonds,
		sourceTag,
		balance: target.diamonds,
	};
}

/**
 * 汇总抽卡模式当前可供出战的武将池（已拥有 ∪ 本周永夜限免 5 将）
 */
export function getGachaAvailableRoster(lib, profile, now = new Date()) {
	const weeklyInfo = getWeeklyFreeInfo(lib, now);
	const ownedValid = (profile?.ownedCharacters || []).filter(id => Boolean(lib?.character?.[id]));
	const ownedSet = new Set(ownedValid);
	const weeklyFreeSet = new Set(weeklyInfo.characters.filter(id => Boolean(lib?.character?.[id])));

	const merged = [];
	const seen = new Set();
	for (const id of ownedValid) {
		if (!seen.has(id)) {
			seen.add(id);
			merged.push(id);
		}
	}
	for (const id of weeklyFreeSet) {
		if (!seen.has(id)) {
			seen.add(id);
			merged.push(id);
		}
	}

	if (typeof lib?.sort?.character === 'function') {
		merged.sort(lib.sort.character);
	}

	return {
		availablePool: merged,
		ownedSet,
		weeklyFreeSet,
		weeklyInfo,
	};
}
