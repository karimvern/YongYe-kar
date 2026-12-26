/**
 * 《永夜将临》v2 全部非战斗界面集合：
 * - 大厅 / 选将 / 起始命途流派选择（命途核心技 + 起始遗物）
 * - 开局/跨幕远古赐福 & 未知事件(?)
 * - 战后战利品（金币 / 遗物 / 战备道具 / 技能与强化词条 3选1）
 * - 篝火营地（休整回血或护甲 / 精炼升级永夜战技 / 拓展技能槽位）
 * - 永夜商铺（技能与强化词条 / 战备道具 / 奇珍遗物 / 遗忘技能 / 紧急包扎）
 * - 秘宝宝箱 & 胜负结算
 */

import { game, _status } from '../../../../../../noname.js';
import { YYJL_PATH_LIST, YYJL_PATHS } from '../data/paths.js';
import { YYJL_RELICS, rollRandomRelic } from '../data/relics.js';
import {
	YYJL_CUSTOM_SKILLS,
	rollRewardBoons,
	getSkillDisplayInfo,
	getRewardOfferDisplay,
} from '../data/boons.js';
import { YYJL_SUPPLIES, rollRandomSupply } from '../data/supplies.js';
import {
	applyOfferToRun,
	replaceSkillInRun,
	removeSkillFromRun,
	addSupplyToRun,
	grantRelicToRun,
	loadSelectedAscension,
	saveSelectedAscension,
} from '../core/runState.js';
import { renderOfferCardElement, openSkillSelectModal } from './topBar.js';
import { getSemanticIconSpec } from './semanticIcons.js';
import {
	annotateGlossaryHtml,
	hasGlossaryTerms,
	openGlossaryModal,
	hideYyjlPopover,
	installYyjlGlossaryEvents,
	RELIC_RARITY_META,
	escapeHtml,
} from './glossary.js';
import { mountEmbeddedCharacterPicker, getFreeChooseCharacterPool } from './characterSelect.js';
import {
	FIVE_PULL_COST,
	ACT_CLEAR_REWARD_PULLS,
	ACT_CLEAR_REWARD_DIAMONDS,
	formatRemainingTime,
	getGachaAvailableRoster,
	removeOwnedCharacter,
} from '../core/gachaState.js';
import { DIAMOND_SVG } from './gachaView.js';
import { renderEntryLobbyView } from './lobbyView.js';
import { renderExpeditionSetupView } from './setupView.js';
import { renderEventView, bindMinimalTooltip, hideMinimalTooltip } from './eventView.js';
import { renderRewardView } from './rewardView.js';
import { renderCampfireView } from './campfireView.js';
import { renderShopView } from './shopView.js';

function createScreen(withTopBar = true) {
	hideYyjlPopover();
	installYyjlGlossaryEvents();
	document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());
	const overlay = document.createElement('div');
	overlay.className = `yyjl-overlay yyjl-main-screen${withTopBar ? ' yyjl-with-topbar' : ''}`;
	document.body.appendChild(overlay);
	return overlay;
}

/**
 * 1. 模式入口大厅（第一批重构）与开局筹备页（第二批重构：01 选择命途 / 02 选择武将）
 */
export function showLobbyView(opts) {
	return renderEntryLobbyView({
		...opts,
		onOpenPrep: () => {
			renderExpeditionSetupView({
				...opts,
				onBackToLobby: () => showLobbyView(opts),
			});
		},
	});
}

/**
 * 1B. 新远征整备配置页（命途 / 武将 / 进阶难度，第二批再独立重构）
 */
function showExpeditionPrepView({
	lib,
	savedRun,
	metaProfile,
	gachaMode = false,
	gachaProfile = null,
	onOpenGacha = null,
	onContinue,
	onStartNew,
	onExitMode,
	onBackToLobby = null,
}) {
	const overlay = createScreen(false);
	const maxAsc = Math.max(0, Math.min(20, Number(metaProfile?.maxAscensionUnlocked) || 0));
	let selectedPathId = 'blade';
	let selectedAscension = loadSelectedAscension(lib, gachaMode, maxAsc);

	const gachaRoster = gachaMode ? getGachaAvailableRoster(lib, gachaProfile) : null;
	let selectedCharId = gachaMode
		? gachaRoster?.availablePool?.[0] || Object.keys(lib.character)[0] || 'caocao'
		: lib.character?.xinxnew_changyeyue
		? 'xinxnew_changyeyue'
		: getFreeChooseCharacterPool(lib)[0] || Object.keys(lib.character)[0] || 'caocao';

	const savedCardHtml = savedRun
		? `
		<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:14px 18px;border-radius:14px;background:rgba(103,232,249,0.12);border:1.5px solid rgba(103,232,249,0.5);margin-bottom:18px;">
			<div>
				<div class="yyjl-saved-title">检测到未完成的远征进度</div>
				<div class="yyjl-saved-meta">
					武将：${escapeHtml(lib.translate[savedRun.character] || savedRun.character)} ｜
					命途：${escapeHtml(YYJL_PATHS[savedRun.pathId]?.name || savedRun.pathId)} ｜
					第 ${savedRun.act} 幕 · 第 ${savedRun.floor} 层 ｜
					❤️ ${savedRun.hp}/${savedRun.maxHp} ｜ 🛡️ 基础甲 ${savedRun.baseHujia || 0} ｜
					⚡ 技能 ${(savedRun.skills || []).length}/${savedRun.maxSkills || 4}
				</div>
			</div>
			<button class="yyjl-btn yyjl-btn-gold" data-act="continue">▶ 继续远征</button>
		</div>
		`
		: '';

	const pathCardsHtml = YYJL_PATH_LIST.map(p => {
		const relic = YYJL_RELICS[p.starterRelic];
		const coreSk = YYJL_CUSTOM_SKILLS[p.coreSkill];
		return `
		<div class="yyjl-path-card${selectedPathId === p.id ? ' selected' : ''}" data-path="${p.id}">
			<div class="yyjl-path-title" style="color:${p.color};">${p.icon} ${p.name}</div>
			<div class="yyjl-path-subtitle">${p.subtitle}</div>
			<div class="yyjl-path-desc">${annotateGlossaryHtml(p.desc)}</div>
			<div class="yyjl-path-meta" style="color:#7eeeff;">命途技：${
				coreSk
					? `<span class="yyjl-term" data-yyjl-term="skill:${coreSk.id}" role="button" tabindex="0" style="--yyjl-term-color:#7eeeff">${coreSk.icon} ${coreSk.name}</span>`
					: '-'
			}</div>
			<div class="yyjl-path-meta" style="color:#ffd166;margin-bottom:0;">初始遗物：${
				relic
					? `<span class="yyjl-term" data-yyjl-term="relic:${relic.id}" role="button" tabindex="0" style="--yyjl-term-color:#ffd166">${relic.icon} ${relic.name}</span>`
					: '-'
			}</div>
		</div>
		`;
	}).join('');

	const ascOptions = Array.from({ length: maxAsc + 1 }, (_, i) => i)
		.map(i => `<option value="${i}"${selectedAscension === i ? ' selected' : ''}>进阶 A${i}${i === 0 ? '（标准）' : ''}</option>`)
		.join('');

	const gachaDiamondCount = gachaProfile?.diamonds ?? 0;
	const canFivePull = gachaDiamondCount >= FIVE_PULL_COST;
	const gachaWeeklyBarHtml =
		gachaMode && gachaRoster?.weeklyInfo?.characters?.length
			? `
				<div class="yyjl-gacha-lobby-weekly-bar">
					<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
						<span style="font-size:12.5px;font-weight:700;color:#6ee7b7;">✨ 本周永夜限免（5将）：</span>
						<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
							${gachaRoster.weeklyInfo.characters
								.map(
									id =>
										`<button type="button" class="yyjl-gacha-weekly-chip" data-weekly-pick="${id}">${escapeHtml(
											lib.translate?.[id] || id
										)}</button>`
								)
								.join('')}
						</div>
					</div>
					<span style="font-size:12px;color:#bae6fd;font-family:var(--yyjl-font-num,sans-serif);">
						下周一刷新：${formatRemainingTime(gachaRoster.weeklyInfo.remainingMs)}
					</span>
				</div>
			`
			: '';

	overlay.innerHTML = `
		<div class="yyjl-scroll-body">
			<div class="yyjl-panel">
				<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
					<div>
						<h1 class="yyjl-title">
							永夜将临 · ETERNAL NIGHT
							${gachaMode ? '<span class="yyjl-gacha-lobby-badge">✦ 抽卡模式 · 独立存档</span>' : ''}
						</h1>
						<p class="yyjl-subtitle">
							${
								gachaMode
									? `抽卡模式独立档案 ｜ 已拥有 <span data-role="gacha-owned-count">${gachaRoster?.ownedSet?.size || 0}</span> 将 + 本周限免 ${gachaRoster?.weeklyFreeSet?.size || 0} 将 ｜ 历史远征 ${metaProfile?.totalRuns || 0} 场 · 通关 ${metaProfile?.totalWins || 0} 次`
									: `无名杀原生肉鸽爬塔模式（默认牌堆 · 原生血量 · 技能/强化/遗物/战备构筑） ｜ 历史远征 ${metaProfile?.totalRuns || 0} 场 · 通关 ${metaProfile?.totalWins || 0} 次`
							}
						</p>
					</div>
					<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
						${
							gachaMode
								? `
									<div class="yyjl-gacha-currency-pill" style="padding:5px 12px;font-size:13.5px;" title="通关一幕奖 ${ACT_CLEAR_REWARD_PULLS[1]} 抽（${ACT_CLEAR_REWARD_DIAMONDS[1]} 钻）、二幕奖 ${ACT_CLEAR_REWARD_PULLS[2]} 抽（${ACT_CLEAR_REWARD_DIAMONDS[2]} 钻）、三幕奖 ${ACT_CLEAR_REWARD_PULLS[3]} 抽（${ACT_CLEAR_REWARD_DIAMONDS[3]} 钻），${FIVE_PULL_COST} 钻可进行一次五连抽">
										${DIAMOND_SVG}
										<span>${gachaDiamondCount}</span>
									</div>
									<button class="yyjl-btn yyjl-btn-sm yyjl-btn-gold" data-act="open-gacha">
										✦ 星轨祈愿${canFivePull ? ' · 可五连!' : ''}
									</button>
								`
								: ''
						}
						<button class="yyjl-btn yyjl-btn-sm yyjl-btn-ghost" data-act="glossary">📖 永夜图鉴</button>
						${onBackToLobby ? '<button class="yyjl-btn yyjl-btn-sm yyjl-btn-ghost" data-act="back-lobby">← 返回大厅</button>' : ''}
						<button class="yyjl-btn yyjl-btn-sm yyjl-btn-ghost" data-act="exit">退出返回开始页</button>
					</div>
				</div>

				${savedCardHtml}

				<div class="yyjl-section-title">1. 选择起始命途流派（决定命途核心技、起始遗物与奖励倾斜）</div>
				<div class="yyjl-path-grid">${pathCardsHtml}</div>

				<div class="yyjl-section-title">
					${
						gachaMode
							? '2. 选择出战武将（抽卡模式：已拥有武将 + 本周永夜限免 5 将，右键或长按查看详情）'
							: '2. 选择出战武将（保留原生血量与技能，右键或长按查看详情）'
					}
				</div>
				${gachaWeeklyBarHtml}
				<div data-role="char-picker-host"></div>

				<div class="yyjl-lobby-footer">
					<div class="yyjl-lobby-asc-wrap">
						<span style="font-size:13px;color:#cbd5e1;">远征难度：</span>
						<select class="yyjl-input" style="min-width:160px;" data-role="asc">${ascOptions}</select>
					</div>
					<button class="yyjl-btn yyjl-btn-gold" style="font-size:16px;padding:11px 28px;" data-act="start">
						🌙 开启新远征
					</button>
				</div>
			</div>
		</div>
	`;

	const pickerHost = overlay.querySelector('[data-role="char-picker-host"]');
	let pickerHandle = null;
	if (pickerHost) {
		pickerHandle = mountEmbeddedCharacterPicker(pickerHost, {
			lib,
			initialCharId: selectedCharId,
			customPool: gachaMode ? gachaRoster?.availablePool || [] : null,
			randomPoolOverride: gachaMode ? gachaRoster?.availablePool || [] : null,
			weeklyFreeSet: gachaMode ? gachaRoster?.weeklyFreeSet : null,
			ownedSet: gachaMode ? gachaRoster?.ownedSet : null,
			gachaMode,
			onChange: nextId => {
				selectedCharId = nextId;
			},
			onDeleteOwnedCharacter: gachaMode
				? charId => {
						const res = removeOwnedCharacter(lib, game, charId, gachaProfile);
						if (res.ok) {
							const ownedEl = overlay.querySelector('[data-role="gacha-owned-count"]');
							if (ownedEl) {
								const nextValidOwned = (res.profile?.ownedCharacters || []).filter(id =>
									Boolean(lib?.character?.[id])
								).length;
								ownedEl.textContent = String(nextValidOwned);
							}
						}
						return res.ok;
				  }
				: null,
		});
	}

	overlay.querySelectorAll('[data-weekly-pick]').forEach(btn => {
		btn.addEventListener('click', () => {
			const cid = btn.dataset.weeklyPick;
			if (cid) {
				selectedCharId = cid;
				pickerHandle?.selectAndJumpTo?.(cid);
			}
		});
	});

	overlay.querySelector('[data-act="open-gacha"]')?.addEventListener('click', () => {
		hideYyjlPopover();
		overlay.style.pointerEvents = 'none';
		onOpenGacha?.();
	});

	overlay.querySelector('[data-act="continue"]')?.addEventListener('click', () => {
		overlay.remove();
		onContinue();
	});
	overlay.querySelector('[data-act="glossary"]')?.addEventListener('click', () => {
		openGlossaryModal({
			lib,
			ownedRelics: savedRun?.relics || [],
			ownedZhanfas: savedRun?.zhanfas || [],
			ownedSkills: (savedRun?.skills || []).map(s => s?.id).filter(Boolean),
		});
	});
	overlay.querySelector('[data-act="back-lobby"]')?.addEventListener('click', () => {
		hideYyjlPopover();
		overlay.remove();
		onBackToLobby?.();
	});
	overlay.querySelector('[data-act="exit"]')?.addEventListener('click', () => {
		hideYyjlPopover();
		onExitMode();
	});
	overlay.querySelector('[data-act="start"]')?.addEventListener('click', () => {
		try {
			game.addRecentCharacter?.(selectedCharId);
		} catch {}
		overlay.remove();
		onStartNew({
			character: selectedCharId,
			pathId: selectedPathId,
			ascension: selectedAscension,
		});
	});

	overlay.querySelectorAll('[data-path]').forEach(el => {
		el.addEventListener('click', () => {
			selectedPathId = el.dataset.path;
			overlay.querySelectorAll('[data-path]').forEach(card => {
				card.classList.toggle('selected', card.dataset.path === selectedPathId);
			});
		});
	});
	const ascSelect = overlay.querySelector('[data-role="asc"]');
	if (ascSelect) {
		ascSelect.addEventListener('change', e => {
			selectedAscension = Math.max(0, Math.min(maxAsc, Number(e.target.value) || 0));
			saveSelectedAscension(lib, game, selectedAscension, gachaMode);
		});
	}

	return overlay;
}

/**
 * 2. 开局/跨幕赐福 & 未知事件(?) 界面（第三批重构）
 */
export function showEventView(runState, eventObj, onComplete) {
	return renderEventView(runState, eventObj, onComplete);
}

/**
 * 3. 战后战利品领取界面（第四批重构：金币/遗物/道具自动入库 + 三选一圆形来源徽章卡阵 + 一步式确认）
 */
export function showRewardView(runState, reward, lib, onDone, opts = {}) {
	return renderRewardView(runState, reward, lib, onDone, opts);
}

/**
 * 4. 篝火营地（休整回血或护甲 / 精炼升级永夜战技 / 拓展技能槽位）
 */
export function showCampfireView(runState, lib, onDone) {
	return renderCampfireView(runState, lib, onDone);
}

/**
 * 5. 永夜商铺（三层紧凑货架重构版：技能与强化秘卷 / 随身战备道具 / 奇珍遗物与商铺服务，支持防 SL 缓存）
 */
export function showShopView(runState, lib, onRefreshTopBar, onDone, cacheObj = null, onPersist = null) {
	return renderShopView(runState, lib, onRefreshTopBar, onDone, cacheObj, onPersist);
}

/**
 * 6. 秘宝宝箱界面（支持防 SL 缓存 · 极简居中仪式卡片重构版）
 */
const TREASURE_RELIC_SVG = `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<path d="M8 5h12v4.5a6 6 0 0 1-12 0V5z" />
	<path d="M8 7.5H5.5a2.5 2.5 0 0 0 2.5 4.2" />
	<path d="M20 7.5h2.5a2.5 2.5 0 0 1-2.5 4.2" />
	<line x1="14" y1="15.5" x2="14" y2="21.5" />
	<path d="M9.5 21.5h9v1.5h-9z" />
	<polygon points="14 8.2 15.6 10 14 11.8 12.4 10" />
</svg>`;

const TREASURE_SUPPLY_SVG = `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<path d="M10.5 4.5h7M11.5 4.5v5.5l-5.2 9.5A2.2 2.2 0 0 0 8.2 23h11.6a2.2 2.2 0 0 0 1.9-3.5L16.5 10V4.5" />
	<line x1="9" y1="17" x2="19" y2="17" />
</svg>`;

const TREASURE_COIN_SVG = `<svg class="yyjl-treasure-gold-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<circle cx="12" cy="12" r="8.5" />
	<rect x="9.2" y="9.2" width="5.6" height="5.6" />
</svg>`;

const TREASURE_ARROW_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
	<path d="M5 12h14M13 6l6 6-6 6" />
</svg>`;

function stripTreasureText(str) {
	return String(str || '')
		.replace(/<[^>]+>/g, '')
		.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '')
		.trim();
}

export function showTreasureView(runState, onDone, cacheObj = null, onPersist = null) {
	hideYyjlPopover();
	hideMinimalTooltip(true);
	installYyjlGlossaryEvents();
	document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());

	if (!cacheObj || !cacheObj.initialized) {
		const rolledRelic = rollRandomRelic(runState.relics, ['common', 'uncommon', 'rare']);
		const bonusGold = 45 + Math.floor(Math.random() * 25);
		const bonusSupply = rolledRelic ? null : rollRandomSupply(['uncommon', 'rare']);
		const fresh = {
			initialized: true,
			relicId: rolledRelic?.id || null,
			supplyId: bonusSupply?.id || null,
			bonusGold,
		};
		if (cacheObj) {
			Object.assign(cacheObj, fresh);
			onPersist?.();
		} else {
			cacheObj = fresh;
		}
	}
	const relic =
		cacheObj.relicId && !runState.relics.includes(cacheObj.relicId) ? YYJL_RELICS[cacheObj.relicId] : null;
	const supply = cacheObj.supplyId ? YYJL_SUPPLIES[cacheObj.supplyId] : null;
	const bonusGold = cacheObj.bonusGold;

	const featuredItem = relic || supply;
	const featuredKind = relic ? 'relic' : supply ? 'supply' : null;
	const featuredName = featuredItem ? stripTreasureText(featuredItem.name) : '';
	const featuredDesc = featuredItem ? stripTreasureText(featuredItem.desc) : '';
	const featuredTag = relic ? '遗物' : '战备道具';
	const featuredSpec = featuredItem
		? getSemanticIconSpec(featuredKind, featuredItem.id, {
				rarity: featuredItem.rarity,
				color: featuredItem.color,
				className: '',
			})
		: null;
	const featuredIcon = featuredSpec?.svg || (relic ? TREASURE_RELIC_SVG : TREASURE_SUPPLY_SVG);
	const featuredAccentStyle = featuredSpec?.color
		? ` style="--yyjl-icon-accent:${escapeHtml(featuredSpec.color)}"`
		: '';

	const overlay = document.createElement('div');
	overlay.className = 'yyjl-main-screen yyjl-v3-modal-backdrop yyjl-v3-treasure-screen';
	overlay.setAttribute('role', 'dialog');
	overlay.setAttribute('aria-modal', 'true');
	overlay.setAttribute('aria-label', '永夜秘宝宝箱');

	const lootCoreHtml = featuredItem
		? `
		<div class="yyjl-treasure-relic">
			<div class="yyjl-treasure-badge${featuredSpec?.color ? ' has-icon-accent' : ''}"${featuredAccentStyle} aria-hidden="true">
				<div class="yyjl-treasure-badge-core">${featuredIcon}</div>
			</div>
			<span class="yyjl-treasure-relic-name" data-role="treasure-term" tabindex="0">${escapeHtml(featuredName)}</span>
			<span class="yyjl-tag yyjl-treasure-relic-tag">${featuredTag}</span>
			<p class="yyjl-treasure-relic-desc">${escapeHtml(featuredDesc)}</p>
		</div>`
		: '';

	overlay.innerHTML = `
		<section class="yyjl-modal-shell yyjl-modal-shell--treasure">
			<div class="yyjl-treasure-body">
				<span class="yyjl-treasure-eyebrow">秘宝开启 · TREASURE</span>
				<h2 class="yyjl-treasure-title">永夜秘宝宝箱</h2>
				<span class="yyjl-treasure-short-rule" aria-hidden="true"></span>
				${lootCoreHtml}
				<div class="yyjl-treasure-gold-row${featuredItem ? '' : ' yyjl-treasure-gold-row--solo'}">
					${TREASURE_COIN_SVG}
					<span class="yyjl-treasure-gold-num">${bonusGold}</span>
					<span>金币</span>
				</div>
				<div class="yyjl-treasure-actions">
					<button type="button" class="yyjl-primary-btn" data-act="claim" data-sfx="buff">
						<span>收入囊中并返回地图</span>
						${TREASURE_ARROW_SVG}
					</button>
				</div>
			</div>
		</section>
	`;

	const termTrigger = overlay.querySelector('[data-role="treasure-term"]');
	if (termTrigger && featuredItem) {
		const rarLabel =
			featuredKind === 'relic'
				? RELIC_RARITY_META[featuredItem.rarity]?.label || '永夜遗物'
				: '随身战备道具';
		const extraNote =
			featuredKind === 'relic'
				? '遗物将常驻生效于本次远征全程，可在顶栏「构筑」或「图鉴」中随时查阅。'
				: '战斗内己方出牌阶段空闲时点击发动并消耗；若道具栏已满将自动折算为 +30 金币。';
		bindMinimalTooltip(termTrigger, () => ({
			title: featuredName,
			category: rarLabel,
			desc: featuredDesc,
			extra: extraNote,
		}));
	}

	overlay.querySelector('[data-act="claim"]').addEventListener('click', () => {
		hideYyjlPopover();
		hideMinimalTooltip(true);
		runState.gold += bonusGold;
		if (relic) grantRelicToRun(runState, relic.id);
		if (supply && !addSupplyToRun(runState, supply.id)) {
			runState.gold += 30;
		}
		_status.yyjlRefreshTopBar?.();
		overlay.remove();
		onDone();
	});

	document.body.appendChild(overlay);
	return overlay;
}

const SETTLEMENT_DEFEAT_SVG = `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<path d="M19.8 17.6A8.2 8.2 0 0 1 10.4 8.2a8.2 8.2 0 1 0 9.4 9.4z" />
	<path d="M15.5 6.5L13 12l2.6 2.4-2.8 6.8" />
</svg>`;

const SETTLEMENT_VICTORY_SVG = `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<path d="M5 19.5h18" />
	<path d="M6.5 19.5L5.5 10.5l4.8 3.5L14 7.5l3.7 6.5 4.8-3.5-1 9" />
	<line x1="14" y1="3.5" x2="14" y2="5.2" />
	<line x1="7.5" y1="5.5" x2="8.8" y2="6.8" />
	<line x1="20.5" y1="5.5" x2="19.2" y2="6.8" />
</svg>`;

const SETTLEMENT_CRYSTAL_SVG = `<svg class="yyjl-settlement-gacha-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<polygon points="12 3 19.5 12 12 21 4.5 12" />
	<polygon points="12 7.5 15.5 12 12 16.5 8.5 12" />
</svg>`;

function formatSettlementNum(value) {
	const num = Number(value) || 0;
	return num.toLocaleString('en-US');
}

/**
 * 7. 通关 / 战败最终结算界面（基于秘宝宝箱居中仪式卡骨架重构）
 */
export function showRunEndView(
	runState,
	victory,
	metaProfile,
	onBackToLobby,
	{ lib = null, gachaReward = null, bountySummary = null, trialSummary = null, onOpenGacha = null } = {}
) {
	hideYyjlPopover();
	hideMinimalTooltip(true);
	installYyjlGlossaryEvents();
	document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());

	const isVictory = Boolean(victory);
	const isGachaVictory = Boolean(isVictory && gachaReward);
	const showGachaBtn = Boolean(isGachaVictory && typeof onOpenGacha === 'function');

	const boonCount =
		(runState.zhanfas || []).length +
		Object.values(runState.boons || {}).reduce((sum, n) => sum + (Number(n) || 0), 0) +
		Object.keys(runState.startEquips || {}).length;

	const eyebrow = isVictory ? '远征通关 · EXPEDITION CLEARED' : '远征终结 · EXPEDITION FAILED';
	const title = isVictory ? '永夜破晓 · 远征通关' : '堕入永夜 · 远征终结';
	const subtitle = isVictory
		? `击败三幕全部首领 · 当前最高已解锁进阶：A${metaProfile?.maxAscensionUnlocked || 0}`
		: `止步于第 ${runState.act} 幕 · 第 ${runState.floor} 层`;

	const badgeClass = isVictory
		? 'yyjl-treasure-badge yyjl-treasure-badge--settlement'
		: 'yyjl-treasure-badge yyjl-treasure-badge--settlement yyjl-treasure-badge--danger';
	const ruleClass = isVictory
		? 'yyjl-treasure-short-rule yyjl-treasure-short-rule--settlement'
		: 'yyjl-treasure-short-rule yyjl-treasure-short-rule--settlement yyjl-treasure-short-rule--danger';

	const actAwarded = Number(gachaReward?.awarded) || 0;
	const actPulls = Number(gachaReward?.pulls) || 0;
	const runTotalAwarded = Number(gachaReward?.runTotalAwarded ?? actAwarded) || 0;
	const balance = Number(gachaReward?.balance) || 0;

	const rewardHtml = isGachaVictory
		? `<div class="yyjl-settlement-gacha">
			<div class="yyjl-settlement-gacha-main">
				${SETTLEMENT_CRYSTAL_SVG}
				<div class="yyjl-settlement-gacha-copy">
					<span class="yyjl-settlement-gacha-kicker">抽卡模式 · 第 ${Number(gachaReward.act) || 3} 幕通关奖励</span>
					<div class="yyjl-settlement-gacha-reward">
						<span class="yyjl-settlement-gacha-num">+${formatSettlementNum(actAwarded)} 晶钻</span>
						<span class="yyjl-settlement-gacha-draws">· ${actPulls} 抽</span>
					</div>
				</div>
			</div>
			<div class="yyjl-settlement-gacha-meta">
				<div class="yyjl-settlement-gacha-stat">
					<span class="yyjl-settlement-gacha-stat-label">本局累计</span>
					<span class="yyjl-settlement-gacha-stat-val">+${formatSettlementNum(runTotalAwarded)}</span>
				</div>
				<span class="yyjl-settlement-gacha-sep" aria-hidden="true"></span>
				<div class="yyjl-settlement-gacha-stat">
					<span class="yyjl-settlement-gacha-stat-label">当前余额</span>
					<span class="yyjl-settlement-gacha-stat-val">${formatSettlementNum(balance)}</span>
				</div>
			</div>
		</div>`
		: '';

	const bountyRows = Array.isArray(bountySummary?.unlockedBounties) ? bountySummary.unlockedBounties : [];
	const bountyHtml =
		isVictory && bountyRows.length > 0
			? `<div class="yyjl-settlement-bounty">
				<div class="yyjl-settlement-bounty-head">
					<span>武将首通 / 高进阶赏金达成</span>
					<span>${
						runState.gachaMode
							? `+${formatSettlementNum(bountySummary.totalDiamonds)} 晶钻`
							: '印记已点亮'
					}</span>
				</div>
				<div class="yyjl-settlement-bounty-list">
					${bountyRows
						.map(entry => {
							const cName = stripTreasureText(lib?.translate?.[entry.charId] || entry.charId);
							const tierNames = (entry.tiers || []).map(t => t.label).join(' · ');
							const valText = runState.gachaMode
								? `+${formatSettlementNum(entry.diamonds)} 钻`
								: `★×${Math.max(...(entry.tiers || []).map(t => t.stars || 1))}`;
							return `<div class="yyjl-settlement-bounty-row">
								<span>${escapeHtml(cName)} <span class="yyjl-settlement-bounty-tiers">(${escapeHtml(tierNames)})</span></span>
								<span class="yyjl-settlement-bounty-val">${escapeHtml(valText)}</span>
							</div>`;
						})
						.join('')}
				</div>
			</div>`
			: '';

	const trialHtml =
		trialSummary && trialSummary.score > 0
			? `<div class="yyjl-settlement-bounty">
				<div class="yyjl-settlement-bounty-head">
					<span>${escapeHtml(trialSummary.title || '星穹试炼评分')}</span>
					<span>${formatSettlementNum(trialSummary.score)} 分${trialSummary.isNewBest ? ' · 新纪录' : ''}</span>
				</div>
				${
					trialSummary.rewardedDiamonds > 0
						? `<div class="yyjl-settlement-bounty-row">
							<span>周期首通试炼晶钻已入账</span>
							<span class="yyjl-settlement-bounty-val">+${formatSettlementNum(trialSummary.rewardedDiamonds)} 钻</span>
						</div>`
						: ''
				}
			</div>`
			: '';

	const stats = [
		{ label: '胜场', value: formatSettlementNum(runState.stats?.battlesWon) },
		{ label: '精英', value: formatSettlementNum(runState.stats?.elitesWon) },
		{ label: '装配技能', value: formatSettlementNum((runState.skills || []).length) },
		{ label: '战法与强化', value: formatSettlementNum(boonCount) },
		{ label: '遗物', value: formatSettlementNum((runState.relics || []).length) },
		{ label: '累计输出', value: formatSettlementNum(runState.stats?.damageDealt) },
	];

	const statsHtml = stats
		.map(
			item => `
			<div class="yyjl-settlement-stat">
				<span class="yyjl-settlement-stat-num">${item.value}</span>
				<span class="yyjl-settlement-stat-label">${item.label}</span>
			</div>`
		)
		.join('');

	let actionsHtml = '';
	if (!isVictory) {
		actionsHtml = `<button type="button" class="yyjl-secondary-btn" data-act="lobby" data-sfx="back">
			<span>返回永夜大厅</span>
		</button>`;
	} else if (showGachaBtn) {
		actionsHtml = `<button type="button" class="yyjl-primary-btn" data-act="gacha">
			<span>前往星轨祈愿</span>
			${TREASURE_ARROW_SVG}
		</button>
		<button type="button" class="yyjl-secondary-btn" data-act="lobby" data-sfx="back">
			<span>返回永夜大厅</span>
		</button>`;
	} else {
		actionsHtml = `<button type="button" class="yyjl-primary-btn" data-act="lobby" data-sfx="back">
			<span>返回永夜大厅</span>
		</button>`;
	}

	const overlay = document.createElement('div');
	overlay.className = 'yyjl-main-screen yyjl-v3-modal-backdrop';
	overlay.setAttribute('role', 'dialog');
	overlay.setAttribute('aria-modal', 'true');
	overlay.setAttribute('aria-label', '远征终局结算');

	overlay.innerHTML = `
		<section class="yyjl-modal-shell yyjl-modal-shell--settlement">
			<div class="yyjl-treasure-body yyjl-treasure-body--settlement">
				<span class="yyjl-treasure-eyebrow">${eyebrow}</span>
				<div class="${badgeClass}" aria-hidden="true">
					<div class="yyjl-treasure-badge-core">
						${isVictory ? SETTLEMENT_VICTORY_SVG : SETTLEMENT_DEFEAT_SVG}
					</div>
				</div>
				<h2 class="yyjl-treasure-title yyjl-settlement-title">${title}</h2>
				<p class="yyjl-settlement-subtitle">${subtitle}</p>
				<span class="${ruleClass}" aria-hidden="true"></span>
				${rewardHtml}
				${bountyHtml}
				${trialHtml}
				<div class="yyjl-settlement-stats">${statsHtml}</div>
				<div class="yyjl-treasure-actions yyjl-settlement-actions">${actionsHtml}</div>
			</div>
		</section>
	`;

	overlay.querySelector('[data-act="gacha"]')?.addEventListener('click', () => {
		// 结算层 z-index(560) 高于星轨祈愿主界面(480)：必须移除而非仅禁用点击，否则会盖住祈愿界面
		hideYyjlPopover();
		hideMinimalTooltip(true);
		overlay.remove();
		onOpenGacha?.();
	});
	overlay.querySelector('[data-act="lobby"]').addEventListener('click', () => {
		hideYyjlPopover();
		hideMinimalTooltip(true);
		overlay.remove();
		onBackToLobby();
	});

	document.body.appendChild(overlay);
	return overlay;
}
