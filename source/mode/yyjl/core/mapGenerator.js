/**
 * 《永夜将临》经典杀戮尖塔 DAG 爬塔地图生成器（纯函数，支持 Node.js 独立测试）
 * 结构：7 列 × 10 层 + 第 11 层（row = 10）Boss 节点（适配无名杀单战节奏）
 * 保证：无孤立节点、无边交叉、第 1 层全小怪、第 6 层全宝箱、第 10 层全篝火、所有起点均通向 Boss
 * v4 更新：压缩单幕至 10 层 + Boss，提升普通战战场奇变覆盖率，兼容旧 15 层存档
 */

import { pickWeatherId } from '../data/curses.js';
import { pickActBossIds } from '../data/enemies.js';

export const MAP_COLS = 7;
export const MAP_ROWS = 10; // 0..9 为常规层，10 为 Boss 层

export const ROOM_TYPES = {
	monster: { id: 'monster', icon: '⚔️', label: '普通战斗', color: '#e2e8f0' },
	elite: { id: 'elite', icon: '👹', label: '精英战斗', color: '#ff6b6b' },
	event: { id: 'event', icon: '❓', label: '未知事件', color: '#74c0fc' },
	shop: { id: 'shop', icon: '🛒', label: '永夜商铺', color: '#ffd166' },
	campfire: { id: 'campfire', icon: '🔥', label: '篝火营地', color: '#ffa94d' },
	treasure: { id: 'treasure', icon: '🎁', label: '秘宝宝箱', color: '#f5c451' },
	boss: { id: 'boss', icon: '👑', label: '层底首领', color: '#ff4d6d' },
};

/**
 * 简单可复现 PRNG（Mulberry32）
 */
function createRng(seed) {
	let t = (seed >>> 0) || 123456789;
	return function next() {
		t += 0x6d2b79f5;
		let r = Math.imul(t ^ (t >>> 15), 1 | t);
		r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
		return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
	};
}

/**
 * 生成一整幕的分支爬塔地图
 * @param {number} act - 当前幕数 1~3
 * @param {number} [seed] - 随机种子
 * @param {number} [ascension=0] - 进阶等级（A1+ 精英概率提升）
 */
export function generateActMap(act = 1, seed = Date.now(), ascension = 0, anomalies = []) {
	const anomSet = new Set(Array.isArray(anomalies) ? anomalies : []);
	const hasEliteHorde = anomSet.has('anom_elite_horde');
	const hasChaosWeather = anomSet.has('anom_chaos_weather');
	const rng = createRng(seed + act * 9973);
	const randInt = (min, max) => min + Math.floor(rng() * (max - min + 1));

	// grid[row][col] = node | null
	const grid = Array.from({ length: MAP_ROWS }, () => Array(MAP_COLS).fill(null));
	const getOrCreate = (row, col) => {
		if (!grid[row][col]) {
			grid[row][col] = {
				id: `a${act}_r${row}_c${col}`,
				row,
				col,
				type: 'monster',
				children: [],
				parents: [],
				// 轻微视觉抖动偏移，模仿杀戮尖塔手绘感
				jitterX: Number(((rng() - 0.5) * 18).toFixed(1)),
				jitterY: Number(((rng() - 0.5) * 10).toFixed(1)),
			};
		}
		return grid[row][col];
	};

	// 记录每层的已连边集合（fromCol -> toCol），严格防止边交叉
	const rowEdges = Array.from({ length: MAP_ROWS - 1 }, () => []);
	const hasCrossing = (row, c1, c2) => {
		for (const [e1, e2] of rowEdges[row]) {
			if ((c1 < e1 && c2 > e2) || (c1 > e1 && c2 < e2)) {
				return true;
			}
		}
		return false;
	};

	const pathCount = 6;
	const startCols = [];
	for (let p = 0; p < pathCount; p++) {
		let col;
		if (p === 0) {
			col = randInt(0, MAP_COLS - 1);
		} else if (p === 1) {
			// 保证前两条路径起点不同，避免地图过窄
			do {
				col = randInt(0, MAP_COLS - 1);
			} while (col === startCols[0]);
		} else {
			col = randInt(0, MAP_COLS - 1);
		}
		startCols.push(col);

		for (let row = 0; row < MAP_ROWS - 1; row++) {
			const curr = getOrCreate(row, col);
			const candidates = [];
			for (let dc = -1; dc <= 1; dc++) {
				const nextCol = col + dc;
				if (nextCol < 0 || nextCol >= MAP_COLS) continue;
				if (!hasCrossing(row, col, nextCol)) {
					candidates.push(nextCol);
				}
			}
			const nextCol = candidates.length
				? candidates[randInt(0, candidates.length - 1)]
				: col;
			const nextNode = getOrCreate(row + 1, nextCol);

			if (!curr.children.includes(nextNode.id)) {
				curr.children.push(nextNode.id);
				nextNode.parents.push(curr.id);
				rowEdges[row].push([col, nextCol]);
			}
			col = nextCol;
		}
	}

	// Boss 节点（row = MAP_ROWS，居中列 3；第一幕 1 首领，第二幕 2 首领，第三幕 2 首领）
	const actBossIds = pickActBossIds(act, seed);
	const actBossId = actBossIds[0];
	const bossNode = {
		id: `a${act}_boss`,
		row: MAP_ROWS,
		col: Math.floor(MAP_COLS / 2),
		type: 'boss',
		bossId: actBossId,
		bossIds: actBossIds,
		weatherId: act >= 2 || hasChaosWeather ? pickWeatherId(act, rng) : null,
		children: [],
		parents: [],
		jitterX: 0,
		jitterY: 0,
	};

	// 常规顶层（row = MAP_ROWS - 1）全部连向 Boss
	for (let c = 0; c < MAP_COLS; c++) {
		const topNode = grid[MAP_ROWS - 1][c];
		if (topNode) {
			topNode.children.push(bossNode.id);
			bossNode.parents.push(topNode.id);
		}
	}

	// 汇总所有节点映射
	const nodes = {};
	for (let r = 0; r < MAP_ROWS; r++) {
		for (let c = 0; c < MAP_COLS; c++) {
			if (grid[r][c]) {
				nodes[grid[r][c].id] = grid[r][c];
			}
		}
	}
	nodes[bossNode.id] = bossNode;

	// 按紧凑 10 层爬塔规则分配房间类型
	const treasureRow = Math.floor(MAP_ROWS / 2); // row = 5（第 6 层）全秘宝宝箱
	const baseEliteRate = ascension >= 1 ? 0.3 : 0.25;
	const eliteRate = hasEliteHorde ? Math.min(0.34, baseEliteRate * 2) : baseEliteRate;
	const restrictedNoRepeat = new Set(['elite', 'shop']);

	for (let r = 0; r < MAP_ROWS; r++) {
		for (let c = 0; c < MAP_COLS; c++) {
			const node = grid[r][c];
			if (!node) continue;

			if (r === 0) {
				node.type = 'monster';
			} else if (r === treasureRow) {
				node.type = 'treasure';
			} else if (r === MAP_ROWS - 1) {
				node.type = 'campfire';
			} else {
				const parentTypes = new Set(node.parents.map(pid => nodes[pid]?.type));
				const rollType = () => {
					const x = rng();
					if (x < 0.24) return 'event';
					if (x < 0.34) return 'shop';
					if (x < 0.34 + eliteRate) return 'elite';
					return 'monster'; // 剩余概率给普通战，精英率提高时不再挤压商店区间，篝火由下方配额阶段保底投放
				};

				let chosen = 'monster';
				for (let attempt = 0; attempt < 12; attempt++) {
					const cand = rollType();
					// 前 3 层不刷精英（适配 10 层节奏）
					if (r < 3 && cand === 'elite') continue;
					// 禁止连续精英/商店
					if (restrictedNoRepeat.has(cand) && parentTypes.has(cand)) continue;
					chosen = cand;
					break;
				}
				node.type = chosen;
			}

			// 确定性分配节点战场天象/奇变预告（精英 100%，万象倾覆 100%，Act2/3 普通战 75%/A17+ 100%，Act1 第 2 层起 50%）
			if (node.type === 'elite') {
				node.weatherId = pickWeatherId(act, rng);
			} else if (node.type === 'monster') {
				const monsterWeatherChance = hasChaosWeather
					? 1
					: act >= 2
						? ascension >= 17
							? 1
							: 0.75
						: r >= 1
							? 0.5
							: 0;
				node.weatherId = rng() < monsterWeatherChance ? pickWeatherId(act, rng) : null;
			} else {
				node.weatherId = null;
			}
		}
	}

	// 篝火配额：每幕额外保底 2 个篝火（第 10 层整行固定篝火不计入）
	// 可放行 = 第 3 行起至倒数第三行，排除宝箱行；洗牌挑行，每行最多 1 个，且不与相邻层篝火连成两行
	// 注意：仅从未知事件与普通战中转换，不覆盖已生成的永夜商铺
	const CAMPFIRE_QUOTA = 2;
	const campfireRowPool = [];
	for (let r = 3; r <= MAP_ROWS - 3; r++) {
		if (r !== treasureRow) campfireRowPool.push(r);
	}
	for (let i = campfireRowPool.length - 1; i > 0; i--) {
		const j = randInt(0, i);
		[campfireRowPool[i], campfireRowPool[j]] = [campfireRowPool[j], campfireRowPool[i]];
	}
	let campfiresPlaced = 0;
	for (const r of campfireRowPool) {
		if (campfiresPlaced >= CAMPFIRE_QUOTA) break;
		const candidates = { event: [], monster: [] };
		for (let c = 0; c < MAP_COLS; c++) {
			const node = grid[r][c];
			if (!node || !(node.type in candidates)) continue;
			const touchesCampfire = node.parents.some(pid => nodes[pid]?.type === 'campfire')
				|| node.children.some(cid => nodes[cid]?.type === 'campfire');
			if (touchesCampfire) continue;
			candidates[node.type].push(node);
		}
		// 优先占据未知事件，其次普通战兜底，避免吞掉商店
		const pool = candidates.event.length ? candidates.event : candidates.monster;
		if (!pool.length) continue;
		const picked = pool[randInt(0, pool.length - 1)];
		picked.type = 'campfire';
		picked.weatherId = null;
		campfiresPlaced++;
	}

	// 商店配额：每幕非固定层保底 1 家、最多 2 家永夜商铺，多余的退回未知事件，不足时从非固定层补足
	const SHOP_MIN_QUOTA = 1;
	const SHOP_MAX_QUOTA = 2;
	const shopNodes = [];
	for (let r = 1; r < MAP_ROWS - 1; r++) {
		if (r === treasureRow) continue;
		for (let c = 0; c < MAP_COLS; c++) {
			const node = grid[r][c];
			if (node && node.type === 'shop') shopNodes.push(node);
		}
	}
	for (let i = shopNodes.length - 1; i > 0; i--) {
		const j = randInt(0, i);
		[shopNodes[i], shopNodes[j]] = [shopNodes[j], shopNodes[i]];
	}
	while (shopNodes.length > SHOP_MAX_QUOTA) {
		const removed = shopNodes.pop();
		removed.type = 'event';
		removed.weatherId = null;
	}
	if (shopNodes.length < SHOP_MIN_QUOTA) {
		const shopRowPool = [];
		for (let r = 2; r < MAP_ROWS - 1; r++) {
			if (r !== treasureRow) shopRowPool.push(r);
		}
		for (let i = shopRowPool.length - 1; i > 0; i--) {
			const j = randInt(0, i);
			[shopRowPool[i], shopRowPool[j]] = [shopRowPool[j], shopRowPool[i]];
		}
		shopRowPool.push(1); // 极端情况兜底第 2 层（row = 1）

		const existingShopRows = new Set(shopNodes.map(n => n.row));
		for (const r of shopRowPool) {
			if (shopNodes.length >= SHOP_MIN_QUOTA) break;
			if (existingShopRows.has(r)) continue;
			const candidates = { event: [], monster: [] };
			for (let c = 0; c < MAP_COLS; c++) {
				const node = grid[r][c];
				if (!node || !(node.type in candidates)) continue;
				const touchesShop = node.parents.some(pid => nodes[pid]?.type === 'shop')
					|| node.children.some(cid => nodes[cid]?.type === 'shop');
				if (touchesShop) continue;
				candidates[node.type].push(node);
			}
			const pool = candidates.event.length ? candidates.event : candidates.monster;
			if (!pool.length) continue;
			const picked = pool[randInt(0, pool.length - 1)];
			picked.type = 'shop';
			picked.weatherId = null;
			shopNodes.push(picked);
			existingShopRows.add(r);
		}
	}

	return {
		act,
		seed,
		actBossId,
		actBossIds,
		rows: MAP_ROWS,
		cols: MAP_COLS,
		nodes,
		bossId: bossNode.id,
		startNodeIds: Object.values(nodes)
			.filter(n => n.row === 0)
			.map(n => n.id),
	};
}
