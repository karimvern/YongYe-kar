/**
 * 永夜战法系统 —— 独立模板技能与战场展示标记（yyzf_tpl_* / yy_zhanfa）
 * 完全独立于无名杀本体 zf_* 模板技能，避免命名空间与行为冲突
 */

/**
 * 构建永夜战法模板技能与标记技能映射表
 * @param {{ lib: any, game: any, ui?: any, get: any, ai?: any, _status: any }} ctx
 */
export function createYyZhanfaTemplates({ lib, game, get, _status }) {
	const buildCardFilterFn = cardFilter => {
		if (typeof cardFilter === 'function') return cardFilter;
		if (typeof cardFilter === 'string') {
			return card => get.name(card) === cardFilter;
		}
		if (Array.isArray(cardFilter)) {
			return card => cardFilter.includes(get.name(card));
		}
		if (cardFilter && typeof cardFilter === 'object') {
			return card => {
				for (const key in cardFilter) {
					let value;
					if (
						key === 'type' ||
						key === 'subtype' ||
						key === 'color' ||
						key === 'suit' ||
						key === 'number' ||
						key === 'type2'
					) {
						value = get[key](card);
					} else if (key === 'name') {
						value = get.name(card);
					} else {
						value = card[key];
					}
					const expected = cardFilter[key];
					if (
						(typeof expected === 'string' && value !== expected) ||
						(Array.isArray(expected) && !expected.includes(value))
					) {
						return false;
					}
				}
				return true;
			};
		}
		return () => true;
	};

	const findEnemies = (player, filter = () => true) => {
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

	return {
		// 某个条件下造成的伤害 +X（X 默认为 1）
		yyzf_tpl_anyDamage: {
			trigger: { source: 'damageBegin1' },
			filter() {
				return true;
			},
			num: 1,
			async content(event, trigger, player) {
				let num = get.info(event.name).num;
				if (typeof num === 'function') {
					num = num(event, trigger, player);
				}
				trigger.num += num;
			},
		},

		// 某个时机检索并获得 X 张特定牌（默认回合开始时）
		yyzf_tpl_anyGain: {
			trigger: { player: 'phaseBegin' },
			cardFilter: () => true,
			num: 1,
			pos: void 0,
			async content(event, trigger, player) {
				const info = get.info(event.name);
				const num = info.num;
				const filter = buildCardFilterFn(info.cardFilter);
				const pos = info.pos;
				const cards = [];
				while (cards.length < num) {
					const card = get.cardPile(c => filter(c) && !cards.includes(c), pos, 'random');
					if (card) {
						cards.push(card);
					} else {
						break;
					}
				}
				if (cards.length) {
					game.log(player, '获得了', get.cnNumber(cards.length), '张牌');
					await player.gain(cards, 'draw');
				}
			},
		},

		// 某个条件下摸牌阶段摸牌数 +X（X 默认为 1）
		yyzf_tpl_phaseDraw: {
			trigger: { player: 'phaseDrawBegin2' },
			num: 1,
			filter(event) {
				return !event.numFixed;
			},
			async content(event, trigger) {
				trigger.num += get.info(event.name).num;
			},
		},

		// 某个时机后摸 X 张牌（默认造成伤害后，X 默认为 1）
		yyzf_tpl_anyDraw: {
			trigger: { source: 'damageSource' },
			num: 1,
			async content(event, trigger, player) {
				await player.draw(get.info(event.name).num);
			},
		},

		// 使用的特定牌基础伤害 +X（X 默认为 1）
		yyzf_tpl_cardDamage: {
			trigger: { player: 'useCard' },
			num: 1,
			async content(event, trigger, player) {
				let num = get.info(event.name).num;
				if (typeof num === 'function') {
					num = num(event, trigger, player);
				}
				game.log(trigger.card, `基础伤害+${num}`);
				trigger.baseDamage = (trigger.baseDamage || 1) + num;
			},
		},

		// 特定条件下手牌上限 +X（X 默认为 1）
		yyzf_tpl_maxHandcard: {
			modNum: 1,
			init(player, skill) {
				const applyMod = (p, sk) => {
					const info = get.info(sk);
					if (!info) return;
					if (!info.mod) info.mod = {};
					if (info.mod.maxHandcard) return;
					const func = info.modNum;
					info.mod.maxHandcard = function (player2, num) {
						if (typeof func === 'number') {
							return num + func;
						}
						if (typeof func === 'function') {
							return func(player2, num);
						}
					};
				};
				if (typeof game.broadcastAll === 'function') {
					game.broadcastAll(applyMod, player, skill);
				} else {
					applyMod(player, skill);
				}
			},
			mod: {},
		},

		// 特定条件下使用某些牌次数 +X（如杀、酒）
		yyzf_tpl_cardUsable: {
			cardFilter: () => true,
			modNum: 1,
			numFixed: false,
			init(player, skill) {
				const applyMod = (p, sk) => {
					const info = get.info(sk);
					if (!info) return;
					if (!info.mod) info.mod = {};
					if (info.mod.cardUsable) return;
					const func = info.modNum;
					const filter = buildCardFilterFn(info.cardFilter);
					info.mod.cardUsable = function (card, player2, num) {
						if (typeof func === 'function') {
							return func(card, player2, num);
						}
						if (typeof func === 'number') {
							if (filter(card)) {
								return num + func;
							}
						}
					};
				};
				if (typeof game.broadcastAll === 'function') {
					game.broadcastAll(applyMod, player, skill);
				} else {
					applyMod(player, skill);
				}
			},
			mod: {},
		},

		// 某个条件下对敌方造成 X 点直接伤害（默认受到伤害后对随机 1 名敌方造成 1 点伤害）
		yyzf_tpl_directDamage: {
			trigger: { player: 'damageEnd' },
			num: 1,
			nature: null,
			select: 1,
			targetFilter: () => true,
			async content(event, trigger, player) {
				const info = get.info(event.name);
				let num = info.num;
				let nature = info.nature;
				const filter = info.targetFilter || (() => true);
				const select = info.select;
				let targets;
				if (nature === 'event') {
					nature = trigger.nature;
				}
				if (num === 'event') {
					num = trigger.num;
				}
				if (typeof select === 'string' && select !== 'all') {
					targets = trigger[select] ? [trigger[select]] : [];
				} else {
					targets = findEnemies(player, filter);
					if (select !== 'all' && typeof select === 'number') {
						targets = targets.randomGets(select);
					}
				}
				if (targets.length) {
					player.line(targets, nature || 'yellow');
					await game.doAsyncInOrder(targets, target => target.damage(num, nature));
				}
			},
		},

		// 某个条件下使用牌额外结算 X 次（默认 1 次）
		yyzf_tpl_extraEff: {
			trigger: { player: 'useCard' },
			filter() {
				return true;
			},
			num: 1,
			async content(event, trigger) {
				const { num } = get.info(event.name);
				game.log(trigger.card, '额外结算', `#g${get.cnNumber(num)}`, '次');
				trigger.effectCount = (trigger.effectCount || 1) + num;
			},
		},

		// 战场内「永夜战法」统一展示标记技能
		yy_zhanfa: {
			markimage: 'image/card/zhanfa.png',
			intro: {
				markcount(storage) {
					return storage?.length || 0;
				},
				mark(dialog, storage) {
					const list = storage || [];
					if (!list.length) {
						return '暂无永夜战法';
					}
					const mgr = lib.yyZhanfa;
					dialog.add([
						list.map(id => [mgr ? mgr.getRarity(id, false) : 'zf_common', null, id]),
						'vcard',
					]);
				},
			},
		},
	};
}
