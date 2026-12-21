/**
 * 《永夜将临》v2 无名杀原生肉鸽构筑池：
 * 1. 永夜原创战技（支持篝火 Lv1 -> Lv2 精炼升级）
 * 2. 精选无名杀经典技能池（运行时校验存在性并自动排除武将自带与已装配技能）
 * 3. 常驻强化词条（Boon，设合理上限防数值失控）
 * 4. 开局装备契约（每场战斗自动装备到装备区，同槽位替换）
 * 5. 战后 / 商店 / 事件 统一混合抽取器
 */

export const YYJL_CUSTOM_SKILLS = {
	yyjl_skill_blade_chain: {
		id: 'yyjl_skill_blade_chain',
		name: '追影连斩',
		icon: '⚔️',
		rarity: 'starter',
		path: 'blade',
		isPathCore: true,
		descLv1: '每回合限一次，你使用【杀】造成伤害后，摸 1 张牌。',
		descLv2: '出牌阶段出杀次数 +1；每回合限一次，你使用【杀】造成伤害后，摸 2 张牌。',
	},
	yyjl_skill_arcane_flow: {
		id: 'yyjl_skill_arcane_flow',
		name: '妙算连环',
		icon: '✨',
		rarity: 'starter',
		path: 'arcane',
		isPathCore: true,
		descLv1: '你每回合首次使用普通锦囊牌后，额外结算一次。',
		descLv2: '每回合前两次使用普通锦囊牌后，额外结算一次。',
	},
	yyjl_skill_bulwark_guard: {
		id: 'yyjl_skill_bulwark_guard',
		name: '星壁固守',
		icon: '🛡️',
		rarity: 'starter',
		path: 'bulwark',
		isPathCore: true,
		descLv1: '回合结束时，若你拥有护甲，摸 2 张牌。',
		descLv2: '回合结束时，若你拥有护甲则摸 2 张牌，否则获得 1 点护甲。',
	},
	yyjl_skill_eclipse_reap: {
		id: 'yyjl_skill_eclipse_reap',
		name: '夜幕收割',
		icon: '🌙',
		rarity: 'starter',
		path: 'eclipse',
		isPathCore: true,
		descLv1: '回合结束时，你令一名随机存活敌人弃置 2 张手牌。',
		descLv2: '回合结束时，你令一名随机存活敌人弃置 3 张牌（不足则改为失去 1 点体力）。',
	},
	yyjl_skill_blood_siphon: {
		id: 'yyjl_skill_blood_siphon',
		name: '残月汲魂',
		icon: '🩸',
		rarity: 'rare',
		path: 'eclipse',
		isPathCore: false,
		descLv1: '每场战斗限一次，当你击杀一名敌人时，回复 1 点体力并摸 2 张牌。',
		descLv2: '每当你击杀一名敌人时，回复 1 点体力并摸 2 张牌。',
	},
	yyjl_skill_first_strike: {
		id: 'yyjl_skill_first_strike',
		name: '破晓先手',
		icon: '🌅',
		rarity: 'uncommon',
		path: 'blade',
		isPathCore: false,
		descLv1: '每场战斗你的首个回合内，你造成的首次伤害 +1。',
		descLv2: '每场战斗你的首个回合内，你造成的首次伤害 +1，且本回合手牌上限 +2。',
	},
};

/**
 * 精选无名杀经典技能池（涵盖标准、神话再临、一将成名、界限突破；按稀有度分数组维护，调整稀有度只需将条目移动到对应数组，无需逐条改 rarity）
 */
export const YYJL_CLASSIC_SKILLS_BY_RARITY = {
	// 普通
	common: [
		// —— 标准 ——
		{ id: 'qicai', fallbackName: '奇才', fallbackDesc: '锁定技，你使用锦囊牌无距离限制。', path: 'arcane' },
		{ id: 'mashu', fallbackName: '马术', fallbackDesc: '锁定技，你计算与其他角色的距离 -1。', path: 'blade' },
		{ id: 'keji', fallbackName: '克己', fallbackDesc: '若你未于出牌阶段内使用或打出过【杀】，你可以跳过弃牌阶段。', path: 'bulwark' },
		{ id: 'wusheng', fallbackName: '武圣', fallbackDesc: '你可以将一张红色牌当【杀】使用或打出。', path: 'blade' },
		{ id: 'tiandu', fallbackName: '天妒', fallbackDesc: '当你的判定牌生效后，你可以获得之。', path: 'arcane' },
		{ id: 'jijiu', fallbackName: '急救', fallbackDesc: '你的回合外，你可以将一张红色牌当【桃】使用。', path: 'bulwark' },
		{ id: 'kongcheng', fallbackName: '空城', fallbackDesc: '锁定技，若你没有手牌，你不能成为【杀】或【决斗】的目标。', path: 'eclipse' },
		{ id: 'tieji', fallbackName: '铁骑', fallbackDesc: '当你使用【杀】指定目标后，可以进行判定令其难以闪避。', path: 'blade' },

		// —— 神话再临 ——
		{ id: 'lianhuan', fallbackName: '连环', fallbackDesc: '你可以将梅花手牌当【铁索连环】使用或重铸。', path: 'arcane' },
		{ id: 'huoshou', fallbackName: '祸首', fallbackDesc: '锁定技，【南蛮入侵】对你无效；你视为所有【南蛮入侵】的伤害来源。', path: 'bulwark' },
		{ id: 'juxiang', fallbackName: '巨象', fallbackDesc: '锁定技，【南蛮入侵】对你无效，且其他角色使用的【南蛮入侵】结算后你获得之。', path: 'bulwark' },
		{ id: 'lieren', fallbackName: '烈刃', fallbackDesc: '当你使用【杀】造成伤害后，可与目标拼点，赢则获得其一张牌。', path: 'blade' },
		{ id: 'tuntian', fallbackName: '屯田', fallbackDesc: '回合外失去牌后可判定，非红桃则置于武将牌上称为“田”，你计算距离 -X。', path: 'blade' },
		{ id: 'jiang', fallbackName: '激昂', fallbackDesc: '当你使用或成为【决斗】或红色【杀】的目标后，你可以摸一张牌。', path: 'blade' },
		{ id: 'guidao', fallbackName: '鬼道', fallbackDesc: '一名角色的判定牌生效前，你可以打出一张黑色牌替换之。', path: 'arcane' },
		{ id: 'jianchu', fallbackName: '鞬出', fallbackDesc: '使用【杀】指定目标后可弃置其一张牌，若为装备牌则此【杀】不可被【闪】响应。', path: 'blade' },
		{ id: 'duanliang', fallbackName: '断粮', fallbackDesc: '你可以将一张黑色基本牌或装备牌当【兵粮寸断】使用。', path: 'eclipse' },

		// —— 一将成名 ——
		{ id: 'gongji', fallbackName: '弓骑', fallbackDesc: '出牌阶段限一次，弃一张牌令本回合攻击范围无限；弃装备牌则弃置其他角色一张牌。', path: 'blade' },
		{ id: 'shenxing', fallbackName: '慎行', fallbackDesc: '出牌阶段，你可以弃置两张牌，然后摸一张牌。', path: 'arcane' },
		{ id: 'duodao', fallbackName: '夺刀', fallbackDesc: '当你受到【杀】造成的伤害后，可弃置一张牌并获得伤害来源的武器牌。', path: 'bulwark' },
		{ id: 'anjian', fallbackName: '暗箭', fallbackDesc: '锁定技，使用【杀】造成伤害时，若你不在目标攻击范围内，此【杀】伤害 +1。', path: 'blade' },
		{ id: 'jinjiu', fallbackName: '禁酒', fallbackDesc: '锁定技，你的【酒】均视为【杀】。', path: 'blade' },
		{ id: 'qianju', fallbackName: '千驹', fallbackDesc: '锁定技，若你已受伤，你计算与其他角色的距离 -X（X 为已损失体力值）。', path: 'blade' },
		{ id: 'shenduan', fallbackName: '慎断', fallbackDesc: '当你的黑色基本牌因弃置进入弃牌堆后，可将其当无距离限制的【兵粮寸断】使用。', path: 'eclipse' },
		{ id: 'xinjuece', fallbackName: '绝策', fallbackDesc: '结束阶段，你可以对一名没有手牌的角色造成 1 点伤害。', path: 'eclipse' },
		{ id: 'fulin', fallbackName: '腹鳞', fallbackDesc: '锁定技，你于回合内得到的牌不计入本回合手牌上限。', path: 'bulwark' },
		{ id: 'guizao', fallbackName: '瑰藻', fallbackDesc: '弃牌阶段结束时，若你本阶段弃置至少两张花色各异的牌，可回 1 血或摸 1 牌。', path: 'bulwark' },
		{ id: 'caishi', fallbackName: '才识', fallbackDesc: '摸牌阶段开始时，可选手牌上限 +1，或回复 1 点体力且本回合不对自己用牌。', path: 'bulwark' },
		{ id: 'wengua', fallbackName: '问卦', fallbackDesc: '出牌阶段限一次，可将一张牌置于牌堆顶或底，然后从另一端摸一张牌。', path: 'arcane' },
		{ id: 'tianbian', fallbackName: '天辩', fallbackDesc: '你拼点时可改用牌堆顶的牌拼点；亮出的红桃拼点牌点数视为 K。', path: 'arcane' },
		{ id: 'shizhi', fallbackName: '矢志', fallbackDesc: '锁定技，当你的体力值为 1 时，你的【闪】均视为【杀】。', path: 'blade' },

		// —— 界限突破 ——
		{ id: 'xunxun', fallbackName: '恂恂', fallbackDesc: '摸牌阶段，观看牌堆顶四张牌，将其中两张置于牌堆顶、其余置于牌堆底。', path: 'arcane' },
		{ id: 'dcyicong', fallbackName: '义从', fallbackDesc: '锁定技，你至其他角色距离 -1；若已损失体力不少于 2，其他角色至你距离 +1。', path: 'blade' },
		{ id: 'reqicai', fallbackName: '奇才', fallbackDesc: '锁定技，你使用锦囊牌无距离限制，防具与宝物牌不能被其他角色弃置。', path: 'arcane' },
		{ id: 'retongxin', fallbackName: '同心', fallbackDesc: '锁定技，你的攻击范围 +2。', path: 'blade' },
		{ id: 'cangzhuo', fallbackName: '藏拙', fallbackDesc: '弃牌阶段开始时，若本回合未使用过锦囊牌，你的锦囊牌不计入手牌上限。', path: 'arcane' },
		{ id: 'olhongyan', fallbackName: '红颜', fallbackDesc: '锁定技，黑桃视为红桃；若装备区有红桃牌，手牌上限基数视为体力上限。', path: 'bulwark' },
		{ id: 'olduanliang', fallbackName: '断粮', fallbackDesc: '黑色非锦囊牌可当【兵粮寸断】使用；本回合未造成伤害时无距离限制。', path: 'eclipse' },
		{ id: 'qingguo', fallbackName: '倾国', fallbackDesc: '你可以将一张黑色手牌当【闪】使用或打出。', path: 'bulwark' },
		{ id: 'zhuhai', fallbackName: '诛害', fallbackDesc: '其他角色结束阶段开始时，若其本回合造成过伤害，你可以对其使用一张【杀】。', path: 'blade' },
		{ id: 'reqianxun', fallbackName: '谦逊', fallbackDesc: '成为延时锦囊或他人普通锦囊唯一目标生效时，可将手牌扣置于武将牌上至回合末。', path: 'bulwark' },
		{ id: 'luanwu', fallbackName: '乱武', fallbackDesc: '限定技，出牌阶段令所有其他角色对最近目标出【杀】，否则失去 1 点体力。', path: 'eclipse' },
		{ id: 'xinshensu', fallbackName: '神速', fallbackDesc: '跳过指定阶段，视为对一名其他角色使用无距离限制的【杀】。', path: 'blade' },
	],
	// 罕见
	uncommon: [
		{ id: 'qixi', fallbackName: '奇袭', fallbackDesc: '你可以将一张黑色牌当【过河拆桥】使用。', path: 'eclipse' },
		{ id: 'xiaoji', fallbackName: '枭姬', fallbackDesc: '当你失去一张装备区内的牌后，你可以摸两张牌。', path: 'arcane' },
		{ id: 'zhuandui', fallbackName: '专对', fallbackDesc: '使用【杀】或成为【杀】目标后可拼点，赢则此【杀】不可闪避或对你无效。', path: 'blade' },
		{ id: 'tiaoxin', fallbackName: '挑衅', fallbackDesc: '出牌阶段限一次，令攻击范围含你的角色对你出【杀】，否则你弃置其一张牌。', path: 'eclipse' },
		{ id: 'olkanpo', fallbackName: '看破', fallbackDesc: '你可以将一张黑色牌当不可被响应的【无懈可击】使用。', path: 'bulwark' },
		{ id: 'qieting', fallbackName: '窃听', fallbackDesc: '其他角色回合结束时，若其未对他人使用牌，你可移取其一件装备或摸一张牌。', path: 'bulwark' },
		{ id: 'luoying', fallbackName: '落英', fallbackDesc: '当其他角色的梅花牌因弃置或判定进入弃牌堆后，你可以获得之。', path: 'arcane' },
		{ id: 'zongshi', fallbackName: '宗室', fallbackDesc: '锁定技，你的手牌上限 +X（X 为场上现存势力数）。', path: 'bulwark' },
		{ id: 'zhiyan', fallbackName: '直言', fallbackDesc: '结束阶段，你可令一名角色摸一张牌并展示，若为装备牌则其使用并回复 1 点体力。', path: 'bulwark' },
		
		{ id: 'wushuang', fallbackName: '无双', fallbackDesc: '锁定技，你的【杀】与【决斗】需要目标额外响应。', path: 'blade' },
		{ id: 'longdan', fallbackName: '龙胆', fallbackDesc: '你可以将【杀】当【闪】、【闪】当【杀】使用或打出。', path: 'bulwark' },
		{ id: 'guanxing', fallbackName: '观星', fallbackDesc: '准备阶段，你可以观看牌堆顶的牌并调整顺序或置底。', path: 'arcane' },
		{ id: 'ganglie', fallbackName: '刚烈', fallbackDesc: '当你受到伤害后，可以进行判定反制伤害来源。', path: 'eclipse' },
        { id: 'jiuchi', fallbackName: '酒池', fallbackDesc: '你可以将一张黑桃手牌当【酒】使用。', path: 'blade' },
		{ id: 'bazhen', fallbackName: '八阵', fallbackDesc: '锁定技，若你的防具栏内没有牌且未被废除，你视为装备着【八卦阵】。', path: 'bulwark' },
		{ id: 'huoji', fallbackName: '火计', fallbackDesc: '你可以将一张红色手牌当【火攻】使用。', path: 'arcane' },
		{ id: 'kanpo', fallbackName: '看破', fallbackDesc: '你可以将一张黑色手牌当【无懈可击】使用。', path: 'bulwark' },

	
		{ id: 'xinkuanggu', fallbackName: '狂骨', fallbackDesc: '当你对距离不大于 1 的角色造成 1 点伤害后，你可以回复 1 点体力或摸一张牌。', path: 'blade' },
		{ id: 'retianxiang', fallbackName: '天香', fallbackDesc: '受到伤害时可弃置一张红桃手牌防止之，并将伤害或失血转移给其他角色。', path: 'bulwark' },
		{ id: 'releiji', fallbackName: '雷击', fallbackDesc: '使用或打出【闪】时令他人判定：黑桃造成 2 点雷伤，梅花回 1 血并造成 1 点雷伤。', path: 'arcane' },
		{ id: 'qiangxix', fallbackName: '强袭', fallbackDesc: '出牌阶段限两次，失去 1 点体力或弃置武器牌，对一名其他角色造成 1 点伤害。', path: 'eclipse' },
		{ id: 'tianyi', fallbackName: '天义', fallbackDesc: '出牌阶段拼点赢则本回合【杀】无距离限制、次数 +1 且可多指定一个目标。', path: 'blade' },
		{ id: 'shuangxiong', fallbackName: '双雄', fallbackDesc: '摸牌阶段可改判定并获得之，本回合可将异色手牌当【决斗】使用。', path: 'blade' },
		{ id: 'luanji', fallbackName: '乱击', fallbackDesc: '出牌阶段，你可以将任意两张同花色手牌当【万箭齐发】使用。', path: 'arcane' },
		{ id: 'zaiqixx', fallbackName: '再起', fallbackDesc: '受伤时摸牌可改为亮出已损体力 +1 张牌，红桃回血并获得其余牌。', path: 'bulwark' },
		{ id: 'xingshang', fallbackName: '行殇', fallbackDesc: '当有角色死亡后，你可以获得该角色的所有牌。', path: 'eclipse' },
		{ id: 'fangzhu', fallbackName: '放逐', fallbackDesc: '受到伤害后，可令一名其他角色摸已损体力张牌并将其翻面。', path: 'eclipse' },
		{ id: 'gzyinghun', fallbackName: '英魂', fallbackDesc: '受伤时准备阶段可令一名其他角色摸 X 弃 1 或摸 1 弃 X。', path: 'eclipse' },
		{ id: 'wansha', fallbackName: '完杀', fallbackDesc: '锁定技，你的回合内，除你外不处于濒死状态的角色不能使用【桃】。', path: 'eclipse' },
		{ id: 'qiaobian', fallbackName: '巧变', fallbackDesc: '弃一张手牌跳过一个阶段：跳摸牌可偷两牌，跳出牌可移动场上一张牌。', path: 'eclipse' },
		{ id: 'guzheng', fallbackName: '固政', fallbackDesc: '其他角色弃牌阶段结束时，还其一张弃牌并获得其余弃置的牌。', path: 'arcane' },
		{ id: 'nzry_juzhan', fallbackName: '拒战', fallbackDesc: '转换技，阳：成【杀】目标各摸一牌防再指定；阴：使用【杀】获目标一张牌。', path: 'bulwark' },
		{ id: 'nzry_feijun', fallbackName: '飞军', fallbackDesc: '出牌阶段限一次，弃一牌令手牌多者交牌或装备多者弃置装备。', path: 'eclipse' },
		{ id: 'drlt_zhengu', fallbackName: '镇骨', fallbackDesc: '结束阶段令一名其他角色于你和其回合结束时将手牌调至与你相同（至多 5）。', path: 'eclipse' },
		{ id: 'xinfu_zuilun', fallbackName: '罪论', fallbackDesc: '结束阶段观牌堆顶三张牌，每满足一项条件便保留一张。', path: 'arcane' },
		{ id: 'xinfu_fuyin', fallbackName: '父荫', fallbackDesc: '锁定技，每回合首次成为手牌数不少于你的【杀】或【决斗】目标时令其无效。', path: 'bulwark' },
		{ id: 'drlt_qianjie', fallbackName: '谦节', fallbackDesc: '锁定技，免疫横置，且不能成为延时锦囊和拼点的目标。', path: 'bulwark' },
		{ id: 'dcwanglie', fallbackName: '往烈', fallbackDesc: '出牌阶段前两张牌无距离限制；可令一张牌不可响应并结束对他人用牌。', path: 'blade' },

		// —— 一将成名 ——
		{ id: 'xinenyuan', fallbackName: '恩怨', fallbackDesc: '当你受到 1 点伤害后，令伤害来源交给你一张手牌或失去 1 点体力。', path: 'eclipse' },
		{ id: 'fuhun', fallbackName: '父魂', fallbackDesc: '两张手牌当【杀】，出牌阶段造成伤害后本回合获得【武圣】和【咆哮】。', path: 'blade' },
		{ id: 'zhenlie', fallbackName: '贞烈', fallbackDesc: '成为【杀】或普通锦囊目标后，可失去 1 点体力令其无效并弃置使用者一张牌。', path: 'bulwark' },
		{ id: 'miji', fallbackName: '秘计', fallbackDesc: '结束阶段，若你已受伤，可以摸 X 张牌（X 为已损失体力值）。', path: 'arcane' },
		{ id: 'new_jiangchi', fallbackName: '将驰', fallbackDesc: '摸牌阶段结束可选摸 1 牌禁杀，或弃 1 牌本回合【杀】无距离且次数 +1。', path: 'blade' },
		{ id: 'rejingce', fallbackName: '精策', fallbackDesc: '回合内首次使用每种花色手牌上限 +1；出牌阶段结束时摸本阶段牌类数张牌。', path: 'arcane' },
		{ id: 'jueqing', fallbackName: '绝情', fallbackDesc: '锁定技，你即将造成的伤害均视为失去体力。', path: 'eclipse' },
		{ id: 'shangshi', fallbackName: '伤逝', fallbackDesc: '当你的手牌数小于已损失体力值时，可以将手牌补至已损失体力值。', path: 'arcane' },
		{ id: 'qice', fallbackName: '奇策', fallbackDesc: '出牌阶段限一次，你可以将所有手牌当任意一张普通锦囊牌使用。', path: 'arcane' },
		{ id: 'zhiyu', fallbackName: '智愚', fallbackDesc: '受到伤害后摸一张牌并展示手牌，若颜色全同则令伤害来源弃一张手牌。', path: 'bulwark' },
		{ id: 'xinwuyan', fallbackName: '无言', fallbackDesc: '锁定技，你使用锦囊牌造成伤害或受到锦囊牌伤害时，防止之。', path: 'bulwark' },
		{ id: 'olsanyao', fallbackName: '散谣', fallbackDesc: '出牌阶段可弃置一张牌，对体力值或手牌数最多的角色造成 1 点伤害。', path: 'eclipse' },
		{ id: 'rezhiman', fallbackName: '制蛮', fallbackDesc: '对其他角色造成伤害时，你可以防止之并获得其区域内一张牌。', path: 'eclipse' },
		{ id: 'xinpojun', fallbackName: '破军', fallbackDesc: '出牌阶段使用【杀】指定目标后，可扣置其至多体力值张牌直到回合结束。', path: 'blade' },
		{ id: 'xuanfeng', fallbackName: '旋风', fallbackDesc: '失去装备区牌或弃牌阶段弃至少两张手牌后，可弃置其他角色共计两张牌。', path: 'eclipse' },
		{ id: 'zhichi', fallbackName: '智迟', fallbackDesc: '锁定技，回合外受到伤害后，本回合所有【杀】和普通锦囊牌对你无效。', path: 'bulwark' },
		{ id: 'quanji', fallbackName: '权计', fallbackDesc: '每受 1 点伤害摸一牌并置“权”，你的手牌上限 +“权”数。', path: 'bulwark' },
		{ id: 'xiansi', fallbackName: '陷嗣', fallbackDesc: '准备阶段可将一至两名角色各一张牌置于武将牌上称为“逆”。', path: 'eclipse' },
		{ id: 'yuce', fallbackName: '御策', fallbackDesc: '受到伤害后展示一张手牌，伤害来源需弃置异类手牌否则你回复 1 点体力。', path: 'bulwark' },
		{ id: 'qiangzhi', fallbackName: '强识', fallbackDesc: '出牌阶段展示一名其他角色手牌，本阶段使用同类别牌时摸一张牌。', path: 'arcane' },
		{ id: 'longyin', fallbackName: '龙吟', fallbackDesc: '出牌阶段使用【杀】时弃一牌令其不计次数，红【杀】则摸一张牌。', path: 'blade' },
		{ id: 'lihuo', fallbackName: '疠火', fallbackDesc: '普通【杀】可改火【杀】（造成伤害失 1 血），火【杀】可多指定一个目标。', path: 'blade' },
		{ id: 'chunlao', fallbackName: '醇醪', fallbackDesc: '结束阶段可将【杀】置于武将牌上，濒死时移去一张视为使用【酒】。', path: 'bulwark' },
		{ id: 'xinxianzhen', fallbackName: '陷阵', fallbackDesc: '出牌阶段拼点赢则本回合无视其防具且对其用牌无次数和距离限制。', path: 'blade' },
		{ id: 'qingxi', fallbackName: '倾袭', fallbackDesc: '有武器【杀】造成伤害时，目标需弃攻击范围张牌拆你武器，否则伤害 +1。', path: 'blade' },
		{ id: 'huomo', fallbackName: '活墨', fallbackDesc: '将一张黑色非基本牌置于牌堆顶，视为使用一张本回合未用过的基本牌。', path: 'arcane' },
		{ id: 'zhanjue', fallbackName: '战绝', fallbackDesc: '出牌阶段可将所有手牌当【决斗】使用，结算后你与受伤角色各摸一张牌。', path: 'blade' },
		{ id: 'yaoming', fallbackName: '邀名', fallbackDesc: '每回合限一次，造成或受到伤害后可弃置多牌者手牌或令少牌者摸牌。', path: 'eclipse' },
		{ id: 'xinmieji', fallbackName: '灭计', fallbackDesc: '出牌阶段将黑色锦囊置顶，令目标弃一张锦囊牌或两张非锦囊牌。', path: 'eclipse' },
		{ id: 'zhongjian', fallbackName: '忠鉴', fallbackDesc: '展示手牌比对目标手牌，同色则摸牌或拆牌，同点数则本回合可用两次。', path: 'arcane' },
		{ id: 'fumian', fallbackName: '福绵', fallbackDesc: '准备阶段选多摸牌或红牌多指目标，与上回合不同则数值 +1。', path: 'arcane' },
		{ id: 'shouxi', fallbackName: '守玺', fallbackDesc: '成为【杀】目标后声明牌名，使用者不弃置该牌则此【杀】无效。', path: 'bulwark' },
		{ id: 'funan', fallbackName: '复难', fallbackDesc: '其他角色响应你使用的牌时，令其获得你用的牌而你获得其响应牌。', path: 'arcane' },
		{ id: 'rezhenjun', fallbackName: '镇军', fallbackDesc: '准备阶段可弃置一名角色手牌与体力之差张牌，按非装备数结算弃牌或摸牌。', path: 'eclipse' },

		// —— 界限突破 ——
		{ id: 'new_rewusheng', fallbackName: '武圣', fallbackDesc: '你可以将一张红色牌当【杀】使用或打出；你使用的方片【杀】无距离限制。', path: 'blade' },
		{ id: 'ollongdan', fallbackName: '龙胆', fallbackDesc: '你可以将【杀】【闪】互转、【酒】【桃】互转使用或打出。', path: 'bulwark' },
		{ id: 'refankui', fallbackName: '反馈', fallbackDesc: '每当你受到 1 点伤害后，你可以获得伤害来源的一张牌。', path: 'eclipse' },
		{ id: 'reguicai', fallbackName: '鬼才', fallbackDesc: '任意角色的判定牌生效前，你可以打出一张牌代替之。', path: 'arcane' },
		{ id: 'reganglie', fallbackName: '刚烈', fallbackDesc: '每受 1 点伤害后判定：红色对来源造成 1 点伤害，黑色弃置来源一张牌。', path: 'eclipse' },
		{ id: 'new_retuxi', fallbackName: '突袭', fallbackDesc: '摸牌阶段少摸任意张牌，改为获得等量其他角色的各一张手牌。', path: 'eclipse' },
		{ id: 'new_reluoyi', fallbackName: '裸衣', fallbackDesc: '放弃摸牌改为亮出顶三牌获基本/武器/决斗，【杀】与【决斗】伤害 +1。', path: 'blade' },
		{ id: 'rebiyue', fallbackName: '闭月', fallbackDesc: '结束阶段摸一张牌；若你没有手牌，改为摸两张牌。', path: 'bulwark' },
		{ id: 'reguanxing', fallbackName: '观星', fallbackDesc: '准备阶段观顶 3~5 牌并调整置顶或置底，全置底则结束阶段可再观星。', path: 'arcane' },
		{ id: 'reguose', fallbackName: '国色', fallbackDesc: '出牌限一次，方片当【乐不思蜀】或弃方片拆【乐不思蜀】，然后摸一张牌。', path: 'eclipse' },
		{ id: 'relianying', fallbackName: '连营', fallbackDesc: '失去最后手牌时，你可以令至多失去牌数名角色各摸一张牌。', path: 'arcane' },
		{ id: 'new_reqingnang', fallbackName: '青囊', fallbackDesc: '出牌阶段弃置手牌令一名角色回 1 血；弃红牌可继续，弃黑牌本回合终止。', path: 'bulwark' },
		{ id: 'refanjian', fallbackName: '反间', fallbackDesc: '出牌限一次，交手牌令目标弃置同花色所有牌或失去 1 点体力。', path: 'eclipse' },
		{ id: 'xinwangxi', fallbackName: '忘隙', fallbackDesc: '当你造成或受到 1 点伤害后，可以摸两张牌并交给对方一张牌。', path: 'arcane' },
		{ id: 'rehuomo', fallbackName: '活墨', fallbackDesc: '每种基本牌每回合限一次，将黑色非基本牌置顶视为使用之。', path: 'arcane' },
		{ id: 'rechengxiang', fallbackName: '称象', fallbackDesc: '受伤亮顶四牌获点数和不大于 13 的牌，恰好 13 点则复原武将牌。', path: 'bulwark' },
		{ id: 'olguzheng', fallbackName: '固政', fallbackDesc: '每阶段限一次，其他角色弃至少两张牌时还其一张并获得剩余牌。', path: 'arcane' },
		{ id: 'rejiqiao', fallbackName: '机巧', fallbackDesc: '出牌阶段开始时弃置任意张牌，亮牌堆顶牌并获得其中所有非装备牌。', path: 'arcane' },
		{ id: 'relinglong', fallbackName: '玲珑', fallbackDesc: '锁定技，空装备栏分别提供八卦阵、手牌上限 +2 与奇才，全空时牌不可响应。', path: 'arcane' },
		{ id: 'dcqiaomeng', fallbackName: '趫猛', fallbackDesc: '使用黑牌弃目标一牌：弃装备则获得之，弃锦囊则此牌不可被响应。', path: 'eclipse' },
		{ id: 'olqiangxi', fallbackName: '强袭', fallbackDesc: '出牌阶段限两次，弃武器或受 1 点无来源伤害，对一名其他角色造成 1 点伤害。', path: 'eclipse' },
		{ id: 'olninge', fallbackName: '狞恶', fallbackDesc: '锁定技，角色一回合第二次受伤且与你相关时，摸一牌并拆其装备或判定牌。', path: 'eclipse' },
		{ id: 'oljieming', fallbackName: '节命', fallbackDesc: '每受 1 点伤害后，可令一名角色将手牌摸至或弃至其体力上限（至多 5）。', path: 'bulwark' },
		{ id: 'decadexianzhen', fallbackName: '陷阵', fallbackDesc: '拼点赢无视防具、对其用牌无距离次数限制，且每种牌首伤 +1。', path: 'blade' },
		{ id: 'reweimu', fallbackName: '帷幕', fallbackDesc: '锁定技，不能成为黑锦囊目标；回合内受到伤害时防止之并摸两倍伤害张牌。', path: 'bulwark' },
		{ id: 'reshenxing', fallbackName: '慎行', fallbackDesc: '出牌阶段可弃置 0/1/2 张牌摸一张牌（按本阶段发动次数递增）。', path: 'arcane' },
		{ id: 'changbiao', fallbackName: '长标', fallbackDesc: '出牌限一次，任意手牌当无距离【杀】，造成伤害则阶段结束摸等量牌。', path: 'blade' },
		{ id: 'reenyuan', fallbackName: '恩怨', fallbackDesc: '每受 1 点伤害令来源失 1 血或交手牌（非红桃则你再摸一张牌）。', path: 'eclipse' },
		{ id: 'decadexuanfeng', fallbackName: '旋风', fallbackDesc: '弃牌至少两张或失装备后弃其他角色共计两张牌，回合内可造成 1 点伤害。', path: 'eclipse' },
		{ id: 'reqingxi', fallbackName: '倾袭', fallbackDesc: '【杀】或【决斗】令目标弃牌拆你武器，否则伤害 +1 且红判不可响应。', path: 'blade' },
		{ id: 'rejunxing', fallbackName: '峻刑', fallbackDesc: '出牌限一次，弃 X 张手牌令目标弃 X 牌失 1 血或翻面摸 X 牌。', path: 'eclipse' },
		{ id: 'reanjian', fallbackName: '暗箭', fallbackDesc: '锁定技，不在目标攻击范围时【杀】伤 +1、无视防具且濒死禁【桃】。', path: 'blade' },
		{ id: 'xinjiangchi', fallbackName: '将驰', fallbackDesc: '出牌开始选摸 1、摸 2 禁杀，或弃 1 令【杀】无距离限制且次数 +1。', path: 'blade' },
		{ id: 'olhuoji', fallbackName: '火计', fallbackDesc: '红色牌当增强版【火攻】使用（同色即造成 1 点火焰伤害）。', path: 'arcane' },
		{ id: 'ollianhuan', fallbackName: '连环', fallbackDesc: '梅花牌当【铁索连环】使用或重铸，且使用【铁索连环】可多指定一目标。', path: 'arcane' },
		{ id: 'olshuangxiong', fallbackName: '双雄', fallbackDesc: '摸牌结束弃一牌，异色牌当【决斗】；结束阶段获得本回合伤你的牌。', path: 'blade' },
		{ id: 'olluanji', fallbackName: '乱击', fallbackDesc: '同花色两手牌当【万箭齐发】使用，且可为此牌减少一个目标。', path: 'arcane' },
		{ id: 'rexingshang', fallbackName: '行殇', fallbackDesc: '其他角色死亡后，你可以回复 1 点体力或获得其所有牌。', path: 'eclipse' },
		{ id: 'refangzhu', fallbackName: '放逐', fallbackDesc: '受伤后令其他角色选：摸 X 牌翻面，或弃 X 牌并失去 1 点体力。', path: 'eclipse' },
		{ id: 'oltiaoxin', fallbackName: '挑衅', fallbackDesc: '令攻击范围含你的角色出【杀】，未伤你则拆其一牌且本阶段可再发动一次。', path: 'eclipse' },
		{ id: 'rejianchu', fallbackName: '鞬出', fallbackDesc: '【杀】指定目标弃其一牌，若非基本牌则不可闪避且本回合出【杀】次数 +1。', path: 'blade' },
		{ id: 'xinleiji', fallbackName: '雷击', fallbackDesc: '使用或打出【闪】判定：黑桃造 2 雷伤，梅花回 1 血并造 1 雷伤。', path: 'arcane' },
		{ id: 'xinguidao', fallbackName: '鬼道', fallbackDesc: '打出黑牌替换判定牌并获原判，若为黑桃 2-9 则摸一张牌。', path: 'arcane' },
		{ id: 'olyajiao', fallbackName: '涯角', fallbackDesc: '回合外用/打手牌后亮顶一牌，同类则给牌、异类则拆攻击范围含你者一牌。', path: 'bulwark' },
		{ id: 'new_yijue', fallbackName: '义绝', fallbackDesc: '弃一牌令敌展示手牌，黑色则封锁其手牌与非锁定技且红桃【杀】伤 +1。', path: 'blade' },
		{ id: 'regongao', fallbackName: '功獒', fallbackDesc: '锁定技，其他角色首次进入濒死状态时，你加 1 点体力上限并回复 1 点体力。', path: 'bulwark' },
		{ id: 'jianxiong', fallbackName: '奸雄', fallbackDesc: '当你受到伤害后，你可以获得造成此伤害的牌。', path: 'bulwark' },
		{ id: 'dcshibei', fallbackName: '矢北', fallbackDesc: '锁定技，每回合首次受伤回 1 血，第二次受伤失 1 血。', path: 'bulwark' },
		{ id: 'rejigong', fallbackName: '急攻', fallbackDesc: '出牌阶段开始摸至多三牌，若本回合造成伤害不少于摸牌数则回复 1 点体力。', path: 'blade' },
		{ id: 'xinjushou', fallbackName: '据守', fallbackDesc: '结束阶段翻面摸四牌弃一牌，若弃置装备牌则改为使用之。', path: 'bulwark' },
	],
	// 稀有
	rare: [
		{ id: 'chengxiang', fallbackName: '称象', fallbackDesc: '受到伤害后亮出牌堆顶四张牌，获得其中任意张点数之和不大于 13 的牌。', path: 'bulwark' },
		{ id: 'huituo', fallbackName: '恢拓', fallbackDesc: '受到伤害后可令一名角色判定：红色回 1 血，黑色摸伤害值张牌。', path: 'bulwark' },
		{ id: 'junxing', fallbackName: '峻刑', fallbackDesc: '出牌阶段弃置手牌，令目标弃置异类手牌否则翻面并摸等量牌。', path: 'eclipse' },
		// —— 标准 ——
		{ id: 'jizhi', fallbackName: '集智', fallbackDesc: '当你使用普通锦囊牌时，你可以摸一张牌。', path: 'arcane' },
		{ id: 'fankui', fallbackName: '反馈', fallbackDesc: '当你受到伤害后，你可以获得伤害来源的一张牌。', path: 'eclipse' },
		{ id: 'yingzi', fallbackName: '英姿', fallbackDesc: '摸牌阶段，你可以多摸一张牌。', path: 'arcane' },
		{ id: 'biyue', fallbackName: '闭月', fallbackDesc: '结束阶段，你可以摸一张牌。', path: 'bulwark' },
		{ id: 'zhiheng', fallbackName: '制衡', fallbackDesc: '出牌阶段限一次，你可以弃置任意张牌并摸等量的牌。', path: 'arcane' },
		{ id: 'yiji', fallbackName: '遗计', fallbackDesc: '当你受到 1 点伤害后，你可以观看牌堆顶两张牌并分配。', path: 'bulwark' },
		{ id: 'qianxi', fallbackName: '潜袭', fallbackDesc: '准备阶段摸一弃一，令一名距离为 1 的角色本回合不能使用或打出同色手牌。', path: 'eclipse' },


		{ id: 'weimu', fallbackName: '帷幕', fallbackDesc: '锁定技，你不能成为黑色锦囊牌的目标。', path: 'bulwark' },
		{ id: 'xiangle', fallbackName: '享乐', fallbackDesc: '锁定技，当你成为【杀】的目标后，使用者需弃置一张基本牌，否则此【杀】对你无效。', path: 'bulwark' },

		// —— 神话再临 ——
		{ id: 'xinliegong', fallbackName: '烈弓', fallbackDesc: '【杀】距离按点数计；目标手牌不大于你不可响应，体力不小于你伤害 +1。', path: 'blade' },
		{ id: 'gzbuqu', fallbackName: '不屈', fallbackDesc: '濒死时亮顶牌置“创”，只要所有“创”点数不同便不结算濒死。', path: 'bulwark' },
		{ id: 'oldniepan', fallbackName: '涅槃', fallbackDesc: '限定技，濒死时弃置区域所有牌并复原，摸三张牌并将体力回复至 3 点。', path: 'bulwark' },
		{ id: 'jieming', fallbackName: '节命', fallbackDesc: '每受 1 点伤害后，可令一名角色将手牌摸至其体力上限（至多 5 张）。', path: 'bulwark' },
		{ id: 'nzry_huaiju', fallbackName: '怀橘', fallbackDesc: '锁定技，开局获得 3 枚“橘”，受伤移 1 橘免伤，有“橘”时摸牌阶段多摸一牌。', path: 'bulwark' },
		{ id: 'nzry_chenglve', fallbackName: '成略', fallbackDesc: '转换技过牌，本回合使用与弃置牌花色相同的牌无距离和次数限制。', path: 'arcane' },
		{ id: 'nzry_shicai', fallbackName: '恃才', fallbackDesc: '每回合首次使用某类别牌后，可将其置于牌堆顶并摸一张牌。', path: 'arcane' },

		// —— 一将成名 ——
		{ id: 'jianying', fallbackName: '渐营', fallbackDesc: '出牌阶段使用与上一张同花色或同点数的牌时，你可以摸一张牌。', path: 'arcane' },
		{ id: 'shibei', fallbackName: '矢北', fallbackDesc: '锁定技，每回合首次受到伤害后回复 1 点体力，后续受伤则失去 1 点体力。', path: 'bulwark' },
		{ id: 'dangxian', fallbackName: '当先', fallbackDesc: '锁定技，回合开始时，你执行一个额外的出牌阶段。', path: 'blade' },
		{ id: 'olbenxi', fallbackName: '奔袭', fallbackDesc: '回合内用牌距离 -1，全员距离不大于 1 时单目标【杀】或锦囊可选两项增幅。', path: 'blade' },
		{ id: 'xinfencheng', fallbackName: '焚城', fallbackDesc: '限定技，令所有其他角色依次弃置递增张牌，否则受到 2 点火焰伤害。', path: 'eclipse' },
		{ id: 'taoluan', fallbackName: '滔乱', fallbackDesc: '将一张牌当任意未用过的基本或普通锦囊牌使用，令一名角色交异类牌否则失血。', path: 'arcane' },
		// —— 界限突破 ——
		{ id: 'new_rejianxiong', fallbackName: '奸雄', fallbackDesc: '当你受到伤害后，你可以获得对你造成伤害的牌并摸一张牌。', path: 'bulwark' },
		{ id: 'new_reyiji', fallbackName: '遗计', fallbackDesc: '当你受到 1 点伤害后，你可以摸两张牌并可分配至多两张手牌。', path: 'bulwark' },
		{ id: 'oltishen', fallbackName: '替身', fallbackDesc: '限定技，准备阶段将体力回复至上限并摸等量张牌。', path: 'bulwark' },
		{ id: 'retieji', fallbackName: '铁骑', fallbackDesc: '使用【杀】封锁目标非锁定技并判定，不交同花色牌则不可闪避且伤害 +1。', path: 'blade' },
		{ id: 'reyingzi', fallbackName: '英姿', fallbackDesc: '锁定技，摸牌阶段多摸一张牌；你的手牌上限视为体力上限。', path: 'arcane' },
		{ id: 'rebotu', fallbackName: '博图', fallbackDesc: '回合结束时，若本回合置入弃牌堆的牌含四种花色，你获得一个额外回合。', path: 'arcane' },
		{ id: 'zhaxiang', fallbackName: '诈降', fallbackDesc: '锁定技，每失 1 血摸三牌；出牌阶段出【杀】次数 +1 且红【杀】无距离不可闪。', path: 'blade' },
		{ id: 'rejizhi', fallbackName: '集智', fallbackDesc: '使用锦囊牌摸一张牌，若为基本牌可弃置令本回合手牌上限 +1。', path: 'arcane' },
		{ id: 'rezhiheng', fallbackName: '制衡', fallbackDesc: '出牌阶段限一次，弃置任意张牌摸等量牌，若弃置所有手牌则多摸一张。', path: 'arcane' },
		{ id: 'reluoshen', fallbackName: '洛神', fallbackDesc: '准备阶段连续判定黑色牌并获得之，所得牌不计入本回合手牌上限。', path: 'arcane' },
		{ id: 'decadepojun', fallbackName: '破军', fallbackDesc: '使用【杀】扣置目标至多体力张牌，含装备则弃之，含锦囊则摸一张牌。', path: 'blade' },
		{ id: 'dcjianying', fallbackName: '渐营', fallbackDesc: '当你使用与上一张同花色或同点数的牌时，你可以摸一张牌。', path: 'arcane' },
		{ id: 'decadejingce', fallbackName: '精策', fallbackDesc: '结束阶段用牌数不少于体力值可获额外摸牌或出牌阶段，花色也达标则全获。', path: 'arcane' },
		{ id: 'olniepan', fallbackName: '涅槃', fallbackDesc: '限定技，濒死弃牌复原摸三牌回至 3 血，并获【八阵】【火计】【看破】之一。', path: 'bulwark' },
		{ id: 'buqu', fallbackName: '不屈', fallbackDesc: '锁定技，濒死置“创”，点数不重则回复至 1 血，手牌上限等于“创”数。', path: 'bulwark' },
		{ id: 'oljiuchi', fallbackName: '酒池', fallbackDesc: '黑桃手牌当【酒】使用，且你使用【酒】无次数限制。', path: 'blade' },
	],
};

export const YYJL_CLASSIC_SKILLS = (() => {
	const seen = new Set();
	const list = [];
	for (const [rarity, items] of Object.entries(YYJL_CLASSIC_SKILLS_BY_RARITY)) {
		for (const item of items) {
			if (!item?.id || seen.has(item.id)) continue;
			seen.add(item.id);
			list.push({ ...item, rarity });
		}
	}
	return list;
})();

export const YYJL_BOONS = {
	boon_base_hujia: {
		id: 'boon_base_hujia',
		name: '星铁战备',
		icon: '🛡️',
		rarity: 'common',
		path: 'bulwark',
		maxStacks: 2,
		desc: '每场战斗开局基础护甲永久 +1（最高可叠加 2 次）。',
	},
	boon_extra_sha: {
		id: 'boon_extra_sha',
		name: '疾锋之誓',
		icon: '⚔️',
		rarity: 'uncommon',
		path: 'blade',
		maxStacks: 1,
		desc: '出牌阶段使用【杀】的次数上限永久 +1。',
	},
	boon_extra_draw: {
		id: 'boon_extra_draw',
		name: '博识之眼',
		icon: '📖',
		rarity: 'rare',
		path: 'arcane',
		maxStacks: 2,
		desc: '每回合摸牌阶段额外摸 1 张牌（最高可叠加 2 次）。',
	},
	boon_hand_limit: {
		id: 'boon_hand_limit',
		name: '虚空行囊',
		icon: '🎒',
		rarity: 'common',
		path: 'bulwark',
		maxStacks: 1,
		desc: '手牌上限永久 +2。',
	},
	boon_start_draw: {
		id: 'boon_start_draw',
		name: '先声夺人',
		icon: '🃏',
		rarity: 'common',
		path: 'arcane',
		maxStacks: 2,
		desc: '每场战斗开始时，额外摸 1 张起始手牌（最高可叠加 2 次）。',
	},
	boon_post_heal: {
		id: 'boon_post_heal',
		name: '星泉余韵',
		icon: '💧',
		rarity: 'uncommon',
		path: 'bulwark',
		maxStacks: 1,
		desc: '每场战斗胜利后，额外回复 1 点体力。',
	},
	boon_first_dmg: {
		id: 'boon_first_dmg',
		name: '破军锋芒',
		icon: '💥',
		rarity: 'rare',
		path: 'blade',
		maxStacks: 1,
		desc: '每场战斗你首次造成的伤害 +1。',
	},
};

export const YYJL_START_EQUIPS = {
	equip_chitu: {
		id: 'equip_chitu',
		cardName: 'chitu',
		slot: 'equip4',
		slotLabel: '进攻坐骑',
		name: '赤兔契约',
		icon: '🐎',
		rarity: 'common',
		path: 'blade',
		desc: '每场战斗开始时自动装备【赤兔】（进攻距离 -1）。',
	},
	equip_dilu: {
		id: 'equip_dilu',
		cardName: 'dilu',
		slot: 'equip3',
		slotLabel: '防御坐骑',
		name: '的卢契约',
		icon: '🐴',
		rarity: 'common',
		path: 'bulwark',
		desc: '每场战斗开始时自动装备【的卢】（防御距离 +1）。',
	},
	equip_qinggang: {
		id: 'equip_qinggang',
		cardName: 'qinggang',
		slot: 'equip1',
		slotLabel: '武器',
		name: '青釭剑契约',
		icon: '🗡️',
		rarity: 'uncommon',
		path: 'blade',
		desc: '每场战斗开始时自动装备【青釭剑】（无视目标防具）。',
	},
	equip_hanbing: {
		id: 'equip_hanbing',
		cardName: 'hanbing',
		slot: 'equip1',
		slotLabel: '武器',
		name: '寒冰剑契约',
		icon: '❄️',
		rarity: 'uncommon',
		path: 'eclipse',
		desc: '每场战斗开始时自动装备【寒冰剑】（【杀】命中可改为弃置目标两张牌）。',
	},
	equip_bagua: {
		id: 'equip_bagua',
		cardName: 'bagua',
		slot: 'equip2',
		slotLabel: '防具',
		name: '八卦阵契约',
		icon: '☯️',
		rarity: 'uncommon',
		path: 'arcane',
		desc: '每场战斗开始时自动装备【八卦阵】（需出【闪】时可判定）。',
	},
	equip_renwang: {
		id: 'equip_renwang',
		cardName: 'renwang',
		slot: 'equip2',
		slotLabel: '防具',
		name: '仁王盾契约',
		icon: '🛡️',
		rarity: 'uncommon',
		path: 'bulwark',
		desc: '每场战斗开始时自动装备【仁王盾】（黑色【杀】对你无效）。',
	},
	equip_baiyin: {
		id: 'equip_baiyin',
		cardName: 'baiyin',
		slot: 'equip2',
		slotLabel: '防具',
		name: '白银狮子契约',
		icon: '🦁',
		rarity: 'rare',
		path: 'bulwark',
		desc: '每场战斗开始时自动装备【白银狮子】（单次受伤至多为 1，失去时回 1 血）。',
	},
};

export const BOON_RARITY_META = {
	starter: { label: '命途核心', color: '#67e8f9' },
	common: { label: '普通', color: '#cbd5e1' },
	uncommon: { label: '罕见', color: '#60a5fa' },
	rare: { label: '稀有', color: '#ffd166' },
};

/**
 * 读取武将自身初始技能列表（兼容数组与对象两种 lib.character 格式）
 */
export function getCharacterNativeSkills(charId, lib) {
	const info = lib?.character?.[charId];
	if (!info) return [];
	if (Array.isArray(info)) {
		return Array.isArray(info[3]) ? [...info[3]] : [];
	}
	return Array.isArray(info.skills) ? [...info.skills] : [];
}

/**
 * 获取任意技能（原创战技或无名杀经典技能）的展示名称与描述
 */
export function getSkillDisplayInfo(skillId, level = 1, lib = null) {
	const custom = YYJL_CUSTOM_SKILLS[skillId];
	if (custom) {
		const isLv2 = level >= 2;
		return {
			id: skillId,
			name: isLv2 ? `${custom.name} Lv2` : custom.name,
			baseName: custom.name,
			icon: custom.icon || '⚡',
			rarity: custom.rarity || 'uncommon',
			isCustom: true,
			level: isLv2 ? 2 : 1,
			canUpgrade: !isLv2,
			desc: isLv2 ? custom.descLv2 : custom.descLv1,
			nextDesc: !isLv2 ? custom.descLv2 : '',
		};
	}
	const classic = YYJL_CLASSIC_SKILLS.find(s => s.id === skillId);
	const rawName = lib?.translate?.[skillId] || classic?.fallbackName || skillId;
	const rawDesc =
		(lib?.translate?.[`${skillId}_info`] || classic?.fallbackDesc || '无名杀经典武将技能').replace(
			/<[^>]+>/g,
			''
		);
	return {
		id: skillId,
		name: rawName,
		baseName: rawName,
		icon: '📜',
		rarity: classic?.rarity || 'uncommon',
		isCustom: false,
		level: 1,
		canUpgrade: false,
		desc: rawDesc,
		nextDesc: '',
	};
}

/**
 * 将奖励/商店单条 offer 转换为统一渲染信息
 */
export function getRewardOfferDisplay(offer, lib = null) {
	if (!offer) return null;
	if (offer.kind === 'skill') {
		const info = getSkillDisplayInfo(offer.id, offer.level || 1, lib);
		const rar = BOON_RARITY_META[offer.rarity || info.rarity] || BOON_RARITY_META.uncommon;
		return {
			kind: 'skill',
			id: offer.id,
			name: info.name,
			icon: info.icon,
			rarity: offer.rarity || info.rarity,
			rarityLabel: rar.label,
			color: rar.color,
			tagLabel: info.isCustom ? '永夜战技' : '经典技能',
			desc: info.desc,
			subDesc: info.canUpgrade ? `篝火可精炼：${info.nextDesc}` : '',
		};
	}
	if (offer.kind === 'equip') {
		const eq = YYJL_START_EQUIPS[offer.id];
		if (!eq) return null;
		const rar = BOON_RARITY_META[eq.rarity] || BOON_RARITY_META.uncommon;
		return {
			kind: 'equip',
			id: eq.id,
			name: eq.name,
			icon: eq.icon,
			rarity: eq.rarity,
			rarityLabel: rar.label,
			color: rar.color,
			tagLabel: `开局${eq.slotLabel}`,
			desc: eq.desc,
			subDesc: '同装备槽位将替换为新契约。',
		};
	}
	const boon = YYJL_BOONS[offer.id];
	if (!boon) return null;
	const rar = BOON_RARITY_META[boon.rarity] || BOON_RARITY_META.common;
	return {
		kind: 'boon',
		id: boon.id,
		name: boon.name,
		icon: boon.icon,
		rarity: boon.rarity,
		rarityLabel: rar.label,
		color: rar.color,
		tagLabel: '常驻强化',
		desc: boon.desc,
		subDesc: '',
	};
}

/**
 * 汇总当前玩家尚可抽取的所有候选池
 */
function buildAvailableCandidates(runState, lib) {
	const nativeSkills = new Set(getCharacterNativeSkills(runState?.character, lib));
	const ownedSkills = new Set((runState?.skills || []).map(s => s.id));
	if (runState?.pathCoreSkill) ownedSkills.add(runState.pathCoreSkill);

	const skills = [];
	// 1. 原创非命途核心战技
	for (const sk of Object.values(YYJL_CUSTOM_SKILLS)) {
		if (sk.isPathCore) continue;
		if (ownedSkills.has(sk.id)) continue;
		skills.push({ kind: 'skill', id: sk.id, rarity: sk.rarity, path: sk.path, isCustomSkill: true });
	}
	// 2. 经典无名杀技能（有 lib 时校验 lib.skill 存在；离线单测无 lib 时全放行）
	for (const sk of YYJL_CLASSIC_SKILLS) {
		if (nativeSkills.has(sk.id) || ownedSkills.has(sk.id)) continue;
		if (lib?.skill && !lib.skill[sk.id]) continue;
		skills.push({ kind: 'skill', id: sk.id, rarity: sk.rarity, path: sk.path, isCustomSkill: false });
	}

	const boons = [];
	for (const b of Object.values(YYJL_BOONS)) {
		const cur = runState?.boons?.[b.id] || 0;
		if (cur >= (b.maxStacks || 1)) continue;
		boons.push({ kind: 'boon', id: b.id, rarity: b.rarity, path: b.path });
	}

	const equips = [];
	const ownedEquipCardNames = new Set(Object.values(runState?.startEquips || {}));
	for (const eq of Object.values(YYJL_START_EQUIPS)) {
		if (ownedEquipCardNames.has(eq.cardName)) continue;
		if (lib?.card && !lib.card[eq.cardName]) continue;
		equips.push({ kind: 'equip', id: eq.id, rarity: eq.rarity, path: eq.path });
	}

	return { skills, boons, equips };
}

function pickWeighted(candidates, favoredPath, tierPrefs = null) {
	if (!candidates.length) return null;
	let pool = candidates;
	if (tierPrefs && tierPrefs.length) {
		const filtered = candidates.filter(c => tierPrefs.includes(c.rarity));
		if (filtered.length) pool = filtered;
	}
	const weighted = [];
	for (const item of pool) {
		let w = item.path && item.path === favoredPath ? 3 : 1;
		for (let i = 0; i < w; i++) weighted.push(item);
	}
	return weighted[Math.floor(Math.random() * weighted.length)] || pool[0];
}

function rollTier(act = 1, isSpecial = false) {
	const r = Math.random();
	const rareRate = isSpecial ? 0.36 : 0.1 + act * 0.05;
	const uncommonRate = isSpecial ? 0.44 : 0.36 + act * 0.04;
	if (r < rareRate) return 'rare';
	if (r < rareRate + uncommonRate) return 'uncommon';
	return 'common';
}

/**
 * 战后 / 商店 混合 3 选 1 抽取器
 * 默认保底包含至少 1 个技能与 1 个常驻强化/开局装备，且绝不重复
 */
export function rollRewardBoons(runState, lib = null, count = 3, isSpecial = false) {
	const { skills, boons, equips } = buildAvailableCandidates(runState, lib);
	const favoredPath = runState?.pathId || 'blade';
	const act = runState?.act || 1;
	const usedKeys = new Set();
	const results = [];

	const takeFrom = (pool, preferredTier) => {
		const avail = pool.filter(c => !usedKeys.has(`${c.kind}:${c.id}`));
		if (!avail.length) return null;
		const tierFallback =
			preferredTier === 'rare'
				? ['rare', 'uncommon', 'common']
				: preferredTier === 'uncommon'
				? ['uncommon', 'rare', 'common']
				: ['common', 'uncommon', 'rare'];
		let picked = null;
		for (const tier of tierFallback) {
			picked = pickWeighted(avail, favoredPath, [tier]);
			if (picked) break;
		}
		if (!picked) picked = pickWeighted(avail, favoredPath);
		if (picked) {
			usedKeys.add(`${picked.kind}:${picked.id}`);
			results.push({ ...picked });
		}
		return picked;
	};

	const nonSkillPool = [...boons, ...equips];
	const allPool = [...skills, ...boons, ...equips];

	if (count >= 2) {
		// 第 1 位优先抽技能
		takeFrom(skills, rollTier(act, isSpecial)) || takeFrom(allPool, rollTier(act, isSpecial));
		// 第 2 位优先抽常驻强化或开局装备
		takeFrom(nonSkillPool, rollTier(act, isSpecial)) || takeFrom(allPool, rollTier(act, isSpecial));
	}

	while (results.length < count) {
		const picked = takeFrom(allPool, rollTier(act, isSpecial));
		if (!picked) break;
	}

	return results;
}

/**
 * 供事件定点抽取单个指定类型奖励（'skill' | 'boon' | 'equip' | 'any'）
 */
export function rollSingleOffer(runState, lib = null, kind = 'any', allowedRarities = ['common', 'uncommon', 'rare']) {
	const { skills, boons, equips } = buildAvailableCandidates(runState, lib);
	const favoredPath = runState?.pathId || 'blade';
	const pool =
		kind === 'skill'
			? skills
			: kind === 'boon'
			? boons
			: kind === 'equip'
			? equips
			: [...skills, ...boons, ...equips];
	const picked = pickWeighted(pool, favoredPath, allowedRarities);
	return picked ? { ...picked } : null;
}
