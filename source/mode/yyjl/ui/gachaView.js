/**
 * 《永夜将临》抽卡模式界面（第六批 UI 重构）与高精手动滑动撕包演出
 * - showGachaHubView：永夜星轨 · 跃迁新篇（16:9 非对称双区主舞台，严格复用 tokens.css）
 * - showPackTearStage：4 初始主题包 & 5 连抽卡包演出（完整保留原版流星前导、3D 金属箔卡包、滑动撕开物理交互、火花粒子与翻牌揭晓，仅同步字体/布局/按钮/背景）
 * - openGachaPoolConfigModal：四档卡池范围切换 & 自定义将包勾选弹窗（扩展设置与抽卡大厅共用）
 */

import { lib as defaultLib, game as defaultGame, ui, _status } from '../../../../../../noname.js';
import {
	FIVE_PULL_COST,
	DUPLICATE_REFUND,
	ACT_CLEAR_REWARD_PULLS,
	ACT_CLEAR_REWARD_DIAMONDS,
	CLEAR_REWARD_DIAMONDS,
	YONGYE_PACK_IDS,
	GACHA_POOL_SCOPE_LABELS,
	getGachaPool,
	getGachaPoolScope,
	setGachaPoolScope,
	getGachaCustomPacks,
	setGachaCustomPacks,
	listAllSelectableGachaPacks,
	getCharacterRarity,
	getRarityMeta,
	loadGachaProfile,
	executeFivePull,
	markStarterPackOpened,
	commitStarterPacks,
} from '../core/gachaState.js';
import { getCharacterMeta } from './characterSelect.js';
import { escapeHtml } from './glossary.js';
import { YyjlSfx, installYyjlUiSfx } from '../core/uiSfx.js';

export const DIAMOND_SVG = `
<svg class="yyjl-gacha-diamond-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="miter" aria-hidden="true">
	<polygon points="12 2.5 21 10.5 12 21.5 3 10.5"/>
	<line x1="3" y1="10.5" x2="21" y2="10.5"/>
	<polyline points="8.5 10.5 12 2.5 15.5 10.5"/>
</svg>
`;

const ASTROLABE_SVG = `
<svg class="yyjl-gacha-astrolabe" viewBox="0 0 400 400" fill="none" aria-hidden="true">
	<circle cx="200" cy="200" r="186" stroke="currentColor" stroke-width="1" stroke-dasharray="6 6"/>
	<circle cx="200" cy="200" r="154" stroke="#eceef1" stroke-opacity="0.55" stroke-width="0.8"/>
	<circle cx="200" cy="200" r="112" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3 9"/>
	<polygon points="200,18 214,186 382,200 214,214 200,382 186,214 18,200 186,186" stroke="currentColor" stroke-width="0.85" fill="currentColor" fill-opacity="0.03"/>
	<polygon points="200,48 330,275 70,275" stroke="#eceef1" stroke-opacity="0.4" stroke-width="0.75" fill="none"/>
	<polygon points="200,352 330,125 70,125" stroke="#eceef1" stroke-opacity="0.4" stroke-width="0.75" fill="none"/>
</svg>
`;

const ICON_CLOSE_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
const ICON_GRID_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7"/><rect x="13.5" y="3.5" width="7" height="7"/><rect x="3.5" y="13.5" width="7" height="7"/><rect x="13.5" y="13.5" width="7" height="7"/></svg>`;
const ICON_SLIDERS_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><circle cx="9" cy="7" r="2.2" fill="#14161a"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="15" cy="17" r="2.2" fill="#14161a"/></svg>`;
const ICON_CLOCK_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><polyline points="12 7.5 12 12 15.5 13.8"/></svg>`;
const ICON_SEARCH_SVG = `<svg class="yyjl-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>`;
const ICON_BOLT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true"><polygon points="13 2.5 4.5 13.5 11.5 13.5 10.5 21.5 19.5 10.5 12.5 10.5 13 2.5"/></svg>`;
const ICON_CHECK_SVG = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="square" aria-hidden="true"><polyline points="3.5 8.5 6.8 11.6 12.8 4.8"/></svg>`;
const ICON_LEGEND_MARK_SVG = `<svg class="yyjl-history-rarity-mark" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><polygon points="8 1.5 14 8 8 14.5 2 8"/></svg>`;

function formatNum(n) {
	return Number(n || 0).toLocaleString('en-US');
}

function getShortScopeLabel(scope) {
	if (scope === 'inherit') return '当前游戏将池';
	return GACHA_POOL_SCOPE_LABELS[scope] || '当前游戏将池';
}

function buildPackCrestSvg(theme) {
	if (theme === 'celadon') {
		return `<svg class="yyjl-gacha-pack-crest" viewBox="0 0 80 80" fill="none">
			<circle cx="40" cy="40" r="30" stroke="#67e8f9" stroke-width="1.4" stroke-dasharray="4 3"/>
			<polygon points="40,12 52,40 40,68 28,40" stroke="#a5f3fc" stroke-width="1.5" fill="rgba(103,232,249,0.16)"/>
			<circle cx="40" cy="40" r="8" fill="#cffafe"/>
		</svg>`;
	}
	if (theme === 'storm') {
		return `<svg class="yyjl-gacha-pack-crest" viewBox="0 0 80 80" fill="none">
			<circle cx="40" cy="40" r="30" stroke="#93c5fd" stroke-width="1.4"/>
			<path d="M44 12 L25 43 H39 L35 68 L56 36 H42 Z" stroke="#dbeafe" stroke-width="1.5" fill="rgba(96,165,250,0.28)"/>
		</svg>`;
	}
	if (theme === 'ember') {
		return `<svg class="yyjl-gacha-pack-crest" viewBox="0 0 80 80" fill="none">
			<circle cx="40" cy="40" r="30" stroke="#fdba74" stroke-width="1.4" stroke-dasharray="5 3"/>
			<polygon points="40,10 62,40 40,70 18,40" stroke="#fed7aa" stroke-width="1.5" fill="rgba(251,146,60,0.2)"/>
			<polygon points="40,22 52,40 40,58 28,40" fill="rgba(255,237,213,0.45)"/>
		</svg>`;
	}
	return `<svg class="yyjl-gacha-pack-crest" viewBox="0 0 80 80" fill="none">
		<circle cx="40" cy="40" r="31" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="4 4"/>
		<ellipse cx="40" cy="40" rx="34" ry="13" transform="rotate(-28 40 40)" stroke="#fde68a" stroke-width="1.2" stroke-opacity="0.85"/>
		<path d="M40 10 L46 34 L70 40 L46 46 L40 70 L34 46 L10 40 L34 34 Z" fill="rgba(255,244,204,0.34)" stroke="#fff7d6" stroke-width="1.3"/>
		<circle cx="40" cy="40" r="5" fill="#fffbeb"/>
	</svg>`;
}

/**
 * 打开无名杀本体原生武将资料页（优先走 ui.click.charactercard，兜底 ui.click.intro）
 */
function openNativeCharDetail(charBtn, charId, evt) {
	if (!charId) return;
	try {
		if (typeof ui?.click?.charactercard === 'function') {
			ui.click.charactercard(charId, charBtn || null, false, false);
			return;
		}
	} catch {}

	if (!ui?.click?.intro) return;
	let target = charBtn;
	if (!target && ui?.create?.button) {
		try {
			target = ui.create.button(charId, 'character', undefined, true);
		} catch {}
	}
	if (!target) return;
	const safeEvt =
		evt && typeof evt.clientX === 'number'
			? evt
			: { clientX: Math.round(window.innerWidth * 0.44), clientY: Math.round(window.innerHeight * 0.25) };
	try {
		ui.click.touchpop?.();
		ui.click.intro.call(target, safeEvt);
		_status.clicked = false;
	} catch {}
}

/**
 * 挂载永夜深空星尘背景 Canvas（与 tokens.css 暗金 / 冷月银同步），返回清理函数
 */
function mountStarfieldCanvas(canvas) {
	const ctx = canvas.getContext('2d');
	if (!ctx) return () => {};
	let rafId = 0;
	let w = 0;
	let h = 0;
	const stars = [];

	const resize = () => {
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		w = window.innerWidth;
		h = window.innerHeight;
		canvas.width = Math.floor(w * dpr);
		canvas.height = Math.floor(h * dpr);
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		if (!stars.length) {
			for (let i = 0; i < 96; i++) {
				stars.push({
					x: Math.random() * w,
					y: Math.random() * h,
					r: 0.5 + Math.random() * 1.35,
					vy: -0.04 - Math.random() * 0.12,
					vx: (Math.random() - 0.5) * 0.06,
					phase: Math.random() * Math.PI * 2,
					speed: 0.012 + Math.random() * 0.024,
					tier: Math.random() < 0.26 ? 'accent' : Math.random() < 0.62 ? 'primary' : 'secondary',
				});
			}
		}
	};
	resize();
	window.addEventListener('resize', resize);

	const tick = () => {
		ctx.clearRect(0, 0, w, h);
		const isSilver = document.documentElement.getAttribute('data-accent') === 'silver';
		const accentColor = isSilver ? '#cfd6e0' : '#c8b38a';
		for (const s of stars) {
			s.x += s.vx;
			s.y += s.vy;
			s.phase += s.speed;
			if (s.y < -10) {
				s.y = h + 10;
				s.x = Math.random() * w;
			}
			if (s.x < -10) s.x = w + 10;
			if (s.x > w + 10) s.x = -10;
			ctx.globalAlpha = 0.14 + 0.38 * (0.5 + 0.5 * Math.sin(s.phase));
			ctx.fillStyle = s.tier === 'accent' ? accentColor : s.tier === 'primary' ? '#eceef1' : '#9aa1ac';
			ctx.beginPath();
			ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.globalAlpha = 1;
		rafId = requestAnimationFrame(tick);
	};
	rafId = requestAnimationFrame(tick);

	return () => {
		cancelAnimationFrame(rafId);
		window.removeEventListener('resize', resize);
	};
}

/**
 * 撕包粒子特效系统（火花、金属箔碎屑、揭晓星爆）—— 保持原版
 */
function createParticleEngine(canvas) {
	const ctx = canvas.getContext('2d');
	if (!ctx) return { emitSparks() {}, emitBurst() {}, destroy() {} };
	let rafId = 0;
	let w = 0;
	let h = 0;
	const particles = [];

	const resize = () => {
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		w = window.innerWidth;
		h = window.innerHeight;
		canvas.width = Math.floor(w * dpr);
		canvas.height = Math.floor(h * dpr);
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	};
	resize();
	window.addEventListener('resize', resize);

	const loop = () => {
		ctx.clearRect(0, 0, w, h);
		for (let i = particles.length - 1; i >= 0; i--) {
			const p = particles[i];
			p.life -= 1;
			if (p.life <= 0) {
				particles.splice(i, 1);
				continue;
			}
			p.vx *= p.drag;
			p.vy = p.vy * p.drag + p.gravity;
			p.x += p.vx;
			p.y += p.vy;
			p.rot += p.vrot;
			const alpha = Math.max(0, p.life / p.maxLife);
			ctx.save();
			ctx.globalAlpha = alpha;
			ctx.translate(p.x, p.y);
			ctx.rotate(p.rot);
			ctx.fillStyle = p.color;
			if (p.shape === 'star') {
				const r = p.size;
				ctx.beginPath();
				ctx.moveTo(0, -r * 1.6);
				ctx.lineTo(r * 0.45, -r * 0.45);
				ctx.lineTo(r * 1.6, 0);
				ctx.lineTo(r * 0.45, r * 0.45);
				ctx.lineTo(0, r * 1.6);
				ctx.lineTo(-r * 0.45, r * 0.45);
				ctx.lineTo(-r * 1.6, 0);
				ctx.lineTo(-r * 0.45, -r * 0.45);
				ctx.closePath();
				ctx.fill();
			} else if (p.shape === 'foil') {
				ctx.fillRect(-p.size, -p.size * 0.45, p.size * 2, p.size * 0.9);
			} else {
				ctx.beginPath();
				ctx.arc(0, 0, p.size, 0, Math.PI * 2);
				ctx.fill();
			}
			ctx.restore();
		}
		if (particles.length) {
			rafId = requestAnimationFrame(loop);
		} else {
			rafId = 0;
		}
	};

	const ensureRunning = () => {
		if (!rafId) rafId = requestAnimationFrame(loop);
	};

	const emitSparks = (x, y, colors, count = 6) => {
		const palette = colors?.length ? colors : ['#fff6cc', '#ffd666', '#7dd3fc'];
		for (let i = 0; i < count; i++) {
			const angle = Math.random() * Math.PI * 2;
			const speed = 1.4 + Math.random() * 4.4;
			particles.push({
				x,
				y,
				vx: Math.cos(angle) * speed,
				vy: Math.sin(angle) * speed - 1.2,
				gravity: 0.12,
				drag: 0.95,
				size: 1.8 + Math.random() * 3.2,
				rot: Math.random() * Math.PI,
				vrot: (Math.random() - 0.5) * 0.25,
				color: palette[Math.floor(Math.random() * palette.length)],
				shape: Math.random() < 0.55 ? 'foil' : 'star',
				life: 22 + Math.floor(Math.random() * 18),
				maxLife: 40,
			});
		}
		ensureRunning();
	};

	const emitBurst = (x, y, colors, count = 48) => {
		const palette = colors?.length ? colors : ['#fff6cc', '#ffd666', '#ff8c42'];
		for (let i = 0; i < count; i++) {
			const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
			const speed = 2.6 + Math.random() * 8.8;
			const maxLife = 36 + Math.floor(Math.random() * 28);
			particles.push({
				x,
				y,
				vx: Math.cos(angle) * speed,
				vy: Math.sin(angle) * speed - 1.6,
				gravity: 0.09,
				drag: 0.96,
				size: 2.4 + Math.random() * 4.5,
				rot: Math.random() * Math.PI,
				vrot: (Math.random() - 0.5) * 0.2,
				color: palette[Math.floor(Math.random() * palette.length)],
				shape: Math.random() < 0.65 ? 'star' : 'foil',
				life: maxLife,
				maxLife,
			});
		}
		ensureRunning();
	};

	return {
		emitSparks,
		emitBurst,
		destroy() {
			if (rafId) cancelAnimationFrame(rafId);
			window.removeEventListener('resize', resize);
			particles.length = 0;
		},
	};
}

/**
 * 播放原版星穹流星前导动画（约 1.1s，支持点击跳过）—— 保持原版
 */
function playMeteorIntro(container, highestRarityMeta) {
	return new Promise(resolve => {
		const layer = document.createElement('div');
		layer.className = 'yyjl-gacha-meteor-layer';
		const canvas = document.createElement('canvas');
		canvas.style.width = '100%';
		canvas.style.height = '100%';
		canvas.style.display = 'block';
		const skipTip = document.createElement('div');
		skipTip.className = 'yyjl-gacha-meteor-skip';
		skipTip.textContent = '点击任意处跳过流星演出';
		layer.appendChild(canvas);
		layer.appendChild(skipTip);
		container.appendChild(layer);

		const ctx = canvas.getContext('2d');
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const w = window.innerWidth;
		const h = window.innerHeight;
		canvas.width = Math.floor(w * dpr);
		canvas.height = Math.floor(h * dpr);
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

		let finished = false;
		let rafId = 0;
		const finish = () => {
			if (finished) return;
			finished = true;
			cancelAnimationFrame(rafId);
			layer.classList.add('is-fading');
			setTimeout(() => {
				layer.remove();
				resolve();
			}, 300);
		};

		layer.addEventListener('click', finish);

		const start = performance.now();
		const duration = 1120;
		const headColor = highestRarityMeta?.meteorHead || '#fff9db';
		const tailColor = highestRarityMeta?.meteorTail || '#ffb703';
		const trail = [];
		const bgStars = Array.from({ length: 85 }, () => ({
			x: Math.random() * w,
			y: Math.random() * h,
			r: 0.7 + Math.random() * 1.5,
			a: 0.25 + Math.random() * 0.65,
		}));

		const draw = now => {
			if (finished) return;
			const t = Math.min(1, (now - start) / duration);
			ctx.fillStyle = '#04050d';
			ctx.fillRect(0, 0, w, h);

			for (const s of bgStars) {
				ctx.globalAlpha = s.a * (1 - t * 0.35);
				ctx.fillStyle = '#e2e8f0';
				ctx.beginPath();
				ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
				ctx.fill();
			}
			ctx.globalAlpha = 1;

			if (t < 0.78) {
				const p = t / 0.78;
				const ease = 1 - Math.pow(1 - p, 2.2);
				const sx = w * 0.92;
				const sy = h * 0.08;
				const cx = w * 0.32;
				const cy = h * 0.16;
				const ex = w * 0.5;
				const ey = h * 0.5;
				const inv = 1 - ease;
				const x = inv * inv * sx + 2 * inv * ease * cx + ease * ease * ex;
				const y = inv * inv * sy + 2 * inv * ease * cy + ease * ease * ey;

				trail.push({ x, y });
				if (trail.length > 26) trail.shift();

				for (let i = 1; i < trail.length; i++) {
					const ratio = i / trail.length;
					ctx.strokeStyle = tailColor;
					ctx.globalAlpha = ratio * 0.85;
					ctx.lineWidth = ratio * 12;
					ctx.lineCap = 'round';
					ctx.beginPath();
					ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
					ctx.lineTo(trail[i].x, trail[i].y);
					ctx.stroke();
				}

				for (let i = 0; i < 4; i++) {
					const ang = Math.random() * Math.PI * 2;
					const dist = Math.random() * 24;
					ctx.globalAlpha = 0.7;
					ctx.fillStyle = headColor;
					ctx.beginPath();
					ctx.arc(x + Math.cos(ang) * dist, y + Math.sin(ang) * dist, 1.6, 0, Math.PI * 2);
					ctx.fill();
				}

				ctx.globalAlpha = 1;
				const grad = ctx.createRadialGradient(x, y, 2, x, y, 48 + ease * 30);
				grad.addColorStop(0, '#ffffff');
				grad.addColorStop(0.28, headColor);
				grad.addColorStop(0.65, tailColor);
				grad.addColorStop(1, 'rgba(0,0,0,0)');
				ctx.fillStyle = grad;
				ctx.beginPath();
				ctx.arc(x, y, 48 + ease * 30, 0, Math.PI * 2);
				ctx.fill();
			} else {
				const bp = (t - 0.78) / 0.22;
				const rad = 60 + bp * Math.max(w, h) * 0.9;
				const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, rad);
				grad.addColorStop(0, '#ffffff');
				grad.addColorStop(0.35, headColor);
				grad.addColorStop(0.7, tailColor);
				grad.addColorStop(1, 'rgba(0,0,0,0)');
				ctx.globalAlpha = 1 - bp * 0.15;
				ctx.fillStyle = grad;
				ctx.fillRect(0, 0, w, h);
				ctx.globalAlpha = 1;
			}

			if (t >= 1) {
				finish();
			} else {
				rafId = requestAnimationFrame(draw);
			}
		};
		rafId = requestAnimationFrame(draw);
	});
}

/**
 * 卡池范围设置 & 自选将包勾选弹窗（扩展设置页与抽卡大厅共用）
 */
export function openGachaPoolConfigModal({ lib = defaultLib, game = defaultGame, onSaved } = {}) {
	installYyjlUiSfx(lib);
	document.querySelectorAll('.yyjl-gacha-pool-cfg-mask').forEach(el => el.remove());

	let draftScope = getGachaPoolScope(lib);
	const draftCustomSet = new Set(getGachaCustomPacks(lib));
	const allPacks = listAllSelectableGachaPacks(lib);

	const mask = document.createElement('div');
	mask.className = 'yyjl-gacha-modal-mask yyjl-gacha-pool-cfg-mask';

	const scopeMeta = [
		{
			id: 'inherit',
			name: '当前游戏将池（默认）',
			desc: '继承本体武将设置与禁将规则，与《永夜将临》当前人机将池及身份/对决保持一致。',
		},
		{
			id: 'yongye_only',
			name: '仅永夜之境武将',
			desc: '仅包含永夜之始、杏雅三国、风雨如晦、武将修改四大专属武将包。',
		},
		{
			id: 'all',
			name: '全部已载入武将',
			desc: '从游戏内所有已载入的非隐藏、非 Boss 武将包中抽取（忽略未勾选的常规将包限制）。',
		},
		{
			id: 'custom',
			name: '自定义勾选将包',
			desc: '在下方自由勾选任意想加入抽卡池的武将包（未勾选时自动回退至当前游戏将池）。',
		},
	];

	const closeModal = () => {
		window.removeEventListener('keydown', onKeyDown);
		mask.remove();
	};
	const onKeyDown = e => {
		if (e.key === 'Escape') closeModal();
	};

	mask.innerHTML = `
		<div class="yyjl-modal-shell yyjl-modal-shell--config" role="dialog" aria-modal="true">
			<div class="yyjl-modal-header">
				<div class="yyjl-modal-header-left">
					<div class="yyjl-modal-title-row">
						<h3 class="yyjl-modal-title">卡池将池设置</h3>
					</div>
					<p class="yyjl-modal-subtitle">自由切换星轨跃迁的武将池范围，保存后立即作用于后续五连跃迁</p>
				</div>
				<button type="button" class="yyjl-modal-close" data-act="close">
					<span>关闭</span>
					${ICON_CLOSE_SVG}
				</button>
			</div>
			<div class="yyjl-modal-body yyjl-modal-body--scroll">
				<div class="yyjl-cfg-summary-line">
					<div>
						当前预览卡池规模：<span class="yyjl-cfg-summary-count" data-role="preview-count">0</span>名可抽取武将
					</div>
					<span class="yyjl-cfg-summary-note">卡池内全部武将等概率随机</span>
				</div>
				<div class="yyjl-cfg-scope-grid" data-role="scope-grid" role="radiogroup" aria-label="卡池范围选项"></div>
				<div class="yyjl-cfg-custom-collapse" data-role="custom-collapse">
					<div class="yyjl-cfg-custom-inner">
						<div class="yyjl-cfg-custom-panel">
							<div class="yyjl-cfg-custom-bar">
								<div class="yyjl-cfg-custom-title">
									勾选加入卡池的武将包（已选 <strong data-role="pack-sel-count">0</strong> / <span data-role="pack-total-count">${allPacks.length}</span>）
								</div>
								<div class="yyjl-cfg-batch-btns">
									<button type="button" class="yyjl-cfg-batch-btn" data-pack-batch="yongye">仅选永夜四包</button>
									<button type="button" class="yyjl-cfg-batch-btn" data-pack-batch="enabled">同步当前已开将包</button>
									<button type="button" class="yyjl-cfg-batch-btn" data-pack-batch="all">全选</button>
									<button type="button" class="yyjl-cfg-batch-btn" data-pack-batch="none" data-sfx="back">清空</button>
								</div>
							</div>
							<div class="yyjl-cfg-pack-grid yyjl-thin-scroll" data-role="pack-grid"></div>
						</div>
					</div>
				</div>
			</div>
			<div class="yyjl-modal-footer">
				<button type="button" class="yyjl-secondary-btn" data-act="close">取消</button>
				<button type="button" class="yyjl-primary-btn" data-act="save">保存卡池配置</button>
			</div>
		</div>
	`;

	const previewCountEl = mask.querySelector('[data-role="preview-count"]');
	const scopeGridEl = mask.querySelector('[data-role="scope-grid"]');
	const customCollapseEl = mask.querySelector('[data-role="custom-collapse"]');
	const packSelCountEl = mask.querySelector('[data-role="pack-sel-count"]');
	const packGridEl = mask.querySelector('[data-role="pack-grid"]');

	const syncView = () => {
		const previewCount = getGachaPool(lib, draftScope, Array.from(draftCustomSet)).length;
		previewCountEl.textContent = String(previewCount);

		scopeGridEl.innerHTML = scopeMeta
			.map(s => {
				const active = draftScope === s.id;
				return `
					<button type="button" class="yyjl-cfg-scope-card${active ? ' is-active' : ''}" data-scope="${s.id}" role="radio" aria-checked="${active}">
						<span class="yyjl-cfg-scope-top">
							<span class="yyjl-cfg-scope-name">${s.name}</span>
							<span class="yyjl-cfg-scope-check" aria-hidden="true">${ICON_CHECK_SVG}</span>
						</span>
						<span class="yyjl-cfg-scope-desc">${s.desc}</span>
					</button>
				`;
			})
			.join('');

		scopeGridEl.querySelectorAll('[data-scope]').forEach(card => {
			card.addEventListener('click', () => {
				draftScope = card.dataset.scope;
				syncView();
			});
		});

		const isCustom = draftScope === 'custom';
		customCollapseEl.classList.toggle('is-expanded', isCustom);
		customCollapseEl.setAttribute('aria-hidden', String(!isCustom));
		packSelCountEl.textContent = String(draftCustomSet.size);

		const prevScroll = packGridEl.scrollTop;
		packGridEl.innerHTML = allPacks
			.map(p => {
				const checked = draftCustomSet.has(p.id);
				return `
					<button type="button" class="yyjl-cfg-pack-item${checked ? ' is-checked' : ''}" data-pack-id="${escapeHtml(p.id)}">
						<span class="yyjl-cfg-pack-box" aria-hidden="true">${ICON_CHECK_SVG}</span>
						<span class="yyjl-cfg-pack-name">${p.labelHtml}</span>
						<span class="yyjl-cfg-pack-count">${p.count}</span>
					</button>
				`;
			})
			.join('');
		packGridEl.scrollTop = prevScroll;

		packGridEl.querySelectorAll('[data-pack-id]').forEach(btn => {
			btn.addEventListener('click', () => {
				const pid = btn.dataset.packId;
				if (draftCustomSet.has(pid)) draftCustomSet.delete(pid);
				else draftCustomSet.add(pid);
				syncView();
			});
		});
	};

	mask.querySelectorAll('[data-act="close"]').forEach(btn => btn.addEventListener('click', closeModal));
	mask.querySelectorAll('[data-pack-batch]').forEach(btn => {
		btn.addEventListener('click', () => {
			const act = btn.dataset.packBatch;
			draftCustomSet.clear();
			if (act === 'yongye') {
				YONGYE_PACK_IDS.forEach(id => draftCustomSet.add(id));
			} else if (act === 'enabled') {
				(lib?.config?.characters || []).forEach(id => draftCustomSet.add(id));
			} else if (act === 'all') {
				allPacks.forEach(p => draftCustomSet.add(p.id));
			}
			syncView();
		});
	});
	mask.querySelector('[data-act="save"]')?.addEventListener('click', () => {
		setGachaPoolScope(lib, game, draftScope);
		setGachaCustomPacks(lib, game, Array.from(draftCustomSet));
		closeModal();
		onSaved?.();
	});
	mask.addEventListener('click', e => {
		if (e.target === mask) closeModal();
	});

	window.addEventListener('keydown', onKeyDown);
	document.body.appendChild(mask);
	syncView();
}

/**
 * 当前卡池一览弹窗（顶部四项跃迁规则条 + 筛选搜索栏 + 内部增量滚动本体武将网格）
 */
function openPoolPreviewModal(lib, game, profile) {
	const pool = getGachaPool(lib);
	const scope = getGachaPoolScope(lib);
	const scopeLabel = GACHA_POOL_SCOPE_LABELS[scope] || GACHA_POOL_SCOPE_LABELS.inherit;
	const ownedSet = new Set(profile?.ownedCharacters || []);
	const ownedInPool = pool.filter(id => ownedSet.has(id)).length;

	let filterTab = 'all'; // all | unowned | owned
	let keyword = '';
	let currentList = pool;
	let renderedCount = 0;
	const CHUNK_SIZE = 48;

	const mask = document.createElement('div');
	mask.className = 'yyjl-gacha-modal-mask';

	const closeModal = () => {
		window.removeEventListener('keydown', onKeyDown);
		mask.remove();
	};
	const onKeyDown = e => {
		if (e.key === 'Escape') closeModal();
	};

	mask.innerHTML = `
		<div class="yyjl-modal-shell yyjl-modal-shell--pool" role="dialog" aria-modal="true">
			<div class="yyjl-modal-header">
				<div class="yyjl-modal-header-left">
					<div class="yyjl-modal-title-row">
						<h3 class="yyjl-modal-title">当前卡池一览</h3>
						<span class="yyjl-modal-title-count">已收集 ${ownedInPool} / ${pool.length}</span>
					</div>
					<p class="yyjl-modal-subtitle">${escapeHtml(scopeLabel)} · 点击或右键任意武将查看本体资料</p>
				</div>
				<button type="button" class="yyjl-modal-close" data-act="close">
					<span>关闭</span>
					${ICON_CLOSE_SVG}
				</button>
			</div>
			<div class="yyjl-modal-body">
				<div class="yyjl-pool-rules-strip">
					<div class="yyjl-gacha-rule-cell">
						<span class="yyjl-gacha-rule-label">五连消耗</span>
						<span class="yyjl-gacha-rule-value yyjl-gacha-rule-value--accent">${FIVE_PULL_COST} 钻</span>
					</div>
					<div class="yyjl-gacha-rule-cell" title="通关第一幕得 ${ACT_CLEAR_REWARD_PULLS[1]} 抽（${ACT_CLEAR_REWARD_DIAMONDS[1]} 钻），第二幕得 ${ACT_CLEAR_REWARD_PULLS[2]} 抽（${ACT_CLEAR_REWARD_DIAMONDS[2]} 钻），第三幕得 ${ACT_CLEAR_REWARD_PULLS[3]} 抽（${ACT_CLEAR_REWARD_DIAMONDS[3]} 钻）">
						<span class="yyjl-gacha-rule-label">幕间奖励</span>
						<span class="yyjl-gacha-rule-value">${ACT_CLEAR_REWARD_PULLS[1]} · ${ACT_CLEAR_REWARD_PULLS[2]} · ${ACT_CLEAR_REWARD_PULLS[3]} 抽</span>
					</div>
					<div class="yyjl-gacha-rule-cell">
						<span class="yyjl-gacha-rule-label">重复返钻</span>
						<span class="yyjl-gacha-rule-value">+${DUPLICATE_REFUND} 钻 / 张</span>
					</div>
					<div class="yyjl-gacha-rule-cell">
						<span class="yyjl-gacha-rule-label">抽取机制</span>
						<span class="yyjl-gacha-rule-value">全池等概率</span>
					</div>
				</div>

				<div class="yyjl-pool-toolbar">
					<div class="yyjl-chip-group" data-role="tabs">
						<button type="button" class="yyjl-filter-chip is-active" data-tab="all">
							<span>全部</span>
							<span class="yyjl-chip-num">${pool.length}</span>
						</button>
						<button type="button" class="yyjl-filter-chip" data-tab="unowned">
							<span>未拥有</span>
							<span class="yyjl-chip-num">${Math.max(0, pool.length - ownedInPool)}</span>
						</button>
						<button type="button" class="yyjl-filter-chip" data-tab="owned">
							<span>已拥有</span>
							<span class="yyjl-chip-num">${ownedInPool}</span>
						</button>
					</div>

					<div class="yyjl-search-box">
						${ICON_SEARCH_SVG}
						<input class="yyjl-search-input" type="text" placeholder="搜索武将名或 ID..." autocomplete="off" data-role="search" />
						<button type="button" class="yyjl-search-clear is-hidden" data-role="search-clear" aria-label="清除搜索">
							${ICON_CLOSE_SVG}
						</button>
					</div>
				</div>

				<div class="yyjl-pool-grid-scroll yyjl-thin-scroll" data-role="scroll">
					<div class="yyjl-pool-grid" data-role="grid"></div>
				</div>

				<div class="yyjl-pool-foot-note">
					<span data-role="foot-summary">共 ${pool.length} 名可抽取武将</span>
					<span>全池等概率随机</span>
				</div>
			</div>
		</div>
	`;

	const scrollEl = mask.querySelector('[data-role="scroll"]');
	const gridEl = mask.querySelector('[data-role="grid"]');
	const searchInput = mask.querySelector('[data-role="search"]');
	const searchClear = mask.querySelector('[data-role="search-clear"]');
	const footSummary = mask.querySelector('[data-role="foot-summary"]');

	const createCardNode = charId => {
		const owned = ownedSet.has(charId);
		const rarityMeta = getRarityMeta(getCharacterRarity(lib, game, charId));
		const name = lib.translate?.[charId] || charId;
		const card = document.createElement('div');
		card.className = `yyjl-pool-card ${owned ? 'is-owned' : 'is-locked'}`;
		card.dataset.sfx = 'tick';
		card.title = `${name}（${rarityMeta.label} · 点击或右键查看武将资料）`;

		let nativeBtn = null;
		try {
			if (ui?.create?.button) {
				nativeBtn = ui.create.button(charId, 'character', card, true);
				nativeBtn.classList.add('longcharacter');
			} else {
				card.textContent = name;
			}
		} catch {
			card.textContent = name;
		}

		if (owned) {
			const badge = document.createElement('span');
			badge.className = 'yyjl-pool-corner-badge';
			badge.textContent = '已拥有';
			card.appendChild(badge);
		}

		card.addEventListener('click', e => openNativeCharDetail(nativeBtn, charId, e));
		card.addEventListener('contextmenu', e => {
			e.preventDefault();
			e.stopPropagation();
			openNativeCharDetail(nativeBtn, charId, e);
		});
		return card;
	};

	const appendChunk = (size = CHUNK_SIZE) => {
		if (renderedCount >= currentList.length) return;
		const end = Math.min(currentList.length, renderedCount + size);
		const frag = document.createDocumentFragment();
		for (let i = renderedCount; i < end; i++) {
			frag.appendChild(createCardNode(currentList[i]));
		}
		gridEl.appendChild(frag);
		renderedCount = end;
	};

	const renderGrid = () => {
		let list = pool;
		if (filterTab === 'owned') list = list.filter(id => ownedSet.has(id));
		else if (filterTab === 'unowned') list = list.filter(id => !ownedSet.has(id));

		const kw = keyword.trim().toLowerCase();
		searchClear.classList.toggle('is-hidden', !kw);
		if (kw) {
			list = list.filter(id => {
				const name = (lib.translate?.[id] || id).toLowerCase();
				return name.includes(kw) || id.toLowerCase().includes(kw);
			});
		}

		currentList = list;
		renderedCount = 0;
		gridEl.innerHTML = '';
		scrollEl.scrollTop = 0;
		footSummary.textContent = `当前筛选 ${list.length} / ${pool.length} 名可抽取武将`;

		mask.querySelectorAll('[data-tab]').forEach(btn => {
			btn.classList.toggle('is-active', btn.dataset.tab === filterTab);
		});

		if (!list.length) {
			gridEl.innerHTML = '<div class="yyjl-pool-empty">未找到符合条件的武将</div>';
			return;
		}
		appendChunk(CHUNK_SIZE);
	};

	scrollEl.addEventListener('scroll', () => {
		if (renderedCount >= currentList.length) return;
		if (scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 240) {
			appendChunk(CHUNK_SIZE);
		}
	});

	mask.querySelectorAll('[data-tab]').forEach(btn => {
		btn.addEventListener('click', () => {
			filterTab = btn.dataset.tab;
			renderGrid();
		});
	});

	searchInput.addEventListener('keydown', e => e.stopPropagation());
	searchInput.addEventListener('input', () => {
		keyword = searchInput.value;
		renderGrid();
	});
	searchClear.addEventListener('click', () => {
		keyword = '';
		searchInput.value = '';
		renderGrid();
		searchInput.focus();
	});

	mask.querySelector('[data-act="close"]')?.addEventListener('click', closeModal);
	mask.addEventListener('click', e => {
		if (e.target === mask) closeModal();
	});

	window.addEventListener('keydown', onKeyDown);
	document.body.appendChild(mask);
	renderGrid();
}

/**
 * 星轨跃迁记录弹窗（极简无框表格式列表，仅 1px hairline 分隔）
 */
function openGachaHistoryModal(lib, profile) {
	const history = profile?.history || [];
	const mask = document.createElement('div');
	mask.className = 'yyjl-gacha-modal-mask';

	const closeModal = () => {
		window.removeEventListener('keydown', onKeyDown);
		mask.remove();
	};
	const onKeyDown = e => {
		if (e.key === 'Escape') closeModal();
	};

	const formatDate = ts => {
		try {
			const d = new Date(ts);
			const pad = n => String(n).padStart(2, '0');
			return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
		} catch {
			return '';
		}
	};

	const rowsHtml = history.length
		? history
				.slice(0, 80)
				.map(entry => {
					const rar = getRarityMeta(entry.rarity);
					const rarId = rar?.id || 'common';
					const name = escapeHtml(lib.translate?.[entry.charId] || entry.charId);
					const srcLabel = entry.source === 'starter' ? '初始卡包' : '五连跃迁';
					const legendMark = rarId === 'legend' ? ICON_LEGEND_MARK_SVG : '';
					const statusHtml = entry.isNew
						? '<span class="yyjl-history-new-tag">NEW</span>'
						: `<span class="yyjl-history-dup">重复 +${entry.refund || DUPLICATE_REFUND} 钻</span>`;
					return `
						<div class="yyjl-history-row">
							<span class="yyjl-history-rarity yyjl-history-rarity--${rarId}">
								${legendMark}
								<span>${rar.label}</span>
							</span>
							<span class="yyjl-history-name">${name}</span>
							<span class="yyjl-history-source">${srcLabel}</span>
							<span class="yyjl-history-status">${statusHtml}</span>
							<span class="yyjl-history-time">${formatDate(entry.at)}</span>
						</div>
					`;
				})
				.join('')
		: '<div class="yyjl-pool-empty">暂无跃迁记录</div>';

	mask.innerHTML = `
		<div class="yyjl-modal-shell yyjl-modal-shell--history" role="dialog" aria-modal="true">
			<div class="yyjl-modal-header">
				<div class="yyjl-modal-header-left">
					<div class="yyjl-modal-title-row">
						<h3 class="yyjl-modal-title">星轨跃迁记录</h3>
						<span class="yyjl-modal-title-count">累计 ${profile?.totalPulls || 0} 抽</span>
					</div>
					<p class="yyjl-modal-subtitle">仅展示最近 80 条跃迁明细 · 重复武将已自动返还 ${DUPLICATE_REFUND} 永夜晶钻</p>
				</div>
				<button type="button" class="yyjl-modal-close" data-act="close">
					<span>关闭</span>
					${ICON_CLOSE_SVG}
				</button>
			</div>
			<div class="yyjl-modal-body">
				<div class="yyjl-history-table-head" aria-hidden="true">
					<span>品级</span>
					<span>武将</span>
					<span>来源</span>
					<span class="yyjl-history-col-right">结果</span>
					<span class="yyjl-history-col-right">时间</span>
				</div>
				<div class="yyjl-history-scroll yyjl-thin-scroll">
					${rowsHtml}
				</div>
			</div>
		</div>
	`;

	mask.querySelector('[data-act="close"]')?.addEventListener('click', closeModal);
	mask.addEventListener('click', e => {
		if (e.target === mask) closeModal();
	});
	window.addEventListener('keydown', onKeyDown);
	document.body.appendChild(mask);
}

/**
 * 核心交互舞台：4 个初始卡包 或 5 连抽卡包手动滑动撕开演出
 * （完整保留原版流星演出、卡包材质、滑动撕开物理与粒子音效；仅同步字体、布局、按钮与背景）
 */
export function showPackTearStage({
	lib = defaultLib,
	game = defaultGame,
	mode = 'five_pull',
	packs = [],
	profile,
	highestRarityMeta = null,
	pullSummary = null,
	onComplete,
	onPullAgain,
}) {
	installYyjlUiSfx(lib);
	document.querySelectorAll('.yyjl-gacha-tear-overlay').forEach(el => el.remove());

	const overlay = document.createElement('div');
	overlay.className = 'yyjl-gacha-overlay yyjl-gacha-tear-overlay';

	const isStarter = mode === 'starter';
	const totalPacks = packs.length;
	const openedFlags = packs.map(p => Boolean(p.opened));
	let openedCount = openedFlags.filter(Boolean).length;
	let autoTearing = false;

	overlay.innerHTML = `
		<canvas class="yyjl-gacha-bg-canvas" data-role="bg-canvas"></canvas>
		${ASTROLABE_SVG}
		<canvas class="yyjl-gacha-fx-canvas" data-role="fx-canvas"></canvas>
		<div class="yyjl-gacha-shell">
			<header class="yyjl-gacha-topbar">
				<div class="yyjl-gacha-brand">
					<span class="yyjl-gacha-brand-eyebrow">${isStarter ? 'STARTER BOOSTER PACKS' : 'FIVE-PULL WARP STAGE'}</span>
					<span class="yyjl-gacha-brand-sep" aria-hidden="true"></span>
					<span class="yyjl-gacha-brand-title">${isStarter ? '永夜启程 · 初始四包启封' : '永夜星轨 · 五连跃迁启封'}</span>
				</div>
				<div class="yyjl-gacha-top-right">
					<div class="yyjl-gacha-stat-item" data-role="dia-pill">
						${DIAMOND_SVG}
						<span class="yyjl-gacha-stat-label">永夜晶钻</span>
						<span class="yyjl-gacha-stat-val" data-role="dia-val">${formatNum(profile?.diamonds ?? 0)}</span>
					</div>
					<span class="yyjl-topbar-vsep" data-role="tear-all-sep" aria-hidden="true"></span>
					<button type="button" class="yyjl-topbar-action-btn" data-act="tear-all">
						${ICON_BOLT_SVG}
						<span>一键顺序撕开</span>
					</button>
				</div>
			</header>

			<section class="yyjl-tear-stage">
				<div class="yyjl-tear-header">
					<h2 class="yyjl-tear-title">
						${isStarter ? '滑动撕开四个专属卡包，集结你的初始将池' : '按住鼠标左右滑动封口，亲手撕开你的星轨卡包'}
					</h2>
					<p class="yyjl-tear-sub">
						${
							isStarter
								? ''//永夜之始 · 杏雅三国 · 风雨如晦 · 武将修改 各随机 1 名武将（可单包慢撕，也可一笔横扫连撕）
								: ''//支持单包慢撕感受光效，也可按住鼠标一笔横扫连撕五包；揭晓后点击或右键卡片可查看完整本体武将资料
						}
					</p>
				</div>

				<div class="yyjl-gacha-packs-row" data-role="packs-row"></div>

				<div class="yyjl-tear-footer" data-role="stage-footer"></div>
			</section>
		</div>
	`;

	document.body.appendChild(overlay);

	const bgCanvas = overlay.querySelector('[data-role="bg-canvas"]');
	const fxCanvas = overlay.querySelector('[data-role="fx-canvas"]');
	const packsRow = overlay.querySelector('[data-role="packs-row"]');
	const stageFooter = overlay.querySelector('[data-role="stage-footer"]');
	const tearAllBtn = overlay.querySelector('[data-act="tear-all"]');
	const tearAllSep = overlay.querySelector('[data-role="tear-all-sep"]');

	const destroyBg = mountStarfieldCanvas(bgCanvas);
	const particles = createParticleEngine(fxCanvas);

	const cleanupAndClose = cb => {
		destroyBg();
		particles.destroy();
		overlay.remove();
		cb?.();
	};

	const renderFooter = () => {
		const allDone = openedCount >= totalPacks;
		if (tearAllBtn) {
			tearAllBtn.classList.toggle('is-hidden', allDone);
			tearAllBtn.disabled = autoTearing;
		}
		if (tearAllSep) {
			tearAllSep.classList.toggle('is-hidden', allDone);
		}
		if (!allDone) {
			stageFooter.innerHTML = `
				<div class="yyjl-tear-status">
					<span>已撕开 <strong class="is-accent">${openedCount} / ${totalPacks}</strong> 个卡包</span>
					<span class="yyjl-tear-status-sep" aria-hidden="true"></span>
					<span class="yyjl-tear-status-tip">在卡包封口虚线处按住左右滑动即可撕开（双击单个卡包可快速启封）</span>
				</div>
				<div class="yyjl-tear-actions">
					<button type="button" class="yyjl-secondary-btn" data-act="footer-tear-all" ${autoTearing ? 'disabled' : ''}>
						${ICON_BOLT_SVG}
						<span>全部撕开</span>
					</button>
				</div>
			`;
			stageFooter.querySelector('[data-act="footer-tear-all"]')?.addEventListener('click', triggerTearAll);
			return;
		}

		if (isStarter) {
			stageFooter.innerHTML = `
				<div class="yyjl-tear-status">
					<span>初始 <strong class="is-accent">4</strong> 名出战武将已全部集结完毕</span>
					<span class="yyjl-tear-status-sep" aria-hidden="true"></span>
					<span class="yyjl-tear-status-tip">每周还将额外赠送 5 名永夜之境限免武将供你出战</span>
				</div>
				<div class="yyjl-tear-actions">
					<button type="button" class="yyjl-primary-btn" data-act="finish">
						<span>进入永夜大厅</span>
					</button>
				</div>
			`;
			stageFooter.querySelector('[data-act="finish"]')?.addEventListener('click', () => {
				commitStarterPacks(lib, game, profile);
				cleanupAndClose(onComplete);
			});
		} else {
			const newCnt = pullSummary?.newCount ?? packs.filter(p => p.isNew).length;
			const refundSum = pullSummary?.totalRefund ?? packs.reduce((s, p) => s + (p.refund || 0), 0);
			const canPullAgain = typeof onPullAgain === 'function' && (profile?.diamonds || 0) >= FIVE_PULL_COST;
			stageFooter.innerHTML = `
				<div class="yyjl-tear-status">
					<span>本次五连收获：<strong class="is-accent">新解锁 ${newCnt} 名武将</strong></span>
					${
						refundSum > 0
							? `<span class="yyjl-tear-status-sep" aria-hidden="true"></span><span>重复返还 <strong>+${refundSum} 钻</strong></span>`
							: ''
					}
					<span class="yyjl-tear-status-sep" aria-hidden="true"></span>
					<span>当前余额 <strong>${formatNum(profile?.diamonds ?? 0)} 钻</strong></span>
				</div>
				<div class="yyjl-tear-actions">
					<button type="button" class="yyjl-secondary-btn" data-act="finish" data-sfx="back">返回跃迁大厅</button>
					${
						typeof onPullAgain === 'function'
							? `<button type="button" class="yyjl-primary-btn" data-act="again" data-sfx="none" data-sfx-denied="1" ${canPullAgain ? '' : 'disabled'}>
								<span>再来五连</span>
								<span class="yyjl-warp-cost-sep" aria-hidden="true"></span>
								<span class="yyjl-warp-cost-group">${DIAMOND_SVG}<span>${FIVE_PULL_COST}</span></span>
							</button>`
							: ''
					}
				</div>
			`;
			stageFooter.querySelector('[data-act="again"]')?.addEventListener('click', () => {
				if (!canPullAgain) return;
				cleanupAndClose(onPullAgain);
			});
			stageFooter.querySelector('[data-act="finish"]')?.addEventListener('click', () => {
				cleanupAndClose(onComplete);
			});
		}
	};

	const packControllers = [];

	const completeTearForIndex = (idx, dir = 1, skipDelay = false) => {
		const ctrl = packControllers[idx];
		if (!ctrl || ctrl.opened) return;
		ctrl.opened = true;
		openedFlags[idx] = true;
		openedCount = openedFlags.filter(Boolean).length;

		const pack = packs[idx];
		const { slotEl, packEl } = ctrl;
		packEl.dataset.tearDir = String(dir);
		packEl.style.setProperty('--tear-dir', String(dir));
		packEl.style.setProperty('--tear-origin', dir >= 0 ? '100% 100%' : '0% 100%');
		packEl.style.setProperty('--tear-progress', '1');
		packEl.classList.remove('is-tearing');
		packEl.classList.add('is-ripped');

		if (isStarter) {
			markStarterPackOpened(lib, game, profile, idx);
		}

		if (!skipDelay) {
			slotEl.classList.add('is-bursting');
			const rect = slotEl.getBoundingClientRect();
			const cx = rect.left + rect.width * 0.5;
			const cy = rect.top + rect.height * 0.44;
			const burstCount = pack.rarity === 'legend' ? 64 : pack.rarity === 'epic' ? 48 : 34;
			particles.emitBurst(cx, cy, pack.rarityMeta?.particleColors, burstCount);
			YyjlSfx.playRevealChime(pack.rarity, lib);

			setTimeout(() => {
				slotEl.classList.add('is-revealed');
			}, 230);
		} else {
			slotEl.classList.add('is-revealed');
		}

		renderFooter();
	};

	const triggerTearAll = () => {
		if (autoTearing) return;
		autoTearing = true;
		renderFooter();
		const unopenedIndices = packControllers
			.map((c, idx) => (c.opened ? -1 : idx))
			.filter(idx => idx >= 0);

		unopenedIndices.forEach((idx, order) => {
			setTimeout(() => {
				const ctrl = packControllers[idx];
				if (!ctrl || ctrl.opened) return;
				ctrl.packEl.style.setProperty('--tear-dir', '1');
				ctrl.packEl.style.setProperty('--tear-origin', '100% 100%');
				ctrl.packEl.style.setProperty('--tear-progress', '0.55');
				YyjlSfx.playTearTick(0.6, lib);
				setTimeout(() => {
					completeTearForIndex(idx, 1, false);
				}, 110);
			}, order * 220);
		});
	};

	tearAllBtn?.addEventListener('click', triggerTearAll);

	packs.forEach((pack, idx) => {
		const rar = pack.rarityMeta || getRarityMeta(pack.rarity);
		const meta = getCharacterMeta(lib, pack.charId);
		const starsStr = '★'.repeat(rar.stars || 3);

		const slotEl = document.createElement('div');
		slotEl.className = 'yyjl-gacha-pack-slot';
		slotEl.style.setProperty('--pack-idx', String(idx));
		slotEl.style.setProperty('--rarity-color', rar.color);
		slotEl.style.setProperty('--rarity-glow', rar.glow);
		slotEl.style.setProperty('--pillar-beam', rar.beam);

		slotEl.innerHTML = `
			<div class="yyjl-gacha-light-pillar"></div>
			<div class="yyjl-gacha-shockwave"></div>

			<div class="yyjl-gacha-pack theme-${pack.theme || 'starlight'}" data-pack-index="${idx}" data-tear-dir="1">
				<div class="yyjl-gacha-pack-aura"></div>
				<div class="yyjl-gacha-pack-cap">
					<div class="yyjl-gacha-cap-surface">
						<div class="yyjl-gacha-crimp-top"></div>
						<div class="yyjl-gacha-cap-code">YYJL // PACK 0${idx + 1}</div>
						<div class="yyjl-gacha-tear-cue">滑动撕开 →</div>
					</div>
				</div>
				<div class="yyjl-gacha-tear-seam">
					<div class="yyjl-gacha-tear-seam-line"></div>
					<div class="yyjl-gacha-tear-glow"></div>
				</div>
				<div class="yyjl-gacha-pack-body">
					<div class="yyjl-gacha-foil-holo"></div>
					<div class="yyjl-gacha-foil-grain"></div>
					<div class="yyjl-gacha-pack-inner-frame">
						<div class="yyjl-gacha-pack-badge">${escapeHtml(pack.packBadge || '星轨卡包')}</div>
						${buildPackCrestSvg(pack.theme)}
						<div>
							<div class="yyjl-gacha-pack-title">${escapeHtml(pack.packName || '星轨跃迁包')}</div>
							<div class="yyjl-gacha-pack-en">${escapeHtml(pack.packEnName || 'ETERNAL NIGHT')}</div>
						</div>
						<div class="yyjl-gacha-pack-tagline">${escapeHtml(pack.packTagline || '')}</div>
					</div>
					<div class="yyjl-gacha-crimp-bottom"></div>
				</div>
			</div>

			<div class="yyjl-gacha-revealed-card" data-role="revealed-card" data-sfx="tick">
				<div class="yyjl-gacha-revealed-ribbon ${pack.isNew ? 'is-new' : 'is-dup'}">
					${pack.isNew ? 'NEW' : `重复 +${pack.refund || DUPLICATE_REFUND} 钻`}
				</div>
				<div class="yyjl-gacha-revealed-portrait" data-role="portrait" title="点击或右键查看本体武将资料"></div>
				<div class="yyjl-gacha-revealed-footer">
					<div class="yyjl-gacha-revealed-stars">
						<span>${starsStr}</span>
						<span style="font-size:11px;font-weight:600;">${rar.label}</span>
					</div>
					<div class="yyjl-gacha-revealed-name-row">
						<span class="yyjl-gacha-revealed-name" title="${escapeHtml(meta.name)}">${escapeHtml(meta.name)}</span>
						<span class="yyjl-gacha-revealed-meta">${escapeHtml(meta.groupName)} · ${meta.hpText || meta.baseHp}血</span>
					</div>
				</div>
			</div>
		`;

		const packEl = slotEl.querySelector('.yyjl-gacha-pack');
		const portraitHost = slotEl.querySelector('[data-role="portrait"]');
		const revealedCardEl = slotEl.querySelector('[data-role="revealed-card"]');

		let nativeBtn = null;
		try {
			if (ui?.create?.button) {
				nativeBtn = ui.create.button(pack.charId, 'character', portraitHost, true);
				nativeBtn.classList.add('longcharacter');
			} else {
				portraitHost.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-weight:700;">${escapeHtml(meta.name)}</div>`;
			}
		} catch {
			portraitHost.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-weight:700;">${escapeHtml(meta.name)}</div>`;
		}

		revealedCardEl.addEventListener('click', e => openNativeCharDetail(nativeBtn, pack.charId, e));
		revealedCardEl.addEventListener('contextmenu', e => {
			e.preventDefault();
			e.stopPropagation();
			openNativeCharDetail(nativeBtn, pack.charId, e);
		});

		packEl.addEventListener('pointermove', e => {
			if (packControllers[idx].opened || packEl.classList.contains('is-tearing')) return;
			const rect = packEl.getBoundingClientRect();
			const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
			const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
			const tiltY = (nx - 0.5) * 18;
			const tiltX = (0.5 - ny) * 14;
			packEl.style.setProperty('--tilt-x', `${tiltX.toFixed(1)}deg`);
			packEl.style.setProperty('--tilt-y', `${tiltY.toFixed(1)}deg`);
			packEl.style.setProperty('--shine-x', `${(nx * 100).toFixed(1)}%`);
			packEl.style.setProperty('--shine-y', `${(ny * 100).toFixed(1)}%`);
			packEl.style.setProperty('--shine-x-num', String(Math.round(nx * 100)));
		});
		packEl.addEventListener('pointerleave', () => {
			if (packEl.classList.contains('is-tearing')) return;
			packEl.style.setProperty('--tilt-x', '0deg');
			packEl.style.setProperty('--tilt-y', '0deg');
		});

		packEl.addEventListener('dblclick', () => {
			if (!packControllers[idx].opened) {
				completeTearForIndex(idx, 1, false);
			}
		});

		packsRow.appendChild(slotEl);
		packControllers.push({
			idx,
			slotEl,
			packEl,
			opened: false,
			progress: 0,
			lastTickBucket: 0,
		});
	});

	packs.forEach((p, idx) => {
		if (p.opened) {
			completeTearForIndex(idx, 1, true);
		}
	});

	// ===== 统一的滑动撕开引擎（单包慢撕 + 按住一笔横扫多包连撕）—— 保持原版 =====
	let pointerActive = false;
	let activePointerId = null;
	let dragSingleIdx = -1;
	let dragStartX = 0;
	let lastPointerX = 0;
	const sweepEntryX = new Map();

	const applyTearProgress = (ctrl, progress, dir, clientX, clientY) => {
		if (ctrl.opened) return;
		const clamped = Math.max(0, Math.min(1, progress));
		ctrl.progress = clamped;
		ctrl.packEl.classList.add('is-tearing');
		ctrl.packEl.dataset.tearDir = String(dir);
		ctrl.packEl.style.setProperty('--tear-dir', String(dir));
		ctrl.packEl.style.setProperty('--tear-origin', dir >= 0 ? '100% 100%' : '0% 100%');
		ctrl.packEl.style.setProperty('--tear-progress', clamped.toFixed(3));
		ctrl.packEl.style.setProperty('--tilt-x', '4deg');
		ctrl.packEl.style.setProperty('--tilt-y', `${(dir * clamped * 8).toFixed(1)}deg`);

		const bucket = Math.floor(clamped * 5);
		if (bucket > ctrl.lastTickBucket) {
			ctrl.lastTickBucket = bucket;
			YyjlSfx.playTearTick(clamped, lib);
			particles.emitSparks(clientX, clientY, packs[ctrl.idx].rarityMeta?.particleColors, 7);
		} else if (Math.random() < 0.35) {
			particles.emitSparks(clientX, clientY, packs[ctrl.idx].rarityMeta?.particleColors, 2);
		}

		if (clamped >= 0.58) {
			sweepEntryX.delete(ctrl.idx);
			if (dragSingleIdx === ctrl.idx) dragSingleIdx = -1;
			completeTearForIndex(ctrl.idx, dir, false);
		}
	};

	const resetUntornPacks = () => {
		for (const ctrl of packControllers) {
			if (ctrl.opened) continue;
			ctrl.progress = 0;
			ctrl.lastTickBucket = 0;
			ctrl.packEl.classList.remove('is-tearing');
			ctrl.packEl.style.setProperty('--tear-progress', '0');
			ctrl.packEl.style.setProperty('--tilt-x', '0deg');
			ctrl.packEl.style.setProperty('--tilt-y', '0deg');
		}
	};

	packsRow.addEventListener('pointerdown', e => {
		if (e.button !== undefined && e.button !== 0) return;
		if (e.target.closest('.yyjl-gacha-revealed-card')) return;
		pointerActive = true;
		activePointerId = e.pointerId;
		dragStartX = e.clientX;
		lastPointerX = e.clientX;
		sweepEntryX.clear();

		const packDom = e.target.closest('.yyjl-gacha-pack');
		dragSingleIdx = packDom ? Number(packDom.dataset.packIndex) : -1;
		try {
			packsRow.setPointerCapture(e.pointerId);
		} catch {}
	});

	packsRow.addEventListener('pointermove', e => {
		if (!pointerActive || e.pointerId !== activePointerId) return;
		const dxFromLast = e.clientX - lastPointerX;
		lastPointerX = e.clientX;
		const moveDir = dxFromLast < 0 ? -1 : 1;

		if (dragSingleIdx >= 0 && packControllers[dragSingleIdx] && !packControllers[dragSingleIdx].opened) {
			const ctrl = packControllers[dragSingleIdx];
			const rect = ctrl.packEl.getBoundingClientRect();
			const delta = e.clientX - dragStartX;
			const dir = delta < 0 ? -1 : 1;
			const prog = Math.abs(delta) / Math.max(84, rect.width * 0.72);
			const seamY = rect.top + 58;
			applyTearProgress(ctrl, prog, dir, e.clientX, seamY);
		}

		for (const ctrl of packControllers) {
			if (ctrl.opened || ctrl.idx === dragSingleIdx) continue;
			const rect = ctrl.packEl.getBoundingClientRect();
			const inX = e.clientX >= rect.left - 14 && e.clientX <= rect.right + 14;
			const inY = e.clientY >= rect.top - 26 && e.clientY <= rect.bottom + 10;
			if (inX && inY) {
				if (!sweepEntryX.has(ctrl.idx)) {
					sweepEntryX.set(ctrl.idx, e.clientX);
				}
				const entryX = sweepEntryX.get(ctrl.idx);
				const delta = e.clientX - entryX;
				const dir = delta === 0 ? moveDir : delta < 0 ? -1 : 1;
				const prog = Math.abs(delta) / Math.max(66, rect.width * 0.56);
				applyTearProgress(ctrl, prog, dir, e.clientX, rect.top + 58);
			}
		}
	});

	const endPointer = e => {
		if (!pointerActive || (activePointerId !== null && e.pointerId !== activePointerId)) return;
		pointerActive = false;
		activePointerId = null;
		dragSingleIdx = -1;
		sweepEntryX.clear();
		resetUntornPacks();
	};
	packsRow.addEventListener('pointerup', endPointer);
	packsRow.addEventListener('pointercancel', endPointer);

	renderFooter();

	// 五连抽完整保留原版星穹流星前导动画
	if (!isStarter && highestRarityMeta) {
		playMeteorIntro(overlay, highestRarityMeta);
	}

	return overlay;
}

let lastGachaShowcaseIds = new Set();

/**
 * 「永夜星轨 · 跃迁新篇」主界面（第六批重构：16:9 非对称双区主舞台）
 */
export function showGachaHubView({ lib = defaultLib, game = defaultGame, onClose }) {
	installYyjlUiSfx(lib);
	document.querySelectorAll('.yyjl-gacha-hub-overlay').forEach(el => el.remove());

	const overlay = document.createElement('div');
	overlay.className = 'yyjl-gacha-overlay yyjl-gacha-hub-overlay';
	document.body.appendChild(overlay);

	let destroyBg = null;

	const cleanupAndClose = () => {
		destroyBg?.();
		overlay.remove();
		onClose?.();
	};

	const renderHub = () => {
		destroyBg?.();
		const profile = loadGachaProfile(lib);
		const pool = getGachaPool(lib);
		const scope = getGachaPoolScope(lib);
		const shortScopeLabel = getShortScopeLabel(scope);
		const ownedSet = new Set(profile.ownedCharacters);
		const ownedInPool = pool.filter(id => ownedSet.has(id)).length;
		const canPull = profile.diamonds >= FIVE_PULL_COST && pool.length > 0;

		// 每次进入/刷新抽卡界面时，从当前卡池随机抽取最多 4 名武将展示（尽量避开上一批）
		const freshCandidates = pool.filter(id => !lastGachaShowcaseIds.has(id));
		const pickSource = freshCandidates.length >= 4 ? [...freshCandidates] : [...pool];
		const showcaseIds = [];
		const targetCount = Math.min(4, pickSource.length);
		for (let i = 0; i < targetCount; i++) {
			const randIdx = i + Math.floor(Math.random() * (pickSource.length - i));
			[pickSource[i], pickSource[randIdx]] = [pickSource[randIdx], pickSource[i]];
			showcaseIds.push(pickSource[i]);
		}
		lastGachaShowcaseIds = new Set(showcaseIds);

		overlay.innerHTML = `
			<canvas class="yyjl-gacha-bg-canvas" data-role="bg-canvas"></canvas>
			${ASTROLABE_SVG}
			<div class="yyjl-gacha-shell">
				<header class="yyjl-gacha-topbar">
					<div class="yyjl-gacha-brand">
						<span class="yyjl-gacha-brand-eyebrow">ETERNAL NIGHT WARP</span>
						<span class="yyjl-gacha-brand-sep" aria-hidden="true"></span>
						<span class="yyjl-gacha-brand-title">永夜星轨 · 跃迁新篇</span>
					</div>
					<div class="yyjl-gacha-top-right">
						<div class="yyjl-gacha-stat-item" title="通关《永夜将临》一幕奖 ${ACT_CLEAR_REWARD_PULLS[1]} 抽（${ACT_CLEAR_REWARD_DIAMONDS[1]} 钻）、二幕奖 ${ACT_CLEAR_REWARD_PULLS[2]} 抽（${ACT_CLEAR_REWARD_DIAMONDS[2]} 钻）、三幕奖 ${ACT_CLEAR_REWARD_PULLS[3]} 抽（${ACT_CLEAR_REWARD_DIAMONDS[3]} 钻），共 ${CLEAR_REWARD_DIAMONDS} 钻">
							${DIAMOND_SVG}
							<span class="yyjl-gacha-stat-label">永夜晶钻</span>
							<span class="yyjl-gacha-stat-val">${formatNum(profile.diamonds)}</span>
						</div>
						<span class="yyjl-topbar-vsep" aria-hidden="true"></span>
						<div class="yyjl-gacha-stat-item" title="当前卡池已集齐武将 / 当前卡池总武将">
							<span class="yyjl-gacha-stat-label">已集齐</span>
							<span class="yyjl-gacha-stat-val yyjl-gacha-stat-val--sub">
								<strong>${ownedInPool}</strong> / <span>${pool.length}</span>
							</span>
						</div>
						<span class="yyjl-topbar-vsep" aria-hidden="true"></span>
						<button type="button" class="yyjl-exit-btn" data-act="close">
							<span>返回永夜大厅</span>
							${ICON_CLOSE_SVG}
						</button>
					</div>
				</header>

				<section class="yyjl-gacha-main">
					<article class="yyjl-gacha-info-board">
						<div class="yyjl-gacha-pool-kicker">
							<span class="yyjl-gacha-pool-kicker-accent">常驻星轨跃迁</span>
							<span class="yyjl-gacha-pool-kicker-dot" aria-hidden="true"></span>
							<span class="yyjl-gacha-pool-kicker-scope">${escapeHtml(shortScopeLabel)}</span>
						</div>
						<div class="yyjl-gacha-title-group">
							<h1 class="yyjl-gacha-hero-title">众将集结 · 永夜星匣</h1>
							<div class="yyjl-gacha-short-rule" aria-hidden="true"></div>
							<p class="yyjl-gacha-hero-desc">
								消耗永夜晶钻开启五连星轨跃迁，手动滑动撕开五枚星匣卡包，将新武将永久纳入抽卡模式出战阵容。卡池默认同步当前游戏将池，可于左下「卡池设置」随时调整。
							</p>
						</div>
					</article>

					<div class="yyjl-gacha-showcase-zone">
						<div class="yyjl-gacha-showcase-fan" data-role="showcase-fan"></div>
						<div class="yyjl-gacha-showcase-caption">
							<span>已永久拥有 <strong>${profile.ownedCharacters.length}</strong> 名武将</span>
							<span class="yyjl-gacha-caption-dot" aria-hidden="true">·</span>
							<span>累计跃迁 <strong>${profile.totalPulls}</strong> 次</span>
							<span class="yyjl-gacha-caption-dot" aria-hidden="true">·</span>
							<span>点击卡面查看技能</span>
						</div>
					</div>
				</section>

				<footer class="yyjl-gacha-footer">
					<div class="yyjl-gacha-footer-left">
						<button type="button" class="yyjl-secondary-btn" data-act="pool-preview">
							${ICON_GRID_SVG}
							<span>查看卡池详情</span>
							<span class="yyjl-secondary-btn-num">(${pool.length})</span>
						</button>
						<button type="button" class="yyjl-secondary-btn" data-act="pool-cfg">
							${ICON_SLIDERS_SVG}
							<span>卡池设置</span>
						</button>
						<button type="button" class="yyjl-secondary-btn" data-act="history">
							${ICON_CLOCK_SVG}
							<span>跃迁记录</span>
						</button>
					</div>
					<div class="yyjl-gacha-footer-right">
						${
							!canPull
								? `<span class="yyjl-gacha-shortage-hint">晶钻不足，还差 ${formatNum(Math.max(0, FIVE_PULL_COST - profile.diamonds))} 钻</span>`
								: ''
						}
						<button type="button" class="yyjl-primary-btn" data-act="pull-five" data-sfx="none" data-sfx-denied="1" ${canPull ? '' : 'disabled'}>
							<span>五连跃迁</span>
							<span class="yyjl-warp-cost-sep" aria-hidden="true"></span>
							<span class="yyjl-warp-cost-group">
								${DIAMOND_SVG}
								<span>${FIVE_PULL_COST}</span>
							</span>
						</button>
					</div>
				</footer>
			</div>
		`;

		const bgCanvas = overlay.querySelector('[data-role="bg-canvas"]');
		destroyBg = mountStarfieldCanvas(bgCanvas);

		// 渲染右侧本体原生立绘扇
		const fanHost = overlay.querySelector('[data-role="showcase-fan"]');
		showcaseIds.forEach(charId => {
			const slot = document.createElement('div');
			slot.className = 'yyjl-gacha-showcase-card';
			slot.dataset.sfx = 'tick';
			slot.title = `${lib.translate?.[charId] || charId}（点击查看本体武将资料）`;
			let nativeBtn = null;
			try {
				if (ui?.create?.button) {
					nativeBtn = ui.create.button(charId, 'character', slot, true);
					nativeBtn.classList.add('longcharacter');
				}
			} catch {}
			slot.addEventListener('click', e => openNativeCharDetail(nativeBtn, charId, e));
			slot.addEventListener('contextmenu', e => {
				e.preventDefault();
				e.stopPropagation();
				openNativeCharDetail(nativeBtn, charId, e);
			});
			fanHost.appendChild(slot);
		});

		const openPoolCfg = () =>
			openGachaPoolConfigModal({
				lib,
				game,
				onSaved: () => renderHub(),
			});

		const startFivePull = () => {
			const latestProfile = loadGachaProfile(lib);
			const pullRes = executeFivePull(lib, game, latestProfile);
			if (!pullRes.ok) {
				YyjlSfx.play('denied', lib);
				renderHub();
				return;
			}
			YyjlSfx.play('warp', lib);
			showPackTearStage({
				lib,
				game,
				mode: 'five_pull',
				packs: pullRes.results,
				profile: latestProfile,
				highestRarityMeta: pullRes.highestRarityMeta,
				pullSummary: pullRes,
				onComplete: () => renderHub(),
				onPullAgain: () => startFivePull(),
			});
		};

		overlay.querySelector('[data-act="pool-cfg"]')?.addEventListener('click', openPoolCfg);
		overlay.querySelector('[data-act="pool-preview"]')?.addEventListener('click', () => {
			openPoolPreviewModal(lib, game, profile);
		});
		overlay.querySelector('[data-act="history"]')?.addEventListener('click', () => {
			openGachaHistoryModal(lib, profile);
		});
		overlay.querySelector('[data-act="close"]')?.addEventListener('click', cleanupAndClose);
		overlay.querySelector('[data-act="pull-five"]')?.addEventListener('click', startFivePull);
	};

	renderHub();
	return overlay;
}
