/**
 * 《永夜将临》v2 全局规则技能、原创战技、常驻强化词条/遗物引擎、随身战备道具执行、纯无名杀精英词条与 Boss 技能
 * 所有全局触发器均以 get.mode() === 'yyjl' && _status.yyjlBattleActive 严格隔离
 */

import { YYJL_CUSTOM_SKILLS } from '../data/boons.js';
import { executeSupplyEffect } from '../data/supplies.js';
import { getSkillLevelInRun, consumeSupplyFromRun, saveRunState } from './runState.js';

export function registerYyjlGlobalSkills(lib, game, ui, get, ai, _status) {
	if (lib._yyjlSkillsRegistered) return;
	lib._yyjlSkillsRegistered = true;

	const isYyjlBattle = () => get.mode() === 'yyjl' && Boolean(_status.yyjlBattleActive);
	const hasRelic = id => Boolean(_status.yyjlRun?.relics?.includes(id));
	const getBoon = id => Number(_status.yyjlRun?.boons?.[id] || 0);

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
				// 立即持久化消耗并刷新战备栏，确保一次性道具用完即消失、退出大厅/重载也不会返还
				saveRunState(lib, game, run);
				_status.yyjlRefreshSupplies?.();
				_status.yyjlRefreshTopBar?.();
				await executeSupplyEffect(supplyId, player, { lib, game, ui, get, _status });
				_status.yyjlRefreshSupplies?.();
				_status.yyjlRefreshTopBar?.();
				game.checkResult?.();
			},
		},

		// ===== 6 个永夜原创战技（支持篝火精炼 Lv1 -> Lv2） =====
		yyjl_skill_blade_chain: {
			charlotte: true,
			forced: true,
			trigger: { source: 'damageSource' },
			usable: 1,
			filter(event, player) {
				return isYyjlBattle() && event.card?.name === 'sha' && player.isAlive();
			},
			mod: {
				cardUsable(card, player, num) {
					if (!isYyjlBattle() || card.name !== 'sha') return;
					if (getSkillLevelInRun(_status.yyjlRun, 'yyjl_skill_blade_chain') >= 2) {
						return num + 1;
					}
				},
			},
			async content(event, trigger, player) {
				if (getSkillLevelInRun(_status.yyjlRun, 'yyjl_skill_blade_chain') >= 2) {
					await player.draw(2);
				} else {
					await player.draw();
				}
			},
		},
		yyjl_skill_arcane_flow: {
			charlotte: true,
			forced: true,
			trigger: { player: 'useCard' },
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				if (get.type(event.card) !== 'trick') return false;
				const limit = getSkillLevelInRun(_status.yyjlRun, 'yyjl_skill_arcane_flow') >= 2 ? 2 : 1;
				const usedCount = player.getHistory('useCard', evt => get.type(evt.card) === 'trick').length;
				return usedCount <= limit;
			},
			async content(event, trigger, player) {
				trigger.effectCount ++;
			},
		},
		yyjl_skill_bulwark_guard: {
			charlotte: true,
			forced: true,
			trigger: { player: 'phaseJieshuBegin' },
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				const lvl = getSkillLevelInRun(_status.yyjlRun, 'yyjl_skill_bulwark_guard');
				return player.hujia > 0 || lvl >= 2;
			},
			async content(event, trigger, player) {
				if (player.hujia > 0) {
					await player.draw(2);
				} else if (getSkillLevelInRun(_status.yyjlRun, 'yyjl_skill_bulwark_guard') >= 2) {
					await player.changeHujia(1);
				}
			},
		},
		yyjl_skill_eclipse_reap: {
			charlotte: true,
			forced: true,
			trigger: { player: 'phaseJieshuBegin' },
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				if (!player.getHistory('sourceDamage').length) return false;
				return game.players.some(p => p !== player && p.side !== player.side && p.isAlive());
			},
			async content(event, trigger, player) {
				const enemies = game.players.filter(p => p !== player && p.side !== player.side && p.isAlive());
				if (!enemies.length) return;
				const target = enemies[Math.floor(Math.random() * enemies.length)];
				const lvl = getSkillLevelInRun(_status.yyjlRun, 'yyjl_skill_eclipse_reap');
				if (lvl >= 2) {
					if (target.countCards('he') >= 3) {
						await target.chooseToDiscard(3, 'he', true);
					} else {
						await target.loseHp(1);
					}
				} else if (target.countCards('h') > 0) {
					await target.chooseToDiscard(2, 'h', true);
				}
			},
		},
		yyjl_skill_blood_siphon: {
			charlotte: true,
			forced: true,
			trigger: { source: 'dieAfter' },
			filter(event, player) {
				if (!isYyjlBattle() || !player.isAlive()) return false;
				if (!event.player || event.player === player || event.player.side === player.side) return false;
				const lvl = getSkillLevelInRun(_status.yyjlRun, 'yyjl_skill_blood_siphon');
				if (lvl < 2 && player.storage.yyjlBloodSiphonUsed) return false;
				return true;
			},
			async content(event, trigger, player) {
				player.storage.yyjlBloodSiphonUsed = true;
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
					if (
						_status.yyjlPlayerTurnCount === 1 &&
						getSkillLevelInRun(_status.yyjlRun, 'yyjl_skill_first_strike') >= 2
					) {
						return num + 2;
					}
				},
			},
			async content(event, trigger, player) {
				player.storage.yyjlFirstStrikeUsed = true;
				trigger.num += 1;
			},
		},

		// ===== 全局规则 1：常驻强化词条（Boon）与遗物引擎 =====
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
					'damageBegin2',
					'damageEnd',
					'loseAfter',
					'dying',
				],
			},
			filter() {
				return isYyjlBattle() && Boolean(_status.yyjlRun);
			},
			mod: {
				maxHandcard(player, num) {
					if (!isYyjlBattle() || player !== game.me) return;
					let bonus = getBoon('boon_hand_limit') * 2;
					if (hasRelic('yyjl_relic_void_mirror')) bonus += 2;
					return num + bonus;
				},
				cardUsable(card, player, num) {
					if (!isYyjlBattle() || player !== game.me) return;
					if (card.name === 'sha') {
						let extra = getBoon('boon_extra_sha');
						if (hasRelic('yyjl_relic_eternal_heart')) extra += 1;
						if (hasRelic('yyjl_relic_crimson_tassel') && !_status.yyjlCrimsonUsed) extra += 1;
						return num + extra;
					}
				},
				targetInRange(card, player) {
					if (!isYyjlBattle() || player !== game.me) return;
					if (get.type(card) === 'trick' && hasRelic('yyjl_relic_astral_prism')) {
						return true;
					}
				},
			},
			async content(event, trigger) {
				const me = game.me;
				const run = _status.yyjlRun;
				if (!me || !me.isAlive()) return;

				if (trigger.name === 'gameStart') {
					_status.yyjlCrimsonUsed = false;
					_status.yyjlPlayerTurnCount = 0;
					_status.yyjlFirstDmgUsed = false;
					_status.yyjlThornCrownRound = -1;
					_status.yyjlNightLanternUsedThisTurn = false;
					_status.yyjlBossCardCountThisTurn = 0;
					if (hasRelic('yyjl_relic_stariron_emblem')) {
						await me.changeHujia(1);
					}
					return;
				}

				if (trigger.name === 'phase' && trigger.triggername === 'phaseBegin' && trigger.player === me) {
					_status.yyjlPlayerTurnCount = (_status.yyjlPlayerTurnCount || 0) + 1;
					_status.yyjlNightLanternUsedThisTurn = false;
					_status.yyjlBossCardCountThisTurn = 0;

					// 从第 2 回合开始，护甲每回合自然衰减 1 点（星铁徽章可免疫自然流失）
					if (
						_status.yyjlPlayerTurnCount >= 2 &&
						me.hujia > 0 &&
						!hasRelic('yyjl_relic_stariron_emblem')
					) {
						await me.changeHujia(-1);
					}
					if (_status.yyjlPlayerTurnCount === 1 && hasRelic('yyjl_relic_iron_bracer')) {
						await me.changeHujia(2);
					}
					_status.yyjlRefreshTopBar?.();
					return;
				}

				if (trigger.name === 'phaseDraw' && trigger.player === me) {
					let extra = getBoon('boon_extra_draw');
					if (hasRelic('yyjl_relic_void_mirror')) extra += 1;
					if (_status.yyjlPlayerTurnCount === 1 && hasRelic('yyjl_relic_swift_feather')) extra += 2;
					if (_status.yyjlPlayerTurnCount === 1 && hasRelic('yyjl_relic_astral_prism')) extra += 1;
					if (extra > 0) trigger.num += extra;
					return;
				}

				if (trigger.name === 'phaseJieshu' && trigger.player === me) {
					if (hasRelic('yyjl_relic_mithril_hourglass') && me.countCards('h') <= 4) {
						game.log(me, '触发遗物', '#y【秘银沙漏】');
						await me.draw(2);
					}
					return;
				}

				if (trigger.name === 'useCard' && trigger.player === me) {
					if (trigger.card?.name === 'sha') {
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

				if (trigger.name === 'damage' && trigger.triggername === 'damageBegin2') {
					if (trigger.source === me && getBoon('boon_first_dmg') > 0 && !_status.yyjlFirstDmgUsed) {
						_status.yyjlFirstDmgUsed = true;
						trigger.num += 1;
						game.log(me, '触发强化', '#y【破军锋芒】', '伤害 +1');
					}
					return;
				}

				if (trigger.name === 'damage' && trigger.triggername === 'damageEnd') {
					if (trigger.source === me) {
						run.stats.damageDealt = (run.stats.damageDealt || 0) + Math.max(0, trigger.num || 0);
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

				// 永夜提灯：每回合限一次，己方回合内敌方失去牌或进入濒死时摸 2 牌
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
						await me.draw(2);
					}
				}
			},
		},

		// ===== 全局规则 2：纯无名杀风格精英词条引擎（重甲 / 棘甲 / 迅捷 / 骁勇） =====
		_yyjl_enemy_affix_engine: {
			ruleSkill: true,
			charlotte: true,
			forced: true,
			silent: true,
			trigger: {
				global: ['phaseBegin', 'phaseDrawBegin2', 'damageEnd'],
			},
			filter() {
				return isYyjlBattle();
			},
			mod: {
				cardUsable(card, player, num) {
					if (!isYyjlBattle() || player === game.me) return;
					if (card.name === 'sha' && (player.yyjlAffixes || []).includes('fierce')) {
						return num + 1;
					}
				},
			},
			async content(event, trigger) {
				const p = trigger.player;
				if (!p || p === game.me || !p.isAlive()) return;
				const affixes = p.yyjlAffixes || [];
				if (!affixes.length) return;

				if (trigger.name === 'phase' && trigger.triggername === 'phaseBegin') {
					if (affixes.includes('armored') && p.hujia < 3) {
						await p.changeHujia(1);
					}
					return;
				}

				if (trigger.name === 'phaseDraw') {
					if (affixes.includes('swift')) {
						trigger.num += 1;
					}
					return;
				}

				if (trigger.name === 'damage') {
					if (
						affixes.includes('thorns') &&
						trigger.card?.name === 'sha' &&
						trigger.source &&
						trigger.source !== p &&
						trigger.source.isAlive()
					) {
						game.log(p, '触发词条', '#y【棘甲】');
						if (trigger.source.countCards('he') > 0) {
							await trigger.source.chooseToDiscard('he', true);
						} else {
							await trigger.source.loseHp(1);
						}
					}
				}
			},
		},

		// ===== 3 位层底 Boss 专属机制技能（按 6~8 血尺度重平衡） =====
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
		yyjl_boss_skill_starshield: {
			charlotte: true,
			forced: true,
			trigger: { player: 'damageBegin4' },
			filter(event, player) {
				return (
					isYyjlBattle() &&
					event.num > 1 &&
					game.players.some(p => p !== player && p !== game.me && p.isAlive())
				);
			},
			async content(event, trigger, player) {
				trigger.num -= 1;
				game.log(player, '的星械护壁抵消了 1 点伤害');
			},
		},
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
					player.update();
					game.log('#p【长夜月·永夜将临】进入二阶段——永夜觉醒！');
					await player.draw(3);
					return;
				}
				_status.yyjlBossCardCountThisTurn = (_status.yyjlBossCardCountThisTurn || 0) + 1;
				if (_status.yyjlBossCardCountThisTurn % 5 === 0) {
					game.log(player, '触发', '#p【永夜终临】');
					if (player.hujia < 4) {
						await player.changeHujia(1);
					}
					await player.draw(1);
				}
			},
		},
	});

	// 翻译原创战技与 Boss 技能（动态反映 Lv1 / Lv2）
	const skillTranslates = {
		yyjl_use_supply_action: '战备道具',
		yyjl_boss_skill_daynight: '霜骸昼夜',
		yyjl_boss_skill_daynight_info: '奇数轮开始获得 1 点护甲；偶数轮你使用的首张【杀】不可闪避且伤害 +1。',
		yyjl_boss_skill_starshield: '星械护壁',
		yyjl_boss_skill_starshield_info: '当场上存在其他友方哨卫时，你受到的大于 1 的伤害 -1。',
		yyjl_boss_skill_eternalnight: '永夜终临',
		yyjl_boss_skill_eternalnight_info:
			'敌方单回合内每使用满 5 张牌，你获得 1 点护甲并摸 1 张牌；首次濒死时触发永夜觉醒进入二阶段！',
	};
	for (const sk of Object.values(YYJL_CUSTOM_SKILLS)) {
		skillTranslates[sk.id] = sk.name;
		skillTranslates[`${sk.id}_info`] = sk.descLv1;
		lib.dynamicTranslate[sk.id] = () => {
			const lvl = getSkillLevelInRun(_status.yyjlRun, sk.id);
			return lvl >= 2 ? `【Lv2】${sk.descLv2}` : sk.descLv1;
		};
	}
	Object.assign(lib.translate, skillTranslates);

	// 挂入全局规则技能池
	['_yyjl_boon_and_relic_engine', '_yyjl_enemy_affix_engine'].forEach(skillId =>
		game.addGlobalSkill(skillId)
	);
}
