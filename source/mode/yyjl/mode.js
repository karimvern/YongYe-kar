/**
 * 《永夜将临》v2 模式定义与主状态机控制器
 * 无名杀原生默认牌堆 + 原生血量 + 技能/强化词条/遗物/战备道具肉鸽爬塔模式
 */

import { buildBlessingEvent, rollUnknownEvent } from './data/events.js';
import {
	createNewRunState,
	parseCharacterNativeHp,
	saveRunState,
	loadRunState,
	clearRunState,
	loadMetaProfile,
	recordRunResultDetailed,
	advanceToNextAct,
	isGachaModeEnabled,
} from './core/runState.js';
import {
	loadGachaProfile,
	prepareStarterPacks,
	grantActClearDiamonds,
	grantBonusDiamonds,
} from './core/gachaState.js';
import { registerYyjlGlobalSkills } from './core/globalSkills.js';
import { installYyjlUiSfx } from './core/uiSfx.js';
import { YyjlBattleManager } from './core/battleManager.js';
import { YyjlTopBar } from './ui/topBar.js';
import { showMapView } from './ui/mapView.js';
import { showRecruitView } from './ui/recruitView.js';
import { YyjlBattleHud } from './ui/battleHud.js';
import { showGachaHubView, showPackTearStage } from './ui/gachaView.js';
import {
	showLobbyView,
	showEventView,
	showRewardView,
	showCampfireView,
	showShopView,
	showTreasureView,
	showRunEndView,
} from './ui/roomsView.js';

export function createYyjlMode(lib, game, ui, get, ai, _status) {
	return {
		name: 'yyjl',
		start: async function (event) {
			_status.mode = 'yyjl';
			document.body.dataset.yyjlMode = '1';
			installYyjlUiSfx(lib);

			// 1. 注册全局规则、原创战技、精英词条与 Boss 技能（幂等）
			registerYyjlGlobalSkills(lib, game, ui, get, ai, _status);

			// 2. 初始化战斗管理器与常驻 UI
			const battleManager = new YyjlBattleManager(lib, game, ui, get, ai, _status);
			const battleHud = new YyjlBattleHud(lib, game, ui, _status);

			let returnToLobbyRequested = false;
			const topBar = new YyjlTopBar(lib, {
				onReturnLobby: () => {
					returnToLobbyRequested = true;
					if (_status.yyjlBattleActive) {
						battleHud.hide();
						battleManager.abortBattle();
					}
					if (typeof _status.yyjlCancelCurrentWait === 'function') {
						_status.yyjlCancelCurrentWait();
					}
				},
			});

			_status.yyjlBattleManager = battleManager;
			_status.yyjlRefreshTopBar = () => {
				const liveHp = _status.yyjlBattleActive && game.me ? game.me.hp : null;
				topBar.render(_status.yyjlRun, liveHp);
			};
			_status.yyjlRefreshSupplies = () => {
				if (_status.yyjlBattleActive) {
					battleHud.renderSupplies(_status.yyjlRun);
				}
			};
			_status.yyjlRefreshAffixBadges = () => battleHud.refreshAffixBadges();
			_status.yyjlShowBattleToast = msg => battleHud.showToast(msg);

			// 锁定 checkResult 使其始终通知 battleManager
			game.checkResult = () => battleManager.checkBattleResult();

			// 进入大厅前先隐藏十周年UI战场冗余按钮
			battleManager.toggleDecadeCombatUI(false);

			const waitPromise = executor =>
				new Promise(resolve => {
					_status.yyjlCancelCurrentWait = () => {
						_status.yyjlCancelCurrentWait = null;
						resolve({ cancelled: true });
					};
					executor(val => {
						_status.yyjlCancelCurrentWait = null;
						resolve(val);
					});
				});

			const exitToPreviousMode = () => {
				let prevMode = lib.config.yyjl_prev_mode;
				if (!prevMode || prevMode === 'yyjl') {
					try {
						prevMode = localStorage.getItem('yyjl_prev_mode');
					} catch {}
				}
				if (!prevMode || prevMode === 'yyjl' || !lib.mode?.[prevMode]) {
					prevMode = 'identity';
				}
				game.saveConfig('mode', prevMode);
				try {
					localStorage.removeItem(lib.configprefix + 'directstart');
				} catch {}
				game.reload();
			};

			// 3. 永夜将临顶层主循环
			let pendingOpenGachaHub = false;
			try {
				while (true) {
					returnToLobbyRequested = false;
					_status.yyjlRun = null;
					battleHud.hide();
					topBar.hide();
					battleManager.resetArenaState(false);

					const gachaMode = isGachaModeEnabled(lib);
					let gachaProfile = gachaMode ? loadGachaProfile(lib) : null;

					// 抽卡模式初次进入：强制先刮开/撕开 4 个初始主题卡包（永夜之始 / 杏雅三国 / 风雨如晦 / 武将修改）
					if (gachaMode && gachaProfile && !gachaProfile.starterClaimed) {
						const starterPacks = prepareStarterPacks(lib, game, gachaProfile);
						await waitPromise(done => {
							showPackTearStage({
								lib,
								game,
								mode: 'starter',
								packs: starterPacks,
								profile: gachaProfile,
								onComplete: () => done({ ok: true }),
							});
						});
						gachaProfile = loadGachaProfile(lib);
					}

					// 从通关结算页一键跳转星轨祈愿大厅
					if (gachaMode && pendingOpenGachaHub) {
						pendingOpenGachaHub = false;
						await waitPromise(done => {
							showGachaHubView({
								lib,
								game,
								onClose: () => done({ ok: true }),
							});
						});
						continue;
					}
					pendingOpenGachaHub = false;

					// Step A：大厅界面（继续远征 / 开启新远征 / 抽卡祈愿）
					const savedRun = loadRunState(lib, gachaMode);
					const metaProfile = loadMetaProfile(lib, gachaMode);

					const lobbyChoice = await waitPromise(done => {
						showLobbyView({
							lib,
							savedRun,
							metaProfile,
							gachaMode,
							gachaProfile,
							onOpenGacha: () => done({ action: 'open_gacha' }),
							onContinue: () => done({ action: 'continue', run: savedRun }),
							onStartNew: cfg => done({ action: 'new', cfg }),
							onExitMode: exitToPreviousMode,
						});
					});

					if (!lobbyChoice || lobbyChoice.cancelled) continue;

					if (lobbyChoice.action === 'open_gacha' && gachaMode) {
						await waitPromise(done => {
							showGachaHubView({
								lib,
								game,
								onClose: () => done({ ok: true }),
							});
						});
						continue;
					}

					let runState;
					if (lobbyChoice.action === 'continue' && lobbyChoice.run) {
						runState = lobbyChoice.run;
						runState.gachaMode = gachaMode;
					} else {
						clearRunState(lib, game, gachaMode);
						battleManager.resetArenaState(false);
						const { hp: baseHp, maxHp: baseMaxHp } = parseCharacterNativeHp(
							lobbyChoice.cfg.character,
							lib,
							get
						);
						const rawShield = lib.config.extension_永夜之境_yyjl_start_shield;
						const startShield =
							rawShield === undefined || rawShield === null ? 1 : Math.max(0, Number(rawShield) || 0);
						const initialBackup = lobbyChoice.cfg.initialBackup || null;
						runState = createNewRunState({
							character: lobbyChoice.cfg.character,
							pathId: lobbyChoice.cfg.pathId,
							baseHp,
							baseMaxHp,
							startShield,
							ascension: lobbyChoice.cfg.ascension || 0,
							seed: lobbyChoice.cfg.seed ?? Date.now(),
							anomalies: lobbyChoice.cfg.anomalies || [],
							trialMeta: lobbyChoice.cfg.trialMeta || null,
							initialBackup,
							gachaMode,
						});
						saveRunState(lib, game, runState, gachaMode);
					}
					const runGachaMode = Boolean(runState.gachaMode);

					_status.yyjlRun = runState;
					topBar.render(runState);

					// Step B：单局远征主循环
					while (!returnToLobbyRequested && _status.yyjlRun) {
						if (!runState.nodeCache) runState.nodeCache = {};
						if (!runState.blessingCache) runState.blessingCache = {};
						topBar.render(runState);

						// B1. 开局/跨幕赐福（持久化防 SL）
						if (runState.pendingBlessing) {
							const actKey = `act_${runState.act}`;
							if (!runState.blessingCache[actKey]) runState.blessingCache[actKey] = {};
							const blessing = buildBlessingEvent(runState, runState.blessingCache[actKey], lib);
							saveRunState(lib, game, runState);
							const res = await waitPromise(done => {
								showEventView(runState, blessing, () => done({ ok: true }));
							});
							if (res?.cancelled || returnToLobbyRequested) break;
							runState.pendingBlessing = false;
							saveRunState(lib, game, runState);
							topBar.render(runState);
						}

						// B1.5 第一幕星穹征召（随机 3 选 1 招募 1 名替补 / 放弃征召孤勇独行）
						if (runState.pendingRecruit && runState.act === 1) {
							const liveGacha = runGachaMode ? loadGachaProfile(lib) : null;
							const liveMeta = loadMetaProfile(lib, runGachaMode);
							const recRes = await waitPromise(done => {
								showRecruitView(
									runState,
									lib,
									liveGacha,
									liveMeta,
									val => done(val),
									() => saveRunState(lib, game, runState, runGachaMode)
								);
							});
							if (recRes?.cancelled || returnToLobbyRequested) break;
							runState.pendingRecruit = false;
							saveRunState(lib, game, runState, runGachaMode);
							topBar.render(runState);
						}

						// B2. 展示分支爬塔地图
						const picked = await waitPromise(done => {
							showMapView(runState, node => done({ node }), {
								lib,
								onPersist: () => saveRunState(lib, game, runState, runGachaMode),
							});
						});
						if (!picked || picked.cancelled || !picked.node || returnToLobbyRequested) break;

						const node = picked.node;
						if (!runState.nodeCache[node.id]) runState.nodeCache[node.id] = {};
						const nodeCache = runState.nodeCache[node.id];

						const markNodeCompleted = () => {
							runState.currentNodeId = node.id;
							runState.floor = node.row + 1;
							if (!runState.visitedNodeIds.includes(node.id)) {
								runState.visitedNodeIds.push(node.id);
							}
							saveRunState(lib, game, runState);
						};

						// B3. 按节点类型分发房间体验
						if (node.type === 'monster' || node.type === 'elite' || node.type === 'boss') {
							const encounter = battleManager.prepareBattle(
								runState,
								node,
								{
									onBattleStart: () => {
										battleHud.show(runState);
										topBar.render(runState, game.me?.hp, node.row + 1);
									},
								},
								nodeCache.encounter || null
							);
							if (!nodeCache.encounter) {
								nodeCache.encounter = JSON.parse(JSON.stringify(encounter));
								saveRunState(lib, game, runState);
							}

							const outcome = await battleManager.runBattleLoop(event);
							battleHud.hide();
							battleManager.resetArenaState(false);

							if (returnToLobbyRequested || outcome?.aborted) break;

							if (!outcome.victory) {
								const { profile: updatedMeta, trialSummary } = recordRunResultDetailed(
									lib,
									game,
									runState,
									false,
									runGachaMode
								);
								clearRunState(lib, game, runGachaMode);
								_status.yyjlRun = null;
								topBar.hide();
								const runEarnedDiamonds = runState.stats?.gachaDiamondsEarned || 0;
								const runEarnedPulls = runState.stats?.gachaPullsEarned || 0;
								const gachaRunSummary =
									runGachaMode && runEarnedDiamonds > 0
										? {
												awarded: runEarnedDiamonds,
												pulls: runEarnedPulls,
												balance: loadGachaProfile(lib).diamonds,
												clearedActs: Array.isArray(runState.gachaRewardedActs)
													? [...runState.gachaRewardedActs]
													: [],
										  }
										: null;
								const endChoice = await waitPromise(done => {
									showRunEndView(
										runState,
										false,
										updatedMeta,
										() => done({ openGacha: false }),
										{
											lib,
											gachaReward: gachaRunSummary,
											trialSummary,
											onOpenGacha: () => done({ openGacha: true }),
										}
									);
								});
								if (endChoice?.openGacha && runGachaMode) {
									pendingOpenGachaHub = true;
								}
								break;
							}

							markNodeCompleted();
							topBar.render(runState);

							let actClearGachaReward = null;
							if (node.type === 'boss' && runGachaMode) {
								const clearedAct = Math.max(1, Math.min(3, Number(runState.act) || 1));
								if (!Array.isArray(runState.gachaRewardedActs)) {
									runState.gachaRewardedActs = [];
								}
								if (!runState.gachaRewardedActs.includes(clearedAct)) {
									actClearGachaReward = grantActClearDiamonds(
										lib,
										game,
										clearedAct,
										loadGachaProfile(lib)
									);
									runState.gachaRewardedActs.push(clearedAct);
									runState.stats.gachaDiamondsEarned =
										(runState.stats.gachaDiamondsEarned || 0) + actClearGachaReward.awarded;
									runState.stats.gachaPullsEarned =
										(runState.stats.gachaPullsEarned || 0) + actClearGachaReward.pulls;
									saveRunState(lib, game, runState, runGachaMode);
								}
							}

							// 第三幕首领战胜利后直接进入远征结算，不再弹出战后奖励选择
							const isFinalBoss = node.type === 'boss' && runState.act >= 3;
							if (!isFinalBoss) {
								const rewRes = await waitPromise(done => {
									showRewardView(runState, outcome.reward, lib, () => done({ ok: true }), {
										gachaActReward: runState.act < 3 ? actClearGachaReward : null,
									});
								});
								if (rewRes?.cancelled || returnToLobbyRequested) {
									if (node.type === 'boss' && runState.act < 3) {
										advanceToNextAct(runState);
									}
									saveRunState(lib, game, runState, runGachaMode);
									break;
								}
							}

							if (node.type === 'boss') {
								if (runState.act >= 3) {
									const { profile: updatedMeta, bountySummary, trialSummary } = recordRunResultDetailed(
										lib,
										game,
										runState,
										true,
										runGachaMode
									);
									let latestBalance = null;
									if (runGachaMode && bountySummary?.totalDiamonds > 0) {
										const granted = grantBonusDiamonds(
											lib,
											game,
											bountySummary.totalDiamonds,
											'character_bounty',
											loadGachaProfile(lib)
										);
										latestBalance = granted.balance;
										runState.stats.gachaDiamondsEarned =
											(runState.stats.gachaDiamondsEarned || 0) + granted.awarded;
										runState.stats.gachaPullsEarned =
											(runState.stats.gachaPullsEarned || 0) + (bountySummary.totalPulls || 0);
									}
									if (runGachaMode && trialSummary?.rewardedDiamonds > 0) {
										const granted = grantBonusDiamonds(
											lib,
											game,
											trialSummary.rewardedDiamonds,
											`trial_${trialSummary.mode}`,
											loadGachaProfile(lib)
										);
										latestBalance = granted.balance;
										runState.stats.gachaDiamondsEarned =
											(runState.stats.gachaDiamondsEarned || 0) + granted.awarded;
									}
									clearRunState(lib, game, runGachaMode);
									_status.yyjlRun = null;
									topBar.hide();
									const gachaReward = runGachaMode
										? {
												...(actClearGachaReward || {
													act: 3,
													pulls: 0,
													awarded: 0,
													balance: latestBalance ?? loadGachaProfile(lib).diamonds,
												}),
												balance: latestBalance ?? loadGachaProfile(lib).diamonds,
												runTotalAwarded:
													runState.stats?.gachaDiamondsEarned ||
													actClearGachaReward?.awarded ||
													0,
												runTotalPulls:
													runState.stats?.gachaPullsEarned ||
													actClearGachaReward?.pulls ||
													0,
										  }
										: null;
									const endChoice = await waitPromise(done => {
										showRunEndView(
											runState,
											true,
											updatedMeta,
											() => done({ openGacha: false }),
											{
												lib,
												gachaReward,
												bountySummary,
												trialSummary,
												onOpenGacha: () => done({ openGacha: true }),
											}
										);
									});
									if (endChoice?.openGacha && runGachaMode) {
										pendingOpenGachaHub = true;
									}
									break;
								} else {
									advanceToNextAct(runState);
								}
							}
							saveRunState(lib, game, runState, runGachaMode);
						} else if (node.type === 'event') {
							if (!nodeCache.event) nodeCache.event = {};
							const evt = rollUnknownEvent(runState, nodeCache.event, lib);
							saveRunState(lib, game, runState);
							const res = await waitPromise(done => {
								showEventView(runState, evt, () => done({ ok: true }));
							});
							if (res?.cancelled || returnToLobbyRequested) break;
							markNodeCompleted();
						} else if (node.type === 'campfire') {
							const res = await waitPromise(done => {
								showCampfireView(runState, lib, () => done({ ok: true }));
							});
							if (res?.cancelled || returnToLobbyRequested) break;
							markNodeCompleted();
						} else if (node.type === 'shop') {
							if (!nodeCache.shop) nodeCache.shop = {};
							const res = await waitPromise(done => {
								showShopView(
									runState,
									lib,
									() => topBar.render(runState),
									() => done({ ok: true }),
									nodeCache.shop,
									() => saveRunState(lib, game, runState)
								);
							});
							if (res?.cancelled || returnToLobbyRequested) break;
							markNodeCompleted();
						} else if (node.type === 'treasure') {
							if (!nodeCache.treasure) nodeCache.treasure = {};
							const res = await waitPromise(done => {
								showTreasureView(
									runState,
									() => done({ ok: true }),
									nodeCache.treasure,
									() => saveRunState(lib, game, runState)
								);
							});
							if (res?.cancelled || returnToLobbyRequested) break;
							markNodeCompleted();
						}
					}
				}
			} catch (err) {
				console.error('[永夜将临] 运行异常:', err);
				document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());
				const errBox = document.createElement('div');
				errBox.className = 'yyjl-overlay yyjl-main-screen';
				errBox.innerHTML = `
					<div class="yyjl-scroll-body">
						<div class="yyjl-panel" style="max-width:720px;">
							<h2 class="yyjl-title" style="font-size:22px;">《永夜将临》发生运行错误</h2>
							<pre style="white-space:pre-wrap;color:#fda4af;background:rgba(0,0,0,0.4);padding:12px;border-radius:10px;font-size:12px;overflow:auto;">${String(err?.stack || err)}</pre>
							<button class="yyjl-btn yyjl-btn-gold" style="margin-top:14px;" data-act="back">返回上一模式</button>
						</div>
					</div>
				`;
				errBox.querySelector('[data-act="back"]')?.addEventListener('click', exitToPreviousMode);
				document.body.appendChild(errBox);
			}
		},
		game: {
			checkResult() {
				_status.yyjlBattleManager?.checkBattleResult();
			},
			showIdentity() {
				for (const p of game.players || []) {
					p.identityShown = true;
					p.ai.shown = 1;
				}
			},
		},
		element: {
			player: {
				dieAfter() {
					game.checkResult();
				},
			},
		},
		get: {
			attitude(from, to) {
				if (!from || !to) return 0;
				if (from.side === to.side) return 6;
				return -6;
			},
		},
		ai: {
			get: {
				rawAttitude(from, to) {
					if (!from || !to) return 0;
					return from.side === to.side ? 6 : -6;
				},
			},
		},
		splash: 'ext:永夜之境/source/mode/yyjl/image/yyjl.jpg',
	};
}
