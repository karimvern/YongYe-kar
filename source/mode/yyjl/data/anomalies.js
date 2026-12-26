/**
 * 《永夜将临》v3 · P2 永夜异象（开局自选规则词条 & 星穹试炼固定异象池）
 * 纯数据与纯计算函数，支持 Node.js 独立单测
 */

export const YYJL_ANOMALIES = {
	anom_blood_pact: {
		id: 'anom_blood_pact',
		name: '血契狂潮',
		category: 'challenge',
		stars: 2,
		shortTag: '高压 · +2★',
		desc: '玩家初始体力上限 -1（最低 2）。',
	},
	anom_endless_shadow: {
		id: 'anom_endless_shadow',
		name: '永夜漫潮',
		category: 'challenge',
		stars: 2,
		shortTag: '高压 · +2★',
		desc: '每场战斗开局额外加入 1 张【蚀影】，且你的第 3、6、9…个回合开始时再获得 1 张【蚀影】。',
	},
	anom_elite_horde: {
		id: 'anom_elite_horde',
		name: '群魔乱舞',
		category: 'challenge',
		stars: 2,
		shortTag: '高压 · +2★',
		desc: '地图精英节点刷新率翻倍（最高 34%），所有精英敌人必定携带至少 2 条词条。',
	},
	anom_iron_foes: {
		id: 'anom_iron_foes',
		name: '铁壁重阵',
		category: 'challenge',
		stars: 1,
		shortTag: '高压 · +1★',
		desc: '所有敌方角色每场战斗开局额外获得 2 点护甲。',
	},
	anom_famine_market: {
		id: 'anom_famine_market',
		name: '荒年行商',
		category: 'challenge',
		stars: 1,
		shortTag: '高压 · +1★',
		desc: '永夜商铺所有商品与服务价格上浮 35%，且战后金币掉落减少 25%。',
	},
	anom_no_campfire_heal: {
		id: 'anom_no_campfire_heal',
		name: '熄火荒原',
		category: 'challenge',
		stars: 2,
		shortTag: '高压 · +2★',
		desc: '篝火营地无法执行「休整回血」（仅可整备护盾、战法升阶、扩槽、净化或星火复苏）。',
	},
	anom_chaos_weather: {
		id: 'anom_chaos_weather',
		name: '万象倾覆',
		category: 'double',
		stars: 1,
		shortTag: '双刃 · +1★',
		desc: '全地图 100% 战斗节点（含第一幕首层）必定触发战场天象。',
	},
	anom_fragile_gear: {
		id: 'anom_fragile_gear',
		name: '碎兵诅咒',
		category: 'challenge',
		stars: 2,
		shortTag: '高压 · +2★',
		desc: '每场战斗开局固定废除你的武器栏与防具栏（不可通过篝火净化解除）。',
	},
	anom_lone_wolf: {
		id: 'anom_lone_wolf',
		name: '孤星独行',
		category: 'challenge',
		stars: 2,
		shortTag: '高压 · +2★',
		desc: '跳过第一幕替补征召，强制单将孤勇独行；战后奖励固定享有精英级稀有倾向。',
	},
	anom_draft_blessing: {
		id: 'anom_draft_blessing',
		name: '星穹赠礼',
		category: 'fun',
		stars: 0,
		shortTag: '娱乐 · 0★',
		desc: '开局额外获得 2 件随机遗物与 150 金币（娱乐向：开启此项不解锁进阶、不计入赏金与高星成就）。',
	},
};

export const YYJL_ANOMALY_LIST = Object.values(YYJL_ANOMALIES);

/**
 * 计算所选异象集合的星级统计
 */
export function computeAnomalyStars(anomalyIds = []) {
	const ids = Array.isArray(anomalyIds) ? Array.from(new Set(anomalyIds)) : [];
	let totalStars = 0;
	let hasFunModifier = false;
	const defs = [];
	for (const id of ids) {
		const def = YYJL_ANOMALIES[id];
		if (!def) continue;
		defs.push(def);
		totalStars += Number(def.stars) || 0;
		if (def.category === 'fun') hasFunModifier = true;
	}
	return {
		ids: defs.map(d => d.id),
		defs,
		totalStars,
		effectiveStars: hasFunModifier ? 0 : totalStars,
		hasFunModifier,
	};
}

/**
 * 返回可用于每日 / 每周星穹试炼抽取的非娱乐向挑战异象列表
 */
export function getTrialEligibleAnomalies() {
	return YYJL_ANOMALY_LIST.filter(a => a.category !== 'fun');
}
