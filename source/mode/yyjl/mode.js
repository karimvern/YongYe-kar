/**
 * 《永夜将临》v2 模式定义与主状态机控制器
 * 无名杀原生默认牌堆 + 原生血量 + 技能/强化词条/遗物/战备道具肉鸽爬塔模式
 */

import { buildBlessingEvent, rollUnknownEvent } from './data/events.js';
import { YYJL_BOSSES, pickRemainingActBossIds } from './data/enemies.js';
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
					battleHud.hide();
					if (_status.yyjlBattleActive) {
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
				if (_status.yyjlBattleActive || battleHud.isVisible()) {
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

			const showA20DoubleBossIntermission = nextBossIds =>
				waitPromise(done => {
					const bossNames = (nextBossIds || [])
						.map(id => YYJL_BOSSES[id]?.name || id)
						.filter(Boolean)
						.join(' / ');
					const overlay = document.createElement('div');
					overlay.className = 'yyjl-a20-intermission';
					overlay.style.cssText = [
						'position:fixed',
						'inset:0',
						'z-index:12000',
						'display:flex',
						'align-items:center',
						'justify-content:center',
						'background:radial-gradient(circle at center, rgba(32,16,44,0.88), rgba(8,6,14,0.94))',
						'backdrop-filter:blur(6px)',
						'color:#f8f1dc',
						'font-family:inherit',
					].join(';');
					overlay.innerHTML = `
						<div style="max-width:520px;width:90%;padding:28px 32px;border-radius:14px;border:1px solid rgba(244,196,105,0.45);background:linear-gradient(180deg,rgba(28,18,40,0.96),rgba(14,10,22,0.98));box-shadow:0 20px 60px rgba(0,0,0,0.65);text-align:center;">
							<div style="font-size:12px;letter-spacing:3px;color:#f59e0b;font-weight:700;margin-bottom:8px;">ASCENSION 20 · 终幕连战</div>
							<div style="font-size:24px;font-weight:800;color:#fef3c7;margin-bottom:10px;">第二场首领战即将开始</div>
							<div style="font-size:14px;color:rgba(248,241,220,0.82);line-height:1.6;margin-bottom:16px;">
								首批首领已击溃！永夜王座深处的剩余首领紧接现身：
							</div>
							<div style="font-size:18px;font-weight:700;color:#ff85c0;padding:10px 14px;border-radius:8px;background:rgba(255,133,192,0.1);border:1px solid rgba(255,133,192,0.3);margin-bottom:20px;">
								${bossNames || '终幕剩余首领'}
							</div>
							<button type="button" class="yyjl-a20-continue-btn" style="cursor:pointer;padding:10px 28px;border-radius:8px;border:1px solid rgba(251,191,36,0.65);background:linear-gradient(135deg,#b45309,#d97706);color:#fffbeb;font-size:15px;font-weight:700;letter-spacing:1px;">
								立即迎战（2/2）
							</button>
						</div>
					`;
					document.body.appendChild(overlay);
					let settled = false;
					const prevCancel = _status.yyjlCancelCurrentWait;
					const cleanup = () => {
						clearTimeout(autoTimer);
						overlay.remove();
					};
					const finish = val => {
						if (settled) return;
						settled = true;
						cleanup();
						done(val);
					};
					_status.yyjlCancelCurrentWait = () => {
						cleanup();
						prevCancel?.();
					};
					const btn = overlay.querySelector('.yyjl-a20-continue-btn');
					btn?.addEventListener('click', () => finish({ ok: true }));
					const autoTimer = setTimeout(() => finish({ ok: true }), 2400);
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

					delete document.body.dataset.yyjlLobby;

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
							const isA20FinalDoubleBoss =
								node.type === 'boss' && runState.act >= 3 && (runState.ascension || 0) >= 20;
							let outcome = null;

							if (isA20FinalDoubleBoss) {
								// 进阶 20 终幕双首领连战：第 1 场胜利后不发奖励，保留状态紧接着进入第 2 场剩余首领
								let wave1BossIds =
									nodeCache.encounter?.bossIds ||
									node.bossIds ||
									runState?.map?.actBossIds ||
									[];
								if (!nodeCache.a20BossWave1Cleared) {
									const encounter1 = battleManager.prepareBattle(
										runState,
										node,
										{
											onBattleStart: () => {
												battleHud.show(runState);
												topBar.render(runState, game.me?.hp, node.row + 1);
											},
										},
										nodeCache.encounter || null,
										{ waveIndex: 1, waveTotal: 2 }
									);
									if (!nodeCache.encounter) {
										nodeCache.encounter = JSON.parse(JSON.stringify(encounter1));
										saveRunState(lib, game, runState, runGachaMode);
									}
									wave1BossIds = encounter1.bossIds || wave1BossIds;

									const outcome1 = await battleManager.runBattleLoop(event);
									battleHud.hide();
									battleManager.resetArenaState(false);

									if (returnToLobbyRequested || outcome1?.aborted) break;

									if (!outcome1.victory) {
										outcome = outcome1;
									} else {
										nodeCache.a20BossWave1Cleared = true;
										if (
											!Array.isArray(nodeCache.a20BossWave2Ids) ||
											!nodeCache.a20BossWave2Ids.length
										) {
											nodeCache.a20BossWave2Ids = pickRemainingActBossIds(
												runState.act,
												wave1BossIds,
												runState.seed
											);
										}
										saveRunState(lib, game, runState, runGachaMode);
										topBar.render(runState);

										const interRes = await showA20DoubleBossIntermission(
											nodeCache.a20BossWave2Ids
										);
										if (interRes?.cancelled || returnToLobbyRequested) break;
									}
								}

								if (!outcome) {
									const wave2BossIds =
										Array.isArray(nodeCache.a20BossWave2Ids) &&
										nodeCache.a20BossWave2Ids.length
											? nodeCache.a20BossWave2Ids
											: pickRemainingActBossIds(
													runState.act,
													wave1BossIds,
													runState.seed
											  );
									nodeCache.a20BossWave2Ids = wave2BossIds;
									const encounter2 = battleManager.prepareBattle(
										runState,
										node,
										{
											onBattleStart: () => {
												battleHud.show(runState);
												topBar.render(runState, game.me?.hp, node.row + 1);
											},
										},
										nodeCache.encounterWave2 || null,
										{
											overrideBossIds: wave2BossIds,
											waveIndex: 2,
											waveTotal: 2,
										}
									);
									if (!nodeCache.encounterWave2) {
										nodeCache.encounterWave2 = JSON.parse(JSON.stringify(encounter2));
										saveRunState(lib, game, runState, runGachaMode);
									}

									outcome = await battleManager.runBattleLoop(event);
									battleHud.hide();
									battleManager.resetArenaState(false);

									if (returnToLobbyRequested || outcome?.aborted) break;
								}
							} else {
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
									saveRunState(lib, game, runState, runGachaMode);
								}

								outcome = await battleManager.runBattleLoop(event);
								battleHud.hide();
								battleManager.resetArenaState(false);

								if (returnToLobbyRequested || outcome?.aborted) break;
							}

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
										nodeCache,
										onPersist: () => saveRunState(lib, game, runState, runGachaMode),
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
							let shopOverlay = null;
							const res = await waitPromise(done => {
								shopOverlay = showShopView(
									runState,
									lib,
									() => {
										topBar.render(runState);
										if (battleHud.isVisible()) {
											battleHud.renderSupplies(runState);
										}
									},
									() => done({ ok: true }),
									nodeCache.shop,
									() => saveRunState(lib, game, runState, runGachaMode)
								);
								battleHud.show(runState, {
									mode: 'shop',
									onDiscard: () => {
										saveRunState(lib, game, runState, runGachaMode);
										shopOverlay?.yyjlRefreshShop?.();
									},
								});
							});
							battleHud.hide();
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
				const esc = str =>
					String(str ?? '')
						.replace(/&/g, '&amp;')
						.replace(/</g, '&lt;')
						.replace(/>/g, '&gt;');
				const rawStack = String(err?.stack || err || '未知错误');
				const summaryLine = err?.message
					? `${err.name || 'Error'}: ${err.message}`
					: rawStack.split(/\r?\n/)[0] || '未知错误';

				const errBox = document.createElement('div');
				errBox.className = 'yyjl-main-screen yyjl-v3-modal-backdrop';
				errBox.setAttribute('role', 'dialog');
				errBox.setAttribute('aria-modal', 'true');
				errBox.setAttribute('aria-label', '永夜将临运行错误');
				errBox.innerHTML = `
					<section class="yyjl-modal-shell yyjl-modal-shell--error">
						<header class="yyjl-modal-header">
							<div class="yyjl-modal-header-left">
								<div class="yyjl-modal-title-row">
									<h2 class="yyjl-modal-title">《永夜将临》发生运行错误</h2>
									<span class="yyjl-tag yyjl-tag--danger">运行异常</span>
								</div>
								<p class="yyjl-modal-subtitle">当前远征流程已中断，可复制下方堆栈信息用于排查，或返回上一模式。</p>
							</div>
						</header>
						<div class="yyjl-modal-body yyjl-error-body">
							<div class="yyjl-error-summary">${esc(summaryLine)}</div>
							<div class="yyjl-error-stack-wrap">
								<span class="yyjl-error-stack-label">错误堆栈</span>
								<pre class="yyjl-error-stack">${esc(rawStack)}</pre>
							</div>
						</div>
						<footer class="yyjl-error-footer">
							<span class="yyjl-error-footer-hint">完整日志已同步输出至控制台</span>
							<div class="yyjl-error-actions">
								<button type="button" class="yyjl-secondary-btn" data-act="copy">复制错误信息</button>
								<button type="button" class="yyjl-primary-btn" data-act="back">返回上一模式</button>
							</div>
						</footer>
					</section>
				`;
				const copyBtn = errBox.querySelector('[data-act="copy"]');
				copyBtn?.addEventListener('click', async () => {
					let copied = false;
					try {
						if (navigator.clipboard?.writeText) {
							await navigator.clipboard.writeText(rawStack);
							copied = true;
						}
					} catch {}
					if (!copied) {
						try {
							const ta = document.createElement('textarea');
							ta.value = rawStack;
							ta.style.position = 'fixed';
							ta.style.opacity = '0';
							document.body.appendChild(ta);
							ta.select();
							copied = document.execCommand('copy');
							ta.remove();
						} catch {}
					}
					if (copyBtn) {
						copyBtn.textContent = copied ? '已复制' : '复制失败';
						setTimeout(() => {
							if (copyBtn.isConnected) copyBtn.textContent = '复制错误信息';
						}, 1800);
					}
				});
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
