/**
 * 《永夜将临》v3 · P2 星穹试炼弹窗（每日试炼 / 每周试炼 · 固定种子挑战）
 * - 严格沿用 16:9 暗黑极简 1.5px 单色线性 SVG 规范
 * - 展示固定种子码、刷新倒计时、锁定命途、生效永夜异象、免费试用推荐 2 人小队、最高评分与首通晶钻
 */

import { get } from '../../../../../../noname.js';
import { YYJL_PATHS } from '../data/paths.js';
import { YYJL_ANOMALIES } from '../data/anomalies.js';
import { getDailyTrialConfig, getWeeklyTrialConfig } from '../core/trialEngine.js';
import { formatRemainingTime } from '../core/gachaState.js';
import { parseCharacterNativeHp } from '../core/runState.js';
import { hideYyjlPopover, escapeHtml } from './glossary.js';

const CLOSE_SVG = `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
	<line x1="2" y1="2" x2="10" y2="10" />
	<line x1="10" y1="2" x2="2" y2="10" />
</svg>`;

const ARROW_RIGHT_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">
	<path d="M5 12h14M13 6l6 6-6 6" />
</svg>`;

function getPlainCharName(lib, charId) {
	const raw = lib?.translate?.[charId] || charId;
	if (typeof get?.plainText === 'function') return get.plainText(raw) || charId;
	return String(raw).replace(/<[^>]+>/g, '') || charId;
}

function applyCharThumb(el, lib, charId) {
	if (!el || !charId) return;
	try {
		const directImg = !lib?.config?.skin?.[charId] && lib?.character?.[charId]?.img;
		if (directImg && typeof el.setBackgroundImage === 'function') {
			el.setBackgroundImage(directImg);
		} else if (typeof el.setBackground === 'function') {
			el.setBackground(charId, 'character');
		}
	} catch {}
}

export function openTrialModal({ lib, metaProfile, gachaMode = false, onStartTrial }) {
	hideYyjlPopover();
	document.querySelectorAll('.yyjl-trial-modal-backdrop').forEach(el => el.remove());

	const dailyCfg = getDailyTrialConfig(lib);
	const weeklyCfg = getWeeklyTrialConfig(lib);
	let activeTab = 'daily';

	const backdrop = document.createElement('div');
	backdrop.className = 'yyjl-v3-modal-backdrop yyjl-trial-modal-backdrop';
	backdrop.setAttribute('role', 'dialog');
	backdrop.setAttribute('aria-modal', 'true');
	backdrop.setAttribute('aria-label', '星穹试炼');

	const modal = document.createElement('section');
	modal.className = 'yyjl-modal-shell yyjl-modal-shell--trial';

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

	const render = () => {
		const cfg = activeTab === 'weekly' ? weeklyCfg : dailyCfg;
		const pathDef = YYJL_PATHS[cfg.pathId] || YYJL_PATHS.blade;
		const recMap = metaProfile?.trialRecords?.[cfg.mode] || {};
		const rec = recMap[cfg.key] || null;
		const cleared = Boolean(rec?.cleared);
		const bestScore = Number(rec?.bestScore) || 0;
		const rewardClaimed = Boolean(rec?.claimed);

		const anomCardsHtml = (cfg.anomalies || [])
			.map(id => {
				const def = YYJL_ANOMALIES[id];
				if (!def) return '';
				return `
					<div class="yyjl-trial-anom-card">
						<div class="yyjl-trial-anom-top">
							<span class="yyjl-trial-anom-name">${escapeHtml(def.name)}</span>
							<span class="yyjl-trial-anom-tag">${escapeHtml(def.shortTag)}</span>
						</div>
						<p class="yyjl-trial-anom-desc">${escapeHtml(def.desc)}</p>
					</div>
				`;
			})
			.join('');

		const squadMembers = [
			{ role: '试炼主战', charId: cfg.mainChar },
			...(cfg.backupChar ? [{ role: '试炼替补', charId: cfg.backupChar }] : []),
		];
		const squadHtml = squadMembers
			.map((m, idx) => {
				const name = getPlainCharName(lib, m.charId);
				const { hp, maxHp } = parseCharacterNativeHp(m.charId, lib, get);
				return `
					<div class="yyjl-trial-hero-card">
						<div class="yyjl-trial-hero-portrait" data-trial-portrait="${idx}" data-char-id="${escapeHtml(m.charId)}"></div>
						<div class="yyjl-trial-hero-info">
							<span class="yyjl-trial-hero-role">${m.role}</span>
							<span class="yyjl-trial-hero-name">${escapeHtml(name)}</span>
							<span class="yyjl-trial-hero-hp">原生体力 ${hp}/${maxHp}</span>
						</div>
					</div>
				`;
			})
			.join('');

		const rewardBadgeText = gachaMode
			? rewardClaimed
				? `本周期首通 +${cfg.rewardDiamonds} 晶钻已领取`
				: `首通奖励 +${cfg.rewardDiamonds} 晶钻`
			: cleared
				? '本周期已通关'
				: '未通关 · 挑战刷新评分';

		modal.innerHTML = `
			<header class="yyjl-modal-header">
				<div class="yyjl-modal-header-left">
					<div class="yyjl-modal-title-row">
						<h2 class="yyjl-modal-title">星穹试炼</h2>
						<span class="yyjl-modal-title-sub">· 固定种子周期挑战</span>
					</div>
					<div class="yyjl-trial-tabs" role="tablist">
						<button type="button" class="yyjl-trial-tab${activeTab === 'daily' ? ' is-active' : ''}" data-tab="daily" role="tab">
							<span>每日试炼</span>
							<span class="yyjl-trial-tab-code">${escapeHtml(dailyCfg.key)}</span>
						</button>
						<button type="button" class="yyjl-trial-tab${activeTab === 'weekly' ? ' is-active' : ''}" data-tab="weekly" role="tab">
							<span>每周星穹试炼</span>
							<span class="yyjl-trial-tab-code">${escapeHtml(weeklyCfg.key)}</span>
						</button>
					</div>
				</div>
				<button type="button" class="yyjl-modal-close" data-act="close">
					<span>关闭</span>
					${CLOSE_SVG}
				</button>
			</header>

			<div class="yyjl-modal-body yyjl-trial-body">
				<div class="yyjl-trial-meta-strip">
					<div class="yyjl-trial-meta-cell">
						<span class="yyjl-trial-meta-label">固定种子</span>
						<span class="yyjl-trial-meta-val">${escapeHtml(cfg.seedCode)}</span>
					</div>
					<div class="yyjl-trial-meta-cell">
						<span class="yyjl-trial-meta-label">锁定命途</span>
						<span class="yyjl-trial-meta-val">${escapeHtml(pathDef.name)}</span>
					</div>
					<div class="yyjl-trial-meta-cell">
						<span class="yyjl-trial-meta-label">试炼难度</span>
						<span class="yyjl-trial-meta-val">进阶 A${cfg.ascension} · ${cfg.anomalyStars}★ 异象</span>
					</div>
					<div class="yyjl-trial-meta-cell">
						<span class="yyjl-trial-meta-label">周期刷新</span>
						<span class="yyjl-trial-meta-val">${escapeHtml(formatRemainingTime(cfg.remainingMs))}</span>
					</div>
				</div>

				<div class="yyjl-trial-section">
					<div class="yyjl-trial-section-head">
						<span>试用远征小队（${gachaMode ? '试炼期间全员免费试用，无须已抽到' : '固定试炼阵容'}）</span>
						<span class="yyjl-trial-status-chip${cleared ? ' is-done' : ''}">${escapeHtml(rewardBadgeText)}</span>
					</div>
					<div class="yyjl-trial-hero-grid">${squadHtml}</div>
				</div>

				<div class="yyjl-trial-section">
					<div class="yyjl-trial-section-head">
						<span>本周期生效永夜异象（${cfg.anomalies.length} 项）</span>
						<span>${bestScore > 0 ? `本周期最高分：${bestScore.toLocaleString('en-US')}` : '暂无通关评分'}</span>
					</div>
					<div class="yyjl-trial-anom-grid">${anomCardsHtml}</div>
				</div>
			</div>

			<footer class="yyjl-trial-footer">
				<span class="yyjl-trial-footer-hint">开启试炼将开始一局固定种子远征（支持中途暂离续玩）</span>
				<button type="button" class="yyjl-primary-btn" data-act="start-trial" data-sfx="embark">
					<span>进入${cfg.mode === 'weekly' ? '每周' : '每日'}星穹试炼</span>
					${ARROW_RIGHT_SVG}
				</button>
			</footer>
		`;

		modal.querySelectorAll('[data-trial-portrait]').forEach(pEl => {
			applyCharThumb(pEl, lib, pEl.dataset.charId);
		});

		modal.querySelector('[data-act="close"]')?.addEventListener('click', close);
		modal.querySelectorAll('[data-tab]').forEach(btn => {
			btn.addEventListener('click', () => {
				const next = btn.dataset.tab;
				if (next && next !== activeTab) {
					activeTab = next;
					render();
				}
			});
		});

		modal.querySelector('[data-act="start-trial"]')?.addEventListener('click', () => {
			const backupInfo = cfg.backupChar
				? {
						charId: cfg.backupChar,
						...parseCharacterNativeHp(cfg.backupChar, lib, get),
				  }
				: null;
			close();
			onStartTrial?.({
				character: cfg.mainChar,
				pathId: cfg.pathId,
				ascension: cfg.ascension,
				seed: cfg.seed,
				anomalies: [...cfg.anomalies],
				initialBackup: backupInfo,
				trialMeta: {
					mode: cfg.mode,
					key: cfg.key,
					title: cfg.title,
					seedCode: cfg.seedCode,
					rewardDiamonds: cfg.rewardDiamonds,
				},
			});
		});
	};

	render();
	backdrop.appendChild(modal);
	document.body.appendChild(backdrop);
	return backdrop;
}
