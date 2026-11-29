import { lib, game, _status } from "noname";

//============================================================
//出血溅血特效（纯表现层，不参与任何结算）
//Canvas 逐帧绘制：命中高光 → 血泊炸开 → 带拖尾的液滴飞溅 → 落地后往下淌血痕
//入口：playBleedEffect(target, power, heavy)
//  power：强度，1=普通施加/层数+1，可传更大值让伤害更高时溅得更狠
//  heavy：true=强化喷溅（引爆出血时用）：液滴沿命中方向锥形喷出、长拖尾、
//         混入大血块与落地二次飞溅，血泊按方向拉长，并给武将牌一次轻微震动
//============================================================

//对外入口：统一做开关判断 + 联机广播
export function playBleedEffect(target, power = 1, heavy = false) {
	if (!target?.node?.avatar) return;
	if (!lib.config.animation || lib.config.low_performance) return;
	if (_status.video) return;
	//广播到所有客户端；函数体不能引用外部作用域，所以绘制逻辑挂在 lib 上供另一端调用
	game.broadcastAll(
		(player, scale, strong) => {
			if (lib.yeyeBleedFx?.render) lib.yeyeBleedFx.render(player, scale, strong);
		},
		target,
		power,
		!!heavy,
	);
}

//实际绘制：在 player.node.avatar 上叠一层 canvas，播完自动移除
export function renderBleedFx(player, power = 1, heavy = false) {
	const host = player?.node?.avatar;
	if (!host) return;
	//同时最多保留两层，避免连续施加时无限叠加
	const olds = host.getElementsByClassName("xinxchuxue-bleed-fx");
	if (olds.length >= 2) olds[0].remove();

	const w = host.clientWidth || 120;
	const h = host.clientHeight || 150;
	const dpr = Math.min(window.devicePixelRatio || 1, 2);
	const unit = w / 120; //按武将牌尺寸等比缩放，兼容不同布局/皮肤
	const scale = Math.min(Math.max(power || 1, 0.6), 2);

	const fx = document.createElement("div");
	fx.className = "xinxchuxue-bleed-fx";
	const cv = document.createElement("canvas");
	cv.className = "xinxchuxue-bleed-canvas";
	cv.width = Math.max(1, Math.round(w * dpr));
	cv.height = Math.max(1, Math.round(h * dpr));
	fx.appendChild(cv);
	const glow = document.createElement("div");
	glow.className = "xinxchuxue-bleed-glow";
	fx.appendChild(glow);
	host.appendChild(fx);

	const ctx = cv.getContext("2d");
	if (!ctx) {
		fx.remove();
		return;
	}
	ctx.scale(dpr, dpr);

	const rnd = (a, b) => a + Math.random() * (b - a);
	const BLOOD = "rgba(148, 10, 10, 0.95)"; //鲜血
	const CLOT = "rgba(84, 2, 2, 0.92)"; //凝血（更暗）

	//命中点：略偏中下，像被一刀砍中躯干
	const cx = w * rnd(0.34, 0.66);
	const cy = h * rnd(0.38, 0.56);
	//const cy = h * rnd(0.40, 0.58);
	const baseR = (heavy ? 8 + 4.2 * scale : 6.5 + 3.4 * scale) * unit; //血泊基准半径
	//溅射方向（血泊会朝这个方向拉长一点，避免每次都像一个圆饼）
	const dir = Math.random() * Math.PI * 2;
	const stretch = heavy ? rnd(1.18, 1.5) : rnd(1.05, 1.35);

	//===== 静态血泊：画到离屏画布，再整体缩放/淡出，避免半透明反复叠加越描越深 =====
	const stain = document.createElement("canvas");
	stain.width = cv.width;
	stain.height = cv.height;
	const sctx = stain.getContext("2d");
	sctx.scale(dpr, dpr);

	sctx.save();
	sctx.translate(cx, cy);
	sctx.rotate(dir);
	sctx.scale(stretch, 1);
	sctx.translate(-cx, -cy);
	//1) 主血泊：内圈大、外圈小的一堆圆，拼出不规则摊开的形状
	for (let i = 0, n = heavy ? 58 : 46; i < n; i++) {
		const a = Math.random() * Math.PI * 2;
		const d = Math.pow(Math.random(), 0.55) * baseR * (heavy ? 2.5 : 2.3);
		const r = Math.max(0.5 * unit, baseR * (1 - d / (baseR * 3.2)) * rnd(0.55, 1.35));
		sctx.beginPath();
		sctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.88, r, 0, Math.PI * 2);
		sctx.fillStyle = Math.random() < 0.22 ? CLOT : BLOOD;
		sctx.fill();
	}
	//2) 溅射尖角：从血泊外缘向外甩出的细三角，做出"炸开"的边缘
	for (let i = 0, n = heavy ? 11 : 7; i < n; i++) {
		const a = Math.random() * Math.PI * 2;
		const len = rnd(0.6, heavy ? 2.4 : 1.9) * baseR;
		const half = rnd(0.35, 0.95) * unit;
		sctx.save();
		sctx.translate(cx + Math.cos(a) * baseR * 0.85, cy + Math.sin(a) * baseR * 0.75);
		sctx.rotate(a);
		sctx.beginPath();
		sctx.moveTo(0, half);
		sctx.lineTo(len, 0);
		sctx.lineTo(0, -half);
		sctx.closePath();
		sctx.fillStyle = BLOOD;
		sctx.fill();
		sctx.restore();
	}
	//3) 外围零星小血点
	for (let i = 0, n = heavy ? 26 : 16; i < n; i++) {
		const a = Math.random() * Math.PI * 2;
		const d = rnd(1.5, heavy ? 3.6 : 3.2) * baseR;
		sctx.beginPath();
		sctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.88, rnd(0.4, 1.6) * unit, 0, Math.PI * 2);
		sctx.fillStyle = BLOOD;
		sctx.fill();
	}
	sctx.restore();
	//4) 明暗与湿亮高光：source-atop 只作用在已有血渍上，做出中心鲜血、边缘凝血的层次
	sctx.globalCompositeOperation = "source-atop";
	const shade = sctx.createRadialGradient(cx, cy, 0, cx, cy, baseR * 2.6);
	shade.addColorStop(0, "rgba(214, 34, 28, 0.42)");
	shade.addColorStop(0.45, "rgba(150, 10, 10, 0.12)");
	shade.addColorStop(1, "rgba(40, 0, 0, 0.72)");
	sctx.fillStyle = shade;
	sctx.fillRect(0, 0, w, h);
	for (let i = 0, n = heavy ? 10 : 7; i < n; i++) {
		const a = Math.random() * Math.PI * 2;
		const d = Math.random() * baseR * 0.9;
		sctx.beginPath();
		sctx.ellipse(
			cx + Math.cos(a) * d,
			cy + Math.sin(a) * d * 0.8,
			rnd(0.5, 1.7) * unit,
			rnd(0.3, 0.9) * unit,
			Math.random() * Math.PI,
			0,
			Math.PI * 2,
		);
		sctx.fillStyle = `rgba(255, 195, 185, ${rnd(0.1, 0.22)})`;
		sctx.fill();
	}
	sctx.globalCompositeOperation = "source-over";

	//5) 轻微模糊，去掉圆拼出来的一圈一圈硬边（不支持 filter 就直接用原图）
	const soft = document.createElement("canvas");
	soft.width = stain.width;
	soft.height = stain.height;
	const fctx = soft.getContext("2d");
	let layer = stain;
	if (fctx) {
		fctx.filter = `blur(${0.7 * dpr}px)`;
		if (fctx.filter !== "none") {
			fctx.drawImage(stain, 0, 0);
			layer = soft;
		}
	}

	//===== 飞溅液滴：抛物线飞出，落地后挂住并往下淌 =====
	const parts = [];
	const count = Math.round(heavy ? 34 + 26 * scale : 16 + 20 * scale);
	for (let i = 0; i < count; i++) {
		//强化喷溅：六成液滴沿主方向锥形喷出，形成"喷溅"
		const a = heavy && Math.random() < 0.6 ? dir + rnd(-0.55, 0.55) : Math.random() * Math.PI * 2;
		const chunk = heavy && Math.random() < 0.16; //大血块
		const sp = (chunk ? rnd(60, 160) : rnd(heavy ? 130 : 80, heavy ? 430 : 330)) * unit * Math.min(scale, 1.7); //px/s
		parts.push({
			x: cx,
			y: cy,
			px: cx,
			py: cy,
			vx: Math.cos(a) * sp,
			vy: Math.sin(a) * sp * 0.72,
			r: (chunk ? rnd(2.6, 4.2) : rnd(0.5, 2.1)) * unit * Math.min(scale, 1.5),
			fly: rnd(heavy ? 120 : 80, heavy ? 380 : 320), //飞行时长(ms)
			t: 0,
			landT: 0,
			//只有部分液滴会往下淌，避免整张牌挂满竖条
			drip: Math.random() < (heavy ? 0.22 : 0.28) ? rnd(4, heavy ? 18 : 14) * unit : 0,
			landed: false,
			dead: false,
			//强化喷溅：落地后再崩出几颗小血点
			spark: heavy && Math.random() < 0.5,
		});
	}

	const DUR = heavy ? 1700 : 1500;
	const t0 = performance.now();
	let last = t0;
	//强化喷溅：武将牌轻微震动（只动这一下，播完立刻摘掉 class）
	if (heavy) {
		host.classList.add("xinxchuxue-bleed-hit");
		setTimeout(() => host.classList.remove("xinxchuxue-bleed-hit"), 280);
	}

	const frame = (now) => {
		const dt = Math.min(Math.max(now - last, 0), 48);
		last = now;
		const el = now - t0;
		if (el > DUR + 60) {
			fx.remove();
			return;
		}
		ctx.clearRect(0, 0, w, h);
		//整层淡出
		const fade = el > DUR - 380 ? Math.max(0, (DUR - el) / 380) : 1;

		//血泊 0~160ms 炸开（三次缓出）
		const gk = Math.min(1, el / (heavy ? 130 : 160));
		const grow = 0.4 + 0.6 * (1 - Math.pow(1 - gk, 3));
		ctx.globalAlpha = fade;
		ctx.save();
		ctx.translate(cx, cy);
		ctx.scale(grow, grow);
		ctx.translate(-cx, -cy);
		ctx.drawImage(layer, 0, 0, w, h);
		ctx.restore();

		//命中瞬间的高光
		const hl = heavy ? 170 : 130;
		if (el < hl) {
			const k = 1 - el / hl;
			const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, baseR * 4.2);
			g.addColorStop(0, `rgba(255, 235, 235, ${0.5 * k})`);
			g.addColorStop(0.4, `rgba(255, 70, 70, ${0.3 * k})`);
			g.addColorStop(1, "rgba(180, 0, 0, 0)");
			ctx.globalAlpha = 1;
			ctx.fillStyle = g;
			ctx.beginPath();
			ctx.arc(cx, cy, baseR * 4.2, 0, Math.PI * 2);
			ctx.fill();
		}

		ctx.lineCap = "round";
		for (const p of parts) {
			if (p.dead) continue;
			if (!p.landed) {
				//飞行：位移 + 重力 + 阻力
				p.px = p.x;
				p.py = p.y;
				p.x += (p.vx * dt) / 1000;
				p.y += (p.vy * dt) / 1000;
				p.vy += dt; //重力约 1000px/s²
				p.vx *= 0.98;
				p.vy *= 0.98;
				p.t += dt;
				//飞出武将牌外就当它溅到别处了，不再画
				if (p.x < -4 || p.x > w + 4 || p.y > h + 4) {
					p.dead = true;
					continue;
				}
				if (p.t >= p.fly) {
					p.landed = true;
					p.px = p.x;
					p.py = p.y;
					//强化喷溅：落地二次飞溅出几颗小血点
					if (p.spark) {
						for (let i = 0; i < 3; i++) {
							parts.push({
								x: p.x + rnd(-7, 7) * unit,
								y: p.y + rnd(-4, 9) * unit,
								r: rnd(0.3, 0.85) * unit,
								landT: rnd(0, 50),
								drip: 0,
								landed: true,
								dead: false,
							});
						}
					}
				}
				//拖尾：沿速度方向画"尾部尖、头部圆"的锥形，强化喷溅的更长
				const spd = Math.hypot(p.vx, p.vy);
				const tl = Math.min(spd * (heavy ? 0.045 : 0.02), (heavy ? 20 : 10) * unit);
				ctx.globalAlpha = fade * 0.9;
				ctx.fillStyle = BLOOD;
				if (tl > 0.4 && spd > 1) {
					const ux = p.vx / spd;
					const uy = p.vy / spd;
					const nx = -uy * p.r;
					const ny = ux * p.r;
					ctx.beginPath();
					ctx.moveTo(p.x - ux * tl, p.y - uy * tl);
					ctx.lineTo(p.x + nx, p.y + ny);
					ctx.lineTo(p.x - nx, p.y - ny);
					ctx.closePath();
					ctx.fill();
				}
				ctx.beginPath();
				ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
				ctx.fill();
			} else {
				//落地：留下血点，部分继续往下淌，650ms 后开始消隐
				p.landT += dt;
				const a = fade * Math.max(0, 1 - Math.max(0, p.landT - 650) / 500);
				if (a <= 0.02) continue;
				ctx.globalAlpha = a;
				ctx.fillStyle = BLOOD;
				ctx.beginPath();
				ctx.arc(p.x, p.y, p.r * 1.15, 0, Math.PI * 2);
				ctx.fill();
				if (p.drip > 0) {
					//血痕：粗一点的条 + 末端血珠，避免细成"雨丝"
					const l = p.drip * Math.min(1, p.landT / 420);
					const lw = Math.max(1.7 * unit, p.r * 1.9);
					ctx.strokeStyle = BLOOD;
					ctx.lineWidth = lw;
					ctx.beginPath();
					ctx.moveTo(p.x, p.y);
					ctx.lineTo(p.x, p.y + l);
					ctx.stroke();
					ctx.beginPath();
					ctx.arc(p.x, p.y + l, lw * 0.85, 0, Math.PI * 2);
					ctx.fill();
				}
			}
		}
		requestAnimationFrame(frame);
	};
	requestAnimationFrame(frame);
	//兜底：切后台导致 rAF 停摆时也能清掉节点
	setTimeout(() => fx.remove(), DUR + 700);
}

//挂到 lib 上：broadcastAll 的函数体在其它客户端执行时通过它取到绘制函数
lib.yeyeBleedFx = { render: renderBleedFx };
