import { lib, game, _status } from "noname";

//============================================================
// 永夜之境 · 特效集合（纯表现层，不参与任何结算）
//
// 本文件是扩展里所有「视觉特效」的统一入口，新特效应按下面的结构追加：
//   1) 通用区：开关判断、样式注入、逐帧主循环（runner 机制）、工具函数
//   2) 每个特效单独一节：记录表 + sync（决定谁该播）+ draw（怎么画）
//   3) 文末统一挂到 lib.yeyeFx，供技能/其它模块调用
//
// 当前已包含：
//   1) 愚人【xinxyuren】花色手牌 → 红白火星上浮 + 边缘红光
//      入口：lib.yeyeFx.syncYurenCards()
//      —— 转换/读档时主动调用立即生效；
//         另有 500ms 轮询兜底，负责摸牌、弃牌、技能增减、切端重连等被动变化。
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

function roundRect(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.arcTo(x + w, y, x + w, y + h, r);
	ctx.arcTo(x + w, y + h, x, y + h, r);
	ctx.arcTo(x, y + h, x, y, r);
	ctx.arcTo(x, y, x + w, y, r);
	ctx.closePath();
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
function sizeCanvas(rec, pad) {
	const cw = rec.card.clientWidth;
	const ch = rec.card.clientHeight;
	if (!cw || !ch) return false;
	rec.cssW = cw + pad * 2;
	rec.cssH = ch + pad * 2;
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
function keepAlive(rec, pad) {
	if (!rec.card.isConnected) return false;
	if (rec.card.parentNode !== rec.host) {
		const node = rec.card.parentNode;
		if (!node || !node.classList || !node.classList.contains("handcards")) return false;
		rec.host = node;
	}
	if (!rec.cssW && !sizeCanvas(rec, pad)) return false;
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

//============================================================ 特效①：愚人花色手牌 · 红白火星

const YUREN_PAD = 26; //canvas 外扩
const YUREN_MAX_PARTS = 30; //单张牌同时存在的火星上限
const YUREN_SPAWN = 70; //火星生成间隔（ms）

const yurenRecords = new Map(); // card(DOM) -> record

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

function yurenCreate(card) {
	const canvas = createFxCanvas(card, "yuren-sparks", YUREN_PAD);
	const rec = {
		card,
		canvas,
		ctx: canvas.getContext("2d"),
		host: card.parentNode,
		parts: [],
		prev: 0,
		spawnAcc: 0,
		cssW: 0,
		cssH: 0,
		dpr: 1,
		unit: 1,
	};
	yurenRecords.set(card, rec);
	if (!sizeCanvas(rec, YUREN_PAD)) {
		yurenRemove(rec);
		return null;
	}
	return rec;
}

function yurenRemove(rec) {
	rec.canvas.remove();
	yurenRecords.delete(rec.card);
}

export function clearYurenCards() {
	for (const rec of Array.from(yurenRecords.values())) yurenRemove(rec);
}

//同步：哪些牌该发光
export function syncYurenCards() {
	injectStyle();
	if (!fxEnabled()) {
		clearYurenCards();
		return;
	}
	const players = (game.players || []).concat(game.dead || []);
	const expected = new Set();
	for (const player of players) {
		if (!player || !player.hasSkill || !player.hasSkill("xinxyuren")) continue;
		if (!player.node) continue;
		const suit = yurenSuit(player);
		if (!suit) continue;
		for (const key of ["handcards1", "handcards2"]) {
			const host = player.node[key];
			if (!host) continue;
			for (const card of Array.from(host.children)) {
				if (!card || !card.classList || !card.classList.contains("card")) continue;
				if (cardSuit(card) !== suit) continue;
				if (!isVisible(card)) continue;
				expected.add(card);
			}
		}
	}
	//已不该发光的撤掉，其余顺手刷新尺寸（窗口缩放/换 UI 布局）
	for (const rec of Array.from(yurenRecords.values())) {
		if (!expected.has(rec.card)) yurenRemove(rec);
		else sizeCanvas(rec, YUREN_PAD);
	}
	//该发光的补上
	for (const card of expected) {
		if (!yurenRecords.has(card)) yurenCreate(card);
	}
	if (yurenRecords.size) addRunner(yurenRunner);
}

const yurenRunner = {
	tick(now) {
		for (const rec of Array.from(yurenRecords.values())) {
			if (!keepAlive(rec, YUREN_PAD)) {
				yurenRemove(rec);
				continue;
			}
			drawYurenSparks(rec, now);
		}
		return yurenRecords.size > 0;
	},
	clear() {
		clearYurenCards();
	},
};

function drawYurenSparks(rec, now) {
	const ctx = rec.ctx;
	if (!ctx || !rec.cssW) return;
	ctx.setTransform(rec.dpr, 0, 0, rec.dpr, 0, 0);
	ctx.clearRect(0, 0, rec.cssW, rec.cssH);

	//卡牌在 canvas 中的矩形
	const x = YUREN_PAD;
	const y = YUREN_PAD;
	const w = rec.cssW - YUREN_PAD * 2;
	const h = rec.cssH - YUREN_PAD * 2;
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
	const k = dt / 16.7; //归一化到 60fps 步长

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

//============================================================ 初始化

injectStyle();

//兜底轮询：摸牌、弃牌、技能增减、切端重连等情况不必逐个埋点
setInterval(() => {
	if (typeof game !== "object" || !game) return;
	if (!game.players || !game.players.length) {
		if (yurenRecords.size) clearYurenCards();
		return;
	}
	syncYurenCards();
}, SYNC_INTERVAL);

//切后台时暂停逐帧绘制，回来再继续（避免隐藏页面里空转）
document.addEventListener("visibilitychange", () => {
	playing = !document.hidden;
	if (playing) {
		for (const rec of yurenRecords.values()) rec.prev = 0;
		if (runners.size) ensureLoop();
	}
});

//统一出口：新特效在此登记
lib.yeyeFx = {
	syncYurenCards,
	clearYurenCards,
	//后续特效示例：
	//syncXXXCards,
	//clearXXXCards,
};
