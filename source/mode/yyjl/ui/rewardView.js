/**
 * 《永夜将临》第四批重构：战后奖励三选一界面
 *
 * 严格遵循预览定稿规范：
 * - 战后金币（及精英/Boss 掉落的遗物、战备道具）进入界面时自动入库，彻底省去「领取金币」按钮与区块
 * - 一步式交互：单击卡片选中 → 点击右下角「确认领取 →」直接返回地图（满槽技能自动进入替换流程）
 * - 卡片上部标题区采用 68px 双环「圆形来源徽章」：经典技能展示来源武将头像，装备契约展示卡牌图，
 *   无来源图或加载失败时自动回退至同尺寸单色线性 SVG 图标
 */

import { _status } from '../../../../../../noname.js';
import {
	YYJL_CUSTOM_SKILLS,
	YYJL_START_EQUIPS,
	getSkillDisplayInfo,
	getRewardOfferDisplay,
} from '../data/boons.js';
import {
	applyOfferToRun,
	replaceSkillInRun,
	addSupplyToRun,
	grantRelicToRun,
} from '../core/runState.js';
import { FIVE_PULL_COST } from '../core/gachaState.js';
import { openSkillSelectModal } from './topBar.js';
import { hideYyjlPopover, escapeHtml } from './glossary.js';
import { bindMinimalTooltip, hideMinimalTooltip } from './eventView.js';
import { YyjlSfx } from '../core/uiSfx.js';

// =====================================================================
// 1. 单色线性 SVG 图标库（零 Emoji、零渐变）
// =====================================================================
const CATEGORY_ICONS = {
	skill: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M9 6h15a3 3 0 0 1 3 3v21H12a3 3 0 0 0-3 3V6z" />
		<path d="M12 27h15" />
		<polygon points="18 11.5 21.5 15.5 18 19.5 14.5 15.5" />
		<line x1="14" y1="23" x2="22" y2="23" />
	</svg>`,
	mount: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M11 29v-7.5l3.5-4.5-1.5-5.5 4-4.5 2 2.5 5 1 3 4.5-3.5 3-3.5-1-2 3.5 6 4.5V29" />
		<line x1="8" y1="29" x2="28" y2="29" />
		<circle cx="20.5" cy="12" r="0.9" fill="currentColor" stroke="none" />
	</svg>`,
	equip: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<path d="M18 5.5l10 4v7.8c0 6.2-4.2 10.9-10 13.2-5.8-2.3-10-7-10-13.2V9.5l10-4z" />
		<polygon points="18 12.5 22 17.5 18 22.5 14 17.5" />
	</svg>`,
	affix: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
		<polygon points="18 4.5 30 18 18 31.5 6 18" />
		<polygon points="18 10.5 24 18 18 25.5 12 18" />
		<line x1="18" y1="4.5" x2="18" y2="10.5" />
		<line x1="18" y1="25.5" x2="18" y2="31.5" />
		<line x1="6" y1="18" x2="12" y2="18" />
		<line x1="24" y1="18" x2="30" y2="18" />
	</svg>`,
};

const DROP_ICONS = {
	relic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><polygon points="12 3 19 8 16 20 8 20 5 8" /><line x1="5" y1="8" x2="19" y2="8" /></svg>`,
	supply: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" /></svg>`,
	diamond: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><polygon points="12 3 20 12 12 21 4 12" /><polygon points="12 8 15.5 12 12 16 8.5 12" /></svg>`,
	heal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><path d="M12 20.2L4.6 13.1a4.6 4.6 0 0 1 6.5-6.5L12 7.5l.9-.9a4.6 4.6 0 0 1 6.5 6.5L12 20.2z" /></svg>`,
};

const ARROW_RIGHT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
	<path d="M5 12h14M13 6l6 6-6 6" />
</svg>`;

// =====================================================================
// 2. 经典技能 → 来源武将优先映射（优先选用沉稳画质的界限突破立绘，含双级回退）
// =====================================================================
const CLASSIC_SKILL_SOURCE_MAP = {
	mashu: { chars: ['re_machao', 'machao'], name: '马超' },
	qicai: { chars: ['re_huangyueying', 'huangyueying'], name: '黄月英' },
	keji: { chars: ['re_lvmeng', 'lvmeng'], name: '吕蒙' },
	wusheng: { chars: ['re_guanyu', 'guanyu'], name: '关羽' },
	tiandu: { chars: ['re_guojia', 'guojia'], name: '郭嘉' },
	wushuang: { chars: ['re_lvbu', 'lvbu'], name: '吕布' },
	jijiu: { chars: ['huatuo'], name: '华佗' },
	kongcheng: { chars: ['zhugeliang'], name: '诸葛亮' },
	tieji: { chars: ['re_machao', 'machao'], name: '马超' },
	longdan: { chars: ['re_zhaoyun', 'zhaoyun'], name: '赵云' },
	guanxing: { chars: ['zhugeliang'], name: '诸葛亮' },
	jianxiong: { chars: ['re_caocao', 'caocao'], name: '曹操' },
	ganglie: { chars: ['re_xiahoudun', 'xiahoudun'], name: '夏侯惇' },
	jizhi: { chars: ['re_huangyueying', 'huangyueying'], name: '黄月英' },
	fankui: { chars: ['re_simayi', 'simayi'], name: '司马懿' },
	yingzi: { chars: ['re_zhouyu', 'zhouyu'], name: '周瑜' },
	biyue: { chars: ['re_diaochan', 'diaochan'], name: '貂蝉' },
	zhiheng: { chars: ['re_sunquan', 'sunquan'], name: '孙权' },
	yiji: { chars: ['re_guojia', 'guojia'], name: '郭嘉' },
};

function stripPlainText(str) {
	return String(str || '')
		.replace(/<[^>]+>/g, '')
		.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '')
		.trim();
}

function getCharacterImgUrl(charId, lib) {
	const base = lib?.assetURL || '';
	const info = lib?.character?.[charId];
	if (info && !Array.isArray(info) && typeof info.img === 'string' && info.img) {
		return info.img.startsWith('http') || info.img.startsWith('data:') || info.img.startsWith(base)
			? info.img
			: `${base}${info.img}`;
	}
	return `${base}image/character/${charId}.jpg`;
}

// 与无名杀原生 _status.skillOwner（chooseButton skill 按钮）保持一致的官方武将包优先级
const OFFICIAL_PACK_PRIORITY = [
	'standard',
	'shenhua',
	'yijiang',
	'refresh',
	'extra',
	'sp',
	'xinghuoliaoyuan',
	'sp2',
	'mobile',
	'tw',
	'yingbian',
	'offline',
	'sb',
	'clan',
	'huicui',
	'shiji',
	'bingshi',
	'xianding',
	'jsrg',
	'onlyOL',
	'newjiang',
	'sixiang',
	'sxrm',
];

function isCharacterUnseen(info) {
	if (!info) return true;
	const tags = Array.isArray(info) ? info[4] : info.tags;
	return Array.isArray(tags) && tags.includes('unseen');
}

function getCharacterSkills(info) {
	if (!info) return null;
	return Array.isArray(info) ? info[3] : info.skills;
}

function buildOwnerEntry(charId, lib) {
	const rawName = lib?.translate?.[charId] || charId;
	return {
		chars: [charId],
		name: stripPlainText(rawName) || charId,
	};
}

function findDynamicSkillOwner(skillId, lib) {
	if (!skillId || !lib?.character) return null;

	// 1. 优先复用无名杀原生 _status.skillOwner（与 chooseButton [list, "skill"] 一致）
	const nativeOwner = _status?.skillOwner?.[skillId];
	if (nativeOwner && nativeOwner !== 'shibing' && lib.character[nativeOwner]) {
		return buildOwnerEntry(nativeOwner, lib);
	}

	// 2. 兜底：按官方武将包优先级遍历 lib.characterPack，避免扩展/活动武将抢占
	if (lib.characterPack && typeof lib.characterPack === 'object') {
		const packOrder = [...OFFICIAL_PACK_PRIORITY].reverse();
		const packs = Object.keys(lib.characterPack).sort(
			(a, b) => packOrder.indexOf(b) - packOrder.indexOf(a)
		);
		for (const packName of packs) {
			const pack = lib.characterPack[packName];
			if (!pack || typeof pack !== 'object') continue;
			for (const charId of Object.keys(pack)) {
				const info = lib.character[charId] || pack[charId];
				if (isCharacterUnseen(info)) continue;
				const skills = getCharacterSkills(info);
				if (Array.isArray(skills) && skills.includes(skillId)) {
					return buildOwnerEntry(charId, lib);
				}
			}
		}
	}

	// 3. 最终兜底：直接遍历 lib.character（无 characterPack 的单测环境）
	for (const [charId, info] of Object.entries(lib.character)) {
		if (isCharacterUnseen(info)) continue;
		const skills = getCharacterSkills(info);
		if (Array.isArray(skills) && skills.includes(skillId)) {
			return buildOwnerEntry(charId, lib);
		}
	}
	return null;
}

/**
 * 解析单张奖励卡的徽章图片、回退图标、来源名称与渲染元数据
 */
export function resolveOfferCardMeta(offer, lib) {
	const disp = getRewardOfferDisplay(offer, lib);
	if (!disp) return null;

	const assetBase = lib?.assetURL || '';
	let iconType = 'affix';
	let imgCandidates = [];
	let imgKind = 'portrait'; // 'portrait' | 'card'
	let sourceAlt = '';
	let categoryLabel = disp.tagLabel || '';
	let occupiesSkillSlot = false;

	if (offer.kind === 'skill') {
		iconType = 'skill';
		occupiesSkillSlot = true;
		const isCustom = Boolean(YYJL_CUSTOM_SKILLS[offer.id]);
		if (!isCustom) {
			const mapped = CLASSIC_SKILL_SOURCE_MAP[offer.id] || findDynamicSkillOwner(offer.id, lib);
			if (mapped) {
				imgCandidates = mapped.chars.map(cid => getCharacterImgUrl(cid, lib));
				imgKind = 'portrait';
				sourceAlt = `来源武将：${mapped.name}`;
				if (mapped.name) {
					categoryLabel = `${disp.tagLabel} · ${mapped.name}`;
				}
			}
		}
	} else if (offer.kind === 'equip') {
		const eq = YYJL_START_EQUIPS[offer.id];
		const isMount = eq?.slot === 'equip3' || eq?.slot === 'equip4';
		iconType = isMount ? 'mount' : 'equip';
		if (eq?.cardName) {
			imgCandidates = [`${assetBase}image/card/${eq.cardName}.png`];
			imgKind = 'card';
			const cardLabel = stripPlainText(lib?.translate?.[eq.cardName] || eq.name.replace(/契约$/, ''));
			sourceAlt = `来源装备：${cardLabel}`;
			if (cardLabel) {
				categoryLabel = `${disp.tagLabel} · ${cardLabel}`;
			}
		}
	} else {
		iconType = 'affix';
	}

	return {
		offer,
		disp,
		name: stripPlainText(disp.name),
		desc: stripPlainText(disp.desc),
		note: stripPlainText(disp.subDesc || ''),
		rarity: disp.rarity || 'common',
		rarityLabel: disp.rarityLabel || '普通',
		iconType,
		imgCandidates,
		imgKind,
		sourceAlt,
		categoryLabel: stripPlainText(categoryLabel),
		occupiesSkillSlot,
	};
}

function renderRarityMarks(rarity, rarityLabel) {
	const isRare = rarity === 'rare';
	const isUncommon = rarity === 'uncommon';
	const count = isRare || isUncommon ? 2 : 1;
	const modClass = isRare ? ' is-rare' : isUncommon ? ' is-uncommon' : '';
	const diamonds = Array.from(
		{ length: count },
		() => '<span class="yyjl-rarity-diamond" aria-hidden="true"></span>'
	).join('');
	return `<div class="yyjl-rarity-marks${modClass}" title="稀有度：${escapeHtml(rarityLabel)}" aria-label="稀有度：${escapeHtml(rarityLabel)}">${diamonds}</div>`;
}

function renderBadge(meta) {
	const iconSvg = CATEGORY_ICONS[meta.iconType] || CATEGORY_ICONS.skill;
	const firstSrc = meta.imgCandidates[0] || '';
	const hasImg = Boolean(firstSrc);
	const imgClass = meta.imgKind === 'card'
		? 'yyjl-card-badge-img is-card'
		: 'yyjl-card-badge-img is-portrait';

	const imgHtml = hasImg
		? `<img class="${imgClass}" src="${escapeHtml(firstSrc)}" alt="${escapeHtml(meta.sourceAlt || meta.name)}" draggable="false" />`
		: '';

	return `
		<div class="yyjl-card-badge${hasImg ? '' : ' is-fallback'}">
			<div class="yyjl-card-badge-core">
				${imgHtml}
				<span class="yyjl-card-badge-fallback" aria-hidden="true">${iconSvg}</span>
			</div>
		</div>
	`;
}

/**
 * 渲染第四批重构版【战后奖励三选一界面】
 */
export function renderRewardView(runState, reward, lib, onDone, { gachaActReward = null } = {}) {
	hideYyjlPopover();
	hideMinimalTooltip(true);
	document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());

	const safeReward = reward || {};

	// 1. 战后固定战利品（金币 / 遗物 / 战备道具）直接自动入库（幂等防重入）
	let supplySoldForGold = Boolean(safeReward._supplySoldForGold);
	if (!safeReward._autoClaimed) {
		safeReward._autoClaimed = true;
		if (safeReward.gold > 0) {
			runState.gold = (runState.gold || 0) + safeReward.gold;
		}
		if (safeReward.relic?.id) {
			grantRelicToRun(runState, safeReward.relic.id);
		}
		if (safeReward.supply?.id) {
			if (!addSupplyToRun(runState, safeReward.supply.id)) {
				runState.gold = (runState.gold || 0) + 30;
				supplySoldForGold = true;
				safeReward._supplySoldForGold = true;
			}
		}
	}

	// 立即刷新顶部通用状态栏（金币/体力/构筑与遗物数据即时同步）
	_status.yyjlRefreshTopBar?.();

	const offersMeta = (Array.isArray(safeReward.offers) ? safeReward.offers : [])
		.map(offer => resolveOfferCardMeta(offer, lib))
		.filter(Boolean);

	const skillCount = (runState.skills || []).length;
	const maxSkills = runState.maxSkills || 4;
	const isSlotFull = skillCount >= maxSkills;
	const isBoss = Boolean(safeReward.isBoss);

	// 2. 精英 / Boss 额外掉落与跨幕奖励轻提示（普通战仅金币时不渲染，保持绝对纯净）
	const dropSegments = [];
	if (safeReward.relic) {
		const relicName = stripPlainText(safeReward.relic.name);
		dropSegments.push(`
			<span class="yyjl-reward-drop-item">
				${DROP_ICONS.relic}
				<span>遗物</span>
				<span class="yyjl-reward-drop-term" data-drop-term="relic" tabindex="0">${escapeHtml(relicName)}</span>
			</span>
		`);
	}
	if (safeReward.supply) {
		const supplyName = stripPlainText(safeReward.supply.name);
		const suffix = supplySoldForGold ? '（栏满已折算 +30 金币）' : '';
		dropSegments.push(`
			<span class="yyjl-reward-drop-item">
				${DROP_ICONS.supply}
				<span>道具</span>
				<span class="yyjl-reward-drop-term" data-drop-term="supply" tabindex="0">${escapeHtml(supplyName)}</span>${suffix ? `<span>${suffix}</span>` : ''}
			</span>
		`);
	}
	if (gachaActReward && gachaActReward.awarded > 0) {
		const balanceHint =
			gachaActReward.balance >= FIVE_PULL_COST
				? '可五连抽'
				: `余额 ${gachaActReward.balance}`;
		dropSegments.push(`
			<span class="yyjl-reward-drop-item">
				${DROP_ICONS.diamond}
				<span>第 ${gachaActReward.act} 幕通关 +${gachaActReward.awarded} 晶钻（${gachaActReward.pulls} 抽 · ${balanceHint}）</span>
			</span>
		`);
	}
	if (safeReward.postHeal > 0) {
		dropSegments.push(`
			<span class="yyjl-reward-drop-item">
				${DROP_ICONS.heal}
				<span>战后休整回复 ${safeReward.postHeal} 点体力</span>
			</span>
		`);
	}

	const dropsBarHtml = dropSegments.length
		? `
			<div class="yyjl-reward-drops" aria-label="战后已自动入库的战利品">
				<span class="yyjl-reward-drop-label">已入库</span>
				<span class="yyjl-reward-drop-sep" aria-hidden="true"></span>
				${dropSegments.join('<span class="yyjl-reward-drop-sep" aria-hidden="true"></span>')}
			</div>
		`
		: '';

	// 3. 挂载全屏舞台
	const overlay = document.createElement('div');
	overlay.className = 'yyjl-overlay yyjl-main-screen yyjl-with-topbar yyjl-reward-viewport';

	const skipLabel = isBoss ? '跳过并进入下一阶段' : '跳过并返回地图';
	const gridCountClass =
		offersMeta.length === 1 ? ' is-count-1' : offersMeta.length === 2 ? ' is-count-2' : '';

	overlay.innerHTML = `
		<main class="yyjl-reward-stage">
			<section class="yyjl-reward-header" aria-label="战后奖励标题">
				<h1 class="yyjl-reward-title">战斗胜利</h1>
				<p class="yyjl-reward-subtitle">
					<span>选择 1 项技能或强化词条</span>
					<span class="yyjl-reward-subtitle-dot" aria-hidden="true">·</span>
					<span>额外技能槽 <span class="yyjl-reward-slot-num${isSlotFull ? ' is-full' : ''}">${skillCount}/${maxSkills}</span></span>
				</p>
				${dropsBarHtml}
			</section>

			<section class="yyjl-reward-grid-wrap" aria-label="战后构筑奖励选项">
				${
					offersMeta.length
						? `<div class="yyjl-reward-grid${gridCountClass}" data-role="reward-grid" role="radiogroup" aria-label="战后奖励三选一"></div>`
						: `<div class="yyjl-reward-empty">当前构筑池已无更多可领取项，请直接继续远征。</div>`
				}
			</section>

			<footer class="yyjl-reward-footer" aria-label="确认与跳过操作">
				<div class="yyjl-footer-status" data-role="footer-status" aria-live="polite">
					<span class="yyjl-footer-status-mark" aria-hidden="true"></span>
					<span class="yyjl-footer-status-text" data-role="footer-status-text"></span>
				</div>

				<div class="yyjl-footer-actions">
					<button type="button" class="yyjl-secondary-btn" data-act="skip">${skipLabel}</button>
					<button type="button" class="yyjl-primary-btn" data-act="confirm" data-sfx="none" data-sfx-denied="1" disabled>
						<span>确认领取</span>
						${ARROW_RIGHT_SVG}
					</button>
				</div>
			</footer>
		</main>
	`;

	const gridEl = overlay.querySelector('[data-role="reward-grid"]');
	const footerStatusEl = overlay.querySelector('[data-role="footer-status"]');
	const footerStatusTextEl = overlay.querySelector('[data-role="footer-status-text"]');
	const skipBtn = overlay.querySelector('[data-act="skip"]');
	const confirmBtn = overlay.querySelector('[data-act="confirm"]');

	// 绑定自动入库轻提示中的遗物/道具极简 Tooltip
	const relicDropTerm = overlay.querySelector('[data-drop-term="relic"]');
	if (relicDropTerm && safeReward.relic) {
		bindMinimalTooltip(relicDropTerm, () => ({
			title: stripPlainText(safeReward.relic.name),
			category: '战后遗物',
			desc: stripPlainText(safeReward.relic.desc),
			extra: '已自动收入行囊，可在顶栏「构筑」或「图鉴」随时查阅。',
		}));
	}
	const supplyDropTerm = overlay.querySelector('[data-drop-term="supply"]');
	if (supplyDropTerm && safeReward.supply) {
		bindMinimalTooltip(supplyDropTerm, () => ({
			title: stripPlainText(safeReward.supply.name),
			category: '战备道具',
			desc: stripPlainText(safeReward.supply.desc),
			extra: supplySoldForGold
				? '道具栏已满，本件战备道具已自动折算为 +30 金币入库。'
				: '已自动存入随身道具栏，战斗中随时可用。',
		}));
	}

	let selectedIdx = -1;

	const finishAndExit = () => {
		hideYyjlPopover();
		hideMinimalTooltip(true);
		_status.yyjlRefreshTopBar?.();
		overlay.remove();
		onDone?.();
	};

	const updateFooter = () => {
		const selected = selectedIdx >= 0 ? offersMeta[selectedIdx] : null;
		footerStatusEl.classList.toggle('has-selection', Boolean(selected));
		confirmBtn.disabled = !selected;

		if (!selected) {
			if (!offersMeta.length) {
				footerStatusTextEl.textContent = '暂无可选构筑奖励，请直接继续前进';
			} else if (isSlotFull) {
				footerStatusTextEl.innerHTML =
					'<span class="yyjl-footer-status-warn">额外技能槽已满，领取新技能将进入替换流程</span>';
			} else {
				footerStatusTextEl.textContent = '请选择 1 项构筑奖励，或直接跳过';
			}
			return;
		}

		// 满槽态下仅选中技能类卡片才提示替换流程；装备契约与强化词条正常提示已选择
		if (isSlotFull && selected.occupiesSkillSlot) {
			footerStatusTextEl.innerHTML =
				`已选择：<span class="yyjl-footer-status-strong">${escapeHtml(selected.name)}</span>` +
				`<span class="yyjl-footer-status-warn"> · 额外技能槽已满，确认后将进入技能替换流程</span>`;
		} else {
			footerStatusTextEl.innerHTML = `已选择：<span class="yyjl-footer-status-strong">${escapeHtml(selected.name)}</span>`;
		}
	};

	const syncSelectionVisuals = () => {
		if (!gridEl) return;
		gridEl.classList.toggle('has-selection', selectedIdx >= 0);
		gridEl.querySelectorAll('.yyjl-reward-card').forEach(cardEl => {
			const idx = Number(cardEl.dataset.offerIdx);
			const isSelected = idx === selectedIdx;
			cardEl.classList.toggle('is-selected', isSelected);
			cardEl.setAttribute('aria-checked', isSelected ? 'true' : 'false');
		});
	};

	if (gridEl) {
		gridEl.innerHTML = offersMeta
			.map((meta, idx) => {
				const noteHtml = meta.note ? `<p class="yyjl-card-note">${escapeHtml(meta.note)}</p>` : '';
				return `
					<article
						class="yyjl-reward-card"
						role="radio"
						tabindex="0"
						aria-checked="false"
						data-offer-idx="${idx}"
					>
						<span class="yyjl-card-anchor" aria-hidden="true"></span>

						<div class="yyjl-card-head">
							${renderBadge(meta)}
							<h2 class="yyjl-card-name">${escapeHtml(meta.name)}</h2>
							${renderRarityMarks(meta.rarity, meta.rarityLabel)}
						</div>

						<div class="yyjl-card-body">
							<div class="yyjl-card-desc-scroll">
								<p class="yyjl-card-desc">${escapeHtml(meta.desc)}</p>
							</div>
							${noteHtml}
						</div>

						<div class="yyjl-card-foot">
							<span class="yyjl-card-category">${escapeHtml(meta.categoryLabel)}</span>
						</div>
					</article>
				`;
			})
			.join('');

		// 为圆形徽章图片绑定多级路径回退与 SVG 兜底
		gridEl.querySelectorAll('.yyjl-reward-card').forEach(cardEl => {
			const idx = Number(cardEl.dataset.offerIdx);
			const meta = offersMeta[idx];
			const imgEl = cardEl.querySelector('.yyjl-card-badge-img');
			if (imgEl && meta) {
				let candidateIdx = 0;
				const handleImgError = () => {
					candidateIdx += 1;
					if (candidateIdx < meta.imgCandidates.length) {
						imgEl.src = meta.imgCandidates[candidateIdx];
						return;
					}
					const badge = imgEl.closest('.yyjl-card-badge');
					if (badge) badge.classList.add('is-fallback');
				};
				imgEl.addEventListener('error', handleImgError);
				if (imgEl.complete && imgEl.naturalWidth === 0) {
					handleImgError();
				}
			}

			const toggleSelect = () => {
				selectedIdx = selectedIdx === idx ? -1 : idx;
				syncSelectionVisuals();
				updateFooter();
			};

			cardEl.addEventListener('click', toggleSelect);
			cardEl.addEventListener('keydown', e => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					toggleSelect();
				}
			});
		});
	}

	// 4. 底部一步式确认 / 跳过交互
	skipBtn.addEventListener('click', finishAndExit);

	confirmBtn.addEventListener('click', () => {
		const selected = selectedIdx >= 0 ? offersMeta[selectedIdx] : null;
		if (!selected) return;

		const res = applyOfferToRun(runState, selected.offer);
		if (res.applied) {
			YyjlSfx.play('buff');
			finishAndExit();
			return;
		}

		if (res.reason === 'skill_slots_full') {
			YyjlSfx.play('click');
			openSkillSelectModal(runState.skills || [], lib, {
				shortTitle: '技能槽已满 · 选择替换目标',
				subtitle: '点击要被替换的已有额外技能即可完成替换并返回地图，或点击取消返回重选',
				incomingSkillId: selected.offer.id,
				maxSlots: runState.maxSkills || 4,
				actionLabel: '点击替换',
				onSelect: oldEntry => {
					replaceSkillInRun(runState, oldEntry.id, selected.offer.id);
					finishAndExit();
				},
			});
		}
	});

	updateFooter();
	document.body.appendChild(overlay);
	return overlay;
}
