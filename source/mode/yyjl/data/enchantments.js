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
	_status.yyjlMuhouLastTurnToken = null;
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
 * - 【蚀影】不可被附魔
 * - 增伤：仅适用于伤害牌
 * - 结算：仅适用于非装备、非延时锦囊、非纯被动响应牌（排除闪/无懈）
 * - 回复 / 摸牌：适用于任意非【蚀影】牌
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
 * 判断指定卡牌是否仍可被施加至少一种新的附魔
 */
export function canEnchantCard(card, get = null, _status = null) {
	if (!card) return false;
	const eligible = getEligibleEnchantsForCard(card, get);
	if (!eligible.length) return false;
	const map = ensureEnchantMap(_status);
	const existing = map.get(getCardKey(card)) || [];
	return eligible.some(id => !existing.includes(id));
}

function formatEnchantCardLabel(card, get = null) {
	if (!card) return '';
	const suit = typeof get?.suit === 'function' ? get.suit(card) : card.suit;
	const num = typeof get?.number === 'function' ? get.number(card) : card.number;
	const suitStr = suit && typeof get?.translation === 'function' ? get.translation(suit) : '';
	const numStr =
		num && typeof get?.strNumber === 'function'
			? get.strNumber(num)
			: num
				? String(num)
				: '';
	const nameStr = typeof get?.translation === 'function' ? get.translation(card) : card.name || '';
	const prefix = `${suitStr}${numStr}`;
	return prefix ? `${prefix}【${nameStr}】` : `【${nameStr}】`;
}

function getCurrentEnchantTurnToken(game = null, _status = null) {
	const curPhase = _status?.event?.getParent?.('phase', true);
	if (curPhase) return curPhase;
	const roundNum = Number(game?.roundNumber || 0);
	if (roundNum > 0) return `round:${roundNum}`;
	return 'gameStart';
}

/**
 * 批量附魔完成后的联动钩子（支持永夜战法【幕后花手】：每回合首次被附魔时，可为这些牌重新选择本次附魔类型）
 */
export async function afterCardsEnchanted(player, results, { get = null, game = null, _status = null } = {}) {
	if (!player || !player.isAlive() || !Array.isArray(results) || !results.length) return results;
	const hasMuhou =
		Boolean(player.hasYyZhanfa?.('yyzf_muhouhuashou')) || Boolean(player.hasSkill?.('yyzf_muhouhuashou'));
	if (!hasMuhou) return results;

	const turnToken = getCurrentEnchantTurnToken(game, _status);
	if (_status && _status.yyjlMuhouLastTurnToken === turnToken) {
		return results;
	}

	const map = ensureEnchantMap(_status);
	const getChoicesForItem = item => {
		if (!item?.card || !item?.enchantId) return [];
		const currentHand = typeof player.getCards === 'function' ? player.getCards('h') : null;
		if (currentHand && !currentHand.includes(item.card)) return [];
		const key = getCardKey(item.card);
		const currentList = map.get(key) || [];
		const otherExisting = currentList.filter(id => id !== item.enchantId);
		return getEligibleEnchantsForCard(item.card, get).filter(id => !otherExisting.includes(id));
	};

	const hasAnyAlternative = results.some(item => getChoicesForItem(item).length > 1);
	if (!hasAnyAlternative) return results;

	if (_status) {
		_status.yyjlMuhouLastTurnToken = turnToken;
	}

	for (const item of results) {
		if (!player.isAlive()) break;
		const choices = getChoicesForItem(item);
		if (choices.length <= 1) continue;

		const controls = choices.map(id => YYJL_ENCHANTMENTS[id].label);
		const choiceList = choices.map(id => {
			const def = YYJL_ENCHANTMENTS[id];
			const curTag = id === item.enchantId ? '（当前）' : '';
			return `【${def.label}】${curTag}：${def.desc}`;
		});
		const cardLabel = formatEnchantCardLabel(item.card, get);

		const res = await player
			.chooseControl(...controls, 'cancel2')
			.set('prompt', `幕后花手：是否为${cardLabel}重新选择本次附魔类型？`)
			.set('choiceList', choiceList)
			.set('displayIndex', false)
			.set('ai', () => {
				if (player.isDamaged() && choices.includes('yyjl_ench_heal')) {
					return YYJL_ENCHANTMENTS.yyjl_ench_heal.label;
				}
				if (choices.includes('yyjl_ench_eff')) {
					return YYJL_ENCHANTMENTS.yyjl_ench_eff.label;
				}
				if (choices.includes('yyjl_ench_dmg')) {
					return YYJL_ENCHANTMENTS.yyjl_ench_dmg.label;
				}
				if (choices.includes('yyjl_ench_draw')) {
					return YYJL_ENCHANTMENTS.yyjl_ench_draw.label;
				}
				return 'cancel2';
			})
			.forResult();

		if (!res?.control || res.control === 'cancel2') continue;
		const chosenId = choices.find(id => YYJL_ENCHANTMENTS[id].label === res.control);
		if (!chosenId || chosenId === item.enchantId) continue;

		const key = getCardKey(item.card);
		const currentList = [...(map.get(key) || [])];
		const idx = currentList.lastIndexOf(item.enchantId);
		if (idx >= 0) {
			currentList[idx] = chosenId;
		} else {
			currentList.push(chosenId);
		}
		map.set(key, currentList);

		try {
			player.removeGaintag?.(item.enchantId, [item.card]);
		} catch {}
		try {
			player.addGaintag?.([item.card], chosenId);
		} catch {}
		try {
			game?.log?.(
				player,
				'发动',
				'#g【幕后花手】',
				'，将',
				item.card,
				'的附魔改为',
				`#y【${YYJL_ENCHANTMENTS[chosenId].label}】`
			);
		} catch {}

		item.enchantId = chosenId;
		item.def = YYJL_ENCHANTMENTS[chosenId];
	}

	return results;
}

/**
 * 随机为玩家手牌中至多 count 张非【蚀影】牌附魔（优先选择尚未附魔的牌）
 */
export async function enchantRandomHandCards(player, count = 1, ctx = {}) {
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
	if (results.length) {
		await afterCardsEnchanted(player, results, ctx);
	}
	return results;
}

/**
 * 令玩家选择至多 count 张可附魔的手牌并为其附魔（用于【狼来了】等战法）
 */
export async function enchantSelectedHandCards(player, count = 1, ctx = {}) {
	if (!player || !player.isAlive() || count <= 0) return [];
	const { get = null, game = null, _status = null, promptTitle = '附魔' } = ctx;
	const eligibleHand =
		typeof player.getCards === 'function'
			? player.getCards('h', c => canEnchantCard(c, get, _status))
			: [];
	if (!eligibleHand.length) return [];

	const selectCount = Math.min(count, eligibleHand.length);
	const eligibleSet = new Set(eligibleHand);
	const cnCount = typeof get?.cnNumber === 'function' ? get.cnNumber(selectCount) : String(selectCount);

	const result = await player
		.chooseCard({
			prompt: `${promptTitle}：请选择${cnCount}张手牌附魔`,
			position: 'h',
			selectCard: selectCount,
			forced: true,
			filterCard: card => eligibleSet.has(card),
		})
		.set('ai', card => {
			const existingCnt = getCardEnchants(card, _status).length;
			let score = 6 - existingCnt * 2;
			if (isDamageCard(card, get)) score += 3;
			if (getCardType(card, get) === 'trick') score += 2;
			if (PURE_RESPONSE_CARD_NAMES.has(getCardName(card, get))) score -= 3;
			return score;
		})
		.forResult();

	const picked = Array.isArray(result?.cards) && result.cards.length ? result.cards : eligibleHand.slice(0, selectCount);
	const results = [];
	for (const card of picked) {
		const res = enchantCard(player, card, { get, game, _status });
		if (res) results.push(res);
	}
	if (results.length) {
		await afterCardsEnchanted(player, results, { get, game, _status });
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
	if (results.length) {
		await afterCardsEnchanted(player, results, { get, game, _status });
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
