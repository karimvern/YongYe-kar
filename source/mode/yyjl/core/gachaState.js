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
} from '../data/gachaConfig.js';

export {
	SINGLE_PULL_COST,
	ACT_CLEAR_REWARD_PULLS,
	INITIAL_GACHA_DIAMONDS,
	DUPLICATE_REFUND_RATE,
	WEEKLY_FREE_COUNT,
};

export const GACHA_PROFILE_KEY = 'yyjl_gacha_profile_v1';
export const GACHA_POOL_SCOPE_CONFIG_KEY = 'extension_永夜之境_yyjl_gacha_pool_scope';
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
 * 获取抽卡将池范围配置与自定义将包列表
 */
export function getGachaPoolScope(lib) {
	const raw = lib?.config?.[GACHA_POOL_SCOPE_CONFIG_KEY];
	if (raw && GACHA_POOL_SCOPE_LABELS[raw]) return raw;
	return 'inherit';
}

export function setGachaPoolScope(lib, game, scope) {
	const valid = GACHA_POOL_SCOPE_LABELS[scope] ? scope : 'inherit';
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
 * 构建当前抽卡池子的有效武将列表
 * 默认 inherit 严格对齐 battleManager.getEnemyCharacterPool（当前游戏将池，同身份/对决）
 */
export function getGachaPool(lib, scopeOverride = null, customPacksOverride = null) {
	const scope = scopeOverride || getGachaPoolScope(lib);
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
	const seen = new Set();
	const result = [];

	for (const [packName, pack] of Object.entries(lib?.characterPack || {})) {
		if (!pack) continue;
		if (effectiveScope === 'yongye_only' && !YONGYE_PACK_IDS.includes(packName)) continue;
		if (effectiveScope === 'custom' && !customPacks.includes(packName)) continue;
		if (effectiveScope === 'inherit' && enabledPacks.length && !enabledPacks.includes(packName)) {
			continue;
		}
		for (const charId of Object.keys(pack)) {
			if (seen.has(charId)) continue;
			if (
				!isPlayableCharacter(lib, charId, bannedSet, {
					checkForbidAi: checkStrict,
					checkDisabled: checkStrict,
				})
			) {
				continue;
			}
			seen.add(charId);
			result.push(charId);
		}
	}

	if (!result.length) {
		// 极端配置下兜底永夜四包，避免空池卡死
		for (const packId of YONGYE_PACK_IDS) {
			for (const charId of getPackValidCharacters(lib, packId)) {
				if (!seen.has(charId)) {
					seen.add(charId);
					result.push(charId);
				}
			}
		}
	}

	if (!result.length) {
		for (const charId of Object.keys(lib?.character || {})) {
			if (isPlayableCharacter(lib, charId, new Set())) {
				result.push(charId);
				if (result.length >= 60) break;
			}
		}
	}

	if (typeof lib?.sort?.character === 'function') {
		result.sort(lib.sort.character);
	}
	return result;
}

/**
 * 创建/读写/重置抽卡模式独立档案
 */
export function createEmptyGachaProfile() {
	return {
		version: 1,
		starterClaimed: false,
		starterPending: null, // [{ packId, charId, opened }]
		diamonds: INITIAL_GACHA_DIAMONDS,
		ownedCharacters: [],
		totalPulls: 0,
		totalDuplicates: 0,
		totalDiamondsEarned: INITIAL_GACHA_DIAMONDS,
		history: [], // [{ at, charId, rarity, isNew, refund, source }]
	};
}

export function loadGachaProfile(lib) {
	const raw = lib?.config?.[GACHA_PROFILE_KEY];
	if (raw && typeof raw === 'object' && raw.version === 1) {
		return {
			version: 1,
			starterClaimed: Boolean(raw.starterClaimed),
			starterPending: Array.isArray(raw.starterPending)
				? raw.starterPending.map(item => ({ ...item }))
				: null,
			diamonds: Math.max(0, Number(raw.diamonds) || 0),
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
 * 执行 1 次五连抽（立即扣钻并落库防 SL）
 * 规则：全池等概率独立随机 5 次；已拥有（含本轮内重复）自动返还 80 钻
 */
export function executeFivePull(lib, game, profile) {
	if (!profile || profile.diamonds < FIVE_PULL_COST) {
		return { ok: false, reason: 'insufficient_diamonds', required: FIVE_PULL_COST };
	}
	const pool = getGachaPool(lib);
	if (!pool.length) {
		return { ok: false, reason: 'empty_pool' };
	}

	profile.diamonds -= FIVE_PULL_COST;
	const ownedSet = new Set(profile.ownedCharacters);
	const results = [];
	let totalRefund = 0;
	let newCount = 0;
	let highestRarity = 'common';
	let highestRank = -1;
	const now = Date.now();

	for (let i = 0; i < 5; i++) {
		const charId = pool[Math.floor(Math.random() * pool.length)];
		const rarity = getCharacterRarity(lib, game, charId);
		const rarityMeta = getRarityMeta(rarity);
		const isNew = !ownedSet.has(charId);
		let refund = 0;

		if (isNew) {
			ownedSet.add(charId);
			profile.ownedCharacters.push(charId);
			newCount += 1;
		} else {
			refund = DUPLICATE_REFUND;
			totalRefund += refund;
			profile.diamonds += refund;
			profile.totalDuplicates += 1;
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
			source: 'five_pull',
		});

		results.push({
			index: i,
			charId,
			rarity,
			rarityMeta,
			isNew,
			refund,
			packName: '星轨跃迁包',
			packEnName: 'ETERNAL WARP PACK',
			packBadge: `${rarityMeta.label}星匣`,
			packTagline: isNew ? '未知星辉 · 即将降临' : '共鸣星辉 · 即将显现',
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
		diamondsAfter: profile.diamonds,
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
