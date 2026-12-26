/**
 * 永夜战法精选数据库（145 项精选本体持续 Buff 战法 + 23 项单阶战法 Ⅱ 阶升阶版 + 永夜原创战法）
 *
 * 筛选原则（已定稿）：
 * - 排除虎符类、一次性直接给牌类、改体力上限/一次性护甲类、雷鸣、稳定体质、稳定进攻（共 24 项）
 * - 保留稳定后勤、稳定承载、稳定士气，解除东风与巧器的禁用限制
 * - 修复药理重名与布阵/愈战愈勇/战斗学习/远谋逆序编号，统一建立 family / tier / upgradeTo 升阶链
 * - 本体卡图复用 image/zhanfa/zf_*.png，永夜原创战法卡图置于 extension/永夜之境/image/zhanfa/，命名空间与本体完全隔离（yyzf_*）
 * - 支持 yyjlBan: true 标签：带有该标签的战法将在《永夜将临》模式中失效
 */

export const EXCLUDED_VANILLA_ZHANFA_IDS = [
	// 虎符类
	'zf_xicongtianjiang',
	'zf_xicongtianjiang2',
	'zf_chijiuzhan',
	'zf_chijiuzhan3',
	'zf_chijiuzhan4',
	// 一次性给牌类
	'zf_tianjiangjinnang',
	'zf_tianjianghengcai',
	'zf_tianjiangzhuangbei',
	'zf_tianjiangkapai',
	// 改体力上限与一次性护甲类
	'zf_tipo',
	'zf_tipo2',
	'zf_tipo3',
	'zf_zengshou',
	'zf_zengshou2',
	'zf_xuezhan',
	'zf_xuezhan2',
	'zf_xuezhan3',
	'zf_shiqiboduo',
	'zf_tiebushan',
	'zf_tiebushan2',
	'zf_tiebushan3',
	'zf_wendingtizhi',
	// 其他排除
	'zf_wendingjingong',
	'zf_leiming',
];

/**
 * 创建内置永夜战法字典
 * @param {{ lib: any, game: any, ui?: any, get: any, ai?: any, _status: any }} ctx
 */
export function createYyZhanfaData({ lib, game, get, _status }) {
	const getEnemiesOf = (player, filter = () => true) => {
		if (typeof player?.getEnemies === 'function') {
			return player.getEnemies(filter, false);
		}
		if (typeof game?.filterPlayer === 'function') {
			return game.filterPlayer(
				target => target !== player && target.side !== player.side && filter(target)
			);
		}
		return [];
	};

	const isEnemyOf = (a, b) => {
		if (!a || !b || a === b) return false;
		if (typeof a.isEnemiesOf === 'function') return a.isEnemiesOf(b, false);
		return a.side !== b.side;
	};

	const isFriendOf = (a, b) => {
		if (!a || !b) return false;
		if (a === b) return true;
		if (typeof a.isFriendsOf === 'function') return a.isFriendsOf(b, false);
		return a.side === b.side;
	};

	return {
		// ===== 1. 东风（解除原 filterBan，新增 Ⅱ 阶） =====
		yyzf_dongfeng: {
			rarity: 'common',
			translate: '东风Ⅰ',
			info: '当你造成属性伤害后，本轮你造成的属性伤害+1',
			family: 'dongfeng',
			tags: ['element', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_dongfeng2',
			card: { image: 'image/zhanfa/zf_dongfeng.png', ai: { basic: { value: 7.2 } } },
			skill: {
				trigger: { source: 'damageSource' },
				filter(event) {
					return event.hasNature();
				},
				async content(event, trigger, player) {
					player.addTempSkill(`${event.name}_damage`, 'roundStart');
					player.addMark(`${event.name}_damage`, 1, false);
				},
				subSkill: {
					damage: {
						inherit: 'yyzf_tpl_anyDamage',
						filter(event) {
							return event.hasNature();
						},
						num(event, trigger, player) {
							return player.countMark(event.name);
						},
						onremove: true,
						markimage: 'image/zhanfa/zf_dongfeng.png',
						intro: { content: '造成的属性伤害+#' },
					},
				},
			},
		},
		yyzf_dongfeng2: {
			rarity: 'epic',
			translate: '东风Ⅱ',
			info: '你每回合首张属性伤害牌伤害+1；当你造成属性伤害后，本轮你造成的属性伤害+1',
			family: 'dongfeng',
			tags: ['element', 'burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_dongfeng.png', ai: { basic: { value: 8.6 } } },
			skill: {
				trigger: { source: 'damageSource', player: 'useCard' },
				filter(event, player, name) {
					if (name === 'useCard') {
						return (
							get.is.damageCard(event.card) &&
							Boolean(event.card?.nature || event.card?.name === 'huogong') &&
							player
								.getHistory(
									'useCard',
									evt =>
										get.is.damageCard(evt.card) &&
										Boolean(evt.card?.nature || evt.card?.name === 'huogong')
								)
								.indexOf(event) === 0
						);
					}
					return event.hasNature();
				},
				async content(event, trigger, player) {
					if (event.triggername === 'useCard') {
						trigger.baseDamage = (trigger.baseDamage || 1) + 1;
						game.log(trigger.card, '基础伤害+1');
						return;
					}
					player.addTempSkill(`${event.name}_damage`, 'roundStart');
					player.addMark(`${event.name}_damage`, 1, false);
				},
				subSkill: {
					damage: {
						inherit: 'yyzf_tpl_anyDamage',
						filter(event) {
							return event.hasNature();
						},
						num(event, trigger, player) {
							return player.countMark(event.name);
						},
						onremove: true,
						markimage: 'image/zhanfa/zf_dongfeng.png',
						intro: { content: '造成的属性伤害+#' },
					},
				},
			},
		},

		// ===== 2. 巧器（解除原 filterBan，新增 Ⅱ 阶） =====
		yyzf_qiaoqi: {
			rarity: 'common',
			translate: '巧器Ⅰ',
			info: '你每回合使用的第一张普通锦囊牌额外结算一次',
			family: 'qiaoqi',
			tags: ['arcane'],
			tier: 1,
			upgradeTo: 'yyzf_qiaoqi2',
			card: { image: 'image/zhanfa/zf_qiaoqi.png', ai: { basic: { value: 7.5 } } },
			skill: {
				inherit: 'yyzf_tpl_extraEff',
				filter(event, player) {
					return (
						get.type(event.card) === 'trick' &&
						player.getHistory('useCard', evt => get.type(evt.card) === 'trick').indexOf(event) === 0
					);
				},
			},
		},
		yyzf_qiaoqi2: {
			rarity: 'rare',
			translate: '巧器Ⅱ',
			info: '你每回合使用的前两张普通锦囊牌额外结算一次',
			family: 'qiaoqi',
			tags: ['arcane'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_qiaoqi.png', ai: { basic: { value: 8.8 } } },
			skill: {
				inherit: 'yyzf_tpl_extraEff',
				filter(event, player) {
					if (get.type(event.card) !== 'trick') return false;
					const idx = player.getHistory('useCard', evt => get.type(evt.card) === 'trick').indexOf(event);
					return idx >= 0 && idx < 2;
				},
			},
		},

		// ===== 3. 山河图三项：勤勉 / 天人合一 / 全力 =====
		yyzf_qinmian: {
			rarity: 'rare',
			translate: '勤勉',
			info: '跳过你的判定阶段',
			family: 'qinmian',
			tags: ['bulwark', 'scheme'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_qinmian.png', ai: { basic: { value: 6.1 } } },
			skill: {
				trigger: { player: 'phaseJudgeBefore' },
				async content(event, trigger, player) {
					game.log(player, '跳过了判定阶段');
					trigger.cancel();
				},
			},
		},
		yyzf_tianrenheyi: {
			yyjlBan: true,
			rarity: 'epic',
			translate: '天人合一',
			info: '若你使用的牌与你判定区的某张牌花色相同，此牌造成的伤害+1',
			family: 'tianrenheyi',
			tags: ['arcane', 'burst'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_tianrenheyi.png', ai: { basic: { value: 5.7 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event, player) {
					return (
						player.hasCard(card => get.suit(card) === get.suit(event.card), 'j') &&
						get.is.damageCard(event.card)
					);
				},
			},
		},
		yyzf_quanli: {
			rarity: 'rare',
			translate: '全力',
			info: '你每回合使用的前X张普通锦囊牌额外结算一次（X为你有牌的区域数）',
			family: 'quanli',
			tags: ['arcane', 'tactics'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_quanli.png', ai: { basic: { value: 6.6 } } },
			skill: {
				inherit: 'yyzf_tpl_extraEff',
				filter(event, player) {
					if (get.type(event.card) !== 'trick') return false;
					const index = player.getHistory('useCard', evt => get.type(evt.card) === 'trick').indexOf(event);
					const num = ['h', 'e', 'j'].filter(pos => player.countCards(pos) > 0).length;
					return index >= 0 && index < num;
				},
			},
		},

		// ===== 4. 拔刀术 Ⅰ → Ⅱ =====
		yyzf_badaoshu: {
			yyjlBan: true,
			rarity: 'epic',
			translate: '拔刀术Ⅰ',
			info: '若上一轮你未造成任何伤害，则你本轮造成的所有伤害+1',
			family: 'badaoshu',
			tags: ['burst'],
			tier: 1,
			upgradeTo: 'yyzf_badaoshu2',
			card: { image: 'image/zhanfa/zf_badaoshu.png', ai: { basic: { value: 5.8 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDamage',
				filter(event, player) {
					if (game.roundNumber < 2) return false;
					return !player.getRoundHistory('sourceDamage', evt => evt.num > 0, 1).length;
				},
			},
		},
		yyzf_badaoshu2: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '拔刀术Ⅱ',
			info: '若上一轮造成的伤害小于3，则你本轮造成的所有伤害+1',
			family: 'badaoshu',
			tags: ['burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_badaoshu.png', ai: { basic: { value: 8.2 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDamage',
				filter(event, player) {
					if (game.roundNumber < 2) return false;
					return (
						player
							.getRoundHistory('sourceDamage', evt => evt.num > 0, 1)
							.reduce((sum, evt) => sum + evt.num, 0) < 3
					);
				},
			},
		},

		// ===== 5. 搬运 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_banyun: {
			rarity: 'rare',
			translate: '搬运Ⅰ',
			info: '你的回合开始时，从随机敌方手牌区获得1张牌',
			family: 'banyun',
			tags: ['scheme', 'tactics'],
			tier: 1,
			upgradeTo: 'yyzf_banyun2',
			card: { image: 'image/zhanfa/zf_banyun.png', ai: { basic: { value: 6 } } },
			skill: {
				trigger: { player: 'phaseBegin' },
				num: 1,
				filter(event, player) {
					return getEnemiesOf(player, target => target.countGainableCards(player, 'h') > 0).length > 0;
				},
				async content(event, trigger, player) {
					const num = get.info(event.name).num || 1;
					for (let i = 0; i < num; i++) {
						const enemies = getEnemiesOf(player, t => t.countGainableCards(player, 'h') > 0);
						if (!enemies.length) break;
						const target = enemies.randomGet();
						const card = target.getGainableCards(player, 'h').randomGet();
						if (card) {
							await player.gain(card, target, 'giveAuto', 'bySelf');
						}
					}
				},
			},
		},
		yyzf_banyun2: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '搬运Ⅱ',
			info: '你的回合开始时，从随机敌方手牌区获得2张牌',
			family: 'banyun',
			tags: ['scheme', 'tactics'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_banyun.png', ai: { basic: { value: 8.4 } } },
			skill: {
				inherit: 'yyzf_banyun',
				num: 2,
			},
		},

		// ===== 6. 博闻 Ⅰ → Ⅱ → Ⅲ =====
		yyzf_bowen: {
			rarity: 'epic',
			translate: '博闻Ⅰ',
			info: '你的回合开始时，从牌堆中获得一张随机锦囊牌',
			family: 'bowen',
			tags: ['arcane', 'tactics'],
			tier: 1,
			upgradeTo: 'yyzf_bowen2',
			card: { image: 'image/zhanfa/zf_bowen.png', ai: { basic: { value: 7 } } },
			skill: {
				inherit: 'yyzf_tpl_anyGain',
				cardFilter: { type2: 'trick' },
				num: 1,
			},
		},
		yyzf_bowen2: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '博闻Ⅱ',
			info: '你的回合开始时，从牌堆中获得两张随机锦囊牌',
			family: 'bowen',
			tier: 2,
			upgradeTo: 'yyzf_bowen3',
			card: { image: 'image/zhanfa/zf_bowen.png', ai: { basic: { value: 8 } } },
			skill: {
				inherit: 'yyzf_bowen',
				num: 2,
			},
		},
		yyzf_bowen3: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '博闻Ⅲ',
			info: '你的回合开始时，从牌堆中获得三张随机锦囊牌',
			family: 'bowen',
			tier: 3,
			card: { image: 'image/zhanfa/zf_bowen.png', ai: { basic: { value: 10 } } },
			skill: {
				inherit: 'yyzf_bowen',
				num: 3,
			},
		},

		// ===== 7. 搏命 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_boming: {
			yyjlBan: true,
			rarity: 'common',
			translate: '搏命Ⅰ',
			info: '手牌上限-2，出杀次数+1',
			family: 'boming',
			tags: ['blade', 'blood'],
			tier: 1,
			upgradeTo: 'yyzf_boming2',
			card: { image: 'image/zhanfa/zf_boming.png', ai: { basic: { value: 4 } } },
			skill: {
				mod: {
					cardUsable(card, player, num) {
						if (card.name === 'sha') return num + 1;
					},
					maxHandcard(player, num) {
						return num - 2;
					},
				},
			},
		},
		yyzf_boming2: {
			yyjlBan: true,
			rarity: 'rare',
			translate: '搏命Ⅱ',
			info: '手牌上限-1，出杀次数+1',
			family: 'boming',
			tags: ['blade', 'blood'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_boming.png', ai: { basic: { value: 5.8 } } },
			skill: {
				mod: {
					cardUsable(card, player, num) {
						if (card.name === 'sha') return num + 1;
					},
					maxHandcard(player, num) {
						return num - 1;
					},
				},
			},
		},

		// ===== 8. 布阵 Ⅰ → Ⅱ → Ⅲ（修复本体逆序编号） =====
		yyzf_buzhen: {
			rarity: 'common',
			translate: '布阵Ⅰ',
			info: '从第7轮开始，你的摸牌数+1',
			family: 'buzhen',
			tags: ['tactics'],
			tier: 1,
			upgradeTo: 'yyzf_buzhen2',
			card: { image: 'image/zhanfa/zf_buzhen.png', ai: { basic: { value: 4 } } },
			skill: {
				inherit: 'yyzf_tpl_phaseDraw',
				filter(event) {
					return !event.numFixed && game.roundNumber >= 7;
				},
			},
		},
		yyzf_buzhen2: {
			rarity: 'rare',
			translate: '布阵Ⅱ',
			info: '从第5轮开始，你的摸牌数+1',
			family: 'buzhen',
			tags: ['tactics'],
			tier: 2,
			upgradeTo: 'yyzf_buzhen3',
			card: { image: 'image/zhanfa/zf_buzhen.png', ai: { basic: { value: 4.8 } } },
			skill: {
				inherit: 'yyzf_tpl_phaseDraw',
				filter(event) {
					return !event.numFixed && game.roundNumber >= 5;
				},
			},
		},
		yyzf_buzhen3: {
			rarity: 'epic',
			translate: '布阵Ⅲ',
			info: '从第3轮开始，你的摸牌数+1',
			family: 'buzhen',
			tags: ['tactics'],
			tier: 3,
			card: { image: 'image/zhanfa/zf_buzhen.png', ai: { basic: { value: 5.8 } } },
			skill: {
				inherit: 'yyzf_tpl_phaseDraw',
				filter(event) {
					return !event.numFixed && game.roundNumber >= 3;
				},
			},
		},

		// ===== 9. 藏桃户 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_cangtaohu: {
			rarity: 'common',
			translate: '藏桃户Ⅰ',
			info: '【桃】不计入手牌上限',
			family: 'cangtaohu',
			tags: ['vitality', 'tactics'],
			tier: 1,
			upgradeTo: 'yyzf_cangtaohu2',
			card: { image: 'image/zhanfa/zf_cangtaohu.png', ai: { basic: { value: 5.3 } } },
			skill: {
				mod: {
					ignoredHandcard(card) {
						if (get.name(card) === 'tao') return true;
					},
					cardDiscardable(card, player, name) {
						if (name === 'phaseDiscard' && get.name(card) === 'tao') return false;
					},
				},
			},
		},
		yyzf_cangtaohu2: {
			rarity: 'rare',
			translate: '藏桃户Ⅱ',
			info: '【桃】和【酒】不计入手牌上限',
			family: 'cangtaohu',
			tags: ['vitality', 'tactics'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_cangtaohu.png', ai: { basic: { value: 6.4 } } },
			skill: {
				mod: {
					ignoredHandcard(card) {
						const nm = get.name(card);
						if (nm === 'tao' || nm === 'jiu') return true;
					},
					cardDiscardable(card, player, name) {
						const nm = get.name(card);
						if (name === 'phaseDiscard' && (nm === 'tao' || nm === 'jiu')) return false;
					},
				},
			},
		},

		// ===== 10. 草船借箭 =====
		yyzf_caochuanjiejian: {
			rarity: 'common',
			translate: '草船借箭',
			info: '【无懈可击】获得抵消的锦囊牌',
			family: 'caochuanjiejian',
			tags: ['arcane', 'scheme'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_caochuanjiejian.png', ai: { basic: { value: 4.9 } } },
			skill: {
				trigger: {
					global: ['eventNeutralized'],
					player: ['wuxieAfter'],
				},
				filter(event, player) {
					if (event.name === 'wuxie') {
						const trigger = event.getParent(2)._trigger;
						return (
							trigger.name === 'phaseJudge' &&
							trigger.cancelled &&
							trigger.card[trigger.card.cardSymbol].cards.someInD()
						);
					}
					const evt = event._neutralize_event;
					if (evt.name !== 'wuxie' || evt.player !== player) return false;
					return event.cards?.someInD();
				},
				async content(event, trigger, player) {
					if (trigger.name === 'wuxie') {
						const evt = trigger.getParent(2)._trigger;
						await player.gain(evt.card[evt.card.cardSymbol].cards.filterInD(), 'gain2');
						return;
					}
					await player.gain(trigger.cards.filterInD(), 'gain2');
				},
			},
		},

		// ===== 11. 策定天下 Ⅰ → Ⅱ =====
		yyzf_cedingtianxia: {
			rarity: 'common',
			translate: '策定天下Ⅰ',
			info: '出牌阶段限一次，当你使用锦囊牌造成伤害后，摸一张牌',
			family: 'cedingtianxia',
			tags: ['arcane', 'tactics'],
			tier: 1,
			upgradeTo: 'yyzf_cedingtianxia2',
			card: { image: 'image/zhanfa/zf_cedingtianxia.png', ai: { basic: { value: 5.6 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDraw',
				filter(event, player) {
					return event.card && get.type2(event.card) === 'trick' && player.isPhaseUsing();
				},
				usable: 1,
			},
		},
		yyzf_cedingtianxia2: {
			rarity: 'rare',
			translate: '策定天下Ⅱ',
			info: '出牌阶段限一次，当你使用锦囊牌造成伤害后，摸两张牌',
			family: 'cedingtianxia',
			tags: ['arcane', 'tactics'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_cedingtianxia.png', ai: { basic: { value: 7.2 } } },
			skill: {
				inherit: 'yyzf_cedingtianxia',
				num: 2,
			},
		},

		// ===== 12. 趁其不备 Ⅰ → Ⅱ =====
		yyzf_chenqibubei: {
			rarity: 'epic',
			translate: '趁其不备Ⅰ',
			info: '你使用【过河拆桥】时，至多弃置目标两张牌',
			family: 'chenqibubei',
			tags: ['scheme', 'arcane'],
			tier: 1,
			upgradeTo: 'yyzf_chenqibubei2',
			card: { image: 'image/zhanfa/zf_chenqibubei.png', ai: { basic: { value: 5.5 } } },
			skill: {
				trigger: { player: 'discardPlayerCardBegin' },
				filter(event) {
					return event.getParent()?.name === 'guohe';
				},
				num: 2,
				async content(event, trigger) {
					const num = get.info(event.name).num;
					const range = get.select(trigger.selectButton);
					if (range[1] < num && range[1] > 0) {
						range[1] = num;
						trigger.selectButton = range;
					}
				},
			},
		},
		yyzf_chenqibubei2: {
			rarity: 'legend',
			translate: '趁其不备Ⅱ',
			info: '你使用【过河拆桥】时，至多弃置目标三张牌',
			family: 'chenqibubei',
			tags: ['scheme', 'arcane'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_chenqibubei.png', ai: { basic: { value: 7.5 } } },
			skill: {
				inherit: 'yyzf_chenqibubei',
				num: 3,
			},
		},

		// ===== 13. 淬血 Ⅰ → Ⅱ =====
		yyzf_cuixue: {
			rarity: 'rare',
			translate: '淬血Ⅰ',
			info: '你每轮【杀】首次造成伤害后摸一张牌',
			family: 'cuixue',
			tags: ['blade', 'tactics'],
			tier: 1,
			upgradeTo: 'yyzf_cuixue2',
			card: { image: 'image/zhanfa/zf_cuixue.png', ai: { basic: { value: 6.1 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDraw',
				filter(event, player) {
					return player.getRoundHistory('sourceDamage', evt => evt.card?.name === 'sha').indexOf(event) === 0;
				},
			},
		},
		yyzf_cuixue2: {
			rarity: 'epic',
			translate: '淬血Ⅱ',
			info: '你每轮【杀】首次造成伤害后摸两张牌',
			family: 'cuixue',
			tags: ['blade', 'tactics'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_cuixue.png', ai: { basic: { value: 7.6 } } },
			skill: {
				inherit: 'yyzf_cuixue',
				num: 2,
			},
		},

		// ===== 14. 胆量剥夺 =====
		yyzf_danliangboduo: {
			rarity: 'epic',
			translate: '胆量剥夺',
			info: '敌方的出杀次数-1，最低为1',
			family: 'danliangboduo',
			tags: ['scheme', 'bulwark'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_danliangboduo.png', ai: { basic: { value: 6.7 } } },
			skill: {
				global: 'yyzf_danliangboduo_global',
				subSkill: {
					global: {
						charlotte: true,
						mod: {
							cardUsable(card, player, num) {
								if (card.name === 'sha') {
									const count = getEnemiesOf(player, target =>
										target.hasSkill('yyzf_danliangboduo', null, null, false)
									).length;
									if (count) {
										return Math.max(1, num - count);
									}
								}
							},
						},
					},
				},
			},
		},

		// ===== 15. 当头一棒 Ⅰ → Ⅱ =====
		yyzf_dangtouyibang: {
			rarity: 'epic',
			translate: '当头一棒Ⅰ',
			info: '每轮，你的首张【杀】伤害+1',
			family: 'dangtouyibang',
			tags: ['blade', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_dangtouyibang2',
			card: { image: 'image/zhanfa/zf_dangtouyibang.png', ai: { basic: { value: 7.5 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event, player) {
					return player.getRoundHistory('useCard', evt => evt.card.name === 'sha').indexOf(event) === 0;
				},
			},
		},
		yyzf_dangtouyibang2: {
			rarity: 'legend',
			translate: '当头一棒Ⅱ',
			info: '每轮，你的首张【杀】伤害+2',
			family: 'dangtouyibang',
			tags: ['blade', 'burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_dangtouyibang.png', ai: { basic: { value: 8.5 } } },
			skill: {
				inherit: 'yyzf_dangtouyibang',
				num: 2,
			},
		},

		// ===== 16. 赌术 Ⅰ → Ⅱ =====
		yyzf_dushu: {
			rarity: 'common',
			translate: '赌术Ⅰ',
			info: '你的拼点牌点数+3（最大为K）',
			family: 'dushu',
			tags: ['scheme'],
			tier: 1,
			upgradeTo: 'yyzf_dushu2',
			card: { image: 'image/zhanfa/zf_dushu.png', ai: { basic: { value: 4.5 } } },
			skill: {
				trigger: { player: 'compare', target: 'compare' },
				filter(event, player) {
					if (event.player === player) return !event.iwhile;
					return true;
				},
				num: 3,
				async content(event, trigger, player) {
					const { num } = get.info(event.name);
					if (player === trigger.player) {
						trigger.num1 = Math.min(13, trigger.num1 + num);
					} else {
						trigger.num2 = Math.min(13, trigger.num2 + num);
					}
					game.log(player, `的拼点牌点数+${num}`);
				},
			},
		},
		yyzf_dushu2: {
			rarity: 'rare',
			translate: '赌术Ⅱ',
			info: '你的拼点牌点数+6（最大为K）',
			family: 'dushu',
			tags: ['scheme'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_dushu2.png', ai: { basic: { value: 4.8 } } },
			skill: {
				inherit: 'yyzf_dushu',
				num: 6,
			},
		},

		// ===== 17. 断粮草 =====
		yyzf_duanliangcao2: {
			rarity: 'epic',
			translate: '断粮草',
			info: '敌方摸牌数-1，最低为2',
			family: 'duanliangcao',
			tags: ['scheme'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_duanliangcao2.png', ai: { basic: { value: 6.2 } } },
			skill: {
				global: 'yyzf_duanliangcao2_global',
				subSkill: {
					global: {
						silent: true,
						trigger: { player: 'phaseDrawBegin2' },
						filter(event) {
							return !event.numFixed;
						},
						async content(event, trigger, player) {
							const num = getEnemiesOf(player, target =>
								target.hasSkill('yyzf_duanliangcao2', null, null, false)
							).length;
							if (num > 0) {
								trigger.num = Math.max(2, trigger.num - num);
							}
						},
					},
				},
			},
		},

		// ===== 18. 多多益善 Ⅰ → Ⅱ → Ⅲ =====
		yyzf_duoduoyishan: {
			rarity: 'common',
			translate: '多多益善Ⅰ',
			info: '每回合你第5次摸牌后，你摸一张牌',
			family: 'duoduoyishan',
			tags: ['tactics'],
			tier: 1,
			upgradeTo: 'yyzf_duoduoyishan2',
			card: { image: 'image/zhanfa/zf_duoduoyishan.png', ai: { basic: { value: 5.8 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDraw',
				trigger: { player: 'drawEnd' },
				filter(event, player) {
					return (
						player
							.getHistory('gain', evt => evt.getParent()?.name === 'draw')
							.map(evt => evt.getParent())
							.indexOf(event) === 4
					);
				},
			},
		},
		yyzf_duoduoyishan2: {
			rarity: 'rare',
			translate: '多多益善Ⅱ',
			info: '每回合你第3次摸牌后，你摸一张牌',
			family: 'duoduoyishan',
			tags: ['tactics'],
			tier: 2,
			upgradeTo: 'yyzf_duoduoyishan3',
			card: { image: 'image/zhanfa/zf_duoduoyishan.png', ai: { basic: { value: 6.7 } } },
			skill: {
				inherit: 'yyzf_duoduoyishan',
				filter(event, player) {
					return (
						player
							.getHistory('gain', evt => evt.getParent()?.name === 'draw')
							.map(evt => evt.getParent())
							.indexOf(event) === 2
					);
				},
			},
		},
		yyzf_duoduoyishan3: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '多多益善Ⅲ',
			info: '每回合你第3次摸牌后，你摸两张牌',
			family: 'duoduoyishan',
			tags: ['tactics'],
			tier: 3,
			card: { image: 'image/zhanfa/zf_duoduoyishan.png', ai: { basic: { value: 7.4 } } },
			skill: {
				inherit: 'yyzf_duoduoyishan2',
				num: 2,
			},
		},

		// ===== 19. 二连击 → 三连击 =====
		yyzf_erlianji: {
			rarity: 'rare',
			translate: '二连击',
			info: '你的出牌阶段，你的出杀次数+1',
			family: 'lianji',
			tags: ['blade'],
			tier: 1,
			upgradeTo: 'yyzf_sanlianji',
			card: { image: 'image/zhanfa/zf_erlianji.png', ai: { basic: { value: 7 } } },
			skill: {
				inherit: 'yyzf_tpl_cardUsable',
				cardFilter: 'sha',
			},
		},
		yyzf_sanlianji: {
			rarity: 'legend',
			translate: '三连击',
			info: '你的出牌阶段，你的出杀次数+2',
			family: 'lianji',
			tags: ['blade'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_erlianji.png', ai: { basic: { value: 8.6 } } },
			skill: {
				inherit: 'yyzf_erlianji',
				modNum: 2,
			},
		},

		// ===== 20. 二生三 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_ershengsan: {
			yyjlBan: true,
			rarity: 'common',
			translate: '二生三Ⅰ',
			info: '【无中生有】额外摸1张牌',
			family: 'ershengsan',
			tags: ['arcane', 'tactics'],
			tier: 1,
			upgradeTo: 'yyzf_ershengsan2',
			card: { image: 'image/zhanfa/zf_ershengsan.png', ai: { basic: { value: 5.2 } } },
			skill: {
				trigger: { player: 'drawBegin' },
				num: 1,
				filter(event) {
					return event.getParent()?.name === 'wuzhong';
				},
				async content(event, trigger) {
					trigger.num += get.info(event.name).num || 1;
				},
			},
		},
		yyzf_ershengsan2: {
			yyjlBan: true,
			rarity: 'rare',
			translate: '二生三Ⅱ',
			info: '【无中生有】额外摸2张牌',
			family: 'ershengsan',
			tags: ['arcane', 'tactics'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_ershengsan.png', ai: { basic: { value: 6.8 } } },
			skill: {
				inherit: 'yyzf_ershengsan',
				num: 2,
			},
		},

		// ===== 21. 反刺 =====
		yyzf_fanci: {
			rarity: 'legend',
			translate: '反刺',
			info: '每回合首次受到伤害后对所有敌方造成1点伤害',
			family: 'fanci',
			tags: ['bulwark', 'burst'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_fanci.png', ai: { basic: { value: 8.7 } } },
			skill: {
				inherit: 'yyzf_tpl_directDamage',
				filter(event, player) {
					return (
						player.getHistory('damage', evt => evt.num > 0).indexOf(event) === 0 &&
						getEnemiesOf(player).length > 0
					);
				},
				select: 'all',
			},
		},

		// ===== 22. 奋进 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_fenjin: {
			yyjlBan: true,
			rarity: 'common',
			translate: '奋进Ⅰ',
			info: '当体力大于2点，回合开始时失去1点体力并摸两张牌',
			family: 'fenjin',
			tags: ['blood', 'tactics'],
			tier: 1,
			upgradeTo: 'yyzf_fenjin2',
			card: { image: 'image/zhanfa/zf_fenjin.png', ai: { basic: { value: 4.2 } } },
			skill: {
				trigger: { player: 'phaseBegin' },
				drawNum: 2,
				filter(event, player) {
					return player.getHp() > 2;
				},
				async content(event, trigger, player) {
					await player.loseHp();
					await player.draw(get.info(event.name).drawNum || 2);
				},
			},
		},
		yyzf_fenjin2: {
			yyjlBan: true,
			rarity: 'rare',
			translate: '奋进Ⅱ',
			info: '当体力大于2点，回合开始时失去1点体力并摸三张牌',
			family: 'fenjin',
			tags: ['blood', 'tactics'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_fenjin.png', ai: { basic: { value: 6 } } },
			skill: {
				inherit: 'yyzf_fenjin',
				drawNum: 3,
			},
		},

		// ===== 23. 丰收年 =====
		yyzf_fengshounian: {
			//yyjlBan: true,
			rarity: 'rare',
			translate: '丰收年',
			info: '你使用的【五谷丰登】仅友方角色可以获得牌',
			family: 'fengshounian',
			tags: ['arcane', 'tactics'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_fengshounian.png', ai: { basic: { value: 5.1 } } },
			skill: {
				trigger: { player: 'useCard' },
				filter(event) {
					return event.card.name === 'wugu';
				},
				async content(event, trigger, player) {
					const targets = getEnemiesOf(player, target => trigger.targets.includes(target));
					trigger.excluded.addArray(targets);
				},
			},
		},

		// ===== 24. 拂衣去系列（正常模式各独立系列；永夜将临模式统一 family: 'fuyiqu'，单局至多持有 1 项且新领替换旧项） =====
		yyzf_fuyiqusha: {
			rarity: 'rare',
			translate: '拂衣去·杀',
			info: '你的回合开始时，你获得一张【杀】',
			family: 'fuyiqusha',
			yyjlFamily: 'fuyiqu',
			tags: ['blade'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_fuyiqusha.png', ai: { basic: { value: 5.9 } } },
			skill: { inherit: 'yyzf_tpl_anyGain', cardFilter: 'sha' },
		},
		yyzf_fuyiquhuo: {
			rarity: 'rare',
			translate: '拂衣去·火',
			info: '你的回合开始时，你获得一张【火攻】',
			family: 'fuyiquhuo',
			yyjlFamily: 'fuyiqu',
			tags: ['element', 'arcane'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_fuyiqusha.png', ai: { basic: { value: 5 } } },
			skill: { inherit: 'yyzf_tpl_anyGain', cardFilter: 'huogong' },
		},
		yyzf_fuyiqushan: {
			rarity: 'rare',
			translate: '拂衣去·闪',
			info: '你的回合开始时，你获得一张【闪】',
			family: 'fuyiqushan',
			yyjlFamily: 'fuyiqu',
			tags: ['bulwark'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_fuyiqusha.png', ai: { basic: { value: 6.2 } } },
			skill: { inherit: 'yyzf_tpl_anyGain', cardFilter: 'shan' },
		},
		yyzf_fuyiqutao: {
			rarity: 'epic',
			translate: '拂衣去·桃',
			info: '你的回合开始时，你获得一张【桃】',
			family: 'fuyiqutao',
			yyjlFamily: 'fuyiqu',
			tags: ['vitality'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_fuyiqusha.png', ai: { basic: { value: 9 } } },
			skill: { inherit: 'yyzf_tpl_anyGain', cardFilter: 'tao' },
		},
		yyzf_fuyiquchai: {
			rarity: 'epic',
			translate: '拂衣去·拆',
			info: '你的回合开始时，你获得一张【过河拆桥】',
			family: 'fuyiquchai',
			yyjlFamily: 'fuyiqu',
			tags: ['scheme'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_fuyiqusha.png', ai: { basic: { value: 8.1 } } },
			skill: { inherit: 'yyzf_tpl_anyGain', cardFilter: 'guohe' },
		},
		yyzf_fuyiqujue: {
			rarity: 'epic',
			translate: '拂衣去·决',
			info: '你的回合开始时，你获得一张【决斗】',
			family: 'fuyiqujue',
			yyjlFamily: 'fuyiqu',
			tags: ['arcane', 'burst'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_fuyiqusha.png', ai: { basic: { value: 8 } } },
			skill: { inherit: 'yyzf_tpl_anyGain', cardFilter: 'juedou' },
		},
		yyzf_fuyiqusuo: {
			rarity: 'epic',
			translate: '拂衣去·锁',
			info: '你的回合开始时，你获得一张【铁索连环】',
			family: 'fuyiqusuo',
			yyjlFamily: 'fuyiqu',
			tags: ['element', 'arcane'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_fuyiqusha.png', ai: { basic: { value: 7.8 } } },
			skill: { inherit: 'yyzf_tpl_anyGain', cardFilter: 'tiesuo' },
		},
		yyzf_fuyiqushun: {
			rarity: 'legend',
			translate: '拂衣去·顺',
			info: '你的回合开始时，你获得一张【顺手牵羊】',
			family: 'fuyiqushun',
			yyjlFamily: 'fuyiqu',
			tags: ['scheme'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_fuyiqusha.png', ai: { basic: { value: 9.2 } } },
			skill: { inherit: 'yyzf_tpl_anyGain', cardFilter: 'shunshou' },
		},

		// ===== 25. 隔山打牛 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_geshandaniu: {
			yyjlBan: true,
			rarity: 'common',
			translate: '隔山打牛Ⅰ',
			info: '你对其他人造成伤害时，无视其护甲',
			family: 'geshandaniu',
			tier: 1,
			upgradeTo: 'yyzf_geshandaniu2',
			card: { image: 'image/zhanfa/zf_geshandaniu.png', ai: { basic: { value: 6.3 } } },
			skill: {
				trigger: { source: 'damageBegin' },
				filter(event, player) {
					return event.player !== player;
				},
				async content(event, trigger) {
					trigger.set('nohujia', true);
				},
			},
		},
		yyzf_geshandaniu2: {
			yyjlBan: true,
			rarity: 'epic',
			translate: '隔山打牛Ⅱ',
			info: '你对其他人造成伤害时无视其护甲；若目标拥有护甲，此伤害+1',
			family: 'geshandaniu',
			tier: 2,
			card: { image: 'image/zhanfa/zf_geshandaniu.png', ai: { basic: { value: 8 } } },
			skill: {
				trigger: { source: 'damageBegin' },
				filter(event, player) {
					return event.player !== player;
				},
				async content(event, trigger) {
					trigger.set('nohujia', true);
					if ((trigger.player?.hujia || 0) > 0) {
						trigger.num += 1;
					}
				},
			},
		},

		// ===== 26. 关刀之脊 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_guandaozhiji: {
			yyjlBan: true,
			rarity: 'common',
			translate: '关刀之脊Ⅰ',
			info: '方片【杀】无距离限制',
			family: 'guandaozhiji',
			tags: ['blade'],
			tier: 1,
			upgradeTo: 'yyzf_guandaozhiji2',
			card: { image: 'image/zhanfa/zf_guandaozhiji.png', ai: { basic: { value: 4.5 } } },
			skill: {
				mod: {
					targetInRange(card) {
						if (get.suit(card) === 'diamond' && get.name(card) === 'sha') return true;
					},
				},
			},
		},
		yyzf_guandaozhiji2: {
			yyjlBan: true,
			rarity: 'rare',
			translate: '关刀之脊Ⅱ',
			info: '红色【杀】无距离限制',
			family: 'guandaozhiji',
			tags: ['blade'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_guandaozhiji.png', ai: { basic: { value: 6.2 } } },
			skill: {
				mod: {
					targetInRange(card) {
						if (get.color(card) === 'red' && get.name(card) === 'sha') return true;
					},
				},
			},
		},

		// ===== 27. 关公刃 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_guangongren: {
			rarity: 'rare',
			translate: '关公刃Ⅰ',
			info: '红桃【杀】伤害+1',
			family: 'guangongren',
			tags: ['blade', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_guangongren2',
			card: { image: 'image/zhanfa/zf_guangongren.png', ai: { basic: { value: 7.5 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event) {
					return event.card.name === 'sha' && get.suit(event.card) === 'heart';
				},
			},
		},
		yyzf_guangongren2: {
			rarity: 'epic',
			translate: '关公刃Ⅱ',
			info: '红色【杀】伤害+1',
			family: 'guangongren',
			tags: ['blade', 'burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_guangongren.png', ai: { basic: { value: 8.6 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event) {
					return event.card.name === 'sha' && get.color(event.card) === 'red';
				},
			},
		},

		// ===== 28. 酣战 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_hanzhan: {
			yyjlBan: true,
			rarity: 'common',
			translate: '酣战Ⅰ',
			info: '你使用/受到的【决斗】对方需要两张杀',
			family: 'hanzhan',
			tags: ['arcane', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_hanzhan2',
			card: { image: 'image/zhanfa/zf_hanzhan.png', ai: { basic: { value: 5.7 } } },
			skill: {
				trigger: {
					player: 'useCardToPlayered',
					target: 'useCardToTargeted',
				},
				filter(event) {
					return event.card.name === 'juedou';
				},
				async content(event, trigger, player) {
					const id = (player === trigger.player ? trigger.target : trigger.player).playerid;
					const idt = trigger.target.playerid;
					const map = trigger.getParent()?.customArgs;
					if (!map) return;
					if (!map[idt]) map[idt] = {};
					if (!map[idt].shaReq) map[idt].shaReq = {};
					if (!map[idt].shaReq[id]) map[idt].shaReq[id] = 1;
					map[idt].shaReq[id]++;
				},
				ai: {
					directHit_ai: true,
					skillTagFilter(player, tag, arg) {
						if (
							arg.card.name !== 'juedou' ||
							Math.floor(arg.target.countCards('h', 'sha') / 2) > player.countCards('h', 'sha')
						) {
							return false;
						}
					},
				},
			},
		},
		yyzf_hanzhan2: {
			yyjlBan: true,
			rarity: 'rare',
			translate: '酣战Ⅱ',
			info: '你使用/受到的【决斗】对方需要两张杀，且你使用的【决斗】伤害+1',
			family: 'hanzhan',
			tags: ['arcane', 'burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_hanzhan.png', ai: { basic: { value: 7 } } },
			skill: {
				trigger: {
					player: ['useCard', 'useCardToPlayered'],
					target: 'useCardToTargeted',
				},
				filter(event) {
					return event.card.name === 'juedou';
				},
				async content(event, trigger, player) {
					if (event.triggername === 'useCard') {
						trigger.baseDamage = (trigger.baseDamage || 1) + 1;
						return;
					}
					const id = (player === trigger.player ? trigger.target : trigger.player).playerid;
					const idt = trigger.target.playerid;
					const map = trigger.getParent()?.customArgs;
					if (!map) return;
					if (!map[idt]) map[idt] = {};
					if (!map[idt].shaReq) map[idt].shaReq = {};
					if (!map[idt].shaReq[id]) map[idt].shaReq[id] = 1;
					map[idt].shaReq[id]++;
				},
			},
		},

		// ===== 29. 好身法 =====
		yyzf_haoshenfa: {
			rarity: 'epic',
			translate: '好身法',
			info: '【闪】不计入手牌上限',
			family: 'haoshenfa',
			tags: ['bulwark', 'tactics'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_haoshenfa.png', ai: { basic: { value: 6.8 } } },
			skill: {
				mod: {
					ignoredHandcard(card) {
						if (get.name(card) === 'shan') return true;
					},
					cardDiscardable(card, player, name) {
						if (name === 'phaseDiscard' && get.name(card) === 'shan') return false;
					},
				},
			},
		},

		// ===== 30. 横江锁 =====
		yyzf_hengjiangsuo: {
			rarity: 'epic',
			translate: '横江锁',
			info: '【铁索连环】能指定任意个目标',
			family: 'hengjiangsuo',
			tags: ['element', 'arcane'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_hengjiangsuo.png', ai: { basic: { value: 6.1 } } },
			skill: {
				mod: {
					selectTarget(card, player, range) {
						if (get.name(card) === 'tiesuo' && range[1] > 0) {
							range[1] = Infinity;
						}
					},
				},
			},
		},

		// ===== 31. 衡锋 Ⅰ → Ⅱ =====
		yyzf_hengfeng: {
			rarity: 'rare',
			translate: '衡锋Ⅰ',
			info: '回合内首次造成的伤害+1，回合外首次受到的伤害+1',
			family: 'hengfeng',
			tags: ['burst', 'blood'],
			tier: 1,
			upgradeTo: 'yyzf_hengfeng2',
			card: { image: 'image/zhanfa/zf_hengfeng.png', ai: { basic: { value: 7.2 } } },
			skill: {
				num: 1,
				trigger: { player: 'damageBegin3', source: 'damageBegin1' },
				filter(event, player, name) {
					if (name === 'damageBegin1') {
						return (
							_status.currentPhase === player &&
							game
								.getGlobalHistory('everything', evt => evt.name === 'damage' && evt.source === player)
								.indexOf(event) === 0
						);
					}
					return _status.currentPhase !== player && !player.hasSkill('yyzf_hengfeng_triggered');
				},
				async content(event, trigger, player) {
					if (event.triggername === 'damageBegin3') {
						player.addTempSkill(`${event.name}_triggered`, { player: 'phaseBeginStart' });
					}
					trigger.num += get.info(event.name).num;
				},
				init(player, skill) {
					const histories = (player.actionHistory || []).slice();
					for (const history of histories.reverse()) {
						if (history.isMe) break;
						if (history.damage?.length) {
							player.addTempSkill(`${skill}_triggered`, { player: 'phaseBeginStart' });
							break;
						}
					}
				},
				subSkill: {
					triggered: { charlotte: true },
				},
			},
		},
		yyzf_hengfeng2: {
			rarity: 'epic',
			translate: '衡锋Ⅱ',
			info: '回合内首次造成的伤害+2，回合外首次受到的伤害+2',
			family: 'hengfeng',
			tags: ['burst', 'blood'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_hengfeng.png', ai: { basic: { value: 8.3 } } },
			skill: {
				inherit: 'yyzf_hengfeng',
				num: 2,
				filter(event, player, name) {
					if (name === 'damageBegin1') {
						return (
							_status.currentPhase === player &&
							game
								.getGlobalHistory('everything', evt => evt.name === 'damage' && evt.source === player)
								.indexOf(event) === 0
						);
					}
					return _status.currentPhase !== player && !player.hasSkill('yyzf_hengfeng2_triggered');
				},
				subSkill: {
					triggered: { charlotte: true },
				},
			},
		},

		// ===== 32. 后发先至 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_houfaxianzhi: {
			rarity: 'epic',
			translate: '后发先至Ⅰ',
			info: '摸牌阶段，你的摸牌数-1；你的回合结束时，你摸3张牌',
			family: 'houfaxianzhi',
			tags: ['tactics', 'bulwark'],
			tier: 1,
			upgradeTo: 'yyzf_houfaxianzhi2',
			card: { image: 'image/zhanfa/zf_houfaxianzhi.png', ai: { basic: { value: 7.35 } } },
			skill: {
				trigger: { player: ['phaseDrawBegin2', 'phaseEnd'] },
				endDraw: 3,
				filter(event) {
					if (event.name === 'phase') return true;
					return !event.numFixed;
				},
				async content(event, trigger, player) {
					if (trigger.name === 'phase') {
						await player.draw(get.info(event.name).endDraw || 3);
					} else {
						trigger.num--;
					}
				},
			},
		},
		yyzf_houfaxianzhi2: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '后发先至Ⅱ',
			info: '摸牌阶段，你的摸牌数-1；你的回合结束时，你摸4张牌',
			family: 'houfaxianzhi',
			tags: ['tactics', 'bulwark'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_houfaxianzhi.png', ai: { basic: { value: 8.6 } } },
			skill: {
				inherit: 'yyzf_houfaxianzhi',
				endDraw: 4,
			},
		},

		// ===== 33. 厚实 Ⅰ → Ⅱ =====
		yyzf_houshi: {
			rarity: 'epic',
			translate: '厚实Ⅰ',
			info: '每轮你受到的首次伤害-1',
			family: 'houshi',
			tags: ['bulwark'],
			tier: 1,
			upgradeTo: 'yyzf_houshi2',
			card: { image: 'image/zhanfa/zf_houshi.png', ai: { basic: { value: 7.5 } } },
			skill: {
				trigger: { player: 'damageBegin3' },
				filter(event, player) {
					const index = game
						.getRoundHistory('everything', evt => evt.name === 'damage' && evt.player === player)
						.indexOf(event);
					return index === 0;
				},
				async content(event, trigger) {
					trigger.num--;
				},
			},
		},
		yyzf_houshi2: {
			rarity: 'legend',
			translate: '厚实Ⅱ',
			info: '每轮你前两次受到的伤害-1',
			family: 'houshi',
			tags: ['bulwark'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_houshi.png', ai: { basic: { value: 9.5 } } },
			skill: {
				inherit: 'yyzf_houshi',
				filter(event, player) {
					const index = game
						.getRoundHistory('everything', evt => evt.name === 'damage' && evt.player === player)
						.indexOf(event);
					return index >= 0 && index < 2;
				},
			},
		},

		// ===== 34. 虎骨酒 Ⅰ → Ⅱ =====
		yyzf_hugujiu: {
			yyjlBan: true,
			rarity: 'common',
			translate: '虎骨酒Ⅰ',
			info: '每回合，你可以额外使用1次【酒】',
			family: 'hugujiu',
			tags: ['blade', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_hugujiu2',
			card: { image: 'image/zhanfa/zf_hugujiu.png', ai: { basic: { value: 6 } } },
			skill: {
				inherit: 'yyzf_tpl_cardUsable',
				cardFilter: 'jiu',
			},
		},
		yyzf_hugujiu2: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '虎骨酒Ⅱ',
			info: '每回合，你可以额外使用2次【酒】',
			family: 'hugujiu',
			tags: ['blade', 'burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_hugujiu.png', ai: { basic: { value: 7.5 } } },
			skill: {
				inherit: 'yyzf_hugujiu',
				modNum: 2,
			},
		},

		// ===== 35. 护甲 Ⅰ → Ⅱ =====
		yyzf_hujia: {
			rarity: 'epic',
			translate: '护甲Ⅰ',
			info: '每轮开始时，你获得1点护甲',
			family: 'hujia',
			tags: ['bulwark'],
			tier: 1,
			upgradeTo: 'yyzf_hujia2',
			card: { image: 'image/zhanfa/zf_hujia.png', ai: { basic: { value: 6.9 } } },
			skill: {
				trigger: { global: 'roundStart' },
				num: 1,
				async content(event, trigger, player) {
					await player.changeHujia(get.info(event.name).num);
				},
			},
		},
		yyzf_hujia2: {
			rarity: 'legend',
			translate: '护甲Ⅱ',
			info: '每轮开始时，你获得2点护甲',
			family: 'hujia',
			tags: ['bulwark'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_hujia.png', ai: { basic: { value: 8.9 } } },
			skill: {
				inherit: 'yyzf_hujia',
				num: 2,
			},
		},

		// ===== 36. 及时雨 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_jishiyu: {
			yyjlBan: true,
			rarity: 'common',
			translate: '及时雨Ⅰ',
			info: '回合外失去最后一张手牌后，摸两张牌',
			family: 'jishiyu',
			tags: ['blood', 'tactics'],
			tier: 1,
			upgradeTo: 'yyzf_jishiyu2',
			card: { image: 'image/zhanfa/zf_jishiyu.png', ai: { basic: { value: 4.9 } } },
			skill: {
				trigger: {
					player: 'loseAfter',
					global: ['equipAfter', 'addJudgeAfter', 'gainAfter', 'loseAsyncAfter', 'addToExpansionAfter'],
				},
				num: 2,
				filter(event, player) {
					if (player.countCards('h')) return false;
					const evt = event.getl(player);
					return Boolean(evt && evt.player === player && evt.hs?.length > 0 && _status.currentPhase !== player);
				},
				async content(event, trigger, player) {
					await player.draw(get.info(event.name).num || 2);
				},
			},
		},
		yyzf_jishiyu2: {
			yyjlBan: true,
			rarity: 'rare',
			translate: '及时雨Ⅱ',
			info: '回合外失去最后一张手牌后，摸三张牌',
			family: 'jishiyu',
			tags: ['blood', 'tactics'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_jishiyu.png', ai: { basic: { value: 6.4 } } },
			skill: {
				inherit: 'yyzf_jishiyu',
				num: 3,
			},
		},

		// ===== 37. 技艺 Ⅰ → Ⅱ =====
		yyzf_jiyi: {
			rarity: 'rare',
			translate: '技艺Ⅰ',
			info: '当你的技能直接造成伤害时，此伤害+1',
			family: 'jiyi',
			tags: ['burst', 'arcane'],
			tier: 1,
			upgradeTo: 'yyzf_jiyi2',
			card: { image: 'image/zhanfa/zf_jiyi.png', ai: { basic: { value: 5.6 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDamage',
				filter(event) {
					return !event.card && Boolean(game.findSkill(event));
				},
			},
		},
		yyzf_jiyi2: {
			rarity: 'legend',
			translate: '技艺Ⅱ',
			info: '当你的技能直接造成伤害时，此伤害+2',
			family: 'jiyi',
			tags: ['burst', 'arcane'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_jiyi.png', ai: { basic: { value: 6.6 } } },
			skill: {
				inherit: 'yyzf_jiyi',
				num: 2,
			},
		},

		// ===== 38. 结盟 =====
		yyzf_jiemeng: {
			yyjlBan: true,
			rarity: 'rare',
			translate: '结盟',
			info: '你使用的【桃园结义】友方角色回复双倍体力',
			family: 'jiemeng',
			tags: ['vitality', 'arcane'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_jiemeng.png', ai: { basic: { value: 4 } } },
			skill: {
				trigger: { global: 'recoverBegin' },
				filter(event, player) {
					return (
						isFriendOf(event.player, player) &&
						event.getParent()?.name === 'taoyuan' &&
						event.getParent().player === player
					);
				},
				async content(event, trigger) {
					trigger.num *= 2;
				},
			},
		},

		// ===== 39. 锦囊计 =====
		yyzf_jinnangji: {
			rarity: 'rare',
			translate: '锦囊计',
			info: '手牌上限+X（X为本回合摸牌阶段摸牌数的一半）',
			family: 'jinnangji',
			tags: ['tactics'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_jinnangji.png', ai: { basic: { value: 5.9 } } },
			skill: {
				silent: true,
				trigger: { player: 'phaseDrawAfter' },
				async content(event, trigger, player) {
					const num = player
						.getHistory('gain', evt => evt.getParent()?.name === 'draw' && evt.getParent('phaseDraw') === trigger)
						.reduce((sum, evt) => sum + evt.cards.length, 0);
					if (num) {
						player.addMark('yyzf_jinnangji', Math.ceil(num / 2), false);
						player.when({ global: 'phaseAfter' }).step(async (event2, trigger2, player2) => {
							player2.clearMark('yyzf_jinnangji', false);
						});
					}
				},
				mod: {
					maxHandcard(player, num) {
						return num + player.countMark('yyzf_jinnangji');
					},
				},
			},
		},

		// ===== 40. 荆棘甲 =====
		yyzf_jingjijia: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '荆棘甲',
			info: '每次受到伤害后对伤害来源造成1点伤害',
			family: 'jingjijia',
			tier: 1,
			card: { image: 'image/zhanfa/zf_jingjijia.png', ai: { basic: { value: 9.1 } } },
			skill: {
				inherit: 'yyzf_tpl_directDamage',
				select: 'source',
				filter(event) {
					return Boolean(event.source?.isIn() && event.num > 0);
				},
			},
		},

		// ===== 41. 精于谋略 Ⅰ → Ⅱ =====
		yyzf_jingyumoulve: {
			yyjlBan: true,
			rarity: 'rare',
			translate: '精于谋略Ⅰ',
			info: '你手牌数量少于4，你的【杀】伤害+1',
			family: 'jingyumoulve',
			tags: ['blade', 'blood'],
			tier: 1,
			upgradeTo: 'yyzf_jingyumoulve2',
			card: { image: 'image/zhanfa/zf_jingyumoulve.png', ai: { basic: { value: 5.8 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event, player) {
					return event.card.name === 'sha' && player.countCards('h') < 4;
				},
			},
		},
		yyzf_jingyumoulve2: {
			yyjlBan: true,
			rarity: 'epic',
			translate: '精于谋略Ⅱ',
			info: '你手牌数量少于6，你的【杀】伤害+1',
			family: 'jingyumoulve',
			tags: ['blade', 'blood'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_jingyumoulve.png', ai: { basic: { value: 6.8 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event, player) {
					return event.card.name === 'sha' && player.countCards('h') < 6;
				},
			},
		},

		// ===== 42. 绝对无懈 =====
		yyzf_jueduiwuxie: {
			rarity: 'common',
			translate: '绝对无懈',
			info: '其他角色无法响应你的【无懈可击】',
			family: 'jueduiwuxie',
			tags: ['arcane', 'scheme'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_jueduiwuxie.png', ai: { basic: { value: 5.2 } } },
			skill: {
				trigger: { player: 'useCard' },
				filter(event) {
					return event.card.name === 'wuxie';
				},
				async content(event, trigger, player) {
					trigger.directHit.addArray(game.filterPlayer(target => target !== player));
				},
			},
		},

		// ===== 43. 狂暴（伤害线 Ⅰ→Ⅱ；摸牌线 Ⅰ→Ⅱ） =====
		yyzf_kuangbao: {
			rarity: 'common',
			translate: '狂暴Ⅰ',
			info: '当你的体力值不大于2时，你造成的伤害+1',
			family: 'kuangbao_dmg',
			tags: ['blood', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_kuangbao2',
			card: { image: 'image/zhanfa/zf_kuangbao.png', ai: { basic: { value: 6.5 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDamage',
				filter(event, player) {
					return player.getHp() <= 2;
				},
			},
		},
		yyzf_kuangbao2: {
			rarity: 'epic',
			translate: '狂暴Ⅱ',
			info: '当你的体力值不大于3时，你造成的伤害+1',
			family: 'kuangbao_dmg',
			tags: ['blood', 'burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_kuangbao.png', ai: { basic: { value: 7.2 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDamage',
				filter(event, player) {
					return player.getHp() <= 3;
				},
			},
		},
		yyzf_kuangbao3: {
			yyjlBan: true,
			rarity: 'common',
			translate: '狂暴·汲Ⅰ',
			info: '当你的体力值不大于3时，你摸牌数+1',
			family: 'kuangbao_draw',
			tags: ['blood', 'tactics'],
			tier: 1,
			upgradeTo: 'yyzf_kuangbao4',
			card: { image: 'image/zhanfa/zf_kuangbao.png', ai: { basic: { value: 6.6 } } },
			skill: {
				inherit: 'yyzf_tpl_phaseDraw',
				filter(event, player) {
					return !event.numFixed && player.getHp() <= 3;
				},
			},
		},
		yyzf_kuangbao4: {
			yyjlBan: true,
			rarity: 'rare',
			translate: '狂暴·汲Ⅱ',
			info: '当你的体力值不大于5时，你摸牌数+1',
			family: 'kuangbao_draw',
			tags: ['blood', 'tactics'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_kuangbao.png', ai: { basic: { value: 7.3 } } },
			skill: {
				inherit: 'yyzf_tpl_phaseDraw',
				filter(event, player) {
					return !event.numFixed && player.getHp() <= 5;
				},
			},
		},

		// ===== 44. 牢固装备 =====
		yyzf_laoguzhuangbei: {
			rarity: 'common',
			translate: '牢固装备',
			info: '你的装备不能被弃置',
			family: 'laoguzhuangbei',
			tags: ['bulwark'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_laoguzhuangbei.png', ai: { basic: { value: 5.5 } } },
			skill: {
				mod: {
					canBeDiscarded(card) {
						if (get.position(card) === 'e' && get.type(card) === 'equip') return false;
					},
					cardDiscardable(card) {
						if (get.position(card) === 'e' && get.type(card) === 'equip') return false;
					},
				},
			},
		},

		// ===== 45. 雷火势 Ⅰ → Ⅱ =====
		yyzf_leihuoshi: {
			rarity: 'rare',
			translate: '雷火势Ⅰ',
			info: '每回合限一次，你使用的第一张属性【杀】伤害+1',
			family: 'leihuoshi',
			tags: ['element', 'blade'],
			tier: 1,
			upgradeTo: 'yyzf_leihuoshi2',
			card: { image: 'image/zhanfa/zf_leihuoshi.png', ai: { basic: { value: 5.9 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event, player) {
					return (
						player.getHistory('useCard', evt => evt.card.name === 'sha' && Boolean(evt.card.nature)).indexOf(event) ===
						0
					);
				},
				usable: 1,
			},
		},
		yyzf_leihuoshi2: {
			rarity: 'legend',
			translate: '雷火势Ⅱ',
			info: '每回合限一次，你使用的第一张属性【杀】伤害+2',
			family: 'leihuoshi',
			tags: ['element', 'blade'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_leihuoshi.png', ai: { basic: { value: 7 } } },
			skill: {
				inherit: 'yyzf_leihuoshi',
				num: 2,
			},
		},

		// ===== 46. 烈变 Ⅰ → Ⅱ → Ⅲ =====
		yyzf_liebian: {
			rarity: 'rare',
			translate: '烈变Ⅰ',
			info: '从第6轮开始，你的锦囊和技能造成的伤害+1',
			family: 'liebian',
			tags: ['arcane', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_liebian2',
			card: { image: 'image/zhanfa/zf_liebian.png', ai: { basic: { value: 5.8 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDamage',
				filter(event) {
					if (game.roundNumber < 6) return false;
					return event.card ? get.type2(event.card) === 'trick' : Boolean(game.findSkill(event));
				},
			},
		},
		yyzf_liebian2: {
			rarity: 'epic',
			translate: '烈变Ⅱ',
			info: '从第4轮开始，你的锦囊和技能造成的伤害+1',
			family: 'liebian',
			tags: ['arcane', 'burst'],
			tier: 2,
			upgradeTo: 'yyzf_liebian3',
			card: { image: 'image/zhanfa/zf_liebian.png', ai: { basic: { value: 6.8 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDamage',
				filter(event) {
					if (game.roundNumber < 4) return false;
					return event.card ? get.type2(event.card) === 'trick' : Boolean(game.findSkill(event));
				},
			},
		},
		yyzf_liebian3: {
			rarity: 'legend',
			translate: '烈变Ⅲ',
			info: '从第2轮开始，你的锦囊和技能造成的伤害+1',
			family: 'liebian',
			tags: ['arcane', 'burst'],
			tier: 3,
			card: { image: 'image/zhanfa/zf_liebian.png', ai: { basic: { value: 7.8 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDamage',
				filter(event) {
					if (game.roundNumber < 2) return false;
					return event.card ? get.type2(event.card) === 'trick' : Boolean(game.findSkill(event));
				},
			},
		},

		// ===== 47. 妙技 Ⅰ → Ⅱ =====
		yyzf_miaoji: {
			rarity: 'epic',
			translate: '妙技Ⅰ',
			info: '每回合首张锦囊造成的伤害+1',
			family: 'miaoji',
			tags: ['arcane', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_miaoji2',
			card: { image: 'image/zhanfa/zf_miaoji.png', ai: { basic: { value: 6.3 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event, player) {
					return (
						player.getHistory('useCard', evt => get.type2(evt.card) === 'trick').indexOf(event) === 0 &&
						get.is.damageCard(event.card)
					);
				},
			},
		},
		yyzf_miaoji2: {
			rarity: 'legend',
			translate: '妙技Ⅱ',
			info: '每回合前两张锦囊造成的伤害+1',
			family: 'miaoji',
			tags: ['arcane', 'burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_miaoji2.png', ai: { basic: { value: 7.6 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event, player) {
					const index = player.getHistory('useCard', evt => get.type2(evt.card) === 'trick').indexOf(event);
					return index >= 0 && index < 2 && get.is.damageCard(event.card);
				},
			},
		},

		// ===== 48. 妙手空空 =====
		yyzf_miaoshoukongkong: {
			rarity: 'rare',
			translate: '妙手空空',
			info: '你使用的【顺手牵羊】无距离限制',
			family: 'miaoshoukongkong',
			tags: ['scheme'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_miaoshoukongkong.png', ai: { basic: { value: 5 } } },
			skill: {
				mod: {
					targetInRange(card) {
						if (get.name(card) === 'shunshou') return true;
					},
				},
			},
		},

		// ===== 49. 摸牌 Ⅰ → Ⅱ =====
		yyzf_mopai: {
			rarity: 'epic',
			translate: '摸牌Ⅰ',
			info: '摸牌阶段，你的摸牌数+1',
			family: 'mopai',
			tags: ['tactics'],
			tier: 1,
			upgradeTo: 'yyzf_mopai2',
			card: { image: 'image/zhanfa/zf_mopai.png', ai: { basic: { value: 6.2 } } },
			skill: { inherit: 'yyzf_tpl_phaseDraw' },
		},
		yyzf_mopai2: {
			rarity: 'legend',
			translate: '摸牌Ⅱ',
			info: '摸牌阶段，你的摸牌数+2',
			family: 'mopai',
			tags: ['tactics'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_mopai.png', ai: { basic: { value: 8.2 } } },
			skill: { inherit: 'yyzf_tpl_phaseDraw', num: 2 },
		},

		// ===== 50. 木牛流马 =====
		yyzf_muniuliuma: {
			rarity: 'epic',
			translate: '木牛流马',
			info: '你的摸牌阶段，你额外摸两张牌，手牌上限-1',
			family: 'muniuliuma',
			tags: ['tactics', 'blood'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_muniuliuma.png', ai: { basic: { value: 7.2 } } },
			skill: {
				inherit: 'yyzf_tpl_phaseDraw',
				num: 2,
				mod: {
					maxHandcard(player, num) {
						return num - 1;
					},
				},
			},
		},

		// ===== 51. 皮囊 Ⅰ → Ⅱ → Ⅲ =====
		yyzf_pinang: {
			rarity: 'common',
			translate: '皮囊Ⅰ',
			info: '手牌上限+1',
			family: 'pinang',
			tags: ['tactics'],
			tier: 1,
			upgradeTo: 'yyzf_pinang2',
			card: { image: 'image/zhanfa/zf_pinang.png', ai: { basic: { value: 5.7 } } },
			skill: { inherit: 'yyzf_tpl_maxHandcard', modNum: 1 },
		},
		yyzf_pinang2: {
			rarity: 'rare',
			translate: '皮囊Ⅱ',
			info: '手牌上限+2',
			family: 'pinang',
			tags: ['tactics'],
			tier: 2,
			upgradeTo: 'yyzf_pinang3',
			card: { image: 'image/zhanfa/zf_pinang.png', ai: { basic: { value: 6.5 } } },
			skill: { inherit: 'yyzf_tpl_maxHandcard', modNum: 2 },
		},
		yyzf_pinang3: {
			rarity: 'epic',
			translate: '皮囊Ⅲ',
			info: '手牌上限+5',
			family: 'pinang',
			tags: ['tactics'],
			tier: 3,
			card: { image: 'image/zhanfa/zf_pinang.png', ai: { basic: { value: 7.7 } } },
			skill: { inherit: 'yyzf_tpl_maxHandcard', modNum: 5 },
		},

		// ===== 52. 偏转甲 =====
		yyzf_pianzhuanjia: {
			rarity: 'legend',
			translate: '偏转甲',
			info: '每次受到伤害后对随机敌方造成1点伤害',
			family: 'pianzhuanjia',
			tags: ['bulwark', 'burst'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_pianzhuanjia.png', ai: { basic: { value: 8 } } },
			skill: { inherit: 'yyzf_tpl_directDamage' },
		},

		// ===== 53. 破釜沉舟 =====
		yyzf_pofuchenzhou: {
			yyjlBan: true,
			rarity: 'common',
			translate: '破釜沉舟',
			info: '回合外受到伤害一次大于等于3点时，对伤害来源造成等量同属性伤害',
			family: 'pofuchenzhou',
			tags: ['bulwark', 'element'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_pofuchenzhou.png', ai: { basic: { value: 4.5 } } },
			skill: {
				inherit: 'yyzf_tpl_directDamage',
				filter(event, player) {
					return Boolean(_status.currentPhase !== player && event.num >= 3 && event.source?.isIn());
				},
				num: 'event',
				nature: 'event',
				select: 'source',
			},
		},

		// ===== 54. 强取豪夺 & 巧取豪夺 =====
		yyzf_qiangquhaoduo: {
			yyjlBan: true,
			rarity: 'common',
			translate: '强取豪夺',
			info: '【顺手牵羊】时目标手牌可见',
			family: 'qiangquhaoduo',
			tags: ['scheme'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_qiangquhaoduo.png', ai: { basic: { value: 5.4 } } },
			skill: {
				trigger: { player: 'gainPlayerCardBegin' },
				filter(event) {
					return event.getParent()?.name === 'shunshou';
				},
				async content(event, trigger) {
					trigger.set('visible', true);
				},
			},
		},
		yyzf_qiaoquhaoduo: {
			yyjlBan: true,
			rarity: 'rare',
			translate: '巧取豪夺',
			info: '你的【借刀杀人】成功时，伤害+1',
			family: 'qiaoquhaoduo',
			tags: ['scheme', 'arcane'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_qiaoquhaoduo.png', ai: { basic: { value: 4.3 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				trigger: { global: 'useCard' },
				filter(event, player) {
					return (
						event.card.name === 'sha' &&
						event.respondTo?.[0] === player &&
						event.respondTo?.[1]?.name === 'jiedao'
					);
				},
			},
		},

		// ===== 55. 弱反馈 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_ruofankui: {
			rarity: 'epic',
			translate: '弱反馈Ⅰ',
			info: '受到1点伤害后，摸一张牌',
			family: 'ruofankui',
			tags: ['bulwark', 'blood'],
			tier: 1,
			upgradeTo: 'yyzf_ruofankui2',
			card: { image: 'image/zhanfa/zf_ruofankui.png', ai: { basic: { value: 6.3 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDraw',
				trigger: { player: 'damageEnd' },
				num: 1,
				getIndex(event) {
					return event.num;
				},
			},
		},
		yyzf_ruofankui2: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '弱反馈Ⅱ',
			info: '受到1点伤害后，摸两张牌',
			family: 'ruofankui',
			tags: ['bulwark', 'blood'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_ruofankui.png', ai: { basic: { value: 8.5 } } },
			skill: {
				inherit: 'yyzf_ruofankui',
				num: 2,
			},
		},

		// ===== 56. 弱袭 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_ruoxi: {
			yyjlBan: true,
			rarity: 'epic',
			translate: '弱袭Ⅰ',
			info: '你的手牌小于当前体力时，你造成的伤害+1',
			family: 'ruoxi',
			tags: ['blood', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_ruoxi2',
			card: { image: 'image/zhanfa/zf_ruoxi.png', ai: { basic: { value: 7.4 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDamage',
				filter(event, player) {
					return player.countCards('h') < player.getHp();
				},
			},
		},
		yyzf_ruoxi2: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '弱袭Ⅱ',
			info: '你的手牌不大于当前体力时，你造成的伤害+1',
			family: 'ruoxi',
			tags: ['blood', 'burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_ruoxi.png', ai: { basic: { value: 8.8 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDamage',
				filter(event, player) {
					return player.countCards('h') <= player.getHp();
				},
			},
		},

		// ===== 57. 三板斧 Ⅰ → Ⅱ =====
		yyzf_sanbanfu: {
			rarity: 'rare',
			translate: '三板斧Ⅰ',
			info: '你的每第三张【杀】伤害+1',
			family: 'sanbanfu',
			tags: ['blade', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_sanbanfu2',
			card: { image: 'image/zhanfa/zf_sanbanfu.png', ai: { basic: { value: 6.7 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event, player) {
					if (event.card.name !== 'sha') return false;
					const index = player.getAllHistory('useCard', evt => evt.card.name === 'sha').indexOf(event) + 1;
					return index > 0 && index % 3 === 0;
				},
			},
		},
		yyzf_sanbanfu2: {
			rarity: 'legend',
			translate: '三板斧Ⅱ',
			info: '你的每第三张【杀】伤害+2',
			family: 'sanbanfu',
			tags: ['blade', 'burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_sanbanfu.png', ai: { basic: { value: 8.7 } } },
			skill: {
				inherit: 'yyzf_sanbanfu',
				num: 2,
			},
		},

		// ===== 58. 神龙摆尾 Ⅰ → Ⅱ =====
		yyzf_shenlongbaiwei: {
			rarity: 'rare',
			translate: '神龙摆尾Ⅰ',
			info: '你每摸十张卡牌，你对随机敌方造成1点伤害',
			family: 'shenlongbaiwei',
			tags: ['tactics', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_shenlongbaiwei2',
			card: { image: 'image/zhanfa/zf_shenlongbaiwei.png', ai: { basic: { value: 6.1 } } },
			skill: {
				inherit: 'yyzf_tpl_directDamage',
				trigger: { player: 'gainAfter' },
				getIndex(event, player) {
					if (event.getParent()?.name !== 'draw') return 0;
					const prev = player
						.getAllHistory('gain', evt => evt.getParent()?.name === 'draw', event)
						.reduce((sum, evt) => sum + evt.cards.length, 0);
					const cur = prev + event.cards.length;
					return Math.floor(cur / 10) - Math.floor(prev / 10);
				},
			},
		},
		yyzf_shenlongbaiwei2: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '神龙摆尾Ⅱ',
			info: '你每摸六张卡牌，你对随机敌方造成1点伤害',
			family: 'shenlongbaiwei',
			tags: ['tactics', 'burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_shenlongbaiwei.png', ai: { basic: { value: 8.1 } } },
			skill: {
				inherit: 'yyzf_shenlongbaiwei',
				getIndex(event, player) {
					if (event.getParent()?.name !== 'draw') return 0;
					const prev = player
						.getAllHistory('gain', evt => evt.getParent()?.name === 'draw', event)
						.reduce((sum, evt) => sum + evt.cards.length, 0);
					const cur = prev + event.cards.length;
					return Math.floor(cur / 6) - Math.floor(prev / 6);
				},
			},
		},

		// ===== 59. 噬血 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_shixue: {
			rarity: 'epic',
			translate: '噬血Ⅰ',
			info: '回复1点体力后，摸一张牌',
			family: 'shixue',
			tags: ['vitality', 'tactics'],
			tier: 1,
			upgradeTo: 'yyzf_shixue2',
			card: { image: 'image/zhanfa/zf_shixue.png', ai: { basic: { value: 7.2 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDraw',
				trigger: { player: 'recoverEnd' },
				num: 1,
				getIndex(event) {
					return event.num;
				},
			},
		},
		yyzf_shixue2: {
			rarity: 'legend',
			translate: '噬血Ⅱ',
			info: '回复1点体力后，摸两张牌',
			family: 'shixue',
			tags: ['vitality', 'tactics'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_shixue.png', ai: { basic: { value: 8.6 } } },
			skill: {
				inherit: 'yyzf_shixue',
				num: 2,
			},
		},

		// ===== 60. 手到擒来 Ⅰ → Ⅱ → Ⅲ =====
		yyzf_shoudaoqinlai: {
			rarity: 'common',
			translate: '手到擒来Ⅰ',
			info: '每回合你使用第七张牌后，你摸一张牌',
			family: 'shoudaoqinlai',
			tags: ['tactics'],
			tier: 1,
			upgradeTo: 'yyzf_shoudaoqinlai2',
			card: { image: 'image/zhanfa/zf_shoudaoqinlai.png', ai: { basic: { value: 5.6 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDraw',
				trigger: { player: 'useCardAfter' },
				filter(event, player) {
					return player.getHistory('useCard').indexOf(event) === 6;
				},
			},
		},
		yyzf_shoudaoqinlai2: {
			rarity: 'rare',
			translate: '手到擒来Ⅱ',
			info: '每回合你使用第五张牌后，你摸一张牌',
			family: 'shoudaoqinlai',
			tags: ['tactics'],
			tier: 2,
			upgradeTo: 'yyzf_shoudaoqinlai3',
			card: { image: 'image/zhanfa/zf_shoudaoqinlai.png', ai: { basic: { value: 6.5 } } },
			skill: {
				inherit: 'yyzf_shoudaoqinlai',
				filter(event, player) {
					return player.getHistory('useCard').indexOf(event) === 4;
				},
			},
		},
		yyzf_shoudaoqinlai3: {
			rarity: 'epic',
			translate: '手到擒来Ⅲ',
			info: '每回合你使用第五张牌后，你摸两张牌',
			family: 'shoudaoqinlai',
			tags: ['tactics'],
			tier: 3,
			card: { image: 'image/zhanfa/zf_shoudaoqinlai.png', ai: { basic: { value: 7.4 } } },
			skill: {
				inherit: 'yyzf_shoudaoqinlai',
				filter(event, player) {
					return player.getHistory('useCard').indexOf(event) === 4;
				},
				num: 2,
			},
		},

		// ===== 61. 双掠 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_shuanglve: {
			rarity: 'rare',
			translate: '双掠Ⅰ',
			info: '你使用的【顺手牵羊】可额外结算一次',
			family: 'shuanglve',
			tags: ['scheme', 'arcane'],
			tier: 1,
			upgradeTo: 'yyzf_shuanglve2',
			card: { image: 'image/zhanfa/zf_shuanglve.png', ai: { basic: { value: 6 } } },
			skill: {
				inherit: 'yyzf_tpl_extraEff',
				filter(event) {
					return event.card.name === 'shunshou';
				},
			},
		},
		yyzf_shuanglve2: {
			rarity: 'epic',
			translate: '双掠Ⅱ',
			info: '你使用的【顺手牵羊】无距离限制且额外结算一次',
			family: 'shuanglve',
			tags: ['scheme', 'arcane'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_shuanglve.png', ai: { basic: { value: 7.5 } } },
			skill: {
				inherit: 'yyzf_shuanglve',
				mod: {
					targetInRange(card) {
						if (get.name(card) === 'shunshou') return true;
					},
				},
			},
		},

		// ===== 62. 双刃 Ⅰ → Ⅱ =====
		yyzf_shuangren: {
			rarity: 'rare',
			translate: '双刃Ⅰ',
			info: '每轮，你的首张【杀】至多能额外选择1个目标',
			family: 'shuangren',
			tags: ['blade'],
			tier: 1,
			upgradeTo: 'yyzf_shuangren2',
			card: { image: 'image/zhanfa/zf_shuangren.png', ai: { basic: { value: 6.7 } } },
			skill: {
				trigger: { player: 'useCard2' },
				select: 1,
				filter(event, player) {
					if (event.card.name !== 'sha') return false;
					return (
						player.getRoundHistory('useCard', evt => evt.card.name === 'sha').indexOf(event) === 0 &&
						game.hasPlayer(
							target =>
								!event.targets.includes(target) &&
								lib.filter.targetEnabled2(event.card, player, target) &&
								lib.filter.targetInRange(event.card, player, target)
						)
					);
				},
				forced: false,
				async cost(event, trigger, player) {
					const select = get.info(event.skill).select;
					event.result = await player
						.chooseTarget(get.prompt2(event.skill), select, (card, player2, target) => {
							const cardx = get.event().getTrigger().card;
							return (
								!get.event().getTrigger().targets.includes(target) &&
								lib.filter.targetEnabled2(cardx, player2, target) &&
								lib.filter.targetInRange(cardx, player2, target)
							);
						})
						.set('ai', target => get.effect(target, get.event().getTrigger().card, get.player(), get.player()))
						.forResult();
				},
				async content(event, trigger) {
					const { targets } = event;
					game.log(targets, '也成为', trigger.card, '的目标');
					trigger.targets.addArray(targets);
				},
			},
		},
		yyzf_shuangren2: {
			rarity: 'epic',
			translate: '双刃Ⅱ',
			info: '每轮，你的首张【杀】至多能额外选择2个目标',
			family: 'shuangren',
			tags: ['blade'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_shuangren.png', ai: { basic: { value: 7.7 } } },
			skill: {
				inherit: 'yyzf_shuangren',
				select: [1, 2],
			},
		},

		// ===== 63. 剔甲术 =====
		yyzf_tijiashu: {
			rarity: 'epic',
			translate: '剔甲术',
			info: '对护甲造成双倍伤害',
			family: 'tijiashu',
			tags: ['burst', 'scheme'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_tijiashu.png', ai: { basic: { value: 6.9 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDamage',
				filter(event, player) {
					return event.player.hujia > 0 && !event.nohujia && !player.hasSkillTag('nohujia');
				},
				num: (event, trigger) => Math.min(Math.floor(trigger.player.hujia / 2), trigger.num),
			},
		},

		// ===== 64. 偷袭 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_touxi: {
			rarity: 'rare',
			translate: '偷袭Ⅰ',
			info: '黑桃【杀】无次数限制',
			family: 'touxi',
			tags: ['blade'],
			tier: 1,
			upgradeTo: 'yyzf_touxi2',
			card: { image: 'image/zhanfa/zf_touxi.png', ai: { basic: { value: 7 } } },
			skill: {
				inherit: 'yyzf_tpl_cardUsable',
				modNum: Infinity,
				cardFilter: { name: 'sha', suit: 'spade' },
			},
		},
		yyzf_touxi2: {
			rarity: 'epic',
			translate: '偷袭Ⅱ',
			info: '黑色【杀】无次数限制',
			family: 'touxi',
			tags: ['blade'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_touxi.png', ai: { basic: { value: 8.3 } } },
			skill: {
				inherit: 'yyzf_tpl_cardUsable',
				modNum: Infinity,
				cardFilter: { name: 'sha', color: 'black' },
			},
		},

		// ===== 65. 稳定系列（按定稿保留：稳定后勤、稳定承载、稳定士气） =====
		yyzf_wendinghouqin: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '稳定后勤',
			info: '摸牌阶段摸牌数固定为5',
			family: 'wendinghouqin',
			tier: 1,
			card: { image: 'image/zhanfa/zf_wendinghouqin.png', ai: { basic: { value: 7.3 } } },
			skill: {
				inherit: 'yyzf_tpl_phaseDraw',
				lastDo: true,
				async content(event, trigger) {
					trigger.num = 5;
					trigger.set('numFixed', true);
				},
			},
		},
		yyzf_wendingchengzai: {
			rarity: 'legend',
			translate: '稳定承载',
			info: '手牌上限固定为8',
			family: 'wendingchengzai',
			tags: ['tactics', 'bulwark'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_wendingchengzai.png', ai: { basic: { value: 7.9 } } },
			skill: {
				mod: {
					maxHandcardFinal() {
						return 8;
					},
				},
			},
		},
		yyzf_wendingshiqi: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '稳定士气',
			info: '您的所有伤害值固定为2',
			family: 'wendingshiqi',
			tags: ['burst'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_wendingshiqi.png', ai: { basic: { value: 8 } } },
			skill: {
				trigger: { source: 'damageBegin4' },
				lastDo: true,
				async content(event, trigger) {
					trigger.num = 2;
				},
			},
		},

		// ===== 66. 卧薪尝胆 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_woxinchangdan: {
			rarity: 'epic',
			translate: '卧薪尝胆Ⅰ',
			info: '回合外每受到1次伤害，下回合出杀次数+1',
			family: 'woxinchangdan',
			tags: ['bulwark', 'blade'],
			tier: 1,
			upgradeTo: 'yyzf_woxinchangdan2',
			card: { image: 'image/zhanfa/zf_woxinchangdan.png', ai: { basic: { value: 7.4 } } },
			skill: {
				trigger: { player: 'damageEnd' },
				filter(event, player) {
					return _status.currentPhase !== player;
				},
				async content(event, trigger, player) {
					player.addMark(`${event.name}_effect`, 1, false);
					player.addTempSkill(`${event.name}_effect`, { player: 'phaseAfter' });
				},
				subSkill: {
					effect: {
						charlotte: true,
						onremove: true,
						mod: {
							cardUsable(card, player, num) {
								if (card.name === 'sha' && player === _status.currentPhase) {
									return num + player.countMark('yyzf_woxinchangdan_effect');
								}
							},
						},
					},
				},
			},
		},
		yyzf_woxinchangdan2: {
			rarity: 'legend',
			translate: '卧薪尝胆Ⅱ',
			info: '回合外每受到1次伤害，下回合出杀次数+1且手牌上限+1',
			family: 'woxinchangdan',
			tags: ['bulwark', 'blade'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_woxinchangdan.png', ai: { basic: { value: 8.6 } } },
			skill: {
				trigger: { player: 'damageEnd' },
				filter(event, player) {
					return _status.currentPhase !== player;
				},
				async content(event, trigger, player) {
					player.addMark(`${event.name}_effect`, 1, false);
					player.addTempSkill(`${event.name}_effect`, { player: 'phaseAfter' });
				},
				subSkill: {
					effect: {
						charlotte: true,
						onremove: true,
						mod: {
							cardUsable(card, player, num) {
								if (card.name === 'sha' && player === _status.currentPhase) {
									return num + player.countMark('yyzf_woxinchangdan2_effect');
								}
							},
							maxHandcard(player, num) {
								if (player === _status.currentPhase) {
									return num + player.countMark('yyzf_woxinchangdan2_effect');
								}
							},
						},
					},
				},
			},
		},

		// ===== 67. 狭路相逢 / 信手拈来 / 虚焰 / 蓄力箭 =====
		yyzf_xialuxiangfeng: {
			yyjlBan: true,
			rarity: 'common',
			translate: '狭路相逢',
			info: '受到【决斗】伤害后回复1点体力',
			family: 'xialuxiangfeng',
			tags: ['vitality', 'blood'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_xialuxiangfeng.png', ai: { basic: { value: 5 } } },
			skill: {
				trigger: { player: 'damageEnd' },
				filter(event) {
					return event.card?.name === 'juedou';
				},
				async content(event, trigger, player) {
					await player.recover();
				},
			},
		},
		yyzf_xinshounianlai: {
			rarity: 'rare',
			translate: '信手拈来',
			info: '你的手牌上限不因体力值改变而改变',
			family: 'xinshounianlai',
			tags: ['blood', 'tactics'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_xinshounianlai.png', ai: { basic: { value: 6.5 } } },
			skill: {
				mod: {
					maxHandcardBase(player) {
						return player.maxHp;
					},
				},
			},
		},
		yyzf_xuyan: {
			rarity: 'common',
			translate: '虚焰',
			info: '【火攻】弃置改为展示',
			family: 'xuyan',
			tags: ['element', 'arcane'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_xuyan.png', ai: { basic: { value: 5.8 } } },
			skill: {
				trigger: { player: 'huogongBegin' },
				async content(event, trigger) {
					trigger.set('chooseToDiscard', async (event2, player2) => {
						const { discardPosition = 'h', cards2, filterDiscard = { suit: get.suit(cards2[0]) } } = event2;
						const result = await player2
							.chooseCard('请选择火攻要展示的牌', discardPosition, filterDiscard)
							.set('ai', () => Math.random())
							.forResult();
						if (result?.bool && result.cards?.length) {
							await player2.showCards(
								result.cards,
								`${get.translation(player2)}因<span class="bluetext">虚焰</span>修改过的【火攻】展示的牌`
							);
						}
						return result;
					});
				},
			},
		},
		yyzf_xulijian: {
			rarity: 'common',
			translate: '蓄力箭',
			info: '你使用的【万箭齐发】其他角色需要使用2张【闪】来响应',
			family: 'xulijian',
			tags: ['arcane', 'burst'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_xulijian.png', ai: { basic: { value: 4.2 } } },
			skill: {
				trigger: { player: 'useCard' },
				filter(event) {
					return event.card.name === 'wanjian';
				},
				async content(event, trigger, player) {
					game.filterPlayer(target => target !== player).forEach(target => {
						const id = target.playerid;
						const map = trigger.customArgs;
						map[id] ??= {};
						if (typeof map[id].shanRequired === 'number') {
							map[id].shanRequired++;
						} else {
							map[id].shanRequired = 2;
						}
					});
				},
				ai: {
					directHit_ai: true,
					skillTagFilter(player, tag, arg) {
						if (arg.card.name !== 'wanjian' || arg.target.countCards('h', 'shan') > 1) return false;
					},
				},
			},
		},

		// ===== 68. 蓄势 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_xushi: {
			yyjlBan: true,
			rarity: 'rare',
			translate: '蓄势Ⅰ',
			info: '本回合没出杀，则下回合杀伤害+1（最多+1）',
			family: 'xushi',
			tags: ['blade', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_xushi2',
			card: { image: 'image/zhanfa/zf_xushi.png', ai: { basic: { value: 6 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event, player) {
					if (event.card.name !== 'sha' || _status.currentPhase !== player || player.actionHistory.length < 2) {
						return false;
					}
					let history = false;
					for (let i = player.actionHistory.length - 2; i >= 0; i--) {
						if (player.actionHistory[i]?.isMe) {
							history = player.actionHistory[i];
							break;
						}
					}
					return Boolean(history && !history.useCard?.some(evt => evt.card.name === 'sha'));
				},
			},
		},
		yyzf_xushi2: {
			yyjlBan: true,
			rarity: 'epic',
			translate: '蓄势Ⅱ',
			info: '本回合没出杀，则下回合杀伤害+2（最多+2）',
			family: 'xushi',
			tags: ['blade', 'burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_xushi.png', ai: { basic: { value: 7.4 } } },
			skill: {
				inherit: 'yyzf_xushi',
				num: 2,
			},
		},

		// ===== 69. 眼线 =====
		yyzf_yanxian: {
			rarity: 'common',
			translate: '眼线',
			info: '【过河拆桥】时目标手牌可见',
			family: 'yanxian',
			tags: ['scheme'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_yanxian.png', ai: { basic: { value: 6.2 } } },
			skill: {
				trigger: { player: 'discardPlayerCardBegin' },
				filter(event) {
					return event.getParent()?.name === 'guohe';
				},
				async content(event, trigger) {
					trigger.set('visible', true);
				},
			},
		},

		// ===== 70. 药理 Ⅰ → Ⅱ → Ⅲ → Ⅳ（修复本体 4 项重名与序次） =====
		yyzf_yaoli: {
			rarity: 'rare',
			translate: '药理Ⅰ',
			info: '每回合首次回复体力时，额外回复1点',
			family: 'yaoli',
			tags: ['vitality'],
			tier: 1,
			upgradeTo: 'yyzf_yaoli2',
			card: { image: 'image/zhanfa/zf_yaoli.png', ai: { basic: { value: 6.5 } } },
			skill: {
				trigger: { player: 'recoverBegin' },
				filter(event, player) {
					return (
						game
							.getGlobalHistory('everything', evt => evt.name === 'recover' && evt.player === player)
							.indexOf(event) === 0
					);
				},
				num: 1,
				async content(event, trigger) {
					trigger.num += get.info(event.name).num;
				},
			},
		},
		yyzf_yaoli2: {
			rarity: 'epic',
			translate: '药理Ⅱ',
			info: '每回合前3次回复体力时，额外回复1点',
			family: 'yaoli',
			tags: ['vitality'],
			tier: 2,
			upgradeTo: 'yyzf_yaoli3',
			card: { image: 'image/zhanfa/zf_yaoli.png', ai: { basic: { value: 7.2 } } },
			skill: {
				inherit: 'yyzf_yaoli',
				filter(event, player) {
					const index = game
						.getGlobalHistory('everything', evt => evt.name === 'recover' && evt.player === player)
						.indexOf(event);
					return index >= 0 && index < 3;
				},
			},
		},
		yyzf_yaoli3: {
			rarity: 'epic',
			translate: '药理Ⅲ',
			info: '回复体力时，额外回复1点',
			family: 'yaoli',
			tags: ['vitality'],
			tier: 3,
			upgradeTo: 'yyzf_yaoli4',
			card: { image: 'image/zhanfa/zf_yaoli.png', ai: { basic: { value: 7.8 } } },
			skill: {
				inherit: 'yyzf_yaoli',
				filter() {
					return true;
				},
			},
		},
		yyzf_yaoli4: {
			rarity: 'legend',
			translate: '药理Ⅳ',
			info: '回复体力时，额外回复2点',
			family: 'yaoli',
			tags: ['vitality'],
			tier: 4,
			card: { image: 'image/zhanfa/zf_yaoli.png', ai: { basic: { value: 8.8 } } },
			skill: {
				inherit: 'yyzf_yaoli',
				filter() {
					return true;
				},
				num: 2,
			},
		},

		// ===== 71. 阴阳术法 =====
		yyzf_yinyangshufa: {
			rarity: 'legend',
			translate: '阴阳术法',
			info: '敌方无法响应你的伤害型锦囊牌',
			family: 'yinyangshufa',
			tags: ['arcane', 'burst'],
			tier: 1,
			card: { image: 'image/zhanfa/zf_yinyangshufa.png', ai: { basic: { value: 9.5 } } },
			skill: {
				trigger: { player: 'useCard' },
				filter(event) {
					return get.type(event.card) === 'trick' && get.is.damageCard(event.card);
				},
				async content(event, trigger, player) {
					trigger.directHit.addArray(getEnemiesOf(player));
				},
			},
		},

		// ===== 72. 应急系列：应急方案/应急战术 → 应急战略 =====
		yyzf_yingjifangan: {
			rarity: 'epic',
			translate: '应急方案',
			info: '回合外成为敌方角色基本牌唯一目标，随机弃置来源一张牌',
			family: 'yingjifangan',
			yyjlFamily: 'yingji',
			tags: ['bulwark', 'scheme'],
			tier: 1,
			upgradeTo: 'yyzf_yingjizhanlve',
			card: { image: 'image/zhanfa/zf_yingjifangan.png', ai: { basic: { value: 7.5 } } },
			skill: {
				trigger: { target: 'useCardToTarget' },
				filter(event, player) {
					if (_status.currentPhase === player || event.targets.length !== 1) return false;
					return (
						get.type2(event.card) === 'basic' &&
						isEnemyOf(event.player, player) &&
						event.player.countDiscardableCards(player, 'he') > 0
					);
				},
				logTarget: 'player',
				async content(event, trigger, player) {
					const [target] = event.targets;
					await target.randomDiscard({ discarder: player, position: 'he' });
				},
			},
		},
		yyzf_yingjizhanshu: {
			rarity: 'epic',
			translate: '应急战术',
			info: '回合外成为敌方角色锦囊牌唯一目标，随机弃置来源一张牌',
			family: 'yingjizhanshu',
			yyjlFamily: 'yingji',
			tags: ['bulwark', 'scheme'],
			tier: 1,
			upgradeTo: 'yyzf_yingjizhanlve',
			card: { image: 'image/zhanfa/zf_yingjizhanshu.png', ai: { basic: { value: 7.5 } } },
			skill: {
				inherit: 'yyzf_yingjifangan',
				filter(event, player) {
					if (_status.currentPhase === player || event.targets.length !== 1) return false;
					return (
						get.type2(event.card) === 'trick' &&
						isEnemyOf(event.player, player) &&
						event.player.countDiscardableCards(player, 'he') > 0
					);
				},
			},
		},
		yyzf_yingjizhanlve: {
			rarity: 'legend',
			translate: '应急战略',
			info: '回合外成为敌方角色使用牌唯一目标，随机弃置来源一张牌',
			family: 'yingjizhanlve',
			yyjlFamily: 'yingji',
			tags: ['bulwark', 'scheme'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_yingjizhanlve.png', ai: { basic: { value: 9.5 } } },
			skill: {
				inherit: 'yyzf_yingjifangan',
				filter(event, player) {
					if (_status.currentPhase === player || event.targets.length !== 1) return false;
					return isEnemyOf(event.player, player) && event.player.countDiscardableCards(player, 'he') > 0;
				},
			},
		},

		// ===== 73. 勇战 Ⅰ → Ⅱ =====
		yyzf_yongzhan: {
			rarity: 'epic',
			translate: '勇战Ⅰ',
			yyjlBan: true,
			info: '你离开濒死时，对所有敌方造成1点伤害',
			family: 'yongzhan',
			tags: ['blood', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_yongzhan2',
			card: { image: 'image/zhanfa/zf_yongzhan.png', ai: { basic: { value: 7 } } },
			skill: {
				inherit: 'yyzf_tpl_directDamage',
				trigger: { player: 'dyingAfter' },
				select: 'all',
			},
		},
		yyzf_yongzhan2: {
			rarity: 'legend',
			translate: '勇战Ⅱ',
			yyjlBan: true,
			info: '你离开濒死时，对所有敌方造成2点伤害',
			family: 'yongzhan',
			tags: ['blood', 'burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_yongzhan.png', ai: { basic: { value: 9 } } },
			skill: {
				inherit: 'yyzf_yongzhan',
				num: 2,
			},
		},

		// ===== 74. 愈战愈勇 Ⅰ → Ⅱ → Ⅲ（修复本体逆序编号） =====
		yyzf_yuzhanyuyong: {
			rarity: 'common',
			translate: '愈战愈勇Ⅰ',
			info: '从第7轮开始，你的【杀】造成的伤害+1',
			family: 'yuzhanyuyong',
			tags: ['blade'],
			tier: 1,
			upgradeTo: 'yyzf_yuzhanyuyong2',
			card: { image: 'image/zhanfa/zf_yuzhanyuyong.png', ai: { basic: { value: 5.5 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event) {
					return event.card.name === 'sha' && game.roundNumber >= 7;
				},
			},
		},
		yyzf_yuzhanyuyong2: {
			rarity: 'rare',
			translate: '愈战愈勇Ⅱ',
			info: '从第5轮开始，你的【杀】造成的伤害+1',
			family: 'yuzhanyuyong',
			tags: ['blade'],
			tier: 2,
			upgradeTo: 'yyzf_yuzhanyuyong3',
			card: { image: 'image/zhanfa/zf_yuzhanyuyong.png', ai: { basic: { value: 6.5 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event) {
					return event.card.name === 'sha' && game.roundNumber >= 5;
				},
			},
		},
		yyzf_yuzhanyuyong3: {
			rarity: 'epic',
			translate: '愈战愈勇Ⅲ',
			info: '从第3轮开始，你的【杀】造成的伤害+1',
			family: 'yuzhanyuyong',
			tags: ['blade'],
			tier: 3,
			card: { image: 'image/zhanfa/zf_yuzhanyuyong.png', ai: { basic: { value: 7.5 } } },
			skill: {
				inherit: 'yyzf_tpl_cardDamage',
				filter(event) {
					return event.card.name === 'sha' && game.roundNumber >= 3;
				},
			},
		},

		// ===== 75. 援助 Ⅰ → Ⅱ → Ⅲ =====
		yyzf_yuanzhu: {
			rarity: 'rare',
			translate: '援助Ⅰ',
			info: '回合结束时，你摸一张牌',
			family: 'yuanzhu',
			tags: ['tactics'],
			tier: 1,
			upgradeTo: 'yyzf_yuanzhu2',
			card: { image: 'image/zhanfa/zf_yuanzhu.png', ai: { basic: { value: 6 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDraw',
				trigger: { player: 'phaseEnd' },
			},
		},
		yyzf_yuanzhu2: {
			rarity: 'legend',
			translate: '援助Ⅱ',
			info: '回合结束时，你摸两张牌',
			family: 'yuanzhu',
			tags: ['tactics'],
			tier: 2,
			upgradeTo: 'yyzf_yuanzhu3',
			card: { image: 'image/zhanfa/zf_yuanzhu.png', ai: { basic: { value: 7 } } },
			skill: {
				inherit: 'yyzf_yuanzhu',
				num: 2,
			},
		},
		yyzf_yuanzhu3: {
			yyjlBan: true,
			rarity: 'legend',
			translate: '援助Ⅲ',
			info: '回合结束时，你摸三张牌',
			family: 'yuanzhu',
			tags: ['tactics'],
			tier: 3,
			card: { image: 'image/zhanfa/zf_yuanzhu.png', ai: { basic: { value: 8 } } },
			skill: {
				inherit: 'yyzf_yuanzhu',
				num: 3,
			},
		},

		// ===== 76. 远击技 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_yuanjiji: {
			yyjlBan: true,
			rarity: 'common',
			translate: '远击技Ⅰ',
			info: '造成伤害时，若你与其距离大于1，此伤害+1',
			family: 'yuanjiji',
			tags: ['burst'],
			tier: 1,
			upgradeTo: 'yyzf_yuanjiji2',
			card: { image: 'image/zhanfa/zf_yuanjiji.png', ai: { basic: { value: 6.7 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDamage',
				filter(event, player) {
					return get.distance(player, event.player) > 1;
				},
			},
		},
		yyzf_yuanjiji2: {
			yyjlBan: true,
			rarity: 'epic',
			translate: '远击技Ⅱ',
			info: '造成伤害时，若你与其距离大于1，此伤害+2',
			family: 'yuanjiji',
			tags: ['burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_yuanjiji.png', ai: { basic: { value: 8.3 } } },
			skill: {
				inherit: 'yyzf_yuanjiji',
				num: 2,
			},
		},

		// ===== 77. 远谋 Ⅰ → Ⅱ → Ⅲ（整理为严格递增） =====
		yyzf_yuanmou: {
			rarity: 'common',
			translate: '远谋Ⅰ',
			info: '第3轮你的回合开始时，你回复2点体力',
			family: 'yuanmou',
			tags: ['vitality', 'bulwark'],
			tier: 1,
			upgradeTo: 'yyzf_yuanmou2',
			card: { image: 'image/zhanfa/zf_yuanmou.png', ai: { basic: { value: 6 } } },
			skill: {
				num: 2,
				trigger: { player: 'phaseBegin' },
				filter() {
					return game.roundNumber === 3;
				},
				async content(event, trigger, player) {
					await player.recover(get.info(event.name).num);
				},
			},
		},
		yyzf_yuanmou2: {
			rarity: 'rare',
			translate: '远谋Ⅱ',
			info: '第3轮你的回合开始时，你回复3点体力',
			family: 'yuanmou',
			tags: ['vitality', 'bulwark'],
			tier: 2,
			upgradeTo: 'yyzf_yuanmou3',
			card: { image: 'image/zhanfa/zf_yuanmou.png', ai: { basic: { value: 7 } } },
			skill: {
				inherit: 'yyzf_yuanmou',
				num: 3,
				filter() {
					return game.roundNumber === 3;
				},
			},
		},
		yyzf_yuanmou3: {
			rarity: 'epic',
			translate: '远谋Ⅲ',
			info: '第2轮你的回合开始时，你回复3点体力',
			family: 'yuanmou',
			tags: ['vitality', 'bulwark'],
			tier: 3,
			card: { image: 'image/zhanfa/zf_yuanmou.png', ai: { basic: { value: 7.8 } } },
			skill: {
				inherit: 'yyzf_yuanmou',
				num: 3,
				filter() {
					return game.roundNumber === 2;
				},
			},
		},

		// ===== 78. 战斗学习 Ⅰ → Ⅱ → Ⅲ（修复本体逆序编号） =====
		yyzf_zhandouxuexi: {
			rarity: 'common',
			translate: '战斗学习Ⅰ',
			info: '从第7轮开始，你的出杀次数+1',
			family: 'zhandouxuexi',
			tags: ['blade'],
			tier: 1,
			upgradeTo: 'yyzf_zhandouxuexi2',
			card: { image: 'image/zhanfa/zf_zhandouxuexi.png', ai: { basic: { value: 5.3 } } },
			skill: {
				inherit: 'yyzf_tpl_cardUsable',
				modNum(card, player, num) {
					if (card.name === 'sha' && game.roundNumber >= 7) return num + 1;
				},
			},
		},
		yyzf_zhandouxuexi2: {
			rarity: 'rare',
			translate: '战斗学习Ⅱ',
			info: '从第4轮开始，你的出杀次数+1',
			family: 'zhandouxuexi',
			tags: ['blade'],
			tier: 2,
			upgradeTo: 'yyzf_zhandouxuexi3',
			card: { image: 'image/zhanfa/zf_zhandouxuexi.png', ai: { basic: { value: 6.2 } } },
			skill: {
				inherit: 'yyzf_tpl_cardUsable',
				modNum(card, player, num) {
					if (card.name === 'sha' && game.roundNumber >= 4) return num + 1;
				},
			},
		},
		yyzf_zhandouxuexi3: {
			rarity: 'epic',
			translate: '战斗学习Ⅲ',
			info: '从第3轮开始，你的出杀次数+1',
			family: 'zhandouxuexi',
			tags: ['blade'],
			tier: 3,
			card: { image: 'image/zhanfa/zf_zhandouxuexi.png', ai: { basic: { value: 6.9 } } },
			skill: {
				inherit: 'yyzf_tpl_cardUsable',
				modNum(card, player, num) {
					if (card.name === 'sha' && game.roundNumber >= 3) return num + 1;
				},
			},
		},

		// ===== 79. 重击技 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_zhongjiji: {
			rarity: 'common',
			translate: '重击技Ⅰ',
			info: '对敌方造成伤害一次大于等于3点时，摸一张牌',
			family: 'zhongjiji',
			tags: ['burst', 'tactics'],
			tier: 1,
			upgradeTo: 'yyzf_zhongjiji2',
			card: { image: 'image/zhanfa/zf_zhongjiji.png', ai: { basic: { value: 6.3 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDraw',
				filter(event, player) {
					return isEnemyOf(event.player, player) && event.num >= 3;
				},
			},
		},
		yyzf_zhongjiji2: {
			rarity: 'rare',
			translate: '重击技Ⅱ',
			info: '对敌方造成伤害一次大于等于2点时，摸一张牌',
			family: 'zhongjiji',
			tags: ['burst', 'tactics'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_zhongjiji.png', ai: { basic: { value: 7.8 } } },
			skill: {
				inherit: 'yyzf_tpl_anyDraw',
				filter(event, player) {
					return isEnemyOf(event.player, player) && event.num >= 2;
				},
			},
		},

		// ===== 80. 铸刀 Ⅰ → Ⅱ =====
		yyzf_zhudao: {
			rarity: 'rare',
			translate: '铸刀Ⅰ',
			info: '你使用【杀】后可以至多重铸一张牌',
			family: 'zhudao',
			tags: ['blade', 'tactics'],
			tier: 1,
			upgradeTo: 'yyzf_zhudao2',
			card: { image: 'image/zhanfa/zf_zhudao.png', ai: { basic: { value: 7.2 } } },
			skill: {
				select: 1,
				trigger: { player: 'useCardAfter' },
				filter(event, player) {
					return event.card.name === 'sha' && player.hasCard(card => player.canRecast(card), 'he');
				},
				forced: false,
				async cost(event, trigger, player) {
					const { select } = get.info(event.skill);
					event.result = await player
						.chooseCard({
							prompt: get.prompt2(event.skill),
							selectCard: select,
							filterCard: (card, player2) => player2.canRecast(card),
							position: 'he',
						})
						.set('ai', card => 6 - get.value(card))
						.forResult();
				},
				async content(event, trigger, player) {
					const { cards } = event;
					await player.recast(cards);
				},
			},
		},
		yyzf_zhudao2: {
			rarity: 'epic',
			translate: '铸刀Ⅱ',
			info: '你使用【杀】后可以至多重铸两张牌',
			family: 'zhudao',
			tags: ['blade', 'tactics'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_zhudao.png', ai: { basic: { value: 7.7 } } },
			skill: {
				inherit: 'yyzf_zhudao',
				select: [1, 2],
			},
		},

		// ===== 81. 醉拳 Ⅰ → Ⅱ（新增 Ⅱ 阶） =====
		yyzf_zuiquan: {
			rarity: 'epic',
			translate: '醉拳Ⅰ',
			info: '【酒】【杀】不能被抵消',
			family: 'zuiquan',
			tags: ['blade', 'burst'],
			tier: 1,
			upgradeTo: 'yyzf_zuiquan2',
			card: { image: 'image/zhanfa/zf_zuiquan.png', ai: { basic: { value: 6.8 } } },
			skill: {
				trigger: { player: 'useCard' },
				filter(event) {
					return event.card.name === 'sha' && Boolean(event.jiu);
				},
				async content(event, trigger) {
					trigger.customArgs.default.directHit2 = true;
				},
			},
		},
		yyzf_zuiquan2: {
			rarity: 'legend',
			translate: '醉拳Ⅱ',
			info: '【酒】【杀】不能被抵消，且伤害额外+1',
			family: 'zuiquan',
			tags: ['blade', 'burst'],
			tier: 2,
			card: { image: 'image/zhanfa/zf_zuiquan.png', ai: { basic: { value: 8.4 } } },
			skill: {
				trigger: { player: 'useCard' },
				filter(event) {
					return event.card.name === 'sha' && Boolean(event.jiu);
				},
				async content(event, trigger) {
					trigger.customArgs.default.directHit2 = true;
					trigger.baseDamage = (trigger.baseDamage || 1) + 1;
				},
			},
		},

		// ===== 82. 苏生之颂 Ⅰ → Ⅱ → Ⅲ（永夜原创） =====
		/* yyzf_sushengzhisong: {
			rarity: 'rare',
			translate: '苏生之颂Ⅰ',
			info: '每局限一次，你进入濒死状态时，将体力回复至1点',
			family: 'sushengzhisong',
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
		yyzf_sushengzhisong2: {
			rarity: 'epic',
			translate: '苏生之颂Ⅱ',
			info: '每局限一次，你进入濒死状态时，将体力回复至2点',
			family: 'sushengzhisong',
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
		yyzf_sushengzhisong3: {
			rarity: 'legend',
			translate: '苏生之颂Ⅲ',
			info: '每局限一次，你进入濒死状态时，将体力回复至体力上限',
			family: 'sushengzhisong',
			tier: 3,
			card: {
				image: 'extension/永夜之境/image/zhanfa/yyzf_sushengzhisong.png',
				ai: { basic: { value: 10 } },
			},
			skill: {
				inherit: 'yyzf_sushengzhisong',
				recoverTarget: 'max',
			},
		}, */

		
	};
}
