/**
 * 永夜战法 —— 用户自定义配置文件
 *
 * 你可以在此自由新增、修改或屏蔽任意「永夜战法」，无需修改核心代码。
 * 启动扩展时会自动调用 applyCustomYongyeZhanfa(yyZhanfa, { lib, game, ui, get, ai, _status })。
 *
 * 支持的常用接口（均挂在 lib.yyZhanfa）：
 * 1. yyZhanfa.add({ id, rarity, translate, info, family, yyjlFamily, tags, tier, upgradeTo, yyjlBan, card, skill })
 *    - id：会自动补全 yyzf_ 前缀（例如 'my_buff' -> 'yyzf_my_buff'）
 *    - rarity：'common' | 'rare' | 'epic' | 'legend'
 *    - yyjlBan：设为 true 时，该战法在《永夜将临》模式中失效（不会出现在抽取/商店/图鉴/升阶，也不会在永夜将临战斗中挂载生效）
 *    - yyjlFamily：可选，仅在《永夜将临》模式生效的覆盖系列名（不影响正常模式；同系列同阶战法单局最多持有 1 项，领取新项会替换旧项）
 *    - tags：可选，羁绊标签数组（如 ['blade', 'burst']，建议 1～2 个，用于《永夜将临》模式羁绊激活与构筑检索）
 *    - skill：支持 inherit 复用模板：
 *      'yyzf_tpl_anyDamage' | 'yyzf_tpl_anyGain' | 'yyzf_tpl_phaseDraw' |
 *      'yyzf_tpl_anyDraw'   | 'yyzf_tpl_cardDamage' | 'yyzf_tpl_maxHandcard' |
 *      'yyzf_tpl_cardUsable'| 'yyzf_tpl_directDamage' | 'yyzf_tpl_extraEff'
 * 2. yyZhanfa.modify(id, patch) / yyZhanfa.set(id, patch)
 *    - 动态修改已有战法的名称、描述、稀有度、技能对象、升阶目标、yyjlBan 标签或图片
 * 3. yyZhanfa.remove(id) / yyZhanfa.ban(id) / yyZhanfa.unban(id)
 *    - 移除或临时屏蔽指定战法
 * 4. yyZhanfa.registerCustom(entries)
 *    - 批量应用配置数组（每项支持 action: 'add' | 'modify' | 'remove' | 'ban' | 'unban'）
 */

import {
	YYJL_ENCHANTMENTS,
	canEnchantCard,
	getCardEnchants,
	enchantRandomHandCards,
	enchantSelectedHandCards,
} from '../mode/yyjl/data/enchantments.js';

const isEnemyTarget = (player, target) => {
	if (!player || !target || player === target) return false;
	if (typeof player.isEnemiesOf === 'function') return player.isEnemiesOf(target, false);
	return player.side !== target.side;
};

const isEnchantedUseEvent = (event, statusObj) => {
	if (!event) return false;
	if (event._yyjlUsedEnchantedCard) return true;
	const cards =
		Array.isArray(event.cards) && event.cards.length
			? event.cards
			: event.card
				? [event.card]
				: [];
	return cards.some(c => getCardEnchants(c, statusObj).length > 0);
};

const getCharacterCardSkills = (target, player) => {
	if (!target || !player) return [];
	const charNames = [target.name, target.name1, target.name2].filter(Boolean);
	const seen = new Set();
	const skills = [];
	for (const charName of charNames) {
		const charInfo = get.character(charName);
		const rawSkills = Array.isArray(charInfo?.skills)
			? charInfo.skills
			: Array.isArray(charInfo?.[3])
			? charInfo[3]
			: [];
		for (const sk of rawSkills) {
			if (!sk || seen.has(sk)) continue;
			seen.add(sk);
			if (player.hasSkill(sk, null, false, false)) continue;
			const skInfo = get.info(sk);
			if (!skInfo || skInfo.charlotte || skInfo.ruleSkill || skInfo.zhuSkill || skInfo.hiddenSkill) {
				continue;
			}
			skills.push(sk);
		}
	}
	return skills;
};

export const CUSTOM_YY_ZHANFA_ENTRIES = [
	/* ===== 示例 1：新增一条自定义两阶战法 =====
	{
		action: 'add',
		id: 'yyzf_custom_starblade',
		rarity: 'rare',
		translate: '星刃Ⅰ',
		info: '你每回合使用的第二张【杀】伤害+1',
		family: 'custom_starblade',
		tags: ['blade', 'burst'],
		tier: 1,
		upgradeTo: 'yyzf_custom_starblade2',
		card: { image: 'image/zhanfa/zf_dangtouyibang.png' },
		skill: {
			inherit: 'yyzf_tpl_cardDamage',
			filter(event, player) {
				return player.getHistory('useCard', evt => evt.card.name === 'sha').indexOf(event) === 1;
			},
		},
	},
	{
		action: 'add',
		id: 'yyzf_custom_starblade2',
		rarity: 'epic',
		translate: '星刃Ⅱ',
		info: '你每回合使用的第二张【杀】伤害+2',
		family: 'custom_starblade',
		tags: ['blade', 'burst'],
		tier: 2,
		card: { image: 'image/zhanfa/zf_dangtouyibang.png' },
		skill: {
			inherit: 'yyzf_custom_starblade',
			num: 2,
		},
	},
	*/

	/* ===== 示例 2：修改已有战法的稀有度或说明 =====
	{
		action: 'modify',
		id: 'yyzf_pinang',
		rarity: 'common',
		info: '手牌上限+2',
		skill: {
			inherit: 'yyzf_tpl_maxHandcard',
			modNum: 2,
		},
	},
	*/

	/* ===== 示例 3：临时屏蔽某条战法（全模式生效） =====
	{
		action: 'ban',
		id: 'yyzf_fenjin',
	},
	*/

	/* ===== 示例 4：仅在《永夜将临》模式中禁用某条战法（其他模式仍可用） =====
	{
		action: 'modify',
		yyjlBan: true,
		id: 'yyzf_sushengzhisong',
	},
	*/

	{
		id: 'yyzf_sushengzhisong',
		rarity: 'rare',
			translate: '苏生之颂Ⅰ',
			info: '每局限一次，你进入濒死状态时，将体力回复至1点',
			family: 'sushengzhisong',
			tags: ['vitality', 'amphoreus'],
			tier: 1,
			upgradeTo: 'yyzf_sushengzhisong2',
			card: {
				image: 'extension/永夜之境/image/zhanfa/yyzf_sushengzhisong.png',
				ai: { basic: { value: 8.5 } },
			},
			skill: {
				trigger: { player: 'dying' },
				recoverTarget: 1,
				filter(event, player) {
					return player.hp <= 0 && !player.storage?.yyzf_sushengzhisong_used;
				},
				async content(event, trigger, player) {
					const info = get.info(event.name);
					player.storage ??= {};
					player.storage.yyzf_sushengzhisong_used = true;
					const targetHp =
						info.recoverTarget === 'max'
							? player.maxHp
							: Math.min(player.maxHp, Number(info.recoverTarget) || 1);
					if (targetHp > player.hp) {
						if (typeof player.recoverTo === 'function') {
							await player.recoverTo(targetHp);
						} else {
							await player.recover(targetHp - player.hp);
						}
					}
				},
			},
	},
	{
		id: 'yyzf_sushengzhisong2',
		rarity: 'epic',
		translate: '苏生之颂Ⅱ',
		info: '每局限一次，你进入濒死状态时，将体力回复至2点',
		family: 'sushengzhisong',
		tags: ['vitality', 'amphoreus'],
		tier: 2,
		upgradeTo: 'yyzf_sushengzhisong3',
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_sushengzhisong.png',
			ai: { basic: { value: 9.2 } },
		},
		skill: {
			inherit: 'yyzf_sushengzhisong',
			recoverTarget: 2,
		},
	},
	{
		id: 'yyzf_sushengzhisong3',
		rarity: 'legend',
		tags: ['vitality', 'amphoreus'],
		translate: '苏生之颂Ⅲ',
		info: '每局限一次，你进入濒死状态时，将体力回复至体力上限',
		family: 'sushengzhisong',
		tier: 3,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_sushengzhisong.png',
			ai: { basic: { value: 10 } },
		},
		skill: {
			inherit: 'yyzf_sushengzhisong',//vitality
			recoverTarget: 'max',
		},
	},

	// ===== 巡征 Ⅰ → Ⅱ（仙舟 · 破军） =====
	{
		id: 'yyzf_xunzheng',
		rarity: 'common',
		translate: '巡征Ⅰ',
		info: '每回合限一次，你对破防角色造成伤害后，获得其一张牌',
		family: 'xunzheng',
		tags: ['xianzhou', 'burst'],
		tier: 1,
		upgradeTo: 'yyzf_xunzheng2',
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_xunzheng.png',
			ai: { basic: { value: 8.0 } },
		},
		skill: {
			num: 1,
			trigger: { source: 'damageSource' },
			filter(event, player) {
				return (
					event.player &&
					event.player !== player &&
					event.player.isAlive() &&
					Boolean(event.player.yyjlBrokenThisTurn) &&
					event.player.countGainableCards(player, 'he') > 0
				);
			},
			usable:1,
			logTarget: 'player',
			async content(event, trigger, player) {
				const target = trigger.player;
				const want = Math.max(1, Number(get.info(event.name)?.num) || 1);
				const avail = target.countGainableCards(player, 'he');
				const count = Math.min(want, avail);
				if (count > 0) {
					await player.gainPlayerCard(target, 'he', true, count);
				}
			},
		},
	},
	{
		id: 'yyzf_xunzheng2',
		rarity: 'epic',
		translate: '巡征Ⅱ',
		info: '每回合限一次，你对破防角色造成伤害后，获得其两张牌',
		family: 'xunzheng',
		tags: ['xianzhou', 'burst'],
		tier: 2,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_xunzheng2.png',
			ai: { basic: { value: 9.2 } },
		},
		skill: {
			inherit: 'yyzf_xunzheng',
			num: 2,
		},
	},

	// ===== 霄汉 Ⅰ → Ⅱ → Ⅲ（仙舟 · 破军，由 globalSkills.js 破防引擎读取生效） =====
	{
		id: 'yyzf_xiaohan',
		rarity: 'rare',
		translate: '霄汉Ⅰ',
		info: '破防角色的非锁定技失效数增加1，且持续效果至破防结束',
		family: 'xiaohan',
		tags: ['xianzhou', 'burst'],
		tier: 1,
		upgradeTo: 'yyzf_xiaohan2',
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_xiaohan.png',
			ai: { basic: { value: 7.8 } },
		},
		skill: {
			charlotte: true,
		},
	},
	{
		id: 'yyzf_xiaohan2',
		rarity: 'epic',
		translate: '霄汉Ⅱ',
		info: '破防角色的非锁定技失效数增加2，且持续效果至破防结束',
		family: 'xiaohan',
		tags: ['xianzhou', 'burst'],
		tier: 2,
		upgradeTo: 'yyzf_xiaohan3',
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_xiaohan.png',
			ai: { basic: { value: 8.8 } },
		},
		skill: {
			charlotte: true,
		},
	},
	{
		id: 'yyzf_xiaohan3',
		rarity: 'legend',
		translate: '霄汉Ⅲ',
		info: '破防角色的非锁定技失效，且持续效果至破防结束',
		family: 'xiaohan',
		tags: ['xianzhou', 'burst'],
		tier: 3,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_xiaohan.png',
			ai: { basic: { value: 9.8 } },
		},
		skill: {
			charlotte: true,
		},
	},

	// ===== 惟首（仙舟 · 破军，由 globalSkills.js 破防引擎读取生效） =====
	{
		id: 'yyzf_weishou',
		rarity: 'legend',
		translate: '惟首',
		info: '蓄能为0或无蓄能的敌方也能被你破防',
		family: 'weishou',
		tags: ['xianzhou', 'burst'],
		tier: 1,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_weishou.png',
			ai: { basic: { value: 9.6 } },
		},
		skill: {
			charlotte: true,
		},
	},

	// ===== 剑旗爵（锋刃 · 翁法罗斯） =====
	{
		id: 'yyzf_jianqijue',
		rarity: 'common',
		translate: '剑旗爵',
		info: '你每轮首次使用【杀】指定目标后，令之不计入次数并改为【兵临城下】',
		family: 'jianqijue',
		tags: ['blade', 'amphoreus'],
		tier: 1,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_xinx_haiseyin.png',
			ai: { basic: { value: 8.5 } },
		},
		skill: {
			trigger: { player: 'useCardToPlayered' },
			filter(event, player) {
				if (!event.isFirstTarget || event.card?.name !== 'sha') return false;
				if (player.hasSkill('yyzf_jianqijue_used')) return false;
				if (!lib.card?.binglinchengxiax) return false;
				const useEvt = event.getParent();
				const shaHistory = player.getRoundHistory('useCard', evt => evt.card?.name === 'sha');
				return shaHistory.indexOf(useEvt) === 0;
			},
			async content(event, trigger, player) {
				player.addTempSkill('yyzf_jianqijue_used', 'roundStart');
				const useEvt = trigger.getParent();
				const origCard = useEvt.card;
				if (useEvt.addCount !== false) {
					useEvt.addCount = false;
					const stat = player.getStat();
					if (stat?.card?.sha > 0) {
						stat.card.sha--;
					}
				}
				const nextCard = get.autoViewAs(
					{
						name: 'binglinchengxiax',
						suit: get.suit(origCard),
						number: get.number(origCard),
					},
					Array.isArray(useEvt.cards) ? useEvt.cards : []
				);
				useEvt.card = nextCard;
				trigger.card = nextCard;
				game.log(player, '发动', '#g【剑旗爵】', '，令', origCard, '不计入次数并改为', '#y【兵临城下】');
			},
			subSkill: {
				used: {
					charlotte: true,
				},
			},
		},
	},

	// ===== 无前 Ⅰ → Ⅱ（金焕刃 · 锋刃） =====
	{
		id: 'yyzf_wuqian',
		rarity: 'epic',
		translate: '无前Ⅰ',
		info: '每局限一次，你杀死敌方后，选择获得其武将牌的一个技能',
		family: 'wuqian',
		tags: ['jinhuanren', 'blade'],
		tier: 1,
		upgradeTo: 'yyzf_wuqian2',
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_xinx_zhangliao.png',
			ai: { basic: { value: 8.6 } },
		},
		skill: {
			limitedPerGame: true,
			trigger: { source: 'dieAfter' },
			filter(event, player) {
				if (player.storage?.yyzf_wuqian_used) return false;
				if (!isEnemyTarget(player, event.player)) return false;
				return getCharacterCardSkills(event.player, player).length > 0;
			},
			logTarget: 'player',
			async content(event, trigger, player) {
				const skills = getCharacterCardSkills(trigger.player, player);
				if (!skills.length) return;
				const result = await player
					.chooseButton([
						`${get.translation(event.name)}：选择获得${get.translation(trigger.player)}武将牌上的一个技能`,
						[skills, 'skill'],
					])
					.set('ai', button => (typeof get.skillRank === 'function' ? get.skillRank(button.link, 'in') : 1))
					.forResult();
				if (result?.bool && result.links?.length) {
					const chosen = result.links[0];
					if (get.info(event.name)?.limitedPerGame) {
						player.storage ??= {};
						player.storage.yyzf_wuqian_used = true;
					}
					await player.addSkillLog(chosen);
				}
			},
		},
	},
	{
		id: 'yyzf_wuqian2',
		rarity: 'legend',
		translate: '无前Ⅱ',
		info: '你杀死敌方后，选择获得其武将牌的一个技能',
		family: 'wuqian',
		tags: ['jinhuanren', 'blade'],
		tier: 2,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_xinx_zhangliao.png',
			ai: { basic: { value: 9.8 } },
		},
		skill: {
			inherit: 'yyzf_wuqian',
			limitedPerGame: false,
			filter(event, player) {
				if (!isEnemyTarget(player, event.player)) return false;
				return getCharacterCardSkills(event.player, player).length > 0;
			},
		},
	},

	// ===== 蚀变（仙舟 · 铁壁 · 诡策） =====
	{
		id: 'yyzf_shibian',
		rarity: 'rare',
		translate: '蚀变',
		info: '你抵消伤害锦囊牌的方式改为，与使用者拼点，若你赢则抵消之。',
		family: 'shibian',
		tags: ['xianzhou', 'bulwark', 'scheme'],
		tier: 1,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_shibian.png',
			ai: { basic: { value: 8.6 } },
		},
		skill: {
			forced: true,
			charlotte:true,
			trigger: { target: 'useCardToTargeted' },
			filter(event, player) {
				if (!event.card || get.type(event.card) !== 'trick' || !get.is.damageCard(event.card)) {
					return false;
				}
				if (!event.player || event.player === player) return false;
				const useEvt = event.getParent();
				if (useEvt?.directHit?.includes(player) || useEvt?.excluded?.includes(player)) {
					return false;
				}
				return true;
			},
			logTarget: 'player',
			async content(event, trigger, player) {
				const useEvt = trigger.getParent();
				useEvt.directHit.add(player);
				if (!player.canCompare(trigger.player)) {
					return;
				}
				const { bool } = await player
					.chooseBool(
						`是否发动【蚀变】，与${get.translation(trigger.player)}拼点以抵消${get.translation(trigger.card)}？`
					)
					.set('ai', () => get.effect(player, trigger.card, trigger.player, player) < 0)
					.forResult();
				if (!bool) return;
				const result = await player.chooseToCompare(trigger.player).forResult();
				if (result?.winner === player) {
					useEvt.excluded.add(player);
					game.log(player, '拼点赢，', trigger.card, '对其无效');
				}
			},
		},
	},

	// ===== 雨一直下 Ⅰ → Ⅱ → Ⅲ（织秘 · 星核猎手） =====
	{
		id: 'yyzf_yuyizhixia',
		rarity: 'common',
		translate: '雨一直下Ⅰ',
		info: '游戏开始时，将你的随机一张手牌附魔。',
		family: 'yuyizhixia',
		tags: ['arcane', 'xinghelieshou'],
		tier: 1,
		upgradeTo: 'yyzf_yuyizhixia2',
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_yuyizhixia.png',
			ai: { basic: { value: 7.4 } },
		},
		skill: {
			enchantCount: 1,
			trigger: { global: 'gameStart' },
			filter(event, player) {
				return player.countCards('h', card => canEnchantCard(card, get, _status)) > 0;
			},
			async content(event, trigger, player) {
				const count = Math.max(1, Number(get.info(event.name)?.enchantCount) || 1);
				await enchantRandomHandCards(player, count, { get, game, _status });
			},
		},
	},
	{
		id: 'yyzf_yuyizhixia2',
		rarity: 'rare',
		translate: '雨一直下Ⅱ',
		info: '每轮开始时，将你的随机一张手牌附魔。',
		family: 'yuyizhixia',
		tags: ['arcane', 'xinghelieshou'],
		tier: 2,
		upgradeTo: 'yyzf_yuyizhixia3',
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_yuyizhixia.png',
			ai: { basic: { value: 8.4 } },
		},
		skill: {
			inherit: 'yyzf_yuyizhixia',
			trigger: { global: 'roundStart' },
			enchantCount: 1,
		},
	},
	{
		id: 'yyzf_yuyizhixia3',
		rarity: 'epic',
		translate: '雨一直下Ⅲ',
		info: '每轮开始时，将你的随机两张手牌附魔。',
		family: 'yuyizhixia',
		tags: ['arcane', 'xinghelieshou'],
		tier: 3,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_yuyizhixia.png',
			ai: { basic: { value: 9.2 } },
		},
		skill: {
			inherit: 'yyzf_yuyizhixia2',
			enchantCount: 2,
		},
	},
	{
		id: 'yyzf_yuyizhixia4',
		rarity: 'epic',
		translate: '雨一直下Ⅳ',
		info: '每轮开始时，将你的随机三张手牌附魔。',
		family: 'yuyizhixia',
		tags: ['arcane', 'xinghelieshou'],
		tier: 4,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_yuyizhixia.png',
			ai: { basic: { value: 9.6 } },
		},
		skill: {
			inherit: 'yyzf_yuyizhixia2',
			enchantCount: 2,
		},
	},

	// ===== 天才乐章（织秘 · 星间旅人） =====
	{
		id: 'yyzf_tiancaiyuezhang',
		rarity: 'epic',
		translate: '天才乐章',
		info: '你使用附魔牌无法被响应。',
		family: 'tiancaiyuezhang',
		tags: ['arcane', 'xingjianlvren'],
		tier: 1,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_tiancaiyuezhang.png',
			ai: { basic: { value: 9.0 } },
		},
		skill: {
			trigger: { player: 'useCard' },
			filter(event) {
				return isEnchantedUseEvent(event, _status);
			},
			async content(event, trigger, player) {
				if (!Array.isArray(trigger.directHit)) {
					trigger.directHit = [];
				}
				trigger.directHit.addArray(game.filterPlayer());
				game.log(player, '发动', '#g【天才乐章】', '，', trigger.card, '无法被响应');
			},
			ai: {
				directHit_ai: true,
				skillTagFilter(player, tag, arg) {
					if (!arg?.card) return false;
					return getCardEnchants(arg.card, _status).length > 0;
				},
			},
		},
	},

	// ===== 狼来了 Ⅰ → Ⅱ → Ⅲ（织秘 · 欢愉 · 星核猎手） =====
	{
		id: 'yyzf_langlaile',
		rarity: 'common',
		translate: '狼来了Ⅰ',
		info: '游戏开始时，你选择一张手牌附魔。',
		family: 'langlaile',
		tags: ['arcane', 'huanyu', 'xinghelieshou'],
		tier: 1,
		upgradeTo: 'yyzf_langlaile2',
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_langlaile.png',
			ai: { basic: { value: 7.6 } },
		},
		skill: {
			enchantCount: 1,
			trigger: { global: 'gameStart' },
			filter(event, player) {
				return player.countCards('h', card => canEnchantCard(card, get, _status)) > 0;
			},
			async content(event, trigger, player) {
				const count = Math.max(1, Number(get.info(event.name)?.enchantCount) || 1);
				await enchantSelectedHandCards(player, count, {
					get,
					game,
					_status,
					promptTitle: get.translation(event.name),
				});
			},
		},
	},
	{
		id: 'yyzf_langlaile2',
		rarity: 'rare',
		translate: '狼来了Ⅱ',
		info: '回合开始时，你选择一张手牌附魔。',
		family: 'langlaile',
		tags: ['arcane', 'huanyu', 'xinghelieshou'],
		tier: 2,
		upgradeTo: 'yyzf_langlaile3',
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_langlaile.png',
			ai: { basic: { value: 8.6 } },
		},
		skill: {
			inherit: 'yyzf_langlaile',
			trigger: { player: 'phaseBegin' },
			enchantCount: 1,
		},
	},
	{
		id: 'yyzf_langlaile3',
		rarity: 'epic',
		translate: '狼来了Ⅲ',
		info: '回合开始时，你选择两张手牌附魔。',
		family: 'langlaile',
		tags: ['arcane', 'huanyu', 'xinghelieshou'],
		tier: 3,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_langlaile.png',
			ai: { basic: { value: 9.4 } },
		},
		skill: {
			inherit: 'yyzf_langlaile2',
			enchantCount: 2,
		},
	},

	// ===== 幕后花手（织秘 · 欢愉，由 enchantments.js 附魔引擎联动触发） =====
	{
		id: 'yyzf_muhouhuashou',
		rarity: 'epic',
		translate: '幕后花手',
		info: '你的牌每回合首次被附魔时，你可以为这些牌重新选择本次附魔的类型。',
		family: 'muhouhuashou',
		tags: ['arcane', 'huanyu'],
		tier: 1,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_muhouhuashou.png',
			ai: { basic: { value: 8.8 } },
		},
		skill: {
			charlotte: true,
		},
	},

	// ===== 着墨（织秘 · 欢愉） =====
	{
		id: 'yyzf_zhuomo',
		rarity: 'legend',
		translate: '着墨',
		info: '你使用附魔牌后，摸一张牌。',
		family: 'zhuomo',
		tags: ['arcane', 'huanyu'],
		tier: 1,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_zhuomo.png',
			ai: { basic: { value: 9.6 } },
		},
		skill: {
			trigger: { player: 'useCardAfter' },
			filter(event) {
				return isEnchantedUseEvent(event, _status);
			},
			async content(event, trigger, player) {
				await player.draw(1);
			},
		},
	},

	// ===== 散者皆忆 Ⅰ → Ⅱ → Ⅲ → Ⅳ（破军 · 锋刃 · 欢愉；Ⅳ 阶破防触发由 globalSkills.js 破防引擎联动） =====
	{
		id: 'yyzf_sanzhejieyi',
		rarity: 'common',
		translate: '散者皆忆Ⅰ',
		info: '游戏开始时，你视为使用一张火【杀】。',
		family: 'sanzhejieyi',
		tags: ['burst', 'blade', 'huanyu'],
		tier: 1,
		upgradeTo: 'yyzf_sanzhejieyi2',
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_sanzhejieyi.png',
			ai: { basic: { value: 7.5 } },
		},
		skill: {
			nodistance: false,
			trigger: { global: 'gameStart' },
			filter(event, player) {
				const nodistance = Boolean(get.info(event.skill || 'yyzf_sanzhejieyi')?.nodistance);
				const fireSha = { name: 'sha', nature: 'fire', isCard: true };
				return player.hasUseTarget(fireSha, nodistance ? false : true, false);
			},
			async content(event, trigger, player) {
				const nodistance = Boolean(get.info(event.name)?.nodistance);
				const fireSha = { name: 'sha', nature: 'fire', isCard: true };
				const prompt = `${get.translation(event.name)}：请选择火【杀】${nodistance ? '（无距离限制）' : ''}的目标`;
				if (nodistance) {
					await player.chooseUseTarget(fireSha, prompt, true, false, 'nodistance');
				} else {
					await player.chooseUseTarget(fireSha, prompt, true, false);
				}
			},
		},
	},
	{
		id: 'yyzf_sanzhejieyi2',
		rarity: 'rare',
		translate: '散者皆忆Ⅱ',
		info: '每轮开始时，你视为使用一张火【杀】。',
		family: 'sanzhejieyi',
		tags: ['burst', 'blade', 'huanyu'],
		tier: 2,
		upgradeTo: 'yyzf_sanzhejieyi3',
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_sanzhejieyi.png',
			ai: { basic: { value: 8.5 } },
		},
		skill: {
			inherit: 'yyzf_sanzhejieyi',
			trigger: { global: 'roundStart' },
			nodistance: false,
			filter(event, player) {
				const fireSha = { name: 'sha', nature: 'fire', isCard: true };
				return player.hasUseTarget(fireSha, true, false);
			},
		},
	},
	{
		id: 'yyzf_sanzhejieyi3',
		rarity: 'epic',
		translate: '散者皆忆Ⅲ',
		info: '每轮开始时，你视为使用一张火【杀】（无距离限制）。',
		family: 'sanzhejieyi',
		tags: ['burst', 'blade', 'huanyu'],
		tier: 3,
		upgradeTo: 'yyzf_sanzhejieyi4',
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_sanzhejieyi.png',
			ai: { basic: { value: 9.2 } },
		},
		skill: {
			inherit: 'yyzf_sanzhejieyi2',
			nodistance: true,
			filter(event, player) {
				const fireSha = { name: 'sha', nature: 'fire', isCard: true };
				return player.hasUseTarget(fireSha, false, false);
			},
		},
	},
	{
		id: 'yyzf_sanzhejieyi4',
		rarity: 'legend',
		translate: '散者皆忆Ⅳ',
		info: '每轮开始时或有角色破防时，你视为使用一张火【杀】（无距离限制）。',
		family: 'sanzhejieyi',
		tags: ['burst', 'blade', 'huanyu'],
		tier: 4,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_sanzhejieyi.png',
			ai: { basic: { value: 10.0 } },
		},
		skill: {
			inherit: 'yyzf_sanzhejieyi3',
		},
	},

	
];

/**
 * 扩展初始化时自动执行的用户自定义钩子
 * @param {import('./manager.js').YongyeZhanfaManager} yyZhanfa
 * @param {{ lib: any, game: any, ui?: any, get: any, ai?: any, _status: any }} ctx
 */
export function applyCustomYongyeZhanfa(yyZhanfa, ctx) {
	if (!yyZhanfa) return;

	// 兜底注册【兵临城下】（防止未开启十周年/始计包时「剑旗爵」找不到牌定义）
	const libRef = ctx?.lib;
	if (libRef?.translate) {
		for (const ench of Object.values(YYJL_ENCHANTMENTS)) {
			libRef.translate[ench.id] ??= ench.label;
			libRef.translate[`${ench.id}_info`] ??= ench.desc;
		}
	}
	if (libRef?.card && !libRef.card.binglinchengxiax) {
		libRef.card.binglinchengxiax = {
			enable: true,
			type: 'trick',
			fullskin: true,
			filterTarget: libRef.filter.notMe,
			async content(event, trigger, player) {
				const { target } = event;
				if (!player.isIn() || !target.isIn()) return;
				event.showCards = get.cards(4, true);
				await game.cardsGotoOrdering(event.showCards);
				await player
					.showCards(event.showCards, `${get.translation(player)}使用了【${get.translation(event.card)}】`, true)
					.set('clearArena', false);
				if (player.isIn() && target.isIn() && event.showCards.length) {
					for (const card of event.showCards.slice()) {
						if (get.name(card) === 'sha' && player.canUse(card, target, false)) {
							event.showCards.remove(card);
							await player.useCard({ card, targets: [target], addCount: false });
						}
					}
				}
				game.broadcastAll(ui.clear);
				if (event.showCards.length) {
					await game.cardsGotoPile(event.showCards.reverse(), 'insert');
				}
			},
			ai: {
				basic: { useful: 4, value: 3 },
				order: 4,
				result: {
					target(player, target) {
						if (get.effect(target, { name: 'sha' }, player, target) === 0) return 0;
						return -2.5;
					},
				},
				tag: { respond: 1, respondShan: 1, damage: 1 },
			},
		};
		libRef.translate ??= {};
		libRef.translate.binglinchengxiax ??= '兵临城下';
		libRef.translate.binglinchengxiax_info ??=
			'出牌阶段，对一名其他角色使用。你亮出牌堆顶的四张牌，然后依次对其使用其中所有的【杀】（不计入次数限制），并将剩余的牌放回牌堆顶。';
	}

	if (Array.isArray(CUSTOM_YY_ZHANFA_ENTRIES) && CUSTOM_YY_ZHANFA_ENTRIES.length) {
		yyZhanfa.registerCustom(CUSTOM_YY_ZHANFA_ENTRIES);
	}

	/* yyZhanfa.add({
		id: 'yyzf_feixiao_slash', // 自动补 yyzf_ 前缀，保持唯一
		rarity: 'rare',           // 'common' | 'rare' | 'epic' | 'legend'
		translate: '天击斩Ⅰ',
		info: '你每回合使用的第 2 张【杀】伤害+1',
		family: 'feixiao_slash',  // 同系列填相同 family：升阶不重复算羁绊点数
		tags: ['xianzhou', 'blade'], // 羁绊 ID 数组（1~2 个，填下面 bonds.js 里定义的 key）
		tier: 1,                  // 阶数（1 / 2 / 3）
		upgradeTo: 'yyzf_feixiao_slash2', // 下一阶的 id，满阶则不填
		card: {
			// 注意：你放扩展目录里的图片，必须写 extension/永夜之境/image/zhanfa/文件名.png
			image: 'extension/永夜之境/image/zhanfa/yyzf_xinx_feixiao_shadow2.png',
		},
		skill: {
			// 简单效果可以直接 inherit 复用 templates.js 里的模板，也可以按普通无名杀技能自己写 trigger/mod
			inherit: 'yyzf_tpl_cardDamage',
			filter(event, player) {
				return player.getHistory('useCard', evt => evt.card.name === 'sha').indexOf(event) === 1;
			},
			num: 1,
		},
	});

	yyZhanfa.add({
		id: 'yyzf_feixiao_slash2',
		rarity: 'epic',
		translate: '天击斩Ⅱ',
		info: '你每回合使用的第 2 张【杀】伤害+2',
		family: 'feixiao_slash',
		tags: ['xianzhou', 'blade'],
		tier: 2,
		card: {
			image: 'extension/永夜之境/image/zhanfa/yyzf_xinx_feixiao_shadow2.png',
		},
		skill: {
			inherit: 'yyzf_feixiao_slash', // 可以直接继承 Ⅰ 阶技能，只改数值
			num: 2,
		},
	}); */

	// === 2. （可选）在永夜将临里屏蔽掉平庸的旧战法，给新战法腾卡池位置 ===
	//yyZhanfa.modify('yyzf_pinang', { yyjlBan: true });




	// 你也可以在这里直接调用 yyZhanfa.add / yyZhanfa.modify / yyZhanfa.ban
	void ctx;
}
