/**
 * 《永夜将临》永夜战法羁绊注册表与实时计算引擎
 *
 * 设计原则：
 * 1. 数据驱动、面向未来高扩展：支持任意数量羁绊（core 主轴 / specialty 精专 / faction 未来阵营）与任意档位（2/4/6、2/4、2/3/4、2/4/6/8）
 * 2. 不污染存档结构：基于 runState.zhanfas 动态实时聚合，100% 向下兼容所有旧存档
 * 3. 按 yyjlFamily 去重计点：同系列升阶不重复计数；同系列换形（如「拂衣去」）实时切换对应羁绊计数
 */

export const YYJL_ZHANFA_BONDS = {
	blade: {
		id: 'blade',
		name: '锋刃',
		subtitle: '菜刀连斩 · 强攻追击',
		category: 'core',
		color: '#ff6b6b',
		accent: 'rgba(255, 107, 107, 0.18)',
		pathAffinity: 'blade',
		desc: '强化获取【杀】、距离与连斩收割能力，适合快节奏持续施压。',
		tiers: [
			{
				count: 2,
				summary: '获得【杀】',
				desc: '首轮开始时，你获得一张【杀】。',
			},
			{
				count: 4,
				summary: '首杀无距 · 杀伤摸牌',
				desc: '每回合你使用的首张【杀】无距离限制，且此【杀】造成伤害后，摸 1 张牌。',
			},
			{
				count: 6,
				summary: '三杀强命 · 破防连斩',
				desc: '每回合使用的第 3 张【杀】不可被【闪】响应；回合内使用【杀】击杀敌方或触发【破防】时，本回合出杀次数 +1（每回合至多触发 1 次）。',
			},
		],
	},
	burst: {
		id: 'burst',
		name: '破军',
		subtitle: '单次重击 · 破甲核爆',
		category: 'core',
		color: '#f59e0b',
		accent: 'rgba(245, 158, 11, 0.18)',
		pathAffinity: 'blade',
		desc: '聚焦高额单次爆发、降低破防门槛与无视护甲斩杀，擅长瓦解高防首领。',
		tiers: [
			{
				count: 2,
				summary: '重击追伤 +1',
				desc: '每回合限一次，你对敌方造成不小于 2 点的单次伤害后，对其额外造成 1 点固定伤害。',
			},
			{
				count: 4,
				summary: '首伤穿甲',
				desc: '每轮你造成的首次伤害无视敌方护甲。',
			},
			{
				count: 6,
				summary: '易破防',
				desc: '每轮限一次，你对可破防敌方触发【破防】所需的单回合伤害阈值 -1（至多降至 1）。',
			},
		],
	},
	arcane: {
		id: 'arcane',
		name: '织秘',
		subtitle: '锦囊连携 · 法术循环',
		category: 'core',
		color: '#38bdf8',
		accent: 'rgba(56, 189, 248, 0.18)',
		pathAffinity: 'arcane',
		desc: '围绕普通锦囊的高频连发与续航构筑法术引擎，后期可触发雷电直伤联动。',
		tiers: [
			{
				count: 2,
				summary: '双锦囊摸牌',
				desc: '每回合当你使用第 2 张锦囊牌后，摸 1 张牌并将其附魔。',
			},
			{
				count: 4,
				summary: '三连补锦',
				desc: '每回合限一次，当你于回合内使用第 3 张锦囊牌结算结束后，从牌堆随机获得 1 张附魔的基本牌。',
			},
			{
				count: 6,
				summary: '伤锦增威 · 秘法天雷',
				desc: '你使用伤害锦囊牌或附魔牌伤害 +1；每回合累计使用 10 张锦囊牌后，对随机 1 名敌方造成 2 点固定雷电伤害（每回合限一次）。',
			},
		],
	},
	tactics: {
		id: 'tactics',
		name: '运筹',
		subtitle: '过牌调度 · 牌差压制',
		category: 'core',
		color: '#2dd4bf',
		accent: 'rgba(45, 212, 191, 0.18)',
		pathAffinity: 'arcane',
		desc: '强化手牌上限、高频摸牌运转与【蚀影】净化，以绝对牌差掌控全局。',
		tiers: [
			{
				count: 2,
				summary: '首轮多摸',
				desc: '首轮开始时，你摸 1 张牌。',
			},
			{
				count: 4,
				summary: '四摸净蚀 / 续抽',
				desc: '每回合限一次，你于回合内累计摸牌达到 4 张后，销毁手牌中至多 1 张【蚀影】。',
			},
			{
				count: 6,
				summary: '盈牌转伤',
				desc: '弃牌阶段开始时，若你手牌数大于手牌上限，本回合手牌上限 +1 并对随机 1 名敌方造成 1 点固定伤害。',
			},
		],
	},
	scheme: {
		id: 'scheme',
		name: '诡策',
		subtitle: '拆迁掠夺 · 控场削能',
		category: 'core',
		color: '#a855f7',
		accent: 'rgba(168, 85, 247, 0.18)',
		pathAffinity: 'eclipse',
		desc: '将顺手、拆牌与手牌压制转化为过牌、直伤与削减敌方的全面统治。',
		tiers: [
			{
				count: 2,
				summary: '拆掠过牌',
				desc: '每回合限一次，当你弃置或获得敌方角色的牌后，你获得其一张牌。',
			},
			{
				count: 4,
				summary: '压敌上限 · 剥皮直伤',
				desc: '敌方角色的手牌上限 -1；每回合限一次，当你于回合内令敌方失去最后一张手牌，或单回合累计令同一敌方失去至少 2 张牌后，对其造成 1 点固定伤害。',
			},
			{
				count: 6,
				summary: '回合窥弃',
				desc: '你的回合开始时，观看随机 1 名敌方手牌并弃置其中 2 张。',
			},
		],
	},
	bulwark: {
		id: 'bulwark',
		name: '铁壁',
		subtitle: '护甲阵线 · 防反清场',
		category: 'core',
		color: '#eab308',
		accent: 'rgba(234, 179, 8, 0.18)',
		pathAffinity: 'bulwark',
		desc: '稳定构筑护甲防线，在扛伤反击的同时将高额护甲转化为群体伤害。',
		tiers: [
			{
				count: 2,
				summary: '空甲自补',
				desc: '每轮开始时若你没有护甲，获得 1 点护甲。',
			},
			{
				count: 4,
				summary: '带甲反击',
				desc: '每回合限一次，当你拥有护甲并受到伤害后，对伤害来源造成 1 点固定伤害。',
			},
			{
				count: 6,
				summary: '叠甲增益 · 铁壁震荡',
				desc: '每回合首次获得护甲额外 +1；你的回合结束时，若你拥有至少 2 点护甲，对所有敌方造成 1 点固定伤害。',
			},
		],
	},
	/* blood: {
		id: 'blood',
		name: '浴血',
		subtitle: '背水狂战 · 绝境反杀',
		category: 'core',
		color: '#e11d48',
		accent: 'rgba(225, 29, 72, 0.18)',
		pathAffinity: 'eclipse',
		desc: '在低血、空城或主动损血中爆发惊人战力，以高风险换取碾压级收益。',
		tiers: [
			{
				count: 2,
				summary: '负伤首击 +1',
				desc: '若你已受伤，你每回合首次造成的伤害 +1。',
			},
			{
				count: 4,
				summary: '绝境补牌 · 狂刃追加',
				desc: '出牌阶段开始时，若你的体力不大于 2 或手牌数不大于 2，你摸 2 张牌且本回合出杀次数 +1。',
			},
			{
				count: 6,
				summary: '损血叠甲增伤 · 濒死重燃',
				desc: '每当你损失或失去体力后，获得 1 点护甲（每轮至多触发 2 次）；每局限一次，你脱离濒死后将体力回复至 2 点并摸 2 张牌。',
			},
		],
	}, */
	vitality: {
		id: 'vitality',
		name: '生息',
		subtitle: '回春续航 · 溢疗摸牌',
		category: 'specialty',
		color: '#4ade80',
		accent: 'rgba(74, 222, 128, 0.18)',
		pathAffinity: 'bulwark',
		desc: '强化回复收益并将溢出回复转化为摸牌与输出。',
		tiers: [
			{
				count: 2,
				summary: '回血摸牌',
				desc: '每回合你首次回复体力时，摸 1 张牌。',
			},
			{
				count: 4,
				summary: '溢疗转牌 · 灵枢反击',
				desc: '你溢出的体力回复量转化为摸等量张牌（每回合至多转化 2 张）；每轮结束时，若你本轮回复过体力，对随机 1 名敌方造成 1 点固定伤害。',
			},
		],
	},
	element: {
		id: 'element',
		name: '焚雷',
		subtitle: '属性附魔 · 铁索传导',
		category: 'specialty',
		color: '#fb923c',
		accent: 'rgba(251, 146, 60, 0.18)',
		pathAffinity: 'arcane',
		desc: '自带属性附魔与开局横置，盘活火雷连环体系。',
		tiers: [
			{
				count: 2,
				summary: '开局横置 · 首杀附火',
				desc: '游戏开始时随机横置 1 名敌方角色；每回合你使用的第一张无属性【杀】附带火焰属性。',
			},
			{
				count: 4,
				summary: '连环增伤 · 传导摸牌',
				desc: '每回合限一次，你对处于连环状态的敌方造成属性伤害时此伤害 +1；当敌方因铁索连环传导受到属性伤害后，你摸 1 张牌。',
			},
		],
	},
	xianzhou: {
		id: 'xianzhou',
		name: '仙舟',
		subtitle: '阵营羁绊 · 效果暂定',
		category: 'faction',
		color: '#34d399',
		accent: 'rgba(52, 211, 153, 0.18)',
		pathAffinity: null,
		desc: '仙舟阵营专属羁绊（效果暂定，占位符）。',
		tiers: [
			{
				count: 4,
				summary: '效果暂定',
				desc: '【占位符】仙舟 (2) 羁绊效果暂定，待后续补充。',
			},
			{
				count: 6,
				summary: '效果暂定',
				desc: '【占位符】仙舟 (4) 羁绊效果暂定，待后续补充。',
			},
			{
				count: 8,
				summary: '效果暂定',
				desc: '【占位符】仙舟 (6) 羁绊效果暂定，待后续补充。',
			},
		],
	},
	amphoreus: {
		id: 'amphoreus',
		name: '翁法罗斯',
		subtitle: '阵营羁绊 · 效果暂定',
		category: 'faction',
		color: '#fbbf24',
		accent: 'rgba(251, 191, 36, 0.18)',
		pathAffinity: null,
		desc: '翁法罗斯阵营专属羁绊（效果暂定，占位符）。',
		tiers: [
			{
				count: 4,
				summary: '效果暂定',
				desc: '【占位符】翁法罗斯 (4) 羁绊效果暂定，待后续补充。',
			},
			{
				count: 6,
				summary: '效果暂定',
				desc: '【占位符】翁法罗斯 (6) 羁绊效果暂定，待后续补充。',
			},
			{
				count: 8,
				summary: '效果暂定',
				desc: '【占位符】翁法罗斯 (8) 羁绊效果暂定，待后续补充。',
			},
		],
	},
	jinhuanren: {
		id: 'jinhuanren',
		name: '金焕刃',
		subtitle: '阵营羁绊 · 效果暂定',
		category: 'faction',
		color: '#f97316',
		accent: 'rgba(249, 115, 22, 0.18)',
		pathAffinity: null,
		desc: '金焕刃专属羁绊（效果暂定，占位符）。',
		tiers: [
			{
				count: 2,
				summary: '效果暂定',
				desc: '【占位符】金焕刃 (2) 羁绊效果暂定，待后续补充。',
			},
			{
				count: 4,
				summary: '效果暂定',
				desc: '【占位符】金焕刃 (4) 羁绊效果暂定，待后续补充。',
			},
			{
				count: 6,
				summary: '效果暂定',
				desc: '【占位符】金焕刃 (6) 羁绊效果暂定，待后续补充。',
			},
		],
	},
	xinghelieshou: {
		id: 'xinghelieshou',
		name: '星核猎手',
		subtitle: '阵营羁绊 · 效果暂定',
		category: 'faction',
		color: '#f43f5e',
		accent: 'rgba(244, 63, 94, 0.18)',
		pathAffinity: null,
		desc: '星核猎手阵营专属羁绊（效果暂定，占位符）。',
		tiers: [
			{
				count: 4,
				summary: '效果暂定',
				desc: '【占位符】星核猎手 (4) 羁绊效果暂定，待后续补充。',
			},
			{
				count: 6,
				summary: '效果暂定',
				desc: '【占位符】星核猎手 (6) 羁绊效果暂定，待后续补充。',
			},
			{
				count: 8,
				summary: '效果暂定',
				desc: '【占位符】星核猎手 (8) 羁绊效果暂定，待后续补充。',
			},
		],
	},
	xingjianlvren: {
		id: 'xingjianlvren',
		name: '星间旅人',
		subtitle: '阵营羁绊 · 效果暂定',
		category: 'faction',
		color: '#818cf8',
		accent: 'rgba(129, 140, 248, 0.18)',
		pathAffinity: null,
		desc: '星间旅人阵营专属羁绊（效果暂定，占位符）。',
		tiers: [
			{
				count: 4,
				summary: '效果暂定',
				desc: '【占位符】星间旅人 (4) 羁绊效果暂定，待后续补充。',
			},
			{
				count: 6,
				summary: '效果暂定',
				desc: '【占位符】星间旅人 (6) 羁绊效果暂定，待后续补充。',
			},
			{
				count: 8,
				summary: '效果暂定',
				desc: '【占位符】星间旅人 (8) 羁绊效果暂定，待后续补充。',
			},
		],
	},
	huanyu: {
		id: 'huanyu',
		name: '欢愉',
		subtitle: '阵营羁绊 · 效果暂定',
		category: 'faction',
		color: '#f472b6',
		accent: 'rgba(244, 114, 182, 0.18)',
		pathAffinity: null,
		desc: '欢愉阵营专属羁绊（效果暂定，占位符）。',
		tiers: [
			{
				count: 4,
				summary: '效果暂定',
				desc: '【占位符】欢愉 (4) 羁绊效果暂定，待后续补充。',
			},
			{
				count: 6,
				summary: '效果暂定',
				desc: '【占位符】欢愉 (6) 羁绊效果暂定，待后续补充。',
			},
			{
				count: 8,
				summary: '效果暂定',
				desc: '【占位符】欢愉 (8) 羁绊效果暂定，待后续补充。',
			},
		],
	},
};

export const YYJL_ZHANFA_BOND_ORDER = [
	'blade',
	'burst',
	'arcane',
	'tactics',
	'scheme',
	'bulwark',
	//'blood',
	'vitality',
	'element',
	'xianzhou',
	'amphoreus',
	'jinhuanren',
	'xinghelieshou',
	'xingjianlvren',
	'huanyu',
];

export const YYJL_ZHANFA_BOND_LIST = YYJL_ZHANFA_BOND_ORDER.map(id => YYJL_ZHANFA_BONDS[id]).filter(Boolean);

/**
 * 动态注册或扩展新的永夜战法羁绊（供后续原创阵营/主题羁绊与高档位无缝接入）
 */
export function registerYyjlBond(def) {
	if (!def || typeof def !== 'object' || !def.id) return null;
	const id = String(def.id).trim();
	if (!id) return null;
	const tiers = Array.isArray(def.tiers)
		? [...def.tiers]
				.filter(t => t && Number(t.count) > 0)
				.sort((a, b) => Number(a.count) - Number(b.count))
		: [];
	const normalized = {
		id,
		name: def.name || id,
		subtitle: def.subtitle || '',
		category: def.category || 'specialty',
		color: def.color || '#c49bf2',
		accent: def.accent || 'rgba(196, 155, 242, 0.18)',
		pathAffinity: def.pathAffinity || null,
		desc: def.desc || '',
		tiers,
	};
	YYJL_ZHANFA_BONDS[id] = normalized;
	if (!YYJL_ZHANFA_BOND_ORDER.includes(id)) {
		YYJL_ZHANFA_BOND_ORDER.push(id);
	}
	const listIdx = YYJL_ZHANFA_BOND_LIST.findIndex(item => item.id === id);
	if (listIdx >= 0) {
		YYJL_ZHANFA_BOND_LIST[listIdx] = normalized;
	} else {
		YYJL_ZHANFA_BOND_LIST.push(normalized);
	}
	return normalized;
}

export function getYyjlBondDef(bondId) {
	return bondId ? YYJL_ZHANFA_BONDS[bondId] || null : null;
}

/**
 * 读取指定永夜战法携带的合法羁绊标签数组
 */
export function getZhanfaTags(zhanfaId, lib = null) {
	const mgr = lib?.yyZhanfa || globalThis?.lib?.yyZhanfa;
	if (!mgr || !zhanfaId) return [];
	const raw = typeof mgr.getTags === 'function' ? mgr.getTags(zhanfaId) : mgr.get?.(zhanfaId)?.tags;
	if (!Array.isArray(raw)) return [];
	return raw.filter(tag => Boolean(YYJL_ZHANFA_BONDS[tag]));
}

export function getZhanfaTagBadges(zhanfaId, lib = null) {
	return getZhanfaTags(zhanfaId, lib)
		.map(tagId => {
			const def = YYJL_ZHANFA_BONDS[tagId];
			if (!def) return null;
			return {
				id: def.id,
				name: def.name,
				color: def.color,
				accent: def.accent,
				category: def.category,
			};
		})
		.filter(Boolean);
}

/**
 * 根据当前持有的永夜战法 ID 列表，实时聚合所有羁绊进度与激活档位
 * - 自动按 yyjlFamily 去重，确保同系列绝不重复计点
 * - bonusCounts 可供未来遗物/徽章额外提供羁绊点数（如 { blade: 1 }）
 */
export function computeZhanfaBonds(zhanfaIds, lib = null, bonusCounts = null) {
	const mgr = lib?.yyZhanfa || globalThis?.lib?.yyZhanfa;
	const list = Array.isArray(zhanfaIds) ? zhanfaIds : [];
	const seenFamilies = new Set();
	const counts = {};
	const ownedByBond = {};

	for (const id of YYJL_ZHANFA_BOND_ORDER) {
		counts[id] = 0;
		ownedByBond[id] = [];
	}

	if (bonusCounts && typeof bonusCounts === 'object') {
		for (const [bondId, extra] of Object.entries(bonusCounts)) {
			if (bondId in counts && Number(extra) > 0) {
				counts[bondId] += Number(extra);
			}
		}
	}

	for (const rawId of list) {
		if (!rawId) continue;
		if (mgr?.isYyjlBanned?.(rawId)) continue;
		const rec = mgr?.get?.(rawId);
		const fam = mgr?.getFamily ? mgr.getFamily(rawId, true) : rec?.yyjlFamily || rec?.family || rawId;
		if (fam) {
			if (seenFamilies.has(fam)) continue;
			seenFamilies.add(fam);
		}
		const tags = getZhanfaTags(rawId, lib);
		for (const tagId of tags) {
			if (!(tagId in counts)) {
				counts[tagId] = 0;
				ownedByBond[tagId] = [];
			}
			counts[tagId] += 1;
			ownedByBond[tagId].push(rec?.id || rawId);
		}
	}

	const entries = [];
	const byId = {};

	for (const bondId of YYJL_ZHANFA_BOND_ORDER) {
		const def = YYJL_ZHANFA_BONDS[bondId];
		if (!def) continue;
		const count = counts[bondId] || 0;
		const tiers = Array.isArray(def.tiers) ? def.tiers : [];
		let activeTier = 0;
		let activeTierDef = null;
		let nextTierDef = null;
		for (const t of tiers) {
			if (count >= t.count) {
				activeTier = t.count;
				activeTierDef = t;
			} else if (!nextTierDef) {
				nextTierDef = t;
			}
		}
		const maxTier = tiers.length ? tiers[tiers.length - 1].count : 0;
		const entry = {
			id: bondId,
			def,
			name: def.name,
			color: def.color,
			accent: def.accent,
			category: def.category,
			count,
			activeTier,
			activeTierDef,
			nextTier: nextTierDef ? nextTierDef.count : null,
			nextTierDef,
			maxTier,
			isActive: activeTier > 0,
			isMaxed: maxTier > 0 && count >= maxTier,
			oneAway: Boolean(nextTierDef && nextTierDef.count - count === 1),
			ownedIds: ownedByBond[bondId] || [],
		};
		entries.push(entry);
		byId[bondId] = entry;
	}

	// 排序：已激活高档优先 → 数量高优先 → 临门一脚优先 → 默认顺序
	const orderIdx = new Map(YYJL_ZHANFA_BOND_ORDER.map((id, i) => [id, i]));
	const sorted = [...entries].sort((a, b) => {
		if (a.activeTier !== b.activeTier) return b.activeTier - a.activeTier;
		if (a.count !== b.count) return b.count - a.count;
		if (a.oneAway !== b.oneAway) return a.oneAway ? -1 : 1;
		return (orderIdx.get(a.id) ?? 999) - (orderIdx.get(b.id) ?? 999);
	});

	const active = sorted.filter(e => e.isActive);
	const present = sorted.filter(e => e.count > 0);

	return {
		entries,
		sorted,
		active,
		present,
		byId,
	};
}

/**
 * 模拟获取（或同系列升阶/换形替换）某条候选战法后的羁绊变动，用于战后与商店实时预览
 */
export function previewZhanfaBondDelta(ownedZhanfaIds, incomingZhanfaId, lib = null, bonusCounts = null) {
	const mgr = lib?.yyZhanfa || globalThis?.lib?.yyZhanfa;
	const owned = Array.isArray(ownedZhanfaIds) ? [...ownedZhanfaIds] : [];
	const before = computeZhanfaBonds(owned, lib, bonusCounts);
	if (!incomingZhanfaId) {
		return { before, after: before, changes: [], unlocked: [], lost: [], isSameFamily: false };
	}

	const incomingRec = mgr?.get?.(incomingZhanfaId);
	const targetId = incomingRec?.id || incomingZhanfaId;
	const incomingFam = mgr?.getFamily
		? mgr.getFamily(targetId, true)
		: incomingRec?.yyjlFamily || incomingRec?.family || null;

	const simulated = [];
	let replaced = false;
	let isSameFamily = false;
	for (const id of owned) {
		if (id === targetId) {
			simulated.push(id);
			replaced = true;
			continue;
		}
		const rec = mgr?.get?.(id);
		const fam = mgr?.getFamily ? mgr.getFamily(id, true) : rec?.yyjlFamily || rec?.family || null;
		if (incomingFam && fam && fam === incomingFam) {
			isSameFamily = true;
			if (!replaced) {
				simulated.push(targetId);
				replaced = true;
			}
		} else {
			simulated.push(id);
		}
	}
	if (!replaced) {
		simulated.push(targetId);
	}

	const after = computeZhanfaBonds(simulated, lib, bonusCounts);
	const changes = [];
	const unlocked = [];
	const lost = [];

	for (const bondId of YYJL_ZHANFA_BOND_ORDER) {
		const b = before.byId[bondId];
		const a = after.byId[bondId];
		if (!b || !a) continue;
		if (b.count === a.count && b.activeTier === a.activeTier) continue;
		const item = {
			bondId,
			name: a.name,
			color: a.color,
			accent: a.accent,
			beforeCount: b.count,
			afterCount: a.count,
			delta: a.count - b.count,
			beforeTier: b.activeTier,
			afterTier: a.activeTier,
			nextTierAfter: a.nextTier,
			unlockedTier: a.activeTier > b.activeTier ? a.activeTier : 0,
			lostTier: a.activeTier < b.activeTier ? b.activeTier : 0,
		};
		changes.push(item);
		if (item.unlockedTier > 0) unlocked.push(item);
		if (item.lostTier > 0) lost.push(item);
	}

	// 激活新档位的优先排前面，其次正增长
	changes.sort((x, y) => {
		if (Boolean(x.unlockedTier) !== Boolean(y.unlockedTier)) return x.unlockedTier ? -1 : 1;
		if (x.delta !== y.delta) return y.delta - x.delta;
		return y.afterCount - x.afterCount;
	});

	return {
		before,
		after,
		changes,
		unlocked,
		lost,
		isSameFamily,
	};
}

/**
 * 便捷函数：查询某局 RunState 中指定羁绊当前的激活档位（0 / 2 / 4 / 6）
 */
export function getActiveBondTier(runState, bondId, lib = null) {
	if (!runState || !bondId) return 0;
	const summary = computeZhanfaBonds(runState.zhanfas || [], lib);
	return summary.byId[bondId]?.activeTier || 0;
}

/**
 * 格式化某羁绊的全部档位说明文本（用于图鉴 / 纯文本回退）
 */
export function formatBondTiersPlainText(bondId, activeTier = 0) {
	const def = getYyjlBondDef(bondId);
	if (!def) return '';
	return (def.tiers || [])
		.map(t => {
			const mark = activeTier >= t.count ? '★' : '○';
			return `${mark} (${t.count}) ${t.desc}`;
		})
		.join('\n');
}

/**
 * 构建某羁绊档位的结构化展示数据（用于悬浮 Tooltip 按激活态着色分行显示）
 */
export function buildBondTiersTooltip(bondId, activeTier = 0) {
	const def = getYyjlBondDef(bondId);
	if (!def) return null;
	return {
		color: def.color || '',
		accent: def.accent || '',
		tiers: (def.tiers || []).map(t => ({
			count: t.count,
			desc: t.desc || t.summary || '',
			active: activeTier >= t.count,
		})),
	};
}
