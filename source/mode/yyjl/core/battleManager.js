/**
 * 《永夜将临》v2 无刷新战斗管理器
 * 完全沿用无名杀原生默认牌堆与原生血量尺度，负责：
 * - 地图节点转真实无名杀战斗、清理上一场状态、确保原生默认牌堆就绪
 * - 装配命途核心技 / 额外技能 / 开局护甲 / 开局装备契约
 * - 胜负拦截、战后自动微回血与混合 3 选 1 奖励结算
 */

import { buildEncounterConfig, getBattleBountyDef } from '../data/enemies.js';
import { rollSkillOffers, rollZhanfaOffers, getCharacterNativeSkills } from '../data/boons.js';
import { computeZhanfaBonds } from '../data/bonds.js';
import { rollRandomRelic, rollBossRelicChoices } from '../data/relics.js';
import { rollRandomSupply } from '../data/supplies.js';
import { resetEnchantMap } from '../data/enchantments.js';
import {
	getWeatherDef,
	grantShadowCards,
	pickEnabledEquipSlot,
	disablePlayerEquipSlot,
} from '../data/curses.js';
import {
	getOwnedSkillIds,
	getOwnedZhanfaIds,
	ensureSquadNormalized,
	syncActiveSquadMember,
} from './runState.js';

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
		this._abortIgnoreErrorGuard = null;
		// 延迟到首次 game.prepareArena() -> game.finishCards() 执行后再捕获基线全局技能，
		// 避免把尚未注册进 lib.skill.global 的 _ 开头全局规则技能误删
		this._baselineGlobalSkills = null;
		this._installDecadeTargetEffectGuard();
	}

	/**
	 * 兜底清理十周年UI在永夜将临战斗中因异步加载/延时竞态残留的选目标循环骨骼动画（不改动十周年UI本体）
	 */
	_installDecadeTargetEffectGuard() {
		const { lib, _status } = this;
		if (!lib?.hooks) return;
		if (!Array.isArray(lib.hooks.uncheckTarget)) {
			lib.hooks.uncheckTarget = [];
		}
		if (lib.hooks.uncheckTarget.some(fn => fn?._yyjlDecadeTargetGuard)) return;

		const cleanupTargetSpines = target => {
			if (!_status.yyjlBattleActive || !target) return;
			const anim = window.decadeUI?.animation;
			if (!anim) return;
			const isSelectable = Boolean(target.classList?.contains?.('selectable'));
			if (target.ChupaizhishiXid && !isSelectable) {
				try {
					anim.stopSpine?.(target.ChupaizhishiXid);
				} catch {}
				delete target.ChupaizhishiXid;
			}
			if (Array.isArray(anim.nodes)) {
				for (const node of anim.nodes) {
					if (!node || node.completed || !node.loop) continue;
					const ref = node.referNode;
					if (
						(ref === target && !isSelectable) ||
						(ref instanceof HTMLElement && !ref.isConnected)
					) {
						try {
							anim.stopSpine?.(node);
						} catch {}
					}
				}
			}
		};

		const guardFn = function yyjlDecadeTargetEffectGuard(target) {
			cleanupTargetSpines(target);
			// 覆盖十周年UI 300ms 延时启动及首次按需异步加载窗口
			setTimeout(() => cleanupTargetSpines(target), 360);
		};
		guardFn._yyjlDecadeTargetGuard = true;
		lib.hooks.uncheckTarget.push(guardFn);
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
		_status.yyjlPlayerCardCountThisTurn = 0;
		_status.yyjlBloodCrownDmgUsedTurn = false;
		_status.yyjlShadowLanternDmgUsedTurn = false;
		_status.yyjlEmptyCodexUsedTurn = false;
		_status.yyjlActiveWeather = null;
		_status._yyjlBreakCrestRunning = false;
		_status.yyjlRelayHappenedThisBattle = false;
		_status.yyjlSquadSwapUsedRound = 0;
		_status.yyjlPendingSquadSwap = false;
		_status.yyjlArmorLostThisTurn = 0;
		_status.yyjlAegisCoreUsedTurn = false;
		_status.yyjlBastionSpikeCountTurn = 0;
		_status.yyjlShatterLensUsedBattle = 0;
		_status.yyjlBareHandShaUsedTurn = false;
		_status.yyjlShadowDrawUsedTurn = false;
		_status.yyjlActiveBounty = null;
		_status.yyjlBountyState = null;
		_status.yyjlStolenGoldLost = 0;
		_status.yyjlLooterBonusGold = 0;
		_status.yyjlFirstBloodRound = -1;
		_status.yyjlIronChainDrawTurn = 0;
		_status.yyjlPlayerTurnDmgDealt = 0;
		_status.yyjlPlayerMaxTurnDmg = 0;
		_status.yyjlPlayerTookHpLoss = false;
		_status.yyjlBattleBreaksCount = 0;
		_status.yyjlBondState = null;
		resetEnchantMap(_status);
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
				p?.classList?.remove?.('selectable', 'selected', 'target', 'glow_phase');
				p?.ChupaizhishiXObserver?.disconnect?.();
				if (p && 'ChupaizhishiXObserver' in p) delete p.ChupaizhishiXObserver;
				if (p?.ChupaizhishiXid) {
					window.decadeUI?.animation?.stopSpine?.(p.ChupaizhishiXid);
					delete p.ChupaizhishiXid;
				}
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
		// 清理十周年UI残留的骨骼动画（如选目标时的出牌指示循环特效），防止旧战斗敌方位置残留到后续战斗
		try {
			window.decadeUI?.animation?.stopSpineAll?.();
			const capAnims = window.decadeUI?.animation?.cap?.animations;
			if (Array.isArray(capAnims)) {
				for (const ap of capAnims) {
					ap?.stopSpineAll?.();
				}
			}
		} catch {}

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

		if (this._abortIgnoreErrorGuard && lib?.config) {
			lib.config.ignore_error = this._abortIgnoreErrorGuard.prev;
			this._abortIgnoreErrorGuard = null;
		}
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
	prepareBattle(runState, node, hudCallbacks = {}, cachedEncounter = null, buildOptions = null) {
		const { lib, game, _status } = this;

		// 先彻底清理旧战场，再挂载本次遭遇配置并通过无名杀原生 prepareArena 生成玩家与默认牌堆
		this.resetArenaState(true);
		this.activeNode = node;
		this.activeEncounter = cachedEncounter
			? JSON.parse(JSON.stringify(cachedEncounter))
			: buildEncounterConfig(runState, node, this.getEnemyCharacterPool(), lib, buildOptions);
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
		ensureSquadNormalized(runState);
		const enemiesCfg = this.activeEncounter.enemies;
		const nativeSkills = new Set(getCharacterNativeSkills(runState.character, lib));
		const startHujia = (runState.baseHujia || 0) + (runState.nextBattleHujia || 0);
		runState.nextBattleHujia = 0;
		if (this.activeEncounter.weatherId) {
			runState.encounteredWeatherIds = Array.isArray(runState.encounteredWeatherIds)
				? runState.encounteredWeatherIds
				: [];
			if (!runState.encounteredWeatherIds.includes(this.activeEncounter.weatherId)) {
				runState.encounteredWeatherIds.push(this.activeEncounter.weatherId);
			}
		}
		if (node?.type === 'monster' && this.activeEncounter.templateId) {
			runState.seenEncounterIds = Array.isArray(runState.seenEncounterIds) ? runState.seenEncounterIds : [];
			if (!runState.seenEncounterIds.includes(this.activeEncounter.templateId)) {
				runState.seenEncounterIds.push(this.activeEncounter.templateId);
			}
		} else if (node?.type === 'elite' && this.activeEncounter.templateId) {
			runState.seenEliteIds = Array.isArray(runState.seenEliteIds) ? runState.seenEliteIds : [];
			if (!runState.seenEliteIds.includes(this.activeEncounter.templateId)) {
				runState.seenEliteIds.push(this.activeEncounter.templateId);
			}
		}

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
				// 静默挂载已拥有的全部永夜战法（跳过 yyjlBan: true 的战法）
				for (const zfId of getOwnedZhanfaIds(runState)) {
					if (lib.yyZhanfa?.isYyjlBanned?.(zfId)) continue;
					if (typeof p.addYyZhanfa === 'function') {
						p.addYyZhanfa(zfId, { silent: true });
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
				// 精英 / 首领：身份文字换成右上角（距上 6px、距右 2px）的 30px 圆形图片徽章（普通「敌」保持原样）
				// 首领 / 精英徽章图片路径：各自独立，换图只需改这里对应的路径
				const rankBadgeFile = cfg.isBoss
					? 'extension/永夜之境/skin/xinx_changyeyue/溶于永昼.png'
					: cfg.isElite
					? 'extension/永夜之境/skin/xinx_changyeyue/后会无期.png'
					: null;
				if (rankBadgeFile) {
					const badgeNode = p.node.identity.firstChild;
					badgeNode.innerHTML = '';
					badgeNode.classList.add('yyjl-rank-badge');
					badgeNode.style.position = 'absolute';
					badgeNode.style.top = '6px';
					badgeNode.style.right = '2px';
					badgeNode.style.left = 'auto';
					badgeNode.style.width = '30px';
					badgeNode.style.height = '30px';
					badgeNode.style.borderRadius = '50%';
					badgeNode.style.backgroundImage = `url('${lib.assetURL}${encodeURI(rankBadgeFile)}')`;
					badgeNode.style.backgroundSize = 'cover';
					badgeNode.style.backgroundPosition = 'center';
					badgeNode.style.boxShadow = '0 1px 4px rgba(0,0,0,.65)';
				}
				p.identityShown = true;
				p.ai.shown = 1;
				p.yyjlIsBoss = Boolean(cfg.isBoss);
				p.yyjlIsElite = Boolean(cfg.isElite);
				p.yyjlBossId = cfg.bossId || null;
				p.yyjlTwoPhase = Boolean(cfg.twoPhase);
				p.yyjlPhase2Hp = cfg.phase2Hp || 0;
				p.yyjlAffixes = cfg.affixes || [];
				p.yyjlExtraStartDraw = cfg.extraStartDraw || 0;
				p.yyjlChargeSkill = cfg.chargeSkill || null;
				p.yyjlChargeMax = cfg.chargeMax || 0;
				p.yyjlCharge = 0;
				p.yyjlTurnDmgTaken = 0;
				p.yyjlBreakThreshold = Math.max(1, Number(cfg.breakThreshold) || 2);
				p.yyjlBrokenNextDraw = false;
				p.yyjlBrokenThisTurn = false;
				p.yyjlBrokenOwnPhase = null;
				p.yyjlStolenGold = 0;
				p.yyjlEscaped = false;
				p.yyjlEscalateStacks = 0;
				p.yyjlStanceMode = null;
				p.yyjlBurnMarks = 0;
				p.storage.yyjlMirroredCards = [];
				p.storage.yyjlAct3DiscardDrawTurn = 0;
				p.yyjlShadowCaster =
					(cfg.affixes || []).includes('shadowed') ||
					cfg.bossId === 'yyjl_boss_shadowhunter' ||
					cfg.bossId === 'yyjl_boss_voidcore';
				for (const sk of cfg.extraSkills || []) {
					p.addSkill(sk);
				}
				if (cfg.displayName && p.node?.name) {
					p.node.name.innerHTML = cfg.displayName;
				}
				p.update();
				// 若首领指定了独立原画角色（如长夜月使用 xinxnew_changyeyue 原画但保留 xinx_changyeyue/随机武将技能）
				if ((cfg.avatarChar || cfg.avatarImage) && p.node?.avatar) {
					if (
						cfg.avatarChar &&
						lib.character?.[cfg.avatarChar] &&
						typeof p.node.avatar.setBackground === 'function'
					) {
						p.node.avatar.setBackground(cfg.avatarChar, 'character');
					} else if (cfg.avatarImage && typeof p.node.avatar.setBackgroundImage === 'function') {
						p.node.avatar.setBackgroundImage(cfg.avatarImage);
					}
					p.node.avatar.show?.();
				}
			}
		}

		_status.yyjlActiveWeather = this.activeEncounter.weatherId || null;
		_status.yyjlActiveBounty = this.activeEncounter.bountyId || null;
		_status.yyjlBountyState = _status.yyjlActiveBounty
			? { id: _status.yyjlActiveBounty, completed: false, failed: false }
			: null;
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
			// 决定先手角色：精英/首领战由敌方先手；普通战（除第 1 幕第 1 层外）按遭遇配置随机座次
			const isEliteOrBoss = this.activeNode?.type === 'elite' || this.activeNode?.type === 'boss';
			const firstEnemy =
				game.players.find(p => p !== game.me && p.yyjlIsBoss) ||
				game.players.find(p => p !== game.me && p.yyjlIsElite) ||
				game.players.find(p => p !== game.me);
			let firstActor = game.me;
			if (isEliteOrBoss && firstEnemy) {
				firstActor = firstEnemy;
			} else if (this.activeNode?.type === 'monster') {
				const rawIdx =
					typeof this.activeEncounter?.firstActorIndex === 'number'
						? this.activeEncounter.firstActorIndex
						: 0;
				const clampedIdx = Math.max(0, Math.min(game.players.length - 1, Math.floor(rawIdx)));
				firstActor = game.players[clampedIdx] || game.me;
			}
			const isEnemyFirst = firstActor !== game.me;

			// 分配座次（先手角色为 1 号位）
			let seatNum = 1;
			let seatCursor = firstActor;
			while (seatCursor && seatCursor.getSeatNum() === 0 && seatNum <= game.players.length + 1) {
				seatCursor.setSeatNum(seatNum++);
				seatCursor = seatCursor.next;
			}
			_status.seatNumSettled = true;

			// 普通战斗随机座次后手护佑：仅玩家处于 3 号位及以后时生效，开局额外摸 2 张牌
			const playerSeatNum = game.me?.getSeatNum?.() || 1;
			const hasLateSeatBonus = this.activeNode?.type === 'monster' && playerSeatNum >= 3;
			const lateSeatBonusDraw = hasLateSeatBonus ? 2 : 0;

			// 开局摸牌：走无名杀原生 game.gameDraw（使用 directgain、设置 _start_cards、触发 gameDrawEnd 并将 _status.gameDrawed 置为 true）
			const playerExtraDraw = Number(run?.boons?.boon_start_draw || 0) + lateSeatBonusDraw;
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

			// ===== 永夜战法羁绊开局结算（战报播报 & 焚雷2横置） =====
			if (_status.yyjlBattleActive && game.me?.isAlive() && run) {
				const bondSummary = computeZhanfaBonds(run.zhanfas || [], lib);
				if (bondSummary.active.length) {
					const activeText = bondSummary.active
						.map(b => `${b.name}(${b.activeTier})`)
						.join(' · ');
					game.log('#p【战法羁绊】', `#y${activeText}`);
				}
				if ((bondSummary.byId.element?.activeTier || 0) >= 2) {
					const unlinkedEnemies = game.filterPlayer(
						p => p !== game.me && p.isAlive() && !p.isLinked?.()
					);
					const target = unlinkedEnemies.randomGet();
					if (target) {
						game.log(game.me, '触发', '#y【羁绊·焚雷(2)】', '：开局横置', target);
						await target.link(true);
					}
				}
			}

			// ===== v3 永夜侵蚀与战场天象开局结算（装备栏废除 & 开局【蚀影】牌） =====
			if (_status.yyjlBattleActive && game.me?.isAlive()) {
				const weatherDef = getWeatherDef(_status.yyjlActiveWeather);
				if (weatherDef) {
					game.log('#p【战场天象】', `#y${weatherDef.name}`, `：${weatherDef.desc}`);
				}

				// 1. 远征级废除装备栏（事件/契约诅咒，可在篝火净化）
				for (const cursedSlot of run?.cursedEquipSlots || []) {
					if (!_status.yyjlBattleActive) break;
					await disablePlayerEquipSlot(game.me, cursedSlot, null, { game });
				}

				// 2. 双刃剑 Boss 遗物【空匣圣典】与异象【碎兵诅咒】：开局废除武器栏与防具栏
				if (
					_status.yyjlBattleActive &&
					(run?.relics?.includes('yyjl_relic_empty_codex') ||
						(run?.anomalies || []).includes('anom_fragile_gear'))
				) {
					await disablePlayerEquipSlot(game.me, 'equip1', null, { game });
					await disablePlayerEquipSlot(game.me, 'equip2', null, { game });
				}

				// 3. 天象【碎兵风暴】：双方开局废除武器栏
				if (_status.yyjlBattleActive && _status.yyjlActiveWeather === 'weather_shatter_arms') {
					for (const p of game.players) {
						if (p.isAlive()) {
							await disablePlayerEquipSlot(p, 'equip1', null, { game });
						}
					}
				}

				// 3.2 天象【遗兵古库】：开局全场每名角色随机装备 1 件基础武器或防具（不覆盖玩家开局契约，冲突时改摸 1 牌）
				if (_status.yyjlBattleActive && _status.yyjlActiveWeather === 'weather_armory_drop') {
					const armoryPool = [
						'qinggang',
						'hanbing',
						'guanshi',
						'zhangba',
						'zhuge',
						'bagua',
						'renwang',
						'tengjia',
						'baiyin',
					].filter(name => Boolean(lib.card?.[name]));
					for (const p of game.players) {
						if (!_status.yyjlBattleActive || !p.isAlive()) continue;
						const shuffled = [...armoryPool].sort(() => Math.random() - 0.5);
						let equipped = false;
						for (const cardName of shuffled) {
							const subtype = lib.card[cardName]?.subtype || 'equip1';
							const slotNum = parseInt(String(subtype).replace('equip', ''), 10) || 1;
							const isDisabled =
								(typeof p.isDisabled === 'function' && p.isDisabled(subtype)) ||
								(typeof p.isDisabledEquip === 'function' && p.isDisabledEquip(subtype));
							if (isDisabled || p.getEquip(slotNum)) continue;
							const card = game.createCard2(cardName, 'spade', 5);
							if (card) {
								await p.equip(card);
								equipped = true;
								break;
							}
						}
						if (!equipped) {
							await p.draw(1);
						}
					}
				}

				// 3.4 天象【铁索连营】或敌方【焚锁】词条：开局全场角色进入连环状态
				const hasChainedEnemy = game.players.some(
					p => p !== game.me && p.isAlive() && (p.yyjlAffixes || []).includes('chained')
				);
				if (
					_status.yyjlBattleActive &&
					(_status.yyjlActiveWeather === 'weather_iron_chain' || hasChainedEnemy)
				) {
					game.log('#r【铁索连环】', '全场所有角色进入横置连环状态！');
					for (const p of game.players) {
						if (p.isAlive() && !p.isLinked()) {
							await p.link(true);
						}
					}
				}

				// 3.6 天象【天雷降世】：开局向 1 号位判定区置入 1 张【闪电】
				if (
					_status.yyjlBattleActive &&
					_status.yyjlActiveWeather === 'weather_lightning_sky' &&
					firstActor?.isAlive() &&
					lib.card?.shandian &&
					!firstActor.hasJudge('shandian')
				) {
					const shandian = game.createCard2('shandian', 'spade', 1);
					if (shandian) {
						game.log('#b【天象·天雷降世】', firstActor, '的判定区被置入 1 张【闪电】！');
						await firstActor.addJudge(shandian);
					}
				}

				// 4. Boss 专属开局废除装备栏 & A16+ 精英/首领战临时废除 1 装备栏
				const activeBossIds =
					Array.isArray(this.activeEncounter?.bossIds) && this.activeEncounter.bossIds.length
						? this.activeEncounter.bossIds
						: [this.activeEncounter?.bossId].filter(Boolean);
				if (_status.yyjlBattleActive && activeBossIds.includes('yyjl_boss_armbreaker')) {
					await disablePlayerEquipSlot(game.me, 'equip1', null, { game });
				}
				if (_status.yyjlBattleActive && activeBossIds.includes('yyjl_boss_voidcore')) {
					const slot = pickEnabledEquipSlot(game.me);
					if (slot) await disablePlayerEquipSlot(game.me, slot, null, { game });
				}
				if (
					_status.yyjlBattleActive &&
					(run?.ascension || 0) >= 16 &&
					(this.activeNode?.type === 'elite' || this.activeNode?.type === 'boss')
				) {
					const slot = pickEnabledEquipSlot(game.me);
					if (slot) {
						game.log('#p【A16 永夜压制】', '敌方威压锁闭了你的 1 个装备栏！');
						await disablePlayerEquipSlot(game.me, slot, null, { game });
					}
				}

				// 5. 汇总开局【蚀影】牌数量（A6/A20 + 远征诅咒 + 噬影提灯 + 蚀影敌方 + 特定首领）
				let openingShadows = 0;
				const shadowSources = [];
				const asc = run?.ascension || 0;
				if (asc >= 6) {
					openingShadows += 1;
					shadowSources.push('A6 永夜侵蚀 +1');
				}
				if (asc >= 20) {
					openingShadows += 1;
					shadowSources.push('A20 永夜终临 +1');
				}
				if ((run?.anomalies || []).includes('anom_endless_shadow')) {
					openingShadows += 1;
					shadowSources.push('异象·永夜漫潮 +1');
				}
				const persistentShadowCurse = Number(run?.startShadowCount || 0);
				if (persistentShadowCurse > 0) {
					openingShadows += persistentShadowCurse;
					shadowSources.push(`事件持久侵蚀 +${persistentShadowCurse}`);
				}
				const nextBattleShadowExtra = Number(run?.nextBattleShadowCount || 0);
				if (nextBattleShadowExtra > 0) {
					openingShadows += nextBattleShadowExtra;
					shadowSources.push(`下场额外侵蚀 +${nextBattleShadowExtra}`);
				}
				if (run) run.nextBattleShadowCount = 0;
				if (run?.relics?.includes('yyjl_relic_shadow_lantern')) {
					openingShadows += 2;
					shadowSources.push('遗物·噬影提灯 +2');
				}
				const shadowedEnemies = game.players.filter(
					p => p !== game.me && p.isAlive() && (p.yyjlAffixes || []).includes('shadowed')
				).length;
				if (shadowedEnemies > 0) {
					openingShadows += 1;
					shadowSources.push('敌方蚀影词条 +1');
				}
				if (activeBossIds.includes('yyjl_boss_shadowhunter')) {
					openingShadows += 1;
					shadowSources.push('首领·蚀影猎手 +1');
				}
				if (activeBossIds.includes('yyjl_boss_voidcore')) {
					openingShadows += 2;
					shadowSources.push('首领·万寂古神 +2');
				}

				// 合理上限保护（单局开局最多 4 张【蚀影】，避免直接锁死手牌体验）
				openingShadows = Math.min(4, openingShadows);
				if (_status.yyjlBattleActive && openingShadows > 0) {
					game.log(
						'#p【开局永夜侵蚀】',
						`共 ${openingShadows} 张【蚀影】`,
						`（来源：${shadowSources.join('、')}${openingShadows >= 4 ? '，触发 4 张上限' : ''}）`
					);
					await grantShadowCards(game.me, openingShadows, { game }, '开局永夜侵蚀');
				}
			}

			if (_status.yyjlBattleActive) {
				await parentEvent.trigger('gameStart');
			}

			if (_status.yyjlBattleActive && isEnemyFirst && firstActor !== game.me) {
				if (this.activeNode?.type === 'monster') {
					if (hasLateSeatBonus) {
						game.log(
							'#y【随机座次】',
							`本战你位于 ${playerSeatNum} 号位（由`,
							firstActor,
							'先手），触发',
							'#g【后手护佑】',
							'：开局额外摸 2 张牌！'
						);
						_status.yyjlShowBattleToast?.(`随机座次：你在 ${playerSeatNum} 号位，触发后手护佑（摸牌 +2）`);
					} else {
						game.log(
							'#y【随机座次】',
							`本战你位于 ${playerSeatNum} 号位，由`,
							firstActor,
							'先手行动！'
						);
						_status.yyjlShowBattleToast?.(`随机座次：你在 ${playerSeatNum} 号位（敌方先手）`);
					}
				} else {
					game.log(
						'#y【先手压制】',
						firstActor,
						this.activeNode?.type === 'boss' ? '在首领战中抢得先手！' : '在精英战中抢得先手！'
					);
				}
			}

			if (_status.yyjlBattleActive && _status.yyjlActiveBounty) {
				const bountyDef = getBattleBountyDef(_status.yyjlActiveBounty);
				if (bountyDef) {
					game.log('#y【战局悬赏】', `#g${bountyDef.name}`, `：${bountyDef.desc}（奖励：${bountyDef.rewardText}）`);
				}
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
		} catch (err) {
			if (!_status.yyjlBattleActive && this.lastOutcome?.aborted) {
				console.warn('[永夜将临] 中止战斗卸载事件栈时捕获残余异常（已安全忽略）:', err);
			} else {
				throw err;
			}
		} finally {
			if (this._abortIgnoreErrorGuard && this.lib?.config) {
				this.lib.config.ignore_error = this._abortIgnoreErrorGuard.prev;
				this._abortIgnoreErrorGuard = null;
			}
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
	 * 判断场上角色是否属于玩家友方（包含玩家本人及其召唤物/随从，如唤灵迷迷、幻影等）
	 */
	_isPlayerAlly(p) {
		const { game } = this;
		const me = game.me;
		if (!p || !me) return false;
		if (p === me) return true;
		if (typeof p.getMinionMaster === 'function' && p.getMinionMaster() === me) return true;
		let cur = p;
		let guard = 0;
		while (cur && guard++ < 10) {
			const master = cur.xinx_master || cur.host || cur.zombieshibian;
			if (!master) break;
			if (master === me) return true;
			cur = master;
		}
		if (typeof p.side === 'boolean' && typeof me.side === 'boolean' && p.side === me.side) return true;
		if (p.identity === 'friend') return true;
		return false;
	}

	/**
	 * 由 mode.js 的 game.checkResult() 调用，实时检查战斗胜负
	 */
	checkBattleResult() {
		const { game, _status } = this;
		if (!_status.yyjlBattleActive) return;

		const meAlive = game.me && game.me.isAlive();
		const enemiesAlive = game.players.some(p => p.isAlive() && !this._isPlayerAlly(p));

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

			// 适配 10 层紧凑地图的经济补偿：提高普通战与精英战基础金币
			const baseGold =
				node.type === 'boss'
					? 95 + run.act * 15
					: node.type === 'elite'
					? 45 + Math.floor(Math.random() * 14)
					: 24 + Math.floor(Math.random() * 11);
			let goldMult = 1;
			if ((run.ascension || 0) >= 13) goldMult *= 0.85;
			if ((run.anomalies || []).includes('anom_famine_market')) goldMult *= 0.75;
			if (run.isSoloRun) goldMult *= 1.2;
			if (run.relics.includes('yyjl_relic_gilded_coin')) goldMult *= 1.25;
			if (run.relics.includes('yyjl_relic_gambler_dice')) goldMult *= 2;
			let gold = Math.max(10, Math.round(baseGold * goldMult));

			// 窃金夜盗额外缴获与逃跑损失记录
			const looterBonusGold = Math.max(0, Number(_status.yyjlLooterBonusGold || 0));
			const stolenGoldLost = Math.max(0, Number(_status.yyjlStolenGoldLost || 0));
			if (looterBonusGold > 0) {
				gold += looterBonusGold;
			}

			// 战局悬赏结算（普通战可选副目标）
			const bountyId = _status.yyjlActiveBounty || this.activeEncounter?.bountyId || null;
			const bountyDef = getBattleBountyDef(bountyId);
			let bountyResult = null;
			let bountySpecialUpgrade = false;
			let bountySupply = null;
			let bountyExtraHeal = 0;
			if (bountyDef) {
				const rounds = game.roundNumber || 1;
				const shadowCntEnd = game.me?.getCards?.('h', c => c?.name === 'yyjl_shadow')?.length || 0;
				let completed = false;
				if (bountyDef.id === 'bounty_swift') {
					completed = rounds <= 3;
				} else if (bountyDef.id === 'bounty_unscathed') {
					completed = !_status.yyjlPlayerTookHpLoss;
				} else if (bountyDef.id === 'bounty_burst') {
					completed = (_status.yyjlPlayerMaxTurnDmg || 0) >= 3;
				} else if (bountyDef.id === 'bounty_tactician') {
					completed = (_status.yyjlBattleBreaksCount || 0) >= 1 || shadowCntEnd === 0;
				}

				if (completed) {
					if (bountyDef.id === 'bounty_swift') {
						gold += 25;
					} else if (bountyDef.id === 'bounty_unscathed') {
						bountySupply = rollRandomSupply(['common', 'uncommon']);
					} else if (bountyDef.id === 'bounty_burst') {
						bountySpecialUpgrade = true;
					} else if (bountyDef.id === 'bounty_tactician') {
						gold += 20;
						bountyExtraHeal = 1;
					}
				}
				bountyResult = {
					id: bountyDef.id,
					name: bountyDef.name,
					desc: bountyDef.desc,
					rewardText: bountyDef.rewardText,
					completed,
				};
			}

			const isEliteOrBoss = node.type === 'elite' || node.type === 'boss';
			const boostNormal =
				bountySpecialUpgrade || (run.anomalies || []).includes('anom_lone_wolf');
			const isSpecial = isEliteOrBoss || boostNormal;
			// 双刃剑 Boss 遗物【孤注骰盅】：战后奖励由 3 选 1 缩减为 2 选 1
			const offerCount = run.relics.includes('yyjl_relic_gambler_dice') ? 2 : 3;
			const rewardStages = [];
			if (isEliteOrBoss) {
				rewardStages.push({
					kind: 'skill',
					title: '武将技能 · 抉择',
					subtitle:
						node.type === 'boss'
							? '首领加护：高稀有武将技能出现率提升'
							: '精英加护：高稀有武将技能出现率提升',
					offers: rollSkillOffers(run, lib, offerCount, { boostRarity: true }),
				});
				rewardStages.push({
					kind: 'zhanfa',
					title: '永夜战法 · 抉择',
					subtitle:
						node.type === 'boss'
							? '首领加护：史诗与传说战法概率提升'
							: '精英加护：史诗与传说战法概率提升',
					boostRarity: true,
					offerCount,
					offers: rollZhanfaOffers(run, lib, offerCount, { boostRarity: true }),
				});
			} else {
				rewardStages.push({
					kind: 'zhanfa',
					title: '永夜战法 · 抉择',
					subtitle: boostNormal
						? '悬赏/异象加护：史诗与传说战法概率提升'
						: '选择 1 项永夜战法加入构筑（不占技能槽）',
					boostRarity: boostNormal,
					offerCount,
					offers: rollZhanfaOffers(run, lib, offerCount, { boostRarity: boostNormal }),
				});
			}
			const offers = rewardStages[0]?.offers || [];
			let relic = null;
			let bossRelicOffers = null;
			if (node.type === 'elite') {
				relic = rollRandomRelic(run.relics, ['common', 'uncommon', 'rare']);
			} else if (node.type === 'boss') {
				if ((run.act || 1) < 3) {
					// Act 1 / Act 2 击败首领后提供「首领遗物 3 选 1」高光抉择
					const choices = rollBossRelicChoices(run.relics, 3);
					if (choices.length) {
						bossRelicOffers = choices;
					} else {
						relic = rollRandomRelic(run.relics, ['boss', 'rare', 'uncommon']);
					}
				} else {
					relic = rollRandomRelic(run.relics, ['boss', 'rare', 'uncommon']);
				}
			}

			// 战备道具掉落：普通 45%（适配 10 层节奏） / 精英 65% / Boss 100%
			const supplyChance = node.type === 'boss' ? 1 : node.type === 'elite' ? 0.65 : 0.45;
			const supply =
				Math.random() < supplyChance
					? rollRandomSupply(isSpecial ? ['uncommon', 'rare', 'common'] : ['common', 'uncommon'])
					: null;

			// 战后回血：按 Boss/A10+/遗物/强化/悬赏结算
			const basePostHeal = node.type === 'boss' && (run.ascension || 0) < 10 ? 1 : 0;
			const relicHeal = run.relics.includes('yyjl_relic_dawn_chalice') ? 1 : 0;
			const boonHeal = Number(run.boons?.boon_post_heal || 0);
			const preHealHp = Math.max(1, remainingHp);
			const baseTotalHeal = basePostHeal + relicHeal + boonHeal;
			const midHp = Math.min(run.maxHp, preHealHp + baseTotalHeal);
			let finalHp = midHp;
			let bountyShieldBonus = 0;
			if (bountyExtraHeal > 0) {
				if (midHp < run.maxHp) {
					finalHp = Math.min(run.maxHp, midHp + bountyExtraHeal);
				} else {
					run.nextBattleHujia = (run.nextBattleHujia || 0) + 1;
					bountyShieldBonus = 1;
				}
			}
			const actualHealed = Math.max(0, finalHp - preHealHp);

			reward = {
				gold,
				looterBonusGold,
				stolenGoldLost,
				bountyResult,
				bountySupply,
				bountyShieldBonus,
				offers,
				rewardStages,
				relic,
				bossRelicOffers,
				supply,
				postHeal: actualHealed,
				isBoss: node.type === 'boss',
			};
			run.hp = finalHp;
			syncActiveSquadMember(run);
			// 替补胜利后微休整（若未满血且 A<15，替补额外回复 1 点体力鼓励战前轮换）
			if ((run.ascension || 0) < 15 && Array.isArray(run.squad)) {
				for (let i = 0; i < run.squad.length; i++) {
					if (i === run.activeSquadIndex) continue;
					const bench = run.squad[i];
					if (bench && bench.alive && bench.hp > 0 && bench.hp < bench.maxHp) {
						bench.hp = Math.min(bench.maxHp, bench.hp + 1);
					}
				}
			}
			// 记录 P2 成就所需高光战绩快照
			if (node.type === 'boss') {
				const defeatedIds =
					Array.isArray(this.activeEncounter?.bossIds) && this.activeEncounter.bossIds.length
						? this.activeEncounter.bossIds
						: [this.activeEncounter?.bossId || node.bossId].filter(Boolean);
				if (defeatedIds.length) {
					run.defeatedBossIds = Array.isArray(run.defeatedBossIds) ? run.defeatedBossIds : [];
					for (const bId of defeatedIds) {
						if (bId && !run.defeatedBossIds.includes(bId)) run.defeatedBossIds.push(bId);
					}
				}
				if (remainingHp === 1) run.stats.lowHpBossWin = true;
				const shadowCnt = game.me?.getCards?.('h', c => c?.name === 'yyjl_shadow')?.length || 0;
				if (shadowCnt >= 2) run.stats.shadowBossWin = true;
				let disabledEquipCnt = 0;
				for (const slot of ['equip1', 'equip2', 'equip3', 'equip4', 'equip5']) {
					try {
						if (game.me?.isDisabled?.(slot)) disabledEquipCnt += 1;
					} catch {}
				}
				if (disabledEquipCnt >= 2) run.stats.emptyEquipBossWin = true;
			}
			if (_status.yyjlRelayHappenedThisBattle) {
				run.stats.relayWin = true;
			}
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
		const { game, ui, lib, _status } = this;
		_status.yyjlBattleActive = false;
		_status.imchoosing = false;
		this.lastOutcome = { aborted: true, victory: false, reward: null, node: this.activeNode };
		// 中止战斗并卸载挂起的异步事件栈期间，临时兜底防止强制选择类技能在被截断后抛出未捕获异常
		if (this._rootBattleParentEvent && !this._abortIgnoreErrorGuard && lib?.config) {
			this._abortIgnoreErrorGuard = { prev: lib.config.ignore_error };
			lib.config.ignore_error = true;
		}
		try {
			game.stopCountChoose?.();
		} catch {}
		this._unwindCurrentPhase();
		try {
			ui.clear?.();
		} catch {}
		if (_status.paused3) {
			_status.paused3 = false;
		}
		if (_status.paused2) {
			game.resume2?.();
		}
		if (_status.paused) {
			game.resume?.();
		}
	}

	_createSafeCancelResult(targetEvt = null) {
		const base = {
			bool: false,
			links: [],
			cards: [],
			targets: [],
			buttons: [],
			cost_data: null,
			control: 'cancel2',
			index: -1,
		};
		if (targetEvt?.name === 'chooseControl') {
			const controls = Array.isArray(targetEvt.controls) ? targetEvt.controls : [];
			// arrangeTrigger 在「选择下一个触发的技能」恢复后会读取 skillsToChoose[result.index]，
			// 若返回 index = -1 会导致 event.current 为 undefined 并在 content.js:arrangeTrigger 抛错
			if (targetEvt.arrangeSkill || targetEvt.parent?.name === 'arrangeTrigger') {
				base.control = controls.length > 0 ? controls[0] : 'cancel2';
				base.index = 0;
			} else if (controls.includes('cancel2')) {
				base.control = 'cancel2';
				base.index = controls.indexOf('cancel2');
			}
		}
		return base;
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
			const isArrangeControl =
				targetEvt.name === 'chooseControl' &&
				(targetEvt.arrangeSkill || targetEvt.parent?.name === 'arrangeTrigger');
			if (!targetEvt.result || typeof targetEvt.result !== 'object') {
				targetEvt.result = this._createSafeCancelResult(targetEvt);
			} else if (
				isArrangeControl &&
				(typeof targetEvt.result.index !== 'number' || targetEvt.result.index < 0)
			) {
				const controls = Array.isArray(targetEvt.controls) ? targetEvt.controls : [];
				targetEvt.result.index = 0;
				if (controls.length > 0 && (!targetEvt.result.control || targetEvt.result.control === 'cancel2')) {
					targetEvt.result.control = controls[0];
				}
			}
			if (!targetEvt._result || typeof targetEvt._result !== 'object') {
				targetEvt._result = this._createSafeCancelResult(targetEvt);
			}
			if (targetEvt.name === 'arrangeTrigger') {
				// 令挂起中的 arrangeTrigger 恢复后的下一轮立即停止，不再继续遍历触发列表
				if (targetEvt._trigger && typeof targetEvt._trigger === 'object') {
					targetEvt._trigger.filterStop = () => true;
				}
				if (Array.isArray(targetEvt.doing?.todoList)) {
					targetEvt.doing.todoList.length = 0;
				}
				if (Array.isArray(targetEvt.doingList)) {
					for (const doing of targetEvt.doingList) {
						if (Array.isArray(doing?.todoList)) {
							doing.todoList.length = 0;
						}
					}
				}
			}
			targetEvt.choosing = false;
			try {
				targetEvt.dialog?.close?.();
			} catch {}
			try {
				targetEvt.controlbar?.close?.();
			} catch {}
			if (Array.isArray(targetEvt.controlbars)) {
				for (const bar of targetEvt.controlbars) {
					try {
						bar?.close?.();
					} catch {}
				}
			}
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
