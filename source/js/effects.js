import { lib, game, _status } from "noname";

//============================================================
// 永夜之境 · 特效集合（纯表现层，不参与任何结算）
//
// 本文件是扩展里所有「视觉特效」的统一入口，新特效应按下面的结构追加：
//   1) 通用区：开关判断、样式注入、逐帧主循环（runner）、卡牌特效工厂
//   2) 每个特效一节：用 createCardFxGroup 注册「谁该发光 + 怎么画」
//   3) 文末统一挂到 lib.yeyeFx，供技能/其它模块调用
//
// 当前已包含：
//   1) 愚人【xinxyuren】当前项花色手牌 → 红白火星 + 边缘红光
//      lib.yeyeFx.syncYurenCards()
//   2) 月转【xinxyuezhuan】记录花色手牌 → 蓝色边缘光 + 上浮水花
//      lib.yeyeFx.syncYuezhuanCards()
//
// 两者都由 500ms 轮询兜底（摸牌、弃牌、技能增减、切端重连不必逐个埋点），
// 状态变化时再主动调一次即可立即生效。
//============================================================

//============================================================ 通用区

const FX_STYLE_ID = "yeye-fx-style";
// 所有特效 canvas 的公共 class（具体特效再叠一个自己的 class）
const FX_CLASS = "yeye-fx";
// 兜底轮询间隔（ms）
const SYNC_INTERVAL = 500;

// 正在逐帧运行的特效 runner：{ tick(time) => 是否仍需继续, clear() }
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
}`;
	document.head.appendChild(style);
}

function addRunner(runner) {
	runners.add(runner);
	ensureLoop();
}

function ensureLoop() {
	if (rafId || !runners.size) return;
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

//按卡牌实际尺寸设置 canvas 像素尺寸，返回是否可用
function sizeCanvas(rec) {
	const cw = rec.card.clientWidth;
	const ch = rec.card.clientHeight;
	if (!cw || !ch) return false;
	rec.cssW = cw + rec.pad * 2;
	rec.cssH = ch + rec.pad * 2;
	rec.unit = cw / 108; //按卡牌宽度等比缩放（以十周年UI 的 108px 为基准）
	const dpr = Math.min(window.devicePixelRatio || 1, 2);
	const bw = Math.max(1, Math.round(rec.cssW * dpr));
	const bh = Math.max(1, Math.round(rec.cssH * dpr));
	if (rec.canvas.width !== bw || rec.canvas.height !== bh) {
		rec.canvas.width = bw;
		rec.canvas.height = bh;
	}
	rec.dpr = dpr;
	return true;
}

//逐帧渲染前的公共检查：牌是否还在手牌容器里、尺寸是否需要刷新
function keepAlive(rec) {
	if (!rec.card.isConnected) return false;
	if (rec.card.parentNode !== rec.host) {
		const node = rec.card.parentNode;
		if (!node || !node.classList || !node.classList.contains("handcards")) return false;
		rec.host = node;
	}
	if (!rec.cssW && !sizeCanvas(rec)) return false;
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

function isVisible(card) {
	return !!card.clientWidth && card.getClientRects().length > 0;
}

//------------------------------------------------------------ 卡牌特效工厂
//把「哪些玩家的哪些手牌要发光 + 怎么画」抽象出来，新特效只需写两个判断和一个 draw
function createCardFxGroup({ className, pad, filterPlayer, filterCard, draw }) {
	const records = new Map(); // card(DOM) -> record

	function create(card) {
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
			cssW: 0,
			cssH: 0,
			dpr: 1,
			unit: 1,
		};
		records.set(card, rec);
		if (!sizeCanvas(rec)) {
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
		for (const rec of Array.from(records.values())) remove(rec);
	}

	function sync() {
		injectStyle();
		if (!fxEnabled()) {
			clear();
			return;
		}
		const expected = new Set();
		for (const player of (game.players || []).concat(game.dead || [])) {
			if (!player || !player.node) continue;
			if (!filterPlayer(player)) continue;
			for (const key of ["handcards1", "handcards2"]) {
				const host = player.node[key];
				if (!host) continue;
				for (const card of Array.from(host.children)) {
					if (!card || !card.classList || !card.classList.contains("card")) continue;
					if (!isVisible(card)) continue;
					if (!filterCard(player, card)) continue;
					expected.add(card);
				}
			}
		}
		//已不该发光的撤掉，其余顺手刷新尺寸（窗口缩放/换 UI 布局）
		for (const rec of Array.from(records.values())) {
			if (!expected.has(rec.card)) remove(rec);
			else sizeCanvas(rec);
		}
		//该发光的补上
		for (const card of expected) {
			if (!records.has(card)) create(card);
		}
		if (records.size) addRunner(runner);
	}

	const runner = {
		tick(now) {
			for (const rec of Array.from(records.values())) {
				if (!keepAlive(rec)) {
					remove(rec);
					continue;
				}
				draw(rec, now);
			}
			return records.size > 0;
		},
		clear,
		//切回前台时重置时间基准，避免 dt 过大导致粒子瞬移
		reset() {
			for (const rec of records.values()) rec.prev = 0;
		},
	};

	return { sync, clear };
}

//============================================================ 特效①：愚人花色手牌 · 红白火星

const YUREN_PAD = 26;
const YUREN_MAX_PARTS = 30;
const YUREN_SPAWN = 70;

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

function drawYurenSparks(rec, now) {
	const ctx = rec.ctx;
	if (!ctx || !rec.cssW) return;
	ctx.setTransform(rec.dpr, 0, 0, rec.dpr, 0, 0);
	ctx.clearRect(0, 0, rec.cssW, rec.cssH);

	const x = rec.pad, y = rec.pad;
	const w = rec.cssW - rec.pad * 2, h = rec.cssH - rec.pad * 2;
	const unit = rec.unit || 1;
	const glow = 0.55 + 0.45 * Math.sin(now / 900);

	//1. 贴着卡边的红色柔光（呼吸）
	roundRect(ctx, x, y, w, h, 4 * unit);
	ctx.save();
	ctx.lineWidth = Math.max(2, 3 * unit);
	ctx.strokeStyle = `rgba(255,45,45,${0.16 + 0.1 * glow})`;
	ctx.shadowColor = "rgba(255,0,0,0.9)";
	ctx.shadowBlur = 16;
	ctx.stroke();
	ctx.restore();

	//2. 粒子更新与生成
	const dt = rec.prev ? Math.min(48, Math.max(0, now - rec.prev)) : 16;
	rec.prev = now;
	const k = dt / 16.7;

	rec.spawnAcc += dt;
	while (rec.spawnAcc >= YUREN_SPAWN) {
		rec.spawnAcc -= YUREN_SPAWN;
		if (rec.parts.length >= YUREN_MAX_PARTS) continue;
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

	//3. 绘制火星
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

		ctx.save();
		ctx.beginPath();
		ctx.fillStyle = p.white ? `rgba(255,245,245,${alpha})` : `rgba(255,85,70,${alpha})`;
		ctx.shadowColor = p.white ? "rgba(255,255,255,0.95)" : "rgba(255,40,25,0.95)";
		ctx.shadowBlur = 7 * (1 - 0.45 * t) * unit;
		ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	}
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
const YUEZHUAN_SPAWN = 85;

//月转本轮记录的花色（player.getStorage("xinxyuezhuan_effect")）
function yuezhuanSuits(player) {
	try {
		const suits = player.getStorage("xinxyuezhuan_effect", []);
		return Array.isArray(suits) ? suits : [];
	} catch (e) {
		return [];
	}
}

function drawYuezhuanWave(rec, now) {
	const ctx = rec.ctx;
	if (!ctx || !rec.cssW) return;
	ctx.setTransform(rec.dpr, 0, 0, rec.dpr, 0, 0);
	ctx.clearRect(0, 0, rec.cssW, rec.cssH);

	const x = rec.pad, y = rec.pad;
	const w = rec.cssW - rec.pad * 2, h = rec.cssH - rec.pad * 2;
	const unit = rec.unit || 1;

	//1. 边缘蓝光（外层大范围柔光 + 主光边 + 内侧白高光），整体呼吸
	const glow = 0.4 + 0.6 * Math.max(0, Math.sin(now / 1100));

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

	//2. 水花粒子
	const dt = rec.prev ? Math.min(48, Math.max(0, now - rec.prev)) : 16;
	rec.prev = now;
	const k = dt / 16.7;

	rec.spawnAcc += dt;
	while (rec.spawnAcc >= YUEZHUAN_SPAWN) {
		rec.spawnAcc -= YUEZHUAN_SPAWN;
		if (rec.parts.length >= YUEZHUAN_MAX_PARTS) continue;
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
		ctx.save();
		ctx.strokeStyle = p.white ? `rgba(235,250,255,${alpha * 0.5})` : `rgba(110,200,255,${alpha * 0.5})`;
		ctx.lineWidth = rad * 1.2;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(prevX, prevY);
		ctx.lineTo(p.x, p.y);
		ctx.stroke();
		ctx.restore();

		//水珠本体
		ctx.save();
		ctx.beginPath();
		ctx.fillStyle = p.white ? `rgba(240,252,255,${alpha})` : `rgba(105,195,255,${alpha})`;
		ctx.shadowColor = p.white ? "rgba(220,245,255,0.95)" : "rgba(60,160,255,0.95)";
		ctx.shadowBlur = 7 * (1 - 0.4 * t) * unit;
		ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	}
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

//============================================================ 初始化

injectStyle();

//兜底轮询：摸牌、弃牌、技能增减、切端重连等情况不必逐个埋点
setInterval(() => {
	if (typeof game !== "object" || !game) return;
	if (!game.players || !game.players.length) {
		yurenFx.clear();
		yuezhuanFx.clear();
		return;
	}
	yurenFx.sync();
	yuezhuanFx.sync();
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
	clearYurenCards: yurenFx.clear,
	syncYuezhuanCards: yuezhuanFx.sync,
	clearYuezhuanCards: yuezhuanFx.clear,
};
