/**
 * 《永夜将临》统一程序化 Web Audio 音效引擎与作用域按钮音效委托器
 * - 零外部音频文件依赖、零加载延迟、自动安全降级
 * - 拥有完全独立的开关（yyjl_ui_sfx）与音量（yyjl_ui_sfx_volume，0~100%），与本体游戏音量解耦
 * - 仅作用于《永夜将临》自身 UI 容器，不干扰无名杀本体其他模式
 */

import { lib as defaultLib } from '../../../../../../noname.js';

export const YYJL_SFX_CONFIG_KEY = 'extension_永夜之境_yyjl_ui_sfx';
export const YYJL_SFX_VOLUME_CONFIG_KEY = 'extension_永夜之境_yyjl_ui_sfx_volume';
const YYJL_SFX_ENABLED_LS_KEY = 'yyjl_ui_sfx_enabled_v1';
const YYJL_SFX_VOLUME_LS_KEY = 'yyjl_ui_sfx_volume_v1';

export const VALID_SFX_TYPES = new Set([
	'warp',
	'embark',
	'confirm',
	'coin',
	'buff',
	'click',
	'tick',
	'back',
	'danger',
	'denied',
	'break',
]);

const YYJL_SCOPE_SELECTOR = [
	'.yyjl-overlay',
	'.yyjl-gacha-overlay',
	'.yyjl-gacha-modal-mask',
	'.yyjl-topbar',
	'.yyjl-v3-modal-backdrop',
	'.yyjl-bg-modal-backdrop',
	'.yyjl-confirm-backdrop',
	'.yyjl-supply-dock',
	'.yyjl-popover',
].join(', ');

const INTERACTIVE_SELECTOR = [
	'[data-sfx]',
	'button',
	'[role="button"]',
	'[role="tab"]',
	'[role="radio"]',
	'[role="option"]',
].join(', ');

const BACK_CLASS_LIST = [
	'yyjl-exit-btn',
	'yyjl-modal-close',
	'yyjl-bg-modal-close',
	'yyjl-popover-close',
	'yyjl-leave-btn',
	'yyjl-sidebar-back',
	'yyjl-search-clear',
	'yyjl-glossary-search-clear',
	'yyjl-reset-filter-btn',
];

const BACK_ACT_SET = new Set([
	'close',
	'cancel',
	'skip',
	'leave',
	'exit',
	'back-lobby',
	'back-step-1',
	'refine-back',
	'close-bg-modal',
	'reset-filters',
	'clear-search',
	'clear-filter',
	'empty-reset',
	'batch-cancel',
	'batch-clear',
]);

const TICK_CLASS_LIST = [
	'yyjl-filter-chip',
	'yyjl-glossary-tab',
	'yyjl-step-btn',
	'yyjl-cfg-scope-card',
	'yyjl-cfg-pack-item',
	'yyjl-cfg-batch-btn',
	'yyjl-picker-tab',
	'yyjl-picker-chip',
	'yyjl-picker-letter',
	'yyjl-bg-option',
	'yyjl-gacha-weekly-chip',
	'yyjl-legend-item',
];

let boundLib = defaultLib;
let audioCtx = null;
let masterGain = null;
let compressor = null;
let noiseBuffer = null;
let delegatedInstalled = false;
const lastPlayedAt = new Map();

function getActiveLib(libArg) {
	return libArg || boundLib || defaultLib;
}

export function isYyjlUiSfxEnabled(libArg) {
	return isYyjlUiSfxSelfEnabled(libArg);
}

export function isYyjlUiSfxSelfEnabled(libArg) {
	const lib = getActiveLib(libArg);
	const cfg = lib?.config;
	if (cfg && cfg[YYJL_SFX_CONFIG_KEY] !== undefined) {
		return cfg[YYJL_SFX_CONFIG_KEY] !== false;
	}
	try {
		const raw = localStorage.getItem(YYJL_SFX_ENABLED_LS_KEY);
		if (raw === '0' || raw === 'false') return false;
	} catch {}
	return true;
}

export function setYyjlUiSfxEnabled(libArg, gameArg, enabled) {
	const val = Boolean(enabled);
	const lib = getActiveLib(libArg);
	if (lib?.config) {
		lib.config[YYJL_SFX_CONFIG_KEY] = val;
	}
	try {
		gameArg?.saveConfig?.(YYJL_SFX_CONFIG_KEY, val);
	} catch {}
	try {
		localStorage.setItem(YYJL_SFX_ENABLED_LS_KEY, val ? '1' : '0');
	} catch {}
	return val;
}

export function getYyjlUiSfxUserVolume(libArg) {
	const lib = getActiveLib(libArg);
	let raw = lib?.config?.[YYJL_SFX_VOLUME_CONFIG_KEY];
	if (raw === undefined || raw === null || raw === '') {
		try {
			const ls = localStorage.getItem(YYJL_SFX_VOLUME_LS_KEY);
			if (ls !== null && ls !== '') raw = ls;
		} catch {}
	}
	const num = Number(raw);
	if (raw === undefined || raw === null || raw === '' || Number.isNaN(num)) {
		return 100;
	}
	return Math.max(0, Math.min(100, Math.round(num)));
}

export function setYyjlUiSfxUserVolume(libArg, gameArg, percent) {
	const clamped = Math.max(0, Math.min(100, Math.round(Number(percent) || 0)));
	const lib = getActiveLib(libArg);
	if (lib?.config) {
		lib.config[YYJL_SFX_VOLUME_CONFIG_KEY] = clamped;
	}
	try {
		gameArg?.saveConfig?.(YYJL_SFX_VOLUME_CONFIG_KEY, clamped);
	} catch {}
	try {
		localStorage.setItem(YYJL_SFX_VOLUME_LS_KEY, String(clamped));
	} catch {}
	return clamped;
}

export function getYyjlSfxVolume(libArg) {
	const lib = getActiveLib(libArg);
	return getYyjlUiSfxUserVolume(lib) / 100;
}

function getAudioChain(libArg) {
	if (!isYyjlUiSfxEnabled(libArg)) return null;
	const vol = getYyjlSfxVolume(libArg);
	if (vol <= 0.001) return null;

	try {
		const AC = window.AudioContext || window.webkitAudioContext;
		if (!AC) return null;
		if (!audioCtx) {
			audioCtx = new AC();
			masterGain = audioCtx.createGain();
			if (typeof audioCtx.createDynamicsCompressor === 'function') {
				compressor = audioCtx.createDynamicsCompressor();
				compressor.threshold.setValueAtTime(-16, audioCtx.currentTime);
				compressor.knee.setValueAtTime(18, audioCtx.currentTime);
				compressor.ratio.setValueAtTime(4, audioCtx.currentTime);
				compressor.attack.setValueAtTime(0.004, audioCtx.currentTime);
				compressor.release.setValueAtTime(0.14, audioCtx.currentTime);
				masterGain.connect(compressor);
				compressor.connect(audioCtx.destination);
			} else {
				masterGain.connect(audioCtx.destination);
			}
		}
		if (audioCtx.state === 'suspended') {
			audioCtx.resume().catch(() => {});
		}
		masterGain.gain.setTargetAtTime(vol, audioCtx.currentTime, 0.008);
		return { ac: audioCtx, out: masterGain };
	} catch {
		return null;
	}
}

function getSharedNoiseBuffer(ac) {
	if (noiseBuffer && noiseBuffer.sampleRate === ac.sampleRate) {
		return noiseBuffer;
	}
	const dur = 0.45;
	const size = Math.floor(ac.sampleRate * dur);
	const buf = ac.createBuffer(1, size, ac.sampleRate);
	const data = buf.getChannelData(0);
	for (let i = 0; i < size; i++) {
		data[i] = Math.random() * 2 - 1;
	}
	noiseBuffer = buf;
	return buf;
}

function jitter(amount = 0.02) {
	return 1 + (Math.random() * 2 - 1) * amount;
}

function shouldThrottle(key, minIntervalMs) {
	const now = performance.now();
	const prev = lastPlayedAt.get(key) || 0;
	if (now - prev < minIntervalMs) return true;
	lastPlayedAt.set(key, now);
	return false;
}

/**
 * 辅助：生成单个柔和包络音符
 */
function scheduleTone(
	ac,
	out,
	{
		type = 'sine',
		freqStart = 440,
		freqEnd = null,
		start = 0,
		attack = 0.006,
		duration = 0.12,
		peakGain = 0.08,
		filterFreq = null,
		filterType = 'lowpass',
		filterQ = 1,
	}
) {
	const t0 = ac.currentTime + start;
	const tAttack = t0 + Math.max(0.002, attack);
	const tEnd = t0 + Math.max(attack + 0.012, duration);

	const osc = ac.createOscillator();
	const gain = ac.createGain();
	osc.type = type;
	osc.frequency.setValueAtTime(Math.max(20, freqStart), t0);
	if (freqEnd && freqEnd !== freqStart) {
		osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), tEnd);
	}

	gain.gain.setValueAtTime(0.0001, t0);
	gain.gain.linearRampToValueAtTime(peakGain, tAttack);
	gain.gain.exponentialRampToValueAtTime(0.0001, tEnd);

	if (filterFreq) {
		const filter = ac.createBiquadFilter();
		filter.type = filterType;
		filter.frequency.setValueAtTime(filterFreq, t0);
		filter.Q.setValueAtTime(filterQ, t0);
		osc.connect(filter);
		filter.connect(gain);
	} else {
		osc.connect(gain);
	}
	gain.connect(out);

	osc.start(t0);
	osc.stop(tEnd + 0.015);
}

/**
 * 辅助：生成短促滤波噪声瞬态（用于按键触感或蓄力星风）
 */
function scheduleNoise(
	ac,
	out,
	{
		start = 0,
		duration = 0.03,
		attack = 0.003,
		peakGain = 0.04,
		filterType = 'bandpass',
		freqStart = 1800,
		freqEnd = null,
		q = 1.6,
	}
) {
	const t0 = ac.currentTime + start;
	const tAttack = t0 + Math.max(0.002, attack);
	const tEnd = t0 + Math.max(attack + 0.01, duration);

	const src = ac.createBufferSource();
	src.buffer = getSharedNoiseBuffer(ac);

	const filter = ac.createBiquadFilter();
	filter.type = filterType;
	filter.frequency.setValueAtTime(freqStart, t0);
	if (freqEnd && freqEnd !== freqStart) {
		filter.frequency.exponentialRampToValueAtTime(freqEnd, tEnd);
	}
	filter.Q.setValueAtTime(q, t0);

	const gain = ac.createGain();
	gain.gain.setValueAtTime(0.0001, t0);
	gain.gain.linearRampToValueAtTime(peakGain, tAttack);
	gain.gain.exponentialRampToValueAtTime(0.0001, tEnd);

	src.connect(filter);
	filter.connect(gain);
	gain.connect(out);

	src.start(t0, 0, Math.min(0.43, duration + 0.02));
	src.stop(tEnd + 0.015);
}

const SFX_PLAYERS = {
	/**
	 * 五连跃迁专属音效：星轨蓄力上扫 + 五音阶星辉琶音（Dmaj9 泛音列）
	 */
	warp(ac, out) {
		// 1. 星风蓄力上扫 + 低频能量脉冲
		scheduleNoise(ac, out, {
			start: 0,
			duration: 0.17,
			attack: 0.035,
			peakGain: 0.045,
			filterType: 'bandpass',
			freqStart: 760,
			freqEnd: 3600,
			q: 2.1,
		});
		scheduleTone(ac, out, {
			type: 'triangle',
			freqStart: 123.47,
			freqEnd: 293.66,
			start: 0,
			attack: 0.02,
			duration: 0.24,
			peakGain: 0.095,
			filterFreq: 900,
		});

		// 2. 五音星辉琶音（契合“五连”意象）
		const notes = [587.33, 739.99, 880.0, 1108.73, 1318.51];
		notes.forEach((freq, idx) => {
			const delay = 0.075 + idx * 0.048;
			const isPeak = idx === notes.length - 1;
			scheduleTone(ac, out, {
				type: 'sine',
				freqStart: freq,
				start: delay,
				attack: 0.012,
				duration: isPeak ? 0.62 : 0.44,
				peakGain: isPeak ? 0.088 : 0.068,
			});
			scheduleTone(ac, out, {
				type: 'triangle',
				freqStart: freq * 2.003,
				start: delay + 0.006,
				attack: 0.015,
				duration: isPeak ? 0.46 : 0.28,
				peakGain: isPeak ? 0.03 : 0.02,
				filterFreq: 4200,
			});
		});

		// 3. 尾韵星芒高泛音
		scheduleTone(ac, out, {
			type: 'sine',
			freqStart: 2349.32,
			start: 0.28,
			attack: 0.025,
			duration: 0.52,
			peakGain: 0.022,
		});
	},

	/**
	 * 出征 / 重大启程：刀剑出鞘（锁扣微咔 + 双频金属擦鞘扫频 + 非谐波寒刃鸣响 + 出战低鼓短冲）
	 */
	embark(ac, out) {
		// 1. 剑镡解锁微咔瞬态
		scheduleNoise(ac, out, {
			start: 0,
			duration: 0.022,
			attack: 0.002,
			peakGain: 0.075,
			filterType: 'highpass',
			freqStart: 2200,
			q: 1.2,
		});
		scheduleTone(ac, out, {
			type: 'triangle',
			freqStart: 1680,
			freqEnd: 920,
			start: 0,
			attack: 0.002,
			duration: 0.032,
			peakGain: 0.055,
		});

		// 2. 剑身高速擦鞘金属嘶鸣（双共振带通扫频）
		scheduleNoise(ac, out, {
			start: 0.014,
			duration: 0.24,
			attack: 0.028,
			peakGain: 0.095,
			filterType: 'bandpass',
			freqStart: 1550,
			freqEnd: 5900,
			q: 5.2,
		});
		scheduleNoise(ac, out, {
			start: 0.024,
			duration: 0.22,
			attack: 0.024,
			peakGain: 0.068,
			filterType: 'bandpass',
			freqStart: 3100,
			freqEnd: 7800,
			q: 6.8,
		});

		// 3. 寒刃出鞘金属清鸣（非谐波精钢泛音列，带细微拍频）
		const bladePartials = [
			{ freq: 1175, end: 1162, delay: 0.058, dur: 0.44, gain: 0.052, type: 'sine' },
			{ freq: 1790, end: 1775, delay: 0.062, dur: 0.38, gain: 0.044, type: 'triangle' },
			{ freq: 2845, end: 2820, delay: 0.068, dur: 0.34, gain: 0.032, type: 'sine' },
			{ freq: 4160, end: 4110, delay: 0.074, dur: 0.26, gain: 0.022, type: 'sine' },
		];
		bladePartials.forEach(p => {
			scheduleTone(ac, out, {
				type: p.type,
				freqStart: p.freq,
				freqEnd: p.end,
				start: p.delay,
				attack: 0.006,
				duration: p.dur,
				peakGain: p.gain,
				filterFreq: 6800,
			});
		});

		// 4. 出战战鼓低沉短冲（给予踏入战场的份量感）
		scheduleTone(ac, out, {
			type: 'sine',
			freqStart: 120,
			freqEnd: 56,
			start: 0.022,
			attack: 0.005,
			duration: 0.24,
			peakGain: 0.13,
			filterFreq: 340,
		});
	},

	/**
	 * 核心主确认：沉稳温暖的暗金双音上行纯五度
	 */
	confirm(ac, out) {
		scheduleTone(ac, out, {
			type: 'triangle',
			freqStart: 440.0,
			start: 0,
			attack: 0.006,
			duration: 0.11,
			peakGain: 0.068,
			filterFreq: 2100,
		});
		scheduleTone(ac, out, {
			type: 'sine',
			freqStart: 659.25,
			start: 0.042,
			attack: 0.008,
			duration: 0.16,
			peakGain: 0.074,
		});
	},

	/**
	 * 交易 / 金币消耗与收益：清脆双连星币金属短音
	 */
	coin(ac, out) {
		scheduleTone(ac, out, {
			type: 'sine',
			freqStart: 987.77,
			start: 0,
			attack: 0.003,
			duration: 0.13,
			peakGain: 0.072,
		});
		scheduleTone(ac, out, {
			type: 'triangle',
			freqStart: 1975.53,
			start: 0,
			attack: 0.003,
			duration: 0.07,
			peakGain: 0.024,
			filterFreq: 4800,
		});
		scheduleTone(ac, out, {
			type: 'sine',
			freqStart: 1318.51,
			start: 0.052,
			attack: 0.004,
			duration: 0.21,
			peakGain: 0.08,
		});
		scheduleTone(ac, out, {
			type: 'triangle',
			freqStart: 2637.02,
			start: 0.052,
			attack: 0.004,
			duration: 0.11,
			peakGain: 0.024,
			filterFreq: 5200,
		});
	},

	/**
	 * 祝福 / 强化 / 恢复 / 补给：温暖三音上行微光和弦
	 */
	buff(ac, out) {
		const notes = [523.25, 659.25, 783.99];
		notes.forEach((freq, idx) => {
			scheduleTone(ac, out, {
				type: 'sine',
				freqStart: freq,
				start: idx * 0.045,
				attack: 0.01,
				duration: 0.22 + idx * 0.04,
				peakGain: 0.064,
				filterFreq: 2600,
			});
		});
	},

	/**
	 * 常规功能按钮：干脆黑曜石星盘微叩
	 */
	click(ac, out) {
		const j = jitter(0.02);
		scheduleNoise(ac, out, {
			start: 0,
			duration: 0.018,
			attack: 0.002,
			peakGain: 0.028,
			filterType: 'bandpass',
			freqStart: 2400 * j,
			q: 1.8,
		});
		scheduleTone(ac, out, {
			type: 'sine',
			freqStart: 760 * j,
			freqEnd: 460 * j,
			start: 0,
			attack: 0.003,
			duration: 0.052,
			peakGain: 0.066,
		});
	},

	/**
	 * 高频轻切换 / Tab / 筛选 / 卡片点选：温润短促黑曜石/黑檀微触（无滑音，耐听不刺耳）
	 */
	tick(ac, out) {
		const j = jitter(0.018);
		// 极短物理轻触瞬态（11ms）
		scheduleNoise(ac, out, {
			start: 0,
			duration: 0.012,
			attack: 0.0015,
			peakGain: 0.036,
			filterType: 'bandpass',
			freqStart: 2150 * j,
			q: 1.35,
		});
		// 温润定频低通木玉基音（22ms，无音高下滑）
		scheduleTone(ac, out, {
			type: 'triangle',
			freqStart: 420 * j,
			start: 0,
			attack: 0.002,
			duration: 0.024,
			peakGain: 0.05,
			filterFreq: 1150,
		});
		scheduleTone(ac, out, {
			type: 'sine',
			freqStart: 840 * j,
			start: 0,
			attack: 0.002,
			duration: 0.018,
			peakGain: 0.018,
		});
	},

	/**
	 * 返回 / 关闭 / 取消 / 跳过：柔和下行双微音
	 */
	back(ac, out) {
		scheduleTone(ac, out, {
			type: 'sine',
			freqStart: 510,
			start: 0,
			attack: 0.004,
			duration: 0.065,
			peakGain: 0.056,
			filterFreq: 1600,
		});
		scheduleTone(ac, out, {
			type: 'sine',
			freqStart: 360,
			freqEnd: 320,
			start: 0.036,
			attack: 0.004,
			duration: 0.085,
			peakGain: 0.052,
			filterFreq: 1300,
		});
	},

	/**
	 * 删除 / 排除等警示操作：紧凑暗色警示双脉冲
	 */
	danger(ac, out) {
		scheduleTone(ac, out, {
			type: 'triangle',
			freqStart: 311.13,
			freqEnd: 293.66,
			start: 0,
			attack: 0.005,
			duration: 0.085,
			peakGain: 0.072,
			filterFreq: 1100,
		});
		scheduleTone(ac, out, {
			type: 'triangle',
			freqStart: 233.08,
			freqEnd: 207.65,
			start: 0.06,
			attack: 0.005,
			duration: 0.12,
			peakGain: 0.072,
			filterFreq: 950,
		});
	},

	/**
	 * 资源不足 / 不可用反馈：低沉双闷击
	 */
	denied(ac, out) {
		scheduleTone(ac, out, {
			type: 'triangle',
			freqStart: 190,
			freqEnd: 155,
			start: 0,
			attack: 0.004,
			duration: 0.06,
			peakGain: 0.082,
			filterFreq: 560,
		});
		scheduleTone(ac, out, {
			type: 'triangle',
			freqStart: 155,
			freqEnd: 128,
			start: 0.052,
			attack: 0.004,
			duration: 0.08,
			peakGain: 0.074,
			filterFreq: 480,
		});
	},

	/**
	 * 破防打断：晶核碎裂（低频闷击 + 高频玻璃爆裂 + 碎片飞溅雨）
	 */
	break(ac, out) {
		// 1. 破防闷击底音
		scheduleTone(ac, out, {
			type: 'sine',
			freqStart: 230,
			freqEnd: 90,
			start: 0,
			attack: 0.002,
			duration: 0.16,
			peakGain: 0.14,
			filterFreq: 500,
		});
		// 2. 爆裂瞬态与高频碎裂余波
		scheduleNoise(ac, out, {
			start: 0,
			duration: 0.03,
			attack: 0.001,
			peakGain: 0.26,
			filterType: 'highpass',
			freqStart: 3200,
			q: 0.9,
		});
		scheduleNoise(ac, out, {
			start: 0.01,
			duration: 0.26,
			attack: 0.002,
			peakGain: 0.14,
			filterType: 'highpass',
			freqStart: 1800,
			q: 0.8,
		});
		// 3. 高频碎片飞溅雨（一簇随机散布的短促泛音）
		const count = 12;
		for (let i = 0; i < count; i++) {
			const t = i * 0.018 + Math.random() * 0.02;
			const f = 2600 + Math.random() * 5200;
			scheduleTone(ac, out, {
				type: i % 2 ? 'sine' : 'triangle',
				freqStart: f,
				freqEnd: f * (0.88 + Math.random() * 0.06),
				start: t,
				attack: 0.002,
				duration: 0.06 + Math.random() * 0.16,
				peakGain: 0.05 * (1 - i / (count + 3)),
				filterFreq: 9000,
				filterQ: 0.8,
			});
		}
	},
};

export const YyjlSfx = {
	play(type = 'click', libArg) {
		if (!type || type === 'none') return;
		const fn = SFX_PLAYERS[type] || SFX_PLAYERS.click;
		const throttleMs =
			type === 'break' ? 220 : type === 'tick' ? 28 : type === 'click' ? 26 : type === 'denied' ? 110 : 40;
		if (shouldThrottle(type, throttleMs)) return;

		const chain = getAudioChain(libArg);
		if (!chain) return;
		try {
			fn(chain.ac, chain.out);
		} catch {}
	},

	/**
	 * 兼容原 GachaSfx：撕箔微声
	 */
	playTearTick(progress = 0.5, libArg) {
		const chain = getAudioChain(libArg);
		if (!chain) return;
		try {
			const { ac, out } = chain;
			const dur = 0.045;
			const bufSize = Math.floor(ac.sampleRate * dur);
			const buf = ac.createBuffer(1, bufSize, ac.sampleRate);
			const data = buf.getChannelData(0);
			for (let i = 0; i < bufSize; i++) {
				data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
			}
			const src = ac.createBufferSource();
			src.buffer = buf;
			const filter = ac.createBiquadFilter();
			filter.type = 'bandpass';
			filter.frequency.value = 1800 + progress * 2400;
			filter.Q.value = 1.6;
			const gain = ac.createGain();
			gain.gain.setValueAtTime(0.085, ac.currentTime);
			gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
			src.connect(filter);
			filter.connect(gain);
			gain.connect(out);
			src.start();
		} catch {}
	},

	/**
	 * 兼容原 GachaSfx：星辉揭晓和弦
	 */
	playRevealChime(rarity, libArg) {
		const chain = getAudioChain(libArg);
		if (!chain) return;
		try {
			const { ac, out } = chain;
			const chords = {
				legend: [523.25, 659.25, 783.99, 987.77, 1174.66],
				epic: [440, 554.37, 659.25, 880],
				rare: [392, 493.88, 587.33],
				common: [349.23, 440],
				junk: [329.63, 392],
			};
			const notes = chords[rarity] || chords.common;
			const now = ac.currentTime;
			notes.forEach((freq, idx) => {
				const osc = ac.createOscillator();
				const gain = ac.createGain();
				osc.type = rarity === 'legend' ? 'triangle' : 'sine';
				osc.frequency.setValueAtTime(freq, now + idx * 0.055);
				gain.gain.setValueAtTime(0.001, now + idx * 0.055);
				gain.gain.linearRampToValueAtTime(rarity === 'legend' ? 0.095 : 0.068, now + idx * 0.055 + 0.02);
				gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.055 + 0.72);
				osc.connect(gain);
				gain.connect(out);
				osc.start(now + idx * 0.055);
				osc.stop(now + idx * 0.055 + 0.75);
			});
		} catch {}
	},
};

function isElementDisabled(el) {
	if (!el) return false;
	return Boolean(
		el.disabled ||
			el.getAttribute?.('aria-disabled') === 'true' ||
			el.classList?.contains('is-disabled') ||
			el.classList?.contains('is-unaffordable')
	);
}

function inferSfxType(el) {
	if (!el) return null;

	const explicit = el.getAttribute?.('data-sfx');
	if (explicit) return explicit;

	// 向上检查是否存在屏蔽标记（如技能语音试听区）
	const mutedAncestor = el.closest?.('[data-sfx="none"]');
	if (mutedAncestor) return 'none';

	const act = el.getAttribute?.('data-act') || '';
	if (BACK_ACT_SET.has(act)) return 'back';
	for (const cls of BACK_CLASS_LIST) {
		if (el.classList?.contains(cls)) return 'back';
	}

	if (el.classList?.contains('yyjl-btn-danger')) return 'danger';
	if (el.classList?.contains('yyjl-primary-btn')) return 'confirm';

	for (const cls of TICK_CLASS_LIST) {
		if (el.classList?.contains(cls)) return 'tick';
	}
	const role = el.getAttribute?.('role');
	if (role === 'tab' || role === 'radio' || role === 'option') return 'tick';

	return 'click';
}

/**
 * 命中被 disabled 属性阻止 click 的永夜将临按钮（用于在 pointerdown 时播放 denied 闷响）
 */
function findHitDisabledButton(scopeRoot, clientX, clientY) {
	if (!scopeRoot || typeof clientX !== 'number' || typeof clientY !== 'number') return null;
	const disabledBtns = scopeRoot.querySelectorAll('button:disabled, [aria-disabled="true"]');
	for (const btn of disabledBtns) {
		if (btn.getAttribute('data-sfx') === 'none' && btn.getAttribute('data-sfx-denied') !== '1') {
			continue;
		}
		const rect = btn.getBoundingClientRect();
		if (
			rect.width > 0 &&
			rect.height > 0 &&
			clientX >= rect.left &&
			clientX <= rect.right &&
			clientY >= rect.top &&
			clientY <= rect.bottom
		) {
			return btn;
		}
	}
	return null;
}

/**
 * 幂等安装《永夜将临》作用域全局 UI 按钮音效委托器
 */
export function installYyjlUiSfx(libArg) {
	if (libArg) boundLib = libArg;
	if (delegatedInstalled) return;
	delegatedInstalled = true;

	// 捕获禁用态按钮点击，给予低沉 denied 反馈
	document.addEventListener(
		'pointerdown',
		e => {
			if (e.button !== undefined && e.button !== 0) return;
			const target = e.target;
			if (!(target instanceof Element)) return;
			const scopeRoot = target.closest(YYJL_SCOPE_SELECTOR);
			if (!scopeRoot) return;

			const directDisabled = target.closest('button:disabled, [aria-disabled="true"], .is-disabled, .is-unaffordable');
			const hitDisabled = directDisabled || findHitDisabledButton(scopeRoot, e.clientX, e.clientY);
			if (hitDisabled) {
				if (hitDisabled.getAttribute('data-sfx') === 'none' && hitDisabled.getAttribute('data-sfx-denied') !== '1') {
					return;
				}
				YyjlSfx.play('denied');
			}
		},
		true
	);

	// 捕获有效点击并按语义分层播放音效
	document.addEventListener(
		'click',
		e => {
			const target = e.target;
			if (!(target instanceof Element)) return;
			if (!target.closest(YYJL_SCOPE_SELECTOR)) return;

			const interactive = target.closest(INTERACTIVE_SELECTOR);
			if (!interactive) return;
			if (!interactive.closest(YYJL_SCOPE_SELECTOR)) return;

			if (isElementDisabled(interactive)) {
				if (interactive.getAttribute('data-sfx') !== 'none' || interactive.getAttribute('data-sfx-denied') === '1') {
					YyjlSfx.play('denied');
				}
				return;
			}

			const sfxType = inferSfxType(interactive);
			if (!sfxType || sfxType === 'none') return;
			YyjlSfx.play(sfxType);
		},
		true
	);
}
