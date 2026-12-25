/**
 * 《永夜将临》v3 · P2 局外图鉴与成就墙（6 栏统一暗黑极简模态）
 * - 成就墙（24 项里程碑 + 一键领取晶钻）
 * - 首领档案（三幕 9 位首领击杀记录与机制详解）
 * - 遗物图鉴（已发现 / 未发现剪影 + 双刃剑代价）
 * - 事件与天象（16 事件 + 6 战场天象收集度）
 * - 武将征途榜（单将最高进阶、星标/冠冕与 4 档赏金进度）
 * - 名词词典（复用 glossary.js 词条检索）
 */

import { game, get } from '../../../../../../noname.js';
import { YYJL_RELICS } from '../data/relics.js';
import { YYJL_ACTS, YYJL_BOSSES } from '../data/enemies.js';
import { YYJL_EVENTS } from '../data/events.js';
import { YYJL_WEATHER_LIST } from '../data/curses.js';
import { CHARACTER_BOUNTY_TIERS, SINGLE_PULL_COST } from '../data/gachaConfig.js';
import {
	ACHIEVEMENT_CATEGORIES,
	YYJL_ACHIEVEMENTS,
	getClaimableAchievementStats,
	computeCompendiumSummary,
} from '../data/achievements.js';
import {
	loadMetaProfile,
	claimAchievementReward,
	claimAllAchievementRewards,
	getCharacterMasteryTier,
} from '../core/runState.js';
import {
	openGlossaryModal,
	hideYyjlPopover,
	RELIC_RARITY_META,
	escapeHtml,
} from './glossary.js';
import { getSemanticIconSpec, renderSemanticSvg } from './semanticIcons.js';

const CLOSE_SVG = `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
	<line x1="2" y1="2" x2="10" y2="10" />
	<line x1="10" y1="2" x2="2" y2="10" />
</svg>`;

const COMPENDIUM_TABS = [
	{ id: 'achievements', label: '成就墙' },
	{ id: 'bosses', label: '首领档案' },
	{ id: 'relics', label: '遗物图鉴' },
	{ id: 'world', label: '事件与天象' },
	{ id: 'heroes', label: '武将征途' },
	{ id: 'glossary', label: '名词词典' },
];

function stripPlain(str) {
	return String(str || '')
		.replace(/<[^>]+>/g, '')
		.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '')
		.trim();
}

function getCharPlainName(lib, charId) {
	const raw = lib?.translate?.[charId] || charId;
	if (typeof get?.plainText === 'function') return get.plainText(raw) || charId;
	return stripPlain(raw) || charId;
}

export function openCompendiumModal({
	lib,
	gachaMode = false,
	initialTab = 'achievements',
	ownedRelics = [],
	onDiamondsChanged = null,
	onClose = null,
} = {}) {
	hideYyjlPopover();
	document.querySelectorAll('.yyjl-compendium-backdrop').forEach(el => el.remove());

	let activeTab = COMPENDIUM_TABS.some(t => t.id === initialTab) ? initialTab : 'achievements';
	let achCat = 'all';

	const backdrop = document.createElement('div');
	backdrop.className = 'yyjl-v3-modal-backdrop yyjl-compendium-backdrop';
	backdrop.setAttribute('role', 'dialog');
	backdrop.setAttribute('aria-modal', 'true');
	backdrop.setAttribute('aria-label', '永夜图鉴与成就墙');

	const modal = document.createElement('section');
	modal.className = 'yyjl-modal-shell yyjl-modal-shell--compendium';

	const close = () => {
		document.removeEventListener('keydown', onKeyDown);
		backdrop.remove();
		onClose?.();
	};
	const onKeyDown = e => {
		if (e.key === 'Escape') close();
	};
	document.addEventListener('keydown', onKeyDown);
	backdrop.addEventListener('click', e => {
		if (e.target === backdrop) close();
	});

	const renderContent = (meta, summary) => {
		if (activeTab === 'achievements') {
			const unlocked = meta.unlockedAchievements || {};
			const claimable = getClaimableAchievementStats(meta);
			const list =
				achCat === 'all'
					? YYJL_ACHIEVEMENTS
					: YYJL_ACHIEVEMENTS.filter(a => a.category === achCat);

			const catsHtml = ACHIEVEMENT_CATEGORIES.map(c => {
				return `<button type="button" class="yyjl-comp-chip${achCat === c.id ? ' is-active' : ''}" data-ach-cat="${c.id}">${escapeHtml(c.label)}</button>`;
			}).join('');

			const cardsHtml = list
				.map(ach => {
					const rec = unlocked[ach.id] || null;
					const isUnlocked = Boolean(rec);
					const isClaimed = Boolean(rec?.claimed);
					const prog = ach.progress(meta);
					const pct = prog.target > 0 ? Math.min(100, Math.round((prog.current / prog.target) * 100)) : 0;

					let actionHtml = '';
					if (gachaMode) {
						if (isUnlocked && !isClaimed) {
							actionHtml = `<button type="button" class="yyjl-comp-claim-btn" data-claim-ach="${ach.id}" data-sfx="coin">领取 +${ach.rewardDiamonds} 钻</button>`;
						} else if (isClaimed) {
							actionHtml = `<span class="yyjl-comp-done-tag">已领取</span>`;
						} else {
							actionHtml = `<span class="yyjl-comp-reward-hint">+${ach.rewardDiamonds} 钻</span>`;
						}
					} else {
						actionHtml = isUnlocked
							? `<span class="yyjl-comp-done-tag">已达成</span>`
							: `<span class="yyjl-comp-reward-hint">${prog.current}/${prog.target}</span>`;
					}

					return `
						<article class="yyjl-comp-card${isUnlocked ? ' is-unlocked' : ' is-locked'}">
							<div class="yyjl-comp-card-top">
								<h3 class="yyjl-comp-card-title">${escapeHtml(ach.name)}</h3>
								${actionHtml}
							</div>
							<p class="yyjl-comp-card-desc">${escapeHtml(ach.desc)}</p>
							<div class="yyjl-comp-prog-wrap">
								<div class="yyjl-comp-prog-track"><div class="yyjl-comp-prog-fill" style="width:${isUnlocked ? 100 : pct}%"></div></div>
								<span class="yyjl-comp-prog-num">${isUnlocked ? prog.target : prog.current}/${prog.target}</span>
							</div>
						</article>
					`;
				})
				.join('');

			return `
				<div class="yyjl-comp-toolbar">
					<div class="yyjl-comp-chips">${catsHtml}</div>
					${
						gachaMode && claimable.count > 0
							? `<button type="button" class="yyjl-comp-claim-all-btn" data-act="claim-all" data-sfx="coin">一键领取全部（+${claimable.diamonds} 钻）</button>`
							: `<span class="yyjl-comp-summary-num">已解锁 ${summary.achUnlocked} / ${summary.totalAchievements}</span>`
					}
				</div>
				<div class="yyjl-comp-grid">${cardsHtml}</div>
			`;
		}

		if (activeTab === 'bosses') {
			const defeatedSet = new Set(meta.defeatedBosses || []);
			const kills = meta.bossKillCounts || {};
			return [1, 2, 3]
				.map(actNum => {
					const actDef = YYJL_ACTS[actNum];
					const pool = actDef?.bossPool || [actDef?.bossId].filter(Boolean);
					const cards = pool
						.map(bid => {
							const b = YYJL_BOSSES[bid];
							if (!b) return '';
							const beaten = defeatedSet.has(bid);
							const killCnt = Number(kills[bid]) || 0;
							return `
								<article class="yyjl-comp-card${beaten ? ' is-unlocked' : ' is-locked'}">
									<div class="yyjl-comp-card-top">
										<h3 class="yyjl-comp-card-title">${escapeHtml(b.name)}</h3>
										<span class="yyjl-comp-done-tag">${beaten ? `已击败 ×${Math.max(1, killCnt)}` : '未击败'}</span>
									</div>
									<p class="yyjl-comp-card-desc">${escapeHtml(b.desc || b.shortTip || '')}</p>
									<div class="yyjl-comp-card-foot">基础体力 ${b.baseHp} · 初始护甲 ${b.baseHujia}${b.twoPhase ? ' · 双阶段' : ''}${b.twinBoss ? ' · 双首领' : ''}</div>
								</article>
							`;
						})
						.join('');
					return `
						<section class="yyjl-comp-section">
							<h4 class="yyjl-comp-section-title">第 ${actNum} 幕 · ${escapeHtml(actDef?.name || '')}</h4>
							<div class="yyjl-comp-grid">${cards}</div>
						</section>
					`;
				})
				.join('');
		}

		if (activeTab === 'relics') {
			const seenSet = new Set(meta.seenRelics || []);
			const allRelics = Object.values(YYJL_RELICS);
			const cards = allRelics
				.map(r => {
					const seen = seenSet.has(r.id);
					const rar = RELIC_RARITY_META[r.rarity] || RELIC_RARITY_META.common;
					const spec = seen
						? getSemanticIconSpec('relic', r.id, { rarity: r.rarity })
						: { svg: renderSemanticSvg('lock'), color: '' };
					const iconHtml = `<span class="yyjl-comp-card-icon${seen ? ' has-icon-accent' : ''}"${spec.color ? ` style="--yyjl-icon-accent:${escapeHtml(spec.color)}"` : ''} aria-hidden="true">${spec.svg}</span>`;
					return `
						<article class="yyjl-comp-card${seen ? ' is-unlocked' : ' is-locked'}">
							<div class="yyjl-comp-card-top">
								<div class="yyjl-comp-card-title-wrap">
									${iconHtml}
									<h3 class="yyjl-comp-card-title">${seen ? escapeHtml(stripPlain(r.name)) : '未知遗物'}</h3>
								</div>
								<span class="yyjl-comp-reward-hint">${escapeHtml(rar.label)}</span>
							</div>
							<p class="yyjl-comp-card-desc">${seen ? escapeHtml(stripPlain(r.desc)) : '尚未在远征中发现此遗物。'}</p>
							${seen && r.tradeoff ? `<p class="yyjl-comp-card-danger">${escapeHtml(r.tradeoff)}</p>` : ''}
						</article>
					`;
				})
				.join('');
			return `
				<div class="yyjl-comp-toolbar">
					<span class="yyjl-comp-summary-num">已发现遗物 ${summary.relicsFound} / ${summary.totalRelics}</span>
				</div>
				<div class="yyjl-comp-grid yyjl-comp-grid--3">${cards}</div>
			`;
		}

		if (activeTab === 'world') {
			const seenEvents = new Set(meta.seenEvents || []);
			const seenWeathers = new Set(meta.seenWeathers || []);
			const weatherCards = YYJL_WEATHER_LIST.map(w => {
				const seen = seenWeathers.has(w.id);
				const spec = getSemanticIconSpec('weather', w.id, { color: w.color });
				const iconHtml = `<span class="yyjl-comp-card-icon${seen ? ' has-icon-accent' : ''}" style="--yyjl-icon-accent:${escapeHtml(spec.color)}" aria-hidden="true">${spec.svg}</span>`;
				return `
					<article class="yyjl-comp-card${seen ? ' is-unlocked' : ' is-locked'}">
						<div class="yyjl-comp-card-top">
							<div class="yyjl-comp-card-title-wrap">
								${iconHtml}
								<h3 class="yyjl-comp-card-title">${escapeHtml(w.name)}</h3>
							</div>
							<span class="yyjl-comp-done-tag">${seen ? '已遍历' : '未遭遇'}</span>
						</div>
						<p class="yyjl-comp-card-desc">${escapeHtml(w.desc)}</p>
					</article>
				`;
			}).join('');

			const eventCards = Object.values(YYJL_EVENTS)
				.map(ev => {
					const seen = seenEvents.has(ev.id);
					return `
						<article class="yyjl-comp-card${seen ? ' is-unlocked' : ' is-locked'}">
							<div class="yyjl-comp-card-top">
								<h3 class="yyjl-comp-card-title">${seen ? escapeHtml(stripPlain(ev.title)) : '未知遗迹事件'}</h3>
								<span class="yyjl-comp-done-tag">${seen ? '已遭遇' : '未探索'}</span>
							</div>
							<p class="yyjl-comp-card-desc">${seen ? escapeHtml(stripPlain(ev.desc)) : '在未知事件节点探索以解锁档案记录。'}</p>
						</article>
					`;
				})
				.join('');

			return `
				<section class="yyjl-comp-section">
					<h4 class="yyjl-comp-section-title">战场天象 · ${summary.weathersFound} / ${summary.totalWeathers}</h4>
					<div class="yyjl-comp-grid yyjl-comp-grid--3">${weatherCards}</div>
				</section>
				<section class="yyjl-comp-section">
					<h4 class="yyjl-comp-section-title">残昼未知事件 · ${summary.eventsFound} / ${summary.totalEvents}</h4>
					<div class="yyjl-comp-grid">${eventCards}</div>
				</section>
			`;
		}

		if (activeTab === 'heroes') {
			const entries = Object.entries(meta.characterRecords || {})
				.filter(([, rec]) => (rec?.runs || 0) > 0)
				.sort((a, b) => {
					const aw = a[1].wins || 0;
					const bw = b[1].wins || 0;
					if (bw !== aw) return bw - aw;
					return (b[1].bestAscension ?? -1) - (a[1].bestAscension ?? -1);
				});

			if (!entries.length) {
				return `<div class="yyjl-comp-empty">尚无武将远征记录，完成任意远征后即可点亮星标与阶梯赏金。</div>`;
			}

			const rowsHtml = entries
				.map(([charId, rec]) => {
					const name = getCharPlainName(lib, charId);
					const tier = getCharacterMasteryTier(rec);
					const bestAsc = tier > 0 ? Math.max(0, Number(rec.bestAscension) || 0) : -1;
					const claimedSet = new Set(Array.isArray(rec.claimedTiers) ? rec.claimedTiers : []);
					const pills = CHARACTER_BOUNTY_TIERS.map(t => {
						const done = bestAsc >= t.minAsc || claimedSet.has(t.id);
						const label = t.id === 'clear' ? '首通' : `A${t.minAsc}`;
						const tip = gachaMode ? `+${t.pulls * SINGLE_PULL_COST} 钻` : t.label;
						return `<span class="yyjl-comp-tier-pill${done ? ' is-done' : ''}" title="${escapeHtml(tip)}">${label}</span>`;
					}).join('');
					return `
						<article class="yyjl-comp-card${tier > 0 ? ' is-unlocked' : ''}">
							<div class="yyjl-comp-card-top">
								<h3 class="yyjl-comp-card-title">${escapeHtml(name)}</h3>
								<span class="yyjl-comp-done-tag">${tier > 0 ? `最高 A${bestAsc}` : '未通关'}</span>
							</div>
							<div class="yyjl-comp-card-foot">出战 ${rec.runs || 0} 场 · 通关 ${rec.wins || 0} 次</div>
							<div class="yyjl-comp-tier-row">${pills}</div>
						</article>
					`;
				})
				.join('');

			return `
				<div class="yyjl-comp-toolbar">
					<span class="yyjl-comp-summary-num">已有记录 ${entries.length} 将 · 已通关 ${entries.filter(([, r]) => (r.wins || 0) > 0).length} 将</span>
				</div>
				<div class="yyjl-comp-grid yyjl-comp-grid--3">${rowsHtml}</div>
			`;
		}

		// glossary 入口引导
		return `
			<div class="yyjl-comp-empty">
				<p style="margin:0 0 14px;">需要查阅永夜战技、永夜战法、附魔卡牌、战备道具、敌方词条或核心规则机制？</p>
				<button type="button" class="yyjl-comp-claim-all-btn" data-act="open-glossary-dict">打开永夜名词词典</button>
			</div>
		`;
	};

	const render = () => {
		const meta = loadMetaProfile(lib, gachaMode);
		const summary = computeCompendiumSummary(meta);
		const claimable = getClaimableAchievementStats(meta);

		const navHtml = COMPENDIUM_TABS.map(tab => {
			const hasBadge = tab.id === 'achievements' && gachaMode && claimable.count > 0;
			return `
				<button type="button" class="yyjl-comp-nav-btn${activeTab === tab.id ? ' is-active' : ''}" data-comp-tab="${tab.id}">
					<span>${escapeHtml(tab.label)}</span>
					${hasBadge ? `<span class="yyjl-comp-nav-dot" aria-label="可领奖励">${claimable.count}</span>` : ''}
				</button>
			`;
		}).join('');

		modal.innerHTML = `
			<header class="yyjl-modal-header">
				<div class="yyjl-modal-header-left">
					<div class="yyjl-modal-title-row">
						<h2 class="yyjl-modal-title">永夜图鉴与成就墙</h2>
						<span class="yyjl-modal-title-sub">· 综合完成度 ${summary.percent}%</span>
					</div>
				</div>
				<button type="button" class="yyjl-modal-close" data-act="close">
					<span>关闭</span>
					${CLOSE_SVG}
				</button>
			</header>
			<div class="yyjl-comp-shell">
				<nav class="yyjl-comp-sidebar" aria-label="图鉴分类">
					${navHtml}
				</nav>
				<div class="yyjl-comp-main">
					${renderContent(meta, summary)}
				</div>
			</div>
		`;

		modal.querySelector('[data-act="close"]')?.addEventListener('click', close);
		modal.querySelectorAll('[data-comp-tab]').forEach(btn => {
			btn.addEventListener('click', () => {
				const next = btn.dataset.compTab;
				if (next && next !== activeTab) {
					activeTab = next;
					render();
				}
			});
		});
		modal.querySelectorAll('[data-ach-cat]').forEach(btn => {
			btn.addEventListener('click', () => {
				achCat = btn.dataset.achCat || 'all';
				render();
			});
		});
		modal.querySelectorAll('[data-claim-ach]').forEach(btn => {
			btn.addEventListener('click', () => {
				const res = claimAchievementReward(lib, game, btn.dataset.claimAch, gachaMode);
				if (res.ok) {
					onDiamondsChanged?.(res.balance);
					render();
				}
			});
		});
		modal.querySelector('[data-act="claim-all"]')?.addEventListener('click', () => {
			const res = claimAllAchievementRewards(lib, game, gachaMode);
			if (res.ok) {
				onDiamondsChanged?.(res.balance);
				render();
			}
		});
		modal.querySelector('[data-act="open-glossary-dict"]')?.addEventListener('click', () => {
			openGlossaryModal({ lib, ownedRelics });
		});
	};

	render();
	backdrop.appendChild(modal);
	document.body.appendChild(backdrop);
	return backdrop;
}
