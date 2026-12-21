/**
 * 《永夜将临》内嵌式本体风格选将组件
 * - 浏览 / 搜索 / 武将包 / 势力 / 首字母筛选：严格采用本体自由选将将池（同 ui.create.characterDialog）
 * - 随机武将：严格按正常模式将池（遵守禁将、forbidai 与 characterDisabled）
 * - 右键（或移动端长按 / 顶部“技能详情”按钮）：直接调用无名杀本体原生 ui.click.intro 弹窗（含查看资料、皮肤切换、收藏与词条）
 * - 选将网格内嵌在初始大厅页面内，不操作全局 ui.dialog / ui.confirm / ui.control，零冲突
 */

import { lib, ui, get, _status } from '../../../../../../noname.js';
import { escapeHtml } from './glossary.js';

const PAGE_SIZE = 14;
const INLINE_GROUP_LIMIT = 9;

/**
 * 与本体 characterDialog 一致的武将 ID 首字母提取逻辑
 */
function getCharacterCapt(id) {
	let capt;
	const idx = id.lastIndexOf('_');
	if (idx === -1) {
		capt = id[0] || '';
	} else {
		capt = id[idx + 1] || '';
	}
	capt = capt.toLowerCase();
	if (!/^[a-z]$/.test(capt)) {
		return null;
	}
	return capt;
}

/**
 * 自由选将将池（严格对齐本体 ui.create.characterDialog 规则，不因 forbidai/identity_banned 隐藏玩家可选将包）
 */
export function getFreeChooseCharacterPool(libRef = lib) {
	const banned = Array.isArray(libRef.config?.banned) ? libRef.config.banned : [];
	const mode = typeof get?.mode === 'function' ? get.mode() : 'yyjl';
	const list = [];

	for (const id of Object.keys(libRef.character || {})) {
		const info = libRef.character[id];
		if (!info) continue;
		if (info[4] || typeof info === 'object') {
			if (info.isMinskin) continue;
			if (info.isBoss || info.isHiddenBoss) {
				if (libRef.config?.mode === 'boss') continue;
				if (!info.isBossAllowed) continue;
			}
			if (info.isHiddenInStoneMode) continue;
			if (info.isUnseen) continue;
		}
		if (banned.includes(id)) continue;
		if (libRef.characterFilter?.[id] && !libRef.characterFilter[id](mode)) continue;
		list.push(id);
	}

	if (!list.length) {
		return Object.keys(libRef.character || {}).slice(0, 120);
	}
	if (typeof libRef.sort?.character === 'function') {
		list.sort(libRef.sort.character);
	}
	return list;
}

/**
 * 正常模式随机将池（同身份/对决模式：遵守禁将、forbidai 与 lib.filter.characterDisabled）
 */
export function getRandomCharacterPool(libRef = lib) {
	const banned = new Set([
		...(libRef.config?.banned || []),
		...(libRef.config?.identity_banned || []),
		...(libRef.config?.forbidai || []),
		...(libRef.config?.forbidai_user || []),
	]);
	const mode = typeof get?.mode === 'function' ? get.mode() : 'yyjl';
	const list = [];

	for (const id of Object.keys(libRef.character || {})) {
		const info = libRef.character[id];
		if (!info) continue;
		if (info.isMinskin || info.isHiddenInStoneMode || info.isUnseen) continue;
		if ((info.isBoss || info.isHiddenBoss) && !info.isBossAllowed) continue;
		if (banned.has(id)) continue;
		if (typeof libRef.filter?.characterDisabled === 'function' && libRef.filter.characterDisabled(id)) {
			continue;
		}
		if (libRef.characterFilter?.[id] && !libRef.characterFilter[id](mode)) continue;
		list.push(id);
	}

	if (!list.length) {
		return getFreeChooseCharacterPool(libRef);
	}
	return list;
}

/**
 * 读取武将基础信息与技能展示数据
 */
export function getCharacterMeta(libRef, charId) {
	const info = libRef.character?.[charId];
	const name = libRef.translate?.[charId] || charId;
	const group = Array.isArray(info) ? info[1] : info?.group || 'qun';
	const groupName =
		(typeof get?.translation === 'function' ? get.translation(group) : libRef.translate?.[group]) || group;
	const rawHp = Array.isArray(info) ? info[2] : info?.[2] ?? info?.maxHp ?? info?.hp ?? 4;
	const parsedMaxHp =
		info && !Array.isArray(info) && typeof info.maxHp === 'number'
			? info.maxHp
			: typeof get?.infoMaxHp === 'function'
				? get.infoMaxHp(rawHp)
				: typeof rawHp === 'string' && rawHp.includes('/')
					? Number(rawHp.split('/')[1])
					: Number(rawHp);
	const parsedHp =
		info && !Array.isArray(info) && typeof info.hp === 'number'
			? info.hp
			: typeof get?.infoHp === 'function'
				? get.infoHp(rawHp)
				: typeof rawHp === 'string' && rawHp.includes('/')
					? Number(rawHp.split('/')[0])
					: Number(rawHp);
	const baseMaxHp = Number.isFinite(parsedMaxHp) && parsedMaxHp > 0 ? parsedMaxHp : 4;
	const baseHp = Number.isFinite(parsedHp) && parsedHp > 0 ? Math.min(baseMaxHp, parsedHp) : baseMaxHp;
	const hpText = baseHp !== baseMaxHp ? `${baseHp}/${baseMaxHp}` : String(baseMaxHp);
	const rawShield = libRef.config?.extension_永夜之境_yyjl_start_shield;
	const startShield = rawShield === undefined || rawShield === null ? 1 : Math.max(0, Number(rawShield) || 0);
	const rawSkills = Array.isArray(info) ? info[3] || [] : info?.skills || [];
	const skills = rawSkills
		.filter(sk => libRef.translate?.[sk])
		.map(sk => ({ id: sk, name: libRef.translate[sk] || sk }));

	return { id: charId, name, group, groupName, rawHp, baseHp, baseMaxHp, hpText, startShield, skills };
}

/**
 * 收集自由选将将池中的所有势力（按本体 lib.sort.group 排序）
 */
function collectGroups(libRef, pool) {
	const groupSet = new Set();
	for (const id of pool) {
		const info = libRef.character?.[id];
		if (!info) continue;
		if (typeof get?.is?.double === 'function' && get.is.double(id)) {
			groupSet.add('double');
		} else if (info[1]) {
			groupSet.add(info[1]);
		}
	}
	const groups = Array.from(groupSet);
	if (typeof libRef.sort?.group === 'function') {
		groups.sort(libRef.sort.group);
	}
	return groups;
}

/**
 * 收集自由选将将池中的所有武将包（对齐本体 characterDialog 规则，并保留扩展自定义包与彩色标题）
 */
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
		packs.push({ id: packId, labelHtml, count });
	};

	const allPacks = libRef.config?.all?.characters || [];
	const enabledPacks = libRef.config?.characters || [];

	// 1. 本体标准顺序
	for (const p of allPacks) {
		if (enabledPacks.includes(p)) tryAdd(p);
	}
	// 2. 其他已启用将包
	for (const p of enabledPacks) {
		tryAdd(p);
	}
	// 3. 扩展内建武将包 (mode_extension_*)
	for (const key of Object.keys(libRef.characterPack || {})) {
		if (key.indexOf('mode_extension') !== 0) continue;
		const extName = key.slice(15);
		if (libRef.config?.[`extension_${extName}_characters_enable`] === true) {
			tryAdd(key);
		}
	}
	// 4. 兜底：其他直接挂载到 lib.characterPack 且含可选武将的自定义将包
	for (const key of Object.keys(libRef.characterPack || {})) {
		tryAdd(key);
	}

	return packs;
}

/**
 * 收集自由选将将池中出现的 A-Z 首字母
 */
function collectLetters(pool) {
	const set = new Set();
	for (const id of pool) {
		const c = getCharacterCapt(id);
		if (c) set.add(c);
	}
	return Array.from(set).sort();
}

/**
 * 读取“最近使用”武将列表（合并当前模式与身份/上一模式记录）
 */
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

/**
 * 调用无名杀本体原生武将介绍弹窗（ui.click.intro）
 */
function openNativeCharacterIntro(charButtonNode, charId, evt, onClose) {
	if (!ui?.click?.intro) return;
	let targetNode = charButtonNode;
	if (!targetNode && ui?.create?.button) {
		try {
			targetNode = ui.create.button(charId, 'character', undefined, true);
		} catch {}
	}
	if (!targetNode) return;

	const safeEvent = evt && typeof evt.clientX === 'number'
		? evt
		: {
				clientX: Math.round(window.innerWidth * 0.42),
				clientY: Math.round(window.innerHeight * 0.25),
		  };

	try {
		ui.click.touchpop?.();
		ui.click.intro.call(targetNode, safeEvent);
		_status.clicked = false;
		if (typeof onClose === 'function') {
			const popped = ui.window?.querySelector?.('.dialog.popped:last-of-type');
			if (popped) {
				const prevClose = popped._onclose;
				popped._onclose = () => {
					prevClose?.();
					onClose();
				};
			}
		}
	} catch (err) {
		console.warn('[永夜将临] 打开原生武将介绍失败:', err);
	}
}

/**
 * 构建分页页码数组（支持省略号）
 */
function buildPageItems(current, total) {
	if (total <= 7) {
		return Array.from({ length: total }, (_, i) => i + 1);
	}
	const items = [1];
	const left = Math.max(2, current - 1);
	const right = Math.min(total - 1, current + 1);
	if (left > 2) items.push('...');
	for (let p = left; p <= right; p++) items.push(p);
	if (right < total - 1) items.push('...');
	items.push(total);
	return items;
}

/**
 * 在指定容器内挂载本体风格选将面板（不触发外层重绘、不触碰全局 ui.dialog/ui.confirm）
 */
export function mountEmbeddedCharacterPicker(
	container,
	{
		lib: libRef = lib,
		initialCharId,
		onChange,
		onDeleteOwnedCharacter = null,
		customPool = null,
		randomPoolOverride = null,
		weeklyFreeSet = null,
		ownedSet = null,
		gachaMode = false,
	}
) {
	let freePool =
		Array.isArray(customPool) && customPool.length ? [...customPool] : getFreeChooseCharacterPool(libRef);
	let freePoolSet = new Set(freePool);
	let randomPool =
		Array.isArray(randomPoolOverride) && randomPoolOverride.length
			? [...randomPoolOverride]
			: gachaMode
			? [...freePool]
			: getRandomCharacterPool(libRef);
	const freeWeeklySet = weeklyFreeSet instanceof Set ? new Set(weeklyFreeSet) : new Set();
	const ownedCharSet = ownedSet instanceof Set ? new Set(ownedSet) : null;
	const canManageOwnedDelete = Boolean(gachaMode && typeof onDeleteOwnedCharacter === 'function' && ownedCharSet);

	let groups = [];
	let inlineGroups = [];
	let overflowGroups = [];
	let packs = [];
	let letters = [];
	const rebuildPoolMetadata = () => {
		freePoolSet = new Set(freePool);
		groups = collectGroups(libRef, freePool);
		inlineGroups = groups.slice(0, INLINE_GROUP_LIMIT);
		overflowGroups = groups.slice(INLINE_GROUP_LIMIT);
		packs = collectFreePacks(libRef, freePoolSet);
		letters = collectLetters(freePool);
	};
	rebuildPoolMetadata();

	// 延迟构建技能文本缓存，保证正则/技能搜索流畅
	const skillTextCache = new Map();
	const getSkillSearchBundle = id => {
		if (skillTextCache.has(id)) return skillTextCache.get(id);
		const info = libRef.character?.[id];
		const rawSkills = Array.isArray(info) ? info[3] || [] : info?.skills || [];
		const parts = [];
		for (const sk of rawSkills) {
			parts.push(sk);
			if (libRef.translate?.[sk]) parts.push(libRef.translate[sk]);
			if (libRef.translate?.[`${sk}_info`]) {
				parts.push(String(libRef.translate[`${sk}_info`]).replace(/<[^>]+>/g, ''));
			}
		}
		const bundle = parts.join('\n');
		skillTextCache.set(id, bundle);
		return bundle;
	};

	const initialRecentList = getRecentCharacterList(libRef, freePoolSet);
	let selectedCharId =
		initialCharId && freePoolSet.has(initialCharId) && libRef.character?.[initialCharId]
			? initialCharId
			: freePool[0] || 'caocao';
	let specialTab = !gachaMode && initialRecentList.length > 0 ? 'recent' : null; // null | 'fav' | 'recent' | 'weekly'
	let isAutoRecent = specialTab === 'recent'; // 初始自动选中“最近”时，点击其他筛选或搜索会自动切回全量将池（同本体 characterDialog）
	let activeGroup = null; // null | groupKey
	let activePack = null; // null | packId
	let activeLetter = null; // null | 'a'..'z'
	let searchQuery = '';
	let page = 1;
	let showOverflowGroups = false;
	let showFilterDrawer = false;
	let deleteManageMode = false;

	const clearAutoRecentIfNeeded = () => {
		if (isAutoRecent && specialTab === 'recent') {
			specialTab = null;
			isAutoRecent = false;
			return true;
		}
		return false;
	};

	container.innerHTML = `
		<div class="yyjl-picker-root">
			<div class="yyjl-picker-selected-bar" data-role="selected-bar"></div>
			<div class="yyjl-picker-search-row">
				<input class="yyjl-input yyjl-picker-search-input" type="text" placeholder="支持正则搜索和技能搜索（武将名 / 技能名 / 技能描述 / ID）" data-role="search-input" />
				<button class="yyjl-btn yyjl-btn-sm" type="button" data-act="do-search">搜索</button>
				<button class="yyjl-btn yyjl-btn-sm yyjl-btn-ghost" type="button" data-act="clear-filter">重置</button>
			</div>
			<div class="yyjl-picker-tabs-row" data-role="tabs-row"></div>
			<div class="yyjl-picker-subdrawer" data-role="overflow-groups" style="display:none;"></div>
			<div class="yyjl-picker-subdrawer yyjl-picker-filter-drawer" data-role="filter-drawer" style="display:none;"></div>
			<div class="yyjl-picker-grid" data-role="grid"></div>
			<div class="yyjl-picker-pagination" data-role="pagination"></div>
		</div>
	`;

	const pickerRootEl = container.querySelector('.yyjl-picker-root');
	const selectedBarEl = container.querySelector('[data-role="selected-bar"]');
	const searchInput = container.querySelector('[data-role="search-input"]');
	const tabsRowEl = container.querySelector('[data-role="tabs-row"]');
	const overflowGroupsEl = container.querySelector('[data-role="overflow-groups"]');
	const filterDrawerEl = container.querySelector('[data-role="filter-drawer"]');
	const gridEl = container.querySelector('[data-role="grid"]');
	const paginationEl = container.querySelector('[data-role="pagination"]');

	const getFilteredList = () => {
		let base = freePool;
		if (specialTab === 'weekly') {
			base = base.filter(id => freeWeeklySet.has(id));
		} else if (specialTab === 'fav') {
			const favSet = new Set(libRef.config?.favouriteCharacter || []);
			base = base.filter(id => favSet.has(id));
		} else if (specialTab === 'recent') {
			const recentList = getRecentCharacterList(libRef, freePoolSet);
			const recentOrder = new Map(recentList.map((id, idx) => [id, idx]));
			base = base.filter(id => recentOrder.has(id)).sort((a, b) => recentOrder.get(a) - recentOrder.get(b));
		}

		if (activeGroup) {
			base = base.filter(id => {
				const info = libRef.character?.[id];
				if (!info) return false;
				const isDouble = typeof get?.is?.double === 'function' && get.is.double(id);
				if (activeGroup === 'double') return isDouble;
				if (activeGroup === 'ye') return info[1] === 'ye';
				return !isDouble && info[1] === activeGroup;
			});
		}

		if (activeLetter) {
			base = base.filter(id => getCharacterCapt(id) === activeLetter);
		}

		if (activePack) {
			const packObj = libRef.characterPack?.[activePack] || {};
			base = base.filter(id => Boolean(packObj[id]));
		}

		if (searchQuery) {
			let matcher;
			try {
				const reg = new RegExp(searchQuery, 'i');
				matcher = str => Boolean(str && reg.test(str));
			} catch {
				const kw = searchQuery.toLowerCase();
				matcher = str => Boolean(str && str.toLowerCase().includes(kw));
			}
			base = base.filter(id => {
				const name = libRef.translate?.[id] || id;
				const ab = libRef.translate?.[`${id}_ab`] || '';
				if (matcher(name) || matcher(ab) || matcher(id)) return true;
				return matcher(getSkillSearchBundle(id));
			});
		}

		return base;
	};

	const selectCharacter = id => {
		if (!id || !libRef.character?.[id]) return;
		selectedCharId = id;
		onChange?.(id);
		renderSelectedBar();
		gridEl.querySelectorAll('.yyjl-picker-card-slot').forEach(slot => {
			const isHit = slot.dataset.charId === selectedCharId;
			slot.classList.toggle('is-selected', isHit);
			slot.querySelector('.button.character')?.classList.toggle('selected', isHit);
		});
	};

	const openPickerModal = ({ title, message, confirmLabel = null, onConfirm = null }) => {
		document.querySelectorAll('.yyjl-picker-confirm-mask').forEach(el => el.remove());
		const backdrop = document.createElement('div');
		backdrop.className = 'yyjl-modal-backdrop yyjl-picker-confirm-mask';
		backdrop.innerHTML = `
			<div class="yyjl-modal yyjl-picker-confirm-box">
				<div class="yyjl-modal-head">
					<div class="yyjl-modal-title" style="font-size:18px;">${escapeHtml(title)}</div>
					<button type="button" class="yyjl-btn yyjl-btn-sm yyjl-btn-ghost" data-act="cancel">关闭</button>
				</div>
				<div class="yyjl-modal-body">
					<div style="font-size:14px;line-height:1.7;color:#e2e8f0;white-space:pre-line;">${escapeHtml(message)}</div>
					<div class="yyjl-picker-confirm-actions">
						${
							confirmLabel
								? `<button type="button" class="yyjl-btn yyjl-btn-sm yyjl-btn-ghost" data-act="cancel">取消</button>
								   <button type="button" class="yyjl-btn yyjl-btn-sm yyjl-btn-danger" data-act="confirm">${escapeHtml(confirmLabel)}</button>`
								: `<button type="button" class="yyjl-btn yyjl-btn-sm yyjl-btn-gold" data-act="cancel">我知道了</button>`
						}
					</div>
				</div>
			</div>
		`;
		const close = () => {
			document.removeEventListener('keydown', onKeyDown);
			backdrop.remove();
		};
		const onKeyDown = e => {
			if (e.key === 'Escape') close();
		};
		document.addEventListener('keydown', onKeyDown);
		backdrop.addEventListener('click', e => {
			if (e.target === backdrop) close();
		});
		backdrop.querySelectorAll('[data-act="cancel"]').forEach(btn => btn.addEventListener('click', close));
		backdrop.querySelector('[data-act="confirm"]')?.addEventListener('click', () => {
			close();
			onConfirm?.();
		});
		document.body.appendChild(backdrop);
	};

	const requestDeleteOwnedCharacter = charId => {
		if (!canManageOwnedDelete || !charId || !ownedCharSet.has(charId)) return;
		const isWeekly = freeWeeklySet.has(charId);
		if (!isWeekly && freePool.length <= 1) {
			openPickerModal({
				title: '无法删除武将',
				message: '至少需保留 1 名可出战武将，无法删除最后一名可用武将。',
			});
			return;
		}
		const name = libRef.translate?.[charId] || charId;
		const message = isWeekly
			? `确定要从「已拥有武将」中删除「${name}」吗？\n删除后将不再永久拥有该武将（本周限免期间仍可免费试玩），后续需重新抽卡获得。`
			: `确定要从「已拥有武将」中删除「${name}」吗？\n删除后将立即从出战将池中移除，后续需重新抽卡获得。`;

		openPickerModal({
			title: '删除已拥有武将',
			message,
			confirmLabel: '🗑 确认删除',
			onConfirm: () => {
				const ok = onDeleteOwnedCharacter(charId);
				if (!ok) return;
				ownedCharSet.delete(charId);
				if (!isWeekly) {
					freePool = freePool.filter(id => id !== charId);
					randomPool = randomPool.filter(id => id !== charId);
					rebuildPoolMetadata();
					if (activeGroup && !groups.includes(activeGroup)) activeGroup = null;
					if (activePack && !packs.some(p => p.id === activePack)) activePack = null;
					if (activeLetter && !letters.includes(activeLetter)) activeLetter = null;
					if (selectedCharId === charId) {
						const remainingFiltered = getFilteredList();
						const nextId = remainingFiltered[0] || freePool[0] || '';
						selectedCharId = nextId;
						if (nextId) onChange?.(nextId);
					}
				}
				if (ownedCharSet.size === 0) {
					deleteManageMode = false;
				}
				renderAll();
			},
		});
	};

	const renderSelectedBar = () => {
		const meta = getCharacterMeta(libRef, selectedCharId);
		const skillNames = meta.skills.map(s => `【${s.name}】`).join(' ') || '暂无技能';
		const isSelectedWeekly = gachaMode && freeWeeklySet.has(selectedCharId);
		const isSelectedOwned = Boolean(ownedCharSet && ownedCharSet.has(selectedCharId));
		const isSelectedTrialOnly = isSelectedWeekly && ownedCharSet && !isSelectedOwned;
		selectedBarEl.innerHTML = `
			<div class="yyjl-picker-selected-main">
				<span class="yyjl-picker-selected-label">当前出战：</span>
				<span class="yyjl-picker-selected-name">${meta.name}</span>
				<span class="yyjl-char-pill">${meta.groupName}</span>
				${
					isSelectedTrialOnly
						? '<span class="yyjl-char-pill" style="background:rgba(16,185,129,0.22);border-color:rgba(110,231,183,0.55);color:#6ee7b7;">本周限免</span>'
						: ''
				}
				<span class="yyjl-char-pill yyjl-char-pill-hp">原生体力 ${meta.hpText} · 基础甲 ${meta.startShield}</span>
				<span class="yyjl-picker-selected-skills" title="${skillNames}">${skillNames}</span>
			</div>
			<div class="yyjl-picker-selected-actions">
				<button class="yyjl-btn yyjl-btn-sm yyjl-btn-ghost" type="button" data-act="inspect-current">📜 技能详情</button>
				<button class="yyjl-btn yyjl-btn-sm yyjl-btn-ghost" type="button" data-act="random-pick" title="${gachaMode ? '从抽卡模式当前可用将池随机抽取' : '按正常模式将池随机抽取'}">🎲 随机武将</button>
				${
					canManageOwnedDelete && ownedCharSet.size > 0
						? `<button class="yyjl-btn yyjl-btn-sm ${deleteManageMode ? 'yyjl-btn-danger' : 'yyjl-btn-ghost'}" type="button" data-act="toggle-delete-mode" title="点击后在已拥有武将右上角显示删除标记">${deleteManageMode ? '✅ 完成删除' : '🗑 删除武将'}</button>`
						: ''
				}
			</div>
		`;
		selectedBarEl.querySelector('[data-act="inspect-current"]')?.addEventListener('click', e => {
			e.stopPropagation();
			const existingBtn = gridEl.querySelector(
				`.yyjl-picker-card-slot[data-char-id="${CSS.escape(selectedCharId)}"] > .button.character`
			);
			openNativeCharacterIntro(existingBtn, selectedCharId, e, () => {
				if (specialTab === 'fav') renderGridAndPagination();
			});
		});
		selectedBarEl.querySelector('[data-act="random-pick"]')?.addEventListener('click', () => {
			// 随机武将严格按正常模式将池抽取
			const source = randomPool.length ? randomPool : freePool;
			if (!source.length) return;
			const others = source.length > 1 ? source.filter(id => id !== selectedCharId) : source;
			const nextId = others[Math.floor(Math.random() * others.length)];
			selectCharacter(nextId);
			const filtered = getFilteredList();
			const idx = filtered.indexOf(nextId);
			if (idx >= 0) {
				page = Math.floor(idx / PAGE_SIZE) + 1;
				renderGridAndPagination();
			}
		});
		selectedBarEl.querySelector('[data-act="toggle-delete-mode"]')?.addEventListener('click', e => {
			e.stopPropagation();
			deleteManageMode = !deleteManageMode;
			pickerRootEl?.classList.toggle('is-delete-mode', deleteManageMode);
			renderSelectedBar();
		});
	};

	const getGroupLabel = g => {
		if (g === 'double') return '双';
		return (typeof get?.translation === 'function' ? get.translation(g) : libRef.translate?.[g]) || g;
	};

	const renderTabs = () => {
		const parts = [];
		if (gachaMode && freeWeeklySet.size > 0) {
			parts.push(
				`<button type="button" class="yyjl-picker-tab${specialTab === 'weekly' ? ' active' : ''}" data-special="weekly" style="border-color:rgba(110,231,183,0.48);color:${specialTab === 'weekly' ? '#042f2e' : '#6ee7b7'};">本周限免 (${freeWeeklySet.size})</button>`
			);
		}
		parts.push(
			`<button type="button" class="yyjl-picker-tab${specialTab === 'fav' ? ' active is-fav' : ''}" data-special="fav">收藏</button>`
		);
		parts.push(
			`<button type="button" class="yyjl-picker-tab${specialTab === 'recent' ? ' active' : ''}" data-special="recent">最近</button>`
		);
		parts.push('<span class="yyjl-picker-tab-sep"></span>');
		for (const g of inlineGroups) {
			parts.push(
				`<button type="button" class="yyjl-picker-tab${activeGroup === g ? ' active' : ''}" data-group="${g}">${getGroupLabel(g)}</button>`
			);
		}
		if (overflowGroups.length) {
			const overflowActive = overflowGroups.includes(activeGroup);
			const overflowLabel = overflowActive
				? `${getGroupLabel(activeGroup)} ▾`
				: `更多 (${overflowGroups.length}) ▾`;
			parts.push(
				`<button type="button" class="yyjl-picker-tab${overflowActive || showOverflowGroups ? ' active' : ''}" data-act="toggle-more-groups">${overflowLabel}</button>`
			);
		}
		const activePackObj = activePack ? packs.find(p => p.id === activePack) : null;
		const filterActive = Boolean(activePack || activeLetter || showFilterDrawer);
		let filterLabel = '筛选 / 武将包 ▾';
		if (activePackObj && activeLetter) {
			filterLabel = `${activeLetter.toUpperCase()} · ${activePackObj.labelHtml} ▾`;
		} else if (activePackObj) {
			filterLabel = `${activePackObj.labelHtml} ▾`;
		} else if (activeLetter) {
			filterLabel = `首字母 ${activeLetter.toUpperCase()} ▾`;
		}
		parts.push(
			`<button type="button" class="yyjl-picker-tab${filterActive ? ' active' : ''}" data-act="toggle-filter">${filterLabel}</button>`
		);
		tabsRowEl.innerHTML = parts.join('');

		tabsRowEl.querySelectorAll('[data-special]').forEach(btn => {
			btn.addEventListener('click', () => {
				const key = btn.dataset.special;
				isAutoRecent = false;
				specialTab = specialTab === key ? null : key;
				page = 1;
				renderTabs();
				renderGridAndPagination();
			});
		});
		tabsRowEl.querySelectorAll('[data-group]').forEach(btn => {
			btn.addEventListener('click', () => {
				const g = btn.dataset.group;
				clearAutoRecentIfNeeded();
				activeGroup = activeGroup === g ? null : g;
				page = 1;
				renderTabs();
				renderGridAndPagination();
			});
		});
		tabsRowEl.querySelector('[data-act="toggle-more-groups"]')?.addEventListener('click', () => {
			showOverflowGroups = !showOverflowGroups;
			if (showOverflowGroups) showFilterDrawer = false;
			renderDrawers();
			renderTabs();
		});
		tabsRowEl.querySelector('[data-act="toggle-filter"]')?.addEventListener('click', () => {
			showFilterDrawer = !showFilterDrawer;
			if (showFilterDrawer) showOverflowGroups = false;
			renderDrawers();
			renderTabs();
		});
	};

	const renderDrawers = () => {
		if (showOverflowGroups && overflowGroups.length) {
			overflowGroupsEl.style.display = 'flex';
			overflowGroupsEl.innerHTML = overflowGroups
				.map(
					g =>
						`<button type="button" class="yyjl-picker-chip${activeGroup === g ? ' active' : ''}" data-overflow-group="${g}">${getGroupLabel(g)}</button>`
				)
				.join('');
			overflowGroupsEl.querySelectorAll('[data-overflow-group]').forEach(btn => {
				btn.addEventListener('click', () => {
					const g = btn.dataset.overflowGroup;
					clearAutoRecentIfNeeded();
					activeGroup = activeGroup === g ? null : g;
					showOverflowGroups = false;
					page = 1;
					renderDrawers();
					renderTabs();
					renderGridAndPagination();
				});
			});
		} else {
			overflowGroupsEl.style.display = 'none';
			overflowGroupsEl.innerHTML = '';
		}

		if (showFilterDrawer) {
			filterDrawerEl.style.display = 'flex';
			const lettersHtml = letters.length
				? `
					<div class="yyjl-picker-letter-row">
						${letters
							.map(
								ch =>
									`<button type="button" class="yyjl-picker-letter-btn${activeLetter === ch ? ' active' : ''}" data-letter="${ch}">${ch.toUpperCase()}</button>`
							)
							.join('')}
					</div>
				`
				: '';
			const packsHtml = `
				<div class="yyjl-picker-pack-row">
					<button type="button" class="yyjl-picker-chip${!activePack ? ' active' : ''}" data-pack="">全部将包 (${freePool.length})</button>
					${packs
						.map(
							p =>
								`<button type="button" class="yyjl-picker-chip${activePack === p.id ? ' active' : ''}" data-pack="${p.id}">${p.labelHtml} <span class="yyjl-picker-chip-count">(${p.count})</span></button>`
						)
						.join('')}
				</div>
			`;
			filterDrawerEl.innerHTML = lettersHtml + packsHtml;

			filterDrawerEl.querySelectorAll('[data-letter]').forEach(btn => {
				btn.addEventListener('click', () => {
					const ch = btn.dataset.letter;
					clearAutoRecentIfNeeded();
					activeLetter = activeLetter === ch ? null : ch;
					showFilterDrawer = false;
					page = 1;
					renderDrawers();
					renderTabs();
					renderGridAndPagination();
				});
			});
			filterDrawerEl.querySelectorAll('[data-pack]').forEach(btn => {
				btn.addEventListener('click', () => {
					const pid = btn.dataset.pack || null;
					clearAutoRecentIfNeeded();
					activePack = activePack === pid ? null : pid;
					showFilterDrawer = false;
					page = 1;
					renderDrawers();
					renderTabs();
					renderGridAndPagination();
				});
			});
		} else {
			filterDrawerEl.style.display = 'none';
			filterDrawerEl.innerHTML = '';
		}
	};

	const renderGridAndPagination = () => {
		const filtered = getFilteredList();
		const total = filtered.length;
		const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
		if (page > totalPages) page = totalPages;
		if (page < 1) page = 1;

		gridEl.innerHTML = '';

		if (!total) {
			gridEl.innerHTML = `<div class="yyjl-picker-empty">当前筛选条件下暂无匹配武将（可点击上方“重置”恢复全部将池）</div>`;
		} else {
			const start = (page - 1) * PAGE_SIZE;
			const slice = filtered.slice(start, start + PAGE_SIZE);
			const frag = document.createDocumentFragment();

			for (const id of slice) {
				const slot = document.createElement('div');
				const isHit = id === selectedCharId;
				const isWeeklyFree = gachaMode && freeWeeklySet.has(id);
				const isOwned = Boolean(ownedCharSet && ownedCharSet.has(id));
				const isTrialOnly = isWeeklyFree && ownedCharSet && !isOwned;
				const isDeletable = canManageOwnedDelete && isOwned;
				slot.className = `yyjl-picker-card-slot${isHit ? ' is-selected' : ''}${isDeletable ? ' is-deletable' : ''}`;
				slot.dataset.charId = id;
				slot.title = `${libRef.translate?.[id] || id}${isTrialOnly ? '（本周限免体验）' : isWeeklyFree ? '（已拥有 · 本周限免）' : ''}（左键选择，右键查看技能）`;

				let nativeBtn = null;
				try {
					if (ui?.create?.button) {
						nativeBtn = ui.create.button(id, 'character', slot, true);
						nativeBtn.classList.add('longcharacter', 'yyjl-picker-native-btn');
						if (isHit) nativeBtn.classList.add('selected');
					} else {
						slot.innerHTML = `<div class="yyjl-char-portrait-fallback">${libRef.translate?.[id] || id}</div>`;
					}
				} catch {
					slot.innerHTML = `<div class="yyjl-char-portrait-fallback">${libRef.translate?.[id] || id}</div>`;
				}

				if (isDeletable) {
					const delBtn = document.createElement('button');
					delBtn.type = 'button';
					delBtn.className = 'yyjl-picker-delete-btn';
					delBtn.textContent = '✕';
					delBtn.title = `从已拥有武将中删除「${libRef.translate?.[id] || id}」`;
					delBtn.addEventListener('click', e => {
						e.stopPropagation();
						e.preventDefault();
						requestDeleteOwnedCharacter(id);
					});
					slot.appendChild(delBtn);
				}

				if (isWeeklyFree) {
					const badge = document.createElement('span');
					badge.className = 'yyjl-picker-free-badge';
					badge.textContent = '限免';
					slot.appendChild(badge);
				}

				// 触屏长按也可唤起本体原生技能介绍
				let longPressTimer = null;
				let longPressed = false;
				slot.addEventListener(
					'touchstart',
					e => {
						if (e.target?.closest?.('.yyjl-picker-delete-btn')) return;
						longPressed = false;
						const touch = e.touches?.[0];
						longPressTimer = setTimeout(() => {
							longPressed = true;
							openNativeCharacterIntro(
								nativeBtn,
								id,
								touch ? { clientX: touch.clientX, clientY: touch.clientY } : null,
								() => {
									if (specialTab === 'fav') renderGridAndPagination();
								}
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
					selectCharacter(id);
				});

				// 右键直接唤起本体原生武将介绍弹窗
				slot.addEventListener('contextmenu', e => {
					e.preventDefault();
					e.stopPropagation();
					openNativeCharacterIntro(nativeBtn, id, e, () => {
						if (specialTab === 'fav') renderGridAndPagination();
					});
				});

				frag.appendChild(slot);
			}
			gridEl.appendChild(frag);
		}

		const pageItems = buildPageItems(page, totalPages);
		paginationEl.innerHTML = `
			<button type="button" class="yyjl-picker-page-btn" data-page-act="prev" ${page <= 1 ? 'disabled' : ''}>上一页</button>
			<div class="yyjl-picker-page-nums">
				${pageItems
					.map(item =>
						item === '...'
							? '<span class="yyjl-picker-page-ellipsis">…</span>'
							: `<button type="button" class="yyjl-picker-page-num${item === page ? ' active' : ''}" data-page="${item}">${item}</button>`
					)
					.join('')}
			</div>
			<button type="button" class="yyjl-picker-page-btn" data-page-act="next" ${page >= totalPages ? 'disabled' : ''}>下一页</button>
			<span class="yyjl-picker-page-summary">共 ${total} 名武将</span>
		`;

		paginationEl.querySelector('[data-page-act="prev"]')?.addEventListener('click', () => {
			if (page > 1) {
				page -= 1;
				renderGridAndPagination();
			}
		});
		paginationEl.querySelector('[data-page-act="next"]')?.addEventListener('click', () => {
			if (page < totalPages) {
				page += 1;
				renderGridAndPagination();
			}
		});
		paginationEl.querySelectorAll('[data-page]').forEach(btn => {
			btn.addEventListener('click', () => {
				const target = Number(btn.dataset.page);
				if (Number.isFinite(target) && target >= 1 && target <= totalPages && target !== page) {
					page = target;
					renderGridAndPagination();
				}
			});
		});
	};

	const renderAll = () => {
		pickerRootEl?.classList.toggle('is-delete-mode', deleteManageMode);
		renderSelectedBar();
		renderTabs();
		renderDrawers();
		renderGridAndPagination();
	};

	const applySearch = () => {
		searchQuery = searchInput.value.trim();
		if (searchQuery && clearAutoRecentIfNeeded()) {
			renderTabs();
		}
		page = 1;
		renderGridAndPagination();
	};

	container.querySelector('[data-act="do-search"]')?.addEventListener('click', applySearch);
	searchInput?.addEventListener('mousedown', e => {
		e.stopPropagation();
	});
	searchInput?.addEventListener('keydown', e => {
		e.stopPropagation();
		if (e.key === 'Enter') {
			e.preventDefault();
			applySearch();
		}
	});
	searchInput?.addEventListener('input', () => {
		if (!searchInput.value.trim() && searchQuery) {
			searchQuery = '';
			page = 1;
			renderGridAndPagination();
		}
	});
	container.querySelector('[data-act="clear-filter"]')?.addEventListener('click', () => {
		specialTab = null;
		isAutoRecent = false;
		activeGroup = null;
		activePack = null;
		activeLetter = null;
		searchQuery = '';
		showOverflowGroups = false;
		showFilterDrawer = false;
		page = 1;
		if (searchInput) searchInput.value = '';
		renderAll();
	});

	renderAll();

	return {
		getSelectedCharId: () => selectedCharId,
		selectAndJumpTo: id => {
			if (!id || !freePoolSet.has(id)) return;
			specialTab = null;
			isAutoRecent = false;
			activeGroup = null;
			activePack = null;
			activeLetter = null;
			searchQuery = '';
			if (searchInput) searchInput.value = '';
			selectCharacter(id);
			const filtered = getFilteredList();
			const idx = filtered.indexOf(id);
			page = idx >= 0 ? Math.floor(idx / PAGE_SIZE) + 1 : 1;
			renderAll();
		},
	};
}
