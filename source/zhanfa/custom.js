/**
 * 永夜战法 —— 用户自定义配置文件
 *
 * 你可以在此自由新增、修改或屏蔽任意「永夜战法」，无需修改核心代码。
 * 启动扩展时会自动调用 applyCustomYongyeZhanfa(yyZhanfa, { lib, game, ui, get, ai, _status })。
 *
 * 支持的常用接口（均挂在 lib.yyZhanfa）：
 * 1. yyZhanfa.add({ id, rarity, translate, info, family, tier, upgradeTo, card, skill })
 *    - id：会自动补全 yyzf_ 前缀（例如 'my_buff' -> 'yyzf_my_buff'）
 *    - rarity：'common' | 'rare' | 'epic' | 'legend'
 *    - skill：支持 inherit 复用模板：
 *      'yyzf_tpl_anyDamage' | 'yyzf_tpl_anyGain' | 'yyzf_tpl_phaseDraw' |
 *      'yyzf_tpl_anyDraw'   | 'yyzf_tpl_cardDamage' | 'yyzf_tpl_maxHandcard' |
 *      'yyzf_tpl_cardUsable'| 'yyzf_tpl_directDamage' | 'yyzf_tpl_extraEff'
 * 2. yyZhanfa.modify(id, patch) / yyZhanfa.set(id, patch)
 *    - 动态修改已有战法的名称、描述、稀有度、技能对象、升阶目标或图片
 * 3. yyZhanfa.remove(id) / yyZhanfa.ban(id) / yyZhanfa.unban(id)
 *    - 移除或临时屏蔽指定战法
 * 4. yyZhanfa.registerCustom(entries)
 *    - 批量应用配置数组（每项支持 action: 'add' | 'modify' | 'remove' | 'ban' | 'unban'）
 */

export const CUSTOM_YY_ZHANFA_ENTRIES = [
	/* ===== 示例 1：新增一条自定义两阶战法 =====
	{
		action: 'add',
		id: 'yyzf_custom_starblade',
		rarity: 'rare',
		translate: '星刃Ⅰ',
		info: '你每回合使用的第二张【杀】伤害+1',
		family: 'custom_starblade',
		tier: 1,
		upgradeTo: 'yyzf_custom_starblade2',
		card: { image: 'image/zhanfa/zf_dangtouyibang.png' },
		skill: {
			inherit: 'yyzf_tpl_cardDamage',
			filter(event, player) {
				return player.getHistory('useCard', evt => evt.card.name === 'sha').indexOf(event) === 1;
			},
		},
	},
	{
		action: 'add',
		id: 'yyzf_custom_starblade2',
		rarity: 'epic',
		translate: '星刃Ⅱ',
		info: '你每回合使用的第二张【杀】伤害+2',
		family: 'custom_starblade',
		tier: 2,
		card: { image: 'image/zhanfa/zf_dangtouyibang.png' },
		skill: {
			inherit: 'yyzf_custom_starblade',
			num: 2,
		},
	},
	*/

	/* ===== 示例 2：修改已有战法的稀有度或说明 =====
	{
		action: 'modify',
		id: 'yyzf_pinang',
		rarity: 'common',
		info: '手牌上限+2',
		skill: {
			inherit: 'yyzf_tpl_maxHandcard',
			modNum: 2,
		},
	},
	*/

	/* ===== 示例 3：临时屏蔽某条战法 =====
	{
		action: 'ban',
		id: 'yyzf_fenjin',
	},
	*/
];

/**
 * 扩展初始化时自动执行的用户自定义钩子
 * @param {import('./manager.js').YongyeZhanfaManager} yyZhanfa
 * @param {{ lib: any, game: any, ui?: any, get: any, ai?: any, _status: any }} ctx
 */
export function applyCustomYongyeZhanfa(yyZhanfa, ctx) {
	if (!yyZhanfa) return;
	if (Array.isArray(CUSTOM_YY_ZHANFA_ENTRIES) && CUSTOM_YY_ZHANFA_ENTRIES.length) {
		yyZhanfa.registerCustom(CUSTOM_YY_ZHANFA_ENTRIES);
	}
	// 你也可以在这里直接调用 yyZhanfa.add / yyZhanfa.modify / yyZhanfa.ban
	void ctx;
}
