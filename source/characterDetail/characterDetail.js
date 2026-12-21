import { lib, game, ui, get, _status } from '../../../../noname.js';
import {
	resolveCharacterMeta,
	resolveCharacterSkills,
	resolveCharacterVoices,
	resolveSkinContext,
	getCurrentSkinLabel,
	scanCharacterSkins,
	applySkinSelection,
} from './dataResolver.js';

/** 扩展配置键 */
export const CONFIG_ENABLE_KEY = 'extension_永夜之境_character_detail_enable';
export const CONFIG_THEME_KEY = 'extension_永夜之境_character_detail_theme';
export const CONFIG_SKILL_PINYIN_KEY = 'extension_永夜之境_character_detail_skill_pinyin';
export const CONFIG_SKILL_BADGE_KEY = 'extension_永夜之境_character_detail_skill_badge';
export const CONFIG_BOOK_PALETTE_KEY = 'extension_永夜之境_character_detail_book_palette';
export const CONFIG_VOICE_SUBTITLE_KEY = 'extension_永夜之境_character_detail_voice_subtitle';

/** 样式表节点与原始 charactercard 引用 */
let cssLinkNode = null;
let origCharactercard = null;
let hooked = false;
let activeInstance = null;

/** SVG 图标集（轻量内联，零外部图片依赖） */
const ICONS = {
	back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/><path d="M9 12h10"/></svg>`,
	speaker: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none"/><path class="yyzj-cd-wave1" d="M15.5 8.5a5 5 0 0 1 0 7"/><path class="yyzj-cd-wave2" d="M18.8 5.8a9 9 0 0 1 0 12.4"/></svg>`,
	playSmall: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>`,
	stopSmall: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
	star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>`,
	ban: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/></svg>`,
	skin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 4.5 6 7l-3-1.5L1.5 10l4 2v8.5h13V12l4-2L21 5.5 18 7l-2.5-2.5a3.5 3.5 0 0 1-7 0Z"/></svg>`,
	themeScroll: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h11"/><path d="M5 4a2 2 0 1 0 0 4h1"/><path d="M19 16a2 2 0 1 1 0 4H7a3 3 0 0 1-3-3V6"/></svg>`,
	themeStar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`,
	shield: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 4 5.5v6c0 5.1 3.4 9.7 8 11 4.6-1.3 8-5.9 8-11v-6L12 2z"/></svg>`,
	close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
};

/**
 * 当前是否开启新版武将资料页（默认开启）
 */
export function isCharacterDetailEnabled() {
	const val = lib.config[CONFIG_ENABLE_KEY];
	return val === undefined ? true : Boolean(val);
}

/** 支持的主题列表 */
const THEME_OPTIONS = [
	{ id: 'sgs', label: '古卷风', title: '三国古卷风' },
	{ id: 'yongye', label: '星穹风', title: '星穹二次元风' },
	{ id: 'native', label: '本体风', title: '本体经典半透风' },
	{ id: 'auto', label: '主题风', title: '跟随本体主题（简约 / 音乐 / 木纹）' },
	{ id: 'book', label: '书页风', title: '典藏书页风（支持 6 套自定义色板）' },
];

/** 典藏书页风内置色板（7 套） */
const BOOK_PALETTE_OPTIONS = [
	{ id: 'paper', label: '素雅书页', swatch: '#f9f6ef' },
	{ id: 'celadon', label: '青瓷水墨', swatch: '#eef5f2' },
	{ id: 'frost', label: '冰霜雪境', swatch: '#f1f5fb' },
	{ id: 'sakura', label: '绯樱手账', swatch: '#fcf3f5' },
	{ id: 'parchment', label: '鎏金羊皮', swatch: '#f3e7ce' },
	{ id: 'midnight', label: '深海墨蓝', swatch: '#161e2e' },
	{ id: 'obsidian', label: '玄墨鎏金', swatch: '#151519' },
];

const BOOK_PALETTE_IDS = new Set(BOOK_PALETTE_OPTIONS.map(p => p.id));

/**
 * 规范化主题 ID
 * @param {string} theme
 * @returns {'sgs'|'yongye'|'native'|'auto'|'book'}
 */
function normalizeTheme(theme) {
	if (theme === 'yongye' || theme === 'native' || theme === 'auto' || theme === 'book') return theme;
	return 'sgs';
}

/**
 * 规范化书页风色板 ID
 * @param {string} palette
 * @returns {string}
 */
function normalizeBookPalette(palette) {
	return BOOK_PALETTE_IDS.has(palette) ? palette : 'paper';
}

/**
 * 读取当前典藏书页风色板
 */
export function getCharacterDetailBookPalette() {
	return normalizeBookPalette(lib.config[CONFIG_BOOK_PALETTE_KEY]);
}

/**
 * 保存典藏书页风色板并在当前页面立即生效
 * @param {string} palette
 */
export function setCharacterDetailBookPalette(palette) {
	const normalized = normalizeBookPalette(palette);
	game.saveConfig(CONFIG_BOOK_PALETTE_KEY, normalized);
	if (activeInstance?.setBookPalette) {
		activeInstance.setBookPalette(normalized);
	}
}

/**
 * 读取当前无名杀本体主题（简约 / 音乐 / 木纹）
 * @returns {'simple'|'music'|'woodden'}
 */
function getCoreTheme() {
	const t = lib.config.theme;
	if (t === 'woodden' || t === 'music' || t === 'simple') return t;
	return 'simple';
}

/**
 * 读取当前主题（'sgs' 三国杀官方风 | 'yongye' 永夜星穹风 | 'native' 本体经典半透风）
 */
export function getCharacterDetailTheme() {
	return normalizeTheme(lib.config[CONFIG_THEME_KEY]);
}

/**
 * 保存主题并在当前打开的资料页上立即切换
 * @param {'sgs'|'yongye'|'native'} theme
 */
export function setCharacterDetailTheme(theme) {
	const normalized = normalizeTheme(theme);
	game.saveConfig(CONFIG_THEME_KEY, normalized);
	if (activeInstance?.setTheme) {
		activeInstance.setTheme(normalized);
	}
}

/**
 * 规范化技能拼音显示模式
 * @param {string} mode
 * @returns {'off'|'native'|'all'}
 */
function normalizeSkillPinyinMode(mode) {
	if (mode === 'native' || mode === 'all') return mode;
	return 'off';
}

/**
 * 读取技能拼音显示模式（'off' 全部隐藏 | 'native' 仅本体风显示 | 'all' 全部风格显示）
 */
export function getCharacterDetailSkillPinyin() {
	return normalizeSkillPinyinMode(lib.config[CONFIG_SKILL_PINYIN_KEY]);
}

/**
 * 保存技能拼音显示模式并实时生效
 * @param {'off'|'native'|'all'} mode
 */
export function setCharacterDetailSkillPinyin(mode) {
	const normalized = normalizeSkillPinyinMode(mode);
	game.saveConfig(CONFIG_SKILL_PINYIN_KEY, normalized);
	if (activeInstance?.setSkillPinyin) {
		activeInstance.setSkillPinyin(normalized);
	}
}

/**
 * 当前是否显示技能类型标签徽章（默认开启）
 */
export function isCharacterDetailSkillBadgeEnabled() {
	const val = lib.config[CONFIG_SKILL_BADGE_KEY];
	return val === undefined ? true : Boolean(val);
}

/**
 * 保存技能类型标签徽章开关并实时生效
 * @param {boolean} enable
 */
export function setCharacterDetailSkillBadge(enable) {
	const normalized = Boolean(enable);
	game.saveConfig(CONFIG_SKILL_BADGE_KEY, normalized);
	if (activeInstance?.setSkillBadge) {
		activeInstance.setSkillBadge(normalized);
	}
}

/**
 * 当前是否显示播放语音时的浮动台词字幕条（默认开启）
 */
export function isCharacterDetailVoiceSubtitleEnabled() {
	const val = lib.config[CONFIG_VOICE_SUBTITLE_KEY];
	return val === undefined ? true : Boolean(val);
}

/**
 * 保存语音台词字幕条开关并实时生效
 * @param {boolean} enable
 */
export function setCharacterDetailVoiceSubtitle(enable) {
	const normalized = Boolean(enable);
	game.saveConfig(CONFIG_VOICE_SUBTITLE_KEY, normalized);
	if (activeInstance?.setVoiceSubtitle) {
		activeInstance.setVoiceSubtitle(normalized);
	}
}

/**
 * 加载资料页专属样式表
 */
function ensureStylesheet() {
	if (typeof document === 'undefined') return;
	if (cssLinkNode && cssLinkNode.parentNode) return;
	const existing = document.getElementById('yongye-character-detail-style');
	if (existing) {
		cssLinkNode = existing;
		return;
	}
	const link = document.createElement('link');
	link.id = 'yongye-character-detail-style';
	link.rel = 'stylesheet';
	link.href = `${lib.assetURL}extension/永夜之境/source/characterDetail/characterDetail.css?t=${Date.now()}`;
	document.head.appendChild(link);
	cssLinkNode = link;
}

/**
 * 安全给元素设置武将/形态立绘背景（完整兼容 characterSubstitute 临时角色与永夜之境多形态兜底）
 * @param {HTMLElement} el
 * @param {string} baseName
 * @param {string} targetId
 * @param {{ noskin?: boolean }} [opts]
 */
function setPortraitBackground(el, baseName, targetId, opts = {}) {
	if (!el) return;
	let isTemp = false;
	const subList = lib.characterSubstitute[baseName];
	const subEntry = Array.isArray(subList) ? subList.find(s => s[0] === targetId) : null;
	if (!lib.character[targetId] && subEntry) {
		isTemp = true;
		lib.character[targetId] = get.convertedCharacter(['', '', 0, [], subEntry[1]]);
	}
	try {
		if (opts.noskin) {
			el.setBackground(targetId, 'character', 'noskin');
		} else {
			const directImg = !lib.config.skin?.[targetId] && lib.character[targetId]?.img;
			if (directImg) {
				el.setBackgroundImage(directImg);
			} else {
				el.setBackground(targetId, 'character');
			}
		}
	} finally {
		if (isTemp) {
			delete lib.character[targetId];
		}
	}
}

/**
 * 构建带拼音/ID 的名称 HTML（对齐本体 show_characternamepinyin / show_skillnamepinyin）
 * @param {string} nameHtml
 * @param {string} note
 * @param {string} configMode
 */
function renderNameWithNote(nameHtml, note, configMode) {
	if (!note || !configMode || configMode === 'doNotShow') {
		return `<span class="yyzj-cd-name-main">${nameHtml}</span>`;
	}
	if (configMode === 'showPinyin2' || configMode === 'showCodeIdentifier2') {
		return `<span class="yyzj-cd-name-main">${nameHtml}</span><span class="yyzj-cd-name-bracket">[${note}]</span>`;
	}
	return `<ruby class="yyzj-cd-ruby"><span class="yyzj-cd-name-main">${nameHtml}</span><rp>（</rp><rt>${note}</rt><rp>）</rp></ruby>`;
}

/**
 * 防叠音语音试听控制器
 * @param {(text: string) => void} onSubtitle
 */
function createAudioController(onSubtitle) {
	let currentAudio = null;
	let currentEl = null;
	let currentFile = null;
	const cycleIndexMap = new Map();

	const clearActive = () => {
		if (currentEl) {
			currentEl.classList.remove('is-playing');
			currentEl = null;
		}
		currentFile = null;
	};

	const stop = () => {
		if (currentAudio) {
			try {
				currentAudio.pause();
				currentAudio.onended = null;
				currentAudio.onerror = null;
				currentAudio.remove();
			} catch {
				// ignore
			}
			currentAudio = null;
		}
		clearActive();
	};

	const clearSkillAudioThrottle = filePath => {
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

	const playFile = (item, el, showToast = false) => {
		if (!item?.file) return;
		// 点击正在播放的同一条单句时，切换为停止
		if (currentAudio && currentEl === el && currentFile === item.file && !showToast) {
			stop();
			return;
		}
		stop();
		clearSkillAudioThrottle(item.file);

		currentEl = el || null;
		currentFile = item.file;
		if (currentEl) currentEl.classList.add('is-playing');
		if (showToast && item.hasText && typeof onSubtitle === 'function') {
			onSubtitle(item.text);
		}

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
		if (!currentAudio) {
			clearActive();
		}
	};

	const playCycle = (groupKey, items, el, showToast = true) => {
		if (!Array.isArray(items) || !items.length) return;
		const idx = cycleIndexMap.get(groupKey) || 0;
		const safeIdx = idx % items.length;
		cycleIndexMap.set(groupKey, (safeIdx + 1) % items.length);
		playFile(items[safeIdx], el, showToast);
	};

	const resetCycles = () => {
		stop();
		cycleIndexMap.clear();
	};

	return {
		stop,
		playSingle: (item, el) => playFile(item, el, false),
		playCycle,
		resetCycles,
	};
}

/**
 * 渲染血量勾玉与护甲节点
 * @param {HTMLElement} container
 * @param {number} hp
 * @param {number} maxHp
 * @param {number} hujia
 */
function renderHpDisplay(container, hp, maxHp, hujia) {
	container.innerHTML = '';
	const isFiniteHp = Number.isFinite(hp) && Number.isFinite(maxHp);
	if (!isFiniteHp) {
		const badge = ui.create.div('.yyzj-cd-hp-compact', container);
		badge.innerHTML = `<span class="yyzj-cd-magatama"></span><span class="yyzj-cd-hp-num">∞</span>`;
		return;
	}

	if (maxHp > 0 && maxHp <= 5 && hp <= maxHp) {
		for (let i = 0; i < maxHp; i++) {
			const bead = ui.create.div('.yyzj-cd-magatama', container);
			if (i >= hp) bead.classList.add('is-lost');
		}
	} else {
		const compact = ui.create.div('.yyzj-cd-hp-compact', container);
		const text = hp === maxHp ? `×${hp}` : `${hp}/${maxHp}`;
		compact.innerHTML = `<span class="yyzj-cd-magatama"></span><span class="yyzj-cd-hp-num">${text}</span>`;
	}

	if (hujia > 0) {
		const shield = ui.create.div('.yyzj-cd-shield-badge', container);
		shield.innerHTML = `<span class="yyzj-cd-shield-icon">${ICONS.shield}</span><span class="yyzj-cd-shield-num">${hujia}</span>`;
	}
}

/**
 * 打开新版独立武将资料页面
 * @param {string} name 武将 ID
 * @param {HTMLElement|null} [sourcenode] 来源节点（武将包列表项）
 * @param {boolean|string|null} [noedit] 是否禁止编辑收藏/禁用，或指定模式字符串（如 'guozhan'）
 * @param {boolean} [resume] 关闭时是否调用 game.resume2()
 * @param {HTMLElement|null} [avatar] 局内头像节点
 * @param {string} [audioName] 当前皮肤/形态名
 */
export function openCharacterDetail(name, sourcenode, noedit, resume, avatar, audioName) {
	if (!name) return;
	if (!audioName) audioName = name;
	if (_status.dragged) return;

	ensureStylesheet();

	// 若已有实例打开，先清理旧实例（避免多次暂停/状态残留）
	if (activeInstance) {
		activeInstance.close(true);
	}

	// 同步本体暂停与模糊遮罩状态
	const isSimpleTheme = lib.config.theme === 'simple';
	if (!isSimpleTheme) {
		ui.window?.classList.add('shortcutpaused');
		ui.menuContainer?.classList.add('forceopaque');
	} else {
		ui.window?.classList.add('systempaused');
		ui.menuContainer?.classList.add('transparent2');
	}
	if (lib.config.blur_ui) {
		ui.arena?.classList.add('blur');
		ui.system?.classList.add('blur');
		ui.menuContainer?.classList.add('blur');
	}

	// 解析数据
	const meta = resolveCharacterMeta(name);
	const skillData = resolveCharacterSkills(name);
	const skinCtx = resolveSkinContext(name);

	// 内部状态
	let currentTheme = getCharacterDetailTheme();
	let currentBookPalette = getCharacterDetailBookPalette();
	let activeTab = 'skill';
	let activeFormId = audioName || name;
	let skinList = [];
	let skinDrawerOpen = false;
	let subtitleTimer = null;
	let closed = false;

	// 根容器（复用 .popup-container 保持 z-index 低于 .poplayer(20) 和 #poptip(21)）
	const layer = ui.create.div('.popup-container.yyzj-cd-layer');
	const syncCoreThemeDataset = () => {
		layer.dataset.coreTheme = getCoreTheme();
		layer.dataset.musicBlue = document.body?.dataset?.background_color_music === 'blue' ? 'true' : 'false';
	};
	layer.dataset.theme = currentTheme;
	layer.dataset.bookPalette = currentBookPalette;
	syncCoreThemeDataset();
	layer.dataset.hasForms = meta.substitutes.length ? 'true' : 'false';
	layer.dataset.skillPinyin = getCharacterDetailSkillPinyin();
	layer.dataset.skillBadge = isCharacterDetailSkillBadgeEnabled() ? 'on' : 'off';
	layer.style.setProperty('--cd-group-bg', meta.groupStyle.bg);
	layer.style.setProperty('--cd-group-accent', meta.groupStyle.accent);
	layer.style.setProperty('--cd-group-glow', meta.groupStyle.glow);

	// 永夜星穹风动态氛围底图层（镜像立绘 + 柔焦暗角）
	const ambientBg = ui.create.div('.yyzj-cd-ambient', layer);
	const ambientImg = ui.create.div('.yyzj-cd-ambient-img', ambientBg);
	ui.create.div('.yyzj-cd-ambient-vignette', ambientBg);

	// 主壳体
	const shell = ui.create.div('.yyzj-cd-shell', layer);

	// ========== 顶部栏 ==========
	const topbar = ui.create.div('.yyzj-cd-topbar', shell);
	const backBtn = ui.create.div('.yyzj-cd-back-btn', topbar);
	backBtn.innerHTML = `<span class="yyzj-cd-icon">${ICONS.back}</span><span class="yyzj-cd-back-title">武将详情</span>`;

	const topRight = ui.create.div('.yyzj-cd-top-actions', topbar);

	// 典藏书页风色板快捷圆点（仅书页风时显示，与扩展设置实时双向同步）
	const paletteBar = ui.create.div('.yyzj-cd-palette-bar', topRight);
	const paletteDots = new Map();
	const updatePaletteDots = () => {
		for (const p of BOOK_PALETTE_OPTIONS) {
			paletteDots.get(p.id)?.classList.toggle('is-active', p.id === currentBookPalette);
		}
	};
	for (const p of BOOK_PALETTE_OPTIONS) {
		const dot = ui.create.div('.yyzj-cd-palette-dot', paletteBar);
		dot.style.background = p.swatch;
		dot.title = `色板：${p.label}`;
		dot.listen(e => {
			e?.stopPropagation?.();
			setCharacterDetailBookPalette(p.id);
		});
		paletteDots.set(p.id, dot);
	}
	updatePaletteDots();

	const themeSwitcher = ui.create.div('.yyzj-cd-theme-switcher', topRight);
	const themeBtns = new Map();
	const updateThemeButton = () => {
		for (const opt of THEME_OPTIONS) {
			themeBtns.get(opt.id)?.classList.toggle('is-active', opt.id === currentTheme);
		}
	};
	for (const opt of THEME_OPTIONS) {
		const btn = ui.create.div('.yyzj-cd-theme-pill', themeSwitcher);
		btn.textContent = opt.label;
		btn.title = opt.title;
		btn.listen(() => setCharacterDetailTheme(opt.id));
		themeBtns.set(opt.id, btn);
	}
	updateThemeButton();

	// ========== 主体两栏 ==========
	const workspace = ui.create.div('.yyzj-cd-workspace', shell);

	// --- 左侧：大立绘卡牌区 ---
	const leftCol = ui.create.div('.yyzj-cd-left', workspace);
	const cardStage = ui.create.div('.yyzj-cd-card-stage', leftCol);
	cardStage.style.setProperty('--cd-portrait-ratio', String(350 / 464));
	const cardFrame = ui.create.div('.yyzj-cd-card-frame', cardStage);
	cardFrame.dataset.rarity = meta.rarity.key;

	// 立绘本体
	const portraitImg = ui.create.div('.yyzj-cd-portrait', cardFrame);
	setPortraitBackground(portraitImg, name, activeFormId);

	// 左侧经典信息竖条（古卷风为左侧传统牌框，星穹风转为底部现代悬浮胶囊）
	const cardRail = ui.create.div('.yyzj-cd-card-rail', cardFrame);
	const groupBadge = ui.create.div('.yyzj-cd-group-badge', cardRail);
	groupBadge.dataset.group = meta.primaryGroup;
	groupBadge.textContent = meta.groupText;

	const cardVerticalName = ui.create.div('.yyzj-cd-card-name', cardRail);
	cardVerticalName.innerHTML = meta.fullDisplayHtml;

	const cardRarity = ui.create.div('.yyzj-cd-card-rarity', cardRail);
	cardRarity.dataset.rarity = meta.rarity.key;
	cardRarity.textContent = meta.rarity.short;

	// 立绘右下角勾玉血量
	const cardHp = ui.create.div('.yyzj-cd-card-hp', cardFrame);
	renderHpDisplay(cardHp, meta.hp, meta.maxHp, meta.hujia);

	// 立绘品阶印记（古卷风底部红金印章，仅史诗/传说等高品阶高亮展示）
	/* const sealBadge = ui.create.div('.yyzj-cd-seal-badge', cardFrame);
	sealBadge.dataset.rarity = meta.rarity.key;
	sealBadge.textContent = meta.rarity.label; */

	// 技能试听字幕浮条
	const subtitleBar = ui.create.div('.yyzj-cd-subtitle', cardFrame);
	const hideSubtitle = () => {
		if (subtitleTimer) {
			clearTimeout(subtitleTimer);
			subtitleTimer = null;
		}
		subtitleBar.classList.remove('is-visible');
	};
	const showSubtitle = text => {
		if (!text || !isCharacterDetailVoiceSubtitleEnabled()) return;
		subtitleBar.textContent = `“${text}”`;
		subtitleBar.classList.add('is-visible');
		if (subtitleTimer) clearTimeout(subtitleTimer);
		subtitleTimer = setTimeout(() => {
			subtitleBar.classList.remove('is-visible');
		}, 4200);
	};

	// 立绘底部皮肤名称条
	const skinLabelBar = ui.create.div('.yyzj-cd-skin-bar', cardFrame);
	const updateSkinLabel = () => {
		skinLabelBar.textContent = getCurrentSkinLabel(skinCtx, activeFormId);
	};
	updateSkinLabel();

	// 多形态切换条（characterSubstitute）
	const formsStrip = ui.create.div('.yyzj-cd-forms-strip', leftCol);
	if (!meta.substitutes.length) {
		formsStrip.classList.add('is-hidden');
	} else {
		// 支持鼠标滚轮横向滚动切换条（兼容触控滑动）
		formsStrip.addEventListener(
			'wheel',
			e => {
				if (formsStrip.scrollWidth <= formsStrip.clientWidth) return;
				const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
				if (!delta) return;
				e.preventDefault();
				e.stopPropagation();
				formsStrip.scrollLeft += delta;
			},
			{ passive: false }
		);
		if (lib.config.touchscreen) {
			lib.setScroll(formsStrip);
		}
	}

	// 左侧底部快捷操作栏（收藏 / 禁用 / 皮肤）
	const leftActions = ui.create.div('.yyzj-cd-left-actions', leftCol);

	const favBtn = ui.create.div('.yyzj-cd-action-btn.yyzj-cd-fav-btn', leftActions);
	const updateFavUI = () => {
		const isFav = Array.isArray(lib.config.favouriteCharacter) && lib.config.favouriteCharacter.includes(name);
		favBtn.classList.toggle('active', isFav);
		favBtn.innerHTML = `<span class="yyzj-cd-icon">${ICONS.star}</span><span>${isFav ? '已收藏' : '收藏'}</span>`;
	};
	updateFavUI();

	const banBtn = ui.create.div('.yyzj-cd-action-btn.yyzj-cd-ban-btn.character', leftActions);
	banBtn.link = name;
	banBtn._banning = 'offline';
	banBtn.updateBanned = function () {
		if (noedit === true) return;
		const banKey = typeof noedit === 'string' ? `${noedit}_banned` : `${get.mode()}_banned`;
		const isBanned = Array.isArray(lib.config[banKey]) && lib.config[banKey].includes(name);
		banBtn.classList.toggle('active', isBanned);
		banBtn.innerHTML = `<span class="yyzj-cd-icon">${ICONS.ban}</span><span>${isBanned ? '已禁用' : '禁用'}</span>`;
		if (sourcenode && typeof sourcenode.updateBanned === 'function') {
			sourcenode.updateBanned();
		}
	};
	banBtn.innerHTML = `<span class="yyzj-cd-icon">${ICONS.ban}</span><span>禁用</span>`;
	banBtn.updateBanned();

	if (noedit === true) {
		favBtn.classList.add('is-disabled');
		banBtn.classList.add('is-disabled');
	}

	const skinBtn = ui.create.div('.yyzj-cd-action-btn.yyzj-cd-skin-btn.is-disabled', leftActions);
	skinBtn.innerHTML = `<span class="yyzj-cd-icon">${ICONS.skin}</span><span>皮肤</span>`;

	// --- 右侧：信息主面板 + 右外挂竖排三标签 ---
	const rightCol = ui.create.div('.yyzj-cd-right', workspace);
	const panelShell = ui.create.div('.yyzj-cd-panel-shell', rightCol);

	// 右侧顶部横幅（称号 + 武将包/分包）
	const panelBanner = ui.create.div('.yyzj-cd-panel-banner', panelShell);
	const bannerMain = ui.create.div('.yyzj-cd-banner-main', panelBanner);
	const bannerTitleHtml = meta.titleHtml
		? `<span class="yyzj-cd-banner-title">${meta.titleHtml}</span>`
		: `<span class="yyzj-cd-banner-title">${meta.fullDisplayHtml}</span>`;
	const bannerPackHtml = meta.pack.fullHtml
		? `<span class="yyzj-cd-banner-pack">${meta.pack.fullHtml}</span>`
		: '';
	bannerMain.innerHTML = `${bannerTitleHtml}${bannerPackHtml}`;

	const hpValueText =
		Number.isFinite(meta.hp) && Number.isFinite(meta.maxHp)
			? meta.hp === meta.maxHp
				? `${meta.hp}`
				: `${meta.hp}/${meta.maxHp}`
			: '∞';
	const hujiaValueText = meta.hujia > 0 ? ` · ${meta.hujia}护甲` : '';

	// 中央主体 + 外挂竖排 Tab 容器
	const panelBodyWrap = ui.create.div('.yyzj-cd-panel-body-wrap', panelShell);
	const contentViewport = ui.create.div('.yyzj-cd-content-viewport', panelBodyWrap);

	// 三个模块容器
	const tabSkillsPane = ui.create.div('.yyzj-cd-pane.yyzj-cd-pane-skills', contentViewport);
	const tabIntroPane = ui.create.div('.yyzj-cd-pane.yyzj-cd-pane-intro', contentViewport);
	const tabVoicesPane = ui.create.div('.yyzj-cd-pane.yyzj-cd-pane-voices', contentViewport);

	// 右侧外挂竖排三标签
	const tabRail = ui.create.div('.yyzj-cd-tab-rail', panelBodyWrap);
	const tabDefs = [
		{ id: 'skill', label: '技能', pane: tabSkillsPane },
		{ id: 'intro', label: '简介', pane: tabIntroPane },
		{ id: 'voice', label: '配音', pane: tabVoicesPane },
	];
	const tabButtons = new Map();
	const switchTab = tabId => {
		activeTab = tabId;
		for (const def of tabDefs) {
			const isActive = def.id === tabId;
			tabButtons.get(def.id)?.classList.toggle('is-active', isActive);
			def.pane.classList.toggle('is-active', isActive);
		}
	};
	for (const def of tabDefs) {
		const btn = ui.create.div('.yyzj-cd-tab-btn', tabRail);
		btn.textContent = def.label;
		btn.listen(() => switchTab(def.id));
		tabButtons.set(def.id, btn);
	}

	// 触屏滚动支持
	if (lib.config.touchscreen) {
		lib.setScroll(tabSkillsPane);
		lib.setScroll(tabIntroPane);
		lib.setScroll(tabVoicesPane);
	}

	// 音频控制器
	const audioCtrl = createAudioController(showSubtitle);

	// 当前语音数据（随皮肤/形态变化重新计算）
	let voiceData = resolveCharacterVoices(name, activeFormId, skillData);

	// ========== 渲染 Tab 1：技能 ==========
	const renderSkillsPane = () => {
		tabSkillsPane.innerHTML = '';
		const renderSkillCard = entry => {
			const card = ui.create.div('.yyzj-cd-skill-card', tabSkillsPane);
			if (entry.isDerivation) card.classList.add('is-derivation');

			const header = ui.create.div('.yyzj-cd-skill-header', card);
			const leftTitle = ui.create.div('.yyzj-cd-skill-title-group', header);

			const nameTag = ui.create.div('.yyzj-cd-skill-name', leftTitle);
			if (entry.isDerivation && meta.groupNature) {
				nameTag.dataset.nature = meta.groupNature;
			}
			nameTag.innerHTML = renderNameWithNote(entry.name, entry.pinyin, lib.config.show_skillnamepinyin);

			const audioItems = voiceData.skillAudioMap.get(entry.id) || [];
			if (audioItems.length) {
				nameTag.classList.add('is-playable');
				nameTag.title = `点击播放【${entry.name}】语音（共 ${audioItems.length} 条）`;
				const audioIcon = document.createElement('span');
				audioIcon.className = 'yyzj-cd-skill-audio-icon';
				audioIcon.setAttribute('aria-hidden', 'true');
				audioIcon.innerHTML = ICONS.speaker;
				nameTag.appendChild(audioIcon);
				nameTag.listen(() => {
					audioCtrl.playCycle(`skill:${entry.id}`, audioItems, nameTag, true);
				});
			}

			for (const badge of entry.badges) {
				const b = ui.create.div('.yyzj-cd-skill-badge', leftTitle);
				b.dataset.kind = badge.kind;
				b.textContent = badge.text;
			}

			const desc = ui.create.div('.yyzj-cd-skill-desc', card);
			desc.innerHTML = entry.descHtml;

			// 内联 _faq / nopop 附注
			for (const note of entry.inlineNotes) {
				const noteBox = ui.create.div('.yyzj-cd-inline-note', card);
				const noteTitle = ui.create.div('.yyzj-cd-inline-note-title', noteBox);
				noteTitle.innerHTML = renderNameWithNote(note.name, note.pinyin, lib.config.show_skillnamepinyin);
				const noteBody = ui.create.div('.yyzj-cd-inline-note-body', noteBox);
				noteBody.innerHTML = note.descHtml;
			}

			// 技能引文
			if (entry.appendHtml) {
				const appendBox = ui.create.div('.yyzj-cd-append-box', card);
				appendBox.innerHTML = `<span class="yyzj-cd-append-label">引文</span><div class="yyzj-cd-append-text">${entry.appendHtml}</div>`;
			}
		};

		if (!skillData.primarySkills.length && !skillData.derivationSkills.length) {
			ui.create.div('.yyzj-cd-empty', '该武将暂无可展示的技能', tabSkillsPane);
			return;
		}

		for (const entry of skillData.primarySkills) {
			renderSkillCard(entry);
		}

		if (skillData.derivationSkills.length) {
			const divider = ui.create.div('.yyzj-cd-section-divider', tabSkillsPane);
			divider.innerHTML = `<span>衍生技能</span>`;
			for (const entry of skillData.derivationSkills) {
				renderSkillCard(entry);
			}
		}
	};

	// ========== 渲染 Tab 2：简介 ==========
	let introAvatarEl = null;
	const renderIntroPane = () => {
		tabIntroPane.innerHTML = '';

		// 顶部档案卡（对标截图二顶部头像 + 称号 + 基础信息块）
		const profileCard = ui.create.div('.yyzj-cd-intro-profile', tabIntroPane);
		introAvatarEl = ui.create.div('.yyzj-cd-intro-avatar', profileCard);
		if (portraitImg.style.backgroundImage) {
			introAvatarEl.style.backgroundImage = portraitImg.style.backgroundImage;
		} else {
			setPortraitBackground(introAvatarEl, name, activeFormId);
		}

		const profileInfo = ui.create.div('.yyzj-cd-intro-profile-info', profileCard);
		const profileName = ui.create.div('.yyzj-cd-intro-name', profileInfo);
		profileName.innerHTML = renderNameWithNote(meta.fullDisplayHtml, meta.namePinyin, lib.config.show_characternamepinyin);

		const chips = ui.create.div('.yyzj-cd-intro-chips', profileInfo);
		const chipItems = [
			{ label: '品阶', value: meta.rarity.label },
			{ label: '势力', value: meta.groupText },
			{ label: '性别', value: meta.sexText },
			{ label: '体力', value: hpValueText + hujiaValueText },
		];
		for (const item of chipItems) {
			const chip = ui.create.div('.yyzj-cd-chip', chips);
			chip.innerHTML = `<span class="yyzj-cd-chip-k">${item.label}</span><span class="yyzj-cd-chip-v">${item.value}</span>`;
		}

		// 正文区
		const storyBox = ui.create.div('.yyzj-cd-intro-story', tabIntroPane);
		if (meta.introHtml) {
			storyBox.innerHTML = meta.introHtml;
		} else {
			ui.create.div('.yyzj-cd-empty', '暂无武将简介', storyBox);
		}

		// 武将引文
		if (meta.appendHtml) {
			const appendBox = ui.create.div('.yyzj-cd-append-box.yyzj-cd-intro-append', tabIntroPane);
			appendBox.innerHTML = `<span class="yyzj-cd-append-label">引文</span><div class="yyzj-cd-append-text">${meta.appendHtml}</div>`;
		}
	};

	// ========== 渲染 Tab 3：配音 ==========
	const renderVoicesPane = () => {
		tabVoicesPane.innerHTML = '';

		if (!voiceData.groups.length) {
			ui.create.div('.yyzj-cd-empty', '暂无配音台词资源', tabVoicesPane);
			return;
		}

		for (const group of voiceData.groups) {
			const block = ui.create.div('.yyzj-cd-voice-group', tabVoicesPane);
			if (group.isDie) block.classList.add('is-die');
			if (group.isDerivation) block.classList.add('is-derivation');

			const header = ui.create.div('.yyzj-cd-voice-header', block);
			const titleWrap = ui.create.div('.yyzj-cd-voice-title-wrap', header);
			const title = ui.create.div('.yyzj-cd-voice-title', titleWrap);
			title.textContent = group.title;
			if (group.isDerivation) {
				const tag = ui.create.div('.yyzj-cd-voice-subtag', titleWrap);
				tag.textContent = '衍生';
			}

			const groupSpeakBtn = ui.create.div('.yyzj-cd-speak-btn', header);
			groupSpeakBtn.innerHTML = ICONS.speaker;
			groupSpeakBtn.title = `按序播放【${group.title}】全部台词`;
			groupSpeakBtn.listen(() => {
				audioCtrl.playCycle(`voice:${group.id}`, group.items, groupSpeakBtn, false);
			});

			const listEl = ui.create.div('.yyzj-cd-voice-list', block);
			for (const item of group.items) {
				const row = ui.create.div('.yyzj-cd-voice-row', listEl);
				row.innerHTML = `<span class="yyzj-cd-voice-dot">◆</span><span class="yyzj-cd-voice-text">${item.text}</span><span class="yyzj-cd-voice-play-icon">${ICONS.playSmall}</span>`;
				row.title = '点击播放此条语音';
				row.listen(() => {
					audioCtrl.playSingle(item, row);
				});
			}
		}
	};

	// ========== 渲染多形态缩略条 ==========
	const renderFormsStrip = () => {
		if (!meta.substitutes.length) return;
		const prevScrollLeft = formsStrip.scrollLeft;
		formsStrip.innerHTML = '';
		let activeEl = null;
		for (const form of meta.substitutes) {
			const item = ui.create.div('.yyzj-cd-form-item', formsStrip);
			const isActive = form.id === activeFormId;
			item.classList.toggle('is-active', isActive);
			if (isActive) activeEl = item;
			item.title = form.label;

			const thumb = ui.create.div('.yyzj-cd-form-thumb', item);
			setPortraitBackground(thumb, name, form.id);

			const label = ui.create.div('.yyzj-cd-form-label', item);
			label.textContent = form.label;

			item.listen(e => {
				e?.stopPropagation?.();
				if (activeFormId === form.id) return;
				activeFormId = form.id;
				setPortraitBackground(portraitImg, name, activeFormId);
				updateSkinLabel();
				renderFormsStrip();
				audioCtrl.resetCycles();
				voiceData = resolveCharacterVoices(name, activeFormId, skillData);
				renderSkillsPane();
				renderVoicesPane();
				game.callHook('refreshSkin', [name, activeFormId, sourcenode, avatar]);
			});
		}
		formsStrip.scrollLeft = prevScrollLeft;
		if (activeEl && typeof activeEl.scrollIntoView === 'function') {
			activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
		}
	};

	// ========== 皮肤选择抽屉 ==========
	const skinDrawer = ui.create.div('.yyzj-cd-skin-drawer', shell);
	const skinDrawerHeader = ui.create.div('.yyzj-cd-skin-drawer-header', skinDrawer);
	ui.create.div('.yyzj-cd-skin-drawer-title', '更换皮肤', skinDrawerHeader);
	const skinDrawerClose = ui.create.div('.yyzj-cd-skin-drawer-close', skinDrawerHeader);
	skinDrawerClose.innerHTML = ICONS.close;
	const skinDrawerGrid = ui.create.div('.yyzj-cd-skin-drawer-grid', skinDrawer);
	if (lib.config.touchscreen) {
		lib.setScroll(skinDrawerGrid);
	}

	const toggleSkinDrawer = show => {
		if (!skinList.length) return;
		skinDrawerOpen = typeof show === 'boolean' ? show : !skinDrawerOpen;
		skinDrawer.classList.toggle('is-open', skinDrawerOpen);
	};

	const renderSkinDrawerItems = () => {
		skinDrawerGrid.innerHTML = '';
		const currentSaved = lib.config.skin?.[skinCtx.nameskin];
		const currentSkinName = Array.isArray(currentSaved) ? currentSaved[0] : '';

		for (const skinItem of skinList) {
			const card = ui.create.div('.yyzj-cd-skin-item', skinDrawerGrid);
			const isSelected = skinItem.isOrigin ? !currentSkinName : currentSkinName === skinItem.skinName;
			card.classList.toggle('is-selected', isSelected);

			const thumb = ui.create.div('.yyzj-cd-skin-thumb', card);
			if (skinItem.isOrigin) {
				const targetOrigin =
					skinCtx.gzbool && lib.character[skinCtx.nameskin2]?.hasSkinInGuozhan && lib.config.mode_config?.guozhan?.guozhanSkin
						? activeFormId || skinCtx.nameskin2
						: activeFormId || skinCtx.nameskin;
				setPortraitBackground(thumb, name, targetOrigin, { noskin: true });
			} else if (activeFormId === name) {
				thumb.setBackgroundImage(skinItem.src);
			} else {
				const dirBase = skinItem.src.split('/').slice(0, -1).join('/');
				const dotIdx = skinItem.skinName.lastIndexOf('.');
				const fold = dotIdx > 0 ? skinItem.skinName.slice(0, dotIdx) : skinItem.skinName;
				const ext = dotIdx > 0 ? skinItem.skinName.slice(dotIdx + 1) : 'png';
				thumb.setBackgroundImage(`${dirBase}/${fold}/${activeFormId}.${ext}`);
			}

			const nameEl = ui.create.div('.yyzj-cd-skin-item-name', card);
			nameEl.textContent = skinItem.label;

			card.listen(e => {
				e?.stopPropagation?.();
				applySkinSelection(skinCtx, skinItem, { sourcenode, avatar, audioName });
				// 选肤后留在当前武将资料页，实时刷新立绘、皮肤名、多形态预览与配音
				setPortraitBackground(portraitImg, name, activeFormId);
				updateSkinLabel();
				renderFormsStrip();
				renderSkinDrawerItems();
				audioCtrl.resetCycles();
				voiceData = resolveCharacterVoices(name, activeFormId, skillData);
				renderSkillsPane();
				renderVoicesPane();
				toggleSkinDrawer(false);
			});
		}
	};

	// ========== 镜像主立绘到氛围底图与简介头像，并自适应原图宽高比 ==========
	let lastMeasuredSrc = '';
	const updatePortraitAspectRatio = bgVal => {
		const match = typeof bgVal === 'string' ? bgVal.match(/url\(["']?([^"')]+)["']?\)/) : null;
		const src = match?.[1];
		if (!src || src === lastMeasuredSrc) return;
		lastMeasuredSrc = src;
		const probe = new Image();
		probe.onload = () => {
			if (closed || lastMeasuredSrc !== src) return;
			if (probe.naturalWidth > 0 && probe.naturalHeight > 0) {
				const ratio = Math.max(0.55, Math.min(1.5, probe.naturalWidth / probe.naturalHeight));
				cardStage.style.setProperty('--cd-portrait-ratio', String(ratio));
			}
		};
		probe.src = src;
	};

	const syncMirroredPortraits = () => {
		const bgVal = portraitImg.style.backgroundImage;
		if (!bgVal) return;
		ambientImg.style.backgroundImage = bgVal;
		if (introAvatarEl) {
			introAvatarEl.style.backgroundImage = bgVal;
		}
		updatePortraitAspectRatio(bgVal);
	};
	syncMirroredPortraits();
	const styleObserver =
		typeof MutationObserver === 'function'
			? new MutationObserver(syncMirroredPortraits)
			: null;
	if (styleObserver) {
		styleObserver.observe(portraitImg, { attributes: true, attributeFilter: ['style'] });
	}

	// 初次渲染
	renderSkillsPane();
	renderIntroPane();
	renderVoicesPane();
	renderFormsStrip();
	switchTab('skill');

	// 异步扫描皮肤目录
	scanCharacterSkins(skinCtx).then(list => {
		if (closed || !list.length) return;
		skinList = list;
		skinBtn.classList.remove('is-disabled');
		skinBtn.innerHTML = `<span class="yyzj-cd-icon">${ICONS.skin}</span><span>皮肤 (${list.length - 1})</span>`;
		renderSkinDrawerItems();
	});

	// ========== 交互事件绑定 ==========
	const close = (silent = false) => {
		if (closed) return;
		closed = true;
		if (activeInstance?.layer === layer) {
			activeInstance = null;
		}
		if (subtitleTimer) {
			clearTimeout(subtitleTimer);
			subtitleTimer = null;
		}
		audioCtrl.stop();
		if (styleObserver) styleObserver.disconnect();
		document.removeEventListener('keydown', onKeyDown, true);
		try {
			game.closePoptipDialog?.();
		} catch {
			// ignore
		}

		if (!silent) {
			ui.window?.classList.remove('shortcutpaused', 'systempaused');
			ui.menuContainer?.classList.remove('forceopaque', 'transparent2', 'blur');
			ui.arena?.classList.remove('blur');
			ui.system?.classList.remove('blur');
			if (resume) {
				game.resume2();
			}
		}
		layer.delete ? layer.delete() : layer.remove();
	};

	const onKeyDown = e => {
		if (e.key === 'Escape') {
			e.stopPropagation();
			if (skinDrawerOpen) {
				toggleSkinDrawer(false);
			} else {
				close();
			}
		}
	};
	document.addEventListener('keydown', onKeyDown, true);

	backBtn.listen(() => close());

	favBtn.listen(() => {
		if (noedit === true || favBtn.classList.contains('is-disabled')) return;
		if (!Array.isArray(lib.config.favouriteCharacter)) {
			lib.config.favouriteCharacter = [];
		}
		if (lib.config.favouriteCharacter.includes(name)) {
			lib.config.favouriteCharacter.remove(name);
		} else {
			lib.config.favouriteCharacter.add(name);
		}
		game.saveConfig('favouriteCharacter', lib.config.favouriteCharacter);
		updateFavUI();
	});

	banBtn.listen(function (e) {
		if (noedit === true || banBtn.classList.contains('is-disabled')) return;
		if (typeof noedit === 'string') {
			const bannedName = `${noedit}_banned`;
			if (!Array.isArray(lib.config[bannedName])) {
				lib.config[bannedName] = [];
			}
			if (lib.config[bannedName].includes(name)) {
				lib.config[bannedName].remove(name);
			} else {
				lib.config[bannedName].add(name);
			}
			game.saveConfig(bannedName, lib.config[bannedName]);
			banBtn.updateBanned();
		} else {
			ui.click.touchpop();
			ui.click.intro.call(banBtn, e);
			_status.clicked = true;
		}
	});

	skinBtn.listen(() => {
		if (skinList.length) toggleSkinDrawer();
	});
	portraitImg.listen(() => {
		if (skinList.length) toggleSkinDrawer(true);
	});
	skinDrawerClose.listen(() => toggleSkinDrawer(false));

	// 点击弹窗外部遮罩关闭；点击壳体内部阻止冒泡（避免换肤/切换形态重绘子 DOM 后被误判为点在壳体外）
	shell.addEventListener(lib.config.touchscreen ? 'touchend' : 'click', e => {
		e.stopPropagation();
		if (skinDrawerOpen && !skinDrawer.contains(e.target) && !skinBtn.contains(e.target) && !portraitImg.contains(e.target)) {
			toggleSkinDrawer(false);
		}
		ui.click.touchpop();
	});

	layer.addEventListener(lib.config.touchscreen ? 'touchend' : 'click', e => {
		if (_status.touchpopping || _status.dragged) return;
		const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
		if (shell.contains(e.target) || path.includes(shell)) return;
		e.stopPropagation();
		close();
		return false;
	});

	// 注册活跃实例句柄
	activeInstance = {
		layer,
		close,
		setTheme: nextTheme => {
			currentTheme = normalizeTheme(nextTheme);
			layer.dataset.theme = currentTheme;
			syncCoreThemeDataset();
			updateThemeButton();
		},
		setBookPalette: nextPalette => {
			currentBookPalette = normalizeBookPalette(nextPalette);
			layer.dataset.bookPalette = currentBookPalette;
			updatePaletteDots();
		},
		setSkillPinyin: nextMode => {
			layer.dataset.skillPinyin = normalizeSkillPinyinMode(nextMode);
		},
		setSkillBadge: enable => {
			layer.dataset.skillBadge = enable ? 'on' : 'off';
		},
		setVoiceSubtitle: enable => {
			if (!enable) hideSubtitle();
		},
	};

	ui.window.appendChild(layer);
}

/**
 * 安装 ui.click.charactercard 接管钩子（幂等）
 */
export function initCharacterDetail() {
	ensureStylesheet();
	if (hooked) return;
	if (!ui?.click || typeof ui.click.charactercard !== 'function') return;

	origCharactercard = ui.click.charactercard;
	ui.click.charactercard = function (name, sourcenode, noedit, resume, avatar, audioName) {
		if (!isCharacterDetailEnabled()) {
			return origCharactercard.apply(this, arguments);
		}
		return openCharacterDetail(name, sourcenode, noedit, resume, avatar, audioName);
	};
	hooked = true;
}
