/**
 * 《永夜将临》v2 无刷新战斗管理器
 * 完全沿用无名杀原生默认牌堆与原生血量尺度，负责：
 * - 地图节点转真实无名杀战斗、清理上一场状态、确保原生默认牌堆就绪
 * - 装配命途核心技 / 额外技能 / 开局护甲 / 开局装备契约
 * - 胜负拦截、战后自动微回血与混合 3 选 1 奖励结算
 */

import { buildEncounterConfig } from '../data/enemies.js';
import { rollRewardBoons, getCharacterNativeSkills } from '../data/boons.js';
import { rollRandomRelic } from '../data/relics.js';
import { rollRandomSupply } from '../data/supplies.js';
import { getOwnedSkillIds } from './runState.js';

export class YyjlBattleManager {
	constructor(lib, game, ui, get, ai, _status) {
		this.lib = lib;
		this.game = game;
		this.ui = ui;
		this.get = get;
		this.ai = ai;
		this._status = _status;

		this.activeEncounter = null;
		this.activeNode = null;
		this.lastOutcome = null;
		this._currentPhaseEvent = null;
		this._rootBattleParentEvent = null;
		// 延迟到首次 game.prepareArena() -> game.finishCards() 执行后再捕获基线全局技能，
		// 避免把尚未注册进 lib.skill.global 的 _ 开头全局规则技能误删
		this._baselineGlobalSkills = null;
	}

	/**
	 * 收集当前允许作为敌方小怪/精英出战的武将池
	 * 默认继承身份/对决等正常模式的将池（lib.config.characters + 禁将过滤）
	 */
	getEnemyCharacterPool() {
		const { lib } = this;
		const scope = lib.config.extension_永夜之境_yyjl_enemy_pool_scope || 'inherit';
		const xinxPacks = ['xinx1', 'xinx2', 'xinxfenyu', 'xinxhuaijiu'];
		const enabledPacks = Array.isArray(lib.config.characters) ? lib.config.characters : [];
		const bannedSet = new Set([
			...(lib.config.forbidai || []),
			...(lib.config.forbidai_user || []),
			...(lib.config.identity_banned || []),
			...(lib.config.versus_banned || []),
			...(lib.config.banned || []),
		]);
		const result = [];

		for (const [packName, pack] of Object.entries(lib.characterPack || {})) {
			if (!pack) continue;
			if (scope === 'yongye_only' && !xinxPacks.includes(packName)) continue;
			if (
				(scope === 'inherit' || scope === 'yongye_and_standard') &&
				enabledPacks.length &&
				!enabledPacks.includes(packName)
			) {
				continue;
			}
			for (const charId of Object.keys(pack)) {
				const info = lib.character[charId];
				if (!info) continue;
				if (bannedSet.has(charId)) continue;
				if (typeof lib.filter?.characterDisabled === 'function' && lib.filter.characterDisabled(charId)) {
					continue;
				}
				const tags = Array.isArray(info) ? info[4] || [] : info.trashBin || [];
				if (
					Array.isArray(tags) &&
					(tags.includes('forbidai') || tags.includes('unseen') || tags.includes('boss'))
				) {
					continue;
				}
				result.push(charId);
			}
		}

		if (!result.length) {
			return Object.keys(lib.character).slice(0, 60);
		}
		return result;
	}

	/**
	 * 安全清理上一场战斗的 DOM 与临时全局状态（防止装备区、全局技能、历史记录跨战/跨局继承）
	 */
	resetArenaState(showCombatUI = false) {
		const { lib, game, ui, _status } = this;
		_status.yyjlBattleActive = false;
		delete document.body.dataset.yyjlBattle;
		_status.yyjlPendingSupplySlot = null;
		_status.yyjlCrimsonUsed = false;
		_status.yyjlPlayerTurnCount = 0;
		_status.yyjlFirstDmgUsed = false;
		_status.yyjlThornCrownRound = -1;
		_status.yyjlNightLanternUsedThisTurn = false;
		_status.yyjlBossCardCountThisTurn = 0;
		_status.over = false;
		_status.gameStarted = false;
		_status.gameDrawed = false;
		_status.paused = false;
		_status.createControl = null;
		_status.currentPhase = undefined;
		_status.roundStart = undefined;
		_status.lastPhasedPlayer = undefined;
		_status.seatNumSettled = false;
		_status.roundSkipped = false;
		_status.dying = [];
		_status.discarded = [];
		_status.renku = [];
		_status.sxrmConnectCards = [];
		_status.dieClose = [];
		_status.dragline = [];
		_status.lastdragchange = [];
		_status.globalHistory = [
			{
				cardMove: [],
				custom: [],
				useCard: [],
				changeHp: [],
				everything: [],
			},
		];
		_status.cardtag = {
			yingbian_zhuzhan: [],
			yingbian_kongchao: [],
			yingbian_fujia: [],
			yingbian_canqu: [],
			yingbian_force: [],
		};
		delete _status.waitingForCards;

		if (_status.countDialogs && typeof _status.countDialogs === 'object') {
			for (const dlg of Object.values(_status.countDialogs)) {
				try {
					dlg?.close?.();
					dlg?.remove?.();
				} catch {}
			}
			_status.countDialogs = {};
		}

		// 移除本场战斗中角色动态挂入的全局技能，保留模式初始化（finishCards 后）的基线全局技能
		if (this._baselineGlobalSkills && Array.isArray(lib?.skill?.global)) {
			for (const sk of [...lib.skill.global]) {
				if (!this._baselineGlobalSkills.has(sk)) {
					try {
						game.removeGlobalSkill(sk);
					} catch {}
				}
			}
		}
		if (this._baselineGlobalSkills && lib?.skill?.globalmap) {
			for (const key of Object.keys(lib.skill.globalmap)) {
				if (!this._baselineGlobalSkills.has(key)) {
					delete lib.skill.globalmap[key];
				} else if (Array.isArray(lib.skill.globalmap[key])) {
					lib.skill.globalmap[key].length = 0;
				}
			}
		}

		if (Array.isArray(ui.controls)) {
			for (const ctrl of [...ui.controls]) {
				try {
					ctrl.close?.();
				} catch {}
				ctrl?.remove?.();
			}
			ui.controls.length = 0;
		}
		if (Array.isArray(ui.dialogs)) {
			for (const dlg of [...ui.dialogs]) {
				try {
					dlg.close?.();
				} catch {}
				dlg?.remove?.();
			}
			ui.dialogs.length = 0;
		}
		try {
			ui.confirm?.close?.();
		} catch {}
		ui.confirm?.remove?.();
		ui.confirm = null;

		try {
			ui.skillControl?.close?.();
		} catch {}
		ui.skillControl?.remove?.();
		ui.skillControl = null;

		try {
			ui.gskillControl?.close?.();
		} catch {}
		ui.gskillControl?.remove?.();
		ui.gskillControl = null;

		if (ui.control) ui.control.innerHTML = '';
		if (ui.arenalog) ui.arenalog.innerHTML = '';
		if (ui.historybar) ui.historybar.innerHTML = '';
		if (ui.sidebar) ui.sidebar.innerHTML = '';
		if (ui.sidebar3) ui.sidebar3.innerHTML = '';
		if (ui.cardPile) ui.cardPile.innerHTML = '';
		if (ui.discardPile) ui.discardPile.innerHTML = '';
		if (ui.special) ui.special.innerHTML = '';
		if (ui.ordering) ui.ordering.innerHTML = '';

		// 彻底清理十周年UI独立装备区（ui.equipSolts / .equips-wrap），防止上一局/上一战装备残留显示
		if (ui.equipSolts) {
			try {
				ui.equipSolts.equips?.remove?.();
				ui.equipSolts.remove?.();
			} catch {}
			ui.equipSolts.me = null;
			ui.equipSolts.equips = null;
			ui.equipSolts = null;
		}
		if (ui.mebg) {
			ui.mebg.remove?.();
			ui.mebg = null;
		}

		const oldPlayers = [...(Array.isArray(game.players) ? game.players : []), ...(Array.isArray(game.dead) ? game.dead : [])];
		const oldPlayerIds = new Set();
		for (const p of oldPlayers) {
			if (p?.playerid) {
				oldPlayerIds.add(p.playerid);
				if (lib?.playerOL?.[p.playerid] === p) {
					delete lib.playerOL[p.playerid];
				}
			}
			try {
				p?.node?.equips?.remove?.();
				p?.remove?.();
			} catch {}
		}
		// 清理上一场战斗旧角色写入 lib.hook 的触发器索引，避免跨战堆积脏键
		if (oldPlayerIds.size && lib?.hook) {
			for (const key of Object.keys(lib.hook)) {
				if (key === 'globalskill') continue;
				const sep = key.indexOf('_');
				if (sep > 0 && oldPlayerIds.has(key.slice(0, sep))) {
					delete lib.hook[key];
				}
			}
		}

		if (ui.arena) {
			ui.arena
				.querySelectorAll('.player, .card, .card.thrown, #me, #mebg, .hand-wrap, .equips-wrap, #handcards2, .hand-tip')
				.forEach(el => el.remove());
		}
		if (ui.me) {
			ui.me.remove?.();
			ui.me = null;
		}
		if (ui.handcards1Container) {
			ui.handcards1Container.remove?.();
			ui.handcards1Container = null;
		}
		if (ui.handcards2Container) {
			ui.handcards2Container.remove?.();
			ui.handcards2Container = null;
		}
		ui.handcards1 = null;
		ui.handcards2 = null;
		if (ui.playerids) {
			ui.playerids.remove?.();
			ui.playerids = null;
		}

		try {
			lib?.clearAllSkillDisplay?.();
		} catch {}
		if (Array.isArray(window.decadeUI?.statics?.handTips)) {
			for (const tip of window.decadeUI.statics.handTips) {
				try {
					tip?.hide?.();
					tip?.remove?.();
				} catch {}
			}
			window.decadeUI.statics.handTips.length = 0;
		}

		game.players = [];
		game.dead = [];
		game.me = null;
		game.zhu = null;
		game.roundNumber = 0;
		game.phaseNumber = 0;
		game.shuffleNumber = 0;
		game.allRoundNumber = 0;
		try {
			game.updateRoundNumber?.();
		} catch {}

		this.activeEncounter = null;
		this.activeNode = null;
		this._currentPhaseEvent = null;
		this._rootBattleParentEvent = null;

		this.toggleDecadeCombatUI(Boolean(showCombatUI));
	}

	/**
	 * 在浮层（大厅/地图/商店）与真实战斗之间切换十周年 UI 冗余控件可见性
	 */
	toggleDecadeCombatUI(show) {
		const selectors = ['#system2', '.lbtn-paixu', '.lbtn-controls', '.latn-jilu'];
		for (const sel of selectors) {
			document.querySelectorAll(sel).forEach(el => {
				if (show) {
					el.style.removeProperty('display');
				} else {
					el.style.setProperty('display', 'none', 'important');
				}
			});
		}
	}

	/**
	 * 确保无名杀原生默认牌堆在每次开战前都已同步填充完毕
	 */
	_ensureNativeCardPileReady() {
		const { ui, _status } = this;
		if (ui.cardPile && ui.cardPile.childElementCount === 0) {
			delete _status.waitingForCards;
			ui.create.cards();
		}
	}

	/**
	 * 准备指定地图节点的战场（使用无名杀默认牌堆与原生血量）
	 */
	prepareBattle(runState, node, hudCallbacks = {}, cachedEncounter = null) {
		const { lib, game, _status } = this;

		// 先彻底清理旧战场，再挂载本次遭遇配置并通过无名杀原生 prepareArena 生成玩家与默认牌堆
		this.resetArenaState(true);
		this.activeNode = node;
		this.activeEncounter = cachedEncounter
			? JSON.parse(JSON.stringify(cachedEncounter))
			: buildEncounterConfig(runState, node, this.getEnemyCharacterPool(), lib);
		this.lastOutcome = null;

		const totalPlayers = 1 + this.activeEncounter.enemies.length;
		game.prepareArena(totalPlayers);
		this._ensureNativeCardPileReady();
		// 首次 prepareArena() 会运行 game.finishCards() 将所有 _ 开头规则技能注册进 lib.skill.global，
		// 在此之后（且在装配角色技能之前）捕获真正的全局技能基线
		if (!this._baselineGlobalSkills) {
			this._baselineGlobalSkills = new Set(Array.isArray(lib?.skill?.global) ? lib.skill.global : []);
		}

		if (
			window.decadeUI &&
			Array.isArray(window.decadeUI.bodySensor?.events) &&
			window.decadeUI.bodySensor.events.length > 2
		) {
			window.decadeUI.bodySensor.events.pop();
		}

		// 初始化玩家与敌方角色
		const enemiesCfg = this.activeEncounter.enemies;
		const nativeSkills = new Set(getCharacterNativeSkills(runState.character, lib));
		const startHujia = (runState.baseHujia || 0) + (runState.nextBattleHujia || 0);
		runState.nextBattleHujia = 0;

		let enemyIdx = 0;
		for (const p of game.players) {
			p.getId();
			if (p === game.me) {
				p.init(runState.character);
				p.maxHp = runState.maxHp;
				p.hp = Math.min(runState.hp, runState.maxHp);
				p.hujia = startHujia;
				p.side = true;
				p.identity = 'friend';
				p.setIdentity('友');
				p.isZhu = true;
				p.identityShown = true;
				p.ai.shown = 1;
				game.zhu = p;

				// 装配命途核心技与已习得额外技能
				for (const skillId of getOwnedSkillIds(runState)) {
					if (nativeSkills.has(skillId)) continue;
					if (lib.skill?.[skillId]) {
						p.addSkill(skillId);
					}
				}
				p.update();
			} else {
				const cfg = enemiesCfg[enemyIdx++] || enemiesCfg[0];
				p.init(cfg.charId);
				p.maxHp = cfg.maxHp;
				p.hp = cfg.maxHp;
				p.hujia = cfg.hujia || 0;
				p.side = false;
				p.identity = 'fan';
				p.setIdentity(cfg.isBoss ? '首领' : cfg.isElite ? '精英' : '敌');
				p.identityShown = true;
				p.ai.shown = 1;
				p.yyjlIsBoss = Boolean(cfg.isBoss);
				p.yyjlIsElite = Boolean(cfg.isElite);
				p.yyjlBossId = cfg.bossId || null;
				p.yyjlTwoPhase = Boolean(cfg.twoPhase);
				p.yyjlPhase2Hp = cfg.phase2Hp || 0;
				p.yyjlAffixes = cfg.affixes || [];
				p.yyjlExtraStartDraw = cfg.extraStartDraw || 0;
				for (const sk of cfg.extraSkills || []) {
					p.addSkill(sk);
				}
				if (cfg.displayName && p.node?.name) {
					p.node.name.innerHTML = cfg.displayName;
				}
				p.update();
			}
		}

		_status.yyjlBattleActive = true;
		_status.gameStarted = true;
		document.body.dataset.yyjlBattle = '1';
		hudCallbacks.onBattleStart?.(this.activeEncounter);
		return this.activeEncounter;
	}

	/**
	 * 在无名杀主事件协程内运行可干净退出的单场战斗循环
	 */
	async runBattleLoop(parentEvent) {
		const { game, lib, ui, get, _status } = this;
		const run = _status.yyjlRun;
		this._rootBattleParentEvent = parentEvent;
		game.syncState();

		try {
			// 决定先手角色：精英战与 Boss 战由敌方（优先首领/精英）先手，普通战由玩家先手
			const isEnemyFirst = this.activeNode?.type === 'elite' || this.activeNode?.type === 'boss';
			const firstEnemy =
				game.players.find(p => p !== game.me && p.yyjlIsBoss) ||
				game.players.find(p => p !== game.me && p.yyjlIsElite) ||
				game.players.find(p => p !== game.me);
			const firstActor = isEnemyFirst && firstEnemy ? firstEnemy : game.me;

			// 分配座次（先手角色为 1 号位）
			let seatNum = 1;
			let seatCursor = firstActor;
			while (seatCursor && seatCursor.getSeatNum() === 0 && seatNum <= game.players.length + 1) {
				seatCursor.setSeatNum(seatNum++);
				seatCursor = seatCursor.next;
			}

			// 开局摸牌：走无名杀原生 game.gameDraw（使用 directgain、设置 _start_cards、触发 gameDrawEnd 并将 _status.gameDrawed 置为 true）
			const playerExtraDraw = Number(run?.boons?.boon_start_draw || 0);
			if (_status.yyjlBattleActive) {
				await game.gameDraw(firstActor, p => 4 + (p === game.me ? playerExtraDraw : p.yyjlExtraStartDraw || 0));
			}
			// 兜底确保 _status.gameDrawed 为 true，避免引擎 GameEvent.trigger 拦截 lose/gain/loseAsync/equip/addJudge/addToExpansion
			if (_status.yyjlBattleActive && !_status.gameDrawed) {
				_status.gameDrawed = true;
			}

			// 开局自动装配开局装备契约（优先从牌堆取出同名装备，不足时生成）
			if (_status.yyjlBattleActive && game.me?.isAlive() && run?.startEquips) {
				for (const equipCardName of Object.values(run.startEquips)) {
					if (!_status.yyjlBattleActive) break;
					if (!equipCardName || !lib.card?.[equipCardName]) continue;
					let card = Array.from(ui.cardPile?.childNodes || []).find(c => c.name === equipCardName);
					if (!card) {
						card = game.createCard2(equipCardName, 'spade', 5);
					}
					if (card) {
						await game.me.equip(card);
					}
				}
			}

			// 遗物【天机锦囊袋】：开局获得 1 张【无中生有】
			if (_status.yyjlBattleActive && game.me?.isAlive() && run?.relics?.includes('yyjl_relic_tactic_pouch')) {
				const wuzhong = game.createCard2('wuzhong', 'heart', 7);
				await game.me.gain(wuzhong, 'gain2');
			}

			if (_status.yyjlBattleActive) {
				await parentEvent.trigger('gameStart');
			}

			if (_status.yyjlBattleActive && isEnemyFirst && firstActor !== game.me) {
				game.log(
					'#y【先手压制】',
					firstActor,
					this.activeNode?.type === 'boss' ? '在首领战中抢得先手！' : '在精英战中抢得先手！'
				);
			}

			const findNextInOrder = fromPlayer => {
				const allPlayers = game.players
					.slice(0)
					.concat(game.dead)
					.sort((a, b) => parseInt(a.dataset.position) - parseInt(b.dataset.position));
				if (!allPlayers.length) return null;
				const pos = parseInt(fromPlayer?.dataset?.position);
				for (const p of allPlayers) {
					if (parseInt(p.dataset.position) > pos) {
						return p;
					}
				}
				return allPlayers[0];
			};

			// 轮次驱动：严格对齐无名杀原生 phaseLoop 与 phase 的轮次逻辑
			// 由原生 phase 自动维护 game.roundNumber、globalHistory.isRound 与 roundStart，避免重复加轮数与重复触发 roundStart
			let current = firstActor;
			_status.roundStart = firstActor;
			_status.lastPhasedPlayer = undefined;
			game.roundNumber = 0;
			game.phaseNumber = 0;
			while (_status.yyjlBattleActive) {
				if (!current || !game.players.some(p => p.isAlive())) break;
				if (game.players.includes(current) && current.isAlive()) {
					lib.onphase.forEach(fn => {
						try {
							fn();
						} catch {}
					});
					const phaseEvt = current.phase();
					parentEvent.next.remove(phaseEvt);

					let isRoundEnd = false;
					if (lib.onround.every(fn => fn(phaseEvt, current))) {
						isRoundEnd = _status.roundSkipped;
						if (_status.isRoundFilter) {
							isRoundEnd = _status.isRoundFilter(phaseEvt, current);
						} else if (_status.seatNumSettled) {
							const seatNum = current.getSeatNum();
							if (seatNum != 0) {
								if (
									get.itemtype(_status.lastPhasedPlayer) != 'player' ||
									seatNum < _status.lastPhasedPlayer.getSeatNum()
								) {
									isRoundEnd = true;
								}
							}
						} else if (current == _status.roundStart) {
							isRoundEnd = true;
						}
						if (isRoundEnd && _status.globalHistory.some(i => i.isRound)) {
							game.log();
							await parentEvent.trigger('roundEnd');
							if (!_status.yyjlBattleActive) break;
						}
					}

					parentEvent.next.push(phaseEvt);
					this._currentPhaseEvent = phaseEvt;
					await phaseEvt;
					this._currentPhaseEvent = null;

					this.checkBattleResult();
					if (!_status.yyjlBattleActive) break;
				}

				await parentEvent.trigger('phaseOver');
				if (!_status.yyjlBattleActive) break;

				current = findNextInOrder(current);
			}
		} finally {
			this._currentPhaseEvent = null;
			this._rootBattleParentEvent = null;
		}

		if (!this.lastOutcome) {
			this._buildOutcome(game.me && game.me.isAlive());
		}
		this.toggleDecadeCombatUI(false);
		return this.lastOutcome;
	}

	/**
	 * 由 mode.js 的 game.checkResult() 调用，实时检查战斗胜负
	 */
	checkBattleResult() {
		const { game, _status } = this;
		if (!_status.yyjlBattleActive) return;

		const meAlive = game.me && game.me.isAlive();
		const enemiesAlive = game.players.some(p => p !== game.me && p.isAlive());

		if (!meAlive) {
			this._finishBattle(false);
		} else if (!enemiesAlive) {
			this._finishBattle(true);
		}
	}

	_buildOutcome(victory) {
		const { lib, game, _status } = this;
		const run = _status.yyjlRun;
		const node = this.activeNode;
		const remainingHp = game.me ? Math.max(0, game.me.hp) : 0;
		let reward = null;

		if (victory && run && node) {
			run.stats.battlesWon += 1;
			if (node.type === 'elite') run.stats.elitesWon += 1;
			if (node.type === 'boss') run.stats.bossesWon += 1;

			const baseGold =
				node.type === 'boss'
					? 95 + run.act * 15
					: node.type === 'elite'
					? 36 + Math.floor(Math.random() * 14)
					: 18 + Math.floor(Math.random() * 10);
			const gold = run.relics.includes('yyjl_relic_gilded_coin')
				? Math.round(baseGold * 1.25)
				: baseGold;

			const isSpecial = node.type === 'elite' || node.type === 'boss';
			const offers = rollRewardBoons(run, lib, 3, isSpecial);
			let relic = null;
			if (node.type === 'elite') {
				relic = rollRandomRelic(run.relics, ['common', 'uncommon', 'rare']);
			} else if (node.type === 'boss') {
				relic = rollRandomRelic(run.relics, ['boss', 'rare', 'uncommon']);
			}

			// 战备道具掉落：普通 35% / 精英 65% / Boss 100%
			const supplyChance = node.type === 'boss' ? 1 : node.type === 'elite' ? 0.65 : 0.35;
			const supply =
				Math.random() < supplyChance
					? rollRandomSupply(isSpecial ? ['uncommon', 'rare', 'common'] : ['common', 'uncommon'])
					: null;

			// 战后回血：仅击败 Boss 后默认 +1 血（A10+ 取消默认回血）+ 晨露圣杯 +1 + 星泉余韵 +1
			const basePostHeal = node.type === 'boss' && (run.ascension || 0) < 10 ? 1 : 0;
			const relicHeal = run.relics.includes('yyjl_relic_dawn_chalice') ? 1 : 0;
			const boonHeal = Number(run.boons?.boon_post_heal || 0);
			const totalPostHeal = basePostHeal + relicHeal + boonHeal;
			const preHealHp = Math.max(1, remainingHp);
			const finalHp = Math.min(run.maxHp, preHealHp + totalPostHeal);
			const actualHealed = Math.max(0, finalHp - preHealHp);

			reward = {
				gold,
				offers,
				relic,
				supply,
				postHeal: actualHealed,
				isBoss: node.type === 'boss',
			};
			run.hp = finalHp;
		}

		this.lastOutcome = {
			victory,
			reward,
			remainingHp,
			node,
		};
		return this.lastOutcome;
	}

	_finishBattle(victory) {
		const { _status } = this;
		if (!_status.yyjlBattleActive) return;
		_status.yyjlBattleActive = false;
		this._buildOutcome(victory);
		this._unwindCurrentPhase();
	}

	/**
	 * 战斗中途主动中止（如点击顶部“大厅”），安全卸载事件栈并返回
	 */
	abortBattle() {
		const { game, ui, _status } = this;
		_status.yyjlBattleActive = false;
		_status.imchoosing = false;
		this.lastOutcome = { aborted: true, victory: false, reward: null, node: this.activeNode };
		this._unwindCurrentPhase();
		try {
			ui.clear?.();
		} catch {}
		if (_status.paused2) {
			game.resume2?.();
		}
		if (_status.paused) {
			game.resume?.();
		}
	}

	_createSafeCancelResult() {
		return {
			bool: false,
			links: [],
			cards: [],
			targets: [],
			buttons: [],
			cost_data: null,
			control: 'cancel2',
			index: -1,
		};
	}

	_unwindCurrentPhase() {
		const { _status } = this;
		const stopEvent = this._rootBattleParentEvent || null;
		const toUnwind = [];
		const seen = new Set();

		const addEvt = evt => {
			if (!evt || seen.has(evt)) return;
			if (evt === stopEvent || evt.name === 'game') return;
			seen.add(evt);
			toUnwind.push(evt);
		};

		// 1. 沿 eventStack 从栈顶向下收集本次战斗中所有挂起与外层事件
		const stack = _status.event?.manager?.eventStack;
		if (Array.isArray(stack) && stack.length) {
			for (let i = stack.length - 1; i >= 0; i--) {
				const evt = stack[i];
				if (!evt || evt === stopEvent || evt.name === 'game') break;
				addEvt(evt);
				if (this._currentPhaseEvent && evt === this._currentPhaseEvent) break;
			}
		}

		// 2. 沿 parent 链兜底补齐（兼容 tempEvent 等场景）
		let evt = _status.event;
		let guard = 0;
		while (evt && evt !== stopEvent && evt.name !== 'game' && guard++ < 64) {
			addEvt(evt);
			if (this._currentPhaseEvent && evt === this._currentPhaseEvent) break;
			evt = evt.parent;
		}
		if (this._currentPhaseEvent) {
			addEvt(this._currentPhaseEvent);
		}

		// 3. 为所有被中断的事件（含排队在 next/after 中尚未启动的子事件）补齐安全取消 result 并关闭残余触发，
		//    防止异步技能在无 await 排队子事件后、因战局结束被截断导致 await .forResult() 拿到 undefined 报错
		const sanitizeEvt = targetEvt => {
			if (!targetEvt || typeof targetEvt !== 'object') return;
			if (!targetEvt.result || typeof targetEvt.result !== 'object') {
				targetEvt.result = this._createSafeCancelResult();
			}
			if (!targetEvt._result || typeof targetEvt._result !== 'object') {
				targetEvt._result = this._createSafeCancelResult();
			}
			try {
				targetEvt.dialog?.close?.();
			} catch {}
			targetEvt.untrigger?.(true);
			targetEvt._triggered = 5;
			targetEvt.finish?.();
		};

		for (const item of toUnwind) {
			if (Array.isArray(item.after)) {
				for (const afterEvt of item.after) {
					sanitizeEvt(afterEvt);
				}
				item.after.length = 0;
			}
			if (Array.isArray(item.next)) {
				for (let i = 0; i < item.next.length; i++) {
					sanitizeEvt(item.next[i]);
				}
				if (item.next.length > 1) {
					item.next.length = 1;
				}
			}
			if (item.next && !item.next._yyjlAbortPushWrapped) {
				const origPush = item.next.push.bind(item.next);
				item.next.push = (...children) => {
					for (const child of children) {
						sanitizeEvt(child);
					}
					return origPush(...children);
				};
				item.next._yyjlAbortPushWrapped = true;
			}
			sanitizeEvt(item);
		}
	}
}
