/**
 * 《永夜将临》v2 无名杀原生肉鸽构筑池：
 * 1. 永夜原创战技（初始即满级，无需精炼升级）
 * 2. 精选无名杀经典技能池（运行时校验存在性并自动排除武将自带与已装配技能）
 * 3. 永夜战法池展示与抽取器（对接扩展级 lib.yyZhanfa）
 * 4. 常驻强化词条与开局装备契约（保留供未知事件彩蛋与旧存档兼容）
 */

import { getZhanfaTags, getZhanfaTagBadges, computeZhanfaBonds } from './bonds.js';

export const YYJL_CUSTOM_SKILLS = {
	yyjl_skill_blade_chain: {
		id: 'yyjl_skill_blade_chain',
		name: '追影连斩',
		icon: '⚔️',
		rarity: 'starter',
		path: 'blade',
		isPathCore: true,
		desc: '出牌阶段出【杀】次数 +1',
	},
	yyjl_skill_arcane_flow: {
		id: 'yyjl_skill_arcane_flow',
		name: '妙算连环',
		icon: '✨',
		rarity: 'starter',
		path: 'arcane',
		isPathCore: true,
		desc: '你每回合首次使用普通锦囊牌后，获得一张基本牌。',
	},
	yyjl_skill_bulwark_guard: {
		id: 'yyjl_skill_bulwark_guard',
		name: '星壁固守',
		icon: '🛡️',
		rarity: 'starter',
		path: 'bulwark',
		isPathCore: true,
		desc: '回合结束时，若你拥有护甲则摸 1 张牌，否则获得 1 点护甲。',
	},
	yyjl_skill_eclipse_reap: {
		id: 'yyjl_skill_eclipse_reap',
		name: '夜幕收割',
		icon: '🌙',
		rarity: 'starter',
		path: 'eclipse',
		isPathCore: true,
		desc: '回合结束时，你令一名随机存活敌人弃置 2 张牌（不足则改为失去 1 点体力）。',
	},
	yyjl_skill_blood_siphon: {
		id: 'yyjl_skill_blood_siphon',
		name: '残月汲魂',
		icon: '🩸',
		rarity: 'rare',
		path: 'eclipse',
		isPathCore: false,
		desc: '每当你击杀一名敌人时，回复 1 点体力并摸 2 张牌。',
	},
	yyjl_skill_first_strike: {
		id: 'yyjl_skill_first_strike',
		name: '破晓先手',
		icon: '🌅',
		rarity: 'uncommon',
		path: 'blade',
		isPathCore: false,
		desc: '每场战斗你的首个回合内，你造成的首次伤害 +1，且本回合手牌上限 +2。',
	},
	yyjl_skill_shadow_forge: {
		id: 'yyjl_skill_shadow_forge',
		name: '炼影为刃',
		icon: '🌑',
		rarity: 'uncommon',
		path: 'eclipse',
		isPathCore: false,
		desc: '出牌阶段限两次，你可以销毁手牌中 1 张【蚀影】，摸 2 张牌并令本回合下张【杀】伤害 +1 且不可闪避。',
	},
	yyjl_skill_shadow_shield: {
		id: 'yyjl_skill_shadow_shield',
		name: '幽幕护体',
		icon: '🛡️',
		rarity: 'common',
		path: 'bulwark',
		isPathCore: false,
		desc: '回合结束时，手牌中每有 1 张【蚀影】，获得 1 点护甲（至多 3 点）并摸 1 张牌。',
	},
	yyjl_skill_break_pursuit: {
		id: 'yyjl_skill_break_pursuit',
		name: '乘隙追击',
		icon: '⚡',
		rarity: 'uncommon',
		path: 'blade',
		isPathCore: false,
		desc: '每当你对敌方触发【破防打断】时，本回合出【杀】次数上限 +1、摸 2 张牌，且下张【杀】伤害 +1。',
	},
	yyjl_skill_empty_zen: {
		id: 'yyjl_skill_empty_zen',
		name: '空明心法',
		icon: '🌀',
		rarity: 'uncommon',
		path: 'arcane',
		isPathCore: false,
		desc: '锁定技，每有 1 个空的或被废除的装备栏，你的手牌上限 +1；回合结束时若装备区无牌，摸 2 张牌并获得 1 点护甲。',
	},
	yyjl_skill_armor_slam: {
		id: 'yyjl_skill_armor_slam',
		name: '铁壁震爆',
		icon: '💥',
		rarity: 'rare',
		path: 'bulwark',
		isPathCore: false,
		desc: '出牌阶段限一次，若你拥有至少 1 点护甲，可消耗至多 3 点护甲，对一名存活敌方造成等量雷电伤害并令其蓄能 -1。',
	},
	yyjl_skill_eclipse_brand: {
		id: 'yyjl_skill_eclipse_brand',
		name: '蚀星印记',
		icon: '🔥',
		rarity: 'rare',
		path: 'eclipse',
		isPathCore: false,
		desc: '每回合限两次，当你对敌方使用普通锦囊牌后，对其造成 1 点火焰伤害并随机弃置其 1 张手牌。',
	},
};

/**
 * 精选无名杀经典技能池（涵盖标准、神话再临、一将成名、界限突破；按稀有度分数组维护，调整稀有度只需将条目移动到对应数组，无需逐条改 rarity）
 */
export const YYJL_CLASSIC_SKILLS_BY_RARITY = {
	// 普通
	common: [
		
		{ id: 'qicai', fallbackName: '奇才', fallbackDesc: '锁定技，你使用锦囊牌无距离限制。', path: 'arcane' },
		{ id: 'mashu', fallbackName: '马术', fallbackDesc: '锁定技，你计算与其他角色的距离 -1。', path: 'blade' },
		{ id: 'keji', fallbackName: '克己', fallbackDesc: '若你未于出牌阶段内使用或打出过【杀】，你可以跳过弃牌阶段。', path: 'bulwark' },
		{ id: 'tiandu', fallbackName: '天妒', fallbackDesc: '当你的判定牌生效后，你可以获得之。', path: 'arcane' },
		{ id: 'kongcheng', fallbackName: '空城', fallbackDesc: '锁定技，若你没有手牌，你不能成为【杀】或【决斗】的目标。', path: 'eclipse' },
		{ id: 'tieji', fallbackName: '铁骑', fallbackDesc: '当你使用【杀】指定目标后，可以进行判定令其难以闪避。', path: 'blade' },

		
		{ id: 'huoshou', fallbackName: '祸首', fallbackDesc: '锁定技，【南蛮入侵】对你无效；你视为所有【南蛮入侵】的伤害来源。', path: 'bulwark' },
		{ id: 'juxiang', fallbackName: '巨象', fallbackDesc: '锁定技，【南蛮入侵】对你无效，且其他角色使用的【南蛮入侵】结算后你获得之。', path: 'bulwark' },
		{ id: 'lieren', fallbackName: '烈刃', fallbackDesc: '当你使用【杀】造成伤害后，可与目标拼点，赢则获得其一张牌。', path: 'blade' },
		{ id: 'tuntian', fallbackName: '屯田', fallbackDesc: '回合外失去牌后可判定，非红桃则置于武将牌上称为“田”，你计算距离 -X。', path: 'blade' },
		{ id: 'jiang', fallbackName: '激昂', fallbackDesc: '当你使用或成为【决斗】或红色【杀】的目标后，你可以摸一张牌。', path: 'blade' },
		{ id: 'guidao', fallbackName: '鬼道', fallbackDesc: '一名角色的判定牌生效前，你可以打出一张黑色牌替换之。', path: 'arcane' },
		{ id: 'jianchu', fallbackName: '鞬出', fallbackDesc: '使用【杀】指定目标后可弃置其一张牌，若为装备牌则此【杀】不可被【闪】响应。', path: 'blade' },
		

		{ id: 'duodao', fallbackName: '夺刀', fallbackDesc: '当你受到【杀】造成的伤害后，可弃置一张牌并获得伤害来源的武器牌。', path: 'bulwark' },
		{ id: 'anjian', fallbackName: '暗箭', fallbackDesc: '锁定技，使用【杀】造成伤害时，若你不在目标攻击范围内，此【杀】伤害 +1。', path: 'blade' },
		{ id: 'jinjiu', fallbackName: '禁酒', fallbackDesc: '锁定技，你的【酒】均视为【杀】。', path: 'blade' },
		{ id: 'qianju', fallbackName: '千驹', fallbackDesc: '锁定技，若你已受伤，你计算与其他角色的距离 -X（X 为已损失体力值）。', path: 'blade' },
		{ id: 'shenduan', fallbackName: '慎断', fallbackDesc: '当你的黑色基本牌因弃置进入弃牌堆后，可将其当无距离限制的【兵粮寸断】使用。', path: 'eclipse' },
		{ id: 'xinjuece', fallbackName: '绝策', fallbackDesc: '结束阶段，你可以对一名没有手牌的角色造成 1 点伤害。', path: 'eclipse' },
		{ id: 'fulin', fallbackName: '腹鳞', fallbackDesc: '锁定技，你于回合内得到的牌不计入本回合手牌上限。', path: 'bulwark' },
		{ id: 'guizao', fallbackName: '瑰藻', fallbackDesc: '弃牌阶段结束时，若你本阶段弃置至少两张花色各异的牌，可回 1 血或摸 1 牌。', path: 'bulwark' },
		{ id: 'caishi', fallbackName: '才识', fallbackDesc: '摸牌阶段开始时，可选手牌上限 +1，或回复 1 点体力且本回合不对自己用牌。', path: 'bulwark' },
		{ id: 'tianbian', fallbackName: '天辩', fallbackDesc: '你拼点时可改用牌堆顶的牌拼点；亮出的红桃拼点牌点数视为 K。', path: 'arcane' },
		{ id: 'shizhi', fallbackName: '矢志', fallbackDesc: '锁定技，当你的体力值为 1 时，你的【闪】均视为【杀】。', path: 'blade' },

		{ id: 'xunxun', fallbackName: '恂恂', fallbackDesc: '摸牌阶段，观看牌堆顶四张牌，将其中两张置于牌堆顶、其余置于牌堆底。', path: 'arcane' },
		{ id: 'dcyicong', fallbackName: '义从', fallbackDesc: '锁定技，你至其他角色距离 -1；若已损失体力不少于 2，其他角色至你距离 +1。', path: 'blade' },
		{ id: 'reqicai', fallbackName: '奇才', fallbackDesc: '锁定技，你使用锦囊牌无距离限制，防具与宝物牌不能被其他角色弃置。', path: 'arcane' },
		{ id: 'retongxin', fallbackName: '同心', fallbackDesc: '锁定技，你的攻击范围 +2。', path: 'blade' },
		{ id: 'cangzhuo', fallbackName: '藏拙', fallbackDesc: '弃牌阶段开始时，若本回合未使用过锦囊牌，你的锦囊牌不计入手牌上限。', path: 'arcane' },
		{ id: 'olhongyan', fallbackName: '红颜', fallbackDesc: '锁定技，黑桃视为红桃；若装备区有红桃牌，手牌上限基数视为体力上限。', path: 'bulwark' },
		{ id: 'zhuhai', fallbackName: '诛害', fallbackDesc: '其他角色结束阶段开始时，若其本回合造成过伤害，你可以对其使用一张【杀】。', path: 'blade' },
		{ id: 'reqianxun', fallbackName: '谦逊', fallbackDesc: '成为延时锦囊或他人普通锦囊唯一目标生效时，可将手牌扣置于武将牌上至回合末。', path: 'bulwark' },
		{ id: 'xinshensu', fallbackName: '神速', fallbackDesc: '跳过指定阶段，视为对一名其他角色使用无距离限制的【杀】。', path: 'blade' },
	],
	// 罕见
	uncommon: [
		{ id: 'xiaoji', fallbackName: '枭姬', fallbackDesc: '当你失去一张装备区内的牌后，你可以摸两张牌。', path: 'arcane' },
		{ id: 'zhuandui', fallbackName: '专对', fallbackDesc: '使用【杀】或成为【杀】目标后可拼点，赢则此【杀】不可闪避或对你无效。', path: 'blade' },
		{ id: 'qieting', fallbackName: '窃听', fallbackDesc: '其他角色回合结束时，若其未对他人使用牌，你可移取其一件装备或摸一张牌。', path: 'bulwark' },
		{ id: 'luoying', fallbackName: '落英', fallbackDesc: '当其他角色的梅花牌因弃置或判定进入弃牌堆后，你可以获得之。', path: 'arcane' },
		{ id: 'zongshi', fallbackName: '宗室', fallbackDesc: '锁定技，你的手牌上限 +X（X 为场上现存势力数）。', path: 'bulwark' },
		{ id: 'zhiyan', fallbackName: '直言', fallbackDesc: '结束阶段，你可令一名角色摸一张牌并展示，若为装备牌则其使用并回复 1 点体力。', path: 'bulwark' },
		
		{ id: 'wushuang', fallbackName: '无双', fallbackDesc: '锁定技，你的【杀】与【决斗】需要目标额外响应。', path: 'blade' },
		{ id: 'guanxing', fallbackName: '观星', fallbackDesc: '准备阶段，你可以观看牌堆顶的牌并调整顺序或置底。', path: 'arcane' },
		{ id: 'ganglie', fallbackName: '刚烈', fallbackDesc: '当你受到伤害后，可以进行判定反制伤害来源。', path: 'eclipse' },
		{ id: 'bazhen', fallbackName: '八阵', fallbackDesc: '锁定技，若你的防具栏内没有牌且未被废除，你视为装备着【八卦阵】。', path: 'bulwark' },

	
		{ id: 'xinkuanggu', fallbackName: '狂骨', fallbackDesc: '当你对距离不大于 1 的角色造成 1 点伤害后，你可以回复 1 点体力或摸一张牌。', path: 'blade' },
		{ id: 'retianxiang', fallbackName: '天香', fallbackDesc: '受到伤害时可弃置一张红桃手牌防止之，并将伤害或失血转移给其他角色。', path: 'bulwark' },
		{ id: 'releiji', fallbackName: '雷击', fallbackDesc: '使用或打出【闪】时令他人判定：黑桃造成 2 点雷伤，梅花回 1 血并造成 1 点雷伤。', path: 'arcane' },
		{ id: 'shuangxiong', fallbackName: '双雄', fallbackDesc: '摸牌阶段可改判定并获得之，本回合可将异色手牌当【决斗】使用。', path: 'blade' },
		{ id: 'zaiqixx', fallbackName: '再起', fallbackDesc: '受伤时摸牌可改为亮出已损体力 +1 张牌，红桃回血并获得其余牌。', path: 'bulwark' },
		{ id: 'xingshang', fallbackName: '行殇', fallbackDesc: '当有角色死亡后，你可以获得该角色的所有牌。', path: 'eclipse' },
		{ id: 'fangzhu', fallbackName: '放逐', fallbackDesc: '受到伤害后，可令一名其他角色摸已损体力张牌并将其翻面。', path: 'eclipse' },
		{ id: 'gzyinghun', fallbackName: '英魂', fallbackDesc: '受伤时准备阶段可令一名其他角色摸 X 弃 1 或摸 1 弃 X。', path: 'eclipse' },
		{ id: 'wansha', fallbackName: '完杀', fallbackDesc: '锁定技，你的回合内，除你外不处于濒死状态的角色不能使用【桃】。', path: 'eclipse' },
		{ id: 'qiaobian', fallbackName: '巧变', fallbackDesc: '弃一张手牌跳过一个阶段：跳摸牌可偷两牌，跳出牌可移动场上一张牌。', path: 'eclipse' },
		{ id: 'guzheng', fallbackName: '固政', fallbackDesc: '其他角色弃牌阶段结束时，还其一张弃牌并获得其余弃置的牌。', path: 'arcane' },
		{ id: 'nzry_juzhan', fallbackName: '拒战', fallbackDesc: '转换技，阳：成【杀】目标各摸一牌防再指定；阴：使用【杀】获目标一张牌。', path: 'bulwark' },
		{ id: 'drlt_zhengu', fallbackName: '镇骨', fallbackDesc: '结束阶段令一名其他角色于你和其回合结束时将手牌调至与你相同（至多 5）。', path: 'eclipse' },
		{ id: 'xinfu_zuilun', fallbackName: '罪论', fallbackDesc: '结束阶段观牌堆顶三张牌，每满足一项条件便保留一张。', path: 'arcane' },
		{ id: 'xinfu_fuyin', fallbackName: '父荫', fallbackDesc: '锁定技，每回合首次成为手牌数不少于你的【杀】或【决斗】目标时令其无效。', path: 'bulwark' },
		{ id: 'drlt_qianjie', fallbackName: '谦节', fallbackDesc: '锁定技，免疫横置，且不能成为延时锦囊和拼点的目标。', path: 'bulwark' },
		{ id: 'dcwanglie', fallbackName: '往烈', fallbackDesc: '出牌阶段前两张牌无距离限制；可令一张牌不可响应并结束对他人用牌。', path: 'blade' },

		// —— 一将成名 ——
		{ id: 'xinenyuan', fallbackName: '恩怨', fallbackDesc: '当你受到 1 点伤害后，令伤害来源交给你一张手牌或失去 1 点体力。', path: 'eclipse' },
		{ id: 'zhenlie', fallbackName: '贞烈', fallbackDesc: '成为【杀】或普通锦囊目标后，可失去 1 点体力令其无效并弃置使用者一张牌。', path: 'bulwark' },
		{ id: 'miji', fallbackName: '秘计', fallbackDesc: '结束阶段，若你已受伤，可以摸 X 张牌（X 为已损失体力值）。', path: 'arcane' },
		{ id: 'new_jiangchi', fallbackName: '将驰', fallbackDesc: '摸牌阶段结束可选摸 1 牌禁杀，或弃 1 牌本回合【杀】无距离且次数 +1。', path: 'blade' },
		{ id: 'rejingce', fallbackName: '精策', fallbackDesc: '回合内首次使用每种花色手牌上限 +1；出牌阶段结束时摸本阶段牌类数张牌。', path: 'arcane' },
		{ id: 'jueqing', fallbackName: '绝情', fallbackDesc: '锁定技，你即将造成的伤害均视为失去体力。', path: 'eclipse' },
		{ id: 'shangshi', fallbackName: '伤逝', fallbackDesc: '当你的手牌数小于已损失体力值时，可以将手牌补至已损失体力值。', path: 'arcane' },
		{ id: 'zhiyu', fallbackName: '智愚', fallbackDesc: '受到伤害后摸一张牌并展示手牌，若颜色全同则令伤害来源弃一张手牌。', path: 'bulwark' },
		{ id: 'xinwuyan', fallbackName: '无言', fallbackDesc: '锁定技，你使用锦囊牌造成伤害或受到锦囊牌伤害时，防止之。', path: 'bulwark' },
		{ id: 'rezhiman', fallbackName: '制蛮', fallbackDesc: '对其他角色造成伤害时，你可以防止之并获得其区域内一张牌。', path: 'eclipse' },
		{ id: 'xinpojun', fallbackName: '破军', fallbackDesc: '出牌阶段使用【杀】指定目标后，可扣置其至多体力值张牌直到回合结束。', path: 'blade' },
		{ id: 'xuanfeng', fallbackName: '旋风', fallbackDesc: '失去装备区牌或弃牌阶段弃至少两张手牌后，可弃置其他角色共计两张牌。', path: 'eclipse' },
		{ id: 'zhichi', fallbackName: '智迟', fallbackDesc: '锁定技，回合外受到伤害后，本回合所有【杀】和普通锦囊牌对你无效。', path: 'bulwark' },
		{ id: 'quanji', fallbackName: '权计', fallbackDesc: '每受 1 点伤害摸一牌并置“权”，你的手牌上限 +“权”数。', path: 'bulwark' },
		{ id: 'xiansi', fallbackName: '陷嗣', fallbackDesc: '准备阶段可将一至两名角色各一张牌置于武将牌上称为“逆”。', path: 'eclipse' },
		{ id: 'yuce', fallbackName: '御策', fallbackDesc: '受到伤害后展示一张手牌，伤害来源需弃置异类手牌否则你回复 1 点体力。', path: 'bulwark' },
		{ id: 'qiangzhi', fallbackName: '强识', fallbackDesc: '出牌阶段展示一名其他角色手牌，本阶段使用同类别牌时摸一张牌。', path: 'arcane' },
		//{ id: 'longyin', fallbackName: '龙吟', fallbackDesc: '出牌阶段使用【杀】时弃一牌令其不计次数，红【杀】则摸一张牌。', path: 'blade' },
		{ id: 'chunlao', fallbackName: '醇醪', fallbackDesc: '结束阶段可将【杀】置于武将牌上，濒死时移去一张视为使用【酒】。', path: 'bulwark' },
		{ id: 'qingxi', fallbackName: '倾袭', fallbackDesc: '有武器【杀】造成伤害时，目标需弃攻击范围张牌拆你武器，否则伤害 +1。', path: 'blade' },
		{ id: 'huomo', fallbackName: '活墨', fallbackDesc: '将一张黑色非基本牌置于牌堆顶，视为使用一张本回合未用过的基本牌。', path: 'arcane' },
		{ id: 'fumian', fallbackName: '福绵', fallbackDesc: '准备阶段选多摸牌或红牌多指目标，与上回合不同则数值 +1。', path: 'arcane' },
		{ id: 'shouxi', fallbackName: '守玺', fallbackDesc: '成为【杀】目标后声明牌名，使用者不弃置该牌则此【杀】无效。', path: 'bulwark' },
		{ id: 'funan', fallbackName: '复难', fallbackDesc: '其他角色响应你使用的牌时，令其获得你用的牌而你获得其响应牌。', path: 'arcane' },
		{ id: 'rezhenjun', fallbackName: '镇军', fallbackDesc: '准备阶段可弃置一名角色手牌与体力之差张牌，按非装备数结算弃牌或摸牌。', path: 'eclipse' },
        { id: 'shibei', fallbackName: '矢北', fallbackDesc: '锁定技，每回合首次受到伤害后回复 1 点体力，后续受伤则失去 1 点体力。', path: 'bulwark' },
		// —— 界限突破 ——
		
		{ id: 'reguicai', fallbackName: '鬼才', fallbackDesc: '任意角色的判定牌生效前，你可以打出一张牌代替之。', path: 'arcane' },
		{ id: 'reganglie', fallbackName: '刚烈', fallbackDesc: '每受 1 点伤害后判定：红色对来源造成 1 点伤害，黑色弃置来源一张牌。', path: 'eclipse' },
		{ id: 'new_retuxi', fallbackName: '突袭', fallbackDesc: '摸牌阶段少摸任意张牌，改为获得等量其他角色的各一张手牌。', path: 'eclipse' },
		{ id: 'new_reluoyi', fallbackName: '裸衣', fallbackDesc: '放弃摸牌改为亮出顶三牌获基本/武器/决斗，【杀】与【决斗】伤害 +1。', path: 'blade' },
		{ id: 'rebiyue', fallbackName: '闭月', fallbackDesc: '结束阶段摸一张牌；若你没有手牌，改为摸两张牌。', path: 'bulwark' },
		{ id: 'reguanxing', fallbackName: '观星', fallbackDesc: '准备阶段观顶 3~5 牌并调整置顶或置底，全置底则结束阶段可再观星。', path: 'arcane' },
		{ id: 'relianying', fallbackName: '连营', fallbackDesc: '失去最后手牌时，你可以令至多失去牌数名角色各摸一张牌。', path: 'arcane' },
	

		{ id: 'xinwangxi', fallbackName: '忘隙', fallbackDesc: '当你造成或受到 1 点伤害后，可以摸两张牌并交给对方一张牌。', path: 'arcane' },
		{ id: 'olguzheng', fallbackName: '固政', fallbackDesc: '每阶段限一次，其他角色弃至少两张牌时还其一张并获得剩余牌。', path: 'arcane' },
		{ id: 'rejiqiao', fallbackName: '机巧', fallbackDesc: '出牌阶段开始时弃置任意张牌，亮牌堆顶牌并获得其中所有非装备牌。', path: 'arcane' },
		{ id: 'relinglong', fallbackName: '玲珑', fallbackDesc: '锁定技，空装备栏分别提供八卦阵、手牌上限 +2 与奇才，全空时牌不可响应。', path: 'arcane' },
		{ id: 'dcqiaomeng', fallbackName: '趫猛', fallbackDesc: '使用黑牌弃目标一牌：弃装备则获得之，弃锦囊则此牌不可被响应。', path: 'eclipse' },
		{ id: 'olninge', fallbackName: '狞恶', fallbackDesc: '锁定技，角色一回合第二次受伤且与你相关时，摸一牌并拆其装备或判定牌。', path: 'eclipse' },
		{ id: 'oljieming', fallbackName: '节命', fallbackDesc: '每受 1 点伤害后，可令一名角色将手牌摸至或弃至其体力上限（至多 5）。', path: 'bulwark' },
		{ id: 'reweimu', fallbackName: '帷幕', fallbackDesc: '锁定技，不能成为黑锦囊目标；回合内受到伤害时防止之并摸两倍伤害张牌。', path: 'bulwark' },
	
		{ id: 'reenyuan', fallbackName: '恩怨', fallbackDesc: '每受 1 点伤害令来源失 1 血或交手牌（非红桃则你再摸一张牌）。', path: 'eclipse' },
		{ id: 'decadexuanfeng', fallbackName: '旋风', fallbackDesc: '弃牌至少两张或失装备后弃其他角色共计两张牌，回合内可造成 1 点伤害。', path: 'eclipse' },
		{ id: 'reqingxi', fallbackName: '倾袭', fallbackDesc: '【杀】或【决斗】令目标弃牌拆你武器，否则伤害 +1 且红判不可响应。', path: 'blade' },

		{ id: 'reanjian', fallbackName: '暗箭', fallbackDesc: '锁定技，不在目标攻击范围时【杀】伤 +1、无视防具且濒死禁【桃】。', path: 'blade' },
		{ id: 'xinjiangchi', fallbackName: '将驰', fallbackDesc: '出牌开始选摸 1、摸 2 禁杀，或弃 1 令【杀】无距离限制且次数 +1。', path: 'blade' },
		{ id: 'olshuangxiong', fallbackName: '双雄', fallbackDesc: '摸牌结束弃一牌，异色牌当【决斗】；结束阶段获得本回合伤你的牌。', path: 'blade' },

		{ id: 'rexingshang', fallbackName: '行殇', fallbackDesc: '其他角色死亡后，你可以回复 1 点体力或获得其所有牌。', path: 'eclipse' },
		{ id: 'refangzhu', fallbackName: '放逐', fallbackDesc: '受伤后令其他角色选：摸 X 牌翻面，或弃 X 牌并失去 1 点体力。', path: 'eclipse' },
		{ id: 'rejianchu', fallbackName: '鞬出', fallbackDesc: '【杀】指定目标弃其一牌，若非基本牌则不可闪避且本回合出【杀】次数 +1。', path: 'blade' },
		{ id: 'xinleiji', fallbackName: '雷击', fallbackDesc: '使用或打出【闪】判定：黑桃造 2 雷伤，梅花回 1 血并造 1 雷伤。', path: 'arcane' },
		{ id: 'xinguidao', fallbackName: '鬼道', fallbackDesc: '打出黑牌替换判定牌并获原判，若为黑桃 2-9 则摸一张牌。', path: 'arcane' },
		{ id: 'olyajiao', fallbackName: '涯角', fallbackDesc: '回合外用/打手牌后亮顶一牌，同类则给牌、异类则拆攻击范围含你者一牌。', path: 'bulwark' },
		{ id: 'regongao', fallbackName: '功獒', fallbackDesc: '锁定技，其他角色首次进入濒死状态时，你加 1 点体力上限并回复 1 点体力。', path: 'bulwark' },
		{ id: 'jianxiong', fallbackName: '奸雄', fallbackDesc: '当你受到伤害后，你可以获得造成此伤害的牌。', path: 'bulwark' },
		{ id: 'dcshibei', fallbackName: '矢北', fallbackDesc: '锁定技，每回合首次受伤回 1 血，第二次受伤失 1 血。', path: 'bulwark' },
		{ id: 'rejigong', fallbackName: '急攻', fallbackDesc: '出牌阶段开始摸至多三牌，若本回合造成伤害不少于摸牌数则回复 1 点体力。', path: 'blade' },
		{ id: 'xinjushou', fallbackName: '据守', fallbackDesc: '结束阶段翻面摸四牌弃一牌，若弃置装备牌则改为使用之。', path: 'bulwark' },
	],
	// 稀有
	rare: [
		{ id: 'refankui', fallbackName: '反馈', fallbackDesc: '每当你受到 1 点伤害后，你可以获得伤害来源的一张牌。', path: 'eclipse' },
		{ id: 'rechengxiang', fallbackName: '称象', fallbackDesc: '受伤亮顶四牌获点数和不大于 13 的牌，恰好 13 点则复原武将牌。', path: 'bulwark' },
		{ id: 'chengxiang', fallbackName: '称象', fallbackDesc: '受到伤害后亮出牌堆顶四张牌，获得其中任意张点数之和不大于 13 的牌。', path: 'bulwark' },
		{ id: 'huituo', fallbackName: '恢拓', fallbackDesc: '受到伤害后可令一名角色判定：红色回 1 血，黑色摸伤害值张牌。', path: 'bulwark' },
		// —— 标准 ——
		{ id: 'jizhi', fallbackName: '集智', fallbackDesc: '当你使用普通锦囊牌时，你可以摸一张牌。', path: 'arcane' },
		{ id: 'fankui', fallbackName: '反馈', fallbackDesc: '当你受到伤害后，你可以获得伤害来源的一张牌。', path: 'eclipse' },
		{ id: 'yingzi', fallbackName: '英姿', fallbackDesc: '摸牌阶段，你可以多摸一张牌。', path: 'arcane' },
		{ id: 'biyue', fallbackName: '闭月', fallbackDesc: '结束阶段，你可以摸一张牌。', path: 'bulwark' },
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
		{ id: 'dangxian', fallbackName: '当先', fallbackDesc: '锁定技，回合开始时，你执行一个额外的出牌阶段。', path: 'blade' },
		//{ id: 'olbenxi', fallbackName: '奔袭', fallbackDesc: '回合内用牌距离 -1，全员距离不大于 1 时单目标【杀】或锦囊可选两项增幅。', path: 'blade' },
		// —— 界限突破 ——
		{ id: 'new_rejianxiong', fallbackName: '奸雄', fallbackDesc: '当你受到伤害后，你可以获得对你造成伤害的牌并摸一张牌。', path: 'bulwark' },
		{ id: 'new_reyiji', fallbackName: '遗计', fallbackDesc: '当你受到 1 点伤害后，你可以摸两张牌并可分配至多两张手牌。', path: 'bulwark' },
		{ id: 'retieji', fallbackName: '铁骑', fallbackDesc: '使用【杀】封锁目标非锁定技并判定，不交同花色牌则不可闪避且伤害 +1。', path: 'blade' },
		{ id: 'reyingzi', fallbackName: '英姿', fallbackDesc: '锁定技，摸牌阶段多摸一张牌；你的手牌上限视为体力上限。', path: 'arcane' },
		{ id: 'rebotu', fallbackName: '博图', fallbackDesc: '回合结束时，若本回合置入弃牌堆的牌含四种花色，你获得一个额外回合。', path: 'arcane' },
		{ id: 'zhaxiang', fallbackName: '诈降', fallbackDesc: '锁定技，每失 1 血摸三牌；出牌阶段出【杀】次数 +1 且红【杀】无距离不可闪。', path: 'blade' },
		//{ id: 'rejizhi', fallbackName: '集智', fallbackDesc: '使用锦囊牌摸一张牌，若为基本牌可弃置令本回合手牌上限 +1。', path: 'arcane' },
		{ id: 'reluoshen', fallbackName: '洛神', fallbackDesc: '准备阶段连续判定黑色牌并获得之，所得牌不计入本回合手牌上限。', path: 'arcane' },
		{ id: 'decadepojun', fallbackName: '破军', fallbackDesc: '使用【杀】扣置目标至多体力张牌，含装备则弃之，含锦囊则摸一张牌。', path: 'blade' },
		{ id: 'dcjianying', fallbackName: '渐营', fallbackDesc: '当你使用与上一张同花色或同点数的牌时，你可以摸一张牌。', path: 'arcane' },
		{ id: 'decadejingce', fallbackName: '精策', fallbackDesc: '结束阶段用牌数不少于体力值可获额外摸牌或出牌阶段，花色也达标则全获。', path: 'arcane' },
		{ id: 'buqu', fallbackName: '不屈', fallbackDesc: '锁定技，濒死置“创”，点数不重则回复至 1 血，手牌上限等于“创”数。', path: 'bulwark' },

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
		maxStacks: 1,
		desc: '获得后永久生效：每场战斗开局基础护甲 +1。',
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
	/* boon_extra_draw: {
		id: 'boon_extra_draw',
		name: '博识之眼',
		icon: '📖',
		rarity: 'rare',
		path: 'arcane',
		maxStacks: 1,
		desc: '每回合摸牌阶段额外摸 1 张牌。',
	}, */
	boon_hand_limit: {
		id: 'boon_hand_limit',
		name: '虚空行囊',
		icon: '🎒',
		rarity: 'common',
		path: 'bulwark',
		maxStacks: 1,
		desc: '手牌上限 +2。',
	},
	boon_start_draw: {
		id: 'boon_start_draw',
		name: '先声夺人',
		icon: '🃏',
		rarity: 'common',
		path: 'arcane',
		maxStacks: 1,
		desc: '每场战斗开始时，额外摸 1 张起始手牌。',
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
	boon_break_draw: {
		id: 'boon_break_draw',
		name: '破阵洞察',
		icon: '⚡',
		rarity: 'uncommon',
		path: 'blade',
		maxStacks: 1,
		desc: '每当你触发【破防打断】时，在破防基础奖励外再额外摸 1 张牌。',
	},
	boon_shadow_draw: {
		id: 'boon_shadow_draw',
		name: '幽影洞察',
		icon: '🌑',
		rarity: 'uncommon',
		path: 'eclipse',
		maxStacks: 1,
		desc: '每回合首次销毁或净化【蚀影】时，额外摸 1 张牌。',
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

/**
 * 装备契约卡牌图（image/card/*.png，均为 120×120 透明底方形图）主体构图中心（百分比）。
 * 各图主体在画布中的位置并不一致，圆形徽章内按该焦点平移居中，避免视觉偏移；未列出则回退 50% 50%。
 */
export const YYJL_EQUIP_CARD_IMG_FOCUS = {
	bagua: { x: 54, y: 59 },
	chitu: { x: 54, y: 62 },
	dilu: { x: 56, y: 62 },
	qinggang: { x: 46, y: 65 },
	hanbing: { x: 50, y: 62 },
	renwang: { x: 56, y: 54 },
	baiyin: { x: 53, y: 58 },
};

export const BOON_RARITY_META = {
	starter: { label: '命途核心', color: '#67e8f9' },
	common: { label: '普通', color: '#cbd5e1' },
	uncommon: { label: '罕见', color: '#60a5fa' },
	rare: { label: '稀有', color: '#ffd166' },
};

export const ZHANFA_RARITY_META = {
	common: { label: '普通', color: '#cbd5e1' },
	rare: { label: '稀有', color: '#60a5fa' },
	epic: { label: '史诗', color: '#c084fc' },
	legend: { label: '传说', color: '#ffd166' },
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
 * 所有永夜原创战技初始即为满级，不再区分 Lv1/Lv2
 */
export function getSkillDisplayInfo(skillId, level = 2, lib = null) {
	void level;
	const custom = YYJL_CUSTOM_SKILLS[skillId];
	if (custom) {
		return {
			id: skillId,
			name: custom.name,
			baseName: custom.name,
			icon: custom.icon || '⚡',
			rarity: custom.rarity || 'uncommon',
			isCustom: true,
			level: 2,
			canUpgrade: false,
			desc: custom.desc,
			nextDesc: '',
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
 * 获取永夜战法的展示名称、说明、稀有度元数据、卡图路径与升阶预览
 */
export function getZhanfaDisplayInfo(zhanfaId, lib = null) {
	const mgr = lib?.yyZhanfa || globalThis?.lib?.yyZhanfa;
	const rec = mgr?.get(zhanfaId);
	const rarity = rec?.rarity || 'common';
	const rarMeta = ZHANFA_RARITY_META[rarity] || ZHANFA_RARITY_META.common;
	const name = rec?.translate || lib?.translate?.[zhanfaId] || zhanfaId;
	const desc = (rec?.info || lib?.translate?.[`${zhanfaId}_info`] || '永夜战法持续效果').replace(
		/<[^>]+>/g,
		''
	);
	const rawUpgradeTo = mgr?.getUpgradeTarget(zhanfaId) || null;
	const candidateNext = rawUpgradeTo ? mgr?.get(rawUpgradeTo) : null;
	const nextRec = candidateNext && !candidateNext.yyjlBan ? candidateNext : null;
	const nextRar = nextRec ? ZHANFA_RARITY_META[nextRec.rarity] || ZHANFA_RARITY_META.common : null;

	const tags = getZhanfaTags(zhanfaId, lib);
	const tagBadges = getZhanfaTagBadges(zhanfaId, lib);

	return {
		id: rec?.id || zhanfaId,
		name,
		desc,
		rarity,
		rarityLabel: rarMeta.label,
		color: rarMeta.color,
		image: mgr ? mgr.getImageUrl(zhanfaId) : `image/zhanfa/zf_${String(zhanfaId).replace(/^yyzf_/, '')}.png`,
		family: mgr?.getFamily ? mgr.getFamily(zhanfaId, true) : rec?.yyjlFamily || rec?.family || null,
		tags,
		tagBadges,
		tier: rec?.tier || 1,
		yyjlBan: Boolean(rec?.yyjlBan),
		canUpgrade: Boolean(nextRec),
		upgradeTo: nextRec ? nextRec.id : null,
		upgradeTarget: nextRec
			? {
					id: nextRec.id,
					name: nextRec.translate || nextRec.id,
					desc: (nextRec.info || '').replace(/<[^>]+>/g, ''),
					rarity: nextRec.rarity || 'common',
					rarityLabel: nextRar.label,
					color: nextRar.color,
				}
			: null,
	};
}

/**
 * 将奖励/商店单条 offer 转换为统一渲染信息
 */
export function getRewardOfferDisplay(offer, lib = null) {
	if (!offer) return null;
	if (offer.kind === 'zhanfa') {
		const info = getZhanfaDisplayInfo(offer.id, lib);
		let subDesc = '';
		if (offer.replacesZhanfaId) {
			const oldInfo = getZhanfaDisplayInfo(offer.replacesZhanfaId, lib);
			subDesc =
				offer.replaceMode === 'swap'
					? `将替换现有同系列战法「${oldInfo.name}」`
					: `将升阶替换现有战法「${oldInfo.name}」`;
		} else if (info.upgradeTarget) {
			subDesc = `可升阶：下一阶为「${info.upgradeTarget.name}」`;
		}
		return {
			kind: 'zhanfa',
			id: info.id,
			name: info.name,
			icon: '✦',
			rarity: info.rarity,
			rarityLabel: info.rarityLabel,
			color: info.color,
			tagLabel: '永夜战法',
			desc: info.desc,
			subDesc,
			image: info.image,
			tags: info.tags,
			tagBadges: info.tagBadges,
			canUpgrade: info.canUpgrade,
			upgradeTarget: info.upgradeTarget,
			replacesZhanfaId: offer.replacesZhanfaId || null,
			replaceMode: offer.replaceMode || null,
		};
	}
	if (offer.kind === 'skill') {
		const info = getSkillDisplayInfo(offer.id, offer.level || 2, lib);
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
			subDesc: '',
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
 * 纯技能三选一抽取器（用于精英/首领战后奖励与永夜商铺）
 */
export function rollSkillOffers(runState, lib = null, count = 3, { boostRarity = false } = {}) {
	const { skills } = buildAvailableCandidates(runState, lib);
	const favoredPath = runState?.pathId || 'blade';
	const act = runState?.act || 1;
	const usedIds = new Set();
	const results = [];

	while (results.length < count) {
		const avail = skills.filter(s => !usedIds.has(s.id));
		if (!avail.length) break;
		const preferred = rollTier(act, boostRarity);
		const tierFallback =
			preferred === 'rare'
				? ['rare', 'uncommon', 'common']
				: preferred === 'uncommon'
				? ['uncommon', 'rare', 'common']
				: ['common', 'uncommon', 'rare'];
		let picked = null;
		for (const tier of tierFallback) {
			picked = pickWeighted(avail, favoredPath, [tier]);
			if (picked) break;
		}
		if (!picked) picked = pickWeighted(avail, favoredPath);
		if (!picked) break;
		usedIds.add(picked.id);
		results.push({ ...picked });
	}
	return results;
}

/**
 * 纯永夜战法三选一抽取器（用于普通/精英/首领战后奖励与永夜商铺）
 * - 自动排除已拥有及同系列更低阶战法；同系列同阶其他战法（如《永夜将临》中的「拂衣去」系列）允许出现，领取后替换旧项
 * - 若抽中已拥有同系列低阶战法的高阶版，自动标注 replacesZhanfaId / replaceMode: 'upgrade'
 * - 若抽中已拥有同系列同阶战法的其他形态，自动标注 replacesZhanfaId / replaceMode: 'swap'
 */
export function rollZhanfaOffers(
	runState,
	lib = null,
	count = 3,
	{ boostRarity = false, excludeExtraIds = [] } = {}
) {
	const mgr = lib?.yyZhanfa || globalThis?.lib?.yyZhanfa;
	if (!mgr) return [];

	const resolveFamily = (id, rec = null) =>
		mgr.getFamily ? mgr.getFamily(id, true) : rec?.yyjlFamily || rec?.family || null;

	const ownedIds = new Set(Array.isArray(runState?.zhanfas) ? runState.zhanfas : []);
	const excludeIds = new Set([...ownedIds, ...(Array.isArray(excludeExtraIds) ? excludeExtraIds : [])]);
	const ownedByFamily = new Map();
	for (const id of ownedIds) {
		const rec = mgr.get(id);
		const fam = resolveFamily(id, rec);
		if (!rec || !fam) continue;
		const prev = ownedByFamily.get(fam);
		if (!prev || (rec.tier || 1) > (prev.tier || 1)) {
			ownedByFamily.set(fam, rec);
		}
	}

	const bondSummary = computeZhanfaBonds(Array.from(ownedIds), lib);
	const pathStarterBondMap = {
		blade: 'blade',
		arcane: 'arcane',
		bulwark: 'bulwark',
		eclipse: 'scheme',
	};
	const starterBondId = ownedIds.size === 0 ? pathStarterBondMap[runState?.pathId] || null : null;

	const act = Math.max(1, Number(runState?.act) || 1);
	const rarityWeights = boostRarity
		? {
				common: 10,
				rare: 34,
				epic: 36,
				legend: 20,
			}
		: {
				common: Math.max(26, 48 - (act - 1) * 6),
				rare: 34,
				epic: 14 + (act - 1) * 4,
				legend: 4 + (act - 1) * 2,
			};

	const pickedIds = mgr.rollRandom({
		count,
		excludeIds: Array.from(excludeIds),
		rarityWeights,
		useYyjlFamily: true,
		filter: rec => {
			if (!rec || rec.yyjlBan) return false;
			const fam = resolveFamily(rec.id, rec);
			const ownedFam = fam ? ownedByFamily.get(fam) : null;
			if (ownedFam && (rec.tier || 1) < (ownedFam.tier || 1)) {
				return false;
			}
			return true;
		},
		weightFn: (rec, baseWeight) => {
			const tags = Array.isArray(rec?.tags) ? rec.tags : [];
			if (!tags.length) return baseWeight;
			// 同系列升阶不增加羁绊数，不叠加额外羁绊引力（保留原有稀有度权重）
			const fam = resolveFamily(rec.id, rec);
			const ownedFam = fam ? ownedByFamily.get(fam) : null;
			if (ownedFam && (rec.tier || 1) > (ownedFam.tier || 1)) {
				return baseWeight;
			}
			let bestMult = 1;
			let secondaryHit = false;
			for (const tagId of tags) {
				let mult = 1;
				const entry = bondSummary.byId[tagId];
				if (entry) {
					if (entry.oneAway) {
						mult = 1.75;
					} else if (entry.count > 0 && !entry.isMaxed) {
						mult = 1.35;
					} else if (starterBondId && tagId === starterBondId) {
						mult = 1.4;
					}
				}
				if (mult > bestMult) {
					if (bestMult > 1) secondaryHit = true;
					bestMult = mult;
				} else if (mult > 1) {
					secondaryHit = true;
				}
			}
			// 双标签同时命中两个构筑方向时，给予温和的交叉桥梁奖励（+0.15，不爆炸）
			const finalMult = secondaryHit ? bestMult + 0.15 : bestMult;
			return baseWeight * finalMult;
		},
	});

	return pickedIds.map(id => {
		const rec = mgr.get(id);
		const fam = resolveFamily(id, rec);
		const ownedFam = fam ? ownedByFamily.get(fam) : null;
		const offer = {
			kind: 'zhanfa',
			id: rec.id,
			rarity: rec.rarity || 'common',
		};
		if (ownedFam && ownedFam.id !== rec.id) {
			if ((rec.tier || 1) > (ownedFam.tier || 1)) {
				offer.replacesZhanfaId = ownedFam.id;
				offer.replaceMode = 'upgrade';
			} else if ((rec.tier || 1) === (ownedFam.tier || 1)) {
				offer.replacesZhanfaId = ownedFam.id;
				offer.replaceMode = 'swap';
			}
		}
		return offer;
	});
}

/**
 * 商铺第一层基础定价（技能与永夜战法分级定价）
 */
export function getShopOfferBasePrice(offer) {
	const rarity = offer?.rarity || 'common';
	if (offer?.kind === 'zhanfa') {
		if (rarity === 'legend') return 250;
		if (rarity === 'epic') return 190;
		if (rarity === 'rare') return 140;
		return 100;
	}
	if (offer?.kind === 'skill') {
		const isCustomSkill = Boolean(offer.isCustomSkill || YYJL_CUSTOM_SKILLS[offer.id]);
		if (isCustomSkill) {
			return rarity === 'rare' ? 175 : rarity === 'uncommon' ? 145 : 125;
		}
		return rarity === 'rare' ? 275 : rarity === 'uncommon' ? 240 : 210;
	}
	return rarity === 'rare' ? 175 : rarity === 'uncommon' ? 145 : 115;
}

/**
 * 永夜商铺第一层货架生成器（固定 1 项技能 + 2 项永夜战法；任一池耗尽时由另一池补足）
 */
export function rollShopTier1Offers(runState, lib = null) {
	const skillOffers = rollSkillOffers(runState, lib, 1, { boostRarity: false });
	const zhanfaOffers = rollZhanfaOffers(runState, lib, 2, { boostRarity: false });
	const combined = [...skillOffers, ...zhanfaOffers];

	if (combined.length < 3) {
		const need = 3 - combined.length;
		const existingZf = new Set(combined.filter(o => o.kind === 'zhanfa').map(o => o.id));
		const extraZf = rollZhanfaOffers(runState, lib, need + existingZf.size, { boostRarity: false })
			.filter(o => !existingZf.has(o.id))
			.slice(0, need);
		combined.push(...extraZf);
	}
	if (combined.length < 3) {
		const need = 3 - combined.length;
		const existingSk = new Set(combined.filter(o => o.kind === 'skill').map(o => o.id));
		const extraSk = rollSkillOffers(runState, lib, need + existingSk.size, { boostRarity: false })
			.filter(o => !existingSk.has(o.id))
			.slice(0, need);
		combined.push(...extraSk);
	}

	return combined.slice(0, 3).map(offer => ({
		offer,
		basePrice: getShopOfferBasePrice(offer),
		sold: false,
	}));
}

/**
 * 供事件定点抽取单个指定类型奖励（'skill' | 'zhanfa' | 'boon' | 'equip' | 'any'）
 */
export function rollSingleOffer(runState, lib = null, kind = 'any', allowedRarities = ['common', 'uncommon', 'rare']) {
	if (kind === 'zhanfa') {
		const rolled = rollZhanfaOffers(runState, lib, 1, {
			boostRarity: allowedRarities.includes('epic') || allowedRarities.includes('legend'),
		});
		return rolled[0] || null;
	}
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
