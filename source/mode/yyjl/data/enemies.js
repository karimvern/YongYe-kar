/**
 * 《永夜将临》v2 三幕敌人编组、纯无名杀风格精英词条与正常血量尺度 Boss 配置
 * 移除明牌意图与高倍率血量膨胀，全部回归无名杀 3~8 血平衡数值
 */

export const YYJL_ACTS = {
	1: {
		act: 1,
		name: '第一幕 · 残昼回廊',
		subtitle: '昼夜交替的古代废墟',
		themeColor: '#69c0ff',
		bossId: 'yyjl_boss_frostwarden',
	},
	2: {
		act: 2,
		name: '第二幕 · 星穹裂隙',
		subtitle: '星轨崩裂的异象回廊',
		themeColor: '#b37feb',
		bossId: 'yyjl_boss_stararbiter',
	},
	3: {
		act: 3,
		name: '第三幕 · 永夜王座',
		subtitle: '长夜终焉的至暗之巅',
		themeColor: '#ff85c0',
		bossId: 'yyjl_boss_changyeyue',
	},
};

/**
 * 纯无名杀风格的精英/Boss 机制词条（无尖塔状态标记）
 */
export const YYJL_ENEMY_AFFIXES = {
	armored: {
		id: 'armored',
		name: '重甲',
		icon: '🛡️',
		desc: '回合开始时，若护甲少于 3 点，获得 1 点护甲。',
	},
	thorns: {
		id: 'thorns',
		name: '棘甲',
		icon: '🌵',
		desc: '受到【杀】造成的伤害后，令来源弃置 1 张牌（无牌则失去 1 点体力）。',
	},
	swift: {
		id: 'swift',
		name: '迅捷',
		icon: '🪶',
		desc: '摸牌阶段额外摸 1 张牌。',
	},
	fierce: {
		id: 'fierce',
		name: '骁勇',
		icon: '⚔️',
		desc: '出牌阶段使用【杀】的次数上限 +1。',
	},
};

/**
 * 三幕手工机制 Boss 定义（贴合无名杀 Boss 模式正常血量尺度）
 */
export const YYJL_BOSSES = {
	yyjl_boss_frostwarden: {
		id: 'yyjl_boss_frostwarden',
		act: 1,
		name: '守夜人·霜骸',
		title: '第一幕首领',
		fallbackCharacters: ['xinx_xiao', 'xinx_jingliu', 'sp_caocao', 'caocao'],
		baseHp: 6,
		baseHujia: 2,
		affixes: ['armored'],
		extraSkills: ['yyjl_boss_skill_daynight'],
		minions: 0,
		desc: '昼/夜双姿态交替：奇数轮开始获得 1 点护甲；偶数轮首张【杀】不可闪避且伤害 +1。',
	},
	yyjl_boss_stararbiter: {
		id: 'yyjl_boss_stararbiter',
		act: 2,
		name: '星穹裁决官',
		title: '第二幕首领',
		fallbackCharacters: ['xinx_xingqiri', 'xinx_jingyuan', 'shen_simayi', 'simayi'],
		baseHp: 7,
		baseHujia: 2,
		affixes: ['swift'],
		extraSkills: ['yyjl_boss_skill_starshield'],
		minions: 1,
		minionName: '星械哨卫',
		desc: '携星械哨卫协同作战；哨卫存活时，裁决官受到的大于 1 的伤害 -1。',
	},
	yyjl_boss_changyeyue: {
		id: 'yyjl_boss_changyeyue',
		act: 3,
		name: '长夜月·永夜将临',
		title: '终幕首领 · 双阶段',
		fallbackCharacters: ['xinxnew_changyeyue', 'xinx_changyeyue', 'shen_lvbu', 'lvbu'],
		baseHp: 8,
		baseHujia: 2,
		affixes: ['fierce'],
		extraSkills: ['yyjl_boss_skill_eternalnight'],
		minions: 2,
		minionName: '永夜侍卫',
		twoPhase: true,
		phase2Hp: 6,
		desc: '双阶段终焉首领，携两名永夜侍卫出战：玩家单回合每使用第 5 张牌，长夜月获 1 点护甲并摸 1 张牌；首次濒死触发永夜觉醒进入二阶段！',
	},
};

function getNativeMaxHp(charId, lib, fallback = 4) {
	const info = lib?.character?.[charId];
	if (!info) return fallback;
	if (!Array.isArray(info) && typeof info.maxHp === 'number') {
		return Number.isFinite(info.maxHp) && info.maxHp > 0 ? info.maxHp : fallback;
	}
	const rawHp = Array.isArray(info) ? info[2] : info.maxHp ?? info[2] ?? info.hp;
	const parsed =
		typeof rawHp === 'string' && rawHp.includes('/')
			? Number(rawHp.split('/')[1])
			: Number(rawHp);
	return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function clamp(val, min, max) {
	return Math.max(min, Math.min(max, val));
}

/**
 * 依据幕数、层数、节点类型构建本场战斗的敌人阵容配置（无名杀原生血量尺度）
 */
export function buildEncounterConfig(runState, node, availableCharPool, lib = null) {
	const act = runState.act || 1;
	const floor = node.row + 1;
	const ascension = runState.ascension || 0;
	const pool = availableCharPool.length ? availableCharPool : ['caocao', 'liubei', 'sunquan', 'lvbu'];

	const bossHpBonus = ascension >= 4 ? (ascension >= 12 ? 2 : 1) : 0;
	const eliteHujiaBonus = ascension >= 2 ? 1 : 0;
	const extraStartDraw = ascension >= 7 ? 1 : 0;

	const pickChar = exclude => {
		const filtered = pool.filter(c => !exclude.includes(c));
		const src = filtered.length ? filtered : pool;
		return src[Math.floor(Math.random() * src.length)];
	};

	if (node.type === 'boss') {
		const boss = YYJL_BOSSES[YYJL_ACTS[act]?.bossId] || YYJL_BOSSES.yyjl_boss_frostwarden;
		const bossChar = boss.fallbackCharacters.find(c => pool.includes(c)) || pickChar([runState.character]);
		const enemies = [
			{
				charId: bossChar,
				displayName: boss.name,
				isBoss: true,
				bossId: boss.id,
				maxHp: boss.baseHp + bossHpBonus,
				hujia: boss.baseHujia + (ascension >= 8 ? 1 : 0),
				extraStartDraw,
				affixes: [...boss.affixes],
				extraSkills: [...boss.extraSkills],
				twoPhase: Boolean(boss.twoPhase),
				phase2Hp: boss.phase2Hp ? boss.phase2Hp + (ascension >= 12 ? 1 : 0) : 0,
			},
		];
		const used = [runState.character, bossChar];
		for (let i = 0; i < (boss.minions || 0); i++) {
			const minionChar = pickChar(used);
			used.push(minionChar);
			enemies.push({
				charId: minionChar,
				displayName: `${boss.minionName || '星械哨卫'} ${i + 1}`,
				isMinion: true,
				maxHp: 3 + (ascension >= 10 ? 1 : 0),
				hujia: 1,
				extraStartDraw: 0,
				affixes: ['armored'],
				extraSkills: [],
			});
		}
		return {
			title: `${boss.title} · ${boss.name}`,
			nodeType: 'boss',
			enemies,
		};
	}

	if (node.type === 'elite') {
		const count = act >= 3 || (act === 2 && Math.random() < 0.55) ? 2 : 1;
		const used = [runState.character];
		const affixKeys = Object.keys(YYJL_ENEMY_AFFIXES);
		const enemies = [];
		for (let i = 0; i < count; i++) {
			const charId = pickChar(used);
			used.push(charId);
			const aff1 = affixKeys[Math.floor(Math.random() * affixKeys.length)];
			const aff2 = affixKeys[(affixKeys.indexOf(aff1) + 1) % affixKeys.length];
			const maxHp =
				count === 1
					? act === 1
						? 5
						: 6
					: act === 2
					? 4
					: 5;
			enemies.push({
				charId,
				isElite: true,
				maxHp,
				hujia: (count === 1 ? 2 : 1) + eliteHujiaBonus,
				extraStartDraw,
				affixes: count === 1 && act >= 2 ? [aff1, aff2] : [aff1],
				extraSkills: [],
			});
		}
		return {
			title: `精英遭遇 · 第 ${floor} 层`,
			nodeType: 'elite',
			enemies,
		};
	}

	// 普通战斗：严格贴合无名杀原生血量
	const count =
		act === 1
			? floor >= 8 && Math.random() < 0.45
				? 2
				: 1
			: act === 2
			? Math.random() < 0.6
				? 2
				: 1
			: 2;
	const used = [runState.character];
	const affixKeys = Object.keys(YYJL_ENEMY_AFFIXES);
	const enemies = [];
	for (let i = 0; i < count; i++) {
		const charId = pickChar(used);
		used.push(charId);
		const nativeHp = getNativeMaxHp(charId, lib, 4);
		let maxHp;
		if (count === 1) {
			if (act === 1 && floor <= 6) {
				maxHp = clamp(nativeHp, 3, 4);
			} else if (act === 1) {
				maxHp = clamp(nativeHp + 1, 4, 5);
			} else {
				maxHp = clamp(nativeHp + 1, 5, 6);
			}
		} else {
			if (act === 1) {
				maxHp = 3;
			} else if (act === 2) {
				maxHp = clamp(nativeHp, 3, 4);
			} else {
				maxHp = clamp(nativeHp, 4, 5);
			}
		}
		const hujia = act === 2 && count === 1 ? 1 : act >= 3 && i === 0 ? 1 : 0;
		const affixes =
			act >= 3 && i === 0 ? [affixKeys[Math.floor(Math.random() * affixKeys.length)]] : [];
		enemies.push({
			charId,
			isElite: false,
			maxHp,
			hujia,
			extraStartDraw: 0,
			affixes,
			extraSkills: [],
		});
	}
	return {
		title: `永夜遭遇战 · 第 ${floor} 层`,
		nodeType: 'monster',
		enemies,
	};
}
