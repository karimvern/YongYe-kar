/**
 * 《永夜将临》第二批重构：开局筹备页（01 选择起始命途 / 02 选择出战武将）
 * - 严格复用 tokens.css 变量与 16:9 固定全屏视口
 * - 第二步右侧技能直览区：点击武将原生技能直接播放对应语音（防叠音 + 多句轮播 + 台词字幕）
 * - 右键武将卡面 / 点击「武将资料」：直接调起本体原生武将资料页（ui.click.charactercard / ui.click.intro）
 */

import { lib as coreLib, game, ui, get, _status } from '../../../../../../noname.js';
import { YYJL_PATH_LIST, YYJL_PATHS } from '../data/paths.js';
import { YYJL_RELICS } from '../data/relics.js';
import { YYJL_CUSTOM_SKILLS } from '../data/boons.js';
import {
	formatRemainingTime,
	getGachaAvailableRoster,
	removeOwnedCharacter,
	removeOwnedCharacters,
} from '../core/gachaState.js';
import {
	loadSelectedAscension,
	saveSelectedAscension,
	getAscensionEffectsSummary,
	getCharacterMasteryTier,
} from '../core/runState.js';
import { CHARACTER_BOUNTY_TIERS, SINGLE_PULL_COST } from '../data/gachaConfig.js';
import { YYJL_ANOMALY_LIST, computeAnomalyStars } from '../data/anomalies.js';
import {
	getFreeChooseCharacterPool,
	getRandomCharacterPool,
	getCharacterMeta,
} from './characterSelect.js';
import { hideYyjlPopover, installYyjlGlossaryEvents, escapeHtml } from './glossary.js';
import {
	resolveCharacterPack,
	resolveCharacterSkills,
	resolveCharacterVoices,
} from '../../../characterDetail/dataResolver.js';

const RENDER_CHUNK_SIZE = 60;

// 选将界面浏览记忆（步骤 / 武将包 / 筛选 / 搜索 / 选中武将 / 滚动位置），普通模式与抽卡模式隔离
const SETUP_MEMORY_KEY = 'yyjl_setup_view_memory_v1';
const GACHA_SETUP_MEMORY_KEY = 'yyjl_gacha_setup_view_memory_v1';
const SETUP_MEMORY_CATEGORIES = new Set(['all', 'free', 'fav', 'recent', 'uncleared', 'cleared']);

function getSetupMemoryKey(gachaMode) {
	return gachaMode ? GACHA_SETUP_MEMORY_KEY : SETUP_MEMORY_KEY;
}

function loadSetupMemory(lib, gachaMode) {
	const key = getSetupMemoryKey(gachaMode);
	let raw = lib?.config?.[key];
	if (!raw || typeof raw !== 'object') {
		try {
			const str = localStorage.getItem(key);
			if (str) raw = JSON.parse(str);
		} catch {}
	}
	return raw && typeof raw === 'object' ? raw : null;
}

function saveSetupMemory(lib, gachaMode, data) {
	const key = getSetupMemoryKey(gachaMode);
	const snapshot = JSON.parse(JSON.stringify(data));
	if (lib?.config) lib.config[key] = snapshot;
	try {
		game?.saveConfig?.(key, snapshot);
	} catch {}
	try {
		localStorage.setItem(key, JSON.stringify(snapshot));
	} catch {}
	return snapshot;
}

const PATH_SVGS = {
	blade: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter">
		<path d="M19.5 4.5L10 14M19.5 4.5L15 5l-7.5 7.5M19.5 4.5L19 9l-7.5 7.5" />
		<path d="M6.5 11.5l6 6M7.5 16.5L4.5 19.5" />
	</svg>`,
	arcane: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter">
		<polygon points="12 3 20 12 12 21 4 12" />
		<polygon points="12 7.5 16 12 12 16.5 8 12" />
		<line x1="12" y1="3" x2="12" y2="7.5" />
		<line x1="12" y1="16.5" x2="12" y2="21" />
	</svg>`,
	bulwark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter">
		<path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3z" />
		<line x1="12" y1="7" x2="12" y2="17" />
		<line x1="8" y1="11.5" x2="16" y2="11.5" />
	</svg>`,
	eclipse: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter">
		<path d="M18.5 14.8A7.5 7.5 0 0 1 9.2 5.5a7.8 7.8 0 1 0 9.3 9.3z" />
		<line x1="15.5" y1="6.5" x2="19.5" y2="6.5" />
		<line x1="17.5" y1="4.5" x2="17.5" y2="8.5" />
	</svg>`,
};

const PATH_EXTRA_META = {
	blade: { code: 'PATH 01 · BLADE', biasLabel: '战后构筑倾向', biasValue: '【杀】连击 / 破防增伤' },
	arcane: { code: 'PATH 02 · ARCANE', biasLabel: '战后构筑倾向', biasValue: '普通锦囊 / 手牌调度' },
	bulwark: { code: 'PATH 03 · BULWARK', biasLabel: '开局额外属性', biasValue: '基础护甲 +1（永久生效）' },
	eclipse: { code: 'PATH 04 · ECLIPSE', biasLabel: '战后构筑倾向', biasValue: '弃牌压制 / 击杀收割' },
};

const AUDIO_ICON_SVG = `<svg class="yyjl-skill-audio-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true">
	<path d="M11 5L6 9H3v6h3l5 4V5z" />
	<path d="M15.5 8.5a5 5 0 0 1 0 7" />
	<path d="M18.5 6a8.5 8.5 0 0 1 0 12" />
</svg>`;

const STAR_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true">
	<polygon points="12 3 14.9 8.9 21.4 9.8 16.7 14.4 17.8 20.9 12 17.8 6.2 20.9 7.3 14.4 2.6 9.8 9.1 8.9 12 3" />
</svg>`;

const CROWN_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<path d="M4 17.5L6.5 8.5l5.5 4.2 5.5-4.2 2.5 9H4z" />
	<line x1="5" y1="20" x2="19" y2="20" />
</svg>`;

function getCharacterCapt(id) {
	const idx = id.lastIndexOf('_');
	const capt = (idx === -1 ? id[0] || '' : id[idx + 1] || '').toLowerCase();
	return /^[a-z]$/.test(capt) ? capt : null;
}

function collectGroups(libRef, pool) {
	const groupSet = new Set();
	for (const id of pool) {
		const info = libRef.character?.[id];
		if (!info) continue;
		if (typeof get?.is?.double === 'function' && get.is.double(id)) {
			groupSet.add('double');
		} else {
			const g = Array.isArray(info) ? info[1] : info.group;
			if (g) groupSet.add(g);
		}
	}
	const groups = Array.from(groupSet);
	if (typeof libRef.sort?.group === 'function') {
		groups.sort(libRef.sort.group);
	}
	return groups;
}

function collectFreePacks(libRef, poolSet) {
	const packs = [];
	const seen = new Set();

	const tryAdd = packId => {
		if (!packId || seen.has(packId)) return;
		const pack = libRef.characterPack?.[packId];
		if (!pack) return;
		const labelHtml = libRef.translate?.[`${packId}_character_config`];
		if (!labelHtml) return;
		let count = 0;
		for (const id of Object.keys(pack)) {
			if (poolSet.has(id)) count++;
		}
		if (count <= 0) return;
		seen.add(packId);
		const labelText =
			typeof get?.plainText === 'function'
				? get.plainText(labelHtml)
				: String(labelHtml).replace(/<[^>]+>/g, '');
		packs.push({ id: packId, label: labelText || packId, count });
	};

	const allPacks = libRef.config?.all?.characters || [];
	const enabledPacks = libRef.config?.characters || [];

	for (const p of allPacks) {
		if (enabledPacks.includes(p)) tryAdd(p);
	}
	for (const p of enabledPacks) {
		tryAdd(p);
	}
	for (const key of Object.keys(libRef.characterPack || {})) {
		if (key.indexOf('mode_extension') !== 0) continue;
		const extName = key.slice(15);
		if (libRef.config?.[`extension_${extName}_characters_enable`] === true) {
			tryAdd(key);
		}
	}
	for (const key of Object.keys(libRef.characterPack || {})) {
		tryAdd(key);
	}

	return packs;
}

function collectLetters(pool) {
	const set = new Set();
	for (const id of pool) {
		const c = getCharacterCapt(id);
		if (c) set.add(c);
	}
	return Array.from(set).sort();
}

function getRecentCharacterList(libRef, poolSet) {
	const result = [];
	const seen = new Set();
	const pushFrom = arr => {
		if (!Array.isArray(arr)) return;
		for (const id of arr) {
			if (!id || seen.has(id) || !poolSet.has(id)) continue;
			seen.add(id);
			result.push(id);
		}
	};
	try {
		pushFrom(typeof get?.config === 'function' ? get.config('recentCharacter') : null);
	} catch {}
	const prevMode = libRef.config?.yyjl_prev_mode;
	if (prevMode) {
		pushFrom(libRef.config?.mode_config?.[prevMode]?.recentCharacter);
	}
	pushFrom(libRef.config?.mode_config?.identity?.recentCharacter);
	return result;
}

function getPlainCharName(libRef, id) {
	const raw = libRef.translate?.[id] || id;
	if (typeof get?.plainText === 'function') {
		return get.plainText(raw) || id;
	}
	return String(raw).replace(/<[^>]+>/g, '') || id;
}

function getGroupLabel(libRef, g) {
	if (g === 'double') return '双';
	const raw = (typeof get?.translation === 'function' ? get.translation(g) : libRef.translate?.[g]) || g;
	return typeof get?.plainText === 'function' ? get.plainText(raw) : String(raw).replace(/<[^>]+>/g, '');
}

function applyCharacterPortrait(el, libRef, charId) {
	if (!el || !charId) return;
	try {
		const directImg = !libRef.config?.skin?.[charId] && libRef.character?.[charId]?.img;
		if (directImg && typeof el.setBackgroundImage === 'function') {
			el.setBackgroundImage(directImg);
		} else if (typeof el.setBackground === 'function') {
			el.setBackground(charId, 'character');
		}
	} catch {}
}

function formatRichPlainText(text) {
	return escapeHtml(String(text || ''))
		.replace(/【[^】]+】/g, m => `<span class="yyjl-kw">${m}</span>`)
		.replace(/(锁定技|限定技|觉醒技|转换技)/g, m => `<span class="yyjl-kw-accent">${m}</span>`);
}

/**
 * 防叠音技能语音试听控制器（对齐 characterDetail.js，支持多条台词轮播与字幕回调）
 */
function createSkillAudioPlayer(onSubtitle) {
	let currentAudio = null;
	let currentEl = null;
	const cycleIndexMap = new Map();

	const clearActive = () => {
		if (currentEl) {
			currentEl.classList.remove('is-playing');
			currentEl = null;
		}
	};

	const stop = () => {
		if (currentAudio) {
			try {
				currentAudio.pause();
				currentAudio.onended = null;
				currentAudio.onerror = null;
				currentAudio.remove();
			} catch {}
			currentAudio = null;
		}
		clearActive();
	};

	const clearThrottle = filePath => {
		if (!Array.isArray(_status.skillaudio) || !filePath) return;
		let parsedPath = filePath;
		if (filePath.startsWith('ext:')) {
			parsedPath = filePath.replace(/^ext:/, 'extension/');
		} else if (filePath.startsWith('db:')) {
			parsedPath = filePath.replace(/^(db:[^:]*)\//, (_, p) => `${p}:`);
		} else if (!filePath.startsWith('blob:') && !filePath.startsWith('data:')) {
			parsedPath = `audio/${filePath}`;
		}
		_status.skillaudio.remove(parsedPath);
	};

	const playVoiceItem = (item, el) => {
		if (!item?.file) return false;
		stop();
		clearThrottle(item.file);
		currentEl = el || null;
		if (currentEl) currentEl.classList.add('is-playing');
		if (item.hasText && typeof onSubtitle === 'function') {
			onSubtitle(item.text);
		}

		try {
			const audio = game.playAudio({
				path: item.file,
				addVideo: false,
				onEnded: () => {
					if (currentAudio === audio) {
						currentAudio = null;
						clearActive();
					}
				},
				onError: () => {
					if (currentAudio === audio) {
						currentAudio = null;
						clearActive();
					}
				},
			});
			currentAudio = audio || null;
			if (!currentAudio) clearActive();
			return Boolean(currentAudio);
		} catch {
			clearActive();
			return false;
		}
	};

	const playFallback = (charId, skillId) => {
		try {
			if (typeof game?.trySkillAudio === 'function') {
				stop();
				game.trySkillAudio(skillId, { name: charId, skin: { name: charId }, tempname: [charId] }, true, true);
				return true;
			}
		} catch {}
		return false;
	};

	const playCycle = (charId, skillId, items, el) => {
		if (Array.isArray(items) && items.length) {
			const groupKey = `${charId}::${skillId}`;
			const idx = cycleIndexMap.get(groupKey) || 0;
			const safeIdx = idx % items.length;
			cycleIndexMap.set(groupKey, (safeIdx + 1) % items.length);
			const item = items[safeIdx];
			if (playVoiceItem(item, el)) return true;
		}

		// 兜底：直接调用本体 trySkillAudio
		return playFallback(charId, skillId);
	};

	return {
		stop,
		playItem: playVoiceItem,
		playFallback,
		playCycle,
		reset: () => {
			stop();
			cycleIndexMap.clear();
		},
	};
}

/**
 * 调起无名杀本体原生武将资料页（优先走 ui.click.charactercard，即图一资料页；兜底 ui.click.intro）
 */
function openNativeCharacterDetail(charId, sourceEl, evt, onAfterMaybeChanged) {
	if (!charId) return;
	try {
		if (typeof ui?.click?.charactercard === 'function') {
			ui.click.charactercard(charId, sourceEl || null, false, false);
			// 监听资料页关闭以同步收藏/皮肤变更
			if (typeof onAfterMaybeChanged === 'function') {
				requestAnimationFrame(() => {
					const layer = ui.window?.querySelector?.('.yyzj-cd-layer');
					if (layer && typeof MutationObserver === 'function') {
						const obs = new MutationObserver(() => {
							if (!layer.isConnected) {
								obs.disconnect();
								onAfterMaybeChanged();
							}
						});
						obs.observe(ui.window, { childList: true });
					}
				});
			}
			return;
		}
	} catch (err) {
		console.warn('[永夜将临] 调用 ui.click.charactercard 失败，回退 ui.click.intro:', err);
	}

	if (!ui?.click?.intro) return;
	let targetNode = null;
	try {
		if (ui?.create?.button) {
			targetNode = ui.create.button(charId, 'character', undefined, true);
		}
	} catch {}
	if (!targetNode) return;
	const safeEvent =
		evt && typeof evt.clientX === 'number'
			? evt
			: {
					clientX: Math.round(window.innerWidth * 0.42),
					clientY: Math.round(window.innerHeight * 0.25),
			  };
	try {
		ui.click.touchpop?.();
		ui.click.intro.call(targetNode, safeEvent);
		_status.clicked = false;
	} catch {}
}

/**
 * 渲染第二批重构：开局筹备页（01 选择命途 / 02 选择武将）
 */
export function renderExpeditionSetupView({
	lib = coreLib,
	metaProfile = null,
	gachaMode = false,
	gachaProfile = null,
	onStartNew = null,
	onBackToLobby = null,
	onExitMode = null,
}) {
	hideYyjlPopover();
	installYyjlGlossaryEvents();
	document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());

	const gachaRoster = gachaMode ? getGachaAvailableRoster(lib, gachaProfile) : null;
	let basePool =
		gachaMode && Array.isArray(gachaRoster?.availablePool) && gachaRoster.availablePool.length
			? [...gachaRoster.availablePool]
			: getFreeChooseCharacterPool(lib);
	let randomBasePool = gachaMode ? [...basePool] : getRandomCharacterPool(lib);
	const weeklyFreeSet = gachaMode && gachaRoster?.weeklyFreeSet instanceof Set ? new Set(gachaRoster.weeklyFreeSet) : new Set();
	const ownedSet = gachaMode && gachaRoster?.ownedSet instanceof Set ? new Set(gachaRoster.ownedSet) : null;
	const weeklyRemaining = gachaMode && gachaRoster?.weeklyInfo ? formatRemainingTime(gachaRoster.weeklyInfo.remainingMs) : '';

	const maxAsc = Math.max(0, Math.min(20, Number(metaProfile?.maxAscensionUnlocked) || 0));
	const rawStartShield = lib.config?.extension_永夜之境_yyjl_start_shield;
	const configBaseShield =
		rawStartShield === undefined || rawStartShield === null ? 1 : Math.max(0, Number(rawStartShield) || 0);

	// 默认选中武将（对齐原有逻辑）
	const basePoolSet = new Set(basePool);
	let initialCharId = gachaMode
		? basePool[0] || Object.keys(lib.character || {})[0] || 'caocao'
		: lib.character?.xinxnew_changyeyue && basePoolSet.has('xinxnew_changyeyue')
		? 'xinxnew_changyeyue'
		: basePool[0] || Object.keys(lib.character || {})[0] || 'caocao';

	// 读取上次选将界面记忆
	const savedMemory = loadSetupMemory(lib, gachaMode);
	const rememberedCharId =
		savedMemory?.selectedCharId &&
		basePoolSet.has(savedMemory.selectedCharId) &&
		lib.character?.[savedMemory.selectedCharId]
			? savedMemory.selectedCharId
			: initialCharId;
	const rememberedCategory =
		typeof savedMemory?.category === 'string' && SETUP_MEMORY_CATEGORIES.has(savedMemory.category)
			? savedMemory.category
			: 'all';

	const state = {
		step: savedMemory?.step === 2 ? 2 : 1,
		selectedPathId: 'blade',
		selectedCharId: rememberedCharId,
		selectedAscension: loadSelectedAscension(lib, gachaMode, maxAsc),
		search: typeof savedMemory?.search === 'string' ? savedMemory.search : '',
		pack: typeof savedMemory?.pack === 'string' && savedMemory.pack ? savedMemory.pack : 'all',
		letter: typeof savedMemory?.letter === 'string' ? savedMemory.letter : '',
		category: rememberedCategory === 'free' && !gachaMode ? 'all' : rememberedCategory, // 'all' | 'free' | 'fav' | 'recent' | 'uncleared' | 'cleared'
		group: typeof savedMemory?.group === 'string' ? savedMemory.group : '',
		sessionExcluded: new Set(), // 普通模式或非拥有武将的本次候选剔除
		batchDeleteMode: false,
		batchSelected: new Set(),
		packMenuOpen: false,
		ascMenuOpen: false,
		anomMenuOpen: false,
		selectedAnomalies: new Set(),
	};
	let pendingScrollRestore = Math.max(0, Math.round(Number(savedMemory?.scrollTop) || 0));
	let step2RenderedOnce = false;

	let groups = [];
	let packs = [];
	let letters = [];
	let currentFilteredList = [];
	let renderedCount = 0;

	const rebuildPoolMetadata = () => {
		const activePool = basePool.filter(id => !state.sessionExcluded.has(id));
		const activeSet = new Set(activePool);
		groups = collectGroups(lib, activePool);
		packs = collectFreePacks(lib, activeSet);
		letters = collectLetters(activePool);
		if (state.group && !groups.includes(state.group)) state.group = '';
		if (state.pack !== 'all' && !packs.some(p => p.id === state.pack)) state.pack = 'all';
		if (state.letter && !letters.includes(state.letter)) state.letter = '';
	};
	rebuildPoolMetadata();

	// 技能搜索文本缓存
	const skillSearchCache = new Map();
	const getSkillSearchBundle = id => {
		if (skillSearchCache.has(id)) return skillSearchCache.get(id);
		const info = lib.character?.[id];
		const rawSkills = Array.isArray(info) ? info[3] || [] : info?.skills || [];
		const parts = [];
		for (const sk of rawSkills) {
			parts.push(sk);
			if (lib.translate?.[sk]) parts.push(lib.translate[sk]);
			if (lib.translate?.[`${sk}_info`]) {
				parts.push(String(lib.translate[`${sk}_info`]).replace(/<[^>]+>/g, ''));
			}
		}
		const bundle = parts.join('\n');
		skillSearchCache.set(id, bundle);
		return bundle;
	};

	const overlay = document.createElement('div');
	overlay.className = 'yyjl-overlay yyjl-main-screen yyjl-setup-viewport';

	overlay.innerHTML = `
		<div class="yyjl-setup-watermark" data-role="watermark" aria-hidden="true"></div>

		<div class="yyjl-setup-shell">
			<header class="yyjl-setup-header">
				<nav class="yyjl-stepper" aria-label="筹备步骤">
					<button type="button" class="yyjl-step-btn is-active" data-step="1">
						<span class="yyjl-step-index">01</span>
						<span class="yyjl-step-title">选择命途</span>
					</button>
					<span class="yyjl-step-divider" aria-hidden="true"></span>
					<button type="button" class="yyjl-step-btn" data-step="2">
						<span class="yyjl-step-index">02</span>
						<span class="yyjl-step-title">选择武将</span>
					</button>
				</nav>

				<div class="yyjl-header-right">
					${gachaMode ? '<span class="yyjl-header-mode-tag">抽卡模式</span>' : ''}
					<div class="yyjl-asc-dropdown yyjl-anom-dropdown" data-role="anom-dropdown">
						<button type="button" class="yyjl-asc-trigger" data-role="anom-trigger" aria-haspopup="listbox" aria-expanded="false">
							<span data-role="anom-label">永夜异象 · 0★</span>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
								<path d="M6 9l6 6 6-6" />
							</svg>
						</button>
						<div class="yyjl-asc-menu yyjl-anom-menu is-hidden" data-role="anom-menu" role="listbox"></div>
					</div>
					${
						maxAsc > 0
							? `
								<div class="yyjl-asc-dropdown" data-role="asc-dropdown">
									<button type="button" class="yyjl-asc-trigger" data-role="asc-trigger" aria-haspopup="listbox" aria-expanded="false">
										<span data-role="asc-label">进阶 A0</span>
										<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
											<path d="M6 9l6 6 6-6" />
										</svg>
									</button>
									<div class="yyjl-asc-menu is-hidden" data-role="asc-menu" role="listbox"></div>
								</div>
							`
							: ''
					}
					<button type="button" class="yyjl-exit-btn" data-act="back-lobby">
						<span>返回大厅</span>
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
							<path d="M18 6L6 18M6 6l12 12" />
						</svg>
					</button>
				</div>
			</header>

			<!-- ===== 第一步：01 选择起始命途 ===== -->
			<section class="yyjl-step-view" data-role="step-view-1" aria-label="选择起始命途流派">
				<div class="yyjl-path-layout">
					<div class="yyjl-path-left">
						<div class="yyjl-path-intro">
							<span class="yyjl-eyebrow">ETERNAL NIGHT · STEP 01</span>
							<h1 class="yyjl-path-heading">选择起始命途</h1>
							<p class="yyjl-path-lead">决定初始命途核心技、专属起始遗物与战后构筑倾向。</p>
						</div>
						<div class="yyjl-path-list" data-role="path-list" role="listbox" aria-label="起始命途列表"></div>
					</div>

					<div class="yyjl-path-right">
						<article class="yyjl-path-detail-panel" aria-live="polite">
							<div class="yyjl-detail-hero">
								<div class="yyjl-detail-hero-top">
									<div class="yyjl-detail-title-group">
										<span class="yyjl-eyebrow" data-role="detail-code"></span>
										<h2 class="yyjl-detail-name" data-role="detail-name"></h2>
										<div class="yyjl-detail-sub" data-role="detail-sub"></div>
									</div>
									<div class="yyjl-detail-emblem" data-role="detail-icon" aria-hidden="true"></div>
								</div>
								<p class="yyjl-detail-overview" data-role="detail-desc"></p>
								<div class="yyjl-detail-meta-row" data-role="detail-meta"></div>
							</div>

							<div class="yyjl-detail-section">
								<div class="yyjl-section-head">
									<span class="yyjl-section-label">命途核心技</span>
									<span class="yyjl-section-hint">初始即为满级</span>
								</div>
								<div class="yyjl-entry-title" data-role="detail-skill-name"></div>
								<p class="yyjl-entry-desc" data-role="detail-skill-desc"></p>
								<p class="yyjl-entry-upgrade" data-role="detail-skill-upgrade"></p>
							</div>

							<div class="yyjl-detail-section">
								<div class="yyjl-section-head">
									<span class="yyjl-section-label">初始遗物</span>
									<span class="yyjl-section-hint">开局自动携带</span>
								</div>
								<div class="yyjl-entry-title" data-role="detail-relic-name"></div>
								<p class="yyjl-entry-desc" data-role="detail-relic-desc"></p>
							</div>
						</article>

						<div class="yyjl-path-footer">
							<button type="button" class="yyjl-primary-btn" data-act="to-step-2">
								<span>下一步：选择武将</span>
								<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
									<path d="M5 12h14M13 6l6 6-6 6" />
								</svg>
							</button>
						</div>
					</div>
				</div>
			</section>

			<!-- ===== 第二步：02 选择出战武将 ===== -->
			<section class="yyjl-step-view is-hidden" data-role="step-view-2" aria-label="选择出战武将">
				<div class="yyjl-char-layout">
					<div class="yyjl-roster-col">
						<div class="yyjl-filter-bar">
							<div class="yyjl-filter-row">
								<div class="yyjl-search-box">
									<svg class="yyjl-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true">
										<circle cx="11" cy="11" r="7" />
										<path d="M20 20l-3.8-3.8" />
									</svg>
									<input
										type="text"
										class="yyjl-search-input"
										data-role="search-input"
										placeholder="搜索武将名、技能名或描述（支持正则）"
										autocomplete="off"
									/>
									<button type="button" class="yyjl-search-clear is-hidden" data-act="clear-search" aria-label="清除搜索">
										<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
											<path d="M18 6L6 18M6 6l12 12" />
										</svg>
									</button>
								</div>

								<div class="yyjl-pack-dropdown" data-role="pack-dropdown">
									<button type="button" class="yyjl-pack-trigger" data-role="pack-trigger" aria-haspopup="listbox" aria-expanded="false">
										<span data-role="pack-label">武将包：全部</span>
										<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
											<path d="M6 9l6 6 6-6" />
										</svg>
									</button>
									<div class="yyjl-pack-menu is-hidden" data-role="pack-menu" role="listbox"></div>
								</div>

								<button type="button" class="yyjl-reset-filter-btn is-hidden" data-act="reset-filters">重置筛选</button>
								<button type="button" class="yyjl-reset-filter-btn is-hidden" data-act="restore-excluded">恢复剔除</button>

								${
									gachaMode && weeklyRemaining
										? `<span class="yyjl-free-countdown" data-role="free-countdown">限免刷新 ${escapeHtml(weeklyRemaining)}</span>`
										: ''
								}
							</div>

							<div class="yyjl-filter-row yyjl-filter-row--chips">
								<div class="yyjl-chip-group" data-role="filter-chips"></div>
								<span class="yyjl-roster-count" data-role="roster-count">0 将</span>
							</div>
						</div>

						<div class="yyjl-batch-bar is-hidden" data-role="batch-bar" role="region" aria-label="批量删除操作栏">
							<div class="yyjl-batch-bar-info">
								<span class="yyjl-batch-bar-title" data-role="batch-bar-title">批量删除模式</span>
								<span class="yyjl-batch-bar-hint" data-role="batch-bar-hint">点击武将卡面勾选要删除的武将</span>
							</div>
							<div class="yyjl-batch-bar-actions">
								<button type="button" class="yyjl-batch-btn" data-act="batch-select-all" data-sfx="tick">全选当前</button>
								<button type="button" class="yyjl-batch-btn" data-act="batch-clear">清空</button>
								<button type="button" class="yyjl-batch-btn is-danger" data-act="batch-confirm" data-sfx="danger" disabled>确认删除 (0)</button>
								<button type="button" class="yyjl-batch-btn" data-act="batch-cancel">退出</button>
							</div>
						</div>

						<div class="yyjl-roster-scroll" data-role="roster-scroll">
							<div class="yyjl-roster-grid" data-role="roster-grid" role="listbox" aria-label="出战武将列表"></div>
						</div>
					</div>

					<aside class="yyjl-inspect-col" aria-label="当前出战武将档案与技能">
						<button type="button" class="yyjl-selected-path-pill" data-act="change-path" title="点击返回第一步修改起始命途">
							<span class="yyjl-selected-path-left">
								<span data-role="pill-path-icon" aria-hidden="true"></span>
								<span class="yyjl-selected-path-kicker">起始命途</span>
								<span class="yyjl-selected-path-name" data-role="pill-path-name"></span>
							</span>
							<span class="yyjl-selected-path-change">更改</span>
						</button>

						<div class="yyjl-inspect-panel">
							<div class="yyjl-inspect-header">
								<div class="yyjl-inspect-thumb">
									<span class="yyjl-inspect-thumb-fallback" data-role="inspect-thumb-fallback" aria-hidden="true"></span>
									<div class="yyjl-inspect-thumb-bg" data-role="inspect-thumb-bg"></div>
								</div>

								<div class="yyjl-inspect-meta">
									<div class="yyjl-inspect-title-row">
										<div class="yyjl-inspect-identity">
											<div class="yyjl-inspect-name-wrap">
												<h2 class="yyjl-inspect-name" data-role="inspect-name"></h2>
												<span class="yyjl-inspect-group" data-role="inspect-group"></span>
											</div>
											<span class="yyjl-inspect-pack" data-role="inspect-pack"></span>
										</div>

										<button type="button" class="yyjl-inspect-fav-btn" data-act="toggle-fav" data-sfx="tick" title="收藏/取消收藏该武将" aria-label="收藏武将">
											${STAR_SVG}
										</button>
									</div>

									<div class="yyjl-inspect-stat-line">
										<span class="yyjl-inspect-stat-item">
											<span class="yyjl-inspect-stat-label">原生体力</span>
											<span class="yyjl-inspect-stat-value" data-role="inspect-hp"></span>
										</span>
										<span class="yyjl-inspect-stat-sep" aria-hidden="true"></span>
										<span class="yyjl-inspect-stat-item">
											<span class="yyjl-inspect-stat-label">基础护甲</span>
											<span class="yyjl-inspect-stat-value" data-role="inspect-shield"></span>
										</span>
									</div>
									<div class="yyjl-inspect-bounty-bar" data-role="inspect-bounty-bar"></div>
								</div>
							</div>

							<div class="yyjl-inspect-skills">
								<div class="yyjl-inspect-skills-head">
									<span class="yyjl-section-label" data-role="inspect-skills-label">武将技能</span>
									<button type="button" class="yyjl-expand-detail-btn" data-act="open-native-detail" title="打开本体武将资料页（同右键卡面）">
										<span>武将资料</span>
										<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true">
											<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
										</svg>
									</button>
								</div>
								<div class="yyjl-inspect-skills-scroll" data-role="inspect-skills-scroll">
									<div data-role="inspect-skill-list"></div>
								</div>
							</div>
						</div>

						<div class="yyjl-inspect-tools">
							<button type="button" class="yyjl-tool-btn" data-act="random-char">
								<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
									<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
								</svg>
								<span>随机武将</span>
							</button>
							<button type="button" class="yyjl-tool-btn" data-act="exclude-char" data-sfx="danger">
								<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
									<circle cx="12" cy="12" r="8" />
									<path d="M6.4 6.4l11.2 11.2" />
								</svg>
								<span data-role="exclude-btn-label">剔除武将</span>
							</button>
							<button type="button" class="yyjl-tool-btn" data-act="toggle-batch-delete" title="进入/退出批量删除模式">
								<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
									<rect x="4" y="4" width="16" height="16" />
									<path d="M8.5 12l2.5 2.5L15.5 9.5" />
								</svg>
								<span data-role="batch-btn-label">${gachaMode ? '批量删除' : '批量剔除'}</span>
							</button>
						</div>

						<div class="yyjl-char-actions">
							<button type="button" class="yyjl-secondary-btn" data-act="back-step-1">
								<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" aria-hidden="true">
									<path d="M19 12H5M11 6l-6 6 6 6" />
								</svg>
								<span>返回改命途</span>
							</button>
							<button type="button" class="yyjl-primary-btn" data-act="start-run" data-sfx="embark">
								<span>开启远征</span>
								<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
									<path d="M5 12h14M13 6l6 6-6 6" />
								</svg>
							</button>
						</div>
					</aside>
				</div>
			</section>
		</div>

		<div class="yyjl-setup-toast" data-role="toast" role="status" aria-live="polite"></div>
	`;

	document.body.appendChild(overlay);

	const q = sel => overlay.querySelector(sel);
	const els = {
		watermark: q('[data-role="watermark"]'),
		stepTab1: q('[data-step="1"]'),
		stepTab2: q('[data-step="2"]'),
		stepView1: q('[data-role="step-view-1"]'),
		stepView2: q('[data-role="step-view-2"]'),
		ascDropdown: q('[data-role="asc-dropdown"]'),
		ascTrigger: q('[data-role="asc-trigger"]'),
		ascLabel: q('[data-role="asc-label"]'),
		ascMenu: q('[data-role="asc-menu"]'),
		anomDropdown: q('[data-role="anom-dropdown"]'),
		anomTrigger: q('[data-role="anom-trigger"]'),
		anomLabel: q('[data-role="anom-label"]'),
		anomMenu: q('[data-role="anom-menu"]'),
		pathList: q('[data-role="path-list"]'),
		detailCode: q('[data-role="detail-code"]'),
		detailName: q('[data-role="detail-name"]'),
		detailSub: q('[data-role="detail-sub"]'),
		detailIcon: q('[data-role="detail-icon"]'),
		detailDesc: q('[data-role="detail-desc"]'),
		detailMeta: q('[data-role="detail-meta"]'),
		detailSkillName: q('[data-role="detail-skill-name"]'),
		detailSkillDesc: q('[data-role="detail-skill-desc"]'),
		detailSkillUpgrade: q('[data-role="detail-skill-upgrade"]'),
		detailRelicName: q('[data-role="detail-relic-name"]'),
		detailRelicDesc: q('[data-role="detail-relic-desc"]'),
		searchInput: q('[data-role="search-input"]'),
		clearSearchBtn: q('[data-act="clear-search"]'),
		packDropdown: q('[data-role="pack-dropdown"]'),
		packTrigger: q('[data-role="pack-trigger"]'),
		packLabel: q('[data-role="pack-label"]'),
		packMenu: q('[data-role="pack-menu"]'),
		resetFilterBtn: q('[data-act="reset-filters"]'),
		restoreExcludedBtn: q('[data-act="restore-excluded"]'),
		filterChips: q('[data-role="filter-chips"]'),
		rosterCount: q('[data-role="roster-count"]'),
		batchBar: q('[data-role="batch-bar"]'),
		batchBarTitle: q('[data-role="batch-bar-title"]'),
		batchBarHint: q('[data-role="batch-bar-hint"]'),
		batchSelectAllBtn: q('[data-act="batch-select-all"]'),
		batchClearBtn: q('[data-act="batch-clear"]'),
		batchConfirmBtn: q('[data-act="batch-confirm"]'),
		batchCancelBtn: q('[data-act="batch-cancel"]'),
		batchToggleBtn: q('[data-act="toggle-batch-delete"]'),
		batchBtnLabel: q('[data-role="batch-btn-label"]'),
		rosterScroll: q('[data-role="roster-scroll"]'),
		rosterGrid: q('[data-role="roster-grid"]'),
		pillPathIcon: q('[data-role="pill-path-icon"]'),
		pillPathName: q('[data-role="pill-path-name"]'),
		inspectThumbFallback: q('[data-role="inspect-thumb-fallback"]'),
		inspectThumbBg: q('[data-role="inspect-thumb-bg"]'),
		inspectName: q('[data-role="inspect-name"]'),
		inspectGroup: q('[data-role="inspect-group"]'),
		inspectPack: q('[data-role="inspect-pack"]'),
		inspectFavBtn: q('[data-act="toggle-fav"]'),
		inspectHp: q('[data-role="inspect-hp"]'),
		inspectShield: q('[data-role="inspect-shield"]'),
		inspectBountyBar: q('[data-role="inspect-bounty-bar"]'),
		inspectSkillsLabel: q('[data-role="inspect-skills-label"]'),
		openNativeDetailBtn: q('[data-act="open-native-detail"]'),
		inspectSkillsScroll: q('[data-role="inspect-skills-scroll"]'),
		inspectSkillList: q('[data-role="inspect-skill-list"]'),
		excludeBtnLabel: q('[data-role="exclude-btn-label"]'),
		startRunBtn: q('[data-act="start-run"]'),
		toast: q('[data-role="toast"]'),
	};

	let toastTimer = null;
	const showToast = (msg, duration = 2200) => {
		if (!els.toast || !overlay.isConnected) return;
		clearTimeout(toastTimer);
		els.toast.textContent = msg;
		els.toast.classList.add('is-visible');
		toastTimer = setTimeout(() => els.toast?.classList.remove('is-visible'), duration);
	};

	// ===== 选将界面位置记忆：状态变更后防抖写入，退出时立即落盘 =====
	let memorySaveTimer = null;
	let lastMemorySnapshot = '';
	const collectSetupMemory = () => ({
		step: state.step,
		selectedCharId: state.selectedCharId,
		search: state.search,
		pack: state.pack,
		letter: state.letter,
		category: state.category,
		group: state.group,
		scrollTop: step2RenderedOnce
			? Math.max(0, Math.round(Number(els.rosterScroll?.scrollTop) || 0))
			: Math.max(0, Math.round(Number(savedMemory?.scrollTop) || 0)),
	});
	const persistSetupMemoryNow = () => {
		if (memorySaveTimer) {
			clearTimeout(memorySaveTimer);
			memorySaveTimer = null;
		}
		const snapshot = collectSetupMemory();
		const serialized = JSON.stringify(snapshot);
		if (serialized === lastMemorySnapshot) return;
		lastMemorySnapshot = serialized;
		saveSetupMemory(lib, gachaMode, snapshot);
	};
	const schedulePersistSetupMemory = (delay = 300) => {
		if (memorySaveTimer) clearTimeout(memorySaveTimer);
		memorySaveTimer = setTimeout(() => {
			memorySaveTimer = null;
			persistSetupMemoryNow();
		}, delay);
	};

	if (els.searchInput && state.search) {
		els.searchInput.value = state.search;
	}

	const audioPlayer = createSkillAudioPlayer(subtitle => {
		if (subtitle) showToast(`“${subtitle}”`, 2800);
	});

	let currentVoiceMap = new Map();

	const getFavSet = () => new Set(Array.isArray(lib.config?.favouriteCharacter) ? lib.config.favouriteCharacter : []);

	const getCurrentPath = () => YYJL_PATHS[state.selectedPathId] || YYJL_PATH_LIST[0];

	const getAvailablePool = () => basePool.filter(id => !state.sessionExcluded.has(id));

	const getFilteredRoster = () => {
		let list = getAvailablePool();
		const activeSet = new Set(list);

		if (state.category === 'free' && gachaMode) {
			list = list.filter(id => weeklyFreeSet.has(id));
		} else if (state.category === 'fav') {
			const favSet = getFavSet();
			list = list.filter(id => favSet.has(id));
		} else if (state.category === 'recent') {
			const recentList = getRecentCharacterList(lib, activeSet);
			const recentOrder = new Map(recentList.map((id, idx) => [id, idx]));
			list = list.filter(id => recentOrder.has(id)).sort((a, b) => recentOrder.get(a) - recentOrder.get(b));
		} else if (state.category === 'uncleared') {
			const recs = metaProfile?.characterRecords || {};
			list = list.filter(id => (recs[id]?.wins || 0) <= 0);
		} else if (state.category === 'cleared') {
			const recs = metaProfile?.characterRecords || {};
			list = list.filter(id => (recs[id]?.wins || 0) > 0);
		}

		if (state.group) {
			list = list.filter(id => {
				const info = lib.character?.[id];
				if (!info) return false;
				const isDouble = typeof get?.is?.double === 'function' && get.is.double(id);
				if (state.group === 'double') return isDouble;
				const g = Array.isArray(info) ? info[1] : info.group;
				if (state.group === 'ye') return g === 'ye';
				return !isDouble && g === state.group;
			});
		}

		if (state.letter) {
			list = list.filter(id => getCharacterCapt(id) === state.letter);
		}

		if (state.pack !== 'all') {
			const packObj = lib.characterPack?.[state.pack] || {};
			list = list.filter(id => Boolean(packObj[id]));
		}

		const query = state.search.trim();
		if (query) {
			let matcher;
			try {
				const reg = new RegExp(query, 'i');
				matcher = str => Boolean(str && reg.test(str));
			} catch {
				const kw = query.toLowerCase();
				matcher = str => Boolean(str && str.toLowerCase().includes(kw));
			}
			list = list.filter(id => {
				const name = getPlainCharName(lib, id);
				const ab = lib.translate?.[`${id}_ab`] || '';
				if (matcher(name) || matcher(ab) || matcher(id)) return true;
				return matcher(getSkillSearchBundle(id));
			});
		}

		return list;
	};

	const ensureValidSelection = () => {
		const avail = getAvailablePool();
		if (!avail.length) {
			state.selectedCharId = '';
			return '';
		}
		if (!state.selectedCharId || !avail.includes(state.selectedCharId)) {
			state.selectedCharId = avail[0];
		}
		return state.selectedCharId;
	};

	// ===== 进阶下拉渲染 =====
	const renderAscDropdown = () => {
		if (!els.ascDropdown || maxAsc <= 0) return;
		els.ascLabel.textContent =
			state.selectedAscension === 0 ? '进阶 A0 · 标准' : `进阶 A${state.selectedAscension}`;
		els.ascTrigger.classList.toggle('is-elevated', state.selectedAscension > 0);
		els.ascTrigger.title = getAscensionEffectsSummary(state.selectedAscension);
		els.ascMenu.innerHTML = Array.from({ length: maxAsc + 1 }, (_, i) => {
			const active = i === state.selectedAscension;
			return `
				<button type="button" class="yyjl-pack-option${active ? ' is-active' : ''}" data-asc-val="${i}" role="option" aria-selected="${active}" title="${escapeHtml(getAscensionEffectsSummary(i))}">
					<span>进阶 A${i}${i === 0 ? '（标准）' : ''}</span>
				</button>
			`;
		}).join('');
	};

	const renderAnomDropdown = () => {
		if (!els.anomDropdown || !els.anomMenu) return;
		const info = computeAnomalyStars(Array.from(state.selectedAnomalies));
		const activeCount = info.ids.length;
		els.anomLabel.textContent =
			activeCount > 0
				? info.hasFunModifier
					? `永夜异象 · ${activeCount}项(娱乐)`
					: `永夜异象 · ${info.totalStars}★`
				: '永夜异象 · 0★';
		els.anomTrigger.classList.toggle('is-elevated', activeCount > 0);
		els.anomMenu.innerHTML =
			`<div class="yyjl-anom-menu-head">
				<span>自选规则词条（可多选叠加）</span>
				${activeCount > 0 ? '<button type="button" class="yyjl-anom-clear-btn" data-act="clear-anoms">清空</button>' : ''}
			</div>` +
			YYJL_ANOMALY_LIST.map(a => {
				const picked = state.selectedAnomalies.has(a.id);
				return `
					<button type="button" class="yyjl-anom-option${picked ? ' is-active' : ''}${a.category === 'fun' ? ' is-fun' : ''}" data-anom-id="${escapeHtml(a.id)}" role="option" aria-selected="${picked}">
						<div class="yyjl-anom-opt-top">
							<span class="yyjl-anom-opt-name">${escapeHtml(a.name)}</span>
							<span class="yyjl-anom-opt-tag">${escapeHtml(a.shortTag)}</span>
						</div>
						<p class="yyjl-anom-opt-desc">${escapeHtml(a.desc)}</p>
					</button>
				`;
			}).join('');
	};

	const closeAllDropdowns = () => {
		if (state.packMenuOpen) {
			state.packMenuOpen = false;
			els.packDropdown?.classList.remove('is-open');
			els.packMenu?.classList.add('is-hidden');
			els.packTrigger?.setAttribute('aria-expanded', 'false');
		}
		if (state.ascMenuOpen) {
			state.ascMenuOpen = false;
			els.ascDropdown?.classList.remove('is-open');
			els.ascMenu?.classList.add('is-hidden');
			els.ascTrigger?.setAttribute('aria-expanded', 'false');
		}
		if (state.anomMenuOpen) {
			state.anomMenuOpen = false;
			els.anomDropdown?.classList.remove('is-open');
			els.anomMenu?.classList.add('is-hidden');
			els.anomTrigger?.setAttribute('aria-expanded', 'false');
		}
	};

	// ===== 步骤显隐渲染 =====
	const renderStepState = () => {
		const isStep1 = state.step === 1;
		els.stepView1.classList.toggle('is-hidden', !isStep1);
		els.stepView2.classList.toggle('is-hidden', isStep1);
		els.watermark.classList.toggle('is-dimmed', !isStep1);
		els.stepTab1.classList.toggle('is-active', isStep1);
		els.stepTab1.classList.toggle('is-done', !isStep1);
		els.stepTab2.classList.toggle('is-active', !isStep1);
	};

	// ===== 第一步渲染 =====
	const renderStep1 = () => {
		const current = getCurrentPath();
		const meta = PATH_EXTRA_META[current.id] || {
			code: `PATH · ${String(current.id || '').toUpperCase()}`,
			biasLabel: '构筑流派',
			biasValue: current.subtitle,
		};
		const coreSkill = YYJL_CUSTOM_SKILLS[current.coreSkill];
		const starterRelic = YYJL_RELICS[current.starterRelic];
		const svgRaw = PATH_SVGS[current.id] || PATH_SVGS.blade;

		els.watermark.innerHTML = svgRaw.replace(
			'<svg ',
			'<svg class="yyjl-setup-watermark-svg" stroke-width="0.65" '
		);

		els.pathList.innerHTML = YYJL_PATH_LIST.map(p => {
			const selected = p.id === current.id;
			const icon = PATH_SVGS[p.id] || PATH_SVGS.blade;
			return `
				<button
					type="button"
					class="yyjl-path-item${selected ? ' is-selected' : ''}"
					data-path-id="${escapeHtml(p.id)}"
					role="option"
					aria-selected="${selected}"
				>
					<span class="yyjl-path-icon-box" aria-hidden="true">${icon}</span>
					<span class="yyjl-path-item-text">
						<span class="yyjl-path-item-name">${escapeHtml(p.name)}</span>
						<span class="yyjl-path-item-sub">${escapeHtml(p.subtitle)}</span>
					</span>
				</button>
			`;
		}).join('');

		els.detailCode.textContent = meta.code;
		els.detailName.textContent = current.name;
		els.detailSub.textContent = current.subtitle;
		els.detailIcon.innerHTML = svgRaw;
		els.detailDesc.innerHTML = formatRichPlainText(current.desc);

		const bonusShield = Number(current.bonusBaseHujia) || 0;
		els.detailMeta.innerHTML = `
			<span class="yyjl-detail-meta-item${bonusShield > 0 ? ' is-accent' : ''}">
				<span>${escapeHtml(meta.biasLabel)}</span>
				<strong>${escapeHtml(meta.biasValue)}</strong>
			</span>
			<span class="yyjl-detail-meta-item">
				<span>初始护甲基线</span>
				<strong>${configBaseShield + bonusShield} 点</strong>
			</span>
		`;

		els.detailSkillName.textContent = coreSkill?.name || '-';
		els.detailSkillDesc.innerHTML = formatRichPlainText(coreSkill?.desc || '');
		els.detailSkillUpgrade.innerHTML = '';
		els.detailSkillUpgrade.style.display = 'none';

		els.detailRelicName.textContent = starterRelic?.name || '-';
		els.detailRelicDesc.innerHTML = formatRichPlainText(starterRelic?.desc || '');
	};

	// ===== 第二步：筛选栏渲染 =====
	const renderPackMenu = () => {
		const activePack = packs.find(p => p.id === state.pack);
		let triggerText = '武将包：全部';
		if (activePack && state.letter) {
			triggerText = `${state.letter.toUpperCase()} · ${activePack.label}`;
		} else if (activePack) {
			triggerText = `武将包：${activePack.label}`;
		} else if (state.letter) {
			triggerText = `首字母：${state.letter.toUpperCase()}`;
		}
		els.packLabel.textContent = triggerText;
		els.packTrigger.classList.toggle('is-filtered', state.pack !== 'all' || Boolean(state.letter));

		const lettersHtml = letters.length
			? `
				<div class="yyjl-pack-letters">
					${letters
						.map(
							ch =>
								`<button type="button" class="yyjl-pack-letter-btn${state.letter === ch ? ' is-active' : ''}" data-letter="${ch}">${ch.toUpperCase()}</button>`
						)
						.join('')}
				</div>
			`
			: '';

		const availCount = getAvailablePool().length;
		const optionsHtml = [
			`<button type="button" class="yyjl-pack-option${state.pack === 'all' ? ' is-active' : ''}" data-pack-id="all" role="option" aria-selected="${state.pack === 'all'}">
				<span>全部武将包</span>
				<span class="yyjl-pack-count">${availCount}</span>
			</button>`,
			...packs.map(
				p => `
					<button type="button" class="yyjl-pack-option${state.pack === p.id ? ' is-active' : ''}" data-pack-id="${escapeHtml(p.id)}" role="option" aria-selected="${state.pack === p.id}">
						<span>${escapeHtml(p.label)}</span>
						<span class="yyjl-pack-count">${p.count}</span>
					</button>
				`
			),
		].join('');

		els.packMenu.innerHTML = lettersHtml + optionsHtml;
	};

	const renderFilters = () => {
		const avail = getAvailablePool();
		const freeCount = gachaMode ? avail.filter(id => weeklyFreeSet.has(id)).length : 0;

		const parts = [
			`<button type="button" class="yyjl-filter-chip${state.category === 'all' ? ' is-active' : ''}" data-cat="all">全部</button>`,
		];
		if (gachaMode && weeklyFreeSet.size > 0) {
			parts.push(
				`<button type="button" class="yyjl-filter-chip${state.category === 'free' ? ' is-active' : ''}" data-cat="free"><span>本周限免</span><span class="yyjl-chip-num">${freeCount}</span></button>`
			);
		}
		const recs = metaProfile?.characterRecords || {};
		const unclearedCount = avail.filter(id => (recs[id]?.wins || 0) <= 0).length;
		const clearedCount = avail.length - unclearedCount;
		parts.push(
			`<button type="button" class="yyjl-filter-chip${state.category === 'uncleared' ? ' is-active' : ''}" data-cat="uncleared"><span>未首通</span><span class="yyjl-chip-num">${unclearedCount}</span></button>`,
			`<button type="button" class="yyjl-filter-chip${state.category === 'cleared' ? ' is-active' : ''}" data-cat="cleared"><span>已通关</span><span class="yyjl-chip-num">${clearedCount}</span></button>`,
			`<button type="button" class="yyjl-filter-chip${state.category === 'fav' ? ' is-active' : ''}" data-cat="fav">收藏</button>`,
			`<button type="button" class="yyjl-filter-chip${state.category === 'recent' ? ' is-active' : ''}" data-cat="recent">最近</button>`,
			'<span class="yyjl-filter-vsep" aria-hidden="true"></span>'
		);
		for (const g of groups) {
			parts.push(
				`<button type="button" class="yyjl-filter-chip yyjl-filter-chip--group${state.group === g ? ' is-active' : ''}" data-group="${escapeHtml(g)}">${escapeHtml(getGroupLabel(lib, g))}</button>`
			);
		}
		els.filterChips.innerHTML = parts.join('');

		const hasFilter =
			Boolean(state.search.trim()) ||
			state.pack !== 'all' ||
			Boolean(state.letter) ||
			state.category !== 'all' ||
			Boolean(state.group);
		els.resetFilterBtn.classList.toggle('is-hidden', !hasFilter);
		els.clearSearchBtn.classList.toggle('is-hidden', !state.search);

		const excludedCount = state.sessionExcluded.size;
		els.restoreExcludedBtn.classList.toggle('is-hidden', excludedCount === 0);
		if (excludedCount > 0) {
			els.restoreExcludedBtn.textContent = `恢复剔除 (${excludedCount})`;
		}

		renderPackMenu();
	};

	// ===== 第二步：武将网格（使用本体原生 ui.create.button 保留勾玉/势力/书法字体，增量分片加载） =====
	const createCharCardNode = (id, favSet) => {
		const plainName = getPlainCharName(lib, id);
		const isSelected = id === state.selectedCharId;
		const isFree = gachaMode && weeklyFreeSet.has(id);
		const isFav = favSet.has(id);

		const isBatchDeletable = gachaMode ? Boolean(ownedSet && ownedSet.has(id)) : !state.sessionExcluded.has(id);
		const isBatchMarked = state.batchDeleteMode && state.batchSelected.has(id);

		const slot = document.createElement('div');
		slot.className = `yyjl-char-slot${isSelected ? ' is-selected' : ''}${isBatchMarked ? ' is-batch-marked' : ''}${
			state.batchDeleteMode && !isBatchDeletable ? ' is-batch-disabled' : ''
		}`;
		slot.dataset.charId = id;
		slot.setAttribute('role', 'option');
		slot.setAttribute('tabindex', '0');
		slot.setAttribute('aria-selected', String(isSelected));
		slot.title = `${plainName}（左键选定 · 右键打开武将资料）`;

		let nativeBtn = null;
		try {
			if (ui?.create?.button) {
				nativeBtn = ui.create.button(id, 'character', slot, true);
				nativeBtn.classList.add('longcharacter', 'yyjl-setup-native-btn');
			} else {
				slot.innerHTML = `<div class="yyjl-char-fallback">${escapeHtml(plainName)}</div>`;
			}
		} catch {
			slot.innerHTML = `<div class="yyjl-char-fallback">${escapeHtml(plainName)}</div>`;
		}

		const batchCheck = document.createElement('span');
		batchCheck.className = 'yyjl-char-batch-check';
		batchCheck.setAttribute('aria-hidden', 'true');
		batchCheck.innerHTML =
			'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>';
		slot.appendChild(batchCheck);

		const charRec = metaProfile?.characterRecords?.[id] || null;
		const masteryTier = getCharacterMasteryTier(charRec);
		const bestAsc = masteryTier > 0 ? Math.max(0, Number(charRec?.bestAscension) || 0) : -1;

		if (isFree || isFav || masteryTier > 0) {
			const badges = document.createElement('span');
			badges.className = 'yyjl-char-slot-badges';
			badges.setAttribute('aria-hidden', 'true');
			const masteryHtml =
				masteryTier >= 4
					? `<span class="yyjl-char-mastery-tag is-crown">${CROWN_SVG}<span>A20</span></span>`
					: masteryTier > 0
						? `<span class="yyjl-char-mastery-tag"><span>${'★'.repeat(masteryTier)}</span><span>A${bestAsc}</span></span>`
						: '';
			badges.innerHTML = `
				${masteryHtml}
				${isFree ? '<span class="yyjl-char-free-tag">限免</span>' : ''}
				${
					isFav
						? `<span class="yyjl-char-fav-dot"><svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 3 14.9 8.9 21.4 9.8 16.7 14.4 17.8 20.9 12 17.8 6.2 20.9 7.3 14.4 2.6 9.8 9.1 8.9 12 3" /></svg></span>`
						: ''
				}
			`;
			slot.appendChild(badges);
		}

		// 移动端长按同样打开本体武将资料页
		let longPressTimer = null;
		let longPressed = false;
		slot.addEventListener(
			'touchstart',
			e => {
				longPressed = false;
				const touch = e.touches?.[0];
				longPressTimer = setTimeout(() => {
					longPressed = true;
					openNativeCharacterDetail(
						id,
						nativeBtn,
						touch ? { clientX: touch.clientX, clientY: touch.clientY } : null,
						syncAfterNativeDetailClose
					);
				}, 480);
			},
			{ passive: true }
		);
		const clearLongPress = () => {
			if (longPressTimer) {
				clearTimeout(longPressTimer);
				longPressTimer = null;
			}
		};
		slot.addEventListener('touchend', clearLongPress, { passive: true });
		slot.addEventListener('touchmove', clearLongPress, { passive: true });
		slot.addEventListener('touchcancel', clearLongPress, { passive: true });

		slot.addEventListener('click', () => {
			if (longPressed) {
				longPressed = false;
				return;
			}
			if (state.batchDeleteMode) {
				toggleBatchSelection(id);
				return;
			}
			selectCharacter(id);
		});

		slot.addEventListener('keydown', e => {
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				if (state.batchDeleteMode) {
					toggleBatchSelection(id);
					return;
				}
				selectCharacter(id);
			}
		});

		slot.addEventListener('contextmenu', e => {
			e.preventDefault();
			e.stopPropagation();
			selectCharacter(id, { playVoice: false });
			openNativeCharacterDetail(id, nativeBtn, e, syncAfterNativeDetailClose);
		});

		return slot;
	};

	const appendNextRosterChunk = (targetCount = RENDER_CHUNK_SIZE) => {
		if (renderedCount >= currentFilteredList.length) return;
		const favSet = getFavSet();
		const end = Math.min(currentFilteredList.length, renderedCount + targetCount);
		const frag = document.createDocumentFragment();
		for (let i = renderedCount; i < end; i++) {
			frag.appendChild(createCharCardNode(currentFilteredList[i], favSet));
		}
		els.rosterGrid.appendChild(frag);
		renderedCount = end;
	};

	// 恢复上次滚动位置（若目标位置超出已渲染分片，先按需补渲染分片）
	const restoreRosterScrollIfNeeded = () => {
		const target = pendingScrollRestore;
		pendingScrollRestore = 0;
		if (!target || !currentFilteredList.length || !els.rosterScroll) return;
		let guard = 0;
		while (
			renderedCount < currentFilteredList.length &&
			els.rosterScroll.scrollHeight < target + els.rosterScroll.clientHeight &&
			guard < 64
		) {
			appendNextRosterChunk(RENDER_CHUNK_SIZE);
			guard += 1;
		}
		els.rosterScroll.scrollTop = target;
	};

	const renderRosterGrid = ({ preserveScroll = false } = {}) => {
		currentFilteredList = getFilteredRoster();
		els.rosterCount.textContent = `${currentFilteredList.length} 将`;
		els.rosterGrid.innerHTML = '';
		renderedCount = 0;

		if (!preserveScroll) {
			els.rosterScroll.scrollTop = 0;
		}

		if (!currentFilteredList.length) {
			els.rosterGrid.innerHTML = `
				<div class="yyjl-roster-empty">
					<span>当前筛选条件下暂无可选武将</span>
					<button type="button" class="yyjl-reset-filter-btn" data-act="empty-reset">清空全部筛选</button>
				</div>
			`;
			els.rosterGrid.querySelector('[data-act="empty-reset"]')?.addEventListener('click', resetAllFilters);
			return;
		}

		const selectedIdx = currentFilteredList.indexOf(state.selectedCharId);
		const initialBatch =
			selectedIdx >= RENDER_CHUNK_SIZE
				? Math.min(currentFilteredList.length, selectedIdx + 24)
				: RENDER_CHUNK_SIZE;
		appendNextRosterChunk(initialBatch);
		if (state.batchDeleteMode) renderBatchBar();
	};

	const syncGridSelectionHighlight = () => {
		els.rosterGrid.querySelectorAll('.yyjl-char-slot').forEach(slot => {
			const hit = slot.dataset.charId === state.selectedCharId;
			slot.classList.toggle('is-selected', hit);
			slot.setAttribute('aria-selected', String(hit));
		});
	};

	// ===== 第二步：右侧极简档案 + 完整技能直览（点击原生技能播放语音） + 已选命途联动 =====
	const renderInspectPanel = () => {
		const path = getCurrentPath();
		const coreSkill = YYJL_CUSTOM_SKILLS[path.coreSkill];
		const starterRelic = YYJL_RELICS[path.starterRelic];
		const pathIcon = PATH_SVGS[path.id] || PATH_SVGS.blade;

		els.pillPathIcon.innerHTML = pathIcon;
		els.pillPathName.textContent = path.name;

		const charId = ensureValidSelection();
		audioPlayer.stop();
		currentVoiceMap = new Map();

		if (!charId || !lib.character?.[charId]) {
			els.inspectThumbFallback.textContent = '-';
			els.inspectThumbBg.style.backgroundImage = '';
			els.inspectName.textContent = '未选择';
			els.inspectGroup.textContent = '-';
			els.inspectPack.textContent = '';
			els.inspectHp.textContent = '-';
			els.inspectShield.textContent = '-';
			els.inspectSkillsLabel.textContent = '武将技能';
			els.inspectSkillList.innerHTML =
				'<p class="yyjl-direct-skill-empty">当前候选将池为空，可点击上方「恢复剔除」恢复武将。</p>';
			els.openNativeDetailBtn.classList.add('is-hidden');
			els.startRunBtn.disabled = true;
			return;
		}

		els.startRunBtn.disabled = false;
		els.openNativeDetailBtn.classList.remove('is-hidden');

		const meta = getCharacterMeta(lib, charId);
		const plainName = getPlainCharName(lib, charId);
		const packInfo = resolveCharacterPack(charId);
		const packText = packInfo?.fullHtml
			? typeof get?.plainText === 'function'
				? get.plainText(packInfo.fullHtml)
				: String(packInfo.fullHtml).replace(/<[^>]+>/g, '')
			: '';
		const isDouble = typeof get?.is?.double === 'function' && get.is.double(charId);
		const groupLabel = isDouble ? '双' : getGroupLabel(lib, meta.group);

		els.inspectThumbFallback.textContent = plainName.slice(0, 1);
		els.inspectThumbBg.style.backgroundImage = '';
		applyCharacterPortrait(els.inspectThumbBg, lib, charId);

		const isFav = getFavSet().has(charId);
		els.inspectFavBtn.classList.toggle('is-fav', isFav);
		els.inspectFavBtn.querySelector('polygon')?.setAttribute('fill', isFav ? 'currentColor' : 'none');

		els.inspectName.textContent = plainName;
		els.inspectGroup.textContent = groupLabel;
		els.inspectPack.textContent = packText || (gachaMode && weeklyFreeSet.has(charId) ? '本周永夜限免' : '常规将池');

		els.inspectHp.textContent = meta.hpText || String(meta.baseHp);
		const bonusShield = Number(path.bonusBaseHujia) || 0;
		const totalShield = meta.startShield + bonusShield;
		if (bonusShield > 0) {
			els.inspectShield.innerHTML = `${totalShield}<span class="yyjl-inspect-stat-bonus">(+${bonusShield} 命途)</span>`;
		} else {
			els.inspectShield.textContent = String(totalShield);
		}

		// 渲染单将 4 档远征印记与首通/高进阶赏金进度
		if (els.inspectBountyBar) {
			const rec = metaProfile?.characterRecords?.[charId] || null;
			const bestAsc = rec && (rec.wins || 0) > 0 ? Math.max(0, Number(rec.bestAscension) || 0) : -1;
			const claimedSet = new Set(Array.isArray(rec?.claimedTiers) ? rec.claimedTiers : []);
			els.inspectBountyBar.innerHTML = CHARACTER_BOUNTY_TIERS.map(tier => {
				const done = bestAsc >= tier.minAsc || claimedSet.has(tier.id);
				const rewardTip = gachaMode
					? `${tier.label}（通关 A${tier.minAsc}+）：+${tier.pulls * SINGLE_PULL_COST} 晶钻${done ? ' · 已达成' : ''}`
					: `${tier.label}（通关 A${tier.minAsc}+）${done ? ' · 已点亮' : ''}`;
				const shortText = tier.id === 'clear' ? '首通' : `A${tier.minAsc}`;
				return `<span class="yyjl-bounty-pill${done ? ' is-done' : ''}" title="${escapeHtml(rewardTip)}">${shortText}</span>`;
			}).join('');
		}

		// 剔除按钮文案：抽卡模式且为已拥有武将时显示“删除武将”，否则显示“剔除武将”
		const isGachaOwned = Boolean(gachaMode && ownedSet && ownedSet.has(charId));
		els.excludeBtnLabel.textContent = isGachaOwned ? '删除武将' : '剔除武将';

		// 解析真实技能与语音列表（复用 characterDetail/dataResolver.js）
		let skillData = { primarySkills: [], derivationSkills: [], rawSkillIds: [] };
		try {
			skillData = resolveCharacterSkills(charId);
		} catch {}
		try {
			const voiceData = resolveCharacterVoices(charId, charId, skillData);
			currentVoiceMap = voiceData.skillAudioMap || new Map();
		} catch {
			currentVoiceMap = new Map();
		}

		const allCharSkills = [...skillData.primarySkills, ...skillData.derivationSkills];
		els.inspectSkillsLabel.textContent = `武将技能 · ${allCharSkills.length}`;

		let charSkillsHtml = '';
		if (allCharSkills.length) {
			charSkillsHtml = allCharSkills
				.map(sk => {
					const voices = currentVoiceMap.get(sk.id) || [];
					const badgeLabels = (sk.badges || []).slice(0, 2).map(b => b.text);
					if (sk.isDerivation) badgeLabels.unshift('衍生');
					const badgesHtml = badgeLabels
						.map(t => `<span class="yyjl-direct-skill-kind">${escapeHtml(t)}</span>`)
						.join('');
					const titleHint = voices.length
						? `点击播放【${sk.name}】语音（共 ${voices.length} 条）`
						: `点击尝试播放【${sk.name}】语音`;
					return `
						<article
							class="yyjl-direct-skill yyjl-direct-skill--playable"
							data-play-skill="${escapeHtml(sk.id)}"
							data-sfx="none"
							title="${escapeHtml(titleHint)}"
						>
							<div class="yyjl-direct-skill-head">
								<span class="yyjl-direct-skill-name-wrap">
									<h3 class="yyjl-direct-skill-name">${escapeHtml(sk.name)}</h3>
									${AUDIO_ICON_SVG}
								</span>
								<span class="yyjl-direct-skill-badges">${badgesHtml}</span>
							</div>
							<div class="yyjl-direct-skill-desc">${sk.descHtml || '暂无技能描述'}</div>
						</article>
					`;
				})
				.join('');
		} else {
			charSkillsHtml = '<p class="yyjl-direct-skill-empty">该武将暂无可展示的原生技能。</p>';
		}

		const pathSynergyHtml = `
			<div class="yyjl-direct-divider">
				<span class="yyjl-direct-divider-label">已选命途联动</span>
				<span class="yyjl-direct-divider-path">${escapeHtml(path.name)}</span>
			</div>
			${
				coreSkill
					? `
						<article class="yyjl-direct-skill">
							<div class="yyjl-direct-skill-head">
								<h3 class="yyjl-direct-skill-name">${escapeHtml(coreSkill.name)}</h3>
								<span class="yyjl-direct-skill-kind is-accent">命途核心技</span>
							</div>
							<p class="yyjl-direct-skill-desc">${formatRichPlainText(coreSkill.desc || '')}</p>
						</article>
					`
					: ''
			}
			${
				starterRelic
					? `
						<article class="yyjl-direct-skill">
							<div class="yyjl-direct-skill-head">
								<h3 class="yyjl-direct-skill-name">${escapeHtml(starterRelic.name)}</h3>
								<span class="yyjl-direct-skill-kind is-accent">初始遗物</span>
							</div>
							<p class="yyjl-direct-skill-desc">${formatRichPlainText(starterRelic.desc)}</p>
						</article>
					`
					: ''
			}
		`;

		els.inspectSkillList.innerHTML = charSkillsHtml + pathSynergyHtml;
		els.inspectSkillsScroll.scrollTop = 0;
	};

	const playRandomSkillVoice = charId => {
		if (!charId || !overlay.isConnected) return;
		const candidates = [];
		for (const [skillId, items] of currentVoiceMap.entries()) {
			if (!Array.isArray(items) || !items.length) continue;
			for (const item of items) {
				if (item?.file) candidates.push({ skillId, item });
			}
		}
		if (candidates.length) {
			const picked = candidates[Math.floor(Math.random() * candidates.length)];
			const skillEl = els.inspectSkillList?.querySelector(
				`[data-play-skill="${CSS.escape(picked.skillId)}"]`
			);
			if (audioPlayer.playItem(picked.item, skillEl)) return;
		}
		// 兜底：未解析到具体音频文件时，随机抽取一个技能调用本体 trySkillAudio
		const skillNodes = Array.from(els.inspectSkillList?.querySelectorAll('[data-play-skill]') || []);
		if (skillNodes.length) {
			const randomNode = skillNodes[Math.floor(Math.random() * skillNodes.length)];
			const skillId = randomNode?.dataset?.playSkill;
			if (skillId) audioPlayer.playFallback(charId, skillId);
		}
	};

	const selectCharacter = (id, { playVoice = true } = {}) => {
		if (!id || !lib.character?.[id]) return;
		state.selectedCharId = id;
		syncGridSelectionHighlight();
		renderInspectPanel();
		schedulePersistSetupMemory();
		if (playVoice) playRandomSkillVoice(id);
	};

	const syncAfterNativeDetailClose = () => {
		if (!overlay.isConnected) return;
		renderFilters();
		renderRosterGrid({ preserveScroll: true });
		renderInspectPanel();
	};

	const resetAllFilters = () => {
		state.search = '';
		state.pack = 'all';
		state.letter = '';
		state.category = 'all';
		state.group = '';
		if (els.searchInput) els.searchInput.value = '';
		renderFilters();
		renderRosterGrid();
		schedulePersistSetupMemory();
	};

	const isCharBatchDeletable = id => {
		if (!id) return false;
		return gachaMode ? Boolean(ownedSet && ownedSet.has(id)) : !state.sessionExcluded.has(id);
	};

	const syncBatchCardStates = () => {
		els.rosterGrid.classList.toggle('is-batch-mode', state.batchDeleteMode);
		els.rosterGrid.querySelectorAll('.yyjl-char-slot').forEach(slot => {
			const id = slot.dataset.charId;
			const deletable = isCharBatchDeletable(id);
			const marked = state.batchDeleteMode && deletable && state.batchSelected.has(id);
			slot.classList.toggle('is-batch-marked', marked);
			slot.classList.toggle('is-batch-disabled', state.batchDeleteMode && !deletable);
		});
	};

	const renderBatchBar = () => {
		const active = state.batchDeleteMode;
		const verb = gachaMode ? '删除' : '剔除';
		const count = state.batchSelected.size;
		els.batchBar?.classList.toggle('is-hidden', !active);
		els.batchToggleBtn?.classList.toggle('is-active', active);
		if (els.batchBtnLabel) {
			els.batchBtnLabel.textContent = active ? '退出批量' : `批量${verb}`;
		}
		if (!active) return;

		if (els.batchBarTitle) {
			els.batchBarTitle.textContent = `批量${verb} · 已选 ${count} 名`;
		}
		if (els.batchBarHint) {
			els.batchBarHint.textContent = gachaMode
				? '点击卡面勾选要永久删除的已拥有武将（限免未拥有武将不可删除）'
				: '点击卡面勾选要从本次候选批量剔除的武将';
		}
		if (els.batchConfirmBtn) {
			els.batchConfirmBtn.disabled = count <= 0;
			els.batchConfirmBtn.textContent = `确认${verb} (${count})`;
		}
		if (els.batchClearBtn) {
			els.batchClearBtn.disabled = count <= 0;
		}
		if (els.batchSelectAllBtn) {
			const deletableInView = currentFilteredList.filter(isCharBatchDeletable);
			const allChecked =
				deletableInView.length > 0 && deletableInView.every(id => state.batchSelected.has(id));
			els.batchSelectAllBtn.textContent = allChecked ? '取消全选' : '全选当前';
			els.batchSelectAllBtn.disabled = deletableInView.length === 0;
		}
	};

	const setBatchDeleteMode = active => {
		state.batchDeleteMode = Boolean(active);
		if (!state.batchDeleteMode) {
			state.batchSelected.clear();
		} else {
			// 清理已不可删除的残留勾选
			for (const id of Array.from(state.batchSelected)) {
				if (!isCharBatchDeletable(id)) state.batchSelected.delete(id);
			}
		}
		syncBatchCardStates();
		renderBatchBar();
	};

	const toggleBatchSelection = id => {
		if (!isCharBatchDeletable(id)) {
			showToast(gachaMode ? '本周限免未拥有武将不可删除' : '该武将当前不可剔除');
			return;
		}
		if (state.batchSelected.has(id)) {
			state.batchSelected.delete(id);
		} else {
			state.batchSelected.add(id);
		}
		syncBatchCardStates();
		renderBatchBar();
	};

	const executeBatchDelete = () => {
		const targets = Array.from(state.batchSelected).filter(isCharBatchDeletable);
		if (!targets.length) {
			showToast('请先勾选至少 1 名武将');
			return;
		}

		const deletingSet = new Set(targets);
		if (gachaMode) {
			const remainingAvailable = getAvailablePool().filter(
				id => !(deletingSet.has(id) && !weeklyFreeSet.has(id))
			);
			if (remainingAvailable.length < 1) {
				showToast('至少需保留 1 名可出战武将');
				return;
			}
			const previewNames = targets
				.slice(0, 8)
				.map(id => `「${getPlainCharName(lib, id)}」`)
				.join('、');
			const moreSuffix = targets.length > 8 ? ` 等共 ${targets.length} 名武将` : `（共 ${targets.length} 名）`;
			openConfirmDialog({
				title: `批量删除已拥有武将（${targets.length} 名）`,
				message: `确定要从「已拥有武将」中永久删除以下武将吗？\n${previewNames}${moreSuffix}\n删除后非限免武将将立即从出战将池移除，后续需重新抽卡获得。`,
				confirmText: `确认删除 (${targets.length})`,
				onConfirm: () => {
					const res = removeOwnedCharacters(lib, game, targets, gachaProfile);
					if (!res.ok || !res.removed.length) return;
					const removedSet = new Set(res.removed);
					for (const id of res.removed) {
						ownedSet.delete(id);
					}
					basePool = basePool.filter(id => !(removedSet.has(id) && !weeklyFreeSet.has(id)));
					randomBasePool = randomBasePool.filter(id => !(removedSet.has(id) && !weeklyFreeSet.has(id)));
					setBatchDeleteMode(false);
					rebuildPoolMetadata();
					ensureValidSelection();
					renderFilters();
					renderRosterGrid();
					renderInspectPanel();
					schedulePersistSetupMemory();
					showToast(`已批量删除 ${res.removed.length} 名武将`);
				},
			});
			return;
		}

		const remainingAvailable = getAvailablePool().filter(id => !deletingSet.has(id));
		if (remainingAvailable.length < 1) {
			showToast('至少需保留 1 名可出战武将');
			return;
		}
		for (const id of targets) {
			state.sessionExcluded.add(id);
		}
		setBatchDeleteMode(false);
		rebuildPoolMetadata();
		ensureValidSelection();
		renderFilters();
		renderRosterGrid();
		renderInspectPanel();
		schedulePersistSetupMemory();
		showToast(`已批量剔除 ${targets.length} 名武将（可点击上方「恢复剔除」还原）`);
	};

	const setStep = nextStep => {
		state.step = nextStep;
		closeAllDropdowns();
		audioPlayer.stop();
		if (nextStep === 1 && state.batchDeleteMode) {
			setBatchDeleteMode(false);
		}
		renderStepState();
		if (nextStep === 1) {
			renderStep1();
		} else {
			step2RenderedOnce = true;
			renderFilters();
			renderRosterGrid();
			renderInspectPanel();
			renderBatchBar();
		}
		schedulePersistSetupMemory();
	};

	// ===== 简洁确认弹窗（严格遵循 tokens.css，零 Emoji） =====
	const openConfirmDialog = ({ title, message, confirmText = '确认', onConfirm }) => {
		overlay.querySelectorAll('.yyjl-confirm-backdrop').forEach(el => el.remove());
		const backdrop = document.createElement('div');
		backdrop.className = 'yyjl-confirm-backdrop';
		backdrop.setAttribute('role', 'dialog');
		backdrop.setAttribute('aria-modal', 'true');
		backdrop.innerHTML = `
			<div class="yyjl-confirm-box">
				<div class="yyjl-confirm-head">
					<span class="yyjl-confirm-title">${escapeHtml(title)}</span>
				</div>
				<div class="yyjl-confirm-body">${escapeHtml(message)}</div>
				<div class="yyjl-confirm-foot">
					<button type="button" class="yyjl-confirm-btn" data-act="cancel">取消</button>
					<button type="button" class="yyjl-confirm-btn is-primary" data-act="confirm" data-sfx="danger">${escapeHtml(confirmText)}</button>
				</div>
			</div>
		`;
		const close = () => backdrop.remove();
		backdrop.addEventListener('click', e => {
			if (e.target === backdrop) close();
		});
		backdrop.querySelector('[data-act="cancel"]')?.addEventListener('click', close);
		backdrop.querySelector('[data-act="confirm"]')?.addEventListener('click', () => {
			close();
			onConfirm?.();
		});
		overlay.appendChild(backdrop);
	};

	// ===== 清理与退出 =====
	const onDocClick = () => closeAllDropdowns();
	const onDocKeyDown = e => {
		if (e.key === 'Escape') {
			closeAllDropdowns();
			overlay.querySelectorAll('.yyjl-confirm-backdrop').forEach(el => el.remove());
		}
	};

	const cleanupAndRemove = () => {
		persistSetupMemoryNow();
		clearTimeout(toastTimer);
		audioPlayer.reset();
		document.removeEventListener('click', onDocClick);
		document.removeEventListener('keydown', onDocKeyDown);
		hideYyjlPopover();
		overlay.remove();
	};

	// ===== 事件绑定 =====
	document.addEventListener('click', onDocClick);
	document.addEventListener('keydown', onDocKeyDown);

	els.stepTab1.addEventListener('click', () => setStep(1));
	els.stepTab2.addEventListener('click', () => setStep(2));
	q('[data-act="to-step-2"]')?.addEventListener('click', () => setStep(2));
	q('[data-act="back-step-1"]')?.addEventListener('click', () => setStep(1));
	q('[data-act="change-path"]')?.addEventListener('click', () => setStep(1));

	q('[data-act="back-lobby"]')?.addEventListener('click', () => {
		cleanupAndRemove();
		if (typeof onBackToLobby === 'function') {
			onBackToLobby();
		} else {
			onExitMode?.();
		}
	});

	// 永夜异象多选下拉
	if (els.anomTrigger && els.anomMenu) {
		els.anomTrigger.addEventListener('click', e => {
			e.stopPropagation();
			const nextOpen = !state.anomMenuOpen;
			closeAllDropdowns();
			state.anomMenuOpen = nextOpen;
			els.anomDropdown.classList.toggle('is-open', nextOpen);
			els.anomMenu.classList.toggle('is-hidden', !nextOpen);
			els.anomTrigger.setAttribute('aria-expanded', String(nextOpen));
		});
		els.anomMenu.addEventListener('click', e => {
			e.stopPropagation();
			if (e.target.closest('[data-act="clear-anoms"]')) {
				state.selectedAnomalies.clear();
				renderAnomDropdown();
				return;
			}
			const opt = e.target.closest('[data-anom-id]');
			if (!opt) return;
			const aid = opt.dataset.anomId;
			if (state.selectedAnomalies.has(aid)) {
				state.selectedAnomalies.delete(aid);
			} else {
				state.selectedAnomalies.add(aid);
			}
			renderAnomDropdown();
		});
	}

	// 进阶难度下拉
	if (els.ascTrigger && els.ascMenu) {
		els.ascTrigger.addEventListener('click', e => {
			e.stopPropagation();
			const nextOpen = !state.ascMenuOpen;
			closeAllDropdowns();
			state.ascMenuOpen = nextOpen;
			els.ascDropdown.classList.toggle('is-open', nextOpen);
			els.ascMenu.classList.toggle('is-hidden', !nextOpen);
			els.ascTrigger.setAttribute('aria-expanded', String(nextOpen));
		});
		els.ascMenu.addEventListener('click', e => {
			const opt = e.target.closest('[data-asc-val]');
			if (!opt) return;
			state.selectedAscension = Math.max(0, Math.min(maxAsc, Number(opt.dataset.ascVal) || 0));
			saveSelectedAscension(lib, game, state.selectedAscension, gachaMode);
			closeAllDropdowns();
			renderAscDropdown();
			showToast(state.selectedAscension === 0 ? '已切换至标准难度（A0）' : `已切换至进阶难度 A${state.selectedAscension}`);
		});
	}

	// 第一步命途切换
	els.pathList.addEventListener('click', e => {
		const btn = e.target.closest('[data-path-id]');
		if (!btn) return;
		state.selectedPathId = btn.dataset.pathId;
		renderStep1();
	});

	// 第二步搜索（阻止事件冒泡到本体全局快捷键）
	els.searchInput.addEventListener('mousedown', e => e.stopPropagation());
	els.searchInput.addEventListener('keydown', e => e.stopPropagation());
	els.searchInput.addEventListener('input', e => {
		state.search = e.target.value;
		renderFilters();
		renderRosterGrid();
		schedulePersistSetupMemory();
	});

	els.clearSearchBtn.addEventListener('click', () => {
		state.search = '';
		els.searchInput.value = '';
		els.searchInput.focus();
		renderFilters();
		renderRosterGrid();
		schedulePersistSetupMemory();
	});

	els.resetFilterBtn.addEventListener('click', resetAllFilters);

	els.restoreExcludedBtn.addEventListener('click', () => {
		if (!state.sessionExcluded.size) return;
		state.sessionExcluded.clear();
		rebuildPoolMetadata();
		renderFilters();
		renderRosterGrid();
		renderInspectPanel();
		schedulePersistSetupMemory();
		showToast('已恢复全部剔除武将');
	});

	// 武将包 & 首字母下拉
	els.packTrigger.addEventListener('click', e => {
		e.stopPropagation();
		const nextOpen = !state.packMenuOpen;
		closeAllDropdowns();
		state.packMenuOpen = nextOpen;
		els.packDropdown.classList.toggle('is-open', nextOpen);
		els.packMenu.classList.toggle('is-hidden', !nextOpen);
		els.packTrigger.setAttribute('aria-expanded', String(nextOpen));
	});

	els.packMenu.addEventListener('click', e => {
		e.stopPropagation();
		const letterBtn = e.target.closest('[data-letter]');
		if (letterBtn) {
			const ch = letterBtn.dataset.letter;
			state.letter = state.letter === ch ? '' : ch;
			renderFilters();
			renderRosterGrid();
			schedulePersistSetupMemory();
			return;
		}
		const opt = e.target.closest('[data-pack-id]');
		if (opt) {
			state.pack = opt.dataset.packId;
			closeAllDropdowns();
			renderFilters();
			renderRosterGrid();
			schedulePersistSetupMemory();
		}
	});

	// 分类与势力筛选
	els.filterChips.addEventListener('click', e => {
		const catBtn = e.target.closest('[data-cat]');
		if (catBtn) {
			state.category = catBtn.dataset.cat;
			renderFilters();
			renderRosterGrid();
			schedulePersistSetupMemory();
			return;
		}
		const grpBtn = e.target.closest('[data-group]');
		if (grpBtn) {
			state.group = state.group === grpBtn.dataset.group ? '' : grpBtn.dataset.group;
			renderFilters();
			renderRosterGrid();
			schedulePersistSetupMemory();
		}
	});

	// 武将网格滚动加载更多分片
	els.rosterScroll.addEventListener('scroll', () => {
		schedulePersistSetupMemory(200);
		if (renderedCount >= currentFilteredList.length) return;
		const { scrollTop, clientHeight, scrollHeight } = els.rosterScroll;
		if (scrollTop + clientHeight >= scrollHeight - 240) {
			appendNextRosterChunk(RENDER_CHUNK_SIZE);
		}
	});

	// 右侧收藏切换（实时写入本体 favouriteCharacter 配置）
	els.inspectFavBtn.addEventListener('click', () => {
		const charId = state.selectedCharId;
		if (!charId) return;
		if (!Array.isArray(lib.config.favouriteCharacter)) {
			lib.config.favouriteCharacter = [];
		}
		const idx = lib.config.favouriteCharacter.indexOf(charId);
		const plainName = getPlainCharName(lib, charId);
		if (idx >= 0) {
			lib.config.favouriteCharacter.splice(idx, 1);
			showToast(`已取消收藏 · ${plainName}`);
		} else {
			lib.config.favouriteCharacter.push(charId);
			showToast(`已加入收藏 · ${plainName}`);
		}
		try {
			game.saveConfig('favouriteCharacter', lib.config.favouriteCharacter);
		} catch {}
		renderRosterGrid({ preserveScroll: true });
		renderInspectPanel();
	});

	// 点击右侧原生技能 → 播放对应技能语音
	els.inspectSkillList.addEventListener('click', e => {
		const item = e.target.closest('[data-play-skill]');
		if (!item) return;
		// 若用户正在划词复制正文，则不误触播音
		const selText = window.getSelection?.()?.toString?.() || '';
		if (selText.trim()) return;

		const skillId = item.dataset.playSkill;
		const charId = state.selectedCharId;
		if (!skillId || !charId) return;
		const voiceItems = currentVoiceMap.get(skillId) || [];
		const played = audioPlayer.playCycle(charId, skillId, voiceItems, item);
		if (!played) {
			const skName = lib.translate?.[skillId] || skillId;
			showToast(`「${skName}」暂无可用技能语音`);
		}
	});

	// 点击「武将资料」→ 打开本体原生资料页
	els.openNativeDetailBtn.addEventListener('click', e => {
		const charId = state.selectedCharId;
		if (!charId) return;
		openNativeCharacterDetail(charId, els.inspectThumbBg, e, syncAfterNativeDetailClose);
	});

	// 随机武将
	q('[data-act="random-char"]')?.addEventListener('click', () => {
		const pool = currentFilteredList.length
			? currentFilteredList
			: randomBasePool.filter(id => !state.sessionExcluded.has(id) && basePool.includes(id));
		const source = pool.length ? pool : getAvailablePool();
		if (!source.length) return;
		const candidates = source.length > 1 ? source.filter(id => id !== state.selectedCharId) : source;
		const pick = candidates[Math.floor(Math.random() * candidates.length)];
		state.selectedCharId = pick;

		const idxInFiltered = currentFilteredList.indexOf(pick);
		if (idxInFiltered >= renderedCount) {
			appendNextRosterChunk(idxInFiltered - renderedCount + 12);
		}
		syncGridSelectionHighlight();
		renderInspectPanel();
		const activeCard = els.rosterGrid.querySelector(`.yyjl-char-slot[data-char-id="${CSS.escape(pick)}"]`);
		activeCard?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
		schedulePersistSetupMemory();
		showToast(`随机选定 · ${getPlainCharName(lib, pick)}`);
		playRandomSkillVoice(pick);
	});

	// 批量删除/剔除交互
	els.batchToggleBtn?.addEventListener('click', () => {
		if (gachaMode && (!ownedSet || ownedSet.size === 0)) {
			showToast('当前暂无已拥有的可删除武将');
			return;
		}
		setBatchDeleteMode(!state.batchDeleteMode);
	});

	els.batchCancelBtn?.addEventListener('click', () => {
		setBatchDeleteMode(false);
	});

	els.batchClearBtn?.addEventListener('click', () => {
		state.batchSelected.clear();
		syncBatchCardStates();
		renderBatchBar();
	});

	els.batchSelectAllBtn?.addEventListener('click', () => {
		const deletableInView = currentFilteredList.filter(isCharBatchDeletable);
		if (!deletableInView.length) return;
		const allChecked = deletableInView.every(id => state.batchSelected.has(id));
		if (allChecked) {
			for (const id of deletableInView) state.batchSelected.delete(id);
		} else {
			// 自动保留至少 1 名可出战武将（防止全选后直接报错）
			const available = getAvailablePool();
			const keepAtLeastOne = !gachaMode || weeklyFreeSet.size === 0;
			const maxDeletableNonWeekly = keepAtLeastOne ? Math.max(0, available.length - 1) : Infinity;
			let selectedNonWeekly = Array.from(state.batchSelected).filter(
				id => isCharBatchDeletable(id) && (!gachaMode || !weeklyFreeSet.has(id))
			).length;
			for (const id of deletableInView) {
				if (state.batchSelected.has(id)) continue;
				const isNonWeekly = !gachaMode || !weeklyFreeSet.has(id);
				if (isNonWeekly && selectedNonWeekly >= maxDeletableNonWeekly) continue;
				state.batchSelected.add(id);
				if (isNonWeekly) selectedNonWeekly += 1;
			}
		}
		syncBatchCardStates();
		renderBatchBar();
	});

	els.batchConfirmBtn?.addEventListener('click', () => {
		executeBatchDelete();
	});

	// 剔除 / 删除武将
	q('[data-act="exclude-char"]')?.addEventListener('click', () => {
		if (state.batchDeleteMode && state.batchSelected.size > 0) {
			executeBatchDelete();
			return;
		}
		const charId = state.selectedCharId;
		if (!charId) return;
		const plainName = getPlainCharName(lib, charId);
		const isGachaOwned = Boolean(gachaMode && ownedSet && ownedSet.has(charId));

		if (isGachaOwned) {
			const isWeekly = weeklyFreeSet.has(charId);
			if (!isWeekly && getAvailablePool().length <= 1) {
				showToast('至少需保留 1 名可出战武将');
				return;
			}
			const msg = isWeekly
				? `确定要从「已拥有武将」中删除「${plainName}」吗？\n删除后将不再永久拥有该武将（本周限免期间仍可试玩），后续需重新抽卡获得。`
				: `确定要从「已拥有武将」中删除「${plainName}」吗？\n删除后将立即从出战将池中移除，后续需重新抽卡获得。`;
			openConfirmDialog({
				title: '删除已拥有武将',
				message: msg,
				confirmText: '确认删除',
				onConfirm: () => {
					const res = removeOwnedCharacter(lib, game, charId, gachaProfile);
					if (!res.ok) return;
					ownedSet.delete(charId);
					if (!isWeekly) {
						basePool = basePool.filter(id => id !== charId);
						randomBasePool = randomBasePool.filter(id => id !== charId);
						rebuildPoolMetadata();
					}
					ensureValidSelection();
					renderFilters();
					renderRosterGrid();
					renderInspectPanel();
					schedulePersistSetupMemory();
					showToast(`已删除 · ${plainName}`);
				},
			});
			return;
		}

		if (getAvailablePool().length <= 1) {
			showToast('至少需保留 1 名可出战武将');
			return;
		}
		state.sessionExcluded.add(charId);
		rebuildPoolMetadata();
		ensureValidSelection();
		renderFilters();
		renderRosterGrid();
		renderInspectPanel();
		schedulePersistSetupMemory();
		showToast(`已从本次候选剔除 · ${plainName}（可点击上方「恢复剔除」还原）`);
	});

	// 开启远征
	els.startRunBtn.addEventListener('click', () => {
		const charId = state.selectedCharId;
		if (!charId) return;
		try {
			game.addRecentCharacter?.(charId);
		} catch {}
		cleanupAndRemove();
		onStartNew?.({
			character: charId,
			pathId: state.selectedPathId,
			ascension: state.selectedAscension,
			anomalies: Array.from(state.selectedAnomalies),
		});
	});

	// 初始渲染（按记忆位置恢复步骤 / 筛选 / 武将 / 滚动位置）
	renderAscDropdown();
	renderAnomDropdown();
	renderStepState();
	if (state.step === 2) {
		step2RenderedOnce = true;
		renderFilters();
		renderRosterGrid();
		restoreRosterScrollIfNeeded();
		renderInspectPanel();
		renderBatchBar();
	} else {
		renderStep1();
	}

	return overlay;
}
