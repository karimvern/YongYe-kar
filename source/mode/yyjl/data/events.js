/**
 * 《永夜将临》v2 开局/跨幕远古赐福与未知事件（?）库
 * 所有数值严格按无名杀 3~5 血原生尺度设计（代价最高 1 点体力，杜绝动辄扣 3 血暴毙）
 * 支持持久化缓存事件种子参数（cacheObj），退回大厅重进严格继承同一事件与选项，不可 SL 刷新
 */

import {
	grantRelicToRun,
	applyOfferToRun,
	addSupplyToRun,
	upgradeAnyCustomSkillInRun,
} from '../core/runState.js';
import { rollRandomRelic, YYJL_RELICS } from './relics.js';
import { rollSingleOffer, getRewardOfferDisplay } from './boons.js';
import { rollRandomSupply, YYJL_SUPPLIES } from './supplies.js';

/**
 * 构建开局「永夜先知」或跨幕「星穹古神」赐福事件（支持持久化参数复用）
 */
export function buildBlessingEvent(runState, cacheObj = null, lib = null) {
	const act = runState.act || 1;
	const isOpening = act === 1;

	let rareRelicId = cacheObj?.rareRelicId ?? null;
	let giftOffer = cacheObj?.giftOffer ?? null;

	if (!cacheObj || !cacheObj.initialized) {
		rareRelicId = rollRandomRelic(runState.relics, ['rare', 'uncommon', 'common'])?.id || null;
		giftOffer = rollSingleOffer(runState, lib, 'any', ['uncommon', 'rare', 'common']);
		if (cacheObj) {
			cacheObj.initialized = true;
			cacheObj.rareRelicId = rareRelicId;
			cacheObj.giftOffer = giftOffer;
		}
	}

	const rareRelic =
		rareRelicId && !runState.relics.includes(rareRelicId) ? YYJL_RELICS[rareRelicId] : null;
	const giftInfo = giftOffer ? getRewardOfferDisplay(giftOffer, lib) : null;

	const options = [
		{
			id: 'bless_shield',
			label: '【星铁战备】每场战斗开局基础护甲永久 +1（并回复 1 点体力）',
			tag: '稳健',
			apply(state) {
				state.baseHujia = Math.min(6, (state.baseHujia || 1) + 1);
				state.hp = Math.min(state.maxHp, state.hp + 1);
				return `星穹护佑加身：每战开局基础护甲提升至 ${state.baseHujia} 点，并回复 1 点体力。`;
			},
		},
		{
			id: 'bless_gold',
			label: '【古商馈赠】立即获得 100 金币',
			tag: '经济',
			apply(state) {
				state.gold += 100;
				return '沉甸甸的永夜古币落入囊中：金币 +100。';
			},
		},
	];

	if (giftOffer && giftInfo) {
		options.push({
			id: 'bless_offer',
			label: `【秘卷领悟】获得「${giftInfo.icon} ${giftInfo.name}」（${giftInfo.tagLabel}）`,
			tag: '构筑',
			apply(state) {
				const res = applyOfferToRun(state, giftOffer);
				if (!res.applied && res.reason === 'skill_slots_full') {
					// 赐福不卡槽位：若恰巧满槽，额外赠 1 槽并直接装配
					state.maxSkills = Math.min(6, (state.maxSkills || 4) + 1);
					applyOfferToRun(state, giftOffer);
				}
				return `你领悟了星穹启示：获得了「${giftInfo.name}」（${giftInfo.desc}）！`;
			},
		});
	}

	if (rareRelic) {
		options.push({
			id: 'bless_risk_relic',
			label: `【暗夜契约】失去 1 点体力，立即获得遗物「${rareRelic.name}」`,
			tag: '高风险',
			danger: true,
			disabled: runState.hp <= 1,
			apply(state) {
				state.hp = Math.max(1, state.hp - 1);
				grantRelicToRun(state, rareRelic.id);
				return `你以 1 点体力为代价立下契约，获得了遗物「${rareRelic.name}」（${rareRelic.desc}）！`;
			},
		});
	}

	return {
		id: isOpening ? 'yyjl_blessing_opening' : `yyjl_blessing_act_${act}`,
		title: isOpening ? '永夜先知的凝视' : `星穹古神的低语 · 第 ${act} 幕`,
		icon: isOpening ? '🌌' : '✨',
		desc: isOpening
			? '长夜降临于无名之境，古老的守望者在裂隙入口注视着你：“旅人，挑选一份启程的馈赠吧。”'
			: `你跨越了前方的永夜帷幕，踏入第 ${act} 幕。星穹中的古神为你敞开了新的抉择。`,
		options,
	};
}

/**
 * 未知事件（?）池（支持 cacheObj 持久化防 SL）
 */
export function rollUnknownEvent(runState, cacheObj = null, lib = null) {
	const eventIds = [
		'evt_star_altar',
		'evt_wandering_armorer',
		'evt_abandoned_vault',
		'evt_purify_spring',
		'evt_ancient_scrolls',
	];

	let pickedEventId = cacheObj?.eventId || null;
	let randRelicId = cacheObj?.randRelicId ?? null;
	let randBoonOffer = cacheObj?.randBoonOffer ?? null;
	let randEquipOffer = cacheObj?.randEquipOffer ?? null;
	let randSkillOffer = cacheObj?.randSkillOffer ?? null;
	let randSupplyId = cacheObj?.randSupplyId ?? null;

	if (!pickedEventId) {
		pickedEventId = eventIds[Math.floor(Math.random() * eventIds.length)];
		randRelicId = rollRandomRelic(runState.relics, ['common', 'uncommon', 'rare'])?.id || null;
		randBoonOffer = rollSingleOffer(runState, lib, 'boon', ['rare', 'uncommon', 'common']);
		randEquipOffer = rollSingleOffer(runState, lib, 'equip', ['uncommon', 'rare', 'common']);
		randSkillOffer = rollSingleOffer(runState, lib, 'skill', ['uncommon', 'rare', 'common']);
		randSupplyId = rollRandomSupply(['common', 'uncommon', 'rare'])?.id || 'supply_heal_dew';
		if (cacheObj) {
			cacheObj.eventId = pickedEventId;
			cacheObj.randRelicId = randRelicId;
			cacheObj.randBoonOffer = randBoonOffer;
			cacheObj.randEquipOffer = randEquipOffer;
			cacheObj.randSkillOffer = randSkillOffer;
			cacheObj.randSupplyId = randSupplyId;
		}
	}

	const randRelic =
		randRelicId && !runState.relics.includes(randRelicId) ? YYJL_RELICS[randRelicId] : null;
	const boonInfo = randBoonOffer ? getRewardOfferDisplay(randBoonOffer, lib) : null;
	const equipInfo = randEquipOffer ? getRewardOfferDisplay(randEquipOffer, lib) : null;
	const skillInfo = randSkillOffer ? getRewardOfferDisplay(randSkillOffer, lib) : null;
	const supplyDef = YYJL_SUPPLIES[randSupplyId] || YYJL_SUPPLIES.supply_heal_dew;

	const eventsById = {
		evt_star_altar: {
			id: 'evt_star_altar',
			title: '星陨祭坛',
			icon: '🌠',
			desc: '废墟中央矗立着一座仍在散发微光的星陨祭坛，碑文提示你可以献上些许气血换取永久赐福，或安静汲取余温。',
			options: [
				{
					id: 'blood_boon',
					label: boonInfo
						? `【血祭赐福】失去 1 点体力，获得常驻强化「${boonInfo.icon} ${boonInfo.name}」`
						: '【血祭赐福】失去 1 点体力，每战开局基础护甲 +1',
					tag: '强化',
					danger: true,
					disabled: runState.hp <= 1,
					apply(state) {
						state.hp = Math.max(1, state.hp - 1);
						if (randBoonOffer && boonInfo) {
							applyOfferToRun(state, randBoonOffer);
							return `你献出 1 点体力，获得了常驻强化「${boonInfo.name}」（${boonInfo.desc}）！`;
						}
						state.baseHujia = Math.min(6, (state.baseHujia || 1) + 1);
						return '你献出 1 点体力，每战开局基础护甲永久 +1！';
					},
				},
				{
					id: 'rest_warmth',
					label: '【汲取余温】回复 2 点体力（满血则下场战斗额外获 2 点护甲）',
					tag: '回复',
					apply(state) {
						if (state.hp < state.maxHp) {
							const before = state.hp;
							state.hp = Math.min(state.maxHp, state.hp + 2);
							return `你在祭坛旁短暂冥想，回复了 ${state.hp - before} 点体力。`;
						}
						state.nextBattleHujia = (state.nextBattleHujia || 0) + 2;
						return '你的状态已至圆满，余温化作护盾：下场战斗开始时额外获得 2 点护甲。';
					},
				},
				{
					id: 'leave',
					label: '【悄然离开】什么也不做',
					tag: '离开',
					apply() {
						return '你谨慎地绕过了星陨祭坛，继续深入回廊。';
					},
				},
			],
		},
		evt_wandering_armorer: {
			id: 'evt_wandering_armorer',
			title: '流浪星锻军械师',
			icon: '⚒️',
			desc: '一名身披残破披风的军械师正在永夜篝火旁擦拭神兵：“给我点金币，我替你签一份开局自动披挂的军械契约！”',
			options: [
				{
					id: 'buy_equip',
					label: equipInfo
						? `【签订契约】消耗 55 金币，获得「${equipInfo.icon} ${equipInfo.name}」`
						: '【定制护甲】消耗 55 金币，下场战斗额外获得 3 点护甲并获 1 件战备道具',
					tag: '开局装备',
					disabled: runState.gold < 55,
					apply(state) {
						state.gold -= 55;
						if (randEquipOffer && equipInfo) {
							applyOfferToRun(state, randEquipOffer);
							return `火星四溅！军械师为你签下了「${equipInfo.name}」（${equipInfo.desc}）。`;
						}
						state.nextBattleHujia = (state.nextBattleHujia || 0) + 3;
						addSupplyToRun(state, supplyDef.id);
						return `军械师为你打磨了重甲（下战 +3 护甲），并附赠了「${supplyDef.name}」。`;
					},
				},
				{
					id: 'trade_hp',
					label: '【以血换金】失去 1 点体力，获得 85 金币',
					tag: '交易',
					danger: true,
					disabled: runState.hp <= 1,
					apply(state) {
						state.hp = Math.max(1, state.hp - 1);
						state.gold += 85;
						return '你忍痛协助他搬运炽热星铁（-1 体力），获得了 85 金币报酬。';
					},
				},
				{
					id: 'leave',
					label: '【道别离开】',
					tag: '离开',
					apply() {
						return '你与军械师颔首致意后继续前行。';
					},
				},
			],
		},
		evt_abandoned_vault: {
			id: 'evt_abandoned_vault',
			title: '尘封秘库',
			icon: '🗝️',
			desc: '你在坍塌的城墙后发现了一座尚未开启的古代军械秘库，门缝间溢出诡异的紫雾。',
			options: [
				{
					id: 'open_vault',
					label: randRelic
						? `【强行开启】失去 1 点体力，获得遗物「${randRelic.name}」与 35 金币`
						: '【强行开启】失去 1 点体力，获得 110 金币',
					tag: '宝藏',
					danger: true,
					disabled: runState.hp <= 1,
					apply(state) {
						state.hp = Math.max(1, state.hp - 1);
						if (randRelic) {
							grantRelicToRun(state, randRelic.id);
							state.gold += 35;
							return `紫雾灼伤了你（-1 体力），但你成功带走了遗物「${randRelic.name}」和 35 金币！`;
						}
						state.gold += 110;
						return '你顶着紫雾取走了 110 金币（-1 体力）。';
					},
				},
				{
					id: 'grab_supply',
					label: `【搜索外室】免费获得战备道具「${supplyDef.icon} ${supplyDef.name}」`,
					tag: '战备道具',
					apply(state) {
						const added = addSupplyToRun(state, supplyDef.id);
						if (added) {
							return `你在外室匣中找到了一件「${supplyDef.name}」（${supplyDef.desc}）并收入行囊！`;
						}
						state.gold += 45;
						return '你的战备道具栏已满，转而将匣中器物变卖换得 45 金币。';
					},
				},
			],
		},
		evt_purify_spring: {
			id: 'evt_purify_spring',
			title: '月影清泉',
			icon: '💧',
			desc: '一泓散发清冷银光的泉水在永夜中静静流淌，传说它能洗去疲惫、淬炼心神。',
			options: [
				{
					id: 'drink',
					label: '【畅饮泉水】回复 2 点体力',
					tag: '治疗',
					apply(state) {
						const before = state.hp;
						state.hp = Math.min(state.maxHp, state.hp + 2);
						return `甘冽泉水润泽全身，你回复了 ${state.hp - before} 点体力。`;
					},
				},
				{
					id: 'temper_skill',
					label: '【清泉淬技】下场战斗额外获得 2 点护甲，并精炼 1 项未满级的永夜战技至 Lv2',
					tag: '淬炼',
					apply(state) {
						state.nextBattleHujia = (state.nextBattleHujia || 0) + 2;
						const upgradedName = upgradeAnyCustomSkillInRun(state);
						if (upgradedName) {
							return `银色泉水激荡心神：下战额外获得 2 点护甲，且「${upgradedName}」已精炼至 Lv2！`;
						}
						state.gold += 40;
						return '你的永夜战技已臻圆满：下战额外获得 2 点护甲，并拾得 40 金币。';
					},
				},
			],
		},
		evt_ancient_scrolls: {
			id: 'evt_ancient_scrolls',
			title: '古卷密室',
			icon: '📜',
			desc: '幽暗回廊深处藏着一间布满兵书竹简的密室，封存着历代名将的绝学与拓展经脉的秘法。',
			options: [
				{
					id: 'study_skill',
					label: skillInfo
						? `【研读残卷】失去 1 点体力，直接习得技能「${skillInfo.icon} ${skillInfo.name}」（满槽时自动扩充 1 槽）`
						: '【研读残卷】失去 1 点体力，获得 1 件随机战备道具与 45 金币',
					tag: '技能',
					danger: true,
					disabled: runState.hp <= 1,
					apply(state) {
						state.hp = Math.max(1, state.hp - 1);
						if (randSkillOffer && skillInfo) {
							if ((state.skills || []).length >= (state.maxSkills || 4)) {
								state.maxSkills = Math.min(6, (state.maxSkills || 4) + 1);
							}
							applyOfferToRun(state, randSkillOffer);
							return `你忍痛以心血解封竹简（-1 体力），习得了「${skillInfo.name}」（${skillInfo.desc}）！`;
						}
						addSupplyToRun(state, supplyDef.id);
						state.gold += 45;
						return '你整理了残卷中的兵法心得，获得 1 件战备道具与 45 金币。';
					},
				},
				{
					id: 'expand_slot',
					label: '【开拓经脉】消耗 65 金币，技能槽位上限 +1（最高 6 槽）',
					tag: '扩槽',
					disabled: runState.gold < 65 || (runState.maxSkills || 4) >= 6,
					apply(state) {
						state.gold -= 65;
						state.maxSkills = Math.min(6, (state.maxSkills || 4) + 1);
						return `经脉贯通！你的额外技能槽位上限提升至 ${state.maxSkills} 格。`;
					},
				},
				{
					id: 'leave',
					label: '【合卷离去】什么也不做',
					tag: '离开',
					apply() {
						return '你轻轻合上古卷，转身离开密室。';
					},
				},
			],
		},
	};

	return eventsById[pickedEventId] || eventsById.evt_star_altar;
}
