import { lib, game, _status } from "noname";

//============================================================
// 永夜之境 · 特效集合（纯表现层，不参与任何结算）
//
// 本文件是扩展里所有「视觉特效」的统一入口，新特效应按下面的结构追加：
//   1) 通用区：开关判断、样式注入、原样烘焙缓存、逐帧主循环、卡牌特效工厂
//   2) 每个特效一节：用 createCardFxGroup 注册「谁该发光 + 怎么画」
//   3) 文末统一挂到 lib.yeyeFx，供技能/其它模块调用
//
// 当前已包含：
//   1) 愚人【xinxyuren】当前项花色手牌 → 红白火星 + 边缘红光
//      lib.yeyeFx.syncYurenCards()
//   2) 月转【xinxyuezhuan】记录花色手牌 → 蓝色边缘光 + 上浮水花
//      lib.yeyeFx.syncYuezhuanCards()
//   3) 炽斩【xinxnewchizhan】无法对自己单独使用的手牌 → 暗红边缘光 + 上浮粒子
//      lib.yeyeFx.syncNewchizhanCards()
//   4) 朝月【xinxzhaoyue】额外手牌区(y) → 狐尾水墨（上白下黑呼吸渐变边 + 上雪下墨粒子）
//      lib.yeyeFx.syncZhaoyueCards()
//
// 【新增卡牌特效硬性规范（性能与质感双保，避免 10+ 张牌出牌动画掉帧）】
//   1) 禁止逐帧实时 shadowBlur / 渐变重建 / 逐粒子 save-restore：
//      在 draw(rec, now, cardCount) 主循环内不得直接调用 ctx.shadowBlur、
//      ctx.createLinearGradient、ctx.createRadialGradient 或粒子循环内 ctx.save()/restore()。
//   2) 边框必须走原样序列帧懒烘焙：
//      用 createBorderFrameCache(minGlow, maxGlow, renderBorder) 把原始边框绘制代码
//      按 16 档呼吸相位懒烘焙到共享离屏缓存，draw 内用 blitBorderFrame(ctx, frame, rec.dpr)
//      做 1:1 像素贴图；不要用拆层改透明度/叠加近似，以免改变混色与质感。
//   3) 发光粒子必须走真实 shadowBlur 分档精灵烘焙：
//      用 createParticleSpriteCache + bakeBlurDot（真实 arc + shadowBlur）按 3~4 档半径
//      预先烘焙，draw 内用 pickNearestSprite + ctx.globalAlpha + drawImage 绘制；
//      不要用 createRadialGradient 假柔光圆替代，以免失去锐利星点核心与真实高斯晕影。
//   4) 多牌自适应与渲染收敛：
//      单卡粒子上限必须走 getAdaptiveMaxParts(MAX_PARTS, TOTAL_BUDGET, cardCount, minParts)
//      （≤ 8 张牌保持 100% 原始粒子数与 60 FPS；> 8 张牌自动收敛并由工厂按分片交错刷新）；
//      draw 内 dt 须基于 rec.prev 实算并夹紧上限（如 Math.min(64, ...)），保证分片后速度一致。
//   5) 技能侧同步避免回流与重复 DOM 写入：
//      文末同时导出 syncXxxCards 与 scheduleXxxCards；技能触发/出牌刷新时优先调 scheduleXxxCards()
//      合并同帧请求，且不要在每次牌变动时对整排手牌无条件重刷 card.addGaintag() 等 DOM 写操作。
//============================================================

//============================================================ 通用区

const FX_STYLE_ID = "yeye-fx-style";
// 所有特效 canvas 的公共 class（具体特效再叠一个自己的 class）
const FX_CLASS = "yeye-fx";
// 兜底轮询间隔（ms）
const SYNC_INTERVAL = 500;
// 边框呼吸量化帧数（覆盖整个呼吸周期，懒生成，肉眼无阶梯感）
const BORDER_STEPS = 16;
// 离屏缓存尺寸键上限（避免窗口频繁缩放时内存增长）
const CACHE_SIZE_LIMIT = 4;

// 正在逐帧运行的特效 runner：{ tick(time) => 是否仍需继续, clear(), reset() }
const runners = new Set();
let rafId = 0;
let playing = true;

//按系统/扩展设置决定是否播放特效
function fxEnabled() {
	if (typeof lib.config === "object" && lib.config) {
		if (lib.config.animation === false) return false;
		if (lib.config.low_performance) return false;
	}
	if (_status?.video) return false;
	return true;
}

function injectStyle() {
	if (document.getElementById(FX_STYLE_ID)) return;
	const style = document.createElement("style");
	style.id = FX_STYLE_ID;
	style.textContent = `
.card > .${FX_CLASS} {
	position: absolute;
	pointer-events: none;
	z-index: 4;
}
/* 朝月额外手牌区(y)：移除原生 S 区橙色 glows 阴影，避免干扰黑白 Canvas 特效 */
#me .card.glows.xinxzhaoyue-y-card:not(.selected),
.handcards > .card.glows.xinxzhaoyue-y-card:not(.selected) {
	box-shadow: none !important;
}`;
	document.head.appendChild(style);
}

function addRunner(runner) {
	runners.add(runner);
	ensureLoop();
}

function ensureLoop() {
	if (rafId || !runners.size || !playing) return;
	rafId = requestAnimationFrame(loop);
}

function loop(time) {
	rafId = 0;
	if (!playing) return;
	const now = typeof time === "number" ? time : performance.now();
	if (!fxEnabled()) {
		for (const runner of Array.from(runners)) {
			runner.clear();
			runners.delete(runner);
		}
		return;
	}
	let active = false;
	for (const runner of Array.from(runners)) {
		if (runner.tick(now)) active = true;
		else runners.delete(runner);
	}
	if (active) rafId = requestAnimationFrame(loop);
}

function roundRectPath(ctx, x, y, w, h, r) {
	ctx.moveTo(x + r, y);
	ctx.arcTo(x + w, y, x + w, y + h, r);
	ctx.arcTo(x + w, y + h, x, y + h, r);
	ctx.arcTo(x, y + h, x, y, r);
	ctx.arcTo(x, y, x + w, y, r);
	ctx.closePath();
}

function roundRect(ctx, x, y, w, h, r) {
	ctx.beginPath();
	roundRectPath(ctx, x, y, w, h, r);
}

function createOffscreenCanvas(bw, bh) {
	const canvas = document.createElement("canvas");
	canvas.width = Math.max(1, bw);
	canvas.height = Math.max(1, bh);
	return { canvas, ctx: canvas.getContext("2d") };
}

function pruneMap(map, limit) {
	while (map.size >= limit) {
		const oldest = map.keys().next().value;
		if (oldest === undefined) break;
		map.delete(oldest);
	}
}

//按原样边框绘制函数，懒烘焙呼吸序列帧到共享离屏缓存（1:1 像素复刻，零质感损失）
function createBorderFrameCache(minGlow, maxGlow, renderBorder) {
	const cache = new Map();
	const span = Math.max(0.0001, maxGlow - minGlow);

	return function getFrame(rec, glow) {
		const key = `${rec.bw}x${rec.bh}@${rec.dpr}`;
		let frames = cache.get(key);
		if (!frames) {
			pruneMap(cache, CACHE_SIZE_LIMIT);
			frames = new Array(BORDER_STEPS);
			cache.set(key, frames);
		}
		const norm = Math.max(0, Math.min(1, (glow - minGlow) / span));
		const idx = Math.round(norm * (BORDER_STEPS - 1));
		let frame = frames[idx];
		if (!frame) {
			const qGlow = minGlow + (idx / (BORDER_STEPS - 1)) * span;
			const { canvas, ctx } = createOffscreenCanvas(rec.bw, rec.bh);
			if (ctx) {
				ctx.setTransform(rec.dpr, 0, 0, rec.dpr, 0, 0);
				renderBorder(ctx, rec, qGlow);
			}
			frames[idx] = canvas;
			frame = canvas;
		}
		return frame;
	};
}

//用真实 arc + shadowBlur 烘焙单档粒子精灵（完全保留锐利核心 + 原生高斯晕影）
function bakeBlurDot(rad, blur, fillStyle, shadowColor, dpr) {
	const halfCss = Math.ceil(rad + blur * 1.9 + 2);
	const sizeCss = halfCss * 2;
	const bw = Math.max(1, Math.round(sizeCss * dpr));
	const bh = Math.max(1, Math.round(sizeCss * dpr));
	const { canvas, ctx } = createOffscreenCanvas(bw, bh);
	if (ctx) {
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.beginPath();
		ctx.fillStyle = fillStyle;
		ctx.shadowColor = shadowColor;
		ctx.shadowBlur = blur;
		ctx.arc(halfCss, halfCss, rad, 0, Math.PI * 2);
		ctx.fill();
	}
	return { canvas, halfCss, sizeCss, rad };
}

//按 (dpr, unit) 缓存多档真实 shadowBlur 粒子精灵，按最接近半径直接贴图
function createParticleSpriteCache(buildSet) {
	const cache = new Map();
	return function getSprites(rec) {
		const unitQ = Math.max(1, Math.round((rec.unit || 1) * 20));
		const key = `${rec.dpr}@${unitQ}`;
		let entry = cache.get(key);
		if (!entry) {
			pruneMap(cache, CACHE_SIZE_LIMIT);
			entry = buildSet(unitQ / 20, rec.dpr);
			cache.set(key, entry);
		}
		return entry;
	};
}

function pickNearestSprite(list, rad) {
	let best = list[0];
	let bestDiff = Math.abs(rad - best.rad);
	for (let i = 1; i < list.length; i++) {
		const diff = Math.abs(rad - list[i].rad);
		if (diff < bestDiff) {
			best = list[i];
			bestDiff = diff;
		}
	}
	return best;
}

//1:1 像素复制已烘焙的同尺寸边框帧（避免任何二次缩放模糊）
function blitBorderFrame(ctx, frame, dpr) {
	ctx.setTransform(1, 0, 0, 1, 0, 0);
	ctx.clearRect(0, 0, frame.width, frame.height);
	ctx.globalAlpha = 1;
	ctx.drawImage(frame, 0, 0);
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

//牌少保持 100% 原始粒子数；牌多（> 8 张）按总预算平缓收敛，避免重叠糊屏与掉帧
function getAdaptiveMaxParts(baseMax, totalBudget, cardCount, minParts = 6) {
	if (cardCount <= 8) return baseMax;
	return Math.max(minParts, Math.min(baseMax, Math.floor(totalBudget / cardCount)));
}

//创建挂在 card 上的特效 canvas（四周外扩 pad，容纳光晕与飞散粒子）
function createFxCanvas(card, className, pad) {
	const canvas = document.createElement("canvas");
	canvas.className = `${FX_CLASS} ${className}`;
	canvas.style.inset = `${-pad}px`;
	canvas.style.width = `calc(100% + ${pad * 2}px)`;
	canvas.style.height = `calc(100% + ${pad * 2}px)`;
	card.appendChild(canvas);
	return canvas;
}

//按已读取的卡牌尺寸更新 canvas 像素尺寸，避免重复触发布局读取
function applyCanvasSize(rec, cw, ch) {
	if (!cw || !ch) return false;
	const dpr = Math.min(window.devicePixelRatio || 1, 2);
	if (rec.cw === cw && rec.ch === ch && rec.dpr === dpr && rec.bw && rec.bh) {
		return true;
	}
	rec.cw = cw;
	rec.ch = ch;
	rec.cssW = cw + rec.pad * 2;
	rec.cssH = ch + rec.pad * 2;
	rec.unit = cw / 108; //按卡牌宽度等比缩放（以十周年UI 的 108px 为基准）
	const bw = Math.max(1, Math.round(rec.cssW * dpr));
	const bh = Math.max(1, Math.round(rec.cssH * dpr));
	if (rec.canvas.width !== bw || rec.canvas.height !== bh) {
		rec.canvas.width = bw;
		rec.canvas.height = bh;
	}
	rec.bw = bw;
	rec.bh = bh;
	rec.dpr = dpr;
	return true;
}

//逐帧渲染前的公共检查：牌是否还在手牌容器里
function keepAlive(rec) {
	if (!rec.card.isConnected) return false;
	if (rec.card.parentNode !== rec.host) {
		const node = rec.card.parentNode;
		if (!node || !node.classList || !node.classList.contains("handcards")) return false;
		rec.host = node;
	}
	if (!rec.cssW) {
		return applyCanvasSize(rec, rec.card.clientWidth, rec.card.clientHeight);
	}
	return true;
}

const SUITS = ["heart", "diamond", "club", "spade"];

//取一张手牌的花色：十周年UI 写在 dataset.suit，原版写在 card.suit
function cardSuit(card) {
	const ds = card?.dataset?.suit;
	if (SUITS.includes(ds)) return ds;
	const s = card?.suit;
	if (SUITS.includes(s)) return s;
	return null;
}

//------------------------------------------------------------ 卡牌特效工厂
//把「哪些玩家的哪些手牌要发光 + 怎么画」抽象出来，新特效只需写两个判断和一个 draw
function createCardFxGroup({ className, pad, filterPlayer, filterCard, draw }) {
	const records = new Map(); // card(DOM) -> record
	let tickCounter = 0;
	let scheduledSyncId = 0;

	function create(card, cw, ch) {
		const canvas = createFxCanvas(card, className, pad);
		const rec = {
			card,
			canvas,
			ctx: canvas.getContext("2d"),
			host: card.parentNode,
			pad,
			parts: [],
			prev: 0,
			spawnAcc: 0,
			cw: 0,
			ch: 0,
			bw: 0,
			bh: 0,
			cssW: 0,
			cssH: 0,
			dpr: 1,
			unit: 1,
		};
		records.set(card, rec);
		if (!applyCanvasSize(rec, cw, ch)) {
			remove(rec);
			return null;
		}
		return rec;
	}

	function remove(rec) {
		rec.canvas.remove();
		records.delete(rec.card);
	}

	function clear() {
		if (scheduledSyncId) {
			cancelAnimationFrame(scheduledSyncId);
			scheduledSyncId = 0;
		}
		for (const rec of Array.from(records.values())) remove(rec);
	}

	function sync() {
		injectStyle();
		if (!fxEnabled()) {
			clear();
			return;
		}
		// 阶段 1（纯读）：先过滤逻辑条件，再统一读取尺寸，避免读写交替触发强制回流
		const expected = new Map(); // card -> { cw, ch }
		const players = (game.players || []).concat(game.dead || []);
		for (const player of players) {
			if (!player || !player.node) continue;
			if (!filterPlayer(player)) continue;
			for (const key of ["handcards1", "handcards2"]) {
				const host = player.node[key];
				if (!host || !host.children || !host.children.length) continue;
				const children = host.children;
				for (let i = 0; i < children.length; i++) {
					const card = children[i];
					if (!card || !card.classList || !card.classList.contains("card")) continue;
					if (!filterCard(player, card)) continue;
					const cw = card.clientWidth;
					const ch = card.clientHeight;
					if (!cw || !ch) continue;
					expected.set(card, { cw, ch });
				}
			}
		}

		// 阶段 2（纯写）：撤掉失效特效、按需更新尺寸、补挂新特效
		for (const rec of Array.from(records.values())) {
			const dim = expected.get(rec.card);
			if (!dim) remove(rec);
			else applyCanvasSize(rec, dim.cw, dim.ch);
		}
		for (const [card, dim] of expected) {
			if (!records.has(card)) create(card, dim.cw, dim.ch);
		}
		if (records.size) addRunner(runner);
	}

	// 合并同一帧内多次重复的 sync 请求，避免出牌瞬间多次扫表
	function scheduleSync() {
		if (scheduledSyncId) return;
		scheduledSyncId = requestAnimationFrame(() => {
			scheduledSyncId = 0;
			sync();
		});
	}

	const runner = {
		tick(now) {
			const cardCount = records.size;
			if (!cardCount) return false;
			// ≤ 8 张牌全量 60 FPS；牌多时按轮询分片交错更新，把每帧 GPU 纹理上传均摊掉，避免出牌掉帧
			const sliceCount = cardCount <= 8 ? 1 : cardCount <= 16 ? 2 : 3;
			const slot = tickCounter % sliceCount;
			tickCounter++;

			let idx = 0;
			for (const rec of Array.from(records.values())) {
				const curIdx = idx++;
				if (!keepAlive(rec)) {
					remove(rec);
					continue;
				}
				// 新出现的牌首帧必画，避免闪烁；已运行的牌按分片交错绘制
				if (sliceCount > 1 && rec.prev && curIdx % sliceCount !== slot) {
					continue;
				}
				draw(rec, now, cardCount);
			}
			return records.size > 0;
		},
		clear,
		//切回前台时重置时间基准，避免 dt 过大导致粒子瞬移
		reset() {
			for (const rec of records.values()) rec.prev = 0;
		},
	};

	return { sync, scheduleSync, clear };
}

//============================================================ 特效①：愚人花色手牌 · 红白火星

const YUREN_PAD = 26;
const YUREN_MAX_PARTS = 30;
const YUREN_TOTAL_BUDGET = 200;
const YUREN_SPAWN = 70;

const getYurenBorderFrame = createBorderFrameCache(0.1, 1.0, (ctx, rec, glow) => {
	const x = rec.pad, y = rec.pad;
	const w = rec.cssW - rec.pad * 2, h = rec.cssH - rec.pad * 2;
	const unit = rec.unit || 1;
	roundRect(ctx, x, y, w, h, 4 * unit);
	ctx.save();
	ctx.lineWidth = Math.max(2, 3 * unit);
	ctx.strokeStyle = `rgba(255,45,45,${0.16 + 0.1 * glow})`;
	ctx.shadowColor = "rgba(255,0,0,0.9)";
	ctx.shadowBlur = 16;
	ctx.stroke();
	ctx.restore();
});

const getYurenSprites = createParticleSpriteCache((unit, dpr) => {
	const specs = [
		{ rad: 0.7 * unit, blur: 4.5 * unit },
		{ rad: 1.15 * unit, blur: 5.5 * unit },
		{ rad: 1.65 * unit, blur: 6.3 * unit },
		{ rad: 2.2 * unit, blur: 7.0 * unit },
	];
	return {
		white: specs.map(s => bakeBlurDot(s.rad, s.blur, "rgb(255,245,245)", "rgba(255,255,255,0.95)", dpr)),
		red: specs.map(s => bakeBlurDot(s.rad, s.blur, "rgb(255,85,70)", "rgba(255,40,25,0.95)", dpr)),
	};
});

//愚人当前项对应的花色
function yurenSuit(player) {
	const info = lib.skill && lib.skill.xinxyuren;
	if (!info || typeof info.stateIndex !== "function" || !info.suitList) return null;
	try {
		return info.suitList[info.stateIndex(player)] || null;
	} catch (e) {
		return null;
	}
}

function drawYurenSparks(rec, now, cardCount) {
	const ctx = rec.ctx;
	if (!ctx || !rec.cssW) return;

	const x = rec.pad, y = rec.pad;
	const w = rec.cssW - rec.pad * 2, h = rec.cssH - rec.pad * 2;
	const unit = rec.unit || 1;
	const glow = 0.55 + 0.45 * Math.sin(now / 900);

	//1. 贴着卡边的红色柔光（原样烘焙帧 1:1 贴图）
	blitBorderFrame(ctx, getYurenBorderFrame(rec, glow), rec.dpr);

	//2. 粒子更新与生成
	const dt = rec.prev ? Math.min(64, Math.max(0, now - rec.prev)) : 16;
	rec.prev = now;
	const k = dt / 16.7;
	const maxParts = getAdaptiveMaxParts(YUREN_MAX_PARTS, YUREN_TOTAL_BUDGET, cardCount, 8);

	rec.spawnAcc += dt;
	while (rec.spawnAcc >= YUREN_SPAWN) {
		rec.spawnAcc -= YUREN_SPAWN;
		if (rec.parts.length >= maxParts) continue;
		const side = (Math.random() * 4) | 0;
		let px, py;
		if (side === 0) {
			px = x + Math.random() * w;
			py = y + 2 * unit;
		} else if (side === 1) {
			px = x + Math.random() * w;
			py = y + h - 2 * unit;
		} else if (side === 2) {
			px = x + 2 * unit;
			py = y + Math.random() * h;
		} else {
			px = x + w - 2 * unit;
			py = y + Math.random() * h;
		}
		rec.parts.push({
			x: px,
			y: py,
			vx: (Math.random() - 0.5) * 0.45,
			vy: -(0.45 + Math.random() * 0.85),
			life: 0,
			max: 1100 + Math.random() * 1100,
			size: (0.9 + Math.random() * 1.5) * unit,
			white: Math.random() < 0.45,
			seed: Math.random() * Math.PI * 2,
		});
	}

	//3. 绘制火星（真实 shadowBlur 烘焙精灵）
	const sprites = getYurenSprites(rec);
	for (let i = rec.parts.length - 1; i >= 0; i--) {
		const p = rec.parts[i];
		p.life += dt;
		if (p.life >= p.max) {
			rec.parts.splice(i, 1);
			continue;
		}
		const t = p.life / p.max;
		p.x += (p.vx + Math.sin(p.seed + p.life / 240) * 0.25) * k * unit;
		p.y += p.vy * k * unit;
		p.vy *= 1 - 0.0015 * k;

		const fade = t < 0.12 ? t / 0.12 : 1 - (t - 0.12) / 0.88;
		const alpha = Math.max(0, fade) * 0.95;
		if (alpha <= 0.01) continue;
		const rad = Math.max(0.5, p.size * (1 - 0.35 * t));
		const sp = pickNearestSprite(p.white ? sprites.white : sprites.red, rad);

		ctx.globalAlpha = alpha;
		ctx.drawImage(sp.canvas, p.x - sp.halfCss, p.y - sp.halfCss, sp.sizeCss, sp.sizeCss);
	}
	ctx.globalAlpha = 1;
}

const yurenFx = createCardFxGroup({
	className: "yuren-sparks",
	pad: YUREN_PAD,
	filterPlayer(player) {
		return !!player.hasSkill && player.hasSkill("xinxyuren");
	},
	filterCard(player, card) {
		const suit = yurenSuit(player);
		return !!suit && cardSuit(card) === suit;
	},
	draw: drawYurenSparks,
});

//============================================================ 特效②：月转花色手牌 · 蓝色边缘光 + 水花

const YUEZHUAN_PAD = 26;
const YUEZHUAN_MAX_PARTS = 26;
const YUEZHUAN_TOTAL_BUDGET = 180;
const YUEZHUAN_SPAWN = 85;

const getYuezhuanBorderFrame = createBorderFrameCache(0.4, 1.0, (ctx, rec, glow) => {
	const x = rec.pad, y = rec.pad;
	const w = rec.cssW - rec.pad * 2, h = rec.cssH - rec.pad * 2;
	const unit = rec.unit || 1;

	//1.1 外层大范围柔光
	roundRect(ctx, x, y, w, h, 6 * unit);
	ctx.save();
	ctx.lineWidth = Math.max(3, 6 * unit);
	ctx.strokeStyle = `rgba(70,165,255,${0.14 + 0.16 * glow})`;
	ctx.shadowColor = "rgba(40,140,255,1)";
	ctx.shadowBlur = 22 + 8 * glow;
	ctx.stroke();
	ctx.restore();

	//1.2 主光边：贴在卡沿上，蓝里透白
	roundRect(ctx, x, y, w, h, 6 * unit);
	ctx.save();
	ctx.lineWidth = Math.max(2, 3 * unit);
	ctx.strokeStyle = `rgba(105,195,255,${0.5 + 0.42 * glow})`;
	ctx.shadowColor = "rgba(70,175,255,1)";
	ctx.shadowBlur = 14 + 6 * glow;
	ctx.stroke();
	ctx.restore();

	//1.3 内侧白色高光，只留一线，避免盖住牌面
	roundRect(ctx, x + 1.2 * unit, y + 1.2 * unit, w - 2.4 * unit, h - 2.4 * unit, 5 * unit);
	ctx.save();
	ctx.lineWidth = Math.max(0.8, 1.1 * unit);
	ctx.strokeStyle = `rgba(215,242,255,${0.18 + 0.3 * glow})`;
	ctx.shadowColor = "rgba(180,235,255,0.95)";
	ctx.shadowBlur = 7;
	ctx.stroke();
	ctx.restore();
});

const getYuezhuanSprites = createParticleSpriteCache((unit, dpr) => {
	const specs = [
		{ rad: 0.65 * unit, blur: 4.5 * unit },
		{ rad: 1.1 * unit, blur: 5.5 * unit },
		{ rad: 1.6 * unit, blur: 6.3 * unit },
		{ rad: 2.15 * unit, blur: 7.0 * unit },
	];
	return {
		white: specs.map(s => bakeBlurDot(s.rad, s.blur, "rgb(240,252,255)", "rgba(220,245,255,0.95)", dpr)),
		blue: specs.map(s => bakeBlurDot(s.rad, s.blur, "rgb(105,195,255)", "rgba(60,160,255,0.95)", dpr)),
	};
});

//月转本轮记录的花色（player.getStorage("xinxyuezhuan_effect")）
function yuezhuanSuits(player) {
	try {
		const suits = player.getStorage("xinxyuezhuan_effect", []);
		return Array.isArray(suits) ? suits : [];
	} catch (e) {
		return [];
	}
}

function drawYuezhuanWave(rec, now, cardCount) {
	const ctx = rec.ctx;
	if (!ctx || !rec.cssW) return;

	const x = rec.pad, y = rec.pad;
	const w = rec.cssW - rec.pad * 2, h = rec.cssH - rec.pad * 2;
	const unit = rec.unit || 1;
	const glow = 0.4 + 0.6 * Math.max(0, Math.sin(now / 1100));

	//1. 边缘蓝光（原样烘焙帧 1:1 贴图）
	blitBorderFrame(ctx, getYuezhuanBorderFrame(rec, glow), rec.dpr);

	//2. 水花粒子
	const dt = rec.prev ? Math.min(64, Math.max(0, now - rec.prev)) : 16;
	rec.prev = now;
	const k = dt / 16.7;
	const maxParts = getAdaptiveMaxParts(YUEZHUAN_MAX_PARTS, YUEZHUAN_TOTAL_BUDGET, cardCount, 6);

	rec.spawnAcc += dt;
	while (rec.spawnAcc >= YUEZHUAN_SPAWN) {
		rec.spawnAcc -= YUEZHUAN_SPAWN;
		if (rec.parts.length >= maxParts) continue;
		const side = (Math.random() * 4) | 0;
		let px, py;
		if (side === 0) {
			px = x + Math.random() * w;
			py = y + 2 * unit;
		} else if (side === 1) {
			px = x + Math.random() * w;
			py = y + h - 2 * unit;
		} else if (side === 2) {
			px = x + 2 * unit;
			py = y + Math.random() * h;
		} else {
			px = x + w - 2 * unit;
			py = y + Math.random() * h;
		}
		rec.parts.push({
			x: px,
			y: py,
			vx: (Math.random() - 0.5) * 0.55,
			vy: -(0.35 + Math.random() * 0.75),
			life: 0,
			max: 900 + Math.random() * 1000,
			size: (0.8 + Math.random() * 1.5) * unit,
			white: Math.random() < 0.4,
			seed: Math.random() * Math.PI * 2,
		});
	}

	const sprites = getYuezhuanSprites(rec);
	ctx.lineCap = "round";
	for (let i = rec.parts.length - 1; i >= 0; i--) {
		const p = rec.parts[i];
		p.life += dt;
		if (p.life >= p.max) {
			rec.parts.splice(i, 1);
			continue;
		}
		const t = p.life / p.max;
		const prevX = p.x, prevY = p.y;
		p.x += (p.vx + Math.sin(p.seed + p.life / 300) * 0.3) * k * unit;
		p.y += p.vy * k * unit;
		p.vy *= 1 - 0.002 * k;

		const fade = t < 0.1 ? t / 0.1 : 1 - (t - 0.1) / 0.9;
		const alpha = Math.max(0, fade) * 0.9;
		if (alpha <= 0.02) continue;
		const rad = Math.max(0.4, p.size * (1 - 0.3 * t));

		//拖尾
		ctx.globalAlpha = alpha * 0.5;
		ctx.strokeStyle = p.white ? "rgb(235,250,255)" : "rgb(110,200,255)";
		ctx.lineWidth = rad * 1.2;
		ctx.beginPath();
		ctx.moveTo(prevX, prevY);
		ctx.lineTo(p.x, p.y);
		ctx.stroke();

		//水珠本体（真实 shadowBlur 烘焙精灵）
		const sp = pickNearestSprite(p.white ? sprites.white : sprites.blue, rad);
		ctx.globalAlpha = alpha;
		ctx.drawImage(sp.canvas, p.x - sp.halfCss, p.y - sp.halfCss, sp.sizeCss, sp.sizeCss);
	}
	ctx.globalAlpha = 1;
}

const yuezhuanFx = createCardFxGroup({
	className: "yuezhuan-wave",
	pad: YUEZHUAN_PAD,
	filterPlayer(player) {
		return yuezhuanSuits(player).length > 0;
	},
	filterCard(player, card) {
		const suits = yuezhuanSuits(player);
		return suits.length > 0 && suits.includes(cardSuit(card));
	},
	draw: drawYuezhuanWave,
});

//============================================================ 特效③：炽斩无法对自己单独使用的手牌 · 暗红边缘光 + 粒子

const NEWCHIZHAN_PAD = 26;
const NEWCHIZHAN_MAX_PARTS = 26;
const NEWCHIZHAN_TOTAL_BUDGET = 180;
const NEWCHIZHAN_SPAWN = 85;

const getNewchizhanBorderFrame = createBorderFrameCache(0.4, 1.0, (ctx, rec, glow) => {
	const x = rec.pad, y = rec.pad;
	const w = rec.cssW - rec.pad * 2, h = rec.cssH - rec.pad * 2;
	const unit = rec.unit || 1;

	//1.1 外层大范围暗红柔光
	roundRect(ctx, x, y, w, h, 6 * unit);
	ctx.save();
	ctx.lineWidth = Math.max(3, 6 * unit);
	ctx.strokeStyle = `rgba(165,20,30,${0.18 + 0.2 * glow})`;
	ctx.shadowColor = "rgba(135,10,20,1)";
	ctx.shadowBlur = 22 + 8 * glow;
	ctx.stroke();
	ctx.restore();

	//1.2 主光边：贴在卡沿上的深红光边
	roundRect(ctx, x, y, w, h, 6 * unit);
	ctx.save();
	ctx.lineWidth = Math.max(2, 3 * unit);
	ctx.strokeStyle = `rgba(195,35,45,${0.55 + 0.4 * glow})`;
	ctx.shadowColor = "rgba(155,15,25,1)";
	ctx.shadowBlur = 14 + 6 * glow;
	ctx.stroke();
	ctx.restore();

	//1.3 内侧浅绯高光，只留一线，避免盖住牌面
	roundRect(ctx, x + 1.2 * unit, y + 1.2 * unit, w - 2.4 * unit, h - 2.4 * unit, 5 * unit);
	ctx.save();
	ctx.lineWidth = Math.max(0.8, 1.1 * unit);
	ctx.strokeStyle = `rgba(240,140,145,${0.18 + 0.28 * glow})`;
	ctx.shadowColor = "rgba(210,70,75,0.9)";
	ctx.shadowBlur = 7;
	ctx.stroke();
	ctx.restore();
});

const getNewchizhanSprites = createParticleSpriteCache((unit, dpr) => {
	const specs = [
		{ rad: 0.65 * unit, blur: 4.5 * unit },
		{ rad: 1.1 * unit, blur: 5.5 * unit },
		{ rad: 1.6 * unit, blur: 6.3 * unit },
		{ rad: 2.15 * unit, blur: 7.0 * unit },
	];
	return {
		light: specs.map(s => bakeBlurDot(s.rad, s.blur, "rgb(250,185,185)", "rgba(235,90,95,0.95)", dpr)),
		dark: specs.map(s => bakeBlurDot(s.rad, s.blur, "rgb(175,24,36)", "rgba(130,10,20,0.95)", dpr)),
	};
});

//判断一张手牌是否满足炽斩“无法对自己单独使用（排除目标仅为自己，且可重铸）”的条件
function isNewchizhanCard(player, card) {
	try {
		if (!card || !card.name) return false;
		const info = lib.skill && lib.skill.xinxnewchizhan;
		if (info && typeof info.isRecastCard === "function") {
			return !!info.isRecastCard(card, player);
		}
		if (typeof player.canUse !== "function") return false;
		if (typeof player.canRecast === "function" && !player.canRecast(card)) return false;
		if (!player.canUse(card, player, true, true)) return true;
		return game.hasPlayer(current => current !== player && player.canUse(card, current, true, true));
	} catch (e) {
		return false;
	}
}

function drawNewchizhanGlow(rec, now, cardCount) {
	const ctx = rec.ctx;
	if (!ctx || !rec.cssW) return;

	const x = rec.pad, y = rec.pad;
	const w = rec.cssW - rec.pad * 2, h = rec.cssH - rec.pad * 2;
	const unit = rec.unit || 1;
	const glow = 0.4 + 0.6 * Math.max(0, Math.sin(now / 1100));

	//1. 边缘暗红光（原样烘焙帧 1:1 贴图）
	blitBorderFrame(ctx, getNewchizhanBorderFrame(rec, glow), rec.dpr);

	//2. 上浮暗红粒子
	const dt = rec.prev ? Math.min(64, Math.max(0, now - rec.prev)) : 16;
	rec.prev = now;
	const k = dt / 16.7;
	const maxParts = getAdaptiveMaxParts(NEWCHIZHAN_MAX_PARTS, NEWCHIZHAN_TOTAL_BUDGET, cardCount, 6);

	rec.spawnAcc += dt;
	while (rec.spawnAcc >= NEWCHIZHAN_SPAWN) {
		rec.spawnAcc -= NEWCHIZHAN_SPAWN;
		if (rec.parts.length >= maxParts) continue;
		const side = (Math.random() * 4) | 0;
		let px, py;
		if (side === 0) {
			px = x + Math.random() * w;
			py = y + 2 * unit;
		} else if (side === 1) {
			px = x + Math.random() * w;
			py = y + h - 2 * unit;
		} else if (side === 2) {
			px = x + 2 * unit;
			py = y + Math.random() * h;
		} else {
			px = x + w - 2 * unit;
			py = y + Math.random() * h;
		}
		rec.parts.push({
			x: px,
			y: py,
			vx: (Math.random() - 0.5) * 0.55,
			vy: -(0.35 + Math.random() * 0.75),
			life: 0,
			max: 900 + Math.random() * 1000,
			size: (0.8 + Math.random() * 1.5) * unit,
			light: Math.random() < 0.3,
			seed: Math.random() * Math.PI * 2,
		});
	}

	const sprites = getNewchizhanSprites(rec);
	ctx.lineCap = "round";
	for (let i = rec.parts.length - 1; i >= 0; i--) {
		const p = rec.parts[i];
		p.life += dt;
		if (p.life >= p.max) {
			rec.parts.splice(i, 1);
			continue;
		}
		const t = p.life / p.max;
		const prevX = p.x, prevY = p.y;
		p.x += (p.vx + Math.sin(p.seed + p.life / 300) * 0.3) * k * unit;
		p.y += p.vy * k * unit;
		p.vy *= 1 - 0.002 * k;

		const fade = t < 0.1 ? t / 0.1 : 1 - (t - 0.1) / 0.9;
		const alpha = Math.max(0, fade) * 0.9;
		if (alpha <= 0.02) continue;
		const rad = Math.max(0.4, p.size * (1 - 0.3 * t));

		//拖尾
		ctx.globalAlpha = alpha * (p.light ? 0.5 : 0.55);
		ctx.strokeStyle = p.light ? "rgb(245,170,170)" : "rgb(185,30,40)";
		ctx.lineWidth = rad * 1.2;
		ctx.beginPath();
		ctx.moveTo(prevX, prevY);
		ctx.lineTo(p.x, p.y);
		ctx.stroke();

		//粒子本体（真实 shadowBlur 烘焙精灵）
		const sp = pickNearestSprite(p.light ? sprites.light : sprites.dark, rad);
		ctx.globalAlpha = alpha;
		ctx.drawImage(sp.canvas, p.x - sp.halfCss, p.y - sp.halfCss, sp.sizeCss, sp.sizeCss);
	}
	ctx.globalAlpha = 1;
}

const newchizhanFx = createCardFxGroup({
	className: "newchizhan-crimson",
	pad: NEWCHIZHAN_PAD,
	filterPlayer(player) {
		return !!player.isIn?.() && !!player.hasSkill && player.hasSkill("xinxnewchizhan");
	},
	filterCard: isNewchizhanCard,
	draw: drawNewchizhanGlow,
});

//============================================================ 特效④：朝月额外手牌区(y) · 狐尾水墨（上白下黑）

const ZHAOYUE_PAD = 24;
const ZHAOYUE_MAX_PARTS = 20;
const ZHAOYUE_TOTAL_BUDGET = 180;
const ZHAOYUE_SPAWN = 105;

const getZhaoyueBorderFrame = createBorderFrameCache(-0.1, 1.0, (ctx, rec, glow) => {
	const x = rec.pad, y = rec.pad;
	const w = rec.cssW - rec.pad * 2, h = rec.cssH - rec.pad * 2;
	const unit = rec.unit || 1;
	const r = 6 * unit;

	// 1. 顶部月白扩散光晕
	ctx.save();
	const topGrad = ctx.createLinearGradient(0, y, 0, y + h * 0.62);
	topGrad.addColorStop(0, `rgba(255,255,255,${0.72 + 0.24 * glow})`);
	topGrad.addColorStop(0.55, `rgba(226,232,240,${0.25 + 0.15 * glow})`);
	topGrad.addColorStop(1, "rgba(226,232,240,0)");
	roundRect(ctx, x - 0.5 * unit, y - 0.5 * unit, w + unit, h + unit, r);
	ctx.lineWidth = Math.max(2.6, 4.4 * unit);
	ctx.strokeStyle = topGrad;
	ctx.shadowColor = "rgba(255,255,255,0.95)";
	ctx.shadowBlur = (14 + 6 * glow) * unit;
	ctx.stroke();
	ctx.restore();

	// 2. 底部浓墨暗影光晕
	ctx.save();
	const botGrad = ctx.createLinearGradient(0, y + h * 0.35, 0, y + h);
	botGrad.addColorStop(0, "rgba(8,9,13,0)");
	botGrad.addColorStop(0.5, "rgba(12,13,18,0.68)");
	botGrad.addColorStop(1, "rgba(5,6,9,0.98)");
	roundRect(ctx, x, y, w, h, r);
	ctx.lineWidth = Math.max(3, 5.2 * unit);
	ctx.strokeStyle = botGrad;
	ctx.shadowColor = "rgba(0,0,0,0.98)";
	ctx.shadowBlur = (12 + 5 * glow) * unit;
	ctx.stroke();
	ctx.restore();

	// 3. 主渐变实边（雪白 -> 烟灰 -> 浓墨）
	ctx.save();
	const edgeGrad = ctx.createLinearGradient(0, y, 0, y + h);
	edgeGrad.addColorStop(0, "#ffffff");
	edgeGrad.addColorStop(0.32, "#e5e7eb");
	edgeGrad.addColorStop(0.56, "#52525b");
	edgeGrad.addColorStop(0.8, "#14161c");
	edgeGrad.addColorStop(1, "#050608");
	roundRect(ctx, x, y, w, h, r);
	ctx.lineWidth = Math.max(2, 2.8 * unit);
	ctx.strokeStyle = edgeGrad;
	ctx.stroke();
	ctx.restore();
});

const getZhaoyueSprites = createParticleSpriteCache((unit, dpr) => {
	const snowRads = [0.7, 1.1, 1.55, 2.05];
	const inkRads = [1.4, 2.1, 3.0, 4.1];
	return {
		snow: snowRads.map(r => bakeBlurDot(r * unit, 8 * unit, "rgb(255,255,255)", "rgba(255,255,255,0.95)", dpr)),
		ink: inkRads.map(r => bakeBlurDot(r * unit, 7 * unit, "rgb(10,11,16)", "rgba(0,0,0,0.9)", dpr)),
	};
});

function isZhaoyueYCard(player, card) {
	try {
		if (!card || !card.classList) return false;
		if (card.classList.contains("xinxzhaoyue-y-card")) return true;
		const info = lib.skill && lib.skill.xinxzhaoyue;
		const tag = info?.yTag || "xinxzhaoyue_y";
		return card.classList.contains("glows") && !!card.hasGaintag?.(tag);
	} catch (e) {
		return false;
	}
}

function drawZhaoyueFoxTail(rec, now, cardCount) {
	const ctx = rec.ctx;
	if (!ctx || !rec.cssW) return;

	const x = rec.pad, y = rec.pad;
	const w = rec.cssW - rec.pad * 2, h = rec.cssH - rec.pad * 2;
	const unit = rec.unit || 1;
	const glow = 0.45 + 0.55 * Math.sin(now / 1150);

	// 1. 边框三层（原样烘焙帧 1:1 像素贴图，完整保留月白与浓墨呼吸质感）
	blitBorderFrame(ctx, getZhaoyueBorderFrame(rec, glow), rec.dpr);

	// 2. 上雪白、下墨烟双色粒子
	const dt = rec.prev ? Math.min(64, Math.max(0, now - rec.prev)) : 16;
	rec.prev = now;
	const k = dt / 16.7;
	const maxParts = getAdaptiveMaxParts(ZHAOYUE_MAX_PARTS, ZHAOYUE_TOTAL_BUDGET, cardCount, 6);

	rec.spawnAcc += dt;
	while (rec.spawnAcc >= ZHAOYUE_SPAWN) {
		rec.spawnAcc -= ZHAOYUE_SPAWN;
		if (rec.parts.length >= maxParts) continue;
		const isTop = Math.random() < 0.55;
		const px = x + Math.random() * w;
		const py = isTop ? y + Math.random() * h * 0.42 : y + h * (0.58 + Math.random() * 0.42);
		const onSide = Math.random() < 0.5;
		rec.parts.push({
			x: onSide ? (Math.random() < 0.5 ? x + 1.5 * unit : x + w - 1.5 * unit) : px,
			y: onSide ? py : (isTop ? y + 1.5 * unit : y + h - 1.5 * unit),
			vx: (Math.random() - 0.5) * 0.35,
			vy: -(0.22 + Math.random() * 0.48),
			life: 0,
			max: 1050 + Math.random() * 850,
			size: (isTop ? 0.9 + Math.random() * 1.2 : 1.4 + Math.random() * 1.8) * unit,
			ink: !isTop,
			seed: Math.random() * Math.PI * 2,
			sway: isTop ? 0.16 : 0.32,
		});
	}

	const sprites = getZhaoyueSprites(rec);
	for (let i = rec.parts.length - 1; i >= 0; i--) {
		const p = rec.parts[i];
		p.life += dt;
		if (p.life >= p.max) {
			rec.parts.splice(i, 1);
			continue;
		}
		const t = p.life / p.max;
		p.x += (p.vx + Math.sin(p.seed + p.life / 360) * p.sway) * k * unit;
		p.y += p.vy * k * unit;

		const a = (t < 0.16 ? t / 0.16 : 1 - (t - 0.16) / 0.84) * (p.ink ? 0.72 : 0.88);
		if (a <= 0.02) continue;

		const rad = p.ink ? p.size * (0.9 + 0.55 * t) : Math.max(0.45, p.size * (1 - 0.3 * t));
		const sp = pickNearestSprite(p.ink ? sprites.ink : sprites.snow, rad);

		ctx.globalAlpha = a;
		ctx.drawImage(sp.canvas, p.x - sp.halfCss, p.y - sp.halfCss, sp.sizeCss, sp.sizeCss);
	}
	ctx.globalAlpha = 1;
}

const zhaoyueFx = createCardFxGroup({
	className: "zhaoyue-foxtail",
	pad: ZHAOYUE_PAD,
	filterPlayer(player) {
		return !!player.isIn?.() && !!player.hasSkill && player.hasSkill("xinxzhaoyue", null, null, false);
	},
	filterCard: isZhaoyueYCard,
	draw: drawZhaoyueFoxTail,
});

//============================================================ 初始化

injectStyle();

//兜底轮询：摸牌、弃牌、技能增减、切端重连等情况不必逐个埋点
setInterval(() => {
	if (!playing) return;
	if (typeof game !== "object" || !game) return;
	if (!game.players || !game.players.length) {
		yurenFx.clear();
		yuezhuanFx.clear();
		newchizhanFx.clear();
		zhaoyueFx.clear();
		return;
	}
	yurenFx.sync();
	yuezhuanFx.sync();
	newchizhanFx.sync();
	zhaoyueFx.sync();
}, SYNC_INTERVAL);

//切后台时暂停逐帧绘制，回来再继续（避免隐藏页面里空转）
document.addEventListener("visibilitychange", () => {
	playing = !document.hidden;
	if (playing) {
		for (const runner of runners) runner.reset?.();
		if (runners.size) ensureLoop();
	}
});

//统一出口：新特效在此登记
lib.yeyeFx = {
	syncYurenCards: yurenFx.sync,
	scheduleYurenCards: yurenFx.scheduleSync,
	clearYurenCards: yurenFx.clear,
	syncYuezhuanCards: yuezhuanFx.sync,
	scheduleYuezhuanCards: yuezhuanFx.scheduleSync,
	clearYuezhuanCards: yuezhuanFx.clear,
	syncNewchizhanCards: newchizhanFx.sync,
	scheduleNewchizhanCards: newchizhanFx.scheduleSync,
	clearNewchizhanCards: newchizhanFx.clear,
	syncZhaoyueCards: zhaoyueFx.sync,
	scheduleZhaoyueCards: zhaoyueFx.scheduleSync,
	clearZhaoyueCards: zhaoyueFx.clear,
};
