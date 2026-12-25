/**
 * 《永夜将临》v3 · 第一幕星穹征召（随机 3 选 1 招募 1 名替补 / 放弃征召孤勇独行）
 * - 严格延续 16:9 暗黑极简 1.5px 单色线性 SVG 规范
 * - 候选名单持久化至 runState.recruitCache 防 SL
 * - 优先纳入未首通武将（前 2 槽概率偏置），彻底解决无脑选强将编队问题
 */

import { lib as coreLib, get, _status } from '../../../../../../noname.js';
import {
	parseCharacterNativeHp,
	addSquadBackupMember,
	chooseSoloExpedition,
} from '../core/runState.js';
import { getGachaAvailableRoster } from '../core/gachaState.js';
import { getFreeChooseCharacterPool } from './characterSelect.js';
import { getCharacterNativeSkills, getSkillDisplayInfo } from '../data/boons.js';
import { hideYyjlPopover, escapeHtml } from './glossary.js';
import { bindMinimalTooltip, hideMinimalTooltip } from './eventView.js';

const RECRUIT_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<circle cx="9" cy="8" r="3.5" />
	<path d="M3.5 19c0-3.2 2.5-5.5 5.5-5.5s5.5 2.3 5.5 5.5" />
	<line x1="18" y1="8" x2="18" y2="14" />
	<line x1="15" y1="11" x2="21" y2="11" />
</svg>`;

const SOLO_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
	<path d="M19.5 4.5L10 14M19.5 4.5L15 5l-7.5 7.5M19.5 4.5L19 9l-7.5 7.5" />
	<path d="M6.5 11.5l6 6M7.5 16.5L4.5 19.5" />
</svg>`;

const ARROW_RIGHT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
	<path d="M5 12h14M13 6l6 6-6 6" />
</svg>`;

function getPlainName(libRef, charId) {
	const raw = libRef?.translate?.[charId] || charId;
	if (typeof get?.plainText === 'function') return get.plainText(raw) || charId;
	return String(raw).replace(/<[^>]+>/g, '') || charId;
}

function getGroupText(libRef, charId) {
	const info = libRef?.character?.[charId];
	if (!info) return '群';
	const g = Array.isArray(info) ? info[1] : info.group;
	if (!g) return '群';
	const raw = (typeof get?.translation === 'function' ? get.translation(g) : libRef?.translate?.[g]) || g;
	return typeof get?.plainText === 'function' ? get.plainText(raw) : String(raw).replace(/<[^>]+>/g, '');
}

function applyPortrait(el, libRef, charId) {
	if (!el || !charId) return;
	try {
		const directImg = !libRef?.config?.skin?.[charId] && libRef?.character?.[charId]?.img;
		if (directImg && typeof el.setBackgroundImage === 'function') {
			el.setBackgroundImage(directImg);
		} else if (typeof el.setBackground === 'function') {
			el.setBackground(charId, 'character');
		}
	} catch {}
}

/**
 * 纯函数：为第一幕星穹征召生成 3 名互不重复的候选替补（优先未首通武将）
 */
export function rollRecruitCandidates(runState, lib, gachaProfile = null, metaProfile = null, count = 3) {
	const mainChar = runState?.character;
	let pool = [];
	if (runState?.gachaMode) {
		const roster = getGachaAvailableRoster(lib, gachaProfile);
		pool = Array.isArray(roster?.availablePool) ? [...roster.availablePool] : [];
	} else {
		pool = getFreeChooseCharacterPool(lib);
	}
	pool = pool.filter(id => id && id !== mainChar && Boolean(lib?.character?.[id]));
	if (!pool.length) return [];

	const records = metaProfile?.characterRecords || {};
	const shuffle = arr => {
		const copy = [...arr];
		for (let i = copy.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[copy[i], copy[j]] = [copy[j], copy[i]];
		}
		return copy;
	};

	const uncleared = shuffle(pool.filter(id => (records[id]?.wins || 0) <= 0));
	const cleared = shuffle(pool.filter(id => (records[id]?.wins || 0) > 0));

	const picked = [];
	const used = new Set();
	const tryPush = list => {
		for (const id of list) {
			if (picked.length >= count) break;
			if (used.has(id)) continue;
			used.add(id);
			picked.push(id);
			break;
		}
	};

	// 前 2 槽优先从「未首通」武将池抽取，第 3 槽全池随机，盘活冷门收藏且保持新鲜感
	if (uncleared.length) tryPush(uncleared);
	if (uncleared.length > 1) tryPush(uncleared);
	for (const id of shuffle(pool)) {
		if (picked.length >= count) break;
		if (used.has(id)) continue;
		used.add(id);
		picked.push(id);
	}
	if (picked.length < count) {
		for (const id of cleared) {
			if (picked.length >= count) break;
			if (used.has(id)) continue;
			used.add(id);
			picked.push(id);
		}
	}
	return picked;
}

/**
 * 渲染第一幕开局「星穹征召 · 替补招募」16:9 界面
 */
export function showRecruitView(runState, lib, gachaProfile, metaProfile, onDone, onPersist = null) {
	const libRef = lib || coreLib;
	hideYyjlPopover();
	hideMinimalTooltip(true);
	document.querySelectorAll('.yyjl-main-screen').forEach(el => el.remove());

	// 持久化防 SL：同一局首次进入征召即锁定 3 名候选
	if (!Array.isArray(runState.recruitCache) || !runState.recruitCache.length) {
		runState.recruitCache = rollRecruitCandidates(runState, libRef, gachaProfile, metaProfile, 3);
		onPersist?.();
	}
	const candidates = runState.recruitCache.filter(id => id && id !== runState.character && libRef?.character?.[id]);

	// 极端情况（如将池仅剩 1 名武将）：直接转为孤勇独行
	if (!candidates.length) {
		chooseSoloExpedition(runState);
		onPersist?.();
		_status.yyjlRefreshTopBar?.();
		onDone?.({ mode: 'solo' });
		return null;
	}

	const records = metaProfile?.characterRecords || {};
	const hasBloodPact = Array.isArray(runState.anomalies) && runState.anomalies.includes('anom_blood_pact');
	const hasBloodCrown = Array.isArray(runState.relics) && runState.relics.includes('yyjl_relic_blood_crown');
	let selectedCharId = null;

	const overlay = document.createElement('div');
	overlay.className = 'yyjl-overlay yyjl-main-screen yyjl-with-topbar yyjl-recruit-viewport';

	const cardsHtml = candidates
		.map((charId, idx) => {
			const name = getPlainName(libRef, charId);
			const groupText = getGroupText(libRef, charId);
			const { hp, maxHp } = parseCharacterNativeHp(charId, libRef, get);
			const effMaxHp = Math.max(1, (hasBloodPact ? Math.max(2, maxHp - 1) : maxHp) - (hasBloodCrown ? 1 : 0));
			const effHp = Math.min(effMaxHp, hp);
			const nativeSkills = getCharacterNativeSkills(charId, libRef);
			const rec = records[charId];
			const isCleared = Boolean(rec && (rec.wins || 0) > 0);
			const badgeText = isCleared
				? `已通 A${Math.max(0, Number(rec.bestAscension) || 0)}`
				: runState.gachaMode
					? '未首通 · 赏金可用'
					: '未首通';

			const skillsHtml = nativeSkills.length
				? nativeSkills
						.map(sid => {
							const info = getSkillDisplayInfo(sid, 1, libRef);
							return `
								<div class="yyjl-recruit-skill-row" data-recruit-skill="${escapeHtml(sid)}" tabindex="0">
									<span class="yyjl-recruit-skill-name">${escapeHtml(info.name)}</span>
									<p class="yyjl-recruit-skill-desc">${escapeHtml(info.desc)}</p>
								</div>
							`;
						})
						.join('')
				: '<p class="yyjl-recruit-skill-empty">无额外原生技能</p>';

			return `
				<article
					class="yyjl-recruit-card"
					role="option"
					aria-selected="false"
					tabindex="0"
					data-char-id="${escapeHtml(charId)}"
					data-idx="${idx}"
				>
					<div class="yyjl-recruit-card-top">
						<div class="yyjl-recruit-portrait">
							<div class="yyjl-recruit-portrait-bg" data-role="portrait-bg"></div>
						</div>
						<div class="yyjl-recruit-identity">
							<div class="yyjl-recruit-name-row">
								<h3 class="yyjl-recruit-name">${escapeHtml(name)}</h3>
								<span class="yyjl-recruit-group">${escapeHtml(groupText)}</span>
							</div>
							<div class="yyjl-recruit-meta-row">
								<span class="yyjl-recruit-hp">体力 ${effHp}/${effMaxHp}</span>
								<span class="yyjl-recruit-badge${isCleared ? ' is-cleared' : ' is-bounty'}">${escapeHtml(badgeText)}</span>
							</div>
						</div>
					</div>
					<div class="yyjl-recruit-skills">${skillsHtml}</div>
					<div class="yyjl-recruit-card-foot">
						<span class="yyjl-recruit-pick-hint">点击选定为本局替补</span>
					</div>
				</article>
			`;
		})
		.join('');

	overlay.innerHTML = `
		<main class="yyjl-recruit-stage">
			<header class="yyjl-recruit-header">
				<div class="yyjl-recruit-eyebrow">
					${RECRUIT_ICON_SVG}
					<span>星穹征召 · ACT I RECRUITMENT</span>
				</div>
				<h1 class="yyjl-recruit-title">征召一位远征替补</h1>
				<p class="yyjl-recruit-lead">
					每局仅限招募 1 名随机替补（共享全套远征构筑）：可在地图随时战前换将，主将濒死时自动接力（敌方获 1 甲摸 1 牌平衡）。也可放弃征召，以孤勇旅者单将破局。
				</p>
			</header>

			<section class="yyjl-recruit-grid" role="listbox" aria-label="替补候选武将">
				${cardsHtml}
			</section>

			<footer class="yyjl-recruit-footer">
				<button type="button" class="yyjl-secondary-btn yyjl-recruit-solo-btn" data-act="solo" data-sfx="click">
					${SOLO_ICON_SVG}
					<span>放弃征召 · 孤勇独行</span>
					<span class="yyjl-recruit-solo-perk">金币 +20% · 赠 1 战备</span>
				</button>
				<button type="button" class="yyjl-primary-btn" data-act="confirm" data-sfx="embark" disabled>
					<span data-role="confirm-label">请选择 1 名替补</span>
					${ARROW_RIGHT_SVG}
				</button>
			</footer>
		</main>
	`;

	const confirmBtn = overlay.querySelector('[data-act="confirm"]');
	const confirmLabel = overlay.querySelector('[data-role="confirm-label"]');
	const cardEls = Array.from(overlay.querySelectorAll('.yyjl-recruit-card'));

	cardEls.forEach(cardEl => {
		const cid = cardEl.dataset.charId;
		applyPortrait(cardEl.querySelector('[data-role="portrait-bg"]'), libRef, cid);

		cardEl.querySelectorAll('[data-recruit-skill]').forEach(skEl => {
			const sid = skEl.dataset.recruitSkill;
			const info = getSkillDisplayInfo(sid, 1, libRef);
			bindMinimalTooltip(skEl, () => ({
				title: info.name,
				category: '武将原生技能',
				desc: info.desc,
			}));
		});

		const selectCard = () => {
			selectedCharId = cid;
			cardEls.forEach(el => {
				const active = el.dataset.charId === cid;
				el.classList.toggle('is-selected', active);
				el.setAttribute('aria-selected', active ? 'true' : 'false');
			});
			confirmBtn.disabled = false;
			confirmLabel.textContent = `征召「${getPlainName(libRef, cid)}」入队`;
		};

		cardEl.addEventListener('click', selectCard);
		cardEl.addEventListener('keydown', e => {
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				selectCard();
			}
		});
	});

	confirmBtn.addEventListener('click', () => {
		if (!selectedCharId) return;
		const { hp, maxHp } = parseCharacterNativeHp(selectedCharId, libRef, get);
		addSquadBackupMember(runState, {
			charId: selectedCharId,
			baseHp: hp,
			baseMaxHp: maxHp,
		});
		onPersist?.();
		hideYyjlPopover();
		hideMinimalTooltip(true);
		_status.yyjlRefreshTopBar?.();
		overlay.remove();
		onDone?.({ mode: 'recruit', charId: selectedCharId });
	});

	overlay.querySelector('[data-act="solo"]').addEventListener('click', () => {
		const res = chooseSoloExpedition(runState);
		onPersist?.();
		hideYyjlPopover();
		hideMinimalTooltip(true);
		_status.yyjlRefreshTopBar?.();
		overlay.remove();
		onDone?.({ mode: 'solo', ...res });
	});

	document.body.appendChild(overlay);
	return overlay;
}
