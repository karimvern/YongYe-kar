/**
 * 《永夜将临》第五批重构：爬塔路线地图视图（暗黑星图 / 回廊脉络）
 *
 * 严格遵循预览定稿规范：
 * - 16:9 固定全屏三栏全高布局（左 22% 章节信息 · 中 56% 星图画布 · 右 22% 独立图例）
 * - 零整页滚动、零节点下方堆字、零发光阴影、零 Emoji，全套 1.5px 单色线性 SVG
 * - 五种明确节点/路径状态（可选下一步 / 已走过 / 当前所在 / 未来可达 / 已错过不可达）
 * - 画布上下 7% 羽化遮罩并预留 112px/108px 安全内边距；单行 Tooltip 独立外层悬浮避让视口边界
 */

import { MAP_COLS, MAP_ROWS } from '../core/mapGenerator.js';
import {
	getAvailableNextNodeIds,
	ensureSquadNormalized,
	switchActiveSquadMember,
} from '../core/runState.js';
import { YYJL_ACTS, YYJL_BOSSES, getActBossCount, pickActBossIds } from '../data/enemies.js';
import { getWeatherDef } from '../data/curses.js';
import { hideYyjlPopover, escapeHtml } from './glossary.js';
import { bindMinimalTooltip, hideMinimalTooltip } from './eventView.js';
import { lib as coreLib, _status } from '../../../../../../noname.js';

// =====================================================================
// 1. 节点类型与单色线性 SVG 图标库（1.5px 细线，零 Emoji）
// =====================================================================
const NODE_META = {
	monster: {
		id: 'monster',
		label: '普通战斗',
		desc: '常规敌军遭遇',
		danger: false,
		shape: 'circle',
		svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
			<line x1="6" y1="18" x2="18.5" y2="5.5" />
			<line x1="18" y1="18" x2="5.5" y2="5.5" />
			<line x1="5" y1="14.5" x2="9.5" y2="19" />
			<line x1="19" y1="14.5" x2="14.5" y2="19" />
		</svg>`,
	},
	elite: {
		id: 'elite',
		label: '精英战斗',
		desc: '高危强敌与遗物',
		danger: true,
		shape: 'diamond',
		svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
			<path d="M5.5 5.5L8 10h8l2.5-4.5" />
			<path d="M7.5 10v5.5L12 19l4.5-3.5V10" />
			<line x1="9.8" y1="13" x2="11" y2="13" />
			<line x1="13" y1="13" x2="14.2" y2="13" />
		</svg>`,
	},
	event: {
		id: 'event',
		label: '未知事件',
		desc: '残昼遗迹奇遇',
		danger: false,
		shape: 'circle',
		svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
			<path d="M9.2 8.8a3 3 0 1 1 4.4 2.7c-1 .5-1.6 1.2-1.6 2.3v.7" />
			<rect x="11.4" y="17.8" width="1.2" height="1.2" />
		</svg>`,
	},
	shop: {
		id: 'shop',
		label: '永夜商铺',
		desc: '古币交易补给',
		danger: false,
		shape: 'circle',
		svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
			<line x1="12" y1="5" x2="12" y2="18.5" />
			<line x1="5.5" y1="8" x2="18.5" y2="8" />
			<path d="M5.5 8L3.8 13.5h3.4L5.5 8z" />
			<path d="M18.5 8l-1.7 5.5h3.4L18.5 8z" />
			<line x1="8.5" y1="18.5" x2="15.5" y2="18.5" />
		</svg>`,
	},
	campfire: {
		id: 'campfire',
		label: '篝火休整',
		desc: '回复体力或锻造',
		danger: false,
		shape: 'circle',
		svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
			<path d="M12 4.5c2.2 2.5 3.8 4.6 3.8 7.1a3.8 3.8 0 0 1-7.6 0c0-2.5 1.6-4.6 3.8-7.1z" />
			<line x1="6.5" y1="19" x2="17.5" y2="16.5" />
			<line x1="17.5" y1="19" x2="6.5" y2="16.5" />
		</svg>`,
	},
	treasure: {
		id: 'treasure',
		label: '秘宝宝箱',
		desc: '开启遗落秘宝',
		danger: false,
		shape: 'circle',
		svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
			<rect x="4.5" y="7" width="15" height="11" />
			<line x1="4.5" y1="11.2" x2="19.5" y2="11.2" />
			<polygon points="12,9.5 13.8,11.2 12,13 10.2,11.2" />
		</svg>`,
	},
	boss: {
		id: 'boss',
		label: '幕末首领',
		desc: '回廊守门主宰',
		danger: true,
		shape: 'diamond',
		svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
			<path d="M4.5 17L6.8 8.5l5.2 4.2 5.2-4.2 2.3 8.5H4.5z" />
			<polygon points="12,4 13.6,6.5 12,9 10.4,6.5" />
			<line x1="5.5" y1="19.8" x2="18.5" y2="19.8" />
		</svg>`,
	},
};

const LEGEND_ORDER = ['monster', 'elite', 'event', 'shop', 'campfire', 'treasure', 'boss'];

const ACT_EN_TAG = {
	1: 'CORRIDOR',
	2: 'STAR RIFT',
	3: 'THRONE',
};

const CHECK_SVG = `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<polyline points="2.5 6.3 5 8.8 9.6 3.4" />
</svg>`;

const LOCATE_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
	<circle cx="12" cy="12" r="5.5" />
	<line x1="12" y1="2.5" x2="12" y2="6.5" />
	<line x1="12" y1="17.5" x2="12" y2="21.5" />
	<line x1="2.5" y1="12" x2="6.5" y2="12" />
	<line x1="17.5" y1="12" x2="21.5" y2="12" />
</svg>`;

const BACK_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<polyline points="10 5 4 12 10 19" />
	<line x1="4" y1="12" x2="20" y2="12" />
</svg>`;

const STAR_BACKDROP_SVG = `<svg class="yyjl-map-star-svg" viewBox="0 0 600 600" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">
	<circle cx="300" cy="300" r="268" stroke-dasharray="3 11" />
	<circle cx="300" cy="300" r="196" />
	<circle cx="300" cy="300" r="118" stroke-dasharray="2 9" />
	<polygon points="300,34 566,300 300,566 34,300" stroke-dasharray="4 10" />
	<line x1="300" y1="12" x2="300" y2="588" stroke-dasharray="2 10" />
	<line x1="12" y1="300" x2="588" y2="300" stroke-dasharray="2 10" />
</svg>`;

const STATE_TAG_TEXT = {
	available: { text: '点击前往', muted: false },
	current: { text: '当前所在', muted: false },
	visited: { text: '已通过', muted: true },
	future: { text: '', muted: true },
	unreachable: { text: '不可达', muted: true },
};

// =====================================================================
// 2. 节点五态、轨迹边与前方剩余数量计算
// =====================================================================
function computeMapState(runState) {
	const mapData = runState.map;
	const nodes = mapData?.nodes || {};
	const currentId = runState.currentNodeId || null;
	const visitedList = Array.isArray(runState.visitedNodeIds) ? [...runState.visitedNodeIds] : [];
	if (currentId && !visitedList.includes(currentId)) {
		visitedList.push(currentId);
	}
	const visitedSet = new Set(visitedList);

	const availableIds = new Set(getAvailableNextNodeIds(runState));

	// 从当前可选下一步出发做前向 BFS，得出所有未来可达节点
	const reachableFutureIds = new Set();
	const queue = [...availableIds];
	while (queue.length) {
		const id = queue.shift();
		if (reachableFutureIds.has(id)) continue;
		reachableFutureIds.add(id);
		const node = nodes[id];
		if (node && Array.isArray(node.children)) {
			for (const cid of node.children) {
				if (!reachableFutureIds.has(cid)) queue.push(cid);
			}
		}
	}

	// 精确已走过的相邻有向边集合
	const traversedEdgeKeys = new Set();
	for (let i = 0; i < visitedList.length - 1; i++) {
		const fromId = visitedList[i];
		const toId = visitedList[i + 1];
		if (nodes[fromId]?.children?.includes(toId)) {
			traversedEdgeKeys.add(`${fromId}->${toId}`);
		}
	}

	const nodeStates = {};
	for (const node of Object.values(nodes)) {
		if (node.id === currentId) {
			nodeStates[node.id] = 'current';
		} else if (visitedSet.has(node.id)) {
			nodeStates[node.id] = 'visited';
		} else if (availableIds.has(node.id)) {
			nodeStates[node.id] = 'available';
		} else if (reachableFutureIds.has(node.id)) {
			nodeStates[node.id] = 'future';
		} else {
			nodeStates[node.id] = 'unreachable';
		}
	}

	const remainingCounts = {};
	for (const typeId of LEGEND_ORDER) remainingCounts[typeId] = 0;
	for (const id of reachableFutureIds) {
		const n = nodes[id];
		if (n && remainingCounts[n.type] !== undefined) {
			remainingCounts[n.type] += 1;
		}
	}

	return {
		currentId,
		visitedSet,
		availableIds,
		reachableFutureIds,
		traversedEdgeKeys,
		nodeStates,
		remainingCounts,
	};
}

// =====================================================================
// 3. 主入口：渲染第五批重构版【爬塔路线地图界面】
// =====================================================================
export function showMapView(
	runState,
	onPickNode,
	{ lib = null, onPersist = null, preview = false, backLabel = '返回', onClose = null } = {}
) {
	const libRef = lib || coreLib;
	hideYyjlPopover();
	hideMinimalTooltip(true);
	// 只读预览层：不清理任何现有主屏（战斗 / 房间视图原样保留），也不改动 runState
	if (!preview) {
		document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());
	}

	const mapData = runState?.map;
	if (!mapData || !mapData.nodes) return null;
	if (!preview) {
		ensureSquadNormalized(runState);
	}

	const actNum = runState.act || 1;
	const actInfo = YYJL_ACTS[actNum] || YYJL_ACTS[1];
	const targetBossCount = getActBossCount(actNum);
	let resolvedBossIds = Array.isArray(mapData.actBossIds) && mapData.actBossIds.length
		? mapData.actBossIds.filter(id => Boolean(YYJL_BOSSES[id])).slice(0, targetBossCount)
		: [];
	if (resolvedBossIds.length < targetBossCount) {
		const primaryId = mapData.actBossId || actInfo.bossId;
		const fallbackIds = pickActBossIds(actNum, runState?.seed || 1);
		const merged = [
			...resolvedBossIds,
			...(primaryId && YYJL_BOSSES[primaryId] ? [primaryId] : []),
			...fallbackIds,
		];
		resolvedBossIds = [...new Set(merged)].slice(0, targetBossCount);
	}
	const bossDefs = resolvedBossIds.map(id => YYJL_BOSSES[id]).filter(Boolean);
	const bossDef = bossDefs[0] || null;
	const bossNamesText = bossDefs.map(b => b.name).join(' / ');
	const bossBadgeText = bossDefs.length > 1 ? `BOSS ×${bossDefs.length}` : 'BOSS';
	const bossShortTipText =
		bossDefs.length > 1
			? bossDefs.map(b => `${b.name}：${b.shortTip || b.desc || ''}`).join(' ｜ ')
			: bossDef?.shortTip || bossDef?.desc || '';
	const bossFullDescText =
		bossDefs.length > 1
			? bossDefs.map(b => `【${b.name}】${b.desc || b.shortTip || ''}`).join('\n')
			: bossDef?.desc || bossDef?.shortTip || '';
	const actRows = mapData.rows || MAP_ROWS;
	const actCols = mapData.cols || MAP_COLS;

	const computed = computeMapState(runState);
	const {
		currentId,
		availableIds,
		reachableFutureIds,
		traversedEdgeKeys,
		nodeStates,
		remainingCounts,
	} = computed;

	const currentNode = currentId ? mapData.nodes[currentId] : null;
	const isBossReached = currentId === mapData.bossId;
	const actFloor = currentNode ? currentNode.row + 1 : 0;
	const progressPct = isBossReached ? 100 : Math.min(100, (actFloor / actRows) * 100);

	const eyebrowCode = `ACT ${String(actNum).padStart(2, '0')}`;
	const eyebrowSub = `${ACT_EN_TAG[actNum] || 'CORRIDOR'}${
		runState.ascension > 0 ? ` · A${runState.ascension}` : ''
	}`;

	let statusNoteText = '';
	if (isBossReached) {
		statusNoteText = '已抵达回廊尽头 · 迎战幕末首领';
	} else if (actFloor === 0) {
		statusNoteText = `可从底部 ${availableIds.size} 处起点节点择路启程`;
	} else if (availableIds.has(mapData.bossId)) {
		statusNoteText = preview ? '已整备完毕 · 顶部为幕末首领' : '已整备完毕 · 点击顶部幕末首领决战';
	} else {
		statusNoteText = `前方有 ${availableIds.size} 条可选脉络`;
	}

	// 构建全屏三栏舞台壳层
	const overlay = document.createElement('div');
	overlay.className = preview
		? 'yyjl-overlay yyjl-map-viewport yyjl-map-preview yyjl-map-preview--modal'
		: 'yyjl-overlay yyjl-main-screen yyjl-with-topbar yyjl-map-viewport';
	overlay.innerHTML = `
		<main class="yyjl-map-stage">
			<section class="yyjl-map-info-col" aria-label="当前幕次信息">
				<div class="yyjl-chapter-block">
					<div class="yyjl-chapter-eyebrow">
						<span>${escapeHtml(eyebrowCode)}</span>
						<span class="yyjl-chapter-eyebrow-tick" aria-hidden="true"></span>
						<span>${escapeHtml(eyebrowSub)}</span>
					</div>

					<h1 class="yyjl-chapter-title">${escapeHtml(actInfo.name)}</h1>
					<div class="yyjl-chapter-rule" aria-hidden="true"></div>
					<p class="yyjl-chapter-desc">${escapeHtml(actInfo.subtitle || '')}</p>

					<div class="yyjl-chapter-progress">
						<div class="yyjl-chapter-progress-head">
							<span class="yyjl-chapter-progress-label">当前层级</span>
							<span class="yyjl-chapter-progress-num${isBossReached ? ' is-boss' : ''}">
								${
									isBossReached
										? '幕末首领 · <strong>终局</strong>'
										: `第 <strong>${actFloor}</strong> / ${actRows} 层`
								}
							</span>
						</div>
						<div class="yyjl-chapter-progress-track" aria-hidden="true">
							<div class="yyjl-chapter-progress-fill" style="width:${progressPct}%"></div>
						</div>
						<p class="yyjl-chapter-status-note">${escapeHtml(statusNoteText)}</p>
					</div>

					${
						bossDefs.length
							? `
						<div class="yyjl-boss-forecast" data-role="boss-forecast" tabindex="0">
							<div class="yyjl-boss-forecast-head">
								<span class="yyjl-boss-forecast-kicker">本幕首领预告</span>
								<span class="yyjl-boss-forecast-en">${escapeHtml(bossBadgeText)}</span>
							</div>
							<div class="yyjl-boss-forecast-name">${escapeHtml(bossNamesText)}</div>
							<p class="yyjl-boss-forecast-tip">${escapeHtml(bossShortTipText)}</p>
						</div>
					`
							: ''
					}

					<div class="yyjl-map-squad-box" data-role="map-squad-box"></div>

					${preview ? `<span class="yyjl-map-preview-pill">只读预览 · 不可选路 · 右键返回</span>` : ''}

					<div class="yyjl-chapter-actions">
						<button type="button" class="yyjl-locate-btn" data-role="locate-btn">
							${LOCATE_SVG}
							<span>回到当前层</span>
						</button>
						${
							preview
								? `<button type="button" class="yyjl-locate-btn yyjl-map-back-btn" data-role="map-back-btn">
									${BACK_SVG}
									<span>${escapeHtml(backLabel)}</span>
								</button>`
								: ''
						}
					</div>
				</div>
			</section>

			<section class="yyjl-map-canvas-col" aria-label="爬塔路线星图">
				<div class="yyjl-map-backdrop" aria-hidden="true">${STAR_BACKDROP_SVG}</div>
				<div class="yyjl-map-scroll" data-role="map-scroll">
					<div class="yyjl-map-canvas" data-role="map-canvas">
						<svg class="yyjl-map-svg" data-role="map-svg" preserveAspectRatio="none" aria-hidden="true"></svg>
					</div>
				</div>
			</section>

			<aside class="yyjl-map-legend-col" aria-label="节点类型图例">
				<div class="yyjl-legend-panel">
					<div class="yyjl-legend-head">
						<span class="yyjl-legend-title">路线图例</span>
						<span class="yyjl-legend-en">LEGEND</span>
					</div>
					<div class="yyjl-legend-list" data-role="legend-list" role="list"></div>
					<p class="yyjl-legend-foot" data-role="legend-foot">${
						preview ? '只读预览 · 节点不可点击' : '悬停或点击高亮对应节点'
					}</p>
				</div>
			</aside>
		</main>

		<div class="yyjl-map-tooltip" data-role="map-tooltip" role="tooltip" aria-hidden="true">
			<span class="yyjl-map-tooltip-floor" data-role="tip-floor"></span>
			<span class="yyjl-map-tooltip-name" data-role="tip-name"></span>
			<span class="yyjl-map-tooltip-dot" aria-hidden="true">·</span>
			<span class="yyjl-map-tooltip-desc" data-role="tip-desc"></span>
			<span class="yyjl-map-tooltip-state is-hidden" data-role="tip-state"></span>
		</div>
	`;

	const scroller = overlay.querySelector('[data-role="map-scroll"]');
	const canvas = overlay.querySelector('[data-role="map-canvas"]');
	const svg = overlay.querySelector('[data-role="map-svg"]');
	const legendList = overlay.querySelector('[data-role="legend-list"]');
	const legendFoot = overlay.querySelector('[data-role="legend-foot"]');
	const locateBtn = overlay.querySelector('[data-role="locate-btn"]');
	const bossForecastEl = overlay.querySelector('[data-role="boss-forecast"]');
	if (bossForecastEl && bossDefs.length) {
		bindMinimalTooltip(bossForecastEl, () => ({
			title: bossNamesText,
			category: bossDefs.length > 1 ? `幕末多首领同场（共 ${bossDefs.length} 位）` : bossDef?.title || '幕末首领',
			desc: bossFullDescText,
			extra: '可提前围绕首领机制规划路线、技能与战备道具。',
		}));
	}

	// 远征小队 · 战前换将紧凑卡片（仅 2 人小队或孤勇旅者时渲染）
	const squadBoxEl = overlay.querySelector('[data-role="map-squad-box"]');
	const renderMapSquadBox = () => {
		if (!squadBoxEl) return;
		const squad = Array.isArray(runState.squad) ? runState.squad : [];
		if (squad.length > 1) {
			const rowsHtml = squad
				.map((member, idx) => {
					const isActive = idx === (runState.activeSquadIndex || 0);
					const isDead = !member.alive || member.hp <= 0;
					const mName = String(libRef?.translate?.[member.charId] || member.charId).replace(/<[^>]+>/g, '');
					const roleLabel = isActive ? '主战' : isDead ? '力竭' : '替补';
					const actionText = isActive ? '出战中' : isDead ? '篝火复苏' : '换上阵';
					return `
						<button
							type="button"
							class="yyjl-map-squad-row${isActive ? ' is-active' : ''}${isDead ? ' is-fallen' : ''}"
							data-squad-idx="${idx}"
							${isActive || isDead || preview ? 'disabled' : ''}
							data-sfx="${preview ? 'none' : 'tick'}"
						>
							<span class="yyjl-map-squad-role">${roleLabel}</span>
							<span class="yyjl-map-squad-name">${escapeHtml(mName)}</span>
							<span class="yyjl-map-squad-hp">${member.hp}/${member.maxHp}</span>
							<span class="yyjl-map-squad-act">${actionText}</span>
						</button>
					`;
				})
				.join('');
			squadBoxEl.innerHTML = `
				<div class="yyjl-map-squad-head">
					<span>${preview ? '远征小队' : '远征小队 · 战前换将'}</span>
					<span>SQUAD</span>
				</div>
				<div class="yyjl-map-squad-list">${rowsHtml}</div>
			`;
			squadBoxEl.querySelectorAll('[data-squad-idx]').forEach(btn => {
				if (btn.disabled) return;
				btn.addEventListener('click', () => {
					const targetIdx = Number(btn.dataset.squadIdx);
					const res = switchActiveSquadMember(runState, targetIdx);
					if (res.ok) {
						onPersist?.();
						_status.yyjlRefreshTopBar?.();
						renderMapSquadBox();
					}
				});
			});
		} else if (runState.isSoloRun) {
			squadBoxEl.innerHTML = `
				<div class="yyjl-map-solo-pill" data-role="map-solo-pill" tabindex="0">
					<span class="yyjl-map-solo-label">孤勇旅者</span>
					<span class="yyjl-map-solo-meta">战后金币 +20%</span>
				</div>
			`;
		} else {
			squadBoxEl.innerHTML = '';
		}
	};
	renderMapSquadBox();

	const tipEl = overlay.querySelector('[data-role="map-tooltip"]');
	const tipFloorEl = overlay.querySelector('[data-role="tip-floor"]');
	const tipNameEl = overlay.querySelector('[data-role="tip-name"]');
	const tipDescEl = overlay.querySelector('[data-role="tip-desc"]');
	const tipStateEl = overlay.querySelector('[data-role="tip-state"]');

	// 几何坐标系（顶部 112px / 底部 108px 安全内边距，确保 7% mask-image 羽化绝不压暗首领与第 1 层）
	const canvasWidth = 640;
	const padX = 70;
	const padTop = 112;
	const padBottom = 108;
	const rowStep = 82;
	const bossExtraGap = 30;
	const canvasHeight = padTop + bossExtraGap + actRows * rowStep + padBottom;
	const colSpan = actCols > 1 ? (canvasWidth - padX * 2) / (actCols - 1) : 0;

	canvas.style.height = `${canvasHeight}px`;
	svg.setAttribute('viewBox', `0 0 ${canvasWidth} ${canvasHeight}`);

	const posMap = {};
	for (const node of Object.values(mapData.nodes)) {
		const baseX = node.type === 'boss' ? canvasWidth / 2 : padX + node.col * colSpan;
		const baseY =
			node.type === 'boss'
				? padTop
				: canvasHeight - padBottom - node.row * rowStep;
		posMap[node.id] = {
			x: Math.round(baseX + (node.jitterX || 0)),
			y: Math.round(baseY + (node.jitterY || 0)),
		};
	}

	// 绘制底层参考细线、首尾基线与五态贝塞尔连线
	const svgParts = [];
	for (let c = 0; c < actCols; c++) {
		const gx = Math.round(padX + c * colSpan);
		svgParts.push(
			`<line class="yyjl-map-guide-line" x1="${gx}" y1="${padTop - 32}" x2="${gx}" y2="${canvasHeight - padBottom + 36}" />`
		);
	}

	const entryY = canvasHeight - padBottom + 44;
	svgParts.push(
		`<line class="yyjl-map-axis-line" x1="${padX - 24}" y1="${padTop}" x2="${canvasWidth - padX + 24}" y2="${padTop}" />`
	);
	svgParts.push(
		`<line class="yyjl-map-axis-line" x1="${padX - 24}" y1="${entryY}" x2="${canvasWidth - padX + 24}" y2="${entryY}" />`
	);

	// 开局第 0 层：从起点基线连向底部首批可选节点的强调色虚线
	if (!currentId && Array.isArray(mapData.startNodeIds)) {
		for (const sid of mapData.startNodeIds) {
			const p = posMap[sid];
			if (!p) continue;
			svgParts.push(
				`<path class="yyjl-map-edge is-edge-available" data-target="${escapeHtml(sid)}" d="M ${p.x} ${entryY} L ${p.x} ${p.y}" />`
			);
		}
	}

	for (const node of Object.values(mapData.nodes)) {
		const p1 = posMap[node.id];
		if (!p1) continue;
		for (const childId of node.children || []) {
			const p2 = posMap[childId];
			if (!p2) continue;
			const edgeKey = `${node.id}->${childId}`;

			let edgeClass = 'is-edge-unreachable';
			if (traversedEdgeKeys.has(edgeKey)) {
				edgeClass = 'is-edge-visited';
			} else if (node.id === currentId && availableIds.has(childId)) {
				edgeClass = 'is-edge-available';
			} else if (reachableFutureIds.has(node.id) && reachableFutureIds.has(childId)) {
				edgeClass = 'is-edge-future';
			}

			const midY = Math.round((p1.y + p2.y) / 2);
			svgParts.push(
				`<path class="yyjl-map-edge ${edgeClass}" data-source="${escapeHtml(node.id)}" data-target="${escapeHtml(childId)}" d="M ${p1.x} ${p1.y} C ${p1.x} ${midY}, ${p2.x} ${midY}, ${p2.x} ${p2.y}" />`
			);
		}
	}
	svg.innerHTML = svgParts.join('');

	// 缓存可选路径，悬停节点时同步提亮其入边
	const availEdgesByTarget = new Map();
	svg.querySelectorAll('.yyjl-map-edge.is-edge-available').forEach(pathEl => {
		const tid = pathEl.dataset.target;
		if (!availEdgesByTarget.has(tid)) availEdgesByTarget.set(tid, []);
		availEdgesByTarget.get(tid).push(pathEl);
	});

	const highlightIncomingEdge = (nodeId, active) => {
		const edges = availEdgesByTarget.get(nodeId);
		if (!edges) return;
		edges.forEach(el => el.classList.toggle('is-edge-hover', active));
	};

	// 右侧边缘极弱纵轴层位刻度（01..15 + BOSS）
	const activeRow = currentNode ? currentNode.row : 0;
	for (let r = 0; r < actRows; r++) {
		const tick = document.createElement('span');
		tick.className = 'yyjl-map-floor-tick';
		if ((!currentNode && r === 0) || (currentNode && r === activeRow)) {
			tick.classList.add('is-active-floor');
		}
		tick.style.top = `${canvasHeight - padBottom - r * rowStep}px`;
		tick.textContent = String(r + 1).padStart(2, '0');
		canvas.appendChild(tick);
	}

	const bossTick = document.createElement('span');
	bossTick.className = 'yyjl-map-floor-tick is-boss-tick';
	if (isBossReached) bossTick.classList.add('is-active-floor');
	bossTick.style.top = `${padTop}px`;
	bossTick.textContent = 'BOSS';
	canvas.appendChild(bossTick);

	// 底部入口微弱星图锚标
	const entryMark = document.createElement('div');
	entryMark.className = 'yyjl-map-entry-mark';
	entryMark.style.top = `${entryY + 24}px`;
	entryMark.innerHTML = `<span class="yyjl-map-entry-diamond"></span><span>CORRIDOR ENTRY</span><span class="yyjl-map-entry-diamond"></span>`;
	canvas.appendChild(entryMark);

	// 独立外层悬浮 Tooltip（视口边界避让，防左右边缘与羽化遮罩裁切）
	const hideNodeTooltip = () => {
		tipEl.classList.remove('is-visible');
		tipEl.setAttribute('aria-hidden', 'true');
	};

	const showNodeTooltip = (anchorEl, node, status) => {
		const meta = NODE_META[node.type] || NODE_META.monster;
		const weatherDef = getWeatherDef(node.weatherId);
		let descText = node.type === 'boss' && bossNamesText ? bossNamesText : meta.desc;
		if (weatherDef) {
			descText = `${descText} · 天象「${weatherDef.name}」`;
		}

		tipFloorEl.textContent =
			node.type === 'boss' ? 'BOSS' : `${String(node.row + 1).padStart(2, '0')}F`;
		tipNameEl.textContent = meta.label;
		tipDescEl.textContent = descText;

		const tagInfo =
			preview && status === 'available'
				? { text: '可选下一步', muted: false }
				: STATE_TAG_TEXT[status] || { text: '', muted: true };
		if (tagInfo.text) {
			tipStateEl.textContent = tagInfo.text;
			tipStateEl.classList.toggle('is-muted', tagInfo.muted);
			tipStateEl.classList.remove('is-hidden');
		} else {
			tipStateEl.classList.add('is-hidden');
		}

		tipEl.classList.toggle('is-danger', Boolean(meta.danger));
		tipEl.classList.toggle('is-available', status === 'available');

		tipEl.style.left = '-9999px';
		tipEl.style.top = '-9999px';
		tipEl.classList.add('is-visible');
		tipEl.setAttribute('aria-hidden', 'false');

		const rect = anchorEl.getBoundingClientRect();
		const tipW = tipEl.offsetWidth;
		const tipH = tipEl.offsetHeight;
		const margin = 14;
		const gap = 12;
		const minTop = 58; // 避让 48px 通用顶栏

		let left = rect.right + gap;
		if (left + tipW > window.innerWidth - margin) {
			left = rect.left - tipW - gap;
		}
		left = Math.max(margin, Math.min(window.innerWidth - tipW - margin, left));

		let top = rect.top + rect.height / 2 - tipH / 2;
		top = Math.max(minTop, Math.min(window.innerHeight - tipH - margin, top));

		tipEl.style.left = `${Math.round(left)}px`;
		tipEl.style.top = `${Math.round(top)}px`;
	};

	// 统一清理监听器与悬浮层
	const onWindowResize = () => {
		if (!overlay.isConnected) {
			window.removeEventListener('resize', onWindowResize);
			return;
		}
		hideNodeTooltip();
	};
	window.addEventListener('resize', onWindowResize, { passive: true });
	scroller.addEventListener('scroll', hideNodeTooltip, { passive: true });

	let pickedOnce = false;
	const cleanupAndExit = node => {
		if (pickedOnce) return;
		pickedOnce = true;
		window.removeEventListener('resize', onWindowResize);
		hideNodeTooltip();
		hideYyjlPopover();
		hideMinimalTooltip(true);
		overlay.remove();
		onPickNode?.(node);
	};

	// 只读预览层关闭：仅卸载地图层，底层房间 / 战斗视图与调用方弹窗保持原样
	const closePreview = () => {
		if (pickedOnce) return;
		pickedOnce = true;
		window.removeEventListener('resize', onWindowResize);
		document.removeEventListener('keydown', onPreviewKeyDown);
		overlay.removeEventListener('contextmenu', onPreviewContextMenu, true);
		hideNodeTooltip();
		hideYyjlPopover();
		hideMinimalTooltip(true);
		overlay.remove();
		onClose?.();
	};
	const onPreviewKeyDown = e => {
		if (e.key === 'Escape') closePreview();
	};
	// 右键任意位置退出预览（捕获阶段拦截，屏蔽浏览器与本体右键菜单）
	const onPreviewContextMenu = e => {
		e.preventDefault();
		e.stopPropagation();
		closePreview();
	};

	// 绘制节点按钮（纯图标，节点下零文字）
	let availSumY = 0;
	let availCount = 0;

	for (const node of Object.values(mapData.nodes)) {
		const pos = posMap[node.id];
		if (!pos) continue;
		const meta = NODE_META[node.type] || NODE_META.monster;
		const status = nodeStates[node.id] || 'unreachable';

		const btn = document.createElement('button');
		btn.type = 'button';
		btn.className = `yyjl-map-node is-${status} is-type-${node.type}`;
		if (meta.shape === 'diamond') btn.classList.add('is-shape-diamond');
		if (meta.danger) btn.classList.add('is-danger-node');
		if (node.weatherId) btn.classList.add('has-weather');

		btn.dataset.nodeId = node.id;
		btn.dataset.nodeType = node.type;
		btn.dataset.nodeState = status;
		btn.style.left = `${(pos.x / canvasWidth) * 100}%`;
		btn.style.top = `${pos.y}px`;
		btn.setAttribute(
			'aria-label',
			`${node.type === 'boss' ? '幕末首领' : `第 ${node.row + 1} 层`} · ${meta.label}`
		);

		btn.innerHTML = `<span class="yyjl-map-node-icon">${meta.svg}</span>${
			status === 'visited'
				? `<span class="yyjl-node-check" aria-hidden="true">${CHECK_SVG}</span>`
				: ''
		}`;

		if (status === 'available') {
			availSumY += pos.y;
			availCount += 1;
			if (preview) {
				// 只读预览：可选节点仅高亮，不可点击出发
				btn.classList.add('is-preview-only');
				btn.dataset.sfx = 'none';
				btn.setAttribute('aria-disabled', 'true');
			} else {
				btn.dataset.sfx = node.type === 'boss' || node.type === 'elite' ? 'embark' : 'confirm';
				btn.addEventListener('click', () => cleanupAndExit(node));
			}
		} else {
			btn.dataset.sfx = 'none';
		}

		btn.addEventListener('mouseenter', () => {
			showNodeTooltip(btn, node, status);
			highlightIncomingEdge(node.id, true);
		});
		btn.addEventListener('mouseleave', () => {
			hideNodeTooltip();
			highlightIncomingEdge(node.id, false);
		});
		btn.addEventListener('focus', () => {
			showNodeTooltip(btn, node, status);
			highlightIncomingEdge(node.id, true);
		});
		btn.addEventListener('blur', () => {
			hideNodeTooltip();
			highlightIncomingEdge(node.id, false);
		});

		canvas.appendChild(btn);
	}

	// 计算当前应聚焦的纵坐标（优先聚焦可选下一步所在层）
	let focusY = canvasHeight - padBottom;
	if (availCount > 0) {
		focusY = availSumY / availCount;
	} else if (currentId && posMap[currentId]) {
		focusY = posMap[currentId].y;
	}

	const scrollToFocus = (smooth = true) => {
		const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
		const targetTop = Math.max(
			0,
			Math.min(maxScroll, Math.round(focusY - scroller.clientHeight * 0.58))
		);
		scroller.scrollTo({
			top: targetTop,
			behavior: smooth ? 'smooth' : 'auto',
		});
	};

	locateBtn.addEventListener('click', () => scrollToFocus(true));

	if (preview) {
		overlay.querySelector('[data-role="map-back-btn"]')?.addEventListener('click', closePreview);
		document.addEventListener('keydown', onPreviewKeyDown);
		overlay.addEventListener('contextmenu', onPreviewContextMenu, true);
	}

	// 右侧图例栏：列出 7 种节点类型 + 前方剩余数量 + 悬停/点击锁定筛选联动
	let hoverLegendType = null;
	let lockedLegendType = null;

	const applyLegendFilter = () => {
		const activeType = hoverLegendType || lockedLegendType;
		canvas.classList.toggle('has-legend-filter', Boolean(activeType));
		canvas.querySelectorAll('.yyjl-map-node').forEach(el => {
			const match = activeType && el.dataset.nodeType === activeType;
			el.classList.toggle('is-legend-match', Boolean(match));
		});
		if (lockedLegendType) {
			const label = NODE_META[lockedLegendType]?.label || '';
			legendFoot.textContent = `已锁定「${label}」· 再次点击取消`;
		} else {
			legendFoot.textContent = preview ? '只读预览 · 节点不可点击' : '悬停或点击高亮对应节点';
		}
	};

	const renderLegend = () => {
		legendList.innerHTML = '';
		for (const typeId of LEGEND_ORDER) {
			const meta = NODE_META[typeId];
			const count = remainingCounts[typeId] ?? 0;

			const item = document.createElement('button');
			item.type = 'button';
			item.className = 'yyjl-legend-item';
			if (meta.danger) item.classList.add('is-danger');
			if (lockedLegendType === typeId) item.classList.add('is-locked');
			item.setAttribute('aria-pressed', lockedLegendType === typeId ? 'true' : 'false');

			item.innerHTML = `
				<span class="yyjl-legend-item-main">
					<span class="yyjl-legend-icon">${meta.svg}</span>
					<span class="yyjl-legend-name">${escapeHtml(meta.label)}</span>
				</span>
				<span class="yyjl-legend-count" title="前方可达路线中剩余数量">${count}</span>
			`;

			item.addEventListener('mouseenter', () => {
				hoverLegendType = typeId;
				applyLegendFilter();
			});
			item.addEventListener('mouseleave', () => {
				if (hoverLegendType === typeId) {
					hoverLegendType = null;
					applyLegendFilter();
				}
			});
			item.addEventListener('click', () => {
				lockedLegendType = lockedLegendType === typeId ? null : typeId;
				renderLegend();
				applyLegendFilter();
			});

			legendList.appendChild(item);
		}
	};

	renderLegend();
	document.body.appendChild(overlay);

	// 首次展示自动瞬时定位至当前可出发层，避免玩家每次从顶部手动滚回底部
	requestAnimationFrame(() => {
		scrollToFocus(false);
	});

	return overlay;
}
