/**
 * 永夜战法管理器（YongyeZhanfaManager）
 * 挂载于 lib.yyZhanfa，提供完全独立于本体 lib.zhanfa 的注册、修改、删除、屏蔽、升级链与随机抽取 API
 */

export const YY_ZHANFA_RARITIES = ['common', 'rare', 'epic', 'legend'];

const VALID_RARITY_SET = new Set(YY_ZHANFA_RARITIES);

function normalizeId(rawId) {
	if (!rawId || typeof rawId !== 'string') return '';
	const trimmed = rawId.trim();
	if (!trimmed) return '';
	return trimmed.startsWith('yyzf_') ? trimmed : `yyzf_${trimmed}`;
}

function normalizeImagePath(rawPath) {
	if (!rawPath || typeof rawPath !== 'string') return '';
	return rawPath.startsWith('ext:') ? rawPath.replace(/^ext:/, 'extension/') : rawPath;
}

function normalizeTags(rawTags) {
	if (!rawTags) return [];
	const arr = Array.isArray(rawTags) ? rawTags : [rawTags];
	const seen = new Set();
	const out = [];
	for (const item of arr) {
		if (typeof item !== 'string') continue;
		const t = item.trim();
		if (!t || seen.has(t)) continue;
		seen.add(t);
		out.push(t);
	}
	return out;
}

function resolveDefaultImage(id, card) {
	if (card?.image) return normalizeImagePath(card.image);
	if (card?.cardimage) {
		const raw = String(card.cardimage);
		if (raw.startsWith('yyzf_')) {
			return `image/zhanfa/zf_${raw.slice(5)}.png`;
		}
		if (raw.startsWith('zf_')) {
			return `image/zhanfa/${raw}.png`;
		}
		return `image/zhanfa/${raw}.png`;
	}
	const base = id.startsWith('yyzf_') ? id.slice(5) : id;
	return `image/zhanfa/zf_${base}.png`;
}

export class YongyeZhanfaManager {
	#zhanfa = {};
	#banned = new Set();

	/**
	 * @param {object} lib 无名杀 lib 对象
	 * @param {object} [templates] 永夜战法模板技能表
	 * @param {object} [initialData] 初始内置永夜战法字典
	 */
	constructor(lib, templates = null, initialData = null) {
		this.lib = lib;
		lib.skill ??= {};
		lib.translate ??= {};
		lib.card ??= {};
		lib.cardPack ??= {};

		lib.cardPack.yy_zhanfa ??= [];
		lib.translate.yy_zhanfa_card_config = '永夜战法';
		lib.translate.yy_zhanfa_cardsInfo = '永夜之境独立战法库（可用于永夜将临模式及扩展玩法，非牌堆实体卡牌）。';
		lib.translate.yy_zhanfa ??= '永夜战法';
		lib.translate.zf_common ??= '普通';
		lib.translate.zf_rare ??= '稀有';
		lib.translate.zf_epic ??= '史诗';
		lib.translate.zf_legend ??= '传说';

		if (templates && typeof templates === 'object') {
			this.registerTemplates(templates);
		}
		if (initialData && typeof initialData === 'object') {
			for (const [id, entry] of Object.entries(initialData)) {
				this.add({ id, ...entry });
			}
		}
	}

	/**
	 * 注册永夜战法模板技能（yyzf_tpl_* 与 yy_zhanfa）
	 */
	registerTemplates(templates) {
		const lib = this.lib;
		for (const [key, tpl] of Object.entries(templates || {})) {
			if (!tpl || typeof tpl !== 'object') continue;
			const copy = { ...tpl };
			if (key.startsWith('yyzf_tpl_')) {
				copy.priority ??= 0.99;
			}
			lib.skill[key] = copy;
			if (copy.subSkill && typeof copy.subSkill === 'object') {
				for (const [subKey, subVal] of Object.entries(copy.subSkill)) {
					lib.skill[`${key}_${subKey}`] = subVal;
				}
			}
		}
	}

	/**
	 * 解析技能继承链，确保每个战法拥有独立的 mod/subSkill 副本，防止污染模板
	 */
	#compileSkillObject(id, rawSkill) {
		const lib = this.lib;
		const resolveSingle = sk => {
			let merged = { ...(sk || {}) };
			if (merged.inherit && typeof merged.inherit === 'string') {
				const parentKey = lib.skill[merged.inherit]
					? merged.inherit
					: lib.skill[normalizeId(merged.inherit)]
						? normalizeId(merged.inherit)
						: merged.inherit;
				const parent = lib.skill[parentKey];
				if (parent && typeof parent === 'object') {
					const parentMod = parent.mod ? { ...parent.mod } : undefined;
					const ownMod = merged.mod ? { ...merged.mod } : undefined;
					merged = { ...parent, ...merged };
					if (parentMod || ownMod) {
						merged.mod = { ...(parentMod || {}), ...(ownMod || {}) };
					}
					delete merged.inherit;
				}
			} else if (merged.mod && typeof merged.mod === 'object') {
				merged.mod = { ...merged.mod };
			}
			merged.charlotte ??= true;
			merged.priority ??= 0.99;
			if (!('silent' in merged)) {
				merged.silent = true;
				merged.popup = true;
			}
			return merged;
		};

		const compiled = resolveSingle(rawSkill);
		compiled.nopop ??= true;

		if (compiled.subSkill && typeof compiled.subSkill === 'object') {
			const nextSub = {};
			for (const [subKey, subDef] of Object.entries(compiled.subSkill)) {
				const resolvedSub = resolveSingle(subDef);
				nextSub[subKey] = resolvedSub;
				lib.skill[`${id}_${subKey}`] = resolvedSub;
			}
			compiled.subSkill = nextSub;
		}
		return compiled;
	}

	/**
	 * 新增一条永夜战法（自动规范 yyzf_ 前缀并同步 lib.skill / lib.translate / lib.card / lib.cardPack）
	 */
	add(config, pack = null) {
		if (!config || typeof config !== 'object') return null;
		const lib = this.lib;
		const id = normalizeId(config.id);
		if (!id) return null;
		if (this.#zhanfa[id]) {
			return this.modify(id, config);
		}

		let {
			id: _rawId,
			skill,
			rarity = 'common',
			translate,
			info,
			card,
			family,
			yyjlFamily = null,
			tags = null,
			tier = 1,
			upgradeTo = null,
			filterBan = null,
			yyjlBan = false,
			...extra
		} = config;
		void _rawId;

		if (!VALID_RARITY_SET.has(rarity)) {
			rarity = 'common';
		}

		let skillId = id;
		if (typeof skill === 'string') {
			skillId = skill;
			translate ??= lib.translate[skillId] || id;
			info ??= lib.translate[`${skillId}_info`] || '';
		} else {
			const compiled = this.#compileSkillObject(id, skill || {});
			lib.skill[id] = compiled;
			skillId = id;
		}

		lib.translate[id] = translate ?? id;
		lib.translate[`${id}_info`] = info ?? '';

		const cardObj = card && typeof card === 'object' ? { ...card } : {};
		if (!cardObj.fullskin && !cardObj.fullimage) {
			cardObj.fullskin = true;
		}
		if (!cardObj.image) {
			cardObj.image = resolveDefaultImage(id, cardObj);
		} else {
			cardObj.image = normalizeImagePath(cardObj.image);
		}
		// 统一使用明确 image 路径，避免依赖本体 cardimage 注册顺序
		delete cardObj.cardimage;
		cardObj.type = 'zhanfa';
		cardObj.subtype = `zf_${rarity}`;
		lib.card[id] = cardObj;

		let packId = 'yy_zhanfa';
		if (pack && pack.id) {
			packId = pack.id.startsWith('yyzf_') ? pack.id : `yyzf_${pack.id}`;
			lib.cardPack[packId] ??= [];
			lib.translate[`${packId}_card_config`] ??= pack.name || packId;
			lib.translate[`${packId}_cardsInfo`] ??= pack.info || '';
		}
		if (!lib.cardPack[packId].includes(id)) {
			lib.cardPack[packId].push(id);
		}

		const normalizedUpgrade = upgradeTo ? normalizeId(upgradeTo) : null;
		const record = {
			id,
			skill: skillId,
			rarity,
			translate: lib.translate[id],
			info: lib.translate[`${id}_info`],
			image: cardObj.image,
			family: family || id.replace(/^yyzf_/, '').replace(/\d+$/, ''),
			yyjlFamily: typeof yyjlFamily === 'string' && yyjlFamily ? yyjlFamily : null,
			tags: normalizeTags(tags),
			tier: Math.max(1, Number(tier) || 1),
			upgradeTo: normalizedUpgrade,
			filterBan: typeof filterBan === 'function' ? filterBan : null,
			yyjlBan: Boolean(yyjlBan),
			pack: packId,
			...extra,
		};
		this.#zhanfa[id] = record;
		return { ...record };
	}

	/**
	 * 动态修改已有永夜战法（支持热更新 translate / info / rarity / skill / card / upgradeTo / family / tier / filterBan）
	 */
	modify(rawId, patch = {}) {
		const id = normalizeId(rawId);
		const record = this.#zhanfa[id];
		if (!record || !patch || typeof patch !== 'object') {
			return null;
		}
		const lib = this.lib;

		if (typeof patch.translate === 'string') {
			record.translate = patch.translate;
			lib.translate[id] = patch.translate;
		}
		if (typeof patch.info === 'string') {
			record.info = patch.info;
			lib.translate[`${id}_info`] = patch.info;
		}
		if (typeof patch.rarity === 'string' && VALID_RARITY_SET.has(patch.rarity)) {
			record.rarity = patch.rarity;
			if (lib.card[id]) {
				lib.card[id].subtype = `zf_${patch.rarity}`;
			}
		}
		if ('skill' in patch && patch.skill !== undefined) {
			if (typeof patch.skill === 'string') {
				record.skill = patch.skill;
			} else if (patch.skill && typeof patch.skill === 'object') {
				const base = typeof lib.skill[id] === 'object' ? lib.skill[id] : {};
				const nextRaw = patch.replaceSkill ? { ...patch.skill } : { ...base, ...patch.skill };
				lib.skill[id] = this.#compileSkillObject(id, nextRaw);
				record.skill = id;
			}
		}
		if (patch.card && typeof patch.card === 'object') {
			const nextCard = { ...(lib.card[id] || {}), ...patch.card };
			if (!nextCard.image) {
				nextCard.image = resolveDefaultImage(id, nextCard);
			} else {
				nextCard.image = normalizeImagePath(nextCard.image);
			}
			delete nextCard.cardimage;
			nextCard.type = 'zhanfa';
			nextCard.subtype = `zf_${record.rarity}`;
			lib.card[id] = nextCard;
			record.image = nextCard.image;
		}
		if (typeof patch.image === 'string' && patch.image) {
			const normalizedImg = normalizeImagePath(patch.image);
			record.image = normalizedImg;
			if (lib.card[id]) {
				lib.card[id].image = normalizedImg;
			}
		}
		if (typeof patch.family === 'string' && patch.family) {
			record.family = patch.family;
		}
		if ('yyjlFamily' in patch) {
			record.yyjlFamily =
				typeof patch.yyjlFamily === 'string' && patch.yyjlFamily ? patch.yyjlFamily : null;
		}
		if ('tags' in patch) {
			record.tags = normalizeTags(patch.tags);
		}
		if (patch.tier !== undefined) {
			record.tier = Math.max(1, Number(patch.tier) || 1);
		}
		if ('upgradeTo' in patch) {
			record.upgradeTo = patch.upgradeTo ? normalizeId(patch.upgradeTo) : null;
		}
		if ('filterBan' in patch) {
			record.filterBan = typeof patch.filterBan === 'function' ? patch.filterBan : null;
		}
		if ('yyjlBan' in patch) {
			record.yyjlBan = Boolean(patch.yyjlBan);
		}

		// 保留其他自定义元数据字段
		const reserved = new Set([
			'id',
			'translate',
			'info',
			'rarity',
			'skill',
			'replaceSkill',
			'card',
			'image',
			'family',
			'yyjlFamily',
			'tags',
			'tier',
			'upgradeTo',
			'filterBan',
			'yyjlBan',
		]);
		for (const [k, v] of Object.entries(patch)) {
			if (!reserved.has(k)) {
				record[k] = v;
			}
		}
		return { ...record };
	}

	/**
	 * set 为 modify 的别名（与本体 lib.zhanfa.set 习惯保持兼容）
	 */
	set(id, patch) {
		return this.modify(id, patch);
	}

	/**
	 * 彻底移除一条永夜战法（同步清理 lib.skill / lib.translate / lib.card / lib.cardPack 与上游 upgradeTo 引用）
	 */
	remove(rawId) {
		const id = normalizeId(rawId);
		const record = this.#zhanfa[id];
		if (!record) return false;
		const lib = this.lib;

		delete this.#zhanfa[id];
		this.#banned.delete(id);

		if (record.skill === id && lib.skill[id]) {
			const subSkill = lib.skill[id].subSkill;
			if (subSkill && typeof subSkill === 'object') {
				for (const subKey of Object.keys(subSkill)) {
					delete lib.skill[`${id}_${subKey}`];
				}
			}
			delete lib.skill[id];
		}
		delete lib.translate[id];
		delete lib.translate[`${id}_info`];
		delete lib.card[id];

		const packId = record.pack || 'yy_zhanfa';
		if (Array.isArray(lib.cardPack[packId])) {
			const idx = lib.cardPack[packId].indexOf(id);
			if (idx !== -1) lib.cardPack[packId].splice(idx, 1);
		}

		// 清理其他战法指向已删除战法的 upgradeTo，避免悬空链
		for (const other of Object.values(this.#zhanfa)) {
			if (other.upgradeTo === id) {
				other.upgradeTo = record.upgradeTo || null;
			}
		}
		return true;
	}

	/**
	 * 临时屏蔽指定永夜战法（不销毁定义，可随时 unban）
	 */
	ban(rawId) {
		const id = normalizeId(rawId);
		if (!this.#zhanfa[id]) return false;
		this.#banned.add(id);
		return true;
	}

	/**
	 * 取消屏蔽指定永夜战法
	 */
	unban(rawId) {
		const id = normalizeId(rawId);
		return this.#banned.delete(id);
	}

	/**
	 * 当前是否处于《永夜将临》模式
	 */
	isYyjlMode() {
		if (typeof globalThis?.get?.mode === 'function' && globalThis.get.mode() === 'yyjl') {
			return true;
		}
		return this.lib?.config?.mode === 'yyjl';
	}

	/**
	 * 指定战法是否带有 yyjlBan: true（在《永夜将临》模式中失效）
	 */
	isYyjlBanned(rawId) {
		const id = normalizeId(rawId);
		return Boolean(this.#zhanfa[id]?.yyjlBan);
	}

	isBanned(rawId, player = null) {
		const id = normalizeId(rawId);
		const rec = this.#zhanfa[id];
		if (!rec) return true;
		if (this.#banned.has(id)) return true;
		if (rec.yyjlBan && this.isYyjlMode()) return true;
		if (typeof rec.filterBan === 'function' && rec.filterBan(player)) return true;
		return false;
	}

	/**
	 * 批量注册自定义配置（供 source/zhanfa/custom.js 或外部扩展调用）
	 * 支持数组：[{ action: 'add' | 'modify' | 'remove' | 'ban' | 'unban', id, ... }]
	 * 或对象字典：{ yyzf_my_custom: { ... } }
	 */
	registerCustom(entries, pack = null) {
		if (!entries) return 0;
		let count = 0;
		const list = Array.isArray(entries)
			? entries
			: Object.entries(entries).map(([id, cfg]) => ({ id, ...(cfg || {}) }));

		for (const item of list) {
			if (!item || typeof item !== 'object') continue;
			const action = item.action || (this.get(item.id) ? 'modify' : 'add');
			if (action === 'remove') {
				if (this.remove(item.id)) count += 1;
			} else if (action === 'ban') {
				if (this.ban(item.id)) count += 1;
			} else if (action === 'unban') {
				if (this.unban(item.id)) count += 1;
			} else if (action === 'modify' || action === 'set') {
				if (this.modify(item.id, item)) count += 1;
			} else {
				const { action: _ignored, ...cfg } = item;
				if (this.add(cfg, item.pack || pack)) count += 1;
			}
		}
		return count;
	}

	#resolveFamily(rec, useYyjl = this.isYyjlMode()) {
		if (!rec) return null;
		if (useYyjl && rec.yyjlFamily) return rec.yyjlFamily;
		return rec.family || null;
	}

	get(rawId) {
		const id = normalizeId(rawId);
		const rec = this.#zhanfa[id];
		if (!rec) return undefined;
		const copy = { ...rec, tags: Array.isArray(rec.tags) ? [...rec.tags] : [] };
		if (this.isYyjlMode() && rec.yyjlFamily) {
			copy.family = rec.yyjlFamily;
		}
		return copy;
	}

	getTags(rawId) {
		const id = normalizeId(rawId);
		const rec = this.#zhanfa[id];
		return Array.isArray(rec?.tags) ? [...rec.tags] : [];
	}

	hasTag(rawId, tagId) {
		if (!tagId || typeof tagId !== 'string') return false;
		const id = normalizeId(rawId);
		const rec = this.#zhanfa[id];
		return Array.isArray(rec?.tags) && rec.tags.includes(tagId);
	}

	getByTag(tagId, includeBan = false, player = null) {
		if (!tagId || typeof tagId !== 'string') return [];
		return this.getList(includeBan, player).filter(id => {
			const rec = this.#zhanfa[id];
			return Array.isArray(rec?.tags) && rec.tags.includes(tagId);
		});
	}

	has(rawId) {
		return Boolean(this.#zhanfa[normalizeId(rawId)]);
	}

	getSkill(rawId) {
		return this.get(rawId)?.skill;
	}

	getRarity(rawId, raw = false) {
		const rarity = this.get(rawId)?.rarity || 'common';
		return raw ? rarity : `zf_${rarity}`;
	}

	setRarity(rawId, rarity) {
		return this.modify(rawId, { rarity });
	}

	getImageUrl(rawId) {
		const rec = this.get(rawId);
		if (!rec) return 'image/card/zhanfa.png';
		return normalizeImagePath(rec.image) || resolveDefaultImage(rec.id, this.lib?.card?.[rec.id]);
	}

	getList(includeBan = false, player = null) {
		const keys = Object.keys(this.#zhanfa);
		if (includeBan) return keys;
		return keys.filter(id => !this.isBanned(id, player));
	}

	getByRarity(rarity, includeBan = false, player = null) {
		return this.getList(includeBan, player).filter(id => this.#zhanfa[id]?.rarity === rarity);
	}

	getFamily(rawId, yyjlMode = null) {
		const id = normalizeId(rawId);
		const rec = this.#zhanfa[id];
		const useYyjl = typeof yyjlMode === 'boolean' ? yyjlMode : this.isYyjlMode();
		return this.#resolveFamily(rec, useYyjl);
	}

	/**
	 * 获取同一系列下的全部战法 ID（按 tier 升序排列）
	 */
	getFamilyMembers(familyOrId, includeBan = true) {
		const inYyjl = this.isYyjlMode();
		const direct = this.#zhanfa[normalizeId(familyOrId)];
		const family = direct ? this.#resolveFamily(direct, inYyjl) : familyOrId;
		if (!family) return [];
		return this.getList(includeBan)
			.filter(id => this.#resolveFamily(this.#zhanfa[id], inYyjl) === family)
			.sort((a, b) => (this.#zhanfa[a].tier || 1) - (this.#zhanfa[b].tier || 1));
	}

	getUpgradeTarget(rawId) {
		const rec = this.get(rawId);
		if (!rec?.upgradeTo) return null;
		const target = this.get(rec.upgradeTo);
		if (!target) return null;
		if (target.yyjlBan && this.isYyjlMode()) return null;
		return target.id;
	}

	canUpgrade(rawId) {
		return Boolean(this.getUpgradeTarget(rawId));
	}

	/**
	 * 返回从当前战法出发的完整升阶链（含自身，自动防环）
	 */
	getUpgradeChain(rawId) {
		const start = this.get(rawId);
		if (!start) return [];
		const inYyjl = this.isYyjlMode();
		if (start.yyjlBan && inYyjl) return [];
		const chain = [start.id];
		const visited = new Set([start.id]);
		let cursor = start.upgradeTo;
		while (cursor && this.#zhanfa[cursor] && !visited.has(cursor)) {
			if (this.#zhanfa[cursor].yyjlBan && inYyjl) break;
			visited.add(cursor);
			chain.push(cursor);
			cursor = this.#zhanfa[cursor].upgradeTo;
		}
		return chain;
	}

	getPack(rawId) {
		const rec = this.get(rawId);
		return rec?.pack || null;
	}

	/**
	 * 按稀有度真实概率分桶抽取永夜战法 ID 列表，桶内默认按同系列平权
	 */
	rollRandom({
		count = 3,
		excludeIds = [],
		excludeFamilies = [],
		rarityWeights = null,
		player = null,
		filter = null,
		weightFn = null,
		useYyjlFamily = null,
		bucketByRarity = true,
		familyEqualWeight = true,
	} = {}) {
		const excludeSet = new Set((excludeIds || []).map(normalizeId));
		const excludeFamSet = new Set(excludeFamilies || []);
		const inYyjl = typeof useYyjlFamily === 'boolean' ? useYyjlFamily : this.isYyjlMode();
		const weights = rarityWeights || {
			common: 45,
			rare: 33,
			epic: 16,
			legend: 6,
		};

		const pool = this.getList(false, player).filter(id => {
			if (excludeSet.has(id)) return false;
			const rec = this.#zhanfa[id];
			if (!rec) return false;
			const fam = this.#resolveFamily(rec, inYyjl);
			if (excludeFamSet.has(fam)) return false;
			if (typeof filter === 'function') {
				const filterRec = inYyjl && rec.yyjlFamily ? { ...rec, family: fam } : rec;
				if (!filter(filterRec)) return false;
			}
			return true;
		});

		const picked = [];
		const usedIds = new Set();
		const usedFamilies = new Set();

		const getCardWeight = id => {
			const rec = this.#zhanfa[id];
			const r = rec?.rarity || 'common';
			let w = bucketByRarity ? 1 : Math.max(0.01, Number(weights[r]) || 1);
			if (typeof weightFn === 'function') {
				const fam = this.#resolveFamily(rec, inYyjl);
				const weightRec = inYyjl && rec?.yyjlFamily ? { ...rec, family: fam } : rec;
				const customW = Number(weightFn(weightRec, w));
				if (Number.isFinite(customW) && customW > 0) {
					w = customW;
				}
			}
			return w;
		};

		while (picked.length < count) {
			const avail = pool.filter(
				id => !usedIds.has(id) && !usedFamilies.has(this.#resolveFamily(this.#zhanfa[id], inYyjl))
			);
			const fallbackAvail = avail.length ? avail : pool.filter(id => !usedIds.has(id));
			if (!fallbackAvail.length) break;

			// 1. 先按真实概率抽稀有度桶（避免某品级卡数多寡带偏出货率）
			let candidateIds = fallbackAvail;
			if (bucketByRarity) {
				const buckets = new Map();
				for (const id of fallbackAvail) {
					const r = this.#zhanfa[id]?.rarity || 'common';
					if (!buckets.has(r)) buckets.set(r, []);
					buckets.get(r).push(id);
				}
				const tierEntries = [];
				let totalTierW = 0;
				for (const [r, ids] of buckets.entries()) {
					const hasExplicit = Object.prototype.hasOwnProperty.call(weights, r);
					const rawW = Number(weights[r]);
					const tw = hasExplicit
						? Number.isFinite(rawW) && rawW > 0
							? rawW
							: 0
						: 1;
					if (tw > 0) {
						tierEntries.push({ r, ids, tw });
						totalTierW += tw;
					}
				}
				if (tierEntries.length && totalTierW > 0) {
					let tierRoll = Math.random() * totalTierW;
					let chosenBucket = tierEntries[tierEntries.length - 1].ids;
					for (const entry of tierEntries) {
						tierRoll -= entry.tw;
						if (tierRoll <= 0) {
							chosenBucket = entry.ids;
							break;
						}
					}
					candidateIds = chosenBucket;
				}
			}

			// 2. 在目标候选集合内抽卡（默认同系列平权：多形态/同品级多阶系列只占 1 份系列基准权重）
			let chosen = candidateIds[candidateIds.length - 1];
			if (familyEqualWeight) {
				const famGroups = new Map();
				for (const id of candidateIds) {
					const famKey = this.#resolveFamily(this.#zhanfa[id], inYyjl) || id;
					if (!famGroups.has(famKey)) famGroups.set(famKey, []);
					famGroups.get(famKey).push({ id, w: getCardWeight(id) });
				}
				let totalFamW = 0;
				const weightedFams = [];
				for (const members of famGroups.values()) {
					const sumW = members.reduce((acc, m) => acc + m.w, 0);
					const famW = sumW / members.length;
					totalFamW += famW;
					weightedFams.push({ members, famW, sumW });
				}
				let famRoll = Math.random() * totalFamW;
				let chosenGroup = weightedFams[weightedFams.length - 1];
				for (const grp of weightedFams) {
					famRoll -= grp.famW;
					if (famRoll <= 0) {
						chosenGroup = grp;
						break;
					}
				}
				if (chosenGroup.members.length === 1) {
					chosen = chosenGroup.members[0].id;
				} else {
					let memberRoll = Math.random() * chosenGroup.sumW;
					chosen = chosenGroup.members[chosenGroup.members.length - 1].id;
					for (const m of chosenGroup.members) {
						memberRoll -= m.w;
						if (memberRoll <= 0) {
							chosen = m.id;
							break;
						}
					}
				}
			} else {
				let totalW = 0;
				const weighted = candidateIds.map(id => {
					const w = getCardWeight(id);
					totalW += w;
					return { id, w };
				});
				let roll = Math.random() * totalW;
				chosen = weighted[weighted.length - 1].id;
				for (const entry of weighted) {
					roll -= entry.w;
					if (roll <= 0) {
						chosen = entry.id;
						break;
					}
				}
			}

			usedIds.add(chosen);
			const chosenFam = this.#resolveFamily(this.#zhanfa[chosen], inYyjl);
			if (chosenFam) {
				usedFamilies.add(chosenFam);
			}
			picked.push(chosen);
		}
		return picked;
	}
}
