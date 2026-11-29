import { lib, game, ui, get, ai, _status } from '../../../noname.js';
export let poptip = {};

lib.poptip.add({
    name: '火',
    id: 'xinxpojie_huo',
    info: '回合开始时，你受到1点无来源火焰伤害。',
});
lib.poptip.add({
    name: '雷',
    id: 'xinxpojie_lei',
    info: '当你获得黑桃牌后，由银狼获得之。',
});
lib.poptip.add({
    name: '冰',
    id: 'xinxpojie_bing',
    info: '你于自己的回合内至多使用等同体力上限张牌。',
});
lib.poptip.add({
    name: '风',
    id: 'xinxpojie_feng',
    info: '摸牌阶段结束后，你将一种花色的所有牌置于牌堆顶。',
});
lib.poptip.add({
    name: '物理',
    id: 'xinxpojie_wuli',
    info: '当你回复体力时，进行一次判定，若为黑色，取消之。',
});
lib.poptip.add({
    name: '虚数',
    id: 'xinxpojie_xushu',
    info: '当你成为其他角色使用牌的目标，你须交给银狼一张牌，否则移去此弱点，选择失去一个技能或失去1点体力。',
});
lib.poptip.add({
    name: '量子',
    id: 'xinxpojie_liangzi',
    info: '当你受到来自银狼的伤害后，其对你发动一次【破解】。',
});

lib.poptip.add({
    name: '额外得牌数',
    id: 'xinx_ewaidepai',
    info: '当你不因此效果获得牌时，你摸等同额外得牌数张牌。',
});
lib.poptip.add({
    name: '额外摸牌数',
    id: 'xinx_ewaimopai',
    info: '当你不因此效果摸牌时，你多摸额外摸牌数张牌。',
});
lib.poptip.add({
    name: '提前自己的下个回合',
    id: 'xinx_tiqianhuihe',
    info: '于当前回合结束后进行一个额外回合，并于此额外回合结束后跳过自己的下个回合（每轮限一次）',
});
lib.poptip.add({
    name: '共享手牌',
    id: 'xinx_gongxiang',
    info: '你与其均可将对方手牌如手牌般使用或打出',
});
lib.poptip.add({
    name: '状态技',
    id: 'xinx_Charlotte',
    info: '角色被施加的状态效果。如神黄忠的击伤，神张飞的标记，谋曹丕的放逐等。',
});
lib.poptip.add({
    name: '虚无',
    id: 'xinx_xuwu',
    info: '回合结束时，若此牌仍在你的手牌区，将其销毁',
});
lib.poptip.add({
    name: '消耗',
    id: 'xinx_consume',
    info: '使用此牌后，将其对应的实体牌销毁',
});
lib.poptip.add({
    name: '记忆',
    id: 'xinx_jiyi',
    info: '此牌被弃置后，你使用此牌，且仅能以此法使用',
});
lib.poptip.add({
    name: '毁灭',
    id: 'xinx_huimie',
    info: '使用此牌时，受到1点无来源火焰伤害',
});
lib.poptip.add({
    name: '即时牌',
    id: 'xinx_jishipai',
    info: '基本牌和普通锦囊牌',
});
lib.poptip.add({
    name: '中央区',
    id: 'xinx_central',
    info: '本回合弃牌堆',
});
lib.poptip.add({
    name: '主要阶段',
    id: 'xinx_zyjd',
    info: '判定/摸牌/出牌/弃牌阶段',
});
lib.poptip.add({
    name: '检索',
    id: 'xinx_jiansuo',
    info: '从牌堆或弃牌堆中随机获得',
});
lib.poptip.add({
    name: '检索',
    id: '3d_jiansuo',
    info: '你亮出牌堆顶的牌，直到亮出满足对应条件的牌或区域内牌全被亮出为止，然后你获得这些牌。牌堆中被亮出的牌于检索完毕后同时置入弃牌堆——来自《大宝规则集》。',
});
lib.poptip.add({
    id: "xinx_recastuse",
    name: "重铸方式使用",
    info: "使用此牌时，重铸之。若是装备牌或延时锦囊，则回到应有的位置。",
});
lib.poptip.add({
    id: "xinx_yichushiyong",
    name: "移出方式使用",
    info: "将此牌置于你武将牌上，结算这张牌。若是装备牌或延时锦囊，则回到应有的位置。",
});
lib.poptip.add({
    id: "xinx_dipai",
    name: "底牌",
    info: "转化牌对应的实体牌",
});
lib.poptip.add({
    id: "xinx_baoliuhuihe",
    name: "保留回合数",
    info: "一张牌保留在你手牌中的回合数",
});
lib.poptip.add({
    id: "xinx_biaoqian",
    name: "标签",
    info: `卡牌的专属标签，使用时触发对应效果。分别为：
    <br><br>此牌随机额外结算1至3次；
    <br><br>此牌伤害随机增加1至3点；
    <br><br>随机摸1至3张牌；
    <br><br>随机回复1至3点体力，若未受伤改为增加体力上限;
    <br><br>随机视为使用1至3张非装备牌。`,
});
lib.poptip.add({
    id: "xinx_hecheng",
    name: "合成",
    info: `将所选牌移出游戏，从游戏外随机获得一张类型为所选牌类型其中之一的牌。`,
});
lib.poptip.add({
    id: "xinx_diezhi",
    name: "叠置",
    info: `将两者叠放。叠置牌显示为最下方的牌。你失去叠置牌后，收回此牌的剩余牌；若为使用或打出而失去，则可以使用剩余牌，然后收回未使用的牌。`,
});
lib.poptip.add({
    id: "xiangyan_chongzhu",
    name: "重铸",
    info: `将此牌放回剩余武将牌堆，然后将剩余武将牌堆顶的一张置于“饕”中。`,
});
lib.poptip.add({
    id: "xinx_chuxue",
    name: "出血",
    info: "你受到施加者造成的伤害结算后，施加者可以令你失去X点体力并清除你的出血状态。（X为你进入出血时至本次伤害结算后，累计受到的伤害数。重复被施加出血时X+1）",//，然后其摸X张牌
});
lib.poptip.add({
    id: "xinx_zyjinengshiji",
    name: "主要时机",
    info: `仅以你为主体触发的时机。受到伤害、准备阶段、结束阶段、出牌阶段开始时、回合开始、回合结束、弃牌阶段、摸牌阶段、判定阶段、失去体力、体力变化、翻面、濒死。`,
})
lib.poptip.add({
    id: "xinx_hsjinengshiji",
    name: "合适时机",
    info: `仅以你为主体触发的时机。造成伤害后、受到伤害后、出牌阶段开始/结束时、出牌阶段限一次、弃牌阶段开始/结束时、摸牌阶段开始/结束时、判定阶段开始/结束时、失去体力时、体力变化、翻面、濒死。`,
})
lib.poptip.add({
    name: '法则技',
    id: 'xinx_fazeji',
    info: `你死亡后依然生效。`,
});
lib.poptip.add({
    id: "fyrh_fuxuanjishen",
    name: "此过程中",
    info: `卜算过程中，当牌移动到装备区后，若为装备牌则装备之，否则获得之。当非延时锦囊牌移动到判定区后，若此牌为红色/黑色，则将之当作【乐不思蜀】/【兵粮寸断】置入判定区，否则置入弃牌堆。`,
})
lib.poptip.add({
    name: '专属牌堆',
    id: 'xinxzhuanshucardpile',
    info:
        `包含如下卡牌。
<br><br>基本牌：♠7【杀】；♠8【杀】；♥5【闪】；♥9【桃】；♠9【酒】；♦K【勘破】；♥2【往世之约】。
<br><br>锦囊牌：♦Q【以身为炬】；♣K【无懈可击】；♦Q【顺手牵羊】；♠Q【过河拆桥】；♦7【逆鳞】；♣Q【归寂】；♥7【铭心之约】；♥4【记忆标本】；♠7【与黑拥吻】；♠6【月茧庇佑】。
<br><br>装备牌：♠2【八卦阵】；♦A【侵晨】。
`,
});
lib.poptip.add({
    name: '专属牌库',
    id: 'xinxzhuanshuLibrary',
    info:
        `包含如下卡牌。
<br><br>基本牌：♠8【杀】；♥9【桃】。
<br><br>锦囊牌：♠Q【玄蚀】；♠7【决斗】；♣J【拿来吧你】；♠K【金手指】；♥8【如我所书】；♦10【橙晖琥珀】。
<br><br>装备牌：♥9【青囊书】。
`,
});
   
