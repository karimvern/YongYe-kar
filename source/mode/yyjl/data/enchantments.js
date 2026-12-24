/**
 * 《永夜将临》附魔卡牌机制引擎
 *
 * 通过无名杀原生 player.addGaintag 给手牌打上可见标签（增伤 / 结算 / 回复 / 摸牌），
 * 同时以 _status.yyjlCardEnchants（Map<cardKey, string[]>）保存实体映射，
 * 避免 useCard 前置 lose 清除 gaintag 的竞态，使用触发后立即消耗，非使用离手同步清理。
 */

export const YYJL_ENCHANTMENTS = {
	yyjl_ench_dmg: {
		id: 'yyjl_ench_dmg',
		label: '增伤',
		color: '#f87171',
		desc: '使用此牌时，此牌造成的伤害 +1。',
	},
	yyjl_ench_eff: {
		id: 'yyjl_ench_eff',
		label: '结算',
		color: '#c084fc',
		desc: '使用此牌时，此牌额外结算一次。',
	},
	yyjl_ench_heal: {
		id: 'yyjl_ench_heal',
		label: '回复',
		color: '#4ade80',
		desc: '使用此牌时，你回复 1 点体力。',
	},
	yyjl_ench_draw: {
		id: 'yyjl_ench_draw',
		label: '摸牌',
		color: '#60a5fa',
		desc: '使用此牌时，你摸 2 张牌。',
	},
};

export const YYJL_ENCHANT_IDS = Object.keys(YYJL_ENCHANTMENTS);

const FALLBACK_DAMAGE_CARD_NAMES = new Set([
	'sha',
	'juedou',
	'nanman',
	'wanjian',
	'huogong',
]);

const PURE_RESPONSE_CARD_NAMES = new Set(['shan', 'wuxie']);

function getCardKey(card) {
	if (!card) return null;
	return card.cardid || card;
}

function getCardName(card, get = null) {
	if (!card) return '';
	if (typeof get?.name === 'function') return get.name(card);
	return card.name || '';
}

function getCardType(card, get = null) {
	if (!card) return '';
	if (typeof get?.type === 'function') return get.type(card);
	return card.type || '';
}

function isDamageCard(card, get = null) {
	if (!card) return false;
	if (typeof get?.is?.damageCard === 'function') {
		try {
			return Boolean(get.is.damageCard(card));
		} catch {}
	}
	return FALLBACK_DAMAGE_CARD_NAMES.has(getCardName(card, get));
}

export function ensureEnchantMap(_status) {
	if (!_status) return new Map();
	if (!(_status.yyjlCardEnchants instanceof Map)) {
		_status.yyjlCardEnchants = new Map();
	}
	return _status.yyjlCardEnchants;
}

export function resetEnchantMap(_status) {
	if (!_status) return;
	_status.yyjlCardEnchants = new Map();
}

/**
 * 获取指定卡牌当前已附魔的标签 ID 列表
 */
export function getCardEnchants(card, _status) {
	const key = getCardKey(card);
	if (!key || !(_status?.yyjlCardEnchants instanceof Map)) return [];
	return [...(_status.yyjlCardEnchants.get(key) || [])];
}

/**
 * 智能筛选适用于指定卡牌的附魔集合：
 * - 【影】不可被附魔
 * - 增伤：仅适用于伤害牌
 * - 结算：仅适用于非装备、非延时锦囊、非纯被动响应牌（排除闪/无懈）
 * - 回复 / 摸牌：适用于任意非【影】牌
 */
export function getEligibleEnchantsForCard(card, get = null) {
	if (!card) return [];
	const name = getCardName(card, get);
	if (!name || name === 'yyjl_shadow') return [];

	const type = getCardType(card, get);
	const eligible = [];

	if (isDamageCard(card, get)) {
		eligible.push('yyjl_ench_dmg');
	}
	if (type !== 'equip' && type !== 'delay' && !PURE_RESPONSE_CARD_NAMES.has(name)) {
		eligible.push('yyjl_ench_eff');
	}
	eligible.push('yyjl_ench_heal', 'yyjl_ench_draw');
	return eligible;
}

/**
 * 为单张手牌施加附魔（记录内部 Map + 原生 addGaintag 可见标签 + 战报日志）
 */
export function enchantCard(player, card, { enchantId = null, get = null, game = null, _status = null } = {}) {
	if (!player || !card) return null;
	const eligible = getEligibleEnchantsForCard(card, get);
	if (!eligible.length) return null;

	const map = ensureEnchantMap(_status);
	const key = getCardKey(card);
	const existing = map.get(key) || [];

	let chosenId = enchantId;
	if (chosenId) {
		if (!YYJL_ENCHANTMENTS[chosenId] || existing.includes(chosenId)) return null;
	} else {
		const freshPool = eligible.filter(id => !existing.includes(id));
		if (!freshPool.length) return null;
		chosenId = freshPool[Math.floor(Math.random() * freshPool.length)];
	}

	const def = YYJL_ENCHANTMENTS[chosenId];
	map.set(key, [...existing, chosenId]);

	try {
		player.addGaintag?.([card], chosenId);
	} catch {}
	try {
		game?.log?.(player, '为', card, '附魔了', `#y【${def.label}】`);
	} catch {}

	return { card, enchantId: chosenId, def };
}

/**
 * 随机为玩家手牌中至多 count 张非【影】牌附魔（优先选择尚未附魔的牌）
 */
export function enchantRandomHandCards(player, count = 1, ctx = {}) {
	if (!player || count <= 0) return [];
	const { get = null, _status = null } = ctx;
	const hand =
		typeof player.getCards === 'function'
			? player.getCards('h', c => c && getCardName(c, get) !== 'yyjl_shadow')
			: [];
	if (!hand.length) return [];

	const map = ensureEnchantMap(_status);
	const shuffle = arr => {
		const copy = [...arr];
		for (let i = copy.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[copy[i], copy[j]] = [copy[j], copy[i]];
		}
		return copy;
	};

	// 按已有附魔数升序分组，同组内随机打乱
	const byCount = new Map();
	for (const card of hand) {
		const c = (map.get(getCardKey(card)) || []).length;
		if (!byCount.has(c)) byCount.set(c, []);
		byCount.get(c).push(card);
	}
	const ordered = [];
	for (const cnt of Array.from(byCount.keys()).sort((a, b) => a - b)) {
		ordered.push(...shuffle(byCount.get(cnt)));
	}

	const results = [];
	for (const card of ordered) {
		if (results.length >= count) break;
		const res = enchantCard(player, card, ctx);
		if (res) results.push(res);
	}
	return results;
}

/**
 * 从牌堆随机获得 count 张牌并立即附魔（用于「织星秘匣」等遗物）
 */
export async function gainAndEnchantCardFromPile(player, count = 1, ctx = {}) {
	if (!player || count <= 0) return [];
	const { get = null, game = null, _status = null } = ctx;
	const cards = [];

	if (typeof get?.cardPile === 'function') {
		for (let i = 0; i < count; i++) {
			const c = get.cardPile(card => card && !cards.includes(card) && getCardName(card, get) !== 'yyjl_shadow', void 0, 'random');
			if (c) cards.push(c);
		}
	}
	if (cards.length < count && typeof get?.cards === 'function') {
		const extra = get.cards(count - cards.length);
		for (const c of extra || []) {
			if (c && !cards.includes(c)) cards.push(c);
		}
	}
	if (!cards.length) return [];

	await player.gain(cards, 'gain2');

	const results = [];
	const currentHand = typeof player.getCards === 'function' ? new Set(player.getCards('h')) : null;
	for (const card of cards) {
		if (currentHand && !currentHand.has(card)) continue;
		const res = enchantCard(player, card, { get, game, _status });
		if (res) results.push(res);
	}
	return results;
}

/**
 * 使用牌时提取并消耗该牌的所有附魔记录（防止洗回牌堆后重复触发）
 * @returns {string[]} 按顺序返回所有应触发的附魔 ID
 */
export function consumeCardEnchants(cards, _status) {
	if (!(_status?.yyjlCardEnchants instanceof Map)) return [];
	const list = Array.isArray(cards) ? cards : cards ? [cards] : [];
	const triggered = [];
	for (const card of list) {
		const key = getCardKey(card);
		if (!key) continue;
		const enchants = _status.yyjlCardEnchants.get(key);
		if (Array.isArray(enchants) && enchants.length) {
			triggered.push(...enchants);
			_status.yyjlCardEnchants.delete(key);
		}
	}
	return triggered;
}

/**
 * 非使用离手时同步清理卡牌附魔记录（弃置/被拆/被顺等）
 */
export function cleanupLostCardEnchants(cards, _status) {
	if (!(_status?.yyjlCardEnchants instanceof Map)) return 0;
	const list = Array.isArray(cards) ? cards : cards ? [cards] : [];
	let removed = 0;
	for (const card of list) {
		const key = getCardKey(card);
		if (!key) continue;
		if (_status.yyjlCardEnchants.delete(key)) {
			removed += 1;
		}
	}
	return removed;
}
