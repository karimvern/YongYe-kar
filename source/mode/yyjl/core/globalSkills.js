/**
 * 《永夜将临》v3 全局规则技能、永夜侵蚀（【蚀影】牌/废除装备栏）、战场天象、蓄能/破防打断引擎、
 * 原创战技、常驻强化词条/双刃剑遗物引擎、10 种敌方词条与 9 位 Boss 专属技能
 * 所有全局触发器均以 get.mode() === 'yyjl' && _status.yyjlBattleActive 严格隔离
 */

import { YYJL_CUSTOM_SKILLS } from '../data/boons.js';
import { getActiveBondTier } from '../data/bonds.js';
import { executeSupplyEffect } from '../data/supplies.js';
import {
	YYJL_SHADOW_CARD,
	YYJL_CHARGE_SKILLS,
	getShadowCardsInHand,
	grantShadowCards,
	purgeShadowCards,
	pickEnabledEquipSlot,
	disablePlayerEquipSlot,
	getEnabledEquipSlots,
} from '../data/curses.js';
import {
	YYJL_ENCHANTMENTS,
	enchantCard,
	getCardEnchants,
	afterCardsEnchanted,
	enchantRandomHandCards,
	gainAndEnchantCardFromPile,
	consumeCardEnchants,
	cleanupLostCardEnchants,
} from '../data/enchantments.js';
import {
	consumeSupplyFromRun,
	saveRunState,
	getOwnedSkillIds,
	getOwnedZhanfaIds,
	getFallbackAliveSquadIndex,
	swapActiveSquadMemberInBattle,
} from './runState.js';
import { getCharacterNativeSkills } from '../data/boons.js';
import { YyjlSfx } from './uiSfx.js';

export function registerYyjlGlobalSkills(lib, game, ui, get, ai, _status) {
	if (lib._yyjlSkillsRegistered) return;
	lib._yyjlSkillsRegistered = true;

	const isYyjlBattle = () => get.mode() === 'yyjl' && Boolean(_status.yyjlBattleActive);
	const hasRelic = id => Boolean(_status.yyjlRun?.relics?.includes(id));
	const hasAnomaly = id => Boolean(_status.yyjlRun?.anomalies?.includes(id));
	const getBoon = id => Number(_status.yyjlRun?.boons?.[id] || 0);
	const getAscension = () => Number(_status.yyjlRun?.ascension || 0);
	const getBondTier = bondId => getActiveBondTier(_status.yyjlRun, bondId, lib);
	const ensureBondState = () => {
		if (!_status.yyjlBondState || typeof _status.yyjlBondState !== 'object') {
			_status.yyjlBondState = {
				blood6ReviveUsed: false,
				burst6BreakLowerUsedRound: false,
				burst4FirstDmgUsedRound: false,
				blood6ArmorGainRound: 0,
				vitality4RecoveredRound: false,
				blade6BonusCountTurn: 0,
				blade6ExtraShaTurn: 0,
				burst2BonusUsedTurn: false,
				arcane2CountTurn: 0,
				arcane4GainUsedTurn: false,
				arcane6ThunderUsedTurn: false,
				tactics4DrawnTurn: 0,
				tactics4TriggeredTurn: false,
				tactics6DiscardBonusTurn: 0,
				scheme2GainUsedTurn: false,
				scheme4DmgUsedTurn: false,
				scheme4LostByEnemy: {},
				bulwark4CounterUsedTurn: false,
				bulwark6BonusArmorUsedTurn: false,
				blood2FirstDmgUsedTurn: false,
				blood4ExtraShaTurn: 0,
				vitality2DrawUsedTurn: false,
				vitality4OverflowDrawTurn: 0,
				element2FirstShaDoneTurn: false,
				element4BonusDmgUsedTurn: false,
				inExtraDmg: false,
				inArmorGain: false,
			};
		}
		return _status.yyjlBondState;
	};

	// ===== 修复跨武将获取原生技能时的台词错位 =====
	// 原生技能音源依赖 audioname 匹配施法者武将名，如界挑衅 oltiaoxin 的语音归属界姜维（ol_jiangwei）。
	// 在永夜将临中任意武将装配该技能时无法匹配 audioname，会退回原版挑衅通用语音（tiaoxin）。
	// 此处在该技能存在唯一归属武将时，改用归属武将身份解析语音，确保播放对应版本的台词。
	if (get.Audio && typeof get.Audio.skill === 'function' && !get.Audio._yyjlAudioFixInstalled) {
		get.Audio._yyjlAudioFixInstalled = true;
		const originSkillAudio = get.Audio.skill;
		const getPlayerNames = player => {
			if (!player) return [];
			if (typeof player === 'string') return [player];
			const names = [];
			if (Array.isArray(player.tempname)) names.push(...player.tempname);
			for (const name of [player.name, player.name1, player.name2]) {
				if (!name) continue;
				names.push(name);
				const info = get.character(name);
				if (Array.isArray(info?.tempname)) names.push(...info.tempname);
			}
			return names;
		};
		const findAudioOwner = (skill, audioname) => {
			const owners = audioname.filter(charId => {
				const info = get.character(charId);
				return Boolean(info) && !info.isNull && Array.isArray(info.skills) && info.skills.includes(skill);
			});
			return owners.length === 1 ? owners[0] : null;
		};
		get.Audio.skill = function (params) {
			try {
				if (get.mode() === 'yyjl' && params && typeof params === 'object') {
					const { skill } = params;
					const skillInfo =
						params.info && typeof params.info === 'object' && !Array.isArray(params.info)
							? params.info
							: lib.skill?.[skill];
					const audioname = skillInfo?.audioname;
					if (typeof skill === 'string' && Array.isArray(audioname) && audioname.length) {
						const playerNames = getPlayerNames(params.player);
						if (!playerNames.some(name => audioname.includes(name))) {
							const owner = findAudioOwner(skill, audioname);
							if (owner) {
								params = {
									...params,
									player: { name: owner, skin: { name: owner }, tempname: [owner] },
								};
							}
						}
					}
				}
			} catch (e) {}
			return originSkillAudio.call(this, params);
		};
	}

	/**
	 * 统一处理【蚀影】被净化/销毁后的流派联动（幽影洞察 / 成就统计）
	 */
	const onShadowPurged = async (player, count = 1) => {
		if (!isYyjlBattle() || !player || player !== game.me || count <= 0) return;
		const run = _status.yyjlRun;
		if (run) {
			run.stats.shadowsPurged = (run.stats.shadowsPurged || 0) + count;
		}
		const drawStacks = getBoon('boon_shadow_draw');
		if (drawStacks > 0 && !_status.yyjlShadowDrawUsedTurn && player.isAlive()) {
			_status.yyjlShadowDrawUsedTurn = true;
			game.log(player, '触发强化', '#y【幽影洞察】', `摸 ${drawStacks} 张牌`);
			await player.draw(drawStacks);
		}
	};
	_status.yyjlOnShadowPurged = onShadowPurged;

	// ===== 注册永夜专属侵蚀牌【蚀影】（不加入原生默认牌堆，离手即销毁） =====
	if (lib.card && !lib.card[YYJL_SHADOW_CARD.id]) {
		lib.card[YYJL_SHADOW_CARD.id] = {
			type: 'basic',
			enable: false,
			notarget: true,
			destroy: true,
			fullskin: false,
			ai: {
				basic: {
					useful: 0,
					value: 0,
				},
			},
		};
	}

	// ===== 永夜将临【乐不思蜀】效果调整：判定生效改为出牌阶段无法对其他角色使用牌 =====
	if (lib.card?.lebu && !lib.card.lebu._yyjlLebuPatched) {
		const origLebuEffect = lib.card.lebu.effect;
		lib.card.lebu._yyjlLebuPatched = true;
		lib.card.lebu.effect = async function (event, trigger, player, result) {
			if (get.mode() !== 'yyjl') {
				if (typeof origLebuEffect === 'function') {
					return await origLebuEffect.call(this, event, trigger, player, result);
				}
				return;
			}
			if (result && result.bool === false) {
				player.addTempSkill('yyjl_lebu_effect', {
					player: 'phaseUseAfter',
					global: ['phaseAfter', 'phaseBeforeStart'],
				});
				game.log(player, '受到', '#y【乐不思蜀】', '影响，本回合出牌阶段无法对其他角色使用牌');
			}
		};
		if (lib.card.lebu.ai?.tag?.skip === 'phaseUse') {
			delete lib.card.lebu.ai.tag.skip;
		}
	}

	// ===== 永夜将临【诸葛连弩】效果调整：出牌阶段使用【杀】的次数上限 +3 =====
	if (lib.skill?.zhuge_skill?.mod && !lib.skill.zhuge_skill._yyjlZhugePatched) {
		const origCardUsable = lib.skill.zhuge_skill.mod.cardUsable;
		lib.skill.zhuge_skill._yyjlZhugePatched = true;
		lib.skill.zhuge_skill.mod.cardUsable = function (card, player, num) {
			if (get.mode() !== 'yyjl') {
				return typeof origCardUsable === 'function' ? origCardUsable.call(this, card, player, num) : undefined;
			}
			const cards = player.getCards('e', card2 => get.name(card2) === 'zhuge');
			if (card.name === 'sha') {
				if (
					!cards.length ||
					player.hasSkill('zhuge_skill', null, false) ||
					cards.some(card2 => card2 !== _status.zhuge_temp && !ui.selected.cards.includes(card2))
				) {
					return num + 3;
				}
			}
		};
	}

	/**
	 * 执行敌方蓄能终结技（满能时于敌方回合开始触发）
	 */
	const executeEnemyChargeSkill = async enemy => {
		const me = game.me;
		if (!enemy || !enemy.isAlive() || !me || !me.isAlive()) return;
		const chargeId = enemy.yyjlChargeSkill;
		const def = YYJL_CHARGE_SKILLS[chargeId];
		if (!def) return;

		game.log('#p【永夜蓄能爆发】', enemy, '释放了', `#y【${def.name}】！`);

		switch (chargeId) {
			case 'charge_meteor':
				await me.damage(2, 'thunder', enemy);
				break;

			case 'charge_shadow_burst': {
				await grantShadowCards(me, 2, { game }, def.name);
				const nonShadows = me.getCards('h', c => c.name !== YYJL_SHADOW_CARD.id);
				if (nonShadows.length) {
					const randCard = nonShadows[Math.floor(Math.random() * nonShadows.length)];
					await me.discard(randCard);
				}
				break;
			}

			case 'charge_sunder_equip': {
				const slot = pickEnabledEquipSlot(me);
				if (slot) {
					await disablePlayerEquipSlot(me, slot, enemy, { game });
				}
				await enemy.changeHujia(2);
				break;
			}

			case 'charge_blood_roar': {
				if (enemy.isDamaged()) {
					await enemy.recover(1);
				}
				await enemy.draw(2);
				enemy.addTempSkill('yyjl_temp_extra_sha');
				enemy.storage.yyjl_temp_extra_sha = (enemy.storage.yyjl_temp_extra_sha || 0) + 1;
				break;
			}

			case 'charge_void_siphon': {
				await me.loseHp(1);
				await enemy.changeHujia(2);
				await enemy.draw(1);
				break;
			}

			case 'charge_hellfire': {
				for (const p of game.players) {
					if (p.isAlive() && !p.isLinked()) {
						await p.link(true);
					}
				}
				await me.damage(1, 'fire', enemy);
				if (me.isAlive() && (me.hujia || 0) <= 0) {
					const nonShadows = me.getCards('h', c => c.name !== YYJL_SHADOW_CARD.id);
					if (nonShadows.length) {
						const randCard = nonShadows[Math.floor(Math.random() * nonShadows.length)];
						await me.discard(randCard);
					}
				}
				break;
			}

			case 'charge_seal_hand': {
				await grantShadowCards(me, 1, { game }, def.name);
				me.storage.yyjlSealHandPenalty = Math.max(me.storage.yyjlSealHandPenalty || 0, 2);
				game.log(me, '受', '#p【永夜禁咒】', '压制：下回合手牌上限 -2！');
				await enemy.draw(2);
				break;
			}

			case 'charge_thunder_trib': {
				if (lib.card?.shandian && !me.hasJudge('shandian')) {
					const shandian = game.createCard2('shandian', 'spade', 1);
					if (shandian) {
						game.log(me, '判定区被置入 1 张', '#b【闪电】！');
						await me.addJudge(shandian);
					}
				} else {
					await me.damage(1, 'thunder', enemy);
					if (enemy.isAlive() && enemy.isDamaged()) {
						await enemy.recover(1);
					}
				}
				break;
			}
		}
		_status.yyjlRefreshTopBar?.();
		_status.yyjlRefreshAffixBadges?.();
	};

	/**
	 * 查询玩家当前持有的「霄汉」战法阶数（0=无，1=霄汉Ⅰ，2=霄汉Ⅱ，3=霄汉Ⅲ）
	 */
	const getXiaohanTier = player => {
		if (!player || typeof player.hasYyZhanfa !== 'function') return 0;
		if (player.hasYyZhanfa('yyzf_xiaohan3')) return 3;
		if (player.hasYyZhanfa('yyzf_xiaohan2')) return 2;
		if (player.hasYyZhanfa('yyzf_xiaohan')) return 1;
		return 0;
	};

	/**
	 * 破防奖励：随机令该敌人 1 个非锁定技本回合失效
	 * - 持有【霄汉Ⅰ/Ⅱ】：失效数 +1 / +2，且持续至破防结束
	 * - 持有【霄汉Ⅲ】：所有非锁定技失效，且持续至破防结束
	 */
	const disableRandomEnemySkillForTurn = enemy => {
		if (!enemy || !enemy.isAlive() || typeof enemy.getSkills !== 'function') return null;
		const xiaohanTier = getXiaohanTier(game.me);
		const candidates = enemy.getSkills(null, false, false).filter(skillId => {
			const info = lib.skill?.[skillId];
			if (!info || info.charlotte || info.ruleSkill || info.persevereSkill) return false;
			if (skillId === 'yyjl_temp_break_disable' || String(skillId).startsWith('yyjl_temp_')) {
				return false;
			}
			return !get.is.locked(skillId, enemy);
		});

		if (xiaohanTier >= 3) {
			if (enemy.hasSkill('yyjl_temp_break_disable')) {
				enemy.removeSkill('yyjl_temp_break_disable');
			}
			enemy.storage.yyjlBreakDisabledSkills = [...candidates];
			enemy.storage.yyjlBreakDisableAll = true;
			enemy.storage.yyjlBreakDisableUntilBreakEnd = true;
			enemy.addSkill('yyjl_temp_break_disable');
			game.log(enemy, '因', '#y【破防】', '（', '#g【霄汉Ⅲ】', '）非锁定技失效，持续至破防结束');
			return candidates;
		}

		if (!candidates.length) {
			game.log(enemy, '没有可失效的非锁定技');
			return null;
		}

		const prevList = Array.isArray(enemy.storage.yyjlBreakDisabledSkills)
			? [...enemy.storage.yyjlBreakDisabledSkills]
			: [];
		const wantCount = 1 + xiaohanTier;
		const pool = candidates.filter(sk => !prevList.includes(sk));
		const pickSource = pool.length ? [...pool] : [...candidates];
		const picked = [];
		while (picked.length < wantCount && pickSource.length > 0) {
			const idx = Math.floor(Math.random() * pickSource.length);
			picked.push(pickSource.splice(idx, 1)[0]);
		}
		for (const sk of picked) {
			if (!prevList.includes(sk)) prevList.push(sk);
		}

		if (xiaohanTier > 0) {
			if (enemy.hasSkill('yyjl_temp_break_disable')) {
				enemy.removeSkill('yyjl_temp_break_disable');
			}
			enemy.storage.yyjlBreakDisabledSkills = prevList;
			enemy.storage.yyjlBreakDisableAll = false;
			enemy.storage.yyjlBreakDisableUntilBreakEnd = true;
			enemy.addSkill('yyjl_temp_break_disable');
			game.log(
				enemy,
				'因',
				'#y【破防】',
				`随机 ${picked.length} 个非锁定技失效至破防结束：`,
				picked.map(sk => `#r【${get.translation(sk)}】`).join('、')
			);
			return picked;
		}

		enemy.storage.yyjlBreakDisabledSkills = prevList;
		if (!enemy.hasSkill('yyjl_temp_break_disable')) {
			enemy.addTempSkill('yyjl_temp_break_disable', { global: 'phaseAfter' });
		}
		game.log(enemy, '因', '#y【破防】', '随机 1 个非锁定技本回合失效：', `#r【${get.translation(picked[0])}】`);
		return picked[0] || null;
	};

	const getCurrentPhaseEventFor = target => {
		if (!target) return null;
		const curPhase = _status.event?.getParent?.('phase', true, true);
		return curPhase && curPhase.name === 'phase' && curPhase.player === target ? curPhase : null;
	};

	/**
	 * 触发对指定敌方的【破防打断】（被单回合 >=2 伤、击穿护甲或战备道具【破阵雷楔】触发）
	 */
	const triggerEnemyBreak = async (enemy, source, reason = '破防', opts = null) => {
		if (!enemy || !enemy.isAlive() || enemy === game.me) return false;
		const hadCharge = (enemy.yyjlCharge || 0) > 0;
		enemy.yyjlCharge = 0;
		enemy.yyjlBrokenThisTurn = true;
		enemy.yyjlBrokenNextDraw = true;
		enemy.yyjlBrokenOwnPhase = getCurrentPhaseEventFor(enemy);
		YyjlSfx.play('break', lib);
		game.log(
			'#y【破防打断】',
			source || game.me,
			'击破了',
			enemy,
			hadCharge ? `（${reason}）：蓄能清空且其下回合摸牌 -1！` : `（${reason}）：陷入破防状态且下回合摸牌 -1！`
		);
		_status.yyjlRefreshAffixBadges?.();
		const run = _status.yyjlRun;
		if (run) {
			run.stats.breaksTriggered = (run.stats.breaksTriggered || 0) + 1;
		}
		_status.yyjlBattleBreaksCount = (_status.yyjlBattleBreaksCount || 0) + 1;

		// 破防基础奖励：玩家摸 1 张牌，该敌人本回合受到伤害 +1（由蓄能引擎在伤害结算时生效）
		if (game.me?.isAlive()) {
			game.log(game.me, '触发', '#y【破防奖励】', '：摸 1 张牌');
			await game.me.draw(1);
		}
		// 破防基础奖励：随机令该敌人 1 个非锁定技本回合失效
		disableRandomEnemySkillForTurn(enemy);

		// v4 首领专属破防反制爽点
		if (enemy.yyjlBossId === 'yyjl_boss_plagueweaver' && game.me?.isAlive()) {
			const judges = game.me.getCards('j');
			if (judges.length) {
				game.log('#g【破防解厄】', '破除墨鸦蓄势，立即清空你的判定区全部牌！');
				await game.me.discard(judges);
			}
		}
		if (
			enemy.yyjlBossId === 'yyjl_boss_mirrorlord' &&
			Array.isArray(enemy.storage?.yyjlMirroredCards) &&
			enemy.storage.yyjlMirroredCards.length &&
			game.me?.isAlive()
		) {
			const returned = enemy.storage.yyjlMirroredCards.splice(0);
			game.log('#g【破镜还魂】', '击破无相幻镜，全额返还被扣手牌并额外摸 1 张牌！');
			await game.me.gain(returned, 'gain2');
			await game.me.draw(1);
		}
		if (enemy.yyjlBossId === 'yyjl_boss_crimsonsovereign' && (enemy.yyjlBurnMarks || 0) > 0) {
			enemy.yyjlBurnMarks = 0;
			game.log('#g【熄焰破印】', '破防清空了血月天君的全部【焚印】！');
		}
		_status.yyjlRefreshSupplies?.();
		_status.yyjlRefreshAffixBadges?.();

		// 强化【破阵洞察】：每次触发破防打断额外摸牌
		const breakDrawStacks = getBoon('boon_break_draw');
		if (breakDrawStacks > 0 && game.me?.isAlive()) {
			game.log(game.me, '触发强化', '#y【破阵洞察】', `摸 ${breakDrawStacks} 张牌`);
			await game.me.draw(breakDrawStacks);
		}

		// 原创战技【乘隙追击】：每当触发破防打断时本回合出杀次数 +1、摸 2 牌且下张【杀】伤害 +1
		if (game.me?.isAlive() && game.me.hasSkill('yyjl_skill_break_pursuit')) {
			game.me.addTempSkill('yyjl_temp_extra_sha');
			game.me.storage.yyjl_temp_extra_sha = (game.me.storage.yyjl_temp_extra_sha || 0) + 1;
			game.me.storage.yyjlNextShaBonusDmg = (game.me.storage.yyjlNextShaBonusDmg || 0) + 1;
			game.log(game.me, '发动战技', '#y【乘隙追击】', '：出杀次数 +1、摸 2 牌且下张【杀】伤害 +1');
			await game.me.draw(2);
		}

		// 稀有遗物【破阵星纹】：触发破防打断时摸 2 牌并造成 1 点雷电伤害（防递归）
		if (
			hasRelic('yyjl_relic_break_crest') &&
			game.me?.isAlive() &&
			!_status._yyjlBreakCrestRunning
		) {
			_status._yyjlBreakCrestRunning = true;
			try {
				game.log(game.me, '触发遗物', '#y【破阵星纹】');
				await game.me.draw();
				if (enemy.isAlive()) {
					await enemy.damage(1, 'thunder', game.me);
				}
			} finally {
				_status._yyjlBreakCrestRunning = false;
			}
		}

		// 战法羁绊【锋刃(6)】：己方回合内用【杀】触发破防时，本回合出杀次数 +1（每回合至多 1 次）
		if (
			game.me?.isAlive() &&
			getBondTier('blade') >= 6 &&
			_status.currentPhase === game.me &&
			opts?.causeCard?.name === 'sha'
		) {
			const bst = ensureBondState();
			if ((bst.blade6BonusCountTurn || 0) < 1) {
				bst.blade6BonusCountTurn = (bst.blade6BonusCountTurn || 0) + 1;
				bst.blade6ExtraShaTurn = (bst.blade6ExtraShaTurn || 0) + 1;
				game.log(game.me, '触发', '#y【羁绊·锋刃(6)】', '：本回合出杀次数 +1');
			}
		}

		// 永夜战法【散者皆忆Ⅳ】：有角色破防时，你视为使用一张火【杀】（无距离限制）
		if (
			game.me?.isAlive() &&
			typeof game.me.hasYyZhanfa === 'function' &&
			game.me.hasYyZhanfa('yyzf_sanzhejieyi4')
		) {
			const fireSha = { name: 'sha', nature: 'fire', isCard: true };
			if (game.me.hasUseTarget(fireSha, false, false)) {
				game.log(game.me, '发动永夜战法', '#g【散者皆忆Ⅳ】');
				await game.me.chooseUseTarget(
					fireSha,
					'散者皆忆Ⅳ：请选择火【杀】（无距离限制）的目标',
					true,
					false,
					'nodistance'
				);
			}
		}
		return true;
	};

	// 暴露给战备道具【破阵雷楔】调用
	_status.yyjlTriggerEnemyBreak = triggerEnemyBreak;

	Object.assign(lib.skill, {
		// ===== 临时辅助技能 =====
		yyjl_temp_extra_sha: {
			charlotte: true,
			mod: {
				cardUsable(card, player, num) {
					if (card.name === 'sha') {
						return num + (player.storage.yyjl_temp_extra_sha || 0);
					}
				},
			},
			onremove: true,
		},
		yyjl_temp_unequip: {
			charlotte: true,
			unequip: true,
		},
		yyjl_temp_break_disable: {
			charlotte: true,
			silent: true,
			init(player, skill) {
				player.addSkillBlocker(skill);
			},
			onremove(player, skill) {
				player.removeSkillBlocker(skill);
				delete player.storage[skill];
				delete player.storage.yyjlBreakDisabledSkills;
				delete player.storage.yyjlBreakDisableAll;
				delete player.storage.yyjlBreakDisableUntilBreakEnd;
			},
			skillBlocker(skill, player) {
				if (player.storage.yyjlBreakDisableAll) {
					const info = lib.skill?.[skill];
					if (!info || info.charlotte || info.ruleSkill || info.persevereSkill) return false;
					if (skill === 'yyjl_temp_break_disable' || String(skill).startsWith('yyjl_temp_')) {
						return false;
					}
					return !get.is.locked(skill, player);
				}
				return (player.storage.yyjlBreakDisabledSkills || []).includes(skill);
			},
			mark: true,
			marktext: '破',
			intro: {
				name: '破防',
				content(storage, player) {
					const dur = player.storage.yyjlBreakDisableUntilBreakEnd ? '破防期间' : '本回合';
					if (player.storage.yyjlBreakDisableAll) {
						return `${dur}所有非锁定技失效`;
					}
					const list = player.storage.yyjlBreakDisabledSkills || [];
					return list.length ? `${dur}失效技能：${get.translation(list)}` : '无失效技能';
				},
			},
		},

		// ===== 随身战备道具安全触发技能（一次性消耗，发动即扣除并立即持久化存档，用完即消失） =====
		yyjl_use_supply_action: {
			charlotte: true,
			silent: true,
			direct: true,
			log: false,
			popup: false,
			enable: 'phaseUse',
			filter() {
				return false;
			},
			async content(event, trigger, player) {
				const slot = _status.yyjlPendingSupplySlot;
				_status.yyjlPendingSupplySlot = null;
				if (typeof slot !== 'number') return;
				const run = _status.yyjlRun;
				if (!run) return;
				const supplyId = consumeSupplyFromRun(run, slot);
				if (!supplyId) return;
				saveRunState(lib, game, run);
				_status.yyjlRefreshSupplies?.();
				_status.yyjlRefreshTopBar?.();
				await executeSupplyEffect(supplyId, player, { lib, game, ui, get, _status });
				_status.yyjlRefreshSupplies?.();
				_status.yyjlRefreshTopBar?.();
				_status.yyjlRefreshAffixBadges?.();
				game.checkResult?.();
			},
		},

		// ===== 小队接力「换阵」：每两轮限一次，将武将牌切换为替补（替补保留其当前体力，原武将回后台待命） =====
		yyjl_squad_swap_action: {
			charlotte: true,
			silent: true,
			direct: true,
			log: false,
			popup: false,
			enable: 'phaseUse',
			filter() {
				return false;
			},
			async content(event, trigger, player) {
				_status.yyjlPendingSquadSwap = false;
				const run = _status.yyjlRun;
				if (!run || !isYyjlBattle() || player !== game.me) return;
				const currentRound = game.roundNumber || 1;
				const lastUsedRound = Number(_status.yyjlSquadSwapUsedRound) || 0;
				if (lastUsedRound > 0 && currentRound - lastUsedRound < 2) return;
				const nextIdx = getFallbackAliveSquadIndex(run);
				if (nextIdx === -1) return;

				const oldMember = run.squad[run.activeSquadIndex || 0];
				const nextMember = run.squad[nextIdx];
				if (!nextMember) return;
				const oldCharId = oldMember?.charId || run.character;
				const newCharId = nextMember.charId;
				const oldName = lib?.translate?.[oldCharId] || oldCharId;
				const newName = lib?.translate?.[newCharId] || newCharId;

				// 1. 记录原武将战斗内当前体力 / 上限（换阵后回后台待命，不力竭）
				const outgoingHp = Math.max(1, Number(player.hp) || 1);
				const outgoingMaxHp = Math.max(1, Number(player.maxHp) || outgoingHp);

				// 2. 卸载原武将独有原生技能（保留远征共享构筑技能）
				const sharedSkills = new Set(getOwnedSkillIds(run));
				for (const oldSk of getCharacterNativeSkills(oldCharId, lib)) {
					if (!sharedSkills.has(oldSk)) {
						try {
							player.removeSkill(oldSk);
						} catch {}
					}
				}

				// 3. 切换远征小队状态：替补保留其当前体力登场，原武将回后台待命
				const swapRes = swapActiveSquadMemberInBattle(run, nextIdx, { outgoingHp, outgoingMaxHp });
				if (!swapRes.ok) return;
				const targetHp = run.hp;
				const targetMaxHp = run.maxHp;

				// 4. 热切换武将身份、立绘与新原生技能（手牌 / 装备 / 护甲保持不变）
				const keepHujia = Math.max(0, Number(player.hujia) || 0);
				let switched = false;
				try {
					if (typeof player.reinit === 'function') {
						player.reinit(oldCharId, newCharId, [targetHp, targetMaxHp]);
						switched = (player.name1 || player.name) === newCharId;
					}
				} catch {}
				if (!switched) {
					try {
						player.init(newCharId);
					} catch {}
					player.hujia = keepHujia;
				}
				player.maxHp = targetMaxHp;
				player.hp = targetHp;

				// 兜底：确保新武将原生技能齐全（reinit 中途异常时补齐）
				const newNativeSkills = getCharacterNativeSkills(newCharId, lib);
				for (const skId of newNativeSkills) {
					const skInfo = lib.skill?.[skId];
					if (!skInfo || player.hasSkill(skId)) continue;
					if (skInfo.zhuSkill && !player.isZhu2?.()) continue;
					try {
						player.addSkill(skId);
					} catch {}
				}

				// 补齐全部远征共享技能（命途核心技 + 已习得额外技能）
				const newNativeSet = new Set(newNativeSkills);
				for (const skId of sharedSkills) {
					if (!newNativeSet.has(skId) && lib.skill?.[skId] && !player.hasSkill(skId)) {
						player.addSkill(skId);
					}
				}
				// 补齐全部已拥有的永夜战法（静默挂载，跳过 yyjlBan: true 的战法）
				for (const zfId of getOwnedZhanfaIds(run)) {
					if (lib.yyZhanfa?.isYyjlBanned?.(zfId)) continue;
					if (typeof player.addYyZhanfa === 'function' && !player.hasYyZhanfa?.(zfId)) {
						player.addYyZhanfa(zfId, { silent: true });
					}
				}

				// 5. 标记本轮已使用并同步界面
				_status.yyjlSquadSwapUsedRound = currentRound;
				player.update();

				game.log('#y【换阵】', `「${oldName}」退居后台待命，替补`, `#g「${newName}」`, '接替上阵！');

				saveRunState(lib, game, run);
				_status.yyjlRefreshTopBar?.();
				_status.yyjlRefreshSupplies?.();
				_status.yyjlRefreshAffixBadges?.();
			},
		},

		// ===== 12 个永夜原创战技（初始即为满级强度） =====
		yyjl_skill_blade_chain: {
			charlotte: true,
			forced: true,
			firstDo: true,
			/* trigger: { source: 'damageSource' },
			usable: 1,
			filter(event, player) {
				return isYyjlBattle() && event.card?.name === 'sha' && player.isAlive();
			},
			async content(event, trigger, player) {
				await player.draw();
			}, */
			mod: {
				cardUsable(card, player, num) {
					if (!isYyjlBattle() || card.name !== 'sha') return;
					return num + 1;
				},
			},
		},
		yyjl_skill_arcane_flow: {
			charlotte: true,
			forced: true,
			trigger: { player: 'useCard' },
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				if (get.type(event.card) !== 'trick') return false;
				const usedCount = player.getHistory('useCard', evt => get.type(evt.card) === 'trick').length;
				return usedCount <= 1;
			},
			async content(event, trigger, player) {
				const basicCard = get.cardPile(c => c && get.type(c) === 'basic', void 0, 'random');
				if (basicCard) {
					game.log(player, '触发', '#y【妙算连环】', '：获得一张基本牌');
					await player.gain(basicCard, 'gain2');
				}
			},
		},
		yyjl_skill_bulwark_guard: {
			charlotte: true,
			forced: true,
			firstDo: true,
			trigger: { player: 'phaseJieshuBegin' },
			filter(event, player) {
				return isYyjlBattle() && player.isAlive();
			},
			async content(event, trigger, player) {
				if (player.hujia > 0) {
					await player.draw(2);
				} else {
					await player.changeHujia(1);
				}
			},
		},
		yyjl_skill_eclipse_reap: {
			charlotte: true,
			forced: true,
			firstDo: true,
			trigger: { player: 'phaseJieshuBegin' },
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				return game.players.some(p => p !== player && p.side !== player.side && p.isAlive());
			},
			async content(event, trigger, player) {
				const enemies = game.players.filter(p => p !== player && p.side !== player.side && p.isAlive());
				if (!enemies.length) return;
				const target = enemies[Math.floor(Math.random() * enemies.length)];
				if (target.countCards('he') >= 2) {
					await target.chooseToDiscard(2, 'he', true);
				} else {
					await target.loseHp(1);
				}
			},
		},
		yyjl_skill_blood_siphon: {
			charlotte: true,
			forced: true,
			firstDo: true,
			trigger: { source: 'dieAfter' },
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				if (!event.player || event.player === player || event.player.side === player.side) return false;
				return true;
			},
			async content(event, trigger, player) {
				if (player.isDamaged()) {
					await player.recover(1);
				}
				await player.draw(2);
			},
		},
		yyjl_skill_first_strike: {
			charlotte: true,
			forced: true,
			trigger: { source: 'damageBegin2' },
			filter(event, player) {
				return (
					isYyjlBattle() &&
					player === game.me &&
					_status.yyjlPlayerTurnCount === 1 &&
					!player.storage.yyjlFirstStrikeUsed
				);
			},
			mod: {
				maxHandcard(player, num) {
					if (!isYyjlBattle() || player !== game.me) return;
					if (_status.yyjlPlayerTurnCount === 1) {
						return num + 2;
					}
				},
			},
			async content(event, trigger, player) {
				player.storage.yyjlFirstStrikeUsed = true;
				trigger.num += 1;
			},
		},

		// ===== 流派协同原创战技（初始即为满级强度） =====
		yyjl_skill_shadow_forge: {
			charlotte: true,
			enable: 'phaseUse',
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				const used = player.getStat('skill')?.yyjl_skill_shadow_forge || 0;
				return used < 2 && getShadowCardsInHand(player).length > 0;
			},
			async content(event, trigger, player) {
				const purged = await purgeShadowCards(player, 1, { game, ui });
				if (purged <= 0) return;
				player.storage.yyjlNextShaBonusDmg = (player.storage.yyjlNextShaBonusDmg || 0) + 1;
				player.storage.yyjlNextShaDirectHit = true;
				game.log(
					player,
					'发动战技',
					'#p【炼影为刃】',
					'：销毁 1 张【蚀影】，摸 2 牌且下张【杀】伤害 +1 且不可闪避！'
				);
				await player.draw(2);
				await onShadowPurged(player, purged);
			},
			ai: {
				order: 9,
				result: { player: 1 },
			},
		},
		yyjl_skill_shadow_shield: {
			charlotte: true,
			forced: true,
			trigger: { player: 'phaseJieshuBegin' },
			filter(event, player) {
				return isYyjlBattle() && player.isAlive() && getShadowCardsInHand(player).length > 0;
			},
			async content(event, trigger, player) {
				const shadowCnt = getShadowCardsInHand(player).length;
				const gain = Math.min(3, shadowCnt);
				game.log(player, '发动战技', '#b【幽幕护体】', `：获得 ${gain} 点护甲并摸 1 牌`);
				await player.changeHujia(gain);
				await player.draw(1);
			},
		},
		yyjl_skill_break_pursuit: {
			charlotte: true,
			forced: true,
			trigger: { player: 'phaseBegin' },
			silent: true,
			filter(event, player) {
				return isYyjlBattle() && player === game.me;
			},
			async content(event, trigger, player) {
				player.storage.yyjlBreakPursuitUsedTurn = false;
			},
		},
		yyjl_skill_empty_zen: {
			charlotte: true,
			forced: true,
			trigger: { player: 'phaseJieshuBegin' },
			filter(event, player) {
				return isYyjlBattle() && player.isAlive() && player.countCards('e') === 0;
			},
			mod: {
				maxHandcard(player, num) {
					if (!isYyjlBattle() || player !== game.me) return;
					const emptySlots = Math.max(0, 5 - player.countCards('e'));
					return num + emptySlots;
				},
			},
			async content(event, trigger, player) {
				game.log(player, '发动战技', '#b【空明心法】', '：摸 2 牌并获 1 点护甲');
				await player.draw(2);
				await player.changeHujia(1);
			},
		},
		yyjl_skill_armor_slam: {
			charlotte: true,
			enable: 'phaseUse',
			usable: 1,
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				if ((player.hujia || 0) < 1) return false;
				return game.players.some(p => p !== player && p.side !== player.side && p.isAlive());
			},
			filterTarget(card, player, target) {
				return target !== player && target.side !== player.side && target.isAlive();
			},
			selectTarget: 1,
			async content(event, trigger, player) {
				const target = event.target;
				if (!target || !target.isAlive()) return;
				const spend = Math.min(3, player.hujia || 0);
				if (spend <= 0) return;
				game.log(player, '发动战技', '#y【铁壁震爆】', `：消耗 ${spend} 点护甲对`, target, `造成 ${spend} 点雷电伤害！`);
				await player.changeHujia(-spend);
				const run = _status.yyjlRun;
				if (run) {
					run.stats.armorDamageDealt = (run.stats.armorDamageDealt || 0) + spend;
				}
				await target.damage(spend, 'thunder', player);
				if (target.isAlive() && (target.yyjlCharge || 0) > 0) {
					target.yyjlCharge = Math.max(0, target.yyjlCharge - 1);
					_status.yyjlRefreshAffixBadges?.();
				}
			},
			ai: {
				order: 7,
				result: { target: -2 },
			},
		},
		yyjl_skill_eclipse_brand: {
			charlotte: true,
			forced: true,
			trigger: { player: 'useCardAfter' },
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				if (get.type(event.card) !== 'trick') return false;
				const used = player.storage.yyjlEclipseBrandCountTurn || 0;
				if (used >= 2) return false;
				const enemies = (event.targets || []).filter(t => t && t !== player && t.side !== player.side && t.isAlive());
				return enemies.length > 0;
			},
			async content(event, trigger, player) {
				const enemies = (trigger.targets || []).filter(
					t => t && t !== player && t.side !== player.side && t.isAlive()
				);
				const target = enemies[0];
				if (!target) return;
				player.storage.yyjlEclipseBrandCountTurn = (player.storage.yyjlEclipseBrandCountTurn || 0) + 1;
				game.log(player, '触发战技', '#p【蚀星印记】', '对', target, '造成 1 点火焰伤害');
				await target.damage(1, 'fire', player);
				if (target.isAlive() && target.countCards('h') > 0) {
					const hCards = target.getCards('h');
					await target.discard(hCards[Math.floor(Math.random() * hCards.length)]);
				}
			},
		},

		// ===== 全局规则 1：常驻强化词条（Boon）与遗物引擎（含 6 件双刃剑 Boss 遗物） =====
		_yyjl_boon_and_relic_engine: {
			ruleSkill: true,
			charlotte: true,
			forced: true,
			silent: true,
			trigger: {
				global: [
					'gameStart',
					'phaseBegin',
					'phaseDrawBegin2',
					'phaseJieshuBegin',
					'useCard',
					'damageBegin1',
					'damageBegin2',
					'damageEnd',
					'changeHujiaAfter',
					'loseAfter',
					'dying',
				],
			},
			filter(event, player) {
				return player === game.me && isYyjlBattle() && Boolean(_status.yyjlRun);
			},
			mod: {
				maxHandcard(player, num) {
					if (!isYyjlBattle() || player !== game.me) return;
					let bonus = getBoon('boon_hand_limit') * 2;
					if (hasRelic('yyjl_relic_void_mirror')) bonus += 2;
					const next = num + bonus;
					// 双刃剑 Boss 遗物【虚渊沙漏】：手牌上限锁定为 3
					if (hasRelic('yyjl_relic_abyss_hourglass')) {
						return 3;
					}
					return next;
				},
				cardUsable(card, player, num) {
					if (!isYyjlBattle() || player !== game.me) return;
					if (card.name === 'sha') {
						let extra = getBoon('boon_extra_sha');
						//if (hasRelic('yyjl_relic_eternal_heart')) extra += 1;
						if (hasRelic('yyjl_relic_crimson_tassel') && !_status.yyjlCrimsonUsed) extra += 1;
						return num + extra;
					}
				},
				cardEnabled(card, player) {
					if (!isYyjlBattle() || player !== game.me) return;
				},
				cardRespondable(card, player) {
					if (!isYyjlBattle() || player !== game.me) return;
				},
				targetInRange(card, player) {
					if (!isYyjlBattle() || player !== game.me) return;
					if (get.type(card) === 'trick' && hasRelic('yyjl_relic_astral_prism')) {
						return true;
					}
					if (card.name === 'sha' && hasRelic('yyjl_relic_bare_hand_band') && !player.getEquip(1)) {
						return true;
					}
				},
			},
			async content(event, trigger) {
				const me = game.me;
				const run = _status.yyjlRun;
				if (!me || !me.isAlive()) return;

				// gameStart 是由 mode 的 game 事件触发的信号：content 的 trigger 参数是触发源事件（name='game'），
				// 时机名只能通过 event.triggername 判断，不能写 trigger.name === 'gameStart'
				if (event.triggername === 'gameStart') {
					_status.yyjlCrimsonUsed = false;
					_status.yyjlPlayerTurnCount = 0;
					_status.yyjlFirstDmgUsed = false;
					_status.yyjlBloodCrownDmgUsedTurn = false;
					_status.yyjlShadowLanternDmgUsedTurn = false;
					_status.yyjlEmptyCodexUsedTurn = false;
					_status.yyjlThornCrownRound = -1;
					_status.yyjlNightLanternUsedThisTurn = false;
					_status.yyjlBossCardCountThisTurn = 0;
					_status.yyjlPlayerCardCountThisTurn = 0;
					if (hasRelic('yyjl_relic_stariron_emblem')) {
						await me.changeHujia(1);
					}
					// 附魔遗物【星辉符印】：每场战斗开始时（发牌后），随机附魔手牌中的 3 张牌
					if (hasRelic('yyjl_relic_enchant_seal')) {
						game.log(me, '触发遗物', '#y【星辉符印】');
						await enchantRandomHandCards(me, 3, { get, game, _status });
					}
					return;
				}

				if (trigger.name === 'phase' && event.triggername === 'phaseBegin' && trigger.player === me) {
					_status.yyjlPlayerTurnCount = (_status.yyjlPlayerTurnCount || 0) + 1;
					_status.yyjlNightLanternUsedThisTurn = false;
					_status.yyjlBossCardCountThisTurn = 0;
					_status.yyjlPlayerCardCountThisTurn = 0;
					_status.yyjlBloodCrownDmgUsedTurn = false;
					_status.yyjlShadowLanternDmgUsedTurn = false;
					_status.yyjlEmptyCodexUsedTurn = false;
					_status.yyjlArmorLostThisTurn = 0;
					_status.yyjlAegisCoreUsedTurn = false;
					_status.yyjlBastionSpikeCountTurn = 0;
					_status.yyjlBareHandShaUsedTurn = false;
					_status.yyjlShadowDrawUsedTurn = false;
					me.storage.yyjlEclipseBrandCountTurn = 0;
					me.storage.yyjlNextShaBonusDmg = 0;
					me.storage.yyjlNextShaDirectHit = false;

					// 永夜异象【永夜漫潮】：每 3 轮开始额外获得 1 张【蚀影】
					if (hasAnomaly('anom_endless_shadow') && _status.yyjlPlayerTurnCount % 3 === 0) {
						await grantShadowCards(me, 1, { game }, '永夜异象【永夜漫潮】');
					}

					// 从第 2 回合开始，护甲每回合自然衰减 1 点（星铁徽章可免疫自然流失）
					if (
						_status.yyjlPlayerTurnCount >= 2 &&
						me.hujia > 0 &&
						!hasRelic('yyjl_relic_stariron_emblem')
					) {
						await me.changeHujia(-1);
					}
					if (_status.yyjlPlayerTurnCount === 1 && hasRelic('yyjl_relic_iron_bracer')) {
						await me.changeHujia();
					}
					// 附魔遗物【星纹刻笔】：你的回合开始时，随机附魔手牌中的 1 张牌
					if (hasRelic('yyjl_relic_enchant_quill')) {
						game.log(me, '触发遗物', '#y【星纹刻笔】');
						await enchantRandomHandCards(me, 1, { get, game, _status });
					}
					// 遗物【秘银沙漏】：你的回合开始时，对一名随机敌方造成 1 点固定伤害（不受增伤影响）
					if (hasRelic('yyjl_relic_mithril_hourglass')) {
						const enemies = game.players.filter(p => p !== me && p.side !== me.side && p.isAlive());
						if (enemies.length) {
							const target = enemies[Math.floor(Math.random() * enemies.length)];
							game.log(me, '触发遗物', '#y【秘银沙漏】', '对', target, '造成 1 点固定伤害');
							await target.damage({ num: 1, nature: 'thunder', source: me, yyjlFixedDamage: true });
						}
					}
					// 附魔遗物【织星秘匣】：你的回合开始时，从牌堆随机获得 1 张牌并附魔
					if (hasRelic('yyjl_relic_enchant_tome')) {
						game.log(me, '触发遗物', '#y【织星秘匣】');
						await gainAndEnchantCardFromPile(me, 1, { get, game, _status });
					}
					_status.yyjlRefreshTopBar?.();
					return;
				}

				if (trigger.name === 'phaseDraw' && trigger.player === me) {
					let extra = getBoon('boon_extra_draw');
					if (hasRelic('yyjl_relic_abyss_hourglass')) extra += 3;
					if (hasRelic('yyjl_relic_empty_codex')) extra += 1;
					if (_status.yyjlPlayerTurnCount === 1 && hasRelic('yyjl_relic_swift_feather')) extra += 1;
					if (_status.yyjlPlayerTurnCount === 1 && hasRelic('yyjl_relic_astral_prism')) extra += 1;
					if (hasRelic('yyjl_relic_void_mantle')) {
						const disabledCnt = Math.max(0, 5 - getEnabledEquipSlots(me).length);
						extra += Math.min(2, disabledCnt);
					}
					if (extra > 0) trigger.num += extra;
					/* console.log('[永夜摸牌阶段]', {
						boon: getBoon('boon_extra_draw'),
						extra,
						baseNum: trigger.num,
						turn: _status.yyjlPlayerTurnCount,
						weather: _status.yyjlActiveWeather,
						relics: _status.yyjlRun?.relics,
					}); */
					return;
				}

				if (trigger.name === 'phaseJieshu' && trigger.player === me) {
					if (hasRelic('yyjl_relic_void_mantle') && !me.getEquip(2) && (me.hujia || 0) < 4) {
						game.log(me, '触发遗物', '#y【无相星袍】', '防具栏空置，获得 1 点护甲');
						await me.changeHujia(1);
					}
					// 双刃剑 Boss 遗物【噬影提灯】：回合末按手中【蚀影】数量获得护甲（至多 +3）
					if (hasRelic('yyjl_relic_shadow_lantern')) {
						const sc = getShadowCardsInHand(me).length;
						if (sc > 0) {
							const gain = Math.min(3, sc);
							game.log(me, '触发遗物', '#y【噬影提灯】', '获得', gain, '点护甲');
							await me.changeHujia(gain);
						}
					}
					return;
				}

				if (trigger.name === 'useCard' && trigger.player === me) {
					// 卡牌附魔触发结算（遍历实体牌，支持转化牌与单张多附魔，触发后消耗记录）
					const enchantCards =
						Array.isArray(trigger.cards) && trigger.cards.length
							? trigger.cards
							: trigger.card
								? [trigger.card]
								: [];
					const triggeredEnchants = consumeCardEnchants(enchantCards, _status);
					if (triggeredEnchants.length > 0) {
						trigger._yyjlUsedEnchantedCard = true;
					}
					for (const enchId of triggeredEnchants) {
						if (enchId === 'yyjl_ench_dmg') {
							trigger.baseDamage = (trigger.baseDamage || 1) + 1;
							game.log(me, '触发附魔', '#y【增伤】', '，', trigger.card, '基础伤害 +1');
						} else if (enchId === 'yyjl_ench_eff') {
							trigger.effectCount = (trigger.effectCount || 1) + 1;
							game.log(me, '触发附魔', '#y【结算】', '，', trigger.card, '额外结算一次');
						} else if (enchId === 'yyjl_ench_heal') {
							game.log(me, '触发附魔', '#g【回复】');
							if (me.isDamaged()) {
								await me.recover(1);
							}
						} else if (enchId === 'yyjl_ench_draw') {
							game.log(me, '触发附魔', '#b【摸牌】', '，摸 2 张牌');
							await me.draw(2);
						}
					}

					// 双刃剑 Boss 遗物【空匣圣典】：每回合首张普通锦囊额外结算一次
					if (
						hasRelic('yyjl_relic_empty_codex') &&
						!_status.yyjlEmptyCodexUsedTurn &&
						get.type(trigger.card) === 'trick'
					) {
						_status.yyjlEmptyCodexUsedTurn = true;
						trigger.effectCount++;
						game.log(me, '触发遗物', '#y【空匣圣典】', '锦囊额外结算一次');
					}
					if (trigger.card?.name === 'sha') {
						if (me.storage.yyjlNextShaBonusDmg > 0) {
							trigger.baseDamage = (trigger.baseDamage || 1) + me.storage.yyjlNextShaBonusDmg;
							me.storage.yyjlNextShaBonusDmg = 0;
						}
						if (me.storage.yyjlNextShaDirectHit) {
							trigger.directHit2 = true;
							me.storage.yyjlNextShaDirectHit = false;
						}
						if (hasRelic('yyjl_relic_bare_hand_band') && !me.getEquip(1) && !_status.yyjlBareHandShaUsedTurn) {
							_status.yyjlBareHandShaUsedTurn = true;
							trigger.baseDamage = (trigger.baseDamage || 1) + 1;
							game.log(me, '触发遗物', '#y【素手禅带】', '空手首【杀】伤害 +1');
						}
						if (hasRelic('yyjl_relic_crimson_tassel') && !_status.yyjlCrimsonUsed) {
							_status.yyjlCrimsonUsed = true;
							trigger.addCount = false;
							trigger.baseDamage = (trigger.baseDamage || 1) + 1;
							game.log(me, '触发遗物', '#y【猩红剑穗】');
						}
						if (hasRelic('yyjl_relic_obsidian_blade')) {
							const cnt = (run.relicCounters.yyjl_relic_obsidian_blade || 0) + 1;
							if (cnt >= 2) {
								run.relicCounters.yyjl_relic_obsidian_blade = 0;
								me.addTempSkill('yyjl_temp_unequip', 'useCardAfter');
								game.log(me, '触发遗物', '#y【黑曜斩魄】');
								await me.draw(1);
							} else {
								run.relicCounters.yyjl_relic_obsidian_blade = cnt;
							}
							_status.yyjlRefreshTopBar?.();
						}
					}
					return;
				}

				if (trigger.name === 'damage' && event.triggername === 'damageBegin1') {
					if (trigger.player === me) {
						trigger._yyjlMePreHujia = me.hujia || 0;
					}
					return;
				}

				if (trigger.name === 'changeHujia' && trigger.player === me && (trigger.num || 0) < 0) {
					_status.yyjlArmorLostThisTurn = (_status.yyjlArmorLostThisTurn || 0) + Math.abs(trigger.num);
					if (
						hasRelic('yyjl_relic_aegis_core') &&
						!_status.yyjlAegisCoreUsedTurn &&
						_status.yyjlArmorLostThisTurn >= 2 &&
						me.isAlive()
					) {
						_status.yyjlAegisCoreUsedTurn = true;
						game.log(me, '触发遗物', '#y【星壁核心】', '护甲损耗达 2 点，摸 2 张牌');
						await me.draw(2);
					}
					return;
				}

				if (trigger.name === 'damage' && event.triggername === 'damageBegin2') {
					if (trigger.source === me) {
						if (hasRelic('yyjl_relic_sunder_drum') && trigger.player?.yyjlBrokenThisTurn) {
							trigger.num += 1;
							game.log(me, '触发遗物', '#y【裂阵战鼓】', '对破防目标伤害 +1');
						}
						if (getBoon('boon_first_dmg') > 0 && !_status.yyjlFirstDmgUsed) {
							_status.yyjlFirstDmgUsed = true;
							trigger.num += 1;
							game.log(me, '触发强化', '#y【破军锋芒】', '伤害 +1');
						}
						if (hasRelic('yyjl_relic_blood_crown') && !_status.yyjlBloodCrownDmgUsedTurn) {
							_status.yyjlBloodCrownDmgUsedTurn = true;
							trigger.num += 1;
							game.log(me, '触发遗物', '#y【血祭王冠】', '首伤 +1');
						}
						if (hasRelic('yyjl_relic_shadow_lantern') && !_status.yyjlShadowLanternDmgUsedTurn) {
							const sc = getShadowCardsInHand(me).length;
							if (sc > 0) {
								_status.yyjlShadowLanternDmgUsedTurn = true;
								const bonus = Math.min(3, sc);
								trigger.num += bonus;
								game.log(me, '触发遗物', '#y【噬影提灯】', '以蚀影化锋，伤害 +', bonus);
							}
						}
					}
					return;
				}

				if (trigger.name === 'damage' && event.triggername === 'damageEnd') {
					if (trigger.source === me) {
						run.stats.damageDealt = (run.stats.damageDealt || 0) + Math.max(0, trigger.num || 0);
					}
					if (
						trigger.player === me &&
						trigger.source &&
						trigger.source !== me &&
						trigger.source.isAlive() &&
						hasRelic('yyjl_relic_bastion_spike') &&
						((trigger._yyjlMePreHujia || 0) > 0 || (me.hujia || 0) > 0) &&
						(_status.yyjlBastionSpikeCountTurn || 0) < 2
					) {
						_status.yyjlBastionSpikeCountTurn = (_status.yyjlBastionSpikeCountTurn || 0) + 1;
						run.stats.armorDamageDealt = (run.stats.armorDamageDealt || 0) + 1;
						game.log(me, '触发遗物', '#y【重壁尖刺】', '对', trigger.source, '反击 1 点雷电伤害');
						await trigger.source.damage(1, 'thunder', me);
					}
					if (
						trigger.player === me &&
						trigger.source &&
						trigger.source !== me &&
						trigger.source.isAlive() &&
						hasRelic('yyjl_relic_thorn_crown') &&
						_status.yyjlThornCrownRound !== game.roundNumber
					) {
						_status.yyjlThornCrownRound = game.roundNumber;
						game.log(me, '触发遗物', '#y【荆棘王冠】');
						await trigger.source.loseHp(1);
					}
					_status.yyjlRefreshTopBar?.();
					return;
				}

				// 非使用离手同步清理玩家卡牌附魔记录（防止弃置/被拆/被顺后残留到牌堆）
				if (trigger.name === 'lose' && trigger.player === me && Array.isArray(trigger.cards) && trigger.cards.length) {
					const isUseLoss = trigger.type === 'use' || trigger.getParent?.()?.name === 'useCard';
					if (!isUseLoss) {
						cleanupLostCardEnchants(trigger.cards, _status);
					}
				}

				// 永夜提灯：每回合限一次，己方回合内敌方失去牌或进入濒死时摸 1 牌
				if (
					(trigger.name === 'lose' || trigger.name === 'dying') &&
					hasRelic('yyjl_relic_night_lantern') &&
					_status.currentPhase === me &&
					!_status.yyjlNightLanternUsedThisTurn
				) {
					const victim = trigger.player;
					const validEnemy = victim && victim !== me && victim.side !== me.side;
					const validEvent = trigger.name === 'dying' || (Array.isArray(trigger.cards) && trigger.cards.length > 0);
					if (validEnemy && validEvent) {
						_status.yyjlNightLanternUsedThisTurn = true;
						game.log(me, '触发遗物', '#y【永夜提灯】');
						await me.draw();
					}
				}
			},
		},

		// ===== 全局规则 2：永夜侵蚀（【蚀影】牌规则）、12 种战场天象/奇变与悬赏进度追踪引擎 =====
		_yyjl_curse_and_weather_engine: {
			ruleSkill: true,
			charlotte: true,
			forced: true,
			silent: true,
			trigger: {
				global: [
					'phaseBegin',
					'phaseDrawBegin2',
					'phaseJieshuBegin',
					'phaseEnd',
					'useCard',
					'damageBegin2',
					'damageEnd',
					'changeHp',
					'loseAfter',
					'dieAfter',
				],
			},
			filter(event, player) {
				return player === game.me && isYyjlBattle();
			},
			mod: {
				cardEnabled(card, player) {
					if (!isYyjlBattle()) return;
					if (card?.name === YYJL_SHADOW_CARD.id) return false;
					if (
						_status.yyjlActiveWeather === 'weather_silent_night' &&
						get.type(card) === 'trick' &&
						player.getHistory('useCard', evt => get.type(evt.card) === 'trick').length >= 2
					) {
						return false;
					}
				},
				cardRespondable(card) {
					if (!isYyjlBattle()) return;
					if (card?.name === YYJL_SHADOW_CARD.id) return false;
				},
				cardSavable(card) {
					if (!isYyjlBattle()) return;
					if (card?.name === YYJL_SHADOW_CARD.id) return false;
				},
				cardDiscardable(card, player, name) {
					if (!isYyjlBattle()) return;
					if (card?.name === YYJL_SHADOW_CARD.id) return false;
				},
				canBeDiscarded(card, player, target, name) {
					if (!isYyjlBattle()) return;
					if (card?.name === YYJL_SHADOW_CARD.id) return false;
				},
				maxHandcard(player, num) {
					if (!isYyjlBattle()) return;
					let res = num;
					if (_status.yyjlActiveWeather === 'weather_astral_haste') {
						res -= 1;
					}
					if (player === game.me && (player.storage?.yyjlSealHandPenalty || 0) > 0) {
						res -= player.storage.yyjlSealHandPenalty;
					}
					if (res !== num) return Math.max(0, res);
				},
				cardUsable(card, player, num) {
					if (!isYyjlBattle()) return;
					if (
						_status.yyjlActiveWeather === 'weather_mist_ambush' &&
						card?.name === 'sha' &&
						(game.roundNumber || 1) % 2 === 0
					) {
						return num + 1;
					}
				},
				globalFrom(from, to, distance) {
					if (!isYyjlBattle()) return;
					if (_status.yyjlActiveWeather === 'weather_mist_ambush' && (game.roundNumber || 1) % 2 === 1) {
						return distance + 1;
					}
				},
			},
			async content(event, trigger) {
				const weather = _status.yyjlActiveWeather;
				const me = game.me;

				// 1. 【蚀影】离开手牌后彻底销毁，绝不污染弃牌堆
				if (trigger.name === 'lose' && Array.isArray(trigger.cards)) {
					for (const card of trigger.cards) {
						if (card?.name === YYJL_SHADOW_CARD.id) {
							try {
								card.fix?.();
								card.remove?.();
								card.destroyed = 'yyjl_shadow';
							} catch {}
						}
					}
					return;
				}

				// 2. 击杀携带蚀影词条的敌人时自动消散 1 张【蚀影】
				if (trigger.name === 'die' && trigger.player && trigger.player !== me) {
					const victim = trigger.player;
					const isShadowCaster =
						(victim.yyjlAffixes || []).includes('shadowed') || Boolean(victim.yyjlShadowCaster);
					if (isShadowCaster && !victim.yyjlEscaped && me?.isAlive() && getShadowCardsInHand(me).length > 0) {
						const purged = await purgeShadowCards(me, 1, { game, ui });
						if (purged > 0) await onShadowPurged(me, purged);
					}
					return;
				}

				// 2.5 战局悬赏实时追踪（无伤判定 & 单回合伤害峰值）
				if (trigger.name === 'changeHp') {
					if (trigger.player === me && (trigger.num || 0) < 0) {
						_status.yyjlPlayerTookHpLoss = true;
						_status.yyjlRefreshSupplies?.();
					}
					return;
				}

				if (trigger.name === 'phase' && event.triggername === 'phaseEnd') {
					if (trigger.player === me && (me?.storage?.yyjlSealHandPenalty || 0) > 0) {
						me.storage.yyjlSealHandPenalty = 0;
					}
					return;
				}

				if (trigger.name === 'phase' && event.triggername === 'phaseBegin') {
					const p = trigger.player;
					_status.yyjlIronChainDrawTurn = 0;
					if (p) p.storage.yyjlBloodMoonUsed = false;
					if (p === me) {
						_status.yyjlPlayerTurnDmgDealt = 0;
						_status.yyjlRefreshSupplies?.();
					}
					if (
						weather === 'weather_shadow_tide' &&
						p === me &&
						(_status.yyjlPlayerTurnCount === 1 || _status.yyjlPlayerTurnCount === 3)
					) {
						await grantShadowCards(me, 1, { game }, '天象【暗影潮汐】');
					}
					return;
				}

				if (trigger.name === 'damage' && event.triggername === 'damageEnd') {
					if (trigger.source === me && trigger.player !== me && _status.currentPhase === me) {
						const dmg = Math.max(0, trigger.num || 0);
						_status.yyjlPlayerTurnDmgDealt = (_status.yyjlPlayerTurnDmgDealt || 0) + dmg;
						if (_status.yyjlPlayerTurnDmgDealt > (_status.yyjlPlayerMaxTurnDmg || 0)) {
							_status.yyjlPlayerMaxTurnDmg = _status.yyjlPlayerTurnDmgDealt;
							_status.yyjlRefreshSupplies?.();
						}
					}
					if (
						weather === 'weather_first_blood' &&
						trigger.source?.isAlive() &&
						(trigger.num || 0) > 0 &&
						_status.yyjlFirstBloodRound !== (game.roundNumber || 1)
					) {
						_status.yyjlFirstBloodRound = game.roundNumber || 1;
						game.log('#g【天象·先登夺旗】', trigger.source, '夺得本轮首伤，立即摸 2 张牌！');
						await trigger.source.draw(2);
					}
					if (
						weather === 'weather_iron_chain' &&
						trigger.nature &&
						trigger.source?.isAlive() &&
						(_status.yyjlIronChainDrawTurn || 0) < 2
					) {
						_status.yyjlIronChainDrawTurn = (_status.yyjlIronChainDrawTurn || 0) + 1;
						game.log('#r【天象·铁索连营】', trigger.source, '造成属性伤害，摸 1 张牌');
						await trigger.source.draw(1);
					}
					return;
				}

				if (!weather) return;

				// 3. 其余天象触发
				if (trigger.name === 'useCard' && weather === 'weather_last_stand') {
					const user = trigger.player;
					if (user && trigger.card?.name === 'sha' && user.countCards('h') <= 1) {
						trigger.baseDamage = (trigger.baseDamage || 1) + 1;
						trigger.directHit2 = true;
						game.log('#r【天象·背水决死】', user, '孤注一掷，此【杀】不可闪避且伤害 +1！');
					}
					return;
				}

				if (trigger.name === 'phaseDraw' && weather === 'weather_astral_haste') {
					trigger.num += 1;
					return;
				}

				if (trigger.name === 'damage' && event.triggername === 'damageBegin2') {
					if (
						weather === 'weather_blood_moon' &&
						trigger.card?.name === 'sha' &&
						trigger.source &&
						trigger.source === _status.currentPhase &&
						!trigger.source.storage.yyjlBloodMoonUsed
					) {
						trigger.source.storage.yyjlBloodMoonUsed = true;
						trigger.num += 1;
						game.log('#r【天象·血月悬空】', trigger.source, '本回合首次【杀】伤害 +1！');
					}
					return;
				}

				if (trigger.name === 'phaseJieshu' && weather === 'weather_thorn_field') {
					const p = trigger.player;
					if (p && p.isAlive() && p.countCards('h') > p.hp) {
						const nonShadows = p.getCards('h', c => c.name !== YYJL_SHADOW_CARD.id);
						game.log('#y【天象·荆棘焦土】', p, '手牌超过体力值，触发灼蚀');
						if (nonShadows.length) {
							if (p === me) {
								const res = await p
									.chooseToDiscard('h', true, c => c.name !== YYJL_SHADOW_CARD.id)
									.set('prompt', '【荆棘焦土】请弃置 1 张非【蚀影】手牌')
									.forResult();
								if (!res?.bool && nonShadows[0]) {
									await p.discard(nonShadows[0]);
								}
							} else {
								await p.discard(nonShadows[0]);
							}
						} else if (p.hujia > 0) {
							await p.changeHujia(-1);
						}
					}
				}
			},
		},

		// ===== 全局规则 3：敌方「永夜蓄能」与【破防打断】引擎 =====
		_yyjl_charge_and_break_engine: {
			ruleSkill: true,
			charlotte: true,
			forced: true,
			silent: true,
			trigger: {
				global: [
					'phaseBefore',
					'phaseBegin',
					'phaseAfter',
					'phaseDrawBegin2',
					'damageBegin1',
					'damageBegin2',
					'damageEnd',
				],
			},
			filter(event, player) {
				return player === game.me && isYyjlBattle();
			},
			async content(event, trigger) {
				const me = game.me;
				if (!me) return;

				if (trigger.name === 'phase' && event.triggername === 'phaseBefore') {
					const p = trigger.player;
					if (p && p !== me && p.yyjlBrokenThisTurn && p.yyjlBrokenOwnPhase !== trigger) {
						// 轮到该敌方下回合开始前时解除破防状态（保留 yyjlBrokenNextDraw 供其本回合摸牌阶段结算 -1）
						p.yyjlBrokenThisTurn = false;
						p.yyjlBrokenOwnPhase = null;
						if (
							p.storage?.yyjlBreakDisableUntilBreakEnd &&
							p.hasSkill('yyjl_temp_break_disable')
						) {
							p.removeSkill('yyjl_temp_break_disable');
						}
						_status.yyjlRefreshAffixBadges?.();
					}
					return;
				}

				if (trigger.name === 'phase' && event.triggername === 'phaseBegin') {
					const p = trigger.player;
					if (!p || !p.isAlive()) return;
					for (const enemy of game.players) {
						if (enemy !== me) {
							enemy.yyjlTurnDmgTaken = 0;
						}
					}
					if (p === me) {
						_status.yyjlRefreshAffixBadges?.();
						return;
					}

					// 敌方回合开始：推进蓄能并在满能时释放终结技
					if (p.yyjlChargeSkill && p.yyjlChargeMax > 0) {
						p.yyjlCharge = (p.yyjlCharge || 0) + 1;
						_status.yyjlRefreshAffixBadges?.();
						if (p.yyjlCharge >= p.yyjlChargeMax) {
							p.yyjlCharge = 0;
							_status.yyjlRefreshAffixBadges?.();
							await executeEnemyChargeSkill(p);
						} else {
							const def = YYJL_CHARGE_SKILLS[p.yyjlChargeSkill];
							if (def) {
								game.log(
									p,
									`正在蓄能【${def.name}】（${p.yyjlCharge}/${p.yyjlChargeMax}）`
								);
							}
						}
					}
					return;
				}

				if (trigger.name === 'phase' && event.triggername === 'phaseAfter') {
					const p = trigger.player;
					if (p && p !== me) {
						if (p.yyjlBrokenOwnPhase && p.yyjlBrokenOwnPhase === trigger) {
							// 在该敌方自己回合内触发的破防，本回合结束仅清空同回合标记，延续至其下回合开始前解除
							p.yyjlBrokenOwnPhase = null;
						} else if (p.yyjlBrokenNextDraw) {
							// 若该敌方本回合因兵粮寸断等跳过摸牌阶段，回合结束时清理未消耗的摸牌 -1 标记
							p.yyjlBrokenNextDraw = false;
						}
					}
					return;
				}

				if (trigger.name === 'phaseDraw' && trigger.player && trigger.player !== me) {
					const p = trigger.player;
					const drawPhase = trigger.getParent?.('phase', true);
					const isSameOwnPhase = Boolean(
						p.yyjlBrokenOwnPhase && drawPhase && p.yyjlBrokenOwnPhase === drawPhase
					);
					if (p.yyjlBrokenNextDraw && !isSameOwnPhase) {
						p.yyjlBrokenNextDraw = false;
						trigger.num = Math.max(0, trigger.num - 1);
						game.log(p, '因【破防】状态本回合摸牌数 -1');
						_status.yyjlRefreshAffixBadges?.();
					}
					return;
				}

				if (trigger.name === 'damage' && event.triggername === 'damageBegin1') {
					if (trigger.player && trigger.player !== me) {
						trigger._yyjlPreHujia = trigger.player.hujia || 0;
					}
					return;
				}

				if (trigger.name === 'damage' && event.triggername === 'damageBegin2') {
					const target = trigger.player;
					if (target && target !== me && target.yyjlBrokenThisTurn && (trigger.num || 0) > 0) {
						trigger.num += 1;
						game.log(target, '处于', '#y【破防】', '状态：受到伤害 +1');
					}
					return;
				}

				if (trigger.name === 'damage' && event.triggername === 'damageEnd') {
					const p = trigger.player;
					if (!p || p === me || !p.isAlive() || trigger.source !== me) return;
					const dmg = Math.max(0, trigger.num || 0);
					p.yyjlTurnDmgTaken = (p.yyjlTurnDmgTaken || 0) + dmg;
					const armorBroken = (trigger._yyjlPreHujia || 0) > 0 && (p.hujia || 0) <= 0;
					const normalCanBreak = Boolean(
						(p.yyjlChargeSkill && (p.yyjlCharge || 0) > 0) ||
							p.yyjlBossId === 'yyjl_boss_twineclipse' ||
							(p.yyjlBossId === 'yyjl_boss_plagueweaver' && game.me?.countCards?.('j') > 0) ||
							(p.yyjlBossId === 'yyjl_boss_mirrorlord' &&
								Array.isArray(p.storage?.yyjlMirroredCards) &&
								p.storage.yyjlMirroredCards.length > 0) ||
							(p.yyjlBossId === 'yyjl_boss_crimsonsovereign' && (p.yyjlBurnMarks || 0) > 0) ||
							(p.yyjlBossId === 'yyjl_boss_ironwarden' && armorBroken)
					);
					const hasWeishou = Boolean(me.hasYyZhanfa?.('yyzf_weishou'));
					const canBreak = normalCanBreak || hasWeishou;
					const useShatterLens =
						hasRelic('yyjl_relic_shatter_lens') && (_status.yyjlShatterLensUsedBattle || 0) < 2;
					const bst = ensureBondState();
					const useBurst6Break = getBondTier('burst') >= 6 && !bst.burst6BreakLowerUsedRound;
					const baseBreakThreshold = Math.max(1, Number(p.yyjlBreakThreshold) || 2);
					const reduceCount = (useBurst6Break ? 1 : 0) + (useShatterLens ? 1 : 0);
					const breakThreshold = Math.max(1, baseBreakThreshold - reduceCount);
					if (canBreak && !p.yyjlBrokenThisTurn && (armorBroken || p.yyjlTurnDmgTaken >= breakThreshold)) {
						let breakReason = '单回合重创';
						if (armorBroken) {
							breakReason = !normalCanBreak && hasWeishou ? '惟首·击穿护甲' : '击穿护甲';
						} else if (p.yyjlTurnDmgTaken < baseBreakThreshold) {
							// 仅当实际伤害低于基础阈值、依赖减阈值效果才触发破防时消耗次数；
							// 多个减阈值效果同时生效时各自 -1（最低降至 1），并按实际需要的减幅依次消耗，避免浪费
							let remainReduce = Math.max(0, baseBreakThreshold - p.yyjlTurnDmgTaken);
							const usedSources = [];
							if (useBurst6Break && remainReduce > 0) {
								bst.burst6BreakLowerUsedRound = true;
								usedSources.push('羁绊·破军(6)');
								remainReduce -= 1;
							}
							if (useShatterLens && remainReduce > 0) {
								_status.yyjlShatterLensUsedBattle = (_status.yyjlShatterLensUsedBattle || 0) + 1;
								usedSources.push('碎星棱镜');
								remainReduce -= 1;
							}
							if (usedSources.length) {
								breakReason = `${usedSources.join('+')}破防`;
							}
						} else if (!normalCanBreak && hasWeishou) {
							breakReason = '惟首破防';
						}
						await triggerEnemyBreak(p, me, breakReason, { causeCard: trigger.card || null });
					}
				}
			},
		},

		// ===== 全局规则 4：16 种纯无名杀风格敌方机制词条引擎 =====
		_yyjl_enemy_affix_engine: {
			ruleSkill: true,
			charlotte: true,
			forced: true,
			silent: true,
			trigger: {
				global: [
					'phaseBegin',
					'phaseDrawBegin2',
					'phaseUseBegin',
					'phaseJieshuBegin',
					'phaseEnd',
					'useCard',
					'damageBegin2',
					'damageBegin4',
					'damageEnd',
					'changeHpBefore',
					'useCardAfter',
					'useCardToTargeted',
					'dying',
					'dieAfter',
				],
			},
			filter(event, player) {
				return player === game.me && isYyjlBattle();
			},
			mod: {
				cardUsable(card, player, num) {
					if (!isYyjlBattle() || player === game.me || card.name !== 'sha') return;
					const affixes = player.yyjlAffixes || [];
					let bonus = 0;
					if (affixes.includes('fierce')) bonus += 3;
					if (affixes.includes('escalate') && (player.yyjlEscalateStacks || 0) >= 3) bonus += 1;
					if (affixes.includes('stance') && player.yyjlStanceMode === 'attack') bonus += 2;
					if (bonus > 0) return num + bonus;
				},
			},
			async content(event, trigger) {
				const me = game.me;
				const run = _status.yyjlRun;

				// 0. 焚锁（chained）首杀转火杀 & 守势（stance）破锋首杀增伤
				if (trigger.name === 'useCard' && event.triggername === 'useCard') {
					const user = trigger.player;
					if (user && user !== me && user.isAlive() && trigger.card?.name === 'sha') {
						const affs = user.yyjlAffixes || [];
						if (affs.includes('chained') && !user.storage.yyjlChainedShaUsed && !trigger.card.nature) {
							user.storage.yyjlChainedShaUsed = true;
							trigger.card.nature = 'fire';
							game.log(user, '触发词条', '#r【焚锁】', '：此【杀】化为火【杀】！');
						}
						if (
							affs.includes('stance') &&
							user.yyjlStanceMode === 'attack' &&
							!user.storage.yyjlStanceShaUsed
						) {
							user.storage.yyjlStanceShaUsed = true;
							trigger.baseDamage = (trigger.baseDamage || 1) + 1;
							game.log(user, '处于', '#r【破锋姿态】', '：本回合首张【杀】伤害 +1！');
						}
					}
					return;
				}

				// 0.5 狂热（escalate）：≥2 层时【杀】伤害 +1
				if (trigger.name === 'damage' && event.triggername === 'damageBegin2') {
					const src = trigger.source;
					if (
						src &&
						src !== me &&
						src.isAlive() &&
						trigger.card?.name === 'sha' &&
						(src.yyjlAffixes || []).includes('escalate') &&
						(src.yyjlEscalateStacks || 0) >= 2
					) {
						trigger.num += 1;
						game.log(src, '触发词条', '#r【狂热】', '：【杀】伤害 +1！');
					}
					return;
				}

				// 0.6 坚壁（act3_dmg_cap）：受到大于 1 的伤害时，将伤害改为 1
				if (trigger.name === 'damage' && event.triggername === 'damageBegin4') {
					const target = trigger.player;
					if (
						target &&
						target !== me &&
						target.isAlive() &&
						(target.yyjlAffixes || []).includes('act3_dmg_cap') &&
						(trigger.num || 0) > 1
					) {
						trigger.num = 1;
						game.log(target, '触发词条', '#b【坚壁】', '：受到大于 1 的伤害，将其改为 1！');
					}
					return;
				}

				// 0.7 晦免（act3_even_immune）：偶数轮内，当你的体力值减少时，防止之
				if (trigger.name === 'changeHp' && event.triggername === 'changeHpBefore') {
					const target = trigger.player;
					if (
						target &&
						target !== me &&
						target.isAlive() &&
						(target.yyjlAffixes || []).includes('act3_even_immune') &&
						(game.roundNumber || 1) % 2 === 0 &&
						(trigger.num || 0) < 0
					) {
						const parent = trigger.getParent?.();
						const canUseHujia =
							parent?.name === 'damage' &&
							(target.hujia || 0) > 0 &&
							!target.hasSkillTag?.('nohujia') &&
							!parent?.nohujia;
						const absorbedByHujia = canUseHujia ? Math.min(-trigger.num, target.hujia) : 0;
						const hpLoss = -trigger.num - absorbedByHujia;
						if (hpLoss > 0) {
							if (absorbedByHujia > 0) {
								trigger.num = -absorbedByHujia;
							} else {
								trigger.cancel();
							}
							game.log(target, '触发词条', '#p【晦免】', '：偶数轮内防止了体力值减少！');
						}
					}
					return;
				}

				// 0.8 掠手（act3_half_discard）：玩家出牌阶段开始随机弃置其一半非【蚀影】手牌（向下取整），回合结束摸等量牌
				if (trigger.name === 'phaseUse' && event.triggername === 'phaseUseBegin') {
					if (trigger.player === me && me?.isAlive()) {
						for (const enemy of game.players) {
							if (
								enemy !== me &&
								enemy.isAlive() &&
								(enemy.yyjlAffixes || []).includes('act3_half_discard')
							) {
								const nonShadows = me.getCards('h', c => c.name !== YYJL_SHADOW_CARD.id);
								const dropCount = Math.floor(nonShadows.length / 2);
								if (dropCount > 0) {
									const shuffled = [...nonShadows];
									for (let i = shuffled.length - 1; i > 0; i--) {
										const j = Math.floor(Math.random() * (i + 1));
										[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
									}
									const toDiscard = shuffled.slice(0, dropCount);
									const discardEvt = await me.discard(toDiscard);
									const actualDropped = Array.isArray(discardEvt?.cards)
										? discardEvt.cards.length
										: toDiscard.length;
									if (actualDropped > 0) {
										enemy.storage.yyjlAct3DiscardDrawTurn =
											(enemy.storage.yyjlAct3DiscardDrawTurn || 0) + actualDropped;
										game.log(
											enemy,
											'触发词条',
											'#p【掠手】',
											`：随机弃置了玩家 ${actualDropped} 张手牌（本回合结束时将摸等量牌）`
										);
										_status.yyjlRefreshAffixBadges?.();
									}
								}
							}
						}
					}
					return;
				}

				if (trigger.name === 'phase' && event.triggername === 'phaseEnd') {
					if (trigger.player === me) {
						let refreshed = false;
						for (const enemy of game.players) {
							if (enemy !== me && (enemy.storage?.yyjlAct3DiscardDrawTurn || 0) > 0) {
								const drawNum = enemy.storage.yyjlAct3DiscardDrawTurn;
								enemy.storage.yyjlAct3DiscardDrawTurn = 0;
								refreshed = true;
								if (enemy.isAlive() && (enemy.yyjlAffixes || []).includes('act3_half_discard')) {
									game.log(enemy, '触发词条', '#p【掠手】', `：回合结束摸 ${drawNum} 张牌`);
									await enemy.draw(drawNum);
								}
							}
						}
						if (refreshed) _status.yyjlRefreshAffixBadges?.();
					}
					return;
				}

				// 1. 噬牌（devour）与汲牌（act3_five_draw）：玩家单回合内高频用牌反制
				if (trigger.name === 'useCard' && event.triggername === 'useCardAfter') {
					if (trigger.player === me && _status.currentPhase === me) {
						_status.yyjlPlayerCardCountThisTurn = (_status.yyjlPlayerCardCountThisTurn || 0) + 1;
						const threshold = getAscension() >= 18 ? 4 : 5;
						if (_status.yyjlPlayerCardCountThisTurn % threshold === 0) {
							for (const enemy of game.players) {
								if (enemy !== me && enemy.isAlive() && (enemy.yyjlAffixes || []).includes('devour')) {
									game.log(enemy, '触发词条', '#p【噬牌】', '：摸 2 牌并获 1 甲');
									if (enemy.hujia < 4) await enemy.changeHujia(1);
									await enemy.draw(2);
								}
							}
						}
						if (_status.yyjlPlayerCardCountThisTurn % 5 === 0) {
							for (const enemy of game.players) {
								if (
									enemy !== me &&
									enemy.isAlive() &&
									(enemy.yyjlAffixes || []).includes('act3_five_draw')
								) {
									game.log(enemy, '触发词条', '#p【汲牌】', '：玩家单回合用满 5 张牌，摸 2 张牌');
									await enemy.draw(2);
								}
							}
						}
					}
					return;
				}

				// 2. 敌方阵亡结算：同仇（rally）、窃金赏金返还（looter）、殉爆亡语（volatile）
				if (trigger.name === 'die' && trigger.player && trigger.player !== me) {
					const victim = trigger.player;
					const victimAffs = victim.yyjlAffixes || [];
					if (!victim.yyjlEscaped) {
						if (victimAffs.includes('looter')) {
							const recovered = Number(victim.yyjlStolenGold || 0);
							const bonus = recovered + 25;
							_status.yyjlLooterBonusGold = (_status.yyjlLooterBonusGold || 0) + bonus;
							game.log(
								'#g【缉盗赏金】',
								'成功拦截并击杀窃贼！战后返还并额外缴获',
								`#y+${bonus} 金币！`
							);
						}
						if (victimAffs.includes('volatile')) {
							game.log(victim, '触发亡语', '#r【殉爆】', '：爆裂火焰席卷全场！');
							if (me?.isAlive()) {
								await me.damage(1, 'fire', victim);
							}
							for (const aliveP of game.players) {
								if (aliveP.isAlive()) {
									await aliveP.draw(1);
								}
							}
						}
						for (const enemy of game.players) {
							if (
								enemy !== me &&
								enemy !== victim &&
								enemy.isAlive() &&
								(enemy.yyjlAffixes || []).includes('rally')
							) {
								game.log(enemy, '触发词条', '#y【同仇】', '：回复 1 血并摸 2 牌');
								if (enemy.isDamaged()) await enemy.recover(1);
								await enemy.draw(2);
							}
						}
					}
					return;
				}

				// 3. 秘壁（warded）：每轮首次成为玩家普通锦囊目标时，令锦囊对其无效
				if (trigger.name === 'useCardToTargeted' && event.triggername === 'useCardToTargeted') {
					const target = trigger.target;
					if (
						target &&
						target !== me &&
						target.isAlive() &&
						trigger.player === me &&
						get.type(trigger.card) === 'trick' &&
						(target.yyjlAffixes || []).includes('warded') &&
						target.storage.yyjlWardedRound !== game.roundNumber
					) {
						target.storage.yyjlWardedRound = game.roundNumber;
						if (trigger.excluded && typeof trigger.excluded.add === 'function') {
							trigger.excluded.add(target);
						} else {
							trigger.getParent()?.excluded?.add?.(target);
						}
						game.log(target, '触发词条', '#b【秘壁】', '：抵消了此锦囊！');
					}
					return;
				}

				// 4. 敌方造成伤害后结算：裂器（sunder）
				if (trigger.name === 'damage' && event.triggername === 'damageEnd') {
					const src = trigger.source;
					if (trigger.player === me && me?.isAlive() && src && src !== me && src.isAlive()) {
						const srcAffs = src.yyjlAffixes || [];
						if (srcAffs.includes('sunder') && !src.storage.yyjlSunderUsed) {
							const slot = pickEnabledEquipSlot(me);
							if (slot) {
								src.storage.yyjlSunderUsed = true;
								game.log(src, '触发词条', '#r【裂器】');
								await disablePlayerEquipSlot(me, slot, src, { game });
							}
						}
					}
				}

				// 4.5 玩家回合开始时兜底重置【掠手】本回合摸牌计数并刷新奇偶轮词条徽章
				if (trigger.name === 'phase' && event.triggername === 'phaseBegin' && trigger.player === me) {
					for (const enemy of game.players) {
						if (enemy !== me && enemy.storage) {
							enemy.storage.yyjlAct3DiscardDrawTurn = 0;
						}
					}
					_status.yyjlRefreshAffixBadges?.();
					return;
				}

				const p = trigger.player;
				if (!p || p === me || !p.isAlive()) return;
				const affixes = p.yyjlAffixes || [];
				if (!affixes.length) return;

				if (trigger.name === 'phase' && event.triggername === 'phaseBegin') {
					p.storage.yyjlChainedShaUsed = false;
					p.storage.yyjlStanceShaUsed = false;
					if (affixes.includes('act3_even_immune')) {
						_status.yyjlRefreshAffixBadges?.();
					}
					if (affixes.includes('armored') && p.hujia < 3) {
						await p.changeHujia(1);
					}
					if (
						affixes.includes('shadowed') &&
						(game.roundNumber || 1) >= 2 &&
						(game.roundNumber || 1) % 2 === 0 &&
						me?.isAlive()
					) {
						await grantShadowCards(me, 1, { game }, '词条【蚀影】');
					}
					// 窃金（looter）：回合开始时窃取 75 金币
					if (affixes.includes('looter') && run) {
						const stealAmt = Math.min(Number(run.gold || 0), 75);
						if (stealAmt > 0) {
							run.gold -= stealAmt;
							p.yyjlStolenGold = (p.yyjlStolenGold || 0) + stealAmt;
							game.log(
								p,
								'触发词条',
								'#y【窃金】',
								`：窃取了你 ${stealAmt} 金币！（第 3 轮末将携款逃跑）`
							);
							_status.yyjlRefreshTopBar?.();
							_status.yyjlRefreshAffixBadges?.();
						}
					}
					if (affixes.includes('escalate')) {
						p.yyjlEscalateStacks = Math.min(3, (p.yyjlEscalateStacks || 0) + 1);
						game.log(p, '触发词条', '#r【狂热】', `：当前 ${p.yyjlEscalateStacks} 层！`);
						_status.yyjlRefreshAffixBadges?.();
					}
					if (affixes.includes('stance')) {
						const isOdd = (game.roundNumber || 1) % 2 === 1;
						if (isOdd) {
							p.yyjlStanceMode = 'defend';
							if (p.hujia < 4) await p.changeHujia();
							game.log(p, '切换为', '#b【龟守姿态】', '：获得 1 点护甲并反制【杀】');
						} else {
							p.yyjlStanceMode = 'attack';
							if (p.hujia > 0) await p.changeHujia(-p.hujia);
							game.log(p, '切换为', '#r【破锋姿态】', '：卸甲狂攻，出【杀】次数上限 +2 且首张【杀】伤害 +1！');
						}
						_status.yyjlRefreshAffixBadges?.();
					}
					return;
				}

				if (trigger.name === 'phaseDraw') {
					if (affixes.includes('swift')) {
						trigger.num += 2;
					}
					// 狂热（escalate）：1 层起摸牌阶段额定摸牌数 +1
					if (affixes.includes('escalate') && (p.yyjlEscalateStacks || 0) >= 1) {
						trigger.num += 1;
					}
					return;
				}

				if (trigger.name === 'phaseJieshu') {
					if (affixes.includes('healer')) {
						const allies = game.players.filter(e => e !== p && e !== me && e.isAlive());
						if (allies.length) {
							const damaged = allies.filter(e => e.isDamaged()).sort((a, b) => a.hp - b.hp);
							if (damaged.length) {
								game.log(p, '触发词条', '#g【续命】', '：令', damaged[0], '回复 1 点体力');
								await damaged[0].recover(1);
							} else {
								const lowestArmor = [...allies].sort((a, b) => (a.hujia || 0) - (b.hujia || 0));
								if ((lowestArmor[0].hujia || 0) < 4) {
									game.log(p, '触发词条', '#g【续命】', '：令', lowestArmor[0], '获得 1 点护甲');
									await lowestArmor[0].changeHujia(1);
								}
							}
						}
					}
					if (affixes.includes('looter') && (game.roundNumber || 1) >= 3 && p.isAlive()) {
						p.yyjlEscaped = true;
						const lost = Number(p.yyjlStolenGold || 0);
						_status.yyjlStolenGoldLost = (_status.yyjlStolenGoldLost || 0) + lost;
						game.log(
							'#y【夜盗遁逃】',
							p,
							lost > 0 ? `携 ${lost} 金币趁夜遁走！` : '见势不妙趁夜遁走！'
						);
						_status.yyjlShowBattleToast?.(
							lost > 0 ? `窃金夜盗携 ${lost} 金币逃跑了！` : '窃金夜盗逃跑了！'
						);
						await p.die();
					}
					return;
				}

				if (trigger.name === 'dying') {
					if (affixes.includes('resilient') && !p.storage.yyjlResilientUsed) {
						p.storage.yyjlResilientUsed = true;
						p.hp = Math.min(p.maxHp, 2);
						await p.changeHujia(1);
						p.update();
						game.log(p, '触发词条', '#r【不屈】', '：重燃斗志回复至 2 血并获 1 甲！');
					}
					return;
				}

				if (trigger.name === 'damage' && event.triggername === 'damageEnd') {
					if (
						affixes.includes('thorns') &&
						trigger.card?.name === 'sha' &&
						trigger.source &&
						trigger.source !== p &&
						trigger.source.isAlive()
					) {
						game.log(p, '触发词条', '#y【棘甲】');
						const nonShadowCards = trigger.source.getCards('he', c => c.name !== YYJL_SHADOW_CARD.id);
						if (nonShadowCards.length > 0) {
							await trigger.source.chooseToDiscard(2, 'he', true, c => c.name !== YYJL_SHADOW_CARD.id);
						} else {
							await trigger.source.loseHp();
						}
					}
					if (
						affixes.includes('stance') &&
						p.yyjlStanceMode === 'defend' &&
						trigger.card?.name === 'sha' &&
						trigger.source &&
						trigger.source !== p &&
						trigger.source.isAlive()
					) {
						const nonShadows = trigger.source.getCards('h', c => c.name !== YYJL_SHADOW_CARD.id);
						if (nonShadows.length > 0) {
							game.log(p, '触发', '#b【龟守反震】', '：令来源弃置 1 张手牌');
							await trigger.source.chooseToDiscard(1, 'h', true, c => c.name !== YYJL_SHADOW_CARD.id);
						}
					}
				}
			},
		},

		// ===== 全局规则 4：远征小队濒死接力引擎（1 主将 + 1 替补，保持单将上阵与敌方平衡） =====
		_yyjl_squad_relay_engine: {
			ruleSkill: true,
			charlotte: true,
			forced: true,
			silent: true,
			priority: 50,
			trigger: { player: 'dieBefore' },
			filter(event, player) {
				if (!isYyjlBattle() || player !== game.me) return false;
				return getFallbackAliveSquadIndex(_status.yyjlRun) !== -1;
			},
			async content(event, trigger, player) {
				const run = _status.yyjlRun;
				if (!run) return;
				const nextIdx = getFallbackAliveSquadIndex(run);
				if (nextIdx === -1) return;

				const oldIdx = run.activeSquadIndex || 0;
				const oldMember = run.squad[oldIdx];
				const nextMember = run.squad[nextIdx];
				if (!nextMember) return;

				const oldCharId = oldMember?.charId || run.character;
				const newCharId = nextMember.charId;
				const oldName = lib?.translate?.[oldCharId] || oldCharId;
				const newName = lib?.translate?.[newCharId] || newCharId;

				// 1. 取消本次死亡，标记原主将力竭
				trigger.cancel();
				if (oldMember) {
					oldMember.alive = false;
					oldMember.hp = 0;
				}

				// 2. 卸载原主将独有原生技能（保留远征共享构筑技能）
				const sharedSkills = new Set(getOwnedSkillIds(run));
				for (const oldSk of getCharacterNativeSkills(oldCharId, lib)) {
					if (!sharedSkills.has(oldSk)) {
						try {
							player.removeSkill(oldSk);
						} catch {}
					}
				}

				// 3. 热切换武将身份、立绘与新原生技能
				const targetMaxHp = Math.max(1, Number(nextMember.maxHp) || 4);
				const targetHp = Math.max(1, Math.min(targetMaxHp, Number(nextMember.hp) || targetMaxHp));
				try {
					if (typeof player.reinit === 'function') {
						player.reinit(oldCharId, newCharId, [targetHp, targetMaxHp]);
					} else {
						player.init(newCharId);
					}
				} catch {
					try {
						player.init(newCharId);
					} catch {}
				}
				player.maxHp = targetMaxHp;
				player.hp = targetHp;

				// 补齐全部远征共享技能（命途核心技 + 已习得额外技能）
				const newNativeSet = new Set(getCharacterNativeSkills(newCharId, lib));
				for (const skId of sharedSkills) {
					if (!newNativeSet.has(skId) && lib.skill?.[skId] && !player.hasSkill(skId)) {
						player.addSkill(skId);
					}
				}
				// 补齐全部已拥有的永夜战法（静默挂载，跳过 yyjlBan: true 的战法）
				for (const zfId of getOwnedZhanfaIds(run)) {
					if (lib.yyZhanfa?.isYyjlBanned?.(zfId)) continue;
					if (typeof player.addYyZhanfa === 'function' && !player.hasYyZhanfa?.(zfId)) {
						player.addYyZhanfa(zfId, { silent: true });
					}
				}

				// 4. 同步远征小队状态与战绩统计
				run.activeSquadIndex = nextIdx;
				run.character = newCharId;
				run.maxHp = targetMaxHp;
				run.hp = targetHp;
				nextMember.participated = true;
				run.stats.relaysTriggered = (run.stats.relaysTriggered || 0) + 1;
				_status.yyjlRelayHappenedThisBattle = true;
				player.update();

				game.log(
					'#y【濒死接力】',
					`主将「${oldName}」力竭退场，替补`,
					`#g「${newName}」`,
					'临危接力登场！'
				);

				// 5. 接力整备：净化手中【蚀影】、获 2 点护甲、手牌不足 4 张则补至 4 张
				const purged = await purgeShadowCards(player, 99, { game, ui });
				if (purged > 0) {
					run.stats.shadowsPurged = (run.stats.shadowsPurged || 0) + purged;
				}
				await player.changeHujia(2);
				const needDraw = Math.max(0, 4 - player.countCards('h'));
				if (needDraw > 0) {
					await player.draw(needDraw);
				}

				// 6. 敌方平衡补偿：所有存活敌方获 1 点护甲并摸 1 张牌，防止无脑换血
				for (const enemy of game.players) {
					if (enemy !== player && enemy.isAlive()) {
						if (enemy.hujia < 6) await enemy.changeHujia(1);
						await enemy.draw(1);
					}
				}
				game.log('#p【接力空隙】', '敌方乘势重整阵脚：存活敌方各获得 1 点护甲并摸 1 张牌！');

				saveRunState(lib, game, run);
				_status.yyjlRefreshTopBar?.();
				_status.yyjlRefreshAffixBadges?.();
			},
		},

		// ===== 全局规则 5：永夜战法羁绊（2 / 4 / 6）统一触发与常驻规则引擎 =====
		_yyjl_zhanfa_bond_engine: {
			ruleSkill: true,
			charlotte: true,
			forced: true,
			silent: true,
			trigger: {
				global: [
					'roundStart',
					'roundEnd',
					'phaseBegin',
					'phaseUseBegin',
					'phaseDiscardBegin',
					'phaseEnd',
					'useCard',
					'useCardAfter',
					'damageBegin1',
					'damageSource',
					'damageEnd',
					'loseHpAfter',
					'recoverBefore',
					'recoverAfter',
					'changeHujiaAfter',
					'gainAfter',
					'loseAfter',
					'loseAsyncAfter',
					'dieAfter',
					'dyingAfter',
				],
			},
			mod: {
				cardUsable(card, player, num) {
					if (!isYyjlBattle() || player !== game.me) return;
					if (card?.name === 'sha') {
						let add = 0;
						const st = _status.yyjlBondState;
						if (st) {
							add += st.blade6ExtraShaTurn || 0;
							add += st.blood4ExtraShaTurn || 0;
						}
						if (add > 0) return num + add;
					}
				},
				targetInRange(card, player) {
					if (!isYyjlBattle() || player !== game.me || !card) return;
					if (card.name === 'sha' && getBondTier('blade') >= 4) {
						const usedSha = player.getHistory('useCard', evt => evt.card?.name === 'sha').length;
						if (usedSha === 0) return true;
					}
				},
				maxHandcard(player, num) {
					if (!isYyjlBattle()) return;
					if (player === game.me) {
						let add = 0;
						const st = _status.yyjlBondState;
						if (st?.tactics6DiscardBonusTurn) add += st.tactics6DiscardBonusTurn;
						if (add > 0) return num + add;
					} else if (getBondTier('scheme') >= 4) {
						return Math.max(0, num - 1);
					}
				},
			},
			filter(event, player) {
				return player === game.me && isYyjlBattle();
			},
			async content(event, trigger) {
				const me = game.me;
				if (!me || !me.isAlive()) return;
				const st = ensureBondState();
				const tname = event.triggername;
				const aliveEnemies = () => game.filterPlayer(p => p !== me && p.isAlive());

				// ----- 轮次开始重置与【铁壁(2)】空甲自补 / 【锋刃(2)】首轮获杀 / 【运筹(2)】首轮摸牌 -----
				if (tname === 'roundStart') {
					st.burst6BreakLowerUsedRound = false;
					st.burst4FirstDmgUsedRound = false;
					st.blood6ArmorGainRound = 0;
					st.vitality4RecoveredRound = false;
					if (getBondTier('bulwark') >= 2 && (me.hujia || 0) <= 0) {
						game.log(me, '触发', '#y【羁绊·铁壁(2)】', '：获得 1 点护甲');
						await me.changeHujia(1);
					}
					if ((game.roundNumber || 1) === 1 && getBondTier('blade') >= 2) {
						const sha =
							get.cardPile('sha', void 0, 'random') ||
							game.createCard2(
								'sha',
								['spade', 'heart', 'club', 'diamond'].randomGet(),
								Math.floor(Math.random() * 13) + 1
							);
						if (sha) {
							game.log(me, '触发', '#y【羁绊·锋刃(2)】', '：首轮开始时获得一张【杀】');
							await me.gain(sha, 'gain2');
						}
					}
					if ((game.roundNumber || 1) === 1 && getBondTier('tactics') >= 2) {
						game.log(me, '触发', '#y【羁绊·运筹(2)】', '：首轮开始时摸 1 张牌');
						await me.draw(1);
					}
					return;
				}

				// ----- 轮次结束：【生息(4)】本轮回血转直伤 -----
				if (tname === 'roundEnd') {
					if (getBondTier('vitality') >= 4 && st.vitality4RecoveredRound) {
						const enemies = aliveEnemies();
						const target = enemies.randomGet();
						if (target && !st.inExtraDmg) {
							st.inExtraDmg = true;
							try {
								game.log(me, '触发', '#y【羁绊·生息(4)】', '：对', target, '造成 1 点固定伤害');
								await target.damage({ num: 1, source: me, yyjlFixedDamage: true });
							} finally {
								st.inExtraDmg = false;
							}
						}
					}
					return;
				}

				// ----- 回合开始：按回合重置并触发【诡策(6)】 -----
				if (tname === 'phaseBegin') {
					st.blade6BonusCountTurn = 0;
					st.blade6ExtraShaTurn = 0;
					st.burst2BonusUsedTurn = false;
					st.arcane2CountTurn = 0;
					st.arcane4GainUsedTurn = false;
					st.arcane6ThunderUsedTurn = false;
					st.tactics4DrawnTurn = 0;
					st.tactics4TriggeredTurn = false;
					st.tactics6DiscardBonusTurn = 0;
					st.scheme2GainUsedTurn = false;
					st.scheme4DmgUsedTurn = false;
					st.scheme4LostByEnemy = {};
					st.bulwark4CounterUsedTurn = false;
					st.bulwark6BonusArmorUsedTurn = false;
					st.blood2FirstDmgUsedTurn = false;
					st.blood4ExtraShaTurn = 0;
					st.vitality2DrawUsedTurn = false;
					st.vitality4OverflowDrawTurn = 0;
					st.element2FirstShaDoneTurn = false;
					st.element4BonusDmgUsedTurn = false;

					if (trigger.player === me && getBondTier('scheme') >= 6) {
						const targets = aliveEnemies().filter(e => e.countDiscardableCards(me, 'h') > 0);
						const target = targets.randomGet();
						if (target) {
							const discardNum = Math.min(2, target.countDiscardableCards(me, 'h'));
							game.log(me, '触发', '#y【羁绊·诡策(6)】', '：观看', target, `手牌并弃置 ${discardNum} 张`);
							await me.discardPlayerCard(target, 'h', discardNum, true, 'visible');
						}
					}
					return;
				}

				// ----- 出牌阶段开始：【浴血(4)】低血或低手牌补 2 牌且出杀 +1 -----
				if (tname === 'phaseUseBegin') {
					if (
						trigger.player === me &&
						getBondTier('blood') >= 4 &&
						(me.hp <= 2 || me.countCards('h') <= 2)
					) {
						st.blood4ExtraShaTurn += 1;
						game.log(me, '触发', '#y【羁绊·浴血(4)】', '：摸 2 张牌且本回合出杀次数 +1');
						await me.draw(2);
					}
					return;
				}

				// ----- 弃牌阶段开始：【运筹(6)】盈牌扩上限并造伤 -----
				if (tname === 'phaseDiscardBegin') {
					if (
						trigger.player === me &&
						getBondTier('tactics') >= 6 &&
						me.countCards('h') > me.getHandcardLimit()
					) {
						st.tactics6DiscardBonusTurn += 1;
						const target = aliveEnemies().randomGet();
						game.log(me, '触发', '#y【羁绊·运筹(6)】', '：本回合手牌上限 +1');
						if (target && !st.inExtraDmg) {
							st.inExtraDmg = true;
							try {
								await target.damage({ num: 1, source: me, yyjlFixedDamage: true });
							} finally {
								st.inExtraDmg = false;
							}
						}
					}
					return;
				}

				// ----- 回合结束：【铁壁(6)】拥有 ≥2 护甲对全敌造成 1 伤 -----
				if (tname === 'phaseEnd') {
					if (trigger.player === me && getBondTier('bulwark') >= 6 && (me.hujia || 0) >= 2) {
						const enemies = aliveEnemies();
						if (enemies.length && !st.inExtraDmg) {
							st.inExtraDmg = true;
							try {
								game.log(me, '触发', '#y【羁绊·铁壁(6)】', '：对所有敌方造成 1 点固定伤害');
								for (const enemy of enemies) {
									if (enemy.isAlive()) await enemy.damage({ num: 1, source: me, yyjlFixedDamage: true });
								}
							} finally {
								st.inExtraDmg = false;
							}
						}
					}
					return;
				}

				// ----- 使用牌时：【焚雷(2)】首杀附火 / 【锋刃(4)】首杀标记 / 【锋刃(6)】三杀强命 / 【织秘(6)】伤害锦囊或附魔牌+1 -----
				if (tname === 'useCard') {
					if (trigger.player !== me || !trigger.card) return;
					if (trigger.card.name === 'sha') {
						if (
							getBondTier('element') >= 2 &&
							!st.element2FirstShaDoneTurn &&
							!trigger.card.nature
						) {
							st.element2FirstShaDoneTurn = true;
							if (typeof game.setNature === 'function') {
								game.setNature(trigger.card, 'fire');
							} else {
								trigger.card.nature = 'fire';
							}
							game.log(me, '触发', '#y【羁绊·焚雷(2)】', '：此【杀】附带火焰属性');
						}
						const shaIdx = me
							.getHistory('useCard', evt => evt.card?.name === 'sha')
							.indexOf(trigger);
						if (getBondTier('blade') >= 4 && shaIdx === 0) {
							trigger._yyjlBlade4FirstSha = true;
						}
						if (getBondTier('blade') >= 6 && shaIdx === 2) {
							trigger.directHit.addArray(aliveEnemies());
							game.log(me, '触发', '#y【羁绊·锋刃(6)】', '：第 3 张【杀】不可被【闪】响应');
						}
					}
					if (getBondTier('arcane') >= 6 && get.is.damageCard(trigger.card)) {
						const isDamageTrick = get.type2(trigger.card) === 'trick';
						const enchantCards =
							Array.isArray(trigger.cards) && trigger.cards.length
								? trigger.cards
								: trigger.card
									? [trigger.card]
									: [];
						const isEnchantedUse =
							Boolean(trigger._yyjlUsedEnchantedCard) ||
							enchantCards.some(c => getCardEnchants(c, _status).length > 0);
						if (isDamageTrick || isEnchantedUse) {
							trigger.baseDamage = (trigger.baseDamage || 1) + 1;
							game.log(
								me,
								'触发',
								'#y【羁绊·织秘(6)】',
								isDamageTrick ? '：伤害锦囊牌基础伤害 +1' : '：附魔牌基础伤害 +1'
							);
						}
					}
					return;
				}

				// ----- 使用牌结算后：【织秘(2/4/6)】 -----
				if (tname === 'useCardAfter') {
					if (trigger.player !== me) return;
					if (trigger.card && get.type2(trigger.card) === 'trick') {
						st.arcane2CountTurn += 1;
						if (st.arcane2CountTurn === 2 && getBondTier('arcane') >= 2) {
							game.log(me, '触发', '#y【羁绊·织秘(2)】', '：摸 1 张牌并将其附魔');
							const drawEvt = me.draw(1);
							await drawEvt;
							const drawnCards = Array.isArray(drawEvt.result?.cards)
								? drawEvt.result.cards
								: [];
							const currentHand = new Set(me.getCards('h'));
							const enchanted = [];
							for (const card of drawnCards) {
								if (currentHand.has(card)) {
									const res = enchantCard(me, card, { get, game, _status });
									if (res) enchanted.push(res);
								}
							}
							if (enchanted.length) {
								await afterCardsEnchanted(me, enchanted, { get, game, _status });
							}
						}
						if (
							_status.currentPhase === me &&
							st.arcane2CountTurn >= 3 &&
							!st.arcane4GainUsedTurn &&
							getBondTier('arcane') >= 4
						) {
							st.arcane4GainUsedTurn = true;
							const basicCard = get.cardPile(
								c => get.type(c) === 'basic',
								'cardPile',
								'random'
							);
							if (basicCard) {
								game.log(me, '触发', '#y【羁绊·织秘(4)】', '：获得一张附魔基本牌');
								await me.gain(basicCard, 'gain2');
								if (me.getCards('h').includes(basicCard)) {
									const res = enchantCard(me, basicCard, { get, game, _status });
									if (res) {
										await afterCardsEnchanted(me, [res], { get, game, _status });
									}
								}
							}
						}
						if (
							st.arcane2CountTurn >= 10 &&
							!st.arcane6ThunderUsedTurn &&
							getBondTier('arcane') >= 6
						) {
							const target = aliveEnemies().randomGet();
							if (target && !st.inExtraDmg) {
								st.arcane6ThunderUsedTurn = true;
								st.inExtraDmg = true;
								try {
									game.log(
										me,
										'触发',
										'#y【羁绊·织秘(6)】',
										'：对',
										target,
										'造成 2 点固定雷电伤害'
									);
									await target.damage({ num: 2, nature: 'thunder', source: me, yyjlFixedDamage: true });
								} finally {
									st.inExtraDmg = false;
								}
							}
						}
					}
					return;
				}

				// ----- 伤害开始前：记录玩家受击前护甲/体力 & 结算各类增伤/穿甲 -----
				if (tname === 'damageBegin1') {
					if (trigger.player === me) {
						trigger._yyjlBondPreMeHujia = me.hujia || 0;
						trigger._yyjlBondPreMeHp = me.hp || 0;
					}
					if (trigger.source === me && trigger.player && trigger.player !== me) {
						if (getBondTier('burst') >= 4 && !st.burst4FirstDmgUsedRound && !st.inExtraDmg) {
							st.burst4FirstDmgUsedRound = true;
							trigger.set('nohujia', true);
							game.log(me, '触发', '#y【羁绊·破军(4)】', '：每轮首次伤害无视护甲');
						}
						if (
							getBondTier('blood') >= 2 &&
							me.isDamaged() &&
							!st.blood2FirstDmgUsedTurn &&
							!st.inExtraDmg
						) {
							st.blood2FirstDmgUsedTurn = true;
							trigger.num += 1;
							game.log(me, '触发', '#y【羁绊·浴血(2)】', '：负伤首击伤害 +1');
						}
						if (
							getBondTier('element') >= 4 &&
							trigger.hasNature?.() &&
							trigger.player.isLinked?.() &&
							!st.element4BonusDmgUsedTurn
						) {
							st.element4BonusDmgUsedTurn = true;
							trigger.num += 1;
							game.log(me, '触发', '#y【羁绊·焚雷(4)】', '：连环属性伤害 +1');
						}
					}
					return;
				}

				// ----- 造成伤害后：【锋刃(4)】每回合首张【杀】造成伤害后摸 1 张牌 -----
				if (tname === 'damageSource') {
					const useCardEvt = trigger.getParent?.('useCard');
					if (
						trigger.source === me &&
						trigger.player !== me &&
						trigger.card?.name === 'sha' &&
						getBondTier('blade') >= 4 &&
						useCardEvt?._yyjlBlade4FirstSha
					) {
						game.log(me, '触发', '#y【羁绊·锋刃(4)】', '：首张【杀】造成伤害，摸 1 张牌');
						await me.draw(1);
					}
					return;
				}

				// ----- 伤害结算完毕：【破军(2)】 / 【铁壁(4)】 / 【浴血(6)】 / 【焚雷(4)】 -----
				if (tname === 'damageEnd') {
					// 玩家对敌方造成伤害
					if (trigger.source === me && trigger.player && trigger.player !== me) {
						const dmg = trigger.num || 0;
						if (
							dmg >= 2 &&
							trigger.player.isAlive() &&
							getBondTier('burst') >= 2 &&
							!st.burst2BonusUsedTurn &&
							!st.inExtraDmg
						) {
							st.burst2BonusUsedTurn = true;
							st.inExtraDmg = true;
							try {
								game.log(me, '触发', '#y【羁绊·破军(2)】', '：追加 1 点固定伤害');
								await trigger.player.damage({ num: 1, source: me, yyjlFixedDamage: true });
							} finally {
								st.inExtraDmg = false;
							}
						}
					}

					// 敌方因铁索连环传导受到属性伤害：【焚雷(4)】摸牌
					if (
						trigger.player &&
						trigger.player !== me &&
						trigger.hasNature?.() &&
						typeof trigger.notLink === 'function' &&
						!trigger.notLink() &&
						getBondTier('element') >= 4
					) {
						game.log(me, '触发', '#y【羁绊·焚雷(4)】', '：连环传导摸 1 张牌');
						await me.draw(1);
					}

					// 玩家自身受到伤害：【铁壁(4)】带甲反击 & 【浴血(6)】损血叠甲
					if (trigger.player === me) {
						if (
							(trigger._yyjlBondPreMeHujia || 0) > 0 &&
							getBondTier('bulwark') >= 4 &&
							!st.bulwark4CounterUsedTurn &&
							trigger.source &&
							trigger.source !== me &&
							trigger.source.isAlive() &&
							!st.inExtraDmg
						) {
							st.bulwark4CounterUsedTurn = true;
							st.inExtraDmg = true;
							try {
								game.log(me, '触发', '#y【羁绊·铁壁(4)】', '：带甲反击，对', trigger.source, '造成 1 点固定伤害');
								await trigger.source.damage({ num: 1, source: me, yyjlFixedDamage: true });
							} finally {
								st.inExtraDmg = false;
							}
						}
						if (
							(trigger._yyjlBondPreMeHp || me.hp) > me.hp &&
							getBondTier('blood') >= 6 &&
							st.blood6ArmorGainRound < 2
						) {
							st.blood6ArmorGainRound += 1;
							game.log(me, '触发', '#y【羁绊·浴血(6)】', '：损失体力获得 1 点护甲');
							await me.changeHujia(1);
						}
					}
					return;
				}

				// ----- 主动失去体力后：【浴血(6)】损血叠甲 -----
				if (tname === 'loseHpAfter') {
					if (
						trigger.player === me &&
						(trigger.num || 0) > 0 &&
						getBondTier('blood') >= 6 &&
						st.blood6ArmorGainRound < 2
					) {
						st.blood6ArmorGainRound += 1;
						game.log(me, '触发', '#y【羁绊·浴血(6)】', '：失去体力获得 1 点护甲');
						await me.changeHujia(1);
					}
					return;
				}

				// ----- 脱离濒死后：【浴血(6)】每局限一次回复至 2 血并摸 2 牌 -----
				if (tname === 'dyingAfter') {
					if (
						trigger.player === me &&
						me.isAlive() &&
						getBondTier('blood') >= 6 &&
						!st.blood6ReviveUsed
					) {
						st.blood6ReviveUsed = true;
						game.log(me, '触发', '#y【羁绊·浴血(6)】', '：绝境重燃，回复体力并摸 2 张牌');
						const targetHp = Math.min(2, me.maxHp);
						if (me.hp < targetHp) {
							await me.recover(targetHp - me.hp);
						}
						await me.draw(2);
					}
					return;
				}

				// ----- 击杀敌方后：【锋刃(6)】己方回合用【杀】击杀出杀 +1 -----
				if (tname === 'dieAfter') {
					if (
						trigger.player !== me &&
						trigger.source === me &&
						_status.currentPhase === me &&
						getBondTier('blade') >= 6 &&
						st.blade6BonusCountTurn < 1
					) {
						const dmgEvt = trigger.getParent?.('damage');
						const causeCard = trigger.reason?.card || dmgEvt?.card;
						if (causeCard?.name === 'sha') {
							st.blade6BonusCountTurn += 1;
							st.blade6ExtraShaTurn += 1;
							game.log(me, '触发', '#y【羁绊·锋刃(6)】', '：斩杀敌方，本回合出杀次数 +1');
						}
					}
					return;
				}

				// ----- 回复体力前/后：【生息(2/4)】溢疗转摸牌 + 回血摸牌 -----
				if (tname === 'recoverBefore') {
					if (trigger.player === me && (trigger.num || 0) > 0 && getBondTier('vitality') >= 4) {
						const missing = Math.max(0, me.maxHp - me.hp);
						const overflow = Math.max(0, trigger.num - missing);
						if (overflow > 0 && st.vitality4OverflowDrawTurn < 2) {
							const drawNum = Math.min(overflow, 2 - st.vitality4OverflowDrawTurn);
							st.vitality4OverflowDrawTurn += drawNum;
							st.vitality4RecoveredRound = true;
							game.log(me, '触发', '#y【羁绊·生息(4)】', `：溢出回复转化为摸 ${drawNum} 张牌`);
							await me.draw(drawNum);
						}
					}
					return;
				}

				if (tname === 'recoverAfter') {
					if (trigger.player === me && (trigger.num || 0) > 0) {
						st.vitality4RecoveredRound = true;
						if (getBondTier('vitality') >= 2 && !st.vitality2DrawUsedTurn) {
							st.vitality2DrawUsedTurn = true;
							game.log(me, '触发', '#y【羁绊·生息(2)】', '：回血摸 1 张牌');
							await me.draw(1);
						}
					}
					return;
				}

				// ----- 获得护甲后：【铁壁(6)】每回合首次获得护甲额外 +1 -----
				if (tname === 'changeHujiaAfter') {
					if (
						trigger.player === me &&
						(trigger.num || 0) > 0 &&
						getBondTier('bulwark') >= 6 &&
						!st.bulwark6BonusArmorUsedTurn &&
						!st.inArmorGain
					) {
						st.bulwark6BonusArmorUsedTurn = true;
						st.inArmorGain = true;
						try {
							game.log(me, '触发', '#y【羁绊·铁壁(6)】', '：护甲额外 +1');
							await me.changeHujia(1);
						} finally {
							st.inArmorGain = false;
						}
					}
					return;
				}

				// ----- 摸牌后：【运筹(4)】回合内累计摸 4 张牌销毁【蚀影】 -----
				if (tname === 'gainAfter') {
					if (
						trigger.player === me &&
						_status.currentPhase === me &&
						trigger.getParent()?.name === 'draw' &&
						getBondTier('tactics') >= 4 &&
						!st.tactics4TriggeredTurn
					) {
						st.tactics4DrawnTurn += trigger.cards?.length || 0;
						if (st.tactics4DrawnTurn >= 4) {
							st.tactics4TriggeredTurn = true;
							if (getShadowCardsInHand(me).length > 0) {
								game.log(me, '触发', '#y【羁绊·运筹(4)】', '：销毁 1 张【蚀影】');
								await purgeShadowCards(me, 1, { game, ui });
							}
						}
					}
					return;
				}

				// ----- 敌方失去牌后：【诡策(2/4)】拆掠过牌 / 剥皮直伤 -----
				if (tname === 'loseAfter' || tname === 'loseAsyncAfter') {
					const schemeTier = getBondTier('scheme');
					if (schemeTier < 2) return;
					const parent = trigger.getParent?.();
					const parentName = parent?.name || '';
					const grandParent = parent?.getParent?.();
					const isActionCause =
						parentName === 'discard' ||
						parentName === 'gain' ||
						parentName === 'discardPlayerCard' ||
						parentName === 'gainPlayerCard' ||
						trigger.type === 'discard' ||
						trigger.type === 'gain';
					const causedByMe =
						isActionCause &&
						(trigger.player === me ||
							parent?.player === me ||
							parent?.discarder === me ||
							parent?.source === me ||
							grandParent?.player === me ||
							grandParent?.discarder === me ||
							trigger.getParent?.('discardPlayerCard')?.player === me ||
							trigger.getParent?.('gainPlayerCard')?.player === me);

					for (const enemy of aliveEnemies()) {
						const l = trigger.getl?.(enemy);
						if (!l || !l.cards2?.length) continue;

						// 2 诡策：弃置或获得敌方牌后，获得其一张牌（每回合限 1 次）
						if (causedByMe && !st.scheme2GainUsedTurn && enemy.countGainableCards(me, 'he') > 0) {
							st.scheme2GainUsedTurn = true;
							game.log(me, '触发', '#y【羁绊·诡策(2)】', '：拆掠', enemy, '并获得其一张牌');
							await me.gainPlayerCard(enemy, 'he', true, 1);
						}

						// 4 诡策：己方回合内令敌方空手或单回合累计令同一敌方失去 ≥2 张牌，对其造成 1 伤
						if (schemeTier >= 4 && _status.currentPhase === me && causedByMe) {
							const pid = enemy.playerid;
							st.scheme4LostByEnemy[pid] =
								(st.scheme4LostByEnemy[pid] || 0) + l.cards2.length;
							const emptiedHand = (l.hs?.length || 0) > 0 && enemy.countCards('h') === 0;
							if (
								!st.scheme4DmgUsedTurn &&
								enemy.isAlive() &&
								(emptiedHand || st.scheme4LostByEnemy[pid] >= 2) &&
								!st.inExtraDmg
							) {
								st.scheme4DmgUsedTurn = true;
								st.inExtraDmg = true;
								try {
									game.log(
										me,
										'触发',
										'#y【羁绊·诡策(4)】',
										'：对',
										enemy,
										'造成 1 点固定伤害'
									);
									await enemy.damage({ num: 1, source: me, yyjlFixedDamage: true });
								} finally {
									st.inExtraDmg = false;
								}
							}
						}
					}
				}
			},
		},

		// ===== 9 位层底 Boss 专属机制技能 =====
		// Act 1-1: 守夜人·霜骸
		yyjl_boss_skill_daynight: {
			charlotte: true,
			forced: true,
			trigger: { player: ['phaseBegin', 'useCard'] },
			filter(event, player) {
				if (!isYyjlBattle()) return false;
				if (event.name === 'phase') {
					return (game.roundNumber || 1) % 2 === 1 && player.hujia < 4;
				}
				return (
					event.name === 'useCard' &&
					event.card?.name === 'sha' &&
					(game.roundNumber || 1) % 2 === 0 &&
					!player.storage.yyjlDaynightShaUsedRound
				);
			},
			async content(event, trigger, player) {
				if (trigger.name === 'phase') {
					player.storage.yyjlDaynightShaUsedRound = false;
					game.log(player, '切换为', '#b【残昼姿态】', '：获得 1 点护甲');
					await player.changeHujia(1);
				} else {
					player.storage.yyjlDaynightShaUsedRound = true;
					trigger.directHit2 = true;
					trigger.baseDamage = (trigger.baseDamage || 1) + 1;
					game.log(player, '发动', '#p【永夜姿态】', '：此【杀】不可闪避且伤害 +1！');
				}
			},
		},

		// Act 1-2: 蚀影猎手·无光
		yyjl_boss_skill_shadowhunter: {
			charlotte: true,
			forced: true,
			trigger: { player: ['phaseBegin', 'damageBegin2'] },
			filter(event, player) {
				if (!isYyjlBattle() || !game.me?.isAlive()) return false;
				if (event.name === 'phase') {
					return (game.roundNumber || 1) % 2 === 0;
				}
				return (
					event.name === 'damage' &&
					event.source === player &&
					event.card?.name === 'sha' &&
					getShadowCardsInHand(game.me).length >= 2
				);
			},
			async content(event, trigger, player) {
				if (trigger.name === 'phase') {
					await grantShadowCards(game.me, 1, { game }, '【蚀影猎杀】');
				} else {
					trigger.num += 1;
					game.log(player, '触发', '#p【影噬锋刃】', '：目标手牌含 ≥2 张【蚀影】，伤害 +1！');
				}
			},
		},

		// Act 1-3: 裂甲铁卫·镇岳（升级：厚甲减伤 + 破防易伤窗口 + 结束摸牌）
		yyjl_boss_skill_ironwarden: {
			charlotte: true,
			forced: true,
			trigger: { player: ['phaseJieshuBegin', 'damageBegin2', 'damageBegin4'] },
			filter(event, player, name) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				if (name === 'phaseJieshuBegin') {
					return player.hujia > 0;
				}
				if (name === 'damageBegin2') {
					return Boolean(player.yyjlBrokenThisTurn) && event.num > 0;
				}
				if (name === 'damageBegin4') {
					return player.hujia >= 3 && event.card?.name === 'sha' && event.num > 0;
				}
				return false;
			},
			async content(event, trigger, player) {
				if (event.triggername === 'phaseJieshuBegin') {
					game.log(player, '触发', '#b【镇岳铁壁】', '：护甲犹存，额外摸 1 张牌');
					await player.draw(1);
					return;
				}
				if (event.triggername === 'damageBegin2' && player.yyjlBrokenThisTurn) {
					trigger.num += 1;
					game.log(player, '处于', '#y【裂甲暴露】', '：破防当回合受到伤害 +1！');
					return;
				}
				if (event.triggername === 'damageBegin4' && player.hujia >= 3 && trigger.card?.name === 'sha') {
					trigger.num = Math.max(0, trigger.num - 1);
					game.log(player, '触发', '#b【镇岳铁壁】', '：厚甲减免了 1 点【杀】伤害');
				}
			},
		},

		// Act 1-4: 厄运织命师·墨鸦（偶数轮塞兵/乐，被判生效摸 2 牌；破防可清空玩家判定区）
		yyjl_boss_skill_plague: {
			charlotte: true,
			forced: true,
			trigger: {
				player: 'phaseBegin',
				global: 'judgeAfter',
			},
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive() || !game.me?.isAlive()) return false;
				if (event.name === 'phase') {
					return (game.roundNumber || 1) % 2 === 0;
				}
				if (event.name === 'judge') {
					if (event.player !== game.me) return false;
					const judgeName = event.judgestr || event.card?.name || event.getParent()?.name;
					if (judgeName === 'lebu') return event.result?.suit !== 'heart';
					if (judgeName === 'bingliang') return event.result?.suit !== 'club';
				}
				return false;
			},
			async content(event, trigger, player) {
				if (trigger.name === 'phase') {
					const me = game.me;
					const cands = [];
					if (lib.card?.lebu && !me.hasJudge('lebu')) cands.push(['lebu', 'heart', 6]);
					if (lib.card?.bingliang && !me.hasJudge('bingliang')) cands.push(['bingliang', 'club', 4]);
					if (cands.length) {
						const [cname, suit, num] = cands[Math.floor(Math.random() * cands.length)];
						const card = game.createCard2(cname, suit, num);
						if (card) {
							game.log(player, '发动', '#p【厄运编织】', '：向', me, '判定区置入', card);
							await me.addJudge(card);
						}
					} else {
						await grantShadowCards(me, 1, { game }, '【厄运编织】');
					}
					return;
				}
				game.log(player, '触发', '#p【厄运收割】', '：判定生效，墨鸦摸 2 张牌！');
				await player.draw(2);
			},
		},

		// Act 2-1: 星穹裁决官（升级：友方存活大额伤 -1 + 友方受伤时每轮首呼应获甲摸牌）
		yyjl_boss_skill_starshield: {
			charlotte: true,
			forced: true,
			trigger: {
				player: 'damageBegin4',
				global: 'damageEnd',
			},
			filter(event, player, name) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				if (name === 'damageBegin4') {
					return (
						event.player === player &&
						event.num > 1 &&
						game.players.some(p => p !== player && p !== game.me && p.isAlive())
					);
				}
				if (name === 'damageEnd') {
					return (
						event.player !== player &&
						event.player !== game.me &&
						event.num > 0 &&
						player.storage.yyjlStarLinkRound !== (game.roundNumber || 1)
					);
				}
				return false;
			},
			async content(event, trigger, player) {
				if (event.triggername === 'damageBegin4' && trigger.player === player) {
					trigger.num -= 1;
					game.log(player, '的星械护壁抵消了 1 点伤害');
					return;
				}
				if (
					event.triggername === 'damageEnd' &&
					trigger.player !== player &&
					trigger.player !== game.me &&
					player.storage.yyjlStarLinkRound !== (game.roundNumber || 1)
				) {
					player.storage.yyjlStarLinkRound = game.roundNumber || 1;
					game.log(player, '触发', '#b【星链呼应】', '：友方受创，获得 1 甲并摸 1 牌！');
					if (player.hujia < 5) await player.changeHujia(1);
					await player.draw(1);
				}
			},
		},

		// Act 2-2: 断兵铸魔·赤霄
		yyjl_boss_skill_armbreaker: {
			charlotte: true,
			forced: true,
			trigger: { player: 'phaseDrawBegin2' },
			filter(event, player) {
				if (!isYyjlBattle() || !game.me?.isAlive()) return false;
				const enabled = getEnabledEquipSlots(game.me).length;
				return enabled < 5;
			},
			async content(event, trigger, player) {
				const disabledCount = Math.max(0, 5 - getEnabledEquipSlots(game.me).length);
				const bonus = Math.min(3, disabledCount);
				if (bonus > 0) {
					trigger.num += bonus;
					game.log(player, '触发', '#r【断兵铸焰】', `：敌方已废除 ${disabledCount} 装备栏，摸牌 +${bonus}`);
				}
			},
		},

		// Act 2-3: 时序织者·刻漏
		yyjl_boss_skill_chronoweaver: {
			charlotte: true,
			forced: true,
			trigger: {
				global: 'useCardAfter',
				player: 'phaseBegin',
			},
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				if (event.name === 'phase') {
					return player.hujia >= 3 && game.me?.isAlive();
				}
				return event.player === game.me && _status.currentPhase === game.me;
			},
			async content(event, trigger, player) {
				if (trigger.name === 'phase') {
					game.log(player, '触发', '#p【时序雷罚】', '：护甲 ≥3，对玩家造成 1 点雷电伤害！');
					await game.me.damage(1, 'thunder', player);
					return;
				}
				const limit = getAscension() >= 18 ? 3 : 4;
				const used = game.me.getHistory('useCard').length;
				if (used >= limit) {
					game.log(player, '触发', '#p【时序织网】', `：本回合用牌已达 ${used} 张，刻漏摸 1 牌`);
					//if (player.hujia < 5) await player.changeHujia(1);
					await player.draw(1);
				}
			},
		},

		// Act 3-1: 长夜月·永夜将临
		yyjl_boss_skill_eternalnight: {
			charlotte: true,
			forced: true,
			trigger: {
				global: 'useCardAfter',
				player: 'dying',
			},
			filter(event, player) {
				if (!isYyjlBattle()) return false;
				if (event.name === 'dying') {
					return Boolean(player.yyjlTwoPhase && !player.yyjlPhase2Triggered);
				}
				return event.player === game.me && _status.currentPhase === game.me && player.isAlive();
			},
			async content(event, trigger, player) {
				if (trigger.name === 'dying') {
					player.yyjlPhase2Triggered = true;
					const newHp = player.yyjlPhase2Hp || 6;
					player.maxHp = Math.max(player.maxHp, newHp);
					player.hp = newHp;
					await player.changeHujia(2);
					if (getAscension() >= 20 && player.yyjlChargeMax > 0) {
						player.yyjlCharge = Math.max(1, player.yyjlChargeMax - 1);
					}
					player.update();
					game.log('#p【长夜月·永夜将临】进入二阶段——永夜觉醒！');
					await player.draw(3);
					_status.yyjlRefreshAffixBadges?.();
					return;
				}
				_status.yyjlBossCardCountThisTurn = (_status.yyjlBossCardCountThisTurn || 0) + 1;
				const threshold = getAscension() >= 18 ? 4 : 5;
				if (_status.yyjlBossCardCountThisTurn % threshold === 0) {
					game.log(player, '触发', '#p【永夜终临】');
					if (player.hujia < 4) {
						await player.changeHujia(1);
					}
					await player.draw(1);
				}
			},
		},

		// Act 3-2: 深渊双子·晦明
		yyjl_boss_skill_twineclipse: {
			charlotte: true,
			forced: true,
			trigger: { player: 'dying' },
			filter(event, player) {
				if (!isYyjlBattle()) return false;
				if (player.yyjlBrokenThisTurn) return false; // 破防状态下无法触发双生复活！
				const partner = game.players.find(
					p => p !== player && p !== game.me && p.isAlive() && p.yyjlIsBoss && p.hp > 1
				);
				return Boolean(partner);
			},
			async content(event, trigger, player) {
				const partner = game.players.find(
					p => p !== player && p !== game.me && p.isAlive() && p.yyjlIsBoss && p.hp > 1
				);
				if (!partner) return;
				player.hp = Math.min(player.maxHp, 3);
				player.update();
				game.log('#p【双生共命】', partner, '分出生命之火重燃了', player, '！（破防态或压低其他首领至 1 血可破除复活）');
				await partner.loseHp(1);
			},
		},

		// Act 2-4: 镜渊幻主·无相（定期暂扣玩家手牌增益自身，破防或击杀全额返还+摸1牌）
		yyjl_boss_skill_mirrorlord: {
			charlotte: true,
			forced: true,
			trigger: {
				player: ['phaseBegin', 'damageBegin2', 'dieAfter'],
			},
			mod: {
				cardUsable(card, player, num) {
					if (!isYyjlBattle() || card?.name !== 'sha') return;
					if (Array.isArray(player.storage?.yyjlMirroredCards) && player.storage.yyjlMirroredCards.length > 0) {
						return num + 1;
					}
				},
			},
			filter(event, player) {
				if (!isYyjlBattle()) return false;
				if (event.name === 'die') {
					return Array.isArray(player.storage?.yyjlMirroredCards) && player.storage.yyjlMirroredCards.length > 0;
				}
				if (!player.isAlive()) return false;
				if (event.name === 'phase') {
					const r = game.roundNumber || 1;
					const held = Array.isArray(player.storage?.yyjlMirroredCards) ? player.storage.yyjlMirroredCards.length : 0;
					return (r === 1 || r % 3 === 0) && held < 2 && game.me?.isAlive();
				}
				if (event.name === 'damage') {
					return (
						event.source === player &&
						event.card?.name === 'sha' &&
						Array.isArray(player.storage?.yyjlMirroredCards) &&
						player.storage.yyjlMirroredCards.length > 0
					);
				}
				return false;
			},
			async content(event, trigger, player) {
				if (trigger.name === 'die') {
					if (game.me?.isAlive()) {
						const returned = player.storage.yyjlMirroredCards.splice(0);
						game.log('#g【镜碎还魂】', '击败无相，返还全部被扣手牌并摸 1 张牌！');
						await game.me.gain(returned, 'gain2');
						await game.me.draw(1);
					}
					return;
				}
				if (trigger.name === 'phase') {
					const me = game.me;
					const nonShadows = me.getCards('h', c => c.name !== YYJL_SHADOW_CARD.id);
					if (nonShadows.length) {
						const stolen = nonShadows[Math.floor(Math.random() * nonShadows.length)];
						if (!Array.isArray(player.storage.yyjlMirroredCards)) player.storage.yyjlMirroredCards = [];
						player.storage.yyjlMirroredCards.push(stolen);
						game.log(player, '发动', '#p【镜花摄魂】', '：暂扣了你的 1 张手牌！（破防或击杀全额返还）');
						if (ui?.special) {
							await me.lose([stolen], ui.special);
						}
						_status.yyjlRefreshAffixBadges?.();
					}
					return;
				}
				trigger.num += 1;
				game.log(player, '触发', '#p【镜影增锋】', '：持有暂扣牌，此【杀】伤害 +1！');
			},
		},

		// Act 3-4: 血月天君·焚世（属性伤/破甲叠焚印，结束灼烧，二阶段降闪电加速蓄能）
		yyjl_boss_skill_crimsonsovereign: {
			charlotte: true,
			forced: true,
			trigger: {
				player: ['phaseJieshuBegin', 'dying'],
				global: ['damageEnd', 'changeHujia'],
			},
			filter(event, player) {
				if (!isYyjlBattle()) return false;
				if (event.name === 'dying') {
					return Boolean(player.yyjlTwoPhase && !player.yyjlPhase2Triggered);
				}
				if (!player.isAlive()) return false;
				if (event.name === 'phaseJieshu') {
					return (player.yyjlBurnMarks || 0) > 0 && game.me?.isAlive();
				}
				if (event.name === 'damage') {
					return Boolean(event.nature) && (event.num || 0) > 0 && (player.yyjlBurnMarks || 0) < 2;
				}
				if (event.name === 'changeHujia') {
					return (event.num || 0) < 0 && (event.player?.hujia || 0) <= 0 && (player.yyjlBurnMarks || 0) < 2;
				}
				return false;
			},
			async content(event, trigger, player) {
				if (trigger.name === 'dying') {
					player.yyjlPhase2Triggered = true;
					const newHp = player.yyjlPhase2Hp || 6;
					player.maxHp = Math.max(player.maxHp, newHp);
					player.hp = newHp;
					player.yyjlChargeMax = Math.max(2, (player.yyjlChargeMax || 3) - 1);
					await player.changeHujia(2);
					player.update();
					game.log('#r【血月天君·焚世】进入二阶段——焚天血月！蓄能上限 -1！');
					if (game.me?.isAlive() && lib.card?.shandian && !game.me.hasJudge('shandian')) {
						const shandian = game.createCard2('shandian', 'spade', 1);
						if (shandian) await game.me.addJudge(shandian);
					}
					await player.draw(2);
					_status.yyjlRefreshAffixBadges?.();
					return;
				}
				if (trigger.name === 'phaseJieshu') {
					const stacks = player.yyjlBurnMarks || 0;
					if (stacks > 0 && game.me?.isAlive()) {
						player.yyjlBurnMarks = Math.max(0, stacks - 1);
						game.log(player, '引爆', '#r【血月焚印】', `：对玩家造成 ${stacks} 点火焰伤害！`);
						_status.yyjlRefreshAffixBadges?.();
						await game.me.damage(stacks, 'fire', player);
					}
					return;
				}
				player.yyjlBurnMarks = Math.min(2, (player.yyjlBurnMarks || 0) + 1);
				game.log(player, '凝聚了 1 层', '#r【焚印】', `（当前 ${player.yyjlBurnMarks}/2，破防可清空）`);
				_status.yyjlRefreshAffixBadges?.();
			},
		},

		// 精英专属技 1：镜渊影魔【影镜摹形】
		yyjl_elite_skill_mirror: {
			charlotte: true,
			forced: true,
			trigger: { global: 'useCardAfter' },
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				const cardType = get.type(event.card);
				return (
					event.player === game.me &&
					_status.currentPhase === game.me &&
					(cardType === 'basic' || cardType === 'trick') &&
					player.storage.yyjlMirrorCopiedRound !== (game.roundNumber || 1)
				);
			},
			async content(event, trigger, player) {
				player.storage.yyjlMirrorCopiedRound = game.roundNumber || 1;
				game.log(player, '发动', '#p【影镜摹形】', '：映照玩家出牌，摸 1 牌并获 1 甲！');
				if (player.hujia < 4) await player.changeHujia(1);
				await player.draw(1);
			},
		},

		// 精英专属技 2：残昼双柱阵【双柱共鸣】
		yyjl_elite_skill_pillar: {
			charlotte: true,
			forced: true,
			trigger: { player: 'phaseJieshuBegin' },
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				return game.players.some(
					p =>
						p !== player &&
						p !== game.me &&
						p.isAlive() &&
						p.yyjlChargeSkill &&
						p.yyjlChargeMax > 0 &&
						(p.yyjlCharge || 0) < p.yyjlChargeMax - 1
				);
			},
			async content(event, trigger, player) {
				const partner = game.players.find(
					p =>
						p !== player &&
						p !== game.me &&
						p.isAlive() &&
						p.yyjlChargeSkill &&
						p.yyjlChargeMax > 0 &&
						(p.yyjlCharge || 0) < p.yyjlChargeMax - 1
				);
				if (partner) {
					partner.yyjlCharge = (partner.yyjlCharge || 0) + 1;
					game.log(
						player,
						'触发',
						'#y【双柱共鸣】',
						'：为',
						partner,
						`注入 1 点蓄能（${partner.yyjlCharge}/${partner.yyjlChargeMax}）！`
					);
					_status.yyjlRefreshAffixBadges?.();
				}
			},
		},

		// Act 3-3: 万寂古神·永夜核
		yyjl_boss_skill_voidcore: {
			charlotte: true,
			forced: true,
			trigger: { player: 'dying' },
			filter(event, player) {
				return isYyjlBattle() && Boolean(player.yyjlTwoPhase && !player.yyjlPhase2Triggered);
			},
			async content(event, trigger, player) {
				player.yyjlPhase2Triggered = true;
				const newHp = player.yyjlPhase2Hp || 6;
				player.maxHp = Math.max(player.maxHp, newHp);
				player.hp = newHp;
				player.yyjlChargeMax = Math.max(2, (player.yyjlChargeMax || 3) - 1);
				if (getAscension() >= 20) {
					player.yyjlCharge = player.yyjlChargeMax - 1;
				}
				await player.changeHujia(3);
				player.update();
				game.log('#p【万寂古神·永夜核】核心裂解进入二阶段！蓄能上限永久 -1！');
				await player.draw(2);
				_status.yyjlRefreshAffixBadges?.();
			},
		},

		// 永夜将临【乐不思蜀】生效状态：出牌阶段无法对其他角色使用牌
		yyjl_lebu_effect: {
			charlotte: true,
			mark: true,
			marktext: '乐',
			intro: {
				name: '乐不思蜀',
				content: '本回合出牌阶段无法对其他角色使用牌',
			},
			mod: {
				playerEnabled(card, player, target) {
					if (player.isPhaseUsing() && player !== target) {
						return false;
					}
				},
			},
		},
	});

	// ===== 翻译永夜卡牌、原创战技与 9 位 Boss 技能 =====
	const skillTranslates = {
		[YYJL_SHADOW_CARD.id]: YYJL_SHADOW_CARD.name,
		[`${YYJL_SHADOW_CARD.id}_info`]: YYJL_SHADOW_CARD.desc,
		lebu_info: '出牌阶段，对一名其他角色使用。若判定结果不为红桃，其本回合出牌阶段无法对其他角色使用牌。',
		lebu_info_yyjl: '出牌阶段，对一名其他角色使用。若判定结果不为红桃，其本回合出牌阶段无法对其他角色使用牌。',
		//yyjl_lebu_effect: '乐不思蜀',
		//yyjl_lebu_effect_info: '本回合出牌阶段无法对其他角色使用牌。',
		zhuge_info: '锁定技，出牌阶段，你使用【杀】的次数上限+3。',
		zhuge_info_yyjl: '锁定技，出牌阶段，你使用【杀】的次数上限+3。',
		zhuge_skill_info: '锁定技，出牌阶段，你使用【杀】的次数上限+3。',
		zhuge_skill_info_yyjl: '锁定技，出牌阶段，你使用【杀】的次数上限+3。',
		yyjl_use_supply_action: '战备道具',
		yyjl_squad_swap_action: '换阵',
		yyjl_squad_swap_action_info: '每两轮限一次，你可以将武将牌切换为替补武将（替补保留其当前体力登场，原武将回后台待命）。',
		yyjl_boss_skill_daynight: '霜骸昼夜',
		yyjl_boss_skill_daynight_info: '奇数轮开始获得 1 点护甲；偶数轮你使用的首张【杀】不可闪避且伤害 +1。',
		yyjl_boss_skill_shadowhunter: '影噬猎杀',
		yyjl_boss_skill_shadowhunter_info: '偶数轮开始令玩家获得 1 张【蚀影】；若玩家手牌中至少有 2 张【蚀影】，你的【杀】伤害 +1。',
		yyjl_boss_skill_ironwarden: '镇岳铁壁',
		yyjl_boss_skill_ironwarden_info: '护甲 ≥3 时受到【杀】的伤害 -1；结束阶段若拥有护甲摸 1 牌；但破防当回合受到的所有伤害 +2（破防基础易伤 +1 与本技能额外 +1 叠加）！',
		yyjl_boss_skill_plague: '厄运编织',
		yyjl_boss_skill_plague_info: '偶数轮开始向玩家判定区置入【乐不思蜀】或【兵粮寸断】（满则塞【蚀影】），玩家被判生效时摸 2 牌；对其【破防】立即清空玩家判定区。',
		yyjl_boss_skill_starshield: '星械护壁',
		yyjl_boss_skill_starshield_info: '场上存在其他存活敌方时，受到大于 1 的伤害 -1；每轮首次有友方受伤后获 1 甲并摸 1 牌。',
		yyjl_boss_skill_armbreaker: '断兵铸焰',
		yyjl_boss_skill_armbreaker_info: '摸牌阶段，玩家每有 1 个被废除的装备栏，你额外摸 1 张牌（至多 +3）。',
		yyjl_boss_skill_chronoweaver: '时序织网',
		yyjl_boss_skill_chronoweaver_info: '玩家单回合使用满 4 张牌起，每用 1 张牌你摸 1 牌；你的回合开始若护甲 ≥3，对玩家造成 1 点雷伤。',
		yyjl_boss_skill_mirrorlord: '镜花摄魂',
		yyjl_boss_skill_mirrorlord_info: '第 1 轮与每 3 轮暂扣玩家 1 张非【蚀影】手牌（上限 2），持有期间出【杀】+1 且【杀】伤 +1；【破防】或击杀立即全额返还并摸 1 牌。',
		yyjl_boss_skill_eternalnight: '永夜终临',
		yyjl_boss_skill_eternalnight_info: '玩家单回合每用满 5 张牌，你获 1 甲并摸 1 牌；首次濒死触发永夜觉醒进入二阶段！',
		yyjl_boss_skill_twineclipse: '双生共命',
		yyjl_boss_skill_twineclipse_info: '非破防状态下濒死时，若搭档存活且体力大于 1，你回复至 3 血并令搭档失去 1 血。',
		yyjl_boss_skill_voidcore: '万寂核心',
		yyjl_boss_skill_voidcore_info: '首次濒死时核心裂解进入二阶段，回复体力、获得 3 甲且蓄能上限永久 -1！',
		yyjl_boss_skill_crimsonsovereign: '血月焚天',
		yyjl_boss_skill_crimsonsovereign_info: '全场属性伤或破甲时叠【焚印】（上限 2，破防清空），结束阶段按层数灼烧；首次濒死进入二阶段并降下【闪电】！',
		yyjl_elite_skill_mirror: '影镜摹形',
		yyjl_elite_skill_mirror_info: '每轮限一次，玩家回合使用基本牌或普通锦囊牌后，影魔摸 1 牌并获 1 甲。',
		yyjl_elite_skill_pillar: '双柱共鸣',
		yyjl_elite_skill_pillar_info: '结束阶段，若另一根柱子存活且蓄能未逼近满值，为其额外注入 1 点蓄能。',
	};
	// 注册附魔标签原生翻译（addGaintag 展示彩色独立 span，由 yyjl.css 按附魔类型配色并自适应多附魔排版）
	for (const ench of Object.values(YYJL_ENCHANTMENTS)) {
		const tagClass = ench.id.replace(/_/g, '-');
		skillTranslates[ench.id] = `<span class="yyjl-ench-tag ${tagClass}">${ench.label}</span>`;
		skillTranslates[`${ench.id}_info`] = ench.desc;
	}
	for (const sk of Object.values(YYJL_CUSTOM_SKILLS)) {
		skillTranslates[sk.id] = sk.name;
		skillTranslates[`${sk.id}_info`] = sk.desc;
		delete lib.dynamicTranslate[sk.id];
	}
	Object.assign(lib.translate, skillTranslates);

	// 挂入全局规则技能池
	[
		'_yyjl_boon_and_relic_engine',
		'_yyjl_curse_and_weather_engine',
		'_yyjl_charge_and_break_engine',
		'_yyjl_enemy_affix_engine',
		'_yyjl_squad_relay_engine',
		'_yyjl_zhanfa_bond_engine',
	].forEach(skillId => game.addGlobalSkill(skillId));
}
