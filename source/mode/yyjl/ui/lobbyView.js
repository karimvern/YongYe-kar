/**
 * 《永夜将临》第一批重构：模式主界面 / 入口大厅视图
 * 严格按 16:9 固定视口、60-30-10 永夜暗黑规范渲染真实数据；不修改任何游戏逻辑。
 */

import { game, ui } from '../../../../../../noname.js';
import {
	backgroundItem,
	getBackgroundImageURL,
	getCachedImageURL,
	ensureThumbnailCache,
	refreshBackgroundItem,
} from '../../../background.js';
import { YYJL_PATHS } from '../data/paths.js';
import { YYJL_RELICS } from '../data/relics.js';
import {
	FIVE_PULL_COST,
	formatRemainingTime,
	getGachaAvailableRoster,
} from '../core/gachaState.js';
import {
	YYJL_ASCENSION_EFFECTS,
	loadSelectedAscension,
} from '../core/runState.js';
import {
	openGlossaryModal,
	hideYyjlPopover,
	installYyjlGlossaryEvents,
	escapeHtml,
} from './glossary.js';
import {
	getClaimableAchievementStats,
	computeCompendiumSummary,
} from '../data/achievements.js';
import { getDailyTrialConfig } from '../core/trialEngine.js';
import { openTrialModal } from './trialModal.js';
import { openCompendiumModal } from './compendiumModal.js';
import { openHistoryBuildModal } from './topBar.js';
import { makeHudDraggable, applySavedHudPosition } from './draggableHud.js';
import {
	YyjlSfx,
	isYyjlUiSfxSelfEnabled,
	setYyjlUiSfxEnabled,
	getYyjlUiSfxUserVolume,
	setYyjlUiSfxUserVolume,
} from '../core/uiSfx.js';

/** 入口大厅默认背景原画与本地记忆配置键（与本体全局背景完全隔离） */
export const YYJL_LOBBY_BG_REL_PATH = 'extension/永夜之境/image/newbackground/成为.webp';
const DEFAULT_LOBBY_BG_FILE = '成为.webp';
const LOBBY_BG_CONFIG_KEY = 'yyjl_lobby_bg_v1';

/** 读取 extension/永夜之境/image/newbackground 下全部可选背景（去重，无数据时兜底默认图） */
function buildLobbyBgOptions(lib) {
	const list = [];
	for (const [file, displayName] of Object.entries(backgroundItem || {})) {
		if (!file || file === 'default') continue;
		list.push({
			id: file,
			name: displayName || file,
			url: getBackgroundImageURL(file),
		});
	}
	if (!list.length) {
		list.push({
			id: DEFAULT_LOBBY_BG_FILE,
			name: DEFAULT_LOBBY_BG_FILE.replace(/\.[^.]+$/, ''),
			url: `${lib?.assetURL || ''}${YYJL_LOBBY_BG_REL_PATH}`,
		});
	}
	return list;
}

function readSavedLobbyBgId(lib) {
	let saved = lib?.config?.[LOBBY_BG_CONFIG_KEY];
	if (!saved) {
		try {
			saved = localStorage.getItem(LOBBY_BG_CONFIG_KEY);
		} catch {}
	}
	return typeof saved === 'string' && saved ? saved : DEFAULT_LOBBY_BG_FILE;
}

function writeSavedLobbyBgId(lib, bgId) {
	const value = bgId || DEFAULT_LOBBY_BG_FILE;
	if (lib?.config) lib.config[LOBBY_BG_CONFIG_KEY] = value;
	try {
		game?.saveConfig?.(LOBBY_BG_CONFIG_KEY, value);
	} catch {}
	try {
		localStorage.setItem(LOBBY_BG_CONFIG_KEY, value);
	} catch {}
}

function preloadBgImage(url) {
	return new Promise((resolve, reject) => {
		const probe = new Image();
		probe.decoding = 'async';
		probe.onload = () => {
			if (typeof probe.decode === 'function') {
				probe.decode().then(() => resolve(probe)).catch(() => resolve(probe));
			} else {
				resolve(probe);
			}
		};
		probe.onerror = () => reject(new Error(`背景加载失败：${url}`));
		probe.src = url;
	});
}

/**
 * 渲染模式入口大厅（主界面）
 */
export function renderEntryLobbyView({
	lib,
	savedRun = null,
	metaProfile = null,
	gachaMode = false,
	gachaProfile = null,
	onOpenGacha = null,
	onContinue = null,
	onOpenPrep = null,
	onStartNew = null,
	onExitMode = null,
}) {
	hideYyjlPopover();
	installYyjlGlossaryEvents();
	document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());

	const overlay = document.createElement('div');
	overlay.className = 'yyjl-overlay yyjl-main-screen yyjl-lobby-viewport';

	// 真实数据计算
	const gachaRoster = gachaMode ? getGachaAvailableRoster(lib, gachaProfile) : null;
	const ownedCount = gachaRoster?.ownedSet?.size || 0;
	const weeklyRemaining = gachaRoster?.weeklyInfo
		? formatRemainingTime(gachaRoster.weeklyInfo.remainingMs)
		: '';
	const diamondCount = Math.max(0, Number(gachaProfile?.diamonds) || 0);
	const canFivePull = diamondCount >= FIVE_PULL_COST;

	const maxAsc = Math.max(0, Math.min(20, Number(metaProfile?.maxAscensionUnlocked) || 0));
	const isMaxAsc = maxAsc >= 20;
	const savedAsc = loadSelectedAscension(lib, gachaMode, maxAsc);
	const ascEffectsRowsHtml = YYJL_ASCENSION_EFFECTS.map(item => {
		const unlocked = item.level <= maxAsc;
		const activeInSaved = savedAsc > 0 && item.level <= savedAsc;
		return `
			<div class="yyjl-asc-tip-row${unlocked ? ' is-unlocked' : ' is-locked'}${activeInSaved ? ' is-active-pick' : ''}">
				<span class="yyjl-asc-tip-lv">${escapeHtml(item.label)}</span>
				<span class="yyjl-asc-tip-desc">${escapeHtml(item.desc)}</span>
			</div>
		`;
	}).join('');
	const totalRelics = Object.keys(YYJL_RELICS).length || 1;
	const seenRelics = Array.from(new Set(metaProfile?.seenRelics || [])).filter(id =>
		Boolean(YYJL_RELICS[id])
	).length;
	const relicPct = Math.min(100, Math.round((seenRelics / totalRelics) * 100));
	const totalRuns = Math.max(0, Number(metaProfile?.totalRuns) || 0);
	const totalWins = Math.max(0, Number(metaProfile?.totalWins) || 0);
	const compSummary = computeCompendiumSummary(metaProfile);
	const claimableAch = getClaimableAchievementStats(metaProfile);
	const dailyTrialPreview = getDailyTrialConfig(lib);
	const dailyCleared = Boolean(metaProfile?.trialRecords?.daily?.[dailyTrialPreview.key]?.cleared);

	// 标题副信息（严格单行）
	const titleSubHtml = gachaMode
		? `<span>独立档案 · ${ownedCount} 将</span>${
				weeklyRemaining
					? `<span class="yyjl-title-sub-sep">/</span><span>限免刷新 ${escapeHtml(weeklyRemaining)}</span>`
					: ''
		  }`
		: '<span>标准远征档案</span>';

	// 左侧次级入口：星轨祈愿（仅抽卡模式显示，普通模式留白）
	const navGachaHtml = gachaMode
		? `
			<button type="button" class="yyjl-nav-btn" data-act="open-gacha">
				<span class="yyjl-nav-left">
					<svg class="yyjl-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
						<polygon points="12 3 20 12 12 21 4 12" />
						<line x1="4" y1="12" x2="20" y2="12" />
					</svg>
					<span class="yyjl-nav-label">星轨祈愿</span>
				</span>
				<span class="yyjl-nav-meta">
					<span data-role="lobby-diamonds">${diamondCount.toLocaleString('en-US')}</span>
					${canFivePull ? '<span class="yyjl-nav-meta-accent">可五连</span>' : ''}
				</span>
			</button>
		`
		: '';

	// 左下未完成远征续玩条（仅存在 savedRun 时显示，无存档直接留白）
	let resumeBarHtml = '';
	if (savedRun) {
		const savedCharName = lib?.translate?.[savedRun.character] || savedRun.character || '未知武将';
		const savedPathRaw = YYJL_PATHS[savedRun.pathId]?.name || savedRun.pathId || '';
		const savedPathShort = savedPathRaw.split('·')[0] || savedPathRaw;
		const hujiaText = (savedRun.baseHujia || 0) > 0 ? ` · 甲 ${savedRun.baseHujia}` : '';
		resumeBarHtml = `
			<button type="button" class="yyjl-resume-bar" data-act="continue" data-sfx="embark" aria-label="继续未完成的远征">
				<div class="yyjl-resume-head">
					<span class="yyjl-resume-tag">
						<span class="yyjl-resume-dot" aria-hidden="true"></span>
						<span>未完成远征</span>
					</span>
					<span class="yyjl-resume-progress">第 ${savedRun.act || 1} 幕 · 第 ${savedRun.floor || 0} 层</span>
				</div>
				<div class="yyjl-resume-body">
					<div class="yyjl-resume-char">
						${escapeHtml(savedCharName)}<span>${escapeHtml(savedPathShort)} · 体力 ${savedRun.hp}/${savedRun.maxHp}${escapeHtml(hujiaText)}</span>
					</div>
					<span class="yyjl-resume-cta">
						<span>继续</span>
						<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
							<path d="M9 6l6 6-6 6" />
						</svg>
					</span>
				</div>
			</button>
		`;
	}

	let bgOptions = buildLobbyBgOptions(lib);
	const savedBgId = readSavedLobbyBgId(lib);
	let currentBgIdx = bgOptions.findIndex(item => item.id === savedBgId);
	if (currentBgIdx < 0) {
		currentBgIdx = Math.max(0, bgOptions.findIndex(item => item.id === DEFAULT_LOBBY_BG_FILE));
	}
	const initialBg = bgOptions[currentBgIdx] || bgOptions[0];

	overlay.innerHTML = `
		<div class="yyjl-lobby-bg-stage" data-role="bg-stage" aria-hidden="true">
			<img class="yyjl-lobby-bg-img" data-role="bg-img" src="${escapeHtml(initialBg.url)}" alt="" />
		</div>
		<div class="yyjl-lobby-scrim" aria-hidden="true"></div>

		<div class="yyjl-lobby-shell">
			<section class="yyjl-lobby-left" aria-label="模式信息与次级入口">
				<div class="yyjl-lobby-left-top">
					<header class="yyjl-title-block">
						<div class="yyjl-title-eyebrow">
							<span>ETERNAL NIGHT</span>
							${gachaMode ? '<span class="yyjl-mode-tag">抽卡模式</span>' : ''}
						</div>
						<h1 class="yyjl-main-title">永夜将临</h1>
						<div class="yyjl-title-sub">${titleSubHtml}</div>
					</header>

					<nav class="yyjl-nav-stack" aria-label="次级功能入口">
						<button type="button" class="yyjl-nav-btn" data-act="glossary">
							<span class="yyjl-nav-left">
								<svg class="yyjl-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
									<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4z" />
									<path d="M5 20a3 3 0 0 1 3-3h11" />
								</svg>
								<span class="yyjl-nav-label">图鉴与成就</span>
							</span>
							<span class="yyjl-nav-meta">
								<span>${compSummary.percent}%</span>
								${gachaMode && claimableAch.count > 0 ? `<span class="yyjl-nav-meta-accent" data-role="lobby-ach-dot">可领 ${claimableAch.count}</span>` : ''}
							</span>
						</button>
						<button type="button" class="yyjl-nav-btn" data-act="open-trial">
							<span class="yyjl-nav-left">
								<svg class="yyjl-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
									<circle cx="12" cy="12" r="8" />
									<polygon points="12 7 14 12 12 17 10 12" />
								</svg>
								<span class="yyjl-nav-label">星穹试炼</span>
							</span>
							<span class="yyjl-nav-meta">
								<span>${dailyCleared ? '今日已通' : `A${dailyTrialPreview.ascension} · ${dailyTrialPreview.anomalyStars}★`}</span>
							</span>
						</button>
						${navGachaHtml}
					</nav>
				</div>

				${resumeBarHtml}
			</section>

			<div class="yyjl-lobby-center" aria-hidden="true"></div>

			<section class="yyjl-lobby-right" aria-label="进度概览与主操作">
				<div class="yyjl-top-utility">
					<button type="button" class="yyjl-utility-btn" data-act="open-settings" title="永夜设置（按钮音效与大厅背景）">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
							<line x1="4" y1="7" x2="20" y2="7" />
							<circle cx="9" cy="7" r="2.2" fill="#14161a" />
							<line x1="4" y1="17" x2="20" y2="17" />
							<circle cx="15" cy="17" r="2.2" fill="#14161a" />
						</svg>
						<span>设置</span>
					</button>
					<button type="button" class="yyjl-exit-btn" data-act="exit">
						<span>返回开始页</span>
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
							<path d="M18 6L6 18M6 6l12 12" />
						</svg>
					</button>
					<div class="yyjl-bg-toast" data-role="bg-toast" role="status" aria-live="polite"></div>
				</div>

				<div class="yyjl-overview-wrap">
					<div class="yyjl-ascension-focus" data-role="ascension-focus">
						<div class="yyjl-asc-num">
							<span class="yyjl-asc-num-prefix">A</span><span>${maxAsc}</span>
						</div>
						<div class="yyjl-asc-label">
							<span>进阶等级</span>
							<button type="button" class="yyjl-asc-hint-icon" data-role="asc-hint-trigger" aria-label="查看进阶等级变化说明">?</button>
						</div>
						<div class="yyjl-asc-status${isMaxAsc ? ' is-maxed' : ''}">
							${isMaxAsc ? '已满级 · A20' : `最高已解锁 · ${maxAsc} / 20`}
						</div>
					</div>

					<div class="yyjl-stats-matrix" aria-label="远征档案统计">
						<div class="yyjl-stat-bar-row">
							<div class="yyjl-stat-bar-left">
								<span class="yyjl-stat-name">遗物图鉴收集</span>
								<span class="yyjl-stat-fraction">${seenRelics} / ${totalRelics}</span>
							</div>
							<div class="yyjl-stat-percent">${relicPct}%</div>
							<div class="yyjl-progress-track" aria-hidden="true">
								<div class="yyjl-progress-fill" style="width: ${relicPct}%;"></div>
							</div>
						</div>

						<div class="yyjl-stat-cells">
							<button
								type="button"
								class="yyjl-stat-cell yyjl-stat-cell--link"
								data-act="open-history"
								data-sfx="click"
								aria-label="查看历史战绩"
								title="查看历史战绩"
							>
								<span class="yyjl-stat-name">历史远征</span>
								<span class="yyjl-stat-value">${totalRuns}<span class="yyjl-stat-unit">场</span></span>
								<span class="yyjl-stat-cell-hint">查看战绩<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></span>
							</button>
							<div class="yyjl-stat-cell">
								<span class="yyjl-stat-name">通关次数</span>
								<span class="yyjl-stat-value">${totalWins}<span class="yyjl-stat-unit">次</span></span>
							</div>
						</div>
					</div>
				</div>

				<div class="yyjl-primary-action-wrap">
					<button type="button" class="yyjl-primary-btn" data-act="open-prep" data-sfx="embark">
						<span>${savedRun ? '开启新远征' : '开启远征'}</span>
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
							<path d="M5 12h14M13 6l6 6-6 6" />
						</svg>
					</button>
				</div>
			</section>
		</div>

		<div class="yyjl-asc-tooltip" data-role="asc-tooltip" role="tooltip" aria-hidden="true">
			<div class="yyjl-asc-tip-head">
				<span class="yyjl-asc-tip-title">进阶等级变化</span>
				<span class="yyjl-asc-tip-badge">${
					maxAsc > 0
						? `已解锁 A${maxAsc}${savedAsc > 0 ? ` · 默认 A${savedAsc}` : ''}`
						: '标准 A0'
				}</span>
			</div>
			<p class="yyjl-asc-tip-intro">${
				maxAsc > 0
					? '在筹备页可自由选择 0 ~ 最高已解锁进阶；所选等级以下的机制变化将累加生效，通关当前最高进阶解锁下一级（上限 A20）。'
					: '当前为标准难度（A0），无额外敌方强化。通关后逐级解锁进阶（上限 A20），下方机制变化随进阶等级累加生效：'
			}</p>
			<div class="yyjl-asc-tip-list">${ascEffectsRowsHtml}</div>
		</div>
	`;

	document.body.appendChild(overlay);
	document.body.dataset.yyjlLobby = '1';

	const closeNativeMenuIfOpen = () => {
		try {
			if (ui?.menuContainer && !ui.menuContainer.classList.contains('hidden')) {
				game?.closeMenu?.();
			}
		} catch {}
	};

	// 大厅独立可拖拽快捷球（点击展开：重来 / 选项，仅大厅内展示，记忆拖拽位置）
	const quickDock = document.createElement('div');
	quickDock.className = 'yyjl-lobby-quick-dock';
	quickDock.innerHTML = `
		<button type="button" class="yyjl-lobby-quick-orb" data-sfx="tick" aria-expanded="false" aria-label="系统快捷菜单（可拖拽）" title="点击展开 / 按住拖拽">
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true">
				<line x1="5" y1="7" x2="19" y2="7" />
				<line x1="5" y1="12" x2="19" y2="12" />
				<line x1="5" y1="17" x2="19" y2="17" />
			</svg>
		</button>
		<div class="yyjl-lobby-quick-panel" role="menu" aria-label="系统快捷操作">
			<button type="button" class="yyjl-lobby-quick-item" role="menuitem" data-quick-act="reload" data-sfx="tick">
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
					<path d="M20 12a8 8 0 1 1-2.34-5.66L20 8.5" />
					<path d="M20 4v4.5h-4.5" />
				</svg>
				<span>重来</span>
			</button>
			<button type="button" class="yyjl-lobby-quick-item" role="menuitem" data-quick-act="options" data-sfx="tick">
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
					<line x1="4" y1="7" x2="20" y2="7" />
					<circle cx="9" cy="7" r="2.2" fill="#14161a" />
					<line x1="4" y1="17" x2="20" y2="17" />
					<circle cx="15" cy="17" r="2.2" fill="#14161a" />
				</svg>
				<span>选项</span>
			</button>
		</div>
	`;
	overlay.appendChild(quickDock);

	const quickOrb = quickDock.querySelector('.yyjl-lobby-quick-orb');
	const quickPanel = quickDock.querySelector('.yyjl-lobby-quick-panel');
	let quickExpanded = false;

	const layoutQuickPanel = () => {
		if (!quickDock.isConnected || !quickPanel) return;
		const r = quickDock.getBoundingClientRect();
		if (!r.width) return;
		const pw = quickPanel.offsetWidth || 108;
		const ph = quickPanel.offsetHeight || 80;
		const gap = 8;
		const vw = window.innerWidth || 1280;
		const openDown = r.top - gap - ph < 8;
		const alignRight = r.left + pw > vw - 8;
		quickDock.classList.toggle('is-open-down', openDown);
		quickDock.classList.toggle('is-align-right', alignRight);
	};

	const setQuickExpanded = next => {
		const val = Boolean(next);
		if (quickExpanded === val) return;
		quickExpanded = val;
		quickDock.classList.toggle('is-expanded', val);
		quickOrb?.setAttribute('aria-expanded', val ? 'true' : 'false');
		if (val) layoutQuickPanel();
	};

	const getDefaultQuickPos = el => {
		const vh = window.innerHeight || 720;
		const rect = el?.getBoundingClientRect?.();
		const h = rect?.height || 42;
		return {
			left: 24,
			top: Math.max(12, vh - h - 24),
		};
	};

	const syncQuickDockViewport = () => {
		if (!quickDock.isConnected || !quickDock.classList.contains('yyjl-hud-floating')) return;
		const r = quickDock.getBoundingClientRect();
		if (!r.width) return;
		const vw = window.innerWidth || 1280;
		const vh = window.innerHeight || 720;
		const left = Math.min(Math.max(4, vw - r.width - 4), Math.max(4, r.left));
		const top = Math.min(Math.max(4, vh - r.height - 4), Math.max(4, r.top));
		quickDock.style.left = `${left}px`;
		quickDock.style.top = `${top}px`;
		quickDock.style.right = 'auto';
		quickDock.style.bottom = 'auto';
		layoutQuickPanel();
	};

	makeHudDraggable(quickDock, 'hud_lobby_quick_menu', {
		lib,
		game,
		onPositionChange: () => layoutQuickPanel(),
	});

	requestAnimationFrame(() => {
		if (!quickDock.isConnected) return;
		applySavedHudPosition(quickDock, 'hud_lobby_quick_menu', lib, true, getDefaultQuickPos);
		layoutQuickPanel();
	});

	quickOrb?.addEventListener('click', e => {
		e.stopPropagation();
		setQuickExpanded(!quickExpanded);
	});

	quickDock.querySelector('[data-quick-act="reload"]')?.addEventListener('click', e => {
		e.stopPropagation();
		setQuickExpanded(false);
		game?.reload?.();
	});

	quickDock.querySelector('[data-quick-act="options"]')?.addEventListener('click', e => {
		e.stopPropagation();
		setQuickExpanded(false);
		try {
			if (ui?.menuContainer && !ui.menuContainer.classList.contains('hidden')) {
				game?.closeMenu?.();
				return;
			}
			game?.closePopped?.();
			game?.pause2?.();
			ui?.click?.configMenu?.();
			ui?.system1?.classList?.remove('shown');
			ui?.system2?.classList?.remove('shown');
		} catch {}
	});

	const onDocPointerDownCloseQuick = e => {
		if (!quickExpanded) return;
		if (quickDock.contains(e.target)) return;
		setQuickExpanded(false);
	};
	const onDocKeyDownCloseQuick = e => {
		if (e.key === 'Escape' && quickExpanded) setQuickExpanded(false);
	};
	document.addEventListener('pointerdown', onDocPointerDownCloseQuick, true);
	document.addEventListener('keydown', onDocKeyDownCloseQuick);
	window.addEventListener('resize', syncQuickDockViewport);

	// 背景原画按原比例完整贴合视口并羽化边缘（窗口尺寸变动时自动同步，移除时自动解绑）
	const bgStage = overlay.querySelector('[data-role="bg-stage"]');
	const bgImg = overlay.querySelector('[data-role="bg-img"]');
	const bgToast = overlay.querySelector('[data-role="bg-toast"]');
	let bgToastTimer = null;
	let bgSwapTimer = null;
	let bgSwitchSeq = 0;

	const showBgToast = (name, idx, total) => {
		if (!bgToast || !overlay.isConnected) return;
		clearTimeout(bgToastTimer);
		bgToast.innerHTML = `<span class="yyjl-bg-toast-name">${escapeHtml(name)}</span><span class="yyjl-bg-toast-idx">${idx + 1} / ${total}</span>`;
		bgToast.classList.add('is-visible');
		bgToastTimer = setTimeout(() => {
			bgToast.classList.remove('is-visible');
		}, 1500);
	};

	const syncContainFit = () => {
		if (!overlay.isConnected) {
			window.removeEventListener('resize', syncContainFit);
			return;
		}
		if (!bgImg || !bgImg.naturalWidth || !bgImg.naturalHeight) return;
		const imgRatio = bgImg.naturalWidth / bgImg.naturalHeight;
		const vpW = overlay.clientWidth || window.innerWidth || 1;
		const vpH = overlay.clientHeight || window.innerHeight || 1;
		const vpRatio = vpW / vpH;
		bgImg.classList.toggle('fit-by-width', imgRatio > vpRatio);
		bgImg.classList.toggle('fit-by-height', imgRatio <= vpRatio);
	};

	const onBgLoaded = () => {
		if (!overlay.isConnected) return;
		syncContainFit();
		bgStage?.classList.add('has-image');
	};

	if (bgImg) {
		bgImg.addEventListener('load', onBgLoaded);
		bgImg.addEventListener('error', () => {
			bgStage?.classList.remove('has-image');
		});
		if (bgImg.complete && bgImg.naturalWidth > 0) {
			onBgLoaded();
		}
	}
	window.addEventListener('resize', syncContainFit);

	// 平滑切换背景：先离屏预解码新图，再通过极短 opacity 淡出/换源/淡入避免闪烁
	const applyLobbyBgAt = async (targetIdx, { showHint = true, persist = true } = {}) => {
		if (!bgOptions.length || !bgImg) return;
		const normalizedIdx = ((targetIdx % bgOptions.length) + bgOptions.length) % bgOptions.length;
		const target = bgOptions[normalizedIdx];
		currentBgIdx = normalizedIdx;
		if (persist) writeSavedLobbyBgId(lib, target.id);
		if (showHint) showBgToast(target.name, normalizedIdx, bgOptions.length);

		const seq = ++bgSwitchSeq;
		try {
			await preloadBgImage(target.url);
		} catch {
			return;
		}
		if (seq !== bgSwitchSeq || !overlay.isConnected) return;

		clearTimeout(bgSwapTimer);
		bgImg.classList.add('is-fading');
		bgSwapTimer = setTimeout(() => {
			if (seq !== bgSwitchSeq || !overlay.isConnected) return;
			bgImg.src = target.url;
			syncContainFit();
			bgStage?.classList.add('has-image');
			requestAnimationFrame(() => {
				if (seq === bgSwitchSeq && overlay.isConnected) {
					bgImg.classList.remove('is-fading');
				}
			});
		}, 140);
	};

	// 若尚未扫描 newbackground（如刚新增图片或首次未完成），后台补扫一次并自动恢复记忆项
	if (bgOptions.length <= 1) {
		refreshBackgroundItem()
			.then(() => {
				if (!overlay.isConnected) return;
				const latest = buildLobbyBgOptions(lib);
				if (latest.length <= 1) return;
				bgOptions = latest;
				const matchIdx = bgOptions.findIndex(item => item.id === savedBgId);
				if (matchIdx >= 0 && bgOptions[matchIdx].id !== initialBg.id) {
					applyLobbyBgAt(matchIdx, { showHint: false, persist: false });
				} else if (matchIdx >= 0) {
					currentBgIdx = matchIdx;
				}
			})
			.catch(() => {});
	}

	let activeSettingsModal = null;
	let settingsModalEscHandler = null;
	let settingsModalOpening = false;

	const closeSettingsModal = () => {
		settingsModalOpening = false;
		if (settingsModalEscHandler) {
			window.removeEventListener('keydown', settingsModalEscHandler);
			settingsModalEscHandler = null;
		}
		if (activeSettingsModal) {
			activeSettingsModal.remove();
			activeSettingsModal = null;
		}
		overlay.querySelector('[data-act="open-settings"]')?.classList.remove('is-active');
	};

	const openSettingsModal = async () => {
		if (activeSettingsModal) {
			closeSettingsModal();
			return;
		}
		if (settingsModalOpening) return;
		settingsModalOpening = true;

		const settingsBtn = overlay.querySelector('[data-act="open-settings"]');
		settingsBtn?.classList.add('is-active');

		// 刷新一次目录，确保新放入 image/newbackground 的图片无需重启即可出现
		try {
			await refreshBackgroundItem();
			if (!overlay.isConnected || !settingsModalOpening) {
				settingsModalOpening = false;
				return;
			}
			const latest = buildLobbyBgOptions(lib);
			if (latest.length) {
				bgOptions = latest;
				const syncedIdx = bgOptions.findIndex(item => item.id === readSavedLobbyBgId(lib));
				if (syncedIdx >= 0) currentBgIdx = syncedIdx;
			}
		} catch {}
		if (!overlay.isConnected || !settingsModalOpening) {
			settingsModalOpening = false;
			return;
		}
		settingsModalOpening = false;

		let currentId = bgOptions[currentBgIdx]?.id || readSavedLobbyBgId(lib);
		const currentBgName = bgOptions[currentBgIdx]?.name || '默认背景';
		let sfxEnabled = isYyjlUiSfxSelfEnabled(lib);
		let sfxVolume = getYyjlUiSfxUserVolume(lib);

		const backdrop = document.createElement('div');
		backdrop.className = 'yyjl-bg-modal-backdrop';
		backdrop.setAttribute('role', 'dialog');
		backdrop.setAttribute('aria-modal', 'true');
		backdrop.setAttribute('aria-label', '永夜设置');

		backdrop.innerHTML = `
			<div class="yyjl-bg-modal yyjl-settings-modal">
				<div class="yyjl-bg-modal-head">
					<div class="yyjl-bg-modal-title-wrap">
						<span class="yyjl-bg-modal-title">永夜设置</span>
						<span class="yyjl-bg-modal-sub">音效偏好与大厅背景 · 自动保存</span>
					</div>
					<button type="button" class="yyjl-bg-modal-close" data-act="close-bg-modal" aria-label="关闭">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
							<path d="M18 6L6 18M6 6l12 12" />
						</svg>
					</button>
				</div>
				<div class="yyjl-bg-modal-body yyjl-settings-body">
					<section class="yyjl-settings-section" aria-label="按钮音效设置">
						<div class="yyjl-settings-sec-head">
							<div class="yyjl-settings-sec-title-wrap">
								<span class="yyjl-settings-sec-title">界面按钮音效</span>
								<span class="yyjl-settings-sec-note">独立音量控制，不受游戏本体音量设置影响</span>
							</div>
							<button
								type="button"
								class="yyjl-settings-switch${sfxEnabled ? ' is-on' : ''}"
								role="switch"
								aria-checked="${sfxEnabled}"
								data-act="toggle-sfx"
								data-sfx="none"
							>
								<span class="yyjl-settings-switch-track" aria-hidden="true">
									<span class="yyjl-settings-switch-thumb"></span>
								</span>
								<span class="yyjl-settings-switch-label" data-role="sfx-switch-label">${sfxEnabled ? '已开启' : '已关闭'}</span>
							</button>
						</div>

						<div class="yyjl-sfx-volume-row${sfxEnabled ? '' : ' is-disabled'}" data-role="sfx-volume-row">
							<label class="yyjl-sfx-volume-label" for="yyjl-sfx-vol-slider">音效音量</label>
							<div class="yyjl-sfx-slider-wrap">
								<input
									id="yyjl-sfx-vol-slider"
									type="range"
									class="yyjl-sfx-slider"
									data-role="sfx-slider"
									min="0"
									max="100"
									step="5"
									value="${sfxVolume}"
									style="--sfx-pct: ${sfxVolume}%;"
									${sfxEnabled ? '' : 'disabled'}
								/>
							</div>
							<span class="yyjl-sfx-volume-val" data-role="sfx-volume-val">${sfxVolume === 0 ? '静音' : `${sfxVolume}%`}</span>
						</div>

						<div class="yyjl-sfx-preview-row${sfxEnabled ? '' : ' is-disabled'}" data-role="sfx-preview-row">
							<span class="yyjl-sfx-preview-label">试听音色</span>
							<div class="yyjl-sfx-preview-btns">
								<button type="button" class="yyjl-sfx-preview-btn" data-preview-sfx="click" data-sfx="none" ${sfxEnabled ? '' : 'disabled'}>常规按钮</button>
								<button type="button" class="yyjl-sfx-preview-btn" data-preview-sfx="tick" data-sfx="none" ${sfxEnabled ? '' : 'disabled'}>轻触切换</button>
								<button type="button" class="yyjl-sfx-preview-btn" data-preview-sfx="embark" data-sfx="none" ${sfxEnabled ? '' : 'disabled'}>刀剑出征</button>
								<button type="button" class="yyjl-sfx-preview-btn" data-preview-sfx="warp" data-sfx="none" ${sfxEnabled ? '' : 'disabled'}>五连跃迁</button>
							</div>
						</div>
					</section>

					<section class="yyjl-settings-section" aria-label="大厅背景设置">
						<div class="yyjl-settings-sec-head">
							<div class="yyjl-settings-sec-title-wrap">
								<span class="yyjl-settings-sec-title">大厅背景</span>
								<span class="yyjl-settings-sec-note">
									当前：<strong data-role="bg-current-name">${escapeHtml(currentBgName)}</strong> · ${bgOptions.length} 张（image/newbackground）
								</span>
							</div>
						</div>
						${
							bgOptions.length
								? `<div class="yyjl-bg-grid" data-role="bg-grid"></div>`
								: `<div class="yyjl-bg-empty">未在 image/newbackground 目录下发现可用背景图</div>`
						}
					</section>
				</div>
			</div>
		`;

		const switchEl = backdrop.querySelector('[data-act="toggle-sfx"]');
		const switchLabelEl = backdrop.querySelector('[data-role="sfx-switch-label"]');
		const volumeRowEl = backdrop.querySelector('[data-role="sfx-volume-row"]');
		const previewRowEl = backdrop.querySelector('[data-role="sfx-preview-row"]');
		const sliderEl = backdrop.querySelector('[data-role="sfx-slider"]');
		const volumeValEl = backdrop.querySelector('[data-role="sfx-volume-val"]');
		const previewBtns = Array.from(backdrop.querySelectorAll('[data-preview-sfx]'));
		const currentBgNameEl = backdrop.querySelector('[data-role="bg-current-name"]');

		const syncSfxControls = () => {
			if (switchEl) {
				switchEl.classList.toggle('is-on', sfxEnabled);
				switchEl.setAttribute('aria-checked', String(sfxEnabled));
			}
			if (switchLabelEl) {
				switchLabelEl.textContent = sfxEnabled ? '已开启' : '已关闭';
			}
			volumeRowEl?.classList.toggle('is-disabled', !sfxEnabled);
			previewRowEl?.classList.toggle('is-disabled', !sfxEnabled);
			if (sliderEl) {
				sliderEl.disabled = !sfxEnabled;
				sliderEl.value = String(sfxVolume);
				sliderEl.style.setProperty('--sfx-pct', `${sfxVolume}%`);
			}
			if (volumeValEl) {
				volumeValEl.textContent = sfxVolume === 0 ? '静音' : `${sfxVolume}%`;
			}
			previewBtns.forEach(btn => {
				btn.disabled = !sfxEnabled;
			});
		};

		switchEl?.addEventListener('click', () => {
			sfxEnabled = setYyjlUiSfxEnabled(lib, game, !sfxEnabled);
			syncSfxControls();
			if (sfxEnabled) {
				YyjlSfx.play('confirm', lib);
			}
		});

		sliderEl?.addEventListener('input', () => {
			sfxVolume = setYyjlUiSfxUserVolume(lib, game, sliderEl.value);
			syncSfxControls();
		});
		sliderEl?.addEventListener('change', () => {
			sfxVolume = setYyjlUiSfxUserVolume(lib, game, sliderEl.value);
			syncSfxControls();
			if (sfxEnabled && sfxVolume > 0) {
				YyjlSfx.play('click', lib);
			}
		});

		previewBtns.forEach(btn => {
			btn.addEventListener('click', () => {
				if (!sfxEnabled) return;
				const sfxType = btn.dataset.previewSfx;
				if (sfxType) YyjlSfx.play(sfxType, lib);
			});
		});

		const grid = backdrop.querySelector('[data-role="bg-grid"]');
		if (grid) {
			const optionButtons = [];
			const syncSelectedBgUi = selectedId => {
				optionButtons.forEach(({ btn, item }) => {
					const isSel = item.id === selectedId;
					btn.classList.toggle('is-selected', isSel);
					const foot = btn.querySelector('.yyjl-bg-option-foot');
					const oldBadge = foot?.querySelector('.yyjl-bg-option-badge');
					if (isSel && !oldBadge && foot) {
						const badge = document.createElement('span');
						badge.className = 'yyjl-bg-option-badge';
						badge.textContent = '当前';
						foot.appendChild(badge);
					} else if (!isSel && oldBadge) {
						oldBadge.remove();
					}
				});
			};

			bgOptions.forEach((item, idx) => {
				const selected = item.id === currentId;
				const btn = document.createElement('button');
				btn.type = 'button';
				btn.className = `yyjl-bg-option${selected ? ' is-selected' : ''}`;
				btn.innerHTML = `
					<div class="yyjl-bg-thumb-wrap">
						<img class="yyjl-bg-thumb" loading="lazy" alt="${escapeHtml(item.name)}" />
					</div>
					<div class="yyjl-bg-option-foot">
						<span class="yyjl-bg-option-name">${escapeHtml(item.name)}</span>
						${selected ? '<span class="yyjl-bg-option-badge">当前</span>' : ''}
					</div>
				`;

				const thumb = btn.querySelector('.yyjl-bg-thumb');
				if (thumb) {
					thumb.addEventListener('load', () => thumb.classList.add('is-loaded'));
					thumb.addEventListener('error', () => {
						if (thumb.dataset.fallbackApplied) return;
						thumb.dataset.fallbackApplied = '1';
						thumb.src = item.url;
					});
					// 优先复用 background.js 的 .cache 缩略图，不存在时无缝回退原图
					ensureThumbnailCache(item.id)
						.then(hasCache => {
							if (!backdrop.isConnected) return;
							thumb.src = hasCache ? getCachedImageURL(item.id) : item.url;
						})
						.catch(() => {
							if (!backdrop.isConnected) return;
							thumb.src = item.url;
						});
				}

				btn.addEventListener('click', () => {
					currentId = item.id;
					applyLobbyBgAt(idx, { showHint: true, persist: true });
					if (currentBgNameEl) currentBgNameEl.textContent = item.name;
					syncSelectedBgUi(currentId);
				});

				optionButtons.push({ btn, item });
				grid.appendChild(btn);
			});
		}

		backdrop.querySelector('[data-act="close-bg-modal"]')?.addEventListener('click', closeSettingsModal);
		backdrop.addEventListener('click', e => {
			if (e.target === backdrop) closeSettingsModal();
		});

		settingsModalEscHandler = e => {
			if (e.key === 'Escape') closeSettingsModal();
		};
		window.addEventListener('keydown', settingsModalEscHandler);

		overlay.appendChild(backdrop);
		activeSettingsModal = backdrop;
	};

	// 历史战绩弹窗（读取档案 history，最近 30 场远征；支持筛选、展开明细与一键查看该场构筑弹窗）
	let activeHistoryModal = null;
	let historyModalEscHandler = null;

	const closeHistoryModal = () => {
		if (historyModalEscHandler) {
			window.removeEventListener('keydown', historyModalEscHandler);
			historyModalEscHandler = null;
		}
		if (activeHistoryModal) {
			activeHistoryModal.remove();
			activeHistoryModal = null;
		}
	};

	const openHistoryModal = () => {
		if (activeHistoryModal) {
			closeHistoryModal();
			return;
		}
		hideAscTooltip(true);
		const history = Array.isArray(metaProfile?.history) ? metaProfile.history : [];
		const recentWins = history.filter(entry => entry?.victory).length;
		const recentLosses = history.length - recentWins;
		const recentRate = history.length ? Math.round((recentWins / history.length) * 100) : 0;

		const formatTime = ts => {
			const d = new Date(ts);
			if (Number.isNaN(d.getTime())) return '--';
			const pad = n => String(n).padStart(2, '0');
			return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
		};

		const rowsHtml = history.length
			? history
					.map((entry, idx) => {
						const isWin = Boolean(entry.victory);
						const charName = lib?.translate?.[entry.character] || entry.character || '未知武将';
						const pathInfo = YYJL_PATHS[entry.pathId];
						const pathName = pathInfo?.name || entry.pathId || '未知路线';
						const asc = Math.max(0, Number(entry.ascension) || 0);
						const stats = entry.stats || {};
						const battlesWon = Math.max(0, Number(stats.battlesWon) || 0);
						const elitesWon = Math.max(0, Number(stats.elitesWon) || 0);
						const bossesWon = Math.max(0, Number(stats.bossesWon) || 0);
						const skillCount = Math.max(
							0,
							Number(entry.skillCount ?? entry.buildSnapshot?.skills?.length) || 0
						);
						const hasZhanfaInfo =
							typeof entry.zhanfaCount === 'number' || Array.isArray(entry.buildSnapshot?.zhanfas);
						const zhanfaCount = hasZhanfaInfo
							? Math.max(0, Number(entry.zhanfaCount ?? entry.buildSnapshot?.zhanfas?.length) || 0)
							: null;
						const relicIds = Array.isArray(entry.relics)
							? entry.relics.filter(id => Boolean(YYJL_RELICS[id]))
							: [];
						const anomalyCount = Array.isArray(entry.anomalies) ? entry.anomalies.length : 0;
						const progress = isWin
							? '通关'
							: `止步 第 ${Math.max(1, Number(entry.act) || 1)} 幕 · 第 ${Math.max(0, Number(entry.floor) || 0)} 层`;
						const relicChips = relicIds.length
							? relicIds
									.map(id => {
										const relic = YYJL_RELICS[id];
										return `<span class="yyjl-history-relic">${escapeHtml(relic.icon || '')}${escapeHtml(relic.name)}</span>`;
									})
									.join('')
							: '<span class="yyjl-history-relic-empty">无遗物</span>';
						const metaTags = [];
						if (entry.isSoloRun) metaTags.push('<span class="yyjl-history-meta-tag">孤勇旅者</span>');
						if (entry.trialMeta?.title) {
							metaTags.push(`<span class="yyjl-history-meta-tag">${escapeHtml(entry.trialMeta.title)}</span>`);
						}
						if (anomalyCount > 0) {
							metaTags.push(`<span class="yyjl-history-meta-tag">异象 ×${anomalyCount}</span>`);
						}
						return `
						<div class="yyjl-history-item${isWin ? ' is-win' : ' is-loss'}" data-result="${isWin ? 'win' : 'loss'}">
							<div class="yyjl-history-row" role="button" tabindex="0" data-idx="${idx}" aria-expanded="false">
								<span class="yyjl-history-result">
									<span class="yyjl-history-chevron" aria-hidden="true">▸</span>
									<span>${isWin ? '通关' : '失败'}</span>
								</span>
								<span class="yyjl-history-char">${escapeHtml(charName)}</span>
								<span class="yyjl-history-path">${escapeHtml(pathName.split('·')[0] || pathName)}</span>
								<span class="yyjl-history-asc">A${asc}</span>
								<span class="yyjl-history-progress">${escapeHtml(progress)}</span>
								<span class="yyjl-history-time">${formatTime(entry.at)}</span>
								<span class="yyjl-history-actions">
									<button type="button" class="yyjl-history-build-btn" data-act="view-build" data-idx="${idx}" title="查看该场远征构筑">构筑</button>
								</span>
							</div>
							<div class="yyjl-history-detail" hidden>
								<div class="yyjl-history-detail-top">
									<div class="yyjl-history-detail-stats">
										<span>战斗 <strong>${battlesWon}</strong></span>
										<span>精英 <strong>${elitesWon}</strong></span>
										<span>Boss <strong>${bossesWon}</strong></span>
										<span>技能 <strong>${skillCount}</strong></span>
										${zhanfaCount !== null ? `<span>战法 <strong>${zhanfaCount}</strong></span>` : ''}
										<span>遗物 <strong>${relicIds.length}</strong></span>
										${metaTags.join('')}
									</div>
									<button type="button" class="yyjl-history-detail-build-btn" data-act="view-build" data-idx="${idx}">查看完整构筑</button>
								</div>
								<div class="yyjl-history-relics">${relicChips}</div>
							</div>
						</div>
					`;
					})
					.join('')
			: '<div class="yyjl-history-empty">暂无历史战绩，开启你的第一次远征吧</div>';

		const backdrop = document.createElement('div');
		backdrop.className = 'yyjl-bg-modal-backdrop yyjl-history-backdrop';
		backdrop.setAttribute('role', 'dialog');
		backdrop.setAttribute('aria-modal', 'true');
		backdrop.setAttribute('aria-label', '历史战绩');

		backdrop.innerHTML = `
			<div class="yyjl-bg-modal yyjl-history-modal">
				<div class="yyjl-bg-modal-head">
					<div class="yyjl-bg-modal-title-wrap">
						<span class="yyjl-bg-modal-title">历史战绩</span>
						<span class="yyjl-bg-modal-sub">${gachaMode ? '抽卡模式' : '标准模式'} · 最近 ${history.length} 场 · 胜率 ${recentRate}%</span>
					</div>
					<div class="yyjl-history-head-right">
						${
							history.length
								? `<div class="yyjl-history-filters" role="tablist" aria-label="战绩筛选">
									<button type="button" class="yyjl-history-filter is-active" data-filter="all" aria-selected="true">全部 <span>${history.length}</span></button>
									<button type="button" class="yyjl-history-filter" data-filter="win" aria-selected="false">通关 <span>${recentWins}</span></button>
									<button type="button" class="yyjl-history-filter" data-filter="loss" aria-selected="false">失败 <span>${recentLosses}</span></button>
								</div>`
								: ''
						}
						<button type="button" class="yyjl-bg-modal-close" data-act="close-history-modal" aria-label="关闭">
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
								<path d="M18 6L6 18M6 6l12 12" />
							</svg>
						</button>
					</div>
				</div>
				<div class="yyjl-history-table-head" aria-hidden="true">
					<span>结果</span>
					<span>武将</span>
					<span>路线</span>
					<span>进阶</span>
					<span>进度</span>
					<span class="yyjl-history-col-right">时间</span>
					<span class="yyjl-history-col-right">构筑</span>
				</div>
				<div class="yyjl-history-scroll">
					${rowsHtml}
					<div class="yyjl-history-empty yyjl-history-filter-empty is-hidden">当前筛选条件下暂无战绩记录</div>
				</div>
			</div>
		`;

		backdrop.querySelector('[data-act="close-history-modal"]')?.addEventListener('click', closeHistoryModal);
		backdrop.addEventListener('click', e => {
			if (e.target === backdrop) closeHistoryModal();
		});

		const openEntryBuild = idx => {
			const entry = history[idx];
			if (!entry) return;
			YyjlSfx.play('click', lib);
			openHistoryBuildModal(entry, lib);
		};

		backdrop.querySelectorAll('[data-act="view-build"]').forEach(btn => {
			btn.addEventListener('click', e => {
				e.stopPropagation();
				const idx = Number(btn.dataset.idx);
				if (Number.isInteger(idx)) openEntryBuild(idx);
			});
		});

		const toggleRowDetail = row => {
			const detail = row.parentElement?.querySelector('.yyjl-history-detail');
			if (!detail) return;
			const willOpen = detail.hidden;
			backdrop.querySelectorAll('.yyjl-history-detail:not([hidden])').forEach(el => {
				if (el !== detail) {
					el.hidden = true;
					el.parentElement?.querySelector('.yyjl-history-row')?.setAttribute('aria-expanded', 'false');
				}
			});
			detail.hidden = !willOpen;
			row.setAttribute('aria-expanded', String(willOpen));
		};

		backdrop.querySelectorAll('.yyjl-history-row').forEach(row => {
			row.addEventListener('click', () => toggleRowDetail(row));
			row.addEventListener('keydown', e => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					toggleRowDetail(row);
				}
			});
		});

		const filterEmptyEl = backdrop.querySelector('.yyjl-history-filter-empty');
		backdrop.querySelectorAll('.yyjl-history-filter').forEach(filterBtn => {
			filterBtn.addEventListener('click', () => {
				const mode = filterBtn.dataset.filter || 'all';
				backdrop.querySelectorAll('.yyjl-history-filter').forEach(btn => {
					const active = btn === filterBtn;
					btn.classList.toggle('is-active', active);
					btn.setAttribute('aria-selected', String(active));
				});
				let visibleCount = 0;
				backdrop.querySelectorAll('.yyjl-history-item').forEach(item => {
					const match = mode === 'all' || item.dataset.result === mode;
					item.classList.toggle('is-hidden', !match);
					if (match) visibleCount += 1;
				});
				if (filterEmptyEl) {
					filterEmptyEl.classList.toggle('is-hidden', visibleCount > 0 || !history.length);
				}
			});
		});

		historyModalEscHandler = e => {
			if (e.key !== 'Escape') return;
			if (document.querySelector('.yyjl-deck-modal-root')) return;
			closeHistoryModal();
		};
		window.addEventListener('keydown', historyModalEscHandler);
		overlay.appendChild(backdrop);
		activeHistoryModal = backdrop;
	};

	// 进阶等级说明浮层（仅悬停/点击问号触发，自动定位至左侧留白区）
	const ascFocusEl = overlay.querySelector('[data-role="ascension-focus"]');
	const ascHintEl = overlay.querySelector('[data-role="asc-hint-trigger"]');
	const ascTooltipEl = overlay.querySelector('[data-role="asc-tooltip"]');
	let ascTipPinned = false;
	let ascTipHideTimer = null;

	const positionAscTooltip = () => {
		const anchorEl = ascFocusEl || ascHintEl;
		if (!anchorEl || !ascTooltipEl) return;
		const rect = anchorEl.getBoundingClientRect();
		const vw = window.innerWidth || 1280;
		const vh = window.innerHeight || 720;
		const pad = 16;
		const tipW = ascTooltipEl.offsetWidth || 340;
		const tipH = ascTooltipEl.offsetHeight || 260;

		let left = rect.left - tipW - 14;
		let top = rect.top + rect.height / 2 - tipH / 2;

		if (left < pad) {
			left = Math.max(pad, Math.min(vw - tipW - pad, rect.left + rect.width / 2 - tipW / 2));
			top = rect.bottom + 10;
			if (top + tipH > vh - pad) {
				top = rect.top - tipH - 10;
			}
		}
		top = Math.max(pad, Math.min(vh - tipH - pad, top));
		ascTooltipEl.style.left = `${Math.round(left)}px`;
		ascTooltipEl.style.top = `${Math.round(top)}px`;
	};

	const showAscTooltip = (pinned = false) => {
		if (!ascTooltipEl || !ascHintEl) return;
		clearTimeout(ascTipHideTimer);
		if (pinned) ascTipPinned = true;
		ascHintEl.classList.add('is-tip-open');
		ascTooltipEl.classList.add('is-visible');
		ascTooltipEl.classList.toggle('is-pinned', ascTipPinned);
		ascTooltipEl.setAttribute('aria-hidden', 'false');
		positionAscTooltip();
	};

	const hideAscTooltip = (force = false) => {
		clearTimeout(ascTipHideTimer);
		if (ascTipPinned && !force) return;
		ascTipPinned = false;
		ascHintEl?.classList.remove('is-tip-open');
		if (ascTooltipEl) {
			ascTooltipEl.classList.remove('is-visible', 'is-pinned');
			ascTooltipEl.setAttribute('aria-hidden', 'true');
		}
	};

	const scheduleHideAscTooltip = () => {
		if (ascTipPinned) return;
		clearTimeout(ascTipHideTimer);
		ascTipHideTimer = setTimeout(() => hideAscTooltip(false), 120);
	};

	const onDocClickCloseAscTip = e => {
		if (!ascTipPinned) return;
		if (ascHintEl?.contains(e.target) || ascTooltipEl?.contains(e.target)) return;
		hideAscTooltip(true);
	};
	const onDocEscCloseAscTip = e => {
		if (e.key === 'Escape') hideAscTooltip(true);
	};
	const onResizeSyncAscTip = () => {
		if (ascTooltipEl?.classList.contains('is-visible')) positionAscTooltip();
	};

	if (ascHintEl && ascTooltipEl) {
		ascHintEl.addEventListener('mouseenter', () => {
			if (!ascTipPinned) showAscTooltip(false);
		});
		ascHintEl.addEventListener('mouseleave', scheduleHideAscTooltip);
		ascHintEl.addEventListener('focus', () => {
			if (!ascTipPinned) showAscTooltip(false);
		});
		ascHintEl.addEventListener('blur', scheduleHideAscTooltip);
		ascHintEl.addEventListener('click', e => {
			e.stopPropagation();
			if (ascTipPinned) {
				hideAscTooltip(true);
			} else {
				showAscTooltip(true);
			}
		});
		ascTooltipEl.addEventListener('mouseenter', () => clearTimeout(ascTipHideTimer));
		ascTooltipEl.addEventListener('mouseleave', scheduleHideAscTooltip);
		ascTooltipEl.addEventListener('click', e => e.stopPropagation());
		document.addEventListener('click', onDocClickCloseAscTip);
		document.addEventListener('keydown', onDocEscCloseAscTip);
		window.addEventListener('resize', onResizeSyncAscTip);
	}

	const cleanupListeners = () => {
		setQuickExpanded(false);
		closeSettingsModal();
		closeHistoryModal();
		closeNativeMenuIfOpen();
		delete document.body.dataset.yyjlLobby;
		hideAscTooltip(true);
		clearTimeout(bgToastTimer);
		clearTimeout(bgSwapTimer);
		bgSwitchSeq++;
		window.removeEventListener('resize', syncContainFit);
		window.removeEventListener('resize', onResizeSyncAscTip);
		window.removeEventListener('resize', syncQuickDockViewport);
		document.removeEventListener('pointerdown', onDocPointerDownCloseQuick, true);
		document.removeEventListener('keydown', onDocKeyDownCloseQuick);
		document.removeEventListener('click', onDocClickCloseAscTip);
		document.removeEventListener('keydown', onDocEscCloseAscTip);
		hideYyjlPopover();
	};

	const cleanupAndRemove = () => {
		cleanupListeners();
		overlay.remove();
	};

	// 交互绑定（全部复用现有模式回调，零逻辑改动）
	overlay.querySelector('[data-act="open-settings"]')?.addEventListener('click', () => {
		openSettingsModal();
	});
	overlay.querySelector('[data-act="open-history"]')?.addEventListener('click', openHistoryModal);
	const glossaryBtn = overlay.querySelector('[data-act="glossary"]');
	glossaryBtn?.addEventListener('click', () => {
		glossaryBtn.classList.add('is-active');
		const clearActive = () => glossaryBtn.classList.remove('is-active');
		openCompendiumModal({
			lib,
			gachaMode,
			ownedRelics: savedRun?.relics || [],
			onDiamondsChanged: newBalance => {
				const dEl = overlay.querySelector('[data-role="lobby-diamonds"]');
				if (dEl && typeof newBalance === 'number') {
					dEl.textContent = newBalance.toLocaleString('en-US');
				}
				const achDot = overlay.querySelector('[data-role="lobby-ach-dot"]');
				if (achDot) achDot.remove();
			},
			onClose: clearActive,
		});
	});

	overlay.querySelector('[data-act="open-trial"]')?.addEventListener('click', () => {
		openTrialModal({
			lib,
			metaProfile,
			gachaMode,
			onStartTrial: cfg => {
				cleanupAndRemove();
				onStartNew?.(cfg);
			},
		});
	});

	overlay.querySelector('[data-act="open-gacha"]')?.addEventListener('click', () => {
		// 先保留大厅遮罩直至星轨祈愿界面挂载完成，避免切换瞬间露底
		cleanupListeners();
		overlay.style.pointerEvents = 'none';
		onOpenGacha?.();
	});

	overlay.querySelector('[data-act="continue"]')?.addEventListener('click', () => {
		cleanupAndRemove();
		onContinue?.();
	});

	overlay.querySelector('[data-act="open-prep"]')?.addEventListener('click', () => {
		cleanupAndRemove();
		onOpenPrep?.();
	});

	overlay.querySelector('[data-act="exit"]')?.addEventListener('click', () => {
		cleanupListeners();
		onExitMode?.();
	});

	return overlay;
}
