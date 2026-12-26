/**
 * 《永夜将临》v3 开局/跨幕远古赐福与 16 个未知事件（?）库
 * 所有数值严格按无名杀 3~5 血原生尺度设计，融入装备栏废除、开局【蚀影】契约、净化与高风险赌博博弈
 * 支持持久化缓存事件种子参数（cacheObj），退回大厅重进严格继承同一事件与选项，不可 SL 刷新
 */

import {
	grantRelicToRun,
	applyOfferToRun,
	addSupplyToRun,
	removeSkillFromRun,
	getUpgradableZhanfas,
	upgradeZhanfaInRun,
	upgradeAnyZhanfaInRun,
	addCursedEquipSlot,
	cleanseCursedEquipSlot,
	addRunShadowCurse,
	cleanseRunShadowCurse,
} from '../core/runState.js';
import { rollRandomRelic, YYJL_RELICS } from './relics.js';
import {
	rollSingleOffer,
	getRewardOfferDisplay,
	getSkillDisplayInfo,
	getZhanfaDisplayInfo,
} from './boons.js';
import { rollRandomSupply, YYJL_SUPPLIES } from './supplies.js';
import { getEquipSlotLabel } from './curses.js';

const ALL_EQUIP_SLOTS = ['equip1', 'equip2', 'equip3', 'equip4', 'equip5'];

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
		const preferKind = Math.random() < 0.55 ? 'zhanfa' : 'skill';
		giftOffer =
			rollSingleOffer(runState, lib, preferKind, ['rare', 'uncommon', 'common', 'epic']) ||
			rollSingleOffer(runState, lib, preferKind === 'zhanfa' ? 'skill' : 'zhanfa', ['uncommon', 'rare', 'common']);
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
				state.baseHujia = Math.min(8, (state.baseHujia || 1) + 1);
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
		const replaceHint =
			giftOffer.kind === 'zhanfa' && giftInfo.replacesZhanfaId && giftInfo.subDesc
				? `，${giftInfo.subDesc}`
				: '';
		options.push({
			id: 'bless_offer',
			label: `【秘卷领悟】获得「${giftInfo.icon} ${giftInfo.name}」（${giftInfo.tagLabel}${replaceHint}）`,
			tag: '构筑',
			skillTerms: giftOffer.kind === 'skill' ? [{ name: giftInfo.name, id: giftOffer.id }] : [],
			apply(state) {
				const res = applyOfferToRun(state, giftOffer, lib);
				if (!res.applied && res.reason === 'skill_slots_full') {
					state.maxSkills = Math.min(6, (state.maxSkills || 4) + 1);
					applyOfferToRun(state, giftOffer, lib);
				}
				if (res.replacedFrom && !res.upgradedFrom) {
					const oldName = getZhanfaDisplayInfo(res.replacedFrom, lib).name;
					return `你领悟了星穹启示：获得了「${giftInfo.name}」（${giftInfo.desc}），已替换原有同系列战法「${oldName}」！`;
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
				grantRelicToRun(state, rareRelic.id, lib);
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

const UNKNOWN_EVENT_IDS = [
	'evt_star_altar',
	'evt_wandering_armorer',
	'evt_abandoned_vault',
	'evt_purify_spring',
	'evt_ancient_scrolls',
	// v3 新增 11 个高决策事件
	'evt_sunder_altar',
	'evt_shadow_broker',
	'evt_mirror_abyss',
	'evt_star_pawnshop',
	'evt_broken_armory',
	'evt_lightless_sanctum',
	'evt_night_gambler',
	'evt_ancient_arena',
	'evt_star_scavenger',
	'evt_time_rift',
	'evt_forbidden_tome',
];

/**
 * 未知事件（?）池（共 16 个，支持本局去重与 cacheObj 持久化防 SL）
 */
export function rollUnknownEvent(runState, cacheObj = null, lib = null) {
	let pickedEventId = cacheObj?.eventId || null;
	let randRelicId = cacheObj?.randRelicId ?? null;
	let randRareRelicId = cacheObj?.randRareRelicId ?? null;
	let randBoonOffer = cacheObj?.randBoonOffer ?? null;
	let randEquipOffer = cacheObj?.randEquipOffer ?? null;
	let randEquipOffer2 = cacheObj?.randEquipOffer2 ?? null;
	let randSkillOffer = cacheObj?.randSkillOffer ?? null;
	let randRareSkillOffer = cacheObj?.randRareSkillOffer ?? null;
	let randSupplyId = cacheObj?.randSupplyId ?? null;
	let randSupplyId2 = cacheObj?.randSupplyId2 ?? null;
	let sacrificeEquipSlot = cacheObj?.sacrificeEquipSlot ?? null;
	let gambleRoll = cacheObj?.gambleRoll ?? null;

	if (!pickedEventId) {
		const seen = Array.isArray(runState.seenEventIds) ? runState.seenEventIds : [];
		const unseen = UNKNOWN_EVENT_IDS.filter(id => !seen.includes(id));
		const candidateIds = unseen.length ? unseen : UNKNOWN_EVENT_IDS;
		pickedEventId = candidateIds[Math.floor(Math.random() * candidateIds.length)];

		if (Array.isArray(runState.seenEventIds)) {
			if (!unseen.length) runState.seenEventIds.length = 0;
			if (!runState.seenEventIds.includes(pickedEventId)) {
				runState.seenEventIds.push(pickedEventId);
			}
		}

		randRelicId = rollRandomRelic(runState.relics, ['common', 'uncommon', 'rare'])?.id || null;
		randRareRelicId = rollRandomRelic(runState.relics, ['rare', 'uncommon'])?.id || null;
		randBoonOffer = rollSingleOffer(runState, lib, 'boon', ['rare', 'uncommon', 'common']);
		randEquipOffer = rollSingleOffer(runState, lib, 'equip', ['uncommon', 'rare', 'common']);
		randEquipOffer2 = rollSingleOffer(runState, lib, 'equip', ['rare', 'uncommon', 'common']);
		randSkillOffer = rollSingleOffer(runState, lib, 'skill', ['uncommon', 'rare', 'common']);
		randRareSkillOffer = rollSingleOffer(runState, lib, 'skill', ['rare', 'uncommon']);
		randSupplyId = rollRandomSupply(['common', 'uncommon', 'rare'])?.id || 'supply_heal_dew';
		randSupplyId2 = rollRandomSupply(['uncommon', 'rare', 'common'])?.id || 'supply_purify_light';

		const cursedSet = new Set(runState.cursedEquipSlots || []);
		const availSlots = ALL_EQUIP_SLOTS.filter(s => !cursedSet.has(s));
		sacrificeEquipSlot = availSlots.length
			? availSlots[Math.floor(Math.random() * availSlots.length)]
			: 'equip1';
		gambleRoll = Math.random();

		if (cacheObj) {
			Object.assign(cacheObj, {
				eventId: pickedEventId,
				randRelicId,
				randRareRelicId,
				randBoonOffer,
				randEquipOffer,
				randEquipOffer2,
				randSkillOffer,
				randRareSkillOffer,
				randSupplyId,
				randSupplyId2,
				sacrificeEquipSlot,
				gambleRoll,
			});
		}
	}

	const randRelic =
		randRelicId && !runState.relics.includes(randRelicId) ? YYJL_RELICS[randRelicId] : null;
	const randRareRelic =
		randRareRelicId && !runState.relics.includes(randRareRelicId) ? YYJL_RELICS[randRareRelicId] : null;
	const boonInfo = randBoonOffer ? getRewardOfferDisplay(randBoonOffer, lib) : null;
	const equipInfo = randEquipOffer ? getRewardOfferDisplay(randEquipOffer, lib) : null;
	const equipInfo2 = randEquipOffer2 ? getRewardOfferDisplay(randEquipOffer2, lib) : null;
	const skillInfo = randSkillOffer ? getRewardOfferDisplay(randSkillOffer, lib) : null;
	const rareSkillInfo = randRareSkillOffer ? getRewardOfferDisplay(randRareSkillOffer, lib) : null;
	const supplyDef = YYJL_SUPPLIES[randSupplyId] || YYJL_SUPPLIES.supply_heal_dew;
	const supplyDef2 = YYJL_SUPPLIES[randSupplyId2] || YYJL_SUPPLIES.supply_purify_light;
	const hasCursedEquip = (runState.cursedEquipSlots || []).length > 0;
	const hasRunShadow = (runState.startShadowCount || 0) > 0;
	const ownedExtraSkills = Array.isArray(runState.skills) ? runState.skills : [];
	const firstExtraSkill = ownedExtraSkills[0] || null;
	const firstExtraSkillInfo = firstExtraSkill
		? getSkillDisplayInfo(firstExtraSkill.id, firstExtraSkill.level || 1, lib)
		: null;
	const firstSupplyId = (runState.potions || [])[0] || null;
	const firstSupplyDef = firstSupplyId ? YYJL_SUPPLIES[firstSupplyId] : null;

	const upgradableZhanfas = getUpgradableZhanfas(runState, lib);
	const hasUpgradableZhanfa = upgradableZhanfas.length > 0;

	const eventsById = {
		// ===== 原有 5 个事件 =====
		evt_star_altar: {
			id: 'evt_star_altar',
			title: '星陨祭坛',
			icon: '🌠',
			desc: '废墟中央矗立着一座仍在散发微光的星陨祭坛，碑文提示你可以献上些许气血换取永久赐福，或安静汲取余温。',
			options: [
				{
					id: 'blood_boon',
					label: boonInfo
						? `【血祭赐福】失去 2 点体力，获得常驻强化「${boonInfo.icon} ${boonInfo.name}」`
						: '【血祭赐福】失去 2 点体力，每战开局基础护甲 +1',
					tag: '强化',
					danger: true,
					disabled: runState.hp <= 2,
					apply(state) {
						state.hp = Math.max(1, state.hp - 2);
						if (randBoonOffer && boonInfo) {
							applyOfferToRun(state, randBoonOffer);
							return `你献出 2 点体力，获得了常驻强化「${boonInfo.name}」（${boonInfo.desc}）！`;
						}
						state.baseHujia = Math.min(8, (state.baseHujia || 1) + 1);
						return '你献出 2 点体力，每战开局基础护甲永久 +1！';
					},
				},
				{
					id: 'rest_warmth',
					label: '【汲取余温】回复 1 点体力（满血则下场战斗额外获 2 点护甲）',
					tag: '回复',
					apply(state) {
						if (state.hp < state.maxHp) {
							const before = state.hp;
							state.hp = Math.min(state.maxHp, state.hp + 1);
							return `你在祭坛旁短暂冥想，回复了 ${state.hp - before} 点体力。`;
						}
						state.nextBattleHujia = (state.nextBattleHujia || 0) + 2;
						return '星火余温化作护盾：下场战斗开始时额外获得 2 点护甲。';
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
						? `【签订契约】消耗 135 金币，获得「${equipInfo.icon} ${equipInfo.name}」`
						: '【定制护甲】消耗 55 金币，下场战斗额外获得 2 点护甲并获 1 件战备道具',
					tag: '开局装备',
					disabled: runState.gold < (equipInfo ? 135 : 55),
					apply(state) {
						if (randEquipOffer && equipInfo) {
							state.gold -= 135;
							applyOfferToRun(state, randEquipOffer);
							return `火星四溅！军械师为你签下了「${equipInfo.name}」（${equipInfo.desc}）。`;
						}
						state.gold -= 55;
						state.nextBattleHujia = (state.nextBattleHujia || 0) + 2;
						addSupplyToRun(state, supplyDef.id);
						return `军械师为你打磨了重甲（下战 +2 护甲），并附赠了「${supplyDef.name}」。`;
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
						? `【强行开启】失去 2 点体力，获得遗物「${randRelic.name}」与 5 金币`
						: '【强行开启】失去 2 点体力，获得 130 金币',
					tag: '宝藏',
					danger: true,
					disabled: runState.hp <= 2,
					apply(state) {
						state.hp = Math.max(1, state.hp - 2);
						if (randRelic) {
							grantRelicToRun(state, randRelic.id);
							state.gold += 5;
							return `紫雾灼伤了你（-2 体力），但你成功带走了遗物「${randRelic.name}」和 5 金币！`;
						}
						state.gold += 130;
						return '你顶着紫雾取走了 140 金币（-2 体力）。';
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
					label: '【畅饮泉水】回复 1 点体力',
					tag: '治疗',
					apply(state) {
						const before = state.hp;
						state.hp = Math.min(state.maxHp, state.hp + 1);
						return `甘冽泉水润泽全身，你回复了 ${state.hp - before} 点体力。`;
					},
				},
				{
					id: 'temper_skill',
					label: hasUpgradableZhanfa
						? '【清泉淬技】下场战斗额外获得 1 点护甲，并选择升阶 1 项已拥有的永夜战法'
						: '【清泉淬技】下场战斗额外获得 1 点护甲，并拾得 40 金币（当前无可升阶战法）',
					tag: '升阶',
					pickZhanfaUpgrade: hasUpgradableZhanfa,
					pickTitle: '清泉淬技 · 选择升阶战法',
					pickSubtitle: '选择 1 项已拥有的永夜战法升阶，同时下场战斗额外获得 1 点护甲（点取消不消耗选择）',
					apply(state, selectedZhanfaId = null) {
						state.nextBattleHujia = (state.nextBattleHujia || 0) + 1;
						const upg = selectedZhanfaId
							? upgradeZhanfaInRun(state, selectedZhanfaId, lib)
							: upgradeAnyZhanfaInRun(state, lib);
						if (upg && upg.ok !== false) {
							return `银色泉水激荡心神：下战额外获得 1 点护甲，且永夜战法「${upg.oldName}」已升阶为「${upg.newName}」！`;
						}
						state.gold += 40;
						return '当前没有可升阶的永夜战法：下战额外获得 1 点护甲，并拾得 40 金币。';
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
						? `【研读残卷】失去 2 点体力，直接习得技能「${skillInfo.icon} ${skillInfo.name}」（满槽时自动扩充 1 槽）`
						: '【研读残卷】失去 1 点体力，获得 1 件随机战备道具与 25 金币',
					tag: '技能',
					skillTerms: skillInfo ? [{ name: skillInfo.name, id: randSkillOffer.id }] : [],
					danger: true,
					disabled: skillInfo ? runState.hp <= 2 : runState.hp <= 1,
					apply(state) {
						if (randSkillOffer && skillInfo) {
							state.hp = Math.max(1, state.hp - 2);
							if ((state.skills || []).length >= (state.maxSkills || 4)) {
								state.maxSkills = Math.min(6, (state.maxSkills || 4) + 1);
							}
							applyOfferToRun(state, randSkillOffer);
							return `你忍痛以心血解封竹简（-2 体力），习得了「${skillInfo.name}」（${skillInfo.desc}）！`;
						}
						state.hp = Math.max(1, state.hp - 1);
						addSupplyToRun(state, supplyDef.id);
						state.gold += 25;
						return '你整理了残卷中的兵法心得，获得 1 件战备道具与 25 金币。';
					},
				},
				{
					id: 'expand_slot',
					label: '【开拓经脉】消耗 100 金币，技能槽位上限 +1（最高 6 槽）',
					tag: '扩槽',
					disabled: runState.gold < 100 || (runState.maxSkills || 4) >= 6,
					apply(state) {
						state.gold -= 100;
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

		// ===== v3 新增 11 个高决策事件 =====
		evt_sunder_altar: {
			id: 'evt_sunder_altar',
			title: '断兵祭坛',
			icon: '🪓',
			desc: '一座插满断裂神兵的玄铁祭坛低声震鸣。若献祭一个装备栏的承装之力（后续可在篝火修复），祭坛将回馈珍稀遗物与古币。',
			options: [
				{
					id: 'sacrifice_slot',
					label: randRareRelic
						? `【献祭${getEquipSlotLabel(sacrificeEquipSlot)}】永久废除该装备栏（篝火可修复），获得遗物「${randRareRelic.name}」与 10 金币`
						: `【献祭${getEquipSlotLabel(sacrificeEquipSlot)}】永久废除该装备栏（篝火可修复），获得 165 金币`,
					tag: '侵蚀交易',
					danger: true,
					disabled: (runState.cursedEquipSlots || []).length >= 4,
					apply(state) {
						addCursedEquipSlot(state, sacrificeEquipSlot);
						if (randRareRelic) {
							grantRelicToRun(state, randRareRelic.id);
							state.gold += 10;
							return `你的「${getEquipSlotLabel(sacrificeEquipSlot)}」被暗影封锁，换得了遗物「${randRareRelic.name}」与 10 金币！`;
						}
						state.gold += 165;
						return `你的「${getEquipSlotLabel(sacrificeEquipSlot)}」被暗影封锁，换得了 165 金币！`;
					},
				},
				{
					id: 'repair_slot',
					label: '【重铸装备栏】消耗 45 金币，立即修复 1 个被废除的装备栏',
					tag: '净化',
					disabled: !hasCursedEquip || runState.gold < 145,
					apply(state) {
						state.gold -= 145;
						const repaired = cleanseCursedEquipSlot(state);
						return `祭坛铁火重燃，你被废除的「${getEquipSlotLabel(repaired)}」已恢复如初！`;
					},
				},
				{
					id: 'leave',
					label: '【转身离开】不触碰祭坛',
					tag: '离开',
					apply() {
						return '你压下贪念，悄然离开了断兵祭坛。';
					},
				},
			],
		},

		evt_shadow_broker: {
			id: 'evt_shadow_broker',
			title: '暗影契约者',
			icon: '🌑',
			desc: '黑雾中浮现一名兜帽商贩，手中托着一枚幽暗的影核：“接纳一道永夜【蚀影】侵蚀，我立刻予你巨额古币与星穹强化——随时可在篝火净化。”',
			options: [
				{
					id: 'accept_shadow',
					label: boonInfo
						? `【缔结影契】每战开局永久 +1 张【蚀影】，立即获得 5 金币与「${boonInfo.name}」`
						: '【缔结影契】每战开局永久 +1 张【蚀影】，立即获得 190 金币',
					tag: '影契',
					danger: true,
					disabled: (runState.startShadowCount || 0) >= 3,
					apply(state) {
						addRunShadowCurse(state, 1);
						if (randBoonOffer && boonInfo) {
							state.gold += 5;
							applyOfferToRun(state, randBoonOffer);
							return `一道冰冷的【蚀影】缠上了你的指尖，你获得了 5 金币与「${boonInfo.name}」！`;
						}
						state.gold += 190;
						return '一道冰冷的【蚀影】缠上了你的指尖，你获得了 190 金币！';
					},
				},
				{
					id: 'buy_purify',
					label: '【购置清光符】消耗 35 金币，获得 1 件战备道具「净夜清光符」',
					tag: '反制',
					disabled: runState.gold < 35 || (runState.potions || []).length >= (runState.maxPotions || 3),
					apply(state) {
						state.gold -= 35;
						addSupplyToRun(state, 'supply_purify_light');
						return '你以 35 金币购入了一张「净夜清光符」，以备不时之需。';
					},
				},
				{
					id: 'leave',
					label: '【拒绝交易】',
					tag: '离开',
					apply() {
						return '兜帽商贩发出一声轻笑，随黑雾消散无踪。';
					},
				},
			],
		},

		evt_mirror_abyss: {
			id: 'evt_mirror_abyss',
			title: '残夜镜渊',
			icon: '🪞',
			desc: '一面悬浮于裂隙之上的古镜映出你的倒影，伸手探入镜面或许能取出沉睡的秘宝，也可能遭到镜渊反噬。',
			options: [
				{
					id: 'reach_mirror',
					label: '【探手镜渊】50% 免费获 1 件稀有遗物，50% 失去 1 体力并获 1 件战备道具',
					tag: '博弈',
					danger: true,
					disabled: runState.hp <= 1,
					apply(state) {
						if (gambleRoll < 0.5 && randRareRelic) {
							grantRelicToRun(state, randRareRelic.id);
							return `镜面泛起星光！你毫发无损地取出了遗物「${randRareRelic.name}」（${randRareRelic.desc}）！`;
						}
						state.hp = Math.max(1, state.hp - 1);
						const added = addSupplyToRun(state, supplyDef.id);
						if (added) {
							return `镜刃割伤了你的手臂（-1 体力），你只抓出一件「${supplyDef.name}」。`;
						}
						state.gold += 45;
						return '镜刃割伤了你的手臂（-1 体力），你抓出碎晶折算了 45 金币。';
					},
				},
				{
					id: 'collect_dust',
					label: '【拾取镜尘】稳健获得 45 金币',
					tag: '稳健',
					apply(state) {
						state.gold += 45;
						return '你只拂取了镜框边缘的星尘古币（+45 金币），安然离去。';
					},
				},
			],
		},

		evt_star_pawnshop: {
			id: 'evt_star_pawnshop',
			title: '星穹当铺',
			icon: '⚖️',
			desc: '回廊转角处挂着一盏幽蓝灯笼，掌柜正用天平称量记忆：“把用不上的招式典当给我，我给你换一件真正的奇珍！”',
			options: [
				{
					id: 'pawn_skill',
					label: firstExtraSkillInfo
						? randRelic
							? `【典当「${firstExtraSkillInfo.baseName}」】遗忘该额外技能，换取 1 件随机遗物`
							: `【典当「${firstExtraSkillInfo.baseName}」】遗忘该额外技能，换取 180 金币`
						: '【典当技能】当前暂无可典当的额外技能',
					tag: '置换',
					skillTerms:
						firstExtraSkill && firstExtraSkillInfo
							? [{ name: firstExtraSkillInfo.baseName, id: firstExtraSkill.id }]
							: [],
					disabled: !firstExtraSkill,
					apply(state) {
						removeSkillFromRun(state, firstExtraSkill.id);
						if (randRelic) {
							grantRelicToRun(state, randRelic.id);
							return `你典当了「${firstExtraSkillInfo.baseName}」，获得了遗物「${randRelic.name}」！`;
						}
						state.gold += 180;
						return `你典当了「${firstExtraSkillInfo.baseName}」，换得了 180 金币！`;
					},
				},
				{
					id: 'buy_discount_supply',
					label: `【低价收货】消耗 30 金币，获得战备道具「${supplyDef2.name}」`,
					tag: '补给',
					disabled: runState.gold < 30 || (runState.potions || []).length >= (runState.maxPotions || 3),
					apply(state) {
						state.gold -= 30;
						addSupplyToRun(state, supplyDef2.id);
						return `你花 30 金币买下了打折的「${supplyDef2.name}」。`;
					},
				},
				{
					id: 'leave',
					label: '【拱手告辞】',
					tag: '离开',
					apply() {
						return '你谢过掌柜后离开当铺。';
					},
				},
			],
		},

		evt_broken_armory: {
			id: 'evt_broken_armory',
			title: '破损的星械库',
			icon: '🛡️',
			desc: '古老军械库的大门半掩着，武器架上并排陈列着两份仍保有灵气的装备契约。',
			options: [
				{
					id: 'pick_eq_1',
					label: equipInfo
						? `【取走左架】消耗 90 金币，签订「${equipInfo.name}」`
						: '【整备左架】消耗 110 金币，基础护甲永久 +1',
					tag: '契约',
					disabled: runState.gold < (equipInfo ? 90 : 110),
					apply(state) {
						if (randEquipOffer && equipInfo) {
							state.gold -= 90;
							applyOfferToRun(state, randEquipOffer);
							return `你签下了「${equipInfo.name}」（${equipInfo.desc}）。`;
						}
						state.gold -= 110;
						state.baseHujia = Math.min(8, (state.baseHujia || 0) + 1);
						return '你加固了全身甲胄，每战基础护甲永久 +1！';
					},
				},
				{
					id: 'pick_eq_2',
					label: equipInfo2
						? `【强撬右架】失去 1 点体力，免费签订「${equipInfo2.name}」并获 1 件战备道具`
						: '【强撬右架】失去 1 点体力，获得 1 件战备道具与 10 金币',
					tag: '强取',
					danger: true,
					disabled: runState.hp <= 1,
					apply(state) {
						state.hp = Math.max(1, state.hp - 1);
						addSupplyToRun(state, supplyDef.id);
						if (randEquipOffer2 && equipInfo2) {
							applyOfferToRun(state, randEquipOffer2);
							return `禁制震伤了你（-1 体力），但你成功签下「${equipInfo2.name}」并拾得「${supplyDef.name}」！`;
						}
						state.gold += 10;
						return `禁制震伤了你（-1 体力），你拾得「${supplyDef.name}」与 10 金币。`;
					},
				},
				{
					id: 'leave',
					label: '【谨慎离开】',
					tag: '离开',
					apply() {
						return '你没有触动军械库的禁制，径直前行。';
					},
				},
			],
		},

		evt_lightless_sanctum: {
			id: 'evt_lightless_sanctum',
			title: '无光圣堂',
			icon: '⛪',
			desc: '坍塌圣堂的祭台前仍有一缕纯净微光在流转，它能驱散附着在你身上的永夜侵蚀。',
			options: [
				{
					id: 'cleanse_all',
					label:
						hasCursedEquip || hasRunShadow
							? '【沐光净化】免费修复 1 个被废除的装备栏或清除 1 层开局【蚀影】侵蚀'
							: '【圣堂祈祷】当前无持久侵蚀，下场战斗开始额外获得 2 点护甲',
					tag: '净化',
					apply(state) {
						if ((state.cursedEquipSlots || []).length > 0) {
							const slot = cleanseCursedEquipSlot(state);
							return `圣光照亮裂痕，你被废除的「${getEquipSlotLabel(slot)}」已完全修复！`;
						}
						if ((state.startShadowCount || 0) > 0) {
							cleanseRunShadowCurse(state, 1);
							return '圣光驱散了缠绕的暗影：开局持久【蚀影】侵蚀 -1！';
						}
						state.nextBattleHujia = (state.nextBattleHujia || 0) + 2;
						return '柔和圣光化作护壁：下场战斗开始时额外获得 2 点护甲！';
					},
				},
				{
					id: 'take_purify_supply',
					label: '【带走圣烛】获得 1 件战备道具「净夜清光符」与 25 金币',
					tag: '补给',
					apply(state) {
						const ok = addSupplyToRun(state, 'supply_purify_light');
						state.gold += 25;
						return ok
							? '你收起祭台上的「净夜清光符」并拾得 25 金币。'
							: '战备栏已满，你将圣烛折算后共获得 55 金币。';
					},
				},
			],
		},

		evt_night_gambler: {
			id: 'evt_night_gambler',
			title: '永夜骰客',
			icon: '🎲',
			desc: '一名戴着银色假面的骰客在路边摊开星图骰盘：“50 金币一局，赢了拿走 125 金币，输了我也送你一件战备道具交个朋友！”',
			options: [
				{
					id: 'bet_gold',
					label: '【押注 50 金币】55% 赢取 125 金币，45% 仅获 1 件随机战备道具',
					tag: '对赌',
					disabled: runState.gold < 50,
					apply(state) {
						state.gold -= 50;
						if (gambleRoll < 0.55) {
							state.gold += 125;
							return '星骰落定，全点通吃！你赢回了 125 金币（净赚 +75 金）！';
						}
						const added = addSupplyToRun(state, supplyDef2.id);
						if (added) {
							return `点数略逊一筹……骰客笑着抛给你一件「${supplyDef2.name}」作为慰问。`;
						}
						state.gold += 20;
						return '点数略逊一筹……战备栏已满，骰客退还了你 20 金币。';
					},
				},
				{
					id: 'leave',
					label: '【谢绝赌局】保留金币前行',
					tag: '离开',
					apply() {
						return '你婉拒了骰客的邀约，稳步向前。';
					},
				},
			],
		},

		evt_ancient_arena: {
			id: 'evt_ancient_arena',
			title: '古代演武场',
			icon: '⚔️',
			desc: '残破的石碑上刻满历代将星的切磋剑痕，站在演武阵中能令战技顿悟或脱胎换骨。',
			options: [
				{
					id: 'blood_refine',
					label: hasUpgradableZhanfa
						? '【以战养技】失去 2 点体力，选择升阶 1 项已拥有的永夜战法并获得 40 金币'
						: '【以战养技】失去 2 点体力，下场战斗获 3 点护甲并获得 40 金币（当前无可升阶战法）',
					tag: '升阶',
					danger: true,
					disabled: runState.hp <= 2,
					pickZhanfaUpgrade: hasUpgradableZhanfa,
					pickTitle: '以战养技 · 选择升阶战法',
					pickSubtitle: '确认后将失去 2 点体力、升阶所选永夜战法并获得 40 金币（点取消不扣体力）',
					apply(state, selectedZhanfaId = null) {
						state.hp = Math.max(1, state.hp - 2);
						state.gold += 40;
						const upg = selectedZhanfaId
							? upgradeZhanfaInRun(state, selectedZhanfaId, lib)
							: upgradeAnyZhanfaInRun(state, lib);
						if (upg && upg.ok !== false) {
							return `汗血挥洒间兵势大成（-2 体力）：永夜战法「${upg.oldName}」已升阶为「${upg.newName}」，并获 40 金币！`;
						}
						state.nextBattleHujia = (state.nextBattleHujia || 0) + 3;
						return '当前没有可升阶的永夜战法（-2 体力）：改为下战获 3 点护甲与 40 金币。';
					},
				},
				{
					id: 'recast_skill',
					label:
						firstExtraSkillInfo && rareSkillInfo
							? `【重铸招式】遗忘「${firstExtraSkillInfo.baseName}」，改为习得「${rareSkillInfo.name}」`
							: '【临阵观摩】下场战斗额外获得 2 点护甲',
					tag: '重铸',
					skillTerms:
						firstExtraSkill && firstExtraSkillInfo && rareSkillInfo
							? [
									{ name: firstExtraSkillInfo.baseName, id: firstExtraSkill.id },
									{ name: rareSkillInfo.name, id: randRareSkillOffer.id },
							  ]
							: [],
					apply(state) {
						if (firstExtraSkill && randRareSkillOffer && rareSkillInfo) {
							removeSkillFromRun(state, firstExtraSkill.id);
							applyOfferToRun(state, randRareSkillOffer);
							return `旧招化新！你遗忘了「${firstExtraSkillInfo.baseName}」，领悟了「${rareSkillInfo.name}」！`;
						}
						state.nextBattleHujia = (state.nextBattleHujia || 0) + 2;
						return '你细观碑文有所领悟，下场战斗开局额外获得 2 点护甲。';
					},
				},
			],
		},

		evt_star_scavenger: {
			id: 'evt_star_scavenger',
			title: '星骸拾荒者',
			icon: '🎒',
			desc: '一名背负巨型行囊的拾荒者正整理战利品：“行囊里有多余的战备道具吗？我高价收，也可以便宜打包卖你两件！”',
			options: [
				{
					id: 'sell_supply',
					label: firstSupplyDef
						? `【出售「${firstSupplyDef.name}」】交出首格战备道具，换取 75 金币`
						: '【出售战备】当前没有可出售的战备道具',
					tag: '变现',
					disabled: !firstSupplyDef,
					apply(state) {
						state.potions.shift();
						state.gold += 75;
						return `你将「${firstSupplyDef.name}」卖给拾荒者，进账 75 金币！`;
					},
				},
				{
					id: 'buy_bundle',
					label: `【打包补给】消耗 45 金币，获得「${supplyDef.name}」与「破阵雷楔」`,
					tag: '补给',
					disabled: runState.gold < 45,
					apply(state) {
						state.gold -= 45;
						let gained = 0;
						if (addSupplyToRun(state, supplyDef.id)) gained++;
						if (addSupplyToRun(state, 'supply_break_wedge')) gained++;
						if (gained === 0) {
							state.gold += 45;
							return '你的战备栏已满，拾荒者退还了你的 45 金币。';
						}
						return `你花 45 金币补充了 ${gained} 件战备道具，整装待发！`;
					},
				},
				{
					id: 'leave',
					label: '【摆手离去】',
					tag: '离开',
					apply() {
						return '你与拾荒者挥别后继续踏入深渊。';
					},
				},
			],
		},

		evt_time_rift: {
			id: 'evt_time_rift',
			title: '时空裂隙',
			icon: '⏳',
			desc: '一道闪烁银光的时空断层悬浮在走廊中央，隐约能折射并复制你随身携带的器物。',
			options: [
				{
					id: 'duplicate_supply',
					label: firstSupplyDef
						? `【折射复制】战备上限 +1（上限 5），并复制 1 件「${firstSupplyDef.name}」`
						: '【拓宽裂隙】战备上限 +1（上限 5），并获得 1 件「破阵雷楔」',
					tag: '扩充',
					disabled: (runState.maxPotions || 3) >= 5 && (runState.potions || []).length >= 5,
					apply(state) {
						state.maxPotions = Math.min(5, (state.maxPotions || 3) + 1);
						const copyId = firstSupplyId || 'supply_break_wedge';
						addSupplyToRun(state, copyId);
						const name = YYJL_SUPPLIES[copyId]?.name || '战备道具';
						return `时空折射生效！你的战备上限升至 ${state.maxPotions} 格，并获得了「${name}」！`;
					},
				},
				{
					id: 'rewind_wound',
					label: '【时间回溯】回复 1 点体力并获得 25 金币',
					tag: '回溯',
					apply(state) {
						const before = state.hp;
						state.hp = Math.min(state.maxHp, state.hp + 1);
						state.gold += 25;
						return `时光倒流抚平伤痕，你回复了 ${state.hp - before} 点体力并拾得 25 金币。`;
					},
				},
			],
		},

		evt_forbidden_tome: {
			id: 'evt_forbidden_tome',
			title: '禁忌兵书',
			icon: '📕',
			desc: '石棺上敞开着一卷漆黑兵书，书页翻动间渗出阵阵黑雾。强行通读能获顶级绝学，但暗影会如影随形。',
			options: [
				{
					id: 'read_forbidden',
					label: rareSkillInfo
						? `【强读禁卷】习得稀有技能「${rareSkillInfo.name}」并扩充 1 槽；代价：每场开局塞入 2 张【蚀影】`
						: randRareRelic
							? `【强读禁卷】获得 1 件稀有遗物「${randRareRelic.name}」；代价：每场开局塞入 2 张【蚀影】`
							: '【强读禁卷】获得 110 金币；代价：每场开局塞入 2 张【蚀影】',
					tag: '禁术',
					skillTerms: rareSkillInfo ? [{ name: rareSkillInfo.name, id: randRareSkillOffer.id }] : [],
					danger: true,
					apply(state) {
						//state.nextBattleShadowCount = (state.nextBattleShadowCount || 0) + 2;
						addRunShadowCurse(state, 2);
						if (randRareSkillOffer && rareSkillInfo) {
							state.maxSkills = Math.min(6, (state.maxSkills || 4) + 1);
							applyOfferToRun(state, randRareSkillOffer);
							return `你强行记下了「${rareSkillInfo.name}」并扩充了经脉（槽位 ${state.maxSkills}），但每场开局将被 2 张【蚀影】缠身！`;
						}
						if (randRareRelic) {
							grantRelicToRun(state, randRareRelic.id);
							return `你从禁卷中取出了遗物「${randRareRelic.name}」，但每场开局将被 2 张【蚀影】缠身！`;
						}
						state.gold += 110;
						return '你掠走了夹页中的 110 古币，每场开局将被 2 张【蚀影】缠身！';
					},
				},
				{
					id: 'burn_tome',
					label: '【焚毁禁卷】获得 40 金币与 1 件「净夜清光符」',
					tag: '净化',
					apply(state) {
						state.gold += 40;
						addSupplyToRun(state, 'supply_purify_light');
						return '黑雾在星火中消散，你获得了 40 金币与「净夜清光符」。';
					},
				},
			],
		},
	};

	return eventsById[pickedEventId] || eventsById.evt_star_altar;
}

/**
 * 16 个残昼未知事件静态图鉴目录（供局外图鉴与成就墙统计收集度）
 */
export const YYJL_EVENTS = {
	evt_star_altar: { id: 'evt_star_altar', title: '星陨祭坛', desc: '残破祭坛上浮着星光，以鲜血或古币献祭以换取永夜力量。' },
	evt_wandering_armorer: { id: 'evt_wandering_armorer', title: '流浪星锻军械师', desc: '行商铁匠愿为你精炼战技或锻造开局装备契约。' },
	evt_abandoned_vault: { id: 'evt_abandoned_vault', title: '尘封秘库', desc: '隐匿于回廊尽头的旧时代宝库，藏着遗物与暗夜陷阱。' },
	evt_purify_spring: { id: 'evt_purify_spring', title: '月影清泉', desc: '澄澈星泉可疗愈伤势，或涤净周身萦绕的暗影侵蚀。' },
	evt_ancient_scrolls: { id: 'evt_ancient_scrolls', title: '古卷密室', desc: '满室残简记录着各路名将的绝学与拓展经脉之法。' },
	evt_sunder_altar: { id: 'evt_sunder_altar', title: '断兵祭坛', desc: '古老铸器祭坛：自愿废除一处装备栏，以换取稀有遗物与古币。' },
	evt_shadow_broker: { id: 'evt_shadow_broker', title: '暗影契约者', desc: '黑袍使者提出以持久【蚀影】侵蚀为代价换取丰厚资源。' },
	evt_mirror_abyss: { id: 'evt_mirror_abyss', title: '残夜镜渊', desc: '深不见底的星镜，窥探者或获奇珍遗物，或遭反噬伤身。' },
	evt_star_pawnshop: { id: 'evt_star_pawnshop', title: '星穹当铺', desc: '可典当已习得的额外技能换取古币与遗物，亦可淘换折价战备。' },
	evt_broken_armory: { id: 'evt_broken_armory', title: '破损的星械库', desc: '封存着数件兵甲契约的残破军械库，可买锁匙或强行破门。' },
	evt_lightless_sanctum: { id: 'evt_lightless_sanctum', title: '无光圣堂', desc: '静谧圣殿免费净化一处永夜侵蚀，无恙者则获下战护甲祝福。' },
	evt_night_gambler: { id: 'evt_night_gambler', title: '永夜骰客', desc: '与长夜行客押注古币博弈，赢家翻倍获金，败者亦有战备安慰。' },
	evt_ancient_arena: { id: 'evt_ancient_arena', title: '古代演武场', desc: '以伤势换取精炼永夜战技，或将既有技能重铸为高稀有绝学。' },
	evt_star_scavenger: { id: 'evt_star_scavenger', title: '星骸拾荒者', desc: '穿梭回廊的拾荒者，高价收购随身战备或低价补满行囊。' },
	evt_time_rift: { id: 'evt_time_rift', title: '时空裂隙', desc: '折叠的星轨可复制随身战备并拓宽携行上限，或逆转伤势。' },
	evt_forbidden_tome: { id: 'evt_forbidden_tome', title: '禁忌兵书', desc: '以次战双【蚀影】为代价强读禁卷习得稀有绝学并扩槽，或焚书取符。' },
};
