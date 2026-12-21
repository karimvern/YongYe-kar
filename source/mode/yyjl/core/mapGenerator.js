/**
 * 《永夜将临》经典杀戮尖塔 DAG 爬塔地图生成器（纯函数，支持 Node.js 独立测试）
 * 结构：7 列 × 15 层 + 第 16 层（row = 15）Boss 节点
 * 保证：无孤立节点、无边交叉、第 1 层全小怪、第 9 层全宝箱、第 15 层全篝火、所有起点均通向 Boss
 */

export const MAP_COLS = 7;
export const MAP_ROWS = 15; // 0..14 为常规层，15 为 Boss 层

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
export function generateActMap(act = 1, seed = Date.now(), ascension = 0) {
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

	// Boss 节点（row = 15，居中列 3）
	const bossNode = {
		id: `a${act}_boss`,
		row: MAP_ROWS,
		col: Math.floor(MAP_COLS / 2),
		type: 'boss',
		children: [],
		parents: [],
		jitterX: 0,
		jitterY: 0,
	};

	// 第 15 层（row = 14）全部连向 Boss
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

	// 按尖塔规则分配房间类型
	const eliteRate = ascension >= 1 ? 0.16 : 0.12;
	const restrictedNoRepeat = new Set(['elite', 'shop', 'campfire']);

	for (let r = 0; r < MAP_ROWS; r++) {
		for (let c = 0; c < MAP_COLS; c++) {
			const node = grid[r][c];
			if (!node) continue;

			if (r === 0) {
				node.type = 'monster';
			} else if (r === 8) {
				node.type = 'treasure';
			} else if (r === MAP_ROWS - 1) {
				node.type = 'campfire';
			} else {
				const parentTypes = new Set(node.parents.map(pid => nodes[pid]?.type));
				const rollType = () => {
					const x = rng();
					if (x < 0.46) return 'monster';
					if (x < 0.68) return 'event';
					if (x < 0.68 + eliteRate) return 'elite';
					if (x < 0.68 + eliteRate + 0.08) return 'shop';
					return 'campfire';
				};

				let chosen = 'monster';
				for (let attempt = 0; attempt < 12; attempt++) {
					const cand = rollType();
					// 前 5 层不刷精英和篝火（与尖塔一致）
					if (r < 5 && (cand === 'elite' || cand === 'campfire')) continue;
					// 第 14 层不刷篝火（因为第 15 层必是篝火）
					if (r === MAP_ROWS - 2 && cand === 'campfire') continue;
					// 禁止连续精英/商店/篝火
					if (restrictedNoRepeat.has(cand) && parentTypes.has(cand)) continue;
					chosen = cand;
					break;
				}
				node.type = chosen;
			}
		}
	}

	return {
		act,
		seed,
		rows: MAP_ROWS,
		cols: MAP_COLS,
		nodes,
		bossId: bossNode.id,
		startNodeIds: Object.values(nodes)
			.filter(n => n.row === 0)
			.map(n => n.id),
	};
}
