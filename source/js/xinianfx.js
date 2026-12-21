import { lib, game, _status } from "noname";

//============================================================
// 昔年（xinxxinian）· 今汐「岁主角」龙形冲击特效（纯表现层，不参与结算）
// 流程：屏幕中央星轨阵显现盘旋 → 全方向弧线俯冲目标武将牌 → 命中衍射星芒光爆 + 武将牌受击震动闪光 → 灵光消散
// 对外入口：await playXinianEffect(target)
//   - 在命中瞬间（约 860ms）resolve，方便技能在撞击光爆瞬间同步结算伤害，消散阶段后台播完不卡结算
//   - 遵循 animation / low_performance / _status.video 设置，并通过 game.broadcastAll 广播给所有客户端
//============================================================

const STYLE_ID = "yeye-xinian-fx-style";
const CANVAS_CLASS = "yeye-xinian-canvas";
const DURATION = 1480;
const T_COIL_END = 480;
const T_IMPACT = 860;

// 原版岁主「角」配色
const PAL = {
	auraRgb: "82, 234, 248",
	runeRgb: "74, 238, 255",
	bodyDark: "#121e25",
	bodyMid: "#243c47",
	bodyLight: "#5a808d",
	rimRgb: "194, 236, 244",
	crestFill: "#20434e",
	crestEdge: "#7cf8ff",
	maneCore: "#ffffff",
	maneMid: "#e3f5f9",
	maneTint: "162, 222, 236",
	goldLight: "#fff6dc",
	goldMid: "#d4c298",
	goldDark: "#706041",
	goldRgb: "226, 206, 158",
	eyeColor: "#ffe79e",
	starRgb: "255, 243, 198",
	impactMid: "106, 242, 255",
	impactAccent: "255, 236, 178",
	portalBg: "10, 56, 68",
};

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const lerpRgb = (c1, c2, t) =>
	`rgb(${Math.round(lerp(c1[0], c2[0], t))},${Math.round(lerp(c1[1], c2[1], t))},${Math.round(lerp(c1[2], c2[2], t))})`;
const smoothstep = (a, b, x) => {
	const t = clamp((x - a) / (b - a), 0, 1);
	return t * t * (3 - 2 * t);
};
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeInCubic = (t) => Math.pow(clamp(t, 0, 1), 3);
const easeInOutQuad = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function makeRng(seed) {
	let s = seed >>> 0;
	return () => {
		s = (s * 1664525 + 1013904223) >>> 0;
		return s / 4294967296;
	};
}

function catmullRom(p0, p1, p2, p3, t) {
	const t2 = t * t;
	const t3 = t2 * t;
	return {
		x: 0.5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
		y: 0.5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
	};
}

function fxEnabled() {
	if (typeof lib.config === "object" && lib.config) {
		if (lib.config.animation === false) return false;
		if (lib.config.low_performance) return false;
	}
	if (_status?.video) return false;
	return true;
}

function injectStyle() {
	if (document.getElementById(STYLE_ID)) return;
	const style = document.createElement("style");
	style.id = STYLE_ID;
	style.textContent = `
.${CANVAS_CLASS} {
	position: fixed;
	inset: 0;
	width: 100vw;
	height: 100vh;
	pointer-events: none;
	z-index: 200;
}
@keyframes yeye-xinian-hit-shake {
	0%, 100% { transform: translate(0, 0); }
	18% { transform: translate(-4px, 3px); }
	38% { transform: translate(4px, -2px); }
	60% { transform: translate(-3px, -2px); }
	80% { transform: translate(2px, 2px); }
}
.yeye-xinian-hit-shake {
	animation: yeye-xinian-hit-shake 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}
@keyframes yeye-xinian-card-flash {
	0% { opacity: 0; }
	14% { opacity: 1; }
	100% { opacity: 0; }
}
.yeye-xinian-card-flash {
	position: absolute;
	inset: 0;
	border-radius: inherit;
	pointer-events: none;
	z-index: 6;
	background: radial-gradient(circle at 50% 50%, rgba(106, 242, 255, 0.42), rgba(106, 242, 255, 0.08) 65%, transparent);
	box-shadow: inset 0 0 26px rgba(130, 248, 255, 0.95), 0 0 22px rgba(110, 244, 255, 0.72);
	animation: yeye-xinian-card-flash 0.56s ease-out forwards;
}`;
	document.head.appendChild(style);
}

function getTargetCenter(player) {
	const avatar = player?.node?.avatar;
	if (avatar && typeof avatar.getBoundingClientRect === "function") {
		const r = avatar.getBoundingClientRect();
		if (r.width > 0 && r.height > 0) {
			return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
		}
	}
	if (player && typeof player.getBoundingClientRect === "function") {
		const r = player.getBoundingClientRect();
		if (r.width > 0 && r.height > 0) {
			return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
		}
	}
	return null;
}

// 命中瞬间给目标武将牌的 avatar 节点（不触碰 .player 定位 transform）叠加受击震动与青白内框闪光
function triggerAvatarImpact(player) {
	const host = player?.node?.avatar;
	if (!host || !host.isConnected) return;
	host.classList.remove("yeye-xinian-hit-shake");
	void host.offsetWidth;
	host.classList.add("yeye-xinian-hit-shake");
	setTimeout(() => host.classList.remove("yeye-xinian-hit-shake"), 320);

	const flash = document.createElement("div");
	flash.className = "yeye-xinian-card-flash";
	host.appendChild(flash);
	setTimeout(() => flash.remove(), 620);
}

// =========================================================================
// 路径构造：全方向自适应「屏幕中央盘旋 → 极速俯冲 → 没入消散」
// =========================================================================
function buildDragonPath(W, H, tx, ty) {
	const cx = W * 0.5;
	const cy = H * 0.5;
	const unit = clamp(Math.min(W, H) / 760, 0.72, 1.32);
	const R = 162 * unit;
	const dx = tx - cx;
	const dy = ty - cy;
	const dist = Math.hypot(dx, dy) || 1;

	const isTopCenter = Math.abs(dx) < 95 && dy < -60;
	let dirSign;
	let pEntry, pStart, pRise, pArch, pCoil, pLunge;

	if (isTopCenter) {
		dirSign = 1;
		pEntry = { x: cx + R * 1.48, y: cy - R * 0.35 };
		pStart = { x: cx + R * 1.24, y: cy + R * 0.62 };
		pRise = { x: cx + R * 0.04, y: cy + R * 1.04 };
		pArch = { x: cx - R * 1.26, y: cy + R * 0.34 };
		pCoil = { x: cx - R * 0.94, y: cy - R * 0.58 };
		pLunge = {
			x: lerp(pCoil.x, tx, 0.48) - R * 0.14,
			y: lerp(pCoil.y, ty, 0.52),
		};
	} else {
		dirSign = dx < 0 ? -1 : 1;
		pEntry = { x: cx - dirSign * R * 0.25, y: cy + R * 1.28 };
		pStart = { x: cx - dirSign * R * 1.28, y: cy + R * 0.78 };
		pRise = { x: cx - dirSign * R * 1.48, y: cy - R * 0.28 };
		pArch = { x: cx - dirSign * R * 0.32, y: cy - R * 1.06 };
		const coilY = dy < -80 ? cy - R * 0.22 : cy - R * 0.14;
		pCoil = { x: cx + dirSign * R * 0.62, y: coilY };

		const vx = tx - pCoil.x;
		const vy = ty - pCoil.y;
		const vLen = Math.hypot(vx, vy) || 1;
		let nx = -vy / vLen;
		let ny = vx / vLen;
		if (ny > 0) {
			nx = -nx;
			ny = -ny;
		}
		const bow = clamp(vLen * 0.11, 14 * unit, 52 * unit);
		pLunge = {
			x: lerp(pCoil.x, tx, 0.52) + nx * bow * 0.5,
			y: lerp(pCoil.y, ty, 0.52) + ny * bow * 0.5,
		};
	}

	const pTarget = { x: tx, y: ty };
	const impUx = (tx - pLunge.x) / (Math.hypot(tx - pLunge.x, ty - pLunge.y) || 1);
	const impUy = (ty - pLunge.y) / (Math.hypot(tx - pLunge.x, ty - pLunge.y) || 1);
	const tailRun = 940 * unit;
	const pAfter1 = { x: tx + impUx * tailRun * 0.5, y: ty + impUy * tailRun * 0.5 };
	const pAfter2 = { x: tx + impUx * tailRun, y: ty + impUy * tailRun };

	const knots = [pEntry, pStart, pRise, pArch, pCoil, pLunge, pTarget, pAfter1, pAfter2];
	const raw = [];
	const subSteps = 38;
	for (let i = 0; i < knots.length - 1; i++) {
		const k0 = knots[Math.max(0, i - 1)];
		const k1 = knots[i];
		const k2 = knots[i + 1];
		const k3 = knots[Math.min(knots.length - 1, i + 2)];
		for (let j = 0; j < subSteps; j++) {
			if (i > 0 && j === 0) continue;
			const pt = catmullRom(k0, k1, k2, k3, j / subSteps);
			pt.segIdx = i + j / subSteps;
			raw.push(pt);
		}
	}
	raw.push({ ...pAfter2, segIdx: knots.length - 1 });

	let totalS = 0;
	const arc = [0];
	let startS = 0;
	let coilS = 0;
	let impactS = 0;
	for (let i = 1; i < raw.length; i++) {
		totalS += Math.hypot(raw[i].x - raw[i - 1].x, raw[i].y - raw[i - 1].y);
		arc.push(totalS);
		if (!startS && raw[i].segIdx >= 1) startS = totalS;
		if (!coilS && raw[i].segIdx >= 4) coilS = totalS;
		if (!impactS && raw[i].segIdx >= 6) impactS = totalS;
	}

	function sample(s) {
		const cs = clamp(s, 0, totalS);
		let lo = 0;
		let hi = arc.length - 1;
		while (lo + 1 < hi) {
			const mid = (lo + hi) >> 1;
			if (arc[mid] <= cs) lo = mid;
			else hi = mid;
		}
		const span = arc[hi] - arc[lo] || 1;
		const f = (cs - arc[lo]) / span;
		const x = lerp(raw[lo].x, raw[hi].x, f);
		const y = lerp(raw[lo].y, raw[hi].y, f);
		const iA = Math.max(0, lo - 2);
		const iB = Math.min(raw.length - 1, hi + 2);
		const angle = Math.atan2(raw[iB].y - raw[iA].y, raw[iB].x - raw[iA].x);
		return { x, y, angle };
	}

	return {
		cx,
		cy,
		tx,
		ty,
		unit,
		dist,
		dirSign,
		impactAngle: Math.atan2(impUy, impUx),
		startS,
		coilS,
		impactS,
		totalS,
		emergePoint: pStart,
		sample,
	};
}

function buildSceneData(path, seed) {
	const rng = makeRng(seed);
	const unit = path.unit;

	const portalStars = [];
	for (let i = 0; i < 42; i++) {
		const a = rng() * Math.PI * 2;
		const r = (48 + rng() * 195) * unit;
		portalStars.push({
			a,
			r,
			spin: (rng() - 0.5) * 0.45,
			drift: (12 + rng() * 26) * unit,
			size: (1.1 + rng() * 2.4) * unit,
			phase: rng() * Math.PI * 2,
			gold: rng() < 0.58,
		});
	}

	const impactSpears = [];
	for (let i = 0; i < 18; i++) {
		const baseA = (i / 18) * Math.PI * 2 + (rng() - 0.5) * 0.24;
		impactSpears.push({
			angle: baseA,
			len: (65 + rng() * 115) * unit,
			width: (1.6 + rng() * 3.8) * unit,
			delay: rng() * 45,
			gold: rng() < 0.35,
		});
	}

	const impactParticles = [];
	for (let i = 0; i < 56; i++) {
		const cone = rng() < 0.55;
		const a = cone ? path.impactAngle + (rng() - 0.5) * 1.45 : rng() * Math.PI * 2;
		const spd = (150 + rng() * 420) * unit;
		impactParticles.push({
			angle: a,
			spd,
			drag: 2.2 + rng() * 2.4,
			size: (1.5 + rng() * 3.8) * unit,
			life: 320 + rng() * 360,
			delay: rng() * 55,
			diamond: rng() < 0.42,
			gold: rng() < 0.44,
			driftY: -(18 + rng() * 44) * unit,
		});
	}

	const dissolveWisps = [];
	for (let i = 0; i < 34; i++) {
		dissolveWisps.push({
			frac: rng(),
			ox: (rng() - 0.5) * 34 * unit,
			oy: (rng() - 0.5) * 34 * unit,
			vx: (rng() - 0.5) * 65 * unit,
			vy: -(24 + rng() * 75) * unit,
			r: (2.2 + rng() * 5.8) * unit,
			gold: rng() < 0.48,
			phase: rng() * Math.PI * 2,
		});
	}

	const trailSparks = [];
	for (let i = 0; i < 38; i++) {
		trailSparks.push({
			uOffset: rng(),
			side: (rng() - 0.5) * 2,
			spread: (14 + rng() * 36) * unit,
			size: (1.0 + rng() * 2.2) * unit,
			gold: rng() < 0.5,
			phase: rng() * Math.PI * 2,
		});
	}

	return { portalStars, impactSpears, impactParticles, dissolveWisps, trailSparks };
}

// =========================================================================
// 绘制模块 A：屏幕中央天穹星轨阵
// =========================================================================
function drawCelestialPortal(ctx, path, scene, el) {
	const appear = smoothstep(0, 180, el);
	const fade = 1 - smoothstep(520, 980, el);
	const alpha = appear * fade;
	if (alpha <= 0.01) return;

	const { cx, cy, unit } = path;
	const scale = 0.72 + 0.28 * easeOutCubic(el / 360);
	const rot = el * 0.00055;

	ctx.save();
	ctx.translate(cx, cy);

	const bgR = 255 * unit * scale;
	const bgGrad = ctx.createRadialGradient(0, 0, 12 * unit, 0, 0, bgR);
	bgGrad.addColorStop(0, `rgba(${PAL.portalBg}, ${0.68 * alpha})`);
	bgGrad.addColorStop(0.55, `rgba(${PAL.portalBg}, ${0.36 * alpha})`);
	bgGrad.addColorStop(1, `rgba(${PAL.portalBg}, 0)`);
	ctx.fillStyle = bgGrad;
	ctx.beginPath();
	ctx.arc(0, 0, bgR, 0, Math.PI * 2);
	ctx.fill();

	ctx.globalCompositeOperation = "lighter";

	const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 145 * unit * scale);
	coreGrad.addColorStop(0, `rgba(${PAL.auraRgb}, ${0.26 * alpha})`);
	coreGrad.addColorStop(0.5, `rgba(${PAL.runeRgb}, ${0.09 * alpha})`);
	coreGrad.addColorStop(1, `rgba(${PAL.auraRgb}, 0)`);
	ctx.fillStyle = coreGrad;
	ctx.beginPath();
	ctx.arc(0, 0, 145 * unit * scale, 0, Math.PI * 2);
	ctx.fill();

	ctx.save();
	ctx.scale(scale, scale);

	ctx.save();
	ctx.rotate(rot);
	ctx.strokeStyle = `rgba(${PAL.runeRgb}, ${0.36 * alpha})`;
	ctx.lineWidth = 1.4 * unit;
	ctx.beginPath();
	ctx.arc(0, 0, 168 * unit, 0.15, Math.PI * 1.42);
	ctx.stroke();
	ctx.beginPath();
	ctx.arc(0, 0, 168 * unit, Math.PI * 1.6, Math.PI * 2.02);
	ctx.stroke();

	ctx.setLineDash([4 * unit, 9 * unit]);
	ctx.strokeStyle = `rgba(${PAL.starRgb}, ${0.42 * alpha})`;
	ctx.lineWidth = 1.2 * unit;
	ctx.beginPath();
	ctx.arc(0, 0, 142 * unit, 0, Math.PI * 2);
	ctx.stroke();
	ctx.setLineDash([]);

	ctx.strokeStyle = `rgba(${PAL.runeRgb}, ${0.52 * alpha})`;
	ctx.lineWidth = 1.5 * unit;
	for (let i = 0; i < 8; i++) {
		const a = (i / 8) * Math.PI * 2;
		ctx.save();
		ctx.rotate(a);
		ctx.beginPath();
		ctx.moveTo(148 * unit, -6 * unit);
		ctx.lineTo(156 * unit, -6 * unit);
		ctx.lineTo(156 * unit, 6 * unit);
		ctx.lineTo(164 * unit, 6 * unit);
		ctx.stroke();
		ctx.restore();
	}
	ctx.restore();

	ctx.save();
	ctx.rotate(-rot * 1.35 - 0.35);
	ctx.scale(1, 0.72);
	ctx.strokeStyle = `rgba(${PAL.starRgb}, ${0.32 * alpha})`;
	ctx.lineWidth = 1.15 * unit;
	ctx.beginPath();
	ctx.arc(0, 0, 118 * unit, 0, Math.PI * 2);
	ctx.stroke();
	ctx.restore();

	ctx.save();
	ctx.rotate(-0.22);
	const beamGrad = ctx.createLinearGradient(-210 * unit, 0, 210 * unit, 0);
	beamGrad.addColorStop(0, `rgba(${PAL.starRgb}, 0)`);
	beamGrad.addColorStop(0.5, `rgba(${PAL.starRgb}, ${0.42 * alpha})`);
	beamGrad.addColorStop(1, `rgba(${PAL.starRgb}, 0)`);
	ctx.strokeStyle = beamGrad;
	ctx.lineWidth = 1.3 * unit;
	ctx.beginPath();
	ctx.moveTo(-210 * unit, 0);
	ctx.lineTo(210 * unit, 0);
	ctx.stroke();
	ctx.restore();

	ctx.restore();

	for (const st of scene.portalStars) {
		const a = st.a + rot * st.spin * 6;
		const rr = (st.r + st.drift * (el / 900)) * scale;
		const sx = Math.cos(a) * rr;
		const sy = Math.sin(a) * rr * 0.86;
		const twinkle = 0.45 + 0.55 * Math.sin(el * 0.012 + st.phase);
		ctx.fillStyle = st.gold
			? `rgba(${PAL.starRgb}, ${alpha * twinkle * 0.92})`
			: `rgba(${PAL.runeRgb}, ${alpha * twinkle * 0.82})`;
		ctx.beginPath();
		ctx.arc(sx, sy, st.size, 0, Math.PI * 2);
		ctx.fill();
	}

	const riftAlpha = smoothstep(0, 90, el) * (1 - smoothstep(320, 560, el));
	if (riftAlpha > 0.01) {
		const rx = path.emergePoint.x - cx;
		const ry = path.emergePoint.y - cy;
		const rGrad = ctx.createRadialGradient(rx, ry, 0, rx, ry, 72 * unit);
		rGrad.addColorStop(0, `rgba(255, 255, 255, ${0.75 * riftAlpha})`);
		rGrad.addColorStop(0.35, `rgba(${PAL.runeRgb}, ${0.42 * riftAlpha})`);
		rGrad.addColorStop(1, `rgba(${PAL.runeRgb}, 0)`);
		ctx.fillStyle = rGrad;
		ctx.beginPath();
		ctx.arc(rx, ry, 72 * unit, 0, Math.PI * 2);
		ctx.fill();
	}

	ctx.restore();
}

// =========================================================================
// 绘制模块 B：岁主「角」龙头与树枝状香槟金双角
// =========================================================================
function drawAntler(ctx, ox, oy, sc, rot, cDark, cMid, cLight, alpha) {
	ctx.save();
	ctx.translate(ox, oy);
	ctx.rotate(rot);
	ctx.scale(sc, sc);
	ctx.globalAlpha *= alpha;

	const g = ctx.createLinearGradient(2, 0, -82, -46);
	g.addColorStop(0, cDark);
	g.addColorStop(0.42, cMid);
	g.addColorStop(1, cLight);

	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.moveTo(3, 1.5);
	ctx.bezierCurveTo(-8, -12, -20, -20, -32, -23);
	ctx.quadraticCurveTo(-30, -37, -23, -47);
	ctx.quadraticCurveTo(-32, -37, -36, -24);
	ctx.bezierCurveTo(-53, -29, -68, -38, -82, -44);
	ctx.bezierCurveTo(-69, -33, -57, -25, -46, -21);
	ctx.quadraticCurveTo(-58, -25, -67, -24);
	ctx.quadraticCurveTo(-55, -19, -43, -17);
	ctx.lineTo(-57, -11);
	ctx.lineTo(-37, -14);
	ctx.bezierCurveTo(-24, -11, -12, -6, -3, 2.5);
	ctx.closePath();
	ctx.fill();

	ctx.strokeStyle = cLight;
	ctx.lineWidth = 1.25;
	ctx.beginPath();
	ctx.moveTo(2, 0.5);
	ctx.bezierCurveTo(-8, -12, -20, -20, -32, -23);
	ctx.bezierCurveTo(-52, -28.5, -67, -37.5, -81, -43.5);
	ctx.stroke();

	ctx.strokeStyle = "rgba(65, 58, 42, 0.48)";
	ctx.lineWidth = 0.85;
	for (let k = 1; k <= 5; k++) {
		const t = k * 0.14;
		const rx = -t * 66;
		const ry = -t * 34;
		ctx.beginPath();
		ctx.moveTo(rx + 1.5, ry - 3.2);
		ctx.lineTo(rx - 2.5, ry + 2.4);
		ctx.stroke();
	}
	ctx.restore();
}

function drawDragonHead(ctx, headPt, flipY, unit, el, chargeGlow, alpha) {
	if (alpha <= 0.01) return;
	ctx.save();
	ctx.translate(headPt.x, headPt.y);
	ctx.rotate(headPt.angle);
	ctx.scale(unit, unit * flipY);
	ctx.globalAlpha = alpha;

	const wave = el * 0.014;

	// 1. 后侧香槟金龙角
	drawAntler(ctx, -10, -10, 0.94, -0.26, PAL.goldDark, PAL.goldMid, PAL.goldLight, 0.72);

	// 2. 燃焰状雪白冠鬃
	ctx.save();
	const crownPlumes = [
		{ x0: -2, y0: -13, len: 92, w: 6.5, bend: -42, amp: 5.5, ph: 0.1, op: 0.95 },
		{ x0: -5, y0: -11, len: 112, w: 7.4, bend: -30, amp: 6.2, ph: 0.7, op: 0.98 },
		{ x0: -6, y0: -8, len: 108, w: 6.6, bend: -16, amp: 5.8, ph: 1.3, op: 0.96 },
		{ x0: -6, y0: -4, len: 96, w: 5.6, bend: -4, amp: 5.0, ph: 1.9, op: 0.92 },
		{ x0: -5, y0: 1, len: 82, w: 4.6, bend: 8, amp: 4.4, ph: 2.5, op: 0.86 },
		{ x0: -4, y0: 5, len: 64, w: 3.6, bend: 16, amp: 3.6, ph: 3.1, op: 0.78 },
	];
	for (const s of crownPlumes) {
		const dy = Math.sin(wave + s.ph) * s.amp;
		const g = ctx.createLinearGradient(s.x0, s.y0, s.x0 - s.len, s.y0 + s.bend + dy);
		g.addColorStop(0, PAL.maneCore);
		g.addColorStop(0.55, PAL.maneMid);
		g.addColorStop(1, `rgba(${PAL.maneTint}, 0)`);
		ctx.globalAlpha = alpha * s.op;
		ctx.fillStyle = g;
		ctx.beginPath();
		ctx.moveTo(s.x0, s.y0 - s.w * 0.44);
		ctx.bezierCurveTo(
			s.x0 - s.len * 0.34,
			s.y0 + s.bend * 0.25 - s.w * 0.45 + dy * 0.3,
			s.x0 - s.len * 0.72,
			s.y0 + s.bend * 0.78 - s.w * 0.16 + dy * 0.82,
			s.x0 - s.len,
			s.y0 + s.bend + dy
		);
		ctx.bezierCurveTo(
			s.x0 - s.len * 0.68,
			s.y0 + s.bend * 0.82 + s.w * 0.22 + dy * 0.82,
			s.x0 - s.len * 0.32,
			s.y0 + s.bend * 0.36 + s.w * 0.46 + dy * 0.3,
			s.x0,
			s.y0 + s.w * 0.46
		);
		ctx.closePath();
		ctx.fill();
	}
	ctx.restore();
	ctx.globalAlpha = alpha;

	// 3. 湛青发光下颌与张口灵息
	const jawOpen = 0.08 + 0.14 * chargeGlow;
	ctx.save();
	ctx.rotate(jawOpen);
	const breathK = 0.35 + 0.65 * chargeGlow;
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	const mawG = ctx.createRadialGradient(29, -1, 0, 29, -1, 14 + 14 * breathK);
	mawG.addColorStop(0, `rgba(220, 255, 255, ${0.88 * breathK})`);
	mawG.addColorStop(0.45, `rgba(${PAL.runeRgb}, ${0.65 * breathK})`);
	mawG.addColorStop(1, `rgba(${PAL.runeRgb}, 0)`);
	ctx.fillStyle = mawG;
	ctx.beginPath();
	ctx.arc(29, -1, 14 + 14 * breathK, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();

	const jawGrad = ctx.createLinearGradient(-10, 9, 41, 2);
	jawGrad.addColorStop(0, PAL.bodyDark);
	jawGrad.addColorStop(0.65, PAL.bodyMid);
	jawGrad.addColorStop(1, "#3eb8cc");
	ctx.fillStyle = jawGrad;
	ctx.beginPath();
	ctx.moveTo(-12, 4);
	ctx.lineTo(32, 4.2);
	ctx.lineTo(41, 1.4);
	ctx.lineTo(34, 8.2);
	ctx.lineTo(14, 10.2);
	ctx.lineTo(-10, 9.2);
	ctx.closePath();
	ctx.fill();

	ctx.fillStyle = "#eefcff";
	ctx.beginPath();
	ctx.moveTo(27, 4.2);
	ctx.lineTo(30, 0.5);
	ctx.lineTo(32, 4.0);
	ctx.closePath();
	ctx.fill();
	ctx.restore();

	// 4. 玄黑精悍龙首
	const skullGrad = ctx.createLinearGradient(-20, -16, 48, 6);
	skullGrad.addColorStop(0, "#0e171d");
	skullGrad.addColorStop(0.45, PAL.bodyMid);
	skullGrad.addColorStop(0.84, PAL.bodyLight);
	skullGrad.addColorStop(1, "#bde2ec");
	ctx.fillStyle = skullGrad;
	ctx.beginPath();
	ctx.moveTo(-24, -4);
	ctx.lineTo(-18, -14.5);
	ctx.lineTo(-8, -11);
	ctx.lineTo(5, -14.5);
	ctx.lineTo(19, -8.5);
	ctx.lineTo(41, -7.2);
	ctx.lineTo(50, -12.5);
	ctx.lineTo(47, -2.2);
	ctx.lineTo(38, 2.4);
	ctx.lineTo(16, 2.8);
	ctx.lineTo(0, 7.2);
	ctx.lineTo(-16, 6.2);
	ctx.closePath();
	ctx.fill();

	ctx.fillStyle = "rgba(7, 15, 20, 0.6)";
	ctx.beginPath();
	ctx.moveTo(-16, 0.5);
	ctx.lineTo(14, -1);
	ctx.lineTo(38, 1.4);
	ctx.lineTo(16, 3.2);
	ctx.lineTo(0, 7.2);
	ctx.lineTo(-16, 6.2);
	ctx.closePath();
	ctx.fill();

	ctx.fillStyle = "#f4ffff";
	ctx.beginPath();
	ctx.moveTo(32, 2);
	ctx.lineTo(34.2, 7.2);
	ctx.lineTo(36.2, 1.8);
	ctx.moveTo(22, 2.3);
	ctx.lineTo(23.5, 5.5);
	ctx.lineTo(25, 2.2);
	ctx.closePath();
	ctx.fill();

	ctx.strokeStyle = `rgba(${PAL.rimRgb}, 0.9)`;
	ctx.lineWidth = 1.35;
	ctx.beginPath();
	ctx.moveTo(-8, -10.8);
	ctx.lineTo(5, -14.2);
	ctx.lineTo(19, -8.3);
	ctx.lineTo(41, -7);
	ctx.lineTo(49.2, -12);
	ctx.stroke();

	ctx.strokeStyle = PAL.goldLight;
	ctx.lineWidth = 1.4;
	ctx.beginPath();
	ctx.moveTo(-18, -14);
	ctx.lineTo(-9, -10.8);
	ctx.stroke();

	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	ctx.strokeStyle = `rgba(${PAL.runeRgb}, 0.85)`;
	ctx.lineWidth = 1.0;
	ctx.beginPath();
	ctx.moveTo(-12, -1.8);
	ctx.lineTo(-1, -3.5);
	ctx.lineTo(6, 0.4);
	ctx.lineTo(18, -0.5);
	ctx.stroke();
	ctx.restore();

	// 5. 鎏金龙瞳与星芒
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	const eyeG = ctx.createRadialGradient(11, -7.2, 0, 11, -7.2, 9.5);
	eyeG.addColorStop(0, PAL.eyeColor);
	eyeG.addColorStop(0.45, `rgba(${PAL.starRgb}, 0.55)`);
	eyeG.addColorStop(1, "rgba(255,255,255,0)");
	ctx.fillStyle = eyeG;
	ctx.beginPath();
	ctx.arc(11, -7.2, 9.5, 0, Math.PI * 2);
	ctx.fill();

	ctx.fillStyle = "#fff9e2";
	ctx.beginPath();
	ctx.moveTo(5.5, -7.8);
	ctx.lineTo(13, -9.2);
	ctx.lineTo(16.5, -6.2);
	ctx.lineTo(9.5, -5.8);
	ctx.closePath();
	ctx.fill();

	ctx.strokeStyle = `rgba(${PAL.starRgb}, 0.92)`;
	ctx.lineWidth = 1.0;
	ctx.beginPath();
	ctx.moveTo(2, -7.4);
	ctx.lineTo(21, -7.4);
	ctx.moveTo(11.5, -12.5);
	ctx.lineTo(11.5, -2.5);
	ctx.stroke();
	ctx.restore();

	// 6. 前侧主香槟金龙角
	drawAntler(ctx, -3, -10.5, 1.18, -0.04, PAL.goldDark, PAL.goldMid, PAL.goldLight, 1.0);

	// 7. 双道极细雪白长须
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	for (let w = 0; w < 2; w++) {
		const startX = w === 0 ? 39 : 32;
		const startY = w === 0 ? -3.2 : 0.8;
		const len = w === 0 ? 152 : 114;
		const sign = w === 0 ? -1 : 1;
		ctx.beginPath();
		ctx.moveTo(startX, startY);
		const steps = 22;
		for (let k = 1; k <= steps; k++) {
			const f = k / steps;
			const wx = startX - f * len;
			const wy = startY + sign * (10 * f + 14 * f * f) + Math.sin(wave * 1.45 - f * 6.2 + w * 1.8) * (9 * f);
			ctx.lineTo(wx, wy);
		}
		const wg = ctx.createLinearGradient(startX, startY, startX - len, startY);
		wg.addColorStop(0, "rgba(255, 255, 255, 0.96)");
		wg.addColorStop(0.55, "rgba(218, 248, 255, 0.72)");
		wg.addColorStop(1, "rgba(120, 238, 255, 0)");
		ctx.strokeStyle = wg;
		ctx.lineWidth = w === 0 ? 1.75 : 1.25;
		ctx.lineCap = "round";
		ctx.stroke();
	}
	ctx.restore();

	ctx.restore();
}

// =========================================================================
// 辅助绘制：胸肩极细古金流线勾纹 + 整条连续平滑飘逸光丝带
// =========================================================================
function drawGoldenFiligreeAndRibbons(ctx, spine, N, unit, el) {
	const iStart = Math.round(N * 0.14);
	const iEnd = Math.round(N * 0.29);
	const sMid = spine[Math.round(N * 0.2)];
	if (!sMid || sMid.alpha <= 0.03) return;

	const waveTime = el * 0.013;

	ctx.save();
	for (let rIdx = 0; rIdx < 2; rIdx++) {
		const startF = rIdx === 0 ? 0.16 : 0.21;
		const spanF = rIdx === 0 ? 0.24 : 0.2;
		const side = rIdx === 0 ? -1 : 1;
		const steps = 36;
		const centerPts = [];

		for (let k = 0; k <= steps; k++) {
			const u = k / steps;
			const exactIdx = clamp((startF + u * spanF) * N, 0, N);
			const i0 = Math.floor(exactIdx);
			const i1 = Math.min(N, i0 + 1);
			const f = exactIdx - i0;
			const s0 = spine[i0];
			const s1 = spine[i1];

			const sx = lerp(s0.x, s1.x, f);
			const sy = lerp(s0.y, s1.y, f);
			const dx = lerp(s0.dorsalX, s1.dorsalX, f);
			const dy = lerp(s0.dorsalY, s1.dorsalY, f);
			const r = lerp(s0.r, s1.r, f);
			const al = lerp(s0.alpha, s1.alpha, f);

			const lift = Math.pow(Math.sin(u * Math.PI * 0.85), 1.15) * (18 + rIdx * 6) * unit;
			const ripple = Math.sin(waveTime * 1.35 - u * 6.4 + rIdx * 2.1) * (8.5 * unit) * smoothstep(0, 0.35, u);
			const off = side * (r * 0.86 + lift) + ripple;

			centerPts.push({
				x: sx + dx * off,
				y: sy + dy * off,
				nx: dx,
				ny: dy,
				w: 1.95 * (1 - u * 0.82) * unit,
				a: al,
			});
		}

		const headP = centerPts[0];
		const tailP = centerPts[steps];
		const baseAlpha = Math.min(headP.a, spine[Math.min(N, Math.round(startF * N))].alpha);
		if (baseAlpha <= 0.03) continue;

		const grad = ctx.createLinearGradient(headP.x, headP.y, tailP.x, tailP.y);
		grad.addColorStop(0, `rgba(255, 246, 218, ${0.88 * baseAlpha})`);
		grad.addColorStop(0.35, `rgba(218, 198, 148, ${0.78 * baseAlpha})`);
		grad.addColorStop(0.75, `rgba(146, 232, 246, ${0.42 * baseAlpha})`);
		grad.addColorStop(1, "rgba(146, 232, 246, 0)");

		ctx.fillStyle = grad;
		ctx.beginPath();
		ctx.moveTo(centerPts[0].x + centerPts[0].nx * centerPts[0].w, centerPts[0].y + centerPts[0].ny * centerPts[0].w);
		for (let k = 1; k < steps; k++) {
			const p = centerPts[k];
			const q = centerPts[k + 1];
			const mx = (p.x + q.x) * 0.5 + (p.nx * p.w + q.nx * q.w) * 0.5;
			const my = (p.y + q.y) * 0.5 + (p.ny * p.w + q.ny * q.w) * 0.5;
			ctx.quadraticCurveTo(p.x + p.nx * p.w, p.y + p.ny * p.w, mx, my);
		}
		ctx.lineTo(tailP.x, tailP.y);
		for (let k = steps - 1; k >= 1; k--) {
			const p = centerPts[k];
			const q = centerPts[k - 1];
			const mx = (p.x + q.x) * 0.5 - (p.nx * p.w + q.nx * q.w) * 0.5;
			const my = (p.y + q.y) * 0.5 - (p.ny * p.w + q.ny * q.w) * 0.5;
			ctx.quadraticCurveTo(p.x - p.nx * p.w, p.y - p.ny * p.w, mx, my);
		}
		ctx.closePath();
		ctx.fill();

		ctx.save();
		ctx.globalCompositeOperation = "lighter";
		const coreGrad = ctx.createLinearGradient(headP.x, headP.y, tailP.x, tailP.y);
		coreGrad.addColorStop(0, `rgba(255, 252, 236, ${0.72 * baseAlpha})`);
		coreGrad.addColorStop(0.55, `rgba(176, 246, 255, ${0.38 * baseAlpha})`);
		coreGrad.addColorStop(1, "rgba(176, 246, 255, 0)");
		ctx.strokeStyle = coreGrad;
		ctx.lineWidth = 0.85 * unit;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(centerPts[0].x, centerPts[0].y);
		for (let k = 1; k < steps; k++) {
			const p = centerPts[k];
			const q = centerPts[k + 1];
			ctx.quadraticCurveTo(p.x, p.y, (p.x + q.x) * 0.5, (p.y + q.y) * 0.5);
		}
		ctx.lineTo(tailP.x, tailP.y);
		ctx.stroke();
		ctx.restore();
	}
	ctx.restore();

	ctx.save();
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	const topLine = [];
	const botLine = [];
	for (let i = iStart; i <= iEnd; i++) {
		const s = spine[i];
		const u = (i - iStart) / Math.max(1, iEnd - iStart);
		const env = Math.sin(u * Math.PI);
		topLine.push({
			x: s.x + s.dorsalX * (s.r * (-0.35 + 0.62 * env)),
			y: s.y + s.dorsalY * (s.r * (-0.35 + 0.62 * env)),
			a: s.alpha * env,
		});
		botLine.push({
			x: s.x - s.dorsalX * (s.r * (0.38 + 0.42 * env)),
			y: s.y - s.dorsalY * (s.r * (0.38 + 0.42 * env)),
			a: s.alpha * env,
		});
	}

	const drawSmoothGoldStroke = (pts, lw, alphaScale) => {
		if (pts.length < 3) return;
		const peakA = Math.max(...pts.map((p) => p.a));
		if (peakA <= 0.03) return;
		const g = ctx.createLinearGradient(pts[0].x, pts[0].y, pts[pts.length - 1].x, pts[pts.length - 1].y);
		g.addColorStop(0, "rgba(235, 214, 162, 0)");
		g.addColorStop(0.25, `rgba(246, 230, 186, ${alphaScale * peakA})`);
		g.addColorStop(0.75, `rgba(218, 196, 146, ${alphaScale * peakA})`);
		g.addColorStop(1, "rgba(218, 196, 146, 0)");
		ctx.strokeStyle = g;
		ctx.lineWidth = lw;
		ctx.beginPath();
		ctx.moveTo(pts[0].x, pts[0].y);
		for (let k = 1; k < pts.length - 1; k++) {
			ctx.quadraticCurveTo(pts[k].x, pts[k].y, (pts[k].x + pts[k + 1].x) * 0.5, (pts[k].y + pts[k + 1].y) * 0.5);
		}
		ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
		ctx.stroke();
	};

	drawSmoothGoldStroke(topLine, 1.35 * unit, 0.9);
	drawSmoothGoldStroke(botLine, 1.15 * unit, 0.78);
	ctx.restore();
}

// =========================================================================
// 绘制模块 C：修长东方神龙龙躯
// =========================================================================
function drawDragonBody(ctx, path, scene, el) {
	const { unit, dirSign } = path;
	const flipY = dirSign >= 0 ? 1 : -1;
	const dragonLen = 735 * unit;

	let headS = 0;
	let lungeSpeedFactor = 0;
	if (el <= T_COIL_END) {
		const u = el / T_COIL_END;
		headS = lerp(path.startS + 32 * unit, path.coilS, easeInOutQuad(u));
	} else if (el <= T_IMPACT) {
		const u = (el - T_COIL_END) / (T_IMPACT - T_COIL_END);
		headS = lerp(path.coilS, path.impactS, easeInCubic(u));
		lungeSpeedFactor = smoothstep(0.08, 0.95, u);
	} else {
		const u = clamp((el - T_IMPACT) / (DURATION - T_IMPACT), 0, 1);
		headS = path.impactS + easeOutCubic(u) * (dragonLen * 1.14);
		lungeSpeedFactor = Math.max(0, 1 - u * 2.2);
	}

	const N = 92;
	const spine = [];
	const waveTime = el * 0.011;
	const maxRadius = 13.8 * unit;

	for (let i = 0; i <= N; i++) {
		const frac = i / N;
		const rawS = headS - frac * dragonLen;
		const pt = path.sample(rawS);

		const nearStart = smoothstep(path.startS - 20 * unit, path.startS + 100 * unit, rawS);
		const nearImpact = 1 - smoothstep(path.impactS - 95 * unit, path.impactS + 8 * unit, rawS);
		const swayAmp = 8.8 * unit * Math.sin(frac * Math.PI) * nearStart * (0.2 + 0.8 * nearImpact);
		const sway = Math.sin(frac * 13.5 - waveTime) * swayAmp;

		const nx = -Math.sin(pt.angle);
		const ny = Math.cos(pt.angle);
		const dorsalSign = -flipY;

		let rNorm;
		if (frac < 0.09) rNorm = lerp(0.54, 0.84, frac / 0.09);
		else if (frac < 0.24) rNorm = lerp(0.84, 1.0, (frac - 0.09) / 0.15);
		else if (frac < 0.56) rNorm = lerp(1.0, 0.72, (frac - 0.24) / 0.32);
		else if (frac < 0.88) rNorm = lerp(0.72, 0.22, (frac - 0.56) / 0.32);
		else rNorm = lerp(0.22, 0.03, (frac - 0.88) / 0.12);

		const emergeMask = smoothstep(path.startS - 28 * unit, path.startS + 68 * unit, rawS);
		const enterImpactFade = 1 - smoothstep(path.impactS - 14 * unit, path.impactS + 52 * unit, rawS);
		const endFade = 1 - smoothstep(DURATION - 220, DURATION, el);
		const segAlpha = emergeMask * enterImpactFade * endFade;

		spine.push({
			x: pt.x + nx * sway,
			y: pt.y + ny * sway,
			angle: pt.angle,
			nx,
			ny,
			dorsalX: nx * dorsalSign,
			dorsalY: ny * dorsalSign,
			r: maxRadius * rNorm,
			frac,
			rawS,
			alpha: segAlpha,
		});
	}

	if (!spine.some((s) => s.alpha > 0.015)) return;

	// Pass 1：克制贴体青碧微晕
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	ctx.lineCap = "round";
	for (let i = 0; i < N; i++) {
		const a = spine[i];
		const b = spine[i + 1];
		const al = Math.min(a.alpha, b.alpha);
		if (al <= 0.02) continue;
		ctx.strokeStyle = `rgba(${PAL.auraRgb}, ${0.09 * al})`;
		ctx.lineWidth = (a.r + b.r) * 1.24;
		ctx.beginPath();
		ctx.moveTo(a.x, a.y);
		ctx.lineTo(b.x, b.y);
		ctx.stroke();
	}
	ctx.restore();

	// Pass 2：高速冲刺速度线
	if (lungeSpeedFactor > 0.05) {
		ctx.save();
		ctx.globalCompositeOperation = "lighter";
		for (const sp of scene.trailSparks) {
			const idx = Math.min(N - 1, Math.floor(sp.uOffset * (N - 2)));
			const seg = spine[idx];
			if (seg.alpha <= 0.05) continue;
			const off = sp.side * (seg.r + sp.spread * 0.45);
			const px = seg.x + seg.nx * off;
			const py = seg.y + seg.ny * off;
			const streakLen = (26 + 48 * lungeSpeedFactor) * unit;
			const tx2 = px - Math.cos(seg.angle) * streakLen;
			const ty2 = py - Math.sin(seg.angle) * streakLen;
			const tw = 0.5 + 0.5 * Math.sin(el * 0.02 + sp.phase);
			const g = ctx.createLinearGradient(px, py, tx2, ty2);
			const col = sp.gold ? PAL.starRgb : PAL.runeRgb;
			g.addColorStop(0, `rgba(${col}, ${0.72 * seg.alpha * lungeSpeedFactor * tw})`);
			g.addColorStop(1, `rgba(${col}, 0)`);
			ctx.strokeStyle = g;
			ctx.lineWidth = sp.size * 0.85;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(px, py);
			ctx.lineTo(tx2, ty2);
			ctx.stroke();
		}
		ctx.restore();
	}

	// Pass 3：古玉青铜背脊饰片
	for (let i = 7; i < N - 14; i += 7) {
		const s0 = spine[i];
		const s1 = spine[Math.min(N, i + 2)];
		const al = Math.min(s0.alpha, s1.alpha);
		if (al <= 0.03) continue;
		const finH = (8.5 + 4.2 * (1 - s0.frac)) * unit;
		const bx0 = s0.x + s0.dorsalX * (s0.r * 0.9);
		const by0 = s0.y + s0.dorsalY * (s0.r * 0.9);
		const bx1 = s1.x + s1.dorsalX * (s1.r * 0.9);
		const by1 = s1.y + s1.dorsalY * (s1.r * 0.9);
		const tx = Math.cos(s0.angle);
		const ty = Math.sin(s0.angle);
		const midX = (bx0 + bx1) * 0.5;
		const midY = (by0 + by1) * 0.5;
		const topFrontX = midX + s0.dorsalX * finH + tx * (5.2 * unit);
		const topFrontY = midY + s0.dorsalY * finH + ty * (5.2 * unit);
		const topBackX = midX + s0.dorsalX * (finH * 0.92) - tx * (9.5 * unit);
		const topBackY = midY + s0.dorsalY * (finH * 0.92) - ty * (9.5 * unit);

		ctx.save();
		ctx.globalAlpha = al * 0.92;
		ctx.fillStyle = PAL.crestFill;
		ctx.beginPath();
		ctx.moveTo(bx0, by0);
		ctx.lineTo(midX + s0.dorsalX * (finH * 0.55) + tx * (1.8 * unit), midY + s0.dorsalY * (finH * 0.55) + ty * (1.8 * unit));
		ctx.lineTo(topFrontX, topFrontY);
		ctx.lineTo(topBackX, topBackY);
		ctx.lineTo(bx1, by1);
		ctx.closePath();
		ctx.fill();

		ctx.strokeStyle = PAL.crestEdge;
		ctx.lineWidth = 1.0 * unit;
		ctx.beginPath();
		ctx.moveTo(topFrontX, topFrontY);
		ctx.lineTo(topBackX, topBackY);
		ctx.stroke();
		ctx.restore();
	}

	// Pass 4：修长墨青龙躯 + 无缝渐变象牙白龙腹
	for (let i = N - 1; i >= 0; i--) {
		const a = spine[i];
		const b = spine[i + 1];
		const al = Math.min(a.alpha, b.alpha);
		if (al <= 0.02) continue;

		const aTopX = a.x + a.dorsalX * a.r;
		const aTopY = a.y + a.dorsalY * a.r;
		const aBotX = a.x - a.dorsalX * a.r;
		const aBotY = a.y - a.dorsalY * a.r;
		const bTopX = b.x + b.dorsalX * b.r;
		const bTopY = b.y + b.dorsalY * b.r;
		const bBotX = b.x - b.dorsalX * b.r;
		const bBotY = b.y - b.dorsalY * b.r;

		ctx.save();
		ctx.globalAlpha = al;

		const midTopX = (aTopX + bTopX) * 0.5;
		const midTopY = (aTopY + bTopY) * 0.5;
		const midBotX = (aBotX + bBotX) * 0.5;
		const midBotY = (aBotY + bBotY) * 0.5;
		const segGrad = ctx.createLinearGradient(midTopX, midTopY, midBotX, midBotY);

		const bellyMix = smoothstep(0.14, 0.34, a.frac);
		segGrad.addColorStop(0, PAL.bodyLight);
		segGrad.addColorStop(0.24, PAL.bodyMid);
		segGrad.addColorStop(0.58, PAL.bodyDark);
		segGrad.addColorStop(0.76, lerpRgb([42, 70, 82], [199, 220, 224], bellyMix));
		segGrad.addColorStop(1, lerpRgb([96, 138, 152], [238, 246, 247], bellyMix));
		ctx.fillStyle = segGrad;

		ctx.beginPath();
		ctx.moveTo(aTopX, aTopY);
		ctx.lineTo(bTopX, bTopY);
		ctx.lineTo(bBotX, bBotY);
		ctx.lineTo(aBotX, aBotY);
		ctx.closePath();
		ctx.fill();

		if (a.r > 3.2 * unit) {
			const v0x = a.x - a.dorsalX * (a.r * 0.52);
			const v0y = a.y - a.dorsalY * (a.r * 0.52);
			const v1x = a.x - a.dorsalX * (a.r * 0.98);
			const v1y = a.y - a.dorsalY * (a.r * 0.98);
			ctx.strokeStyle = `rgba(${Math.round(lerp(12, 116, bellyMix))}, ${Math.round(lerp(24, 102, bellyMix))}, ${Math.round(lerp(30, 72, bellyMix))}, ${lerp(0.56, 0.36, bellyMix) * al})`;
			ctx.lineWidth = 0.9 * unit;
			ctx.beginPath();
			ctx.moveTo(v0x, v0y);
			ctx.lineTo(v1x, v1y);
			ctx.stroke();
		}

		if (bellyMix > 0.05 && a.r > 3.4 * unit) {
			const gAx = a.x - a.dorsalX * (a.r * 0.44);
			const gAy = a.y - a.dorsalY * (a.r * 0.44);
			const gBx = b.x - b.dorsalX * (b.r * 0.44);
			const gBy = b.y - b.dorsalY * (b.r * 0.44);
			ctx.strokeStyle = `rgba(${PAL.goldRgb}, ${0.82 * bellyMix * al})`;
			ctx.lineWidth = 1.0 * unit;
			ctx.beginPath();
			ctx.moveTo(gAx, gAy);
			ctx.lineTo(gBx, gBy);
			ctx.stroke();
		}

		if (i % 2 === 0 && a.r > 4.0 * unit) {
			const tx = Math.cos(a.angle);
			const ty = Math.sin(a.angle);
			ctx.strokeStyle = `rgba(${PAL.rimRgb}, ${0.18 * al})`;
			ctx.lineWidth = 0.85 * unit;
			ctx.beginPath();
			ctx.moveTo(a.x + a.dorsalX * a.r * 0.8 - tx * a.r * 0.35, a.y + a.dorsalY * a.r * 0.8 - ty * a.r * 0.35);
			ctx.quadraticCurveTo(a.x + tx * a.r * 0.28, a.y + ty * a.r * 0.28, a.x - a.dorsalX * a.r * 0.42 - tx * a.r * 0.3, a.y - a.dorsalY * a.r * 0.42 - ty * a.r * 0.3);
			ctx.stroke();
		}

		ctx.strokeStyle = `rgba(${PAL.rimRgb}, ${0.78 * al})`;
		ctx.lineWidth = Math.max(0.85, 1.55 * unit * (1 - a.frac * 0.55));
		ctx.beginPath();
		ctx.moveTo(aTopX, aTopY);
		ctx.lineTo(bTopX, bTopY);
		ctx.stroke();

		ctx.restore();
	}

	// Pass 5：精细青碧星轨古纹与颈部同心云纹
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	const laneOffsets = [0.28, -0.06];
	for (let l = 0; l < laneOffsets.length; l++) {
		const lane = laneOffsets[l];
		for (let i = 2; i < N - 6; i++) {
			const a = spine[i];
			const b = spine[i + 1];
			const al = Math.min(a.alpha, b.alpha);
			if (al <= 0.03) continue;
			const pulse = 0.62 + 0.38 * Math.sin(a.frac * 15 - el * 0.015 + l * 1.5);
			const waveOffA = lane + Math.sin(a.frac * 18 + l) * 0.06;
			const waveOffB = lane + Math.sin(b.frac * 18 + l) * 0.06;
			const ax = a.x + a.dorsalX * (waveOffA * a.r);
			const ay = a.y + a.dorsalY * (waveOffA * a.r);
			const bx = b.x + b.dorsalX * (waveOffB * b.r);
			const by = b.y + b.dorsalY * (waveOffB * b.r);

			ctx.strokeStyle = `rgba(${PAL.runeRgb}, ${(l === 0 ? 0.5 : 0.3) * al * pulse})`;
			ctx.lineWidth = Math.max(0.7, (l === 0 ? 1.8 : 1.1) * unit * (1 - a.frac * 0.5));
			ctx.beginPath();
			ctx.moveTo(ax, ay);
			ctx.lineTo(bx, by);
			ctx.stroke();
		}
	}
	for (let i = 24; i < N - 14; i += 8) {
		const s0 = spine[i];
		const s1 = spine[i + 2];
		const al = Math.min(s0.alpha, s1.alpha);
		if (al <= 0.04 || s0.r < 4.5 * unit) continue;
		const pulse = 0.65 + 0.35 * Math.sin(s0.frac * 11 - el * 0.016);
		const p0x = s0.x + s0.dorsalX * (0.38 * s0.r);
		const p0y = s0.y + s0.dorsalY * (0.38 * s0.r);
		const p1x = s0.x + s0.dorsalX * (0.04 * s0.r);
		const p1y = s0.y + s0.dorsalY * (0.04 * s0.r);
		const p2x = s1.x + s1.dorsalX * (0.04 * s1.r);
		const p2y = s1.y + s1.dorsalY * (0.04 * s1.r);
		ctx.strokeStyle = `rgba(${PAL.runeRgb}, ${0.78 * al * pulse})`;
		ctx.lineWidth = 1.05 * unit;
		ctx.beginPath();
		ctx.moveTo(p0x, p0y);
		ctx.lineTo(p1x, p1y);
		ctx.lineTo(p2x, p2y);
		ctx.stroke();
	}
	ctx.restore();

	// Pass 5.5：极细古金流线勾纹 + 整条连续平滑流光丝带
	drawGoldenFiligreeAndRibbons(ctx, spine, N, unit, el);

	// Pass 6：轻盈丝绸雪白长鬃与尾羽扇
	for (let i = 1; i < N - 1; i += 2) {
		const s = spine[i];
		if (s.alpha <= 0.03) continue;
		const isNeck = s.frac < 0.24;
		const isTail = s.frac > 0.58;
		if (!isNeck && !isTail && i % 6 !== 0) continue;

		const tuftLen = (isTail ? lerp(50, 122, (s.frac - 0.58) / 0.42) : isNeck ? lerp(78, 34, s.frac / 0.24) : 32) * unit;
		const tuftW = (isTail ? lerp(4.6, 7.4, (s.frac - 0.58) / 0.42) : isNeck ? lerp(5.6, 2.8, s.frac / 0.24) : 2.5) * unit;
		const backX = -Math.cos(s.angle);
		const backY = -Math.sin(s.angle);
		const flutter = Math.sin(waveTime * 1.45 - i * 0.34) * (7.2 * unit);

		const rootX = s.x + s.dorsalX * (s.r * 0.88);
		const rootY = s.y + s.dorsalY * (s.r * 0.88);
		const ctrlX = rootX + backX * tuftLen * 0.52 + s.dorsalX * (tuftW * 1.15 + flutter * 0.45);
		const ctrlY = rootY + backY * tuftLen * 0.52 + s.dorsalY * (tuftW * 1.15 + flutter * 0.45);
		const tipX = rootX + backX * tuftLen + s.dorsalX * (tuftW * 1.65 + flutter);
		const tipY = rootY + backY * tuftLen + s.dorsalY * (tuftW * 1.65 + flutter);

		const mg = ctx.createLinearGradient(rootX, rootY, tipX, tipY);
		mg.addColorStop(0, PAL.maneCore);
		mg.addColorStop(0.58, PAL.maneMid);
		mg.addColorStop(1, `rgba(${PAL.maneTint}, 0)`);

		ctx.save();
		ctx.globalAlpha = s.alpha * (isTail ? 0.96 : 0.88);
		ctx.fillStyle = mg;
		ctx.beginPath();
		ctx.moveTo(rootX - s.dorsalX * tuftW * 0.32, rootY - s.dorsalY * tuftW * 0.32);
		ctx.quadraticCurveTo(ctrlX + s.dorsalX * tuftW * 0.35, ctrlY + s.dorsalY * tuftW * 0.35, tipX, tipY);
		ctx.quadraticCurveTo(ctrlX - s.dorsalX * tuftW * 0.28, ctrlY - s.dorsalY * tuftW * 0.28, rootX + s.dorsalX * tuftW * 0.36, rootY + s.dorsalY * tuftW * 0.36);
		ctx.closePath();
		ctx.fill();
		ctx.restore();
	}

	const tailSeg = spine[N];
	if (tailSeg.alpha > 0.03) {
		const backX = -Math.cos(tailSeg.angle);
		const backY = -Math.sin(tailSeg.angle);
		ctx.save();
		for (let k = -2; k <= 2; k++) {
			const spread = k * 0.16;
			const ca = Math.cos(spread);
			const sa = Math.sin(spread);
			const dx = backX * ca - backY * sa;
			const dy = backX * sa + backY * ca;
			const len = (104 - Math.abs(k) * 16) * unit;
			const w = (5.4 - Math.abs(k) * 0.7) * unit;
			const fl = Math.sin(waveTime * 1.5 + k * 0.9) * (8 * unit);
			const tx2 = tailSeg.x + dx * len + tailSeg.nx * fl;
			const ty2 = tailSeg.y + dy * len + tailSeg.ny * fl;
			const cx2 = tailSeg.x + dx * (len * 0.5) + tailSeg.nx * (fl * 0.45);
			const cy2 = tailSeg.y + dy * (len * 0.5) + tailSeg.ny * (fl * 0.45);
			const tg = ctx.createLinearGradient(tailSeg.x, tailSeg.y, tx2, ty2);
			tg.addColorStop(0, PAL.maneCore);
			tg.addColorStop(0.55, PAL.maneMid);
			tg.addColorStop(1, `rgba(${PAL.maneTint}, 0)`);
			ctx.globalAlpha = tailSeg.alpha * (0.95 - Math.abs(k) * 0.12);
			ctx.fillStyle = tg;
			ctx.beginPath();
			ctx.moveTo(tailSeg.x - tailSeg.nx * w * 0.35, tailSeg.y - tailSeg.ny * w * 0.35);
			ctx.quadraticCurveTo(cx2 + tailSeg.nx * w * 0.42, cy2 + tailSeg.ny * w * 0.42, tx2, ty2);
			ctx.quadraticCurveTo(cx2 - tailSeg.nx * w * 0.35, cy2 - tailSeg.ny * w * 0.35, tailSeg.x + tailSeg.nx * w * 0.35, tailSeg.y + tailSeg.ny * w * 0.35);
			ctx.closePath();
			ctx.fill();
		}
		ctx.restore();
	}

	// Pass 7：龙头
	const headSeg = spine[0];
	const headCharge = smoothstep(220, T_IMPACT - 20, el) * (1 - smoothstep(T_IMPACT, T_IMPACT + 90, el));
	const headAlpha = headSeg.alpha * (1 - smoothstep(T_IMPACT - 10, T_IMPACT + 70, el));
	drawDragonHead(ctx, headSeg, flipY, unit * 1.02, el, headCharge, headAlpha);

	// Pass 8：消散青白烟岚与星尘
	if (el > T_IMPACT - 30) {
		const disU = clamp((el - T_IMPACT) / (DURATION - T_IMPACT), 0, 1);
		ctx.save();
		ctx.globalCompositeOperation = "lighter";
		for (const w of scene.dissolveWisps) {
			const idx = Math.min(N, Math.floor(w.frac * N));
			const seg = spine[idx];
			const localT = clamp(disU * 1.45 - w.frac * 0.45, 0, 1);
			if (localT <= 0.01 || localT >= 0.99) continue;
			const px = lerp(seg.x, path.tx, 0.55) + w.ox + w.vx * localT;
			const py = lerp(seg.y, path.ty, 0.55) + w.oy + w.vy * localT;
			const a = Math.sin(localT * Math.PI) * 0.85;
			const rad = w.r * (1 - 0.35 * localT);
			ctx.fillStyle = w.gold ? `rgba(${PAL.starRgb}, ${a})` : `rgba(${PAL.runeRgb}, ${a * 0.85})`;
			ctx.beginPath();
			ctx.arc(px, py, rad, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.restore();
	}
}

// =========================================================================
// 绘制模块 D：命中星芒爆裂与扩散消散
// =========================================================================
function drawStarBlade(ctx, x, y, halfLen, halfW, rot, glowRgb, alpha) {
	ctx.save();
	ctx.translate(x, y);
	ctx.rotate(rot);

	const g = ctx.createLinearGradient(-halfLen, 0, halfLen, 0);
	g.addColorStop(0, `rgba(${glowRgb}, 0)`);
	g.addColorStop(0.32, `rgba(${glowRgb}, ${0.55 * alpha})`);
	g.addColorStop(0.5, `rgba(255, 255, 255, ${alpha})`);
	g.addColorStop(0.68, `rgba(${glowRgb}, ${0.55 * alpha})`);
	g.addColorStop(1, `rgba(${glowRgb}, 0)`);

	ctx.fillStyle = g;
	ctx.beginPath();
	ctx.moveTo(-halfLen, 0);
	ctx.quadraticCurveTo(0, -halfW, halfLen, 0);
	ctx.quadraticCurveTo(0, halfW, -halfLen, 0);
	ctx.closePath();
	ctx.fill();

	ctx.fillStyle = `rgba(255, 255, 255, ${0.9 * alpha})`;
	ctx.beginPath();
	ctx.moveTo(-halfLen * 0.68, 0);
	ctx.quadraticCurveTo(0, -halfW * 0.34, halfLen * 0.68, 0);
	ctx.quadraticCurveTo(0, halfW * 0.34, -halfLen * 0.68, 0);
	ctx.closePath();
	ctx.fill();
	ctx.restore();
}

function drawImpactBurst(ctx, path, scene, el) {
	if (el < T_IMPACT - 15) return;
	const dt = Math.max(0, el - T_IMPACT);
	const dur = DURATION - T_IMPACT;
	const u = clamp(dt / dur, 0, 1);
	if (u >= 1) return;

	const { tx, ty, unit } = path;
	ctx.save();
	ctx.translate(tx, ty);
	ctx.globalCompositeOperation = "lighter";

	const flashK = dt < 45 ? dt / 45 : Math.max(0, 1 - (dt - 45) / 260);
	if (flashK > 0.01) {
		const coreR = (115 + 95 * easeOutCubic(dt / 260)) * unit;
		const g = ctx.createRadialGradient(0, 0, 0, 0, 0, coreR);
		g.addColorStop(0, `rgba(255, 255, 255, ${0.98 * flashK})`);
		g.addColorStop(0.24, `rgba(${PAL.impactMid}, ${0.82 * flashK})`);
		g.addColorStop(0.58, `rgba(${PAL.impactAccent}, ${0.34 * flashK})`);
		g.addColorStop(1, `rgba(${PAL.impactMid}, 0)`);
		ctx.fillStyle = g;
		ctx.beginPath();
		ctx.arc(0, 0, coreR, 0, Math.PI * 2);
		ctx.fill();
	}

	const flareK = dt < 38 ? dt / 38 : Math.max(0, 1 - (dt - 38) / 360);
	if (flareK > 0.01) {
		const flareExpand = easeOutCubic(dt / 220);
		drawStarBlade(ctx, 0, 0, (190 + 135 * flareExpand) * unit, 13 * unit * flareK, 0, PAL.impactMid, flareK);
		drawStarBlade(ctx, 0, 0, (130 + 95 * flareExpand) * unit, 10 * unit * flareK, Math.PI * 0.5, PAL.impactMid, flareK * 0.92);
		drawStarBlade(ctx, 0, 0, (92 + 65 * flareExpand) * unit, 6.5 * unit * flareK, Math.PI * 0.25, PAL.impactAccent, flareK * 0.8);
		drawStarBlade(ctx, 0, 0, (92 + 65 * flareExpand) * unit, 6.5 * unit * flareK, -Math.PI * 0.25, PAL.impactAccent, flareK * 0.8);
	}

	const wave1U = clamp(dt / 420, 0, 1);
	if (wave1U < 1) {
		const r1 = (24 + 175 * easeOutCubic(wave1U)) * unit;
		const a1 = (1 - wave1U) * (1 - wave1U);
		ctx.strokeStyle = `rgba(${PAL.impactMid}, ${0.9 * a1})`;
		ctx.lineWidth = 7.5 * (1 - wave1U * 0.78) * unit;
		ctx.beginPath();
		ctx.arc(0, 0, r1, 0, Math.PI * 2);
		ctx.stroke();

		ctx.save();
		ctx.rotate(wave1U * 0.85);
		ctx.strokeStyle = `rgba(${PAL.impactAccent}, ${0.85 * a1})`;
		ctx.lineWidth = 2.2 * unit;
		for (let i = 0; i < 6; i++) {
			const a0 = (i / 6) * Math.PI * 2;
			ctx.beginPath();
			ctx.arc(0, 0, r1 * 0.78, a0, a0 + 0.52);
			ctx.stroke();
		}
		ctx.restore();
	}

	if (dt > 55) {
		const wave2U = clamp((dt - 55) / 460, 0, 1);
		if (wave2U < 1) {
			const r2 = (16 + 132 * easeOutCubic(wave2U)) * unit;
			const a2 = (1 - wave2U) * 0.82;
			ctx.strokeStyle = `rgba(${PAL.starRgb}, ${a2})`;
			ctx.lineWidth = 3.4 * (1 - wave2U * 0.7) * unit;
			ctx.beginPath();
			ctx.arc(0, 0, r2, 0, Math.PI * 2);
			ctx.stroke();
		}
	}

	for (const sp of scene.impactSpears) {
		const st = dt - sp.delay;
		if (st <= 0 || st > 280) continue;
		const su = st / 280;
		const rIn = (18 + 62 * easeOutCubic(su)) * unit;
		const rOut = rIn + sp.len * (1 - su * 0.55);
		const sa = Math.sin(su * Math.PI);
		const col = sp.gold ? PAL.impactAccent : PAL.impactMid;

		ctx.save();
		ctx.rotate(sp.angle);
		const sg = ctx.createLinearGradient(rIn, 0, rOut, 0);
		sg.addColorStop(0, `rgba(255, 255, 255, ${0.9 * sa})`);
		sg.addColorStop(0.45, `rgba(${col}, ${0.72 * sa})`);
		sg.addColorStop(1, `rgba(${col}, 0)`);
		ctx.fillStyle = sg;
		ctx.beginPath();
		ctx.moveTo(rIn, -sp.width * 0.5 * sa);
		ctx.lineTo(rOut, 0);
		ctx.lineTo(rIn, sp.width * 0.5 * sa);
		ctx.closePath();
		ctx.fill();
		ctx.restore();
	}

	for (const p of scene.impactParticles) {
		const pt = dt - p.delay;
		if (pt <= 0 || pt > p.life) continue;
		const pu = pt / p.life;
		const sec = pt / 1000;
		const disp = (p.spd * (1 - Math.exp(-p.drag * sec))) / p.drag;
		const px = Math.cos(p.angle) * disp;
		const py = Math.sin(p.angle) * disp + p.driftY * pu * pu;
		const alpha = (1 - pu) * (pu < 0.12 ? pu / 0.12 : 1);
		const rad = p.size * (1 - 0.45 * pu);
		const col = p.gold ? PAL.starRgb : PAL.impactMid;

		ctx.fillStyle = `rgba(${col}, ${alpha})`;
		if (p.diamond) {
			ctx.save();
			ctx.translate(px, py);
			ctx.rotate(p.angle);
			ctx.beginPath();
			ctx.moveTo(rad * 2.1, 0);
			ctx.lineTo(0, rad * 0.72);
			ctx.lineTo(-rad * 1.4, 0);
			ctx.lineTo(0, -rad * 0.72);
			ctx.closePath();
			ctx.fill();
			ctx.restore();
		} else {
			ctx.beginPath();
			ctx.arc(px, py, rad, 0, Math.PI * 2);
			ctx.fill();
		}
	}

	ctx.restore();
}

// =========================================================================
// 实际渲染与对外播放入口
// =========================================================================
export function renderXinianFx(player) {
	if (!fxEnabled()) return;
	const pos = getTargetCenter(player);
	if (!pos) return;
	injectStyle();

	// 限制同时存在的全屏画布数量，避免极端连发时过度叠加
	const olds = document.getElementsByClassName(CANVAS_CLASS);
	if (olds.length >= 2) olds[0].remove();

	const canvas = document.createElement("canvas");
	canvas.className = CANVAS_CLASS;
	document.body.appendChild(canvas);

	const ctx = canvas.getContext("2d");
	if (!ctx) {
		canvas.remove();
		return;
	}

	let W = window.innerWidth;
	let H = window.innerHeight;
	let dpr = Math.min(window.devicePixelRatio || 1, 2);
	const sizeCanvas = () => {
		W = window.innerWidth;
		H = window.innerHeight;
		dpr = Math.min(window.devicePixelRatio || 1, 2);
		canvas.width = Math.max(1, Math.round(W * dpr));
		canvas.height = Math.max(1, Math.round(H * dpr));
	};
	sizeCanvas();

	let path = buildDragonPath(W, H, pos.x, pos.y);
	const seed = (Date.now() ^ Math.round(pos.x * 7 + pos.y * 13)) >>> 0;
	let scene = buildSceneData(path, seed);

	const onResize = () => {
		sizeCanvas();
		const cur = getTargetCenter(player);
		if (cur) {
			path = buildDragonPath(W, H, cur.x, cur.y);
			scene = buildSceneData(path, seed);
		}
	};
	window.addEventListener("resize", onResize);

	let cleaned = false;
	const cleanup = () => {
		if (cleaned) return;
		cleaned = true;
		window.removeEventListener("resize", onResize);
		canvas.remove();
	};

	const t0 = performance.now();
	let impacted = false;

	const frame = (now) => {
		if (cleaned || !canvas.isConnected) return;
		const el = now - t0;
		if (!impacted && el >= T_IMPACT) {
			impacted = true;
			triggerAvatarImpact(player);
		}
		if (el > DURATION + 40) {
			cleanup();
			return;
		}
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, W, H);
		drawCelestialPortal(ctx, path, scene, el);
		drawDragonBody(ctx, path, scene, el);
		drawImpactBurst(ctx, path, scene, el);
		requestAnimationFrame(frame);
	};
	requestAnimationFrame(frame);
	// 兜底：切后台导致 rAF 停摆时也能清掉画布
	setTimeout(cleanup, DURATION + 800);
}

/**
 * 播放「昔年」今汐岁主角龙形冲击特效（广播至所有客户端）
 * 返回 Promise：在龙首命中目标武将牌瞬间（约 860ms）resolve，方便紧随其后同步结算伤害；
 * 若玩家关闭动画或处于低性能/录像模式，则立即 resolve 不阻塞结算。
 */
export function playXinianEffect(target) {
	if (!target || !fxEnabled()) return Promise.resolve();
	game.broadcastAll((player) => {
		if (lib.yeyeXinianFx?.render) lib.yeyeXinianFx.render(player);
	}, target);
	return new Promise((resolve) => {
		setTimeout(resolve, T_IMPACT);
	});
}

// 挂到 lib 上：broadcastAll 的函数体在其它客户端执行时通过它取到绘制函数
lib.yeyeXinianFx = {
	render: renderXinianFx,
	play: playXinianEffect,
};
