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
	UP_PITY_THRESHOLD,
	UP_PACK_BONUS_RATE,
	UP_CHAR_BONUS_RATE,
	UP_PITY_CHAR_CHANCE,
	MIN_GACHA_POOL_SIZE,
	STARDUST_PER_DUPLICATE,
	STARDUST_EXCHANGE_COST,
	YONGYE_PACK_IDS,
	GACHA_POOL_SCOPE_LABELS,
	isCustomGachaPoolEnabled,
	getGachaPool,
	getGachaPoolDetails,
	getGachaPoolScope,
	setGachaPoolScope,
	getGachaCustomPacks,
	setGachaCustomPacks,
	getPackValidCharacters,
	listAllSelectableGachaPacks,
	getCharacterRarity,
	getRarityMeta,
	loadGachaProfile,
	setGachaUpTarget,
	getGachaUpStatus,
	exchangeCharacterWithStardust,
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
const ICON_STARDUST_SVG = `<svg class="yyjl-gacha-stardust-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 2.5L14.6 9.4L21.5 12L14.6 14.6L12 21.5L9.4 14.6L2.5 12L9.4 9.4Z"/></svg>`;
const ICON_TARGET_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`;
const ICON_EDIT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M16.5 3.5l4 4L8 20H4v-4L16.5 3.5z"/></svg>`;

function formatPercent(rate) {
	return `${+(Number(rate || 0) * 100).toFixed(2)}%`;
}

function getHistorySourceLabel(source) {
	const map = {
		starter: '初始卡包',
		five_pull: '五连跃迁',
		up_pack_rate: 'UP 包提升',
		up_char_rate: 'UP 单将直出',
		up_pity: 'UP 保底',
		up_pity_char: 'UP 保底命中',
		up_guaranteed: '大保底命中',
		pool_pity: '兜底未拥有',
		stardust_exchange: '星屑兑换',
	};
	return map[source] || '五连跃迁';
}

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
 * 底池范围设置弹窗（默认 3 档底池；扩展设置开启原版自定义将包后显示第 4 档）
 */
export function openGachaPoolConfigModal({ lib = defaultLib, game = defaultGame, onSaved } = {}) {
	installYyjlUiSfx(lib);
	document.querySelectorAll('.yyjl-gacha-pool-cfg-mask').forEach(el => el.remove());

	const customEnabled = isCustomGachaPoolEnabled(lib);
	let draftScope = getGachaPoolScope(lib);
	if (!customEnabled && draftScope === 'custom') draftScope = 'inherit';
	const draftCustomSet = new Set(getGachaCustomPacks(lib));
	const allPacks = listAllSelectableGachaPacks(lib);

	const mask = document.createElement('div');
	mask.className = 'yyjl-gacha-modal-mask yyjl-gacha-pool-cfg-mask';

	const allScopeMeta = [
		{
			id: 'inherit',
			name: '当前游戏将池（默认）',
			desc: '继承本体武将设置与禁将规则，并与当前 UP 将包同步生效。',
		},
		{
			id: 'yongye_only',
			name: '仅永夜之境武将',
			desc: '基础底池限定为永夜四包，并与当前 UP 将包同步生效。',
		},
		{
			id: 'all',
			name: '全部已载入武将',
			desc: '从游戏内所有已载入的非隐藏、非 Boss 武将包中抽取，并与 UP 将包同步生效。',
		},
		{
			id: 'custom',
			name: '自定义勾选将包（自由模式）',
			desc: '已在扩展设置中开启原版自由勾选功能，可手动限定底池包含的武将包（不触发 30 将底池保护）。',
		},
	];
	const scopeMeta = customEnabled ? allScopeMeta : allScopeMeta.filter(s => s.id !== 'custom');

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
						<h3 class="yyjl-modal-title">底池范围设置</h3>
					</div>
					<p class="yyjl-modal-subtitle">调整星轨跃迁的基础底池（与 UP 定轨解耦）；常规底池不足 ${MIN_GACHA_POOL_SIZE} 名时自动补入永夜四包兜底</p>
				</div>
				<button type="button" class="yyjl-modal-close" data-act="close">
					<span>关闭</span>
					${ICON_CLOSE_SVG}
				</button>
			</div>
			<div class="yyjl-modal-body yyjl-modal-body--scroll">
				<div class="yyjl-cfg-summary-line">
					<div>
						当前预览有效卡池：<span class="yyjl-cfg-summary-count" data-role="preview-count">0</span> 名可抽取武将
					</div>
					<span class="yyjl-cfg-summary-note" data-role="summary-note">${
						customEnabled
							? '底池 + UP 包同步生效 · 原版自定义将包已开启'
							: '底池 + UP 包同步生效 · 原版自定义将包可在扩展设置中开启'
					}</span>
				</div>
				<div class="yyjl-cfg-scope-grid${scopeMeta.length === 3 ? ' is-three-cols' : ''}" data-role="scope-grid" role="radiogroup" aria-label="底池范围选项"></div>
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
				<button type="button" class="yyjl-primary-btn" data-act="save">保存底池配置</button>
			</div>
		</div>
	`;

	const previewCountEl = mask.querySelector('[data-role="preview-count"]');
	const summaryNoteEl = mask.querySelector('[data-role="summary-note"]');
	const scopeGridEl = mask.querySelector('[data-role="scope-grid"]');
	const customCollapseEl = mask.querySelector('[data-role="custom-collapse"]');
	const packSelCountEl = mask.querySelector('[data-role="pack-sel-count"]');
	const packGridEl = mask.querySelector('[data-role="pack-grid"]');

	const syncView = () => {
		const details = getGachaPoolDetails(lib, {
			scopeOverride: draftScope,
			customPacksOverride: Array.from(draftCustomSet),
		});
		previewCountEl.textContent = String(details.pool.length);
		if (summaryNoteEl) {
			if (details.minPoolProtected) {
				summaryNoteEl.textContent = `底池仅 ${details.rawBaseCount} 名，已自动补入永夜四包（底池保护）`;
			} else {
				summaryNoteEl.textContent = customEnabled
					? '底池 + UP 包同步生效 · 原版自定义将包已开启'
					: '底池 + UP 包同步生效 · 原版自定义将包可在扩展设置中开启';
			}
		}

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

		const isCustom = customEnabled && draftScope === 'custom';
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
		if (customEnabled) {
			setGachaCustomPacks(lib, game, Array.from(draftCustomSet));
		}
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
 * UP 定轨设置弹窗（左：单选 1 个 UP 将包；右：可选指定该包内 1 名 UP 武将）
 */
export function openGachaUpConfigModal({ lib = defaultLib, game = defaultGame, onSaved } = {}) {
	installYyjlUiSfx(lib);
	document.querySelectorAll('.yyjl-gacha-up-cfg-mask').forEach(el => el.remove());

	const profile = loadGachaProfile(lib);
	const ownedSet = new Set(profile.ownedCharacters || []);
	const allPacks = listAllSelectableGachaPacks(lib).map(p => {
		const chars = getPackValidCharacters(lib, p.id);
		const owned = chars.filter(id => ownedSet.has(id)).length;
		return { ...p, chars, owned, total: chars.length };
	});

	let draftPackId = profile.upPackId && allPacks.some(p => p.id === profile.upPackId) ? profile.upPackId : null;
	let draftCharId = draftPackId && profile.upCharId ? profile.upCharId : null;
	let packKeyword = '';
	let charKeyword = '';
	let renderedCharCount = 0;
	let currentCharList = [];
	const CHAR_CHUNK = 48;

	const mask = document.createElement('div');
	mask.className = 'yyjl-gacha-modal-mask yyjl-gacha-up-cfg-mask';

	const closeModal = () => {
		window.removeEventListener('keydown', onKeyDown);
		mask.remove();
	};
	const onKeyDown = e => {
		if (e.key === 'Escape') closeModal();
	};

	const packRateStr = formatPercent(UP_PACK_BONUS_RATE);
	const charRateStr = formatPercent(UP_CHAR_BONUS_RATE);
	const pityChanceStr = formatPercent(UP_PITY_CHAR_CHANCE);

	mask.innerHTML = `
		<div class="yyjl-modal-shell yyjl-modal-shell--up" role="dialog" aria-modal="true">
			<div class="yyjl-modal-header">
				<div class="yyjl-modal-header-left">
					<div class="yyjl-modal-title-row">
						<h3 class="yyjl-modal-title">UP 定轨设置</h3>
						<span class="yyjl-modal-title-count">当前保底 ${profile.upPity || 0} / ${UP_PITY_THRESHOLD}</span>
					</div>
					<p class="yyjl-modal-subtitle">选择 1 个 UP 将包与可选 1 名包内 UP 武将；底池与 UP 包同步生效，切换 UP 将包保留 ${UP_PITY_THRESHOLD} 抽进度</p>
				</div>
				<button type="button" class="yyjl-modal-close" data-act="close">
					<span>关闭</span>
					${ICON_CLOSE_SVG}
				</button>
			</div>
			<div class="yyjl-modal-body yyjl-up-modal-body">
				<div class="yyjl-up-modal-grid">
					<div class="yyjl-up-col">
						<div class="yyjl-up-col-head">
							<span class="yyjl-up-col-title">① 选择 UP 将包（单选）</span>
							<span class="yyjl-up-col-sub">永夜四包置顶</span>
						</div>
						<div class="yyjl-up-search-row">
							<div class="yyjl-search-box">
								${ICON_SEARCH_SVG}
								<input class="yyjl-search-input" type="text" placeholder="搜索将包名或 ID..." autocomplete="off" data-role="pack-search" />
							</div>
						</div>
						<div class="yyjl-up-pack-list yyjl-thin-scroll" data-role="pack-list"></div>
					</div>
					<div class="yyjl-up-col">
						<div class="yyjl-up-col-head">
							<span class="yyjl-up-col-title" data-role="char-col-title">② 指定包内 UP 武将（可选）</span>
							<span class="yyjl-up-col-sub">未拥有优先 · 右键查资料</span>
						</div>
						<div class="yyjl-up-search-row">
							<div class="yyjl-search-box">
								${ICON_SEARCH_SVG}
								<input class="yyjl-search-input" type="text" placeholder="搜索该将包内武将..." autocomplete="off" data-role="char-search" />
							</div>
							<button type="button" class="yyjl-up-clear-char-btn" data-act="clear-char">不指定单将</button>
						</div>
						<div class="yyjl-up-char-scroll yyjl-thin-scroll" data-role="char-scroll">
							<div class="yyjl-up-char-grid" data-role="char-grid"></div>
						</div>
					</div>
				</div>
				<div class="yyjl-up-rules-bar">
					<span>UP 包每抽提升 <strong>+${packRateStr}</strong> · 指定 UP 单将额外 <strong>+${charRateStr}</strong></span>
					<span>${
						UP_PITY_CHAR_CHANCE >= 1
							? `每 <strong>${UP_PITY_THRESHOLD} 抽</strong>必出 UP 未拥有；已指定未拥有 UP 武将时 <strong>100% 必出</strong>且仅出该武将重置保底`
							: `每 <strong>${UP_PITY_THRESHOLD} 抽</strong>必出 UP 包未拥有（提前出重置）；保底触发 <strong>${pityChanceStr}</strong> 命中指定将，歪则下次 <strong>100% 大保底</strong>`
					}</span>
				</div>
			</div>
			<div class="yyjl-modal-footer yyjl-modal-footer--split">
				<button type="button" class="yyjl-secondary-btn" data-act="clear-all" data-sfx="back">清空 UP 定轨</button>
				<div class="yyjl-modal-footer-right">
					<button type="button" class="yyjl-secondary-btn" data-act="close">取消</button>
					<button type="button" class="yyjl-primary-btn" data-act="save">保存 UP 定轨</button>
				</div>
			</div>
		</div>
	`;

	const packSearchInput = mask.querySelector('[data-role="pack-search"]');
	const charSearchInput = mask.querySelector('[data-role="char-search"]');
	const packListEl = mask.querySelector('[data-role="pack-list"]');
	const charColTitleEl = mask.querySelector('[data-role="char-col-title"]');
	const charScrollEl = mask.querySelector('[data-role="char-scroll"]');
	const charGridEl = mask.querySelector('[data-role="char-grid"]');

	const createUpCharCard = charId => {
		const isSelected = draftCharId === charId;
		const isOwned = ownedSet.has(charId);
		const name = lib.translate?.[charId] || charId;
		const card = document.createElement('div');
		card.className = `yyjl-up-char-card${isSelected ? ' is-selected' : ''}${isOwned ? ' is-owned-dim' : ''}`;
		card.dataset.sfx = 'tick';
		card.title = `${name}（左键定轨 / 右键查看本体资料）`;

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

		if (isSelected) {
			const badge = document.createElement('span');
			badge.className = 'yyjl-showcase-up-badge';
			badge.textContent = '已定轨';
			card.appendChild(badge);
		} else if (isOwned) {
			const badge = document.createElement('span');
			badge.className = 'yyjl-pool-corner-badge';
			badge.textContent = '已拥有';
			card.appendChild(badge);
		}

		card.addEventListener('click', () => {
			draftCharId = draftCharId === charId ? null : charId;
			renderCharGrid(true);
		});
		card.addEventListener('contextmenu', e => {
			e.preventDefault();
			e.stopPropagation();
			openNativeCharDetail(nativeBtn, charId, e);
		});
		return card;
	};

	const appendCharChunk = (size = CHAR_CHUNK) => {
		if (renderedCharCount >= currentCharList.length) return;
		const end = Math.min(currentCharList.length, renderedCharCount + size);
		const frag = document.createDocumentFragment();
		for (let i = renderedCharCount; i < end; i++) {
			frag.appendChild(createUpCharCard(currentCharList[i]));
		}
		charGridEl.appendChild(frag);
		renderedCharCount = end;
	};

	const renderCharGrid = (preserveScroll = false) => {
		const prevScroll = preserveScroll ? charScrollEl.scrollTop : 0;
		const activePack = allPacks.find(p => p.id === draftPackId) || null;
		if (!activePack) {
			charColTitleEl.textContent = '② 请先在左侧选择 1 个 UP 将包';
			currentCharList = [];
			renderedCharCount = 0;
			charGridEl.innerHTML = '<div class="yyjl-pool-empty">请先选择 1 个 UP 将包</div>';
			return;
		}
		const plainPackName = String(activePack.labelHtml || activePack.id).replace(/<[^>]+>/g, '');
		charColTitleEl.textContent = `② 指定「${plainPackName}」内 UP 武将（可选）`;

		let list = [...activePack.chars];
		// 未拥有置顶，已定轨项置最前
		list.sort((a, b) => {
			if (a === draftCharId && b !== draftCharId) return -1;
			if (b === draftCharId && a !== draftCharId) return 1;
			const ao = ownedSet.has(a) ? 1 : 0;
			const bo = ownedSet.has(b) ? 1 : 0;
			if (ao !== bo) return ao - bo;
			return 0;
		});

		const kw = charKeyword.trim().toLowerCase();
		if (kw) {
			list = list.filter(id => {
				const n = (lib.translate?.[id] || id).toLowerCase();
				return n.includes(kw) || id.toLowerCase().includes(kw);
			});
		}

		currentCharList = list;
		renderedCharCount = 0;
		charGridEl.innerHTML = '';
		if (!list.length) {
			charGridEl.innerHTML = '<div class="yyjl-pool-empty">未找到匹配的包内武将</div>';
			return;
		}
		appendCharChunk(Math.max(CHAR_CHUNK, preserveScroll ? Math.min(list.length, renderedCharCount + 96) : CHAR_CHUNK));
		charScrollEl.scrollTop = prevScroll;
	};

	const renderPackList = () => {
		const prevScroll = packListEl.scrollTop;
		const kw = packKeyword.trim().toLowerCase();
		const filtered = allPacks.filter(p => {
			if (!kw) return true;
			const plain = String(p.labelHtml || p.id).replace(/<[^>]+>/g, '').toLowerCase();
			return plain.includes(kw) || p.id.toLowerCase().includes(kw);
		});

		if (!filtered.length) {
			packListEl.innerHTML = '<div class="yyjl-pool-empty">未找到匹配的武将包</div>';
			return;
		}

		packListEl.innerHTML = filtered
			.map(p => {
				const active = draftPackId === p.id;
				const isFull = p.total > 0 && p.owned >= p.total;
				return `
					<button type="button" class="yyjl-up-pack-row${active ? ' is-active' : ''}" data-pick-pack="${escapeHtml(p.id)}">
						<span class="yyjl-up-pack-info">
							<span class="yyjl-up-pack-name-line">
								<span class="yyjl-up-pack-name">${p.labelHtml}</span>
								${p.isYongye ? '<span class="yyjl-up-pack-tag yyjl-up-pack-tag--yy">永夜</span>' : ''}
							</span>
							<span class="yyjl-up-pack-progress">已收集 ${p.owned} / ${p.total}</span>
						</span>
						${isFull ? '<span class="yyjl-up-pack-full">已集齐</span>' : ''}
					</button>
				`;
			})
			.join('');
		packListEl.scrollTop = prevScroll;

		packListEl.querySelectorAll('[data-pick-pack]').forEach(btn => {
			btn.addEventListener('click', () => {
				const pid = btn.dataset.pickPack;
				if (draftPackId !== pid) {
					draftPackId = pid;
					draftCharId = null;
					charKeyword = '';
					charSearchInput.value = '';
				}
				renderPackList();
				renderCharGrid(false);
			});
		});
	};

	charScrollEl.addEventListener('scroll', () => {
		if (renderedCharCount >= currentCharList.length) return;
		if (charScrollEl.scrollTop + charScrollEl.clientHeight >= charScrollEl.scrollHeight - 240) {
			appendCharChunk(CHAR_CHUNK);
		}
	});

	packSearchInput.addEventListener('keydown', e => e.stopPropagation());
	packSearchInput.addEventListener('input', () => {
		packKeyword = packSearchInput.value;
		renderPackList();
	});
	charSearchInput.addEventListener('keydown', e => e.stopPropagation());
	charSearchInput.addEventListener('input', () => {
		charKeyword = charSearchInput.value;
		renderCharGrid(false);
	});

	mask.querySelector('[data-act="clear-char"]')?.addEventListener('click', () => {
		draftCharId = null;
		renderCharGrid(true);
	});
	mask.querySelector('[data-act="clear-all"]')?.addEventListener('click', () => {
		draftPackId = null;
		draftCharId = null;
		renderPackList();
		renderCharGrid(false);
	});
	mask.querySelector('[data-act="save"]')?.addEventListener('click', () => {
		setGachaUpTarget(lib, game, { upPackId: draftPackId, upCharId: draftCharId });
		closeModal();
		onSaved?.();
	});
	mask.querySelectorAll('[data-act="close"]').forEach(btn => btn.addEventListener('click', closeModal));
	mask.addEventListener('click', e => {
		if (e.target === mask) closeModal();
	});

	window.addEventListener('keydown', onKeyDown);
	document.body.appendChild(mask);
	renderPackList();
	renderCharGrid(false);
}

/**
 * 永夜星屑自选兑换弹窗（消耗 25 枚星屑精准解锁当前有效卡池任意未拥有武将）
 */
export function openStardustExchangeModal({ lib = defaultLib, game = defaultGame, onExchanged } = {}) {
	installYyjlUiSfx(lib);
	document.querySelectorAll('.yyjl-gacha-stardust-mask').forEach(el => el.remove());

	let filterTab = 'all'; // all | up | yongye
	let keyword = '';
	let currentList = [];
	let renderedCount = 0;
	const CHUNK_SIZE = 48;

	const mask = document.createElement('div');
	mask.className = 'yyjl-gacha-modal-mask yyjl-gacha-stardust-mask';

	const closeModal = () => {
		window.removeEventListener('keydown', onKeyDown);
		mask.remove();
	};
	const onKeyDown = e => {
		if (e.key === 'Escape') closeModal();
	};

	const yongyeSet = new Set();
	for (const pid of YONGYE_PACK_IDS) {
		for (const cid of getPackValidCharacters(lib, pid)) yongyeSet.add(cid);
	}

	mask.innerHTML = `
		<div class="yyjl-modal-shell yyjl-modal-shell--stardust" role="dialog" aria-modal="true">
			<div class="yyjl-modal-header">
				<div class="yyjl-modal-header-left">
					<div class="yyjl-modal-title-row">
						<h3 class="yyjl-modal-title">永夜星屑兑换</h3>
						<span class="yyjl-modal-title-count" data-role="unowned-count">可兑换 0 名未拥有武将</span>
					</div>
					<p class="yyjl-modal-subtitle">抽到重复武将返 ${DUPLICATE_REFUND} 钻并赠 ${STARDUST_PER_DUPLICATE} 枚星屑 · 满 ${STARDUST_EXCHANGE_COST} 枚可自选解锁任意未拥有武将（右键查看本体资料）</p>
				</div>
				<button type="button" class="yyjl-modal-close" data-act="close">
					<span>关闭</span>
					${ICON_CLOSE_SVG}
				</button>
			</div>
			<div class="yyjl-modal-body">
				<div class="yyjl-stardust-banner">
					<div class="yyjl-stardust-balance">
						<span class="yyjl-gacha-stat-label">当前持有星屑</span>
						<span class="yyjl-stardust-balance-num" data-role="sd-balance">0</span>
						<span class="yyjl-stardust-balance-desc" data-role="sd-hint"></span>
					</div>
					<div class="yyjl-stardust-cost-pill">
						<span>兑换标准</span>
						<strong>${STARDUST_EXCHANGE_COST} 星屑 / 武将</strong>
					</div>
				</div>

				<div class="yyjl-pool-toolbar">
					<div class="yyjl-chip-group" data-role="tabs">
						<button type="button" class="yyjl-filter-chip is-active" data-tab="all"><span>全部未拥有</span></button>
						<button type="button" class="yyjl-filter-chip" data-tab="up"><span>当前 UP 将包</span></button>
						<button type="button" class="yyjl-filter-chip" data-tab="yongye"><span>仅永夜四包</span></button>
					</div>

					<div class="yyjl-search-box">
						${ICON_SEARCH_SVG}
						<input class="yyjl-search-input" type="text" placeholder="搜索可兑换武将名或 ID..." autocomplete="off" data-role="search" />
						<button type="button" class="yyjl-search-clear is-hidden" data-role="search-clear" aria-label="清除搜索">
							${ICON_CLOSE_SVG}
						</button>
					</div>
				</div>

				<div class="yyjl-pool-grid-scroll yyjl-thin-scroll" data-role="scroll">
					<div class="yyjl-pool-grid" data-role="grid"></div>
				</div>
			</div>
		</div>
	`;

	const unownedCountEl = mask.querySelector('[data-role="unowned-count"]');
	const sdBalanceEl = mask.querySelector('[data-role="sd-balance"]');
	const sdHintEl = mask.querySelector('[data-role="sd-hint"]');
	const scrollEl = mask.querySelector('[data-role="scroll"]');
	const gridEl = mask.querySelector('[data-role="grid"]');
	const searchInput = mask.querySelector('[data-role="search"]');
	const searchClear = mask.querySelector('[data-role="search-clear"]');

	const renderAll = () => {
		const profile = loadGachaProfile(lib);
		const poolDetails = getGachaPoolDetails(lib, { profile });
		const ownedSet = new Set(profile.ownedCharacters || []);
		const upSet = new Set(poolDetails.upPackChars || []);
		const stardust = profile.stardust || 0;
		const canAfford = stardust >= STARDUST_EXCHANGE_COST;

		const allUnowned = poolDetails.pool.filter(id => !ownedSet.has(id));
		unownedCountEl.textContent = `可兑换 ${allUnowned.length} 名未拥有武将`;
		sdBalanceEl.textContent = formatNum(stardust);
		sdHintEl.textContent = canAfford
			? `可立即自选兑换 ${Math.floor(stardust / STARDUST_EXCHANGE_COST)} 名未拥有武将`
			: `还差 ${STARDUST_EXCHANGE_COST - stardust} 枚星屑可兑换 1 名自选未拥有武将`;

		let list = allUnowned;
		if (filterTab === 'up') list = list.filter(id => upSet.has(id));
		else if (filterTab === 'yongye') list = list.filter(id => yongyeSet.has(id));

		const kw = keyword.trim().toLowerCase();
		searchClear.classList.toggle('is-hidden', !kw);
		if (kw) {
			list = list.filter(id => {
				const name = (lib.translate?.[id] || id).toLowerCase();
				return name.includes(kw) || id.toLowerCase().includes(kw);
			});
		}

		mask.querySelectorAll('[data-tab]').forEach(btn => {
			btn.classList.toggle('is-active', btn.dataset.tab === filterTab);
		});

		currentList = list;
		renderedCount = 0;
		gridEl.innerHTML = '';
		scrollEl.scrollTop = 0;

		const createExchangeCard = charId => {
			const name = lib.translate?.[charId] || charId;
			const plainName = String(name).replace(/<[^>]+>/g, '');
			const card = document.createElement('div');
			card.className = `yyjl-pool-card yyjl-exchange-card${canAfford ? '' : ' is-cannot-afford'}`;
			card.dataset.sfx = 'tick';
			card.title = `${plainName}（左键兑换 · 右键查看本体资料）`;

			let nativeBtn = null;
			try {
				if (ui?.create?.button) {
					nativeBtn = ui.create.button(charId, 'character', card, true);
					nativeBtn.classList.add('longcharacter');
				} else {
					card.textContent = plainName;
				}
			} catch {
				card.textContent = plainName;
			}

			if (charId === profile.upCharId) {
				const b = document.createElement('span');
				b.className = 'yyjl-showcase-up-badge';
				b.textContent = '定轨 UP';
				card.appendChild(b);
			} else if (upSet.has(charId)) {
				const b = document.createElement('span');
				b.className = 'yyjl-showcase-up-badge yyjl-showcase-up-badge--pack';
				b.textContent = 'UP包';
				card.appendChild(b);
			}

			const foot = document.createElement('div');
			foot.className = 'yyjl-exchange-card-foot';
			foot.innerHTML = `<span class="yyjl-exchange-pill">${
				canAfford ? `兑换 · ${STARDUST_EXCHANGE_COST} 星屑` : `差 ${STARDUST_EXCHANGE_COST - stardust} 星屑`
			}</span>`;
			card.appendChild(foot);

			card.addEventListener('click', () => {
				if (!canAfford) {
					YyjlSfx.play('denied', lib);
					return;
				}
				if (!confirm(`确定消耗 ${STARDUST_EXCHANGE_COST} 枚永夜星屑，永久解锁「${plainName}」吗？`)) {
					return;
				}
				const res = exchangeCharacterWithStardust(lib, game, charId);
				if (res.ok) {
					YyjlSfx.playRevealChime(res.rarity || 'legend', lib);
					onExchanged?.(res);
					renderAll();
				} else {
					YyjlSfx.play('denied', lib);
				}
			});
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
				frag.appendChild(createExchangeCard(currentList[i]));
			}
			gridEl.appendChild(frag);
			renderedCount = end;
		};

		scrollEl.onscroll = () => {
			if (renderedCount >= currentList.length) return;
			if (scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 240) {
				appendChunk(CHUNK_SIZE);
			}
		};

		if (!list.length) {
			gridEl.innerHTML = `<div class="yyjl-pool-empty">${
				filterTab === 'up' && !poolDetails.upPackId ? '尚未设置 UP 将包' : '当前筛选下暂无未拥有武将'
			}</div>`;
			return;
		}
		appendChunk(CHUNK_SIZE);
	};

	mask.querySelectorAll('[data-tab]').forEach(btn => {
		btn.addEventListener('click', () => {
			filterTab = btn.dataset.tab;
			renderAll();
		});
	});
	searchInput.addEventListener('keydown', e => e.stopPropagation());
	searchInput.addEventListener('input', () => {
		keyword = searchInput.value;
		renderAll();
	});
	searchClear.addEventListener('click', () => {
		keyword = '';
		searchInput.value = '';
		renderAll();
		searchInput.focus();
	});
	mask.querySelector('[data-act="close"]')?.addEventListener('click', closeModal);
	mask.addEventListener('click', e => {
		if (e.target === mask) closeModal();
	});

	window.addEventListener('keydown', onKeyDown);
	document.body.appendChild(mask);
	renderAll();
}

/**
 * 当前卡池一览弹窗（顶部四项跃迁规则条 + 筛选搜索栏 + 内部增量滚动本体武将网格）
 */
function openPoolPreviewModal(lib, game, profile) {
	const poolDetails = getGachaPoolDetails(lib, { profile });
	const pool = poolDetails.pool;
	const scope = poolDetails.effectiveScope;
	const scopeLabel = GACHA_POOL_SCOPE_LABELS[scope] || GACHA_POOL_SCOPE_LABELS.inherit;
	const upStatus = getGachaUpStatus(lib, profile);
	const upPackSet = new Set(upStatus.upPackChars || []);
	const ownedSet = new Set(profile?.ownedCharacters || []);
	const ownedInPool = pool.filter(id => ownedSet.has(id)).length;
	const upPlainName = upStatus.upPackLabelHtml ? String(upStatus.upPackLabelHtml).replace(/<[^>]+>/g, '') : '';

	let filterTab = 'all'; // all | up | unowned | owned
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

	const packRateStr = formatPercent(UP_PACK_BONUS_RATE);
	const charRateStr = formatPercent(UP_CHAR_BONUS_RATE);

	mask.innerHTML = `
		<div class="yyjl-modal-shell yyjl-modal-shell--pool" role="dialog" aria-modal="true">
			<div class="yyjl-modal-header">
				<div class="yyjl-modal-header-left">
					<div class="yyjl-modal-title-row">
						<h3 class="yyjl-modal-title">当前卡池一览</h3>
						<span class="yyjl-modal-title-count">已收集 ${ownedInPool} / ${pool.length}</span>
					</div>
					<p class="yyjl-modal-subtitle">${escapeHtml(scopeLabel)}${
						upPlainName ? ` + UP 将包（${escapeHtml(upPlainName)}）` : ''
					} · 点击或右键任意武将查看本体资料</p>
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
					<div class="yyjl-gacha-rule-cell">
						<span class="yyjl-gacha-rule-label">重复返还</span>
						<span class="yyjl-gacha-rule-value">+${DUPLICATE_REFUND} 钻 · +${STARDUST_PER_DUPLICATE} 星屑</span>
					</div>
					<div class="yyjl-gacha-rule-cell">
						<span class="yyjl-gacha-rule-label">UP 提升</span>
						<span class="yyjl-gacha-rule-value">包 +${packRateStr} · 将 +${charRateStr}</span>
					</div>
					<div class="yyjl-gacha-rule-cell">
						<span class="yyjl-gacha-rule-label">保底机制</span>
						<span class="yyjl-gacha-rule-value">${UP_PITY_THRESHOLD} 抽必出 UP 未拥有</span>
					</div>
				</div>

				<div class="yyjl-pool-toolbar">
					<div class="yyjl-chip-group" data-role="tabs">
						<button type="button" class="yyjl-filter-chip is-active" data-tab="all">
							<span>全部</span>
							<span class="yyjl-chip-num">${pool.length}</span>
						</button>
						${
							upStatus.hasUpPack
								? `<button type="button" class="yyjl-filter-chip" data-tab="up">
									<span>当前 UP 包</span>
									<span class="yyjl-chip-num">${upStatus.upPackTotalCount}</span>
								</button>`
								: ''
						}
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
					<span>底池 ∪ UP 包 · ${UP_PITY_THRESHOLD} 抽必出 UP 未拥有</span>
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

		if (upStatus.upCharId === charId) {
			const upTag = document.createElement('span');
			upTag.className = 'yyjl-showcase-up-badge';
			upTag.textContent = '定轨 UP';
			card.appendChild(upTag);
		} else if (upPackSet.has(charId)) {
			const upTag = document.createElement('span');
			upTag.className = 'yyjl-showcase-up-badge yyjl-showcase-up-badge--pack';
			upTag.textContent = 'UP包';
			card.appendChild(upTag);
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
		if (filterTab === 'up') list = list.filter(id => upPackSet.has(id));
		else if (filterTab === 'owned') list = list.filter(id => ownedSet.has(id));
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
					const srcLabel = getHistorySourceLabel(entry.source);
					const legendMark = rarId === 'legend' ? ICON_LEGEND_MARK_SVG : '';
					const sdNum = Number(entry.stardust || 0);
					let statusHtml;
					if (entry.source === 'stardust_exchange') {
						statusHtml = `<span class="yyjl-history-new-tag">兑换 -${Math.abs(sdNum || STARDUST_EXCHANGE_COST)} 星屑</span>`;
					} else if (entry.isNew) {
						statusHtml = '<span class="yyjl-history-new-tag">NEW</span>';
					} else {
						statusHtml = `<span class="yyjl-history-dup">+${entry.refund || DUPLICATE_REFUND} 钻${
							sdNum > 0 ? ` · +${sdNum} 星屑` : ''
						}</span>`;
					}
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
					<p class="yyjl-modal-subtitle">仅展示最近 80 条记录 · 重复武将已自动返还 ${DUPLICATE_REFUND} 钻并赠 ${STARDUST_PER_DUPLICATE} 枚永夜星屑</p>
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
						${isStarter ? '滑动撕开四个专属卡包，集结你的初始将池' : '滑动撕开星轨卡包'}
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
			const stardustSum =
				pullSummary?.totalStardustEarned ?? packs.reduce((s, p) => s + (p.stardustGain || 0), 0);
			const canPullAgain = typeof onPullAgain === 'function' && (profile?.diamonds || 0) >= FIVE_PULL_COST;
			stageFooter.innerHTML = `
				<div class="yyjl-tear-status">
					<span>本次五连收获：<strong class="is-accent">新解锁 ${newCnt} 名武将</strong></span>
					${
						refundSum > 0
							? `<span class="yyjl-tear-status-sep" aria-hidden="true"></span><span>重复返还 <strong>+${refundSum} 钻${
									stardustSum > 0 ? ` · +${stardustSum} 星屑` : ''
							  }</strong></span>`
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
					${
						pack.isNew
							? pack.triggeredUpPity
								? 'UP 保底 · NEW'
								: 'NEW'
							: `重复 +${pack.refund || DUPLICATE_REFUND} 钻${pack.stardustGain ? ` · +${pack.stardustGain} 星屑` : ''}`
					}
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
	// 清掉可能残留的主屏/结算遮罩（如远征终局结算），避免高层级弹窗盖住祈愿界面
	document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());

	let destroyBg = null;

	const cleanupAndClose = () => {
		destroyBg?.();
		overlay.remove();
		onClose?.();
	};

	const renderHub = () => {
		destroyBg?.();
		const profile = loadGachaProfile(lib);
		const poolDetails = getGachaPoolDetails(lib, { profile });
		const pool = poolDetails.pool;
		const scope = poolDetails.effectiveScope;
		const shortScopeLabel = getShortScopeLabel(scope);
		const upStatus = getGachaUpStatus(lib, profile);
		const upPackSet = new Set(upStatus.upPackChars || []);
		const ownedSet = new Set(profile.ownedCharacters);
		const ownedInPool = pool.filter(id => ownedSet.has(id)).length;
		const canPull = profile.diamonds >= FIVE_PULL_COST && pool.length > 0;
		const stardust = profile.stardust || 0;
		const canExchangeStardust = stardust >= STARDUST_EXCHANGE_COST;

		// 扇形展示区：若已指定 UP 武将则优先置 1 号位；其余槽位优先展示当前 UP 将包武将，再由底池补足至 4 名
		const showcaseIds = [];
		const usedShowcase = new Set();
		const pushShowcase = id => {
			if (!id || usedShowcase.has(id) || showcaseIds.length >= 4) return;
			usedShowcase.add(id);
			showcaseIds.push(id);
		};

		if (upStatus.upCharId) {
			pushShowcase(upStatus.upCharId);
		}
		if (upStatus.hasUpPack) {
			const upFresh = upStatus.upPackChars.filter(id => !usedShowcase.has(id) && !lastGachaShowcaseIds.has(id));
			const upSource = upFresh.length >= 3 ? [...upFresh] : upStatus.upPackChars.filter(id => !usedShowcase.has(id));
			for (let i = 0; i < upSource.length && showcaseIds.length < 4; i++) {
				const r = i + Math.floor(Math.random() * (upSource.length - i));
				[upSource[i], upSource[r]] = [upSource[r], upSource[i]];
				pushShowcase(upSource[i]);
			}
		}
		if (showcaseIds.length < 4) {
			const freshCandidates = pool.filter(id => !usedShowcase.has(id) && !lastGachaShowcaseIds.has(id));
			const pickSource =
				freshCandidates.length >= 4 - showcaseIds.length
					? [...freshCandidates]
					: pool.filter(id => !usedShowcase.has(id));
			for (let i = 0; i < pickSource.length && showcaseIds.length < 4; i++) {
				const r = i + Math.floor(Math.random() * (pickSource.length - i));
				[pickSource[i], pickSource[r]] = [pickSource[r], pickSource[i]];
				pushShowcase(pickSource[i]);
			}
		}
		lastGachaShowcaseIds = new Set(showcaseIds);

		const upPackPlainName = upStatus.upPackLabelHtml
			? String(upStatus.upPackLabelHtml).replace(/<[^>]+>/g, '')
			: '';
		const upCharPlainName = upStatus.upCharId
			? String(lib.translate?.[upStatus.upCharId] || upStatus.upCharId).replace(/<[^>]+>/g, '')
			: '';
		const pityPercent = Math.min(100, Math.round((upStatus.upPity / UP_PITY_THRESHOLD) * 100));
		const packRateStr = formatPercent(UP_PACK_BONUS_RATE);
		const charRateStr = formatPercent(UP_CHAR_BONUS_RATE);

		let pityRemainHtml;
		if (!upStatus.hasUpPack) {
			pityRemainHtml = '暂未定轨 UP 将包 · <strong>保底水位已保留</strong>';
		} else if (upStatus.upPackUnownedCount <= 0) {
			pityRemainHtml = `<strong>${escapeHtml(upPackPlainName)}</strong> 已全收集 · 保底将兜底全池未拥有`;
		} else if (upStatus.upCharId && !upStatus.upCharOwned && UP_PITY_CHAR_CHANCE >= 1) {
			pityRemainHtml = `再跃迁 <strong>${upStatus.pityRemaining}</strong> 次必出指定 UP「${escapeHtml(upCharPlainName)}」`;
		} else {
			pityRemainHtml = `再跃迁 <strong>${upStatus.pityRemaining}</strong> 次必出「${escapeHtml(upPackPlainName)}」未拥有武将`;
		}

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
						<button type="button" class="yyjl-gacha-stat-btn${canExchangeStardust ? ' is-ready' : ''}" data-act="stardust" title="重复武将额外赠 ${STARDUST_PER_DUPLICATE} 枚永夜星屑，满 ${STARDUST_EXCHANGE_COST} 枚可自选兑换任意未拥有武将">
							${ICON_STARDUST_SVG}
							<span class="yyjl-gacha-stat-label">永夜星屑</span>
							<span class="yyjl-gacha-stat-val">${formatNum(stardust)}</span>
							${canExchangeStardust ? '<span class="yyjl-stardust-dot" aria-hidden="true"></span>' : ''}
						</button>
						<span class="yyjl-topbar-vsep" aria-hidden="true"></span>
						<div class="yyjl-gacha-stat-item" title="当前有效卡池已集齐武将 / 当前有效卡池总武将">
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
							<span class="yyjl-gacha-pool-kicker-accent">星轨 UP 跃迁</span>
							<span class="yyjl-gacha-pool-kicker-dot" aria-hidden="true"></span>
							<span class="yyjl-gacha-pool-kicker-scope">${escapeHtml(shortScopeLabel)}</span>
							${
								poolDetails.minPoolProtected
									? `<span class="yyjl-pool-protect-tag" title="底池不足 ${MIN_GACHA_POOL_SIZE} 名，已自动补入永夜四包">已补入永夜四包</span>`
									: ''
							}
						</div>
						<div class="yyjl-gacha-title-group">
							<h1 class="yyjl-gacha-hero-title">众将集结 · 永夜星匣</h1>
							<div class="yyjl-gacha-short-rule" aria-hidden="true"></div>
							<p class="yyjl-gacha-hero-desc">
								底池与自选 UP 将包同步生效，UP 武将获得概率提升；重复武将返还 ${DUPLICATE_REFUND} 钻并赠 ${STARDUST_PER_DUPLICATE} 枚永夜星屑，满 ${STARDUST_EXCHANGE_COST} 枚可自选兑换任意未拥有武将。
							</p>
						</div>

						<div class="yyjl-up-section">
							<div class="yyjl-up-head">
								<span class="yyjl-up-head-label">
									${ICON_TARGET_SVG}
									<span>UP 定轨星轨</span>
								</span>
								<button type="button" class="yyjl-up-edit-btn" data-act="up-cfg">
									${ICON_EDIT_SVG}
									<span>更换 UP</span>
								</button>
							</div>

							<div class="yyjl-up-targets">
								<button type="button" class="yyjl-up-slot${upStatus.hasUpPack ? ' is-set' : ''}" data-act="up-cfg" title="点击更换 UP 将包">
									<span class="yyjl-up-slot-kicker">
										<span>UP 将包</span>
										<span class="yyjl-up-rate-tag">${upStatus.hasUpPack ? `+${packRateStr}` : '—'}</span>
									</span>
									<span class="yyjl-up-slot-main">
										<span class="yyjl-up-slot-name${upStatus.hasUpPack ? '' : ' is-empty'}">${
											upStatus.hasUpPack ? escapeHtml(upPackPlainName) : '未设置 UP 将包'
										}</span>
										<span class="yyjl-up-slot-sub">${
											upStatus.hasUpPack ? `${upStatus.upPackOwnedCount} / ${upStatus.upPackTotalCount}` : '点击选择'
										}</span>
									</span>
								</button>

								<button type="button" class="yyjl-up-slot${upStatus.upCharId ? ' is-set' : ''}" data-act="up-cfg" title="点击指定包内 1 名 UP 武将">
									<span class="yyjl-up-slot-kicker">
										<span>UP 武将</span>
										<span class="yyjl-up-rate-tag">${upStatus.upCharId ? `+${charRateStr}` : '—'}</span>
									</span>
									<span class="yyjl-up-slot-main">
										<span class="yyjl-up-slot-name${upStatus.upCharId ? '' : ' is-empty'}">${
											upStatus.upCharId
												? escapeHtml(upCharPlainName)
												: upStatus.hasUpPack
													? '未指定单将'
													: '需先选 UP 包'
										}</span>
										<span class="yyjl-up-slot-sub">${
											upStatus.upCharId ? (upStatus.upCharOwned ? '已拥有' : '未拥有') : '可选'
										}</span>
									</span>
								</button>
							</div>

							<div class="yyjl-pity-block">
								<div class="yyjl-pity-row">
									<span class="yyjl-pity-title">
										<span>UP 必出未拥有保底</span>
										${upStatus.upCharGuaranteed ? '<span class="yyjl-pity-guar-badge">大保底就绪</span>' : ''}
									</span>
									<span class="yyjl-pity-num">
										<strong>${upStatus.upPity}</strong> / ${UP_PITY_THRESHOLD}
									</span>
								</div>
								<div class="yyjl-pity-track" role="progressbar" aria-valuemin="0" aria-valuemax="${UP_PITY_THRESHOLD}" aria-valuenow="${upStatus.upPity}">
									<div class="yyjl-pity-fill" style="width:${pityPercent}%"></div>
								</div>
								<div class="yyjl-pity-foot">
									<span>${pityRemainHtml}</span>
									<span>切包保留进度</span>
								</div>
							</div>
						</div>
					</article>

					<div class="yyjl-gacha-showcase-zone">
						<div class="yyjl-gacha-showcase-fan" data-role="showcase-fan"></div>
						<div class="yyjl-gacha-showcase-caption">
							<span>已永久拥有 <strong>${profile.ownedCharacters.length}</strong> 名武将</span>
							<span class="yyjl-gacha-caption-dot" aria-hidden="true">·</span>
							<span>累计跃迁 <strong>${profile.totalPulls}</strong> 次</span>
							<span class="yyjl-gacha-caption-dot" aria-hidden="true">·</span>
							<span>${
								upStatus.upCharId && !upStatus.upCharOwned && UP_PITY_CHAR_CHANCE >= 1
									? `提前出指定 UP 武将才重置 ${UP_PITY_THRESHOLD} 抽保底`
									: `提前出 UP 包未拥有则重置 ${UP_PITY_THRESHOLD} 抽保底`
							}</span>
						</div>
					</div>
				</section>

				<footer class="yyjl-gacha-footer">
					<div class="yyjl-gacha-footer-left">
						<button type="button" class="yyjl-secondary-btn" data-act="pool-preview">
							${ICON_GRID_SVG}
							<span>卡池详情</span>
							<span class="yyjl-secondary-btn-num">(${pool.length})</span>
						</button>
						<button type="button" class="yyjl-secondary-btn${canExchangeStardust ? ' is-highlight' : ''}" data-act="stardust">
							${ICON_STARDUST_SVG}
							<span>星屑兑换</span>
							<span class="yyjl-secondary-btn-num">(${stardust}/${STARDUST_EXCHANGE_COST})</span>
						</button>
						<button type="button" class="yyjl-secondary-btn" data-act="pool-cfg">
							${ICON_SLIDERS_SVG}
							<span>底池设置</span>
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

		// 渲染右侧本体原生立绘扇（定轨 UP 武将与 UP 将包角标）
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
			if (upStatus.upCharId && charId === upStatus.upCharId) {
				const tag = document.createElement('span');
				tag.className = 'yyjl-showcase-up-badge';
				tag.textContent = '定轨 UP';
				slot.appendChild(tag);
			} else if (upPackSet.has(charId)) {
				const tag = document.createElement('span');
				tag.className = 'yyjl-showcase-up-badge yyjl-showcase-up-badge--pack';
				tag.textContent = 'UP 将包';
				slot.appendChild(tag);
			}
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

		const openUpCfg = () =>
			openGachaUpConfigModal({
				lib,
				game,
				onSaved: () => renderHub(),
			});

		const openStardust = () =>
			openStardustExchangeModal({
				lib,
				game,
				onExchanged: () => renderHub(),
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

		overlay.querySelectorAll('[data-act="up-cfg"]').forEach(el => el.addEventListener('click', openUpCfg));
		overlay.querySelectorAll('[data-act="stardust"]').forEach(el => el.addEventListener('click', openStardust));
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
