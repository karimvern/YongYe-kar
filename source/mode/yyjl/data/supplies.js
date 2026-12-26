/**
 * 《永夜将临》v2 随身战备道具（类似杀戮尖塔药水）
 * 玩家最多携带 3 件（遗物或事件可扩充至 5 件），战斗内己方出牌阶段随时点击消耗发动
 */

import { purgeShadowCards } from './curses.js';

export const YYJL_SUPPLIES = {
	supply_heal_dew: {
		id: 'supply_heal_dew',
		name: '星露回春丹',
		icon: '💊',
		rarity: 'common',
		price: 45,
		color: '#69f0ae',
		desc: '立即回复 1 点体力，并摸 1 张牌。',
	},
	supply_iron_aegis: {
		id: 'supply_iron_aegis',
		name: '星铁壁垒符',
		icon: '🛡️',
		rarity: 'common',
		price: 40,
		color: '#60a5fa',
		desc: '立即获得 2 点护甲。',
	},
	supply_tactic_scroll: {
		id: 'supply_tactic_scroll',
		name: '天机锦囊卷',
		icon: '📜',
		rarity: 'uncommon',
		price: 65,
		color: '#a78bfa',
		desc: '立即获得 1 张【无中生有】与 1 张【过河拆桥】。',
	},
	supply_crossbow_box: {
		id: 'supply_crossbow_box',
		name: '连弩破阵匣',
		icon: '⚔️',
		rarity: 'uncommon',
		price: 65,
		color: '#ff8787',
		desc: '本回合出【杀】次数上限 +1，并获得 1 张【杀】。',
	},
	supply_meteor_flame: {
		id: 'supply_meteor_flame',
		name: '星陨烈焰符',
		icon: '🔥',
		rarity: 'uncommon',
		price: 70,
		color: '#fb923c',
		desc: '对所有存活敌人各造成 1 点火焰伤害。',
	},
	supply_thunder_seal: {
		id: 'supply_thunder_seal',
		name: '锁魂雷击符',
		icon: '⚡',
		rarity: 'rare',
		price: 85,
		color: '#ffd166',
		desc: '对当前体力与护甲之和最高的一名存活敌人造成 2 点雷电伤害。',
	},
	supply_purify_light: {
		id: 'supply_purify_light',
		name: '净夜清光符',
		icon: '✨',
		rarity: 'common',
		price: 45,
		color: '#93c5fd',
		desc: '立即销毁手牌中所有【蚀影】，每销毁 1 张摸 1 张牌并获 1 点护甲（若无【蚀影】则改为摸 1 张牌）。',
	},
	supply_break_wedge: {
		id: 'supply_break_wedge',
		name: '破阵雷楔',
		icon: '🔱',
		rarity: 'uncommon',
		price: 65,
		color: '#fbbf24',
		desc: '立即清空所有存活敌人的当前蓄能并触发【破防】，同时对其各造成 1 点雷电伤害。',
	},
};

export const YYJL_SUPPLY_LIST = Object.values(YYJL_SUPPLIES);

export function rollRandomSupply(allowedRarities = ['common', 'uncommon', 'rare']) {
	const pool = YYJL_SUPPLY_LIST.filter(s => allowedRarities.includes(s.rarity));
	const src = pool.length ? pool : YYJL_SUPPLY_LIST;
	return src[Math.floor(Math.random() * src.length)];
}

/**
 * 在战斗内执行指定战备道具的效果（应在无名杀事件协程内调用）
 */
export async function executeSupplyEffect(supplyId, player, { game, ui, _status }) {
	const def = YYJL_SUPPLIES[supplyId];
	if (!def || !player || !player.isAlive()) return false;

	game.log(player, '消耗了战备道具', `#y【${def.icon} ${def.name}】`);

	switch (supplyId) {
		case 'supply_heal_dew':
			if (player.isDamaged()) {
				await player.recover(1);
			}
			await player.draw(1);
			return true;

		case 'supply_iron_aegis':
			await player.changeHujia(2);
			return true;

		case 'supply_tactic_scroll': {
			const c1 = game.createCard2('wuzhong', 'heart', 7);
			const c2 = game.createCard2('guohe', 'spade', 3);
			await player.gain([c1, c2], 'gain2');
			return true;
		}

		case 'supply_crossbow_box': {
			player.addTempSkill('yyjl_temp_extra_sha');
			player.storage.yyjl_temp_extra_sha = (player.storage.yyjl_temp_extra_sha || 0) + 1;
			const sha = game.createCard2('sha', 'spade', 7);
			await player.gain(sha, 'gain2');
			return true;
		}

		case 'supply_meteor_flame': {
			const enemies = (game.players || []).filter(p => p !== player && p.side !== player.side && p.isAlive());
			for (const e of enemies) {
				if (e.isAlive()) {
					await e.damage(1, 'fire', player);
				}
			}
			return true;
		}

		case 'supply_thunder_seal': {
			const enemies = (game.players || []).filter(p => p !== player && p.side !== player.side && p.isAlive());
			if (enemies.length) {
				enemies.sort((a, b) => b.hp + (b.hujia || 0) - (a.hp + (a.hujia || 0)));
				await enemies[0].damage(2, 'thunder', player);
			}
			return true;
		}

		case 'supply_purify_light': {
			const purged = await purgeShadowCards(player, 99, { game, ui });
			if (purged > 0) {
				await player.draw(purged);
				await player.changeHujia(purged);
				if (typeof _status?.yyjlOnShadowPurged === 'function') {
					await _status.yyjlOnShadowPurged(player, purged);
				}
			} else {
				await player.draw(1);
			}
			return true;
		}

		case 'supply_break_wedge': {
			const enemies = (game.players || []).filter(p => p !== player && p.side !== player.side && p.isAlive());
			for (const e of enemies) {
				if (!e.isAlive()) continue;
				if (typeof _status?.yyjlTriggerEnemyBreak === 'function') {
					await _status.yyjlTriggerEnemyBreak(e, player, '破阵雷楔');
				} else {
					e.yyjlCharge = 0;
					e.yyjlBrokenThisTurn = true;
					e.yyjlBrokenNextDraw = true;
					const curPhase = _status.event?.getParent?.('phase', true, true);
					e.yyjlBrokenOwnPhase =
						curPhase && curPhase.name === 'phase' && curPhase.player === e ? curPhase : null;
				}
				if (e.isAlive()) {
					await e.damage(1, 'thunder', player);
				}
			}
			return true;
		}

		default:
			return false;
	}
}
