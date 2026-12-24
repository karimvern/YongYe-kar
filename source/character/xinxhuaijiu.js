import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
import { xinxhuaijiuCharacter as character } from "./character.js";

export let info = {
	name: 'xinxhuaijiu',
	connect: true,
	character,
	connectBanned: [],
	//武将分包
	characterSort: {
		'xinxhuaijiu': {
			'huaijiu': ['xinxhj_dc_sb_luxun', 'xinxhj_zhanghuai', 'xinxhj_yuji', 'xinxhj_sb_lvbu', 'xinxhj_sb_caopi', 'xinxhj_sb_wuyi'],
			'shizhounian': ['xinxhj_dc_huangwudie', 'xinxhj_dc_sb_zhonghui', 'xinxhj_lvqian', 'xinxhj_v_guanyinping', 'xinxhj_dc_zhaotongzhaoguang', 'xinxhj_wu_huangfusong', 'xinxhj_shen_jiangwei', 'xinxhj_wu_zhugeliang', 'xinxhj_shen_ganning', 'xinxhj_xin_zhonghui', 'xinxhj_guozhao', 'xinxhj_dc_zhangyì', 'xinxhj_v_zhangliao', 'xinxhj_dc_simashi', 'xinxhj_dc_sb_lvmeng', 'xinxhj_dc_sb_jushou'
				, 'xinxhj_yj_sb_guojia', 'xinxhj_dc_xiahouxuan', 'xinxhj_star_fazheng', 'xinxhj_xuwen', 'xinxhj_dc_zhushuo', 'xinxhj_liujinliupei',
				'xinxhj_sunhuan', 'xinxhj_sb_zhangxiu', 'xinxhj_dc_wuzhi', 'xinxhj_dc_zhaoxiang', 'xinxhj_guānning', 'xinxhj_wupu', 'xinxhj_dc_sb_zhouyu',
				'xinxhj_sunba', 'xinxhj_liubian', 'xinxhj_yue_caiyong', 'xinxhj_dongxu', 'xinxhj_dc_wuban', 'xinxhj_dc_caoshuang', 'xinxhj_zhenghun',
				'xinxhj_sb_pangtong', 'xinxhj_star_zhanghe', 'xinxhj_xushao', 'xinxhj_star_sunshangxiang', 'xinxhj_ndc_sb_luxun', 'xinxhj_zhugejing', 'xinxhj_v_caopi',
				'xinxhj_caobuxing', 'xinxhj_dc_sb_xusheng', 'xinxhj_xurong', 'xinxhj_dc_shen_caopi', 'xinxhj_xukun', 'xinxhj_v_dongzhuo'],
			'shousha': ['xinxhj_mb_sp_guanqiujian', 'xinxhj_liuzan', 'xinxhj_mb_sunjun', 'xinxhj_pot_taishici', 'xinxhj_zhangyì', 'xinxhj_lingcao', 'xinxhj_re_xusheng', 'xinxhj_shen_guojia', 'xinxhj_pot_zhaoyun', 'xinxhj_yangbiao', 'xinxhj_mb_zerong', 'xinxhj_pot_heqi', 'xinxhj_re_wangji', 'xinxhj_zhouchu', 'xinxhj_pot_sunchen', 'xinxhj_pot_xiaoqiao', 'xinxhj_new_simayi', 'xinxhj_mb_huangzu', 'xinxhj_simashi', 'xinxhj_hefei_zhangliao', 'xinxhj_sp_zhonghui', 'xinxhj_sb_zhangliao',
				'xinxhj_hefei_lidian', 'xinxhj_hefei_yuejin', 'xinxhj_luotong', 'xinxhj_wangyuanji', 'xinxhj_yanghuiyu', 'xinxhj_sp_duyu', 'xinxhj_mb_shen_machao'
				, 'xinxhj_jushou', 'xinxhj_yj_ganning', 'xinxhj_friend_shitao', 'xinxhj_sb_zhuran', 'xinxhj_pot_xinxianying', 'xinxhj_pot_zhouyu'],
			'xinxol': ['xinxhj_ol_sb_sunjian', 'xinxhj_jin_simazhao', 'xinxhj_ol_sb_taishici', 'xinxhj_jin_zhouchu', 'xinxhj_ol_lvlingqi', 'xinxhj_ol_jsrg_zhujun', 'xinxhj_ol_sb_huangyueying', 'xinxhj_clan_yangxiu', 'xinxhj_ol_liupi', 'xinxhj_caoxi', 'xinxhj_clan_zhugezhan', 'xinxhj_sp_zhaoyun', 'xinxhj_clan_luyusheng', 'xinxhj_ol_jsrg_caocao', 'xinxhj_jsrg_zhangliao', 'xinxhj_clan_zhonghui', 'xinxhj_wangkuang', 'xinxhj_jsrg_zhanghe', 'xinxhj_haopu',
				'xinxhj_sb_jiangwei', 'xinxhj_ol_qinlang', 'xinxhj_clan_wuqiao', 'xinxhj_yangzhi', 'xinxhj_yangyan', 'xinxhj_ol_lingtong',
				'xinxhj_caoying', 'xinxhj_duanjiong', 'xinxhj_clan_xunchen', 'xinxhj_clan_lujing', 'xinxhj_clan_wangshen', 'xinxhj_ol_qiaoxuan'],
			'xinxhaiwai': ['xinxhj_daxiaoqiao', 'xinxhj_bingyuan', 'xinxhj_mazhong'],
			'xinxxianxia': ['xinxhj_jsrg_simazhao','xinxhj_guigu', 'xinxhjylyg_xuhuang', 'xinxhj_sxrm_lusu', 'xinxhj_sxrm_sunshangxiang', 'xinxhj_sxrm_jiahua'],
		}
	},
	//武将 'rare', 'epic', 'legend',['legend']
	/* character: {
		
	}, */
	//翻译
	translate: {
		//武将分包
		shizhounian: '十周年',
		shousha: '手杀',
		huaijiu: '怀旧',
		xinxol: 'OL',
		xinxhaiwai: '海外',
		xinxxianxia: '线下',
		//武将翻译
		xinxhj_yuji: "旧势于吉",
		xinxhj_yuji_prefix: "旧势",
		xinxhj_zhanghuai: "旧张怀",
		xinxhj_zhanghuai_prefix: "旧",
		xinxhj_sb_lvbu: "旧谋吕布",
		xinxhj_sb_lvbu_prefix: "旧谋",
		xinxhj_dc_sb_luxun: "旧新杀谋陆逊",
		xinxhj_dc_sb_luxun_prefix: "旧新杀谋",
		xinxhj_sb_caopi: "旧谋曹丕",
		xinxhj_sb_caopi_prefix: "旧谋",
		xinxhj_new_simayi: "改神司马懿",
		xinxhj_new_simayi_prefix: "改|神",
		xinxhj_v_zhangliao: "改威张辽",
		xinxhj_v_zhangliao_prefix: "改|威",
		xinxhj_dc_simashi: "改新杀谋司马师",
		xinxhj_dc_simashi_prefix: "改新杀谋",




		//技能翻译
		xinxhj_jsrg_simazhao: "改梦司马昭",
		xinxhj_jsrg_simazhao_prefix: "改梦",
		xinxhjjsrgzhaoxiong: "昭凶",
		xinxhjjsrgzhaoxiong_info: `限定技，准备阶段，若你已受伤且发动过${get.poptip("jsrgxiezheng")}，你可以变更势力为晋，获得${get.poptip("jsrgweisi")}和${get.poptip("xinxhjjsrgdangyi")}。`,
		xinxhjjsrgdangyi: "荡异",
		xinxhjjsrgdangyi_info: "你造成伤害时可以令此伤害+1。",
		xinxhj_dc_huangwudie: "改黄舞蝶",
		xinxhj_dc_huangwudie_prefix: "改",
		xinxhjdcshuangrui: "双锐",
		xinxhjdcshuangrui_info: `准备阶段，你可以选择一名其他角色，视为对其使用一张【杀】；若该角色不在你攻击范围内，你令此【杀】不可被响应且本回合获得${get.poptip("xinxhjdcshouxing")}，否则你令此【杀】伤害+1且本回合获得${get.poptip("xinxhjdcshaxue")}。`,
		xinxhjdcfuxie: "伏械",
		xinxhjdcfuxie_info: "出牌阶段，你可以弃置一张装备牌或失去一个技能，令一名其他角色弃置两张牌。",
		xinxhjdcshouxing: "狩星",
		xinxhjdcshouxing_info: "你可以将X张牌当作一张伤害值和抵消牌数为X的不计入次数限制的【杀】对一名攻击范围外的角色使用（X为你计算与其的距离）。",
		xinxhjdcshaxue: "铩雪",
		xinxhjdcshaxue_info: "你造成伤害后，可以摸两张牌并弃置X张牌，然后你可以使用弃置的牌（X为你计算与其的距离）。",
		xinxhj_mb_sp_guanqiujian: "改玄毌丘俭",
		xinxhj_mb_sp_guanqiujian_prefix: "改玄",
		xinxhjmbcuizhen: "摧阵",
		xinxhjmbcuizhen_info: "①游戏开始时，你可以废除至多三名其他角色的武器栏。②当你于出牌阶段使用伤害类牌指定其他角色为目标后，你可以废除其一个装备栏。③摸牌阶段，你令额定摸牌数+X（X为已废除的装备栏最多的角色的废除装备栏数+1）。",
		xinxhjmbkuili: "溃离",
		xinxhjmbkuili_info: "锁定技，当你受到伤害后，若来源有被废除的武器栏，你恢复其一个装备栏。",
		xinxhj_dc_sb_zhonghui: "改新杀谋钟会",
		xinxhj_dc_sb_zhonghui_prefix: "改新杀谋",
		xinxhjdcsbxieshu: "挟术",
		xinxhjdcsbxieshu_info: "每回合限一次，你使用牌指定其他角色为目标后，你可令此牌对其中一个目标无效并获得其一张牌。",
		xinxhjdcsbzongzi: "纵恣",
		xinxhjdcsbzongzi_info: `觉醒技，准备阶段，若你本局游戏已造成或受到共计至少3点伤害，则你加1点体力上限，回复1点体力，然后你选择一项：1.再增加1点体力上限，获得${get.poptip("dcsbjinhuo")}；2.令${get.poptip("xinxhjdcsbxieshu")}取消次数限制并将获得一张改为两张。`,
		xinxhj_liuzan: "改手杀留赞",
		xinxhj_liuzan_prefix: "改手杀",
		xinxhjfenyin: "奋音",
		xinxhjfenyin_info: "当你使用或打出牌时，若此牌与你上一张使用或打出的牌颜色不同，你可以摸X张牌（X为你手牌中缺少的类别数，至少为1）。",
		xinxhjliji: "力激",
		xinxhjliji_info: "锁定技，你的判定阶段改为视为使用一张基本牌。",
		xinxhjtuishi: "推弑",
		xinxhjtuishi_info: "隐匿技，你登场时，可选择当前回合角色A攻击范围内的一名角色B。A选择一项：①对B使用一张【杀】，你于本回合结束进入隐匿。②你摸三张牌并对A造成1点伤害。",
		xinxhj_jin_simazhao: "改晋司马昭",
		xinxhj_jin_simazhao_prefix: "改晋",
		xinxhjxinchoufa: "筹伐",
		xinxhjxinchoufa_info: "出牌阶段限一次，你可展示并获得一名其他角色的一张手牌A。你令其当前所有类型与A不同的手牌的牌名均视为【杀】且均视为无属性。",
		xinxhjzhaoran: "昭然",
		xinxhjzhaoran_info: "你的首个回合开始时，令你的手牌对其他角色可见。若如此做，当你失去一张手牌后，若你的手牌里没有与此牌花色相同的牌，则你选择一项：①摸一张牌。②弃置一名其他角色的一张牌。",
		visible_xinxhjzhaoran: "invisible",
		xinxhj_ol_sb_sunjian: "改OL谋孙坚",
		xinxhj_ol_sb_sunjian_prefix: "改OL谋",
		xinxhjolsbhulie: "虎烈",
		xinxhjolsbhulie_info: "每回合各限一次，当你使用【杀】或【决斗】指定唯一目标后，你可以令此牌伤害值基数+1。若此牌未造成伤害，你回复1点体力并可以令目标角色视为对你使用一张【杀】。",
		xinxhjolsbyipo: "毅魄",
		xinxhjolsbyipo_info: "你的体力值变化后，若你体力值大于0，你可以选择一名角色并选择一项：1.令其摸X张牌，然后弃置一张牌；2.令其摸一张牌，然后其弃置X张牌（X为你已损失体力值且至少为1）。",
		xinxhj_ol_sb_taishici: "改OL谋太史慈",
		xinxhj_ol_sb_taishici_prefix: "改OL谋",
		xinxhjolsbdulie: "笃烈",
		xinxhjolsbdulie_info: "每回合限一次，当你成为即时牌的唯一目标时，你可以令此牌额外结算一次，然后摸X张牌（X为你的攻击范围，至多为5）。",
		xinxhjolsbdouchan: "斗缠",
		xinxhjolsbdouchan_info: "锁定技，每轮开始时，你的攻击范围和出牌阶段使用【杀】的次数上限+1（增加次数不超过3），然后从牌堆中获得一张【决斗】，若牌堆没有【决斗】则改为摸两张牌。",
		xinxhj_mb_sunjun: "改势孙峻",
		xinxhj_mb_sunjun_prefix: "改势",
		xinxhjmbxiongtu: "凶图",
		xinxhjmbxiongtu_info: "出牌阶段限一次，你可以展示一名其他角色的一张牌并选择一项：1.弃置此牌：2.弃置X张牌并对其造成1点伤害（X为本回合未进入过弃牌堆的花色数）。若如此做，本回合你不因此技能造成伤害后，你摸一张牌，然后此技能视为未发动过。",
		xinxhjmbxianshuai: "先率",
		xinxhjmbxianshuai_info: "锁定技，你每回合使用手牌中每个花色的首张牌时摸一张牌、不计入次数限制且无次数限制。",
		xinxhj_pot_taishici: "改势太史慈",
		xinxhj_pot_taishici_prefix: "改势",
		xinxhjpothanzhan: "酣战",
		xinxhjpothanzhan_info: "出牌阶段限一次，你可以选择一名其他角色，你将手牌数摸至X张（X为你的体力上限），然后你视为对其使用一张【决斗】。",
		xinxhjpotzhanlie: "战烈",
		xinxhjpotzhanlie_info: "①一名角色的回合开始时，你记录X（X为你的攻击范围），本回合中的前X张【杀】进入弃牌堆后，你获得等量“烈”标记（你至多拥有6个“烈”标记）。②结束阶段，你可移除全部“烈”标记，视为使用一张无次数限制的【杀】并选择以下选项中的至多Y项（Y为你本次移除的标记数/2，向下取整）：1.令此【杀】可以额外指定一个目标；2.令此【杀】基础伤害值+1；3.令此【杀】需额外弃置一张牌方可响应；4.此【杀】结算完毕后，你摸三张牌。",
		xinxhjpotzhenfeng: "振锋",
		xinxhjpotzhenfeng_info: "限定技，出牌阶段，你可以选择一项：①回复2点体力；②修改〖酣战〗和〖战烈〗描述中的“X”为当前体力值、发动本技能前你本局造成的伤害数、存活角色数中的一项（拥有对应技能方可选择）。",
		xinxhj_jin_zhouchu: "改周处",
		xinxhj_jin_zhouchu_prefix: "改",
		xinxhjshanduan: "善断",
		xinxhjshanduan_info: "锁定技。①摸牌/出牌/弃牌阶段开始时，你为本回合摸牌阶段摸牌数/攻击范围和使用【杀】的限制次数/手牌上限的默认值从数组R=[2，3，4，5]中分配数值。②当你受到伤害后，你令下回合〖善断①〗以此法分配的数值集合R中的最小值+1。",
		xinxhjyilie: "义烈",
		xinxhjyilie_info: "每轮每种牌名限一次。你可以一张牌当做任意一种基本牌使用或打出。",
		xinxhj_lvqian: "改吕虔",
		xinxhj_lvqian_prefix: "改",
		xinxhjweilu: "威虏",
		xinxhjweilu_info: "锁定技，当你造成或受到伤害后，令对方获得一枚「虏」。你的下个回合开始时，所有有「虏」的角色将体力失去至1点。此回合结束后，这些角色回复以此法失去的体力。",
		xinxhjweilu_effect: "威虏",
		xinxhjweilu_effect_info: "",
		xinxhjweilu_effect2: "威虏",
		xinxhjweilu_effect2_info: "",
		xinxhjzengdao: "赠刀",
		xinxhjzengdao_info: "出牌阶段限一次，你可以将任意张牌置于一名角色的武将牌上并摸牌至体力上限，称为“刀”。该角色造成伤害时，其可以获得一张“刀”，然后此伤害+1。",
		xinxhjdujin: "独进",
		xinxhjdujin_info: "你的摸牌数和出杀次数+X（X为1+你装备区里牌数的一半且向上取整）。",
		xinxhj_lingcao: "改凌操",
		xinxhj_lingcao_prefix: "改",
		xinxhj_v_guanyinping: "改威关银屏",
		xinxhj_v_guanyinping_prefix: "改|威",
		xinxhjdcshaowei: "绍威",
		xinxhjdcshaowei_info: "每回合各限一次：1.你失去♦️牌后，你可以摸两张牌；2.你失去♥️牌后，你可以回复1点体力并恢复一个装备栏。",
		xinxhjdcdichou: "涤仇",
		xinxhjdcdichou_info: "锁定技。①其他角色对你使用牌时，其获得1个“仇”标记；②你的回合开始时，你废除1个装备栏并获得一名其他角色一张牌，本回合你的攻击范围与使用【杀】的次数增加X（X为此牌名字数）；③你对有“仇”的角色使用牌时，你摸一张牌并移去其1个“仇”；④你的回合结束时，移去所有“仇”并可以对至少一名名本回合失去过“仇”的角色各造成1点火焰伤害。",
		xinxhj_re_xusheng: "改手杀界徐盛",
		xinxhj_re_xusheng_prefix: "改手杀界",
		xinxhjrepojun: "破军",
		xinxhjrepojun_info: "当你使用伤害牌指定目标后，你可以将一名目标角色的至多X张牌置于其武将牌上（X为其体力上限），当前回合结束或有角色死亡时，你获得其中的基本牌和伤害牌，其获得剩余牌。当你造成伤害时，若该角色的手牌数和装备区内的牌数均不大于你，此伤害+1。",
		xinxhj_ol_lvlingqi: "改OL吕玲绮",
		xinxhj_ol_lvlingqi_prefix: "改OL",
		xinxhjolqiwu: "绮武",
		xinxhjolqiwu_info: "出牌阶段限一次，你可以重铸任意张牌，视为使用一张无距离次数限制的【杀】并令目标角色弃置X张牌（X为你弃置牌包含的花色数）。若你与其因此弃置的牌：包含【闪】，你获得其中的【闪】且这些牌不计入手牌上限；不包含【闪】，此【杀】不可被响应。",
		xinxhjolzhuangrong: "妆戎",
		xinxhjolzhuangrong_info: `①锁定技，回合开始时，将${get.poptip("shufazijinguan")}、${get.poptip("linglongshimandai")}、${get.poptip("hongmianbaihuapao")}和${get.poptip("wushuangfangtianji")}中的随机一件装备从游戏外置入你的对应空置装备栏（这些牌离开你的装备区后，销毁之）。②每局游戏限一次，每回合结束时，若你发动过至少两次这些装备的效果，你增加1点体力上限并回复1点体力。`,
		xinxhj_shen_guojia: "改神郭嘉",
		xinxhj_shen_guojia_prefix: "改神",
		xinxhjshuishi: "慧识",
		xinxhjshuishi_info: "出牌阶段限一次。你可进行判定牌不置入弃牌堆的判定。若判定结果与本次发动技能时的其他判定结果的花色均不相同，则你加1点体力上限，且可以重复此流程。然后你获得所有位于处理区的判定牌且可以分配之。",
		xinxhjsghuishi: "辉逝",
		xinxhjsghuishi_info: "限定技，出牌阶段，你可选择一名角色。若你的体力上限不小于存活人数且其有未发动的觉醒技，则你令其中一个技能无视发动条件；否则其摸四张牌。",
		xinxhjstianyi: "天翊",
		xinxhjstianyi_info: `觉醒技，准备阶段，若场上的所有存活角色均于本局游戏内受到过伤害，则你加2点体力上限并回复1点体力，然后令一名角色获得技能${get.poptip("zuoxing")}。`,
		xinxhj_dc_zhaotongzhaoguang: "改赵统赵广",
		xinxhj_dc_zhaotongzhaoguang_prefix: "改",
		xinxhjyizan_use: "翊赞",
		xinxhjyizan_use_backup: "翊赞",
		xinxhjyizan_use_info: "你可以将两张牌当做任意基本牌使用或打出。",
		xinxhjdcqingren: "青刃",
		xinxhjdcqingren_info: "每个结束阶段，你可以摸X张牌（X为你本回合使用或打出基本牌的次数）。",
		xinxhjdclongyuan: "龙渊",
		xinxhjdclongyuan_info: "觉醒技。一名角色的回合结束时，若你本局游戏已发动过至少两次〖翊赞〗，你摸两张牌并加1点体力上限，将〖翊赞〗修改为“你可以将一张基本牌当任意基本牌使用或打出”。",
		xinxhj_ol_jsrg_zhujun: "改闪朱儁",
		xinxhj_ol_jsrg_zhujun_prefix: "改闪",
		xinxhjolfendi: "分敌",
		xinxhjolfendi_info: "你使用伤害牌指定唯一目标后，可以展示其任意张牌。若如此做，直到此【杀】结算结束，其只能使用或打出对应实体牌全为这些牌的牌，且此【杀】对其造成伤害后，你获得其区域内或弃牌堆中的这些牌。",
		xinxhjoljuxiang: "拒降",
		xinxhjoljuxiang_info: "每回合限一次，你于摸牌阶段外获得牌后，可以重铸这些牌，令当前回合角色出【杀】次数+X（X为你以此法重铸的牌数）。",
		xinxhj_pot_zhaoyun: "改势赵云",
		xinxhj_pot_zhaoyun_prefix: "改势",
		xinxhjpotwuyi: "武翊",
		xinxhjpotwuyi_info: "若你使用或打出过的基本牌牌名数不小于：1.每回合限一次，你可视为使用或打出一张任意【杀】或【闪】；2.你使用基本牌无次数限制；3.你使用基本牌无距离限制；4.当你获得或失去手牌后，将你的手牌数调整为4。",
		xinxhjpotcuifeng: "摧锋",
		xinxhjpotcuifeng_info: "每轮限两次，每回合结束时，你可视为对当前回合角色使用一张【决斗】且此【决斗】造成伤害+X（X为本回合所有角色使用或打出【杀】的次数）。",
		xinxhj_ol_sb_huangyueying: "改OL谋黄月英",
		xinxhj_ol_sb_huangyueying_prefix: "改OL谋",
		xinxhjolsblixian: "理贤",
		xinxhjolsblixian_info: "当你受到伤害后，你可以视为使用【无中生有】。当你以此法使用过三种不同牌名的锦囊牌后，此技能于你的结束阶段也可发动。",
		xinxhjolsbbingcai: "并才",
		xinxhjolsbbingcai_info: `每回合第一张基本牌被使用时，你可重铸一张牌。若两张牌均为伤害类或非伤害类，则此牌额外结算一次。然后若重铸的牌为锦囊牌，你为${get.poptip("xinxhjolsblixian")}添加一个牌名：【顺手牵羊】；【过河拆桥】。以上牌名均添加后，${get.poptip("xinxhjolsblixian")}于你的准备阶段也可发动。`,
		xinxhj_clan_yangxiu: "改族杨修",
		xinxhj_clan_yangxiu_prefix: "改族",
		xinxhjclanjiewu: "捷悟",
		xinxhjclanjiewu_info: "出牌阶段开始时，你可以令一名角色的手牌此阶段始终对你可见。然后你此阶段使用牌指定目标后，可以展示「捷悟」角色一张手牌，若：两张牌颜色相同，你摸一张牌。若此牌本回合以此法展示过的次数大于1，你将你与其之中手牌较多的角色一张牌置于牌堆顶。",//，若此牌本回合以此法展示过的次数大于1，你将你与其之中手牌较多的角色一张牌置于牌堆顶
		xinxhjclangaoshi: "高视",
		xinxhjclangaoshi_info: "结束阶段，你可以依次亮出牌堆顶的牌，直到你亮出了你本回合使用过的牌名，或亮出了至少X张牌（X为本回合你发动〖捷悟〗的次数），然后你可以使用亮出的牌，若你因此使用了所有亮出牌，你摸两张牌。",
		xinxhj_yangbiao: "改手杀杨彪",
		xinxhj_yangbiao_prefix: "改手杀",
		xinxhjzhaohan: "昭汉",
		xinxhjzhaohan_info: "锁定技，准备阶段，你加1点体力上限并回复1点体力。若为第5个及之后的准备阶段，你再受到1点无来源伤害。",//，你的第5-7个准备阶段开始时，你减1点体力上限。
		xinxhjrangjie: "让节",
		xinxhjrangjie_info: "当你受到1点伤害后，你可以选择一项并摸两张牌：获得牌堆或弃牌堆里你选择的类型的一张牌，或移动场上的一张牌。",
		xinxhjyizheng: "义争",
		xinxhjyizheng_info: "出牌阶段限一次，你可以和一名体力值不大于你的其他角色拼点。若你赢，其跳过下个摸牌阶段。若你没赢，其对你造成1点伤害。",
		xinxhj_wu_huangfusong: "改武皇甫嵩",
		xinxhj_wu_huangfusong_prefix: "改武",
		xinxhjdclianjie: "连捷",
		xinxhjdclianjie_info: "每回合每名角色限放置一次，你使用手牌指定目标后，若你此牌点数小于等于你的所有手牌，你可令一名角色将其一张点数最小的手牌置于牌堆底，然后你将手牌摸至体力上限，以此法获得的牌本回合无距离和次数限制。",
		xinxhjdcjiangxian: "将贤",
		xinxhjdcjiangxian_info: "限定技，出牌阶段，你可以获得以下效果直到本回合结束：当你使用因〖连捷〗获得的牌造成伤害时，此伤害+X（X为你本回合造成伤害的次数且至多为5）。",
		xinxhj_shen_jiangwei: "改神姜维",
		xinxhj_shen_jiangwei_prefix: "改神",
		xinxhjjiufa: "九伐",
		xinxhjjiufa_info: "当你每累计使用或打出至少九张不同牌时，你可以亮出牌堆顶的九张牌，选择并获得其中点数有重复的牌各一张，将其余牌置入弃牌堆。",
		xinxhjtianren: "天任",
		xinxhjtianren_info: "锁定技。①当一张牌不因使用而进入弃牌堆后，你获得1枚“天任”标记。②当你获得“天任”标记后，若你的“天任”数不小于X，则你移去X枚“天任”，加1点体力上限并摸两张牌（X为你的体力上限）。",
		xinxhjpingxiang: "平襄",
		xinxhjpingxiang_info: `限定技。出牌阶段，若你的体力上限大于⑨，则你可减⑨点体力上限，视为使用至多⑨张无距离次数的火【杀】。若如此做，你失去${get.poptip("xinxhjjiufa")}，并将手牌上限基数改为体力上限。`,
		xinxhj_mb_zerong: "改手杀笮融",
		xinxhj_mb_zerong_prefix: "改手杀",
		xinxhjmbfutu: "浮图",
		xinxhjmbfutu_info: "①一名角色的回合结束时，若你本回合造成的伤害值/令任意角色回复的体力值为全场最高，你将牌堆顶首张黑色/红色牌置于武将牌上，称为“业”。②你受到伤害时，可以弃置一张“业”并防止此伤害。",
		xinxhjmbjingtu: "净土",
		xinxhjmbjingtu_info: `限定技，出牌阶段，你可选择一项：1.获得所有黑色“业”并对一名角色造成等量伤害；2.获得所有红色“业”，令一名角色增加等量点体力上限并恢复等量体力；3.${get.poptip("rule_beishui")}，两种颜色的“业”数量相同。然后你失去〖浮图〗并获得${get.poptip("xinxhjmbfozong")}。`,
		xinxhjmbjiebian: "劫辩",
		xinxhjmbjiebian_info: "一名角色的出牌阶段结束时，若本阶段你未受到伤害，你可与当前回合角色或体力值最低的角色拼点（你因此拼点时可以使用“业”进行拼点），若你赢，你选择一项：1.对没赢的角色造成1点伤害并摸一张牌；2.令没赢的角色恢复1点体力，然后获得其至多两张牌。",
		xinxhjmbfozong: "佛宗",
		xinxhjmbfozong_info: "锁定技，与你因〖净土〗获得的牌颜色相同的手牌不计入手牌上限，造成伤害或回复体力时，数值+1并摸一张牌。",
		xinxhj_pot_heqi: "改势贺齐",
		xinxhj_pot_heqi_prefix: "改势",
		xinxhjpotshanxi: "闪袭",
		xinxhjpotshanxi_tag: "应机",
		xinxhjpotshanxi_info: `出牌阶段，你可将一张${get.poptip({
			id: "xinxhjpotshanxi_yingji",
			name: "应机牌",
			info: "每回合结束时，所有角色手牌中的应机牌会被置入弃牌堆。",
			type: "character",
		})}当【决斗】使用。`,
		xinxhjpotqizhou: "绮胄",
		xinxhjpotqizhou_info: `当有牌进入或离开你的场上后，你可将一名角色的两张牌标记为${get.poptip("xinxhjpotshanxi_yingji")}，若因此标记了【杀】，你摸两张牌。摸牌阶段，你额外摸两张${get.poptip("xinxhjpotshanxi_yingji")}。`,
		xinxhj_ol_liupi: "改刘辟",
		xinxhj_ol_liupi_prefix: "改",
		xinxhjolyicheng: "易城",
		xinxhjolyicheng_info: "出牌阶段限一次或结束阶段，你可以展示牌堆顶的X张牌（X为你的体力上限），然后你可以以任意手牌交换其中等量张牌，若这些牌的点数和因此增加，则你可以选择用所有手牌再次交换这些牌。",
		xinxhj_wu_zhugeliang: "改武诸葛亮",
		xinxhj_wu_zhugeliang_prefix: "改武",
		xinxhjdcjincui: "尽瘁",
		xinxhjdcjincui_info: "锁定技。①游戏开始时，你将手牌摸至七张。②准备阶段，你观看牌堆顶X张牌，将这些牌以任意顺序置于牌堆顶或牌堆底（X为你的体力值）。",
		xinxhjdcqingshi: "情势",
		xinxhjdcqingshi_info: "当你使用牌时，若你手牌中有同名牌且你本回合未因此牌名的牌发动过该技能，你可以选择一项：1.令此牌对其中一个目标角色造成的伤害+1；2.令任意名角色各摸一张牌；3.摸两张牌。",
		xinxhjdczhizhe: "智哲",
		xinxhjdczhizhe_clear: "invisible",
		xinxhjdczhizhe_info: "限定技，你可以选择至多两张手牌并复制之。当你使用或打出此复制牌结算结束后，你获得之，然后你本回合不能再使用或打出此牌。",
		xinxhj_shen_ganning: "改神甘宁",
		xinxhj_shen_ganning_prefix: "改神",
		xinxhjdrlt_poxi: "魄袭",
		xinxhjdrlt_poxi_info: "出牌阶段限一次，你可以观看一名其他角色的手牌，然后你可以弃置你与其手牌中的四张花色不同的牌。若如此做，根据此次弃置你的牌的数量执行以下效果：零张，你弃置一张牌；两张，你摸一张牌；三张，你回复1点体力；四张，你摸四张牌。",
		xinxhjdrlt_jieying: "劫营",
		xinxhjdrlt_jieying_info: "回合开始时，若场上没有拥有“营”标记的角色，你获得1个“营”标记；结束阶段，你可以将你的一个“营”标记交给一名角色；有“营”标记的角色<u>摸牌阶段多摸一张牌，出牌阶段使用【杀】的次数上限+1，手牌上限+1</u>。有“营”的一名角色出牌阶段结束时，若其不为你，其移去“营”标记，然后你可以获得其所有牌。若为你，你执行一次划线描述。",
		xinxhj_caoxi: "改曹羲",
		xinxhj_caoxi_prefix: "改",
		xinxhjgangshu: "刚述",
		xinxhjgangshu_info: "①当你使用非基本牌结算结束后，你可以令以下一项数值+1（每项至多加至5）：1.攻击范围；2.摸牌阶段的摸牌数；3.使用【杀】的次数上限。②你进入濒死时，重置你〖刚述①〗增加的所有数值。",
		xinxhjjianxuan: "谏旋",
		xinxhjjianxuan_info: "当你受到伤害后，你可以令一名角色摸一张牌，然后若其手牌数等于你〖刚述①〗中的任意一项对应的数值，其重复此流程。",
		xinxhj_clan_zhugezhan: "改族诸葛瞻",
		xinxhj_clan_zhugezhan_prefix: "改族",
		xinxhjclanchengwang: "承望",
		xinxhjclanchengwang_info: "转换技，每回合限一次。当你需要使用牌时（无懈可击除外），你可将手牌：阳，摸至全场最多，然后若你使用了牌，你可令一名角色弃置两张牌；阴，弃至全场最少（已是最少或无牌则不弃置），然后若你使用了牌，你可令一名角色摸两张牌。若你未使用牌，你与当前回合角色各失去1点体力。",
		xinxhj_re_wangji: "改手杀界王基",
		xinxhj_re_wangji_prefix: "改手杀界",
		xinxhjreqizhi: "奇制",
		xinxhjreqizhi_info: "蓄力技（2/3），出牌阶段，你可以消耗1点蓄力点令一名角色摸两张牌，然后本阶段你使用非虚拟的基本牌或普通锦囊牌指定目标后，你依次观看本阶段因此摸牌的角色的手牌并弃置其一张牌，若连续弃置了同类型的即时牌，你可以选择视为使用其中一张牌。",
		xinxhjrejinqu: "进趋",
		xinxhjrejinqu_info: "锁定技，你每使用两张非虚拟的基本牌或普通锦囊牌后，你令一名拥有蓄力技的角色获得1点蓄力点；结束阶段，你摸X张牌（X为本回合你蓄力点点数存在过的最高值）。",
		xinxhj_zhugezhan: "改诸葛瞻",
		xinxhj_zhugezhan_prefix: "改",
		xinxhjzuilun: "罪论",
		xinxhjzuilun_info: "结束阶段，你可以观看牌堆顶五张牌，你每满足以下一项便保留一张，然后以任意顺序放回其余的牌：1.你于此回合内造成过伤害；2.你于此回合内未弃置过牌；3.手牌数不为全场最多。若均不满足，你与一名其他角色失去1点体力。",
		xinxhjfuyin: "父荫",
		xinxhjfuyin_info: "锁定技，你每回合第一次成为【杀】或【决斗】的目标后，此牌对你无效。",
		xinxhj_xin_zhonghui: "改界钟会",
		xinxhj_xin_zhonghui_prefix: "改界",
		xinxhjxinquanji: "权计",
		xinxhjxinquanji_info: "①当你造成或受到1点伤害后，或其他角色不因你的赠予或交给而得到你的牌后，你可以摸一张牌，然后当前回合角色将一张牌置于你的武将牌上，称为“权”。②你的手牌上限+X（X为“权”的数量）。",
		xinxhjxinzili: "自立",
		xinxhjxinzili_info: `觉醒技。每个准备阶段，若你的“权”数大于2，则你回复1点体力，获得${get.poptip("xinxhjxinpaiyi")}。`,
		xinxhjxinpaiyi: "排异",
		xinxhjxinpaiyi_backup: "排异",
		xinxhjxinpaiyi_info: "出牌阶段每项各限一次，你可使用一张“权”并选择一项：①摸X张牌。②对一名角色造成1点伤害。（X为“权”数，至多为3）",
		xinxhj_zhouchu: '改手杀周处',
		xinxhj_zhouchu_prefix: '改',
		xinxhjxianghai: "乡害",
		xinxhjxianghai_info: "锁定技，你/其他角色的手牌上限+1/-1。你手牌区的装备牌均视为【酒】，你使用牌无距离限制。",
		xinxhjchuhai: "除害",
		xinxhjchuhai_info: "①出牌阶段限一次，你可以摸两张牌，然后和一名其他角色拼点。若你赢，则你观看其手牌，并从牌堆/弃牌堆中获得其手牌中包含的类型的牌各一张，且当你于此阶段内对其造成伤害后，你将牌堆/弃牌堆中的一张装备牌置于你的一个空置装备栏内。②当你因发动〖除害①〗而展示拼点牌时，你令此牌的点数+X，且可突破K点（X=(5-你装备区的牌数)）。",
		xinxhjrechuhai: "除害",
		xinxhjrechuhai_info: `使命技。<font color=#40DDB3>①出牌阶段限一次，你可以摸两张牌，然后和一名其他角色拼点。若你赢，则你观看其手牌，并从牌堆/弃牌堆中获得其手牌中包含的类型的牌各一张，且当你于此阶段内对其造成伤害后，你将牌堆/弃牌堆中的一张装备牌置于你的一个空置装备栏内。②当你因发动〖除害①〗而展示拼点牌时，你令此牌的点数+X，且可突破K点（X=(5-你装备区的牌数)）。</font>③使命：当有装备牌进入你的装备区后，若你本局装备区进入过至少三张牌，则你将体力值回复至上限，失去〖乡害〗并获得保留绿色描述的〖除害〗和${get.poptip("xinxhjzhangming")}。④失败：当你因发动〖除害①〗发起的拼点没赢时，若你的最终点数不大于6，则你触发使命失败分支。`,
		xinxhjzhangming: "彰名",
		xinxhjzhangming_info: "锁定技。①你使用的黑色牌不能被其他角色响应。②每回合限一次，当你对其他角色造成伤害时，你随机弃置其一张手牌，然后你从牌堆或弃牌堆中获得与其弃置牌类型不同类型的牌各一张（若其没有手牌，则你改为从牌堆或弃牌堆中获得所有类型牌各一张），且以此法得到的牌不计入手牌上限。",
		xinxhjollongdan: '龙胆',
		xinxhjollongdan_info: `你可以将一张【杀】当做【闪】、【闪】当做【杀】、【酒】当做【桃】、【桃】当做【酒】使用或打出。`,
		xinxhjchongzhen: '冲阵',
		xinxhjchongzhen_info: `你使用或打出【杀】【闪】/【桃】【酒】时，可以获得对方的一张牌/摸一张牌（若为转化牌，上述效果翻倍）。`,
		xinxhj_sp_zhaoyun: '改SP赵云',
		xinxhj_sp_zhaoyun_prefix: '改SP',
		xinxhj_pot_sunchen: "改势孙綝",
		xinxhj_pot_sunchen_prefix: "改势",
		xinxhjpotnigu: "逆固",
		xinxhjpotnigu_info: "出牌阶段限一次，你可以弃置任意张花色不同的牌，令攻击范围内的角色同时选择是否交给你一张牌，然后你本回合造成的下X次伤害+1（X为选择不交给你牌的角色数）。",
		xinxhjpotlulian: "戮连",
		xinxhjpotlulian_info: `锁定技，你使用手牌结算后，若你没有此类别的手牌，且有目标角色：体力值小于等于你，横置此牌所有目标；装备区牌数小于等于你，你摸一张牌。${get.poptip("rule_chengshi")}：你可以对一名体力值不为最小的角色造成1点火焰伤害。`,
		xinxhj_guozhao: "改郭照",
		xinxhj_guozhao_prefix: "改",
		xinxhjpianchong: "偏宠",
		xinxhjpianchong_info: "摸牌阶段开始时，你可放弃摸牌。若如此做，你从牌堆中获得一张红色牌和一张黑色牌。然后你选择一种颜色。直到你下回合开始时，当你失去该颜色的一张牌后，你摸一张牌。",
		xinxhjzunwei: "尊位",
		xinxhjzunwei_backup: "尊位",
		xinxhjzunwei_info: "出牌阶段限一次，你可选择本局游戏内未选择过的一项：①若你已受伤，则你可以选择一名体力值大于你的其他角色，你将体力值回复至X（X为你的体力上限与其体力值中的较小值）②选择一名手牌数大于你的其他角色，你将手牌数摸至与其相同（至多摸五张）③选择一名装备区内牌数大于你的其他角色。你令X=1。若你装备区内的('equip'+X)栏为空，则你使用牌堆中的一张副类别为('equip'+X)，且能对自己使用的装备牌。你令X+1。若X不大于5，且你装备区内的牌数仍小于目标角色，则你重复此流程。④选择一名体力上限大于你的其他角色，你将体力上限调整至与其相同。",
		xinxhj_dc_zhangyì: "改新杀张翼",
		xinxhj_dc_zhangyì_prefix: "改新杀",
		xinxhjdcmurui: "暮锐",
		xinxhjdcmurui_info: "你可于以下时机点摸一张牌并使用一张牌：1、每轮开始时；2、每轮结束时；3、你的回合开始时。若此牌造成了伤害，则你摸两张牌并删除对应选项。均删除后，你将“你受到伤害后、出牌阶段限一次、回合结束时”依次填入。",
		xinxhjdcaoren: "鏖刃",
		xinxhjdcaoren_info: `每轮限X次（X为“暮锐”中已删除选项数），你使用${get.poptip("xinx_jishipai")}结算完毕后，可将之收回手牌。`,
		xinxhj_pot_xiaoqiao: "改势小乔",
		xinxhj_pot_xiaoqiao_prefix: "改势",
		xinxhjpotheyun: "合韵",
		xinxhjpotheyun_info: "出牌阶段限两次，你可以选择一名与你有相同技能的角色，然后你失去一个技能并令其摸两张牌或回复1点体力。",
		xinxhjpotyinhui: "音洄",
		xinxhjpotyinhui_info: "每轮开始时，你可以失去因此获得的技能（若无则跳过），然后获得一名其他角色的两个技能。",
		xinxhj_clan_luyusheng: "改族陆郁生",
		xinxhj_clan_luyusheng_prefix: "改族",
		xinxhjclanshixi: "拾昔",
		xinxhjclanshixi_info: "你可以将一种花色的所有牌置入弃牌堆，视为使用你本局游戏首次使用的此花色单目标普通锦囊牌。",
		xinxhjclanjianbai: "坚白",
		xinxhjclanjianbai_info: "锁定技，当你每回合首次使用一种类别的牌后，你选择一种花色的所有牌，然后重铸所有其余花色的牌；当前回合结束时，你可以交给一名角色一张牌，然后摸X张牌（X为此牌本回合被选择的次数）。",
		xinxhj_sxrm_jiahua: "改嗔贾华",
		xinxhj_sxrm_jiahua_prefix: "改嗔",
		xinxhjsxrmfubei: "伏备",
		xinxhjsxrmfubei_info: "出牌阶段限一次，你可以将手牌摸至体力上限，然后可将两张牌正面朝上置于牌堆顶前十张的任意位置（对其他角色可见）；每名角色回合结束时，若牌堆顶的牌正面朝上，你可以对其造成1点伤害。",
		xinxhjsxrmdancui: "殚瘁",
		xinxhjsxrmdancui_info: `${get.poptip("sxrm_qidingSkill")}。当你造成伤害时，你可以弃置两张牌（无牌则不弃，不足则全弃），令此伤害+1。`,
		xinxhj_sxrm_sunshangxiang: "改嗔孙尚香",
		xinxhj_sxrm_sunshangxiang_prefix: "改嗔",
		xinxhjsxrmjiaozong: "骄纵",
		xinxhjsxrmjiaozong_info: "准备阶段或当你成为【杀】的目标后，你可以移动场上一张牌（替换原装备），以此法区域被置入牌的其他角色本回合不能使用与之颜色相同的牌且受到的伤害+1。",
		xinxhjsxrmfusui: "妇随",
		xinxhjsxrmfusui_info: `限定技，出牌阶段，你可以选择一名其他角色的一个非标签技能，你令其失去此技能，然后你与其获得${get.poptip("xinxhjsxrmbiyi")}并防止你们本轮受到的伤害。`,
		xinxhjsxrmbiyi: "比翼",
		xinxhjsxrmbiyi_info: `转换技。你视为拥有：阳：因${get.poptip("xinxhjsxrmfusui")}失去的技能；阴：${get.poptip("xiaoji")}。当你发动当前分支的对应技能时，切换本技能状态。`,
		xinxhjxiaoji: '枭姬',
		xinxhjxiaoji_info: "当你失去一张装备区内的牌后，你可以摸两张牌。",
		xinxhj_sxrm_lusu: "改嗔鲁肃",
		xinxhj_sxrm_lusu_prefix: "改嗔",
		xinxhjsxrmwanli: "万利",
		xinxhjsxrmwanli_info: "①首轮开始时，你可以交给一名其他角色任意张牌并摸两张牌，若如此做，第五轮结束时，其交给你三倍数量的牌（不足则全给并失去所有技能）。②摸牌阶段，若你因〖万利①〗选择的角色已还牌或死亡，你多摸三张牌。",
		xinxhjsxrmlishui: "理说",
		xinxhjsxrmlishui_info: `当你成为黑色牌的目标后，你可以摸一张牌并与一名未还牌的因〖万利①〗选择的角色拼点：若你赢，其提前一轮还牌，若〖万利①〗轮数小于当前轮数，其执行〖万利①〗的还牌效果。`,
		xinxhj_v_dongzhuo: "改威董卓",
		xinxhj_v_dongzhuo_prefix: "改",
		xinxhjguangyong: "犷勇",
		xinxhjguangyong_info: "锁定技。当你使用牌指定第一个目标后，若目标：包含你，你摸一张牌并增加1点体力上限；包含其他角色，你获得其中一名目标角色一张牌，然后若你已受伤，你减少1点体力上限（至多减至1）。",
		xinxhjjuchui: "据陲",
		xinxhjjuchui_info: "连招技（装备牌+锦囊牌）。你可以选择其中一个目标角色，若其体力上限不大于你，则你令其失去或回复1点体力；若其体力上限大于你，则你选择一个类别，从牌堆中获得一张此类别的牌，其本回合不能使用此类别的牌。",
		xinxhj_xukun: "改徐琨",
		xinxhj_xukun_prefix: "改",
		xinxhjfazhu: "筏铸",
		xinxhjfazhu_info: "准备阶段，你可以重铸你的区域内至多三张牌并摸等量张牌，然后将重铸的牌交给至多等量名角色各一张，这些角色可以依次视为使用一张无距离限制的【杀】。",
		xinxhj_pot_zhouyu: "改势周瑜",
		xinxhj_pot_zhouyu_prefix: "改势",
		xinxhjchiyun: "炽沄",
		xinxhjchiyun_info: "你每阶段首次获得牌后，可交给一名其他角色任意张手牌，其选择一项：1.其展示所有与这些牌颜色相同的手牌，你对其造成1点火焰伤害；2.你摸两张牌，其进入连环状态。",
		xinxhjyanhui: "焰洄",
		xinxhjyanhui_info: "你使用牌指定目标后，可展示一名目标角色的一张手牌，若此牌本回合已被展示过，你弃置之。此阶段结束时（不可叠加），你获得本回合因此弃置过的牌并选择一项：1.对一名本阶段因此被弃置过牌的角色造成1点火焰伤害；2，摸X张牌（X为本回合被展示过牌的角色数）。",
		xinxhjfentao: "焚涛",
		xinxhjfentao_info: "锁定技，有连环状态的其他角色受到火焰伤害时，其选择一项：1.此次传导中的伤害+1；2.其弃置一半牌（向上取整），此伤害结算后其进入连环状态。",
		xinxhjxiongzi: "雄姿",
		xinxhjxiongzi_info: `限定技，准备阶段，你可令${get.poptip("xinxhjchiyun")}、${get.poptip("xinxhjfentao")}的选项由你选择，并摸两张牌。`,
		xinxhj_dc_shen_caopi: "改新杀神曹丕",
		xinxhj_dc_shen_caopi_prefix: "改新杀|神",
		xinxhjyinzhi: "阴鸷",
		xinxhjyinzhi_info: "出牌阶段限一次，你可以选择一名其他角色并摸X张牌，该角色所有非锁定技失效直至其出牌阶段开始，且在此期间，其每次使用或打出手牌后你摸X张牌（X为本局游戏你对其发动〖阴鸷〗的次数且至多为3）。然后其回合内只能使用或打出本回合获得的牌，若其于回合内对你造成伤害，则此效果消失。",
		xinxhjkeming: "刻名",
		xinxhjkeming_info: "当你受到其他角色造成的伤害后，若其武将牌上有此时机触发的技能，则你可以触发此技能，若没有，则你可随机触发一个此时机的技能。当你对其他角色造成伤害后，该角色下次发动准备阶段、结束阶段或出牌阶段内发动的技能后，若该角色因此技能摸牌或使用了牌，你可以摸等量同名牌（至多为5）。",
		xinxhj_pot_xinxianying: "改势辛宪英",
		xinxhj_pot_xinxianying_prefix: "改势",
		xinxhjpotjiejie: "诫节",
		xinxhjpotjiejie_info: `每名角色的出牌阶段限一次，当前回合角色可以令你观看其手牌，然后你可以选择一种花色，若其手牌：1.包含此花色，其本回合使用此花色的牌无次数限制，然后弃置其余花色的手牌；2.不包含此花色，其获得此花色的一张牌。若其本轮以此法向你展示牌所包含的花色为唯一最多，你对其发动一次${get.poptip("xinxhjpotqingshi")}。`,
		xinxhjpotqingshi: "清识",
		xinxhjpotqingshi_info: "当你受到伤害后，你可选择一名角色，然后若你与其阵营：相同：你与其各摸一张牌；不同：你弃置其一张牌。",
		xinxhj_xurong: '改徐荣',
		xinxhj_xurong_prefix: '改',
		xinxhjxionghuo: '凶镬',
		xinxhjxionghuo_info: '游戏开始时，你获得3枚“暴戾”标记。出牌阶段，你可以交给一名其他角色至多3枚“暴戾”标记。当你对有“暴戾”标记的其他角色造成伤害时，你令此伤害+1。有“暴戾”标记的其他角色的出牌阶段开始时，你可以选择等量项令其执行，然后其移去等量“暴戾”标记：1.受到1点火焰伤害且本回合不能使用【杀】；2.失去1点体力且本回合手牌上限-1；3.你获得其区域内两张牌。',
		xinxhjshajue: '杀绝',
		xinxhjshajue_info: '锁定技，有角色进入濒死状态时，你获得1枚“暴戾”标记。然后若其体力值小于0，你再获得1枚“暴戾”标记并获得使其进入濒死状态的牌。',
		xinxhj_dc_sb_xusheng_prefix: "改新杀谋",
		xinxhj_dc_sb_xusheng: "改新杀谋徐盛",
		xinxhjsbqinqiang: "勤强",
		xinxhjsbqinqiang_info: "每回合每项限一次，你使用手牌时，可选择一项：1.令此牌伤害+X；2.摸X张牌。（X为你本回合此前与此牌连续使用同颜色的牌数+1）",
		xinxhjsbyizhen: "疑阵",
		xinxhjsbyizhen_info: "当你受到伤害后，你可以与伤害来源同时观看的对方手牌并弃置其中一张牌，若这两张牌颜色或类型相同，则你获得之。",
		xinxhj_caobuxing: "改曹不兴",
		xinxhj_caobuxing_prefix: "改",
		xinxhjmoying: "墨影",
		xinxhjmoying_info: "每回合限一次，当你于回合外不因使用而失去单一一张牌后，你可以选择一个花色和与此牌点数差绝对值不超过2的点数，然后获得牌堆中所有与此牌花色点数相同的牌。",
		xinxhjjuanhui: "绢绘",
		xinxhjjuanhui2: "绢绘",
		xinxhjjuanhui2_backup: "绢绘",
		xinxhjjuanhui_info: '结束阶段，你可以选择一名其他角色。记录该角色下回合的出牌阶段里使用的基本牌和普通锦囊牌（每种牌名限记一次），你的下回合出牌阶段，可将一张手牌当这些牌里的任意一张牌使用（每张限使用一次，且【杀】不计次数）。当"绢绘"的牌全部用完时，你回复1点体力并摸三张牌。',
		xinxhj_mazhong: "改马忠",
		xinxhj_mazhong_prefix: "改",
		xinxhjfuman: "抚蛮",
		xinxhjfuman2: "抚蛮",
		xinxhjfuman_info: `①出牌阶段每名角色限一次，你可以将一张牌交给一名角色并标记为“抚蛮”且此牌视为火【杀】（无距离次数限制）。②一名角色使用或打出“抚蛮”牌结算结束后，你与其各摸一张牌（若此牌造成过伤害，则改为各摸两张牌），然后其可以视为使用此底牌，若因此令一名角色进入濒死状态，你可以对其发动${get.poptip("xinxhjfuman")}①。`,
		xinxhj_zhenghun: "改郑浑",
		xinxhj_zhenghun_prefix: "改",
		xinxhjqiangzhi: "强峙",
		xinxhjqiangzhi_info: "出牌阶段限一次。你可以弃置你和一名其他角色的共计三张牌。然后若你与其之中有角色因此失去了三张牌，该角色对另一名角色造成1点伤害。",
		xinxhjpitian: "辟田",
		xinxhjpitian_info: "①当你的牌被弃置后，或当你受到伤害后，你增加等量手牌上限。②每回合限一次，结束阶段或当你受到伤害后，若你的手牌数小于手牌上限，你可以摸至手牌上限（至多摸五张）。",
		xinxhj_v_caopi: "改威曹丕",
		xinxhj_v_caopi_prefix: "改",
		xinxhjdianlun: "典论",
		xinxhjdianlun_info: "出牌阶段限一次，你可以弃置任意张点数差相同（即等差数列）的手牌，然后摸等量的牌，这些牌本回合无距离和次数限制。",
		xinxhjdianlun_infox: "你弃置至多三张点数差相同（即等差数列）的手牌，然后摸等量的牌，这些牌本回合无距离和次数限制。",
		xinxhjjiwei: "极威",
		xinxhjjiwei_info: `其他角色出牌阶段限一次，其可以交给你一张手牌并摸一张牌，然后你可令其发动一次至多弃置三张牌的${get.poptip("xinxhjdianlun")}。`,
		xinxhjsugang: "肃纲",
		xinxhjsugang_info: "出牌阶段开始时，你可以进行判定并获得生效的判定牌，然后你选择至多两项：1.此牌本回合可以当任意伤害牌使用；2.展示一张手牌，然后本回合所有其他角色均只能使用判定结果与展示牌点数之间的手牌；3.本回合获得〖行殇〗且〖典论〗中的“等量”改为“两倍”。",
		xinxhj_zhugejing: "改诸葛京",
		xinxhj_zhugejing_prefix: "改",
		xinxhjyanzuo: "研作",
		xinxhjyanzuo_info: "出牌阶段限一次，你可以将一张牌置于武将牌上，然后视为使用一张“研作”中包含的基本牌或普通锦囊牌（无距离次数限制）。",
		xinxhjzuyin: "祖荫",
		xinxhjzuyin_info: "锁定技，你成为其他角色使用【杀】或普通锦囊牌的目标后，若你有与此牌同名的“研作”牌，令此牌无效并弃置所有同名“研作”牌；否则令〖研作〗发动次数+1（至多为3），然后从牌堆或弃牌堆中将一张同名牌作为“研作”牌置于武将牌上。",
		xinxhjpijian: "辟剑",
		xinxhjpijian_info: "锁定技，结束阶段，若你的“研作”牌数不小于存活人数，你可以获得其中至多两张牌并弃置其余牌，对一名角色造成2点伤害。",
		xinxhj_ndc_sb_luxun: "改新杀谋陆逊",
		xinxhj_ndc_sb_luxun_prefix: "改新杀谋",
		xinxhjjunmou: "隽谋",
		xinxhjjunmou_info: "转换技。①游戏开始时，你可以转换此技能状态；②一张牌结算结束后，若此牌的目标包括你，你可以选择一张手牌，阳：此牌视为无距离次数限制的火【杀】并摸一张牌；阴：令你此颜色的当前手牌不计入手牌上限并可横置一名角色。若如此做，你可摸两张牌并令此技能本阶段失效。",
		xinxhj_ol_qiaoxuan: "改OL桥玄",
		xinxhj_ol_qiaoxuan_prefix: "改OL",
		xinxhjtingji: "霆击",
		xinxhjtingji_info: "锁定技，你的回合内，其他角色视为在你攻击范围内，且不能响应牌。",
		xinxhjxuanliu: "旋流",
		xinxhjxuanliu_info: "回合结束时，你可以指定一名角色，其摸一张牌并可使用一张手牌。若其使用的牌与你出牌阶段使用过的牌同名，其重复此流程。",
		xinxhj_clan_wangshen: "改族王沈",
		xinxhj_clan_wangshen_prefix: "改族",
		xinxhjclananran: "岸然",
		xinxhjclananran_info: "准备阶段或当你受到伤害后，你可以选择一项：①摸X张牌；②令一名其他角色摸X张牌。以此法获得牌的角色本回合使用的下一张牌不能为这些牌。（X为此技能发动次数且至多为5）",
		xinxhjclangaobian: "告变",
		xinxhjclangaobian_info: "锁定技，其他角色的回合结束时，若本回合仅有一名角色受伤，则令其选择一项：①使用本回合进入弃牌堆的一张黑色【杀】；②失去1点体力。",
		xinxhj_sb_zhuran: "改谋朱然",
		xinxhj_sb_zhuran_prefix: "改谋",
		xinxhjsbzhenwei: "镇围",
		xinxhjsbzhenwei_info: "出牌阶段限一次，你可以选择一名其他角色，与其同时选择是否弃置任意张牌。然后你可以选择至多X项执行（X为你弃置牌对比其弃置牌不小于的条件数：1.牌数；2.花色数）：1.对其造成1点伤害；2.摸三张牌。",
		xinxhjsbheyuan: "合援",
		xinxhjsbheyuan_info: `结束阶段，你可以选择一名角色并弃置X张牌（X为你上次发动${get.poptip("xinxhjsbzhenwei")}时弃置的牌数），令其执行${get.poptip("xinxhjsbzhenwei")}最后执行的一项，且此后你对除其以外的角色发动${get.poptip("xinxhjsbzhenwei")}时，该角色可以同时弃置牌（这些牌在“镇围”比较条件时算作你弃置的牌）。`,
		xinxhj_clan_lujing: "改族陆景",
		xinxhj_clan_lujing_prefix: "改族",
		xinxhjclantanfeng: "探锋",
		xinxhjclantanfeng_info: "出牌阶段限一次，你可以视为对一名角色使用一张无视防具且不计次数的【杀】。若此【杀】造成伤害，你摸X张牌（X为你与其装备区牌数之和）；否则其可对你使用一张【杀】。",
		xinxhjclanjuewei: "绝围",
		xinxhjclanjuewei_info: "你不因本技能使用伤害牌指定目标后，或你成为伤害牌的目标后，你可选择一项：1.重铸一张牌，于此牌结算完成后视为对一名不为你的目标角色使用此牌；2.收回一张装备牌，令此牌无效。",
		xinxhj_star_sunshangxiang: "改星孙尚香",
		xinxhj_star_sunshangxiang_prefix: "改星",
		xinxhjsaying: "飒影",
		xinxhjsaying_info: "每回合每种牌名限一次，当你需要使用【杀】或【闪】时，你可以使用一张装备牌，视为使用之；你需要使用【桃】或【酒】时，你可以收回装备区里的一张牌，视为使用之。",
		xinxhjjiaohao: "骄豪",
		xinxhjjiaohao_info: "出牌阶段限一次，你可以从牌堆或弃牌堆中获得一张装备牌并拼点，然后你可令赢的角色获得拼点牌或令其视为使用一张【杀】。",
		xinxhjylyg_xuhuang: "改雁翎徐晃",
		xinxhjylyg_xuhuang_prefix: "改雁翎",
		xinxhjyl_duanliang: "断粮",
		xinxhjyl_duanliang_info: "你可以将一张黑色牌当无距离限制的【兵粮寸断】使用并摸一张牌。",
		xinxhjyl_zier: "辎饵",
		xinxhjyl_zier_info: "当一名角色跳过一个阶段后，你可以记录此阶段。每轮限一次，一名角色回合开始时，你可以将其本回合的一个阶段改为你记录过的阶段，然后清除对应记录阶段。",
		xinxhj_guigu: "改眭固",
		xinxhj_guigu_prefix: "改",
		xinxhj_tuntian: "屯犬",
		xinxhj_tuntian_info: `锁定技，准备阶段，你令你摸牌数、手牌上限+1直到你发动${get.poptip("xinxhj_qianjun")}。`,
		xinxhj_qianjun: "迁军",
		xinxhj_qianjun_info: `限定技，出牌阶段，你可以与一名其他角色交换座次，然后你回复1点体力并获得${get.poptip("sbluanji")}。`,
		xinxhj_xushao: "改许劭",
		xinxhj_xushao_prefix: "改",
		xinxhjpingjian: "评荐",
		xinxhjpingjian_use: "评荐",
		xinxhjpingjian_info: "准备或结束阶段/当你受到或造成伤害后/出牌阶段限一次，你可以令系统随机检索出三张拥有发动时机为对应时机技能的武将牌。然后你可以选择尝试发动其中一个技能。",
		xinxhj_star_zhanghe: "改星张郃",
		xinxhj_star_zhanghe_prefix: "改星",
		xinxhjjunxi: "峻袭",
		xinxhjjunxi_info: "出牌阶段开始时，你可选择一名其他角色并记录你的手牌数；此阶段结束时，该角色须弃置任意张牌并失去任意点体力（弃置牌数与体力值之和为X），若X大于0，你摸两张牌（X为你当前手牌数与记录值的差值）。",
		xinxhjjixian: "机先",
		xinxhjjixian_info: "若你回合的第一个出牌阶段没有使用基本和锦囊牌，则出牌阶段结束后你可以执行一个额外的出牌阶段，此阶段你不能使用装备牌。",
		xinxhj_clan_xunchen: "改族荀谌",
		xinxhj_clan_xunchen_prefix: "改族",
		xinxhjsankuang: "三恇",
		xinxhjsankuang_info: "当你每回合第一次使用一种类别的牌后，你可以令一名其他角色交给你至少X张牌，然后其于处理区内获得你使用的牌对应的所有实体牌（X为以下条件中其满足的项数：场上有牌、已受伤、体力值不大于手牌数）。",
		xinxhjbeishi: "卑势",
		xinxhjbeishi_info: `锁定技。当一名角色失去最后的手牌后，若你对其发动过${get.poptip("clansankuang")}，你回复1点体力或摸两张牌。`,
		xinxhj_sb_pangtong: "改新杀谋庞统",
		xinxhj_sb_pangtong_prefix: "改新杀谋",
		xinxhjsbyinmou: "寅谋",
		xinxhjsbyinmou_info: "转换技，①游戏开始时，你可以转换此技能状态；②回合结束时，若本回合有角色失去手牌数不小于其当前手牌数，你可观看牌堆顶三张牌并交给其中一名角色其中一张，此牌离开其手牌区时，阳：摸体力值张牌（至多摸五）；阴：其弃置体力值张手牌。",
		xinxhjsbyinmou_shadow: "<span style='text-shadow:rgba(0, 183, 255, 1) 0 0 2px, rgba(0, 183, 255, 1) 0 0 2px, rgba(0, 183, 255, 1) 0 0 2px, rgba(0, 183, 255, 1) 0 0 2px, black 0 0 1px'>寅谋</span>",
		xinxhjsbhongce: "宏策",
		xinxhjsbhongce_info: "①每轮开始时，你令一名角色选择一项执行：1.弃置半数手牌（向上取整）并获得等量张伤害牌，视为使用一张【杀】；2.重铸一张手牌，视为使用一张单目标普通锦囊牌；3.摸三张牌且这些牌不计入手牌上限。②出牌阶段限一次，你可令一名角色执行你〖宏策①〗最近选择的项。",
		xinxhj_dc_caoshuang: "改新杀谋曹爽",
		xinxhj_dc_caoshuang_prefix: "改新杀谋",
		xinxhjjianzhuan: "渐专",
		xinxhjjianzhuan_info: "锁定技。①当你使用牌时，你选择此阶段未执行过的一项执行：⒈令一名其他角色弃置X张牌；⒉摸X张牌；⒊重铸X张牌；⒋弃置X张牌（X为此技能于本阶段的发动次数）。②出牌阶段结束时，若你本阶段执行过〖渐专①〗的所有选项且〖渐专①〗剩余选项数大于1，则你随机移除〖渐专①〗的一项。",
		xinxhjjianzhuanre: "渐专·改",
		xinxhjjianzhuanre_info: "锁定技。①当你使用牌时，你选择此阶段未执行过的一项执行：⒈令一名其他角色弃置X张牌；⒉摸X张牌；⒊重铸X张牌；⒋弃置X张牌（X为此技能于本阶段的发动次数）。",
		xinxhjjianzhuan_faq: "渐专概率",
		xinxhjjianzhuan_faq_info: "<br>当系统随机选择要删除的选项时，“弃置X张牌”的选项概率固定为90%；剩余选项平分剩余的10%概率。<br>如第一次删除时，删除弃牌选项概率为90%，其余三个选项被删除的概率均为3.33%，若删除了非弃牌选项，第二次删除时，删除弃牌选项的概率依旧是90%，其余两个选项被删除的概率均为5%。",
		xinxhjfanshi: "返势",
		xinxhjfanshi_info: `觉醒技，结束阶段，若〖渐专①〗剩余选项数小于3，则你执行三次X视为1的剩余选项，然后增加2点体力上限并回复2点体力，修改${get.poptip("xinxhjjianzhuan")}并获得${get.poptip("xinxhjfudou")}。`,
		xinxhjfudou: "覆斗",
		xinxhjfudou_info: "当你使用黑色牌/红色牌指定唯一目标后，若该角色不为你，且其于本局游戏对你/未对你造成过伤害，则你可以与其各失去1点体力/各摸一张牌。",
		xinxhj_friend_shitao: "改友石韬",
		xinxhj_friend_shitao_prefix: "改友",
		xinxhjqinying: "钦英",
		xinxhjqinying_info: "出牌阶段限一次，你可以重铸任意张牌，视为使用一张【决斗】。此【决斗】结算流程中限X次（X为你以此法重铸的牌数），你或目标角色可以弃置自己区域里的一张牌，视为打出一张【杀】。",
		xinxhjlunxiong: "论雄",
		xinxhjlunxiong_info: "当你造成或受到伤害后，你可以弃置手牌中点数最大的牌并摸三张牌，本轮你再次发动此技能弃置牌的点数须大于等于此牌的点数。",
		xinxhj_friendgongli_shitao: "共砺",
		xinxhj_friendgongli_shitao_info: "锁定技，游戏开始时，你为〖钦英〗减少一个可弃置类别。",
		xinxhj_yj_ganning: "改☆甘宁",
		xinxhj_yj_ganning_prefix: "改☆",
		xinxhjjinfan: "锦帆",
		xinxhjjinfan_gain: "锦帆",
		xinxhjjinfan_info: "准备阶段或弃牌阶段开始时，你可将至多四张手牌置于武将牌上，称为“铃”。你可以如手牌般使用或打出“铃”。当有“铃”移动到处理区后，你从牌堆中获得与“铃”花色相同的一张牌。",
		xinxhjsheque: "射却",
		xinxhjsheque_info: "一名其他角色的准备阶段开始时，若其装备区内有牌，则你可以对其使用一张【杀】（无距离关系的限制且无视防具）。",
		xinxhj_duanjiong: "改段颎",
		xinxhj_duanjiong_prefix: "改",
		xinxhjsaogu: "扫谷",
		xinxhjsaogu_info: "转换技。①出牌阶段，你可以，阳：弃置两张牌，然后使用其中的【杀】；阴：摸两张牌并弃置一张牌。②结束阶段，你可以重铸一张牌令一名其他角色执行你当前〖扫谷①〗的分支。",
		xinxhj_haopu: "改郝普",
		xinxhj_haopu_prefix: "改",
		xinxhjzhenying: "镇荧",
		xinxhjzhenying_info: "出牌阶段限两次。你可以选择一名其他角色，你与其同时将手牌摸或弃置至至多两张。然后你与其中手牌数较少的角色视为对另一名角色使用一张【决斗】。",
		xinxhj_jushou: "改手杀界沮授",
		xinxhj_jushou_prefix: "改手杀界",
		xinxhjjianying: "渐营",
		xinxhjjianying_info: "①当你使用与你使用的上一张牌类型或花色相同的牌时，你可以摸一张牌。②出牌阶段限一次，你可以将一张牌当做任意基本牌使用（无次数限制且不计入次数）。若你于此阶段内使用的上一张牌有花色，则此牌的花色视为上一张牌的花色。",
		xinxhj_caoying: "改曹婴",
		xinxhj_caoying_prefix: "改",
		xinxhjlingren: "凌人",
		xinxhjlingren_info: `每回合限一次，当你伤害牌时，你可以猜测其中一个目标的手牌中是否有基本牌、锦囊牌或装备牌，若至少猜对：一项，本回合你下次对其伤害+1；两项，此牌不计入次数且你摸两张牌；三项，你获得${get.poptip("new_rejianxiong")}${get.poptip("rexingshang")}直到你下回合开始。`,
		xinxhjfujian: "伏间",
		xinxhjfujian_info: "锁定技，准备阶段，你可以观看一名其他角色的手牌并获得其中一张。",
		xinxhj_mb_shen_machao_prefix: "改手杀神",
		xinxhj_mb_shen_machao: "改手杀神马超",
		xinxhjyuli: "驭雳",
		xinxhjyuli_info: "锁定技，1.你造成的伤害改为雷电伤害，已是雷电伤害则伤害+1；2.你受到雷电伤害时，防止之并摸等量牌。",
		xinxhjtingwei: "霆威",
		xinxhjtingwei_info: "你使用非装备牌指定目标后，可获得4个“霆”标记并选择一名目标角色，其选择任意项（每选择一项，你失去1个“霆”标记）：1.非锁定技失效至其下个回合结束；2.交给你一张装备牌；3.此牌对其造成伤害+1；4.随机弃一张牌。若其均不选择，其进入连环状态。",
		xinxhjjimie: "寂灭",
		xinxhjjimie_info: "限定技，结束阶段，你可失去8个“霆”，对一名角色造成等于其体力上限的伤害。然后你“驭雳”的两项均执行后，该技能可再次发动。",
		xinxhj_ol_lingtong: "改OL界凌统",
		xinxhj_ol_lingtong_prefix: "改OL界",
		xinxhjxuanfeng: "旋风",
		xinxhjxuanfeng_info: "当你一次性失去至少两张牌后，或失去装备区的牌后，你可以依次弃置一至两名其他角色的共计两张牌，获得其中的【杀】或装备牌并可以使用之，若没有上述牌，你对其造成1点伤害。",
		xinxhj_yangyan: "改杨艳",
		xinxhj_yangyan_prefix: "改",
		xinxhjxuanbei: "选备",
		xinxhjxuanbei_info: "出牌阶段限一次。你可选择一名其他角色区域内的一张牌。然后其对你使用对应实体牌为此牌的【杀】。然后若此【杀】，未对你造成过伤害，你摸一张牌并获得此实体牌。",
		xinxhjxianwan: "娴婉",
		xinxhjxianwan_info: "①当你需要使用【闪】时，若你的武将牌未横置，则你可以横置武将牌并视为使用【闪】。②当你需要使用【杀】时，若你的武将牌横置，则你可以重置武将牌并视为使用一张无距离次数限制且不计入次数的【杀】。",
		xinxhj_yangzhi: "改杨芷",
		xinxhj_yangzhi_prefix: "改",
		xinxhjwanyi: "婉嫕",
		xinxhjwanyi_info: "①当你使用牌指定其他角色为唯一目标后，你可将其的一张牌置于其武将牌上作为“嫕”。②有“嫕”的角色不能使用/打出/弃置与“嫕”花色相同的牌。③结束阶段或当你受到伤害后，你可以分配一张“嫕”。",
		xinxhjmaihuo: "埋祸",
		xinxhjmaihuo_info: "①当你成为其他角色使用【杀】的目标后，若此【杀】不为转化牌且有对应的实体牌且其武将牌上没有“祸”且你是此牌的唯一目标，则你可以令此牌对你无效，并将此【杀】置于其武将牌上，称为“祸”。②一名其他角色的出牌阶段开始时，若其武将牌上有“祸”，则其对你使用此“祸”（有距离限制且计入次数限制，若你不是此牌的合法目标，则改为将此“祸”置入弃牌堆）。③当你对有“祸”的其他角色造成伤害后，你移去其“祸”。",
		xinxhj_clan_wuqiao: "改族吴乔",
		xinxhj_clan_wuqiao_prefix: "改族",
		xinxhjqiajue: "跒倔",
		xinxhjqiajue_info: "摸牌阶段开始时，你可以弃置一张黑色牌。若如此做，此阶段结束时，你展示手牌，若这些牌的点数和大于30，你的手牌上限-1，否则你执行一个额外回合。",
		xinxhj_bingyuan: "改邴原",
		xinxhj_bingyuan_prefix: "改",
		xinxhjbingde: "秉德",
		xinxhjbingde_info: "出牌阶段限一次。你可以选择一个本阶段未选择过的花色并重铸一张牌，你摸等同于本阶段你使用此花色的牌数，然后若你以此法重铸的牌的花色与你选择的花色相同，你令你〖秉德〗于此阶段发动的次数上限+1。",
		xinxhjqingtao: "清滔",
		xinxhjqingtao_info: "①摸牌阶段结束时，你可以重铸一张牌。若此牌为非基本牌，你摸一张牌。②结束阶段，若你本回合未发动〖清滔①〗，你可以发动〖清滔①〗。",
		xinxhj_daxiaoqiao: "改大乔小乔",
		xinxhj_daxiaoqiao_prefix: "改",
		xinxhjxingwu: "星舞",
		xinxhjxingwu_info: "弃牌阶段开始时，你可以将一张牌置于武将牌上，称为“星舞”。然后你可获得三张“星舞”，弃置一名其他角色装备区里的所有牌，然后对其造成2点伤害（若其性别包含女性则改为1点伤害）。",
		xinxhjpingting: "娉婷",
		xinxhjpingting_info: "锁定技。①每轮开始时或其他角色于你的回合内进入濒死状态时，你摸一张牌并将一张牌置于武将牌上，称为“星舞”。②若你有“星舞”，你视为拥有〖天香〗和〖流离〗。",
		xinxhj_dc_wuban: "改吴班",
		xinxhj_dc_wuban_prefix: "改",
		xinxhjyouzhan: "诱战",
		xinxhjyouzhan_info: "锁定技。当其他角色于你的回合内获得或失去一张牌后，你摸一张牌（不计入手牌上限），且触发以下效果：1.其于此回合下一次受到的伤害+1；2.结束阶段，若你于此回合未造成过伤害，你摸X张牌（X为你本回合失去过牌的次数且至多为3）。",
		xinxhj_dongxu: "改董絮",
		xinxhj_dongxu_prefix: "改",
		xinxhjqingleng: "清冷",
		xinxhjqingleng_info: `你成为黑色牌的目标后，你可以弃置一名角色一张牌。若弃置的牌：为装备牌，该黑色牌对你无效；不为装备牌，你可令你下次${get.poptip("xinxhjzhendu")}使用牌可视为使用此黑色牌和弃置的牌。`,
		xinxhjzhendu: "酖毒",
		xinxhjzhendu_info: `出牌阶段开始时，你可以展示至多两张${get.poptip("xinx_jishipai")}，然后你的下个回合开始时视为依次使用这些牌中的即时牌（无距离限制）。你使用这些牌期间有角色受到伤害后，你摸一张牌（因此获得的牌不计入本回合手牌上限）。`,
		xinxhj_ol_qinlang: "改OL秦朗",
		xinxhj_ol_qinlang_prefix: "改OL",
		xinxhjxianying: "贤膺",
		xinxhjxianying_info: "准备阶段或当你受到伤害后，你可以摸两张牌并展示任意张牌（不能为本轮以此法展示过的张数）。然后若你以此法展示的牌名相同，你可以于本回合结束时视为使用之。",
		xinxhj_sb_jiangwei: "改OL谋姜维",
		xinxhj_sb_jiangwei_prefix: "改OL谋",
		xinxhjsbzhuri: "逐日",
		xinxhjsbzhuri_info: "你的阶段结束时，若你本阶段失去过手牌或得到过牌，则你可以摸一张牌与一名角色拼点。若你赢，你摸一张牌并可以使用其中一张拼点牌；若你没赢，你失去1点体力或令此技能于本回合无效。",
		xinxhjsbranji: "燃己",
		xinxhjsbranji_info: `限定技，结束阶段。若你本回合使用过牌的阶段数大于等于/小于等于体力值，你可以获得技能${get.poptip("kunfenx")}/${get.poptip("zhaxiang")}（同时满足则都获得，以此法获得的〖困奋〗直接修改为非锁定技）。若如此做，你将手牌数调整至手牌上限或将体力值回复至体力上限。`,
		xinxhjkunfen: "困奋",
		xinxhjkunfen_info: "结束阶段开始时，你可以失去1点体力，然后摸两张牌。",
		xinxhjzhaxiang: "诈降",
		xinxhjzhaxiang_info: "锁定技。当你失去1点体力后，你摸三张牌。然后若此时是你的出牌阶段，则你本回合获得此下效果：使用【杀】的次数上限+1，使用红色【杀】无距离限制且不能被【闪】响应。",
		xinxhj_jsrg_zhanghe: "改闪张郃",
		xinxhj_jsrg_zhanghe_prefix: "改闪",
		xinxhjqiongtu: "穷途",
		xinxhjqiongtu_info: "每回合限一次，你可视为使用一张【无懈可击】并摸一张牌，然后你须将一张非基本牌置于你的武将牌上。若你未因此放置牌，你获得武将牌上的所有牌。",
		xinxhjxianzhu: "先著",
		xinxhjxianzhu_info: "出牌阶段各限一次，你可以弃置一张锦囊牌或装备牌，视为使用一张无距离次数限制的【杀】。若此【杀】造成伤害，你可获得并视为使用本次弃置的牌。",
		xinxhj_wangkuang: "改王匡",
		xinxhj_wangkuang_prefix: "改",
		xinxhjrenxia: "任侠",
		xinxhjrenxia_info: "出牌阶段限一次，你可以执行一项：1.重复弃置三张牌，直至手牌中没有【杀】；2.重复摸三张牌，直至手牌中有【杀】。本回合结束时，你执行另一项。",
		xinxhj_yue_caiyong: "改乐蔡邕",
		xinxhj_yue_caiyong_prefix: "改乐",
		xinxhjjiaowei: "焦尾",
		xinxhjjiaowei_tag: "弦",
		xinxhjjiaowei_info: "锁定技。①游戏开始时，你将手牌标记为“弦”。②你的“弦”牌不计入手牌上限。③当你失去“弦”后，防止你本回合下次受到的伤害。",
		xinxhjfeibai: "飞白",
		xinxhjfeibai_info: "当你使用牌结算完毕后，你可以从随机三张字数为X的牌选择一张获得（X为此牌与你本回合使用的上一张牌的字数之和）。若牌堆和弃牌堆中没有字数为X的牌，则你摸两张牌并标记为“弦”，然后〖飞白〗于本回合失效。",
		xinxhj_liubian: "改刘辩",
		xinxhj_liubian_prefix: "改",
		xinxhjshiyuan: "诗怨",
		xinxhjshiyuan_info: "每回合每项限两次，当你成为一名角色使用牌的目标后：①若其体力值大于你，你摸三张牌。②若其体力值等于你，你摸两张牌。③若其体力值小于你，你摸一张牌。然后你可以使用一张因此摸的牌。",
		xinxhjdushi: "毒逝",
		xinxhjdushi_info: "锁定技，你处于濒死状态时，你与其他角色不能对你使用【桃】。你死亡时，你选择一名其他角色获得〖毒逝〗。",
		xinxhj_sunba: "改孙霸",
		xinxhj_sunba_prefix: "改",
		xinxhjjiedang: "结党",
		xinxhjjiedang_info: "①回合开始时，你可以令所有角色依次选择是否将任意张牌置于你的武将牌上，因此失去牌的角色摸等量张牌。②出牌阶段开始时/结束阶段/当你进入濒死状态时，你可以移去你武将牌上的一种类别的所有“结党”牌并摸等量张牌。",
		xinxhjjidi: "觊嫡",
		xinxhjjidi_info: "锁定技，当你受到其他角色造成的伤害时，若其体力值/手牌数大于你，其失去1点体力/随机弃置两张牌。",
		xinxhj_sp_duyu: "改手杀杜预",
		xinxhj_sp_duyu_prefix: "改",
		xinxhjwuku: "武库",
		xinxhjwuku_info: "锁定技，当有角色使用装备牌时，你获得一个“武库”。若为其本局首次使用，你摸一张牌。",
		xinxhjsanchen: "三陈",
		xinxhjsanchen_info: `觉醒技，每回合结束时，若你的“武库”数大于2，则你加1点体力上限并回复1点体力，然后获得${get.poptip("xinxhjmiewu")}。`,
		xinxhjmiewu: "灭吴",
		xinxhjmiewu_info: "每回合限一次。你可弃置一枚“武库”并将一张牌当做任意基本牌或锦囊牌使用，然后摸X张牌（X为你“武库”数一半，向上取整）。",
		xinxhj_yanghuiyu: "改羊徽瑜",
		xinxhj_yanghuiyu_prefix: "改",
		xinxhjhongyi: "弘仪",
		xinxhjhongyi_info: "出牌阶段开始时，你可以选择一名其他角色。你的下回合开始前，你或该角色造成伤害时进行判定，若结果为：黑色，你可令此伤害+1/-1。红色，你可令受伤角色摸/弃置两张牌。",
		xinxhjquanfeng: "劝封",
		xinxhjquanfeng_gain: "劝封",
		xinxhjquanfeng_info: "每局每项各限一次。①其他角色进入濒死状态时，你可获得其武将牌上的所有非主公技，非隐匿技和非Charlotte技，加1点体力上限并回复1点体力。②当你处于濒死状态时，你可以回复1点体力。",
		xinxhj_wangyuanji: "改手杀王元姬",
		xinxhj_wangyuanji_prefix: "改",
		xinxhjqianchong: "谦冲",
		xinxhjqianchong_info: `锁定技，若你的装备区内有牌且：均为红色，则你视为拥有技能${get.poptip("mingzhe")}。均为黑色，则你视为拥有技能${get.poptip("weimu")}。若均不满足，则出牌阶段开始时，你可以选择一种类别的牌，然后你本回合内使用该类别的牌时没有次数和距离限制。`,
		xinxhjshangjian: "尚俭",
		xinxhjshangjian_info: "锁定技。一名角色的结束阶段开始时，若你于此回合内失去了牌，则你摸等量的牌（至多摸5张）。",
		xinxhj_luotong: "改手杀骆统",
		xinxhj_luotong_prefix: "改",
		xinxhjqinzheng: "勤政",
		xinxhjqinzheng_info: "锁定技，当你使用或打出牌时，若你本局游戏内使用或打出过的牌数和达到以下数值，你从牌堆或弃牌堆中获得如下牌：为3的倍数，获得一张【杀】/【闪】/ 普通锦囊牌；为5的倍数，获得一张【桃】/【酒】/ 装备牌；为8的倍数，获得一张【决斗】/【无中生有】（可获得对应的衍生替换牌）。",
		xinxhj_dc_sb_zhouyu: "改新杀谋周瑜",
		xinxhj_dc_sb_zhouyu_prefix: "改新杀谋",
		xinxhjsbronghuo: "融火",
		xinxhjsbronghuo_info: "锁定技，有角色受到火焰伤害后，你下一次使用火【杀】或【火攻】额外指定1个目标（不可叠加），你使用火【杀】或【火攻】造成的伤害+X (X为全场势力数)。",
		xinxhjsbyingmou: "英谋",
		xinxhjsbyingmou_info: "转换技。①游戏开始时，你可以转换此技能状态；②每回合限一次，当你使用牌指定其他角色为目标后，你可以选择其中一名目标角色：阳，你将手牌数摸至全场最多，然后视为对其使用一张【火攻】；阴，令一名手牌数为全场最大的角色对其使用手牌中所有的【杀】和伤害类锦囊牌（两者可重合，若其没有可使用的牌则将手牌数弃至与你相同）。若其未因此受到伤害，你对其造成1点火焰伤害。",
		xinxhj_hefei_yuejin: "改骥乐进",
		xinxhj_hefei_yuejin_prefix: "改骥",
		xinxhjxianjian: "陷坚",
		xinxhjxianjian_info: `你使用${get.poptip('xinx_jishipai')}指定其他角色为唯一目标后，可以选择一项：1.摸X张牌，其弃置X张牌（X为目标场上牌数且至少为1）；2.此牌结算结束后，你将此牌置入其一个装备栏（顶替原装备），称为“陷坚”牌。`,
		xinxhjxianjian_equip: "陷坚",
		xinxhjxianjian_equip_info: "先登陷城！",
		xinxhjzherui: "折锐",
		xinxhjzherui_info: `①装备区有“陷坚”牌的角色使用【杀】指定目标后，你对其发动一次其选择选项的${get.poptip("xinxhjxianjian")}。②有角色失去装备栏里的一张“陷坚”牌后，你对其造成1点伤害并摸一张牌。`,
		xinxhjheyuyuejin: "合御",
		xinxhjheyuyuejin_info: `锁定技，①若${get.poptip("characterx_hefei_zhangliao")}在场且与你阵营相同，你发动过${get.poptip("xinxhjxianjian")}的【杀】对一名角色造成伤害后，你可对其执行未选择的一项。②若${get.poptip("characterx_hefei_lidian")}在场且与你阵营相同，每回合首次有角色失去“陷坚”牌后，你摸一张牌。`,
		xinxhj_hefei_lidian: "改骥李典",
		xinxhj_hefei_lidian_prefix: "改骥",
		xinxhjduanjin: "断津",
		xinxhjduanjin_info: "你使用基本牌结算结束后，可以获得一名本回合使用过牌的其他角色一张牌。",
		xinxhjgaigong: "概公",
		xinxhjgaigong_info: "你不因本技能对其他角色造成伤害/受到其他角色造成的伤害后，你可以展示你或其的至多三张手牌，然后交换这些牌与牌堆底等量张牌。若此交换流程中的牌包含至少三种花色，你可使用其中一张牌（无次数限制）。",
		xinxhj_wupu: "改吴普",
		xinxhj_wupu_prefix: "改",
		xinxhjduanti: "锻体",
		xinxhjduanti_info: "锁定技。当你使用或打出牌结算结束后，若此牌是你本局游戏使用或打出过的牌中的第5X张牌（X∈N⁺），你加1点体力上限、回复1点体力。",
		xinxhjshicao: "识草",
		xinxhjshicao_info: "出牌阶段，你可以声明一种类型，然后选择从牌堆顶或牌堆底摸一张牌并使用之。若此牌类型与你声明的类型不同，你观看牌堆另一端的两张牌，此技能本回合失效。",
		xinxhj_guānning: "改关宁",
		xinxhj_guānning_prefix: "改",
		xinxhjxiuwen: "修文",
		xinxhjxiuwen_info: "当你使用牌时，若你未记录此牌牌名，你可以记录之并摸一张牌。",
		xinxhjlongsong: "龙诵",
		xinxhjlongsong_info: "出牌阶段开始时，你可以交给或获得一名其他角色一张红色牌，然后你获得其发动时机包含“出牌阶段”的一项技能。若其没有符合条件的技能或你拥有此技能，则改为随机获得一个满足条件的技能。",
		xinxhj_sb_wuyi: "旧新杀谋吴懿",
		xinxhj_sb_wuyi_prefix: "旧新杀谋",
		xinxhjsbshibian: "识变",
		xinxhjsbshibian_info: "每轮开始时，你可选择一名其他角色，本轮其攻击范围内的角色视为在你攻击范围内，且你使用【杀】或普通锦囊牌可指定一名其攻击范围内的角色为额外目标。",
		xinxhjsbbibu: "庇部",
		xinxhjsbbibu_info: "你的上家或下家每回合首次成为其他角色的【杀】或普通锦囊牌的唯一目标时，你可摸一张牌并令此牌无效；你的上家或下家每回合首次使用【杀】或普通锦囊牌结算结束后，你可摸一张牌，视为使用此牌。",
		xinxhj_dc_zhaoxiang: "改新杀赵襄",
		xinxhj_dc_zhaoxiang_prefix: "改新杀",
		rexinxhjfanghun: "芳魂",
		rexinxhjfanghun_info: "当你使用伤害牌或成为伤害牌的目标后，你获得1个“梅影”标记；你可以移去1个“梅影”标记来发动〖龙胆〗并摸一张牌。",
		xinxhjfuhan: "扶汉",
		xinxhjfuhan_info: '限定技，准备阶段，你可以移去所有"梅影"标记并摸两张牌，然后从X张三国势力武将牌中选择并获得至多三个技能（限定技、觉醒技、隐匿技、使命技、主公技除外）。（X为场上角色数，且X∈[4,+∞)）。',
		xinxhj_dc_wuzhi: "改吴质",
		xinxhj_dc_wuzhi_prefix: "改",
		xinxhjweiti: "伪涕",
		xinxhjweiti_info: "出牌阶段限一次，你可以选择一名其他角色并选择一项：1.与其各受到1点伤害，你获得两张与所有手牌点数均不同的牌；2.回复1点体力，你与其各弃置两张点数不同的牌。",
		xinxhjyuanrong: "圆融",
		xinxhjyuanrong_info: "你的回合结束时，你可以将本回合进入弃牌堆的一张牌当任意普通锦囊牌使用，然后将本回合进入弃牌堆的一张红色牌当任意基本牌使用。",
		xinxhj_clan_zhonghui_prefix: "改族",
		xinxhj_clan_zhonghui: "改族钟会",
		xinxhjyuzhi: "迂志",
		xinxhjyuzhi_info: "锁定技。①每轮开始时，你展示一张手牌，然后摸X张牌（X为此牌牌名字数），以此法展示和获得的牌不计入手牌上限。②每轮结束时，若你上一轮因此摸的牌数小于你本轮因此摸的牌数，你受到1点雷属性伤害。",
		xinxhjxieshu: "挟术",
		xinxhjxieshu_info: "当你因牌造成或受到伤害后，你可以弃置Y张牌，然后摸你已损失体力值张牌（Y为此牌牌名字数），以此法获得的牌无次数距离限制。",
		xinxhjbaozu: "保族",
		xinxhjbaozu_info: "限定技。当一名颍川钟氏角色进入濒死状态时，你可以令其回复体力至1点。有角色死亡后，你重置本技能。",
		xinxhj_sb_zhangliao: "改谋张辽",
		xinxhj_sb_zhangliao_prefix: "改谋",
		xinxhjtuxi: "突袭",
		xinxhjtuxi_info: "每回合限两次，当你不因此技能获得牌后，你可以移出你的等量张牌，然后获得至多X名其他角色各一张牌（X为你以此法移出牌数）。",
		xinxhjdengfeng: "登锋",
		xinxhjdengfeng_info: `准备阶段，你可以选择一名其他角色并选择一项：①获得其装备区的至多两张牌。②获得牌堆中的一张【杀】。③获得一张移出牌。④${get.poptip("rule_beishui")}：失去1点体力。`,
		xinxhj_jsrg_zhangliao: "改闪张辽",
		xinxhj_jsrg_zhangliao_prefix: "改闪",
		xinxhjzhengbing: "整兵",
		xinxhjzhengbing_info: "出牌阶段限三次，你的登场势力为群。你可以重铸一张牌，若此牌为：【杀】，你的手牌上限、下次摸牌数+1；【闪】，你摸两张牌；【桃】/【酒】，你于此回合结束时执行一个出牌阶段。然后若你以此法触发过所有选项，变更势力为魏。",
		xinxhjtuwei: "突围",
		xinxhjtuwei_info: "魏势力技。出牌阶段开始时，你可以获得攻击范围内任意名角色各一张牌。然后此回合结束时，这些角色中未于本回合受到过伤害的角色依次弃置你的一张牌。",
		xinxhj_sp_zhonghui: "改势钟会",
		xinxhj_sp_zhonghui_prefix: "改势",
		xinxhjsizi: "肆恣",
		xinxhjsizi_info: `蓄力技（4/4）。出牌阶段限一次，你可消耗任意蓄力点，令从此回合开始的等量个回合，执行以下效果（你的回合开始时，这些效果失效）：1.你使用【杀】造成的伤害+1；2.每个回合结束时，你摸两张牌且本回合内使用过【杀】的其他角色失去1点体力。若你消耗的蓄力点大于你的体力值，执行一个额外效果：每个回合结束时，若本回合未有角色使用过【杀】，当前回合角色失去1点体力。`,
		xinxhjxiezhi: "挟志",
		xinxhjxiezhi_info: "锁定技，你造成伤害或体力值变化后，获得等量蓄力点。若你有因此未获得的蓄力点，你摸未获得数张牌并令手牌上限和出杀上限+1。",
		xinxhjyunan: "迂难",
		xinxhjyunan_info: `觉醒技，你的登场势力为魏。当你令一名角色进入濒死状态时，你将势力变更为群，然后升级${get.poptip({
			id: "xinxhjyunan_kechang",
			name: "〖克昌〗",
			type: "character",
			info: "锁定技，你使用【杀】无距离限制；你使用的【杀】不可被响应。",
		})}。`,
		xinxhjkechang: "克昌",
		xinxhjkechang_info: "锁定技，你使用【杀】无距离限制。",
		xinxhjkechang_rewrite: "克昌·二级",
		get xinxhjkechang_rewrite_info() {
			return lib.poptip.getInfo("xinxhjyunan_kechang");
		},
		xinxhj_hefei_zhangliao: "改骥张辽",
		xinxhj_hefei_zhangliao_prefix: "改骥",
		xinxhjchonglei: "冲垒",
		xinxhjchonglei_info: "锁定技，①你响应其他角色使用的牌后，或你使用的牌被其他角色响应后，获得其一张牌。②你的出牌阶段内：其他角色不处于濒死状态时，所有非【杀】手牌只能当作【闪】使用或打出。",
		xinxhjdangshi: "荡势",
		xinxhjdangshi_info: "你使用伤害牌结算结束后，可选择一名此牌目标，令其选择一项执行：1.对你使用一张同名牌；2.弃置X张牌（X为其选择此项的次数+1）；3.受到1点伤害。若为本阶段首次执行此项，你摸一张牌且本阶段出杀次数+1。",
		xinxhjheyuzhangliao: "合御",
		xinxhjheyuzhangliao_info: `锁定技，①若${get.poptip({
			id: "characterx_hefei_lidian",
			name: "合李典",
			type: "character",
			dialog: "characterDialog",
		})}在场且与你阵营相同，修改${get.poptip("xinxhjchonglei")}中的“非【杀】手牌”为“手牌”。②若${get.poptip({
			id: "characterx_hefei_yuejin",
			name: "合乐进",
			type: "character",
			dialog: "characterDialog",
		})}在场且与你阵营相同，将${get.poptip("xinxhjdangshi")}中的X固定为3。`,
		xinxhj_sb_zhangxiu: '改新杀谋张绣',
		xinxhj_sb_zhangxiu_prefix: "改新杀谋",
		xinxhjsbfuxi: "附袭",
		xinxhjsbfuxi_info: "一名角色的出牌阶段开始时你可以选择一项：①交给其一张牌，然后摸两张牌；②弃置其一张牌，然后视为对其使用一张【杀】。",
		xinxhjsbhaoyi: "豪义",
		xinxhjsbhaoyi_info: "结束阶段，你可以获得本回合进入弃牌堆的伤害牌，然后你可以将这些牌任意分配给其他角色。",
		xinxhj_sunhuan: "改孙桓",
		xinxhj_sunhuan_prefix: "改",
		xinxhjniji: "逆击",
		xinxhjniji_info: "①当你成为牌的目标后，你可以摸一张牌，称为“逆击”。②一名角色的结束阶段，你可以使用一张“逆击”牌（无距离限制）。",
		xinxhj_simashi: "改司马师",
		xinxhj_simashi_prefix: "改",
		xinxhjbaiyi: "败移",
		xinxhjbaiyi_info: `当你受伤后，你对伤害来源发动一次${get.poptip('xinxhjjinglve')}，并可以交换两名角色的座次。`,
		eternal_xinxhjjinglve_tag: 'invisible',
		xinxhjjinglve: "景略",
		xinxhjjinglve_info: "出牌阶段限一次，你可以观看一名角色的手牌，将其区域内一张牌标记为「死士」。当「死士」被其他角色首次使用时，你取消此牌的所有目标。",
		xinxhjshanli: "擅立",
		xinxhjshanli_info: `锁定技，当其他角色使用「死士」时，你获得之。`,
		xinxhj_liujinliupei: "改刘衿刘佩",
		xinxhj_liujinliupei_prefix: "改",
		xinxhjqixin: "契心",
		xinxhjqixin_info: "每回合各限两次，当你不因本技能使用牌时/摸牌后，你可以摸一张牌/使用一张牌。",
		xinxhjjiusi: "纠思",
		xinxhjjiusi_info: `每回合限一次，你可以视为使用一张本轮未以此法使用过的${get.poptip('xinx_jishipai')}。`,
		xinxhj_dc_zhushuo: "改朱铄",
		xinxhj_dc_zhushuo_prefix: "改",
		xinxhjzsshuhe: "疏和",
		xinxhjzsshuhe_info: `每回合限一次，其他角色使用伤害牌时，你可以从牌堆获得一张【酒】，令其选择一项：1.令此牌无效并视为使用一张不计入次数限制的【酒】；2.令你摸一张牌。`,
		xinxhjjilie: "急烈",
		xinxhjjilie_info: "出牌阶段限一次，你可重铸任意张牌，每重铸一种花色的牌便进行两次判定。若判定结果为【杀】，你可视为使用此牌（无距离限制且此【杀】伤害为本回合你使用【杀】的次数）。",
		xinxhj_xuwen: "改徐妏",
		xinxhj_xuwen_prefix: "改",
		xinxhjfuhui: "赋绘",
		xinxhjfuhui_info: `每种牌名每回合限一次，你可将两张牌当作任意一张${get.poptip('xinx_jishipai')}使用。若这两张手牌的花色组合为本回合首次使用，你摸一张牌。`,
		xinxhjmohua: "摹画",
		xinxhjmohua_info: `每轮限一次，其他角色回合结束时，你可依序视为使用其出牌阶段使用的相同牌名的${get.poptip('xinx_jishipai')}（使用者视为该角色）。若此牌目标与其使用该牌的目标有重合，你摸重合目标数的牌。`,
		xinxhj_star_fazheng: "改星法正",
		xinxhj_star_fazheng_prefix: "改星",
		xinxhjzhiji: "知机",
		xinxhjzhiji_info: "准备阶段，你可以弃置任意张手牌并将手牌数摸至五张，然后若你弃置的牌数与你摸的牌数之差X：大于0，你可以对至多X名其他角色各造成1点伤害；等于0，你本回合使用牌无法被响应且数值+1；小于0，你本回合手牌上限+2。",
		xinxhjanji: "谙计",
		xinxhjanji_info: "锁定技，一名角色使用牌时，若此花色的牌本轮游戏使用最少的之一，则你摸一张牌。",
		xinxhj_ol_jsrg_caocao: "改汉曹操",
		xinxhj_ol_jsrg_caocao_prefix: "改汉",
		xinxhjdingxi: "定西",
		xinxhjdingxi_info:
			`当你不因〖定西〗使用${get.poptip('xinx_jishipai')}进入弃牌堆后，你可以对上家或下家使用其中一张牌，然后将使用的牌置于武将牌上。结束阶段，你摸X张牌（X为你的“定西”牌数）。`,
		xinxhjnengchen: "能臣",
		xinxhjnengchen_info: "锁定技，当你受到牌造成的伤害后，若你拥有与此牌牌名相同的“定西”牌，则你从牌堆获得一张同名牌。",
		xinxhjhuojie: "祸结",
		xinxhjhuojie_info:
			"锁定技，出牌阶段开始时，若X大于游戏人数，则你进行一次【闪电】判定（X为你的“定西”牌数）；然后若你因此受到了伤害，则你依次使用所有“定西”牌。",
		xinxhj_dc_xiahouxuan: "改新杀夏侯玄",
		xinxhj_dc_xiahouxuan_prefix: "改|新杀",
		xinxhjboxuan: "博玄",
		xinxhjboxuan_info: "你使用手牌指定目标结算完毕后，你可展示牌堆底的三张牌，若其中有牌与你使用的牌：1.牌名字数相同，你摸一张牌；2.花色相同，你可弃置一名其他角色一张牌；3.类型相同，你可使用一张展示牌（无距离限制）。",
		xinxhjboxuan_rewrite: "博玄·改",
		xinxhjboxuan_rewrite_info: "你使用手牌指定目标结算完毕后，你可展示牌堆底的三张牌，若其中有牌与你使用的牌：1.牌名字数相同，你摸一张牌；2.花色相同，你可弃置一名其他角色一张牌；3.类型相同，你可使用一张展示牌（无距离限制）。然后你可将使用的手牌置于牌堆底。",
		xinxhjxinxhjyizheng: "议政",
		xinxhjxinxhjyizheng_info: "你的回合开始时，你可与至多体力上限名其他角色各展示一张手牌，若展示的牌类型均相同，你可将这些牌交给一名角色，否则，你弃置这些牌。",
		xinxhjguilin: "归林",
		xinxhjguilin_info: "限定技，出牌阶段或你进入濒死状态时，你可以回复所有体力，然后失去〖议政〗并修改〖博玄〗。",
		xinxhj_yj_sb_guojia: "改新杀谋郭嘉",
		xinxhj_yj_sb_guojia_prefix: "改新杀谋",
		xinxhjxianmou: "先谋",
		xinxhjxianmou_info: "转换技。①游戏开始时，你可以转换此技能状态；②你失去过牌的回合结束时，你可以：阳，观看牌堆顶五张牌并获得至多X张牌；阴，观看一名角色手牌并获得其至多X张牌，若获得X张牌则当前回合角色进行一次【闪电】判定。（X为你本回合失去牌数）",
		xinxhjlunshi: "论势",
		xinxhjlunshi_info: "一名角色对其以外的角色使用普通锦囊牌的结算中，若你手牌中两种颜色的牌数量相同，你可将一张牌当作不可被响应的【无懈可击】使用。",
		xinxhj_dc_sb_jushou: "改新杀谋沮授",
		xinxhj_dc_sb_jushou_prefix: "改新杀谋",
		xinxhjzuojun: "佐军",
		xinxhjzuojun_info: "出牌阶段限一次，你可以令一名角色摸三张牌并令其选择一项：1.直到其下个回合开始，其不能使用这些牌且这些牌不计入手牌上限；2.失去1点体力，摸一张牌并使用因此获得的任意张牌。",
		xinxhjmuwang: "暮往",
		xinxhjmuwang_info: "锁定技，当你每回合首次失去的基本牌或普通锦囊牌进入弃牌堆时，你获得其中一张。当你本回合再次失去这张牌后，你摸一张牌。",
		xinxhjdaozhuan: "道转",
		xinxhjdaozhuan_info: "每轮每种牌名限一次，你可以将你与当前回合角色的共X张牌置入弃牌堆（X为本回合所有角色使用牌的类别数，X为0则跳过此步骤），视为使用一张基本牌。若X不为0且当前回合角色因此失去了X张牌，则本轮此技能失效。",
		xinxhjfuji: "符济",
		xinxhjfuji_info: "出牌阶段限一次，你可以展示全场共计Y张手牌并令等量角色获得之（Y为场上其他角色数）。因此获得【杀】的角色使用【杀】造成的伤害+1直到你的下个回合开始；因此获得【闪】的角色使用【闪】结算完毕后摸一张牌直到你的下个回合开始。然后若你的手牌数为全场最低，则你获得摸两张牌，获得这两项效果直到你的下个回合开始。",
		xinxhjlaoyan: "劳燕",
		xinxhjlaoyan_info: "锁定技，一张牌指定你为目标后，若此牌存在其他目标角色，则你令此牌对其他目标角色无效。",
		xinxhjjueyan: "诀言",
		xinxhjjueyan_info: "当你使用指定唯一其他目标的牌结算完毕后，你可以{与其拼点，若你赢，你}选择一项：①你与其依次受到[1]点伤害；②回复[1]点体力；③获得其[1]张手牌。然后你将所选选项[ ]中的数值改为1，其余选项[ ]中的数值+1。若你已经选择过所有选项，则你修改此技能，删除描述中{ }的内容。",
		xinxhjsbwushuang: "无双",
		xinxhjsbwushuang_info: "锁定技，你使用的【杀】需两张【闪】才能抵消；与你进行【决斗】的角色每次需要打出两张【杀】。此【杀】或【决斗】造成伤害时，若受伤角色没有使用或打出过【杀】或【闪】响应，此伤害+1。",
		xinxhjsbliyu: "利驭",
		xinxhjsbliyu_info: "当你使用【杀】对一名其他角色造成伤害后，你可获得其区域内至多等同于伤害值张牌，然后其摸等量张牌。若你与其因此获得了全部类型的牌，其选择一项:1.你视为对其指定的另一名其他角色使用一张【决斗】；2.其获得〖无双〗直至其下个回合结束。",
		xinxhjdcsbjunmou: "隽谋",
		xinxhjdcsbjunmou_info: "转换技。①游戏开始时，你可以转换此技能状态；②一张牌结算结束后，若此牌的目标包括你，你可以摸一张牌并选择一张手牌，阳：此牌视为无次数限制的火【杀】；阴：重铸此牌并横置一名角色。",
		xinxhjdcsbzhanyan: "绽炎",
		xinxhjdcsbzhanyan_info: "限定技，出牌阶段，你可选择任意名横置的其他角色并摸等量张牌，然后这些角色同时展示一张手牌，你可弃置相同花色牌并对展示对应花色的角色各造成1点火焰伤害，若这些角色均受到伤害则重复此流程， 且此技能结算期间你每失去一张牌则摸一张牌。",
		xinxhjxingshang: "行殇",
		xinxhjxingshang_info: "①当一名角色受到伤害后（每回合限一次）或死亡时，你获得2个“颂”标记（你至多拥有9个“颂”标记）。②出牌阶段限两次，你可以：" + ["移去2个“颂”标记，令一名角色复原武将牌", "移去2个“颂”标记，令一名角色摸X张牌（X为场上死亡角色数，且X至少为2，至多为5）", "移去5个“颂”标记，令一名体力上限小于10的角色回复1点体力，增加1点体力上限，随机恢复一个已废除的装备栏", "移去5个“颂”标记，获得一名阵亡角色武将牌上的所有技能，然后你失去〖行殇〗〖放逐〗〖颂威〗"].map((str, index) => `${index + 1}.${str}`).join("；") + "。",
		xinxhjfangzhu: "放逐",
		xinxhjfangzhu_info: "出牌阶段限一次，你可以：" + ["移去1个“颂”标记，令一名其他角色于手牌中只能使用基本牌直到其回合结束", "移去2个“颂”标记，令一名其他角色于手牌中只能使用锦囊牌直到其回合结束", "移去3个“颂”标记，令一名其他角色于手牌中只能使用装备牌直到其回合结束", "移去2个“颂”标记，令一名其他角色的非Charlotte技能失效直到其回合结束", "移去2个“颂”标记，令一名其他角色不能响应另一名角色使用的牌直到其回合结束", "移去3个“颂”标记，令一名其他角色将武将牌翻面"].map((str, index) => `${index + 1}.${str}`).join("；") + "。",
		xinxhjfangzhu_info_doudizhu: "出牌阶段限一次，你可以：" + ["移去2个“颂”标记，令一名其他角色于手牌中只能使用锦囊牌直到其回合结束", "移去2个“颂”标记，令一名其他角色不能响应另一名角色使用的牌直到其回合结束", "移去3个“颂”标记，令一名其他角色将武将牌翻面"].map((str, index) => `${index + 1}.${str}`).join("；") + "。",
		xinxhjsongwei: "颂威",
		xinxhjsongwei_info: "主公技。①出牌阶段开始时，你获得Y个“颂”标记（Y为场上其他魏势力角色数的两倍）。②每局游戏限一次，你可以令一名其他魏势力角色失去武将牌上的所有技能。",
		xinxhjjilin: "戢鳞",
		xinxhjjilin_info: "①游戏开始时，你将牌堆顶两张牌暗置于你的武将牌上，称为“志”。②当你成为其他角色使用牌的目标时，你可以明置一张暗置的“志”令此牌对你无效。③回合开始时，你可用任意张手牌替换等量暗置的“志”。",
		xinxhjyingyou: "英猷",
		xinxhjyingyou_info: "①出牌阶段开始时，你可明置一张“志”然后摸X张牌（X为明置的“志”的数量）。②当你失去与明置的“志”其中一张花色相同的牌时，你摸一张牌。",
		xinxhjyingtian: "应天",
		xinxhjyingtian_info: `觉醒技。一名角色死亡后，若场上势力数不大于2，则你本局游戏使用牌没有距离限制。`,
		xinxhjdcyuxi: "驭袭",
		xinxhjdcyuxi_info: "当你造成或受到伤害时，你可以摸一张牌。你使用以此法获得的牌无次数限制且不计入手牌上限。",
		xinxhjdcporong: "破戎",
		xinxhjdcporong_info: "你使用伤害牌时，令你下次使用【杀】时可以获得目标角色与其相邻角色的各一张牌，且此牌额外结算一次。",
		xinxhjdcsanshi: "散士",
		xinxhjdcsanshi_tag: "死士",
		xinxhjdcsanshi_info: "锁定技。①游戏开始时，你令系统将牌堆中每个点数的随机一张牌永久标记为“死士”（“死士”对你可见）。②一名角色的回合结束时，若本回合有“死士”不因你使用或打出而进入弃牌堆，你于弃牌堆中获得这些牌。③你使用“死士”不能被响应。",
		xinxhjdczhenrao: "震扰",
		xinxhjdczhenrao_info: "每回合每名角色限一次。当你使用牌指定第一个目标后，若目标角色包含其他角色，或当其他角色使用牌指定你为目标后，你可以选择手牌数大于你的其中一个目标或此牌的使用者，然后对其造成1点伤害。",
		xinxhjdcchenlve: "沉略",
		xinxhjdcchenlve_info: "限定技。出牌阶段，你可以将牌堆、弃牌堆、场上及其他角色的手牌区里的所有“死士”置入处理区，然后你获得这些牌。若如此做，你获得如下效果：1.此阶段结束时，你将这些牌移出游戏；2.你回合开始时，将所有以此法移出游戏的“死士”置入弃牌堆。",
		xinxhj_dc_sb_lvmeng: "改新杀谋吕蒙",
		xinxhj_dc_sb_lvmeng_prefix: "改新杀谋",
		xinxhjdcsbhengye: "横野",
		xinxhjdcsbhengye_info: "锁定技，①你造成或受到伤害后，令你以下一项数值+1（至多+5）：1.摸牌阶段摸牌数；2.出牌阶段使用【杀】的次数；3.手牌上限，4.攻击范围。②若你〖横野①〗中任意项已+3，你的回合开始时，你回复1点体力。",
		xinxhjdcsbyingbo: "英博",
		xinxhjdcsbyingbo_info: "你使用伤害牌时，若此牌本轮已有角色使用过同名牌，此牌造成的伤害改为火焰伤害且伤害+1；否则此牌不可被响应且结算结束后你可将其交给一名其他角色。",
		xinxhj_mb_huangzu: "改势黄祖",
		xinxhj_mb_huangzu_prefix: "改势",
		xinxhjmbchizhang: "鸱张",
		xinxhjmbchizhang_info: "你使用伤害牌无距离限制且无视防具。当你使用伤害牌指定目标后，你可以弃置任意数量的手牌，其他角色不能使用或打出与你此法弃置牌颜色相同的牌响应此牌。",
		xinxhjmbduanyang: "断鞅",
		xinxhjmbduanyang_info: "当你不因使用而失去手牌后，你可以将其中的伤害牌置于武将牌上，并于本回合结束时使用之；你以此法使用的【杀】造成伤害后，你可以弃置受伤角色区域内至多两张牌，然后摸四张牌。",



	},
	//动态翻译
	dynamicTranslate: {
		xinxhjjueyan(player, skill) {
			let storage = player.storage[skill];
			let str = lib.translate[skill + "_info"];
			if (!storage) return str;
			let regex = /\[\d+\]/g;
			let index = 0;
			let result = str.replace(regex, (match, offset, string) => {
				if (index < storage.length - 1) {
					const resultx = `[${storage[index]}]`;
					index++;
					return resultx;
				}
				return match;
			});
			if (storage[3]) {
				result = result.replace("{与其拼点，若你赢，你}", "").replace("若你已经选择过所有选项，则你修改此技能，删除描述中{ }的内容。", "");
			}
			return result;
		},
		xinxhjxianmou(player) {
			const bool = player.storage.xinxhjxianmou;
			let yang = "观看牌堆顶五张牌并获得至多X张牌",
				yin = "观看一名角色手牌并获得其至多X张牌，若获得X张牌则当前回合角色进行一次【闪电】判定";
			if (bool) {
				yin = `<span class='bluetext'>${yin}</span>`;
			} else {
				yang = `<span class='firetext'>${yang}</span>`;
			}
			let start = "转换技，①游戏开始时，你可以转换此技能状态；②你失去过牌的回合结束时，你可以：",
				end = "（X为你本回合失去牌数）。";
			return `${start}阳：${yang}；阴：${yin}${end}`;
		},
		xinxhjboxuan(player) {
			if (player.storage.xinxhjboxuan) {
				return lib.translate["xinxhjboxuan_rewrite_info"];
			}
			return lib.translate["xinxhjboxuan_info"];
		},
		xinxhjkechang(player, skill) {
			if (player.getStorage(skill, false)) {
				return lib.translate[`${skill}_rewrite_info`];
			}
			return lib.translate[`${skill}_info`];
		},
		xinxhjsbyingmou(player) {
			const bool = player.storage.xinxhjsbyingmou;
			let yang = "你将手牌数摸至全场最多，然后视为对其使用一张【火攻】",
				yin = "令一名手牌数为全场最大的角色对其使用手牌中所有的【杀】和伤害类锦囊牌（若其没有可使用的牌则将手牌数弃至与你相同）";
			if (bool) {
				yin = `<span class='bluetext'>${yin}</span>`;
			} else {
				yang = `<span class='firetext'>${yang}</span>`;
			}
			let start = "转换技。①游戏开始时，你可以转换此技能状态；②每回合限一次，你对其他角色使用牌后，你可以选择其中一名目标角色：",
				end = "。若其未因此受到伤害，你对其造成1点火焰伤害。";
			return `${start}阳：${yang}；阴：${yin}${end}`;
		},
		xinxhjquanfeng(player) {
			const storage = player.getStorage('xinxhjquanfeng');
			const usedPart1 = storage.some(p => p !== player);
			const usedPart2 = storage.includes(player);
			let str1 = "①其他角色进入濒死状态时，你可获得其武将牌上的所有非主公技，非隐匿技和非Charlotte技，加1点体力上限并回复1点体力。";
			let str2 = "②当你处于濒死状态时，你可以回复1点体力。";
			if (usedPart1) {
				str1 = `<s>${str1}</s>`;
			}
			if (usedPart2) {
				str2 = `<s>${str2}</s>`;
			}
			return `每局每项各限一次。${str1}${str2}`;
		},
		xinxhjsaogu(player) {
			const bool = player.storage.olsaogu;
			let yang = "弃置两张牌，然后使用其中的【杀】",
				yin = "摸两张牌并弃置一张牌";
			if (bool) {
				yin = `<span class='bluetext'>${yin}</span>`;
			} else {
				yang = `<span class='firetext'>${yang}</span>`;
			}
			let start = "转换技。①出牌阶段，你可以：",
				end = "。②结束阶段，你可以重铸一张牌，令一名其他角色执行你当前〖扫谷①〗的分支。";
			return `${start}阳：${yang}；阴：${yin}${end}`;
		},
		xinxhjjianzhuan(player) {
			if (player.storage.xinxhjfanshi) {
				return lib.translate["xinxhjjianzhuanre_info"];
			}
			return lib.translate["xinxhjjianzhuan_info"];
		},
		xinxhjsbyinmou(player) {
			const bool = player.storage.xinxhjsbyinmou;
			let yang = "摸体力值张牌（至多摸五）",
				yin = "其弃置体力值张手牌";
			if (bool) {
				yin = `<span class="bluetext">${yin}</span>`;
			} else {
				yang = `<span class="firetext">${yang}</span>`;
			}
			const start = `转换技，①游戏开始时，你可以转换此技能状态；②回合结束时，若本回合有角色失去手牌数不小于其当前手牌数，你可观看牌堆顶三张牌并交给其中一名角色其中一张，此牌离开其手牌区时，`,
				end = "。";
			return `${start}阳：${yang}；阴：${yin}${end}`;
		},
		xinxhjjunmou(player) {
			const bool = player.storage.xinxhjjunmou;
			let yang = "此牌视为无距离次数限制的火【杀】并摸一张牌",
				yin = "令你此颜色的当前手牌不计入手牌上限并可横置一名角色";
			if (bool) {
				yin = `<span class="bluetext">${yin}</span>`;
			} else {
				yang = `<span class="firetext">${yang}</span>`;
			}
			const start = `转换技。①游戏开始时，你可以转换此技能状态；②一张牌结算结束后，若此牌的目标包括你，你可以选择一张手牌，`,
				end = "。若如此做，你可摸两张牌并令此技能本阶段失效。";
			return `${start}阳：${yang}；阴：${yin}${end}`;
		},
		xinxhjchiyun(player, skill) {
			let s3 = player.storage[skill + "3"],
				t1 = "1.其展示所有与这些牌颜色相同的手牌，你对其造成1点火焰伤害；",
				t3 = '其',
				t2 = "2.你摸两张牌，其进入连环状态";
			if (s3) {
				t3 = '你';
			}
			return `你每阶段首次获得牌后，可交给一名其他角色任意张手牌，${t3}选择一项：${t1}${t2}。`;
		},
		xinxhjfentao(player, skill) {
			let s3 = player.storage[skill + "3"],
				t1 = "1.此次传导中的伤害+1；",
				t3 = '其',
				t2 = "2.其弃置一半牌（向上取整），此伤害结算后其进入连环状态";
			if (s3) {
				t3 = '你';
			}
			return `锁定技，有连环状态的其他角色受到火焰伤害时，${t3}选择一项：${t1}${t2}。`;
		},
		xinxhjsxrmbiyi(player, skill) {
			const storage = player.storage[skill];
			const skills = player.getStorage("xinxhjsxrmbiyi_skill");
			let yang = skills.length ? `${skills.map(skill => get.poptip(skill)).join("、")}` : "无技能",
				yin = `${get.poptip("xiaoji")}`;
			if (storage) {
				yin = `<span class='bluetext'>${yin}</span>`;
			} else {
				yang = `<span class='firetext'>${yang}</span>`;
			}
			let start = "转换技。你视为拥有：",
				end = "。当你发动当前分支的对应技能时，切换本技能状态。";
			return `${start}阳：${yang}；阴：${yin}${end}`;
		},
		xinxhjsxrmdancui(player, skill) {
			const bool = player.getStorage(skill, false);
			let type = !bool ? get.poptip("sxrm_qidingSkill") : "锁定技";
			let forced = !bool ? "可以" : "须";
			return `${type}。当你造成伤害时，你${forced}弃置两张牌（无牌则不弃，不足则全弃），令此伤害+1。`;
		},
		xinxhjdcmurui: player => {
			let filters = [
				{ key: "roundStart", text: "每轮开始时；" },
				{ key: "roundEnd", text: "每轮结束时；" },
				{ key: "phaseBegin", text: "你的回合开始时。" },
			];

			let storage = player.getStorage("xinxhjdcmurui_filter");
			let str1 = '若此牌造成了伤害，则你摸两张牌并删除对应选项。';
			if (player.getStorage("xinxhjdcmurui_filter").length > 2) {
				str1 = '。';
			}
			let str = filters
				.filter(f => !storage.includes(f.key))
				.map(f => f.text)
				.join("");
			return `你可于以下时机点摸一张牌并使用一张牌:${str || "你受到伤害后、出牌阶段限一次、回合结束时"}${str1}`;
		},
		xinxhjclanchengwang(player, skill) {
			const bool = player.storage[skill];
			let yang = "摸至全场最多，然后若你使用了牌，你可令一名角色弃置两张牌",
				yin = "弃至全场最少（已是最少或无牌则不弃置），然后若你使用了牌，你可令一名角色摸两张牌";
			if (bool) {
				yin = `<span class='bluetext'>${yin}</span>`;
			} else {
				yang = `<span class='firetext'>${yang}</span>`;
			}
			let start = "转换技，每回合限一次。当你需要使用牌时（无懈可击除外），你可将手牌：",
				end = "。若你未使用牌，你与当前回合角色各失去1点体力。";
			return `${start}阳，${yang}；阴，${yin}${end}`;
		},
		xinxhjyizan_use(player) {
			if (player.storage.yizan) {
				return "你可以将一张基本牌当做任意基本牌使用或打出。";
			}
			return "你可以将两张牌当做任意基本牌使用或打出。";
		},
		xinxhjdcsbxieshu(player, skill) {
			const usable = player.storage[skill] ? "" : "每回合限一次，";
			let num = player.storage[skill] ? 2 : 1;
			return `${usable}你使用牌指定其他角色为目标后，你可令此牌对其中一个目标无效并获得其${get.cnNumber(num)}张牌。`;
		},

	},
	//武将介绍
	characterIntro: {

	},
	//武将替换
	characterReplace: {

	},
	characterFilter: {//本体禁将

	},
	characterSubstitute: {//皮肤切换
		xinxhj_yuji: [
			['xinxhj_yuji_shadow', [((lib.device || lib.node) ? 'ext:' : 'db:extension-') + '永夜之境/image/huaijiu/xinxhj_yuji_shadow.png',
				'tempname:pot_yuji_shadow',
				'die:pot_yuji_shadow'
			]],
		],
		xinxhj_dc_sb_lvmeng: [
			['xinxhj_dc_sb_lvmeng_shadow', ['ext:永夜之境/image/xinxhj_dc_sb_lvmeng_shadow.png',
				'tempname:xinxhj_dc_sb_lvmeng_shadow',
				'die:dc_sb_lvmeng',
			]],
		],
		xinxhj_v_zhangliao: [
			['xinxhj_v_zhangliao_shadow', [((lib.device || lib.node) ? 'ext:' : 'db:extension-') +
				'永夜之境/image/huaijiu/xinxhj_v_zhangliao_shadow.png',
				'tempname:v_zhangliao',
				'die:v_zhangliao'
			]],
		],
		xinxhj_v_guanyinping: [
			['xinxhj_v_guanyinping_shadow', [((lib.device || lib.node) ? 'ext:' : 'db:extension-') +
				'永夜之境/image/huaijiu/xinxhj_v_guanyinping_shadow.png',
				'tempname:v_guanyinping_shadow',
				'die:v_guanyinping_shadow'
			]],
		],
		xinxhj_yj_sb_guojia: [["yj_sb_guojia_shadow", ["tempname:yj_sb_guojia_shadow", "die:yj_sb_guojia_shadow"]]],
		xinxhj_dc_sb_zhouyu: [["dc_sb_zhouyu_shadow", ["tempname:dc_sb_zhouyu_shadow", 'die:dc_sb_zhouyu_shadow']]],
		xinxhj_sb_pangtong: [["dc_sb_pangtong_shadow", ["tempname:dc_sb_pangtong_shadow", 'die:dc_sb_pangtong_shadow']]],
		xinxhj_ndc_sb_luxun: [["dc_sb_luxun_shadow", ["tempname:dc_sb_luxun_shadow", 'die:dc_sb_luxun_shadow']]],
		xinxhj_dc_sb_luxun: [["dc_sb_luxun_shadow", ["tempname:dc_sb_luxun_shadow", 'die:dc_sb_luxun_shadow']]],
		xinxhj_pot_zhouyu: [["pot_zhouyu_shadow", ["tempname:pot_zhouyu_shadow"]]],
		xinxhj_jsrg_simazhao: [["jin_jsrg_simazhao", ["tempname:jin_jsrg_simazhao", "die:jin_jsrg_simazhao"]]],
		xinxhj_pot_taishici: [["pot_taishici_shadow1", ["die:pot_taishici"]],
		["pot_taishici_shadow2", ["die:pot_taishici"]],
		["pot_taishici_shadow3", ["die:pot_taishici"]],
		["pot_taishici_shadow4", ["die:pot_taishici"]],],
	},
	//武将姓名
	pinyins: {

	},
	//武将称号
	characterTitle: {
		//武将ID:" ",

	},
	//珠联璧合
	perfectPair: {

	},
	//衍生卡牌
	card: {

	},
	//技能
	skill: {
		xinxhjjsrgzhaoxiong: {
			audio: 'jsrgzhaoxiong',
			trigger: { player: "phaseZhunbeiBegin" },
			limited: true,
			skillAnimation: true,
			animationColor: "thunder",
			filter(event, player) {
				return player.isDamaged() && player.hasAllHistory("useSkill", evt => evt.skill == "jsrgxiezheng");
			},
			async content(event, trigger, player) {
				player.awakenSkill(event.name);
				player.changeSkin({ characterName: "xinxhj_jsrg_simazhao" }, "jin_jsrg_simazhao");
				await player.changeGroup("jin");
				await player.addSkills(["jsrgweisi", "xinxhjjsrgdangyi"]);
			},
			derivation: ["jsrgweisi", "xinxhjjsrgdangyi"],
			ai: {
				combo: "jsrgxiezheng",
			},
		},
		xinxhjjsrgdangyi: {
			trigger: { source: "damageBegin1" },
			check(event, player) {
				return (
					get.attitude(player, event.player) < 0 &&
					!event.player.hasSkillTag("filterDamage", null, {
						player: player,
						card: event.card,
					})
				);
			},
			logTarget: "player",
			filter(event, player) {
				return true;
			},
			async content(event, trigger, player) {
				trigger.num++;
			},
			audio: 2,
		},
		//黄舞蝶
		xinxhjdcshuangrui: {
			onChooseTarget(event, player) {
				event.targetprompt2.add(target => {
					if (event.getParent().skill !== "xinxhjdcshuangrui" || !target.classList.contains("selectable")) {
						return;
					}
					if (player.inRange(target)) {
						return "加伤";
					} else {
						return "不可响应";
					}
				});
			},
			audio: 'dcshuangrui',
			trigger: { player: "phaseZhunbeiBegin" },
			filter(event, player) {
				return game.hasPlayer(current => {
					return current != player && player.canUse({ name: "sha", isCard: true }, current, false);
				});
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt2(event.skill), function (card, player, target) {
						return target != player && player.canUse({ name: "sha", isCard: true }, target, false);
					})
					.set("ai", target => {
						const player = get.player(),
							card = { name: "sha", isCard: true };
						return get.effect(target, card, player, player);
					})
					.set("_get_card", { name: "sha", isCard: true })
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				let directHit = [],
					baseDamage = 1;
				if (player.inRange(target)) {
					baseDamage++;
					await player.addTempSkills("xinxhjdcshaxue");
				} else {
					directHit.addArray(game.players);
					await player.addTempSkills("xinxhjdcshouxing");
				}
				await player.useCard({ name: "sha", isCard: true }, target, false).set("directHit", directHit).set("baseDamage", baseDamage);
			},
			ai: {
				skillTagFilter(player, tag, arg) {
					if (!_status.event.getParent("xinxhjdcshuangrui_cost", true, true)) {
						return false;
					}
					return !player.inRange(arg.target);
				},
				directHit_ai: true,
			},
			derivation: ["xinxhjdcshouxing", "xinxhjdcshaxue"],
		},
		xinxhjdcfuxie: {
			audio: 'dcfuxie',
			enable: "phaseUse",
			filter(event, player) {
				return game.hasPlayer(current => current != player && current.countCards("he"));
			},
			chooseButton: {
				dialog(event, player) {
					const skills = player.getSkills(null, false, false).filter(skill => {
						let info = get.info(skill);
						if (!info || info.charlotte || get.skillInfoTranslation(skill, player).length == 0) {
							return false;
						}
						return true;
					});
					const dialog = ui.create.dialog("伏械：弃置一张装备牌或失去1个技能");
					dialog.direct = true;
					dialog.add([
						[["discardEquip1", "弃置装备牌"]],
						(item, type, position, noclick, node) => {
							node = ui.create.buttonPresets.tdnodes(item, type, position, noclick);
							node.link = ["discard", "equip"];
							return node;
						},
					]);
					dialog.add([skills, "skill"]);
					return dialog;
				},
				filter(button, player) {
					if (Array.isArray(button.link)) {
						return player.countDiscardableCards(player, "he", card => get.type(card) == button.link[1]);
					}
					return true;
				},
				check(button) {
					const player = get.player();
					if (Array.isArray(button.link)) {
						if (player.countDiscardableCards(player, "he", card => get.type(card) == button.link[1] && get.value(card) < 10)) {
							return 3;
						}
						return 1;
					}
					if (["xinxhjdcshouxing", "xinxhjdcshaxue"].includes(button.link)) {
						return 4;
					}
					return 2;
				},
				backup(links, player) {
					return {
						audio: "dcfuxie",
						choice: links[0],
						filterCard(card) {
							const { choice } = get.info("xinxhjdcfuxie_backup");
							if (Array.isArray(choice)) {
								return get.type(card) == "equip" && lib.filter.cardDiscardable(card, player, "xinxhjdcfuxie");
							}
							return false;
						},
						position: "he",
						selectCard() {
							const { choice } = get.info("xinxhjdcfuxie_backup");
							if (Array.isArray(choice)) {
								return 1;
							}
							return -1;
						},
						filterTarget(card, player, target) {
							return target != player && target.countCards("he");
						},
						async content(event, trigger, player) {
							const { choice } = get.info("xinxhjdcfuxie_backup");
							if (Array.isArray(choice)) {
								await player.modedDiscard(event.cards);
							} else {
								await player.removeSkills(choice);
							}
							const target = event.target;
							await target.chooseToDiscard(2, true, "he");
						},
						ai1(card) {
							return 10 - get.value(card);
						},
						ai2(target) {
							const player = get.player();
							return get.effect(target, { name: "guohe_copy2" }, player, player);
						},
					};
				},
				prompt(links, player) {
					let prompt = Array.isArray(links[0]) ? "弃置一张装备牌" : `失去【${get.translation(links[0])}】`;
					return `${prompt}，令一名角色弃置两张牌`;
				},
			},
			subSkill: {
				backup: {},
			},
			ai: {
				order: 3,
				result: {
					player(player, target) {
						if (["xinxhjdcshouxing", "xinxhjdcshaxue"].some(skill => player.hasSkill(skill))) {
							return 1;
						}
						if (player.countCards("he", card => get.subtype(card) == "equip1")) {
							return 1;
						}
						return 0;
					},
				},
			},
		},
		xinxhjdcshouxing: {
			audio: 'dcshouxing',
			enable: "chooseToUse",
			filterCard: true,
			selectCard: [1, Infinity],
			position: "hse",
			viewAs: { name: "sha" },
			viewAsFilter(player) {
				if (!player.countCards("hse")) {
					return false;
				}
			},
			filterTarget(card, player, target) {
				const cards = ui.selected.cards;
				if (!cards || !cards.length) {
					return false;
				}
				if (player.inRange(target)) {
					return false;
				}
				if (get.distance(player, target) != cards.length) {
					return false;
				}
				return lib.filter.targetEnabled(card, player, target);
			},
			complexSelect: true,
			prompt: "将X张牌当伤害值和抵消牌数为等量的【杀】对一名攻击范围外的角色使用（X为你计算与其的距离）",
			check(card) {
				return 4.5 - get.value(card);
			},
			async precontent(event) {
				event.getParent().addCount = false;
				let cards2 = event.result.cards;
				event.result._apply_args = {
					shanReq: cards2.length,
					oncard: () => {
						let evt2 = get.event();
						evt2.baseDamage = cards2.length;
						for (let target of game.filterPlayer(null, null, true)) {
							let id = target.playerid;
							let map = evt2.customArgs;
							if (!map[id]) {
								map[id] = {};
							}
							map[id].shanRequired = evt2.shanReq;
						}
					}
				};
			},
			ai: {
				skillTagFilter(player) {
					if (!player.countCards("hes")) {
						return false;
					}
				},
				respondSha: true,
			},
		},
		xinxhjdcshaxue: {
			audio: 'dcshaxue',
			trigger: {
				source: "damageSource",
			},
			/* filter(event, player) {
				return event.player != player;
			}, */
			/* check(event, player) {
				return get.distance(player, event.player) <= 2;
			}, */
			logTarget: "player",
			async content(event, trigger, player) {
				await player.draw(2);
				const num = get.distance(player, trigger.player);
				if (num > 0 && trigger.player.isIn()) {
					const result = await player.chooseToDiscard(num, "he", true).forResult();
					if (result.bool && result.cards?.length) {
						const cards = result.cards;
						while (cards.some(card => player.hasUseTarget(card))) {
							const usable = cards.filter(card => player.hasUseTarget(card));
							let card;
							if (usable.length === 1) {
								card = usable[0];
							} else {
								const truth = await player.chooseCardButton(`铩雪：是否使用其中一张牌`, cards)
									.set('filterButton', button => {
										return get.player().hasUseTarget(button.link);
									}).set('ai', button => {
										return get.player().getUseValue(button.link);
									}).forResult();
								if (!truth?.bool || !truth.links?.length) {
									break;
								}
								card = truth.links[0];
							}
							cards.remove(card);
							player.$gain2(card, false);
							await game.delayx();
							const useResult = await player.chooseUseTarget(card, `铩雪：是否使用${get.translation(card)}`, false, false).forResult();
							if (!useResult?.bool) {
								break;
							}
						}
					}
				}
			},
		},
		//SP母兵脸
		xinxhjmbcuizhen: {
			audio: 'mbcuizhen',
			trigger: {
				global: "phaseBefore",
				player: "enterGame",
			},
			filter(event, player) {
				return (
					(event.name != "phase" || game.phaseNumber == 0) &&
					game.hasPlayer(current => {
						return current !== player && current.hasEnabledSlot(1);
					})
				);
			},
			async cost(event, trigger, player) {
				const num = 3;
				event.result = await player
					.chooseTarget(get.prompt(event.skill), "废除至多" + get.cnNumber(num) + "名其他角色的武器栏", [1, num], (card, player, target) => {
						return target !== player && target.hasEnabledSlot(1);
					})
					.set("ai", target => {
						const player = get.event().player;
						return (1 - get.attitude(player, target)) * Math.sqrt(get.distance(player, target));
					})
					.forResult();
			},
			group: ["xinxhjmbcuizhen_inphase", "xinxhjmbcuizhen_draw"],
			async content(event, trigger, player) {
				const targets = event.targets.slice().sortBySeat();
				for (const target of targets) {
					if (target.identityShown) {
						if (get.mode() != "identity" || player.identity != "nei") {
							player.addExpose(0.3);
						}
					}
					await target.disableEquip(1);
				}
				await game.delay();
			},
			subSkill: {
				inphase: {
					audio: "mbcuizhen",
					trigger: { player: "useCardToPlayered" },
					filter(event, player) {
						if (!player.isPhaseUsing()) {
							return false;
						}
						if (!get.is.damageCard(event.card)) {
							return false;
						}
						const target = event.target;
						return target !== player && target.hasEnabledSlot();
					},
					prompt2: `废除其的一个装备栏`,
					logTarget: "target",
					check(event, player) {
						return get.attitude(player, event.target) <= 0;
					},
					async content(event, trigger, player) {
						const target = trigger.target;
						const result = await target.chooseToDisable({ source: player }).forResult();
					},
				},
				draw: {
					audio: "mbcuizhen",
					trigger: { player: "phaseDrawBegin2" },
					forced: true,
					locked: false,
					filter(event, player) {
						return !event.numFixed;
					},
					async content(event, trigger, player) {
						trigger.num += Math.max(
							0,
							...game.filterPlayer().map(current => current.countDisabledSlot())
						) + 1;
					},
				},
			},
		},
		xinxhjmbkuili: {
			audio: 'mbkuili',
			trigger: {
				player: "damageEnd",
			},
			filter(event, player) {
				return event.source && event.source.isIn() && event.source.hasDisabledSlot();
			},
			forced: true,
			async content(event, trigger, player) {
				const source = trigger.source;
				player.line(source, "green");
				await source.chooseToEnable({ source: player });
			},
			ai: {
				neg: true,
				effect: {
					target(card, player, target) {
						if (player && player.isIn() && get.tag(card, "damage") && player.hasDisabledSlot()) {
							return [1, 0, 1, 1.5];
						}
					},
				},
			},
		},
		//谋钟会
		xinxhjdcsbxieshu: {
			audio: 'dcsbxieshu',
			trigger: { player: "useCardToPlayered" },
			usable(skill, player) {
				return player.storage[skill] ? Infinity : 1;
			},
			filter(event, player) {
				return event.targets?.some(target => target !== player && target.hasGainableCards(player, "he")) && event.isFirstTarget;
			},
			async cost(event, trigger, player) {
				const skill = 'xinxhjdcsbxieshu';
				let num = player.storage[skill] ? 2 : 1;
				const targets = trigger.targets.filter(target => target !== player && target.hasGainableCards(player, "he"));
				event.result = await player
					.chooseTarget({
						prompt: get.prompt(event.skill),
						prompt2: `令此牌对其中一个目标无效并获得其${get.cnNumber(num)}张牌`,
						filterTarget(card, player, target) {
							return get.event().targets.includes(target);
						},
						ai(target) {
							const player = get.player();
							const trigger = get.event().getTrigger();
							return -get.effect(target, trigger.card, player, player) + get.effect(target, { name: "shunshou_copy2" }, player, player);
						},
					})
					.set("targets", targets)
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				const skill = 'xinxhjdcsbxieshu';
				trigger.getParent().excluded.push(target);
				if (target.hasGainableCards(player, "he")) {
					let num = player.storage[skill] ? 2 : 1;
					await player.gainPlayerCard({ target, position: "he", forced: true, selectButton: num });
				}
			},
		},
		xinxhjdcsbzongzi: {
			audio: 'dcsbzongzi',
			juexingji: true,
			forced: true,
			skillAnimation: true,
			animationColor: "wood",
			derivation: "dcsbjinhuo",
			trigger: { player: "phaseZhunbeiBegin" },
			filter(event, player) {
				return player.getAllHistory("damage").reduce((a, evt) => a + evt.num, 0) + player.getAllHistory("sourceDamage").reduce((a, evt) => a + evt.num, 0) >= 3;
			},
			async content(event, trigger, player) {
				player.awakenSkill(event.name);
				await player.gainMaxHp();
				await player.recover();
				const list = ["选项一"];
				const choiceList = [`获得${get.poptip("dcsbjinhuo")}`, `令${get.poptip("xinxhjdcsbxieshu")}取消次数限制并将获得一张改为两张`];
				if (player.hasSkill("xinxhjdcsbxieshu", null, null, false) && !player.storage.xinxhjdcsbxieshu) {
					list.push("选项二");
				}
				const result =
					list.length > 1
						? await player
							.chooseControl({
								controls: list,
								choiceList,
								prompt: "纵恣：请选择一项",
								ai() {
									return get.event().controls.slice().randomGet();
								},
							})
							.forResult()
						: { control: list[0] };
				if (typeof result?.control === "string") {
					if (result.control === "选项一") {
						await player.gainMaxHp();
						await player.addSkills("dcsbjinhuo");
					} else {
						await player.gainMaxHp();
						player.setStorage("xinxhjdcsbxieshu", true, true);
					}
				}
			},
		},
		xinxhjfenyin: {
			audio: "ext:永夜之境/audio:4",
			locked: false,
			//记录子技能：每次使用/打出都把牌记进storage，供下面的getLastUsed读取
			group: ["xinxhjfenyin_record"],
			mod: {
				aiOrder(player, card, num) {
					if (typeof card == "object") {
						const color1 = get.info("xinxhjfenyin").getLastUsed(player)?.color;
						const color2 = get.color(card);
						if (color1 && color1 != color2) {
							return num + 10;
						}
					}
				},
			},
			trigger: { player: ["useCard", 'respond'] },
			frequent: true,
			filter(event, player) {
				const color2 = get.color(event.card);
				const suit = get.suit(event.card);
				//第三个参数是isTemp：传true会在phaseAfter/phaseBeforeStart被自动removeTip，这里需要常驻显示
				player.addTip("xinxhjfenyin", "奋音 " + get.translation(suit) + get.translation(color2));
				//取上一张使用或打出的牌（含respond）
				const color1 = get.info("xinxhjfenyin").getLastUsed(player)?.color;
				return !!(color1 && color2 && color1 != color2);
			},
			async content(event, trigger, player) {
				const used = trigger.cards || [];
				const hand = player.getCards('h').filter(card => !used.includes(card));
				const types = ['basic', 'trick', 'equip'];
				const owned = hand.map(card => get.type2(card)).unique();
				const num = Math.max(1, types.filter(type => !owned.includes(type)).length);
				await player.draw(num, 'nodelay');
			},
			getLastUsed(player) {
				return player.storage.xinxhjfenyin_last || null;
			},
			//记录本次使用/打出的牌；只存可序列化的轻量信息，避免把事件对象塞进storage
			setLastUsed(player, event) {
				const card = event?.card;
				player.storage.xinxhjfenyin_last = card
					? {
						name: get.name(card),
						suit: get.suit(card),
						number: get.number(card),
						nature: get.nature(card),
						color: get.color(card),
					}
					: null;
			},
			onremove(player) {
				delete player.storage.xinxhjfenyin_last;
				delete player.storage.temp_tip_xinxhjfenyin;
				player.removeTip("xinxhjfenyin");
			},
			subSkill: {
				record: {
					charlotte: true,
					silent: true,
					popup: false,
					forced: true,
					lastDo: true,
					trigger: { player: ["useCard", "respond"] },
					async content(event, trigger, player) {
						get.info("xinxhjfenyin").setLastUsed(player, trigger);
					},
				},
			},
			ai: {
				threaten: 3,
			},
		},
		xinxhjliji: {
			audio: "ext:永夜之境/audio:2",
			// skipZhunbei	includes("phaseZhunbei")
			// skipJudge	includes("phaseJudge")
			// skipDraw	includes("phaseDraw")
			// skipUse	includes("phaseUse")
			// skipDiscard	includes("phaseDiscard")
			// skipJieshu	includes("phaseJieshu")
			trigger: {
				player: "phaseChange",
			},
			forced: true,
			/* filter(event, player) {
				return (event.phaseList?.[event.num] || "").indexOf("phaseJudge") != -1;
			}, */
			filter(event, player) {
				return (event.phaseList?.[event.num] || "").includes("phaseJudge");
			},
			async content(event, trigger, player) {
				//把判定阶段替换成“跳过判定”（skip前缀由引擎处理：不会再结算判定区任何牌）
				trigger.phaseList[trigger.num] = `skipJudge|${event.name}`;
				game.log(player, "将判定阶段改为视为使用一张任意基本牌");
				const list = get.inpileVCardList((info) => {
					return info[0] == "basic" && player.hasUseTarget(new lib.element.VCard({ name: info[2], nature: info[3], isCard: true }), null, true);
				});
				if (list.length) {
					const result = await player.chooseButton(["力激：视为使用一张基本牌", [list, "vcard"]], true).set("ai", (button) => {
						return get.player().getUseValue({ name: button.link[2], nature: button.link[3], isCard: true });
					}).forResult();
					if (!result?.links?.length) {
						return;
					}
					await player.chooseUseTarget(get.autoViewAs({ name: result.links[0][2], nature: result.links[0][3], isCard: true }), true);
				}
				/* const card = get.autoViewAs({ name: "sha", isCard: true }, []);
				if (!player.hasUseTarget(card)) return;
				const next = player.chooseUseTarget(card, true, false);
				next.set("prompt", `###${get.translation(event.name)}###视为使用一张【杀】`);
				next.logSkill = event.name;
				await next; */
			},
			ai: {
				effect: {
					target(card) {
						if (get.type(card) === 'delay') return 'zeroplayertarget';
					},
				},
			},
		},
		xinxhjtuishi: {
			audio: 'tuishi',
			trigger: { player: "showCharacterAfter" },
			hiddenSkill: true,
			filter(event, player) {
				const target = _status.currentPhase;
				return target && event.toShow?.some(i => get.character(i).skills?.includes("xinxhjtuishi"));
			},
			async cost(event, trigger, player) {
				const targetx = _status.currentPhase;
				event.result = await player
					.chooseTarget({
						prompt: get.prompt2("xinxhjtuishi", targetx),
						filterTarget(card, player, target) {
							const targetx = get.event().targetx;
							return targetx !== target && targetx.inRange(target);
						},
						ai(target) {
							const event = get.event();
							if (!event.goon) {
								return 0;
							}
							return get.effect(target, { name: "sha" }, event.source, event.player);
						},
					})
					.set("targetx", targetx)
					.set("goon", get.damageEffect(targetx, player, player) > 0)
					.forResult();
			},
			async content(event, trigger, player) {
				const source = _status.currentPhase;
				const target = event.targets[0];
				player.line2([target]);
				await game.delayx();
				const result = await source
					.chooseToUse({
						prompt: "推弑",
						prompt2: `请对${get.translation(target)}使用一张【杀】并令${get.translation(player)}于回合结束时进入隐匿，或点击取消令${get.translation(player)}摸三张牌并对你造成1点伤害`,
						filterCard(card, player) {
							return get.name(card) === "sha" && lib.filter.filterCard.apply(this, arguments);
						},
						filterTarget(card, player, current) {
							return current === get.event().preTarget && lib.filter.filterTarget.apply(this, arguments);
						},
						addCount: false,
					})
					.set("preTarget", target)
					.forResult();
				if (!result.bool) {
					await player.draw(3);
					await source.damage({ source: player });
				} else {
					player.addTempSkill("xinxhjtuishi_yin");
				}
			},
			subSkill: {
				yin: {
					charlotte: true,
					onremove: true,
					trigger: {
						global: "phaseEnd",
					},
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						player.removeSkill(event.name);
						const Pskills = player.getSkills(null, false, false).filter(skill => {
							let info = get.info(skill);
							if (!info || info.charlotte || get.skillInfoTranslation(skill, player).length == 0) {
								return false;
							}
							return true;
						});
						player.removeSkill(Pskills);
						if (!player.hiddenSkills) player.hiddenSkills = [];
						player.hiddenSkills.addArray(Pskills);
						player.addSkill('g_hidden_ai');
						player.name = 'unknown';
						player.sex = 'male';
						player.storage.rawHp = player.hp;
						player.storage.rawMaxHp = player.maxHp;
						player.hp = 1;
						player.maxHp = 1;
						if (!_status.video) player.classList.add("unseen_show");
						player.classList.add(_status.video ? "unseen_v" : "unseen");
						if (!player.node.name_seat && !_status.video) {
							player.node.name_seat = ui.create.div(".name.name_seat", get.verticalStr(get.translation(player.name)), player);
							player.node.name_seat.dataset.nature = get.groupnature(player.group);
						}
						if (player.name2) {
							if (!_status.video) player.classList.add("unseen2_show");
							player.classList.add(_status.video ? "unseen2_v" : "unseen2");
						}
						player.update();
					},
				},
			}
		},
		xinxhjzhaoran: {
			audio: ['zhaoran', 'chengwu'],
			trigger: {
				player: "phaseBegin",
			},
			preHidden: true,
			forced: true,
			locked: false,
			filter(event, player) {
				return !player.storage.xinxhjzhaoran_started;
			},
			async content(event, trigger, player) {
				player.storage.xinxhjzhaoran_started = true;
				player.addSkill("xinxhjzhaoran_2");
				const cards = player.getCards("h");
				if (cards.length > 0) {
					await player.addShownCards({
						cards,
						gaintag: ["visible_xinxhjzhaoran"],
					});
				}
			},
			subSkill: {
				3: {
					trigger: { player: ["phaseUseEnd", "gainBegin"] },
					forced: true,
					charlotte: true,
					firstDo: true,
					silent: true,
					async content(event, trigger, player) {
						if (event.triggername === "gainBegin") {
							trigger.gaintag.add("visible_xinxhjzhaoran");
						}
						/* else {
							await player.hideShownCards({
								cards: player.getCards("h"),
								gaintag: ["visible_xinxhjzhaoran"],
							});
						} */
					},
				},
				2: {
					audio: ['zhaoran', 'chengwu'],
					group: "xinxhjzhaoran_3",
					init: (player, skill) => {
						if (!player.storage[skill]) {
							player.storage[skill] = [];
						}
					},
					onremove: true,
					trigger: {
						player: "loseAfter",
						global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
					},
					forced: true,
					charlotte: true,
					popup: false,
					filter(event, player, name) {
						if (name === "gainBegin") {
							return true;
						}
						const evt = event.getl(player);
						if (!evt || !evt.hs || !evt.hs.length) {
							return false;
						}
						const list = player.getStorage("xinxhjzhaoran_2");
						for (const card of evt.hs) {
							const suit = get.suit(card, player);
							if (!player.countCards("h", { suit: suit })) {//!list.includes(suit) &&
								return true;
							}
						}
						return false;
					},
					async content(event, trigger, player) {
						if (trigger.delay === false) {
							await game.delayx();
						}
						const list = [];
						const suits = get.copy(player.storage.xinxhjzhaoran_2);
						suits.addArray(player.getCards("h").map(card => get.suit(card)));
						const evt = trigger.getl(player);
						for (const card of evt.hs) {
							const suit = get.suit(card, player);
							if (!suits.includes(suit)) {
								list.add(suit);
							}
						}
						//player.markAuto("xinxhjzhaoran_2", list);
						const filterTarget = (card, currentPlayer, target) => {
							return target !== currentPlayer && target.countDiscardableCards(currentPlayer, "he") > 0;
						};
						for (let count = list.length; count > 0; count--) {
							if (!game.hasPlayer(current => filterTarget(null, player, current))) {
								player.logSkill("xinxhjzhaoran_2");
								await player.draw();
								continue;
							}
							const result = await player
								.chooseTarget({
									prompt: '昭然',
									prompt2: "弃置一名其他角色的一张牌或摸一张牌",
									filterTarget,
									ai(target) {
										const attitude = get.attitude(player, target);
										if (attitude >= 0) {
											return 0;
										}
										if (target.countCards("he", card => get.value(card) > 5)) {
											return -attitude;
										}
										return 0;
									},
								})
								.forResult();
							if (!result.bool || !result.targets?.length) {
								player.logSkill("xinxhjzhaoran_2");
								await player.draw();
								continue;
							}
							const target = result.targets[0];
							player.logSkill("xinxhjzhaoran_2", target);
							await player.discardPlayerCard({
								target,
								position: "he",
								forced: true,
							});
						}
					},
					intro: {
						content: "已因$牌触发过效果",
					},
				}

			},

		},
		xinxhjxinchoufa: {
			audio: "choufa",
			inherit: "choufa",
			async content(event, _trigger, player) {
				const target = event.targets[0];
				const result = await player
					.choosePlayerCard({
						target,
						position: "h",
						forced: true,
					})
					.forResult();
				if (!result?.bool || !result.cards?.length) {
					return;
				}
				await player.showCards(result.cards, `${get.translation(player)}对${get.translation(target)}发动了【筹伐】`);
				await player.gain(result.cards, 'gian2');
				const type = get.type2(result.cards[0], target);
				const hs = target.getCards("h", card => card !== result.cards?.[0] && get.type2(card, target) !== type);
				if (!hs.length) {
					return;
				}
				target.addGaintag(hs, "xinxhjxinchoufa");
				target.addSkill("xinxhjxinchoufa_2");
			},
			subSkill: {
				2: {
					charlotte: true,
					onremove(player) {
						player.removeGaintag("xinxhjxinchoufa");
					},
					mod: {
						cardname(card) {
							if (get.itemtype(card) === "card" && card.hasGaintag("xinxhjxinchoufa")) {
								return "sha";
							}
						},
						cardnature(card) {
							if (get.itemtype(card) === "card" && card.hasGaintag("xinxhjxinchoufa")) {
								return false;
							}
						},
					},
				},
			}
		},
		//谋孙坚
		xinxhjolsbhulie: {
			audio: 'olsbhulie',
			trigger: {
				player: "useCardToPlayered",
			},
			filter(event, player) {
				if (event.targets.length != 1 || !["sha", "juedou"].includes(event.card.name)) {
					return false;
				}
				return !player.getStorage("xinxhjolsbhulie_used").includes(event.card.name);
			},
			check(event, player) {
				return get.attitude(player, event.targets[0]) <= 0;
			},
			logTarget: event => event.targets[0],
			async content(event, trigger, player) {
				const evt = trigger.getParent();
				if (typeof evt.baseDamage != "number") {
					evt.baseDamage = 1;
				}
				evt.baseDamage++;
				player.addTempSkill("xinxhjolsbhulie_used");
				player.markAuto("xinxhjolsbhulie_used", trigger.card.name);
				const target = trigger.targets[0],
					sha = get.autoViewAs({ name: "sha", isCard: true });
				player
					.when("useCardAfter")
					.filter(
						evt =>
							evt == trigger.getParent() &&
							target.canUse(sha, player, false) &&
							target.isIn() &&
							!game.hasPlayer2(current => {
								return current.hasHistory("damage", evtx => evtx.card === evt.card);
							})
					)
					.step(async (event, trigger, player) => {
						//await player.draw(2);
						await player.recover();
						const { bool } = await player
							.chooseBool("虎烈", `是否令${get.translation(target)}视为对你使用一张杀？`)
							.set("choice", get.effect(player, sha, target, player) > 0)
							.forResult();
						if (bool) {
							await target.useCard(sha, player, false);
						}
					});
			},
			subSkill: {
				used: {
					charlotte: true,
					onremove: true,
				},
			},
		},
		xinxhjolsbyipo: {
			audio: 'olsbyipo',
			trigger: { player: "changeHpAfter" },
			filter(event, player) {
				const hp = player.getHp();
				if (hp <= 0 || event.changedHp == 0) {
					return false;
				}
				/* return !player
					.getAllHistory("custom", evt => evt.xinxhjolsbyipo_num)
					.map(evt => evt.xinxhjolsbyipo_num)
					.includes(hp); */
				return true;
			},
			async cost(event, trigger, player) {
				/* player.getHistory("custom").push({
					xinxhjolsbyipo_num: player.getHp(),
				}); */
				event.result = await player
					.chooseTarget(get.prompt2(event.name.slice(0, -5)))
					.set("ai", target => {
						const player = get.player();
						if (player.getDamagedHp() == 1 && target.countCards("he") == 0) {
							return 0;
						}
						if (get.attitude(player, target) > 0) {
							return 10 + get.attitude(player, target);
						}
						if (player.getDamagedHp() == 1) {
							return -1;
						}
						return 1;
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const num = Math.max(player.getDamagedHp(), 1);
				const [target] = event.targets;
				let directcontrol = num == 1;
				if (!directcontrol) {
					const str1 = "摸" + get.cnNumber(num, true) + "弃一";
					const str2 = "摸一弃" + get.cnNumber(num, true);
					directcontrol =
						str1 ==
						(
							await player
								.chooseControl(str1, str2, function (event, player) {
									return _status.event.choice;
								})
								.set("choice", get.attitude(player, target) > 0 ? str1 : str2)
								.set("prompt", "毅魄：请选择一项")
								.forResult()
						).control;
				}
				if (directcontrol) {
					await target.draw(num);
					await target.chooseToDiscard(true, "he");
				} else {
					await target.draw();
					await target.chooseToDiscard(num, true, "he", "allowChooseAll");
				}
			},
		},
		//OL谋太史慈
		xinxhjolsbdulie: {
			audio: 'olsbdulie',
			trigger: { target: "useCardToTarget" },
			filter(event, player) {
				if (!event.isFirstTarget || event.targets.length != 1) {//event.player == player ||
					return false;
				}
				if (player.getAttackRange() <= 0) {
					return;
				}
				return ["basic", "trick"].includes(get.type(event.card));
			},
			prompt2(event, player) {
				return "令" + get.translation(event.card) + "额外结算一次，然后你摸等同于你攻击范围的牌";
			},
			check(event, player) {
				const num = player.getAttackRange();
				if (get.effect(player, event.card, event.player, player) > 0) {
					return true;
				}
				if (num >= 3) {
					return true;
				}
				if (event.card.name == "guohe" || event.card.name == "shunshou" || event.card.name == "zhujinqiyuan") {
					return num > (event.effectCount || 0);
				}
				if (!get.tag(event.card, "damage")) {
					return true;
				}
				return num > 1;
			},
			usable: 1,
			async content(event, trigger, player) {
				trigger.getParent().effectCount++;
				const num = Math.min(5, player.getAttackRange());
				if (num > 0) {
					await player.draw(num);
				}
				/* player
					.when({ global: "useCardAfter" })
					.filter(evt => evt == trigger.getParent())
					.step(async () => {
						const num = Math.min(5, player.getAttackRange());
						if (num > 0) {
							await player.draw(num);
						}
					}); */
			},
		},
		xinxhjolsbdouchan: {
			audio: 'olsbdouchan',
			trigger: { global: "roundStart" },
			forced: true,
			async content(event, trigger, player) {
				if (player.countMark("xinxhjolsbdouchan") < 3) {
					player.addMark("xinxhjolsbdouchan", 1, false);
				}
				const card = get.cardPile2(card => card.name == "juedou");
				if (card) {
					player.gain(card, "gain2");
				} else {
					await player.draw(2);
				}
			},
			mod: {
				attackRange(player, num) {
					return num + player.countMark("xinxhjolsbdouchan");
				},
				cardUsable(card, player, num) {
					if (card.name == "sha") {
						return num + player.countMark("xinxhjolsbdouchan");
					}
				},
			},
			intro: { content: "<li>攻击范围+#<br><li>使用【杀】的次数上限+#" },
		},
		//孙峻
		xinxhjmbxiongtu: {
			audio: 'mbxiongtu',
			logAudio: index => (typeof index === "number" ? `mbxiongtu${index}.mp3` : 2),
			enable: "phaseUse",
			/* usable(skill, player) {
				return player.hasSkill(skill + "_double") ? 2 : 1;
			}, */
			usable: 1,
			filter(event, player) {
				return game.hasPlayer(target => target.hasCards("he") && target != player);
			},
			filterTarget(card, player, target) {
				return target.hasCards("he") && target != player;
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				if (!target.hasCards("he")) {
					return;
				}
				const result = await player.choosePlayerCard(`凶图：请展示${get.translation(target)}的一张牌`, target, "he", true).forResult();
				if (result?.cards?.length) {
					const card = result.cards[0];
					await player.showCards(card, `${get.translation(player)}发动了【${get.translation(event.name)}】`);
					const num = lib.suit.slice(0).removeArray(
						get
							.discarded()
							.map(card => get.suit(card))
							.unique()
					).length;
					const resultx =
						num > 0
							? await player
								.chooseToDiscard({
									prompt: `凶图：弃置${num}张牌对${get.translation(target)}造成1点伤害或取消并弃置${get.translation(card)}`,
									position: "he",
									selectCard: num,
									ai(card) {
										if (get.event().num > 2) {
											return 0;
										}
										return 6 - get.value(card);
									},
								})
								.set("num", num)
								.forResult()
							: await player
								.chooseBool({
									prompt: `凶图：对${get.translation(target)}造成1点伤害或取消并弃置${get.translation(card)}`,
									ai() {
										const { player, target } = get.event();
										if (get.damageEffect(target, player, player) > 0) return true;
										return false;
									},
								})
								.set("target", target)
								.forResult();
					if (resultx?.bool) {
						player.logSkill("xinxhjmbxiongtu", [target], null, null, [get.rand(3, 4)]);
						await target.damage();
					} else {
						await target.modedDiscard(card, player);
					}
					player.addTempSkill(event.name + "_effect");
				}
			},
			ai: {
				order: 1,
				result: {
					target: -1,
				},
			},
			subSkill: {
				effect: {
					audio: "xinxhjmbxiongtu",
					charlotte: true,
					forced: true,
					trigger: {
						source: "damageSource",
					},
					filter(event, player) {
						return event.getParent().name != "xinxhjmbxiongtu";
					},
					async content(event, trigger, player) {
						player.removeSkill(event.name);
						delete player.getStat("skill")["xinxhjmbxiongtu"];
						//player.addTempSkill("xinxhjmbxiongtu_double", "phaseChange");
						await player.draw();
					},
					mark: true,
					intro: {
						content: "下次不因此技能造成伤害后，摸一张牌并重置此技能",
					},
				},
				double: {
					charlotte: true,
				},
			},
		},
		xinxhjmbxianshuai: {
			audio: 'mbxianshuai',
			init(player, skill) {
				player.addSkill(skill + "_record");
			},
			onremove(player, skill) {
				player.removeSkill(skill + "_record");
			},
			mod: {
				cardUsable(card, player, num) {
					if (_status.currentPhase != player) {
						return;
					}
					const cards = card.cards;
					if (cards.length == 1) {
						if (player.getCards("h").includes(cards[0]) && !player.getStorage("xinxhjmbxianshuai_record").includes(get.suit(cards[0], player))) {
							return Infinity;
						}
					}
					return;
				},
			},
			trigger: { player: "useCard1" },
			filter(event, player) {
				/* if (_status.currentPhase != player) {
					return false;
				} */
				return event.xinxhjmbxianshuai && event.addCount !== false;
			},
			forced: true,
			async content(event, trigger, player) {
				trigger.addCount = false;
				const stat = player.getStat().card,
					name = trigger.card.name;
				if (typeof stat[name] === "number") {
					stat[name]--;
				}
				await player.draw();
			},
			subSkill: {
				record: {
					init(player, skill) {
						if (_status.currentPhase != player) {
							return;
						}
						const suits = player
							.getHistory("lose", evt => {
								if ((evt.relatedEvent || evt.getParent()).name != "useCard") {
									return false;
								}
								return evt.cards.length == 1 && evt.hs?.length == 1;
							})
							.map(evt => get.suit(evt.getParent()?.card))
							.unique();
						if (suits.length) {
							player.addTempSkill("xinxhjmbxianshuai_clear");
							player.markAuto(
								skill,
								suits.sort((a, b) => lib.suit.indexOf(a) - lib.suit.indexOf(b))
							);
							player.addTip(skill, `${get.translation(skill)} ${player.getStorage(skill).reduce((str, suit) => (str += get.translation(suit)), "")}`);
						}
					},
					trigger: { player: "useCard0" },
					charlotte: true,
					silent: true,
					filter(event, player) {
						/* if (_status.currentPhase != player) {
							return false;
						} */
						return (
							event.cards.length == 1 &&
							!player.getStorage("xinxhjmbxianshuai_record").includes(get.suit(event.card)) &&
							player.hasHistory("lose", evt => {
								const evtx = evt.relatedEvent || evt.getParent();
								return evtx == event && evt.hs?.length == 1;
							})
						);
					},
					async content(event, trigger, player) {
						trigger.set("xinxhjmbxianshuai", true);
						player.addTempSkill("xinxhjmbxianshuai_clear");
						player.markAuto(event.name, get.suit(trigger.card));
						player.storage[event.name] = player.getStorage(event.name).sort((a, b) => lib.suit.indexOf(a) - lib.suit.indexOf(b));
						player.addTip(event.name, `${get.translation(event.name)} ${player.getStorage(event.name).reduce((str, suit) => (str += get.translation(suit)), "")}`);
					},
					intro: {
						content: "已使用过的花色:$",
					},
				},
				clear: {
					onremove(player, skill) {
						delete player.storage.xinxhjmbxianshuai_record;
						player.unmarkSkill("xinxhjmbxianshuai_record");
						player.removeTip("xinxhjmbxianshuai_record");
					},
					charlotte: true,
				},
			},
		},
		//势太史慈 ---
		xinxhjpotzhanlie: {
			audio: 'potzhanlie',
			trigger: { global: "phaseBegin" },
			forced: true,
			locked: false,
			logAudio: () => 2,
			async content(event, trigger, player) {
				const effectMap = new Map([
					["hp", player.getHp()],
					["damagedHp", player.countMark("xinxhjpothanzhan_mark")],
					["countplayer", game.countPlayer()],
				]);
				const num = effectMap.get(player.storage.xinxhjpotzhanlie) || player.getAttackRange();
				player.addTempSkill("xinxhjpotzhanlie_addMark");
				if (num > 0) {
					player.addMark("xinxhjpotzhanlie_addMark", num, false);
				}
			},
			get limit() {
				return 6;
			},
			group: "xinxhjpotzhanlie_lie",
			subSkill: {
				addMark: {
					charlotte: true,
					onremove: true,
					audio: "xinxhjpotzhanlie3.mp3",
					trigger: { global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter"] },
					getIndex(event, player) {
						return Math.min(
							event.getd().filter(i => i.name === "sha").length,
							get.info("xinxhjpotzhanlie").limit - player.countMark("xinxhjpotzhanlie_lie"),
							Math.max(
								player.countMark("xinxhjpotzhanlie_addMark") -
								game
									.getGlobalHistory(
										"everything",
										evt => {
											if (evt === event) {
												return false;
											}
											return ["lose", "loseAsync", "cardsDiscard"].includes(evt.name) && evt.getd().some(i => i.name === "sha");
										},
										event
									)
									.reduce((sum, evt) => sum + evt.getd().filter(i => i.name === "sha").length, 0),
								0
							)
						);
					},
					forced: true,
					async content(event, trigger, player) {
						player.addMark("xinxhjpotzhanlie_lie", 1);
					},
					intro: { content: "本回合前#张【杀】进入弃牌堆后，获得等量“烈”标记" },
				},
				lie: {
					trigger: { player: "phaseJieshuBegin" },
					filter: (event, player) => player.hasUseTarget(new lib.element.VCard({ name: "sha", isCard: true }), false) && player.hasMark("xinxhjpotzhanlie_lie"),
					direct: true,
					async content(event, trigger, player) {
						const str = player.hasMark("xinxhjpotzhanlie_lie") ? "移去所有“烈”，" : "";
						const next = player.chooseUseTarget({
							prompt: get.prompt("xinxhjpotzhanlie"),
							prompt2: `<div class="text center">${str}视为使用一张无次数限制的【杀】</div>`,
							card: get.autoViewAs({ name: "sha", isCard: true }),
							addCount: false,
						});
						next.set("oncard", () => {
							const currentEvent = get.event();
							const currentPlayer = currentEvent.player;
							const num = currentPlayer.countMark("xinxhjpotzhanlie_lie");
							currentPlayer.addTempSkill("xinxhjpotzhanlie_buff");
							currentPlayer.clearMark("xinxhjpotzhanlie_lie");
							currentEvent.set("xinxhjpotzhanlie", Math.floor(num / 2));
						});
						next.set("logSkill", "xinxhjpotzhanlie");
						await next;
					},
					marktext: "烈",
					intro: {
						name: "烈",
						content: "mark",
					},
				},
				buff: {
					charlotte: true,
					trigger: { player: "useCard1" },
					filter: event => event?.xinxhjpotzhanlie,
					forced: true,
					locked: false,
					popup: false,
					async content(event, trigger, player) {
						const num = trigger.xinxhjpotzhanlie,
							str = get.translation(trigger.card);
						const result = await player
							.chooseButton([
								"战烈：是否选择至多" + get.cnNumber(num) + "项执行？",
								[
									[
										["目标+1", "令" + str + "可以额外指定一个目标"],
										["伤害+1", "令" + str + "基础伤害值+1"],
										["弃牌响应", "令" + str + "需额外弃置一张牌方可响应"],
										["摸牌", str + "结算完毕后，你摸三张牌"],
									],
									"textbutton",
								],
							])
							.set("selectButton", [1, num])
							.set("ai", button => {
								const player = get.player(),
									trigger = get.event().getTrigger(),
									choice = button.link;
								switch (choice) {
									case "目标+1":
										return Math.max(
											...game
												.filterPlayer(target => {
													return !trigger.targets?.includes(target) && lib.filter.targetEnabled2(trigger.card, player, target) && lib.filter.targetInRange(trigger.card, player, target);
												})
												.map(target => get.effect(target, trigger.card, player, player))
										);
									case "伤害+1":
										return (trigger.targets || []).reduce((sum, target) => {
											const effect = get.damageEffect(target, player, player);
											return (
												sum +
												effect *
												(target.hasSkillTag("filterDamage", null, {
													player: player,
													card: trigger.card,
												})
													? 1
													: 1 + (trigger.baseDamage || 1) + (trigger.extraDamage || 0))
											);
										}, 0);
									case "弃牌响应":
										return (trigger.targets || []).reduce((sum, target) => {
											const card = get.autoViewAs({ name: "sha", nature: "stab" }, "unsure");
											return sum + get.effect(target, card, player, player);
										}, 0);
									case "摸牌":
										return get.effect(player, { name: "draw" }, player, player) * 3;
								}
							})
							.forResult();
						if (result.bool) {
							const choices = result.links;
							//game.log(player, "选择了", "#g【战烈】", "的", "#y" + choices);
							for (const choice of choices) {
								//player.popup(choice);
								switch (choice) {
									case "目标+1":
										player
											.when("useCard2")
											.filter(evt => evt === trigger)
											.step(async (event, trigger, player) => {
												const result = await player
													.chooseTarget("是否为" + get.translation(trigger.card) + "增加一个目标？", (card, player, target) => {
														const evt = get.event().getTrigger();
														return !evt.targets.includes(target) && lib.filter.targetEnabled2(evt.card, player, target) && lib.filter.targetInRange(evt.card, player, target);
													})
													.set("ai", target => {
														const player = get.player(),
															evt = get.event().getTrigger();
														return get.effect(target, evt.card, player);
													})
													.forResult();
												if (result?.bool && result.targets?.length) {
													const [target] = result.targets;
													player.line(target, trigger.card.nature);
													trigger.targets.add(target);
													game.log(target, "成为了", trigger.card, "的额外目标");
												}
											});
										break;
									case "伤害+1":
										trigger.baseDamage++;
										game.log(trigger.card, "造成的伤害", "#y+1");
										break;
									case "弃牌响应":
										player.addTempSkill("xinxhjpotzhanlie_guanshi");
										player.markAuto("xinxhjpotzhanlie_guanshi", [trigger.card]);
										break;
									case "摸牌":
										player
											.when("useCardAfter")
											.filter(evt => evt === trigger)
											.step(async () => await player.draw(3));
										break;
								}
							}
						}
					},
				},
				guanshi: {
					charlotte: true,
					onremove: true,
					audio: "xinxhjpotzhanlie",
					trigger: { player: "useCardToBegin" },
					filter(event, player) {
						if (!event.target?.isIn()) {
							return false;
						}
						return !event.getParent().directHit.includes(event.target) && player.getStorage("xinxhjpotzhanlie_guanshi").includes(event.card);
					},
					forced: true,
					logTarget: "target",
					async content(event, trigger, player) {
						const { target } = trigger;
						const result = await target
							.chooseToDiscard("战烈：弃置一张牌，否则不可响应" + get.translation(trigger.card), "he")
							.set("ai", card => {
								const player = get.player(),
									trigger = get.event().getTrigger();
								if (get.effect(player, trigger.card, trigger.player, player) >= 0) {
									return 0;
								}
								const num = player.countCards("hs", { name: "shan" });
								if (num === 0) {
									return 0;
								}
								if (card.name === "shan" && num <= 1) {
									return 0;
								}
								return 8 - get.value(card);
							})
							.forResult();
						if (!result?.bool) {
							trigger.set("directHit", true);
							game.log(target, "不可响应", trigger.card);
						}
					},
				},
			},
		},
		xinxhjpothanzhan: {
			group: ["xinxhjpothanzhan_mark"],
			subSkill: {
				mark: {
					charlotte: true,
					//onremove:true,
					// group 展开出来的子技能不会走 addSkill，mark:true 不会被处理，需要手动建立标记
					init(player, skill) {
						player.markSkill(skill);
					},
					// 造成伤害后刷新标记显示（damageEnd 时 sourceDamage 才写入历史）
					trigger: { source: "damageEnd" },
					forced: true,
					silent: true,
					firstDo: true,
					async content(event, trigger, player) {
						player.addMark("xinxhjpothanzhan_mark", trigger.num, false);
						//player.markSkill("xinxhjpothanzhan_mark");
					},
					intro: {
						markcount(storage, player) {
							//return player.getAllHistory("sourceDamage").reduce((sum, evt) => sum + evt.num, 0);
							return player.countMark("xinxhjpothanzhan_mark");
						},
						content(storage, player) {
							const num = player.countMark("xinxhjpothanzhan_mark");
							return `〖振锋〗发动前，你本局造成的伤害数：${num}`;
						},
					},
				}
			},
			audio: 'pothanzhan',
			enable: "phaseUse",
			usable: 1,
			filterTarget: lib.filter.notMe,
			async content(event, trigger, player) {
				const target = event.targets[0];

				const num = (() => {
					return (
						({
							hp: player.getHp(),
							damagedHp: player.countMark("xinxhjpothanzhan_mark"),
							countplayer: game.countPlayer(),
						}[player.storage.xinxhjpothanzhan] ?? player.maxHp)
					);
				})();
				if (num > 0) {
					await player.drawTo(num);
				}

				//await player.drawTo(player.maxHp);
				const juedou = new lib.element.VCard({ name: "juedou", isCard: true });
				if (player.canUse(juedou, target)) {
					await player.useCard(juedou, target, false);
				}
			},
			ai: {
				order(item, player) {
					if ((player.countCards("h", { name: "sha" }) || player.maxHp - player.countCards("h")) > 1) {
						return 10;
					}
					return 1;
				},
				result: {
					target(player, target) {
						return (
							get.effect(target, new lib.element.VCard({ name: "juedou", isCard: true }), player, player) /* -
							Math.max(
								0,
								Math.min(
									3,
									(() => {
										return (
											({
												hp: target.getHp(),
												damagedHp: target.getDamagedHp(),
												countplayer: game.countPlayer(),
											}[player.storage.xinxhjpothanzhan] ?? target.maxHp) - target.countCards("h")
										);
									})()
								)
							) *
							get.effect(target, { name: "draw" }, player, player) */
						);
					},
				},
			},
		},
		xinxhjpotzhenfeng: {
			limited: true,
			audio: 'potzhenfeng',
			enable: "phaseUse",
			filter(event, player) {
				return player.isDamaged() || ["xinxhjpothanzhan", "xinxhjpotzhanlie"].some(skill => player.hasSkill(skill, null, null, false));
			},
			skillAnimation: true,
			animationColor: "metal",
			logAudio: index => (typeof index === "number" ? "potzhenfeng" + index + ".mp3" : 2),
			chooseButton: {
				dialog(event, player) {
					const dialog = ui.create.dialog("振锋：你可以选择一项", "hidden");
					dialog.add([
						[
							["recover", "回复2点体力"],
							["cover", "修改〖酣战〗和〖战烈〗描述中的“X”值"],
						],
						"textbutton",
					]);
					return dialog;
				},
				filter(button, player) {
					switch (button.link) {
						case "recover":
							return player.isDamaged();
						case "cover":
							return ["xinxhjpothanzhan", "xinxhjpotzhanlie"].some(skill => player.hasSkill(skill, null, null, false));
					}
				},
				check(button) {
					const player = get.player();
					if (button.link == "recover" && player.getDamagedHp() >= 2) {
						return 10;
					}
					if (button.link == "cover") {
						let numbers = [player.getHp(), player.getDamagedHp(), game.countPlayer()];
						if (numbers.some(c => c > player.getAttackRange())) {
							return Math.max(...numbers) * 2;
						}
					}
					return 0.1;
				},
				backup(links) {
					return {
						item: links[0],
						skillAnimation: true,
						animationColor: "metal",
						log: false,
						async content(event, trigger, player) {
							player.awakenSkill("xinxhjpotzhenfeng");
							//player.removeSkill("xinxhjpothanzhan_mark");
							if (get.info(event.name).item === "recover") {
								player.logSkill("xinxhjpotzhenfeng", null, null, null, [null]);
								player.changeSkin({ characterName: "pot_taishici" }, "pot_taishici_shadow1");
								await player.recover(2);
							} else {
								let dialog = [],
									skills = ["xinxhjpothanzhan", "xinxhjpotzhanlie"].filter(skill => player.hasSkill(skill, null, null, false)),
									list = [
										["hp", "当前体力值"],
										["damagedHp", "本局造成伤害数"],
										["countplayer", "场上存活角色数"],
									];
								dialog.push("振锋：修改" + skills.map(skill => "〖" + get.translation(skill) + "〗").join("和") + "描述中的“X”为...");
								for (const skill of skills) {
									dialog.push('<div class="text center">' + get.translation(skill) + "</div>");
									dialog.push([list.map(item => [item[0] + "|" + skill, item[1]]), "tdnodes"]);
								}
								const result = await player
									.chooseButton(dialog, [1, Math.min(2, skills.length)], true)
									.set("filterButton", button => {
										return !ui.selected.buttons.some(but => but.link.split("|")[1] === button.link.split("|")[1]);
									})
									.set("ai", button => {
										const player = get.player();
										switch (button.link.split("|")[0]) {
											case "hp":
												return player.getHp();
											case "damagedHp":
												return player.countMark("xinxhjpothanzhan_mark");
											case "countplayer":
												return game.countPlayer();
										}
									})
									.forResult();
								if (result?.bool && result.links?.length) {
									player.logSkill("xinxhjpotzhenfeng", null, null, null, [get.rand(3, 4)]);
									let changeList = [];
									for (const link of result.links) {
										const [change, skill] = link.split("|");
										if (skill == "xinxhjpothanzhan") {
											changeList.push(change);
										}
										player.storage[skill] = change;
										player.popup(skill);
										game.log(player, "修改", "#g【" + get.translation(skill) + "】", "的", "#yX", "为", "#g" + list.find(item => item[0] === change)[1]);
									}
									if (changeList[0]) {
										switch (changeList[0]) {
											case "hp":
												player.changeSkin({ characterName: "pot_taishici" }, "pot_taishici_shadow3");
												break;
											case "damagedHp":
												player.changeSkin({ characterName: "pot_taishici" }, "pot_taishici_shadow2");
												break;
											case "countplayer":
												player.changeSkin({ characterName: "pot_taishici" }, "pot_taishici_shadow4");
										}
									} else {
										player.changeSkin({ characterName: "pot_taishici" }, "pot_taishici_shadow1");
									}
								}
							}
						},
					};
				},
				prompt(links) {
					return `点击“确定”，${links[0] === "recover" ? "回复2点体力" : "修改〖酣战〗和〖战烈〗描述中的“X”值"}`;
				},
			},
			subSkill: {
				backup: {},
			},
			ai: {
				order: 15,
				threaten: 2,
				result: {
					player(player) {
						if (player.countMark("xinxhjpothanzhan_mark") >= 6) {
							return 1;
						}
						return -1;
					},
				},
			},
		},
		xinxhjshanduan: {
			audio: 'shanduan',
			trigger: { player: "damageEnd" },
			//filter: (event, player) => player != _status.currentPhase,
			forced: true,
			content() {
				if (!player.storage.xinxhjshanduan) {
					player.storage.xinxhjshanduan = [2, 3, 4, 5];
				}
				var list = player.storage.xinxhjshanduan;
				for (var i = 0; i < list.length; i++) {
					var num = list[i],
						add = true;
					for (var j = 0; j < list.length; j++) {
						if (list[j] < num) {
							add = false;
							break;
						}
					}
					if (add) {
						list[i]++;
						break;
					}
				}
				player.addTip("xinxhjshanduan", get.translation("xinxhjshanduan") + " " + player.storage["xinxhjshanduan"].slice().join(" "));
				game.delayx();
			},
			init(player, skill) {
				player.storage[skill] = [2, 3, 4, 5];
				player.addTip(skill, get.translation(skill) + " " + player.storage[skill].slice().join(" "));
			},
			onremove: (player, skill) => player.removeTip(skill),
			group: ["xinxhjshanduan_draw", "xinxhjshanduan_use", "xinxhjshanduan_discard"],
			ai: {
				notemp: true,
				threaten: 3.6,
			},
			subSkill: {
				draw: {
					audio: "shanduan",
					trigger: { player: "phaseDrawBegin" },
					filter(event, player) {
						var list = event.getParent()._xinxhjshanduan;
						return !list || list.length > 0;
					},
					forced: true,
					async content(event, trigger, player) {
						let list = trigger.getParent()._xinxhjshanduan;
						if (!list) {
							trigger.getParent()._xinxhjshanduan = (player.storage.xinxhjshanduan || [2, 3, 4, 5]).slice(0);
							player.storage.xinxhjshanduan = [2, 3, 4, 5];
							player.addTip("xinxhjshanduan", get.translation("xinxhjshanduan") + " " + trigger.getParent()._xinxhjshanduan.slice().join(" "));
						}
						list = trigger.getParent()._xinxhjshanduan;
						let result;
						if (list.length == 1) {
							event._result = { index: 0 };
						} else {
							result = await player
								.chooseControl(list)
								.set("prompt", "善断：为摸牌阶段的摸牌数分配一个数值")
								.set("choice", list.indexOf(Math.max.apply(Math, list)))
								.set("ai", () => _status.event.choice)
								.forResult();
						}
						list = trigger.getParent()._xinxhjshanduan;
						const num = list[(list.length == 1 ? event._result : result).index];
						trigger.num = num;
						list.remove(num);
						game.log(player, "给", "#g摸牌阶段的摸牌数", "分配的数值是", "#y" + num);
						if (list.length) {
							player.addTip("xinxhjshanduan", get.translation("xinxhjshanduan") + " " + list.slice().join(" "));
						} else {
							player.addTip("xinxhjshanduan", get.translation("xinxhjshanduan") + " " + player.storage.xinxhjshanduan.slice().join(" "));
						}
					},
				},
				use: {
					audio: "shanduan",
					trigger: { player: "phaseUseBegin" },
					filter(event, player) {
						var list = event.getParent()._xinxhjshanduan;
						return !list || list.length > 0;
					},
					forced: true,
					async content(event, trigger, player) {
						let list = trigger.getParent()._xinxhjshanduan;
						if (!list) {
							trigger.getParent()._xinxhjshanduan = (player.storage.xinxhjshanduan || [2, 3, 4, 5]).slice(0);
							player.storage.xinxhjshanduan = [2, 3, 4, 5];
							player.addTip("xinxhjshanduan", get.translation("xinxhjshanduan") + " " + trigger.getParent()._xinxhjshanduan.slice().join(" "));
						}
						list = trigger.getParent()._xinxhjshanduan;
						let result;
						if (list.length == 1) {
							event._result = { index: 0 };
						} else {
							result = await player
								.chooseControl(list)
								.set("prompt", "善断：为攻击范围基数分配一个数值")
								.set("list", list)
								.set("ai", function () {
									var player = _status.event.player,
										list = _status.event.list,
										card = { name: "sha" };
									if (player.hasSha() && player.hasValueTarget(card, false, true) && !player.hasValueTarget(card, null, true)) {
										var range = 1;
										var equips = player.getCards("e");
										for (var i = 0; i < equips.length; i++) {
											var info = get.info(equips[i], false).distance;
											if (!info) {
												continue;
											}
											if (info.attackFrom) {
												range -= info.attackFrom;
											}
										}
										var listx = list.slice(0).sort();
										for (var i of listx) {
											if (i <= range) {
												continue;
											}
											if (
												game.hasPlayer(function (current) {
													var distance = get.distance(player, current, "attack");
													if (distance > 1 && distance <= i - range) {
														return true;
													}
													return false;
												})
											) {
												return list.indexOf(i);
											}
										}
									}
									return list.indexOf(Math.min.apply(Math, list));
								})
								.forResult();
						}
						list = trigger.getParent()._xinxhjshanduan;
						let num = list[(list.length == 1 ? event._result : result).index];
						if (!player.storage.xinxhjshanduan_effect) {
							player.storage.xinxhjshanduan_effect = {};
						}
						player.storage.xinxhjshanduan_effect.range = num;
						player.addTempSkill("xinxhjshanduan_effect");
						list.remove(num);
						game.log(player, "给", "#g攻击范围的基数", "分配的数值是", "#y" + num);
						if (list.length) {
							player.addTip("xinxhjshanduan", get.translation("xinxhjshanduan") + " " + list.slice().join(" "));
						} else {
							player.addTip("xinxhjshanduan", get.translation("xinxhjshanduan") + " " + player.storage.xinxhjshanduan.slice().join(" "));
						}
						if (list.length == 0) {
							event.finish();
							return;
						}
						let result2;
						if (list.length == 1) {
							event._result = { index: 0 };
						} else {
							result2 = await player
								.chooseControl(list)
								.set("prompt", "为使用【杀】的次数上限分配一个数值")
								.set("list", list)
								.set("ai", function () {
									var player = _status.event.player,
										list = _status.event.list;
									var sha = player.countCards("hs", function (card) {
										return get.name(card) == "sha" && player.hasValueTarget(card, null, true);
									});
									var max = player.getCardUsable("sha");
									if (sha <= max) {
										var listx = list.slice(0).sort();
										for (var i of listx) {
											if (max + i >= sha) {
												return list.indexOf(i);
											}
										}
										return list.indexOf(Math.max.apply(Math, list));
									}
									return list.indexOf(Math.min.apply(Math, list));
								})
								.forResult();
						}
						list = trigger.getParent()._xinxhjshanduan;
						num = list[(list.length == 1 ? event._result : result2).index];
						if (!player.storage.xinxhjshanduan_effect) {
							player.storage.xinxhjshanduan_effect = {};
						}
						player.storage.xinxhjshanduan_effect.sha = num;
						list.remove(num);
						game.log(player, "给", "#g使用【杀】的次数上限", "分配的数值是", "#y" + num);
						if (list.length) {
							player.addTip("xinxhjshanduan", get.translation("xinxhjshanduan") + " " + list.slice().join(" "));
						} else {
							player.addTip("xinxhjshanduan", get.translation("xinxhjshanduan") + " " + player.storage.xinxhjshanduan.slice().join(" "));
						}
					},
				},
				discard: {
					audio: "shanduan",
					trigger: { player: "phaseDiscardBegin" },
					filter(event, player) {
						var list = event.getParent()._xinxhjshanduan;
						return !list || list.length > 0;
					},
					forced: true,
					async content(event, trigger, player) {
						let list = trigger.getParent()._xinxhjshanduan;
						if (!list) {
							trigger.getParent()._xinxhjshanduan = (player.storage.xinxhjshanduan || [2, 3, 4, 5]).slice(0);
							player.storage.xinxhjshanduan = [2, 3, 4, 5];
							player.addTip("xinxhjshanduan", get.translation("xinxhjshanduan") + " " + trigger.getParent()._xinxhjshanduan.slice().join(" "));
						}
						list = trigger.getParent()._xinxhjshanduan;
						let result;
						if (list.length == 1) {
							event._result = { index: 0 };
						} else {
							result = await player
								.chooseControl(list)
								.set("prompt", "善断：为手牌上限基数分配一个数值")
								.set("choice", list.indexOf(Math.max.apply(Math, list)))
								.set("ai", () => _status.event.choice)
								.forResult();
						}
						list = trigger.getParent()._xinxhjshanduan;
						const num = list[(list.length == 1 ? event._result : result).index];
						if (!player.storage.xinxhjshanduan_effect) {
							player.storage.xinxhjshanduan_effect = {};
						}
						player.storage.xinxhjshanduan_effect.limit = num;
						player.addTempSkill("xinxhjshanduan_effect");
						list.remove(num);
						game.log(player, "给", "#g手牌上限的基数", "分配的数值是", "#y" + num);
						if (list.length) {
							player.addTip("xinxhjshanduan", get.translation("xinxhjshanduan") + " " + list.slice().join(" "));
						} else {
							player.addTip("xinxhjshanduan", get.translation("xinxhjshanduan") + " " + player.storage.xinxhjshanduan.slice().join(" "));
						}
					},
				},
				effect: {
					charlotte: true,
					onremove: true,
					mod: {
						attackRangeBase(player) {
							var map = player.storage.xinxhjshanduan_effect;
							if (typeof map?.range != "number") {
								return;
							}
							return Math.max(player.getEquipRange(player.getCards("e")), map.range);
						},
						cardUsable(card, player, num) {
							if (card.name == "sha") {
								var map = player.storage.xinxhjshanduan_effect;
								if (typeof map?.sha != "number") {
									return;
								}
								return num - 1 + map.sha;
							}
						},
						maxHandcardBase(player, num) {
							var map = player.storage.xinxhjshanduan_effect;
							if (typeof map?.limit != "number") {
								return;
							}
							return map.limit;
						},
					},
				},
			},
		},
		xinxhjyilie: {
			audio: "yilie",
			enable: ["chooseToUse", "chooseToRespond"],
			filter(event, player) {
				return get.inpileVCardList(info => {
					const name = info[2];
					if (player.getStorage('xinxhjyilie_used').includes(name)) return false;
					return get.type(name) === 'basic'
				}).some(info => {
					return player.hasCard(card => event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, [card]), player, event), 'hes');
				});
			},
			chooseButton: {
				dialog(event, player) {
					const list = get.inpileVCardList(info => {
						const name = info[2];
						if (player.getStorage('xinxhjyilie_used').includes(name)) return false;
						return get.type(name) === 'basic'
					}).filter(info => {
						return player.hasCard(card => event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, [card]), player, event), 'hes');
					});
					const dialog = ui.create.dialog("义烈", [list, "vcard"]);
					dialog.direct = true;
					return dialog;
				},
				check(button) {
					if (_status.event.getParent().type == 'phase') {
						const player = get.player(), card = { name: button.link[2], nature: button.link[3] };
						return player.getUseValue(card);
					}
					return 1 + Math.random();
				},
				backup(links, player) {
					return {
						filterCard: true,
						selectCard: 1,
						popname: true,
						check(card) {
							return 6 - get.value(card);
						},
						position: 'hse',
						viewAs: { name: links[0][2], nature: links[0][3] },
						log: false,
						async precontent(event, trigger, player) {
							player.logSkill('xinxhjyilie');
							player.addTempSkill('xinxhjyilie_used', 'roundEnd');
							player.markAuto('xinxhjyilie_used', [event.result.card.name]);
						},
					}
				},
				prompt(links, player) {
					return '将一张牌当做' + (get.translation(links[0][3]) || '') + get.translation(links[0][2]) + '使用';
				},
			},
			hiddenCard(player, name) {
				if (!lib.inpile.includes(name)) return false;
				if (!player.countCards('hes')) return false;
				return get.type(name) == "basic";
			},
			ai: {
				fireAttack: true,
				respondSha: true,
				respondShan: true,
				skillTagFilter(player) {
					if (!player.countCards("hes") || player.isTempBanned("xinxhjyilie")) return false;
				},
				order: 1,
				result: {
					player(player) {
						if (_status.event.dying) return get.attitude(player, _status.event.dying);
						return 1;
					},
				}
			},
			subSkill: {
				used: {
					charlotte: true,
					onremove: true,
					marktext: "烈",
					intro: {
						content: "本轮已使用牌名：$",
					},

				},
			},
		},
		xinxhjweilu: {
			audio: "xinfu_weilu",
			trigger: {
				source: 'damageEnd',
				player: "damageEnd",
			},
			filter(event, player) {
				//return event.source && event.source.isIn() && !player.getStorage("xinxhjweilu_effect").includes(event.source);
				if (!event.source || event.source == event.player) return false;
				if (event.source == player) {
					return event.player.isIn();
				} else {
					return event.source.isIn();
				};
			},
			forced: true,
			logTarget(event, player) {
				const target = event.player == player ? event.source : event.player;
				return target;
			},
			async content(event, trigger, player) {
				const target = trigger.player == player ? trigger.source : trigger.player;
				player.addTempSkill("xinxhjweilu_effect", { player: "die" });
				player.markAuto("xinxhjweilu_effect", [target]);
				game.delayx();
			},
			ai: {
				maixie_defend: true,
				threaten: 0.85,
				effect: {
					target(card, player, target) {
						if (player.hasSkillTag("jueqing", false, target)) {
							return;
						}
						return 0.9;
					},
				},
			},
			subSkill: {
				effect: {
					audio: "xinfu_weilu",
					trigger: { player: "phaseBegin" },
					charlotte: true,
					forced: true,
					logTarget(event, player) {
						return player.getStorage("xinxhjweilu_effect").filter(function (current) {
							return current.isIn() && current.hp > 1;
						});
					},
					async content(event, trigger, player) {
						const targets = player.getStorage("xinxhjweilu_effect");
						player.removeSkill("xinxhjweilu_effect");
						event.targets = targets.sortBySeat();
						while (targets.length > 0) {
							const target = targets.shift();
							if (target.isIn() && target.hp > 1) {
								event._delay = true;
								const num = target.hp - 1;
								player.markAuto("xinxhjweilu_recover", [[target, num]]);
								await target.loseHp(num);
							}
						}
						if (!event._delay) {
							event.finish();
							return;
						}
						player.addTempSkill("xinxhjweilu_recover", {
							player: ["phaseAfter"],
						});
						await game.delayx();
					},
					onremove: true,
					intro: { content: "已将$列入“威虏”战略打击目标" },
				},
				recover: {
					audio: "xinfu_weilu",
					charlotte: true,
					trigger: { player: "phaseEnd" },
					forced: true,
					filter(event, player) {
						let targets = player.getStorage("xinxhjweilu_recover");
						for (var i of targets) {
							if (i[0].isIn() && i[0].isDamaged()) {
								return true;
							}
						}
						return false;
					},
					onremove: true,
					logTarget(event, player) {
						let logs = [],
							targets = player.getStorage("xinxhjweilu_recover");
						for (let i of targets) {
							if (i[0].isIn() && i[0].isDamaged()) {
								logs.add(i[0]);
							}
						}
						return logs;
					},
					async content(event, trigger, player) {
						event.list = player.getStorage("xinxhjweilu_recover").slice(0);
						event.list.sort(function (a, b) {
							return lib.sort.seat(a[0], b[0]);
						});
						while (event.list.length > 0) {
							const group = event.list.shift();
							if (group[0].isIn() && group[0].isDamaged()) {
								await group[0].recover(group[1]);
								event._delay = true;
							}
						}
						if (!event._delay) {
							event.finish();
							return;
						}
						await game.delayx();
					},
				},
			},
		},
		xinxhjzengdao: {
			audio: 'xinfu_zengdao',
			enable: "phaseUse",
			filter(event, player) {
				return player.countCards("he") > 0;
			},
			filterTarget: true,
			position: "he",
			filterCard: true,
			selectCard: [1, Infinity],
			discard: false,
			lose: false,
			usable: 1,
			allowChooseAll: true,
			async content(event, trigger, player) {
				const next = event.target.addToExpansion(event.cards, "give");
				next.gaintag.add("xinxhjzengdao_2");
				await next;
				await event.target.addSkill("xinxhjzengdao_2");
				await player.drawTo(player.maxHp);
			},
			ai: {
				order() {
					return 10;
				},
				result: {
					target(player, target) {
						return 1;
					},
				},
			},
			subSkill: {
				2: {
					trigger: { source: "damageBegin1" },
					forced: true,
					charlotte: true,
					sourceSkill: "xinxhjzengdao",
					filter(event, player) {
						return player.getExpansions("xinxhjzengdao_2").length > 0;
					},
					async content(event, trigger, player) {
						const result = await player.chooseCardButton("###赠刀###获得一张“刀”令此伤害+1", player.getExpansions("xinxhjzengdao_2")).forResult();
						if (result.bool) {
							//await player.draw();
							trigger.num++;
							await player.gain(result.links, 'gain2');
						}
					},
					marktext: "刀",
					intro: {
						content: "expansion",
						markcount: "expansion",
						onunmark(storage, player) {
							player.removeSkill("xinxhjzengdao_2");
						},
					},
				}
			}
		},
		xinxhjdujin: {
			audio: 'dujin',
			trigger: { player: "drawBegin" },
			frequent: true,
			preHidden: true,
			/* filter(event, player) {
				return !event.numFixed;
			}, */
			async content(event, trigger, player) {
				trigger.num += 1 + Math.ceil(player.countCards("e") / 2);
			},
			locked: false,
			mod: {
				cardUsable(card, player, num) {
					if (card.name == "sha") {
						return num + 1 + Math.ceil(player.countCards("e") / 2);
					}
				},
			},
		},
		//威关银屏
		xinxhjdcshaowei: {
			audio: 'dcshaowei',
			audioname: ["v_guanyinping_shadow"],
			trigger: {
				player: "loseAfter",
				global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
			},
			//usable: 1,
			filter(event, player) {
				if (event.name === "gain" && event.player === player) {
					return false;
				}
				const evt = event.getl?.(player);
				if (!evt?.cards2?.length) {
					return false;
				}
				const used = player.getStorage('xinxhjdcshaowei_used') || [];
				const suits = evt.cards2
					.map(card => get.suit(card, player))
					.filter(suit => ["diamond", "heart"].includes(suit))
					.unique();
				if (!player.isDamaged() && !player.hasDisabledSlot()) {
					suits.remove("heart");
				}
				return suits.some(suit => !used.includes(suit));
			},
			getIndex(event, player) {
				const evt = event.getl?.(player);
				const used = player.getStorage('xinxhjdcshaowei_used') || [];
				return evt.cards2
					.map(card => get.suit(card, player))
					.filter(suit => ["diamond", "heart"].includes(suit))
					.unique()
					.filter(suit => !used.includes(suit));
			},
			prompt2(event, player, name, suit) {
				if (suit == "diamond") return "你失去♦️牌后，你可以摸两张牌";
				return "你失去♥️牌后，你可以回复1点体力并恢复一个装备栏";
			},
			async content(event, trigger, player) {
				const suit = event.indexedData;
				player.addTempSkill('xinxhjdcshaowei_used');
				await player.markAuto('xinxhjdcshaowei_used', [suit]);
				if (suit == "diamond") {
					await player.draw(2);
				} else {
					await player.recover();
					if (player.hasDisabledSlot()) {
						await player.chooseToEnable();
						player.changeSkin({ characterName: "xinxhj_v_guanyinping" }, "xinxhj_v_guanyinping_shadow");
					}
				}
			},
			subSkill: {
				used: {
					marktext: "绍",
					intro: {
						content: storage => `本回合已用花色：<span class="thundertext">${storage.map(suit => (suit && suit !== 'none') ? get.translation(suit) : "无").join("、")}</span>`,
					},
					charlotte: true,
					onremove: true,
				}
			}
		},
		xinxhjdcdichou: {
			audio: 'dcdichou',
			audioname: ["v_guanyinping_shadow"],
			forced: true,
			intro: {
				content: "mark",
				name2: "仇",
			},
			marktext: "仇",
			trigger: { global: "useCard" },
			filter(event, player) {
				if (player != event.player) {
					return event.targets?.includes(player);
				}
				return event.targets?.some(target => target.hasMark("xinxhjdcdichou") && target != player);
			},
			logTarget: (event, player) => (event.player != player ? event.player : event.targets.filter(target => target.hasMark("xinxhjdcdichou") && target != player)),
			async content(event, trigger, player) {
				const targets = event.targets;
				if (player !== trigger.player) {
					targets[0].addMark(event.name);
				} else {
					await game.doAsyncInOrder(targets, async target => {
						await player.draw();
						target.removeMark(event.name);
						target.getHistory("custom").push({ xinxhjdcdichou: true });
					});
				}
			},
			group: ["xinxhjdcdichou_discard", "xinxhjdcdichou_damage"],
			subSkill: {
				discard: {
					audio: "xinxhjdcdichou",
					audioname: ["v_guanyinping_shadow"],
					forced: true,
					trigger: { player: "phaseBegin" },
					filter(event, player) {
						return player.hasEnabledSlot();
					},
					async content(event, trigger, player) {
						if (player.hasEnabledSlot()) {
							await player.chooseToDisable();
						}
						player.changeSkin({ characterName: "xinxhj_v_guanyinping" }, "xinxhj_v_guanyinping");
						if (game.countPlayer(current => current != player && current.hasCards("he"))) {
							let result = await player
								.chooseTarget({
									prompt: "涤仇：获得一名其他角色一张牌",
									filterTarget(card, player, target) {
										return target != player && target.hasCards("he");
									},
									forced: true,
									ai: target => {
										return get.effect(target, { name: "shunshou_copy2" }, get.player(), get.player());
									},
								})
								.forResult();
							if (result?.bool && result.targets?.length) {
								const target = result.targets[0];
								player.line(target);
								result = await player.gainPlayerCard({ target, forced: true, position: "he" }).forResult();
								if (result?.links?.length) {
									const card = result.links[0];
									const num = get.cardNameLength(card);
									player.addTempSkill("xinxhjdcdichou_eff");
									player.addMark("xinxhjdcdichou_eff", num, false);
								}
							}
						}
					},
				},
				eff: {
					charlotte: true,
					intro: { content: "本回合攻击范围与使用【杀】的次数上限均+#" },
					onremove: true,
					mod: {
						attackRange(player, num) {
							return num + player.countMark("xinxhjdcdichou_eff");
						},
						cardUsable(card, player, num) {
							if (card.name === "sha") {
								return num + player.countMark("xinxhjdcdichou_eff");
							}
						},
					},
				},
				damage: {
					audio: "xinxhjdcdichou",
					audioname: ["v_guanyinping_shadow"],
					forced: true,
					trigger: { player: "phaseEnd" },
					filter(event, player) {
						return game.hasPlayer(current => current.hasHistory("custom", evt => evt.xinxhjdcdichou)) || game.hasPlayer(current => current.hasMark("xinxhjdcdichou"));
					},
					//logTarget: () => game.filterPlayer(i => i.hasMark("xinxhjdcdichou")).sortBySeat(),
					async content(event, trigger, player) {
						for (const current of game.filterPlayer()) {
							if (current.hasMark("xinxhjdcdichou")) {
								current.clearMark("xinxhjdcdichou");
								current.getHistory("custom").push({ xinxhjdcdichou: true });
							}
						}
						if (!game.hasPlayer(current => current.hasHistory("custom", evt => evt.xinxhjdcdichou))) return;
						const result = await player
							.chooseTarget({
								prompt: "涤仇：是否对一名本回合移除过“仇”的角色各造成1点火焰伤害",
								selectTarget: [1, Infinity],
								//forced: true,
								filterTarget: (card, player, target) => {
									return target.hasHistory("custom", evt => evt.xinxhjdcdichou);
								},
								ai: target => {
									const player = get.player();
									return get.damageEffect(target, player, player, "fire");
								},
							})
							.forResult();
						if (!result?.targets?.length) {
							return;
						}
						const targets = result.targets.sortBySeat();
						player.line(targets);
						for (const target of targets) {
							await target.damage("fire");
						}
					},
				},
			},
		},
		xinxhjrepojun: {
			audio: "repojun",
			trigger: { player: "useCardToPlayered" },
			filter(event, player) {
				if (!event.isFirstTarget) {
					return false;
				}
				return get.is.damageCard(event.card) && event.targets?.length && event.targets.some(current => current.countCards("he"));
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt2(event.skill), (card, player, target) => {
						return trigger.targets.includes(target) && target.maxHp > 0 && target.countCards("he");
					})
					.set("ai", target => {
						const player = get.player();
						const att = get.attitude(player, target);
						if (att > 0) return 0;
						return -att * target.countCards("he");
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				let next = player.choosePlayerCard(target, "he", [1, Math.min(target.maxHp, target.countCards("he"))], get.prompt("xinxhjrepojun", target), "allowChooseAll");
				next.set("ai", function (button) {
					if (!_status.event.goon) {
						return 0;
					}
					var val = get.value(button.link);
					if (button.link == _status.event.target.getEquip(2)) {
						return 2 * (val + 3);
					}
					return val;
				});
				next.set("goon", get.attitude(player, target) <= 0);
				next.set("forceAuto", true);
				next.setHiddenSkill(event.name);
				const result = await next.forResult();
				if (result.bool) {
					player.addSkill("xinxhjrepojun_2");
					const next = target.addToExpansion("giveAuto", result.cards, target);
					next.gaintag.add("xinxhjrepojun_2");
					await next;
				}
			},
			ai: {
				unequip_ai: true,
				directHit_ai: true,
				skillTagFilter(player, tag, arg) {
					if (get.attitude(player, arg.target) > 0) {
						return false;
					}
					if (tag == "directHit_ai") {
						return arg.target.hp >= Math.max(1, arg.target.countCards("h") - 1);
					}
					if (arg && arg.name == "sha" && arg.target.getEquip(2)) {
						return true;
					}
					return false;
				},
			},
			group: "xinxhjrepojun_3",
			subSkill: {
				3: {
					audio: "repojun",
					trigger: { source: "damageBegin1" },
					filter(event, player) {
						let target = event.player;
						return player.countCards("h") >= target.countCards("h") && player.countCards("e") >= target.countCards("e");
					},
					forced: true,
					locked: false,
					logTarget: "player",
					async content(event, trigger, player) {
						trigger.num++;
					},
				},
				2: {
					trigger: { global: ["phaseEnd", 'dieBegin'] },
					forced: true,
					popup: false,
					charlotte: true,
					filter(event, player) {
						return game.hasPlayer(current => player != current && current.getExpansions('xinxhjrepojun_2').length > 0);
					},
					async content(event, trigger, player) {

						let targets = game.filterPlayer(current => current != player && current.getExpansions('xinxhjrepojun_2').length > 0);
						let allCards = [];
						let ownerMap = new Map();
						game.countPlayer(current => {
							let cards = current.getExpansions('xinxhjrepojun_2');
							cards.forEach(card => {
								ownerMap.set(card, current);
								allCards.push(card);
							})
						});
						if (!allCards.length) return;
						let getCards = allCards.filter(card => get.type(card) == 'basic' || get.is.damageCard(card));

						//结算剩下的牌，准备物归原主
						let leftCards = allCards.filter(c => !getCards.includes(c));
						let returnMap = new Map(); // 创建归还账本
						for (let card of leftCards) {
							//let owner = ownerMap.get(card);
							let owner = get.owner(card);
							if (!returnMap.has(owner)) {
								returnMap.set(owner, []);
							}
							returnMap.get(owner).add(card);
						}
						if (getCards.length) {
							await player.gain(getCards, "gain2");
						}
						for (let [owner, cards] of returnMap.entries()) {
							if (cards.length) {
								await owner.gain(cards, "gain2");
							}
						}
						player.removeSkill("xinxhjrepojun_2");
					},
					intro: {
						markcount: "expansion",
						mark(dialog, storage, player) {
							var cards = player.getExpansions("xinxhjrepojun_2");
							if (player.isUnderControl(true)) {
								dialog.addAuto(cards);
							} else {
								return "共有" + get.cnNumber(cards.length) + "张牌";
							}
						},
					},

				}
			}
		},
		//吕玲绮
		xinxhjolqiwu: {
			audio: 'olqiwu',
			enable: "phaseUse",
			usable: 1,
			position: "he",
			filter(event, player) {
				if (!player.countCards("he", card => get.info("xinxhjolqiwu").filterCard(card, player))) {
					return false;
				}
				const card = new lib.element.VCard({ name: "sha", storage: { xinxhjolqiwu: true }, isCard: true });
				return player.hasUseTarget(card);
			},
			viewAs: {
				name: "sha",
				storage: {
					xinxhjolqiwu: true,
				},
				suit: "none",
				number: null,
				isCard: true,
			},
			filterCard(card, player) {
				if (!lib.filter.cardRecastable(card, player, "xinxhjolqiwu")) {
					return false;
				}
				return true;
			},
			selectCard: [1, Infinity],
			check(card) {
				const player = get.player();
				const hp = player.hp;
				const hs = player.countCards("h");
				if (player.getStorage("xinxhjolzhuangrong_destroy").includes(card)) {
					return 0;
				}
				if (ui.selected.cards.some(cardx => get.suit(card) == get.suit(cardx))) {
					return 0;
				}
				if (hp == 1) {
					if (get.name(card) == "shan") {
						return 10;
					}
					return 0;
				}
				if (hs > 3) {
					if (ui.selected.cards.length > 1) {
						return 0;
					}
					return 6 - get.value(card);
				}
				return 6 - get.value(card);
			},
			log: false,
			ignoreMod: true,
			locked: false,
			mod: {
				targetInRange(card, player) {
					if (card?.storage?.xinxhjolqiwu) {
						return true;
					}
				},
				cardUsable(card, player) {
					if (card?.storage?.xinxhjolqiwu) {
						return Infinity;
					}
				},
				aiOrder(player, card, num) {
					if (player.hasSkill("xinxhjolzhuangrong_awaken", null, null, false)) {
						return;
					}
					if (num > 0 && get.itemtype(card) === "card" && !player.getStorage("xinxhjolzhuangrong_destroy").includes(card)) {
						const subtype = get.subtype(card);
						if (!["equip1", "equip2", "equip5"].includes(subtype)) {
							return;
						}
						const list = player
							.getCards("e")
							.filter(card => Object.keys(get.info("xinxhjolzhuangrong").equipMap).includes(card.name))
							.map(cardx => get.subtype(cardx));
						if (list.includes(subtype) && !player.expandedSlots?.[subtype]) {
							return 0;
						}
					}
				},
				aiValue(player, card, num) {
					if (player.hasSkill("xinxhjolzhuangrong_awaken", null, null, false)) {
						return;
					}
					if (num > 0 && get.itemtype(card) === "card") {
						if (player.getStorage("xinxhjolzhuangrong_destroy").includes(card)) {
							return 1.5 * num;
						} else {
							const subtype = get.subtype(card);
							if (!["equip1", "equip2", "equip5"].includes(subtype)) {
								return;
							}
							const list = player
								.getCards("e")
								.filter(card => Object.keys(get.info("xinxhjolzhuangrong").equipMap).includes(card.name))
								.map(cardx => get.subtype(cardx));
							if (list.includes(subtype) && !player.expandedSlots?.[subtype]) {
								return 0.1 * num;
							}
						}
					}
				},
				aiUseful() {
					return lib.skill.xinxhjolqiwu.mod.aiValue.apply(this, arguments);
				},
			},
			async precontent(event, trigger, player) {
				const cards = event.result.cards;
				player.logSkill("xinxhjolqiwu");
				//await player.modedDiscard(cards);
				await player.recast(cards);
				event.result.card = get.autoViewAs({ name: "sha", storage: { xinxhjolqiwu: true }, isCard: true });
				event.result.cards = [];
				event.getParent().addCount = false;
				player
					.when("useCard1")
					.filter(evt => evt.getParent() == event.getParent())
					.step(async (event, trigger, player) => {
						const num = cards?.map(card => get.suit(card)).toUniqued().length;
						const func = async target => {
							const numx = Math.min(num, target.countDiscardableCards(target, "he"));
							let allCards = cards;
							const result =
								numx > 0
									? await target.chooseToDiscard("he", numx, true).forResult()
									: {
										bool: false,
									};
							if (result?.bool && result.cards?.length) {
								allCards = [...allCards, ...result.cards];
							}
							if (allCards?.some(card => card.name == "shan")) {
								player.addSkill("xinxhjolqiwu_effect");
								const gains = allCards.filter(card => card.name == "shan" && get.position(card) == "d");
								if (gains.length) {
									const next = player.gain(gains, "gain2");
									next.gaintag.add("xinxhjolqiwu");
									await next;
								}
							} else {
								trigger.directHit.addArray(game.players);
							}
						};
						await game.doAsyncInOrder(trigger.targets, func);
					});
			},
			ai: {
				order(item, player) {
					player ??= get.player();
					return get.order({ name: "sha" }, player) + 0.1;
				},
			},
			subSkill: {
				effect: {
					charlotte: true,
					onremove(player, skill) {
						player.removeGaintag("xinxhjolqiwu");
					},
					mod: {
						ignoredHandcard(card) {
							if (card.hasGaintag("xinxhjolqiwu")) {
								return true;
							}
						},
						cardDiscardable(card, player, name) {
							if (name === "phaseDiscard" && card.hasGaintag("xinxhjolqiwu")) {
								return false;
							}
						},
					},
				},
				rewrite: {},
			},
		},
		xinxhjolzhuangrong: {
			audio: 'olzhuangrong',
			trigger: { player: "phaseBegin" },
			forced: true,
			equipMap: {
				shufazijinguan: ["diamond", 1],
				linglongshimandai: ["spade", 2],
				hongmianbaihuapao: ["club", 1],
				wushuangfangtianji: ["diamond", 12],
			},
			init(player, skill) {
				const map = `${skill}_map`;
				_status[map] ??= new Map();
				if (!_status[map].has(player)) {
					_status[map].set(player, Object.keys(get.info(skill).equipMap));
				}
				game.broadcastAll(
					(map, list) => {
						_status[map] = list;
					},
					map,
					_status[map]
				);
			},
			filter(event, player) {
				if (!_status.xinxhjolzhuangrong_map?.has(player)) {
					get.info("xinxhjolzhuangrong").init(player, "xinxhjolzhuangrong");
				}
				return _status.xinxhjolzhuangrong_map.get(player)?.some(name => player.canEquip(name));
			},
			async content(event, trigger, player) {
				const list = _status.xinxhjolzhuangrong_map.get(player);
				const map = get.info(event.name).equipMap;
				if (list.length && list.some(name => player.canEquip(name))) {
					const name = list.filter(name => player.canEquip(name)).randomGet();
					const card = game.createCard2(name, map[name][0], map[name][1]);
					game.broadcastAll(
						(player, list) => {
							_status.xinxhjolzhuangrong_map.set(player, list);
						},
						player,
						list.remove(name)
					);
					if (card) {
						player.addSkill(`${event.name}_destroy`);
						player.markAuto(`${event.name}_destroy`, card);
						player.$gain2(card);
						await player.equip(card);
						await game.delayx();
					}
				}
			},
			group: "xinxhjolzhuangrong_count",
			subSkill: {
				destroy: {
					trigger: { global: "loseBegin" },
					forced: true,
					charlotte: true,
					popup: false,
					onremove: true,
					filter(event, player) {
						const storage = player.getStorage("xinxhjolzhuangrong_destroy");
						return event.cards?.some(card => storage.includes(card));
					},
					async content(event, trigger, player) {
						const storage = player.getStorage(event.name);
						for (const card of trigger.cards) {
							if (storage.includes(card)) {
								//player.unmarkAuto(event.name, card);
								card._destroy = true;
							}
						}
						if (!storage.length) {
							player.removeSkill(event.name);
						}
					},
				},
				count: {
					audio: "olzhuangrong",
					trigger: { global: "phaseEnd" },
					filter(event, player) {
						if (player.hasSkill("xinxhjolzhuangrong_awaken")) {
							return false;
						}
						const evts = player.getAllHistory("useSkill", evt => {
							return Object.keys(get.info("xinxhjolzhuangrong").equipMap)
								.flatMap(name => lib.card[name]?.skills || [])
								.includes(evt.skill);
						});
						return evts.length > 1;
					},
					skillAnimation: true,
					animationColor: "gray",
					forced: true,
					async content(event, trigger, player) {
						player.addSkill("xinxhjolzhuangrong_awaken");
						await player.gainMaxHp();
						await player.recover();
					},
				},
				awake: {
					trigger: {
						player: ["loseAfter"],
						global: ["loseAsyncAfter", "gainAfter", "equipAfter", "addJudgeAfter", "addToExpansionAfter"],
					},
					filter(event, player) {
						if (event.name == "equip" && event.player == player) {
							if (event.getParent().name == "xinxhjolzhuangrong" && !_status.xinxhjolzhuangrong_map?.get(player)?.length) {
								return true;
							}
						}
						const evts = player.getAllHistory("lose", evt => {
							if (!evt.es?.length) {
								return false;
							}
							const historys = game.getAllGlobalHistory("everything", evtx => ["lose", "equip"].includes(evtx.name) && evtx.player == player, evt).reverse();
							if (!historys.length) {
								return false;
							}
							return evt.es.some(card => {
								for (let i = 0; i < historys.length; i++) {
									const evtx = historys[i];
									if (evtx == evt) {
										continue;
									}
									if (evtx.name == "lose" && evtx.es?.includes(card)) {
										return false;
									}
									if (evtx.name == "equip" && evtx.cards?.includes(card) && evtx.getParent().name == "xinxhjolzhuangrong") {
										return true;
									}
								}
								return false;
							});
						});
						const loseEvt = evt => (event.name == "lose" ? evt : evt.getParent());
						return evts.map(loseEvt).indexOf(event) == 1;
					},
					forced: true,
					async content(event, trigger, player) {
						await player.removeSkills("xinxhjolzhuangrong");
						player.addSkill("xinxhjolzhuangrong_awaken");
						await player.gainMaxHp();
						await player.recover();
					},
				},
				awaken: {
					charlotte: true,
				},
			},
			derivation: "xinxhjolqiwu_rewrite",
		},
		xinxhjshuishi: {
			audio: "shuishi",
			enable: "phaseUse",
			usable: 1,
			frequent: true,
			manualConfirm: true,
			async content(event, trigger, player) {
				event.cards = [];
				event.suits = [];
				event.again = true;
				while (event.again) {
					event.again = false;
					await player
						.judge(result => {
							let evt = _status.event.getParent("xinxhjshuishi");
							if (evt && evt.suits && evt.suits.includes(get.suit(result))) {
								return 0;
							}
							return 1;
						})
						.set("callback", lib.skill.xinxhjshuishi.callback)
						.set("judge2", result => result.bool);
				}
				const cards = event.cards.filterInD();
				if (!cards.length) {
					return;
				}
				await player.gain(cards, "gain2");
				let finalCards = cards.filter(i => get.owner(i) == player && get.position(i) == "h");
				if (!finalCards.length) {
					return;
				}
				if (_status.connectMode) {
					game.broadcastAll(() => (_status.noclearcountdown = true));
				}
				let given_map = [];
				while (
					player.hasCard(card => finalCards.includes(card) && !card.hasGaintag("xinxhjshuishi"), "h") &&
					game.hasPlayer(current => player !== current)
				) {
					const { bool, cards, targets } = await player
						.chooseCardTarget({
							filterCard(card, player) {
								return get.event().cards.includes(card) && !card.hasGaintag("xinxhjshuishi");
							},
							selectCard: [1, Infinity],
							position: "h",
							filterTarget: lib.filter.notMe,
							prompt: "辉逝：请选择要分配的卡牌和目标",
							allowChooseAll: true,
							ai1(card) {
								return !ui.selected.cards.length && card.name == "du" ? 1 : 0;
							},
							ai2(target) {
								const player = get.event().player;
								const card = ui.selected.cards[0];
								if (card) {
									return get.value(card, target) * get.attitude(player, target);
								}
								return 0;
							},
						})
						.set("cards", finalCards)
						.forResult();
					if (bool) {
						const target = targets[0];
						if (given_map.some(i => i[0] == target)) {
							given_map[given_map.indexOf(given_map.find(i => i[0] == target))][1].addArray(cards);
						} else {
							given_map.push([target, cards]);
						}
						player.addGaintag(cards, "xinxhjshuishi");
					} else {
						break;
					}
				}
				if (_status.connectMode) {
					game.broadcastAll(() => {
						delete _status.noclearcountdown;
						game.stopCountChoose();
					});
				}
				if (given_map.length) {
					await game
						.loseAsync({
							gain_list: given_map,
							player: player,
							cards: given_map.slice().flatMap(list => list[1]),
							giver: player,
							animate: "giveAuto",
						})
						.setContent("gaincardMultiple");
				}
			},
			async callback(event, trigger, player) {
				const evt = event.getParent(2);
				event.getParent().orderingCards.remove(event.judgeResult.card);
				evt.cards.push(event.judgeResult.card);
				if (!event.getParent().result.bool) {
					return;
				}
				evt.suits.push(event.getParent().result.suit);
				await player.gainMaxHp();
				const result = await player.chooseBool("是否继续发动【慧识】？").set("frequentSkill", "xinxhjshuishi").forResult();
				if (result.bool) {
					event.getParent(2).again = true;
				}
			},
			ai: {
				order: 15,
				result: {
					player: 1,
				},
			},
		},
		xinxhjstianyi: {
			audio: 'stianyi',
			trigger: { player: "phaseZhunbeiBegin" },
			forced: true,
			juexingji: true,
			skillAnimation: true,
			animationColor: "gray",
			filter(event, player) {
				return !game.hasPlayer(current => current.getAllHistory("damage").length === 0);
			},
			async content(event, trigger, player) {
				player.awakenSkill(event.name);
				await player.gainMaxHp(2);
				await player.recover();

				const next = player.chooseTarget(true, "令一名角色获得技能〖佐幸〗");
				next.set("ai", target => get.attitude(_status.event.player, target));

				const result = await next.forResult();
				if (result.bool) {
					const target = result.targets[0];
					player.line(target, "green");
					target.storage.zuoxing = player;
					await target.addSkills("zuoxing");
				}
			},
			derivation: "zuoxing",
		},
		xinxhjsghuishi: {
			onChooseToUse(event) {
				event.targetprompt2.add(target => {
					if (event.skill !== "xinxhjsghuishi" || !target.classList.contains("selectable")) {
						return;
					}
					if (
						event.player.maxHp >= game.players.length &&
						target.getSkills(null, false, false).some(skill => {
							const info = get.info(skill);
							return info?.juexingji && !target.awakenedSkills.includes(skill);
						})
					) {
						return "觉醒";
					}
					return "摸牌";
				});
			},
			audio: "sghuishi",
			enable: "phaseUse",
			filterTarget: true,
			limited: true,
			skillAnimation: true,
			animationColor: "water",
			prompt() {
				const player = get.player();
				if (player.maxHp >= game.players.length) {
					return "选择一名角色。若其拥有未发动过的觉醒技，则你解除其中一个觉醒技的发动限制；否则其摸四张牌。";
				}
				return "令一名角色摸四张牌。";
			},
			async content(event, trigger, player) {
				const { target } = event;
				player.awakenSkill(event.name);
				const list = target.getSkills(null, false, false).filter(skill => {
					const info = get.info(skill);
					return info?.juexingji && !target.awakenedSkills.includes(skill);
				});
				if (player.maxHp >= game.players.length && list.length > 0) {
					const result =
						list.length === 1
							? { bool: true, links: list }
							: await player
								.chooseButton([`辉逝：选择一个觉醒技，令${get.translation(target)}可无视条件发动该技能`, [list, "skill"]], true)
								.set("displayIndex", false)
								.forResult();
					if (result?.bool && result.links?.length) {
						const [skill] = result.links;
						target.storage.xinxhjsghuishi_mark = skill;
						target.markSkill("xinxhjsghuishi_mark");
						const info = get.info(skill);
						if (info.filter && !info.charlotte && !info.xinxhjsghuishi_filter) {
							info.xinxhjsghuishi_filter = info.filter;
							info.filter = (event, player, ...args) => {
								if (player.storage.xinxhjsghuishi_mark) {
									return true;
								}
								return info.xinxhjsghuishi_filter(event, player, ...args);
							};
						}
					}
				} else {
					await target.draw(4);
				}

			},
			ai: {
				order: 0.1,
				expose: 0.2,
				result: {
					target(player, target) {
						if ((target !== player && player.hasUnknown()) || player.maxHp < (player.getDamagedHp() > 1 ? 5 : 6)) {
							return 0;
						}
						if (target === player && player.hasSkill("xinxhjsghuishi") && game.hasPlayer(current => current.getAllHistory("damage").length === 0)) {
							return 4;
						}
						let list = target.getSkills(null, false, false).filter(skill => {
							let info = lib.skill[skill];
							return info && info.juexingji && !target.awakenedSkills.includes(skill);
						});
						if (list.length || target.hasJudge("lebu") || target.hasSkillTag("nogain")) {
							return 0;
						}
						return 4;
					},
				},
			},
			subSkill: { mark: { charlotte: true, intro: { content: "发动【$】时无视条件" } } },
		},
		xinxhjyizan_use: {
			audio: "yizan_respond_shan",
			intro: {
				content: "已发动过#次",
			},
			enable: ["chooseToUse", "chooseToRespond"],
			hiddenCard(player, name) {
				if (get.type(name) != "basic") {
					return false;
				}
				if (!player.storage.yizan && player.countCards("hes") < 2) {
					return false;
				}
				else if (player.storage.yizan) {
					return player.hasCard(function (card) {
						return get.type(card) == "basic";
					}, "hs");
				}
				return true;
			},
			filter(event, player) {
				if (!player.storage.yizan && player.countCards("hes") < 2) {
					return false;
				}
				if (player.storage.yizan && !player.hasCard(function (card) {
					return get.type(card) == "basic";
				}, "hs")) {
					return false;
				}
				for (let name of lib.inpile) {
					if (get.type(name) != "basic") {
						continue;
					}
					if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
						return true;
					}
					if (name == "sha") {
						for (let nature of lib.inpile_nature) {
							if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) {
								return true;
							}
						}
					}
				}
				return false;
			},
			chooseButton: {
				dialog(event, player) {
					var list = [];
					for (var name of lib.inpile) {
						if (get.type(name) != "basic") {
							continue;
						}
						if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
							list.push(["基本", "", name]);
						}
						if (name == "sha") {
							for (var nature of lib.inpile_nature) {
								if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) {
									list.push(["基本", "", "sha", nature]);
								}
							}
						}
					}
					return ui.create.dialog("翊赞", [list, "vcard"], "hidden");
				},
				check(button) {
					var player = _status.event.player;
					var card = { name: button.link[2], nature: button.link[3] };
					if (
						_status.event.getParent().type != "phase" ||
						game.hasPlayer(function (current) {
							return player.canUse(card, current) && get.effect(current, card, player, player) > 0;
						})
					) {
						switch (button.link[2]) {
							case "tao":
							case "shan":
								return 5;
							case "jiu": {
								if (player.storage.yizan && player.countCards("hs", { type: "basic" }) > 2) {
									return 3;
								}
								return 0;
							}
							case "sha":
								if (button.link[3] == "fire") {
									return 2.95;
								} else if (button.link[3] == "thunder" || button.link[3] == "ice") {
									return 2.92;
								} else {
									return 2.9;
								}
						}
					}
					return 0;
				},
				backup(links, player) {
					return {
						audio: "yizan_respond_shan",
						filterCard(card, player, target) {
							if (player.storage.yizan) {
								return get.type(card) == "basic";
							} else if (ui.selected.cards.length) {
								return true;
							}
							return true;
						},
						complexCard: true,
						selectCard() {
							var player = _status.event.player;
							if (player.storage.yizan) {
								return 1;
							}
							return 2;
						},
						check(card, player, target) {
							if (!ui.selected.cards.length && get.type(card) == "basic") {
								return 6;
							} else {
								return 6 - get.value(card);
							}
						},
						viewAs: { name: links[0][2], nature: links[0][3] },
						position: "hes",
						popname: true,
						async precontent(event, trigger, player) {
							player.addMark("xinxhjyizan_use", 1, false);
						},
					};
				},
				prompt(links, player) {
					var str = player.storage.yizan ? "一张基本牌" : "两张牌";
					return "将" + str + "当做" + get.translation(links[0][3] || "") + get.translation(links[0][2]) + "使用或打出";
				},
			},
			ai: {
				order() {
					var player = _status.event.player;
					var event = _status.event;
					if (event.filterCard({ name: "jiu" }, player, event) && get.effect(player, { name: "jiu" }) > 0 && player.storage.yizan && player.countCards("hs") > 2) {
						return 3.3;
					}
					return 3.1;
				},
				skillTagFilter(player, tag, arg) {
					if (tag == "fireAttack") {
						return true;
					}
					if (!player.storage.yizan && player.countCards("hes") < 2) {
						return false;
					}
					else if (player.storage.yizan) {
						return player.hasCard(function (card) {
							return get.type(card) == "basic";
						}, "hs");
					}
					return true;
				},
				result: {
					player: 1,
				},
				respondSha: true,
				respondShan: true,
				fireAttack: true,
			},
			subSkill: {
				backup: {},
			},
		},
		//新服二赵
		xinxhjdcqingren: {
			audio: 'dcqingren',
			trigger: { global: "phaseJieshuBegin" },
			frequent: true,
			filter(event, player) {
				return player.hasHistory("respond", evt => get.type(evt.card) == "basic") || player.hasHistory("useCard", evt => get.type(evt.card) == "basic");
				//return player.hasHistory("useSkill", evt => ["xinxhjyizan_use", "xinxhjyizan_use_backup"].includes(get.sourceSkillFor(evt)));
			},
			async content(event, trigger, player) {
				//player.draw(player.getHistory("useSkill", evt => ["xinxhjyizan_use", "xinxhjyizan_use_backup"].includes(get.sourceSkillFor(evt))).length);
				player.draw(player.countHistory("respond", evt => get.type(evt.card) == "basic") + player.countHistory("useCard", evt => get.type(evt.card) == "basic"));
			},
			ai: {
				combo: "xinxhjyizan_use",
			},
		},
		xinxhjdclongyuan: {
			audio: "xinfu_longyuan",
			forced: true,
			juexingji: true,
			trigger: { global: "phaseEnd" },
			skillAnimation: true,
			animationColor: "orange",
			filter(event, player) {
				return player.countMark("xinxhjyizan_use") >= 2;
			},
			async content(event, trigger, player) {
				player.awakenSkill(event.name);
				await player.draw(2);
				await player.gainMaxHp();
				player.storage.yizan = true;
			},
			derivation: "yizan_rewrite",
			ai: { combo: "xinxhjyizan_use" },
		},
		//闪朱儁
		xinxhjolfendi: {
			audio: 'olfendi',
			trigger: { player: "useCardToPlayered" },
			filter(event, player) {
				return event.targets.length == 1 && get.is.damageCard(event.card) && event.targets[0].countCards("h") > 0;
			},
			logTarget: "target",
			async cost(event, trigger, player) {
				const { target } = trigger;
				event.result = await player
					.choosePlayerCard(target, "he", [1, Infinity], `分敌：展示${get.translation(target)}任意张牌`, "allowChooseAll")
					.set("ai", button => {
						if (_status.event.all) {
							return 1;
						}
						if (ui.selected.buttons.length) {
							return 0;
						}
						return Math.random();
					})
					.set("all", !target.mayHaveShan(player, "use") && Math.random() < 0.75)
					.set("forceAuto", true)
					.forResult();
			},
			async content(event, trigger, player) {
				const { cards, name } = event,
					{ target } = trigger;
				await target.showCards(cards, get.translation(player) + "对" + get.translation(target) + "发动了【分敌】");
				target.addTempSkill("xinxhjolfendi_tag");
				target.addGaintag(cards, "xinxhjolfendi_tag");
				target.markAuto("xinxhjolfendi_tag", [trigger.getParent()]);
				player
					.when({
						source: "damageSource",
						player: "useCardAfter",
					})
					.filter(evt => {
						if (evt.name == "useCard") {
							return evt == trigger.getParent();
						}
						return evt.getParent(evtx => evtx == trigger.getParent(), true) && evt.player == target;
					})
					.step(async (event, trigger, player) => {
						if (trigger.name == "useCard") {
							return;
						}
						player.logSkill(name, [target]);
						const cardsx = [...target.getCards("hej"), ...Array.from(ui.discardPile)].filter(card => cards.includes(card));
						if (cardsx.length) {
							await player.gain(cardsx, "give");
						}
					});
			},
			subSkill: {
				tag: {
					charlotte: true,
					onremove(player, skill) {
						player.removeGaintag(skill);
						delete player.storage[skill];
					},
					trigger: { global: "useCardAfter" },
					filter(event, player) {
						return player.getStorage("xinxhjolfendi_tag").includes(event);
					},
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						const { name } = event;
						player.unmarkAuto(name, [trigger]);
						if (!player.getStorage(name).length) {
							player.removeSkill(name);
						}
					},
					mod: {
						cardEnabled(card, player) {
							if (!card?.cards?.length || card.cards?.some(i => !i.hasGaintag("xinxhjolfendi_tag"))) {
								return false;
							}
							if (get.itemtype(card) == "card") {
								if (!card.hasGaintag("xinxhjolfendi_tag")) {
									return false;
								}
							}
						},
						cardRespondable(card, player) {
							return lib.skill.xinxhjolfendi_tag.mod.cardEnabled.apply(this, arguments);
						},
						cardSavable(card, player) {
							return lib.skill.xinxhjolfendi_tag.mod.cardEnabled.apply(this, arguments);
						},
					},
				},
			},
		},
		xinxhjoljuxiang: {
			audio: 'oljuxiang',
			trigger: {
				player: "gainAfter",
				global: "loseAsyncAfter",
			},
			usable: 1,
			filter(event, player) {
				const evt = event.getParent("phaseDraw");
				if (evt?.name == "phaseDraw") {
					return false;
				}
				const hs = player.getCards("h"),
					cards = event.getg(player).filter(i => hs.includes(i));
				return cards.length && cards.every(card => lib.filter.cardRecastable(card, player, "xinxhjoljuxiang"));
			},
			check(event, player) {
				const target = _status.currentPhase;
				if (!target || get.attitude(player, target) <= 0) {
					return false;
				}
				const evt = event.getParent("phase");
				if (!evt || !evt.phaseList.some((phase, index) => index >= evt.num && phase.startsWith("phaseUse"))) {
					return false;
				}
				if (target.getCardUsable({ name: "sha" }) >= target.countCards("hs", "sha")) {
					return false;
				}
				if (!target.hasValueTarget({ name: "sha" })) {
					return false;
				}
				const hs = player.getCards("h"),
					cards = event.getg(player).filter(i => hs.includes(i));
				return cards.reduce((val, card) => val + get.value(card), 0) < 10;
			},
			prompt2(event, player) {
				const hs = player.getCards("h"),
					cards = event.getg(player).filter(i => hs.includes(i)),
					target = _status.currentPhase;
				let str = `重铸${get.translation(cards)}`;
				if (target?.isIn()) {
					str = `${str}，然后令${get.translation(target)}本回合出杀次数+${cards.length}`;
				}
				return str;
			},
			async content(event, trigger, player) {
				const hs = player.getCards("h"),
					cards = trigger.getg(player).filter(i => hs.includes(i));
				await player.recast(cards);
				const target = _status.currentPhase;
				if (target?.isIn()) {
					player.line(target);
					target.addSkill("xinxhjoljuxiang_sha");
					target.addMark("xinxhjoljuxiang_sha", cards.length, false);
				}
			},
			subSkill: {
				sha: {
					charlotte: true,
					intro: { content: "使用【杀】的次数上限+#" },
					onremove: true,
					mod: {
						cardUsable(card, player, num) {
							if (card.name == "sha") {
								return num + player.countMark("xinxhjoljuxiang_sha");
							}
						},
					},
				},
			},
		},
		//势赵云
		xinxhjpotwuyi: {
			audio: 'potwuyi',
			logAudio(event, player) {
				return `potwuyi${player.getStorage("xinxhjpotwuyi").length + 1}.mp3`;
			},
			locked: false,
			forced: true,
			mod: {
				cardUsable(card, player) {
					if (player.getStorage("xinxhjpotwuyi").length > 1 && get.type(card) == "basic") return Infinity;
				},
				targetInRange(card, player) {
					if (player.getStorage("xinxhjpotwuyi").length > 2 && get.type(card) == "basic") return true;
				},
			},
			init(player, skill) {
				const names = player.getStorage(skill);
				/* player.countHistory("lose", evt => {
					const evtx = evt.getParent();
					const evt2 = evtx.relatedEvent || evtx.getParent();
					if (evt.hs?.length) {
						names.addArray(player.getHistory("useCard", evt3 => evt3.getParent() == evt2 && get.type(evt3.card) == "basic").map(evt3 => evt3.card.name));
						names.addArray(player.getHistory("respond", evt3 => evt3.getParent() == evt2 && get.type(evt3.card) == "basic").map(evt3 => evt3.card.name));
					}
				}); */
				const record = evt => {
					if (evt.card && get.type(evt.card) == "basic") {
						names.add(evt.card.name);
					}
				};
				player.countHistory("useCard", record);
				player.countHistory("respond", record);
				if (names.length) {
					names.unique();
					const namex = ["sha", "shan", "tao", "jiu"];
					names.sort((a, b) => namex.indexOf(a) - namex.indexOf(b));
					player.setStorage(skill, names, true);
					player.addTip(skill, `${get.translation(skill)}${names.map(name => get.translation(name)).join("")}`);
				}
			},
			onremove(player, skill) {
				delete player.storage[skill];
				player.removeTip(skill);
			},
			trigger: { player: ["useCard", "respond"] },
			filter(event, player) {
				if (player.getStorage("xinxhjpotwuyi").length >= 4) return false;//player.hasHistory("lose", evt => evt.getParent() == event && evt.hs?.length) &&
				return !player.getStorage("xinxhjpotwuyi").includes(event.card.name) && get.type(event.card) == "basic";
			},
			async content(event, trigger, player) {
				get.info(event.name).init(player, event.name);
				if (player.getStorage(event.name).length >= 4 && player.countCards("h") != 4) {
					if (player.countCards("h") < 4) await player.drawTo(4);
					else await player.chooseToDiscard({ forced: true, position: "h", selectCard: player.countCards("h") - 4 });
				}
			},
			intro: {
				content(storage, player) {
					if (!storage?.length) return "当前未使用或打出任何牌名的牌";
					let str = `当前已使用或打出：${storage.map(name => get.translation(name)).join("")}`;
					return str;
				},
			},
			group: ["xinxhjpotwuyi_weijing", "xinxhjpotwuyi_gaoda"],
			subSkill: {
				round: { charlotte: true },
				weijing: {
					audio: ["potwuyi5.mp3", "potwuyi6.mp3"],
					enable: ["chooseToUse", "chooseToRespond"],
					filter(event, player) {
						if (player.getStorage("xinxhjpotwuyi").length < 1) return false;
						if (player.hasSkill("xinxhjpotwuyi_round")) return false;
						return get.inpileVCardList(info => {
							if (!["sha", "shan"].includes(info[2])) return false;
							const card = get.autoViewAs({ name: info[2], nature: info[3] }, "unsure");
							return event.filterCard(card, player, event);
						}).length;
					},
					chooseButton: {
						dialog(event, player) {
							const list = get.inpileVCardList(info => {
								if (!["sha", "shan"].includes(info[2])) return false;
								const card = get.autoViewAs({ name: info[2], nature: info[3] }, "unsure");
								return event.filterCard(card, player, event);
							});
							return ui.create.dialog("武翊", [list, "vcard"]);
						},
						filter(button, player) {
							return _status.event.getParent().filterCard({ name: button.link[2] }, player, _status.event.getParent());
						},
						check(button) {
							if (_status.event.getParent().type != "phase") {
								return 1;
							}
							const player = get.player();
							return player.getUseValue({
								name: button.link[2],
								nature: button.link[3],
							});
						},
						backup(links, player) {
							return {
								filterCard: () => false,
								selectCard: -1,
								popname: true,
								viewAs: {
									name: links[0][2],
									nature: links[0][3],
								},
								log: false,
								async precontent(event, trigger, player) {
									player.logSkill("xinxhjpotwuyi_weijing");
									player.addTempSkill("xinxhjpotwuyi_round");
								},
							};
						},
						prompt(links, player) {
							return "视为使用或打出一张" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]);
						},
					},
					hiddenCard(player, name) {
						if (player.getStorage("xinxhjpotwuyi").length < 1) return false;
						return !player.hasSkill("xinxhjpotwuyi_round") && ["sha", "shan"].includes(name);
					},
					ai: {
						order: 3,
						result: {
							player: 1,
						},
						fireAttack: true,
						respondSha: true,
						respondShan: true,
						skillTagFilter(player, tag, arg) {
							return (() => {
								switch (tag) {
									case "fireAttack":
										return ["sha"];
									default:
										return [tag.slice("respond".length).toLowerCase()];
								}
							})().some(name => get.info("xinxhjpotwuyi_weijing").hiddenCard(player, name));
						},
					},
				},
				gaoda: {
					audio: "potwuyi",
					inherit: "boss_juejing2",
					locked: false,
					filter(event, player) {
						if (player.getStorage("xinxhjpotwuyi").length < 4) return false;
						if (event.name === "gain" && event.player === player) {
							return player.countCards("h") != 4;
						}
						let evt = event.getl?.(player);
						if (!evt?.hs?.length || player.countCards("h") == 4) {
							return false;
						}
						evt = event;
						for (let i = 0; i < 4; i++) {
							evt = evt.getParent("xinxhjpotwuyi_gaoda");
							if (evt.name !== "xinxhjpotwuyi_gaoda") {
								return true;
							}
						}
						return false;
					},
					sourceSkill: "xinxhjpotwuyi",
				},
			},
		},
		xinxhjpotcuifeng: {
			audio: 'potcuifeng',
			logAudio: event => (event.name == "phase" ? 2 : ["xinxhjpotcuifeng3.mp3", "xinxhjpotcuifeng4.mp3"]),
			trigger: { global: ["phaseEnd", "damageBegin1"] },
			filter(event, player) {
				if (event.name == "phase") {
					const card = get.autoViewAs({ name: "juedou", isCard: true }, "unsure");
					return event.player != player && player.countMark("xinxhjpotcuifeng_round") < 2 && player.canUse(card, event.player);
				}
				return event.card?.storage?.xinxhjpotcuifeng && game.hasPlayer(current => current.hasHistory("respond", evt => evt.card.name == "sha") || current.hasHistory("useCard", evt => evt.card.name == "sha"));
			},
			async cost(event, trigger, player) {
				if (trigger.name == "phase") {
					event.result = await player
						.chooseBool({
							prompt: get.prompt(event.skill, trigger.player),
							prompt2: "视为对其使用一张【决斗】？",
							ai(event, player) {
								const { target } = get.event();
								const card = get.autoViewAs({ name: "juedou", isCard: true }, []);
								return get.effect(target, card, player, player) > 0;
							}
						})
						.set("target", trigger.player)
						.forResult();
					if (event.result?.bool) {
						event.result.targets = [trigger.player];
					}
				} else {
					event.result = { bool: true };
				}
			},
			async content(event, trigger, player) {
				if (trigger.name == "phase") {
					player.addTempSkill(`${event.name}_round`, "roundStart");
					player.addMark(`${event.name}_round`, 1, false);
					const { targets } = event;
					const card = get.autoViewAs({ name: "juedou", isCard: true, storage: { xinxhjpotcuifeng: true } }, "unsure");
					await player.useCard({ card, targets });
				} else {
					const num = game.filterPlayer2().reduce((sum, target) => sum + target.countHistory("respond", evt => evt.card.name == "sha") + target.countHistory("useCard", evt => evt.card.name == "sha"), 0);
					trigger.num += num;
				}
			},
			subSkill: { round: { charlotte: true, onremove: true } },
		},
		//OL谋黄月英
		xinxhjolsblixian: {
			audio: 'olsblixian',
			trigger: {
				player: ["damageEnd", "phaseZhunbeiBegin", "phaseJieshuBegin"],
			},
			filter(event, player) {
				if (!player.countCards("hes")) {
					return false;
				}
				if (event.name == "damage") {
					return event.num;
				}
				return player.getStorage("xinxhjolsblixian_triggers").includes(event.name);
			},
			async cost(event, trigger, player) {
				const list = ["wuzhong", ...player.getStorage("xinxhjolsblixian_names")].map(name => ["", "", name]);
				if (!list.length) {
					return;
				}
				const result = await player
					.chooseButton([get.prompt2(event.skill), [list, "vcard"]])
					.set("viewAs", (button, cards) => get.autoViewAs({ name: button.link[2] }, cards ? cards : "unsure"))
					.set("filterButton", button => {
						const player = get.player();
						const cards = player.getCards("hes");
						return cards.some(card => player.hasUseTarget(get.event().viewAs(button, [card]), true, false));
					})
					.set("ai", button => get.player().getUseValue(get.event().viewAs(button)))
					.forResult();
				if (result?.links?.length) {
					event.result = {
						bool: true,
						cost_data: result.links[0][2],
					};
				}
			},
			async content(event, trigger, player) {
				const name = event.cost_data;
				await player.chooseUseTarget(get.autoViewAs({ name: name, isCard: true }), true);
				/* game.broadcastAll(name => {
					lib.skill.xinxhjolsblixian_backup.viewAs = { name: name };
				}, name);
				await player
					.chooseToUse(true)
					.set("openskilldialog", `将一张牌当作【${get.translation(name)}】使用`)
					.set("norestore", true)
					.set("_backupevent", `${event.name}_backup`)
					.set("custom", {
						add: {},
						replace: { window() { } },
					})
					.backup(`${event.name}_backup`)
					.set("targetRequired", true)
					.set("complexTarget", true)
					.set("complexSelect", true)
					.set("addCount", false); */
			},
			group: ["xinxhjolsblixian_addTrigger"],
			subSkill: {
				addTrigger: {
					audio: "xinxhjolsblixian",
					forced: true,
					locked: false,
					trigger: { player: "useCardAfter" },
					filter(event, player) {
						return (
							//event.skill == "xinxhjolsblixian_backup" &&
							event.getParent(2).name === 'xinxhjolsblixian' &&
							!player.getStorage("xinxhjolsblixian_triggers").includes("phaseJieshu") &&
							player
								//.getAllHistory("useCard", evt => evt.skill == event.skill)
								.getAllHistory("useCard", evt => evt.getParent(2).name === 'xinxhjolsblixian')
								.map(evt => evt.card.name)
								.unique().length >= 3
						);
					},
					async content(event, trigger, player) {
						player.markAuto("xinxhjolsblixian_triggers", "phaseJieshu");
						game.log(player, "的", "#g【理贤】", "于", "#y结束阶段", "也可发动");
					},
				},
				backup: {
					log: false,
					filterCard(card) {
						return get.itemtype(card) == "card";
					},
					position: "hes",
					check(card) {
						return 7 - get.value(card);
					},
				},
			},
		},
		xinxhjolsbbingcai: {
			audio: 'olsbbingcai',
			trigger: {
				global: "useCard",
			},
			filter(event, player) {
				if (!player.countCards("he")) {
					return false;
				}
				return game.getGlobalHistory("everything", evt => evt.name === "useCard" && get.type(evt.card) === "basic").indexOf(event) === 0;
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseCard("he")
					.set("prompt", get.prompt(event.name.slice(0, -5)))
					.set("prompt2", "你可重铸一张牌。若重铸牌为" + (get.tag(trigger.card, "damage") ? "" : "非") + "伤害类，则" + get.translation(trigger.card) + "对相同目标再结算一次。")
					.set("ai", card => {
						const eff = get.event().eff;
						if (get.tag(card, "damage") === Boolean(eff[0])) {
							return 6 - get.value(card) + eff[1];
						}
						return 6 - get.value(card);
					})
					.set("eff", [
						Boolean(get.tag(trigger.card, "damage")),
						trigger.targets.reduce((acc, target) => {
							if (trigger.card.name === "tao" && target.getDamagedHp() < 2) {
								return acc;
							}
							return acc + get.effect(target, trigger.card, trigger.player, player);
						}, 0),
					])
					.forResult();
			},
			async content(event, trigger, player) {
				await player.recast(event.cards);
				const card = event.cards[0];
				if (Boolean(get.tag(card, "damage")) === Boolean(get.tag(trigger.card, "damage"))) {
					trigger.effectCount++;
					if (
						(get.mode() !== "identity" || player.identity !== "nei") &&
						trigger.targets.reduce((acc, target) => {
							if (trigger.card.name === "tao" && target.getDamagedHp() < 2) {
								return acc;
							}
							return acc + get.effect(target, trigger.card, trigger.player, player);
						}, 0) > 6
					) {
						player.addExpose(0.16);
					}
				}
				if (get.type2(card, player) == "trick" && player.getStorage("xinxhjolsblixian_names").length < 2) {
					const list = ["shunshou", "guohe"].removeArray(player.getStorage("xinxhjolsblixian_names")).map(i => ["trick", "", i]);//, "tiesuo"
					let result;
					list.length == 1
						? (result = { bool: true, links: list })
						: (result = await player
							.chooseButton([`并才：为【理贤】添加一个牌名`, [list, "vcard"]], true)
							.set("ai", button => get.player().getUseValue(get.autoViewAs({ name: button.link[2] })))
							.forResult());
					if (result?.links?.length) {
						const name = result.links[0][2];
						player.markAuto("xinxhjolsblixian_names", name);
						game.log(player, "的", "#g【理贤】", "增加牌名", "#y" + get.translation(name));
						if (player.getStorage("xinxhjolsblixian_names").length >= 2) {
							player.markAuto("xinxhjolsblixian_triggers", "phaseZhunbei");
							game.log(player, "的", "#g【理贤】", "于", "#y准备阶段", "也可发动");
						}
					}
				}
			},
		},
		//族杨修
		xinxhjclanjiewu: {
			audio: 'clanjiewu',
			trigger: { player: "phaseUseBegin" },
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt(event.skill), "令一名角色的手牌在本阶段对你可见")
					.set("ai", target => {
						let items = target.getCards("h");
						let count = [...new Set(items.map(item => get.suit(item, target)))].length;
						const player = get.player();
						return (get.effect(target, { name: "draw" }, target, player) * items) / (count + 1);
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				player.markAuto(event.name + "_effect", target);
				player.addSkill(event.name + "_effect");
				target.addSkill(event.name + "_view");
				const func = target => target.markSkill("xinxhjclanjiewu_view", null, null, true);
				event.isMine() ? func(target) : player.isOnline2() && player.send(func, target);
				player
					.when({ global: "phaseUseAfter" })
					.filter(evt => evt === trigger)
					.step(async () => player.removeSkill("xinxhjclanjiewu_effect"));
			},
			subSkill: {
				effect: {
					charlotte: true,
					onremove(player, skill) {
						if (player.storage[skill]) {
							Array.isArray(player.storage[skill]) && player.storage[skill].forEach(i => i.removeSkill("xinxhjclanjiewu_view"));
							delete player.storage[skill];
						}
					},
					audio: "xinxhjclanjiewu",
					trigger: { player: "useCardToPlayered" },
					filter: (event, player) => event.isFirstTarget,//&& event.targets.some(target => target != player)
					async cost(event, trigger, player) {
						event.result = await player
							.chooseTarget(get.prompt(event.skill), "选择一名「捷悟」角色展示其一张手牌")
							.set("filterTarget", (card, player, target) => target.hasCard(true, "h") && player.getStorage("xinxhjclanjiewu_effect").includes(target))
							.set("ai", target => {
								let items = target.getCards("h");
								let count = [...new Set(items.map(item => get.color(item, target)))].length;
								const player = get.player();
								return (4 - count) * get.effect(target, { name: "draw" }, target, player);
							})
							.forResult();
					},
					async content(event, trigger, player) {
						const target = event.targets[0];
						let cards;
						if (target === player) {
							cards = (await player.chooseCard("h", true, `捷悟：展示你的一张手牌`).forResult()).cards;
						} else {
							cards = (await player.choosePlayerCard(target, true, "h", `捷悟：展示${get.translation(target)}的一张手牌`).forResult()).cards;
						}
						if (!cards?.length) {
							return;
						}
						const card = cards[0];
						await player.showCards(card, `${get.translation(player)}对${get.translation(target)}发动了【捷悟】`).set("xinxhjclanjiewu", true);
						if (get.color(trigger.card, player) === get.color(card, target)) {
							await player.draw();
						}
						if (
							game.getGlobalHistory("everything", evt => {
								return evt.name === "showCards" && evt.cards.length && evt.cards.some(c => c === card) && evt?.xinxhjclanjiewu;
							}).length > 1
						) {
							let cardsx;
							if (target.countCards("h") !== player.countCards("h")) {
								const putee = player.countCards("h") > target.countCards("h") ? player : target;
								if (!putee.countCards("he")) {
									return;
								}
								if (player !== putee) {
									cardsx = (await player.choosePlayerCard(putee, true, "he", "捷悟：将" + get.translation(putee) + "的一张牌置于牌堆顶").forResult()).cards;
								} else {
									cardsx = (await player.chooseCard("he", true, "捷悟：将你的一张牌置于牌堆顶").forResult()).cards;
								}
								const card = cardsx[0];
								putee.$throw(get.position(card) == "h" ? 1 : card, 1000);
								game.log(player, "将", putee === player ? "" : get.translation(putee) + "的", get.position(card) == "h" ? "一张牌" : card, "置于牌堆顶");
								await putee.lose(card, ui.cardPile, "insert");
							}
						}
					},
					ai: {
						viewHandcard: true,
						skillTagFilter(player, tag, arg) {
							if (!player.getStorage("xinxhjclanjiewu_effect").includes(arg)) {
								return false;
							}
						},
					},
				},
				view: {
					charlotte: true,
					intro: {
						markcount: (content, player) => player.countCards("h").toString(),
						mark(dialog, content, player) {
							const hs = player.getCards("h");
							hs.length > 0 ? dialog.addSmall(hs) : dialog.addText("没有手牌");
						},
					},
				},
			},
		},
		xinxhjclangaoshi: {
			audio: 'clangaoshi',
			trigger: { player: "phaseJieshuBegin" },
			frequent: true,
			filter: (event, player) => player.hasHistory("useSkill", evt => ["xinxhjclanjiewu", "xinxhjclanjiewu_effect"].includes(evt.skill)),
			prompt(event, player) {
				return get.prompt("xinxhjclangaoshi") + "（可亮出" + get.cnNumber(player.getHistory("useSkill", evt => ["xinxhjclanjiewu", "xinxhjclanjiewu_effect"].includes(evt.skill)).length) + "张牌）";
			},
			async content(event, trigger, player) {
				const num = player.getHistory("useSkill", evt => {
					return ["xinxhjclanjiewu", "xinxhjclanjiewu_effect"].includes(evt.skill);
				}).length;
				const names = player.getHistory("useCard").map(evt => evt.card.name),
					cards = [];
				event.forceDie = true;
				event.includeOut = true;
				while (cards.length < num) {
					//周群亮出的写法
					const judgestr = get.translation(player) + "展示的第" + get.cnNumber(cards.length + 1, true) + "张【高视】牌";
					event.videoId = lib.status.videoId++;
					const card = get.cards()[0];
					cards.add(card);
					await game.cardsGotoOrdering(card);
					game.addVideo("judge1", player, [get.cardInfo(card), judgestr, event.videoId]);
					game.broadcastAll(
						function (player, card, str, id, cardid) {
							let event;
							if (game.online) {
								event = {};
							} else {
								event = _status.event;
							}
							if (game.chess) {
								event.node = card.copy("thrown", "center", ui.arena).addTempClass("start");
							} else {
								event.node = player.$throwordered(card.copy(), true);
							}
							if (lib.cardOL) {
								lib.cardOL[cardid] = event.node;
							}
							event.node.cardid = cardid;
							event.node.classList.add("thrownhighlight");
							ui.arena.classList.add("thrownhighlight");
							event.dialog = ui.create.dialog(str);
							event.dialog.classList.add("center");
							event.dialog.videoId = id;
						},
						player,
						card,
						judgestr,
						event.videoId,
						get.id()
					);
					game.log(player, "展示了牌堆顶的", card);
					await game.delay(2);
					game.broadcastAll(function (id) {
						var dialog = get.idDialog(id);
						if (dialog) {
							dialog.close();
						}
						ui.arena.classList.remove("thrownhighlight");
					}, event.videoId);
					game.addVideo("judge2", null, event.videoId);
					if (names.includes(card.name)) {
						break;
					}
				}
				game.broadcastAll(function () {
					ui.clear();
				});
				if (!cards.length) {
					return;
				}
				while (cards.some(card => player.hasUseTarget(card))) {
					const { links } = await player
						.chooseButton([`高视：是否使用其中一张牌？`, cards])
						.set("filterButton", button => {
							const player = get.player(),
								card = button.link;
							return player.hasUseTarget(card);
						})
						.set("ai", button => {
							return get.player().getUseValue(button.link);
						})
						.forResult();
					if (!links?.length) {
						break;
					}
					cards.remove(links[0]);
					player.$gain2(links[0], false);
					await player.chooseUseTarget(links[0], true, false);
				}
				if (!cards.length) {
					await player.draw(2);
				}
			},
			ai: {
				combo: "xinxhjclanjiewu",
			},
		},
		xinxhjzhaohan: {
			audio: 'zhaohan',
			trigger: { player: "phaseZhunbeiBegin" },
			forced: true,
			/* filter(event, player) {
				return player.phaseNumber < 5;
			},
			check(event, player) {
				return player.phaseNumber < 3;
			}, */
			/* logAudio(event, player) {
				const num = player.phaseNumber < 5 ? 1 : 2;
				return `zhaohan${num}.mp3`;
			}, */
			async content(event, trigger, player) {
				await player.gainMaxHp();
				await player.recover();
				if (player.phaseNumber > 4) {
					await player.damage('nosource');
				}
			},
		},
		xinxhjrangjie: {
			audio: 'rangjie',
			trigger: { player: "damageEnd" },
			getIndex(event) {
				return event.num;
			},
			async cost(event, trigger, player) {
				let choiceList = ["获得一张指定类型的牌"];
				if (player.canMoveCard()) {
					choiceList.push("移动场上的一张牌");
				}
				const result = await player
					.chooseControl("cancel2")
					.set("choiceList", choiceList)
					.set("prompt", get.prompt(event.skill))
					.set("ai", function () {
						var player = _status.event.player;
						if (player.canMoveCard(true)) {
							return 1;
						}
						return 0;
					})
					.forResult();
				event.result = {
					bool: result.control != "cancel2",
					cost_data: result.index,
				};
			},
			async content(event, trigger, player) {
				if (event.cost_data) {
					player.moveCard(true);
				} else {
					const result = await player
						.chooseControl("basic", "trick", "equip")
						.set("prompt", "选择获得一种类型的牌")
						.set("ai", function () {
							var player = _status.event.player;
							if (player.hp <= 3 && !player.countCards("h", { name: ["shan", "tao"] })) {
								return "basic";
							}
							if (player.countCards("he", { type: "equip" }) < 2) {
								return "equip";
							}
							return "trick";
						})
						.forResult();
					const card = get.cardPile(function (card) {
						return get.type(card, "trick") == result.control;
					});
					if (card) {
						await player.gain(card, "gain2", "log");
					}
				}
				await player.draw(2);
			},
			ai: {
				maixie: true,
				maixie_hp: true,
				effect: {
					target(card, player, target) {
						if (get.tag(card, "damage")) {
							if (player.hasSkillTag("jueqing", false, target)) {
								return [1, -2];
							}
							if (!target.hasFriend()) {
								return;
							}
							var num = 1;
							if (get.attitude(player, target) > 0) {
								if (player.needsToDiscard()) {
									num = 0.7;
								} else {
									num = 0.5;
								}
							}
							if (target.hp >= 4) {
								return [1, num * 2];
							}
							if (target.hp == 3) {
								return [1, num * 1.5];
							}
							if (target.hp == 2) {
								return [1, num * 0.5];
							}
						}
					},
				},
			},
		},
		xinxhjyizheng: {
			audio: 'yizheng',
			enable: "phaseUse",
			usable: 1,
			filter(event, player) {
				return game.hasPlayer(current => get.info("xinxhjyizheng").filterTarget(null, player, current));
			},
			filterTarget(card, player, current) {
				return current.hp <= player.hp && player.canCompare(current);
			},
			async content(event, trigger, player) {
				const { target } = event;
				const result = await player.chooseToCompare(target).forResult();
				if (result?.bool) {
					target.skip("phaseDraw");
					target.addTempSkill(event.name + "_mark", { player: "phaseDrawSkipped" });
				} else {
					await player.damage(1, target);
				}
			},
			ai: {
				order: 1,
				result: {
					player: (player, target) => {
						let hs = player.getCards("h").sort(function (a, b) {
							return get.number(b) - get.number(a);
						});
						if (!hs.length) {
							return 0;
						}
						let a = get.number(hs[0]),
							b = 4;
						if (player.getDamagedHp()) {
							b = 2;
						}
						return -b * (1 - Math.pow((a - 1) / 13, target.countCards("h")));
					},
					target: (player, target) => {
						if (target.skipList.includes("phaseDraw") || target.hasSkill("pingkou") || target.hasSkill("xinpingkou")) {
							return 0;
						}
						let hs = player.getCards("h").sort(function (a, b) {
							return get.number(b) - get.number(a);
						});
						if (!hs.length) {
							return 0;
						}
						return -Math.pow((get.number(hs[0]) - 1) / 13, target.countCards("h")) * 2;
					},
				},
			},
			subSkill: {
				mark: {
					charlotte: true,
					mark: true,
					intro: { content: "跳过下回合的摸牌阶段" },
				},
			},
		},
		xinxhjdclianjie: {
			audio: 'dclianjie',
			trigger: {
				player: "useCardToPlayered",
			},
			locked: false,
			filter(event, player) {
				if (
					!game.hasPlayer(current => {
						return current.countCards("h") && !player.getStorage("xinxhjdclianjie_used").includes(current);
					}) ||
					!player.hasHistory("lose", evt => {
						if ((evt.relatedEvent || evt.getParent()) !== event.getParent()) {
							return false;
						}
						return event.cards?.some(card => (evt.hs || []).includes(card));
					})
					//||!player.countCards("h")
				) {
					return false;
				}
				if (!event.isFirstTarget) {
					return false;
				}
				if (!player.countCards("h")) {
					return true;
				}
				const num = get.number(event.card, player);
				if (typeof num !== "number" || player.hasCard(card => get.number(card, player) < num, "h")) {
					return false;
				}
				return true;
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt2(event.name.slice(0, -5)), (card, player, target) => {
						return target.countCards("h") && !player.getStorage("xinxhjdclianjie_used").includes(target);
					})
					//.set("drawed", player.getStorage("xinxhjdclianjie_used").includes(get.number(trigger.card, player) || 0))
					.set("ai", target => {
						const player = get.player();
						const eff1 = get.effect(target, { name: "guohe_copy2" }, player, player);
						const eff2 = get.effect(target, { name: "draw" }, player, player);
						if (player === target) {
							return eff2 * (1 + player.maxHp - player.countCards("h"));
						} // && !get.event().drawed
						return eff1;
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const num = get.number(trigger.card, player) || 0;
				const target = event.targets[0];
				const cards = target.getCards("h");
				const minNumber = cards.map(card => get.number(card)).sort((a, b) => a - b)[0];
				player.addTempSkill("xinxhjdclianjie_used");
				player.markAuto("xinxhjdclianjie_used", target);
				const toLose = cards.filter(card => get.number(card) === minNumber);
				if (target !== player || toLose.length <= 1) {
					await target.lose(toLose.randomGet(), ui.cardPile);
				} else {
					const result = await player
						.chooseCard("h", card => get.event().toLose?.includes(card), true)
						.set("toLose", toLose)
						.set("ai", card => 10 - get.value(card))
						.forResult();
					if (result.bool) {
						await player.lose(result.cards[0], ui.cardPile);
					}
				}
				game.broadcastAll(player => {
					const cardx = ui.create.card();
					cardx.classList.add("infohidden");
					cardx.classList.add("infoflip");
					player.$throw(cardx, 1000, "nobroadcast");
				}, target);
				await game.delayx();
				if (player.countCards("h") >= player.maxHp) {
					return;
				}
				const result = (await player.drawTo(player.maxHp).forResult()).cards;
				if (result) {
					player.addGaintag(result, "xinxhjdclianjie");
				}
			},
			mod: {
				aiOrder(player, card, num) {
					const number = get.number(card, player);
					if (player.countCards("h") < player.maxHp) {
						return num + number / 10;
					} /*else if (!player.getStorage("xinxhjdclianjie_used").includes(number)) {
					return num - 0.5;
				}*/
				},
			},
			init(player) {
				player.addSkill("xinxhjdclianjie_effect");
			},
			subSkill: {
				effect: {
					charlotte: true,
					onremove(player) {
						player.removeGaintag("xinxhjdclianjie");
					},
					trigger: {
						player: "useCard1",
					},
					filter(event, player) {
						return (
							event.addCount !== false &&
							player.hasHistory("lose", evt => {
								if (evt.getParent() !== event) {
									return false;
								}
								return Object.values(evt.gaintag_map).flat().includes("xinxhjdclianjie");
							})
						);
					},
					async cost(event, trigger, player) {
						trigger.addCount = false;
						const stat = player.getStat().card;
						const name = trigger.card.name;
						if (typeof stat[name] === "number") {
							stat[name]--;
						}
					},
					mod: {
						targetInRange(card, player, target) {
							if (get.suit(card) === "unsure") {
								return true;
							}
							if (!card.cards) {
								return;
							}
							for (const i of card.cards) {
								if (i.hasGaintag("xinxhjdclianjie")) {
									return true;
								}
							}
						},
						cardUsable(card, player, num) {
							if (get.suit(card) === "unsure") {
								return Infinity;
							}
							if (!card.cards) {
								return;
							}
							for (const i of card.cards) {
								if (i.hasGaintag("xinxhjdclianjie")) {
									return Infinity;
								}
							}
						},
					},
				},
				used: {
					charlotte: true,
					onremove(player, skill) {
						delete player.storage[skill];
						player.removeGaintag("xinxhjdclianjie");
					},
					intro: {
						//${get.translation(storage).replace("13", "K").replace("12", "Q").replace("11", "J").replace("1", "A")}
						content: "已放置：$",
					},
				},
			},
		},
		xinxhjdcjiangxian: {
			audio: 'dcjiangxian',
			enable: "phaseUse",
			limited: true,
			skillAnimation: true,
			animationColor: "metal",
			async content(event, trigger, player) {
				player.awakenSkill(event.name);
				player.addTempSkill(`${event.name}_effect`);
				const evtx = event.getParent("phase", true, true);
				/* player
					.when({ global: "phaseAfter" })
					.filter((evt, player) => {
						return evt === evtx && ["dcchaozhen", "xinxhjdclianjie"].some(skill => player.hasSkill(skill, null, null, false));
					})
					.step(async () => {
						const { bool, links } = await player
							.chooseButton(
								[
									"将贤：请选择一项",
									[
										[
											["dcchaozhen", "失去〖朝镇〗"],
											["xinxhjdclianjie", "失去〖连捷〗"],
										],
										"textbutton",
									],
								],
								true
							)
							.set("filterButton", button => {
								const player = get.player();
								return player.hasSkill(button.link, null, null, false);
							})
							.set("ai", button => {
								if (button.link === "dcchaozhen" && player.getHp() > 2) {
									return 1.1;
								}
								return 1;
							})
							.forResult();
						if (bool) {
							await player.removeSkills(links);
						}
					}); */
			},
			subSkill: {
				effect: {
					audio: "xinxhjdcjiangxian",
					charlotte: true,
					mark: true,
					intro: {
						//content: "本回合因使用〖连捷〗摸的牌造成的伤害+1，回合结束后失去〖连捷〗或〖朝镇〗",
						content: "本回合因使用〖连捷〗摸的牌造成的伤害+X（X为你本回合造成伤害的次数且至多为5），回合结束后失去〖连捷〗或〖朝镇〗",
					},
					trigger: {
						source: "damageBegin1",
					},
					filter(event, player) {
						if (
							!player.hasHistory("lose", evt => {
								let gaintag = false;
								if ((evt.relatedEvent || evt.getParent()) !== event.getParent("useCard")) {
									return false;
								}
								for (const i in evt.gaintag_map) {
									if (evt.gaintag_map[i].includes('xinxhjdclianjie')) {
										gaintag = true;
									}
								}
								return gaintag && event.cards.some(card => (evt.hs || []).includes(card));
							})
						) {
							return false;
						}
						//return true;
						return player.getHistory("sourceDamage").length > 0;
					},
					forced: true,
					locked: false,
					async content(event, trigger, player) {
						trigger.num += Math.min(5, player.getHistory("sourceDamage").length);
					},
				},
			},
			ai: {
				order: 9,
				threaten: 2.9,
				result: {
					player(player) {
						if (!game.hasPlayer(current => get.attitude(player, current) < 0)) {
							return 0;
						}
						return player.countCards("h", card => card.hasGaintag('xinxhjdclianjie') && player.hasUseTarget(card)) > 2 ? 4 : 0;
					},
				},
				combo: 'xinxhjdclianjie',
			},
		},
		//神姜维
		xinxhjjiufa: {
			getList(player, event, mark = true) {
				const list = [];
				const history = game.getAllGlobalHistory("everything", evt => ["xinxhjjiufa", "useCard", "respond"].includes(evt.name) && evt.player === player, event);
				for (let i = history.length - 1; i >= 0; i--) {
					const evt = history[i];
					if (evt.name === "xinxhjjiufa") {
						if (evt.xinxhjjiufa_mark) {
							break;
						}
					}
					if (["useCard", "respond"].includes(evt.name)) {
						list.push(evt.card);
					}
				}
				if (list.length && mark) {
					player.markAuto("xinxhjjiufa", list);
				}
				return list;
			},
			init(player, skill) {
				const list = get.info("xinxhjjiufa").getList(player, null, false);
				if (list.length) {
					player.markAuto("xinxhjjiufa", list);
				}
			},
			onremove: true,
			audio: 'jiufa',
			trigger: { player: ["useCard", "respond"] },
			frequent: true,
			filter(event, player) {
				return get.info("xinxhjjiufa").getList(player, event).length >= 9;
			},
			async content(event, trigger, player) {
				player.setStorage("xinxhjjiufa", [], true);
				event.set("xinxhjjiufa_mark", true);
				const cards = get.cards(9);
				event.cards = cards;
				event.cards.sort((a, b) => get.number(b) - get.number(a));
				await game.cardsGotoOrdering(event.cards);
				event.videoId = lib.status.videoId++;
				game.broadcastAll(
					(player, id, cards) => {
						let str;
						if (player === game.me && !_status.auto) {
							str = "九伐：选择点数满足条件的牌各一张";
						} else {
							str = "九伐";
						}
						const dialog = ui.create.dialog(str, cards);
						dialog.videoId = id;
					},
					player,
					event.videoId,
					event.cards
				);
				event.time = get.utc();
				game.addVideo("showCards", player, ["九伐", get.cardsInfo(event.cards)]);
				game.addVideo("delay", null, 2);
				const num = [...cards.map(card => get.number(card)).reduce((map, number) => map.set(number, (map.get(number) || 0) + 1), new Map())].filter(([number, count]) => count > 1).length;
				const next = player.chooseButton(num, true);
				next.set("dialog", event.videoId);
				next.set("filterButton", button => {
					const num = get.number(button.link);
					const cards = _status.event.getParent().cards;
					for (const buttonx of ui.selected.buttons) {
						if (get.number(buttonx.link) === num) {
							return false;
						}
					}
					for (const card of cards) {
						if (card !== button.link && get.number(card) === num) {
							return true;
						}
					}
					return false;
				});
				next.set("ai", button => get.value(button.link, get.player()));
				const result = await next.forResult();
				const time = 1000 - (get.utc() - event.time);
				if (time > 0) {
					await game.delay(0, time);
				}
				game.broadcastAll("closeDialog", event.videoId);
				if (result?.links?.length) {
					await player.gain(result.links, "log", "gain2");
				}
			},
			marktext: "⑨",
			intro: {
				content: "已记录牌名：$",
				onunmark: true,
			},
		},
		xinxhjtianren: {
			audio: 'tianren',
			trigger: { global: ["loseAfter", "cardsDiscardAfter", "loseAsyncAfter"] },
			forced: true,
			filter(event, player) {
				if (event.name.indexOf("lose") === 0) {
					if (event.getlx === false || event.position !== ui.discardPile) {
						return false;
					}
				} else {
					const evt = event.getParent();
					if (evt?.relatedEvent?.name === "useCard") {
						return false;
					}
				}
				for (const card of event.cards) {
					let owner = false;
					if (event.hs && event.hs.includes(card)) {
						owner = event.player;
					}
					const type = get.type(card, null, owner);
					return true;
				}
				return false;
			},
			async content(event, trigger, player) {
				let num = 0;
				for (const card of trigger.cards) {
					let owner = false;
					if (trigger.hs && trigger.hs.includes(card)) {
						owner = trigger.player;
					}
					const type = get.type(card, null, owner);
					/* if (type === "basic" || type === "trick") {
						num++;
					} */
					num++;
				}
				player.addMark("xinxhjtianren", num);
			},
			group: "xinxhjtianren_maxHp",
			intro: { content: "mark" },
			subSkill: {
				maxHp: {
					audio: "xinxhjtianren",
					trigger: { player: "addMark" },
					forced: true,
					filter(event, player) {
						if (event.markName !== "xinxhjtianren") {
							return false;
						}
						return player.countMark("xinxhjtianren") >= player.maxHp;
					},
					async content(event, trigger, player) {
						player.removeMark("xinxhjtianren", player.maxHp);
						await player.gainMaxHp();
						await player.draw(2);
					},
				},
			},
		},
		xinxhjpingxiang: {
			audio: 'pingxiang',
			enable: "phaseUse",
			limited: true,
			skillAnimation: true,
			animationColor: "ice",
			filter(event, player) {
				return player.maxHp > 9;
			},
			async content(event, trigger, player) {
				player.awakenSkill(event.name);
				await player.loseMaxHp(9);
				await player.removeSkills("xinxhjjiufa");
				player.addSkill("xinxhjpingxiang_effect");
				for (let i = 0; i < 9; i++) {
					const result = await player
						.chooseUseTarget(
							{
								name: "sha",
								nature: "fire",
								nodistance: true,
								addCount: false,
								isCard: true,
							},
							`平襄：请选择火【杀】的目标（${i === 8 ? "⑨" : i + 1}/9）`,
							false
						)
						.forResult();

					if (!result?.bool) {
						break;
					}
				}
			},
			ai: {
				order() {
					return get.order({
						name: "sha",
						nature: "fire",
						isCard: true,
					});
				},
				result: {
					player(player) {
						if (
							player.hasValueTarget({
								name: "sha",
								nature: "fire",
								isCard: true,
							})
						) {
							return 1;
						}
						return 0;
					},
				},
				combo: "xinxhjtianren",
			},
			derivation: ["xinxhjjiufa"],
			subSkill: {
				effect: {
					marktext: "襄",
					intro: { content: "手牌上限基数改为体力上限" },
					mod: {
						maxHandcardBase(player) {
							return player.maxHp;
						},
					},
				},
			},
		},
		//笮融
		xinxhjmbfutu: {
			audio: 'mbfutu',
			logAudio: (event, player, name, target, costResult) => {
				if (costResult.cost_data.length > 1) {
					return ["xinxhjmbfutu5.mp3", "xinxhjmbfutu6.mp3"];
				}
				return (costResult.cost_data.includes("black") ? [1, 2] : [3, 4]).map(i => `xinxhjmbfutu${i}.mp3`);
			},
			trigger: {
				global: "phaseEnd",
			},
			filter(event, player) {
				return ["damage", "recover"].some(name => get.info("xinxhjmbfutu")?.isMax(player, name));
			},
			isMax(player, name) {
				let count = current => {
					let history = _status.globalHistory?.[_status.globalHistory.length - 1]?.everything,
						count = 0;
					if (!history?.length) {
						return count;
					}
					for (let evt of history) {
						if (evt._cancelled || evt.name != name) {
							continue;
						}
						if (evt?.source != current || typeof evt.num != "number") {
							continue;
						}
						count += evt.num;
					}
					return count;
				};
				return count(player) >= 1 && !game.hasPlayer(current => count(current) > count(player));
			},
			marktext: "业",
			intro: {
				name: "业",
				name2: "业",
				content: "expansion",
				markcount: "expansion",
			},
			async cost(event, trigger, player) {
				let list = ["damage", "recover"].filter(name => get.info(event.skill)?.isMax(player, name)),
					map = {
						damage: "black",
						recover: "red",
					};
				list = list.map(i => map[i]);
				event.result = {
					bool: true,
					cost_data: list,
				};
				/*event.result = await player
					.chooseBool(get.prompt(event.skill))
					.set("prompt2", `将牌堆顶首张${list.map(i => get.translation(i)).join("和")}牌置于武将牌上，称为“业”`)
					.forResult();
				event.result.cost_data = list;*/
			},
			async content(event, trigger, player) {
				const colors = event.cost_data,
					cards = [];
				for (let color of colors) {
					const card = get.cardPile2(card => get.color(card) == color);
					if (card) {
						cards.push(card);
					}
				}
				if (cards?.length) {
					const next = player.addToExpansion(cards, "gain2");
					next.gaintag.add(event.name);
					await next;
				}
			},
			group: "xinxhjmbfutu_defend",
			subSkill: {
				defend: {
					trigger: {
						player: "damageBegin3",
					},
					audio: "xinxhjmbfutu",
					logAudio: () => [7, 8].map(i => `xinxhjmbfutu${i}.mp3`),
					filter(event, player) {
						return player.hasExpansions("xinxhjmbfutu");
					},
					async cost(event, trigger, player) {
						const { bool, links } = await player
							.chooseButton([`###${get.prompt("xinxhjmbfutu")}###弃置一张业并防止此伤害`, player.getExpansions("xinxhjmbfutu")])
							.set("eff", get.damageEffect(player, trigger.source, player))
							.set("ai", button => {
								const { player, eff } = get.event();
								if (eff >= 0) {
									return 0;
								}
								return player.getExpansions("xinxhjmbfutu")?.filter(card => {
									return get.color(card) == get.color(button.link);
								})?.length;
							})
							.forResult();
						event.result = {
							bool: bool,
							cards: links,
						};
					},
					async content(event, trigger, player) {
						await player.loseToDiscardpile(event.cards);
						trigger.cancel();
					},
				},
			},
		},
		xinxhjmbjingtu: {
			audio: 'mbjingtu',
			enable: "phaseUse",
			limited: true,
			skillAnimation: true,
			animationColor: "gray",
			filter(event, player) {
				return player.countExpansions("xinxhjmbfutu") > 0;
			},
			chooseButton: {
				dialog(event, player) {
					const list = [
						["red", "获得所有黑色“业”，然后对一名角色造成等量伤害"],
						["black", "获得所有红色“业”，然后令一名角色增加等量点体力上限并回复等量体力"],
						["all", "背水！同时执行两项"],
					];
					return ui.create.dialog("净土：选择一项", [list, "textbutton"], "hidden");
				},
				filter(button) {
					const player = get.player(),
						{ link } = button,
						count = color => player.countCards("x", card => card.hasGaintag("xinxhjmbfutu") && get.color(card) != color);
					if (link != "all") {
						return count(link) > 0;
					}
					return count("red") > 0 && count("red") == count("black");
				},
				check(button) {
					switch (button.link) {
						case "black":
							return 5;
						case "red":
							return 10;
						case "all":
							return 15;
					}
				},
				backup(links, player) {
					return {
						audio: "xinxhjmbjingtu",
						logAudio: (event, player) => {
							const choice = get.info("xinxhjmbjingtu_backup")?.choice;
							switch (choice) {
								case "red":
									return ["xinxhjmbjingtu1.mp3", "xinxhjmbjingtu2.mp3"];
								case "black":
									return ["xinxhjmbjingtu3.mp3", "xinxhjmbjingtu4.mp3"];
								default:
									return ["xinxhjmbjingtu5.mp3", "xinxhjmbjingtu6.mp3"];
							}
						},
						choice: links[0],
						skillAnimation: true,
						animationColor: "gray",
						async content(event, trigger, player) {
							player.awakenSkill("xinxhjmbjingtu");
							const choice = get.info(event.name)?.choice;
							const cards = player.getCards("x", card => card.hasGaintag("xinxhjmbfutu") && get.color(card) != choice);
							if (!cards?.length) {
								return;
							}
							await player.gain(cards, "gain2");
							player.changeSkin({ characterName: "mb_zerong" }, `mb_zerong_${choice == "all" ? choice : choice == "red" ? "black" : "red"}`);
							const count = color => cards?.filter(card => get.color(card) == color)?.length,
								black = count("black"),
								red = count("red");
							if (choice != "black" && black > 0) {
								const result = await player
									.chooseTarget(`净土：对一名角色造成${black}点伤害`, true)
									.set("ai", target => {
										const player = get.player();
										return get.damageEffect(target, player, player);
									})
									.forResult();
								if (result.bool) {
									const target = result.targets[0];
									player.line(target, "green");
									await target.damage(player, black);
								}
							}
							if (choice != "red" && red > 0) {
								const result = await player
									.chooseTarget(`净土：令一名角色增加${red}点体力上限并恢复${red}点体力`, true)
									.set("ai", target => {
										const player = get.player();
										return get.recoverEffect(target, player, player);
									})
									.forResult();
								if (result.bool) {
									const target = result.targets[0];
									player.line(target, "green");
									await target.gainMaxHp(red);
									await target.recover(player, red);
								}
							}
							await player.changeSkills(["xinxhjmbfozong"], ["xinxhjmbfutu"]);
							const colors = cards
								.slice(0)
								.map(i => get.color(i))
								.toUniqued();
							player.markAuto("xinxhjmbfozong", colors);
						},
					};
				},
				prompt(links, player) {
					const map = {
						red: "获得所有黑色“业”，然后对一名角色造成等量伤害",
						black: "获得所有红色“业”，然后令一名角色增加等量点体力上限并回复等量体力",
						all: "获得所有“业”，然后依次执行：1.对一名角色造成黑色“业”数点伤害；2.令一名角色增加红色“业”数点体力上限并回复等量体力",
					};
					return map[links[0]];
				},
			},
			derivation: "xinxhjmbfozong",
			ai: {
				combo: "xinxhjmbfutu",
				order: 3,
				result: {
					player(player) {
						const count = color => player.countCards("x", card => card.hasGaintag("xinxhjmbfutu") && get.color(card) == color);
						if (count("red") > 1 && count("red") == count("black")) {
							return 1;
						}
						if (player.hp < 2 && count("red") > 1) {
							return 1;
						}
						return 0;
					},
				},
			},
			subSkill: {
				backup: {},
			},
		},
		xinxhjmbjiebian: {
			audio: 'mbjiebian',
			trigger: {
				global: "phaseUseEnd",
			},
			filter(event, player) {
				/* if (
					game.hasPlayer2(
						current =>
							current.getHistory("damage", evt => {
								return evt.getParent(event.name) == event;
							}).length > 0,
						true
					)
				) {
					return false;
				} */
				if (
					player.getHistory("damage", evt => {
						return evt.getParent(event.name) == event;
					}).length > 0
				) {
					return false;
				}
				return game.hasPlayer(current => {
					if (current != _status.currentPhase && !current.isMinHp()) {
						return false;
					}
					return player.canCompare(current, player.hasExpansions("xinxhjmbfutu"));
				});
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt2(event.skill))
					.set("filterTarget", (card, player, target) => {
						if (target != _status.currentPhase && !target.isMinHp()) {
							return false;
						}
						return player.canCompare(target, player.hasExpansions("xinxhjmbfutu"));
					})
					.set("ai", target => {
						const player = get.player(),
							eff1 = get.damageEffect(target, player, player),
							eff2 = get.recoverEffect(target, player, player);
						if (target.countCards("h") > 2) {
							return Math.max(eff1, eff2);
						}
						return eff1;
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const {
					targets: [target],
				} = event;
				player.addTempSkill("xinxhjmbjiebian_fake");
				const cards = game.createFakeCards(player.getExpansions("xinxhjmbfutu"));
				player.directgains(cards, null, "xinxhjmbjiebian");
				const result = await player.chooseToCompare(target).set("xinxhjmbjiebian", true).set("position", "hs").forResult();
				if (result.tie || result.winner != player) {
					return;
				}
				const winner = result.winner,
					loser = winner == player ? target : player;
				const result2 = await winner
					.chooseButton(
						[
							"劫辩：选择一项",
							[
								[
									["damage", `对${get.translation(loser)}造成1点伤害并摸一张牌`],
									["recover", `令${get.translation(loser)}回复1点体力，然后获得其至多两张牌`],
								],
								"textbutton",
							],
						],
						true
					)
					.set("ai", button => {
						const { player, loser } = get.event(),
							{ link } = button;
						return get[`${link}Effect`](loser, player, player);
					})
					.set("loser", loser)
					.forResult();
				if (result2?.bool) {
					if (result2?.links[0] == "damage") {
						player.line(loser);
						await player.draw();
						await loser.damage(winner);
					} else {
						if (loser.isDamaged()) {
							await loser.recover(winner);
						}
						await winner.gainPlayerCard(loser, "he", [1, 2], true);
					}
				}
			},
			subSkill: {
				fake: {
					charlotte: true,
					trigger: {
						global: ["chooseCardOLBegin", "chooseCardOLEnd"],
					},
					filter(event, player) {
						return event.type == "compare" && !event.directresult && event.getParent().xinxhjmbjiebian;
					},
					forced: true,
					popup: false,
					firstDo: true,
					async content(event, trigger, player) {
						if (event.triggername == "chooseCardOLBegin") {
							//牌的检测也得重写，毕竟都选到s区域去了
							trigger._set.push(["position", "hs"]);
							const originalFilter = trigger.filterCard;
							trigger._set.push([
								"filterCard",
								function (card) {
									if (typeof originalFilter === "function" && !originalFilter(card)) {
										return false;
									}
									if (get.position(card) == "s") {
										return card.hasGaintag("xinxhjmbjiebian");
									}
									return true;
								},
							]);
						} else {
							const cards = player.getCards("s", card => card.hasGaintag("xinxhjmbjiebian"));
							if (cards?.length) {
								game.deleteFakeCards(cards);
							}
							if (!trigger.result[trigger.targets.indexOf(player)].skill) {
								const card = trigger.result[trigger.targets.indexOf(player)].cards[0],
									precard = player.getExpansions("xinxhjmbfutu").find(cardx => cardx.cardid == card._cardid);
								if (precard) {
									trigger.result[trigger.targets.indexOf(player)].cards = [precard];
								}
							}
						}
					},
				},
			},
		},
		xinxhjmbfozong: {
			audio: 'mbfozong',
			logAudio: (event, player) => {
				const list = player.getStorage("xinxhjmbfozong");
				let audios = list.length > 1 ? [5, 6] : list.includes("red") ? [3, 4] : [1, 2];
				return `xinxhjmbfozong${audios[["recover", "damage"].indexOf(event.name)]}.mp3`;
			},
			forced: true,
			onremove: true,
			trigger: {
				global: ["damageBegin1", "recoverBegin"],
			},
			filter(event, player) {
				const list = player.getStorage("xinxhjmbfozong");
				let evt = event.getParent("useCard", true),
					card = event.card;
				if (evt?.player != player || !card || evt.card != card) {
					return false;
				}
				return (
					list?.includes(get.color(card, player)) &&
					player.hasHistory("lose", evtx => {
						const evt2 = evtx.relatedEvent || evtx.getParent();
						return evtx.hs?.length && evt2 == evt;
					})
				);
			},
			async content(event, trigger, player) {
				trigger.num++;
				await player.draw();
			},
			mod: {
				ignoredHandcard(card, player) {
					const list = player.getStorage("xinxhjmbfozong");
					if (list?.includes(get.color(card, player))) {
						return true;
					}
				},
				cardDiscardable(card, player, name) {
					const list = player.getStorage("xinxhjmbfozong");
					if (name == "phaseDiscard" && list?.includes(get.color(card, player))) {
						return false;
					}
				},
			},
			ai: {
				combo: "xinxhjmbjingtu",
			},
		},
		//势贺齐
		xinxhjpotshanxi: {
			audio: 'potshanxi',
			enable: "phaseUse",
			filter(event, player) {
				return player.hasCards("h", card => card.hasGaintag("xinxhjpotshanxi_tag"));
			},
			filterTarget(card, player, target) {
				return player.canUse(card, target);//!player.getStorage("xinxhjpotshanxi_used").includes(target) &&
			},
			filterCard(card) {
				return card.hasGaintag("xinxhjpotshanxi_tag");
			},
			position: "h",
			check(card) {
				return 114514 - get.value(card);
			},
			viewAs: {
				name: "juedou",
			},
			async precontent(event, trigger, player) {
				const target = event.result.targets[0];
				player.addTempSkill("xinxhjpotshanxi_used", "phaseAnyAfter");
				player.markAuto("xinxhjpotshanxi_used", [target]);
			},
			ai: {
				combo: "xinxhjpotqizhou",
				order: 6,
				result: {
					player: 1,
					target: -1,
				},
			},
			subSkill: {
				used: { charlotte: true, onremove: true },
				tag: {
					charlotte: true,
					silent: true,
					popup: false,
					trigger: { global: "phaseEnd" },
					filter(event, player) {
						return player.hasCards("he", card => card.hasGaintag("xinxhjpotshanxi_tag"));
					},
					async content(event, trigger, player) {
						const cards = player.getCards("he", card => card.hasGaintag("xinxhjpotshanxi_tag"));
						if (cards.length) {
							await player.loseToDiscardpile({ cards });
						}
					},
				},
			},
		},
		xinxhjpotqizhou: {
			audio: 'potqizhou',
			init(player, skill) {
				game.addGlobalSkill("xinxhjpotshanxi_tag");
			},
			trigger: {
				player: ["loseAfter", "equipAfter", "addJudgeAfter"],
				global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
			},
			filter(event, player, name) {
				if (!game.hasPlayer(current => current.hasCards("h"))) {
					return false;
				}
				//有牌离开你的装备区/判定区
				const evt = event.getl(player);
				if (evt && (evt.es.length || evt.js.length)) {
					return true;
				}
				//有牌进入你的装备区
				if (name == "equipAfter") {
					return event.player == player && event.card && get.position(event.card, true) == "e";
				}
				//有牌进入你的判定区
				if (name == "addJudgeAfter") {
					return event.player == player;
				}
				//经由gain事件直接进入装备区/判定区的情况
				if (name == "gainAfter") {
					return event.getg(player).some(card => ["e", "j"].includes(get.position(card, true)));
				}
				return false;
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget({
						prompt: get.prompt(event.skill),
						prompt2: `将一名角色的两张牌标记为应机牌`,
						filterTarget(card, player, target) {
							return target.hasCards("h");
						},
						ai(target) {
							const player = get.player();
							return get.effect(target, { name: "guohe_copy", position: "h" }, player, player) * (target.countCards("h") - target.countCards("h", card => card.hasGaintag("xinxhjpotshanxi_tag")));
						},
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				const result = await player
					.choosePlayerCard({
						prompt: `将${get.translation(target)}的两张牌标记为应机牌`,
						target,
						forced: true,
						selectButton: 2,
						position: "he",
						ai(button) {
							const { player, target } = get.event();
							if (player == target && button.link.name == "sha") {
								return 1;
							}
							return 1 + Math.random();
						},
					})
					.set("target", target)
					.forResult();
				if (result?.bool && result.links?.length) {
					const cards = result.links;
					target.addGaintag(cards, "xinxhjpotshanxi_tag");
					if (cards.some(c => get.name(c) == 'sha')) {
						await player.draw({ num: 2 });
						/* player
							.when({ player: ["xinxhjpotqizhouAfter"] })
							.filter(evt => evt != event)
							.step(async (event, trigger, player) => {
								//await player.draw({ num: 2, gaintag: ["xinxhjpotshanxi_tag"] });
								await player.draw({ num: 2 });
							}); */
					}
				}
			},
			locked: false,
			//应机牌仅对自己可见所以只给自己加个ai
			mod: {
				aiOrder(player, card, num) {
					if (get.itemtype(card) == "card" && card.hasGaintag("xinxhjpotshanxi_tag")) {
						return num + 0.1;
					}
				},
				aiValue(player, card, num) {
					if (get.itemtype(card) == "card" && card.hasGaintag("xinxhjpotshanxi_tag")) {
						return num / 114514;
					}
				},
				aiUseful() {
					return lib.skill.xinxhjpotqizhou.mod.aiValue.apply(this, arguments);
				},
			},
			group: "xinxhjpotqizhou_draw",
			subSkill: {
				draw: {
					audio: "xinxhjpotqizhou",
					forced: true,
					locked: false,
					trigger: { player: "phaseDrawBegin2" },
					filter(event, player) {
						return !event.numFixed;
					},
					async content(event, trigger, player) {
						await player.draw({ num: 2, gaintag: ["xinxhjpotshanxi_tag"] });
					},
				},
			},
		},
		//刘辟
		xinxhjolyicheng: {
			audio: 'olyicheng',
			enable: "phaseUse",
			usable: 1,
			trigger: { player: "phaseJieshuBegin" },
			async content(event, trigger, player) {
				let num = player.maxHp,
					cards = get.cards(num, true);
				await player.showCards(cards, get.translation(player) + "发动了【易城】");
				if (player.countCards("h")) {
					const sum = cards.reduce((num, card) => num + get.number(card), 0);
					const { bool, moved } = await player
						.chooseToMove("易城：请选择你要交换的牌")
						.set("filterMove", (from, to) => {
							return typeof to !== "number";
						})
						.set("list", [
							[
								"牌堆顶",
								cards,
								list => {
									const { sum } = get.event();
									const sum2 = list.reduce((num, card) => num + get.number(card, false), 0);
									return "牌堆顶（现" + sum2 + { 0: "=", "-1": "<", 1: ">" }[get.sgn(sum2 - sum).toString()] + "原" + sum + "）";
								},
							],
							["手牌", player.getCards("h")],
						])
						.set("filterOk", moved => moved[1].some(i => !get.owner(i)))
						.set("processAI", list => {
							const player = get.event().player,
								limit = Math.min(get.event().num, player.countCards("h"));
							let cards = list[0][1].slice(),
								hs = player.getCards("h");
							if (cards.reduce((num, card) => num + get.value(card), 0) > player.getCards("h").reduce((num, card) => num + get.value(card), 0)) {
								cards.sort((a, b) => get.number(a) - get.number(b));
								hs.sort((a, b) => get.number(b) - get.number(a));
								let cards2 = cards.slice(0, limit),
									hs2 = hs.slice(0, limit);
								if (hs2.reduce((num, card) => num + get.number(card), 0) > cards2.reduce((num, card) => num + get.number(card), 0)) {
									cards.removeArray(cards2);
									hs.removeArray(hs2);
									return [cards.concat(hs2), hs.concat(cards2)];
								}
								return [cards, hs];
							} else {
								cards.sort((a, b) => get.value(b) - get.value(a));
								hs.sort((a, b) => get.value(a) - get.value(b));
								let cards2 = cards.slice(0, limit),
									hs2 = hs.slice(0, limit),
									list = [cards, hs];
								for (let i = 0; i < limit; i++) {
									if (get.value(cards2[i]) > get.value(hs2[i])) {
										const change = [cards2[i], hs2[i]];
										cards[i] = change[1];
										hs[i] = change[0];
									} else {
										break;
									}
								}
								return list;
							}
						})
						.set("sum", sum)
						.set("num", num)
						.forResult();
					if (bool) {
						const puts = player.getCards("h", i => moved[0].includes(i));
						const gains = cards.filter(i => moved[1].includes(i));
						if (puts.length && gains.length) {
							player.$throw(puts, 1000);
							await player.lose(puts, ui.special);
							await player.gain(gains, "gain2");
							//调整手牌顺序
							player.getCards("h").forEach(i => i.goto(ui.special));
							player.directgain(moved[1].reverse(), false);

							cards = moved[0].slice();
							if (cards.length) {
								await game.cardsGotoOrdering(cards);
								await game.cardsGotoPile(cards.slice().reverse(), "insert");
								game.log(cards, "被放回了牌堆顶");
								game.updateRoundNumber();
							}
							await player.showCards(cards, get.translation(player) + "【易城】第一次交换后");
							if (cards.reduce((num, card) => num + get.number(card), 0) > sum && player.countCards("h")) {
								const { bool } = await player
									.chooseBool("易城：是否使用全部手牌交换" + get.translation(cards) + "？")
									.set(
										"choice",
										(() => {
											return cards.reduce((num, card) => num + get.value(card), 0) > player.getCards("h").reduce((num, card) => num + get.value(card), 0);
										})()
									)
									.forResult();
								if (bool) {
									const hs = player.getCards("h");
									player.$throw(hs, 1000);
									await player.lose(hs, ui.special);
									await player.gain(cards, "gain2");
									cards = hs.slice();
									if (cards.length) {
										await game.cardsGotoOrdering(cards);
										await game.cardsGotoPile(cards.slice().reverse(), "insert");
										game.log(cards, "被放回了牌堆顶");
										game.updateRoundNumber();
									}
									await player.showCards(cards, get.translation(player) + "【易城】第二次交换后");
								}
							}
						}
					}
				}
			},
			ai: {
				order: 9,
				result: { player: 1 },
			},
		},
		//武诸葛
		xinxhjdcjincui: {
			audio: 'dcjincui',
			trigger: { player: "phaseZhunbeiBegin" },
			filter(event, player) {
				return true;
			},
			forced: true,
			group: "xinxhjdcjincui_advent",
			async content(event, trigger, player) {
				const result = await player
					.chooseToGuanxing(player.hp)
					.set("prompt", "尽瘁：点击或拖动将牌移动到牌堆顶或牌堆底")
					.set("processAI", list => {
						const cards = list[0][1];
						const player = _status.event.player;
						let target = _status.currentPhase || player;
						const name = _status.event.getTrigger().name;
						const countWuxie = current => {
							let num = current.getKnownCards(player, card => {
								return get.name(card, current) === "wuxie";
							});
							if (num && current !== player) {
								return num;
							}
							const skills = current.getSkills("invisible").concat(lib.skill.global);
							game.expandSkills(skills);
							for (let i = 0; i < skills.length; i++) {
								const ifo = get.info(skills[i]);
								if (!ifo) {
									continue;
								}
								if (ifo.viewAs && typeof ifo.viewAs !== "function" && ifo.viewAs.name === "wuxie") {
									if (!ifo.viewAsFilter || ifo.viewAsFilter(current)) {
										num++;
										break;
									}
								} else {
									const hiddenCard = ifo.hiddenCard;
									if (typeof hiddenCard === "function" && hiddenCard(current, "wuxie")) {
										num++;
										break;
									}
								}
							}
							return num;
						};
						const top = [];
						const bottom = [];
						for (let i = 0; i < cards.length; i++) {
							if (get.number(cards[i]) === 7) {
								bottom.addArray(cards.splice(i--, 1));
							}
						}
						switch (name) {
							case "phaseJieshu":
								target = target.next;
							// [falls through]
							case "phaseZhunbei": {
								const att = get.sgn(get.attitude(player, target));
								const judges = target.getCards("j");
								let needs = 0;
								let wuxie = countWuxie(target);
								for (let i = Math.min(cards.length, judges.length) - 1; i >= 0; i--) {
									const j = judges[i];
									if (wuxie > 0 && get.effect(target, j, target, target) < 0) {
										wuxie--;
										continue;
									}
									const judge = get.judge(j);
									cards.sort((a, b) => {
										return (judge(b) - judge(a)) * att;
									});
									if (judge(cards[0]) * att < 0) {
										needs++;
										continue;
									} else {
										top.unshift(cards.shift());
									}
								}
								if (needs > 0 && needs >= judges.length) {
									bottom.addArray(cards);
									return [top, bottom];
								}
								cards.sort((a, b) => {
									return (get.value(b, target) - get.value(a, target)) * att;
								});
								while (needs--) {
									top.unshift(cards.shift());
								}
								while (cards.length) {
									if (get.value(cards[0], target) > 6 === att > 0) {
										top.unshift(cards.shift());
									} else {
										break;
									}
								}
								bottom.addArray(cards);
								return [top, bottom];
							}
							default:
								cards.sort((a, b) => {
									return get.value(b, target) - get.value(a, target);
								});
								while (cards.length) {
									if (get.value(cards[0], target) > 6) {
										top.unshift(cards.shift());
									} else {
										break;
									}
								}
								bottom.addArray(cards);
								return [top, bottom];
						}
					})
					.forResult();
				if (!result.bool || !result.moved[0].length) {
					player.addTempSkill("guanxing_fail");
				}
			},
			ai: {
				guanxing: true,
				effect: {
					target(card, player, target) {
						if (!get.tag(card, "damage")) {
							return;
						}
						let num = 0;
						let bool = false;
						for (let i = 0; i < ui.cardPile.childNodes.length; i++) {
							const card = ui.cardPile.childNodes[i];
							if (get.number(card) === 7) {
								num++;
								if (num >= target.hp) {
									bool = true;
									break;
								}
							}
						}
						if (bool) {
							return 0.2;
						}
					},
				},
				threaten: 0.6,
			},
			subSkill: {
				advent: {
					audio: "xinxhjdcjincui",
					trigger: { global: "phaseBefore", player: "enterGame" },
					forced: true,
					filter(event, player) {
						return (event.name !== "phase" || game.phaseNumber === 0) && player.countCards("h") < 7;
					},
					async content(event, trigger, player) {
						player.drawTo(7);
					},
				},
			},
		},
		xinxhjdcqingshi: {
			audio: 'dcqingshi',
			trigger: { player: "useCard" },
			filter(event, player) {
				/* if (!player.isPhaseUsing()) {
					return false;
				} */
				if (player.getStorage("xinxhjdcqingshi_clear").includes(event.card.name)) {
					return false;
				}
				return player.hasCard(card => get.name(card) === event.card.name);
			},
			async cost(event, trigger, player) {
				const choices = [];
				const choiceList = [`令${get.translation(trigger.card)}对其中一个目标角色造成的伤害+1`, "令任意名角色各摸一张牌", "摸两张牌"];
				if (trigger.targets && trigger.targets.length && (get.is.damageCard(trigger.card))) {
					choices.push("damage");
				} else {
					choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}(无目标角色)</span>`;
				}
				/* if (game.hasPlayer(current)) {
					choices.push("draw");
				} else {
					choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
				} */
				choices.push("draw");
				choices.push("draw2");
				const choicesx = choices.slice();
				const cards = player.getCards("hs");
				const bool1 = get.tag(trigger.card, "damage") && choicesx.includes("damage") && trigger.targets.some(current => get.attitude(player, current) < 0);
				let bool2 = choicesx.includes("draw");
				if (bool2) {
					bool2 = game.countPlayer(current => player !== current && get.attitude(player, current) > 0);
				} else {
					bool2 = 0;
				}
				if (bool1 || bool2) {
					for (const [index, firstCard] of cards.entries()) {
						const name = get.name(firstCard);
						if (player.getStorage("xinxhjdcqingshi_clear").includes(name)) {
							continue;
						}
						for (const secondCard of cards.slice(index + 1)) {
							if (name === get.name(secondCard) && get.position(firstCard) + get.position(secondCard) !== "ss" && player.hasValueTarget(firstCard)) {
								choicesx.remove("draw2");
								break;
							}
						}
					}
				}
				let choice = "cancel2";
				if (bool2 > 2) {
					choice = "draw2";
				} else if (choicesx.includes("draw2")) {
					choice = "draw2";
				} else if (bool2 === 2) {
					choice = "draw2";
				} else if (bool1) {
					choice = "damage";
				} else if (bool2) {
					choice = "draw2";
				}
				const result = await player
					.chooseButton([
						get.prompt(event.skill),
						[
							[
								["damage", choiceList[0]],
								["draw", choiceList[1]],
								["draw2", choiceList[2]],
							],
							"textbutton",
						],
					])
					.set("filterButton", button => choices.includes(button.link))
					.set("ai", () => choice)
					.forResult();
				event.result = {
					bool: result.bool,
					cost_data: result.links,
				};
			},
			async content(event, trigger, player) {
				const result = event.cost_data[0];
				const choiceMap = {
					damage: "伤害+1",
					draw: "令任意名角色各摸一张牌",
					draw2: "摸两张牌",
				};
				game.log(player, "选择了", `#y${choiceMap[result]}`);
				player.addTempSkill("xinxhjdcqingshi_clear");
				player.markAuto("xinxhjdcqingshi_clear", [trigger.card.name]);
				if (result === "damage") {
					await lib.skill.xinxhjdcqingshi.content1(event, trigger, player);
				} else if (result === "draw") {
					await lib.skill.xinxhjdcqingshi.content2(event, trigger, player);
				} else {
					await lib.skill.xinxhjdcqingshi.content3(event, trigger, player);
				}
			},
			async content1(event, trigger, player) {
				const { card } = trigger;
				const next = player.chooseTarget({
					prompt: `令${get.translation(card)}对其中一个目标造成的伤害+1`,
					forced: true,
					filterTarget: (card, player, target) => _status.event.targets.includes(target),
					ai: target => 2 - get.attitude(_status.event.player, target),
				});
				next.set("targets", trigger.targets);
				const result = await next.forResult();
				if (!result.bool) {
					return;
				}
				const target = result.targets[0];
				player.line(target);
				player.addTempSkill("xinxhjdcqingshi_ex");
				if (!player.storage.xinxhjdcqingshi_ex) {
					player.storage.xinxhjdcqingshi_ex = [];
				}
				player.storage.xinxhjdcqingshi_ex.push([target, card]);
			},
			async content2(event, trigger, player) {
				const result = await player
					.chooseTarget({
						prompt: "令任意名其他角色各摸一张牌",
						selectTarget: [1, Infinity],
						forced: true,
						//filterTarget: lib.filter.notMe,
						ai: target => get.attitude(_status.event.player, target),
					})
					.forResult();
				if (!result.bool) {
					return;
				}
				const targets = result.targets;
				targets.sortBySeat();
				player.line(targets);
				await game.asyncDraw(targets);
				await game.delayex();
			},
			async content3(event, trigger, player) {
				await player.draw(2);
				//player.tempBanSkill("xinxhjdcqingshi");
			},
			subSkill: {
				ex: {
					trigger: { source: "damageBegin1" },
					filter(event, player) {
						return player.storage.xinxhjdcqingshi_ex && player.storage.xinxhjdcqingshi_ex.some(info => info[0] === event.player && info[1] === event.card);
					},
					forced: true,
					charlotte: true,
					popup: false,
					onremove: true,
					async content(event, trigger, player) {
						trigger.num++;
						for (const info of [...player.storage.xinxhjdcqingshi_ex]) {
							if (info[1] === trigger.card) {
								player.storage.xinxhjdcqingshi_ex.remove(info);
							}
						}
					},
				},
				clear: {
					onremove: true,
					charlotte: true,
				},
			},
			ai: {
				threaten: 6,
			},
		},
		xinxhjdczhizhe: {
			audio: 'dczhizhe',
			enable: "phaseUse",
			filterCard: true,
			position: "h",
			selectCard: [1, 2],
			discard: false,
			lose: false,
			delay: false,
			usable: 1,
			limited: true,
			skillAnimation: false,
			//animationColor: "metal",
			check(card) {
				if (get.type(card) !== "basic" && get.type(card) !== "trick") {
					return 0;
				}
				return get.value(card);
			},
			async content(event, trigger, player) {
				const cards = event.cards;
				player.awakenSkill(event.name);
				for (let card of cards) {
					const cardx = game.createCard2(card.name, card.suit, card.number, card.nature);
					await player.gain({
						cards: [cardx],
						gaintag: ["xinxhjdczhizhe"],
					});
				}
				player.addSkill("xinxhjdczhizhe_effect");
			},
			ai: {
				order: 15,
				result: {
					player: 1,
				},
			},
			subSkill: {
				effect: {
					mod: {
						aiOrder(player, card, num) {
							if (num > 0 && get.itemtype(card) === "card" && card.hasGaintag("xinxhjdczhizhe")) {
								return num + 0.16;
							}
						},
						aiValue(player, card, num) {
							if (num > 0 && get.itemtype(card) === "card" && card.hasGaintag("xinxhjdczhizhe")) {
								return 2 * num;
							}
						},
						aiUseful(player, card, num) {
							if (num > 0 && !player._xinxhjdczhizhe_mod && get.itemtype(card) === "card" && card.hasGaintag("xinxhjdczhizhe")) {
								if (player.canIgnoreHandcard(card)) {
									return Infinity;
								}
								player._xinxhjdczhizhe_mod = true;
								if (player.hp < 3 && player.needsToDiscard(0, (i, player) => !player.canIgnoreHandcard(i) && get.useful(i) > 6)) {
									return num * 1.5;
								}
								return num * 10;
							}
						},
					},
					audio: "xinxhjdczhizhe",
					trigger: { player: ["useCardAfter", "respondAfter"] },
					charlotte: true,
					forced: true,
					filter(event, player) {
						return player.hasHistory("lose", evt => {
							if ((evt.relatedEvent || evt.getParent()) !== event) {
								return false;
							}
							for (const i in evt.gaintag_map) {
								if (!evt.gaintag_map[i].includes("xinxhjdczhizhe")) {
									continue;
								}
								if (event.cards.some(card => get.position(card, true) === "o" && card.cardid === i)) {
									return true;
								}
							}
							return false;
						});
					},
					async content(event, trigger, player) {
						const cards = [];
						player.getHistory("lose", evt => {
							if ((evt.relatedEvent || evt.getParent()) !== trigger) {
								return false;
							}
							for (const i in evt.gaintag_map) {
								if (!evt.gaintag_map[i].includes("xinxhjdczhizhe")) {
									continue;
								}
								const cardsx = trigger.cards.filter(card => get.position(card, true) === "o" && card.cardid === i);
								if (cardsx.length) {
									cards.addArray(cardsx);
								}
							}
						});
						if (cards.length) {
							await player.gain({
								cards,
								animate: "gain2",
								gaintag: ["xinxhjdczhizhe", "xinxhjdczhizhe_clear"],
							});
							player.addTempSkill("xinxhjdczhizhe_clear");
						}
					},
				},
				clear: {
					charlotte: true,
					onremove(player) {
						player.removeGaintag("xinxhjdczhizhe_clear");
					},
					mod: {
						cardEnabled2(card, player) {
							const cards = [];
							if (card.cards) {
								cards.addArray(cards);
							}
							if (get.itemtype(card) === "card") {
								cards.push(card);
							}
							for (const cardx of cards) {
								if (cardx.hasGaintag("xinxhjdczhizhe_clear")) {
									return false;
								}
							}
						},
						cardRespondable(card, player) {
							const cards = [];
							if (card.cards) {
								cards.addArray(cards);
							}
							if (get.itemtype(card) === "card") {
								cards.push(card);
							}
							for (const cardx of cards) {
								if (cardx.hasGaintag("xinxhjdczhizhe_clear")) {
									return false;
								}
							}
						},
						cardSavable(card, player) {
							const cards = [];
							if (card.cards) {
								cards.addArray(cards);
							}
							if (get.itemtype(card) === "card") {
								cards.push(card);
							}
							for (const cardx of cards) {
								if (cardx.hasGaintag("xinxhjdczhizhe_clear")) {
									return false;
								}
							}
						},
					},
				},
			},
		},
		xinxhjdrlt_poxi: {
			audio: 'drlt_poxi',
			enable: "phaseUse",
			usable: 1,
			filterTarget(card, player, target) {
				return target != player && target.countCards("h") > 0;
				//return target!=player;
			},
			async content(event, trigger, player) {
				const { target } = event;
				const playerCards = player.getCards("he");
				const targetCards = target.getCards("he");
				const playerDiscarding = [];
				const targetDiscarding = [];
				event.list1 = playerDiscarding;
				event.list2 = targetDiscarding;

				/** @type {GameEvent} */
				let next;
				if (playerCards.length > 0) {
					next = player.chooseButton(4, ["你的牌", playerCards, `${get.translation(target.name)}的牌`, targetCards]);
				} else {
					next = player.chooseButton(4, [`${get.translation(target.name)}的牌`, target.getCards("he")]);
				}
				next.set("target", target);
				next.set("filterButton", filterButton);
				next.set("ai", processAI);

				const result = await next.forResult();
				if (!result.bool) {
					return;
				}

				// 弃牌
				const cards = result.links;
				for (const card of cards) {
					if (get.owner(card) === player) {
						playerDiscarding.push(card);
					} else {
						targetDiscarding.push(card);
					}
				}
				await discardMultiples([
					[player, playerDiscarding],
					[target, targetDiscarding],
				]);

				switch (playerDiscarding.length) {
					case 0:
						await player.chooseToDiscard(true, "he");
						break;
					case 2: {
						/* let evt = get.event();
						const records = new Set();
						while (true) {
							if (records.has(evt)) {
								break;
							}
							if (evt && evt.getParent) {
								records.add(evt);
								evt = evt.getParent();
							}
							if (evt.name === "phaseUse") {
								evt.skipped = true;
								break;
							}
						}
						player.addTempSkill("xinxhjdrlt_poxi1", { player: "phaseAfter" }); */
						await player.draw();
						break;
					}
					case 3:
						await player.recover();
						break;
					case 4:
						await player.draw(4);
						break;
				}
				return;

				/**
				 * @param {Button} button
				 * @returns {boolean}
				 */
				function filterButton(button) {
					const player = get.player();

					if (get.owner(button.link) && !lib.filter.canBeDiscarded(button.link, get.owner(button.link), player)) {
						return false;
					}

					return ui.selected.buttons.every(other => get.suit(button.link) !== get.suit(other.link));
				}

				/**
				 * @param {Button} button
				 * @returns {number}
				 */
				function processAI(button) {
					const { player, target } = get.event();

					const targetCards = target.getCards("h");
					/** @type {Card[]} */
					const chosenCards = ui.selected.buttons.map(buttonx => buttonx.link);
					const targetChosen = chosenCards.filter(card => targetCards.includes(card));

					const card = button.link;
					const owner = get.owner(card);
					const val = get.value(card) || 1;

					if (owner == target) {
						if (targetChosen.length > 1) {
							return 0;
						}
						if (targetChosen.length == 0 || player.hp > 3) {
							return val;
						}
						return 2 * val;
					}

					return 7 - val;
				}

				/**
				 * @param {[Player, Card[]][]} items
				 * @returns {GameEvent?}
				 */
				async function discardMultiples(items) {
					const losingList = items.filter(([_, cards]) => cards.length);
					if (losingList.length > 1) {
						return game
							.loseAsync({
								lose_list: losingList,
								discarder: losingList[0][0],
							})
							.setContent("discardMultiple");
					} else if (losingList.length === 1) {
						const [loser, cards] = losingList[0];
						return loser.discard(cards);
					} else {
						return null;
					}
				}
			},
			ai: {
				order: 6,
				result: {
					target(target, player) {
						return -1;
					},
				},
			},
		},
		xinxhjdrlt_jieying: {
			audio: 'drlt_jieying',
			trigger: { global: "phaseDrawBegin2" },
			filter(event, player) {
				return !event.numFixed && (event.player.hasMark("xinxhjdrlt_jieying_mark") || event.player.hasMark("xinxhjdrlt_jieying_effect"));
			},
			forced: true,
			locked: false,
			logTarget: "player",
			async content(event, trigger, player) {
				if (trigger.player.hasMark("xinxhjdrlt_jieying_mark")) {
					trigger.num++;
				}
				if (trigger.player.hasMark("xinxhjdrlt_jieying_effect")) {
					trigger.num += trigger.player.countMark('xinxhjdrlt_jieying_effect');
				}
			},
			global: "xinxhjdrlt_jieying_mark",
			group: ["xinxhjdrlt_jieying_1", "xinxhjdrlt_jieying_2", "xinxhjdrlt_jieying_3", "xinxhjdrlt_jieying_effect"],
			subSkill: {
				effect: {
					marktext: "劫",
					intro: {
						name2: "劫营",
						content: `通过${get.poptip('xinxhjdrlt_jieying')}增加的数值：$`,
					},
					mod: {
						cardUsable(card, player, num) {
							if (card.name == "sha") {
								return num + player.countMark('xinxhjdrlt_jieying_effect');
							}
						},
						maxHandcard(player, num) {
							return num + player.countMark('xinxhjdrlt_jieying_effect');
						},
					},
				},
				1: {
					trigger: { player: "phaseBegin" },
					filter(event, player) {
						return !game.hasPlayer(current => current.hasMark("xinxhjdrlt_jieying_mark"));
					},
					forced: true,
					async content(event, trigger, player) {
						player.addMark("xinxhjdrlt_jieying_mark", 1);
					},
				},
				2: {
					audio: "xinxhjdrlt_jieying",
					trigger: { player: "phaseJieshuBegin" },
					filter(event, player) {
						return (
							player.hasMark("xinxhjdrlt_jieying_mark") &&
							game.hasPlayer(target => {
								return target != player && !target.hasMark("xinxhjdrlt_jieying_mark");
							})
						);
					},
					async cost(event, trigger, player) {
						const prompt = get.prompt("xinxhjdrlt_jieying");
						const prompt2 = lib.translate.xinxhjdrlt_jieying_info.slice(lib.translate.xinxhjdrlt_jieying_info.indexOf(`将你的一个“营”标记交给`)).slice(0, -1);
						const filterTarget = (card, player, target) => target !== player && !target.hasMark("xinxhjdrlt_jieying_mark");
						const next = player.chooseTarget(prompt, prompt2, filterTarget);
						next.set("ai", processAI);
						event.result = await next.forResult();
						return;
						/**
						 * @param {Player} target
						 * @returns {number}
						 */
						function processAI(target) {
							const th = target.countCards("h");
							const att = get.attitude(_status.event.player, target);
							for (const skill in target.skills) {
								const info = get.info(skill);
								if (!info) {
									continue;
								}
								if (get.skillInfoTranslation(skill, target).includes("【杀】")) {
									return Math.abs(att);
								}
							}
							if (att > 0) {
								if (th > 3 && target.hp > 2) {
									return 0.6 * th;
								}
							}
							if (att < 1) {
								if (target.countCards("j", { name: "lebu" })) {
									return 1 + Math.min((1.5 + th) * 0.8, target.getHandcardLimit() * 0.7);
								}
								if (!th || target.getEquip("zhangba") || target.getEquip("guanshi")) {
									return 0;
								}
								if (!target.inRange(player) || player.countCards("hs", { name: "shan" }) > 1) {
									return Math.min((1 + th) * 0.3, target.getHandcardLimit() * 0.2);
								}
							}
							return 0;
						}
					},
					async content(event, trigger, player) {
						const { targets } = event;
						const [target] = targets;
						const mark = player.countMark("xinxhjdrlt_jieying_mark");
						player.removeMark("xinxhjdrlt_jieying_mark", mark);
						target.addMark("xinxhjdrlt_jieying_mark", mark);
					},
					ai: {
						effect: {
							player(card, player, target) {
								if (get.name(card) === "lebu" && get.attitude(player, target) < 0) {
									return 1 + Math.min((target.countCards("h") + 1.5) * 0.8, target.getHandcardLimit() * 0.7);
								}
							},
						},
					},
				},
				3: {
					trigger: { global: "phaseUseEnd" },
					filter(event, player) {
						return event.player.hasMark("xinxhjdrlt_jieying_mark") && event.player.isIn();
					},
					forced: true,
					logTarget: "player",
					async content(event, trigger, player) {
						if (trigger.player.countCards("h") > 0 && trigger.player !== player) {
							trigger.player.clearMark("xinxhjdrlt_jieying_mark");
							const result = await player.chooseBool(get.prompt('xinxhjdrlt_jieying'), `获得${get.translation(trigger.player)}所有牌？`).forResult();
							if (result?.bool) {
								await trigger.player.give(trigger.player.getCards("he"), player);
							}
						}
						if (trigger.player == player) {
							player.addSkill("xinxhjdrlt_jieying_effect");
							player.addMark("xinxhjdrlt_jieying_effect", 1, false);
						}
					},
				},
				mark: {
					marktext: "营",
					intro: {
						name2: "营",
						content: "mark",
					},
					mod: {
						cardUsable(card, player, num) {
							if (player.hasMark("xinxhjdrlt_jieying_mark") && card.name == "sha") {
								return (
									num +
									game.countPlayer(function (current) {
										return current.hasSkill("xinxhjdrlt_jieying");
									})
								);
							}
						},
						maxHandcard(player, num) {
							if (player.hasMark("xinxhjdrlt_jieying_mark")) {
								return (
									num +
									game.countPlayer(function (current) {
										return current.hasSkill("xinxhjdrlt_jieying");
									})
								);
							}
						},
						aiOrder(player, card, num) {
							if (
								player.hasMark("xinxhjdrlt_jieying_mark") &&
								game.hasPlayer(current => {
									return current.hasSkill("xinxhjdrlt_jieying") && current != player && get.attitude(player, current) <= 0;
								})
							) {
								return Math.max(num, 0) + 1;
							}
						},
					},
					ai: {
						nokeep: true,
						skillTagFilter(player) {
							return (
								player.hasMark("xinxhjdrlt_jieying_mark") &&
								game.hasPlayer(current => {
									return current.hasSkill("xinxhjdrlt_jieying") && current != player;
								})
							);
						},
					},
				},
			},
		},
		//曹羲
		xinxhjgangshu: {
			audio: 'olgangshu',
			trigger: {
				player: "useCardAfter",
			},
			filter(event, player) {
				return get.type2(event.card, false) != "basic";
			},
			getInfo: player => {
				if (!player.storage.xinxhjgangshu_buff) {
					player.storage.xinxhjgangshu_buff = [0, 0, 0];
				}
				return player.storage.xinxhjgangshu_buff;
			},
			direct: true,
			group: "xinxhjgangshu_reset",
			async content(event, trigger, player) {
				const info = lib.skill.xinxhjgangshu.getInfo(player);
				const controls = [];
				if (info[0] == 5 && info[1] == 5 && info[2] == 5) {
					return;
				}
				if (info[0] < 5) controls.push(`攻击范围(${info[0]})`);
				if (info[1] < 5) controls.push(`摸牌数(${info[1]})`);
				if (info[2] < 5) controls.push(`使用杀的上限(${info[2]})`);
				controls.push("cancel2");
				const result = await player
					.chooseControl("攻击范围(" + info[0] + ")", "摸牌数(" + info[1] + ")", "使用杀的上限(" + info[2] + ")", "cancel2")
					.set("prompt", get.prompt("xinxhjgangshu"))
					.set("prompt2", '<div class="text center">令以下一个数值+1（每项至多+5）：<br>1.攻击范围；<br>2.摸牌阶段的摸牌数；<br>3.使用【杀】的次数上限。</div>')
					.set("ai", () => {
						return _status.event.choice;
					})
					.set(
						"choice",
						(function () {
							let info = lib.skill.xinxhjgangshu.getInfo(player);
							if (info[1] == 0) {
								return 1;
							}
							if (
								info[2] < 5 &&
								player.hasCard(card => {
									return get.name(card) == "sha" && player.hasValueTarget(card);
								}, "hs") &&
								!player.getCardUsable("sha")
							) {
								return 2;
							}
							if (
								info[0] < 5 &&
								!game.hasPlayer(current => {
									return player.inRange(current) && get.effect(current, { name: "sha" }, player, player) > 0;
								})
							) {
								return 0;
							}
							var rand = Math.random();
							var list = [0, 1, 2].filter(i => info[i] < 5);
							if (!list.length) {
								return "cancel2";
							}
							if (rand < 0.2 && list.includes(0)) {
								return 0;
							}
							if (rand < 0.7 && list.includes(1)) {
								return 1;
							}
							if (rand < 1.0 && list.includes(2)) {
								return 2;
							}
							return list.randomGet();
						})()
					)
					.forResult();
				if (result.control != "cancel2") {
					player.logSkill("xinxhjgangshu");
					player.addSkill("xinxhjgangshu_buff");
					info[result.index] = Math.min(5, info[result.index] + 1);
					game.log(player, "的", result.control.slice(0, result.control.indexOf("(")), "#y+1");
					player.markSkill("xinxhjgangshu_buff");
					lib.skill.xinxhjgangshu.subSkill.buff.init(player);
				}
			},
			ai: {
				threaten: 3,
			},
			subSkill: {
				buff: {
					audio: "xinxhjgangshu",
					init(player) {
						let info = lib.skill.xinxhjgangshu.getInfo(player);
						player.addTip("xinxhjgangshu_buff", "刚述 " + info.slice().join(" "));
					},
					charlotte: true,
					onremove(player, skill) {
						delete player.storage[skill];
						player.removeTip(skill);
					},
					trigger: { player: "phaseDrawBegin2" },
					forced: true,
					filter(event, player) {
						var info = lib.skill.xinxhjgangshu.getInfo(player);
						if (!info[1]) {
							return false;
						}
						return !event.numFixed;
					},
					content() {
						let info = lib.skill.xinxhjgangshu.getInfo(player);
						trigger.num += info[1];
						//info[1] = 0;
						player.markSkill("xinxhjgangshu_buff");
					},
					mod: {
						attackRange(player, range) {
							var info = lib.skill.xinxhjgangshu.getInfo(player);
							if (info) {
								return range + info[0];
							}
						},
						cardUsable(card, player, num) {
							if (card.name != "sha") {
								return;
							}
							let info = lib.skill.xinxhjgangshu.getInfo(player);
							if (info) {
								return num + info[2];
							}
						},
					},
					mark: true,
					intro: {
						markcount(storage, player) {
							var info = lib.skill.xinxhjgangshu.getInfo(player);
							var str = "";
							info.forEach(num => (str += parseFloat(num)));
							return str;
						},
						content(storage, player) {
							var info = lib.skill.xinxhjgangshu.getInfo(player);
							var str = "";
							if (info[0] > 0) {
								str += "<li>攻击范围+" + info[0];
							}
							if (info[1] > 0) {
								str += "<li>摸牌阶段摸牌数+" + info[1];
							}
							if (info[2] > 0) {
								str += "<li>使用【杀】的次数上限+" + info[2];
							}
							return str;
						},
					},
				},
				reset: {
					audio: "xinxhjgangshu",
					trigger: {
						player: "dying",
					},
					filter(event, player) {
						return true;
					},
					forced: true,
					locked: false,
					content() {
						player.removeSkill("xinxhjgangshu_buff");
						game.log(player, "重置了", "#g【刚述】", "的数值");
					},
				},
			},
		},
		xinxhjjianxuan: {
			audio: 'oljianxuan',
			trigger: {
				player: "damageEnd",
			},
			direct: true,
			async content(event, trigger, player) {
				const info = lib.skill.xinxhjgangshu.getInfo(player);
				const list = [];
				list.add(player.getAttackRange());
				list.add(2 + info[1]);
				list.add(player.getCardUsable("sha", true));
				list.sort();
				const str = list.join("、").replace(/(.*)、/, "$1或");
				event.list = list;
				const result = await player
					.chooseTarget(get.prompt("xinxhjjianxuan"), "令一名角色摸一张牌，然后若其手牌数为" + str + "，其重复此流程")
					.set("ai", target => {
						var list = _status.event.list;
						var player = _status.event.player;
						var att = get.attitude(player, target);
						if (att <= 0) {
							return 0;
						}
						var num = target.countCards("h") + 1;
						var value = 1;
						while (true) {
							if (list.includes(num)) {
								value++;
								num++;
							} else {
								break;
							}
						}
						return value + att / 10;
					})
					.set("list", list)
					.forResult();
				if (result.bool) {
					const target = result.targets[0];
					event.target = target;
					player.logSkill("xinxhjjianxuan", target);
					if (player != target) {
						player.addExpose(0.15);
					}
				} else {
					event.finish();
					return;
				}
				while (true) {
					await event.target.draw();
					if (!event.list.includes(event.target.countCards("h"))) {
						break;
					}
				}
			},
			ai: {
				combo: "xinxhjgangshu",
				maixie: true,
			},
		},
		//族诸葛瞻
		xinxhjclanchengwang: {
			audio: 'clanchengwang',
			enable: "chooseToUse",
			//阴分支需弃置的手牌数（弃至全场最少）；无牌或已为全场最少时为0，即不弃置
			getDiscardNum(player) {
				return Math.max(0, player.countCards("h") - Math.min(...game.filterPlayer().map(i => i.countCards("h"))));
			},
			filter(event, player) {
				if (event.type === "wuxie") return false;
				if (!player.storage.xinxhjclanchengwang) return !player.isMaxHandcard();
				const num = get.info("xinxhjclanchengwang").getDiscardNum(player);
				if (num <= 0) return true;
				return (_status.connectMode ? player.countDiscardableCards(player, "h") : player.countCards("h")) >= num;
			},
			filterCard(card, player) {
				if (!player.storage.xinxhjclanchengwang) return false;
				if (get.info("xinxhjclanchengwang").getDiscardNum(player) <= 0) return false;
				return lib.filter.cardDiscardable(card, player, "xinxhjclanchengwang");
			},
			selectCard() {
				const player = get.player();
				if (!player.storage.xinxhjclanchengwang) return -1;
				return get.info("xinxhjclanchengwang").getDiscardNum(player);
			},
			check(card) {
				return 7 - get.value(card);
			},
			lose: false,
			discard: false,
			delay: false,
			usable: 1,
			async content(event, trigger, player) {
				const evt = event.getParent(2);
				const storage = !!player.storage[event.name];
				player.changeZhuanhuanji(event.name);
				if (!storage) {
					await game.delayx();
					await player.drawTo(Math.max(...game.filterPlayer().map(i => i.countCards("h"))));
					player.addTempSkill(`${event.name}_buff1`);
					player.markAuto(`${event.name}_buff1`, [evt]);
				} else {
					if (event.cards?.length) await player.discard(event.cards);
					player.addTempSkill(`${event.name}_buff2`);
					player.markAuto(`${event.name}_buff2`, [evt]);
				}
				evt.goto(0);
			},
			hiddenCard(player, name) {
				if (name === "wuxie") return false;
				return !player.getStat().skill?.xinxhjclanchengwang;
			},
			subSkill: {
				buff1: {
					charlotte: true,
					onremove: true,
					trigger: { player: "chooseToUseAfter" },
					filter(event, player) {
						return player.getStorage("xinxhjclanchengwang_buff1").includes(event);
					},
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						if (trigger.result?.bool) {
							if (game.hasPlayer(target => target.countDiscardableCards(target, "he"))) {
								const result = await player
									.chooseTarget(`${get.translation(event.name)}：是否令一名角色弃置两张牌？`, (card, player, target) => {
										return target.countDiscardableCards(target, "he") > 0;
									})
									.set("ai", target => {
										const player = get.player();
										const num = Math.sqrt(Math.min(2, target.countDiscardableCards(target, "he")));
										return get.effect(target, { name: "guohe_copy2" }, target, player) * num;
									})
									.forResult();
								if (result?.bool && result.targets?.length) {
									const target = result.targets[0];
									player.line(target);
									await target.chooseToDiscard("he", 2, true);
								}
							}
						} else {
							await player.loseHp();
							const target = _status.currentPhase;
							if (_status.currentPhase?.isIn()) {
								player.line(target);
								await target.loseHp();
							}
						}
					},
				},
				buff2: {
					charlotte: true,
					onremove: true,
					trigger: { player: "chooseToUseAfter" },
					filter(event, player) {
						return player.getStorage("xinxhjclanchengwang_buff2").includes(event);
					},
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						if (trigger.result?.bool) {
							const result = await player
								.chooseTarget(`${get.translation(event.name)}：是否令一名角色摸两张牌？`)
								.set("ai", target => {
									const player = get.player();
									return get.effect(target, { name: "draw" }, player, player);
								})
								.forResult();
							if (result?.bool && result.targets?.length) {
								const target = result.targets[0];
								player.line(target);
								await target.draw(2);
							}
						} else {
							await player.loseHp();
							const target = _status.currentPhase;
							if (_status.currentPhase?.isIn()) {
								player.line(target);
								await target.loseHp();
							}
						}
					},
				},
			},
		},
		//界王基
		xinxhjreqizhi: {
			audio: 'reqizhi',
			logAudio: () => 2,
			chargeSkill: 3,
			beginMarkCount: 2,
			init(player, skill) {
				const num = lib.skill[skill].beginMarkCount;
				player.addCharge(num, false);
			},
			enable: "phaseUse",
			filterTarget(card, player, target) {
				//return !player.getStorage("xinxhjreqizhi_effect").includes(target);
				return true;
			},
			filter(event, player) {
				return player.countCharge();//&& game.hasPlayer(target => get.info("xinxhjreqizhi").filterTarget(null, player, target))
			},
			async content(event, trigger, player) {
				const target = event.target;
				player.removeCharge(1);
				player.addTempSkill(event.name + "_effect", "phaseAnyAfter");
				player.markAuto(event.name + "_effect", [target]);
				await target.draw({ num: 2 });
			},
			ai: {
				order: 1,
				result: {
					player(player) {
						if (player.countCharge() > 1 || player.getCardUsable("sha", true)) {
							return 1;
						}
						return 0;
					},
					target: 1,
				},
			},
			subSkill: {
				effect: {
					audio: "reqizhi",
					logAudio: () => ["reqizhi3.mp3", "reqizhi4.mp3"],
					charlotte: true,
					onremove(player, skill) {
						delete player.storage[skill];
						/* delete player.storage.xinxhjreqizhi_last;
						player.removeTip('xinxhjreqizhi'); */
					},
					forced: true,
					intro: {
						content: "本阶段使用基本牌或普通锦囊牌指定目标后，依次观看$的手牌并可以弃置其中一张",
					},
					trigger: {
						player: "useCardToPlayered",
					},
					filter(event, player) {
						return !get.is.virtualCard(event.card) && event.isFirstTarget && event.targets?.length && ["basic", "trick"].includes(get.type(event.card)) && player.getStorage("xinxhjreqizhi_effect").some(target => target.hasCards("he"));
					},
					logTarget(event, player) {
						return player
							.getStorage("xinxhjreqizhi_effect")
							.filter(target => target.hasCards("he"))
							.sortBySeat();
					},
					async content(event, trigger, player) {
						const targets = event.targets;
						const key = "xinxhjreqizhi_last";
						// 只记录最近两次弃置的牌（含上次触发遗留的首张），命中判定取最后两张
						const lastTwo = [];
						const storedCard = player.storage[key];
						if (storedCard) lastTwo.push(storedCard);
						await game.doAsyncInOrder(targets, async target => {
							const result = await player.discardPlayerCard({ target, forced: true, position: "he", visible: true }).forResult();
							const card = result?.bool && result.links?.length ? result.links[0] : null;
							const name = card ? get.name(card, target) : null;
							const type = name ? get.type(name, false) : null;
							if (!type) {
								// 未弃到牌，中断连续记录
								player.setStorage(key, null);
								lastTwo.length = 0;
								return;
							}
							const nature = get.nature(card, target) || null;
							// 滚动保留最近两张
							if (lastTwo.length >= 2) lastTwo.shift();
							lastTwo.push({ name, nature });
							player.setStorage(key, { name, nature });
							player.addTip(
								"xinxhjreqizhi",
								`奇制 ${get.translation(type)}`
							)
						});
						// 最近两张牌类型相同才可选择使用
						const useCards = lastTwo.length === 2 && get.type(lastTwo[0].name, false) === get.type(lastTwo[1].name, false) ? lastTwo.slice() : [];
						if (!useCards.length) return;
						const list = [];
						for (const { name, nature } of useCards) {
							if (["basic", "trick"].includes(get.type(name, false)) && player.hasUseTarget({ name, nature, isCard: true }) && !list.some(item => item[2] === name && (item[3] || null) === nature)) {
								list.push([get.type(name, false) === "basic" ? "基本" : "锦囊", "", name, nature]);
							}
						}
						if (!list.length) return;
						const result = await player
							.chooseButton(["奇制：请选择视为使用的牌", [list, "vcard"]], true)
							.set("ai", button => get.player().getUseValue(button.link))
							.forResult();
						if (!result?.links?.length) return;
						const cardName = result.links[0][2];
						const cardNature = result.links[0][3] || null;
						game.broadcastAll((name, nature) => {
							lib.skill.xinxhjreqizhi_backup.viewAs = {
								name,
								nature,
								isCard: true,
								storage: { xinxhjreqizhi: true },
							};
						}, cardName, cardNature);
						const next = player.chooseToUse();
						next.set("openskilldialog", `奇制：视为使用一张${get.translation(cardNature) || ""}${get.translation(cardName)}`);
						next.set("filterCard", function (card, player, event) {
							return lib.filter.filterCard.apply(this, arguments);
						});
						next.set("norestore", true);
						next.set("addCount", false);
						next.set("_backupevent", "xinxhjreqizhi_backup");
						next.set("custom", { add: {}, replace: { window() { } } });
						next.backup("xinxhjreqizhi_backup");
						await next;
					},
				},
				backup: {
					selectCard: -1,
					filterCard: () => false,
					filterTarget(card, player, target) {
						return lib.filter.targetEnabledx(card, player, target) && lib.filter.targetInRange(card, player, target);
					},
					log: false,
				},
			},
		},
		xinxhjrejinqu: {
			audio: 'rejinqu',
			logAudio: event => (event.name == "useCard" ? 2 : ["rejinqu3.mp3", "rejinqu4.mp3"]),
			forced: true,
			trigger: {
				player: ["useCardAfter", "phaseJieshuBegin"],
			},
			filter(event, player) {
				const storage = player.getStorage("xinxhjrejinqu", [0, 0]);
				return event.name == "useCard" ? !get.is.virtualCard(event.card) && storage[0] >= 2 && game.hasPlayer(target => target.countCharge(true)) && ["basic", "trick"].includes(get.type(event.card)) : storage[1] > 0;//&& player == _status.currentPhase
			},
			init(player, skill) {
				if (!player.storage[skill]) {
					player.setStorage(skill, [0, 0], true);
				}
				player.addSkill(skill + "_mark");
			},
			onremove(player, skill) {
				delete player.storage[skill];
				player.removeSkill(skill + "_mark");
			},
			marktext: "趋",
			intro: {
				name: "趋",
				markcount(storage) {
					storage = storage ?? [0, 0];
					let str = storage[0].toString();
					if (storage[1] > 0) {
						str += `/${storage[1]}`;
					}
					return str;
				},
				content(storage) {
					storage = storage ?? [0, 0];
					let str = `<li>使用牌数：${storage[0]}/2`;
					if (storage[1] > 0) {
						str += `<li>本回合蓄力点最大值：${storage[1]}`;
					}
					return str;
				},
			},
			async content(event, trigger, player) {
				const storage = player.getStorage(event.name, [0, 0]);
				if (trigger.name == "useCard") {
					player.setStorage(event.name, [0, storage[1]], true);
					const targets = game.filterPlayer(current => current.countCharge(true));
					if (targets.length) {
						const result =
							targets.length > 1
								? await player
									.chooseTarget({
										prompt: "进趋：令一名有蓄力技的角色获得1点蓄力点",
										forced: true,
										filterTarget(card, player, target) {
											return get.event().targets.includes(target);
										},
										ai(target) {
											return get.attitude(get.player(), target);
										},
									})
									.set("targets", targets)
									.forResult()
								: { bool: true, targets: targets };
						if (result?.bool && result.targets?.length) {
							result.targets[0].addCharge(1);
						}
					}
				} else {
					const num = storage[1];
					await player.draw({ num: num });
				}
			},
			subSkill: {
				mark: {
					silent: true,
					trigger: {
						player: ["phaseBeforeStart", "addMark", "removeMark", "phaseAfter", "useCardAfter"],
					},
					filter(event, player) {
						if (event.name == "useCard") {
							return ["basic", "trick"].includes(get.type(event.card));//player == _status.currentPhase &&
						}
						return event.name == "phase" || (event.markName == "charge" && player == _status.currentPhase);
					},
					async content(event, trigger, player) {
						if (!player.storage.xinxhjrejinqu) {
							player.setStorage("xinxhjrejinqu", [0, 0], true);
						}
						const storage = player.getStorage("xinxhjrejinqu");
						if (trigger.name == "useCard") {
							player.setStorage("xinxhjrejinqu", [storage[0] + 1, storage[1]], true);
						} else if (event.triggername == "phaseAfter") {
							player.setStorage("xinxhjrejinqu", [storage[0], 0], true);
						} else {
							const num = player.countCharge();
							if (num > storage[1]) {
								player.setStorage("xinxhjrejinqu", [storage[0], num], true);
							}
						}
					},
				},
			},
		},
		//钟会
		xinxhjxinquanji: {
			audio: ['xinquanji', 'gzquanji'],
			trigger: {
				source: ["damageEnd"],
				player: ["damageEnd"],
				global: ["gainAfter", "loseAsyncAfter"],
			},
			getIndex(event, player, triggername) {
				return event.name == "damage" ? event.num : 1;
			},
			filter(event, player) {
				if (!_status.currentPhase) {
					return false;
				}
				if (event.name == "damage") {
					return event.num > 0;
				}
				if (event.name == "loseAsync") {
					if (event.type != "gain" || event.giver) {
						return false;
					}
					return game.hasPlayer(current => {
						if (current == player) {
							return false;
						}
						return event.getg?.(current).some(card => event.getl?.(player)?.cards2?.includes(card));
					});
				}
				if (player == event.player) {
					return false;
				}
				if (event.giver || event.getParent().name == "gift") {
					return false;
				}
				return event.getl?.(player)?.cards2?.length;
			},
			frequent: true,
			async content(event, trigger, player) {
				const target = _status.currentPhase;
				await player.draw();
				const hs = target.getCards("he");
				if (!hs.length) {
					return;
				}
				const result = hs.length == 1 ? { bool: true, cards: hs } : await target.chooseCard("he", true, "选择一张牌作为“权”").forResult();
				if (result?.bool && result?.cards?.length) {
					const next = player.addToExpansion(result.cards, player, "give");
					next.gaintag.add(event.name);
					await next;
				}
			},
			locked: false,
			onremove(player, skill) {
				const cards = player.getExpansions(skill);
				if (cards.length) {
					player.loseToDiscardpile(cards);
				}
			},
			intro: {
				content: "expansion",
				markcount: "expansion",
			},
			mod: {
				maxHandcard(player, num) {
					return num + player.getExpansions("xinxhjxinquanji").length;
				},
			},
			ai: {
				maixie: true,
				maixie_hp: true,
				notemp: true,
				threaten: 0.8,
				effect: {
					target(card, player, target) {
						if (get.tag(card, "damage") && !target.storage.xinxhjxinzili) {
							if (player.hasSkillTag("jueqing", false, target)) {
								return [1, -2];
							}
							if (!target.hasFriend()) {
								return;
							}
							if (target.hp >= 4) {
								return [0.5, get.tag(card, "damage") * 2];
							}
							if (!target.hasSkill("xinxhjxinpaiyi") && target.hp > 1) {
								return [0.5, get.tag(card, "damage") * 1.5];
							}
							if (target.hp == 3) {
								return [0.5, get.tag(card, "damage") * 1.5];
							}
							if (target.hp == 2) {
								return [1, get.tag(card, "damage") * 0.5];
							}
						}
					},
				},
			},
		},
		xinxhjxinzili: {
			derivation: "xinxhjxinpaiyi",
			audio: 'xinzili',
			trigger: { global: "phaseZhunbeiBegin" },
			forced: true,
			juexingji: true,
			skillAnimation: true,
			animationColor: "thunder",
			filter(event, player) {
				return player.getExpansions("xinxhjxinquanji").length > 2;
			},
			async content(event, trigger, player) {
				player.awakenSkill(event.name);
				await player.recover();
				await player.addSkills("xinxhjxinpaiyi");
			},
			ai: {
				combo: "xinxhjxinquanji",
			},
		},
		xinxhjxinpaiyi: {
			audio: 'xinpaiyi',
			enable: "phaseUse",
			filter(event, player) {
				if (player.getStorage("xinxhjxinpaiyi_used").length > 1) {
					return false;
				}
				return player.getExpansions("xinxhjxinquanji").length > 0;
			},
			chooseButton: {
				check(button) {
					if (typeof button.link == "object") {
						return 1;
					}
					const player = _status.event.player,
						num = player.getExpansions("xinxhjxinquanji").length - 1;
					if (button.link == 1) {
						if (
							game.countPlayer(function (current) {
								return get.damageEffect(current, player, player) > 0;
							}) < num
						) {
							return 0.5;
						}
						return 2;
					}
					if (num < 2) {
						return 0;
					}
					return 1;
				},
				dialog(event, player) {
					let dialog = ui.create.dialog("权计", "hidden");
					let table = document.createElement("div");
					table.classList.add("add-setting");
					table.style.margin = "0";
					table.style.width = "100%";
					table.style.position = "relative";
					let list = ["摸牌", "造成伤害"];
					dialog.add([
						list.map((item, i) => {
							return [i, item];
						}),
						"tdnodes",
					]);
					dialog.add(player.getExpansions("xinxhjxinquanji"));
					return dialog;
				},
				select: 2,
				filter(button, player) {
					if (typeof button.link == "number" && player.getStorage("xinxhjxinpaiyi_used").includes(button.link)) {
						return false;
					}
					if (ui.selected.buttons.length) {
						return typeof ui.selected.buttons[0].link != typeof button.link;
					}
					return true;
				},
				backup(links) {
					if (typeof links[0] == "object") {
						links.reverse();
					}
					let next = get.copy(lib.skill["xinxhjxinpaiyi_backup" + links[0]]);
					next.card = links[1];
					return next;
				},
				prompt(links, player) {
					if (typeof links[0] == "object") {
						links.reverse();
					}
					let num = get.cnNumber(Math.min(5, player.getExpansions("xinxhjxinquanji").length - 1)),
						card = get.translation(links[1]);
					if (links[0] == 0) {
						return "对一名角色使用" + card + "（目标须合法）并摸" + num + "张牌";
					}
					return "对一名角色造成1点伤害并使用" + card;
				},
			},
			ai: {
				order: 1,
				result: { player: 1 },
				combo: "xinxhjxinquanji",
			},
			subSkill: {
				used: {
					charlotte: true,
					onremove: true,
				},
				backup0: {
					audio: "xinxhjxinpaiyi",
					filterCard: () => false,
					selectCard: -1,
					filterTarget(card, player, target) {
						const cardx = lib.skill.xinxhjxinpaiyi_backup?.card;
						return !!cardx && player.canUse(cardx, target);
					},
					delay: false,
					async content(event, trigger, player) {
						const target = event.target;
						player.addTempSkill("xinxhjxinpaiyi_used", "phaseUseEnd");
						player.markAuto("xinxhjxinpaiyi_used", [0]);
						let card = lib.skill.xinxhjxinpaiyi_backup.card;
						/* if (player.hasUseTarget(card)){
							await player.chooseUseTarget(card, true, false);
						}else{
							player.loseToDiscardpile(card);
						} */
						if (player.canUse(card, target)) {
							await player.useCard(card, target);
						} else {
							player.loseToDiscardpile(card);
						}
						await player.draw(Math.min(3, player.getExpansions("xinxhjxinquanji").length)).forResult();
					},
					ai: {
						result: {
							target(player, target) {
								if (target.hasSkill("nogain")) {
									return 0;
								}
								if (player == target && !player.needsToDiscard()) {
									return 3;
								}
								return 1;
							},
						},
					},
				},
				backup1: {
					audio: "xinxhjxinpaiyi",
					filterCard: () => false,
					selectCard: -1,
					filterTarget: true,
					delay: false,
					multitarget: true,
					multiline: true,
					selectTarget() {
						//return [1, Math.max(1, _status.event.player.getExpansions("xinxhjxinquanji").length - 1)];
						return 1;
					},
					async content(event, trigger, player) {
						const targets = event.targets;
						targets.sortBySeat();
						player.addTempSkill("xinxhjxinpaiyi_used", "phaseUseEnd");
						player.markAuto("xinxhjxinpaiyi_used", [1]);
						let card = lib.skill.xinxhjxinpaiyi_backup.card;
						if (player.hasUseTarget(card)) {
							await player.chooseUseTarget(card, true, false);
						} else {
							player.loseToDiscardpile(card);
						}
						for (let i of targets) {
							await i.damage().forResult();
						}
					},
					ai: {
						tag: {
							damage: 1,
						},
						result: {
							target: -1.5,
						},
					},
				},
			},
		},
		xinxhjrechuhai: {
			audio: "chuhai",
			dutySkill: true,
			locked: false,
			group: ["xinxhjrechuhai_add", "xinxhjrechuhai_count", "xinxhjrechuhai_achieve", "xinxhjrechuhai_fail", "xinxhjrechuhai_chuhai"],
			derivation: "xinxhjzhangming",
			subSkill: {
				chuhai: {
					audio: "chuhai",
					inherit: "chuhai",
					logAudio: () => 2,
					prompt: "与一名其他角色进行拼点",
					enable: "phaseUse",
					usable: 1,
					async content(event, trigger, player) {
						const { target } = event;
						await player.draw(2);
						if (!player.canCompare(target)) {
							return;
						}
						const result = await player.chooseToCompare(target).forResult();
						if (result.bool) {
							player.storage.chuhai2 = target;
							player.addTempSkill("chuhai2", "phaseUseEnd");
							if (target.hasCards("h")) {
								player.viewHandcards(target);
								const types = [];
								const cards = [];
								const hs = target.getCards("h");
								for (const i of hs) {
									types.add(get.type2(i, target));
								}
								for (const i of types) {
									const card = get.cardPile(card => get.type2(card, false) === i);
									if (card) {
										cards.push(card);
									}
								}
								if (cards.length) {
									await player.gain({
										cards,
										animate: "gain2",
										log: true,
									});
								}
							}
						}
					},
				},
				add: {
					trigger: { player: "compare" },
					forced: true,
					popup: false,
					filter(event, player) {
						return event.getParent().name === "xinxhjrechuhai_chuhai" && player.countCards("e") < 5;
					},
					async content(event, trigger, player) {
						const num = 5 - player.countCards("e");
						game.log(player, "的拼点牌点数+", num);
						trigger.num1 += num;
					},
				},
				count: {
					trigger: { player: "equipAfter" },
					forced: true,
					charlotte: true,
					silent: true,
					async content(event, trigger, player) {
						player.addMark('xinxhjrechuhai_count', 1, false);
					},
				},
				achieve: {
					audio: "chuhai2.mp3",
					trigger: { player: "equipAfter" },
					forced: true,
					skillAnimation: true,
					animationColor: "wood",
					filter(event, player) {
						return player.countMark('xinxhjrechuhai_count') > 2;
					},
					async content(event, trigger, player) {
						player.awakenSkill("xinxhjrechuhai");
						game.log(player, "成功完成使命");
						if (player.isDamaged()) {
							await player.recover(player.maxHp - player.hp);
						}
						player.changeSkills(["xinxhjzhangming", 'xinxhjchuhai'], ["xinxhjxianghai"]);
					},
				},
				fail: {
					audio: "chuhai3.mp3",
					trigger: { player: "chooseToCompareAfter" },
					forced: true,
					filter(event, player) {
						return event.getParent().name === "xinxhjrechuhai_chuhai" && event.num1 < 7 && !event.result.bool;
					},
					async content(event, trigger, player) {
						player.awakenSkill("xinxhjrechuhai");
						game.log(player, "使命失败");
					},
				},
			},
		},
		xinxhjchuhai: {
			group: ["xinxhjrechuhai_add", "xinxhjrechuhai_chuhai"],
		},
		xinxhjzhangming: {
			audio: 'zhangming',
			trigger: { player: "useCard" },
			forced: true,
			filter(event, player) {
				return get.color(event.card) === "black";
			},
			async content(event, trigger, player) {
				trigger.directHit.addArray(game.filterPlayer(current => current !== player));
			},
			group: "xinxhjzhangming_damage",
			subSkill: {
				damage: {
					audio: "xinxhjzhangming",
					trigger: { source: "damageBegin2" },
					forced: true,
					usable: 1,
					filter(event, player) {
						return player !== event.player;
					},
					logTarget: "player",
					async content(event, trigger, player) {
						let list = [];
						let cards = [];
						let target = trigger.player;
						let hs = target.getCards("h");
						let card;
						if (hs.length > 0) {
							card = hs.randomGet();
							list.push(get.type2(card, target));
							player.showCards(card, `${get.translation(player)}对${get.translation(target)}发动了【彰名】`);
						}
						target.discard(card);
						for (const pileCard of ui.cardPile.childNodes) {
							let type = get.type2(pileCard, false);
							if (!list.includes(type)) {
								list.push(type);
								cards.push(pileCard);
							}
						}
						player.gain(cards, "gain2").gaintag.add("xinxhjzhangming");
						player.addSkill("xinxhjzhangming_keep");
					},
				},
				keep: {
					charlotte: true,
					onremove(player) {
						player.removeGaintag("xinxhjzhangming");
					},
					mod: {
						ignoredHandcard(card, player) {
							if (card.hasGaintag("xinxhjzhangming")) {
								return true;
							}
						},
						cardDiscardable(card, player, name) {
							if (name === "phaseDiscard" && card.hasGaintag("xinxhjzhangming")) {
								return false;
							}
						},
					},
				},
			},
		},
		xinxhjxianghai: {
			audio: 'xianghai',
			global: "xinxhjxianghai_g",
			mod: {
				cardname(card) {
					if (get.type(card, null, false) === "equip") {
						return "jiu";
					}
				},
				maxHandcard(player, num) {
					return num + 1;
				},
				targetInRange(card, player, target, now) {
					return true;
				},
			},
			ai: {
				threaten: 2,
			},
		},
		xinxhjxianghai_g: {
			mod: {
				maxHandcard(player, num) {
					return num - game.countPlayer(current => current !== player && current.hasSkill("xinxhjxianghai"));
				},
			},
		},
		//SP赵云
		xinxhjollongdan: {
			inherit: "ollongdan",
			audio: ['longdan_sha_sp_zhaoyun1.mp3', 'longdan_sha_sp_zhaoyun2.mp3'],
		},
		xinxhjchongzhen: {
			audio: 'chongzhen',
			trigger: { player: ["useCard", "respond"] },
			filter(event, player) {
				if (event.card.name == "sha" || event.card.name == "shan") {
					let target = lib.skill.chongzhen.logTarget(event, player);
					return target && target.countGainableCards(player, "he") > 0;
				}
				/* if (!event.skill || event.skill.indexOf("fanghun") + event.skill.indexOf("longdan") == -2) {
					return false;
				} */
				return event.card.name == "tao" || event.card.name == "jiu";
			},
			frequent: true,
			prompt2(event, player) {
				if (event.card.name == "sha" || event.card.name == "shan") {
					let target = lib.skill.chongzhen.logTarget(event, player);
					return "获得" + get.translation(target) + "的一张牌";
				}
				return `摸两张牌`;
			},
			async content(event, trigger, player) {
				let num = trigger.card.isCard ? 1 : 2;
				if (["sha", "shan"].includes(get.name(trigger.card))) {
					let target = lib.skill.chongzhen.logTarget(trigger, player);
					await player.gainPlayerCard([1, num], target, "he");
				} else {
					await player.draw(num);
					player.addSkill("xinxhjchongzhen_sha");
					//player.addMark('xinxhjchongzhen_sha', num, false);
				}
			},
			subSkill: {
				sha: {
					markimage: "image/card/handcard.png",
					charlotte: true,
					onremove: true,
					mod: {
						maxHandcard(player, num) {
							return num + player.countMark("xinxhjchongzhen_sha");
						},
					},
					intro: {
						content: "手牌上限+#",
					},
				}

			},
			ai: {
				combo: "ollongdan",
				mingzhi: false,
				effect: {
					target(card, player, target, current) {
						if (get.tag(card, "respondShan") || get.tag(card, "respondSha")) {
							if (get.attitude(target, player) <= 0) {
								if (current > 0) {
									return;
								}
								if (target.countCards("h") == 0) {
									return 1.6;
								}
								if (target.countCards("h") == 1) {
									return 1.2;
								}
								if (target.countCards("h") == 2) {
									return [0.8, 0.2, 0, -0.2];
								}
								return [0.4, 0.7, 0, -0.7];
							}
						}
					},
				},
			},
		},
		//势孙綝
		xinxhjpotnigu: {
			audio: 'potnigu',
			enable: "phaseUse",
			usable: 1,
			filter(event, player) {
				return player.hasDiscardableCards(player, "he");
			},
			complexCard: true,
			filterCard(card, player) {
				if (ui.selected.cards?.some(cardx => get.suit(cardx) == get.suit(card))) {
					return false;
				}
				return lib.filter.cardDiscardable(card, player);
			},
			position: "he",
			check(card) {
				return 6 - get.value(card);
			},
			selectCard: [1, Infinity],
			async content(event, trigger, player) {
				const targets = game.filterPlayer(target => player.inRange(target));
				player.line(targets);
				const resultMap = await game.chooseAnyOL(targets, get.info(event.name).chooseToGive, [player]).forResult();
				let count = 0;
				for (const target of targets.sortBySeat()) {
					const result = resultMap.get(target);
					if (result?.bool) {
						await target.give(result.cards, player);
					} else {
						count++;
					}
				}
				if (count > 0) {
					player.addMark(event.name + "_damage", count, false);
					player.addTempSkill(event.name + "_damage");
				}
			},
			/**
			 *
			 * @param {Player} player
			 * @param {Player} source
			 * @param {string} eventId
			 * @returns {GameEvent}
			 */
			chooseToGive(player, source, eventId) {
				const next = player.chooseCard({
					prompt: `逆固：是否交给${get.translation(source)}一张牌`,
					position: "he",
					ai(card) {
						const { sourcex, player } = get.event();
						return get.attitude(player, sourcex) > 0 ? sourcex.getUseValue(card) : 6 - get.value(card);
					},
				});
				next.set("sourcex", source);
				next.set("id", eventId);
				next.set("_global_waiting", true);
				return next;
			},
			subSkill: {
				damage: {
					audio: "potnigu",
					onremove: true,
					charlotte: true,
					forced: true,
					trigger: {
						source: "damageBegin1",
					},
					filter(event, player) {
						return player.hasMark("xinxhjpotnigu_damage");
					},
					logTarget: "player",
					async content(event, trigger, player) {
						player.removeMark(event.name, 1, false);
						trigger.num++;
						if (!player.hasMark(event.name)) {
							player.removeSkill(event.name);
						}
					},
					intro: {
						content: "本回合下#次伤害+1",
					},
				},
			},
			ai: {
				order: 7,
				result: {
					player: 1,
				},
			},
		},
		xinxhjpotlulian: {
			audio: 'potlulian',
			trigger: {
				player: "useCardAfter",
			},
			forced: true,
			filter(event, player) {
				const type = get.type2(event.card);
				return (
					player.hasHistory("lose", evt => (evt.relatedEvent || evt.getParent()) == event && evt.hs?.length) &&
					!player.hasCards("h", card => get.type2(card) == type) &&
					event.targets?.some(target => {
						return target.getHp() <= player.getHp() || target.countCards("e") <= player.countCards("e");
					})
				);
			},
			async content(event, trigger, player) {
				const { targets } = trigger;
				let bool1 = false,
					bool2 = false;
				for (const target of targets) {
					if (!bool1 && target.getHp() <= player.getHp()) {
						bool1 = true;
					}
					if (!bool2 && target.countCards("e") <= player.countCards("e")) {
						bool2 = true;
					}
				}
				if (bool1) {
					await game.doAsyncInOrder(targets, async target => target.link(true));
				}
				if (bool2) {
					await player.draw();
				}
				if (bool1 && bool2) {
					const selectableTargets = game.filterPlayer(target => !target.isMinHp());
					if (selectableTargets.length) {
						/* let result;
						if (selectableTargets.length == 1) {
							result = { targets: selectableTargets };
						} else { */
						let result = await player
							.chooseTarget(
								get.prompt('xinxhjpotlulian'), `<div class="text center">对一名体力值不为最小的角色造成1点火焰伤害</div>`,
								{
									//prompt2: "对一名体力值不为最小的角色造成1点火焰伤害",
									filterTarget(card, player, target) {
										return get.event().targets.includes(target);
									},
									ai(target) {
										return get.damageEffect(target, get.player(), get.player(), "fire");
									},
								})
							.set("targets", selectableTargets)
							.forResult();
						//}
						if (result?.targets?.length) {
							const {
								targets: [target],
							} = result;
							player.line(target, "fire");
							await target.damage({ num: 1, nature: "fire" });
						}
					}
				}
			},
		},
		//郭照
		xinxhjpianchong: {
			audio: 'pianchong',
			trigger: { player: "phaseDrawBegin1" },
			filter(event, player) {
				return !event.numFixed;
			},
			check(event, player) {
				return player.getStorage("xinxhjpianchong_effect").length < 2 || event.num <= 2;
			},
			async content(event, trigger, player) {
				trigger.changeToZero();
				const cards = [];
				const card1 = get.cardPile2(card => get.color(card, false) == "red");
				if (card1) {
					cards.push(card1);
				}
				const card2 = get.cardPile2(card => get.color(card, false) == "black");
				if (card2) {
					cards.push(card2);
				}
				if (cards.length) {
					await player.gain(cards, "gain2");
				}
				const effect = event.name + "_effect";
				const { control } = await player
					.chooseControl("red", "black")
					.set("prompt", "偏宠：请选择一种颜色。直至你的下回合开始时，失去该颜色的一张牌后，摸一张牌。")
					.set("ai", () => {
						const { player, effect, controls } = get.event();
						if (!effect.length) {
							let red = 0,
								black = 0;
							const cards = player.getCards("he");
							for (const i of cards) {
								let add = 1;
								const color = get.color(i, player);
								if (get.position(i) == "e") {
									add = 0.5;
								} else if (get.name(i, player) != "sha" && player.hasValueTarget(i)) {
									add = 1.5;
								}
								if (color == "red") {
									red += add;
								} else {
									black += add;
								}
							}
							if (black > red) {
								return "black";
							}
							return "red";
						} else if (effect.length == 1) {
							return controls.remove(effect[0])[0];
						} else {
							return controls.randomGet();
						}
					})
					.set("effect", player.getStorage(effect))
					.forResult();
				if (!["red", "black"].includes(control)) {
					return;
				}
				player.markAuto(effect, control);
				player.addTempSkill(effect, { player: "phaseBeginStart" });
				player.addTip(effect, "偏宠 " + get.translation(control));
				player.popup(control, control == "red" ? "fire" : "thunder");
				game.log(player, "声明了", "#y" + get.translation(control));
			},
			subSkill: {
				effect: {
					audio: "xinxhjpianchong",
					trigger: {
						player: "loseAfter",
						global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
					},
					forced: true,
					charlotte: true,
					onremove(player, skill) {
						delete player.storage[skill];
						player.removeTip(skill);
					},
					filter(event, player) {
						const evt = event.getl(player);
						return evt?.cards2?.some(card => player.getStorage("xinxhjpianchong_effect").includes(get.color(card, player)));
					},
					async content(event, trigger, player) {
						/* let cardsx = trigger
							.getl(player)
							.cards2.filter(card => player.getStorage(event.name).includes(get.color(card, player)))
							.slice(0);
						let cards = [];
						while (cardsx.length) {
							let precard = cardsx.shift();
							const card = get.cardPile2(card => !cards.includes(card) && get.color(card, false) != get.color(precard, false));
							if (card) {
								cards.push(card);
							} else {
								break;
							}
						}
						if (cards.length) {
							await player.gain(cards, "gain2", false);
						} */
						let num = trigger.getl?.(player).cards.filter(card => player.getStorage(event.name).includes(get.color(card, player))).length;
						await player.draw(num);
						player
							.when({ player: "phaseBegin" }, false)
							.assign({
								firstDo: true,
							})
							.step(async (event, trigger, player) => {
								player.removeTip("xinxhjpianchong_effect");
							})
							.finish();
					},
					mark: true,
					intro: { content: "失去一张$牌后，摸一张牌" },
				},
			},
			ai: { threaten: 4.8 },
		},
		xinxhjzunwei: {
			audio: 'zunwei',
			enable: "phaseUse",
			usable: 1,
			filter(event, player) {
				let storage = player.getStorage("xinxhjzunwei");
				return (
					storage.length < 4 &&
					game.hasPlayer(current => {
						return (current.maxHp > player.maxHp && !storage.includes(3)) || (player.isDamaged() && current.getHp() > player.getHp() && !storage.includes(0)) || (current.countCards("h") > player.countCards("h") && !storage.includes(1)) || (current.countCards("e") > player.countCards("e") && !storage.includes(2));
					})
				);
			},
			chooseButton: {
				dialog(event, player) {
					var list = ["选择体力值大于你的一名角色", "选择手牌数大于你的一名角色", "选择装备数大于你的一名角色", "选择体力上限大于你的一名角色"];
					var choiceList = ui.create.dialog("尊位：请选择一项", "forcebutton", "hidden");
					choiceList.add([
						list.map((item, i) => {
							if (player.getStorage("xinxhjzunwei").includes(i)) {
								item = `<span style="text-decoration: line-through;">${item}</span>`;
							}
							return [i, item];
						}),
						"textbutton",
					]);
					return choiceList;
				},
				filter(button) {
					const player = get.player();
					if (player.getStorage("xinxhjzunwei").includes(button.link)) {
						return false;
					}
					if (button.link == 0) {
						if (!player.isDamaged()) {
							return false;
						}
						return game.hasPlayer(current => {
							return current.getHp() > player.getHp();
						});
					}
					if (button.link == 1) {
						return game.hasPlayer(current => {
							return current.countCards("h") > player.countCards("h");
						});
					}
					if (button.link == 2) {
						return game.hasPlayer(current => {
							return current.countCards("e") > player.countCards("e");
						});
					}
					if (button.link == 3) {
						return game.hasPlayer(current => {
							return current.maxHp > player.maxHp;
						});
					}
				},
				backup(links) {
					var next = get.copy(lib.skill.xinxhjzunwei.backups[links[0]]);
					next.audio = "xinxhjzunwei";
					next.filterCard = function () {
						return false;
					};
					next.selectCard = -1;
					return next;
				},
				check(button) {
					var player = _status.event.player;
					switch (button.link) {
						case 0: {
							var target = game.findPlayer(function (current) {
								return current.isMaxHp();
							});
							return (Math.min(target.hp, player.maxHp) - player.hp) * 2;
						}
						case 1: {
							var target = game.findPlayer(function (current) {
								return current.isMaxHandcard();
							});
							return Math.min(5, target.countCards("h") - player.countCards("h")) * 0.8;
						}
						case 2: {
							var target = game.findPlayer(function (current) {
								return current.isMaxEquip();
							});
							return (target.countCards("e") - player.countCards("e")) * 1.4;
						}
						case 3: {
							var target = game.findPlayer(function (current) {
								return current.isMaxHp();
							});
							return (Math.min(target.maxHp, player.maxHp) - player.maxHp) * 2;
						}
					}
				},
				prompt(links) {
					return ["选择一名体力值大于你的其他角色，将体力值回复至与其相同", "选择一名手牌数大于你的其他角色，将手牌数摸至与其相同", "选择一名装备区内牌数大于你的其他角色，依次使用牌堆中的装备牌，直到装备数与其相同", "选择体力上限大于你的一名角色，将体力上限增加至与其相同"][links[0]];
				},
			},
			backups: [
				{
					filterTarget(card, player, target) {
						if (player.isHealthy()) {
							return false;
						}
						return target.hp > player.hp;
					},
					content() {
						player.recover(target.hp - player.hp);
						if (!player.storage.xinxhjzunwei) {
							player.storage.xinxhjzunwei = [];
						}
						player.storage.xinxhjzunwei.add(0);
					},
					ai: {
						order: 10,
						result: {
							player(player, target) {
								return Math.min(target.hp, player.maxHp) - player.hp;
							},
						},
					},
				},
				{
					filterTarget(card, player, target) {
						return target.countCards("h") > player.countCards("h");
					},
					content() {
						player.draw(Math.min(5, target.countCards("h") - player.countCards("h")));
						if (!player.storage.xinxhjzunwei) {
							player.storage.xinxhjzunwei = [];
						}
						player.storage.xinxhjzunwei.add(1);
					},
					ai: {
						order: 10,
						result: {
							player(player, target) {
								return Math.min(5, target.countCards("h") - player.countCards("h"));
							},
						},
					},
				},
				{
					filterTarget(card, player, target) {
						return target.countCards("e") > player.countCards("e");
					},
					content() {
						"step 0";
						if (!player.storage.xinxhjzunwei) {
							player.storage.xinxhjzunwei = [];
						}
						player.storage.xinxhjzunwei.add(2);
						event.num = 1;
						"step 1";
						var type = "equip" + num;
						if (!player.hasEmptySlot(type)) {
							return;
						}
						var card = get.cardPile2(function (card) {
							return get.subtype(card, false) == type && player.canUse(card, player);
						});
						if (card) {
							player.chooseUseTarget(card, true).nopopup = true;
						}
						"step 2";
						event.num++;
						if (event.num <= 5 && target.isIn() && player.countCards("e") < target.countCards("e")) {
							event.goto(1);
						}
					},
					ai: {
						order: 10,
						result: {
							player(player, target) {
								return target.countCards("e") - player.countCards("e");
							},
						},
					},
				},
				{
					filterTarget(card, player, target) {
						return target.maxHp > player.maxHp;
					},
					content() {
						player.gainMaxHp(target.maxHp - player.maxHp);
						if (!player.storage.xinxhjzunwei) {
							player.storage.xinxhjzunwei = [];
						}
						player.storage.xinxhjzunwei.add(0);
					},
					ai: {
						order: 10,
						result: {
							player(player, target) {
								return Math.min(target.maxHp, player.maxHp) - player.maxHp;
							},
						},
					},
				},
			],
			ai: {
				order: 10,
				result: {
					player: 1,
				},
			},
		},
		//张翼
		xinxhjdcmurui: {
			//direct打赢复活赛力
			audio: 'dcmurui',
			enable: "phaseUse",
			trigger: {
				global: ["roundStart", "roundEnd"],
				player: ["phaseBegin", "damageEnd", 'phaseEnd']
			},
			filter(event, player, name) {
				if (player.getStorage("xinxhjdcmurui_filter").includes(name)) {
					return false;
				}
				if (player.getStorage("xinxhjdcmurui_filter").length < 3) {
					return ["phaseBegin", "roundStart", "roundEnd"].includes(name);
				}
				if (event.name == "chooseToUse") {
					return !player.hasSkill('xinxhjdcmurui_used');
				}
				return ["damageEnd", 'phaseEnd'].includes(name);
			},
			direct: true,
			clearTime: true,
			async content(event, trigger, player) {
				await player.draw();
				let name = event.triggername;
				if (event.getParent(2).name == 'chooseToUse') {
					player.addTempSkill('xinxhjdcmurui_used');
				}
				if (player.getStorage("xinxhjdcmurui_filter").length < 3) {
					player
						.when({ player: ["useCardAfter", "xinxhjdcmurui"] }, false)
						.filter((evt, player, namex) => {
							return namex === "xinxhjdcmurui" || (player.getStorage("xinxhjdcmurui").includes(evt.card) && ["sourceDamage", "damage"].some(type => game.hasPlayer2(current => current.hasHistory(type, evtx => evt.card === evtx.card))));
						})
						.assign({ firstDo: true })
						.step(async (event, trigger, player) => {
							if (event.triggername === "xinxhjdcmurui") {
								return;
							}
							await player.draw(2);
							player.markAuto("xinxhjdcmurui_filter", name);
							player.markSkill("xinxhjdcaoren");
						})
						.finish();
					const result = await player
						.chooseToUse(`使用一张牌，若造成伤害则不能再于此时用牌`)
						.set("oncard", () => {
							const event = get.event(),
								{ card, player } = event;
							player.markAuto("xinxhjdcmurui", [card]);
						})
						.set("addCount", false)
						.set("logSkill", event.name)
						.forResult();
					await event.trigger("xinxhjdcmurui");
				} else {
					const result = await player
						.chooseToUse(`使用一张牌`)
						.set("addCount", false)
						.set("logSkill", event.name)
						.forResult();
				}
			},
			subSkill: {
				used: {
					charlotte: true,
					onremove: true,
				}
			}
		},
		xinxhjdcaoren: {
			audio: 'dcaoren',
			intro: {
				markcount: (_, player) => player.getStorage("xinxhjdcmurui_filter").length - player.countMark("xinxhjdcaoren_used"),
				content: (_, player) => "当前剩余发动次数：" + (player.getStorage("xinxhjdcmurui_filter").length - player.countMark("xinxhjdcaoren_used")),
			},
			trigger: {
				player: "useCardAfter",
			},
			filter: (event, player) => player.countMark("xinxhjdcaoren_used") < player.getStorage("xinxhjdcmurui_filter").length && ['basic', 'trick'].includes(get.type(event.card)) && event.cards.filterInD().length,
			prompt2(event, player) {
				return `将${get.translation(event.cards)}收回手牌`;
			},
			async content(event, trigger, player) {
				await player.gain(trigger.cards.filterInD(), "gain2");
				player.addMark("xinxhjdcaoren_used", 1, false);
				player.addTempSkill("xinxhjdcaoren_used", "roundStart");
			},
			ai: {
				combo: "xinxhjdcmurui",
			},
			subSkill: {
				used: {
					charlotte: true,
					onremove: true,
				},
			},
		},
		//势小乔
		xinxhjpotheyun: {
			audio: 'potheyun',
			enable: "phaseUse",
			usable: 2,
			filter(event, player) {
				const skills = player.getSkills(null, false, false).filter(skill => {
					const info = get.info(skill);
					const dizhuSkill = ["飞扬", "跋扈", "恃强", "殷富"];
					const t = lib.translate[skill];
					if (dizhuSkill.includes(t)) {
						return true;
					}
					return info && !info.charlotte;
				});
				return skills.length && game.hasPlayer(current => get.info("xinxhjpotheyun").filterTarget(null, player, current));
			},
			filterTarget(card, player, target) {
				const skills = player.getSkills(null, false, false).filter(skill => {
					const info = get.info(skill);
					const dizhuSkill = ["飞扬", "跋扈", "恃强", "殷富"];
					const t = lib.translate[skill];
					if (dizhuSkill.includes(t)) {
						return true;
					}
					return info && !info.charlotte;
				});
				return target.getSkills(null, false, false).containsSome(...skills);
			},
			async content(event, trigger, player) {
				const target = event.target;
				const skills = player.getSkills(null, false, false).filter(skill => {
					const info = get.info(skill);
					const dizhuSkill = ["飞扬", "跋扈", "恃强", "殷富"];
					const t = lib.translate[skill];
					if (dizhuSkill.includes(t)) {
						return true;
					}
					return info && !info.charlotte;
				});
				const list = [];
				for (const skill of skills) {
					list.push([skill, `<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">【` + get.translation(skill) + "】</div><div>" + lib.translate[skill + "_info"] + "</div></div>"]);
				}
				const result =
					skills.length > 1
						? await player
							.chooseButton({
								createDialog: ["合韵：请失去一个技能", [list, "textbutton"]],
								forced: true,
								ai(button) {
									const player = get.player();
									if (player.additionalSkills?.xinxhjpotyinhui?.includes(button.link)) return 10 + Math.random();
									if (get.info(button.link).ai?.neg) return 100 + Math.random();
									return 1 + Math.random();
								},
							})
							.forResult()
						: { bool: true, links: skills };
				if (result?.bool && result.links?.length) {
					const skills = result.links;
					await player.removeSkills(skills);
					await target.chooseDrawRecover(2, true);
				}
			},
			ai: {
				order: 1,
				result: {
					player(player, target) {
						const skills = player.getSkills(null, false, false).filter(skill => {
							const info = get.info(skill);
							const dizhuSkill = ["飞扬", "跋扈", "恃强", "殷富"];
							const t = lib.translate[skill];
							if (dizhuSkill.includes(t)) return true;
							return info && !info.charlotte;
						});
						return skills.some(skill => {
							if (player.additionalSkills?.xinxhjpotyinhui?.includes(skill)) return true;
							return get.info(skill).ai?.neg;
						})
							? 1
							: -1;
					},
					target: 1,
				},
			},
		},
		xinxhjpotyinhui: {
			audio: 'potyinhui',
			keepSkill: true,
			logAudio: index => (typeof index == "number" ? `potyinhui${index}.mp3` : 2),
			trigger: { global: "roundStart" },
			filter(event, player) {
				return game.hasPlayer(target => {
					if (target === player) return false;
					return (
						target.getSkills(null, false, false).filter(skill => {
							if (player.hasSkill(skill)) return false;
							const info = get.info(skill);
							const dizhuSkill = ["飞扬", "跋扈", "恃强", "殷富"];
							const t = lib.translate[skill];
							if (dizhuSkill.includes(t)) {
								return true;
							}
							return info && !info.charlotte;
						}).length > 0
					);
				});
			},
			//参考朱佩兰
			refreshSkill(player, skills) {
				if (typeof skills === "string") skills = [skills];
				Object.keys(player.storage)
					.filter(i => skills.some(skill => i.startsWith(skill)))
					.forEach(storage => delete player.storage[storage]);
				const suffixs = ["used", "round", "block", "blocker"];
				for (const skill of skills) {
					const info = get.info(skill);
					if (info.usable !== undefined) {
						if (typeof player.getStat("triggerSkill")[skill] == "number" && player.getStat("triggerSkill")[skill] >= 1) {
							delete player.getStat("triggerSkill")[skill];
						}
						if (typeof player.getStat("skill")[skill] == "number" && player.getStat("skill")[skill] >= 1) {
							delete player.getStat("skill")[skill];
						}
					}
					if (info.round && player.storage[skill + "_roundcount"]) {
						delete player.storage[skill + "_roundcount"];
					}
					if (player.storage[`temp_ban_${skill}`]) {
						delete player.storage[`temp_ban_${skill}`];
					}
					if (player.awakenedSkills.includes(skill)) {
						player.restoreSkill(skill);
					}
					for (const suffix of suffixs) {
						if (player.hasSkill(skill + "_" + suffix)) {
							player.removeSkill(skill + "_" + suffix);
						}
					}
				}
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget({
						prompt: get.prompt2(event.skill),
						filterTarget(card, player, target) {
							if (target === player) return false;
							return (
								target.getSkills(null, false, false).filter(skill => {
									if (player.hasSkill(skill)) return false;
									const info = get.info(skill);
									const dizhuSkill = ["飞扬", "跋扈", "恃强", "殷富"];
									const t = lib.translate[skill];
									if (dizhuSkill.includes(t)) {
										return true;
									}
									return info && !info.charlotte;
								}).length > 0
							);
						},
						ai(target) {
							const { player, filterTarget } = get.event();
							const targets = game.filterPlayer(target => filterTarget(null, player, target));
							return Math.max(
								...targets.map(target => {
									const skills = target.getSkills(null, false, false).filter(skill => {
										if (player.hasSkill(skill)) return false;
										const info = get.info(skill);
										const dizhuSkill = ["飞扬", "跋扈", "恃强", "殷富"];
										const t = lib.translate[skill];
										if (dizhuSkill.includes(t)) {
											return true;
										}
										return info && !info.charlotte;
									});
									return Math.max(...skills.map(skill => get.skillRank(skill)));
								})
							);
						},
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				if (player.additionalSkills?.['xinxhjpotyinhui']?.length) {
					get.info("xinxhjpotyinhui").refreshSkill(player, player.additionalSkills['xinxhjpotyinhui']);
					await player.removeAdditionalSkills('xinxhjpotyinhui');
				}
				const skills = target
					.getSkills(null, false, false)
					.removeArray(player.getSkills(null, false, false))
					.filter(skill => {
						const info = get.info(skill);
						const dizhuSkill = ["飞扬", "跋扈", "恃强", "殷富"];
						const t = lib.translate[skill];
						if (dizhuSkill.includes(t)) {
							return true;
						}
						return info && !info.charlotte;
					});
				if (skills.length) {
					const list = [];
					for (const skill of skills) {
						list.push([skill, `<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">【` + get.translation(skill) + "】</div><div>" + lib.translate[skill + "_info"] + "</div></div>"]);
					}
					const result =
						skills.length > 1
							? await player
								.chooseButton({
									createDialog: ["音洄：请获得至多两个技能", [list, "textbutton"]],
									selectButton: [1, 2],
									forced: true,
									ai(button) {
										const info = get.info(button.link);
										if (!info || (info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg))) {
											return 0;
										}
										return 1 + Math.random();
									},
								})
								.forResult()
							: { bool: true, links: skills };
					if (result?.bool && result.links?.length) {
						const skills = result.links;
						player.logSkill('potyinhui', null, null, null, [get.rand(3, 12)]);
						for (let skill of skills) {
							get.info("xinxhjpotyinhui").refreshSkill(player, skill);
							await player.addAdditionalSkills('xinxhjpotyinhui', skill, true);
						}

					}
				}
			},
		},
		// 族陆郁生
		xinxhjclanshixi: {
			init(player, skill) {
				player.addSkill(skill + "_mark");
			},
			onremove(player, skill) {
				player.removeSkill(skill + "_mark");
			},
			onChooseToUse(event) {
				if (!game.online && !event.xinxhjclanshixi) {
					const player = event.player;
					const storage = player.getStorage("xinxhjclanshixi", {});
					const list = Object.entries(storage).filter(([suit, name]) => {
						if (!player.hasCards("he", card => get.suit(card, player) === suit)) {
							return false;
						}
						const card = get.autoViewAs({ name, isCard: true }, "unsure");
						if (!lib.skill.xinxhjclanshixi.filterx(card) || !event.filterCard(card, player, event)) {
							return false;
						}
						return true;
					});
					event.set("xinxhjclanshixi", list);
				}
			},
			hiddenCard(player, name) {
				const storage = player.getStorage("xinxhjclanshixi", {});
				for (const [suit, cardName] of Object.entries(storage)) {
					if (cardName == name && player.hasCards("he", card => get.suit(card, player) === suit)) {
						return true;
					}
				}
				return false;
			},
			audio: 'clanshixi',
			enable: "chooseToUse",
			filter(event, player) {
				return event.xinxhjclanshixi?.length > 0;
			},
			filterx(card) {
				if (get.type(card, null, false) !== "trick") {
					return false;
				}
				const info = get.info(card, false);
				if (!info || info.notarget) {
					return false;
				}
				return info.toself || info.singleCard || !info.selectTarget || info.selectTarget == 1;
			},
			chooseButton: {
				dialog(event, player) {
					const list = get.addNewRowList(player.getCards("he"), "suit", player);
					const storage = player.getStorage("xinxhjclanshixi", {});
					const str = Object.entries(storage)
						.map(([suit, name]) => {
							return `${get.translation(suit)}：${get.translation(name)}`;
						})
						.join("；");
					const dialog = ui.create.dialog();
					dialog.add([
						[[`###拾昔###<div class="text center">将一种花色的所有牌置入弃牌堆视为使用对应花色记录的普通锦囊牌<br>当前花色及对应的牌：${str}</div>`], "addNewRow"],
						[
							dialog => {
								dialog.classList.add("fullheight");
								dialog.forcebutton = false;
								dialog._scrollset = false;
							},
							"handle",
						],
						list.map(item => [Array.isArray(item) ? item : [item], "addNewRow"]),
					]);
					dialog.direct = true;
					return dialog;
				},
				filter(button, player) {
					if (!button.links.length) {
						return false;
					}
					const evt = get.event().getParent();
					return evt.xinxhjclanshixi.some(([suit, name]) => suit === button.link);
				},
				check(button) {
					const player = get.player();
					const evt = get.event().getParent();
					const { xinxhjclanshixi } = evt;
					const name = xinxhjclanshixi.find(([suit, name]) => suit === button.link)[1];
					if (button.links.length >= 3) {
						return 0;
					}
					if (evt.type != "phase") {
						return 1;
					}
					return get.player().getUseValue({ name: name });
				},
				backup(links, player) {
					return {
						audio: "xinxhjclanshixi",
						suit: links[0],
						filterCard: { suit: links[0] },
						selectCard: -1,
						position: "he",
						popname: true,
						viewAs: {
							name: player.storage.xinxhjclanshixi[links[0]],
							cards: [],
							isCard: true,
						},
						ignoreMod: true,
						log: false,
						async precontent(event, trigger, player) {
							player.logSkill("xinxhjclanshixi");
							const cards = event.result.cards;
							await player.loseToDiscardpile(cards);
							const viewAs = new lib.element.VCard({ name: event.result.card.name, isCard: true });
							event.result.card = viewAs;
							event.result.cards = [];
						},
					};
				},
				prompt(links, player) {
					const suit = links[0];
					const cards = player.getCards("he", { suit });
					const card = { name: player.storage.xinxhjclanshixi[suit] };
					return `###拾昔###将${get.translation(cards)}置入弃牌堆，视为使用【${get.translation(card)}】`;
				},
			},
			mark: true,
			intro: {
				markcount(storage = {}) {
					if (!storage) {
						return 0;
					}
					return Object.keys(storage).length;
				},
				mark(dialog, storage = {}) {
					if (!storage || Object.keys(storage).length === 0) {
						return "当前暂无记录";
					}
					let str = "已记录花色和牌名：<br>";
					for (const suit of lib.suit.slice()) {
						const name = storage[suit];
						if (name) {
							str += get.translation(suit) + "：" + get.poptip(name) + "<br>";
						}
					}
					return str;
				},
			},
			ai: {
				order(item, player) {
					const storage = player.getStorage("xinxhjclanshixi", {});
					const list = Object.entries(storage)
						.filter(([suit, name]) => player.hasCards("he", card => get.suit(card, player) === suit))
						.map(([suit, name]) => {
							return { name };
						})
						.filter(card => player.getUseValue(card, true, true) > 0);
					if (!list.length) {
						return 0;
					}
					list.sort((a, b) => (player.getUseValue(b, true, true) || 0) - (player.getUseValue(a, true, true) || 0));
					return get.order(list[0], player) * 0.99;
				},
				result: {
					player(player) {
						if (_status.event.dying) {
							return get.attitude(player, _status.event.dying);
						}
						return 1;
					},
				},
			},
			subSkill: {
				mark: {
					init(player, skill) {
						const history = player.getAllHistory("useCard", evt => get.suit(evt.card) !== "none" && lib.skill.xinxhjclanshixi.filterx(evt.card));
						if (history.length) {
							player.storage.xinxhjclanshixi ??= {};
							const storage = player.storage.xinxhjclanshixi;
							for (const evt of history) {
								if (Object.keys(storage).length == lib.suits.length) {
									break;
								}
								const card = evt.card;
								const suit = get.suit(card);
								const name = get.name(card);
								if (!(suit in storage)) {
									player.storage.xinxhjclanshixi[suit] = name;
								}
							}
							player.markSkill("xinxhjclanshixi");
						}
					},
					onremove(player, skill) {
						player.setStorage("xinxhjclanshixi", null, true);
					},
					audio: "xinxhjclanshixi",
					trigger: { player: "useCard1" },
					filter(event, player) {
						const card = event.card;
						if (!lib.skill.xinxhjclanshixi.filterx(card)) {
							return false;
						}
						const suit = get.suit(card);
						if (suit === "none") {
							return false;
						}
						const storage = player.getStorage("xinxhjclanshixi", {});
						return !(suit in storage);
					},
					forced: true,
					popup: false,
					firstDo: true,
					async content(event, trigger, player) {
						const suit = get.suit(trigger.card);
						const name = trigger.card.name;
						player.storage.xinxhjclanshixi ??= {};
						player.storage.xinxhjclanshixi[suit] = name;
						player.markSkill("xinxhjclanshixi");
						game.log(player, "记录了", "#y" + get.translation(name), "（" + get.translation(suit) + "）");
					},
				},
			},
		},
		xinxhjclanjianbai: {
			audio: 'clanjianbai',
			init(player, skill) {
				player.addSkill(skill + "_mark");
			},
			onremove(player, skill) {
				player.removeSkill(skill + "_mark");
			},
			intro: {
				content: "已使用过的类别：$",
				onunmark: true,
			},
			trigger: { player: "useCardAfter" },
			forced: true,
			filter(event, player) {
				const type = get.type2(event.card);
				if (player.getHistory("useCard", evt => get.type2(evt.card) == type).indexOf(event) != 0) {
					return false;
				}
				return player.hasCards("he");
			},
			async content(event, trigger, player) {
				player.addTempSkill("xinxhjclanjianbai_effect");
				const hs = player.getCards("he");
				const suits = [...new Set(hs.map(card => get.suit(card)))];
				if (suits.length === 0) {
					return;
				}
				const result =
					suits.length === 1
						? { control: suits[0] }
						: await player
							.chooseControl(lib.suits.slice().filter(suit => suits.includes(suit)))
							.set("prompt", "坚白：请选择要保留的花色")
							.set("ai", () => {
								const { player, suits } = get.event();
								let max = -1;
								let best = suits[0];
								for (const suit of suits) {
									const cards = player.getCards("he", card => get.suit(card) === suit);
									let value = cards.reduce((sum, card) => sum + get.value(card), 0);
									if (value > max) {
										max = value;
										best = suit;
									}
								}
								return best;
							})
							.set("suits", suits)
							.forResult();
				const keepSuit = result?.control;
				if (!keepSuit) {
					return;
				}
				player.popup(keepSuit);
				game.log(player, "选择了", "#g" + get.translation(keepSuit));
				const keepCards = player.getCards("he", card => get.suit(card) === keepSuit);
				for (const card of keepCards) {
					const skill = "xinxhjclanjianbai_effect";
					let tag = card.gaintag?.find(tag => tag.startsWith(skill));
					if (tag) {
						player.removeGaintag(tag, [card]);
						tag = skill + (parseInt(tag.slice(skill.length)) + 1);
					} else {
						tag = skill + "1";
					}
					game.addTempTag(tag, `坚白+${tag.slice(skill.length)}`);
					player.addGaintag([card], tag);
				}
				const rescastCards = player.getCards("he", card => get.suit(card) !== keepSuit && player.canRecast(card));
				if (rescastCards.length > 0) {
					await player.recast(rescastCards);
				}
			},
			subSkill: {
				mark: {
					charlotte: true,
					init(player, skill) {
						const types = player
							.getHistory("useCard")
							.map(evt => get.type2(evt.card))
							.toUniqued();
						if (types.length) {
							player.markAuto("xinxhjclanjianbai", types);
						}
					},
					onremove(player, skill) {
						player.setStorage("xinxhjclanjianbai", null, true);
					},
					trigger: { player: "useCard1", global: "phaseAfter" },
					filter(event, player) {
						if (event.name == "phase") {
							return true;
						}
						const type = get.type2(event.card);
						return !player.getStorage("xinxhjclanjianbai").includes(type);
					},
					forced: true,
					silent: true,
					async content(event, trigger, player) {
						if (trigger.name == "phase") {
							player.setStorage("xinxhjclanjianbai", null, true);
						} else {
							const type = get.type2(trigger.card);
							player.markAuto("xinxhjclanjianbai", [type]);
						}
					},
				},
				effect: {
					audio: "xinxhjclanjianbai",
					charlotte: true,
					onremove(player, skill) {
						let tags = player.getCards("h", card => card.gaintag?.some(tag => tag.startsWith(skill)));
						if (tags.length) {
							tags = tags
								.slice()
								.map(card => card.gaintag.find(tag => tag.startsWith(skill)))
								.unique();
							tags.forEach(tag => player.removeGaintag(tag));
						}
					},
					trigger: { global: "phaseEnd" },
					filter(event, player) {
						return player.hasCards("he") && game.hasPlayer(current => current != player);
					},
					direct: true,
					forced: true,
					async content(event, trigger, player) {
						if (player.hasCards("he") && player.hasCards("he") && game.hasPlayer(current => current != player)) {
							const result = await player
								.chooseCardTarget({
									prompt: "坚白：交给一名角色一张牌",
									position: "he",
									selectCard: 1,
									//filterTarget: lib.filter.notMe,
									//forced: true,
									ai1(card) {
										let tag = card.gaintag?.find(tag => tag.startsWith("xinxhjclanjianbai_effect"));
										let count = 0;
										if (tag) {
											count = parseInt(tag.slice("xinxhjclanjianbai_effect".length)) || 0;
										}
										return 5 - get.value(card) + count * 10;
									},
									ai2(target) {
										return get.attitude(get.player(), target);
									},
								})
								.forResult();
							if (result?.bool && result.cards?.length && result.targets?.length) {
								const {
									targets: [target],
									cards,
								} = result;
								const giveCard = cards[0];
								let count = 0;
								const tag = giveCard.gaintag?.find(tag => tag.startsWith(event.name));
								if (tag) {
									count = parseInt(tag.slice(event.name.length)) || 0;
								}
								player.logSkill(event.name, target);
								await player.give(cards, target);
								if (count > 0) {
									await player.draw(count);
								}
							}
						}
					},
				},
			},
		},
		//嗔贾华
		xinxhjsxrmfubei: {
			inherit: 'sxrmfubei',
			audio: 2,
			enable: "phaseUse",
			usable: 1,
			filter(event, player) {
				return player.countCards("h") < player.maxHp;
			},
			manualConfirm: true,
			prompt(event, player) {
				const num = player.maxHp - player.countCards("h");
				return `摸${get.cnNumber(num)}张牌，然后将两张牌正面朝上置于牌堆顶前十张的任意位置`;
			},
			async content(event, trigger, player) {
				await player.drawTo(player.maxHp);
				if (player.countCards("h") < 2) {
					return;
				}
				let result = await player
					.chooseCard({
						prompt: "选择置入牌堆的两张牌",
						//forced: true,
						selectCard: 2,
						position: "he",
						ai(card) {
							return 10 - get.value(card);
						},
					})
					.forResult();
				if (!result?.cards?.length) {
					return;
				}
				let { cards } = result;
				const [card1, card2] = cards;
				const insertRange = Math.min(ui.cardPile.childElementCount + 2, 10);
				result = await player
					.chooseNumbers({
						prompt: "请依次选择两张牌插入的位置",
						forced: true,
						list: [
							{
								prompt: `将${get.translation(card1)}置于牌堆顶的第（）张`,
								min: 1,
								max: insertRange,
							},
							{
								prompt: `将${get.translation(card2)}置于牌堆顶的第（）张`,
								min: 1,
								max: insertRange,
							},
						],
						filterOk(event) {
							return event.numbers.toUniqued().length == 2;
						},
						processAI() {
							const list = Array.from({ length: get.event().range0 }).map((val, idx) => idx + 1);
							if (list.length >= 2) {
								list.remove(1);
							}
							return [list.randomRemove(), list.randomRemove()];
						},
					})
					.set("range0", insertRange)
					.forResult();
				if (!result?.numbers?.length) {
					return;
				}
				const [num1, num2] = result.numbers;
				if (num1 > num2) {
					cards = [card2, card1];
				}
				player.setStorage("sxrmfubei_effect", player.getStorage("sxrmfubei_effect").concat(cards));
				game.broadcastAll(function () {
					lib.skill.sxrmfubei.createObserver();
				});
				await player
					.lose(cards, ui.cardPile)
					.set("insert_index", (event, card) => {
						const nums = get.event().nums,
							cardsx = get.event().cardsx;
						return ui.cardPile.childNodes[nums[cardsx.indexOf(card)] - 1];
					})
					.set("nums", [num1, num2])
					.set("cardsx", [card1, card2]);
				game.log(player, "将", card1, "与", card2, `分别置于牌堆顶的第${num1}张与第${num2}张`);
			},
			mark: true,
			marktext: "牌",
			intro: {
				markcount: () => 10,
				mark(dialog, storage, player, event, skill) {
					const intronode = ui.create.div(".menubutton.pointerdiv", "点击观看", function () {
						if (!this.classList.contains("disabled")) {
							this.classList.add("disabled");
							this.style.opacity = 0.5;
							lib.skill[skill].clickable(player);
						}
					});
					if (!_status.gameStarted) {
						intronode.classList.add("disabled");
						intronode.style.opacity = 0.5;
					}
					dialog.add(intronode);
				},
			},
			group: "xinxhjsxrmfubei_damage",
			subSkill: {
				damage: {
					audio: "sxrmfubei",
					trigger: { global: "phaseEnd" },
					filter(event, player) {
						return get.is.shownCard(ui.cardPile.childNodes[0]);
					},
					logTarget: "player",
					prompt2(event, player) {
						return `对${get.translation(event.player)}造成1点伤害？`;
					},
					async content(event, trigger, player) {
						await event.targets[0].damage();
					},
				},
			},
		},
		xinxhjsxrmdancui: {
			audio: 2,
			locked(skill, player) {
				if (!player?.storage?.sxrmdancui) {
					return false;
				}
				return true;
			},
			qidingSkill(skill, player) {
				if (!player?.storage?.sxrmdancui) {
					return true;
				}
				return false;
			},
			trigger: { source: "damageBegin1" },
			async cost(event, trigger, player) {
				const qiding = player.storage["sxrmdancui"],
					target = trigger.player;
				if (player.countDiscardableCards(player, "he") < 2) {
					const cards = player.getDiscardableCards(player, "he");
					if (qiding) {
						event.result = {
							bool: true,
							cards,
						};
					} else {
						const result = await player
							.chooseBool({
								prompt: get.prompt(event.skill, target),
								prompt2: `${cards.length ? `弃置${get.translation(cards)}，` : ""}使${get.translation(target)}受到的伤害值+1？`,
								ai() {
									const { player, target } = get.event();
									return get.attitude(player, target) < 0;
								},
							})
							.set("target", target)
							.forResult();
						event.result = {
							bool: result.bool,
							cards,
						};
					}
				} else {
					const next = player
						.chooseToDiscard({
							position: "he",
							selectCard: 2,
							ai(card) {
								const { player, target } = get.event();
								if (get.attitude(player, target) >= 0) {
									return -1;
								}
								return 5 - get.value(card);
							},
							chooseonly: true,
						})
						.set("target", target);
					if (!qiding) {
						next.set("prompt", get.prompt(event.skill, target));
						next.set("prompt2", `弃置两张牌，使${get.translation(target)}受到的伤害值+1`);
					} else {
						next.set("prompt", "殚瘁");
						next.set("prompt2", `请弃置两张牌，使${get.translation(target)}受到的伤害值+1`);
						next.set("forced", true);
					}
					event.result = await next.forResult();
				}
			},
			async content(event, trigger, player) {
				player.awakenQidingSkill(event.name);
				const { cards } = event;
				if (cards?.length) {
					await player.discard(cards);
				}
				trigger.num++;
			},
			mark: true,
			intro: { content: "qidingSkill" },
		},
		//嗔孙尚香
		xinxhjsxrmjiaozong: {
			audio: ["ext:永夜之境/audio/xinxnigong3.mp3", "ext:永夜之境/audio/xinxnigong4.mp3"],
			trigger: {
				player: "phaseZhunbeiBegin",
				target: "useCardToTargeted",
			},
			filter(event, player) {
				if (event.name !== "phaseZhunbei" && event.card.name !== "sha") {
					return false;
				}
				return player.canMoveCard(null, false, "canReplace");
			},
			direct: true,
			async content(event, trigger, player) {
				let result = await player.moveCard(get.prompt2(event.name), "canReplace").set("logSkill", event.name).forResult();
				if (!result?.bool) {
					return;
				}
				const targets = result.targets;
				const color = get.color(result.card);
				if (targets[1] !== player) {
					player.line(targets[1]);
					targets[1].addTempSkill(event.name + "_ban");
					targets[1].markAuto(event.name + "_ban", color);
				}
			},
			subSkill: {
				ban: {
					charlotte: true,
					onremove: true,
					intro: {
						content(storage, player) {
							let str = "";
							if (storage?.length) {
								str = "本回合不能使用" + storage.map(i => get.translation(i)).join("、") + "牌且";
							}
							str += "受到的伤害+1";
							return str;
						},
					},
					mod: {
						cardEnabled(card, player) {
							if (player.getStorage("xinxhjsxrmjiaozong_ban").includes(get.color(card))) {
								return false;
							}
						},
						cardSavable(card, player) {
							if (player.getStorage("xinxhjsxrmjiaozong_ban").includes(get.color(card))) {
								return false;
							}
						},
					},
					trigger: { player: "damageBegin3" },
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						trigger.num++;
					},
				},
			},
		},
		xinxhjsxrmfusui: {
			audio: 'dcshuren',
			enable: "phaseUse",
			filter(event, player) {
				return game.hasPlayer(current => get.info("xinxhjsxrmfusui").filterTarget(null, player, current));
			},
			filterTarget(card, player, target) {
				const skills = target.getSkills(null, false, false).filter(skill => {
					const list = get.skillCategoriesOf(skill, target);
					return !list.length;
				});
				return target !== player && skills.length > 0;// && target.hasSex("male") 
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				player.awakenSkill(event.name);
				const skills = target.getSkills(null, false, false).filter(skill => {
					const list = get.skillCategoriesOf(skill, target);
					return !list.length;
				});
				if (!skills.length) {
					return;
				}
				const result = await player
					.chooseButton({
						createDialog: [`妇随：令${get.translation(target)}失去其中一个技能`, [skills, "skill"]],
						forced: true,
					})
					.forResult();
				if (!result?.links?.length) {
					return;
				}
				const skill = result.links[0];
				await target.removeSkills(skill);
				for (const current of [player, target]) {
					current.setStorage("xinxhjsxrmbiyi_skill", [skill], true);
					await current.changeSkills(["xinxhjsxrmbiyi"], []).set("$handle", (player, addSkills, removeSkills) => {
						if (addSkills.length) {
							player.addSkillLog(addSkills);
							// 单独处理因【妇随】失去的技能init，（不失去【比翼】情况再次【妇随】，如【中流】刷新，是不会二次触发init的，详见player.addSkill）
							if (addSkills.includes("xinxhjsxrmbiyi")) {
								lib.skill.xinxhjsxrmbiyi.init(player, "xinxhjsxrmbiyi");
							}
						}
					});
					current.addTempSkill(event.name + "_muteki", "roundStart");
				}
			},
			limited: true,
			derivation: "xinxhjsxrmbiyi",
			ai: {
				order: 7,
				result: { target: -1 },
			},
			subSkill: {
				muteki: {
					audio: "xinxhjsxrmfusui",
					charlotte: true,
					mark: true,
					marktext: "随",
					intro: { content: "防止本轮受到的伤害" },
					trigger: { player: "damageBegin4" },
					forced: true,
					async content(event, trigger, player) {
						trigger.cancel();
					},
					ai: {
						nofire: true,
						nothunder: true,
						nodamage: true,
						effect: {
							target(card, player, target, current) {
								if (get.tag(card, "damage")) {
									return [0, 0];
								}
							},
						},
					},
				},
			},
		},
		xinxhjsxrmbiyi: {
			audio: ["ext:永夜之境/audio/xinxnigong1.mp3", "ext:永夜之境/audio/xinxnigong2.mp3"],
			mark: true,
			marktext: "☯",
			init(player, skill) {
				player.removeAdditionalSkill(skill);
				const skills = !player.storage[skill] ? player.getStorage("xinxhjsxrmbiyi_skill") : ["xinxhjxiaoji"];
				if (skills.length) {
					player.addAdditionalSkill(skill, skills);
				}
			},
			onremove(player, skill) {
				player.removeAdditionalSkill(skill);
				delete player.storage.xinxhjsxrmbiyi_skill;
			},
			// 由于转换有特殊效果，需要像新杀大谋武将一样采用函数形式
			zhuanhuanji(player, skill) {
				player.storage[skill] = !player.storage[skill];
				player.removeAdditionalSkill(skill);
				const skills = !player.storage[skill] ? player.getStorage("xinxhjsxrmbiyi_skill") : ["xinxhjxiaoji"];
				if (skills.length) {
					player.addAdditionalSkill(skill, skills);
				}
			},
			intro: {
				content(storage, player) {
					if (!storage) {
						const skills = player.getStorage("xinxhjsxrmbiyi_skill");
						if (skills.length) {
							return `当前状态：阳（${skills.map(skill => get.poptip(skill)).join("、")}）`;
						}
						return `当前状态：阳（${skills.length ? `${skills.map(skill => get.poptip(skill)).join("、")}` : "无技能"}）`;
					} else {
						return `当前状态：阴（${get.poptip("xinxhjxiaoji")}）`;
					}
				},
			},
			trigger: { player: ["useSkill", "logSkillBegin"] },
			filter(event, player) {
				const skill = get.sourceSkillFor(event);
				if (!skill) {
					return false;
				}
				const info = get.info(skill);
				if (info?.charlotte) {
					return false;
				}
				const skills = !player.storage.xinxhjsxrmbiyi ? player.getStorage("xinxhjsxrmbiyi_skill") : ["xinxhjxiaoji"];
				return skills.includes(skill);
			},
			forced: true,
			locked: false,
			async content(event, trigger, player) {
				player.changeZhuanhuanji(event.name);
			},
			derivation: ["xinxhjxiaoji"],
			ai: { combo: "xinxhjsxrmfusui" },
		},
		xinxhjxiaoji: {
			audio: 'dcshuren_v_sunshangxiang_shadow',
			inherit: 'xiaoji',
		},
		//嗔鲁肃
		xinxhjsxrmwanli: {
			audio: 'dcsbmengmou',
			trigger: { global: "roundStart" },
			filter(event, player) {
				return game.roundNumber == 1 && player.hasCards("he") && game.hasPlayer(current => current != player);
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseCardTarget({
						prompt: get.prompt2(event.skill),
						position: "he",
						selectCard: [1, Infinity],
						allowChooseAll: true,
						filterTarget: lib.filter.notMe,
						ai1(card) {
							return 5 - get.value(card);
						},
						ai2(target) {
							const player = get.player();
							return -get.attitude(player, target);
						},
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const {
					cards,
					targets: [target],
				} = event;
				await player.give(cards, target);
				await player.draw(2);
				let skill = event.name + "_effect";
				player.addSkill(skill);
				const map = player.getStorage(skill, new Map());
				if (map.has(target)) {
					map.get(target).giveNum += 3 * cards.length;
				} else {
					map.set(target, {
						giveNum: 3 * cards.length,
						roundNumber: 5,
						huanqian: false,
					});
				}
				player.setStorage(skill, map, true);
			},
			group: "xinxhjsxrmwanli_draw",
			subSkill: {
				effect: {
					charlotte: true,
					onremove: true,
					intro: {
						content(storage = new Map()) {
							if (!storage?.size) {
								return "账单是空的？！";
							}
							let str = "当前账单：<br>";
							for (const [target, { giveNum, roundNumber, huanqian }] of storage) {
								let str1 = `${get.translation(target)}：第${roundNumber}轮结束时还${get.cnNumber(giveNum)}张牌`;
								let str2 = "";
								if (!target.isAlive()) {
									str2 += "已死亡";
								}
								if (huanqian) {
									if (str2) {
										str2 += "，且已还钱";
									} else {
										str2 += "已还钱";
									}
								}
								if (str2) {
									str1 = `<span style="text-decoration: line-through;">${str1}</span>（${str2}）`;
								}
								str1 = `<li>${str1}`;
								str += str1;
							}
							return str;
						},
					},
					audio: "dcsbmingshi_dc_sb_lusu_shadow",
					trigger: { global: "roundEnd" },
					filter(event, player) {
						return get.info("xinxhjsxrmwanli_effect").logTarget(event, player).length > 0;
					},
					forced: true,
					logTarget(event, player) {
						return game
							.filterPlayer(current => {
								const storage = player.getStorage("xinxhjsxrmwanli_effect", new Map());
								return storage.has(current) && !storage.get(current).huanqian && game.roundNumber == storage.get(current).roundNumber;
							})
							.sortBySeat();
					},
					async content(event, trigger, player) {
						const storage = player.getStorage(event.name, new Map());
						for (const target of event.targets) {
							if (!target.isIn() || !storage.has(target)) {
								continue;
							}
							const num = storage.get(target).giveNum;
							const map = player.getStorage(event.name, new Map());
							map.get(target).huanqian = true;
							player.setStorage(event.name, map, true);
							const result = await target.chooseToGive(num, player, true).forResult();
							if (result?.cards?.length < num) {
								target.clearSkills();
							}
						}
					},
				},
				draw: {
					audio: "dcsbmingshi_dc_sb_lusu_shadow",
					trigger: { player: "phaseDrawBegin2" },
					filter(event, player) {
						return (
							!event.numFixed &&
							game.hasPlayer2(current => {
								const storage = player.getStorage("xinxhjsxrmwanli_effect", new Map());
								if (!storage.has(current)) {
									return false;
								}
								return storage.get(current).huanqian || current.isDead();
							})
						);
					},
					forced: true,
					locked: false,
					async content(event, trigger, player) {
						trigger.num +=
							3 *
							game.countPlayer2(current => {
								const storage = player.getStorage("xinxhjsxrmwanli_effect", new Map());
								if (!storage.has(current)) {
									return false;
								}
								return storage.get(current).huanqian || current.isDead();
							});
					},
				},
			},
		},
		xinxhjsxrmlishui: {
			audio: 'dcsbmingshi',
			trigger: { target: "useCardToTargeted" },
			filter(event, player) {
				return get.color(event.card) == "black";
				/* &&
				game.hasPlayer(current => {
					const storage = player.getStorage("xinxhjsxrmwanli_effect", new Map());
					return storage.has(current) && !storage.get(current).huanqian;
				}) */

			},
			async content(event, trigger, player) {
				await player.draw();
				const targets = game.filterPlayer(current => {
					const storage = player.getStorage("xinxhjsxrmwanli_effect", new Map());
					return storage.has(current) && !storage.get(current).huanqian && player.canCompare(current);
				});
				if (!targets.length) {
					return;
				}
				let result =
					targets.length == 1
						? { bool: true, targets }
						: await player
							.chooseTarget({
								prompt: "选择一名“万利”角色拼点",
								filterTarget: (card, player, target) => {
									return get.event().targets?.includes(target);
								},
								forced: true,
								targets,
								ai(target) {
									const player = get.player();
									return -get.attitude(player, target);
								},
							})
							.forResult();
				if (!result?.bool) {
					return;
				}
				const target = result.targets[0];
				result = await player.chooseToCompare(target).forResult();
				if (result?.winner == player) {
					const map = player.getStorage("xinxhjsxrmwanli_effect", new Map());
					if (!map.size) {
						return;
					}
					player.say("还钱！");
					map.get(target).roundNumber--;
					player.setStorage("xinxhjsxrmwanli_effect", map, true);
					game.log(target, "的“还钱”时间被提前一轮");

					const storage = player.getStorage("xinxhjsxrmwanli_effect", new Map());
					if (game.roundNumber > storage.get(target).roundNumber) {
						if (!target.isIn() || !storage.has(target)) {
							return;
						}
						game.log(target, "期限已到，提前还钱");
						player.say("拿来吧你！");
						const num = storage.get(target).giveNum;
						const map = player.getStorage("xinxhjsxrmwanli_effect", new Map());
						map.get(target).huanqian = true;
						player.setStorage("xinxhjsxrmwanli_effect", map, true);
						const result = await target.chooseToGive(num, player, true).forResult();
						if (result?.cards?.length < num) {
							target.clearSkills();
						}
					}
				}
			},
			ai: { combo: "xinxhjsxrmwanli" },
		},
		//威董卓
		xinxhjguangyong: {
			audio: 'dcguangyong',
			trigger: { player: "useCardToPlayered" },
			filter(event, player) {
				return event.isFirstTarget;
			},
			forced: true,
			logTarget: "targets",
			async content(event, trigger, player) {
				if (trigger.targets.includes(player)) {
					await player.draw();
					await player.gainMaxHp();
				}
				if (trigger.targets.some(target => target !== player)) {
					const targets = trigger.targets.filter(target => target !== player && target.hasGainableCards(player, "he"));
					if (!targets.length) {
						return;
					}
					const result =
						targets.length === 1
							? { bool: true, targets: targets }
							: await player
								.chooseTarget(
									true,
									(card, player, target) => {
										return get.event().targets?.includes(target);
									},
									"犷勇：请选择其中一名角色，获得其一张牌"
								)
								.set("ai", target => {
									const player = get.player();
									return get.effect(target, { name: "shunshou_copy2" }, player, player);
								})
								.set("targets", targets)
								.forResult();
					if (result?.bool && result.targets?.length) {
						const target = result.targets[0];
						player.line(target);
						await player.gainPlayerCard({ target, position: "he", forced: true });
						if (player.isDamaged() && player.maxHp > 1) {
							await player.loseMaxHp();
						}
					}
				}
			},
		},
		xinxhjjuchui: {
			audio: 'dcjuchui',
			comboSkill: true,
			trigger: { player: "useCard" },
			filter(event, player) {
				if (!event.targets?.length || get.type2(event.card) !== "trick") {
					return false;
				}
				const evt = get.info("dcjianying").getLastUsed(player, event);
				return evt && get.type(evt.card) === "equip" && !evt.xinxhjjuchui;
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt2(event.skill), (card, player, target) => {
						return get.event().getTrigger().targets.includes(target);
					})
					.set("ai", target => {
						const player = get.player();
						if (target.maxHp <= player.maxHp) {
							return Math.max(get.effect(target, { name: "losehp" }, player, player), get.recoverEffect(target, player, player));
						}
						return get.effect(player, { name: "draw" }, player, player) + 1145141919810 - Math.sign(get.attitude(player, target)) * target.countCards("h");
					})
					.forResult();
			},
			async content(event, trigger, player) {
				trigger.set(event.name, true);
				const [target] = event.targets;
				if (target.hasSex("male")) {
					player.chat("雄性人类！");
				}
				await game.delayx();
				if (target.maxHp <= player.maxHp) {
					const result = target.isDamaged()
						? await player
							.chooseControl("失去体力", "回复体力")
							.set("ai", () => {
								const {
									player,
									targets: [target],
								} = get.event().getParent();
								return get.effect(target, { name: "losehp" }, player, player) >= get.recoverEffect(target, player, player) ? 0 : 1;
							})
							.set("prompt", get.translation(event.name) + "：令" + get.translation(target) + "失去或回复1点体力")
							.forResult()
						: { index: 0 };
					if (result.index === 0) {
						player.chat("曼巴出去！");
					}
					await target[result.index === 0 ? "loseHp" : "recover"]();
				} else {
					const types = lib.inpile.map(name => get.type2(name)).unique();
					const choice =
						types.length > 1
							? (
								await player
									.chooseControl(types)
									.set("ai", () => {
										const {
											player,
											targets: [target],
										} = get.event().getParent();
										let controls = get.event().controls,
											att = Math.sign(get.attitude(player, target));
										return controls.sort((a, b) => att * (target.countCards("h", card => get.type2(card) === a) - target.countCards("h", card => get.type2(card) === b)))[0];
									})
									.set("prompt", get.translation(event.name) + "：选择获得类别的牌且" + get.translation(target) + "本回合不能使用此类别的牌")
									.forResult()
							).control
							: types[0];
					const card = get.cardPile2(card => get.type2(card) === choice);
					card ? await player.gain(card, "gain2") : player.chat("什么罐头我说？！");
					target.addTempSkill("xinxhjjuchui_ban");
					target.markAuto("xinxhjjuchui_ban", [choice]);
				}
			},
			locked: false,
			mod: {
				aiOrder(player, card, num) {
					if (typeof card === "object") {
						const evt = get.info("dcjianying").getLastUsed(player);
						if ((!evt || get.type(evt.card) !== "equip") && get.type(card) === "equip") {
							return num + 10;
						}
						if (evt && get.type(evt.card) === "equip" && get.info(card).filterTarget) {
							return num + 10;
						}
					}
				},
			},
			init(player, skill) {
				player.addSkill(skill + "_mark");
			},
			onremove(player, skill) {
				player.removeSkill(skill + "_mark");
			},
			subSkill: {
				mark: {
					init(player, skill) {
						const evt = get.info("dcjianying").getLastUsed(player);
						if (evt && get.type(evt.card) === "equip" && !evt.xinxhjjuchui) {
							player.addTip(skill, "据陲 可连击");
						}
					},
					onremove(player, skill) {
						player.removeTip(skill);
					},
					charlotte: true,
					trigger: {
						player: ["useCard1"],
					},
					forced: true,
					popup: false,
					firstDo: true,
					async content(event, trigger, player) {
						if (get.type(trigger.card) == "equip" && !trigger.xinxhjjuchui) {
							player.addTip(event.name, "据陲 可连击");
						} else {
							player.removeTip(event.name);
						}
					},
				},
				ban: {
					charlotte: true,
					onremove: true,
					intro: { content: "不能使用$类别的牌" },
					mod: {
						cardEnabled(card, player) {
							if (player.getStorage("xinxhjjuchui_ban").includes(get.type2(card))) {
								return false;
							}
						},
						cardSavable(card, player) {
							if (player.getStorage("xinxhjjuchui_ban").includes(get.type2(card))) {
								return false;
							}
						},
					},
				},
			},
		},
		//徐琨
		xinxhjfazhu: {
			audio: 'fazhu',
			trigger: { player: "phaseZhunbeiBegin" },
			filter(event, player) {
				return player.hasCard(card => player.canRecast(card), "hej");
			},
			async cost(event, trigger, player) {
				event.result = await player
					.choosePlayerCard(get.prompt2('xinxhjfazhu'), player, "hej", [1, 3], "allowChooseAll")
					.set("ai", button => {
						const card = button.link;
						if (get.position(card) == "j") {
							return 10;
						}
						return 6 - get.value(card);
					})
					.set("filterButton", button => {
						const card = button.link,
							player = get.player();
						return player.canRecast(card);
					})
					.forResult();
			},
			async content(event, trigger, player) {
				await player.recast(event.cards);
				await player.draw(event.cards.length);
				const cards = player
					.getHistory("gain", evt => evt.getParent(3) == event)
					.reduce((list, evt) => {
						list.addArray(evt.cards);
						return list;
					}, []);
				let num = Math.min(cards.length, game.countPlayer()),
					list = [];
				if (!num) {
					return;
				}
				if (_status.connectMode) {
					game.broadcastAll(() => (_status.noclearcountdown = true));
				}
				while (num - list.length > 0 && cards.some(i => get.owner(i) == player && get.position(i) == "h" && !i.hasGaintag("olsujian_given"))) {//get.owner(i) == player && get.position(i) == "h" &&
					const result = await player
						.chooseCardTarget({
							prompt: "筏铸：将以此法获得的牌交给任意角色各一张",
							position: "he",
							animate: false,
							filterCard(card, player) {
								if (!get.event().cards.includes(card)) {
									return false;
								}
								return !get.event().list.some(list => list[1] == card);
							},
							filterTarget(card, player, target) {
								return !get.event().list.some(list => list[0] == target);
							},
							ai1(card) {
								if (card.name == "sha") {
									return 2.5;
								}
								return 1 + Math.random();
							},
							ai2(target) {
								return get.attitude(get.event().player, target);
							},
						})
						.set("forced", !list.length)
						.set("list", list)
						.set("cards", cards)
						.forResult();
					if (result.bool) {
						list.push([result.targets[0], result.cards[0]]);
						player.addGaintag(result.cards, "olsujian_given");
					} else {
						break;
					}
				}
				if (_status.connectMode) {
					game.broadcastAll(() => {
						delete _status.noclearcountdown;
						game.stopCountChoose();
					});
				}
				if (list.length) {
					const targets = list.slice().map(list => list[0]);
					await game
						.loseAsync({
							gain_list: list,
							player: player,
							cards: list.slice().flatMap(list => list[1]),
							giver: player,
							animate: "giveAuto",
						})
						.setContent("gaincardMultiple");
					for (const target of targets) {
						await target
							.chooseUseTarget({
								card: get.autoViewAs({ name: "sha", isCard: true }),
								nodistance: true,
								addCount: false,
								//forced: true,
							});
						/* .chooseToUse(function (card, player, event) {
							if (get.name(card) != "sha") {
								return false;
							}
							return lib.filter.cardEnabled.apply(this, arguments);
						})
						.set("openskilldialog", "筏铸：是否使用一张【杀】（无距离限制）？")
						.set("norestore", true)
						.set("custom", {
							add: {},
							replace: { window() { } },
						})
						.set("targetRequired", true)
						.set("complexSelect", true)
						.set("filterTarget", function (card, player, target) {
							return lib.filter.targetEnabled.apply(this, arguments);
						})
						.set("addCount", false); */
					}
				}
			},
			ai: {
				effect: {
					target(card, player, target) {
						if (!card || get.type(card) != "delay") {
							return;
						}
						if (!get.tag(card, "damage") && target.canRecast(card)) {
							return "zeroplayertarget";
						}
					},
				},
			},
		},
		//势周瑜
		xinxhjchiyun: {
			audio: 'potchiyun',
			audioname2: {
				pot_zhouyu_shadow: "potchiyun_pot_zhouyu_shadow",
			},
			logAudio2: {
				pot_zhouyu_shadow: (event, player) => "potchiyun_pot_zhouyu_shadow" + (player.storage.xinxhjchiyun3 ? get.rand(3, 4) : get.rand(1, 2)) + ".mp3",
			},
			trigger: {
				player: "gainAfter",
				global: "loseAsyncAfter",
			},
			filter(event, player) {
				if (!player.countCards("h")) {
					return false;
				}
				return (
					event.getg?.(player)?.length &&
					lib.phaseName.some(phase => {
						return (
							player
								.getHistory("gain", evt => evt.getParent(phase) === event.getParent(phase))
								.map(evt => (event.name == "gain" ? evt : evt.getParent()))
								.indexOf(event) === 0
						);
					})
				);
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseCardTarget({
						prompt: get.prompt(event.skill),
						prompt2: "炽沄：交给一名其他角色任意张手牌",
						filterCard: true,
						selectCard: [1, Infinity],
						filterTarget: lib.filter.notMe,
						position: "h",
						complexCard: true,
						ai1(card) {
							if (ui.selected.cards?.length) {
								return 0;
							}
							return 8 - get.value(card);
						},
						ai2(target) {
							const player = get.player();
							if (player.storage.xinxhjchiyun1 && game.hasPlayer(current => get.attitude(player, current) > 0 && player != current)) {
								return get.attitude(player, target);
							} else {
								return -get.attitude(player, target);
							}
						},
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const {
					cards,
					targets: [target],
				} = event;
				const colors = cards.map(card => get.color(card)).unique();
				await player.give(cards, target);
				const list = [],
					choiceList = ["令" + get.translation(target) + "展示所有" + get.translation(colors) + "手牌并受到来自你的一点火焰伤害", "" + get.translation(player) + "摸两张牌，然后" + get.translation(target) + "进入连环状态"];
				if (target.hasCards("h", card => colors.includes(get.color(card))) && !player.storage[event.name + "1"]) {
					list.push("选项一");
				} else {
					choiceList[0] = `<span style="opacity:0.5">` + choiceList[0] + "</span>";
				}
				if (!player.storage[event.name + "2"]) {
					list.push("选项二");
				} else {
					choiceList[1] = `<span style="opacity:0.5">` + choiceList[1] + "</span>";
				}
				if (!list.length) {
					return;
				}
				let target2 = player.storage[event.name + "3"] ? player : target;
				const result =
					list.length > 1
						? await target2
							.chooseControl(list)
							.set("choiceList", choiceList)
							.set("prompt", "请选择一项")
							.set("ai", () => get.event().controls.randomGet())
							.forResult()
						: { control: list[0] };
				if (typeof result?.control == "string") {
					if (result.control == "选项一") {
						await target.showCards(
							target.getCards("h", card => colors.includes(get.color(card))),
							`${get.translation(player)}发动了【${get.translation(event.name)}】`
						);
						player.changeSkin({ characterName: "xinxhj_pot_zhouyu" }, "xinxhj_pot_zhouyu");
						await target.damage("fire");
					} else {
						player.changeSkin({ characterName: "xinxhj_pot_zhouyu" }, "pot_zhouyu_shadow");
						target.line(player);
						await player.draw({ num: 2 });
						await target.link(true);
					}
				}
			},
			subSkill: {
				pot_zhouyu_shadow: { audio: 4 },
			},
		},
		xinxhjyanhui: {
			audio: 'potyanhui',
			audioname: ["pot_zhouyu_shadow"],
			logAudio: (player, indexedData) => "pot_yanhui" + (lib.skill.xinxhjyanhui.audioname.includes(player.skin.name) ? "_pot_zhouyu_shadow" : "") + (indexedData ? indexedData : get.rand(1, 2)) + ".mp3",
			popup: false,
			trigger: { player: "useCardToPlayered" },
			filter(event, player) {
				return event.targets?.some(target => target.hasCards("h")) && event.isFirstTarget;
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget({
						prompt: get.prompt(event.skill),
						prompt2: "焰洄：展示一名目标角色的一张手牌",
						filterTarget(card, player, target) {
							return get.event().targets?.includes(target);
						},
						ai(target) {
							return -get.attitude(get.player(), target);
						},
					})
					.set("targets", trigger.targets)
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				if (!target.hasCards("h")) {
					return;
				}
				player.logSkill('potyanhui', [target], null, null, [player]);
				const result = await player
					.choosePlayerCard({
						forced: true,
						position: "h",
						prompt: `展示${get.translation(target)}的一张手牌`,
						target,
					})
					.forResult();
				if (result?.bool && result.links?.length) {
					const cards = result.links;
					const shown = game
						.getGlobalHistory("everything", evt => {
							return evt.name == "showCards" && evt.cards?.length > 0;
						})
						.map(evt => evt.cards)
						.flat();
					await target.showCards(cards, `${get.translation(player)}发动了【${get.translation(event.name)}】`);
					if (shown.includes(cards[0])) {
						player.addTempSkill("xinxhjyanhui_add");
						player.markAuto('xinxhjyanhui_add', cards);
						await target.modedDiscard({ cards, discarder: player });
					}
				}
				if (!player.hasSkill(event.name + "_used")) {
					player.addTempSkill("xinxhjyanhui_used", "phaseAnyAfter");
					player.when({ global: "phaseAnyEnd" }).step(async (event, trigger, player) => {
						const num = game.countPlayer2(current => {
							return game.hasGlobalHistory("everything", evt => {
								return evt.name == "showCards" && evt.cards?.length > 0 && evt.player == current;
							});
						});
						const targets = game.filterPlayer(current => {
							return current.hasHistory("lose", evt => evt.type == "discard" && evt.getParent(2).name == "xinxhjyanhui" && evt.getParent(trigger.name) == event.getParent(trigger.name));
						});
						let cards2 = player.getStorage('xinxhjyanhui_add').filterInD("ejsxhcod");
						target.removeGaintag("xinxhjyanhui");
						await player.gain(cards2, 'gain2');
						const result = await player
							.chooseButtonTarget({
								createDialog: [
									"焰洄：请选择一项",
									[
										[
											["damage", `对一名本阶段因此弃置过牌的角色造成1点火焰伤害（${get.translation(targets)}）`],
											["draw", "摸" + num + "张牌"],
										],
										"textbutton",
									],
								],
								complexSelect: true,
								forced: true,
								filterButton(button) {
									if (button.link == "damage") {
										return get.event().targets?.length;
									}
									return get.event().num;
								},
								filterTarget(card, player, target) {
									return get.event().targets?.includes(target);
								},
								selectTarget() {
									if (ui.selected.buttons?.[0]?.link == "damage") {
										return 1;
									}
									return -1;
								},
								ai1(button) {
									const player = get.player();
									if (button.link == "draw") {
										if (player.isPhaseUsing()) {
											return 0;
										}
										return get.event().num * get.effect(player, { name: "draw" }, player, player);
									}
									return Math.max(
										...game.filterPlayer().map(current => {
											return get.damageEffect(current, player, player, "fire");
										})
									);
								},
								ai2(target) {
									const player = get.player();
									return get.damageEffect(target, player, player, "fire");
								},
							})
							.set("num", num)
							.set("targets", targets)
							.forResult();
						if (result?.bool && result.links?.length) {
							const {
								links: [link],
								targets: [target],
							} = result;
							if (link == "damage") {
								if (target?.isIn()) {
									player.line(target);
									player.logSkill("potyanhui", [target], null, null, [player, get.rand(5, 6)]);
									await target.damage("fire");
								}
							} else {
								player.logSkill("potyanhui", null, null, null, [player, get.rand(3, 4)]);
								await player.draw({ num });
							}
						}
					});
				}
			},
			init(player, skill) {
				player.addSkill(skill + "_mark");
				game.countPlayer(current => {
					const cards = current.getCards("h", card => {
						const shown = game
							.getGlobalHistory("everything", evt => {
								return evt.name == "showCards" && evt.cards?.length > 0;
							})
							.map(evt => evt.cards)
							.flat();
						return shown.includes(card);
					});
					if (cards.length) {
						current.addGaintag(cards, skill);
					}
				});
			},
			onremove(player, skill) {
				player.removeSkill(skill + "_mark");
				game.countPlayer(current => current.removeGaintag(skill));
			},
			subSkill: {
				add: {
					charlotte: true,
					onremove: true,
				},
				used: { charlotte: true },
				mark: {
					popup: false,
					forced: true,
					silent: true,
					charlotte: true,
					trigger: {
						global: ["showCardsAfter", "gainAfter", "loseAsyncAfter", "phaseAfter"],
					},
					getIndex(event, player) {
						if (event.name == "phase") {
							return game.filterPlayer();
						}
						if (event.name == "showCards") {
							return [event.player];
						}
						return game.filterPlayer(current => {
							if (!event.getg?.(current)?.length) {
								return false;
							}
							return current.hasCards("h", card => {
								const shown = game
									.getGlobalHistory("everything", evt => {
										return evt.name == "showCards" && evt.cards?.length > 0;
									})
									.map(evt => evt.cards)
									.flat();
								return shown.includes(card);
							});
						});
					},
					async content(event, trigger, player) {
						const target = event.indexedData;
						if (trigger.name == "phase") {
							target.removeGaintag("xinxhjyanhui");
						} else if (trigger.name == "showCards") {
							const cards = trigger.cards;
							game.broadcastAll(cards => {
								cards.forEach(card => card.addGaintag("xinxhjyanhui"));
							}, cards);
						} else {
							const cards = target.getCards("h", card => {
								const shown = game
									.getGlobalHistory("everything", evt => {
										return evt.name == "showCards" && evt.cards?.length > 0;
									})
									.map(evt => evt.cards)
									.flat();
								return shown.includes(card);
							});
							if (cards.length) {
								target.addGaintag(cards, "xinxhjyanhui");
							}
						}
					},
				},
			},
		},
		xinxhjfentao: {
			audio: 'potfentao',
			forced: true,
			audioname2: {
				pot_zhouyu_shadow: "potfentao_pot_zhouyu_shadow",
			},
			logAudio2: {
				pot_zhouyu_shadow: (event, player) => "potfentao_pot_zhouyu_shadow" + (player.storage.xinxhjfentao3 ? get.rand(3, 4) : get.rand(1, 2)) + ".mp3",
			},
			trigger: { global: "damageBegin4" },
			filter(event, player) {
				return event.hasNature("fire") && event.player.isLinked() && player != event.player;
			},
			logTarget: "player",
			async content(event, trigger, player) {
				const target = event.targets[0];

				if (target?.isIn()) {
					let target2 = player.storage[event.name + "3"] ? player : target;
					let list = [["ban", `令本次传导伤害+1`]];
					if (target.hasDiscardableCards(target, "he")) {
						target2 == player ? list.push(["discard", `令${get.translation(target)}弃置一半牌`]) : list.push(["discard", "弃置一半牌"]);
					}
					const result = await target2.chooseButton([
						`焚涛：请选择一项`,
						[list, "textbutton"]
					], true).set("ai", button => {
						const player = get.player();
						if (button.link === "ban") {
							return 5;
						}
						return 0.1;
					}).forResult();
					if (result.bool && result.links?.length) {
						if (result.links[0] == 'ban') {
							if (trigger.notLink()) {
								trigger.num++;
								player.removeSkill(event.name + "_dam");
							} else {
								player.addTempSkill(event.name + "_dam");
								player.addMark(event.name + "_dam", 1, false);
								trigger.num += player.countMark(event.name + "_dam");
							}
						}
					}
					else {
						await target
							.chooseToDiscard({
								forced,
								prompt: `${get.translation(player)}对你发动了焚涛：请选择弃置一半牌`,
								position: "he",
								selectCard: Math.ceil(target.countCards("he") / 2),
								ai(card) {
									const { player, num } = get.event();
									if (num + 1 >= player.getHp() + player.hujia) {
										return 114514 - get.value(card);
									}
									return 7 - get.value(card);
								},
							})
							.set("num", trigger.num)
							.forResult();
						target
							.when({ player: "damageAfter" })
							.filter(evt => evt === trigger)
							.step(async (event, trigger, player2) => {
								player.logSkill("xinxhjfentao", target, null, null, [event, player]);
								await player2.link(true);
							});
					}

				}
			},
			subSkill: {
				dam: { charlotte: true, onremove: true },
				pot_zhouyu_shadow: { audio: 4 },
			},
		},
		xinxhjxiongzi: {
			audio: 'potxiongzi',
			trigger: { player: "phaseZhunbeiBegin" },
			limited: true,
			skillAnimation: true,
			animationColor: "fire",
			filter(event, player) {
				return ["xinxhjchiyun", "xinxhjyanhui", "xinxhjfentao"].some(skill => player.hasSkill(skill, null, null, false));
			},
			async content(event, trigger, player) {
				//const { cost_data: link } = event;
				player.awakenSkill(event.name);
				player.changeSkin({ characterName: "xinxhj_pot_zhouyu" }, "pot_zhouyu_shadow");
				for (const skill of ["xinxhjchiyun", "xinxhjyanhui", "xinxhjfentao"]) {
					player.setStorage(skill + ("3"), true, true);
				}
				await player.draw({ num: 3 });
			},
		},
		//神曹丕
		xinxhjyinzhi: {
			audio: "dcyinzhi",
			enable: "phaseUse",
			usable: 1,
			init(player, skill) {
				player.storage[skill] = {};
			},
			intro: {
				content(storage, player, skill) {
					let str = "";
					for (const id in storage) {
						const target = game.playerMap[id] || lib.playerOL[id];
						if (target) {
							if (str.length) {
								str += "<br>";
							}
							str += `${get.translation(target)}：${storage[id]}`;
						}
					}
					return str;
				},
			},
			filterTarget: lib.filter.notMe,
			async content(event, trigger, player) {
				const { target, name } = event;
				player.addTempSkill(`${name}_clear`, { player: "dieAfter" });
				const storage = player.getStorage(name, {});
				storage[target.playerid] ??= 0;
				storage[target.playerid] = Math.min(3, ++storage[target.playerid]);
				player.setStorage(name, storage, true);
				await player.draw(storage[target.playerid]);
				target.markAuto(`${name}_debuff`, player);
				target.addAdditionalSkill(`${name}_debuff_${player.playerid}`, `${name}_debuff`);
				target.addTempSkill(`${name}_reset`, { player: "dieAfter" });
				target.markAuto(`${name}_reset`, player);
			},
			ai: {
				order: 10,
				result: {
					target(player, target) {
						if (target.hasSkill("xinxhjyinzhi_debuff")) {
							return -1;
						}
						return -2;
					},
				},
			},
			subSkill: {
				clear: {
					charlotte: true,
					silent: true,
					onremove(player, skill) {
						game.filterPlayer2(() => true, void 0, true).forEach(target => {
							target.removeAdditionalSkill(`xinxhjyinzhi_debuff_${player.playerid}`);
							const storage = target.getStorage("xinxhjyinzhi_reset");
							if (storage.length == 1 && storage[0] == player) {
								target.removeSkill("xinxhjyinzhi_reset");
							}
						});
					},
					trigger: {
						global: "phaseUseBegin",
					},
					async content(event, trigger, player) {
						trigger.player.removeAdditionalSkill(`xinxhjyinzhi_debuff_${player.playerid}`);
					},
				},
				debuff: {
					charlotte: true,
					init(player, skill) {
						player.addSkill("fengyin");
					},
					onremove(player, skill) {
						delete player.storage[skill];
						player.removeSkill("fengyin");
					},
					trigger: {
						player: ["useCardAfter", "respondAfter"],
					},
					getIndex(event, player) {
						return player
							.getStorage("xinxhjyinzhi_debuff")
							.filter(i => i.isIn())
							.sortBySeat();
					},
					filter(event, player, name, target) {
						return target.isIn() && target.getStorage("xinxhjyinzhi", {})[player.playerid] > 0;
					},
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						const source = event.indexedData;
						source.logSkill("xinxhjyinzhi", player);
						await source.draw(source.getStorage("xinxhjyinzhi", {})[player.playerid]);
					},
				},
				reset: {
					charlotte: true,
					silent: true,
					onremove(player, skill) {
						delete player.storage[skill];
						player.removeGaintag(skill);
					},
					intro: {
						content: "<li>回合内只能使用或打出本回合获得的牌<br>",
					},
					mod: {
						cardEnabled(card, player) {
							if (_status.currentPhase != player) {
								return;
							}
							let cards = [];
							if (get.itemtype(card) == "card") {
								cards = [card];
							} else {
								cards = card.cards || [];
							}
							if (!cards.length) {
								return;
							}
							if (cards.some(card => !card.hasGaintag("xinxhjyinzhi_reset"))) {
								return false;
							}
						},
						cardRespondable(card, player) {
							if (_status.currentPhase != player) {
								return;
							}
							let cards = [];
							if (get.itemtype(card) == "card") {
								cards = [card];
							} else {
								cards = card.cards || [];
							}
							if (!cards.length) {
								return;
							}
							if (cards.some(card => !card.hasGaintag("xinxhjyinzhi_reset"))) {
								return false;
							}
						},
						cardSavable(card, player) {
							if (_status.currentPhase != player) {
								return;
							}
							let cards = [];
							if (get.itemtype(card) == "card") {
								cards = [card];
							} else {
								cards = card.cards || [];
							}
							if (!cards.length) {
								return;
							}
							if (cards.some(card => !card.hasGaintag("xinxhjyinzhi_reset"))) {
								return false;
							}
						},
					},
					trigger: {
						player: ["gainBegin", "phaseBeforeStart", "phaseAfter"],
						source: ["damageSource"],
					},
					filter(event, player) {
						if (event.name == "phase") {
							return true;
						}
						if (_status.currentPhase !== player) {
							return false;
						}
						if (event.name != "damage") {
							return !event.gaintag.includes("xinxhjyinzhi_reset");
						}
						return player.getStorage("xinxhjyinzhi_reset").includes(event.player);
					},
					async content(event, trigger, player) {
						if (trigger.name == "phase") {
							player.removeGaintag(event.name);
							return;
						}
						if (trigger.name != "damage") {
							trigger.gaintag.add(event.name);
						}
						else {
							player.removeSkill(event.name);
						}
					},
				},
			},
		},
		xinxhjkeming: {
			audio: 'dckeming',
			trigger: {
				player: "damageEnd",
				source: "damageSource",
			},
			filter(event, player, name) {
				return name == "damageEnd" ? event.source?.isIn() && event.source != player : event.player?.isIn() && event.player != player;
			},
			async cost(event, trigger, player) {
				if (event.triggername == "damageSource") {
					event.result = { bool: true };
				} else {
					event.result = await player
						.chooseBool({
							prompt: get.prompt2(event.skill, trigger.source),
							choice: true,
						})
						.forResult();
				}
			},
			logTarget(event, player, name) {
				return name == "damageEnd" ? event.source : event.player;
			},
			async content(event, trigger, player) {
				const {
					targets: [target],
				} = event;
				if (event.triggername == "damageSource") {
					player.addTempSkill(`${event.name}_effect`, { player: "dieAfter" });
					player.markAuto(`${event.name}_effect`, target);
				} else {
					const checkTrigger = skill => {
						if (player.hasSkill(skill, null, false, false)) {
							return false;
						}
						const info = get.info(skill);
						if (!info || info.charlotte) {
							return false;
						}
						const list = [skill];
						game.expandSkills(list);
						const name = "damageEnd";
						for (const i of list) {
							const info = get.info(i);
							if (!info || !info.trigger || info.silent) {
								return false;
							}
							const toArray = arr => {
								return Array.isArray(arr) ? arr : !arr ? [] : [arr];
							};
							const triggers = [...toArray(info.trigger?.player), ...toArray(info.trigger?.global)];
							if (triggers.includes(name)) {
								if (info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg)) {
									return false;
								}
								if (info.init) {
									return false;
								}
								if (typeof info.getIndex == "function") {
									try {
										const indexedResult = info.getIndex(trigger, player, name);
										if (Array.isArray(indexedResult)) {
											if (!info.filter || indexedResult.some(indexedData => info.filter(trigger, player, name, indexedData))) {
												return true;
											}
										}
										if (typeof indexedResult == "number" && indexedResult > 0) {
											if (!info.filter || info.filter(trigger, player, name)) {
												return true;
											}
										}
										return false;
									} catch (e) {
										return false;
									}
								} else if (info.filter) {
									try {
										const bool = info.filter(trigger, player, name);
										if (!bool) {
											return false;
										}
									} catch (e) {
										return false;
									}
								}
								return true;
							}
						}
					};
					let skills = target.getStockSkills(true, true).filter(skill => checkTrigger(skill));
					if (!skills.length) {
						if (!_status.characterlist) {
							game.initCharacterList();
						}
						const list = _status.characterlist.filter(name => get.character(name).skills.some(skill => checkTrigger(skill)));//get.characterSurname(name).some(j => j[0] == "曹") &&
						if (!list.length) {
							player.chat("无将可用");
							return;
						}
						skills = get
							.character(list.randomGet())
							.skills.filter(i => checkTrigger(i))
							.randomGets(1);
					}
					player.addInvisibleSkill(skills);
					player.addTempSkill(`${event.name}_check`);
					player.markAuto(`${event.name}_check`, skills);
					const next = game.createEvent(`${event.name}_check`, false, trigger);
					next.player = player;
					next.skills = skills;
					trigger.next.remove(next);
					trigger.after.push(next);
					next.setContent(async (event, trigger, player) => {
						const { skills } = event;
						player.removeInvisibleSkill(skills);
						player.removeSkill("xinxhjkeming_check");
					});
				}
			},
			subSkill: {
				check: {
					charlotte: true,
					onremove: true,
					silent: true,
					trigger: { player: ["logSkillBegin", "useSkill"] },
					filter(event, player) {
						const info = get.info(event.skill);
						if (info && info.charlotte) {
							return false;
						}
						const skill = get.sourceSkillFor(event);
						return player.getStorage("xinxhjkeming_check").includes(skill);
					},
					async content(event, trigger, player) {
						const skill = get.sourceSkillFor(trigger);
						player.removeInvisibleSkill(skill);
						player.unmarkAuto(event.name, skill);
						if (!player.getStorage(event.name).length) {
							player.removeSkill(event.name);
						}
					},
				},
				effect: {
					charlotte: true,
					onremove: true,
					trigger: { global: ["logSkill", "useSkillAfter"] },
					intro: { content: "players" },
					forced: true,
					filter(event, player) {
						if (["global", "equip"].includes(event.type) || !player.getStorage("xinxhjkeming_effect").includes(event.player)) {
							return false;
						}
						let info = get.info(event.skill);
						if (info && info.charlotte) {
							return false;
						}
						const skill = get.sourceSkillFor(event);
						info = get.info(skill);
						const list = [skill];
						game.expandSkills(list);
						for (const i of list) {
							const info = get.info(i);
							if (!info || (!info.trigger && !info.enable) || info.silent) {
								return false;
							}
							const toArray = arr => {
								return Array.isArray(arr) ? arr : !arr ? [] : [arr];
							};
							const triggers = [...toArray(info.trigger?.player), ...toArray(info.trigger?.global), ...toArray(info.enable)];
							if (triggers.some(i => ["phaseZhunbei", "phaseJieshu", "phaseUse", "chooseToUse"].some(j => i.startsWith(j)))) {
								const evtx = event.log_event || event;
								const history = _status.globalHistory[_status.globalHistory.length - 1]["everything"].slice().reverse();
								for (const evt of history) {
									if (evt.player != event.player) {
										continue;
									}
									if (evt.name == "useCard") {
										if (evt == evtx) {
											return true;
										} else if (evt.getParent(evtx.name) == evtx) {
											return true;
										}
									}
									if (evt.name == "gain" && evt.getParent().name == "draw") {
										if (evt.getParent(evtx.name) == evtx) {
											return true;
										}
									}
									if (evt == evtx) {
										break;
									}
								}
							}
						}
						return false;
					},
					logTarget: "player",
					async content(event, trigger, player) {
						const {
							targets: [target],
						} = event;
						player.unmarkAuto(event.name, target);
						if (!player.getStorage(event.name).length) {
							player.removeSkill(event.name);
						}
						const evtx = trigger.log_event || trigger;
						const cards = [];
						const skill = get.sourceSkillFor(trigger);
						const history = _status.globalHistory[_status.globalHistory.length - 1]["everything"].slice().reverse();
						for (const evt of history) {
							if (evt.player != target) {
								continue;
							}
							if (evt.name == "useCard") {
								if (evt == evtx || (game.findSkill(evt) == skill && evt.getParent(evtx.name) == evtx)) {
									cards.push(evt.card);
								}
							}
							if (evt.name == "gain" && evt.getParent().name == "draw") {
								if (game.findSkill(evt) == skill && evt.getParent(evtx.name) == evtx) {
									cards.push(...evt.cards);
								}
							}
							if (evt == evtx) {
								break;
							}
						}
						const gain = [];
						const names = cards.map(card => get.name(card, false)).unique();
						for (let i = 0; i < Math.min(5, cards.length); i++) {
							const card = get.cardPile2(card => {
								return names.includes(get.name(card)) && !gain.includes(card);
							});
							if (card) {
								gain.push(card);
							} else {
								break;
							}
						}
						if (gain.length) {
							await player.gain({ cards: gain, animate: "gain2" });
						}
					},
				},
			},
		},
		//势辛宪英
		xinxhjpotjiejie: {
			global: "xinxhjpotjiejie_global",
			audio: "potjiejie",
			subSkill: {
				global: {
					audio: "potjiejie",
					enable: "phaseUse",
					filter(event, player) {
						if (player != _status.currentPhase) {
							return false;
						}
						if (!player.countCards("h") || player.hasSkill("xinxhjpotjiejie_used")) {
							return false;
						}
						return game.hasPlayer(current => current.hasSkill("xinxhjpotjiejie"));
					},
					filterTarget(card, player, target) {
						return target.hasSkill("xinxhjpotjiejie");
					},
					selectTarget() {
						if (
							game.countPlayer(current => {
								return current.hasSkill("xinxhjpotjiejie");
							}) > 1
						) {
							return 1;
						}
						return -1;
					},
					prompt() {
						const player = get.player(),
							targets = game.filterPlayer(current => {
								return current.hasSkill("xinxhjpotjiejie");
							});
						let list = get.translation(targets);
						if (targets.length > 1) {
							list += "中的一人";
						}
						if (targets.length == 1 && targets[0] == player) {
							return "观看自己手牌并选择花色执行对应效果";
						}
						return `令${list}观看你的手牌并选择花色执行效果`;
					},
					prepare(cards, player, targets) {
						targets[0].logSkill("xinxhjpotjiejie", [player]);
					},
					log: false,
					manualConfirm: true,
					async content(event, trigger, player) {
						const target = event.target;
						player.addTempSkill("xinxhjpotjiejie_used", "phaseUseAfter");
						//await target.viewHandcards(player);
						game.addCardKnower(player.getCards("h"), target);
						player.getHistory("custom").push({
							xinxhjpotjiejie: true,
							suits: player
								.getCards("h")
								.map(card => get.suit(card, player))
								.toUniqued(),
							target: target,
						});
						const list = get.addNewRowList(player.getCards("h"), "suit", player);
						const result = await target
							.chooseButton([
								[
									[[`诫节：请选择一个花色<div class="text center">若${get.translation(player)}手牌包含此花色，其本回合使用此花色的牌无次数限制，然后弃置其余花色的手牌，否则其获得此花色的一张牌</div>`], "addNewRow"],
									[
										dialog => {
											dialog.classList.add("fullheight");
											dialog.forcebutton = false;
											dialog._scrollset = false;
										},
										"handle",
									],
									list.map(item => [Array.isArray(item) ? item : [item], "addNewRow"]),
								],
							])
							.set("ai", button => {
								const { player, target } = get.event();
								const att = get.attitude(player, target);
								const { links } = button;
								const hs = target.getCards("h");
								if (att > 0) {
									if (!links.length) {
										return 2;
									}
									if (links.filter(card => card.name == "sha" && target.getUseValue(card, true, false)).length > 1 && hs.length - links.length < 3) {
										return 1;
									}
									return get.event().getRand();
								} else if (att <= 0) {
									if (!links.length) {
										return 0;
									}
									if (links.length < 2) {
										return 2;
									}
									if (links.filter(card => card.name == "sha" && target.getUseValue(card, true, false)).length < 2) {
										return 1;
									}
									return 0;
								}
							})
							.set("target", player)
							.forResult();
						if (result?.links?.length) {
							const [choice] = result.links;
							game.log(target, "选择了" + get.translation(choice));
							target.popup(choice);
							if (player.hasCard(card => get.suit(card, player) == choice, "h")) {
								const skill = "xinxhjpotjiejie_effect";
								player.markAuto(skill, [choice]);
								player.addTip(
									skill,
									`诫节${player
										.getStorage(skill)
										.sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a))
										.map(suit => get.translation(suit))
										.join("")}`
								);
								player.addTempSkill(skill);
								await player.modedDiscard(player.getCards("h", card => get.suit(card, player) != choice));
							} else {
								const card = get.cardPile2(card => {
									return get.suit(card) == choice;
								});
								if (card) {
									await player.gain(card, "gain2");
								}
							}
						}
						/* if (target.countMark("xinxhjpotjiejie_blocker") >= 2) {
							return;
						} */
						let getSuits = current =>
							current
								.getRoundHistory("custom", evt => {
									return evt?.xinxhjpotjiejie && evt.target == target;
								})
								.reduce((arr, evt) => arr.addArray(evt?.suits || []), []);
						const num = getSuits(player).length;
						if (!game.hasPlayer(current => current != player && getSuits(current).length >= num)) {
							target.addTempSkill("xinxhjpotjiejie_blocker", { global: "roundStart" });
							target.addMark("xinxhjpotjiejie_blocker", 1, false);
							await target.useSkill("xinxhjpotqingshi", [player]);
						}
					},
					ai: {
						order: 5,
						result: {
							player(player, target) {
								return get.attitude(player, target);
							},
						},
					},
				},
				blocker: {
					charlotte: true,
					onremove: true,
				},
				used: {
					charlotte: true,
				},
				effect: {
					charlotte: true,
					onremove(player, skill) {
						delete player.storage[skill];
						player.removeTip(skill);
					},
					mark: true,
					intro: {
						content: storage => `本回合使用${get.translation(storage)}牌无次数限制`,
					},
					mod: {
						cardUsable(card, player) {
							const list = player.getStorage("xinxhjpotjiejie_effect");
							const suit = get.suit(card);
							if (suit === "unsure" || list.includes(suit)) {
								return Infinity;
							}
						},
					},
				},
			},
		},
		xinxhjpotqingshi: {
			audio: 'potqingshi',
			logAudio(event, player, triggername, _, costResult) {
				let target;
				if (event.name == "useSkill") {
					target = event.targets[0];
				} else {
					target = costResult.targets[0];
				}
				if (player.getFriends(true).includes(target)) {
					return ["potqingshi1.mp3", "potqingshi2.mp3"];
				}
				return ["potqingshi3.mp3", "potqingshi4.mp3"];
			},
			trigger: {
				player: "damageEnd",
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt2(event.skill))
					.set("ai", target => {
						const player = get.player();
						if (player.getFriends(true).includes(target)) {
							return get.effect(player, { name: "draw" }, player, player) + get.effect(target, { name: "draw" }, player, player) > 0;
						}
						return get.effect(target, { name: "guohe_copy2" }, target, player) + get.effect(player, { name: "guohe_copy2" }, player, player) > 0;
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				if (player.getFriends(true).includes(target)) {
					await game.asyncDraw([player, target]);
				} else {
					//await player.chooseToDiscard(true, "he");
					await player.discardPlayerCard(target, "he", true);
				}
			},
		},
		//徐荣
		xinxhjxionghuo: {
			audio: 'xinfu_xionghuo',
			inherit: 'xinfu_xionghuo',
			filterTarget: lib.filter.notMe,
			prompt: '交给一名其他角色至多3枚“暴戾”标记',
			async content(event, trigger, player) {
				const target = event.target, str = `${get.translation(event.name)}：请选择交给${get.translation(target)}的“暴戾”标记数`;
				const markNum = player.countMark('xinfu_xionghuo');
				const options = ['1枚', '2枚', '3枚'].slice(0, Math.min(markNum, 3));
				const result = options.length > 1 ? await player.chooseControl(...options).set('prompt', str).forResult() : { index: 0 };
				if (typeof result?.index === 'number') {
					const num = result.index + 1;
					player.removeMark('xinfu_xionghuo', num);
					target.addMark('xinfu_xionghuo', num);
				}
			},
			group: ['xinfu_xionghuo_init', 'xinxhjxionghuo_damage', 'xinxhjxionghuo_effect'],
			subSkill: {
				effect: {
					audio: 'xinfu_xionghuo',
					trigger: { global: 'phaseUseBegin' },
					filter(event, player) {
						return event.player.countMark('xinfu_xionghuo') > 0 && event.player !== player;
					},
					line: false,
					forced: true,
					locked: false,
					logTarget: 'player',
					async content(event, trigger, player) {
						const target = trigger.player;
						const num = target.countMark('xinfu_xionghuo');
						const result = await player
							.chooseButton(
								[
									`###凶镬###对${get.translation(target)}执行至多${num}项，并令其移去等量“暴戾”标记`,
									[
										[
											["damage", `令其受到1点火焰伤害且本回合不能使用【杀】`],
											["lose", "令其失去1点体力且本回合手牌上限-1"],
											["gain", "获得其区域内两张牌"],
										],
										"textbutton",
									],
								],
								[1, num]
							)
							.set("targetx", target)
							.set("ai", button => {
								const { targetx, player } = get.event();
								switch (button.link) {
									case "damage":
										return get.damageEffect(targetx, player, player);
									case "lose":
										return get.damageEffect(targetx, player, player);
									case "gain":
										return get.effect(target, { name: "shunshou" }, player, player) * 2;
								}
							})
							.forResult();
						if (result?.bool && result.links?.length) {
							const { links } = result;
							const num1 = links.length;
							target.removeMark('xinfu_xionghuo', num1);
							player.line(target, 'fire');
							for (const link of links) {
								switch (link) {
									case "gain": {
										if (target.countGainableCards(player, 'hej')) {
											await player.gainPlayerCard(target, 'hej', 2, true);
										}
										break;
									}
									case "damage": {
										await target.damage('fire');
										target.addTempSkill('xinxhjxionghuo_disable');
										target.markAuto('xinxhjxionghuo_disable', [player]);
										break;
									}
									case "lose": {
										await target.loseHp();
										target.addMark('xinfu_xionghuo_low', 1, false);
										target.addTempSkill('xinfu_xionghuo_low');
										break;
									}
								}
							}
						}
						await game.delayx();
					},
				},
				damage: {
					audio: "xinfu_xionghuo",
					trigger: {
						source: "damageBegin1",
					},
					filter(event, player) {
						return event.player.countMark("xinfu_xionghuo") > 0 && event.player != player;
					},
					forced: true,
					locked: false,
					logTarget: "player",
					async content(event, trigger, player) {
						trigger.num++;
					},
				},
				disable: {
					mod: {
						playerEnabled(card, player, target) {
							if (card.name == "sha") {//&& player.getStorage("xinfu_xionghuo_disable").includes(target)
								return false;
							}
						},
					},
					charlotte: true,
					onremove: true,
					mark: true,
					marktext: "禁",
					intro: {
						content: "不能使用【杀】",
					},
				},
			},
		},
		xinxhjshajue: {
			audio: 'xinfu_shajue',
			inherit: 'xinfu_shajue',
			filter(event, player) {
				return true;
			},
			logTarget: 'player',
			async content(event, trigger, player) {
				player.addMark('xinfu_xionghuo', 1);
				if (trigger.player.hp < 0) {
					player.addMark('xinfu_xionghuo', 1);
					const cards = trigger.getParent().cards;
					if (get.itemtype(cards) === 'cards' && cards.someInD('od')) await player.gain(cards.filterInD('od'), 'gain2');
				}
			},
			ai: { combo: ['xinfu_xionghuo', 'xinxhjxionghuo'] },
		},
		//谋徐盛
		xinxhjsbqinqiang: {
			locked: false,
			aiOrder(player, card, num) {
				if (typeof card !== "object" || player.getStorage("xinxhjsbqinqiang_used").length > 1) {
					return;
				}
				const evt = player.getLastUsed();
				if (evt?.card && get.color(card) == get.color(evt.card)) {
					return num + 10;
				}
			},
			getNum(event, player) {
				const color = get.color(event.card);
				let num = 1;
				const history = player.getHistory("useCard", () => true, event);
				for (let i = history.length - 2; i >= 0; i--) {
					const evt = history[i];
					const colorx = get.color(evt.card);
					if (colorx === color) {
						num++;
					} else {
						break;
					}
				}
				return num;
			},
			audio: 'dcsbqinqiang',
			trigger: { player: "useCard" },
			filter(event, player) {
				if (
					!event.cards ||
					!player.hasHistory("lose", evt => {
						const evtx = evt.relatedEvent || evt.getParent();
						return evtx == event && evt.hs.length > 0;
					})
				) {
					return false;
				}
				const num = get.info("xinxhjsbqinqiang").getNum(event, player);
				if (!num) {
					return false;
				}
				return player.getStorage("xinxhjsbqinqiang_used").length < 2;
			},
			async cost(event, trigger, player) {
				const num = get.info(event.skill).getNum(trigger, player);
				const choices = [];
				const choiceList = [`令${get.translation(trigger.card)}伤害+${num}`, `摸${get.cnNumber(num)}张牌`];
				if (get.is.damageCard(trigger.card) && !player.getStorage("xinxhjsbqinqiang_used").includes("选项一")) {
					choices.push("选项一");
				} else {
					choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
				}
				if (!player.getStorage("xinxhjsbqinqiang_used").includes("选项二")) {
					choices.push("选项二");
				} else {
					choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
				}
				if (!choices.length) {
					return;
				}
				choices.push("cancel2");

				const result = await player
					.chooseControl({
						prompt: "勤强：你可以选择一项",
						controls: choices,
						choiceList,
						ai() {
							const { controls, numx, player } = get.event();
							const evt = get.event().getTrigger();
							if (!controls.includes("选项二")) {
								if (controls.includes("选项一") && evt.targets?.some(target => get.effect(target, evt.card, player, player) > 0)) {
									return "选项一";
								}
								return "cancel2";
							} else {
								if (!player.hasCards("h", card => get.color(card) == get.color(evt.card) && player.hasValueTarget(card, null, true))) {
									return "选项二";
								}
								return "cancel2";
							}
						},
					})
					.set("numx", num)
					.forResult();

				event.result = {
					bool: result.control !== "cancel2",
					cost_data: result.control,
				};
			},
			async content(event, trigger, player) {
				const control = event.cost_data;
				player.addTempSkill(event.name + "_used");
				player.markAuto(event.name + "_used", [control]);
				const str = control === "选项一" ? "加伤" : "摸牌";
				player.popup(str);
				game.log(player, "选择了", "#g【勤强】", "的", "#y" + str + "项");
				const num = get.info(event.name).getNum(trigger, player);
				if (control === "选项一") {
					if (typeof trigger.baseDamage != "number") {
						trigger.baseDamage = 1;
					}
					trigger.baseDamage += num;
				} else if (control == "选项二") {
					await player.draw(num);
				}
			},
			subSkill: {
				used: {
					charlotte: true,
					onremove: true,
				},
			},
		},
		xinxhjsbyizhen: {
			audio: 'dcsbyizhen',
			trigger: { player: "damageEnd" },
			filter(event, player) {
				return event.source?.isIn() && event.source !== player && event.source.hasCards("h") && player.hasCards("h");
			},
			check(event, player) {
				const source = event.source;
				return get.attitude(player, source) < 0;
			},
			logTarget: "source",
			async content(event, trigger, player) {
				const target = event.targets[0],
					targets = [player, target];
				const map = await game.chooseAnyOL(targets, get.info(event.name).discardPlayerCard, [targets]).forResult();
				const cards1 = [];
				const cards2 = [];
				for (const current of targets) {
					const result = map.get(current);
					if (result?.cards?.length) {
						if (current == player) {
							await target.modedDiscard(result.cards).set("discarder", player);
							cards2.addArray(result.cards);
						} else {
							await player.modedDiscard(result.cards).set("discarder", target);
							cards1.addArray(result.cards);
						}
					}
				}
				if (cards1.length > 0 && cards2.length > 0 && (get.color(cards1[0]) == get.color(cards2[0]) || get.type2(cards1[0]) == get.type2(cards2[0]))) {
					const cards = [...cards1, ...cards2].filterInD("d");
					if (cards.length) {
						await player.gain({
							cards,
							animate: "gain2",
						});
					}
				}
			},
			discardPlayerCard(player, targets, eventId) {
				const target = targets[0] == player ? targets[1] : targets[0];
				return player
					.discardPlayerCard(`疑阵：观看${get.translation(target)}的手牌并弃置其中一张`, "h", "visible", true, target)
					.set("chooseonly", true)
					.set("ai", button => {
						const { player, target } = get.event();
						return get.value(button.link);
					})
					.set("id", eventId)
					.set("_global_waiting", true);
			},
		},
		//曹不兴
		xinxhjmoying: {
			audio: 'moying',
			trigger: {
				player: "loseAfter",
				global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
			},
			filter(event, player) {
				if (player == _status.currentPhase || (event.relatedEvent || event.getParent())?.name == "useCard") {
					return false;
				}
				const evt = event.getl(player);
				return evt && evt.cards2 && evt.cards2.length == 1
					;//["equip", "trick",'basic'].includes(get.type2(evt.cards2[0], evt.type == "discard" && evt.hs.includes(evt.cards2[0]) ? player : false))
			},
			usable: 1,
			async cost(event, trigger, player) {
				const number = trigger.getl(player).cards2[0].number;
				const numbers = [number - 2, number - 1, number, number + 1, number + 2].filter(function (number) {
					return number >= 1 && number <= 13;
				});
				const suits = lib.suit.slice();
				const result = await player
					.chooseButton([get.prompt2("xinxhjmoying"), `<div class="text center">花色</div>`, [suits.map(suit => [suit, get.translation(suit)]), "tdnodes"], `<div class="text center">点数</div>`, [numbers, "tdnodes"]], 2)
					.set("filterButton", button => {
						const selected = ui.selected.buttons;
						if (!selected.length) {
							return true;
						}
						return typeof button.link != typeof selected[0].link;
					})
					.set("ai", button => {
						return Math.random();
					})
					.forResult();
				if (result?.links?.length) {
					const links = result.links;
					if (!suits.includes(links[0])) {
						links.reverse();
					}
					event.result = {
						bool: true,
						cost_data: [links[0], links[1]],
					};
				}
			},
			async content(event, trigger, player) {
				const {
					cost_data: [suit, number],
				} = event;
				const cards = [];
				for (let i = 0; i < ui.cardPile.childNodes.length; i++) {
					const card = ui.cardPile.childNodes[i];
					if (get.suit(card) == suit && get.number(card) == number) {
						cards.push(card);
					}
				}
				if (cards.length) {
					player.gain(cards, "gain2");
				}
			},
		},
		xinxhjjuanhui: {
			audio: 'juanhui',
			trigger: { player: "phaseJieshuBegin" },
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt("xinxhjjuanhui"), lib.filter.notMe, "选择记录一名其他角色使用过的牌")
					.set("ai", function (target) {
						if (target.isTurnedOver() || target.hasJudge("lebu")) {
							return Math.random();
						}
						return (1 + target.countCards("h")) * 2 + Math.random();
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const [target] = event.targets;
				//player.storage.xinxhjjuanhui2 = target;
				player.setStorage('xinxhjjuanhui2', target);
				player.storage.xinxhjjuanhui3 = [];
				player.addSkill("xinxhjjuanhui2");
			},
		},
		xinxhjjuanhui2: {
			charlotte: true,
			mark: true,
			mod: {
				cardUsable(card) {
					if (card.name == "sha" && _status.event.skill == "xinxhjjuanhui2_backup") {
						return Infinity;
					}
				},
			},
			intro: {
				markcount(storage, player) {
					return player.getStorage("xinxhjjuanhui3").length;
				},
				mark(dialog, storage, player) {
					dialog.addText("记录目标");
					dialog.addSmall([storage]);
					var vcard = player.getStorage("xinxhjjuanhui3");
					if (vcard.length) {
						dialog.addText("记录卡牌");
						dialog.addSmall([vcard, "vcard"]);
					}
				},
				content(storage, player) {
					var str = "记录目标：" + get.translation(storage);
					var vcard = player.getStorage("xinxhjjuanhui3");
					if (vcard.length) {
						str += "<br>记录卡牌：";
						for (var i of vcard) {
							if (i[2] == "sha" && i[3]) {
								str += get.translation(i[3]);
							}
							str += get.translation(i[2]);
							str += "、";
						}
						str = str.slice(0, str.length - 1);
					}
					return str;
				},
			},
			onremove(player) {
				delete player.storage.xinxhjjuanhui2;
				delete player.storage.xinxhjjuanhui3;
			},
			group: "xinxhjjuanhui3",
			enable: "phaseUse",
			sourceSkill: "xinxhjjuanhui",
			filter(event, player) {
				return player.getStorage("xinxhjjuanhui3").length > 0 && player.countCards("hs") > 0;
			},
			chooseButton: {
				dialog(event, player) {
					return ui.create.dialog("绢绘", [player.getStorage("xinxhjjuanhui3"), "vcard"], "hidden");
				},
				filter(button, player) {
					return lib.filter.cardEnabled(
						{
							name: button.link[2],
							nature: button.link[3],
						},
						player,
						_status.event.getParent()
					);
				},
				check(button) {
					var player = _status.event.player;
					var card = {
						name: button.link[2],
						nature: button.link[3],
					};
					if (player.getUseValue(card) > 0) {
						return get.order(card);
					}
					return -1;
				},
				backup(links, player) {
					return {
						audio: "xinxhjjuanhui",
						popname: true,
						filterCard: true,
						position: "hs",
						viewAs: {
							name: links[0][2],
							nature: links[0][3],
						},
						check(card) {
							return 6 - get.value(card);
						},
						precontent() {
							var card = event.result.card;
							if (card.name == "sha") {
								event.getParent().addCount = false;
							}
							var vcard = player.storage.xinxhjjuanhui3;
							for (var i = 0; i < vcard.length; i++) {
								if (vcard[i][2] == card.name) {
									vcard.splice(i--, 1);
								}
							}
							if (vcard.length) {
								player.markSkill("xinxhjjuanhui2");
							} else {
								player.unmarkSkill("xinxhjjuanhui2");
								event.getParent().xinxhjjuanhui = true;
							}
						},
					};
				},
				prompt(links, player) {
					return "将一张手牌当做" + (links[0][2] == "sha" && links[0][3] ? get.translation(links[0][3]) : "") + get.translation(links[0][2]) + "使用";
				},
			},
			ai: {
				order(item, player) {
					var muniu = player.getStorage("xinxhjjuanhui3");
					var order = 0;
					for (var i = 0; i < muniu.length; i++) {
						var card = { name: muniu[i][2], nature: muniu[i][3] };
						if (player.getUseValue(card) > 0) {
							var order2 = get.order(card);
							if (order2 > order) {
								order = order2;
							}
						}
					}
					return order + 0.1;
				},
				result: {
					player: 1,
				},
			},
		},
		xinxhjjuanhui3: {
			charlotte: true,
			firstDo: true,
			trigger: {
				global: "useCard2",
				player: ["phaseUseEnd", "phaseUseSkipped", "useCardAfter"],
			},
			silent: true,
			sourceSkill: "xinxhjjuanhui",
			filter(event, player, name) {
				if (event.name == "phaseUse") {
					return true;
				} else if (name == "useCardAfter") {
					return event.getParent().xinxhjjuanhui;
				}
				return (
					event.player == player.storage.xinxhjjuanhui2 &&
					event.player.isPhaseUsing() &&
					["basic", "trick"].includes(get.type(event.card)) &&
					player.getStorage("xinxhjjuanhui3").filter(function (vcard) {
						return vcard[2] == event.card.name;
					}).length == 0
				);
			},
			async content(event, trigger, player) {
				if (trigger.name == "phaseUse") {
					player.removeSkill("xinxhjjuanhui2");
				} else if (event.triggername == "useCardAfter") {
					await player.recover();
					await player.draw(3);
				} else {
					var vcard = [get.type(trigger.card), "", trigger.card.name];
					if (game.hasNature(trigger.card)) {
						vcard.push(get.nature(trigger.card));
					}
					player.storage.xinxhjjuanhui3.push(vcard);
					player.markSkill("xinxhjjuanhui2");
				}
			},
		},
		//马忠
		xinxhjfuman: {
			audio: "fuman",
			enable: "phaseUse",
			filterTarget(card, player, target) {
				return !player.getStorage("xinxhjfuman_used").includes(target);
			},
			discard: false,
			lose: false,
			delay: false,
			filterCard: true,
			position: 'he',
			check(card) {
				/* if (card.name = 'sha'){
					return 10;
				}else if(player.hasUseTarget(card)) {
					return 8;
				} */
				return 5 - get.useful(card);
			},
			filter(event, player) {
				return (
					player.countCards("he") > 0 &&
					game.hasPlayer(function (current) {
						return lib.skill.xinxhjfuman.filterTarget(null, player, current);
					})
				);
			},
			async content(event, trigger, player) {
				const { cards, target } = event;
				player.addTempSkill(`xinxhjfuman_used`, "phaseChange");
				player.markAuto(`xinxhjfuman_used`, target);
				/* const next = player.give(cards, target);
				next.gaintag.add('xinxhjfuman');
				await next; */
				if (target == player) {
					for (const card of cards) {
						card.addGaintag('xinxhjfuman');
					}
				} else {
					const next = player.give(cards, target);
					next.gaintag.add('xinxhjfuman');
					await next;
				}
				target.addSkill(`xinxhjfuman2`);
			},
			ai: {
				order: 10,
				result: {
					target(player, target) {
						return 1;
					},
				},
			},
			group: "xinxhjfuman_draw",
			subSkill: {
				used: {
					charlotte: true,
					onremove: true,
					intro: {
						content: `已发动过的目标：$`,
					},
				},
				draw: {
					audio: "fuman",
					trigger: { global: ["useCardAfter", "respondAfter"] },
					filter(event, player) {
						return event.player.getHistory("lose", function (evt) {
							if ((evt.relatedEvent || evt.getParent()) != event) {
								return false;
							}
							for (let i in evt.gaintag_map) {
								if (evt.gaintag_map[i].includes("xinxhjfuman")) {
									return true;
								}
							}
							return false;
						}).length;
					},
					forced: true,
					logTarget: "player",
					async content(event, trigger, player) {
						/* await player.draw(
							trigger.player.getHistory("sourceDamage", (evt) => {
								return evt.card == trigger.card;
							}).length
								? 2
								: 1
						); */
						let num = trigger.player.getHistory("sourceDamage", (evt) => {
							return evt.card == trigger.card;
						}).length
							? 2
							: 1;
						await game.asyncDraw([player, trigger.player].sortBySeat(), num);
						//if (num == 2) {
						let target = trigger.player;
						player.addTempSkill("xinxhjfuman_effect");
						const card = trigger.cards[0],
							cardx = get.autoViewAs({
								name: get.name(card, target),
								nature: get.nature(card, target),
								suit: get.suit(card, target),
								number: get.number(card, target),
								isCard: true,
								storage: { xinxhjfumanx: true },
							});
						await target.chooseUseTarget(cardx, false, false);
						/* await target
							.chooseUseTarget({
								cardx,
								forced: false,
								addCount: false,
								nodistance: false,
							}) */
						//}
					},
				},
				effect: {
					charlotte: true,
					mark: true,
					trigger: {
						global: "dying",
					},
					filter(event, player) {
						return event.reason?.card?.storage?.xinxhjfumanx;// && event.reason.getParent().player == player
					},
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						const result = await player.chooseCard(get.prompt2('xinxhjfuman', trigger.source), 'he')
							.set('ai', card => {
								return 7 - get.value(card);
							}
							).forResult();
						if (result.bool && result.cards?.length) {
							const { cards } = result;
							const target = trigger.source;
							player.addTempSkill(`xinxhjfuman_used`, "phaseChange");
							player.markAuto(`xinxhjfuman_used`, target);
							if (target == player) {
								for (const card of cards) {
									card.addGaintag('xinxhjfuman');
								}
							} else {
								const next = player.give(cards, target);
								next.gaintag.add('xinxhjfuman');
								await next;
							}
							target.addSkill(`xinxhjfuman2`);
						}

					},
				}
			},
		},
		xinxhjfuman2: {
			charlotte: true,
			inherit: "nocount",
			filter(event, player) {
				return (
					event.addCount !== false &&
					player.hasHistory("lose", evt => {
						return (
							(evt.relatedEvent || evt.getParent()) == event &&
							evt.hs.length &&
							Object.values(evt.gaintag_map).flat().includes("xinxhjfuman")
						);
					})
				);
			},
			mod: {
				cardUsable(card, player) {
					if (card.storage?.xinxhjfumanx) return Infinity;
				},
				aiOrder(player, card, num) {
					if (get.itemtype(card) == "card" && card.hasGaintag("xinxhjfuman")) {
						return num + 5;
					}
				},
				cardname(card, player) {
					if (get.itemtype(card) == "card" && card.hasGaintag("xinxhjfuman")) {
						return "sha";
					}
				},
				cardnature(card, player) {
					if (get.itemtype(card) == "card" && card.hasGaintag("xinxhjfuman")) {
						return "fire";
					}
				},
				cardUsable(card) {
					if (get.number(card) === "unsure" || card.cards?.some(card => card.hasGaintag("xinxhjfuman"))) {
						return Infinity;
					}
				},
				targetInRange(card) {
					if (!card || !Array.isArray(card.cards)) {
						return
					}
					for (let i of card.cards) {
						if (i && get.itemtype(i) == "card" && typeof i.hasGaintag === "function" && i.hasGaintag("xinxhjfuman")) {
							return true;
						}
					}
					return;
				},
			},
		},
		//郑浑
		xinxhjqiangzhi: {
			audio: 'dcqiangzhi',
			enable: "phaseUse",
			usable: 1,
			filterTarget(card, player, target) {
				if (target == player) {
					return false;
				}
				return target.countDiscardableCards(player, "he") + player.countDiscardableCards(player, "he") >= 3;
			},
			async content(event, trigger, player) {
				const target = event.target;
				if (target.countDiscardableCards(player, "he") + player.countDiscardableCards(player, "he") < 3) {
					return;
				}
				const dialog = [];
				dialog.push("强峙：弃置你与" + get.translation(target) + "的共计三张牌");
				if (player.countCards("h")) {
					dialog.addArray(['<div class="text center">你的手牌</div>', player.getCards("h")]);
				}
				if (player.countCards("e")) {
					dialog.addArray(['<div class="text center">你的装备</div>', player.getCards("e")]);
				}
				if (target.countCards("h")) {
					dialog.add('<div class="text center">' + get.translation(target) + "的手牌</div>");
					if (player.hasSkillTag("viewHandcard", null, target, true)) {
						dialog.push(target.getCards("h"));
					} else {
						dialog.push([target.getCards("h"), "blank"]);
					}
				}
				if (target.countCards("e")) {
					dialog.addArray(['<div class="text center">' + get.translation(target) + "的装备</div>", target.getCards("e")]);
				}
				const result = await player
					.chooseButton(3, true)
					.set("createDialog", dialog)
					.set("filterButton", button => {
						if (!lib.filter.canBeDiscarded(button.link, _status.event.player, get.owner(button.link))) {
							return false;
						}
						return true;
					})
					.set("filterOk", () => {
						return ui.selected.buttons.length == 3;
					})
					.set("ai", button => {
						const player = _status.event.player;
						const target = _status.event.getParent().target;
						const card = button.link;
						if (get.owner(card) == player) {
							if (_status.event.damage) {
								return 15 - get.value(card);
							}
							if (player.hp >= 3 || get.damageEffect(player, target, player) >= 0 || (player.hasSkill("xinxhjpitian") && player.getHandcardLimit() - player.countCards("h") >= 1 && player.hp > 1)) {
								return 0;
							}
							if (ui.selected.buttons.length == 0) {
								return 10 - get.value(card);
							}
							return 0;
						} else {
							if (_status.event.damage) {
								return 0;
							}
							return -(get.sgnAttitude(player, target) || 1) * get.value(card);
						}
					})
					.set(
						"damage",
						get.damageEffect(target, player, player) > 10 &&
						player.countCards("he", card => {
							return lib.filter.canBeDiscarded(card, player, player) && get.value(card) < 5;
						}) >= 3
					)
					.forResult();
				if (!result?.bool) {
					return;
				}
				const links = result.links;
				const list1 = [];
				const list2 = [];
				const players = [player, target];
				for (const card of links) {
					if (get.owner(card) == player) {
						list1.push(card);
					} else {
						list2.push(card);
					}
				}
				if (list1.length && list2.length) {
					await game
						.loseAsync({
							lose_list: [
								[player, list1],
								[target, list2],
							],
							discarder: player,
						})
						.setContent("discardMultiple");
				} else if (list2.length) {
					await target.discard(list2);
				} else {
					await player.discard(list1);
				}
				if (list1.length >= 3 || list2.length >= 3) {
					if (list2.length >= 3) {
						players.reverse();
					}
					players[0].line(players[1]);
					await players[1].damage(players[0]);
				}
			},
			ai: {
				expose: 0.2,
				order: 4,
				result: {
					target(player, target) {
						return (get.effect(target, { name: "guohe_copy2" }, player, target) / 2) * (target.countDiscardableCards(player, "he") >= 2 ? 1.25 : 1) + get.damageEffect(target, player, target) / 3;
					},
				},
			},
		},
		xinxhjpitian: {
			audio: "dcpitian",
			trigger: {
				player: ["loseAfter", "damageEnd"],
				global: "loseAsyncAfter",
			},
			forced: true,
			locked: false,
			group: "xinxhjpitian_draw",
			filter(event, player) {
				if (event.name == "damage") {
					return true;
				}
				return event.type == "discard" && event.getl(player).cards2.length > 0;
			},
			async content(event, trigger, player) {
				player.addMark("xinxhjpitian_handcard", trigger.num || trigger.getl(player).cards2.length, false);
				player.addSkill("xinxhjpitian_handcard");
				game.log(player, "的手牌上限", "#y+1");
			},
			subSkill: {
				draw: {
					audio: "dcpitian",
					trigger: { player: ["phaseJieshuBegin", "damageEnd"] },
					lastDo: true,
					usable: 1,
					filter(event, player) {
						return player.countCards("h") < player.getHandcardLimit();
					},
					prompt2(event, player) {
						return "摸" + get.cnNumber(Math.min(5, player.getHandcardLimit() - player.countCards("h"))) + "张牌";
					},
					check(event, player) {
						return player.getHandcardLimit() - player.countCards("h") > Math.min(2, player.hp - 1);
					},
					async content(event, trigger, player) {
						const num = Math.min(5, player.getHandcardLimit() - player.countCards("h"));
						if (num > 0) {
							await player.draw(num);
						}
						/* player.removeMark("xinxhjpitian_handcard", player.countMark("xinxhjpitian_handcard"), false);
						game.log(player, "重置了", "#g【辟田】", "增加的手牌上限"); */
					},
				},
				handcard: {
					markimage: "image/card/handcard.png",
					intro: {
						content(storage, player) {
							return "手牌上限+" + storage;
						},
					},
					charlotte: true,
					mod: {
						maxHandcard(player, num) {
							return num + player.countMark("xinxhjpitian_handcard");
						},
					},
				},
			},
			ai: {
				effect: {
					target(card, player, target) {
						if (get.tag(card, "discard")) {
							return 0.9;
						}
						if (get.tag(card, "damage")) {
							return 0.95;
						}
					},
				},
			},
		},
		//威曹丕
		xinxhjdianlun: {
			audio: 'dcdianlun',
			enable: "phaseUse",
			usable: 1,
			filter(event, player) {
				return player.countDiscardableCards(player, "h");
			},
			filterCard(card, player) {
				const cards = ui.selected?.cards.slice();
				cards.push(card);
				if (cards.length > 2) {
					const nums = cards.map(card => get.number(card, player)).sort((a, b) => a - b);
					const diffs = [];
					for (let i = 1; i < nums.length; i++) {
						diffs.add(nums[i] - nums[i - 1]);
					}
					if (diffs.length != 1) {
						return false;
					}
				}
				return lib.filter.cardDiscardable(card, player, "xinxhjdianlun");
			},
			complexCard: true,
			selectCard: [1, Infinity],
			check(card) {
				return 7 - get.value(card);
			},
			async content(event, trigger, player) {
				let num = event.cards?.length;
				if (player.hasSkill(event.name + "_double")) {
					num *= 2;
				}
				player.addTempSkill(event.name + "_effect");
				const next = player.draw(num);
				next.gaintag.add(event.name);
				await next;
			},
			ai: {
				order: 10,
				result: {
					player: 1,
				},
			},
			subSkill: {
				effect: {
					onremove(player) {
						player.removeGaintag("xinxhjdianlun");
					},
					charlotte: true,
					forced: true,
					popup: false,
					mod: {
						cardUsable(card) {
							if (get.number(card) === "unsure" || card.cards?.some(card => card.hasGaintag("xinxhjdianlun"))) {
								return Infinity;
							}
						},
						targetInRange(card) {
							if (get.number(card) === "unsure" || card.cards?.some(card => card.hasGaintag("xinxhjdianlun"))) {
								return true;
							}
						},
					},
					trigger: {
						player: "useCard1",
					},
					filter(event, player) {
						return (
							event.addCount !== false &&
							player.hasHistory("lose", evt => {
								if ((evt.relatedEvent || evt.getParent()) !== event) {
									return false;
								}
								return Object.values(evt.gaintag_map).flat().includes("xinxhjdianlun");
							})
						);
					},
					firstDo: true,
					content() {
						trigger.addCount = false;
						const stat = player.getStat().card,
							name = trigger.card.name;
						if (typeof stat[name] === "number") {
							stat[name]--;
						}
					},
				},
				double: { charlotte: true },
			},
		},
		xinxhjjiwei: {
			audio: 'dcjiwei',
			global: ["xinxhjjiwei_global"],
			subSkill: {
				global: {
					enable: "phaseUse",
					filter(event, player) {
						return game.hasPlayer(target => target != player && target.hasSkill("xinxhjjiwei"));
					},
					filterCard: true,
					filterTarget(card, player, target) {
						return target != player && target.hasSkill("xinxhjjiwei");
					},
					lose: false,
					discard: false,
					delay: false,
					log: false,
					line: false,
					usable: 1,
					check(card) {
						return 6 - get.value(card);
					},
					async precontent(event, trigger, player) {
						event.result.targets[0].logSkill("xinxhjjiwei", player);
					},
					prompt: `交给拥有〖极威〗的角色一张手牌并摸一张牌，然后其可令你发动一次至多弃置三张牌的〖典论〗`,
					async content(event, trigger, player) {
						const cards = event.cards,
							target = event.targets[0];
						await player.give(cards, target);
						await player.draw();
						const result1 = await target
							.chooseBool(`极威：是否令${get.translation(player)}发动一次至多弃置三张牌的〖典论〗`)
							.set("ai", () => get.attitude(get.player(), get.event().getParent().player) > 0)
							.forResult();
						if (!result1?.bool) {
							target.popup("拒绝");
							return;
						}
						target.popup("同意");
						const result2 = await player
							.chooseToDiscard(`###典论###${lib.translate["xinxhjdianlun_infox"]}`, [1, 3], true, "chooseonly")
							.set("filterCard", get.info("xinxhjdianlun").filterCard)
							.set("complexCard", true)
							.set("ai", card => 7 - get.value(card))
							.forResult();
						if (result2?.bool && result2.cards?.length) {
							await player.useSkill("xinxhjdianlun", result2.cards).set("addCount", false);
						}
					},
					ai: {
						order: 10,
						result: {
							target(player, target) {
								return 1;
							},
						},
					},
				},
			},
		},
		xinxhjsugang: {
			audio: 'dcsugang',
			trigger: { player: "phaseUseBegin" },
			async content(event, trigger, player) {
				const result = await player
					.judge()
					.set("callback", () => {
						const player = get.event().getParent(2).player,
							card = get.event().judgeResult.card;
						if (get.position(card, true) == "o") {
							player.gain(card, "gain2").gaintag.add("xinxhjsugang_viewAs");
						}
						player.when({ global: "phaseAfter" }).step(async () => {
							player.removeGaintag("xinxhjsugang_viewAs");
						});
					})
					.forResult();
				if (!result?.card) {
					return;
				}
				const card = result.card,
					num = get.number(card);
				const resultx = await player
					.chooseButton(
						[
							`肃纲：请选择至多两项`,
							[
								[
									["viewAs", `${get.translation(card)}本回合可以当任意伤害牌使用`],
									["debuff", `展示一张手牌，然后本回合所有其他角色均只能使用${get.translation(card)}与展示牌点数之间的手牌`],
									["buff", `本回合获得〖行殇〗且〖典论〗中的“等量”改为“两倍”`],
								],
								"textbutton",
							],
						],
						true,
						[1, 2]
					)
					.set("ai", button => {
						switch (button.link) {
							case "viewAs":
							case "buff":
								return 5 + Math.random();
							case "debuff":
								return 10;
						}
					})
					.forResult();
				if (resultx?.links?.length) {
					const links = resultx.links,
						skill = event.name;
					if (links.includes("viewAs")) {
						game.log(player, "选择了", "#y选项一");
						player.addTempSkill(skill + "_viewAs");
					}
					if (links.includes("debuff")) {
						game.log(player, "选择了", "#y选项二");
						if (player.countCards("h")) {
							const resulty = await player
								.chooseCard(`肃纲：请展示一张手牌`, true)
								.set("num", num)
								.set("ai", card => {
									return -Math.abs(get.number(card, get.player()) - get.event().num);
								})
								.forResult();
							if (resulty?.cards) {
								const cardx = resulty.cards[0],
									name = skill + "_debuff";
								await player.showCards(cardx, `${get.translation(player)}发动【肃纲】展示的牌`);
								const range = [num, get.number(cardx, player)].sort((a, b) => a - b);
								player.line(game.filterPlayer(), "yellow");
								for (const target of game.filterPlayer(current => current !== player)) {
									let storage = target.getStorage(name);
									if (!storage.length) {
										storage = range;
									} else {
										storage = storage
											.concat(range)
											.sort((a, b) => a - b)
											.slice(1, 3);
									}
									target.setStorage(name, storage);
									target.addTempSkill(name);
								}
							}
						}
					}
					if (links.includes("buff")) {
						game.log(player, "选择了", "#y选项三");
						await player.addTempSkills(["rexingshang"]);
						player.addTempSkill("xinxhjdianlun_double");
					}
				}
			},
			derivation: "rexingshang",
			subSkill: {
				viewAs_backup: {},
				viewAs: {
					enable: "phaseUse",
					filter(event, player) {
						return player.countCards("h", card => card.hasGaintag("xinxhjsugang_viewAs")) > 0;
					},
					chooseButton: {
						dialog(event, player) {
							const list = get.inpileVCardList(info => {
								if (info[0] == "delay") {
									return false;
								}
								return get.tag({ name: info[2] }, "damage");
							});
							return ui.create.dialog("肃纲", [list, "vcard"]);
						},
						filter(button, player) {
							return get
								.event()
								.getParent()
								.filterCard(get.autoViewAs({ name: button.link[2], nature: button.link[3] }, "unsure"), player, get.event().getParent());
						},
						check(button) {
							var player = get.player();
							if (player.countCards("hs", button.link[2]) > 0) {
								return 0;
							}
							var effect = player.getUseValue(button.link[2]);
							if (effect > 0) {
								return effect;
							}
							return 0;
						},
						backup(links, player) {
							return {
								// filterCard: true,
								audio: "xinxhjsugang",
								filterCard: card => card.hasGaintag("xinxhjsugang_viewAs"),
								popname: true,
								check(card) {
									return 7 - get.value(card);
								},
								viewAs: { name: links[0][2], nature: links[0][3] },
							};
						},
						prompt(links, player) {
							return "将「肃纲」牌当做" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "使用";
						},
					},
					ai: {
						order: 7,
						result: {
							player: 1,
						},
					},
				},
				debuff: {
					charlotte: true,
					mark: true,
					intro: {
						markcount(storage, player) {
							if (!storage) {
								return;
							}
							return `${get.strNumber(storage[0])}${get.strNumber(storage[1])}`;
						},
						content(storage, player) {
							if (!storage) {
								return `无事发生`;
							}
							return `只能使用点数在[${storage[0]},${storage[1]}]区间的手牌`;
						},
					},
					onremove: true,
					ai: {
						save: true,
					},
					mod: {
						cardEnabled(card, player) {
							const num = get.number(card, player),
								range = player.storage["xinxhjsugang_debuff"],
								hs = player.getCards("h"),
								cards = card.cards;
							if (num === "unsure" || !range?.length) {
								return;
							}
							if (!cards?.length || cards?.some(cardx => !hs.includes(cardx))) {
								return false;
							}
							if (!cards.some(cardx => !cardx.hasGaintag("xinxhjdianlun"))) {
								return;
							}
							if (typeof num != "number" || num < range[0] || num > range[1]) {
								return false;
							}
						},
						cardSavable(card, player) {
							const num = get.number(card, player),
								range = player.storage["xinxhjsugang_debuff"],
								hs = player.getCards("h"),
								cards = card.cards;
							if (num === "unsure" || !range?.length) {
								return;
							}
							if (!cards?.length || cards?.some(cardx => !hs.includes(cardx))) {
								return false;
							}
							if (!cards.some(cardx => !cardx.hasGaintag("xinxhjdianlun"))) {
								return;
							}
							if (typeof num != "number" || num < range[0] || num > range[1]) {
								return false;
							}
						},
					},
				},
			},
		},
		//诸葛京
		xinxhjyanzuo: {
			audio: 'dcyanzuo',
			enable: "phaseUse",
			usable(skill, player) {
				return 1 + player.countMark("xinxhjyanzuo_add");
			},
			filter(event, player) {
				return player.countCards("he");
			},
			filterCard: true,
			check(card) {
				const player = _status.event.player;
				let val = ["trick", "basic"].includes(get.type(card, player)) ? player.getUseValue(card) : 0,
					now = 0;
				player.getExpansions("xinxhjyanzuo").forEach(i => {
					if (!["trick", "basic"].includes(get.type(i))) {
						return;
					}
					now = Math.max(now, player.getUseValue(i));
				});
				if (val > now) {
					return val + 3;
				}
				if (now <= 0) {
					return val;
				}
				return now * 2 - get.value(card);
			},
			position: "he",
			lose: false,
			discard: false,
			async content(event, trigger, player) {
				const next = player.addToExpansion(event.cards, player, "give");
				next.gaintag.add("xinxhjyanzuo");
				await next;
				const cards = player.getExpansions("xinxhjyanzuo").filter(i => ["trick", "basic"].includes(get.type(i)));
				if (!cards.length) {
					return;
				}
				const result = await player
					.chooseButton(["是否视为使用其中一张牌？", cards])
					.set("filterButton", button => {
						const player = _status.event.player;
						const card = {
							name: get.name(button.link),
							suit: get.suit(button.link),
							// nature: get.nature(button.link),
							nature: button.link.nature,
							isCard: true,
						};
						return player.hasUseTarget(card);
					})
					.set("ai", button => {
						const player = _status.event.player;
						const card = {
							name: get.name(button.link),
							suit: get.suit(button.link),
							nature: get.nature(button.link),
							isCard: true,
						};
						return player.getUseValue(card);
					})
					.forResult();
				if (result.bool) {
					const card = {
						name: get.name(result.links[0]),
						suit: get.suit(result.links[0]),
						nature: get.nature(result.links[0]),
						isCard: true,
					};
					await player.chooseUseTarget(card, true, false, 'nodistance');
				}
			},
			ai: {
				order: 9,
				result: {
					player: 1,
				},
			},
			onremove(player, skill) {
				player.removeSkill(skill + "_add", false);
				const cards = player.getExpansions(skill);
				if (cards.length) {
					player.loseToDiscardpile(cards);
				}
			},
			intro: {
				markcount: "expansion",
				content: "expansion",
				mark(dialog, storage, player) {
					const marks = player.countMark("xinxhjyanzuo_add");
					if (marks > 0) {
						dialog.addText(`〖研作〗发动次数+${marks}`);
					}
					const cards = player.getExpansions("xinxhjyanzuo");
					if (cards.length) {
						dialog.addSmall(cards);
					}
				},
			},
			subSkill: {
				add: {
					charlotte: true,
					onremove: true,
				},
			},
		},
		xinxhjzuyin: {
			audio: 'dczuyin',
			forced: true,
			trigger: {
				target: "useCardToTargeted",
			},
			filter(event, player) {
				if (event.player == player) {
					return false;
				}
				return event.card.name == "sha" || get.type(event.card) == "trick";
			},
			async content(event, trigger, player) {
				const cards = player.getExpansions("xinxhjyanzuo");
				if (cards.some(card => card.name == trigger.card.name)) {
					trigger.getParent().all_excluded = true;
					const discards = cards.filter(card => card.name == trigger.card.name);
					if (discards.length) {
						await player.loseToDiscardpile(discards);
					}
				} else {
					if (player.countMark("xinxhjyanzuo_add") < 3 && player.hasSkill("xinxhjyanzuo", null, null, false)) {
						player.addSkill("xinxhjyanzuo_add");
						player.addMark("xinxhjyanzuo_add", 1, false);
					}
					const card = get.cardPile(card => card.name == trigger.card.name);
					if (card) {
						const next = player.addToExpansion(card, "gain2");
						next.gaintag.add("xinxhjyanzuo");
						await next;
					}
				}
			},
		},
		xinxhjpijian: {
			audio: "dcpijian",
			trigger: {
				player: "phaseEnd",
			},
			filter(event, player) {
				return player.getExpansions("xinxhjyanzuo").length >= game.countPlayer();
			},
			locked: true,
			async cost(event, trigger, player) {
				/* event.result = await player
					.chooseTarget(get.prompt2("xinxhjpijian"))
					.set("ai", target => {
						const player = _status.event.player;
						return get.damageEffect(target, player, player);
					})
					.forResult(); */
				let cards = player.getExpansions("xinxhjyanzuo");
				const result = await player
					.chooseButtonTarget({
						createDialog: [
							`###${get.prompt('xinxhjpijian')}###<div class="text center">获得至多两张牌并弃置其余牌，对一名角色造成2点伤害</div>`,
							cards],
						cards: cards,
						selectButton: [1, 2],
						filterTarget(card, player, target) {
							return true;
						},
						ai1(button) {
							return get.value(button.link);
						},
						ai2(target) {
							const player = _status.event.player;
							return get.damageEffect(target, player, player);
						},
					})
					.forResult();
				if (result.bool) {
					event.result = {
						bool: true,
						cost_data: {
							links: result.links,
							targets: result?.targets
						}
					}
				}
			},
			async content(event, trigger, player) {
				const links = event.cost_data.links, target = event.cost_data.targets[0];
				await player.gain(links, 'gain2');
				await player.loseToDiscardpile(player.getExpansions("xinxhjyanzuo").filter(card => !links.includes(card)));
				player.line(target, "red");
				await target.damage(2);
			},
			ai: {
				combo: "xinxhjyanzuo",
			},
		},
		//谋陆逊
		xinxhjjunmou: {
			audio: 'dcsbjunmou',
			group: "xinxhjjunmou_change",
			audioname: ["dc_sb_luxun_shadow"],
			zhuanhuanji(player, skill) {
				player.storage[skill] = !player.storage[skill];
				player.changeSkin({ characterName: "xinxhj_ndc_sb_luxun" }, "dc_sb_luxun" + (player.storage[skill] ? "_shadow" : ""));
			},
			marktext: "☯",
			mark: true,
			intro: {
				content(storage, player) {
					if (!storage) {
						return `一张牌结算结束后，若此牌的目标包括你，你可以选择一张手牌，此牌视为无距离次数限制的火【杀】并摸一张牌。`;
					}
					return `一张牌结算结束后，若此牌的目标包括你，你可以选择一张手牌，令你此颜色的当前手牌不计入手牌上限并可横置一名角色。`;
				},
			},
			trigger: {
				global: ["useCardAfter"],
			},
			filter(event, player) {
				return event.targets?.includes(player);
			},
			async cost(event, trigger, player) {
				let prompt2;
				if (player.getStorage(event.skill, false)) {
					prompt2 = "你可选择一张手牌，令你此颜色的当前手牌不计入手牌上限并可横置一名角色";
				} else {
					prompt2 = "你可选择一张手牌，令此牌视为无距离次数限制的火【杀】并摸一张牌";
				}
				event.result = await player
					.chooseCard(get.prompt(event.skill), prompt2, "h")
					.set("ai", () => Math.random())
					.forResult();
			},
			async content(event, trigger, player) {
				const { cards, name } = event;
				player.changeZhuanhuanji(name);
				if (player.getStorage(name, false)) {
					const skill = `${name}_sha`;
					player.addSkill(skill);
					player.addGaintag(cards, skill);
					const result = await player
						.chooseControl("一张", "三张")
						.set("prompt", "###隽谋：摸一张牌###你可摸三张牌并令此技能本阶段失效")
						.set("ai", () => get.rand(0, 1))
						.forResult();
					if (result?.control) {
						result.index == 0 ? await player.draw() : await player.draw(3);
						if (result.index > 0) {
							player.tempBanSkill(name, { global: "phaseAnyAfter" });
						}
					}
				} else {
					const skill = `${name}_limit`;
					player.addSkill(skill);
					const cards2 = player.getCards("h", card => get.color(card) == get.color(cards[0]) && !card.hasGaintag(skill));
					if (cards2.length) {
						player.addGaintag(cards2, skill);
					}
					const targets = game.filterPlayer(current => !current.isLinked());
					if (!targets?.length) {
						return;
					}
					const result = await player
						.chooseTarget(
							"###隽谋：是否横置一名角色？###",
							(card, player, target) => {
								return get.event().isLinked.includes(target);
							},
							[1]
						)
						.set("ai", target => {
							if (ui.selected.targets.length) {
								return 0;
							}
							return get.effect(target, { name: "tiesuo" }, get.player(), get.player());
						})
						.set("isLinked", targets)
						.forResult();
					if (result?.bool && result?.targets?.length) {
						player.line(result.targets, "yellow");
						const func = async target => {
							await target.link(true);
						};
						await game.doAsyncInOrder(result.targets, func);
						const result1 = await player.chooseBool(`隽谋：是否摸两张牌并令此技能本阶段失效？`).forResult();
						if (result1.bool) {
							player.tempBanSkill(name, { global: "phaseAnyAfter" });
							await player.draw(2);
						}
						/* if (result.targets.length > 1) {
							player.tempBanSkill(name, { global: "phaseAnyAfter" });
						} */
					}
				}
			},
			subSkill: {
				sha: {
					mod: {
						cardname(card, player, name) {
							if (get.itemtype(card) == "card" && card.hasGaintag("xinxhjjunmou_sha")) {
								return "sha";
							}
						},
						cardnature(card, player, nature) {
							if (get.itemtype(card) == "card" && card.hasGaintag("xinxhjjunmou_sha")) {
								return "fire";
							}
						},
						targetInRange(card, player) {
							if (card.cards?.length !== 1 || !card.isCard) {
								return;
							}
							if (card.cards[0].hasGaintag("xinxhjjunmou_sha")) {
								return true;
							}
						},
						cardUsable(card, player, num) {
							if (card.cards?.length !== 1 || !card.isCard) {
								return;
							}
							if (card.cards[0].hasGaintag("xinxhjjunmou_sha")) {
								return Infinity;
							}
						},
					},
					charlotte: true,
					firstDo: true,
					trigger: {
						player: "useCard1",
					},
					filter(event, player) {
						return (
							event.addCount !== false &&
							event.card.isCard &&
							event.cards?.length == 1 &&
							player.hasHistory("lose", evt => {
								if ((evt.relatedEvent || evt.getParent()) !== event) {
									return false;
								}
								return evt.hs.length == 1 && Object.values(evt.gaintag_map).flat().includes("xinxhjjunmou_sha");
							})
						);
					},
					async cost(event, trigger, player) {
						trigger.addCount = false;
						const stat = player.getStat().card,
							name = trigger.card.name;
						if (typeof stat[name] == "number") {
							stat[name]--;
						}
						game.log(trigger.card, "不计入次数");
					},
				},
				limit: {
					name: "<span style='text-shadow:rgba(0, 183, 255, 1) 0 0 2px, rgba(0, 183, 255, 1) 0 0 2px, rgba(0, 183, 255, 1) 0 0 2px, rgba(0, 183, 255, 1) 0 0 2px, black 0 0 1px'>隽谋</span>",
					onremove: true,
					charlotte: true,
					mod: {
						ignoredHandcard(card, player) {
							if (card.hasGaintag("xinxhjjunmou_limit")) {
								return true;
							}
						},
						cardDiscardable(card, player, name) {
							if (name === "phaseDiscard" && card.hasGaintag("xinxhjjunmou_limit")) {
								return false;
							}
						},
					},
				},
				change: {
					audio: "dcsbjunmou",
					audioname: ["dc_sb_luxun_shadow"],
					trigger: {
						global: "phaseBefore",
						player: "enterGame",
					},
					filter(event, player) {
						return event.name != "phase" || game.phaseNumber == 0;
					},
					prompt2(event, player) {
						return "切换【隽谋】为状态" + (player.storage.xinxhjjunmou ? "阳" : "阴");
					},
					check: () => Math.random() > 0.5,
					content() {
						player.changeZhuanhuanji("xinxhjjunmou");
					},
				},
			},
		},
		//桥玄
		xinxhjtingji: {
			audio: 'oltingji',
			mod: {
				inRange(from, to) {
					if (_status.currentPhase == from) {
						return true;
					}
				},
			},
			trigger: { global: "useCardToTargeted" },
			filter(event, player) {
				return event.target !== player && event.target.isIn() && _status.currentPhase === player;
			},
			forced: true,
			popup: false,
			async content(event, trigger, player) {
				trigger.getParent().directHit.add(trigger.target);
			},
		},
		xinxhjxuanliu: {
			audio: 'olxuanliu',
			trigger: {
				player: "phaseEnd",
			},
			/* filter(event, player) {
				return player.getHistory("sourceDamage", evt => {
					return evt.getParent("phaseUse") == event;
				}).length;
			}, */
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt2('xinxhjxuanliu'), (card, player, target) => {
						return true;
					})
					.set("ai", target => {
						return get.attitude(get.player(), target);
					})
					.forResult();
			},
			async content(event, trigger, player) {
				let target = event.targets[0];
				//const CardNames = [...new Set(player.getAllHistory("useCard").map(evt => evt.card.name))];
				const CardNames = player.getAllHistory("useCard").map(evt => evt.card.name).unique();
				while (true) {
					await target.draw();
					const result = await target
						.chooseToUse({
							filterCard(card) {
								if (get.itemtype(card) != "card" || (get.position(card) != "h" && get.position(card) != "s")) {
									return false;
								}
								return lib.filter.filterCard.apply(this, arguments);
							},
							prompt: "是否使用一张手牌",
							addCount: false,
							ai1(card) {
								let cardnames = CardNames;
								let val = 0;
								if (cardnames.includes(get.name(card))) {
									val += 5;
								}
								return val;
							},
						})
						.forResult();
					if (
						result?.bool &&
						result.card &&
						player.getAllHistory("useCard", evt => {
							const card = evt.card;
							return get.name(result.card, target) === get.name(card, target) && evt.isPhaseUsing(event.player);//&& evt.getParent("phaseUse") === trigger
						}).length
					) {

					} else {
						return;
					}
				}
			},
			subSkill: {
				save: {
					charlotte: true,
					onremove: true,
				},
			},
		},
		//族王沈
		xinxhjclananran: {
			audio: 'clananran',
			trigger: { player: ["phaseZhunbeiBegin", "damageEnd"] },
			async cost(event, trigger, player) {
				const count = Math.min(5, player.countMark("xinxhjclananran_used") + 1);
				const result = await player
					.chooseButton([
						get.prompt2(event.skill),
						[
							[
								["draw", `摸${get.cnNumber(count)}张牌`],
								["asyncDraw", `令一名其他角色摸${get.cnNumber(count)}张牌`],
							],
							"textbutton",
						],
					])
					.set("ai", button => {
						const player = get.player(),
							count = Math.min(4, player.countMark("xinxhjclananran_used") + 1);
						if (button.link === "draw") {
							return get.effect(player, { name: "draw" }, player, player) * count;
						}
						return game
							.filterPlayer(target => get.effect(target, { name: "draw" }, player, player) > 0)
							.sort((a, b) => {
								return get.effect(b, { name: "draw" }, player, player) - get.effect(a, { name: "draw" }, player, player);
							})
							.slice(0, count)
							.reduce((sum, target) => sum + get.effect(target, { name: "draw" }, player, player), 0);
					})
					.forResult();
				event.result = {
					bool: result.bool,
					cost_data: result.links?.[0],
				};
			},
			async content(event, trigger, player) {
				const tag = "xinxhjclananran_tag",
					mark = "xinxhjclananran_used";
				player.addSkill(mark);
				if (player.countMark(mark) < 5) {
					player.addMark(mark, 1, false);
				}
				const count = player.countMark(mark);
				const { cost_data } = event,
					map = { player: "useCard1", global: "phaseAfter" };
				if (cost_data == "draw") {
					player.addTempSkill(tag, map);
					await player.draw(count).set("gaintag", [tag]);
				} else {
					const result = await player.chooseTarget(`岸然：令一名其他角色摸${get.cnNumber(count)}张牌`, 1, lib.filter.notMe, true)
						.set('ai', target => get.effect(target, { name: "wuzhong" }, player, player) * count)
						.forResult();
					if (result.targets?.length) {
						/* for (const i of result.targets.sortBySeat()) {
							i.addTempSkill(tag, map);
							await i.draw("nodelay").set("gaintag", [tag]);
						} 
						await game.delayx();*/
						result.targets[0].addTempSkill(tag, map);
						await result.targets[0].draw(count).set("gaintag", [tag]);
					}
				}
			},
			subSkill: {
				used: {
					charlotte: true,
					onremove: true,
					intro: { content: "当前【岸然】X为#" },
				},
				tag: {
					charlotte: true,
					onremove(player, skill) {
						player.removeGaintag(skill);
					},
					mod: {
						cardEnabled(card) {
							if ([card].concat(card.cards || []).some(c => get.itemtype(c) === "card" && c.hasGaintag("xinxhjclananran_tag"))) {
								return false;
							}
						},
						cardSavable(card) {
							if ([card].concat(card.cards || []).some(c => get.itemtype(c) === "card" && c.hasGaintag("xinxhjclananran_tag"))) {
								return false;
							}
						},
					},
				},
			},
		},
		xinxhjclangaobian: {
			audio: 'clangaobian',
			trigger: { global: "phaseEnd" },
			filter(event, player) {
				if (event.player == player) {
					return false;
				}
				const targets = game.filterPlayer2(target => target.hasHistory("damage"));
				return targets.length == 1 && targets[0]?.isIn();
			},
			forced: true,
			logTarget(event, player) {
				return game.findPlayer2(target => target.hasHistory("damage"));
			},
			async content(event, trigger, player) {
				const target = game.findPlayer2(target => target.hasHistory("damage"));
				const discarded = _status.discarded.filter(c => c.name == "sha" && get.color(c) == 'black');
				const bool = discarded.some(c => target.hasUseTarget(c));
				const result = bool
					? await target
						.chooseButton(
							[
								"告变：请选择一项",
								[
									[
										["sha", "使用本回合进入弃牌堆的一张黑色【杀】"],
										["loseHp", "失去1点体力"],
									],
									"textbutton",
								],
							],
							true
						)
						.set(
							"discarded",
							discarded.filter(c => target.hasUseTarget(c))
						)
						.set("ai", button => {
							const { player, discarded: cards } = get.event();
							return {
								sha: Math.max(...cards.map(card => player.getUseValue(card))),
								loseHp: get.effect(player, { name: "losehp" }, player, player),
							}[button.link];
						})
						.forResult()
					: { bool: true, links: ["loseHp"] };
				if (result.links[0] == "sha") {
					const result2 = await target
						.chooseCardButton("告变：请选择其中一张黑色【杀】使用", discarded, true)
						.set("filterButton", button => {
							return get.player().hasUseTarget(button.link);
						})
						.forResult();
					if (result2?.bool && result2.links?.length) {
						await target.chooseUseTarget(result2.links[0], true, false);
					}
				} else {
					await target.loseHp();
				}
			},
		},
		//谋朱然
		xinxhjsbzhenwei: {
			audio: 'sbzhenwei',
			chooseToDiscard(player, source, target, eventId) {
				const next = player.chooseToDiscard(`镇围：是否弃置任意张牌`, [1, Infinity], "he", "chooseonly");
				next.set("ai", card => {
					const { sourcex, targetx, player } = get.event();
					if (player == sourcex || player == targetx) {
						return ui.selected.cards.length < 3 ? 6 - get.value(card) : 0;
					}
					return get.attitude(player, sourcex) > 0 ? 5.5 - get.value(card) : 0;
				});
				next.set("sourcex", source);
				next.set("targetx", target);
				next.set("id", eventId);
				next.set("_global_waiting", true);
				return next;
			},
			enable: "phaseUse",
			usable: 1,
			filterTarget: lib.filter.notMe,
			async content(event, trigger, player) {
				const {
					targets: [target],
				} = event;
				const others = player.getStorage(event.name).filter(i => ![player, target].includes(i));
				const map = await game.chooseAnyOL([player, target, ...others], get.info(event.name).chooseToDiscard, [player, target]).forResult();
				const cards1 = [],
					cards2 = [];
				for (const targetx of Array.from(map.keys()).sortBySeat()) {
					const result = map.get(targetx);
					if (result?.bool && result.cards?.length) {
						const { cards } = result;
						await targetx.modedDiscard(cards);
						if (targetx == target) {
							cards2.push(...cards);
						} else {
							if (targetx == player) {
								const storage = player.getStorage(`${event.name}_last`, []);
								storage[0] = cards.length;
								player.setStorage(`${event.name}_last`, storage);
							}
							cards1.push(...cards);
						}
					}
				}
				let num = 0;
				["suit", "length"].forEach(method => {
					//"type2",
					let num1, num2;
					if (method == "length") {
						num1 = cards1.length;
						num2 = cards2.length;
					} else {
						num1 = cards1.map(card => get[method](card)).unique().length;
						num2 = cards2.map(card => get[method](card)).unique().length;
					}
					if (num1 >= num2) {
						num++;
					}
				});
				if (num > 0) {
					const result = await player
						.chooseButton(
							[
								`镇围：执行至多${num}项`,
								[
									[
										["damage", `对${get.translation(target)}造成1点伤害`],
										["draw", "摸三张牌"],
										//["hujia", "获得1点护甲"],
									],
									"textbutton",
								],
							],
							[1, num]
						)
						.set("targetx", target)
						.set("ai", button => {
							const { targetx, player } = get.event();
							switch (button.link) {
								case "damage":
									return get.damageEffect(targetx, player, player);
								case "draw":
									return get.effect(player, { name: "draw" }, player, player) * 3;
								/*case "hujia":
									return player.hujia < 5 ? get.recoverEffect(player, player, player) : 0;*/
							}
						})
						.forResult();
					if (result?.bool && result.links?.length) {
						const { links } = result;
						const storage = player.getStorage(`${event.name}_last`, []);
						const list = ["damage", "draw", "hujia"];
						links.sort((a, b) => list.indexOf(a) - list.indexOf(b));
						const map = get.info(event.name).map;
						for (const link of links) {
							const func = map[link][2];
							storage[1] = link;
							player.setStorage(`${event.name}_last`, storage);
							if (link == "damage") {
								await func(target);
							} else {
								await func(player);
							}
						}
					}
				}
			},
			map: {
				damage: ["对其造成1点伤害", (player, target) => get.damageEffect(target, player, player), player => player.damage()],
				draw: ["摸三张牌", (player, target) => get.effect(target, { name: "draw" }, player, player), player => player.draw(3)],
				//hujia: ["获得1点护甲", (player, target) => get.recoverEffect(target, player, player), player => player.changeHujia(1, void 0, true)],
			},
			ai: {
				order: 6,
				result: {
					target: -1,
				},
			},
			intro: {
				content: "$与你合势而击之",
			},
		},
		xinxhjsbheyuan: {
			audio: 'sbheyuan',
			trigger: { player: "phaseJieshuBegin" },
			filter(event, player) {
				const storage = player.getStorage("xinxhjsbzhenwei_last", []);
				const num = storage[0] || 0;
				return player.countCards("he") >= num;//game.hasPlayer(target => target.isDamaged()&&!player.getStorage("xinxhjsbheyuan").includes(target) ) && 
			},
			async cost(event, trigger, player) {
				const storage = player.getStorage("xinxhjsbzhenwei_last", []);
				const map = get.info("xinxhjsbzhenwei").map;
				event.result = await player
					.chooseCardTarget({
						prompt: get.prompt2(event.skill) + `<br><span class=bluetext>上次弃牌数：${storage[0] || 0}<br>最后执行选项：${map[storage[1]]?.[0] || "无"}</span>`,
						filterTarget: (card, player, target) => {
							return true;//!player.getStorage("xinxhjsbheyuan").includes(target) && target.isDamaged()
						},
						filterCard: lib.filter.cardDiscardable,
						selectCard: storage[0] || 0,
						position: "he",
						ai1(card) {
							return 7 - get.value(card);
						},
						ai2(target) {
							const { map, player } = get.event();
							const storage = player.getStorage("xinxhjsbzhenwei_last", []);
							const num = storage[0] || 0;
							const choice = storage[1];
							let eff = 1;
							if (choice) {
								eff = map[choice][1](player, target);
							}
							if (!num || (num < 3 && player.hasCard(card => 6 - get.value(card), "he"))) {
								return eff;
							}
							return 0;
						},
					})
					.set("map", map)
					.forResult();
			},
			async content(event, trigger, player) {
				const {
					cards,
					targets: [target],
				} = event;
				player.markAuto(event.name, target);
				const storage = player.getStorage("xinxhjsbzhenwei_last", []);
				await player.discard(cards);
				player.markAuto("xinxhjsbzhenwei", target);
				const map = get.info("xinxhjsbzhenwei").map;
				const choice = storage[1];
				if (choice) {
					await map[choice][2](target);
				}
			},
		},
		//族陆景
		xinxhjclantanfeng: {
			audio: 'clantanfeng',
			enable: "phaseUse",
			usable: 1,
			viewAs: {
				name: "sha",
				isCard: true,
				storage: {
					tanfeng: true,
				},
			},
			mod: {
				cardUsable(card, player) {
					if (card?.storage?.tanfeng) {
						return Infinity;
					}
				},
			},
			async precontent(event, trigger, player) {
				if (event.getParent().addCount !== false) {
					event.getParent().addCount = false;
				}
				const target = event.result.targets[0];
				player
					.when({ player: "useCardAfter" })
					.filter(evt => evt.getParent() == event.getParent())
					.assign({
						ai: {
							unequip: true,
							unequip_ai: true,
							skillTagFilter(player, tag, arg) {
								const card = tag == "unequip_ai" ? arg : arg?.card;
								if (!card?.storage?.tanfeng) {
									return false;
								}
							},
						},
					})
					.step(async (event, trigger, player) => {
						if (player.getHistory("sourceDamage", evt => evt.card == trigger.card).length) {
							const num = Math.abs(player.countCards("e") + target.countCards("e"));
							if (num > 0) {
								await player.draw(num);
							}
						} else {
							const sha = get.autoViewAs({ name: "sha", isCard: true });
							if (!target.canUse(sha, player, false)) {
								return;
							}
							/* const { bool } = await target
								.chooseBool("探锋", `是否对${get.translation(player)}使用一张【杀】？`)
								.set("choice", get.effect(player, sha, target, target) > 0)
								.forResult();
							if (bool) {
								await target.useCard(sha, player, false);
							} */
							await target
								.chooseToUse(
									function (card, player, event) {
										if (get.name(card) != "sha") {
											return false;
										}
										return lib.filter.filterCard.apply(this, arguments);
									},
									"探锋：是否对" + get.translation(player) + "使用一张杀？"
								)
								.set("targetRequired", true)
								.set("complexTarget", true)
								.set("filterTarget", function (card, player, target) {
									const { sourcex: source } = get.event();
									if (target != source && !ui.selected.targets.includes(source)) {
										return false;
									}
									return lib.filter.filterTarget.apply(this, arguments);
								})
								.set("sourcex", player);


						}
					});
			},
			selectCard: -1,
			filterCard: () => false,
			selectTarget: 1,
			ai: {
				order() {
					return get.order({ name: "sha" }) + 0.1;
				},
			},
		},
		xinxhjclanjuewei: {
			audio: 'clanjuewei',
			trigger: {
				player: "useCardToPlayered",
				target: "useCardToTargeted",
			},
			filter(event, player, name) {
				if (!event.card || !get.is.damageCard(event.card)) {
					return false;
				}
				if (name == "useCardToPlayered" && !event.isFirstTarget) {
					return false;
				}
				if (name == "useCardToTargeted") {
					return player.countCards("e");
				}
				return !event.card.storage?.xinxhjclanjuewei && player.countCards("he", card => {
					/* if (get.type(card, player) != "equip") {
						return false;
					} */
					return lib.filter.cardDiscardable(card, player, "xinxhjclanjuewei") || lib.filter.cardRecastable(card, player);
				});
			},
			//usable: 1,
			async cost(event, trigger, player) {
				const prompt1 = `重铸一张牌，于${get.translation(trigger.card)}结算完成后视为对一名不为你的角色使用此牌`,
					prompt2 = `收回一张装备牌，令${get.translation(trigger.card)}无效`;
				const result = await player
					.chooseButton([
						get.prompt(event.skill),
						[
							[
								["Recast", prompt1],
								["Discard", prompt2],
							],
							"textbutton",
						],
					])
					.set("filterButton", button => {
						const player = get.player(),
							source = button.link == "Recast" ? null : "xinxhjclanjuewei";
						if (button.link == "Discard") {
							return player.countCards("e");
						}
						return player.countCards("he", card => {
							/* if (get.type(card, player) != "equip") {
								return false;
							} */
							return lib.filter[`card${button.link}able`](card, player, source);
						});
					})
					.set("ai", button => {
						const player = get.player(),
							trigger = get.event().getTrigger();
						if (button.link == "Recast") {
							if (!trigger.targets || trigger.targets.every(target => target == player)) {
								return 0;
							}
							const target = trigger.targets.maxBy(
								target => {
									return get.effect(target, trigger.card, player, player);
								},
								target => target != player
							);
							return get.effect(target, trigger.card, player, player);
						}
						return (
							trigger.targets.reduce((sum, target) => {
								sum -= get.effect(target, trigger.card, trigger.player, player);
							}, 0) - 2
						);
					})
					.forResult();
				if (!result.bool) {
					return;
				}
				const link = result.links[0],
					type = `card${link}able`;
				event.result = await player
					.chooseCard(
						"绝围",
						link == "Recast" ? prompt1 : prompt2,
						card => {
							const { player, actType: type } = get.event(),
								source = type == "Recast" ? null : "xinxhjclanjuewei";//get.type(card, player) == "equip" &&
							return link == "Recast" ? lib.filter[type](card, player, source) : get.position(card) == 'e';
						},
						"hej"
					)
					.set("actType", type)
					.set("ai", card => {
						return 8 - get.value(card);
					})
					.forResult();
				event.result.cost_data = link;
			},
			async content(event, trigger, player) {
				if (event.cost_data == "Recast") {
					await player.recast(event.cards);
					player
						.when({ global: "useCardAfter" })
						.filter(evt => evt == trigger.getParent())
						.step(async (event, trigger, player) => {
							const targets = trigger.targets.filter(target => target != player && target.isIn());
							if (targets?.length) {
								let card = {
									name: trigger.card.name,
									nature: trigger.card.nature,
									suit: get.suit(trigger.card),
									number: get.number(trigger.card),
									isCard: true,
									storage: { xinxhjclanjuewei: true },
								};
								await player.chooseUseTarget(card, false, true, targets, 1);
							}
						});
				} else {
					//await player.discard(event.cards);
					await player.gain(event.cards, "gain2");
					trigger.getParent().all_excluded = true;
					trigger.getParent().targets.length = 0;
				}
			},
		},
		//星孙尚香
		xinxhjsaying: {
			audio: 'starsaying',
			enable: "chooseToUse",
			hiddenCard(player, name) {
				if (player.getStorage("xinxhjsaying").includes(name)) {
					return false;
				}
				if (["shan", "sha"].includes(name)) {
					return player.countCards("hs", card => get.type(card) == "equip" && player.canEquip(card, true));
				}
				if (["tao", "jiu"].includes(name)) {
					return player.countCards("e");
				}
			},
			filter(event, player) {
				for (let name of ["shan", "sha"]) {
					if (player.getStorage("xinxhjsaying").includes(name)) {
						continue;
					}
					if (!player.countCards("hs", card => get.type(card) == "equip" && player.canEquip(card, true))) {
						continue;
					}
					if (event.filterCard({ name: name, isCard: true }, player, event)) {
						return true;
					}
				}
				for (let name of ["tao", "jiu"]) {
					if (player.getStorage("xinxhjsaying").includes(name)) {
						continue;
					}
					if (!player.countCards("e")) {
						continue;
					}
					if (event.filterCard({ name: name, isCard: true }, player, event)) {
						return true;
					}
				}
				return false;
				/* return get.inpileVCardList(info => ['basic'].includes(get.type(info[2]))).some(card => {
					const name = info[2];
					if (["shan", "sha"].includes(name)) return player.countCards("hs", card => get.type(card) == "equip" && player.canEquip(card, true));
					if (["tao", "jiu"].includes(name)) return player.countCards("e");
					return event.filterCard({ name: card[2], nature: card[3], isCard: true }, player, event);
				}); */
			},
			chooseButton: {
				dialog(event, player) {
					const list = get.inpileVCardList(info => {
						const name = info[2];
						if (get.type(name) !== "basic") {
							return false;
						}
						if (player.getStorage("xinxhjsaying").includes(name)) {
							return false;
						}
						if (["shan", "sha"].includes(name)) return player.countCards("hs", card => get.type(card) == "equip" && player.canEquip(card, true));
						if (["tao", "jiu"].includes(name)) return player.countCards("e");
						return false;
					}).filter(card => {
						return event.filterCard({ name: card[2], nature: card[3], isCard: true }, player, event);
					});
					return ui.create.dialog("飒影", [list, "vcard"], "hidden");
				},
				check(button) {
					let player = _status.event.player;
					let card = { name: button.link[2], isCard: true };
					return player.getUseValue(card);
				},
				backup(links, player) {
					return {
						check(card) {
							return 1 / Math.max(0.1, get.value(card));
						},
						filterCard(card) {
							let bool = ["sha", "shan"].includes(links[0][2]);
							if (bool) {
								return get.position(card) != "e" && get.type(card) == "equip" && player.canEquip(card, true);
							}
							return get.position(card) == "e";
						},
						position: "hes",
						viewAs: {
							name: links[0][2],
							nature: links[0][3],
							suit: "none",
							number: null,
							isCard: true,
						},
						popname: true,
						ignoreMod: true,
						async precontent(event, trigger, player) {
							player.logSkill("xinxhjsaying");
							let card = event.result.cards[0];
							player.$give(card, player, false);
							if (["sha", "shan"].includes(event.result.card.name)) {
								player.equip(card);
							} else {
								player.gain(card, "gain2");
							}
							let viewAs = {
								name: event.result.card.name,
								nature: event.result.card.nature,
							};
							event.result.card = viewAs;
							event.result.cards = [];
							if (!player.storage.xinxhjsaying) {
								player.when('phaseAfter').step(async () => {
									delete player.storage.xinxhjsaying;
								});
							}
							player.markAuto("xinxhjsaying", viewAs.name);
						},
					};
				},
				prompt(links, player) {
					let str = ["sha", "shan"].includes(links[0][2]) ? "使用一张装备牌" : "获得装备区里的一张牌";
					return str + "，视为使用" + get.translation(links[0][3] || "") + get.translation(links[0][2]);
				},
			},
			ai: {
				order() {
					let player = _status.event.player;
					let event = _status.event;
					if (event.filterCard({ name: "jiu" }, player, event) && get.effect(player, { name: "jiu" }) > 0) {
						return 6.3;
					}
					return 6.1;
				},
				skillTagFilter(player, tag, arg) {
					let name = tag == "respondSha" ? "sha" : "shan";
					if (player.getStorage("xinxhjsaying").includes(name)) {
						return false;
					}
					if (!player.countCards("hs", card => get.type(card) == "equip" && player.canEquip(card, true))) {
						return false;
					}
				},
				result: {
					player: 1,
				},
				respondSha: true,
				respondShan: true,
			},
		},
		xinxhjjiaohao: {
			audio: 'starjiaohao',
			enable: "phaseUse",
			usable: 1,
			filter(event, player) {
				return player.countCards("h") && game.hasPlayer(current => lib.skill.xinxhjjiaohao.filterTarget(null, player, current));
			},
			filterTarget(card, player, target) {
				return player.canCompare(target);
			},
			async content(event, trigger, player) {
				let card = get.cardPile(card => get.type(card, null, false) == "equip");
				if (card) {
					await player.gain(card, "gain2");
				}
				const target = event.target;
				const result = await player.chooseToCompare(target).forResult();
				if (result.winner) {
					const cards = [result.player, result.target].filterInD("d");
					const result2 = await player
						.chooseControl("cancel2")
						.set("choiceList", ["令" + get.translation(result.winner) + "获得" + (cards.length ? get.translation(cards) : "空气"), "令" + get.translation(result.winner) + "视为使用一张【杀】"])
						.set("ai", function () {
							return _status.event.check;
						})
						.set(
							"check",
							(function () {
								if (get.attitude(player, result.winner) <= 0) {
									return "cancel2";
								}
								if (
									!game.hasPlayer(current => {
										//return result.winner.canUse({ name: "sha" }, current, false) && get.effect(current, { name: "sha" }, result.winner, result.winner) > 0;
										return result.winner.hasUseTarget(get.autoViewAs({ name: "sha", isCard: true }), void 0, false);
									}) ||
									!cards.length
								) {
									return "选项一";
								}
								let eff1 = result.winner.getUseValue({ name: "sha" }),
									eff2 = 0;
								for (let card of cards) {
									eff2 += get.value(card, result.winner);
								}
								if (eff1 > eff2 * 2.5) {
									return "选项二";
								}
								return "选项一";
							})()
						)
						.forResult();
					switch (result2.control) {
						case "选项二": {
							/* const next = result.winner
								.chooseToUse("是否使用一张杀？", { name: "sha" })
								.set("filterTarget", function (card, player, target) {
									return lib.filter.filterTarget.apply(this, arguments);
								})
								.set("addCount", false);
							await next; */
							await result.winner.chooseUseTarget({
								card: get.autoViewAs({ name: "sha", isCard: true }),
								//nodistance: true,
								addCount: false,
								forced: true,
							});
							break;

						}
						case "选项一": {
							await result.winner.gain(cards, "gain2");
							break;
						}
					}
				}
			},
			ai: {
				order: 5,
				result: {
					target(player, target) {
						return -1;
					},
				},
			},
		},
		//雁翎徐晃
		xinxhjyl_duanliang: {
			audio: 'sbduanliang',
			enable: "chooseToUse",
			filterCard(card) {
				return get.color(card) == "black";
			},
			filter(event, player) {
				return player.hasCard(card => get.color(card) == "black", "hes");
			},
			position: "hes",
			viewAs: {
				name: "bingliang",
			},
			filterTarget(card, player, target) {
				return lib.filter.targetEnabled.call(this, card, player, target);
			},
			prompt: "将一张黑色牌当做无距离限制的兵粮寸断使用",
			check(card) {
				return 6 - get.value(card);
			},
			onuse(result, player) {
				player.addTempSkill(`${result.skill}_draw`);
			},
			subSkill: {
				draw: {
					charlotte: true,
					forced: true,
					trigger: {
						player: "useCardAfter",
					},
					filter(event, player) {
						return event.skill == "xinxhjyl_duanliang";//&& event.targets[0].countCards("h") > player.countCards("h")
					},
					async content(event, trigger, player) {
						await player.draw();
					},
				},
			},
		},
		xinxhjyl_zier: {
			audio: 'sbshipo',
			trigger: {
				global: "phaseBegin",
			},
			round: 1,
			filter(event, player) {
				return event.phaseList?.length && player.getStorage("xinxhjyl_zier").length > 0;
			},
			async cost(event, trigger, player) {
				const target = trigger.player;
				const result = await player
					.chooseButton({
						createDialog: [get.prompt2(event.skill, target), `<div class="text center">${get.translation(target)}当前回合的阶段</div>`, [trigger.phaseList.map((name, index) => [index + 1, "", `lusu_${name.split("|")[0]}`]), "vcard"], `<div class="text center">你已记录的阶段</div>`, [player.getStorage(event.skill).map(name => ["", "", `lusu_${name.split("|")[0]}`]), "vcard"]],
						filterButton(button) {
							if (!ui.selected.buttons?.length) {
								return typeof button.link[0] == "number";
							}
							return typeof button.link[0] != "number";
						},
						selectButton: 2,
						att: get.attitude(player, target),
						target,
						ai(button) {
							const { att, target } = get.event();
							const { link } = button;
							if (!ui.selected.buttons?.length) {
								if (att > 0) {
									if (link[2].includes("phaseDiscard")) {
										return 5;
									}
									if (link[2].includes("phaseJudge") && target.hasCards("j")) {
										return 4;
									}
								}
								if (att < 0) {
									if (link[2].includes("phaseUse")) {
										return 5;
									}
									if (link[2].includes("phaseDraw")) {
										return 4;
									}
								}
								return 0;
							} else {
								if (att > 0) {
									if (link[2].includes("phaseUse")) {
										return 5;
									}
									if (link[2].includes("phaseDraw")) {
										return 4 + (target.countCards("h") < 3 ? 2 : 0);
									}
								}
								if (att < 0) {
									if (!["phaseUse", "phaseDraw"].some(i => link[2].includes(i))) {
										return 5;
									}
								}
								return 0;
							}
						},
					})
					.forResult();
				if (result?.bool) {
					result.links?.forEach(i => (i[2] = i[2].slice(5)));
					event.result = {
						bool: true,
						cost_data: result.links,
					};
				}
			},
			logTarget: "player",
			async content(event, trigger, player) {
				const {
					cost_data: [prev, cur],
				} = event;
				player.unmarkAuto("xinxhjyl_zier", cur[2]);
				game.log(event.targets[0], "的", `#g${get.translation(prev[2])}`, "改为了", `#g${get.translation(cur[2])}`);
				trigger.phaseList[prev[0] - 1] = `${cur[2]}|${event.name}`;
			},
			intro: {
				content: "已记录：$",
			},
			group: "xinxhjyl_zier_record",
			subSkill: {
				record: {
					trigger: {
						global: ["phaseAnyCancelled", "phaseAnySkipped"],
					},
					filter(event, player) {
						return !player.getStorage("xinxhjyl_zier").includes(event.name);
					},
					prompt2(event, player) {
						return `记录${get.translation(event.name)}`;
					},
					async content(event, trigger, player) {
						player.markAuto("xinxhjyl_zier", trigger.name);
						//player.addTempSkill("xinxhjyl_zier_clear", "roundStart");
						player.addSkill("xinxhjyl_zier_clear");
					},
				},
				clear: {
					charlotte: true,
					onremove(player, skill) {
						player.setStorage("xinxhjyl_zier", [], true);
					},
				},
			},
		},
		//珪固
		xinxhj_tuntian: {
			audio: ['sbxueyi'],
			trigger: { player: "phaseZhunbeiBegin" },
			forced: true,
			async content(event, trigger, player) {
				player.addTempSkill("xinxhj_tuntian_temp", { player: "xinxhj_qianjunAfter" });
				player.addMark("xinxhj_tuntian_temp", 1, false);
			},
			subSkill: {
				temp: {
					charlotte: true,
					mod: {
						maxHandcard(player, num) {
							return num + player.countMark("xinxhj_tuntian_temp");
						},
					},
					trigger: {
						//player: ["phaseDrawBegin2"],
						player: ["drawBegin"],
					},
					forced: true,
					filter(event, player) {
						if (event.name == "draw") {
							return true;
						}
						return game.getGlobalHistory("everything", evt => evt.name == "damage" && evt.player == player).indexOf(event) == 0;
					},
					async content(event, trigger, player) {
						trigger.num += player.countMark(event.name);
					},
					onremove: true,
					mark: true,
					intro: { content: "摸牌数、手牌上限+#" },
				},
			},
		},
		xinxhj_qianjun: {
			limited: true,
			enable: "phaseUse",
			seatRelated: "changeSeat",
			skillAnimation: true,
			animationColor: "orange",
			derivation: "sbluanji",
			/* filter(event, player) {
				return player.countCards("e");
			}, */
			filterTarget: lib.filter.notMe,
			async content(event, trigger, player) {
				const target = event.targets[0];
				player.awakenSkill(event.name);
				//await target.gain(player.getCards("e"), "gain2").set("giver", player);
				game.broadcastAll(
					function (target1, target2) {
						game.swapSeat(target1, target2);
					},
					player,
					target
				);
				await player.recover();
				await player.addSkills("sbluanji");
			},
			ai: {
				order: 13,
				result: {
					target(player, target) {
						if (player.hasUnknown() && target != player.next && target != player.previous) {
							return 0;
						}
						var distance = Math.pow(get.distance(player, target, "absolute"), 2);
						if (!ui.selected.targets.length) {
							return distance;
						}
						var distance2 = Math.pow(get.distance(player, ui.selected.targets[0], "absolute"), 2);
						return Math.min(0, distance - distance2);
					},
				},
				threaten: 1.5,
			},
		},
		//许劭
		xinxhjpingjian: {
			audio: "xinxshiren",
			initList() {
				game.initCharacterList();
			},
			init(player) {
				player.addSkill("xinxhjpingjian_check");
				if (!player.storage.xinxhjpingjian_check) {
					player.storage.xinxhjpingjian_check = {};
				}
			},
			getCharacterList() {
				if (!_status.characterlist) {
					game.initCharacterList();
				}
				const allList = _status.characterlist.slice(0);
				game.countPlayer(current => {
					for (const name of [current.name, current.name1, current.name2]) {
						if (name && lib.character[name] && name.indexOf("gz_shibing") !== 0 && name.indexOf("gz_jun_") !== 0) {
							allList.add(name);
						}
					}
				});
				allList.randomSort();
				return allList;
			},
			clearTempSkills(player, skills) {
				const storage = player.storage.xinxhjpingjian_check;
				if (!storage) {
					return;
				}
				const list = Array.isArray(skills) ? skills : Object.keys(storage);
				if (!list.length) {
					return;
				}
				player.removeSkill(list);
				const names = player.tempname && player.tempname.filter(i => list.some(skill => get.character(i, 3)?.includes(skill)));
				if (names?.length) {
					get.nameList(player).forEach(name2 => {
						const { tempname } = get.character(name2);
						if (tempname && Array.isArray(tempname)) {
							names.removeArray(tempname);
						}
					});
					game.broadcastAll((player2, names2) => player2.tempname.removeArray(names2), player, names);
				}
				for (const skill of list) {
					delete storage[skill];
				}
			},
			trigger: {
				player: ["phaseZhunbeiBegin", "phaseJieshuBegin", "damageEnd"],
				source: "damageSource",
			},
			frequent: true,
			async content(event, trigger, player) {
				if (!player.storage.xinxhjpingjian_check) {
					player.storage.xinxhjpingjian_check = {};
				}
				lib.skill.xinxhjpingjian.clearTempSkills(player);
				const allList = lib.skill.xinxhjpingjian.getCharacterList();
				const list = [];
				const skills2 = [];
				const triggerName = event.triggername;
				const isSource = triggerName === "damageSource";
				for (const name2 of allList) {
					if (name2.includes("zuoci") || name2.includes("xushao")) {
						continue;
					}
					const characterSkills = get.character(name2, 3);
					if (!Array.isArray(characterSkills)) {
						continue;
					}
					for (const skill of characterSkills) {
						if (skill === "xinxhjpingjian" || skill === "pingjian") {
							continue;
						}
						if (player.hasSkill(skill, null, null, false)) {
							continue;
						}
						if (skills2.includes(skill)) {
							list.add(name2);
							skills2.add(skill);
							continue;
						}
						const expandedSkills = [skill];
						game.expandSkills(expandedSkills);
						for (const expandedSkill of expandedSkills) {
							const info = lib.skill[expandedSkill];
							if (get.is.zhuanhuanji(expandedSkill, player)) {
								continue;
							}
							if (!info || !info.trigger || info.silent || info.charlotte || info.limited || info.juexingji || info.hiddenSkill || info.dutySkill || (info.zhuSkill && !player.isZhu2())) {
								continue;
							}
							const triggerTarget = isSource ? info.trigger.source : info.trigger.player;
							if (!triggerTarget) {
								continue;
							}
							if (triggerTarget === triggerName || (Array.isArray(triggerTarget) && triggerTarget.includes(triggerName))) {
								if (info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg)) {
									continue;
								}
								if (info.init) {
									continue;
								}
								if (info.filter) {
									try {
										const bool = info.filter(trigger, player, triggerName);
										if (!bool) {
											continue;
										}
									} catch (e) {
										continue;
									}
								}
								list.add(name2);
								skills2.add(skill);
								break;
							}
						}
					}
					if (list.length > 2) {
						break;
					}
				}
				if (!skills2.length) {
					return;
				}
				event.list = list;
				const result = await player
					.chooseControl({ controls: skills2 })
					.set("dialog", ["评荐：请选择尝试发动的技能", [list, "character"]])
					.set("ai", () => {
						const { controls } = get.event();
						return controls.reduce((a, b) => (get.skillRank(a, "inout") >= get.skillRank(b, "inout") ? a : b), controls[0]);
					})
					.forResult();
				if (!result?.control) {
					return;
				}
				player.addTempSkill(result.control);
				player.storage.xinxhjpingjian_check[result.control] = {
					event: trigger.name === "damage" ? trigger : trigger.name,
					triggerName,
				};
				const name = event.list.find(name2 => get.character(name2, 3)?.includes(result.control));
				if (name) {
					game.broadcastAll((player2, name2) => (player2.tempname ??= []).add(name2), player, name);
				}
			},
			group: "xinxhjpingjian_use",
			subSkill: {
				use: {
					audio: "xinxshiren",
					enable: "phaseUse",
					usable: 1,
					manualConfirm: true,
					sourceSkill: "xinxhjpingjian",
					prompt: () => lib.translate.xinxhjpingjian_info,
					async content(event, trigger, player) {
						if (!player.storage.xinxhjpingjian_check) {
							player.storage.xinxhjpingjian_check = {};
						}
						lib.skill.xinxhjpingjian.clearTempSkills(player);
						const list = [];
						const skills2 = [];
						const phaseUseEvent = event.getParent("chooseToUse") || event.getParent(2);
						const allList = lib.skill.xinxhjpingjian.getCharacterList();
						for (const name2 of allList) {
							if (name2.includes("zuoci") || name2.includes("xushao")) {
								continue;
							}
							const characterSkills = get.character(name2, 3);
							if (!Array.isArray(characterSkills)) {
								continue;
							}
							for (const skill of characterSkills) {
								if (skill === "xinxhjpingjian" || skill === "pingjian") {
									continue;
								}
								if (player.hasSkill(skill, null, null, false)) {
									continue;
								}
								if (get.is.locked(skill, player)) {
									continue;
								}
								if (skills2.includes(skill)) {
									list.add(name2);
									skills2.add(skill);
									continue;
								}
								const baseInfo = lib.skill[skill];
								const skillInfoText = get.plainText(lib.translate[`${skill}_info`] || "");
								if (
									baseInfo &&
									!get.is.zhuanhuanji(skill, player) &&
									!baseInfo.charlotte &&
									!baseInfo.limited &&
									!baseInfo.juexingji &&
									!baseInfo.hiddenSkill &&
									!baseInfo.dutySkill &&
									!(baseInfo.zhuSkill && !player.isZhu2()) &&
									!(baseInfo.ai && (baseInfo.ai.combo || baseInfo.ai.notemp || baseInfo.ai.neg)) &&
									!baseInfo.init &&
									skillInfoText.includes("当你于出牌阶段") &&
									!skillInfoText.includes("当你于出牌阶段外")
								) {
									list.add(name2);
									skills2.add(skill);
									continue;
								}
								const expandedSkills = [skill];
								game.expandSkills(expandedSkills);
								for (const expandedSkill of expandedSkills) {
									const skillInfo = lib.skill[expandedSkill];
									if (get.is.zhuanhuanji(expandedSkill, player)) {
										continue;
									}
									if (!skillInfo || !skillInfo.enable || skillInfo.charlotte || skillInfo.limited || skillInfo.juexingji || skillInfo.hiddenSkill || skillInfo.dutySkill || (skillInfo.zhuSkill && !player.isZhu2())) {
										continue;
									}
									if (
										skillInfo.enable === "phaseUse" ||
										(Array.isArray(skillInfo.enable) && skillInfo.enable.includes("phaseUse")) ||
										skillInfo.enable === "chooseToUse" ||
										(Array.isArray(skillInfo.enable) && skillInfo.enable.includes("chooseToUse"))
									) {
										if (skillInfo.ai && (skillInfo.ai.combo || skillInfo.ai.notemp || skillInfo.ai.neg)) {
											continue;
										}
										if (skillInfo.init || skillInfo.onChooseToUse) {
											continue;
										}
										if (skillInfo.filter) {
											try {
												const bool = skillInfo.filter(phaseUseEvent, player);
												if (!bool) {
													continue;
												}
											} catch (e) {
												continue;
											}
										} else if (skillInfo.viewAs && typeof skillInfo.viewAs !== "function") {
											try {
												if (phaseUseEvent.filterCard && !phaseUseEvent.filterCard(skillInfo.viewAs, player, phaseUseEvent)) {
													continue;
												}
												if (skillInfo.viewAsFilter && skillInfo.viewAsFilter(player) === false) {
													continue;
												}
											} catch (e) {
												continue;
											}
										}
										list.add(name2);
										skills2.add(skill);
										break;
									}
								}
							}
							if (list.length > 2) {
								break;
							}
						}
						if (!skills2.length) {
							return;
						}
						event.list = list;
						const result = await player
							.chooseControl({ controls: skills2 })
							.set("dialog", ["评荐：请选择尝试发动的技能", [list, "character"]])
							.set("ai", () => {
								const { controls } = get.event();
								return controls.reduce((a, b) => (get.skillRank(a, "inout") >= get.skillRank(b, "inout") ? a : b), controls[0]);
							})
							.forResult();
						if (!result?.control) {
							return;
						}
						player.addTempSkill(result.control);
						player.storage.xinxhjpingjian_check[result.control] = {
							event: "phaseUse",
							triggerName: "phaseUseEnd",
						};
						const name = event.list.find(name2 => get.character(name2, 3)?.includes(result.control));
						if (name) {
							game.broadcastAll((player2, name2) => (player2.tempname ??= []).add(name2), player, name);
						}
					},
					ai: {
						order: 12,
						result: {
							player: 1,
						},
					},
				},
				check: {
					charlotte: true,
					trigger: { player: ["useSkill", "logSkillBegin"] },
					sourceSkill: "xinxhjpingjian",
					filter(event, player) {
						const info = get.info(event.skill);
						if (info && info.charlotte) {
							return false;
						}
						const skill = get.sourceSkillFor(event);
						return Boolean(player.storage.xinxhjpingjian_check?.[skill]);
					},
					direct: true,
					firstDo: true,
					priority: Infinity,
					async content(event, trigger, player) {
						const skill = get.sourceSkillFor(trigger);
						lib.skill.xinxhjpingjian.clearTempSkills(player, [skill]);
					},
					group: "xinxhjpingjian_check2",
				},
				check2: {
					charlotte: true,
					trigger: {
						player: ["phaseUseEnd", "phaseZhunbeiBegin", "phaseJieshuBegin", "damageEnd"],
						source: "damageSource",
					},
					sourceSkill: "xinxhjpingjian",
					filter(event, player, name) {
						const storage = player.storage.xinxhjpingjian_check;
						if (!storage) {
							return false;
						}
						return Object.keys(storage).some(skill => {
							const info = storage[skill];
							if (!info || info.triggerName !== name) {
								return false;
							}
							if (event.name !== "damage") {
								return info.event === event.name;
							}
							return info.event === event;
						});
					},
					direct: true,
					lastDo: true,
					priority: -Infinity,
					async content(event, trigger, player) {
						const storage = player.storage.xinxhjpingjian_check;
						if (!storage) {
							return;
						}
						const name = event.triggername;
						const skills2 = Object.keys(storage).filter(skill => {
							const info = storage[skill];
							if (!info || info.triggerName !== name) {
								return false;
							}
							if (trigger.name !== "damage") {
								return info.event === trigger.name;
							}
							return info.event === trigger;
						});
						lib.skill.xinxhjpingjian.clearTempSkills(player, skills2);
					},
				},
			},
			ai: {
				threaten: 5,
			},
		},
		//星张郃
		xinxhjjunxi: {
			audio: 'starjunxi',
			trigger: {
				player: ["phaseUseBegin", "phaseUseEnd"],
			},
			filter(event, player, name, list) {
				if (name == "phaseUseEnd") {
					return list[0]?.isIn();
				}
				return game.hasPlayer(current => current != player);
			},
			getIndex(event, player, name) {
				if (name == "phaseUseEnd") {
					return player.getStorage("xinxhjjunxi");
				}
				return 1;
			},
			async cost(event, trigger, player) {
				if (event.triggername == "phaseUseEnd") {
					event.result = {
						bool: true,
						targets: [event.indexedData[0]],
					};
					return;
				}
				event.result = await player
					.chooseTarget(get.prompt2(event.skill), lib.filter.notMe)
					.set("ai", target => {
						return -get.attitude(get.player(), target);
					})
					.forResult();
			},
			intro: {
				content(storage) {
					return storage.map(info => `${get.translation(info[0])}：${info[1]}`).join("<br>");
				},
			},
			onremove: true,
			async content(event, trigger, player) {
				const target = event.targets[0],
					num = player.countCards("h");
				if (event.triggername == "phaseUseBegin") {
					player.markAuto('xinxhjjunxi', [[target, num]]);
					return;
				}
				const list = player.getStorage('xinxhjjunxi'),
					index = list.findIndex(info => info[0] == target);
				if (index < 0) {
					return;
				}
				const num2 = list.splice(index, 1)[0][1];
				player.setStorage('xinxhjjunxi', list, true);
				const numx = Math.abs(num - num2);
				if (numx > 0) {
					//await player.chooseToDiscard("he", true, 2);
					await player.draw(2);
					//return;
				}
				const result =
					target.countDiscardableCards(target, "he") > 0
						? await target
							.chooseToDiscard(`弃置${get.cnNumber(numx)}张牌，每少弃置一张牌便失去1点体力`, [1, numx], "he")
							.set("ai", card => {
								const { eff, maxNum: num, player } = get.event();
								if (eff > 0) {
									const numx = num - ui.selected.cards.length;
									if (numx < player.hp) {
										return 0;
									}
								}
								return 10 - get.value(card);
							})
							.set("complexCard", true)
							.set("maxNum", numx)
							.set("eff", get.effect(target, { name: "losehp" }, target, target))
							.forResult()
						: {
							bool: false,
						};
				if (result?.bool && result.cards?.length) {
					const numx2 = numx - result.cards.length;
					if (numx2 > 0) {
						await target.loseHp(numx2);
					}
				} else {
					await target.loseHp(numx);
				}
			},
		},
		xinxhjjixian: {
			audio: 'starjixian',
			trigger: {
				player: "phaseUseAfter",
			},
			filter(event, player) {
				const evt = game.getGlobalHistory("everything", evt => evt.name == "phaseUse" && evt.player == player)[0];
				if (!evt || _status.currentPhase != player) {
					return false;
				}
				return !player.hasHistory("useCard", evtx => evtx.getParent("phaseUse") == evt && ["basic", "trick"].includes(get.type2(evtx.card)));
			},
			forced: true,
			locked: false,
			async content(event, trigger, player) {
				const evt = trigger.getParent("phase", true);
				if (evt) {
					evt.phaseList.splice(evt.num + 1, 0, `phaseUse|${event.name}`);
					player
						.when("phaseUseBegin")
						.filter(evt => evt._extraPhaseReason == event.name)
						.step(async (event, trigger, player) => {
							player.addTempSkill(`xinxhjjixian_limit`, "phaseChange");
						});
				}
			},
			subSkill: {
				limit: {
					charlotte: true,
					mod: {
						cardEnabled(card, player) {
							if (get.type(card) == "equip") {
								return false;
							}
						},
					},
				},
			},
		},
		//族荀谌
		xinxhjsankuang: {
			audio: 'clansankuang',
			trigger: { player: "useCardAfter" },
			//locked: true,
			filter(event, player) {
				if (!game.hasPlayer(current => current != player)) {
					return false;
				}
				const type = get.type2(event.card);
				return player.getHistory("useCard", evt => get.type2(evt.card) == type).indexOf(event) == 0;//getRoundHistory
			},
			getNum(player) {
				return (player.countCards("ej") > 0) + player.isDamaged() + (Math.max(0, player.hp) <= player.countCards("h"));
			},
			async cost(event, trigger, player) {
				const func = (event, player) => {
					const name = 'xinxhjsankuang';
					game.countPlayer(target => {
						if (target != player) {
							target.prompt(get.translation(name) + get.info(name).getNum(target));
						}
					});
				};
				if (event.player == game.me) {
					func(event, player);
				} else if (event.isOnline()) {
					player.send(func, event, player);
				}
				const cards = trigger.cards.filterInD("o");
				event.result = await player
					.chooseTarget("三恇：选择一名其他角色", "令其交给你至少X张牌" + (cards.length ? "，然后其获得" + get.translation(cards) : "") + "（X为以下条件中其满足的项数：场上有牌、已受伤、体力值小于手牌数）", lib.filter.notMe)
					.set("ai", target => {
						const { player, goon } = get.event();
						const att = get.attitude(player, target),
							num = lib.skill.xinxhjsankuang.getNum(target);
						if (num == 0) {
							return att;
						}
						if (goon) {
							return -att;
						}
						return -Math.sqrt(Math.abs(att)) - lib.skill.xinxhjsankuang.getNum(target);
					})
					.set(
						"goon",
						Math.max.apply(
							Math,
							trigger.cards.map(i => get.value(i))
						) <= 5 || trigger.cards.filterInD("o").length == 0
					)
					.forResult();
			},
			async content(event, trigger, player) {
				const {
					targets: [target],
				} = event;
				const num = lib.skill.xinxhjsankuang.getNum(target),
					num2 = target.countCards("he");
				const cards = trigger.cards.filterInD("o");
				const result =
					num2 == 0
						? { bool: false }
						: await target
							.chooseToGive(player, "he", num > 0, [Math.min(num2, num), Infinity], "allowChooseAll")
							.set("ai", get.unuseful)
							.set("prompt", num > 0 ? "是否交给" + get.translation(player) + "任意张牌" + (cards.length ? "并获得" + get.translation(cards) : "") + "？" : "交给" + get.translation(player) + "至少" + get.cnNumber(num) + "张牌")
							.forResult();
				if (!result?.bool || !result.cards?.length || !cards.length) {
					return;
				}
				await game.delayx();
				if (trigger.cards.filterInD().length) {
					await target.gain(trigger.cards.filterInD(), "gain2", "bySelf");
				}
				/* else if (trigger.cards.filterInD("e").length) {
					await target.gain(trigger.cards.filterInD("e"), get.owner(trigger.cards.filterInD("e")[0]), "give");
				} */
			},
			ai: {
				reverseOrder: true,
				skillTagFilter(player) {
					if (player.getHistory("useCard", evt => get.type(evt.card) == "equip").length > 0) {
						return false;
					}
				},
				effect: {
					target_use(card, player, target) {
						if (player == target && get.type(card) == "equip" && !player.getHistory("useCard", evt => get.type(evt.card) == "equip").length == 0) {
							return [1, 3];
						}
					},
				},
				threaten: 1.6,
			},
		},
		xinxhjbeishi: {
			init(player, skill) {
				if (player.getStorage(skill).length > 0) return;
				player.addSkill(skill + "_mark");
				const history = player.getAllHistory("useSkill", evt => evt.skill == "xinxhjsankuang");
				if (history.length) {
					const { targets } = history[0];
					player.markAuto(skill, targets);
				}
			},
			onremove: true,
			audio: 'clanbeishi',
			trigger: { global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"] },
			forced: true,
			filter(event, player) {
				/* if (player.isHealthy()) {
					return false;
				} */
				/* const history = player.getAllHistory("useSkill", evt => evt.skill == "xinxhjsankuang");
				if (!history.length) {
					return false;
				}
				const target = history[0].targets[0];
				if (target.countCards("h")) {
					return false;
				}
				const evt = event.getl(target);
				return evt?.hs?.length; */
				return game.hasPlayer((current) => {
					if (current.countCards("h")) {
						return false;
					}
					if (!player.getStorage('xinxhjbeishi').includes(current)) {
						return false;
					}
					const evt = event.getl(current);
					return evt && evt.hs && evt.hs.length;
				});
			},
			async content(event, trigger, player) {
				await player.chooseDrawRecover(2, true);
			},
			derivation: "xinxhjsankuang",
			ai: { combo: "xinxhjsankuang" },
			intro: {
				mark(dialog, storage, player) {
					dialog.addText(`每当${storage.map(key => get.translation(key.name)).join("、")}失去最后的手牌，你回复1点体力或摸两张牌`);
					if (storage) dialog.addSmall([storage.map(key => key.name), "character"]);
				},
			},
			subSkill: {
				mark: {
					trigger: { player: "logSkillBegin" },
					silent: true,
					firstDo: true,
					filter(event, player) {
						/* const history = player.getAllHistory("useSkill", evt => evt.skill == "xinxhjsankuang");
						return history.map(evt => evt.event).indexOf(event.getParent()) == 0; */
						return event.skill == "xinxhjsankuang";
					},
					async content(event, trigger, player) {
						player.markAuto("xinxhjbeishi", trigger.targets);
					},
				},
			},
		},
		//谋庞统
		xinxhjsbyinmou: {
			audio: 'dcsbyinmou',
			audioname: ["dc_sb_pangtong_shadow"],
			zhuanhuanji(player, skill) {
				player.storage[skill] = !player.storage[skill];
				player.changeSkin({ characterName: "xinxhj_sb_pangtong" }, "dc_sb_pangtong" + (player.storage[skill] ? "_shadow" : ""));
			},
			marktext: "☯",
			mark: true,
			intro: {
				content(storage, player) {
					return `每个回合结束时，若本回合有角色失去手牌数不小于其当前手牌数，你可观看牌堆顶三张牌并交给其中一名角色其中一张，此牌离开其手牌区时，${storage ? "其弃置体力值张手牌" : "摸体力值张牌（至多摸五）"}。`;
				},
			},
			trigger: { player: "phaseEnd" },
			filter(event, player) {
				return get.info("xinxhjsbyinmou").getTargets().length > 0;
			},
			getTargets() {
				return game.filterPlayer(target => {
					let cards = [];
					target.checkHistory("lose", evt => {
						if (evt.hs?.length) {
							cards.addArray(evt.hs);
						}
					});
					return cards.length >= target.countCards("h");
				});
			},
			prompt2(event, player) {
				const targets = get.info("xinxhjsbyinmou").getTargets();
				return `${get.skillInfoTranslation("xinxhjsbyinmou", player, false)}<br><span class=bluetext>可选目标：${get.translation(targets)}</span>`;
			},
			check(event, player) {
				const targets = get.info("xinxhjsbyinmou").getTargets();
				let sgn = 1;
				if (player.getStorage("xinxhjsbyinmou", false)) {
					sgn = -1;
				}
				return targets.some(target => get.attitude(player, target) * sgn > 0);
			},
			async content(event, trigger, player) {
				const bool = !!player.getStorage(event.name, false);
				const targets = get.info(event.name).getTargets();
				player.changeZhuanhuanji(event.name);
				const cards = get.cards(3, true);
				const result = await player
					.chooseButtonTarget({
						createDialog: [`寅谋：将一张牌交给一名角色`, cards],
						targets: targets,
						filterTarget(card, player, target) {
							return get.event().targets?.includes(target);
						},
						bool: bool,
						forced: true,
						filterButton: true,
						ai1(button) {
							return get.value(button.link) * (!bool ? 1 : -1);
						},
						ai2(target) {
							return get.attitude(get.player(), target) * (!bool ? 1 : -1) * (114514 - target.countCards("h"));
						},
					})
					.forResult();
				if (!result?.bool || !result.links?.length || !result.targets?.length) {
					return;
				}
				const {
					links: [card],
					targets: [target],
				} = result;
				player.line(target, "green");
				target.addSkill(`${event.name}_effect`);
				game.log(player, "将牌堆顶的一张牌交给了", target);
				const next = target.gain(card, "draw");
				next.gaintag.add(`${event.name}${bool ? "_shadow" : ""}`);
				await next;
			},
			group: ["xinxhjsbyinmou_change"],
			subSkill: {
				effect: {
					trigger: {
						player: "loseAfter",
						global: ["gainAfter", "loseAsyncAfter", "addJudgeAfter", "equipAfter", "addToExpansionAfter"],
					},
					getIndex(event, player) {
						return event.getl(player).hs;
					},
					filter(event, player, name, card) {
						if (!card || !card.cardid) {
							return false;
						}
						const evt = event.getl(player);
						const gaintag = evt.gaintag_map[card.cardid];
						if (Array.isArray(gaintag)) {
							if (gaintag.includes("xinxhjsbyinmou")) {
								return player.getHp() > 0;
							}
							if (gaintag.includes("xinxhjsbyinmou_shadow")) {
								return player.countDiscardableCards(player, "h") > 0 && player.getHp() > 0;
							}
						}
						return false;
					},
					forced: true,
					locked: false,
					async content(event, trigger, player) {
						const card = event.indexedData,
							gaintag = trigger.getl(player).gaintag_map[card.cardid];
						if (!Array.isArray(gaintag)) {
							return;
						}
						if (gaintag.includes("xinxhjsbyinmou")) {
							const num = Math.min(5, player.getHp());
							if (num > 0) {
								await player.draw(num);
							}
						}
						if (gaintag.includes("xinxhjsbyinmou_shadow")) {
							const num = Math.min(player.countDiscardableCards(player, "h"), player.getHp());
							if (num > 0) {
								await player.chooseToDiscard(num, "h", true, "allowChooseAll");
							}
						}
					},
				},
				change: {
					audio: "dcsbyinmou",
					audioname: ["dc_sb_pangtong_shadow"],
					trigger: {
						global: "phaseBefore",
						player: "enterGame",
					},
					filter(event, player) {
						return event.name != "phase" || game.phaseNumber == 0;
					},
					prompt2(event, player) {
						return "切换【寅谋】为状态" + (player.storage.xinxhjsbyinmou ? "阳" : "阴");
					},
					check: () => Math.random() > 0.5,
					async content(event, trigger, player) {
						player.changeZhuanhuanji("xinxhjsbyinmou");
					},
				},
			},
		},
		xinxhjsbhongce: {
			audio: 'dcsbhongce',
			audioname: ["dc_sb_pangtong_shadow"],
			trigger: { global: "roundStart" },
			enable: "phaseUse",
			onChooseToUse(event) {
				if (game.online) {
					return;
				}
				const evts = event.player.getAllHistory("custom", evt => evt.skill == "xinxhjsbhongce");
				event.set("hongceEvts", evts);
			},
			filter(event, player) {
				if (event.name == "phase") {
					return true;
				}
				return !player.hasSkill("xinxhjsbhongce_used") && event.hongceEvts?.length;
			},
			filterTarget(card, player, target) {
				const { hongceEvts: evts } = get.event();
				const link = evts[0].link;
				return link == "draw" || target.countCards("h") > 0;
			},
			async cost(event, trigger, player) {
				const result = await player
					.chooseTarget("宏策：令一名角色选择一项执行", get.skillInfoTranslation(event.skill), true)
					.set("ai", target => {
						const player = get.player();
						return get.attitude(player, target);
					})
					.forResult();
				if (result?.bool && result.targets?.length) {
					event.result = {
						bool: true,
						targets: result.targets,
					};
				}
			},
			prompt(event, player) {
				// 起许劭【评荐】询问发动触发技时会读技能的prompt以生成“是否发动某某技能”的技能提示，使用trigger和enable一起写的写法时需要注意prompt里分类讨论
				if (event.name == "phase") {
					return get.prompt("xinxhjsbhongce", null, player);
				}
				//const link = event.hongceEvts?.[0]?.link;
				const link = event.hongceEvts?.at(-1)?.link;
				switch (link) {
					case "sha": {
						return "令一名角色弃置半数手牌（向上取整）并获得等量张伤害牌，视为使用一张【杀】";
					}
					case "recast": {
						return "令一名角色重铸一张手牌，视为使用一张单目标普通锦囊牌";
					}
					default: {
						return "令一名角色摸三张牌，这些牌不计入手牌上限";
					}
				}
			},
			logAudio(event, player) {
				if (event.name == "phase") {
					return 2;
				} else {
					const evts = player.getAllHistory("custom", evt => evt.skill == "xinxhjsbhongce");
					if (evts.length) {
						//const link = evts[0].link;
						const link = evts.at(-1).link;
						switch (link) {
							case "sha":
								return player.storage.xinxhjsbyinmou ? "dcsbhongce_dc_sb_pangtong_shadow3.mp3" : "dcsbhongce3.mp3";
							case "recast":
								return player.storage.xinxhjsbyinmou ? "dcsbhongce_dc_sb_pangtong_shadow4.mp3" : "dcsbhongce4.mp3";
							default:
								return player.storage.xinxhjsbyinmou ? "dcsbhongce_dc_sb_pangtong_shadow5.mp3" : "dcsbhongce5.mp3";
						}
					}
				}
			},
			async content(event, trigger, player) {
				const {
					targets: [target],
				} = event;
				let link;
				if (trigger?.name == "phase") {
					const result = await target
						.chooseButton(
							[
								`宏策：选择一项执行`,
								[
									[
										["sha", "弃置半数手牌（向上取整）并获得等量张伤害牌，视为使用一张【杀】"],
										["recast", "重铸一张手牌，视为使用一张单目标普通锦囊牌"],
										["draw", "摸三张牌，这些牌不计入手牌上限"],
									],
									"textbutton",
								],
							],
							true
						)
						.set("filterButton", button => {
							return button.link == "draw" || get.player().hasCards("h");
						})
						.set("ai", () => Math.random())
						.forResult();
					if (result?.bool && result.links?.length) {
						link = result.links[0];
						player.getHistory("custom").push({ skill: event.name, link: link });
					}
				} else {
					player.addTempSkill("xinxhjsbhongce_used", { global: "phaseAnyAfter" });
					const evts = player.getAllHistory("custom", evt => evt.skill == event.name);
					if (evts.length) {
						//link = evts[0].link;
						link = evts[evts.length - 1].link;
					}
				}
				if (!link) {
					return;
				}
				switch (link) {
					case "sha": {
						const num = Math.ceil(target.countCards("h") / 2);
						if (num > 0) {
							const result = await target
								.chooseToDiscard("宏策：弃置半数手牌（向上取整）并获得等量张伤害牌", num, true, "allowChooseAll")
								.set("ai", card => {
									return 7 - get.value(card);
								})
								.forResult();
							if (result?.bool && result.cards?.length) {
								const cards = [];
								while (cards.length < result.cards.length) {
									const card = get.cardPile2(card => get.is.damageCard(card) && !cards.includes(card), "random");
									if (card) {
										cards.add(card);
									} else {
										break;
									}
								}
								if (cards.length) {
									await target.gain(cards, "gain2").set("log", false);
								}
							}
						}
						const card = new lib.element.VCard({ name: "sha", isCard: true });
						if (target.hasUseTarget(card)) {
							await target.chooseUseTarget(card, false, true);
						}
						break;
					}
					case "recast": {
						if (target.hasCards("h", lib.filter.cardRecastable)) {
							const result = await target
								.chooseCard("h", true, "宏策：请重铸一张手牌", lib.filter.cardRecastable)
								.set("ai", card => {
									return 8 - get.value(card);
								})
								.forResult();
							if (result?.bool && result.cards?.length) {
								await target.recast(result.cards);
							}
						}
						const list = get.inpileVCardList(info => {
							if (info[0] != "trick") {
								return false;
							}
							const infox = lib.card[info[2]];
							if (infox.notarget) {
								return false;
							}
							const check = () => {
								const select = infox.selectTarget;
								if (select !== undefined) {
									if (Array.isArray(select)) {
										if (select[0] < 0) {
											return infox.toself;
										}
										return select[0] == 1 && select[1] == 1;
									}
									if (select < 0) {
										return infox.toself;
									}
									return select == 1;
								}
								return true;
							};
							if (!check()) {
								return false;
							}
							const card = new lib.element.VCard({ name: info[2], isCard: true });
							return target.hasUseTarget(card);
						});
						if (!list.length) {
							return;
						}
						const result =
							list.length > 1
								? await target
									.chooseButton(["宏策：视为使用一张单目标普通锦囊牌", [list, "vcard"]], true)
									.set("ai", button => {
										const card = new lib.element.VCard({ name: button.link[2], isCard: true });
										return get.player().getUseValue(card);
									})
									.forResult()
								: {
									bool: true,
									links: list,
								};
						if (result?.bool && result.links?.length) {
							const card = new lib.element.VCard({ name: result.links[0][2], isCard: true });
							if (target.hasUseTarget(card)) {
								await target.chooseUseTarget(card, true, false);
							}
						}
						break;
					}
					default: {
						target.addSkill("xinxhjsbhongce_limit");
						const next = target.draw(3);
						next.gaintag.add("xinxhjsbhongce");
						await next;
						break;
					}
				}
			},
			ai: {
				order: 7,
				result: {
					target: 2,
				},
			},
			subSkill: {
				used: {
					charlotte: true,
				},
				limit: {
					charlotte: true,
					onremove(player, skill) {
						player.removeGaintag("xinxhjsbhongce");
					},
					mod: {
						ignoredHandcard(card, player) {
							if (card.hasGaintag("xinxhjsbhongce")) {
								return true;
							}
						},
						cardDiscardable(card, player, name) {
							if (name == "phaseDiscard" && card.hasGaintag("xinxhjsbhongce")) {
								return false;
							}
						},
					},
				},
			},
		},
		//新杀曹爽
		xinxhjjianzhuan: {
			audio: 'dcjianzhuan',
			trigger: { player: "useCard" },
			filter(event, player) {
				const evtx = event.getParent("phaseUse");
				return (
					player.getHistory("useSkill", evt => {
						return evt.skill == "xinxhjjianzhuan";//&& evt.event.getParent("phaseUse") == evtx
					}).length <
					4 - player.getStorage("xinxhjjianzhuan").length
				);
			},
			forced: true,
			derivation: "xinxhjjianzhuan_faq",
			async content(event, trigger, player) {
				const evtx = event.getParent("phaseUse"),
					num = player.getHistory("useSkill", evt => {
						return evt.skill == "xinxhjjianzhuan";//&& evt.event.getParent("phaseUse") == evtx
					}).length,
					info = get.info("xinxhjjianzhuan").choices;
				let choices = [],
					choiceList = [],
					map = {};
				for (const i in info) {
					map[info[i].intro] = i;
					if (player.getStorage("xinxhjjianzhuan").includes(i) || player.getStorage("xinxhjjianzhuan_used").includes(i)) {
						continue;
					}
					choices.push(info[i].intro);
					choiceList.push(info[i].introx(num));
				}
				const { control } = await player
					.chooseControl(choices)
					.set("choiceList", choiceList)
					.set("ai", () => {
						const player = get.event().player,
							num = get.event().num,
							info = get.info("xinxhjjianzhuan").choices;
						let choices = get.event().controls.slice(),
							map = get.event().map;
						return choices.sort((a, b) => info[map[b]].ai_effect(player, num) - info[map[a]].ai_effect(player, num))[0];
					})
					.set("num", num)
					.set("map", map)
					.set("prompt", "渐专：请选择一项执行")
					.forResult();
				if (control) {
					if (!player.storage.xinxhjjianzhuan_used) {
						player.when({ global: "phaseChange" }).step(async () => delete player.storage.xinxhjjianzhuan_used);
					}
					player.markAuto("xinxhjjianzhuan_used", [map[control]]);
					await info[map[control]].content(player, num);
				}
			},
			choices: {
				discard_target: {
					intro: "拆牌",
					introx: num => `令一名其他角色弃置${get.cnNumber(num)}张牌`,
					weight: 1,
					ai_effect(player, num) {
						return game.hasPlayer(target => {
							return player != target && get.effect(target, { name: "guohe_copy2" }, player, player) > 0;
						})
							? 2 + num
							: 0;
					},
					async content(player, num = 1) {
						if (!game.hasPlayer(current => current != player)) {
							return;
						}
						const { bool, targets } = await player
							.chooseTarget(`令一名其他角色弃置${get.cnNumber(num)}张牌`, true, lib.filter.notMe)
							.set("ai", target => {
								return get.effect(target, { name: "guohe_copy2" }, get.event().player, get.event().player) * Math.sqrt(Math.min(get.event().num, target.countDiscardableCards(target, "he")));
							})
							.set("num", num)
							.forResult();
						if (bool) {
							const target = targets[0];
							player.line(target);
							await target.chooseToDiscard(num, "he", true);
						}
					},
				},
				draw_self: {
					intro: "摸牌",
					introx: num => `摸${get.cnNumber(num)}张牌`,
					weight: 1,
					ai_effect(player, num) {
						return 3;
					},
					async content(player, num = 1) {
						await player.draw(num);
					},
				},
				recast_self: {
					intro: "重铸",
					introx: num => `重铸${get.cnNumber(num)}张牌`,
					weight: 1,
					ai_effect(player, num) {
						return 1;
					},
					async content(player, num = 1) {
						if (!player.hasCard(lib.filter.cardRecastable, "he")) {
							return;
						}
						const { bool, cards } = await player
							.chooseCard(`重铸${get.cnNumber(num)}张牌`, "he", num, lib.filter.cardRecastable, true)
							.set("ai", lib.skill.zhiheng.check)
							.forResult();
						if (bool) {
							await player.recast(cards);
						}
					},
				},
				discard_self: {
					intro: "弃牌",
					introx: num => `弃置${get.cnNumber(num)}张牌`,
					weight: "90%",
					ai_effect(player, num) {
						let cards = player.getCards("hs");
						cards.sort((a, b) => get.value(b) - get.value(a));
						cards = cards.slice(0, -Math.min(num, cards.length));
						return cards.some(card => player.hasValueTarget(card, true, true)) ? 4 : -4;
					},
					async content(player, num = 1) {
						await player.chooseToDiscard(num, "he", true, "allowChooseAll");
					},
				},
			},
			group: "xinxhjjianzhuan_remove",
			subSkill: {
				remove: {
					audio: "dcjianzhuan",
					trigger: { player: "phaseUseEnd" },
					filter(event, player) {
						if (player.getStorage("xinxhjjianzhuan").length >= 3) {
							return false;
						}
						return player.getStorage("xinxhjjianzhuan_used").length >= 4 - player.getStorage("xinxhjjianzhuan").length;
					},
					forced: true,
					async content(event, trigger, player) {
						const info = get.info("xinxhjjianzhuan").choices;
						let map = {};
						let unfixedWeightTotal = 0,
							remainedWeight = 100;
						let entries = [];
						for (const i in info) {
							const infox = info[i];
							map[infox.intro] = i;
							if (player.getStorage("xinxhjjianzhuan").includes(i)) {
								continue;
							}
							let weight = (infox.weight || 1).toString();
							if (weight.endsWith("%")) {
								weight = Math.min(remainedWeight, parseInt(weight.slice(0, -1)));
								entries.push([infox.intro, weight]);
								remainedWeight -= weight;
							} else {
								weight = parseInt(weight);
								unfixedWeightTotal += weight;
								entries.push([infox.intro, -weight]);
							}
						}
						entries = entries.map(entry => {
							let weight = entry[1];
							if (weight < 0) {
								weight = (-remainedWeight / unfixedWeightTotal) * weight;
							}
							return [entry[0], weight];
						});
						let rand = Math.random() * 100;
						let removeChoice = entries.find(entry => {
							rand -= entry[1];
							return rand < 0;
						})[0];
						if (get.isLuckyStar(player) && Object.keys(entries).includes("弃牌")) {
							removeChoice = "弃牌";
						}
						player.markAuto("xinxhjjianzhuan", [map[removeChoice]]);
						player.popup(removeChoice);
						game.log(player, "移去了", "#g" + removeChoice, "项");
					},
				},
			},
			mark: true,
			intro: {
				markcount(storage) {
					return 4 - (storage || []).length;
				},
				content(storage) {
					if (!(storage || []).length) {
						return "暂未移去任何项";
					}
					const info = get.info("xinxhjjianzhuan").choices;
					let str = "";
					for (const i of storage) {
						str += info[i].intro;
						str += "、";
					}
					str = str.slice(0, -1);
					return "已移去" + str + "项";
				},
			},
		},
		xinxhjfanshi: {
			audio: 'dcfanshi',
			trigger: { player: "phaseJieshuBegin" },
			filter(event, player) {
				return 4 - player.getStorage("xinxhjjianzhuan").length < 3;
			},
			forced: true,
			juexingji: true,
			skillAnimation: true,
			animationColor: "thunder",
			async content(event, trigger, player) {
				player.awakenSkill(event.name);
				const info = get.info("xinxhjjianzhuan").choices;
				let choices = [];
				for (const i in info) {
					if (!player.getStorage("xinxhjjianzhuan").includes(i)) {
						choices.push(i);
					}
				}
				if (choices.length) {
					for (const choice of choices) {
						for (let i = 1; i <= 3; i++) {
							await info[choice].content(player, 1);
						}
					}
				}
				await player.gainMaxHp(2);
				await player.recover(2);
				//await player.changeSkills(["xinxhjfudou"], ["xinxhjjianzhuan"]);
				player.unmarkSkill("xinxhjjianzhuan");
				delete player.storage.xinxhjjianzhuan;
				player.removeSkill("xinxhjjianzhuan_remove");
				await player.addSkills("xinxhjfudou");
			},
			derivation: ["xinxhjfudou", 'xinxhjjianzhuanre'],
			ai: { combo: "xinxhjjianzhuan" },
		},
		xinxhjfudou: {
			audio: 'dcfudou',
			trigger: { player: "useCardToPlayered" },
			filter(event, player) {
				if (event.targets.length != 1 || event.target == player) {
					return false;
				}
				const color = get.color(event.card);
				if (!["black", "red"].includes(color)) {
					return false;
				}
				const damage = event.target.getAllHistory("sourceDamage", evt => evt.player == player).length;
				return Math.min(1, damage) == (color == "black");
			},
			check(event, player) {
				const color = get.color(event.card);
				if (color == "red") {
					return get.attitude(player, event.target) > 0;
				}
				if (player.getHp() + player.countCards("hs", card => player.canSaveCard(card, player)) <= 1) {
					return false;
				}
				return get.effect(player, { name: "losehp" }, player, player) >= get.effect(event.target, { name: "losehp" }, player, player);
			},
			prompt2(event, player) {
				return "与" + get.translation(event.target) + "各" + (get.color(event.card) == "black" ? "失去1点体力" : "摸一张牌");
			},
			logTarget: "target",
			async content(event, trigger, player) {
				const color = get.color(trigger.card),
					target = trigger.target;
				if (color == "red") {
					await player.draw("nodelay");
					await target.draw();
				} else {
					await player.loseHp();
					await target.loseHp();
				}
			},
		},
		//友石韬
		xinxhjqinying: {
			audio: 'friendqinying',
			logAudio: () => 2,
			inherit: "dcctjiuxian",
			selectCard: [1, Infinity],
			allowChooseAll: true,
			position: "he",
			async content(event, trigger, player) {
				await player.recast(event.cards);
				player.addTempSkill("xinxhjqinying_effect");
				const card = new lib.element.VCard({ name: "juedou", isCard: true, storage: { xinxhjqinying: event.cards.length } });
				await player.chooseUseTarget(card, true);
			},
			ai: {
				order(item, player) {
					return 0.9 * get.order({ name: "juedou" }, player);
				},
				tag: {
					respond: 2,
					respondSha: 2,
					damage: 1,
				},
				result: {
					player(player) {
						const card = new lib.element.VCard({ name: "juedou", isCard: true, storage: { xinxhjqinying: true } });
						let target = null,
							maxval = 0;
						for (let i of game.filterPlayer()) {
							if (!player.canUse(card, i)) {
								continue;
							}
							let jdeff = get.effect(i, card, player, player);
							if (jdeff < 0) {
								continue;
							}
							if (jdeff / 5 > maxval) {
								target = i;
								maxval = jdeff / 5;
							}
						}
						if (target) {
							return maxval / 80;
						}
						return 0;
					},
				},
			},
			subSkill: {
				effect: {
					charlotte: true,
					global: "xinxhjqinying_global",
				},
				global: {
					charlotte: true,
					enable: "chooseToRespond",
					filter(event, player) {
						if (event.xinxhjqinying || !(Array.isArray(event.respondTo) && (event.respondTo[1]?.storage?.xinxhjqinying ?? 0) > 0)) {
							return false;
						}
						const source = event.respondTo[0],
							types = source.getStorage("friendgongli_shitao_qinying");
						return player.hasCard(card => lib.filter.cardDiscardable(card, player) && !types.includes(get.type2(card)), "hej");
					},
					filterCard: () => false,
					selectCard: [-2, -1],
					prompt() {
						const event = get.event();
						const source = event.respondTo[0],
							types = source.getStorage("friendgongli_shitao_qinying");
						return '<span class="text center">' + ["此流程还可发动" + event.respondTo[1].storage.xinxhjqinying + "次本效果", "弃置区域里的一张" + (types.length > 0 ? "非" + get.translation(types) : "") + "牌，视为打出【杀】"].map(str => "※" + str).join("<br>") + "</span>";
					},
					log: false,
					viewAs: { name: "sha" },
					async precontent(evt, trigger, player) {
						const event = evt.getParent(),
							types = event.respondTo[0].getStorage("friendgongli_shitao_qinying");
						const { bool } = await player
							.discardPlayerCard(player, "hej", true)
							.set("types", types)
							.set(
								"prompt",
								(() => {
									return '###钦英###<div class="text center">弃置区域里的一张' + (types.length > 0 ? "非" + get.translation(types) : "") + "牌，视为打出【杀】</div>";
								})()
							)
							.set("logSkill", ["xinxhjqinying", null, null, null, [get.rand(3, 4)]])
							.set("filterButton", button => !get.event().types.includes(get.type2(button.link)))
							.forResult();
						if (bool) {
							event.respondTo[1].storage.xinxhjqinying--;
							game.broadcastAll(
								(card, storage) => {
									card.storage = storage;
								},
								event.respondTo[1],
								event.respondTo[1].storage
							);
						} else {
							event.set("xinxhjqinying", true);
							event.goto(0);
						}
					},
					ai: {
						order(item, player) {
							const card = new lib.element.VCard({ name: "shunshou" });
							return get.effect(player, card, player, player) > 0 ? get.order(card, player) : 0.1;
						},
						respondSha: true,
						skillTagFilter(player, tag, arg) {
							if (arg === "use") {
								return false;
							}
							const event = get.event();
							if (event.xinxhjqinying || !(Array.isArray(event?.respondTo) && (event.respondTo[1]?.storage?.xinxhjqinying ?? 0) > 0)) {
								return false;
							}
							const source = event.respondTo[0],
								types = source.getStorage("friendgongli_shitao_qinying");
							return player.hasCard(card => lib.filter.cardDiscardable(card, player) && !types.includes(get.type2(card)), "hej");
						},
					},
				},
			},
		},
		xinxhjlunxiong: {
			audio: 'friendlunxiong',
			trigger: {
				player: "damageEnd",
				source: "damageSource",
			},
			onremove: true,
			filter(event, player) {
				const cardx = player.getCards("h", card => typeof get.number(card, player) === "number");
				if (!cardx.length) {
					return false;
				}
				return cardx.some(card => {
					if (!lib.filter.cardDiscardable(card, player)) {
						return false;
					}
					const number = get.number(card, player);
					if (number < (player.storage?.xinxhjlunxiong ?? 0)) {
						return false;
					}
					const cards = cardx.slice().remove(card);
					return !cards.length || number >= Math.max(...cards.map(i => get.number(i, player)));
				});
			},
			prompt2(event, player) {
				const cardx = player.getCards("h", card => typeof get.number(card, player) === "number");
				const card = cardx.find(card => {
					if (!lib.filter.cardDiscardable(card, player)) {
						return false;
					}
					const number = get.number(card, player);
					if (number < (player.storage?.xinxhjlunxiong ?? 0)) {
						return false;
					}
					const cards = cardx.slice().remove(card);
					return !cards.length || number >= Math.max(...cards.map(i => get.number(i, player)));
				}),
					number = get.number(card, player);
				return "弃置" + get.translation(card) + "并摸三张牌，本轮发动此技能弃置牌的点数须大于等于" + number;
			},
			check(event, player) {
				const cardx = player.getCards("h", card => typeof get.number(card, player) === "number");
				const card = cardx.find(card => {
					if (!lib.filter.cardDiscardable(card, player)) {
						return false;
					}
					const number = get.number(card, player);
					if (number < (player.storage?.xinxhjlunxiong ?? 0)) {
						return false;
					}
					const cards = cardx.slice().remove(card);
					return !cards.length || number >= Math.max(...cards.map(i => get.number(i, player)));
				});
				return get.effect(player, { name: "draw" }, player, player) * 3 > get.value(card, player);
			},
			async content(event, trigger, player) {
				const cardx = player.getCards("h", card => typeof get.number(card, player) === "number");
				if (!cardx.length) {
					return;
				}
				const card = cardx.find(card => {
					if (!lib.filter.cardDiscardable(card, player)) {
						return false;
					}
					const number = get.number(card, player);
					if (number < (player.storage?.xinxhjlunxiong ?? 0)) {
						return false;
					}
					const cards = cardx.slice().remove(card);
					return !cards.length || number >= Math.max(...cards.map(i => get.number(i, player)));
				});
				if (card) {
					const number = get.number(card, player);
					await player.discard(card);
					await player.draw(3);
					player.storage[event.name] = number;
					player.markSkill(event.name);
				}
				player
					.when({ global: "roundStart" }, false)
					.assign({
						firstDo: true,
					})
					.step(async (event, trigger, player) => {
						delete player.storage?.xinxhjlunxiong;
						player.unmarkSkill('xinxhjlunxiong');
					})
					.finish();
			},
			intro: { content: "发动〖论雄〗弃置牌的点数须大于等于#" },
		},
		xinxhj_friendgongli_shitao: {
			audio: 'friendgongli_shitao',
			trigger: {
				global: "phaseBefore",
				player: "enterGame",
			},
			filter(event, player) {
				/* if (lib.inpile.map(i => get.type2(i)).every(type => player.getStorage("friendgongli_shitao_qinying").includes(type))) {
					return false;
				}
				if (!game.hasPlayer(target => lib.characterSort?.mobile?.mobile_laoyouji?.some(name => get.is.playerNames(target, name)))) {
					return false;
				} */
				return event.name !== "phase" || game.phaseNumber === 0;
			},
			forced: true,
			async content(event, trigger, player) {
				//const num = game.countPlayer(target => lib.characterSort?.mobile?.mobile_laoyouji?.some(name => get.is.playerNames(target, name)));
				const num = 1;
				const types = lib.inpile
					.map(i => get.type2(i))
					.unique()
					.filter(type => !player.getStorage("friendgongli_shitao_qinying").includes(type));
				const choices =
					types.length > num
						? (
							await player
								.chooseButton(["共砺：请选择不可令〖钦英〗弃置的类别", [types.map(type => [type, get.translation(type)]), "tdnodes"]], true, [1, num])
								.set("ai", () => 1 + Math.random())
								.forResult()
						).links
						: types;
				if (choices?.length) {
					player.addSkill("friendgongli_shitao_qinying");
					player.markAuto("friendgongli_shitao_qinying", choices);
				}
			},
			subSkill: {
				qinying: {
					charlotte: true,
					onremove: true,
					intro: { content: "不可令〖钦英〗弃置$类别的牌" },
				},
			},
			ai: { combo: "friendqinying" },
		},
		//星甘宁
		xinxhjjinfan: {
			trigger: { player: ["phaseZhunbeiBegin", "phaseDiscardBegin"] },
			locked: false,
			audio: 'gnjinfan',
			filter(event, player) {
				/* const list = player
					.iterableGetCards("s", card => card.hasGaintag("xinxhjjinfan"))
					.map(card => get.suit(card))
					.toArray();
				if (list.length >= lib.suit.length) {
					return false;
				}
				return _status.connectMode || player.hasCards("h", card => !list.includes(get.suit(card))); */
				return player.countCards('h');
			},
			async cost(event, trigger, player) {
				/* const max = (() => {
					const list = new Set(player.iterableGetCards("s", card => card.hasGaintag("xinxhjjinfan")).map(card => get.suit(card)));
					const list2 = new Set(player.iterableGetCards("h").map(card => get.suit(card)));
					return Math.max(1, list2.difference(list).size);
				})(); */
				event.result = await player
					.chooseCard({
						prompt: get.prompt("xinxhjjinfan"),
						prompt2: "将至多四张手牌当做“铃”置于武将牌上",
						filterCard(card, player) {
							/* const suit = get.suit(card, player);
							return !player.countCards("s", cardx => cardx.hasGaintag("xinxhjjinfan") 
							&& get.suit(cardx, false) === suit) && !ui.selected.cards.some(cardx => get.suit(cardx, player) === suit); */
							return true;
						},
						selectCard: [1, 4],
						position: "h",
						complexCard: true,
						ai(card) {
							const player = _status.event.player;
							if (["sha", "shan", "wuxie", "caochuan"].includes(card.name)) {
								return 2 + Math.random();
							}
							return 10 + Math.random();
						},
					})
					.forResult();
			},
			async content(event, trigger, player) {
				game.log(player, "将", event.cards, "放到了武将牌上");
				const next = player.loseToSpecial(event.cards, "xinxhjjinfan");
				next.visible = true;
				await next;
				player.markSkill("xinxhjjinfan");
			},
			group: ["xinxhjjinfan_gain"],
			marktext: "铃",
			intro: {
				mark(dialog, storage, player) {
					dialog.addAuto(player.getCards("s", card => card.hasGaintag("xinxhjjinfan")));
				},
				markcount(storage, player) {
					return player.getCards("s", card => card.hasGaintag("xinxhjjinfan")).length;
				},
				onunmark(storage, player) {
					const cards = player.getCards("s", card => card.hasGaintag("xinxhjjinfan"));
					if (cards.length) {
						player.lose({
							cards,
							position: ui.discardPile,
						});
						player.$throw(cards, 1000);
						game.log(cards, "进入了弃牌堆");
					}
				},
			},
			mod: {
				aiOrder(player, card, num) {
					if (get.itemtype(card) === "card" && card.hasGaintag("xinxhjjinfan")) {
						return num + 0.5;
					}
				},
			},
			init(player, skill) {
				player.addSkill("xinxhjjinfan_nouse");
			},
			onremove(player, skill) {
				player.removeSkill("xinxhjjinfan_nouse");
			},
			subSkill: {
				nouse: {
					charlotte: true,
					locked: true,
					mod: {
						cardEnabled2(card, player) {
							if (get.itemtype(card) !== "card" || !card.hasGaintag("xinxhjjinfan")) {
								return;
							}
							if (!player.hasSkill("xinxhjjinfan")) {
								return false;
							}
						},
					},
				},
			},
		},
		xinxhjjinfan_gain: {
			audio: "gnjinfan",
			trigger: { player: "loseAfter" },
			forced: true,
			sourceSkill: "xinxhjjinfan",
			filter(event, player) {
				if (!event.ss || !event.ss.length) {
					return false;
				}
				for (const i in event.gaintag_map) {
					if (event.gaintag_map[i].includes("xinxhjjinfan")) {
						return true;
					}
					return false;
				}
			},
			async content(event, trigger, player) {
				const cards = [];
				for (const i of trigger.ss) {
					if (!trigger.gaintag_map[i.cardid] || !trigger.gaintag_map[i.cardid].includes("xinxhjjinfan")) {
						continue;
					}
					const suit = get.suit(i, false);
					const card = get.cardPile2(card => !cards.includes(card) && get.suit(card, false) === suit);
					if (card) {
						cards.push(card);
					}
				}
				const next = cards.length ? player.gain({ cards, animate: "gain2" }) : null;
				const num = player.countCards("s", card => card.hasGaintag("xinxhjjinfan"));
				if (num) {
					player.markSkill("xinxhjjinfan");
				} else {
					player.unmarkSkill("xinxhjjinfan");
				}
				if (cards.length) {
					await next;
				}
				game.updateRoundNumber();
			},
		},
		xinxhjsheque: {
			audio: 'gnsheque',
			trigger: { global: "phaseZhunbeiBegin" },
			direct: true,
			filter(event, player) {
				return event.player.isIn() && event.player.countCards("e") > 0 && lib.filter.targetEnabled({ name: "sha" }, player, event.player) && (player.hasSha() || (_status.connectMode && player.countCards("h") > 0));
			},
			clearTime: true,
			async content(event, trigger, player) {
				await player
					.chooseToUse({
						prompt: "射却：是否对" + get.translation(trigger.player) + "使用一张杀？",
						filterCard(card, player, event) {
							if (get.name(card) != "sha") {
								return false;
							}
							return lib.filter.filterCard.call(this, card, player, event);
						},
						filterTarget(card, player, target) {
							if (target != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
								return false;
							}
							return lib.filter.targetEnabled.call(this, card, player, target) ?? false;
						},
					})
					.set("logSkill", "xinxhjsheque")
					.set("complexSelect", true)
					.set("sourcex", trigger.player)
					.set("oncard", card => {
						try {
							card.xinxhjsheque_tag = true;
						} catch (e) {
							alert("发生了一个导致【射却】无法正常触发无视防具效果的错误。请关闭十周年UI/手杀ui等扩展以解决");
						}
					});
			},
			ai: {
				unequip: true,
				unequip_ai: true,
				skillTagFilter(player, tag, arg) {
					if (tag == "unequip_ai") {
						if (_status.event.getParent().name != "xinxhjsheque") {
							return false;
						}
					} else if (!arg || !arg.card || !arg.card.xinxhjsheque_tag) {
						return false;
					}
				},
			},
		},
		xinxhjsaogu: {
			audio: 'olsaogu',
			zhuanhuanji: true,
			mark: true,
			marktext: "☯",
			intro: {
				content(storage) {
					if (storage) {
						return "转换技。①出牌阶段，你可以摸两张牌并弃置一张牌。②结束阶段，你可以重铸一张牌，令一名其他角色摸两张牌并弃置一张牌。";
					}
					return "转换技。①出牌阶段，你可以弃置两张牌，然后使用其中的【杀】。②结束阶段，你可以重铸一张牌，令一名其他角色弃置两张牌，然后其使用弃置的【杀】。";
				},
			},
			onChooseToUse(event) {
				if (!game.online && !event.xinxhjsaogu) {
					let list = [];
					const player = event.player;
					const evtx = event.getParent("phaseUse");
					player.getHistory("lose", evt => {
						if (evt.type === "discard" && evt.getParent("phaseUse") === evtx) {
							list.addArray(evt.cards2);
						}
					});
					event.set("xinxhjsaogu", list);
				}
			},
			enable: "phaseUse",
			filter(event, player) {
				const storage = player.storage.xinxhjsaogu;
				if (storage) return true;
				return (
					player.getDiscardableCards(player, "he").filter(card => {
						/* if (event.xinxhjsaogu && event.xinxhjsaogu.some(cardx => get.suit(cardx, false) === get.suit(card, player))) {
							return false;
						} */
						return true;
					}).length > 1
				);
			},
			filterCard(card, player) {
				if (player.storage.xinxhjsaogu) return false;
				/* if (_status.event.xinxhjsaogu && _status.event.xinxhjsaogu.some(cardx => get.suit(cardx, false) === get.suit(card, player))) {
					return false;
				} */
				return true;
			},
			selectCard() {
				const player = _status.event.player;
				return player.storage.xinxhjsaogu ? -1 : 2;
			},
			position: "he",
			check(card) {
				const player = _status.event.player;
				if (card.name === "sha") {
					return player.hasValueTarget(card) ? 10 : 0.001;
				}
				return 6 - get.value(card);
			},
			prompt() {
				const player = _status.event.player;
				const storage = player.storage.xinxhjsaogu;
				if (storage) return "摸两张牌并弃置一张牌";

				const list = _status.event.xinxhjsaogu;
				let str = "";
				/* if (list && list.length) {
					let text = "";
					const suits = list
						.reduce((acc, card) => {
							return (acc.add(get.suit(card, false)), acc);
						}, [])
						.sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
					for (let i = 0; i < suits.length; i++) {
						text += get.translation(suits[i]);
					}
					str += "（不能弃置" + text + "花色的牌）";
				} */
				return "弃置两张牌" + str + "，然后使用其中的【杀】";
			},

			async content(event, trigger, player) {
				player.changeZhuanhuanji("xinxhjsaogu");
				const cards = event.cards || [];
				if (!cards.length) {
					await player.draw(2);
					await player.chooseToDiscard('he', true);
				} else {
					const cardx = cards.filter(card => card.name === "sha");
					if (cardx.length) {
						const next = game.createEvent("xinxhjsaogu_chooseToUseSha");
						next.player = player;
						next.cards = cardx;
						next.setContent(lib.skill.xinxhjsaogu.chooseToUseSha);
						await next;
					}
				}
			},
			ai: {
				order(item, player) {
					return get.order({ name: "sha" }, player) - 0.2;
				},
				result: {
					player(player) {
						const storage = player.storage.xinxhjsaogu;
						if (storage) return 1;
						if (
							player.getDiscardableCards(player, "he").filter(card => {
								if (card.name !== "sha") return false;
								if (_status.event.xinxhjsaogu && _status.event.xinxhjsaogu.some(cardx => get.suit(cardx, false) === get.suit(card, player))) {
									return false;
								}
								return true;
							}).length
						) {
							return 1;
						}
						return 0;
					},
				},
			},
			group: "xinxhjsaogu_effect",
			subSkill: {
				effect: {
					trigger: { player: "phaseJieshuBegin" },
					filter(event, player) {
						if (_status.connectMode) return player.countCards("he");
						return player.countDiscardableCards(player, "he");
					},
					direct: true,
					async content(event, trigger, player) {
						let list = [];
						player.getHistory("lose", evt => {
							if (evt.type === "discard" && evt.getParent("phaseJieshu").name === "phaseJieshu") {
								list.addArray(evt.cards2);
							}
						});
						event.list = list;
						let str = "";
						const storage = player.storage.xinxhjsaogu;

						if (storage) {
							str = "重铸一张牌，令一名其他角色摸两张牌。";
						} else {
							str = "重铸一张牌，令一名其他角色弃置两张牌，然后其使用弃置的【杀】。";
							if (list.length) {
								let text = "";
								const suits = list
									.reduce((acc, card) => {
										return (acc.add(get.suit(card, false)), acc);
									}, [])
									.sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
								for (let i = 0; i < suits.length; i++) {
									text += get.translation(suits[i]);
								}
								str += "<br>本阶段已弃置过" + text + "花色的牌。";
							}
						}

						const result = await player.chooseCardTarget({
							prompt: get.prompt("xinxhjsaogu"),
							prompt2: str,
							filterTarget(card, player, target) {
								return player !== target && target.countCards("he") > 1;
							},
							filterCard: lib.filter.cardRecastable,
							position: "he",
							complexCard: true,
							complexSelect: true,
							ai1(card) {
								const player = _status.event.player;
								if (!player.storage.xinxhjsaogu && _status.event.list.some(cardx => get.suit(cardx, false) === get.suit(card, player))) {
									return 7 - get.value(card);
								}
								return 5 - get.value(card);
							},
							ai2(target) {
								const player = _status.event.player;
								const att = get.attitude(player, target);
								if (player.storage.xinxhjsaogu) return att;

								const list = _status.event.list.slice();
								if (ui.selected.cards.length) list.addArray(ui.selected.cards);

								const cards = target.getCards("he", card => {
									if (card.name !== "sha" || list.some(cardx => get.suit(cardx, false) === get.suit(card, target))) return false;
									return (
										lib.filter.cardRecastable(card, target) &&
										game.hasPlayer(current => {
											if (!current.canUse(card, target, false)) return false;
											return get.effect(current, card, target, target) > 0 && get.effect(current, card, target, player) > 0;
										})
									);
								});

								if (cards.length && att > 0) {
									return (
										Math.sqrt(Math.min(2, cards.length)) *
										cards.reduce((num, card) => {
											const players = game.filterPlayer(current => target.canUse(card, current, false));
											players.sort((a, b) => get.effect(b, card, target, target) * get.effect(b, card, target, player) - get.effect(a, card, target, target) * get.effect(a, card, target, player));
											return (num = get.effect(players[0], card, target, target) * get.effect(players[0], card, target, player));
										}, 0)
									);
								}
								return (
									get.effect(target, { name: "guohe_copy2" }, player, player) *
									Math.sqrt(
										Math.min(
											2,
											target.getDiscardableCards(player, "he").filter(card => {
												return !list.some(cardx => get.suit(cardx, false) === get.suit(card, target));
											}).length
										)
									)
								);
							},
						}).set("list", list).forResult();
						if (result.bool) {
							const cards = result.cards;
							const target = result.targets[0];
							player.logSkill("xinxhjsaogu", target);
							await player.recast(cards);
							if (player.storage.xinxhjsaogu) {
								await target.draw(2);
							} else {
								let list2 = result.cards.slice();
								player.getHistory("lose", evt => {
									if (evt.type === "discard" && evt.getParent("phaseJieshu").name === "phaseJieshu") {
										list2.addArray(evt.cards2);
									}
								});

								const targetCards = target.getCards("he", card => {
									return lib.filter.cardDiscardable(card, target)
									// && !list2.some(cardx => get.suit(cardx, false) === get.suit(card, target));
								});

								if (targetCards.length) {
									let text = "";
									const suits = list2
										.reduce((acc, card) => {
											return (acc.add(get.suit(card, false)), acc);
										}, [])
										.sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
									for (let i = 0; i < suits.length; i++) {
										text += get.translation(suits[i]);
									}

									const discardResult = await target.chooseToDiscard(
										"he",
										"扫谷：弃置两张，然后使用其中的【杀】",
										(card, p) => {
											const evtList = _status.event.list;
											//return !evtList.some(cardx => get.suit(cardx, false) === get.suit(card, p));
											return true;
										},
										Math.min(targetCards.length, 2),
										true
									)
										.set("ai", card => {
											const p = _status.event.player;
											if (card.name === "sha" && p.hasValueTarget(card)) return 10;
											return -get.value(card);
										})
										.set("list", list2)
										.set("complexCard", true)
										.forResult();

									if (discardResult.bool) {
										const shaCards = discardResult.cards.filter(card => card.name === "sha");
										if (shaCards.length) {
											const next = game.createEvent("xinxhjsaogu_chooseToUseSha");
											next.player = target;
											next.cards = shaCards;
											next.setContent(lib.skill.xinxhjsaogu.chooseToUseSha);
											await next;
										}
									}
								}
							}
						}
					},
				},
			},

			async chooseToUseSha(event, trigger, player) {

				let remainingCards = event.cards.slice();
				while (remainingCards.length > 0) {
					const availableCards = remainingCards.filter(i => get.position(i, true) === "d" && player.hasUseTarget(i));

					if (!availableCards.length) break;
					let result;
					if (availableCards.length === 1) {
						result = { bool: true, links: availableCards };
					} else {
						result = await player
							.chooseButton(["扫谷：请使用其中的【杀】", availableCards], true)
							.set("filterButton", button => {
								return _status.event.player.hasUseTarget(button.link, false);
							})
							.set("ai", button => {
								return _status.event.player.getUseValue(button.link);
							})
							.forResult();
					}

					if (result && result.bool) {
						const card = result.links[0];
						remainingCards.remove(card);
						player.$gain2(card, false);
						await game.delayx();
						await player.chooseUseTarget(true, card, false);
					} else {
						break;
					}
				}
			},
		},
		xinxhjzhenying: {
			audio: 'olzhenying',
			enable: "phaseUse",
			usable: 2,
			filter(event, player) {
				return game.hasPlayer(current => {
					return lib.skill.xinxhjzhenying.filterTarget(null, player, current);
				});
			},
			filterTarget(card, player, target) {
				return player != target;
			},
			content() {
				"step 0";
				var send = function () {
					var next = game.createEvent("xinxhjzhenying_adjust", false);
					next.setContent(lib.skill.xinxhjzhenying.contentx);
					game.resume();
				};
				var sendback = function (result, player) {
					if (!result && typeof result !== "number") {
						result = player.getCards("h");
						if (!result.length) {
							result = 0;
						}
					}
					event.results.push([player, result]);
				};
				event.ai_targets = [];
				event.results = [];
				var players = [player, target];
				for (var i = 0; i < players.length; i++) {
					if (_status.connectMode) {
						players[i].showTimer();
					}
					if (players[i].isOnline()) {
						event.withol = true;
						players[i].send(send);
						players[i].wait(sendback);
					} else if (players[i] == game.me) {
						event.withme = true;
						var next = game.createEvent("xinxhjzhenying_adjust", false);
						next.setContent(lib.skill.xinxhjzhenying.contentx);
						if (_status.connectMode) {
							game.me.wait(sendback);
						}
					} else {
						event.ai_targets.push(players[i]);
					}
				}
				if (event.ai_targets.length) {
					for (var i = 0; i < event.ai_targets.length; i++) {
						if (players.includes(event.ai_targets[i])) {
							var target = event.ai_targets[i];
							var cards = target.getCards("h");
							cards = cards.sort((a, b) => {
								return get.value(b) - get.value(a);
							});
							var beginInd = 1;
							var endInd = 2;
							var eff = get.effect(player, { name: "juedou" }, target, target),
								eff2 = get.effect(target, { name: "juedou" }, player, target);
							var att = get.attitude(player, target);
							if (att > 0 || eff2 > 0) {
								if (cards.length <= 2) {
									cards = 2 - cards.length;
								} else {
									beginInd = 2;
									endInd = 2;
								}
							} else {
								if (get.value(cards, target) <= 5 && !target.isZhu) {
									if (eff > 0 && Math.random() < 0.65) {
										beginInd = 0;
										endInd = 1;
									}
								}
							}
							if (typeof cards != "number") {
								cards = cards.slice([beginInd, endInd].randomGet(), cards.length);
							}
							sendback(cards, target);
							event.ai_targets.splice(i--, 1);
						}
					}
					if (event.ai_targets.length) {
						event.ai_targets.randomSort();
						setTimeout(function () {
							event.interval = setInterval(
								function () {
									var target = event.ai_targets.shift();
									var cards = target.getCards("h");
									cards = cards.sort((a, b) => {
										return get.value(b) - get.value(a);
									});
									var beginInd = 1;
									var endInd = 2;
									var eff = get.effect(player, { name: "juedou" }, target, target),
										eff2 = get.effect(target, { name: "juedou" }, player, target);
									var att = get.attitude(player, target);
									if (att > 0 || eff2 > 0) {
										if (cards.length <= 2) {
											cards = 2 - cards.length;
										} else {
											beginInd = 2;
											endInd = 2;
										}
									} else {
										if (get.value(cards, target) <= 5 && !target.isZhu) {
											if (eff > 0 && Math.random() < 0.65) {
												beginInd = 0;
												endInd = 1;
											}
										}
									}
									if (typeof cards != "number") {
										cards = cards.slice([beginInd, endInd].randomGet(), cards.length);
									}
									sendback(cards, target);
									if (!event.ai_targets.length) {
										clearInterval(event.interval);
										if (event.withai) {
											game.resume();
										}
									}
								},
								_status.connectMode ? 750 : 75
							);
						}, 500);
					}
				}
				"step 1";
				if (event.withme) {
					if (_status.connectMode) {
						game.me.unwait(result, game.me);
					} else {
						if (!result && typeof result !== "number") {
							result = game.me.getCards("h");
							if (!result.length) {
								result = 0;
							}
						}
						event.results.push([game.me, result]);
					}
				}
				"step 2";
				if (event.withol && !event.resultOL) {
					game.pause();
				}
				"step 3";
				if (event.ai_targets.length > 0) {
					event.withai = true;
					game.pause();
				}
				"step 4";
				if (_status.connectMode) {
					for (var i of [player, target]) {
						i.hideTimer();
					}
				}
				var lose_list = [];
				var draw_list = [];
				event.results.sort((a, b) => lib.sort.seat(a[0], b[0]));
				for (var res of event.results) {
					var target = res[0],
						cardsx = res[1];
					if (!target || !cardsx) {
						continue;
					}
					if (typeof cardsx === "number") {
						draw_list.push([target, cardsx]);
					} else if (cardsx.length) {
						lose_list.push([target, cardsx]);
					}
				}
				if (lose_list.length) {
					game.loseAsync({
						lose_list: lose_list,
					}).setContent("discardMultiple");
				}
				if (draw_list.length) {
					for (var list of draw_list) {
						var target = list[0],
							num = list[1];
						target.draw(num, "nodelay");
					}
				}
				"step 5";
				game.delay();
				var num1 = player.countCards("h"),
					num2 = target.countCards("h");
				if (num1 == num2) {
					event.finish();
					return;
				}
				var players = [player, target];
				if (num2 < num1) {
					players.reverse();
				}
				var card = {
					name: "juedou",
					isCard: true,
				};
				if (players[0].canUse(card, players[1])) {
					players[0].useCard(card, players[1]);
				}
			},
			contentx() {
				"step 0";
				var player = game.me;
				event.player = player;
				var num = player.countCards("h");
				if (num >= 2) {
					var cards = player.getCards("h", card => {
						return lib.filter.cardDiscardable(card, player, "xinxhjzhenying");
					});
					if (cards.length < num - 2) {
						event._result = { cards: cards };
					} else {
						player.chooseCard("镇荧：请将手牌弃置至至多两张", [num - 2, num], true, (card, player, target) => {
							return lib.filter.cardDiscardable(card, player, "xinxhjzhenying");
						});
					}
					event.goto(2);
				} else {
					var choices = ["零", "一", "二"];
					player
						.chooseControl(choices)
						.set("prompt", "镇荧：请选择要将手牌调整至的张数")
						.set("ai", () => {
							return [0, 1, 2].randomGet();
						});
				}
				"step 1";
				var num = result.index;
				var len = player.countCards("h");
				if (len > num) {
					var cards = player.getCards("h", card => {
						return lib.filter.cardDiscardable(card, player, "xinxhjzhenying");
					});
					if (num == 0 || cards.length < len - num) {
						event._result = { cards: cards };
					} else {
						player.chooseCard("镇荧：请将手牌弃置至" + get.cnNumber(num) + "张", len - num, true, (card, player, target) => {
							return lib.filter.cardDiscardable(card, player, "xinxhjzhenying");
						});
					}
				} else {
					event._result = { cards: num - len };
				}
				"step 2";
				if (result && result.cards) {
					var cards = result.cards;
				}
				event.result = cards;
			},
			ai: {
				order(item, player) {
					if (
						game.hasPlayer(current => {
							return current.countCards("h") < player.countCards("h");
						})
					) {
						return 3;
					}
					return 7;
				},
				result: {
					player(player, target) {
						var delt = 2 - player.countCards("h");
						return Math.sqrt(Math.abs(delt)) * Math.sign(delt) + 0.1;
					},
					target(player, target) {
						if (get.attitude(player, target) > 0 && target.countCards("h") + player.countCards("h") <= 3) {
							return 1;
						}
						return get.sgn(get.effect(target, { name: "juedou" }, player, target)) * 1.2;
					},
				},
			},
		},
		//沮授
		xinxhjjianying: {
			audio: "ext:永夜之境/audio:4",
			subfrequent: ["draw"],
			enable: "phaseUse",
			usable: 1,
			filter(event, player) {
				return get.inpileVCardList(info => {
					const name = info[2];
					return get.type(name) === 'basic'
				}).some(info => {
					return player.hasCard(card => event.filterCard(get.autoViewAs({ name: info[2], nature: info[3], storage: { xinxhjjianying: true } }, [card]), player, event), 'hes');
				});
			},
			onChooseToUse(event) {
				if (event.type == "phase" && !game.online) {
					var last = event.player.getLastUsed();
					if (last && last.getParent("phaseUse") == event.getParent()) {
						let suit = get.suit(last.card, false);
						if (suit != "none") {
							event.set("xinxhjjianying_suit", suit);
						}
					}
				}
			},
			chooseButton: {
				dialog(event, player) {
					const list = get.inpileVCardList(info => {
						const name = info[2];
						return get.type(name) === 'basic'
					}).filter(info => {
						return player.hasCard(card => event.filterCard(get.autoViewAs({ name: info[2], nature: info[3], storage: { xinxhjjianying: true } }, [card]), player, event), 'hes');
					});
					return ui.create.dialog("渐营", [list, "vcard"]);
				},
				check(button) {
					if (button.link[2] == "jiu") {
						return 0;
					}
					return _status.event.player.getUseValue({
						name: button.link[2],
						nature: button.link[3],
					});
				},
				backup(links, player) {
					const next = {
						//audio: "xinxhjjianying",
						filterCard: true,
						popname: true,
						ignoreMod: true,
						position: "he",
						viewAs: {
							name: links[0][2],
							nature: links[0][3],
							storage: { xinxhjjianying: true },
						},
						ai1(card) {
							return 7 - _status.event.player.getUseValue(card, null, true);
						},
						precontent() {
							event.getParent().addCount = false;
						},
					};
					if (_status.event.xinxhjjianying_suit) {
						next.viewAs.suit = _status.event.xinxhjjianying_suit;
					}
					return next;
				},
				prompt(links) {
					return "将一张牌当做" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + (_status.event.xinxhjjianying_suit ? "(" + get.translation(_status.event.xinxhjjianying_suit) + ")" : "") + "使用";
				},
			},
			mod: {
				cardUsable(card, player, num) {
					if (card?.storage?.xinxhjjianying) {
						return Infinity;
					}
				},
			},
			ai: {
				order(item, player) {
					if (_status.event.xinxhjjianying_suit) {
						return 16;
					}
					return 3;
				},
				result: { player: 7 },
			},
			group: ["xinxhjjianying_draw", "xinxhjjianying_mark"],
			init(player) {
				var history = player.getAllHistory("useCard");
				if (history.length) {
					var trigger = history[history.length - 1];
					if (get.suit(trigger.card, player) == "none") {
						return;
					}
					player.storage.xinxhjjianying_mark = trigger.card;
					player.markSkill("xinxhjjianying_mark");
					game.broadcastAll(
						function (player, suit) {
							if (player.marks.xinxhjjianying_mark) {
								player.marks.xinxhjjianying_mark.firstChild.innerHTML = get.translation(suit);
							}
						},
						player,
						get.suit(trigger.card, player)
					);
				}
			},
			onremove(player) {
				player.unmarkSkill("xinxhjjianying_mark");
				delete player.storage.xinxhjjianying_mark;
				player.removeTip("xinxhjjianying");
			},
			subSkill: {
				draw: {
					audio: "xinxhjjianying",
					locked: false,
					mod: {
						aiOrder(player, card, num) {
							if (typeof card == "object") {
								var evt = lib.skill.dcjianying.getLastUsed(player);
								if (
									evt &&
									evt.card &&
									((get.type2(evt.card) && get.type2(evt.card) == get.type2(card)) ||
										(get.suit(evt.card) && get.suit(evt.card) == get.suit(card)))
									// || (evt.card.number && evt.card.number == get.number(card)))
								) {
									return num + 10;
								}
							}

						},
					},
					trigger: { player: "useCard" },
					frequent: true,
					getLastUsed(player, event) {
						var history = player.getAllHistory("useCard");
						var index;
						if (event) {
							index = history.indexOf(event) - 1;
						} else {
							index = history.length - 1;
						}
						if (index >= 0) {
							return history[index];
						}
						return false;
					},
					filter(event, player) {
						var evt = lib.skill.dcjianying.getLastUsed(player, event);
						if (!evt || !evt.card) {
							return false;
						}
						return (
							(lib.suit.includes(get.suit(evt.card)) && get.suit(evt.card) == get.suit(event.card)) ||
							get.type2(evt.card) == get.type2(event.card)
							//||(typeof get.number(evt.card, false) == "number" && get.number(evt.card, false) == get.number(event.card))
						);
					},
					async content(event, trigger, player) {
						await player.draw("nodelay");
					},
				},
				mark: {
					charlotte: true,
					trigger: { player: "useCard1" },
					forced: true,
					popup: false,
					firstDo: true,
					async content(event, trigger, player) {
						player.addTip("xinxhjjianying", '渐营 ' + get.translation(get.type2(trigger.card, player)) + get.translation(get.suit(trigger.card, player)));
						if (get.suit(trigger.card, player) == "none" || typeof get.number(trigger.card, player) != "number") {
							player.unmarkSkill("xinxhjjianying_mark");
						} else {
							player.storage.xinjianying_mark = trigger.card;
							player.markSkill("xinxhjjianying_mark");
							game.broadcastAll(
								function (player, type2) {
									if (player.marks.xinxhjjianying_mark) {
										player.marks.xinxhjjianying_mark.firstChild.innerHTML = get.translation(type2);
									}
								},
								player,
								get.type2(trigger.card, player)
							);
						}
					},
				},
			},
		},
		//曹婴
		xinxhjlingren: {
			audio: "xinfu_lingren",
			//trigger: { player: "useCardToPlayered" },
			trigger: { player: "useCard" },
			filter(event, player) {
				/*if (event.getParent().triggeredTargets3.length > 1) {
					return false;
				}*/
				/* if (!["basic", "trick"].includes(get.type(event.card))) {
					return false;
				} */
				return get.is.damageCard(event.card) && event.targets?.length > 0;
			},
			usable: 1,
			derivation: ["new_rejianxiong", "rexingshang"],
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt(event.skill), "选择一名目标角色并猜测其手牌构成", (card, player, target) => {
						return _status.event.targets.includes(target);
					})
					.set("ai", target => {
						return 2 - get.attitude(get.player(), target);
					})
					.set("targets", trigger.targets)
					.forResult();
			},
			async content(event, trigger, player) {
				const {
					targets: [target],
				} = event;
				const list = ["basic", "trick", "equip"].map(type => ["", "", "caoying_" + type]);
				const result = await player
					.chooseButton(["凌人：猜测其有哪些类别的手牌", [list, "vcard"]], [0, 3], true)
					.set("ai", button => {
						return get.event().choice.includes(button.link[2].slice(8));
					})
					.set(
						"choice",
						(() => {
							if (!target.countCards("h")) {
								return [];
							}
							let choice = [],
								known = target.getKnownCards(player),
								unknown = target.getCards("h", i => !known.includes(i));
							for (let i of known) {
								choice.add(get.type2(i, target));
							}
							if (!unknown.length || choice.length > 2) {
								return choice;
							}
							let rand = 0.05;
							if (!choice.includes("basic")) {
								if (unknown.some(i => get.type(i, null, target) === "basic")) {
									rand = 0.95;
								}
								if (Math.random() < rand) {
									choice.push("basic");
								}
							}
							if (!choice.includes("trick")) {
								if (unknown.some(i => get.type(i, "trick", target) === "trick")) {
									rand = 0.9;
								} else {
									rand = 0.1;
								}
								if (Math.random() < rand) {
									choice.push("trick");
								}
							}
							if (!choice.includes("equip")) {
								if (unknown.some(i => get.type(i, null, target) === "equip")) {
									rand = 0.75;
								} else {
									rand = 0.25;
								}
								if (Math.random() < rand) {
									choice.push("equip");
								}
							}
							return choice;
						})()
					)
					.forResult();
				if (!result?.bool) {
					return;
				}
				const choices = result.links.map(i => i[2].slice(8));
				if (!event.isMine() && !event.isOnline()) {
					await game.delayx();
				}
				let num = 0;
				["basic", "trick", "equip"].forEach(type => {
					if (choices.includes(type) == target.hasCard(card => get.type2(card, target) === type, "h")) {
						num++;
					}
				});
				player.popup("猜对" + get.cnNumber(num) + "项");
				game.log(player, "猜对了" + get.cnNumber(num) + "项");
				if (num > 0) {
					player.addTempSkill(`${event.name}_damage`);
					const map = player.getStorage(`${event.name}_damage`, {});
					map[target.playerid] ??= 0;
					map[target.playerid]++;
					player.setStorage(`${event.name}_damage`, map, true);
				}
				if (num > 1) {
					if (trigger.addCount != false) {
						trigger.addCount = false;
						const stat = player.getStat().card,
							name = trigger.card.name;
						if (typeof stat[name] == "number") {
							stat[name]--;
						}
						game.log(trigger.card, "不计入次数");
					}
					await player.draw(2);
				}
				if (num > 2) {
					await player.addTempSkills(get.info(event.name).derivation, { player: "phaseBegin" });
				}
			},
			ai: { threaten: 2.4 },
			subSkill: {
				damage: {
					audio: "xinxhjlingren",
					charlotte: true,
					onremove: true,
					init(player, skill) {
						player.storage[skill] = {};
					},
					intro: {
						name: "凌人（加伤）",
						markcount: () => 0,
						content(storage, player) {
							if (!storage) {
								return "无效果";
							}
							let str = "";
							for (const id in storage) {
								const target = _status.connectMode ? lib.playerOL[id] : game.playerMap[id];
								const num = storage[id];
								str += `<li>${get.translation(target)}：+${num}<br>`;
							}
							return str;
						},
					},
					trigger: {
						source: "damageBegin1",
					},
					filter(event, player) {
						return player.getStorage("xinxhjlingren_damage", {})[event.player.playerid] > 0;
					},
					forced: true,
					logTarget: "player",
					async content(event, trigger, player) {
						const {
							targets: [target],
						} = event;
						const storage = player.getStorage(event.name, {});
						const num = storage[target.playerid];
						delete storage[target.playerid];
						if (!Object.keys(storage).length) {
							player.removeSkill(event.name);
						} else {
							player.setStorage(event.name, storage, true);
						}
						player.removeSkill(event.name);
						trigger.num += num;
					},
				},
			},
		},
		xinxhjfujian: {
			audio: "xinfu_fujian",
			trigger: { player: ["phaseZhunbeiBegin"] },
			filter(event, player) {
				return game.hasPlayer(target => target != player && target.countCards("h"));
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt2(event.skill), (card, player, target) => {
						return target.countCards('h') && target !== player;
					})
					.set("ai", target => {
						const player = get.player();
						const att = get.attitude(player, target);
						if (att > 0) return 0;
						return -att * target.countCards("h");
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				player.line(target);
				game.log(player, "观看了", target, "的手牌");
				//await player.viewHandcards(target);
				if (target.countGainableCards, (player, "h")) {
					await player.gainPlayerCard(target, "h", "visible");
				}
			},
		},
		// 手杀神马超
		xinxhjyuli: {
			audio: 'yuli',
			trigger: {
				source: ["damageBegin1", "damageBegin2"],
				player: ["damageBegin4"],
			},
			filter(event, player, name) {
				switch (name) {
					case "damageBegin1":
						return event.source === player && get.natureList(event.nature).includes("thunder");
					case "damageBegin2":
						return event.source === player && !get.natureList(event.nature).includes("thunder");
					case "damageBegin4":
						return event.player === player && get.natureList(event.nature).includes("thunder");
				}
			},
			locked: true,
			forced: true,
			async content(event, trigger, player) {
				switch (event.triggername) {
					// 莫名想贪一波，理论上filter肯定都判断过了
					case "damageBegin1":
						++trigger.num;
						updateState(player, "atk");
						break;
					case "damageBegin2":
						game.setNature(trigger, "thunder");
						updateState(player, "atk");
						break;
					case "damageBegin4":
						trigger.cancel();
						await player.draw(trigger.num);
						updateState(player, "def");
						break;
				}

				return;

				/**
				 * 神秘小零食
				 * 
				 * @param {Player} player
				 * @param {"atk" | "def"} type
				 */
				function updateState(player, type) {
					if (!player.awakenedSkills.includes("xinxhjjimie")) {
						return;
					}
					player.storage.xinxhjyuli ??= 0;
					switch (type) {
						case "atk":
							player.storage.xinxhjyuli |= 1 /* StateType.atk */;
							break;
						case "def":
							player.storage.xinxhjyuli |= 2 /* StateType.def */;
							break;
					}
					if (player.storage.xinxhjyuli === 0b11) {
						player.restoreSkill("xinxhjjimie");
						player.storage.xinxhjyuli = 0;
					}
				}
			},
			ai: {
				nothunder: true,
				effect: {
					target(card, player, target, current) {
						if (get.tag(card, "thunderDamage")) {
							return "zeroplayertarget";
						}
					},
				},
			},
		},
		xinxhjtingwei: {
			audio: 'tingwei',
			trigger: {
				player: "useCardToPlayered",
			},
			filter(event) {
				return event.isFirstTarget && get.type(event?.card) !== 'equip';
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget({
						prompt: get.prompt2("xinxhjtingwei"),
						filterTarget(_card, _player, target) {
							const event = get.event();
							return event.targets.includes(target);
						},
						ai(target) {
							const player = get.player();
							const trigger = get.event().getTrigger();

							// 判断态度，友方则不选，虽然给牌或加伤或许有奇效，但让AI实现还是太难了
							const att = get.attitude(player, target);
							if (player == target) {
								return 10;
							}
							if (att >= 0) {
								return -1;
							}

							let score = 0;

							// 此【杀】本身对目标的收益，尤其用于判断伤害+1是否有价值
							const nature = get.nature(trigger.card);
							const damage = get.damageEffect(target, player, player, nature);
							if (damage > 0) {
								score += damage * 1.8;
								if (target.hp <= 2) {
									score += 2;
								}
							}

							// 非锁定技失效：技能越多越值得
							const skills = target.getSkills(null, false, false).filter(skill => {
								const info = get.info(skill);
								return info && !info.locked && !info.charlotte;
							});
							score += skills.length * 1.2;

							// 交装备：有装备牌时才有压力
							const equips1 = target.getGainableCards(player, "e");
							const equips2 = target.getGainableCards(player, "h", card => card.isKnownBy(player) && get.type(card) === "equip");
							const equips = equips1.concat(equips2);
							if (equips.length) {
								const values = equips.reduce((sum, card) => sum + get.value(card, target), 0) / equips.length;
								score += Math.min(3, values);
							}

							// 随机弃牌：牌越少越疼，牌越关键越疼
							const cards = target.countDiscardableCards(target, "he");
							if (cards) {
								score += Math.min(3, 1 + 4 / cards);
							}

							// 不选则连环：未横置、且可能吃属性伤害时更值钱
							if (!target.isLinked()) {
								score += 0.8;
								if (game.hasPlayer(current => current !== target && current.isLinked())) {
									score += 0.8;
								}
								if (nature) {
									score += 0.6;
								}
							}

							// 敌意修正：越是敌人越优先
							score *= Math.max(1, -att / 3);

							return score;
						},
					})
					.set("targets", trigger.targets)
					.forResult();
			},
			logTarget: "targets",
			async content(event, trigger, player) {
				player.addMark("xinxhjtingwei", 4);

				const target = event.targets[0];

				const result = await target
					.chooseButton({
						createDialog: [
							"霆威：请选择一项",
							[
								[
									["fengyin", "非锁定技失效至下个回合结束"],
									["equip", "交给其一张装备牌"],
									["damage", "此牌对你造成伤害+1"],
									["discard", "随机弃一张牌"],
								],
								"textbutton",
							],
						],
						filterButton(button, player) {
							const source = get.event().source;
							const link = button.link;
							const selected = ui.selected.buttons.map(button => button.link);

							switch (link) {
								case "fengyin":
									return !player.hasSkill("xinxhjtingwei_fengyin");
								case "equip": {
									const hasEquip = player.hasGainableCards(source, "he", { type: "equip" });
									if (!hasEquip) {
										return false;
									}
									if (!selected.includes("discard")) {
										return true;
									}
									return player.hasGainableCards(source, "he", card => get.type(card) === "equip" && player.hasDiscardableCards(player, "he", cardx => cardx !== card));
								}
								case "discard": {
									const hasCard = player.hasDiscardableCards(player, "he");
									if (!hasCard) {
										return false;
									}
									if (!selected.includes("equip")) {
										return true;
									}
									return player.hasGainableCards(source, "he", card => get.type(card) === "equip" && player.hasDiscardableCards(player, "he", cardx => cardx !== card));
								}
								default:
									return true;
							}
						},
						selectButton: [1, 4],
						processAI() {
							const event = get.event();
							const target = event.player;
							const player = event.source;

							const parent = event.getParent();
							if (parent == null) {
								return {
									bool: false,
								};
							}
							const trigger = parent.getTrigger();

							const resultLinks = [];
							const removeMarkValue = getTingValue(player, target);

							// 计算四个选项的代价
							const costs = Array(4).fill(0);

							// 选项1：非锁定技失效
							if (target.hasSkill("xinxhjtingwei_fengyin")) {
								// 已失效则无法选择此项，代价设为正无穷表示无法选择
								costs[0] = Infinity;
							} else {
								const skills = target.getSkills(null, false, false).filter(skill => {
									const info = get.info(skill);
									return info && !info.locked && !info.charlotte;
								});
								costs[0] = skills.length * 1.2;
								if (skills.length >= 2) {
									costs[0] += 1;
								}
							}

							// 选项2：交给你一张装备牌
							const equips = target.getGainableCards(player, "he", { type: "equip" });
							if (equips.length) {
								costs[1] = Math.min(4, equips.reduce((sum, card) => sum + get.value(card, target), 0) / equips.length);
							} else {
								// 没有装备无法选择，同样代价最大化
								costs[1] = Infinity;
							}

							// 选项3：此杀伤害+1
							const card = trigger.card
							const damageEff = get.damageEffect(target, player, target, get.nature(card));
							if (damageEff < 0) {
								costs[2] = -damageEff * 1.8;
								if (target.hp <= 2) {
									costs[2] += 3;
								}
								if (target.hp <= 1) {
									costs[2] += 5;
								}
							} else {
								// 如果目标不怕伤害，甚至受益，这项成本很低，应该不需要代价最大化
								costs[2] = -damageEff;
							}

							// 选项4：随机弃一张牌
							const cards = target.getDiscardableCards(target, "he");
							if (cards.length) {
								const values = cards.reduce((sum, card) => sum + get.value(card, target), 0) / cards.length;
								costs[3] = Math.min(4, 1 + 4 / values);
								if (cards.length <= 2) {
									costs[3] += 1;
								}
							} else {
								costs[3] = Infinity;
							}

							// 将代价小于收益的项添加到结果中
							const links = ["fengyin", "equip", "damage", "discard"];
							for (const [i, cost] of costs.entries()) {
								if (removeMarkValue > cost) {
									resultLinks.push(links[i]);
								}
							}

							// 检查第二项和第四项的冲突可能
							if (resultLinks.includes("equip") && resultLinks.includes("discard")) {
								if (!equips.some(card => cards.some(cardx => cardx !== card))) {
									// 只关注是否为友方，是则给装备，否则弃置牌
									// 特殊情况太杂不好思考，等后来人补充
									const att = get.attitude(target, player);
									if (att > 0) {
										resultLinks.remove("discard");
									} else {
										resultLinks.remove("equip");
									}
								}
							}

							// 如果不选任何项，会进入连环状态；如果连环很亏，可以选择代价最低的一项来避免
							if (!resultLinks.length && !target.isLinked()) {
								let linkCost = 1;

								if (game.hasPlayer(current => current !== target && get.attitude(target, current) > 0 && current.isLinked())) {
									linkCost += 1;
								}
								if (get.nature(trigger.card)) {
									linkCost += 1;
								}
								if (get.damageEffect(target, player, target, "fire") < 0) {
									linkCost += 0.8;
								}
								if (get.damageEffect(target, player, target, "thunder") < 0) {
									linkCost += 0.8;
								}

								const minCost = Math.min(...costs);
								const index = costs.indexOf(minCost);

								if (linkCost > minCost) {
									resultLinks.push(links[index]);
								}
							}

							if (resultLinks.length) {
								return {
									bool: true,
									links: resultLinks,
								};
							} else {
								return {
									bool: false,
								}
							}

							/**
							 * 计算移除【霆】的收益
							 * 
							 * @param {Player} player - 发动【霆威】的角色
							 * @param {Player} target - 目前正在选择的角色
							 * @returns {number}
							 */
							function getTingValue(player, target) {
								// 如果实际上没有技能【寂灭】，【霆】就毫无用处，移除收益为0
								if (!player.hasSkill("xinxhjjimie")) {
									return 0;
								}

								// 如果【寂灭】已经发动过且没有【驭雳】，【霆】也毫无用处，移除收益为0
								if (player.awakenedSkills.includes("xinxhjjimie") && !player.hasSkill("xinxhjyuli")) {
									return 0;
								}

								// 移除敌人的“霆”才有价值；如果是友方，几乎不想移除
								if (get.attitude(target, player) > 0) {
									return -1;
								}

								const mark = player.countMark("xinxhjtingwei");

								let value = 1;
								// 能立刻开限定技，1枚霆价值极高
								if (mark >= 8) {
									value += 7;
								}
								// 下一次触发就够，1枚霆价值也很高，但由于可以留到下一轮选择，价值依次递减
								else if (mark == 7) {
									value += 4;
								} else if (mark == 6) {
									value += 2.5;
								} else if (mark == 5) {
									value += 1.5;
								}

								// 当前回合时，很容易触发，威胁提升
								if (_status.currentPhase == player) {
									value += 2;
								}

								value += Math.min(5, getTingThreat(player, target));

								return value;
							}

							/**
							 * 计算【霆】伤害造成的威胁
							 * 
							 * @param {Player} player - 发动【霆威】的角色
							 * @param {Player} target - 目前正在选择的角色
							 * @returns {number}
							 */
							function getTingThreat(player, target) {
								let threat = 0;
								for (const current of game.filterPlayer(current => current === target || get.attitude(target, current) > 0)) {
									const damage = get.damageEffect(current, player, target);
									if (damage < 0) {
										threat = Math.max(threat, -damage * Math.max(1, current.maxHp / 2));
									}
								}
								return threat;
							}
						},
					})
					.set("source", player)
					.forResult();

				if (!result.bool || !result.links?.length) {
					await target.link(true);
					return;
				}

				const links = ["fengyin", "equip", "damage", "discard"];

				for (const link of links) {
					if (!result.links.includes(link)) {
						continue;
					}

					switch (link) {
						case "fengyin":
							target.addTempSkill("xinxhjtingwei_fengyin", { player: "phaseEnd" });
							break;
						case "equip": {
							await target
								.chooseToGive({
									prompt: `请选择要交给${get.translation(player)}的装备牌`,
									target: player,
									filterCard(card) {
										const event = get.event();
										const target = get.player();
										if (get.type(card) !== "equip") {
											return false;
										}
										if (!event.discarding) {
											return true;
										}
										return target.hasDiscardableCards(target, "he", cardx => cardx !== card);
									},
									position: "he",
									forced: true,
								})
								.set("discarding", result.links.includes("discard"));
							break;
						}
						case "damage": {
							const id = target.playerid;
							if (id == null) {
								break;
							}

							const map = trigger.getParent()?.customArgs;
							if (map == null) {
								break;
							}
							if (!map[id]) {
								map[id] = {};
							}
							if (typeof map[id].extraDamage != "number") {
								map[id].extraDamage = 0;
							}
							map[id].extraDamage++;
							break;
						}
						case "discard": {
							const cards = target.getDiscardableCards(target, "he").randomGets(1);
							await target.discard({ cards });
							break;
						}
					}
					player.removeMark("xinxhjtingwei", 1);
				}

				return;
			},
			marktext: "霆",
			intro: {
				name: "霆",
				content: "mark",
			},
			subSkill: {
				fengyin: {
					inherit: "fengyin",
				},
			},
		},
		xinxhjjimie: {
			audio: "jimie",
			trigger: {
				player: ["phaseJieshuBegin"],
			},
			limited: true,
			skillAnimation: true,
			filter(_event, player) {
				return player.countMark("xinxhjtingwei") >= 8;
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget({
						prompt: get.prompt("xinxhjjimie"),
						prompt2: "是否失去8个“霆”，对一名角色造成等于其体力上限的伤害",
						ai(target) {
							const player = get.player();
							return get.damageEffect(target, player, player);
						}
					})
					.forResult();
			},
			async content(event, trigger, player) {
				player.awakenSkill("xinxhjjimie");
				player.removeMark("xinxhjtingwei", 8);
				const target = event.targets[0];
				await target.damage({
					num: target.maxHp,
				});

				if (player.hasSkill("xinxhjyuli")) {
					player.storage.xinxhjyuli = 0;
				}
			},
		},
		//界凌统
		xinxhjxuanfeng: {
			audio: "xuanfeng",
			audioname: ["boss_lvbu3", "re_lingtong"],
			trigger: {
				player: ["loseAfter"],
				global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
			},
			filter(event, player) {
				const evt = event.getl(player);
				return evt && (evt.es.length || evt.cards2.length > 1) && game.hasPlayer(current => current != player && current.countDiscardableCards(player, "he"));
			},
			getIndex: () => 2,
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt(event.skill), "弃置一名其他角色的一张牌", (card, player, target) => {
						if (player == target) {
							return false;
						}
						return target.countDiscardableCards(player, "he");
					})
					.set("ai", target => {
						const player = get.event().player;
						return get.effect(target, { name: "guohe_copy2" }, player, player);
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				const result = await player.discardPlayerCard(target, "he", true).forResult();
				if (result.bool && result.links?.length) {
					const cards = result.links.filter(card => card.name == "sha" || get.type(card) == "equip").slice();
					if (!cards.length && target?.isIn()) {
						await target.damage();
					}
					await player.gain(cards, 'gain2');
					while (cards.some(card => player.hasUseTarget(card))) {
						const result = await player
							.chooseToUse({
								filterCard(card) {
									if (!cards.includes(card)) {
										return false;
									}
									return lib.filter.filterCard.apply(this, arguments);
								},
								prompt: `是否使用其中一张牌`,
								addCount: false,
							})
							.set('cards', cards)
							.forResult();
						if (result.bool && result.cards?.length) {
							cards.remove(result.cards[0]);
						} else {
							break;
						}
					}
				}


			},
			ai: {
				reverseEquip: true,
				noe: true,
				effect: {
					target(card, player, target, current) {
						if (get.type(card) == "equip" && !get.cardtag(card, "gifts")) {
							return [1, 3];
						}
					},
				},
			},
		},
		//杨艳
		xinxhjxuanbei: {
			audio: "xuanbei",
			enable: "phaseUse",
			usable: 1,
			filter(event, player) {
				return game.hasPlayer(current => lib.skill.xinxhjxuanbei.filterTarget(null, player, current));
			},
			filterTarget(card, player, target) {
				return target != player && target.countCards("hej") > 0;
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				const result = await player.choosePlayerCard(target, "hej", true).forResult();
				if (result.bool && result.cards?.length) {
					let card = result.cards[0];
					let cardx = get.autoViewAs({ name: "sha" }, [card]);
					if ((get.position(card) != "j" && !game.checkMod(card, target, "unchanged", "cardEnabled2", target)) || !target.canUse(cardx, player, false)) {
						return;
					} else {
						//await target.useCard(cardx, [card], player, false);
						await target.useCard({
							card: cardx,
							cards: [card],
							targets: [player],
							addCount: false,
						});
						//const num = player.hasHistory("damage", evt => evt.card === cardx) ? 1 : 2;
						if (!player.hasHistory("damage", evt => evt.card === cardx)) {
							await player.draw();
							await player.gain(card, 'gain2');
						}

					}
				}
			},
			ai: {
				order: 7,
				result: {
					player(player, target) {
						return get.effect(target, { name: "guohe_copy" }, player, player) + get.effect(player, { name: "sha" }, target, player);
					},
				},
			},
		},
		xinxhjxianwan: {
			audio: 'xianwan',
			enable: ["chooseToUse", 'chooseToRespond'],
			filter(event, player) {
				return (
					event.filterCard &&
					event.filterCard(
						{
							name: "sha" + (player.isLinked() ? "" : "n"),
							isCard: true,
							storage: {
								xinxhjxianwan: true,
							},
						},
						player,
						event
					)
				);
			},
			viewAs(cards, player) {
				return {
					name: "sha" + (player.isLinked() ? "" : "n"),
					isCard: true,
					storage: {
						xinxhjxianwan: true,
					},
				};
			},
			filterCard: () => false,
			selectCard: -1,
			prompt: "将武将牌重置并视为使用一张无距离次数限制的【杀】",
			log: false,
			check: () => 1,
			async precontent(event, trigger, player) {
				event.getParent().addCount = false;
				player.logSkill("xinxhjxianwan");
				player.link();
			},
			locked: false,
			ignoreMod: true,
			mod: {
				targetInRange(card) {
					if (card?.storage?.xinxhjxianwan) {
						return true;
					}
				},
				cardUsable(card, player, num) {
					if (card?.storage?.xinxhjxianwan) {
						return Infinity;
					}
				},
			},
			ai: {
				order: 10,
				respondSha: true,
				respondShan: true,
				skillTagFilter(player, tag) {
					return tag == "respondSha" + (player.isLinked() ? "" : "n");
				},
				effect: {
					target(card, player, target, current) {
						if (get.tag(card, "respondShan") && current < 0 && !player.isLinked()) {
							return 0.4;
						}
					},
				},
			},
		},
		//杨芷
		xinxhjwanyi: {
			audio: "wanyi",
			trigger: { player: "useCardToTargeted" },
			filter(event, player) {
				/* if (!get.is.damageCard(event.card)){
					return false;
				} */
				return player !== event.target && event.targets.length === 1 && event.target.countCards("he") > 0;
			},
			locked: false,
			logTarget: "target",
			check(event, player) {
				return get.effect(event.target, { name: "guohe_copy2" }, player, player) > 0;
			},
			prompt2: "将该角色的一张牌置于其武将牌上作为“嫕”",
			async content(event, trigger, player) {
				const target = trigger.target;
				const result = await player
					.choosePlayerCard(
						target,
						"he",
						true,
					)
					.forResult();
				if (!result.bool || !result.cards?.length) {
					return;
				}
				await target.addToExpansion({
					cards: result.cards,
					source: target,
					animate: "give",
					gaintag: ["xinxhjwanyi"]
				});
				target.addSkill('xinxhjwanyi_effect');
			},
			marktext: "嫕",
			intro: {
				markcount: "expansion",
				content: "expansion",
			},
			onremove(player, skill) {
				const cards = player.getExpansions(skill);
				if (cards.length) {
					player.loseToDiscardpile(cards);
				}
			},
			group: "xinxhjwanyi_give",
			subSkill: {
				effect: {
					mod: {
						cardEnabled(card, player) {
							let cards = player.getExpansions("xinxhjwanyi");
							if (cards.length) {
								let suit = get.suit(card);
								if (suit == "none") {
									return;
								}
								for (let i of cards) {
									if (get.suit(i, player) == suit) {
										return false;
									}
								}
							}
						},
						cardRespondable(card, player) {
							let cards = player.getExpansions("xinxhjwanyi");
							if (cards.length) {
								let suit = get.suit(card);
								if (suit == "none") {
									return;
								}
								for (let i of cards) {
									if (get.suit(i, player) == suit) {
										return false;
									}
								}
							}
						},
						cardSavable(card, player) {
							let cards = player.getExpansions("xinxhjwanyi");
							if (cards.length) {
								let suit = get.suit(card);
								if (suit == "none") {
									return;
								}
								for (let i of cards) {
									if (get.suit(i, player) == suit) {
										return false;
									}
								}
							}
						},
						cardDiscardable(card, player) {
							const cards = player.getExpansions("xinxhjwanyi");
							if (cards.length) {
								let suit = get.suit(card);
								if (suit == "none") {
									return;
								}
								for (let i of cards) {
									if (get.suit(i, player) == suit) {
										return false;
									}
								}
							}
						},
					}
				},
				give: {
					audio: "wanyi",
					trigger: { player: ["phaseJieshuBegin", "damageEnd"] },
					forced: true,
					locked: false,
					popup: false,
					filter(event, player) {
						return game.hasPlayer(current => current != player && current.hasExpansions('xinxhjwanyi'));
					},
					async content(event, trigger, player) {
						let allCards = [];
						let ownerMap = new Map();
						/* let targets = game.filterPlayer(current => current != player && current.getExpansions('xinxhjwanyi').length > 0);
						targets.forEach(target => {
							let cards = target.getExpansions('xinxhjwanyi');
							cards.forEach(card => {
								ownerMap.set(card, target); 
								allCards.push(card);
							});
						}); */
						game.countPlayer(current => {
							if (current == player && !current.hasExpansions('xinxhjwanyi')) {
								return false;
							}
							let cards = current.getExpansions('xinxhjwanyi');
							cards.forEach(card => {
								//ownerMap.set(card, current); 
								allCards.push(card);
							})
						});

						let dialog = ui.create.dialog(`###婉嫕###请选择要分配的"嫕"和目标`, [allCards, "card"]);
						for (let button of dialog.buttons) {
							let card = button.link;
							//let owner = ownerMap.get(card);
							let owner = get.owner(card);
							if (owner) {
								//gaintag 渲染名字
								button.node.gaintag.innerHTML = `${get.translation(owner)}`;
							}
						}
						const result = await player
							.chooseButtonTarget({
								//createDialog: [`婉嫕：请选择要分配的"嫕"和目标`, cards],
								createDialog: dialog,
								//forced: true,
								allowChooseAll: true,
								selectButton: [1],
								cards: allCards,
								ai1(button) {
									//return get.value(button.link);
									const card = button.link;
									// 1. 获取当前这张牌的 主人、花色
									const owner = get.owner(card);
									const cardSuit = get.suit(card);
									// 2. 统计所有可选牌 (allCards) 中，与这张牌特征完全一致的牌有几张
									const duplicates = allCards.filter(c =>
										ownerMap.get(c) === owner &&
										get.suit(c) === cardSuit
									);
									if (duplicates.length > 1) {
										return get.value(card);
									}
									return 0;
								},
								ai2(target) {
									const player = get.player();
									const card = ui.selected.buttons[0].link;
									if (card) {
										return get.value(card, target) * get.attitude(player, target);
									}
									return 1;
									//return 0;
								},
							})
							.forResult();
						if (result?.bool && result.links?.length) {
							allCards.removeArray(result.links);
							player.line(result.targets, "green");
							player.logSkill("xinxhjwanyi");
							await result.targets[0].gain(result.links, "draw");
						}
					},
				},
			},
		},
		xinxhjmaihuo: {
			audio: 'maihuo',
			trigger: { target: "useCardToTargeted" },
			logTarget: "player",
			filter(event, player) {
				return event.card.name == "sha" && event.card.isCard && event.getParent(2).name != "xinxhjmaihuo_effect" && event.cards.filterInD().length > 0 && event.targets.length == 1 && event.player.isIn() && !event.player.getExpansions("xinxhjmaihuo_effect").length;
			},
			prompt2(event) {
				return "令" + get.translation(event.card) + "暂时对你无效";
			},
			check(event, player) {
				return get.effect(player, event.card, event.player, player) < 0;
			},
			async content(event, trigger, player) {
				trigger.excluded.add(player);
				let target = trigger.player,
					cards = trigger.cards.filterInD();
				await target.addToExpansion("gain2", cards).gaintag.add("xinxhjmaihuo_effect");
				target.storage.xinxhjmaihuo_target = player;
				target.addSkill("xinxhjmaihuo_effect");
			},
			group: "xinxhjmaihuo_damage",
			subSkill: {
				effect: {
					trigger: { player: "phaseUseBegin" },
					forced: true,
					charlotte: true,
					filter(event, player) {
						return player.getExpansions("xinxhjmaihuo_effect").length > 0;
					},
					async content(event, trigger, player) {
						let cards = player.getExpansions("xinxhjmaihuo_effect"),
							card = cards[0];
						if (card.name != "sha") {
							card = get.autoViewAs(
								{
									name: "sha",
									isCard: true,
								},
								cards
							);
						}
						let target = player.storage.xinxhjmaihuo_target;
						if (target.isIn() && player.canUse(card, target, null, true)) {
							await player.useCard(card, target, cards);
						}
						await player.removeSkill("xinxhjmaihuo_effect");
					},
					marktext: "祸",
					intro: {
						content: "expansion",
						markcount: "expansion",
					},
					onremove(player, skill) {
						let cards = player.getExpansions(skill);
						if (cards.length) {
							player.loseToDiscardpile(cards);
						}
					},
					ai: { threaten: 1.05 },
				},
				damage: {
					trigger: { source: "damageSource" },
					forced: true,
					locked: false,
					filter(event, player) {
						return event.player.hasSkill("xinxhjmaihuo_effect") && event.player.getExpansions("xinxhjmaihuo_effect").length > 0;
					},
					async content(event, trigger, player) {
						trigger.player.removeSkill("xinxhjmaihuo_effect");
					},
				},
			},
		},
		//族吴乔
		xinxhjqiajue: {
			audio: 'clanqiajue',
			trigger: { player: "phaseDrawBegin" },
			filter(event, player) {
				return (
					player.countCards("he", card => {
						if (_status.connectMode && get.position(card) == "h") {
							return true;
						}
						//return  lib.filter.cardRecastable(card, player);
						return get.color(card, player) == "black" && lib.filter.cardDiscardable(card, player);
					}) > 0
				);
			},
			direct: true,
			async content(event, trigger, player) {
				const result = await player
					/* .chooseCard((card, player) => {
						return lib.filter.cardRecastable(card, player);
					}, "he") */
					.chooseToDiscard((card, player) => {
						return get.color(card, player) == "black" && lib.filter.cardDiscardable(card, player);
					}, "he")
					.set("prompt", "当前手牌点数和为" + player.getCards("h").reduce((sum, card) => sum + get.number(card), 0) + "，" + get.prompt("xinxhjqiajue"))
					.set("prompt2", lib.translate.xinxhjqiajue_info.slice(lib.translate.xinxhjqiajue_info.indexOf("弃置")).slice(0, -1))
					.set("ai", card => {
						const player = get.event().player,
							goon = get.position(card) == "h";
						let num = player.getCards("h").reduce((sum, card) => sum + get.number(card), 0);
						if (num - (goon ? get.number(card) : 0) > 30) {
							return 0;
						}
						return goon ? get.number(card) : 1 / (get.value(card) || 0.5);
					})
					.forResult();
				if (result.bool && result.cards?.length) {
					player.logSkill(event.name);
					//await player.recast(result.cards[0]);
					player
						.when({
							player: ["phaseDrawEnd", "phaseDrawCancelled", "phaseUseSkipped"],
						})
						.filter(evt => evt == trigger)
						.step(async (event, trigger, player) => {
							const cards = player.getCards("h"),
								num = cards.reduce((sum, card) => sum + get.number(card), 0);
							if (cards.length) {
								player.showCards(cards, get.translation(player) + "【跒倔】展示");
							}
							if (num > 30) {
								player.chat("杯具");
								lib.skill.chenliuwushi.change(player, -1);
							} else {
								player.chat("洗具");
								/* const evt = trigger.getParent("phase", true, true);
								if (evt?.phaseList) {
									evt.phaseList.splice(evt.num + 1, 0, "phaseDraw|xinxhjqiajue");
								} */
								player.insertPhase("xinxhjqiajue");

							}
						});
				}
			},
		},
		//邴原
		xinxhjbingde: {
			audio: 'twbingde',
			enable: "phaseUse",
			usable: 1,
			filter(event, player) {
				return player.countCards("he", card => player.canRecast(card)) && player.getStorage("xinxhjbingde_clear").length < 4;
			},
			onChooseToUse(event) {
				if (event.type == "phase" && !game.online) {
					const map = {};
					event.player.getHistory("useCard", evt => {
						const evtx = evt.getParent("phaseUse"),
							suit = get.suit(evt.card);
						if (!lib.suit.includes(suit)) {
							return;
						}
						if (evtx != event.getParent("phaseUse")) {
							return;
						}
						if (typeof map[suit] != "number") {
							map[suit] = 0;
						}
						map[suit]++;
					});
					event.set("xinxhjbingde_map", map);
				}
			},
			chooseButton: {
				dialog(event, player) {
					let str = get.translation("xinxhjbingde_info"),
						str2 = "";
					if (event.xinxhjbingde_map) {
						str2 = '<div class="text center">本回合使用牌对应花色数：</div>';
						str2 += '<div class="text center">';
						for (const suit of lib.suit) {
							str2 += get.translation(suit) + "：" + get.cnNumber(event.xinxhjbingde_map[suit] || 0) + "张；";
						}
						str2 = str2.slice(0, str2.length - 1) + "</div>";
					}
					return ui.create.dialog("###秉德###" + str, str2);
				},
				chooseControl(event, player) {
					const list = lib.suit.slice();
					list.removeArray(player.getStorage("xinxhjbingde_clear"));
					list.push("cancel2");
					return list;
				},
				check(event, player) {
					const map = event.xinxhjbingde_map;
					const suit = lib.suit
						.filter(suit => !player.getStorage("xinxhjbingde_clear").includes(suit) && player.hasCard(card => get.suit(card) == suit, "he"))
						.sort((a, b) => {
							return map[b] - map[a];
						})[0];
					if (map[suit] == 0) {
						return "cancel2";
					}
					return suit;
				},
				backup(result, player) {
					return {
						audio: "twbingde",
						filterCard: lib.filter.cardRecastable,
						position: "he",
						suit: result.control,
						check(card) {
							const suit = lib.skill.xinxhjbingde_backup.suit;
							if (get.suit(card) == suit) {
								return 10 - get.value(card);
							}
							return 6 - get.value(card);
						},
						lose: false,
						discard: false,
						delay: false,
						async content(event, trigger, player) {
							await player.recast(event.cards[0]);
							const { suit } = get.info(event.name);
							let num = 0;
							player.popup(suit + 2);
							game.log(player, "选择了", "#y" + suit + 2);
							player.addTempSkill("xinxhjbingde_clear", "phaseUseAfter");
							player.markAuto("xinxhjbingde_clear", [suit]);
							player.getHistory("useCard", evt => {
								var evtx = evt.getParent("phaseUse"),
									suitx = get.suit(evt.card);
								if (!evtx || evtx != event.getParent("phaseUse") || suit != suitx) {
									return false;
								}
								num++;
							});
							if (num > 0) {
								await player.draw(num);
							}
							if (get.suit(event.cards[0], player) == suit && player.getStat("skill").xinxhjbingde) {
								delete player.getStat("skill").xinxhjbingde;
								game.log(player, "重置了", "#g【秉德】");
							}
						},
						ai: { result: { player: 1 } },
					};
				},
				prompt: () => "秉德：重铸一张牌",
			},
			ai: {
				order: 2,
				result: { player: 1 },
			},
			subSkill: {
				backup: {},
				clear: {
					charlotte: true,
					onremove: true,
				},
			},
		},
		xinxhjqingtao: {
			audio: 'twqingtao',
			trigger: { player: ["phaseDrawEnd", "phaseJieshuBegin"] },
			filter(event, player) {
				if (!player.countCards("he")) {
					return false;
				}
				return event.name == "phaseDraw" || !player.hasHistory("custom", evt => evt.xinxhjqingtao);
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseCard(get.prompt2(event.skill), "he", lib.filter.cardRecastable)
					.set("ai", function (card) {
						if (get.type(card) != "basic") {
							return 10 - get.value(card);
						}
						return 6 - get.value(card);
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const { cards } = event;
				await player.recast(cards);
				if (trigger.name == "phaseDraw") {
					player.getHistory("custom").push({ [event.name]: true });
				}
				if (get.type(cards[0], false, player) != "basic") {
					await player.draw();
				}
			},
		},
		//大小乔
		xinxhjxingwu: {
			audio: "xingwu",
			trigger: { player: "phaseDiscardBegin" },
			filter(event, player) {
				return player.countCards("he");
			},
			direct: true,
			async content(event, trigger, player) {
				const result = await player
					.chooseCard("he", get.prompt("xinxhjxingwu"), "将一张牌置于武将牌上作为“星舞”")
					.set("ai", function (card) {
						if (_status.event.goon) {
							return 20 - get.value(card);
						}
						return 7 - get.value(card);
					})
					.set("goon", player.needsToDiscard() || player.getExpansions("xinxhjxingwu").length > 1).forResult();
				if (result.bool && result.cards?.length) {
					player.logSkill("xinxhjxingwu");
					let cards = result.cards[0];
					await player.addToExpansion(cards, player, "give").set("gaintag", ["xinxhjxingwu"]);
				}
				if (player.getExpansions("xinxhjxingwu").length < 3 || !game.hasPlayer(current => current != player)) {
					return;
				}
				const result1 = await player
					.chooseButton(["是否获得三张“星舞”牌并发射核弹？", player.getExpansions("xinxhjxingwu")], 3)
					.set("ai", function (button) {
						if (_status.event.goon) {
							return 1;
						}
						return 0;
					})
					.set(
						"goon",
						game.hasPlayer(current => get.damageEffect(current, player, player) < 0)
					).forResult();

				if (result1.bool && result1.links?.length) {
					//await player.loseToDiscardpile(result1.links);
					await player.gain(result1.links, 'gain2');
					const result2 = await player
						.chooseTarget(
							"星舞：选择一名其他角色",
							"弃置其装备区内的所有牌。然后对其造成2点伤害（若其性别包含女性则改为1点）",
							true,
							lib.filter.notMe
						)
						.set("ai", function (target) {
							return (
								get.damageEffect(target, player, player) *
								Math.sqrt(
									4 +
									target.countCards("e", function (card) {
										return get.value(card, target) > 0;
									})
								) *
								(target.hasSex("female") ? 1 : 2)
							);
						}).forResult();

					if (result2.bool && result2.targets?.length) {
						let target = result2.targets[0];
						player.line(target, "green");
						let num = target.countCards("e");
						if (num) {
							await player.discardPlayerCard(target, "e", num, true);
						}
						await target.damage(target.hasSex("female") ? 1 : 2);
					}
				}
			},
			intro: {
				content: "expansion",
				markcount: "expansion",
				onunmark(storage, player) {
					if (player.hasSkill("xinxhjpingting")) {
						return;
					}
					player.removeAdditionalSkill("xinxhjpingting");
				},
			},
			onremove(player, skill) {
				if (player.hasSkill("xinxhjpingting")) {
					return;
				}
				let cards = player.getExpansions(skill);
				if (cards.length) {
					player.loseToDiscardpile(cards);
				}
			},
		},
		xinxhjpingting: {
			audio: "twpingting",
			trigger: { global: ["roundStart", "dying"] },
			init(player, skill) {
				if (player.getExpansions("xinxhjxingwu").length) {
					player.addAdditionalSkill(skill, ["tianxiang", "liuli"]);
				} else {
					player.removeAdditionalSkill(skill);
				}
			},
			filter(event, player) {
				if (event.name == "dying") {
					return player == _status.currentPhase && event.player != player;
				}
				return true;
			},
			forced: true,
			group: "xinxhjpingting_update",
			derivation: ["tianxiang", "liuli"],
			async content(event, trigger, player) {
				await player.draw();
				const result = await player.chooseCard("he", "娉婷：将一张牌置于武将牌上，称为“星舞”", true).set("ai", function (card) {
					return -get.value(card);
				}).forResult();
				if (result.bool) {
					let cards = result.cards;
					await player.addToExpansion(cards, player, "give").set("gaintag", ["xinxhjxingwu"]);
				}
			},
			onremove(player, skill) {
				if (player.hasSkill("xinxhjxingwu")) {
					return;
				}
				var cards = player.getExpansions(skill);
				if (cards.length) {
					player.loseToDiscardpile(cards);
				}
			},
			subSkill: {
				update: {
					trigger: { player: ["loseAfter", "loseAsyncAfter", "addToExpansionAfter"] },
					filter(event, player) {
						var cards = player.getExpansions("xinxhjxingwu"),
							skills = player.additionalSkills.xinxhjpingting;
						return !((cards.length && skills && skills.length) || (!cards.length && (!skills || !skills.length)));
					},
					forced: true,
					silent: true,
					content() {
						lib.skill.xinxhjpingting.init(player, "xinxhjpingting");
					},
				},
			},
		},
		tianxiang_daxiaoqiao: { audio: 2, inherit: "tianxiang" },
		liuli_daxiaoqiao: { audio: 2, inherit: "liuli" },
		//吴班
		xinxhjyouzhan: {
			audio: 'dcyouzhan',
			trigger: { global: ['loseAfter', 'equipAfter', 'addJudgeAfter', 'gainAfter', 'loseAsyncAfter', 'addToExpansionAfter'] },
			getIndex(event, player) {
				/* return game.filterPlayer(target => {
					return target !== player && (event.getl(target)?.cards2 ?? []).length > 0;
				}).sortBySeat().map(target => {
					return Array.from({ length: event.getl(target).cards2.length }).map(() => target);
				}).flat(); */
				const getCardChangeCount = (target) => {
					let count = 0;
					if (typeof event.getl === 'function') {
						const lost = event.getl(target);
						if (lost && lost.cards2) {
							count += lost.cards2.length;
						}
					}
					if (event.name === 'gain' && event.player === target && event.cards) {
						count += event.cards.length;
					}
					return count;
				};
				return game.filterPlayer(target => {
					return target !== player && getCardChangeCount(target) > 0;
				}).sortBySeat().map(target => {
					const totalCount = getCardChangeCount(target);
					return Array.from({ length: totalCount }).map(() => target);
				}).flat();
			},
			filter(event, player, name, target) {
				return _status.currentPhase === player && target.isIn();
			},
			forced: true,
			logTarget(event, player, name, target) {
				return target;
			},
			async content(event, trigger, player) {
				player.addSkill('xinxhjyouzhan_limit');
				const next = player.draw();
				next.gaintag.add('xinxhjyouzhan');
				await next;
				const target = event.targets[0];
				target.addTempSkill('xinxhjyouzhan_effect');
				target.addMark('xinxhjyouzhan_effect', 1, false);
				//target.addTempSkill('xinxhjyouzhan_draw');
				player.addTempSkill('xinxhjyouzhan_draw');
			},
			ai: {
				damageBonus: true,
				skillTagFilter(player, tag, arg) {
					if (get.itemtype(arg?.target) !== 'player' || !arg.target.hasSkill('xinxhjyouzhan_effect')) return false;
				},
			},
			subSkill: {
				effect: {
					audio: 'dcyouzhan',
					trigger: { player: 'damageBegin3' },
					filter(event, player) {
						return player.hasMark('xinxhjyouzhan_effect');
					},
					forced: true,
					charlotte: true,
					onremove: true,
					async content(event, trigger, player) {
						trigger.num += player.countMark('xinxhjyouzhan_effect');
						player.removeSkill('xinxhjyouzhan_effect');
					},
					intro: { content: '本回合下一次受到的伤害+#' },
					ai: {
						effect: {
							target(card, player, target) {
								if (get.tag(card, 'damage')) return 1 + 0.5 * target.countMark('xinxhjyouzhan_effect');
							},
						},
					},
				},
				draw: {
					charlotte: true,
					trigger: { global: 'phaseJieshuBegin' },
					filter(event, player) {
						return !player.getHistory('sourceDamage').length;
					},
					forced: true,
					async content(event, trigger, player) {
						await player.draw({ num: Math.min(3, player.getHistory("lose").length) });
					},
				},
				limit: {
					charlotte: true,
					onremove(player) {
						player.removeGaintag('xinxhjyouzhan');
					},
					mod: {
						ignoredHandcard(card, player) {
							if (card.hasGaintag('xinxhjyouzhan')) return true;
						},
						cardDiscardable(card, player, name) {
							if (name === 'phaseDiscard' && card.hasGaintag('xinxhjyouzhan')) return false;
						},
					},
				},
			},
		},
		newdcyouzhan: {
			audio: 2,
			trigger: {
				global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
			},
			forced: true,
			direct: true,
			filter(event, player) {
				if (player != _status.currentPhase) {
					return false;
				}
				return game.hasPlayer((current) => {
					if (current == player) {
						return false;
					}
					let evt = event.getl(current);
					return evt && evt.cards2.length;
				});
			},
			async content(event, trigger, player) {
				const targets = game.filterPlayer((current) => {
					if (current == player) {
						return false;
					}
					const evt = trigger.getl(current);
					return evt && evt.cards2.length;
				});
				player.logSkill("dcyouzhan", targets);
				for (const target of targets) {
					let num = trigger.getl(target).cards2.length;
					while (num > 0) {
						const next = player.draw();
						next.gaintag = ["dcyouzhan"];
						await next;
						player.addTempSkill("dcyouzhan_limit");
						target.addTempSkill("dcyouzhan_effect");
						target.addMark("dcyouzhan_effect", 1, false);
						target.addTempSkill("dcyouzhan_draw");
						--num;
					}
				}
			},
		},
		//董絮
		xinxhjqingleng: {
			audio: 'dcqingleng',
			trigger: { target: "useCardToTargeted" },
			filter(event, player) {
				return event.card.color == "black";
				//&& !get.is.convertedCard(event.card)
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt2(event.skill), (card, player, target) => {
						return target.countDiscardableCards(player, "he");
					})
					.set("ai", target => get.effect(target, { name: "guohe_copy2" }, get.player(), get.player()))
					.forResult();
			},
			async content(event, trigger, player) {
				const [target] = event.targets;
				const result = await player.discardPlayerCard(target, "he", true).forResult();
				if (result?.cards?.length) {
					const [card] = result.cards;
					let validCards = [trigger.card, card];
					if (get.type(card) == "equip") {
						trigger.getParent().excluded.add(player);
						//trigger.triggeredTargets4.remove(player);
					}
					//else if (["basic", "trick"].includes(get.type(trigger.card))) {
					else if (validCards.filter(c => ["basic", "trick"].includes(get.type(c)))) {
						const cardNames = validCards.map(c => get.translation(c)).join("和");
						const resultx = await player
							.chooseBool({
								prompt: `是否令你下次〖酖毒〗使用牌可以视为使用${get.translation(validCards)}？`,
								//choice: player.hasValueTarget(trigger.card, false, false),
								choice: validCards.some(c => player.hasValueTarget(c, false, false)),
							})
							.forResult();
						if (resultx?.bool) {
							let effects = validCards.map(c => get.autoViewAs(c));
							player.markAuto("xinxhjzhendu_effect", effects);
							//player.markAuto("xinxhjzhendu_effect", get.autoViewAs(trigger.card));
						}
					}
				}
			},
		},
		xinxhjzhendu: {
			audio: 'dczhendu',
			trigger: { player: "phaseUseBegin" },
			filter(event, player) {
				return player.countCards("he", card => ["basic", "trick"].includes(get.type(card, player)));
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseCard(get.prompt2(event.skill), [1, 2], (card, player) => {
						return ["basic", "trick"].includes(get.type(card, player));
					})
					.set("ai", card => {
						return get.player().hasValueTarget(card, false, false);
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const { cards } = event;
				await player.showCards(cards, `${get.translation(player)}发动了【酖毒】`);
				player.addSkill(event.name + "_effect");
				player.markAuto(
					event.name + "_effect",
					cards.map(card => get.autoViewAs(card))
				);
			},
			subSkill: {
				effect: {
					audio: "xinxhjzhendu",
					trigger: {
						player: "phaseBegin",
					},
					onremove: true,
					forced: true,
					charlotte: true,
					filter(event, player) {
						return player.getStorage("xinxhjzhendu_effect").length > 0;
					},
					async content(event, trigger, player) {
						const cards = player.getStorage(event.name).slice();
						player.removeSkill(event.name);
						player.addTempSkill("xinxhjzhendu_draw");
						while (
							cards.some(card => {
								if (!["basic", "trick"].includes(get.type(card))) {
									return false;
								}
								const cardx = {
									name: card.name,
									nature: card.nature,
									suit: card.suit,
									number: card.number,
									isCard: true,
								};
								return player.hasUseTarget(cardx, false, false);
							})
						) {
							const result = await player
								.chooseButton({
									createDialog: [`酖毒：你可以视为使用一张牌`, [cards, "vcard"]],
									ai(button) {
										const player = get.player();
										const card = button.link;
										const cardx = {
											name: card.name,
											nature: card.nature,
											suit: card.suit,
											number: card.number,
											isCard: true,
										};
										return player.getUseValue(cardx);
									},
									filterButton(button) {
										const player = get.player();
										const card = button.link;
										const cardx = {
											name: card.name,
											nature: card.nature,
											suit: card.suit,
											number: card.number,
											isCard: true,
										};
										return ["basic", "trick"].includes(get.type(card)) && player.hasUseTarget(cardx, false, false);
									},
								})
								.forResult();
							if (result?.links?.length) {
								const [card] = result.links;
								cards.remove(card);
								const VCard = {
									name: card.name,
									nature: card.nature,
									suit: card.suit,
									number: card.number,
									isCard: true,
								};
								await player.chooseUseTarget(VCard, true, false, "nodistance");
							} else {
								break;
							}
						}
						player.removeSkill("xinxhjzhendu_draw");
					},
					intro: {
						mark(dialog, storage, player) {
							dialog.css({ width: "50%" });
							if (get.is.phoneLayout()) {
								dialog.classList.add("fullheight");
							}
							dialog.addText('<div class="text center" style="font-size:18px; font-weight:bold; padding:5px; margin-top:15px; border-bottom:1px solid rgba(128,128,128,0.3)">可用的牌</div>');
							dialog.add([storage, "vcard"]);
						},
					},
				},
				draw: {
					audio: "xinxhjzhendu",
					forced: true,
					charlotte: true,
					trigger: { global: ["damageEnd"] },//"recoverEnd",
					async content(event, trigger, player) {
						const next = player.draw();
						next.gaintag.add("xinxhjzhendu_handcard");
						player.addTempSkill("xinxhjzhendu_handcard");
						await next;
					},
				},
				handcard: {
					charlotte: true,
					onremove(player, skill) {
						player.removeGaintag(skill);
					},
					mod: {
						ignoredHandcard(card, player) {
							if (card.hasGaintag("xinxhjzhendu_handcard")) {
								return true;
							}
						},
						cardDiscardable(card, player, name) {
							if (name == "phaseDiscard" && card.hasGaintag("xinxhjzhendu_handcard")) {
								return false;
							}
						},
					},
				},
			},
		},
		//OL秦朗
		xinxhjxianying: {
			audio: 'olxianying',
			trigger: { player: ["damageEnd", "phaseZhunbeiBegin"] },
			check(event, player) {
				const num = player.getRoundHistory("useSkill", evt => evt.skill == "xinxhjxianying").length;
				if (num > 2) {
					const num2 = player.countCards("he");
					return !num2 || num2 > num + 1 || num2 + 2 < num + 1;
				}
				return true;
			},
			async content(event, trigger, player) {
				await player.draw(2);
				//const hs = player.getCards("he", card => lib.filter.cardDiscardable(card, player, "xinxhjxianying"));
				const hs = player.getCards("he");
				const record = event.name + "_record",
					effect = event.name + "_effect",
					storage = player.getStorage(record),
					choices = Array.from({ length: hs.length + 1 })
						.map((_, i) => i)
						.filter(i => !storage.includes(i));
				player.addTempSkill(record, "roundStart");
				let result;
				switch (Math.sign(hs.length - Math.min(...choices))) {
					case -1:
						result = { bool: false };
						break;
					case 0:
						result = { bool: true, cards: hs };
						break;
					case 1:
						const autoBtn = ui.create.control("AI代选", function () {
							// 当前处于暂停等待状态的事件
							const currentEvent = _status.event;
							//传入 ai
							ai.basic.chooseCard(currentEvent.ai);
							// 刷新被选中卡牌的视觉反馈（给它们加上高亮框）
							for (let i = 0; i < ui.selected.cards.length; i++) {
								ui.selected.cards[i].updateTransform(true);
							}
							// 检查选中数量是否合法
							game.check();
						});

						result = await player
							.chooseCard("he", [0, Infinity], get.prompt(event.name), `你可以展示任意张牌，若这些牌同名，则本回合结束时你可以视为使用之${storage.length ? `（本轮已展示过的牌数：${storage}）` : ``}`, true, "allowChooseAll")
							.set("filterOk", () => {
								return !get.event().storage.includes(ui.selected.cards.length);
							})
							.set("chooseonly", true)
							.set("storage", storage)
							.set("choices", choices)
							.set("ai", card => {
								const { player, names, choices } = get.event();
								const list = names.filter(i => i[1] > choices.remove(0)[0]).map(i => i[0]);
								if (list.length) {
									let num = choices.remove(0)[0];
									if (ui.selected.cards.length >= num) {
										return 0;
									}
									if (!list.includes(get.name(card, player))) {
										return 0;
									}
									return 5 - get.value(card);
								} else {
									let num = choices[0];
									if (ui.selected.cards.length >= num) {
										return 0;
									}
									return 6 - get.value(card);
								}
							})
							.set(
								"names",
								(function () {
									const hs = player.getCards("he", card => {
										if (!lib.filter.cardDiscardable(card, player)) {
											return false;
										}
										return player.hasValueTarget(card) && ["basic", "trick"].includes(get.type(card));
									});
									return hs
										.map(i => get.name(i, player))
										.reduce((arr, name) => {
											const index = arr.find(item => item[0] == name);
											if (!index) {
												arr.push([name, 1]);
											} else {
												index[1]++;
											}
											return arr;
										}, [])
										.sort((a, b) => b[1] - a[1]);
								})()
							)
							.forResult();
						if (autoBtn) {
							autoBtn.close();
						}

						break;
				}
				if (result?.bool) {
					const cards = result.cards || [];
					if (cards.length) {
						await player.showCards(cards);
					}
					player.markAuto(record, [cards.length]);
					player.storage[record].sort((a, b) => a - b);
					player.addTip(record, [get.translation(record), ...player.storage[record]].join(" "));
					const names = cards.map(card => get.name(card, player)).toUniqued();
					if (names.length !== 1 || !["basic", "trick"].includes(get.type(names[0]))) {
						return;
					}
					player.addTempSkill(effect);
					player.storage[effect].push(names[0]);
					player.markSkill(effect);
				}
			},
			ai: {
				maixie: true,
				maixie_hp: true,
				effect: {
					target(card, player, target) {
						if (get.tag(card, "damage")) {
							if (player.hasSkillTag("jueqing", false, target)) {
								return [1, -2];
							}
							if (!target.hasFriend() || target.getStorage("xinxhjxianying_record").length > 3) {
								return;
							}
							if (target.hp >= 4) {
								return [1, 2];
							}
							if (target.hp == 3) {
								return [1, 1.5];
							}
							if (target.hp == 2) {
								return [1, 0.5];
							}
						}
					},
				},
			},
			subSkill: {
				record: {
					charlotte: true,
					onremove(player, skill) {
						delete player.storage[skill];
						player.removeTip(skill);
					},
					intro: { content: "本轮因【贤膺】已经展示牌数：$" },
				},
				effect: {
					charlotte: true,
					onremove: true,
					init(player, skill) {
						player.storage[skill] ??= [];
					},
					trigger: { global: "phaseEnd" },
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						let cards = player.getStorage(event.name).filter(name => player.hasUseTarget(get.autoViewAs({ name: name, isCard: true })));
						while (cards.length) {
							const { bool, links } = await player
								.chooseButton(["贤膺：是否使用视为其中一张牌？", [cards, "vcard"]])
								.set("filterButton", button => {
									return get.player().hasUseTarget(button.link[2]);
								})
								.set("ai", button => {
									return get.player().getUseValue(button.link[2]);
								})
								.forResult();
							if (bool) {
								const name = links[0][2],
									card = get.autoViewAs({ name: name, isCard: true });
								cards.remove(name);
								player.$gain2(card, false);
								await game.delayx();
								await player.chooseUseTarget(true, card, false);
							} else {
								break;
							}
						}
						player.removeSkill(event.name);
					},
					intro: { content: (storage, player) => `本回合结束时可以视为使用牌名：${storage.map(i => get.translation(i)).join("、")}` },
				},
			},
		},
		//OL谋姜维
		xinxhjsbzhuri: {
			audio: 'olsbzhuri',
			trigger: {
				player: "phaseAnyEnd",
			},
			filter(event, player) {
				if (!game.hasPlayer(target => player.canCompare(target))) {
					return false;
				}
				return (
					player.getHistory("gain", evt => evt.getParent(event.name) == event).length +
					player.getHistory("lose", evt => evt.getParent(event.name) == event && evt.hs.length).length
				);
			},
			direct: true,
			async content(event, trigger, player) {
				const result = await player
					.chooseTarget(get.prompt2("xinxhjsbzhuri"), (card, player, target) => {
						return player.canCompare(target);
					})
					.set("ai", target => {
						var player = _status.event.player;
						var ts = target.getCards("h").sort((a, b) => get.number(a) - get.number(b));
						if (get.attitude(player, target) < 0) {
							var hs = player.getCards("h").sort((a, b) => get.number(b) - get.number(a));
							var ts = target.getCards("h").sort((a, b) => get.number(b) - get.number(a));
							if (get.number(hs[0]) > get.number(ts[0])) {
								return 1;
							}
							if (get.effect(player, { name: "losehp" }, player, player) > 0) {
								return Math.random() + 0.2;
							}
							if (player.getHp() > 2) {
								return Math.random() - 0.5;
							}
							return 0;
						}
						return 0;
					})
					.forResult();
				if (result?.bool) {
					await player.draw();
					const target = result.targets[0];
					player.logSkill("xinxhjsbzhuri", target);
					let result2 = await player.chooseToCompare(target).forResult();
					if (result2?.bool) {
						await player.draw();
						let cards = [result2.player, result2.target].filterInD("d");
						cards = cards.filter(card => player.hasUseTarget(card));
						if (cards.length) {
							let result3 = await player
								.chooseButton(["是否使用其中的牌？", cards])
								.set("ai", button => _status.event.player.getUseValue(button.link))
								.forResult();
							if (result3.bool) {
								let card = result3.links[0];
								player.$gain2(card, false);
								await game.delayx();
								await player.chooseUseTarget(true, card, false);
							}
						}
					} else {
						let list = lib.skill.xinxhjsbranji.getList(trigger);
						let result3 = await player
							.chooseControl("失去体力", "技能失效")
							.set("prompt", "逐日：失去1点体力，或令此技能于本回合失效")
							.set("ai", () => {
								let player = _status.event.player;
								if (player.getHp() > 2) {
									let list = _status.event.list;
									list.removeArray(player.skipList);
									if (list.includes("phaseDraw") || list.includes("phaseUse")) {
										return "失去体力";
									}
								}
								if (get.effect(player, { name: "losehp" }, player, player) > 0) {
									return "失去体力";
								}
								return "技能失效";
							})
							.set("list", list.slice(trigger.getParent().num, list.length))
							.forResult();
						if (result3.control == "失去体力") {
							player.loseHp(1);
						} else {
							player.addTempSkill("xinxhjsbzhuri_block");
							player.tempBanSkill("xinxhjsbzhuri");
						}
					}
				}
			},
			subSkill: {
				block: {
					charlotte: true,
					mark: true,
					marktext: '<span style="text-decoration: line-through;">日</span>',
					intro: { content: "追不动太阳了" },
				},
			},
		},
		xinxhjsbranji: {
			audio: 'olsbranji',
			trigger: { player: "phaseJieshuBegin" },
			prompt2(event, player) {
				let str = "获得技能";
				let num = lib.skill.xinxhjsbranji.getNum(player);
				if (num >= player.getHp()) {
					str += "【困奋】";
				}
				if (num == player.getHp()) {
					str += "和";
				}
				if (num <= player.getHp()) {
					str += "【诈降】";
				}
				let num1 = player.countCards("h") - player.getHandcardLimit();
				if (num1 || player.isDamaged()) {
					if (num1) {
						str += num1 < 0 ? "摸" + get.cnNumber(-num1) + "张牌" : "弃置" + get.cnNumber(num1) + "张牌";
					}
					if (num1 && player.isDamaged()) {
						str += "或";
					}
					if (player.isDamaged()) {
						str += "回复" + player.getDamagedHp() + "点体力";
					}
				}
				return str;
			},
			check(event, player) {
				var num = lib.skill.xinxhjsbranji.getNum(player);
				if (num == player.getHp()) {
					return true;
				}
				return player.getHandcardLimit() - player.countCards("h") >= 3 || player.getDamagedHp() >= 2;
			},
			limited: true,
			skillAnimation: true,
			animationColor: "fire",
			async content(event, trigger, player) {
				player.awakenSkill(event.name);
				let num = lib.skill.xinxhjsbranji.getNum(player);
				const skills = [];
				if (num >= player.getHp()) {
					skills.push("xinxhjkunfen");
					player.storage.kunfen = true;
				}
				if (num <= player.getHp()) {
					skills.push("xinxhjzhaxiang");
				}
				player.addSkills(skills);
				if (player.countCards("h") != player.getHandcardLimit() || player.isDamaged()) {
					let result,
						num1 = player.countCards("h") - player.getHandcardLimit();
					if (!num1) {
						result = { index: 1 };
					} else if (player.isHealthy()) {
						result = { index: 0 };
					} else {
						result = await player
							.chooseControl("手牌数", "体力值")
							.set("choiceList", [
								num1 < 0 ? "摸" + get.cnNumber(-num1) + "张牌" : "弃置" + get.cnNumber(num1) + "张牌",
								"回复" + player.getDamagedHp() + "点体力",
							])
							.set("ai", () => {
								let player = _status.event.player;
								let list = _status.event.list;
								let num1 = get.effect(player, { name: "draw" }, player, player);
								let num2 = get.recoverEffect(player, player, player);
								return num1 * list[0] > num2 * list[1] ? 0 : 1;
							})
							.set("list", [-num1, player.getDamagedHp()])
							.forResult();
					}
					if (result.index == 0) {
						if (num1 < 0) {
							await player.drawTo(player.getHandcardLimit());
						} else if (num1 > 0) {
							await player.chooseToDiscard(num1, "h", true, "allowChooseAll");
						}
					} else {
						await player.recover(player.maxHp - player.hp);
					}
				}
			},
			derivation: ["xinxhjkunfen", "xinxhjzhaxiang"],
			getList(event) {
				return event.getParent().phaseList.map(list => list.split("|")[0]);
			},
			getNum(player) {
				return player
					.getHistory("useCard", evt => {
						return lib.phaseName.some(name => {
							return evt.getParent(name).name == name;
						});
					})
					.reduce((list, evt) => {
						return list.add(evt.getParent(lib.phaseName.find(name => evt.getParent(name).name == name)));
					}, []).length;
			},
			subSkill: {
				norecover: {
					audio: 'olsbranji',
					charlotte: true,
					mark: true,
					intro: { content: "不能回复体力" },
					trigger: { player: "recoverBefore" },
					forced: true,
					firstDo: true,
					content() {
						trigger.cancel();
					},
					ai: {
						effect: {
							target(card, player, target) {
								if (get.tag(card, "recover")) {
									return "zeroplayertarget";
								}
							},
						},
					},
				},
			},
		},
		xinxhjkunfen: {
			audio: "ext:永夜之境/audio:1",
			//inherit: "kunfen",
			trigger: { player: "phaseJieshuBegin" },
			locked(skill, player) {
				if (!player || !player.storage.kunfen) {
					return true;
				}
				return false;
			},
			direct: true,
			async content(event, trigger, player) {
				let result;
				if (player.storage.kunfen || (get.mode() == "guozhan" && player.hiddenSkills.includes("kunfen"))) {
					if (!player.storage.kunfen) {
						event.skillHidden = true;
					}
					result = await player.chooseBool(get.prompt("kunfen"), "失去1点体力，然后摸两张牌")
						.set("ai", function () {
							var player = _status.event.player;
							if (player.hp > 3) {
								return true;
							}
							if (player.hp == 3 && player.countCards("h") < 3) {
								return true;
							}
							if (player.hp == 2 && player.countCards("h") == 0) {
								return true;
							}
							return false;
						}).forResult();
				} else {
					result = { bool: true };
				}
				if (result?.bool) {
					player.logSkill("xinxhjkunfen");
					await player.loseHp();
					await player.draw(2);
				}
			},
			ai: { threaten: 1.5 },
		},
		xinxhjzhaxiang: {
			audio: "ext:永夜之境/audio:1",
			inherit: "zhaxiang",
		},
		//闪张郃
		xinxhjqiongtu: {
			hiddenCard(player, name) {
				if (player.getStat("skill").xinxhjqiongtu) {
					return false;
				}
				return name == "wuxie" && lib.inpile.includes(name);
			},
			audio: "jsrgqiongtu",
			enable: "chooseToUse",
			groupSkill: "qun",
			viewAs: {
				name: "wuxie",
				isCard: true,
			},
			/* viewAsFilter(player) {
				return player.group == "qun";
			}, */
			viewAsFilter(player) {
				return !player.hasSkill("xinxhjqiongtu_used");
			},
			filterCard: () => false,
			selectCard: 0,
			log: false,
			popname: true,
			ignoreMod: true,
			async precontent(event, trigger, player) {
				player.logSkill("xinxhjqiongtu");
				player.addTempSkill("xinxhjqiongtu_used");
				player.addTempSkill("xinxhjqiongtu_effect");
			},
			intro: {
				markcount: "expansion",
				content: "expansion",
			},
			subSkill: {
				used: {
					charlotte: true,
					onremove: true,
				},
				effect: {
					charlotte: true,
					forced: true,
					popup: false,
					trigger: { player: ["useCard", "useCardAfter"] },
					filter(event, player) {
						return event.skill == "xinxhjqiongtu";
					},
					async content(event, trigger, player) {
						if (event.triggername == "useCard") {
							await player.draw();
						} else {
							const skill = "xinxhjqiongtu";
							let result;
							if (!player.hasCard(card => get.type(card) != "basic", "he")) {
								result = { bool: false };
							} else {
								result = await player
									.chooseCard({
										prompt: "穷途：将一张非基本牌置于武将牌上",
										forced: true,
										position: "he",
										filterCard(card) {
											return get.type(card) != "basic";
										},
										ai(card) {
											return -get.value(card);
										},
									})
									.forResult();
							}
							if (result.bool && result.cards?.length) {
								const { cards } = result;
								await player.addToExpansion({ cards, gaintag: [skill], animate: "give", source: player });
							} else {
								const cards = player.getExpansions(skill);
								if (cards.length) {
									await player.gain({ cards, animate: "give", source: player });
								}
								//await player.changeGroup("wei");
							}
						}
					},
				},
			},
		},
		xinxhjxianzhu: {
			audio: "jsrgxianzhu",
			enable: "phaseUse",
			filter(event, player) {
				const types = ["equip", "trick"].removeArray(player.getStorage("xinxhjxianzhu_used"));
				return (
					types.length > 0 &&
					player.countDiscardableCards(player, "he", card => {
						const type = get.type2(card);
						return types.includes(type);
					}) > 0
				);
			},
			locked: false,
			viewAs: {
				name: "sha",
				isCard: true,
				cards: [],
				storage: {
					xinxhjxianzhu: true,
				},
			},
			ignoreMod: true,
			log: false,
			position: "he",
			filterCard(card, player) {
				const types = ["equip", "trick"].removeArray(player.getStorage("xinxhjxianzhu_used"));
				return types.includes(get.type2(card)) && lib.filter.cardDiscardable(card, player, "xinxhjxianzhu");
			},
			check(card) {
				const player = _status.event.player;
				const cardx = get.info("xinxhjxianzhu").viewAs;
				if (
					game.hasPlayer(current => {
						return (
							player.canUse(cardx, current) &&
							get.effect(current, card, player, player) > 0 &&
							get.effect(current, cardx, player, player) > 0
						);
					})
				) {
					return 15 - get.value(card);
				}
				return 0;
			},
			async precontent(event, trigger, player) {
				const skill = "xinxhjxianzhu";
				const { cards } = event.result;
				player.logSkill(skill);
				player.addTempSkill(`${skill}_used`, "phaseChange");
				player.markAuto(`${skill}_used`, get.type2(cards?.[0]));
				await player.discard({ cards });
				event.result.cards = [];
				event.getParent().oncard = () => {
					const { card, player } = get.event();
					player
						.when("useCardAfter")
						.filter(evt => evt.card == card)
						.then(async (event, trigger, player) => {
							if (game.hasPlayer2(target => target.hasHistory("damage", evt => evt.card == trigger.card))) {
								await player.gain(cards?.[0], 'gain2');
								//await player.chooseUseTarget({ card: cards?.[0], addCount: false });
								const card2 = get.autoViewAs({ name: cards?.[0].name, isCard: true });
								await player.chooseUseTarget(card2, false);
							}
						});
				};
				event.getParent().addCount = false;
			},
			mod: {
				cardUsable(card) {
					if (card.storage && card.storage.xinxhjxianzhu) {
						return Infinity;
					}
				},
				targetInRange(card) {
					if (card?.storage?.xinxhjxianzhu) {
						return true;
					}
				},
			},
			subSkill: {
				used: {
					charlotte: true,
					onremove: true,
					intro: {
						content: "已弃置过： $",
					},
				},
			},
		},
		//王匡
		xinxhjrenxia: {
			audio: "olrenxia",
			enable: "phaseUse",
			usable: 1,
			chooseButton: {
				dialog(event, player) {
					var dialog = ui.create.dialog("任侠：请选择一项", "hidden");
					dialog.add([
						[
							["discard", "重复弃置三张牌，直至手牌中没有【杀】"],
							["draw", "重复摸三张牌，直至手牌中有【杀】"],
						],
						"textbutton",
					]);
					return dialog;
				},
				filter(button, player) {
					if (button.link == "discard") {
						return player.hasCard(card => {
							if (!lib.filter.cardDiscardable(card, player, "renxia_discard")) {
								return false;
							}
							return card.name == "sha";
						}, "he");
					}
					return true;
				},
				check(button) {
					const player = get.player();
					if (button.link == "discard") {
						return 2;
					}
					let bool = card => get.type(card) == "trick" && get.tag(card, "damage") && get.type(card) != "delay";
					if (player.countCards("h", "sha") > 1) {
						return 1;
					}
					return 3;
				},
				backup(links) {
					return get.copy(lib.skill["xinxhjrenxia_" + links[0]]);
				},
			},
			subSkill: {
				backup: { audio: "olrenxia" },
				discard: {
					audio: "olrenxia",
					async content(event, trigger, player) {
						while (true) {
							/* if (
								player.hasCard(card => {
									if (!lib.filter.cardRecastable(card, player, "renxia_discard")) {
										return false;
									}
									return card.name == "sha";
								}, "he")
							) {
								const result = await player.chooseCard(3, "he", true, '重铸三张牌').set("ai", card => {
									let player = get.player();
									let bool = card => get.type(card) == "trick" && get.tag(card, "damage") && get.type(card) != "delay";
									if (card.name == "sha") {
										return 10 - get.value(card);
									}
									return 5 - get.value(card);
								}).forResult();
								if (result.bool && result.cards?.length) {
									await player.recast(result.cards);
								} */
							if (
								player.hasCard(card => {
									if (!lib.filter.cardDiscardable(card, player, "renxia_discard")) {
										return false;
									}
									return card.name == "sha";
								}, "he")
							) {
								await player.chooseToDiscard(3, "he", true).set("ai", card => {
									let player = get.player();
									let bool = card => get.type(card) == "trick" && get.tag(card, "damage") && get.type(card) != "delay";
									if (card.name == "sha" || bool(card)) {
										return 10 - get.value(card);
									}
									return 5 - get.value(card);
								});
							} else {
								break;
							}
						}
						const evt = event.getParent("phaseUse", true);
						if (!evt || event.name == "renxia_discard") {
							return;
						}
						player
							//.when("phaseUseEnd")
							//.filter(evtx => evtx == evt)
							.when("phaseEnd")
							.step(async () => {
								const next = game.createEvent("renxia_draw", false);
								next.player = player;
								next.setContent(lib.skill.xinxhjrenxia_draw.content);
							});
					},
				},
				draw: {
					audio: "olrenxia",
					async content(event, trigger, player) {
						while (true) {
							await player.draw(3);
							if (player.hasCard(card => card.name == "sha", "h")) {
								break;
							}
						}
						const evt = event.getParent("phaseUse", true);
						if (!evt || event.name == "renxia_draw") {
							return;
						}
						player
							// .when("phaseUseEnd")
							// .filter(evtx => evtx == evt)
							.when("phaseEnd")
							.step(async () => {
								const next = game.createEvent("renxia_discard", false);
								next.player = player;
								next.setContent(lib.skill.xinxhjrenxia_discard.content);
							});
					},
				},
			},
			ai: {
				order: 1,
				result: { player: 1 },
			},
		},
		//乐蔡邕
		xinxhjjiaowei: {
			audio: "dcjiaowei",
			trigger: {
				global: "phaseBefore",
				player: "enterGame",
			},
			forced: true,
			filter(event, player) {
				return event.name != "phase" || game.phaseNumber == 0;
			},
			group: "xinxhjjiaowei_prevent",
			async content(event, trigger, player) {
				const cards = player.getCards("h");
				player.addGaintag(cards, "xinxhjjiaowei_tag");
			},
			mod: {
				ignoredHandcard(card, player) {
					if (card.hasGaintag("xinxhjjiaowei_tag")) {
						return true;
					}
				},
				cardDiscardable(card, player, name) {
					if (name == "phaseDiscard" && card.hasGaintag("xinxhjjiaowei_tag")) {
						return false;
					}
				},
			},
			subSkill: {
				prevent: {
					audio: "dcjiaowei",
					trigger: {
						player: "loseAfter",
						global: ["loseAsyncAfter", "addJudgeAfter", "equipAfter", "gainAfter", "addToExpansionAfter"],
					},
					filter(event, player) {
						if (player.hasSkill("xinxhjjiaowei_effect")) {
							return false;
						}
						if (!event.getl?.(player)?.hs?.length) {
							return false;
						}
						if (event.name === "lose") {
							return Object.values(event.gaintag_map).flat().includes("xinxhjjiaowei_tag");
						}
						return player.hasHistory("lose", evt => {
							if (event !== evt.getParent()) {
								return false;
							}
							return Object.values(evt.gaintag_map).flat().includes("xinxhjjiaowei_tag");
						});
					},
					forced: true,
					async content(event, trigger, player) {
						player.addTempSkill("xinxhjjiaowei_effect");
					},
				},
				effect: {
					audio: "xinxhjjiaowei",
					trigger: { player: "damageBegin4" },
					forced: true,
					async content(event, trigger, player) {
						player.removeSkill(event.name);
						trigger.cancel();
					},
					mark: true,
					intro: { content: "防止本回合下次受到的伤害" },
				},
			},
		},
		xinxhjfeibai: {
			audio: 'dcfeibai',
			trigger: { player: "useCardAfter" },
			locked: false,
			prompt(event, player) {
				const history = player.getHistory("useCard");
				const ind = history.indexOf(event) - 1,
					evt = history[ind];
				const len = get.cardNameLength(event.card) + (evt ? get.cardNameLength(evt.card) : 0);
				return `${get.prompt("xinxhjfeibai")}（字数之和为${len}）`;
			},
			async content(event, trigger, player) {
				const history = player.getHistory("useCard");
				const ind = history.indexOf(trigger) - 1,
					evt = history[ind],
					cards = [];
				const len = get.cardNameLength(trigger.card) + (evt ? get.cardNameLength(evt.card) : 0);
				while (cards.length < 3) {
					const card = get.cardPile(cardx => get.cardNameLength(cardx, false) === len && !cards.includes(cardx));
					if (!card) {
						break;
					}
					cards.add(card);
				}
				if (cards.length) {
					const result = await player
						.chooseCardButton(`飞白：获得一张牌`, cards, true)
						.set("ai", button => get.value(button.link, player))
						.forResult();
					if (result?.links?.length) {
						await player.gain(result.links, "gain");
					}
				} else {
					await player.draw(2).gaintag.add("xinxhjjiaowei_tag");
					player.tempBanSkill(event.name);
				}
			},
			mod: {
				aiOrder(player, card, num) {
					const evt = player.getLastUsed();
					const len = get.cardNameLength(card) + (evt ? get.cardNameLength(evt.card) : 0);
					const cardx = get.cardPile(card => get.cardNameLength(card, false) === len);
					if (cardx) {
						return num + 8 + (len == 2 || len == 4 ? 2 : 0);
					}
				},
			},
			group: ["xinxhjfeibai_tip"],
			subSkill: {
				tip: {
					onremove(player, skill) {
						delete player.storage[skill];
						player.removeTip(skill);
					},
					trigger: {
						player: "useCardAfter",
					},
					charlotte: true,
					silent: true,
					firstDo: true,
					filter(event, player) {
						player.addTip("xinxhjfeibai_tip", `上张使用${get.cardNameLength(event.card)}`);
						return event.card;
					},
					async content(event, trigger, player) {
						player.when({ global: "phaseAfter" }).step(async () => {
							const skill = "xinxhjfeibai_tip";
							delete player.storage[skill];
							player.removeTip(skill);
						});
					},
				},
			}
		},
		//刘辩
		xinxhjshiyuan: {
			audio: 'shiyuan',
			trigger: { target: "useCardToTargeted" },
			frequent: true,
			filter(event, player) {
				let num = 2;
				return (
					//player != event.player &&
					player.getHistory("gain", function (evt) {
						return evt.getParent(2).name == "xinxhjshiyuan" && evt.cards.length == 2 + get.sgn(event.player.hp - player.hp);
					}).length < num
				);
			},
			async content(event, trigger, player) {
				const result =
					await player.draw(2 + get.sgn(trigger.player.hp - player.hp))
						.forResult();
				if (result.bool && result.cards.length) {
					let cards = result.cards;
					if (cards.some(card => player.hasUseTarget(card))) {
						await player.chooseToUse({
							filterCard(card) {
								if (get.itemtype(card) != "card" || !["h", "s"].includes(get.position(card))) {
									return false;
								}
								if (!cards.includes(card)) {
									return false;
								}
								return lib.filter.filterCard.apply(this, arguments);
							},
							prompt: "诗怨：是否使用一张牌",
							addCount: false,
						});
					}
				}
			},
			ai: {
				effect: {
					target_use(card, player, target) {
						if (get.itemtype(player) !== "player" || player === target) {
							return 1;
						}
						let num = 1,
							ds = 2 + get.sgn(player.hp - target.hp);
						if (player === _status.currentPhase && _status.currentPhase?.group === "qun" && target.hasZhuSkill("yuwei", player)) {
							num = 2;
						}
						if (
							target.getHistory("gain", function (evt) {
								return evt.getParent(2).name === "xinxhjshiyuan" && evt.cards.length === ds;
							}).length >= num
						) {
							return 1;
						}
						let name = get.name(card);
						if (get.tag(card, "lose") || name === "huogong" || name === "juedou" || name === "tiesuo") {
							return [1, ds];
						}
						if (!target.hasFriend()) {
							return 1;
						}
						return [1, 0.5 * ds];
					},
				},
			},
		},
		xinxhjdushi: {
			audio: 'dushi',
			global: "xinxhjdushi2",
			locked: true,
			trigger: { player: "die" },
			forceDie: true,
			direct: true,
			skillAnimation: true,
			animationColor: "gray",
			filter(event, player) {
				return game.hasPlayer(current => current != player);
			},
			async content(event, trigger, player) {
				const result = await player
					.chooseTarget("请选择【毒逝】的目标", "选择一名其他角色，令其获得技能【毒逝】", true, lib.filter.notMe)
					.set("forceDie", true)
					.set("ai", function (target) {
						return -get.attitude(_status.event.player, target);
					}).forResult();
				if (result?.bool && result.targets?.length) {
					var target = result.targets[0];
					player.logSkill("xinxhjdushi", target);
					target.markSkill("xinxhjdushi");
					target.addSkills("xinxhjdushi");
				}
			},
			intro: { content: "您已经获得弘农王的诅咒" },
		},
		xinxhjdushi2: {
			mod: {
				cardSavable(card, player, target) {
					if (card.name == "tao" && target.hasSkill("xinxhjdushi")) {//&& target != player
						return false;
					}
				},
			},
		},
		//孙霸
		xinxhjjiedang: {
			audio: "dcjiedang",
			trigger: { player: "phaseBegin" },
			frequent: true,
			logTarget: () => game.filterPlayer().sortBySeat(),
			async content(event, trigger, player) {
				for (const target of event.targets) {
					if (!target.isIn() || !target.countCards("he")) {
						continue;
					}
					const result = await target
						.chooseCard([1, Infinity], "he", "allowChooseAll")
						.set("ai", card => {
							const { targetx, player } = get.event();
							const att = get.attitude(player, targetx);
							if (att <= 0) {
								return 0;
							}
							if (player == targetx) {
								return 8 - get.value(card);
							}
							/* if (!ui.selected.cards.length) {
								return 6 - get.value(card);
							}
							return 0; */
							return 8 - get.value(card);
						})
						.set("targetx", player)
						.set("prompt", `是否响应${get.translation(player)}的【结党】？`)
						.set("prompt2", `将任意张牌置于${get.translation(player)}的武将牌上`)
						.forResult();
					if (result?.bool && result?.cards?.length) {
						target.chat("我没意见");
						target.line(player);
						const next = player.addToExpansion(result.cards, target, "give");
						next.gaintag.add(event.name);
						await next;
						await target.draw(result.cards.length);
					} else {
						target.chat("但是我拒绝");
					}
				}
			},
			marktext: "党",
			intro: {
				markcount: "expansion",
				content: "expansion",
			},
			onremove(player, skill) {
				const cards = player.getExpansions(skill);
				if (cards.length) {
					player.loseToDiscardpile(cards);
				}
			},
			group: "xinxhjjiedang_lose",
			subSkill: {
				lose: {
					audio: "dcjiedang",
					trigger: { player: ["phaseUseBegin", "phaseJieshuBegin", "dying"] },
					filter(event, player) {
						return player.getExpansions("xinxhjjiedang").length > 0;
					},
					async cost(event, trigger, player) {
						const expansions = player.getExpansions("xinxhjjiedang");
						const list = expansions.map(card => get.type2(card)).unique();
						const dialog = ["结党：移去一种类别的所有“结党”牌并摸等量张牌"];
						for (let i = 0; i < list.length; i++) {
							const type = list[i];
							const cards = expansions.filter(card => get.type2(card) == type);
							if (cards.length) {
								dialog.addArray([`<span class="text center">${get.translation(type)}</span>`, cards]);
							}
						}
						/* const result =
							list.length > 1
								? await player
									.chooseControl(list)
									.set("ai", () => {
										let { player, controls, expansions } = get.event();
										return controls.sort((a, b) => {
											return expansions.filter(card => get.type2(card) === b).length - expansions.filter(card => get.type2(card) === a).length;
										})[0];
									})
									.set("dialog", dialog)
									.set("expansions", expansions)
									.forResult() : { control: list[0] }; */
						let choiceList = list.slice();
						choiceList.push("cancel2");
						const result = await player
							.chooseControl(choiceList)
							.set("ai", () => {
								let { controls, expansions } = get.event();
								let validControls = controls.filter(c => c !== "cancel2");
								if (!validControls.length) return "cancel2";
								if (trigger.name !== 'phaseUse') {
									return validControls.sort((a, b) => {
										return expansions.filter(card => get.type2(card) === b).length - expansions.filter(card => get.type2(card) === a).length;
									})[0];
								} else {
									return validControls.sort((a, b) => {
										return expansions.filter(card => get.type2(card) === a).length - expansions.filter(card => get.type2(card) === b).length;
									})[0];
								}
							})
							.set("dialog", dialog)
							.set("expansions", expansions)
							.forResult();
						const control = result?.control;
						if (!control || control === "cancel2") {
							event.result = { bool: false };
						} else {
							const loseCards = expansions.filter(card => get.type2(card) == control);
							event.result = {
								bool: true,
								cards: loseCards
							};
						}
					},
					async content(event, trigger, player) {
						/* const control = result?.control;
						if (control) {
							const lose = expansions.filter(card => get.type2(card) == control);
							if (!lose.length) {
								return;
							}
							await player.loseToDiscardpile(lose);
							await player.draw(lose.length);
						} */
						const lose = event.cards;
						if (!lose.length) {
							return;
						}
						await player.loseToDiscardpile(lose);
						await player.draw(lose.length);
					},
				},
			},
		},
		xinxhjjidi: {
			audio: 'dcjidi',
			trigger: {
				player: "damageBegin4",
			},
			forced: true,
			filter(event, player) {
				const { source } = event;
				if (!source) {
					return false;
				}
				return source.getHp() > player.getHp() || source.countCards("h") > player.countCards("h");
			},
			async content(event, trigger, player) {
				const { source } = trigger;
				if (source.getHp() > player.getHp()) {
					await source.loseHp();
				}
				if (source.countCards("h") > player.countCards("h")) {
					await source.randomDiscard(2);
				}
			},
		},
		//杜预
		xinxhjwuku: {
			audio: "ext:永夜之境/audio:4",
			logAudio: index => (typeof index === "number" ? `ext:永夜之境/audio/xinxhjwuku${index}.mp3` : 2),
			trigger: { global: "useCard" },
			forced: true,
			popup: false,
			preHidden: true,
			filter(event, player) {
				if (get.type(event.card) != "equip") {
					return false;
				}
				return true;
			},
			async content(event, trigger, player) {
				if (trigger.player.getAllHistory('useCard', evt => get.type(evt.card) === 'equip').indexOf(trigger) === 0) {
					await player.draw();
				}
				if (player.getStorage("xinxhjsanchen") === true) {
					player.logSkill("xinxhjwuku", null, null, null, [get.rand(1, 2)]);
				} else {
					player.logSkill("xinxhjwuku", null, null, null, [get.rand(3, 4)]);
				}
				player.addMark("xinxhjwuku", 1);
			},
			marktext: "库",
			intro: {
				content: "mark",
			},
			ai: {
				combo: "xinxhjmiewu",
				threaten: 3.6,
			},
		},
		xinxhjsanchen: {
			audio: "ext:永夜之境/audio:4",
			trigger: { global: "phaseJieshuBegin" },
			forced: true,
			juexingji: true,
			skillAnimation: true,
			animationColor: "gray",
			filter(event, player) {
				return player.countMark("xinxhjwuku") > 2;
			},
			async content(event, trigger, player) {
				player.awakenSkill(event.name);
				await player.gainMaxHp();
				await player.recover();
				player.addSkills("xinxhjmiewu");
			},
			ai: {
				combo: "xinxhjwuku",
			},
			derivation: "xinxhjmiewu",
		},
		xinxhjmiewu: {
			audio: "ext:永夜之境/audio:3",
			enable: ["chooseToUse", "chooseToRespond"],
			filter(event, player) {
				if (!player.countMark("xinxhjwuku") || !player.countCards("hse") || player.hasSkill("xinxhjmiewu_used")) {
					return false;
				}
				return get.inpileVCardList(info => {
					if (!["basic", "trick", "delay"].includes(info[0])) {
						return false;
					}
					return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
				}).length;
			},
			chooseButton: {
				dialog(event, player) {
					const list = get.inpileVCardList(info => {
						if (!["basic", "trick", "delay"].includes(info[0])) {
							return false;
						}
						return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
					});
					return ui.create.dialog("灭吴", [list, "vcard"]);
				},
				check(button) {
					if (_status.event.getParent().type != "phase") {
						return 1;
					}
					const player = get.player();
					if (["wugu", "zhulu_card", "yiyi", "lulitongxin", "lianjunshengyan", "diaohulishan"].includes(button.link[2])) {
						return 0;
					}
					return player.getUseValue({
						name: button.link[2],
						nature: button.link[3],
					});
				},
				backup(links, player) {
					return {
						filterCard: true,
						popname: true,
						check(card) {
							return 8 - get.value(card);
						},
						position: "hse",
						viewAs: { name: links[0][2], nature: links[0][3], isCard: true },
						log: false,
						async precontent(event, trigger, player) {
							player.addTempSkill("xinxhjmiewu_used");
							player.removeMark("xinxhjwuku", 1);
							player
								.when({ player: ["useCardAfter", "respondAfter"] })
								.filter(evt => evt.getParent() == event.getParent())
								.step(async (event, trigger, player) => {
									player.removeSkill(event.name);
									player.logSkill("xinxhjmiewu");
									let num = Math.max(1, Math.ceil(player.countMark("xinxhjwuku") / 2));
									await player.draw(num);
								});
						},
					};
				},
				prompt(links, player) {
					return "将一张牌当做" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "使用";
				},
			},
			hiddenCard(player, name) {
				if (!lib.inpile.includes(name)) {
					return false;
				}
				const type = get.type2(name);
				return ["basic", "trick"].includes(type) && player.countCards("hse") && player.countMark("xinxhjwuku") > 0 && !player.hasSkill("xinxhjmiewu_used");
			},
			ai: {
				combo: "xinxhjwuku",
				fireAttack: true,
				respondSha: true,
				respondShan: true,
				skillTagFilter(player) {
					if (!player.countMark("xinxhjwuku") || !player.countCards("hse") || player.hasSkill("xinxhjmiewu_used")) {
						return false;
					}
				},
				order: 7,
				result: {
					player(player) {
						if (_status.event.dying) {
							return get.attitude(player, _status.event.dying);
						}
						return 1;
					},
				},
			},
			subSkill: {
				backup: {},
				used: { charlotte: true },
			},
		},
		//羊徽瑜
		xinxhjhongyi: {
			audio: "ext:永夜之境/audio:4",
			logAudio: index => (typeof index === "number" ? `ext:永夜之境/audio/xinxhjhongyi${index}.mp3` : 2),
			trigger: {
				player: "phaseUseBegin",
			},
			filter(event, player) {
				return game.hasPlayer(current => current != player);
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt2(event.skill), (card, player, target) => {
						return target != player;
					})
					.set("ai", target => {
						const player = get.player(),
							hs = target.countCards("h");
						if (get.attitude(player, target) <= 0) {
							return hs * 2;
						}
						return hs;
					})
					.forResult();
			},
			async content(event, trigger, player) {
				game.playAudio("../extension/永夜之境/audio/", 'xinxhjhongyi' + [get.rand(1, 4)] + '.mp3');
				player.addTempSkill('xinxhjhongyi_effect', { player: "phaseBeginStart" });
				player.markAuto('xinxhjhongyi_effect', event.targets[0]);
			},
			subSkill: {
				effect: {
					trigger: { global: "damageBegin1" },
					charlotte: true,
					forced: true,
					popup: false,
					logTarget: "source",
					filter(event, player) {
						return player.getStorage("xinxhjhongyi_effect").includes(event.source) || event.source == player;
					},
					async content(event, trigger, player) {
						const result = await trigger.source.judge().forResult();
						if (result.color == "black") {
							player.logSkill("xinxhjhongyi", trigger.source, null, null, [get.rand(1, 2)]);
							const result = await player.chooseButton([
								`弘仪：选择一项`,
								[[
									['add', `令${get.translation(trigger.source)}对${get.translation(trigger.player)}造成的伤害+1`],
									['reduce', `令${get.translation(trigger.source)}对${get.translation(trigger.player)}造成的伤害-1`],
								], 'tdnodes'],
							]).set('ai', button => {
								let player = get.player();
								let att = get.attitude(player, trigger.player);
								if (button.link == "add" && att <= 0) {
									return 4;
								}
								if (button.link == "reduce" && att >= 0) {
									return 3;
								}
								return 0;
							}).forResult();
							if (!result.bool || !result.links?.length) return;
							if (result.links[0] == "add") {
								trigger.num++;
								game.log(player, '令', trigger.source, `造成的伤害+1`);
							} else {
								trigger.num--;
								game.log(player, '令', trigger.source, `造成的伤害-1`);
							}
						}
						else {
							player.logSkill("xinxhjhongyi", trigger.source, null, null, [get.rand(3, 4)]);
							const result = await player.chooseButton([
								`弘仪：选择一项`,
								[[
									['draw', `令${get.translation(trigger.player)}摸两张牌`],
									['dis', `令${get.translation(trigger.player)}弃置两张牌`],
								], 'tdnodes'],
							]).set('ai', button => {
								let player = get.player();
								let att = get.attitude(player, trigger.player);
								if (button.link == "dis" && att <= 0) {
									return 4;
								}
								if (button.link == "draw" && att >= 0) {
									return 3;
								}
								return 0;
							}).forResult();
							if (!result.bool || !result.links?.length) return;
							if (result.links[0] == "draw") {
								await trigger.player.draw(2);
							} else {
								//if (trigger.player.countDiscardableCards(trigger.player, "he") > 1) {
								await trigger.player.chooseToDiscard("he", 2, true);
								//}
							}
						}
					},
					onremove: true,
					intro: {
						mark(dialog, storage, player) {
							if (storage) dialog.addSmall([storage.map(key => key.name), "character"]);
						},
					},
				},
			},
		},
		xinxhjquanfeng: {
			audio: "ext:永夜之境/audio:2",
			logTarget: "player",
			skillAnimation: true,
			animationColor: "thunder",
			trigger: { global: "dying" },
			check: (event, player) => {
				if (
					event.player
						.getStockSkills()
						.filter(skill => {
							let info = get.info(skill);
							return info && !info.hiddenSkill && !info.zhuSkill && !info.charlotte;
						})
						.some(i => {
							let info = get.info(i);
							if (info && info.ai) {
								return info.ai.neg || info.ai.halfneg;
							}
						})
				) {
					return false;
				}
				return true;
			},
			prompt2(event, player) {
				if (event.player !== player) {
					return `获得${get.translation(event.player)}武将牌上的所有技能，然后加1点体力上限并回复1点体力`;
				} else {
					return "回复1点体力";
				}
			},
			filter(event, player) {
				const target = event.player;
				const storage = player.getStorage('xinxhjquanfeng') || [];
				if (target === player) {
					return !storage.includes(player);
				}
				else {
					const usedOnOther = storage.some(p => p !== player);
					if (usedOnOther) return false;
					return target.getStockSkills().some(skill => {
						const info = get.info(skill);
						return info && !info.hiddenSkill && !info.zhuSkill && !info.charlotte;
					});
				}
			},
			async content(event, trigger, player) {
				const skillName = 'xinxhjquanfeng';
				player.markAuto(skillName, [trigger.player]);
				if (player.getStorage(skillName).length >= 2) {
					player.awakenSkill(skillName);
				}
				if (trigger.player !== player) {
					const skills = trigger.player.getStockSkills().filter(function (skill) {
						const info = get.info(skill);
						return info && !info.hiddenSkill && !info.zhuSkill && !info.charlotte;
					});
					if (skills.length) {
						await player.addSkills(skills);
						game.broadcastAll(function (list) {
							game.expandSkills(list);
							for (const i of list) {
								const info = lib.skill[i];
								if (!info) {
									continue;
								}
								if (!info.audioname2) {
									info.audioname2 = {};
								}
								info.audioname2.yanghuiyu = "quanfeng";
							}
						}, skills);
					}
					await player.gainMaxHp();
					await player.recover();
				} else {
					await player.recover();
				}
			},
			ai: {
				save: true,
				skillTagFilter(player, tag, arg) {
					return player == arg;
				},
				order: 10,
				result: {
					player: 1,
				},
			},
		},
		xinxhjqianchong: {
			audio: 'xinfu_qianchong',
			init(player, skill) {
				const es = player.getCards("e");
				if (es.length) {
					if (es.every(card => get.color(card) == "red")) {
						player.addAdditionalSkill(skill, "mingzhe");
					} else if (es.every(card => get.color(card) == "black")) {
						player.addAdditionalSkill(skill, "weimu");
					} else {
						player.removeAdditionalSkill(skill);
					}
				} else {
					player.removeAdditionalSkill(skill);
				}
			},
			onremove(player, skill) {
				player.removeAdditionalSkill(skill);
			},
			trigger: { player: "phaseUseBegin" },
			filter(event, player) {
				if (["basic", "trick", "equip"].every(type => player.getStorage("xinxhjqianchong_effect").includes(type))) {
					return false;
				}
				const es = player.getCards("e");
				if (!es.length) {
					return true;
				}
				const col = get.color(es[0]);
				for (let i = 0; i < es.length; i++) {
					if (get.color(es[i]) != col) {
						return true;
					}
				}
				return false;
			},
			locked: true,
			async cost(event, trigger, player) {
				const list = ["basic", "trick", "equip", "cancel2"];
				list.removeArray(player.getStorage("xinxhjqianchong_effect"));
				const result = await player
					.chooseControl(list)
					.set("ai", () => {
						const player = get.player();
						const choices = get.event().controls.slice().remove("cancel2");
						return choices.includes("basic") ? "basic" : choices.includes("trick") ? "trick" : choices.randomGet();
					})
					.set("prompt", get.prompt(event.skill))
					.set("prompt2", "你可以选择一种类别的牌，然后你本回合内使用该类别的牌时没有次数和距离限制。")
					.forResult();
				event.result = {
					bool: result?.control != "cancel2",
					cost_data: result?.control,
				};
			},
			async content(event, trigger, player) {
				const { cost_data: type } = event;
				player.addTempSkill(event.name + "_effect");
				player.markAuto(event.name + "_effect", [type]);
				const str = get.translation(type) + "牌";
				game.log(player, "声明了", "#y" + str);
				player.popup(str, "thunder");
			},
			derivation: ["weimu", "mingzhe"],
			group: "xinxhjqianchong_change",
			subSkill: {
				effect: {
					charlotte: true,
					onremove: true,
					intro: { content: "本回合内使用$牌没有次数和距离限制" },
					mod: {
						cardUsable(card, player) {
							const type = get.type2(card);
							if (player.getStorage("xinxhjqianchong_effect").includes(type)) {
								return Infinity;
							}
						},
						targetInRange(card, player) {
							const type = get.type2(card);
							if (player.getStorage("xinxhjqianchong_effect").includes(type)) {
								return true;
							}
						},
					},
				},
				change: {
					trigger: {
						player: "loseAfter",
						global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
					},
					filter(event, player) {
						if (event.name == "equip" && event.player == player) {
							return true;
						}
						return event.getl?.(player)?.es?.length;
					},
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						const skill = "xinxhjqianchong";
						get.info(skill).init(player, skill);
					},
				},
			},
		},
		xinxhjshangjian: {
			audio: 'xinfu_shangjian',
			getNum(player) {
				let num = 0;
				player.getHistory("lose", evt => {
					/* const evt2 = evt.relatedEvent || evt.getParent();
					if (evt2.name == "useCard" && evt2.player == player && get.type(evt2.card, null, false) == "equip") {
						return;
					} */
					if (evt.cards2?.length) {
						num += evt.cards2.length;
					}
				});
				return num;
			},
			trigger: { global: "phaseJieshuBegin" },
			filter(event, player) {
				const num = get.info("xinxhjshangjian").getNum(player);
				return num > 0;
			},
			forced: true,
			async content(event, trigger, player) {
				const num = Math.min(5, get.info(event.name).getNum(player));
				if (num > 0) {
					await player.draw(num);
				}
			},
		},
		xinxhjqinzheng: {
			audio: 'qinzheng',
			trigger: { player: ["useCard", "respond"] },
			forced: true,
			filter(event, player) {
				var num = player.getAllHistory("useCard").length + player.getAllHistory("respond").length;
				return num % 3 == 0 || num % 5 == 0 || num % 8 == 0;
			},
			async content(event, trigger, player) {
				var num = player.getAllHistory("useCard").length + player.getAllHistory("respond").length;
				var cards = [];
				if (num % 3 == 0) {
					let card = get.cardPile(function (card) {
						return ["sha", "shan"].includes(card.name) || get.type(card) == "trick";
					});
					if (card) {
						cards.push(card);
					}
				}
				if (num % 5 == 0) {
					let card = get.cardPile(function (card) {
						return ["tao", "jiu", "zong", "xionghuangjiu"].includes(card.name) || get.type(card) == "equip";
					});
					if (card) {
						cards.push(card);
					}
				}
				if (num % 8 == 0) {
					let card = get.cardPile(function (card) {
						return ["juedou", "wuzhong", "zengbin", "sadouchengbing", "dongzhuxianji", "tongzhougongji"].includes(card.name);
					});
					if (card) {
						cards.push(card);
					}
				}
				if (cards.length) {
					await player.gain(cards, "gain2");
				}
			},
			group: "xinxhjqinzheng_count",
			intro: {
				content(num) {
					var str = "<li>总次数：";
					str += num;
					str += "<br><li>杀/闪/锦囊：";
					str += num % 3;
					str += "/3<br><li>桃/酒/装备：";
					str += num % 5;
					str += "/5<br><li>决斗/无中生有：";
					str += num % 8;
					str += "/8";
					return str;
				},
			},
		},
		xinxhjqinzheng_count: {
			trigger: { player: ["useCard1", "respond"] },
			silent: true,
			firstDo: true,
			noHidden: true,
			sourceSkill: "xinxhjqinzheng",
			async content(event, trigger, player) {
				player.storage.xinxhjqinzheng = player.getAllHistory("useCard").length + player.getAllHistory("respond").length;
				player.markSkill("xinxhjqinzheng");
			},
		},
		//周瑜
		xinxhjsbronghuo: {
			audio: 'dcsbronghuo',
			audioname: ["dc_sb_zhouyu_shadow"],
			trigger: { player: "useCard" },
			filter(event, player) {
				return (event.card.name == "sha" && game.hasNature(event.card, "fire")) || event.card.name == "huogong";
			},
			forced: true,
			async content(event, trigger, player) {
				trigger.baseDamage += game.countGroup();
			},
			ai: { threaten: 3.5 },
			group: ["xinxhjsbronghuo_target"],
			subSkill: {
				target: {
					audio: "xinxhjsbronghuo",
					forced: true,
					trigger: {
						global: "damageEnd",
					},
					filter(event, player) {
						return event.hasNature("fire");
					},
					async content(event, trigger, player) {
						player.addTempSkill("xinxhjsbronghuo_effect", { player: "dieAfter" });
					},
				},
				effect: {
					charlotte: true,
					mark: true,
					intro: {
						content: "下一次使用火【杀】或【火攻】额外指定1个目标",
					},
					forced: true,
					popup: false,
					trigger: {
						player: "useCard2",
					},
					filter(event, player) {
						return get.info("xinxhjsbronghuo").filter(event, player);
					},
					async content(event, trigger, player) {
						player.removeSkill(event.name);
						const { targets, card } = trigger;
						const targetsx = game.filterPlayer(
							target =>
								!targets.includes(target) &&
								lib.filter.targetEnabled2(card, player, target) &&
								lib.filter.targetInRange(card, player, target)
						);
						if (targets?.length) {
							const result = await player
								.chooseTarget(`融火：你可以为${get.translation(card)}增加1名目标`, (card, player, target) =>
									get.event().targets.includes(target)
								)
								.set("targets", targetsx)
								.set("card", card)
								.set("ai", target => get.effect(target, get.event().card, get.player(), get.player()))
								.forResult();
							if (result?.bool) {
								const { targets } = result;
								player.logSkill("xinxhjsbronghuo", targets);
								game.log(targets, "成为了", card, "的额外目标");
								trigger.targets.addArray(targets);
							}
						}
					},
				},
			},
		},
		xinxhjsbyingmou: {
			mark: true,
			marktext: "☯",
			zhuanhuanji(player, skill) {
				player.storage[skill] = !player.storage[skill];
				player.changeSkin({ characterName: "xinxhj_dc_sb_zhouyu" }, "dc_sb_zhouyu" + (player.storage[skill] ? "_shadow" : ""));
			},
			intro: {
				content(storage) {
					return (
						"每回合限一次，当你使用牌指定其他角色为目标后，你可以选择其中一名目标角色，" +
						(storage
							? "令一名手牌数为全场最大的角色对其使用手牌中所有的【杀】和伤害类锦囊牌（若其没有可使用的牌则将手牌数弃至与你相同）。"
							: "你将手牌数摸至全场最多，然后视为对其使用一张【火攻】。")
					);
				},
			},
			audio: 'dcsbyingmou',
			audioname: ["dc_sb_zhouyu_shadow"],
			trigger: {
				//player: "useCardAfter",
				player: "useCardToPlayer",
			},
			filter(event, player) {
				return event.targets?.some(target => target != player && target.isIn());
			},
			usable: 1,
			async cost(event, trigger, player) {
				const { targets } = trigger;
				const skillName = event.name.slice(0, -5);
				const storage = player.storage[skillName];
				let next;
				if (storage) {
					next = player
						.chooseCardTarget({
							prompt: get.prompt(skillName),
							prompt2:
								"选择一名目标角色，令一名手牌数为全场最大的角色对其使用手牌中所有的【杀】和伤害类锦囊牌（若其没有可使用的牌则将手牌数弃至与你相同）",
							filterTarget(card, player, target) {
								if (!ui.selected.targets.length) {
									return _status.event.targets.includes(target);
								}
								return target.isMaxHandcard();
							},
							selectTarget: [1, 2],
							complexSelect: true,
							complexTarget: true,
							multitarget: true,
							targetprompt: ["目标角色", "使用角色"],
							filterCard: () => false,
							selectCard: -1,
							ai2(target) {
								const player = get.player();
								const getNum = (player, target, source) => {
									return player
										.getCards("h", card => {
											if (get.name(card) != "sha" && (get.type(card) != "trick" || !get.tag(card, "damage"))) {
												return false;
											}
											return player.canUse(card, target, false);
										})
										.reduce((sum, card) => sum + get.effect(target, card, player, source), 0);
								};
								if (!ui.selected.targets.length) {
									const targets = game.filterPlayer(target => target.isMaxHandcard());
									targets.sort((a, b) => getNum(b, target, player) - getNum(a, target, player));
									return getNum(targets[0], target, player) + 1;
								}
								return getNum(target, ui.selected.targets[0], player) + 1;
							},
						})
						.set("targets", targets);
				} else {
					next = player
						.chooseTarget(
							get.prompt(skillName),
							"选择一名目标角色，将手牌数摸至全场最多，然后视为对其使用一张【火攻】",
							(card, player, target) => _status.event.targets.includes(target)
						)
						.set("ai", target => {
							const player = get.player();
							return (
								//Math.max(0, Math.min(5, target.countCards("h") - player.countCards("h"))) * 2 +
								get.effect(target, { name: "huogong" }, player, player)
							);
						})
						.set("targets", targets);
				}
				event.result = await next.forResult();
			},
			async content(event, trigger, player) {
				const { targets, name: skillName } = event;
				player.changeZhuanhuanji(skillName);
				const target = targets[0];
				let bool = false;
				if (!player.storage[skillName]) {
					player.line2(targets);
					let source = targets[1] ? targets[1] : targets[0],
						discard = true;
					while (true) {
						const cards = source.getCards("h", card => {
							if (get.name(card) != "sha" && (get.type(card) != "trick" || !get.tag(card, "damage"))) {
								return false;
							}
							return source.canUse(card, target, false);
						});
						if (cards.length) {
							if (discard) {
								discard = false;
							}
							const next = source.useCard(cards.randomGet(), target, false);
							await next;
							if (target.hasHistory("damage", evt => evt.card == next.card)) {
								bool = true;
							}
						} else {
							break;
						}
					}
					if (discard && player.countCards("h") < source.countCards("h")) {
						await source.chooseToDiscard(source.countCards("h") - player.countCards("h"), "h", true, "allowChooseAll");
					}
				} else {
					/* if (player.countCards("h") < target.countCards("h")) {
						await player.draw(Math.min(5, target.countCards("h") - player.countCards("h")));
					} */
					const starget = game.findPlayer(current => current.isMaxHandcard());
					if (starget?.isIn()) {
						await player.drawTo(starget.countCards("h"));
					}

					if (player.canUse({ name: "huogong" }, target, false)) {
						const next = player.useCard({ name: "huogong" }, target, false);
						await next;
						if (target.hasHistory("damage", evt => evt.card == next.card)) {
							bool = true;
						}
					}
				}
				if (!bool) {
					player.line(target, "fire");
					await target.damage("fire");
				}
			},
			group: "xinxhjsbyingmou_change",
			subSkill: {
				change: {
					audio: "dcsbyingmou",
					audioname: ["dc_sb_zhouyu_shadow"],
					trigger: {
						global: "phaseBefore",
						player: "enterGame",
					},
					filter(event, player) {
						return event.name != "phase" || game.phaseNumber == 0;
					},
					prompt2(event, player) {
						return "切换【英谋】为状态" + (player.storage.xinxhjsbyingmou ? "阳" : "阴");
					},
					check: () => Math.random() > 0.5,
					content() {
						player.changeZhuanhuanji("xinxhjsbyingmou");
					},
				},
			},
		},
		//乐进
		xinxhjxianjian: {
			audio: 'hefeixianjian',
			trigger: {
				player: "useCardToPlayered",
			},
			filter(event, player) {
				if (event.targets.includes(player)) { return false; }
				return ['basic', 'trick'].includes(get.type(event.card)) && event.targets?.length == 1;
			},
			async cost(event, trigger, player) {
				const target = trigger.target;
				let num = Math.max(1, target.countCards("ej"));
				const result = await player
					.chooseButton([
						get.prompt(event.skill, target),
						[
							[
								["draw", `摸${get.cnNumber(num)}张牌，然后其需弃置${get.cnNumber(num)}张牌`],
								["equip", `此牌结算结束后将对应实体牌置入其一个装备栏中，称为“陷坚”牌`],
							],
							"textbutton",
						],
					])
					.set("filterButton", button => {
						if (button.link == "draw") {
							return true;
						}
						const trigger = get.event().getTrigger();
						if (!trigger.cards?.length) {
							return false;
						}
						const testCard = get.autoViewAs({ name: 'xinxhjxianjian_equip' }, trigger.cards);
						for (let i = 1; i <= 5; i++) {
							testCard.subtypes = [`equip${i}`];
							if (trigger.target.canEquip(testCard, true)) {
								return true;
							}
						}
						/* for (let i = 1; i < 6; i++) {
							if (trigger.target.hasEmptySlot(i)) {
								return true;
							}
						} */
						return false;
					})
					.set("ai", button => {
						const trigger = get.event().getTrigger();
						if (get.attitude(get.player(), trigger.target) > 0) {
							return 0;
						}
						if (button.link == "draw") {
							return 2;
						}
						if (trigger.target.countCards("e", card => card.name == "xinxhjxianjian_equip")) {
							return 1;
						}
						return 3;
					})
					.forResult();
				if (result?.bool && result.links?.length) {
					event.result = {
						bool: true,
						targets: [target],
						cost_data: result.links[0],
					};
				}
			},
			async content(event, trigger, player) {
				const {
					targets: [target],
					cost_data: link,
				} = event;
				const card = trigger.getParent().card;
				card.storage ??= {};
				card.storage[event.name] ??= link;
				game.broadcastAll(
					(card, storage) => {
						card.storage = storage;
					},
					card,
					card.storage
				);
				if (link == "draw") {
					const num1 = Math.max(1, target.countCards("ej"));
					await player.draw(num1);
					const num = Math.min(target.countDiscardableCards("he"), Math.max(1, target.countCards("ej")));
					if (num > 0) {
						await target.chooseToDiscard(num, "he", true);
					}
				} else {
					player
						.when({
							global: "useCardAfter",
						})
						.filter(evt => evt == trigger.getParent("useCard", true, true))
						.step(async (event, trigger, player) => {
							const cards = trigger.cards.filterInD("od");
							if (!cards?.length) {
								return;
							}
							const list = [];
							/* for (let i = 1; i < 6; i++) {
								const slot = `equip${i}`;
								if (target.hasEmptySlot(slot)) {
									list.add(slot);
								}
							} */
							const testCard = get.autoViewAs({ name: 'xinxhjxianjian_equip' }, cards);
							for (let i = 1; i <= 5; i++) {
								const slot = `equip${i}`;
								testCard.subtypes = [slot];
								if (target.canEquip(testCard, true)) {
									list.add(slot);
								}
							}
							if (list.length === 0) return;
							const result = await player
								.chooseControl(list)
								.set("prompt", `陷坚：将${get.translation(cards)}置入${get.translation(target)}的一个装备栏中`)
								.set("ai", () => {
									return get.event().resultx;
								})
								.set("resultx", list.randomGet())
								.forResult();
							if (result.control) {
								const card = get.autoViewAs({ name: `xinxhjxianjian_equip` }, cards);
								card.subtypes = [result.control];
								card.storage ??= {};
								card.storage.xinxhjxianjian_source = player;
								target.$gain2(cards, false);
								await target.equip(card);
							}
						});
				}
			},
			init(player, skill) {
				/* if (!lib.card.xinxhjxianjian_equip) {
					lib.card.xinxhjxianjian_equip = {
						type: "equip",
						subtype: "equip1", 
						name: "xinxhjxianjian_equip",
						skills: [], 
						description: "由【陷坚】置入的装备。",
					};
					lib.translate.xinxhjxianjian_equip = "陷坚";
					lib.translate.xinxhjxianjian_equip_info = "由【陷坚】转化而来的装备。";
				} */
				if (!lib.card.xinxhjxianjian_equip) {
					lib.card.xinxhjxianjian_equip = {
						type: "equip",
						name: "xinxhjxianjian_equip",
						fullimage: true,
						blankCard: true,
						image: 'character:xinxhj_hefei_yuejin',
						description: "由【陷坚】转化而来的装备。",
						onEquip(card) {
							// 读取是谁发动技能造了这件装备
							const source = card.storage?.xinxhjxianjian_source;
							if (get.itemtype(source) === 'player') {
								game.broadcastAll((player, card, source) => {
									let cardx;
									// 找到这件装备对应的 UI 节点
									for (const node of player.node.equips.childNodes) {
										if (node.cardSymbol && node[node.cardSymbol] === card) {
											cardx = node;
											break;
										}
									}
									const vcards = card.cards ?? [];
									if (cardx?.node?.name2 && (vcards.length !== 1 || vcards[0].name !== cardx.name)) {
										// 动态修改装备栏右侧的小字，显示“陷坚·基本”或“陷坚·未知”
										const typeStr = vcards[0] ? get.translation(get.type2(vcards[0])) : '虚拟';
										cardx.node.name2.innerHTML = `陷坚·${source.isUnderControl(true) ? typeStr : '未知'}`;
									}
									// 把卡面的背景图，替换成发动技能的那个角色的立绘
									if (cardx && source.name) {
										cardx.setBackground(source.name, 'character');
									}
								}, player, card, source);
							}
						}
					};
					lib.translate.xinxhjxianjian_equip = "陷坚";
					lib.translate.xinxhjxianjian_equip_info = "由【陷坚】转化而来的装备。";
				}
				if (!_status[`_${skill}_nodeintro`]) {
					game.broadcastAll(skill => {
						const nodeintro = _status[`_${skill}_nodeintro`] = get.nodeintro;
						get.nodeintro = function (node, ...args) {
							const uiintro = nodeintro(node, ...args);
							if (node.classList.contains('card')) {
								let vcard = node.cardSymbol && node[node.cardSymbol];
								if (node.link?.name && lib.card[node.link.name]) {
									vcard = node.link.cardSymbol && node.link[node.link.cardSymbol];
								}
								const vcards = vcard?.cards ?? [];
								if (vcard && vcard.name === 'xinxhjxianjian_equip' && (vcards.length !== 1 || vcards[0].name !== node.name)) {
									const source = vcard.storage?.xinxhjxianjian_source;
									if (get.itemtype(source) === 'player') {
										if (source.isUnderControl(true)) {
											if (vcards.length) {
												if (!uiintro.innerHTML.includes('—— 对应实体牌 ——')) {
													uiintro.add('<div class="text center">—— 对应实体牌 ——</div>');
													uiintro.addSmall(vcards);
												}
											} else {
												uiintro.add('<div class="text center">—— 此为虚拟牌 ——</div>');
											}
										}
									}
								}
							}
							return uiintro;
						};
					}, skill);
				}
			},
		},
		xinxhjzherui: {
			audio: 'hefeizherui',
			logAudio: index => (typeof index === "number" ? "hefeizherui" + index + ".mp3" : "hefeizherui" + get.rand(1, 2) + ".mp3"),
			trigger: {
				global: "useCardToPlayered",
			},
			forced: true,
			locked: false,
			filter(event, player) {
				if (event.card.name != "sha") {
					return false;
				}
				return event.player.countCards("e", card => card.name == "xinxhjxianjian_equip");
			},
			logTarget: "player",
			async content(event, trigger, player) {
				const target = event.targets[0];
				const result = await target
					.chooseButton(
						[
							`${get.translation(player)}对你发动了【陷坚】，选择一项：`,
							[
								[
									["draw", `其摸一张牌，然后你需弃置${get.cnNumber(Math.max(1, target.countCards("ej")))}张牌`],
									["equip", `此杀结算结束后其将对应实体牌置入你一个空置装备栏中，称为“陷坚”牌`],
								],
								"textbutton",
							],
						],
						true
					)
					.set("filterButton", button => {
						if (button.link == "draw") {
							return true;
						}
						const trigger = get.event().getTrigger();
						if (!trigger.cards?.length) {
							return false;
						}
						for (let i = 1; i < 6; i++) {
							if (trigger.player.hasEmptySlot(i)) {
								return true;
							}
						}
						return false;
					})
					.set("ai", button => {
						if (button.link == "draw") {
							return 2;
						}
						return 1.3 + Math.random();
					})
					.forResult();
				if (!result?.bool || !result.links?.length) {
					return;
				}
				const skill = "xinxhjxianjian";
				player.logSkill(skill, target);
				const next = game.createEvent(skill);
				next.player = player;
				next._trigger = trigger;
				next.targets = [target];
				next.cost_data = result.links[0];
				next.triggername = event.triggername;
				next.setContent(get.info(skill).content);
				await next;
			},
			group: "xinxhjzherui_damage",
			subSkill: {
				damage: {
					trigger: {
						global: ["loseAfter", "loseAsyncAfter", "equipAfter", "addJudgeAfter", "addToExpansionAfter", "gainAfter"],
					},
					getIndex(event, player) {
						let list = [];
						game.countPlayer(current => {
							const evt = event.getl(current);
							evt.es.forEach(card => {
								const VEquip = evt.vcard_map.get(card);
								if (VEquip?.name === "xinxhjxianjian_equip") {
									list.add([current, VEquip]);
								}
							});
							return false;
						});
						return list;
					},
					filter(event, player, name, list) {
						const [target, card] = list;
						if (!card || card.name != "xinxhjxianjian_equip") {
							return false;
						}
						return true;
					},
					forced: true,
					locked: false,
					popup: false,
					logTarget(_1, _2, _3, list) {
						return list[0];
					},
					async content(event, trigger, player) {
						const target = event.indexedData[0];
						player.logSkill("xinxhjzherui", [target], null, null, [get.rand(3, 4)]);
						await target.damage(player);
						await player.draw();
					},
				},
			},
			ai: {
				combo: "xinxhjxianjian",
			},
		},
		xinxhjheyuyuejin: {
			audio: 2,
			trigger: {
				source: "damageSource",
				global: ["loseAfter", "loseAsyncAfter", "equipAfter", "addJudgeAfter", "addToExpansionAfter", "gainAfter"],
			},
			filter(event, player) {
				const name = event.name == "damage" ? "hefei_zhangliao" : "hefei_lidian";
				if (!get.info("friendgongli").isFriendOf(player, name)) {
					return false;
				}
				if (event.name == "damage") {
					return event.card?.storage?.xinxhjxianjian;
				}
				const evts = game.getGlobalHistory("everything", evt => {
					if (!["lose", "gain", "loseAsync", "equip", "addJudge", "addToExpansion"].includes(evt.name)) {
						return false;
					}
					return true;
				});
				for (const evt of evts) {
					for (const current of game.filterPlayer(() => true)) {
						const evtx = evt.getl(current);
						if (evtx?.vcard_map?.size && Array.from(evtx.vcard_map.values()).some(card => card.name == "xinxhjxianjian_equip")) {
							return evt == event;
						}
					}
				}
				return false;
			},
			async cost(event, trigger, player) {
				if (trigger.name !== "damage") {
					event.result = {
						bool: true,
					};
					return;
				}
				const link = trigger.card?.storage?.xinxhjxianjian,
					target = trigger.player;
				const prompt =
					link !== "draw"
						? `你摸一张牌，其弃置${get.cnNumber(Math.max(1, target.countCards("ej")))}张牌`
						: `此杀结算后将对应实体牌置入其一个空置装备栏`;
				event.result = await player
					.chooseBool(get.prompt(event.skill, target), prompt)
					.set("choice", get.attitude(player, target) <= 0)
					.forResult();
				event.result.targets = [target];
			},
			async content(event, trigger, player) {
				if (trigger.name != "damage") {
					await player.draw();
					return;
				}
				const link = trigger.card?.storage?.xinxhjxianjian == "draw" ? "equip" : "draw";
				const next = game.createEvent("xinxhjxianjian_effect", false);
				next.player = player;
				next._trigger = trigger;
				next.targets = [trigger.player];
				next.cost_data = link;
				next.triggername = event.triggername;
				next.setContent(get.info("xinxhjxianjian").content);
				await next;
			},
			ai: {
				combo: "xinxhjxianjian",
			},
		},
		//李典
		xinxhjduanjin: {
			audio: 'hefeiduanjin',
			trigger: {
				player: "useCardAfter",
			},
			filter(event, player) {
				if (get.type(event.card) != "basic") {
					return false;
				}
				return game.hasPlayer(current => {
					if (current == player || !current.hasHistory("useCard")) {
						return false;
					}
					return current.countGainableCards(player, "he") > 0;
				});
			},
			async cost(event, trigger, player) {
				const targets = game.filterPlayer(current => {
					if (current == player || !current.hasHistory("useCard")) {
						return false;
					}
					return current.countGainableCards(player, "he") > 0;
				});
				if (!targets.length) {
					return;
				}
				event.result = await player
					.chooseTarget(get.prompt2(event.skill), (card, player, target) => {
						return get.event().targetx.includes(target);
					})
					.set("targetx", targets)
					.set("ai", target => {
						const player = get.player();
						return get.effect(target, { name: "guohe_copy2" }, player, player);
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				await player.gainPlayerCard(target, "he", true);
			},
		},
		xinxhjgaigong: {
			audio: 'hefeigaigong',
			/* trigger: {
				source: "damageSource",
				player: "damageEnd",
			},
			filter(event, player) {
				if (event.player == event.source) {
					return false;
				}
				return [event.player, event.source].some(current => {
					if (!current?.isIn()) {
						return false;
					}
					return current.countCards("h") >= 1;
				});
			},
			//usable: 1,
			async cost(event, trigger, player) {
				const targets = [trigger.player, trigger.source].filter(current => {
					if (!current?.isIn()) {
						return false;
					}
					return current.countCards("h") >= 1;
				});
				if (!targets?.length) {
					return;
				}
				event.result = await player
					.chooseTarget(get.prompt2(event.skill), (card, player, target) => {
						return get.event().targetx.includes(target);
					})
					.set("targetx", targets)
					.set("ai", target => {
						const player = get.player();
						const att = -get.attitude(player, target);
						let score = Math.max(0.1, att);
						const ths = target.countCards('h');
						const phs = player.countCards('h');
						if (ths >= phs) {
							score += 10;
						} else {
							score += ths;
						}
						return score;
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				const result = await player.choosePlayerCard(target, [1, 3], true, "h", "展示至多三张手牌并与牌堆底的牌交换")
					.set("ai", button => {
						return 10;
					})
					.forResult();
				if (!result?.bool || !result.links?.length) {
					return;
				}
				const cards = result.links;
				await player.showCards(cards, `${get.translation(player)}发动了【概公】`);
				const cards2 = get.bottomCards(3, true);
				const result2 = await player
					.chooseToMove(`概公：交换${player == target ? "你" : get.translation(target)}的手牌与牌堆底的牌`, true)
					.set("list", [
						[`${player == target ? "你" : get.translation(target)}的手牌`, cards],
						["牌堆底", cards2],
					])
					.set("filterMove", function (from, to, moved) {
						if (typeof to == "number") {
							return false;
						}
						return true;
					})
					.set("att", get.attitude(player, target))
					.set("processAI", function (list) {
						const cards = list[0][1].slice(0).sort(function (a, b) {
							return get.value(b) - get.value(a);
						});
						if (get.event().att <= 0) {
							cards.reverse();
						}
						return [cards, cards.splice(3)];
					})
					.forResult();
				if (!result2?.bool || !result2.moved?.length) {
					return;
				}
				const puts = cards.removeArray(result2.moved[0]),
					gains = cards2.removeArray(result2.moved[1]);
				if (puts.length && gains.length) {
					target.$throw(puts.length, 1000);
					await target.lose(puts, ui.special);
					await target.gain(gains, "draw");
					const bottoms = result2.moved[1].slice();
					if (bottoms.length) {
						await game.cardsGotoOrdering(bottoms);
						await game.cardsGotoPile(bottoms);
						game.updateRoundNumber();
					}
				}
				const allCards = [puts, gains].flat(),
					suits = allCards.map(card => get.suit(card)).toUniqued();
				if (suits.length < 3 || allCards.every(card => !player.hasUseTarget(card))) {
					return;
				}
				const result3 = await player
					.chooseButton([
						"概公：是否使用一张牌？",
						[
							allCards.map(card => [
								card,
								(() => {
									return result2.moved[0].includes(card) ? "手牌" : "牌堆底";
								})(),
							]),
							(item, type, position, noclick, node) => {
								node = ui.create.buttonPresets.card(item[0], type, position, noclick);
								game.createButtonCardsetion(item[1], node);
								return node;
							},
						],
					])
					.set("filterButton", button => {
						return get.player().hasUseTarget(button.link);
					})
					.set("ai", button => {
						return get.player().getUseValue(button.link);
					})
					.forResult();
				if (!result3?.bool || !result3?.links?.length) {
					return;
				}
				const card = result3.links[0];
				if (player.hasUseTarget(card)) {
					await player.chooseUseTarget(card, true, false);
				}
			}, */
			trigger: {
				source: "damageSource",
				player: "damageEnd",
			},
			filter(event, player) {
				if (event.player == event.source) {
					return false;
				}
				if (event.getParent(4).name === 'xinxhjgaigong') return false;
				return [event.player, event.source].some(current => {
					if (!current?.isIn()) {
						return false;
					}
					return current.hasCards("h");
				});
			},
			async cost(event, trigger, player) {
				const targets = [trigger.player, trigger.source].filter(current => {
					if (!current?.isIn()) {
						return false;
					}
					return current.hasCards("h");
				});
				const target = player == trigger.player ? trigger.source : trigger.player;
				event.result = await player
					.chooseTarget(get.prompt2(event.skill), (card, player, target) => {
						return get.event().targetx.includes(target);
					})
					.set("targetx", targets)
					.set("ai", target => {
						const { player, bottomCards } = get.event();
						const cards = bottomCards.filter(card => card.isKnownBy(player));
						const suits = cards.map(card => get.suit(card)).toUniqued();
						const att = get.attitude(player, target);
						const hs = player.getCards("h");
						const ts = target.getCards("h");
						if (att < 0) {
							if (cards.length) {
								if (suits.length > 1) {
									return 10;
								}
							}
							if (player.hasSkillTag("viewHandcard", null, target, true)) {
								return 1.2 * Math.min(2, ts);
							}
							if (target.hasCards("h", card => get.is.shownCard(card))) {
								return 1.1 * Math.min(2, ts);
							}
							if (hs.length <= ts && get.value(hs) <= 7) {
								return 10;
							}
							return Math.max(0.1, 3 - ts);
						} else {
							if (cards.length) {
								if (get.value(cards) >= 7) {
									return 11;
								}
								if (suits.length > 1) {
									return 9;
								}
							}
							return Math.min(2, ts);
						}
					})
					.set("bottomCards", Array.from(ui.cardPile.childNodes).slice(-2))
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0];
				if (!target.hasCards("h")) {
					return;
				}
				let result = await player
					.choosePlayerCard(target, [1, 3], true, "h", `展示${get.translation(target)}的至多三张手牌并令其与牌堆底的等量牌交换`)
					.set("ai", button => {
						const { player, target } = get.event();
						const card = button.link;
						const att = get.attitude(player, target);
						if (player == target) {
							if (!ui.selected.buttons.length) {
								if (player.hasCards("h", cardx => get.suit(card) !== get.suit(cardx))) {
									if (card.name == "sha") {
										return 10;
									}
									return 7 - get.value(card);
								}
								return 6 - get.value(card);
							} else {
								const card1 = ui.selected.buttons[0].link;
								if (get.suit(card) !== get.suit(card1) && [card1, card].some(cardx => player.hasValueTarget(cardx, null, false))) {
									return 10;
								}
								return -get.value(card);
							}
						} else {
							if (player.hasSkillTag("viewHandcard", null, target, true)) {
								if (!ui.selected.buttons.length) {
									if (target.hasCards("h", cardx => get.suit(card) !== get.suit(cardx))) {
										return att > 0 ? 6.5 - get.value(card) : get.value(card);
									}
									if (get.is.shownCard(card) && player.hasValueTarget(link, null, false)) {
										return 10;
									}
									return att > 0 ? 6 - get.value(card) : get.value(card);
								} else {
									const card1 = ui.selected.buttons[0].link;
									if (get.suit(card) !== get.suit(card1) && [card1, card].some(cardx => player.hasValueTarget(cardx, null, false))) {
										return 10;
									}
									return att > 0 ? 6 - get.value(card) : get.value(card);
								}
							}
						}
					})
					.forResult();
				if (!result?.bool || !result.links?.length) {
					return;
				}
				const puts = result.links;
				await player.showCards(puts, `${get.translation(player)}发动了【慨公】`);
				const gains = get.bottomCards(puts.length, true);
				if (puts.length && gains.length) {
					target.$throw(puts.length, 1000);
					await target.lose(puts, ui.cardPile);
					await target.gain(gains, "draw");
				}
				game.addCardKnower(puts, player);
				const allCards = [puts, gains].flat(),
					suits = allCards.map(card => get.suit(card)).toUniqued();
				if (suits.length < 3) {
					return;
				}
				result = await player
					.chooseButton([
						"慨公：你可以使用其中一张牌",
						[
							allCards.map(card => [
								card,
								(() => {
									return gains.includes(card) ? "手牌" : "牌堆底";
								})(),
							]),
							(item, type, position, noclick, node) => {
								node = ui.create.buttonPresets.card(item[0], type, position, noclick);
								game.createButtonCardsetion(item[1], node);
								return node;
							},
						],
					])
					.set("filterButton", button => {
						return get.player().hasUseTarget(button.link);
					})
					.set("ai", button => {
						const card = button.link;
						let eff = get.player().getUseValue(button.link);
						if (get.owner(card)) {
							const att = get.sgnAttitude(player, get.owner(card));
							eff += -1.5 * att;
						}
						return eff;
					})
					.forResult();
				if (!result?.bool || !result?.links?.length) {
					return;
				}
				const card = result.links[0];
				if (player.hasUseTarget(card)) {
					if (puts.includes(card)) {
						game.clearCardKnowers(card);
					}
					await player.chooseUseTarget(card, true, false);
				}
			},
		},
		xinxhjhexinxhjyulidian: {
			audio: 2,
			trigger: {
				player: "useCard",
				global: "discardAfter",
			},
			filter(event, player) {
				const name = event.name == "useCard" ? "hefei_zhangliao" : "hefei_yuejin";
				if (!get.info("friendgongli").isFriendOf(player, name)) {
					return false;
				}
				const evt = event.getParent(2);
				if (event.name == "useCard") {
					return evt?.name == "xinxhjgaigong";
				}
				return evt?.name == "xinxhjduanjin" && evt.player == player && event.cards?.someInD("od");
			},
			forced: true,
			async content(event, trigger, player) {
				if (trigger.name == "useCard") {
					trigger.directHit.addArray(game.players);
					return;
				}
				const cards = trigger.cards?.filterInD("od");
				if (cards?.length) {
					await player.gain(cards, "gain2");
				}
			},
			ai: {
				combo: ["xinxhjduanjin", "xinxhjgaigong"],
			},
		},
		//吴普
		xinxhjduanti: {
			audio: 'dcduanti',
			trigger: {
				player: ["useCardAfter", "respondAfter"],
			},
			forced: true,
			filter(event, player) {
				return event._copxinxhjduanti;
			},
			onremove: ["xinxhjduanti", "xinxhjduanti_counter"],
			group: "xinxhjduanti_counter",
			async content(event, trigger, player) {
				await player.gainMaxHp();
				await player.recover();
				player.addMark("xinxhjduanti", 1, false);
			},
			subSkill: {
				counter: {
					trigger: {
						player: ["useCard1", "respond"],
					},
					forced: true,
					charlotte: true,
					popup: false,
					firstDo: true,
					async content(event, trigger, player) {
						if (!player.countMark("xinxhjduanti_counter")) {
							const num = game.getAllGlobalHistory("everything", evt => {
								return evt.player === player && ["useCard", "respond"].includes(evt.name) && evt !== trigger;
							}).length;
							if (num) {
								player.addMark("xinxhjduanti_counter", num, false);
							}
						}
						player.addMark("xinxhjduanti_counter", 1, false);
						if (player.countMark("xinxhjduanti_counter") % 5 === 0) {
							trigger._copxinxhjduanti = true;
						}
						player.markSkill("xinxhjduanti");
					},
				},
			},
			/* intro: {
				markcount(storage, player) {
					return player.countMark("xinxhjduanti_counter");
				},
				content(storage, player) {
					return `<li>已使用过${get.cnNumber(player.countMark("xinxhjduanti_counter"))}张牌<br><li>已以此法增加${player.countMark("xinxhjduanti")}点体力上限`;
				},
			}, */
		},
		xinxhjshicao: {
			audio: 'dcshicao',
			enable: "phaseUse",
			onremove: ["xinxhjshicao_aiRecord"],
			chooseButton: {
				dialog(event, player) {
					return ui.create.dialog(
						"###识草###选择一种类型与要摸牌的来源",
						[["caoying_basic", "caoying_trick", "caoying_equip"], "vcard"],
						[["牌堆顶", "牌堆底"], "tdnodes"]
					);
				},
				check(button) {
					const player = get.player();
					const bottom = player.storage.xinxhjshicao_bottom,
						aiStorage = player.getStorage("xinxhjshicao_aiRecord");
					if (
						bottom &&
						aiStorage.length > 0 &&
						ui.cardPile.lastChild &&
						get.name(ui.cardPile.lastChild, false) === get.name(aiStorage.lastItem, false)
					) {
						if (button.link === "牌堆底" || button.link[2].slice(8) === get.type2(aiStorage.lastItem, false)) {
							return 20;
						}
					}
					if (button.link === "牌堆顶" || button.link[2].slice(8) === "basic") {
						return 10;
					}
					return 5 + Math.random();
				},
				filter(button, player) {
					if (!ui.selected.buttons.length) {
						return true;
					}
					return ui.selected.buttons[0].parentNode != button.parentNode;
				},
				select: 2,
				backup(links, player) {
					if (links[0].includes("牌堆")) {
						links.reverse();
					}
					return {
						audio: "xinxhjshicao",
						type: links[0][2].slice(8),
						pos: links[1],
						filterCard: () => false,
						selectCard: -1,
						async content(event, trigger, player) {
							let { type, pos } = lib.skill.xinxhjshicao_backup;
							game.log(player, "声明了", `#y${get.translation(type)}牌`);
							const next = player.draw();
							const bottom = pos === "牌堆底";
							if (bottom) {
								next.set("bottom", true);
								if (player.getStorage("xinxhjshicao_aiRecord").length > 0) {
									player.storage.xinxhjshicao_aiRecord.pop();
								}
							}
							const drawnCards = (await next.forResult()).cards;
							if (drawnCards) {
								let card = drawnCards[0];
								if (player.hasUseTarget(card)) {
									await player.chooseUseTarget(card, true, false);
								}
							}
							if (get.type2(drawnCards[0], player) === type) {
								return;
							}
							let cards;
							if (!bottom) {
								cards = get.bottomCards(2);
								cards.reverse();
							} else {
								cards = get.cards(2);
							}
							await game.cardsGotoOrdering(cards);
							await player.viewCards(`${bottom ? "牌堆顶" : "牌堆底"}的两张牌(靠左的在牌堆更靠上)`, cards);
							player.storage.xinxhjshicao_record = cards.slice();
							player.storage.xinxhjshicao_aiRecord = cards.slice();
							player.storage.xinxhjshicao_bottom = !bottom;
							const skill = "xinxhjshicao";
							player.localMarkSkill(skill, player, event);
							if (bottom) {
								cards.reverse();
							}
							await game.cardsGotoPile(cards, bottom ? "insert" : null);
							player.tempBanSkill(skill);
						},
						ai: {
							result: { player: 1 },
						},
					};
				},
				prompt(links, player) {
					return `点击“确定”，从${links[1]}摸一张牌`;
				},
			},
			marktext: '🌿',
			intro: {
				mark(dialog, content, player) {
					var cards = player.getStorage("xinxhjshicao_record");
					if (cards && cards.length) {
						if (player.isUnderControl(true)) {
							dialog.addText(`上一次观看的${player.storage.xinxhjshicao_bottom ? "牌堆底" : "牌堆顶"}的牌：`);
							dialog.addAuto(cards);
							dialog.addText("（牌堆顶——牌堆底）");
						} else {
							return "不给看";
						}
					}
				},
			},
			subSkill: {
				backup: {},
			},
			ai: {
				order: 8,
				result: {
					player: 1,
				},
			},
		},
		//关宁
		xinxhjxiuwen: {
			audio: "ext:永夜之境/audio:2",
			trigger: { player: "useCard" },
			filter(event, player) {
				return !player.getStorage("xinxhjxiuwen").includes(event.card.name);
			},
			frequent: true,
			async content(event, trigger, player) {
				player.draw();
				player.markAuto("xinxhjxiuwen", [trigger.card.name]);
				/* player.when({ global: "roundStart" }).step(async (event, trigger, player) => {
					player.unmarkSkill("xinxhjxiuwen");
					delete player.storage.xinxhjxiuwen;
				}); */
			},
			marktext: "🗄️",
			intro: {
				markcount(storage, player) {
					return (storage || []).length;
				},
				mark(dialog, storage, player) {
					dialog.css({ width: "50%" });
					if (get.is.phoneLayout()) {
						dialog.classList.add("fullheight");
					}
					dialog.addText('<div class="text center" style="font-size:18px; font-weight:bold; padding:5px; margin-top:15px; border-bottom:1px solid rgba(128,128,128,0.3)">🎴已用牌名</div>');
					const allCards = lib.inpile.filter(name => {
						return name;
					});
					const recorded = storage || [];
					if (allCards.length) {
						dialog.addSmall([allCards, 'vcard']);
						dialog.buttons.forEach(btn => {
							let cardName = '';
							if (typeof btn.link === 'string') {
								cardName = btn.link;
							} else if (btn.link && btn.link.name) {
								cardName = btn.link.name;
							} else if (Array.isArray(btn.link)) {
								cardName = btn.link[2];
							}
							if (recorded.includes(cardName)) {
								btn.style.opacity = '1';
								btn.style.filter = 'none';
								btn.style.boxShadow = '0 0 8px rgba(255, 215, 0, 0.8)';
							} else {
								btn.style.opacity = '0.5';
								//btn.style.filter = 'grayscale(100%) brightness(0.6)'; //全黑白滤镜、
								btn.style.boxShadow = 'none';
							}
						});
					}
					else {
						dialog.addText('<div class="text center" style="opacity:0.6">暂无卡牌</div>');
					}
				},
			}
		},
		xinxhjlongsong: {
			audio: "ext:永夜之境/audio:2",
			trigger: { player: "phaseUseBegin" },
			filter(event, player) {
				return game.hasPlayer(target => {
					return target.hasCard(card => {
						if (get.position(card) == "h") {
							return true;
						}
						if (get.color(card) != "red") {
							return false;
						}
						if (player == target) {
							return true;
						}
						return lib.filter.canBeGained(card, player, target);
					}, "he");
				});
			},
			getSkills(skills, len) {
				let player = get.player();
				skills = skills.filter(skill => {
					let str = get.skillInfoTranslation(skill, get.event().player);
					if (str.indexOf("当你于出牌阶段外") != -1) {
						return false;
					}
					if (str.indexOf("当你于出牌阶段") != -1) {
						return true;
					}
					if (player.hasSkill(skill, null, null, false)) {
						return false;
					}
					let ss = game.expandSkills([skill]);
					if (
						ss.some(skillx => {
							let info = get.info(skillx);
							if (!info || !info.enable) {
								return false;
							}
							if (
								info.enable != "phaseUse" &&
								info.enable != "chooseToUse" &&
								(!Array.isArray(info.enable) || (!info.enable.includes("phaseUse") && !info.enable.includes("chooseToUse")))
							) {
								return false;
							}
							if (info.juexingji || info.hiddenSkill || info.charlotte || info.limited || info.dutySkill) {
								return false;
							}
							if (info.ai && info.ai.notemp) {
								return false;
							}
							return true;
						})
					) {
						return true;
					}
					return false;
				});
				if (len && !skills.length) {
					if (!_status.characterlist) {
						game.initCharacterList();
					}
					let allList = _status.characterlist.slice(0);
					allList.randomSort();
					for (const name of allList) {
						const curSkills = lib.character[name][3];
						const filteredSkills = lib.skill.xinxhjlongsong.getSkills(curSkills);
						if (filteredSkills.length > 0) {
							return filteredSkills.randomGets(1);
						}
					}
				}
				return skills;
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseCardTarget({
						prompt: get.prompt2(event.skill),
						filterTarget(card, player, target) {
							if (target === player) {
								return false;
							}
							const skills = lib.skill.xinxhjlongsong.getSkills(target.getSkills(null, false)).map(skill => get.translation(skill));
							if (skills.length) {
								target.prompt(skills.join("<br>"));
							}
							return (
								ui.selected.cards.length ||
								target.hasCard(card => {
									return get.color(card) == "red" && lib.filter.canBeGained(card, player, target);
								}, "he")
							);
						},
						filterCard: { color: "red" },
						selectCard: [0, 1],
						multitarget: true,
						ai1(card) {
							const ai2 = get.event().ai2;
							if (
								game.hasPlayer(current => {
									return ai2(current) > 0;
								})
							) {
								return -1 - get.value(card);
							}
							return 6 - get.value(card);
						},
						ai2(target) {
							const player = get.event().player,
								att = get.attitude(player, target);
							if (att > 0 && !target.getGainableCards(player, "he").some(card => get.color(card) == "red")) {
								return 0;
							}
							return (
								lib.skill.xinxhjlongsong.getSkills(target.getSkills(null, false)).length +
								(att > 0 ? 0 : Math.max(0, get.effect(target, { name: "shunshou_copy2" }, player, player)))
							);
						},
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const target = event.targets[0],
					cards = event.cards,
					gainableCards = target.getGainableCards(player, "he").filter(card => get.color(card) == "red");
				if (cards) {
					await player.give(cards, target);
				} else {
					if (gainableCards.length) {
						let dialog = ["龙诵：获得" + get.translation(target) + "的一张红色牌"];
						let cards1 = gainableCards.filter(i => get.position(i) == "h"),
							cards2 = gainableCards.filter(i => get.position(i) == "e");
						if (cards1.length) {
							dialog.push('<div class="text center">手牌区</div>');
							if (player.hasSkillTag("viewHandcard", null, target, true)) {
								dialog.push(cards1);
							} else {
								dialog.push([cards1.randomSort(), "blank"]);
							}
						}
						if (cards2.length) {
							dialog.push('<div class="text center">装备区</div>');
							dialog.push(cards2);
						}
						const { bool, links } = await player
							.chooseButton(dialog, true)
							.set("ai", button => {
								const player = get.event().player,
									target = get.event().getParent().targets[0];
								return get.value(button.link, player) * get.value(button.link, target) * (1 + Math.random());
							})
							.forResult();
						if (!bool) {
							return;
						}
						await player.gain(links, target, "giveAuto", "bySelf");
					} else {
						player.popup("杯具");
						player.chat("无牌可得？！");
						game.log("但是", target, "没有红色牌可被" + get.translation(player) + "获得！");
					}
				}
				let skills = lib.skill.xinxhjlongsong.getSkills(target.getSkills(null, false), true);
				if (!event.isMine() && !event.isOnline()) {
					await game.delayx();
				}
				if (!skills.length) {
					return;
				}
				let skill;
				if (skills.length == 1) {
					skill = skills[0];
				} else {
					skill = (
						await player
							.chooseControl(skills)
							.set(
								"choiceList",
								skills.map(i => {
									return (
										'<div class="skill">' +
										(lib.translate[i + "_ab"] || lib.translate[i]) +
										"</div><div>" +
										get.skillInfoTranslation(i, player, false) +
										"</div>"
									);
								})
							)
							.set("displayIndex", false)
							.set("prompt", "龙诵：请选择你要获得的技能")
							.set("ai", () => {
								var list = _status.event.controls.slice();
								return list.sort((a, b) => {
									return get.skillRank(b, "in") - get.skillRank(a, "in");
								})[0];
							})
							.forResult()
					).control;
				}
				//player.addTempSkill("dcxinxhjlongsong_remove", ["phaseUseAfter", "phaseAfter"]);
				//player.markAuto("dcxinxhjlongsong_remove", [skill]);
				await player.addSkills(skill, ["phaseUseAfter", "phaseAfter"]);
			},
		},
		//谋吴懿
		xinxhjsbshibian: {
			audio: 'dcsbshibian',
			trigger: {
				global: "roundStart",
			},
			filter(event, player) {
				return game.hasPlayer(current => current != player);
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt2(event.skill), lib.filter.notMe)
					.set("ai", target => {
						const player = get.player();
						const targets = game.filterPlayer(current => {
							if (player.inRange(current) || get.attitude(player, current) > 0) {
								return false;
							}
							return target.inRange(current);
						});
						return targets.length + 1;
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const skill = `${event.name}_effect`;
				player.addTempSkill(skill, { global: "roundStart" });
				player.markAuto(skill, event.targets);
				player.addTip(
					skill,
					`识变 ${player
						.getStorage(skill)
						.map(i => get.translation(i))
						.join(" ")}`
				);
			},
			subSkill: {
				effect: {
					charlotte: true,
					onremove(player, skill) {
						player.removeTip(skill);
						player.setStorage(skill, null, true);
					},
					intro: {
						content: "本轮在$攻击范围内的角色视为在你攻击范围内",
					},
					trigger: {
						player: "useCard",
					},
					filter(event, player) {
						if (event.card.name != "sha" && get.type(event.card) != "trick") {
							return false;
						}
						const list = player.getStorage("xinxhjsbshibian_effect");
						if (!list.length) {
							return false;
						}
						return game.hasPlayer(current => {
							if (event.targets?.includes(current)) {
								return false;
							}
							if (!lib.filter.targetEnabled2(event.card, event.player, current)) {
								return false;
							}
							return list.some(target => target.inRange(current));
						});
					},
					async cost(event, trigger, player) {
						const list = player.getStorage(event.skill);
						const targets = game.filterPlayer(current => {
							if (trigger.targets?.includes(current)) {
								return false;
							}
							if (!lib.filter.targetEnabled2(trigger.card, trigger.player, current)) {
								return false;
							}
							return list.some(target => target.inRange(current));
						});
						event.result = await player
							.chooseTarget(
								get.prompt(event.skill),
								`令一名在本轮〖识变〗目标攻击范围内的角色成为${get.translation(trigger.card)}的额外目标`,
								(card, player, target) => {
									return get.event().targetx.includes(target);
								}
							)
							.set("targetx", targets)
							.set("ai", target => {
								const player = get.player(),
									trigger = get.event().getTrigger();
								return get.effect(target, trigger.card, trigger.player, player);
							})
							.forResult();
					},
					locked: false,
					async content(event, trigger, player) {
						const { targets } = event;
						game.log(targets, "成为", trigger.card, "的额外目标");
						trigger.targets.addArray(targets);
					},
					mod: {
						inRange(from, to) {
							const list = from.getStorage("xinxhjsbshibian_effect");
							if (!list.length) {
								return;
							}
							if (
								list.some(current => {
									if (current._isInShibian) {
										return false;
									}
									current._isInShibian = true;
									const bool = current.inRange(to);
									delete current._isInShibian;
									return bool;
								})
							) {
								return true;
							}
						},
					},
				},
			},
		},
		xinxhjsbbibu: {
			audio: 'dcsbbibu',
			trigger: {
				global: ["useCardToTarget", "useCardAfter"],
			},
			filter(event, player) {
				if (event.card.name != "sha" && get.type(event.card) != "trick") {
					return false;
				}
				const target = event.name == "useCard" ? event.player : event.target;
				if (target != player.getNext() && target != player.getPrevious()) {
					return false;
				}
				if (event.name == "useCard") {
					return target.getHistory("useCard", evt => evt.card.name == "sha" || get.type(evt.card) == "trick").indexOf(event) == 0;
				}
				if (event.targets?.length != 1) {
					return false;
				}
				const evts = game.getGlobalHistory(
					"useCard",
					evt => (evt.card.name == "sha" || get.type(evt.card) == "trick") && evt.targets?.includes(target) && evt.player != player
				);
				return evts.indexOf(event.getParent()) == 0;
			},
			logTarget(event, player) {
				return event.name == "useCard" ? event.player : event.target;
			},
			prompt2(event, player) {
				if (event.name == "useCard") {
					return `摸一张牌并视为使用${get.translation(event.card)}`;
				}
				return `摸一张牌并令${get.translation(event.card)}无效`;
			},
			check(event, player) {
				const { card, player: source, target } = event;
				if (event.name == "useCard") {
					return player.getUseValue(get.autoViewAs({ name: card.name, nature: card.nature, isCard: true })) > 0;
				}
				return get.effect(target, card, source, player) < 0;
			},
			async content(event, trigger, player) {
				await player.draw();
				if (trigger.name == "useCard") {
					const card = get.autoViewAs({ name: trigger.card.name, nature: trigger.card.nature, isCard: true });
					if (player.hasUseTarget(card) || (get.info(card).notarget && lib.filter.cardEnabled(card, player))) {
						await player.chooseUseTarget(card, false, true);
					}
					return;
				}
				game.log(trigger.card, "被无效了");
				const evt = trigger.getParent();
				evt.all_excluded = true;
			},
		},
		xinxhjfuhan: {
			audio: "fuhan",
			trigger: { player: "phaseZhunbeiBegin" },
			limited: true,
			skillAnimation: true,
			animationColor: "orange",
			filter(event, player) {
				return player.countMark("xinxhjfanghun") > 0;
			},
			check: () => true,
			async content(event, trigger, player) {
				const num = player.countMark("xinxhjfanghun");
				if (num) {
					//await player.draw(num);
					await player.draw(2);
				}
				player.removeMark("xinxhjfanghun", num);
				player.awakenSkill(event.name);
				let list;
				if (_status.characterlist) {
					list = [];
					for (let i = 0; i < _status.characterlist.length; i++) {
						const name = _status.characterlist[i];
						//if (lib.character[name][1] == "shu") {
						if (["shu", 'wu', 'wei'].includes(lib.character[name][1])) {
							list.push(name);
						}
					}
				} else if (_status.connectMode) {
					list = get.charactersOL(function (i) {
						return lib.character[i][1] != "shu";
					});
				} else {
					list = get.gainableCharacters(function (info) {
						//return info[1] == "shu";
						return ["shu", 'wu', 'wei'].includes(info[1]);
					});
				}
				const players = game.players.concat(game.dead);
				for (let i = 0; i < players.length; i++) {
					list.remove(players[i].name);
					list.remove(players[i].name1);
					list.remove(players[i].name2);
				}
				list.remove("zhaoyun");
				list.remove("re_zhaoyun");
				list.remove("ol_zhaoyun");
				list = list.filter(name => {
					const isXinx1 = lib.characterPack['xinx1'] && lib.characterPack['xinx1'][name];
					const isXinxfenyu = lib.characterPack['xinxfenyu'] && lib.characterPack['xinxfenyu'][name];
					const isXinxhuaijiu = lib.characterPack['xinxhuaijiu'] && lib.characterPack['xinxhuaijiu'][name];
					return !isXinx1 && !isXinxfenyu && !isXinxhuaijiu;
				});
				list = list.randomGets(Math.max(4, game.countPlayer()));
				if (!list.length) {
					return;
				}
				let num2 = 0,
					skillMap = {};
				for (const i of list) {
					const skills = (lib.character[i][3] || []).filter(skill => {
						if (player.hasSkill(skill, null, null, false)) {
							return false;
						}
						const info = get.info(skill);
						return info && !info.zhuSkill && !info.limited && !info.juexingji && !info.hiddenSkill && !info.charlotte && !info.dutySkill;
					});
					if (skills.length > num2) {
						num2 = skills.length;
					}
					skillMap[i] = skills;
				}
				if (num2 == 0) {
					return;
				}
				const result = await player
					.chooseButton(
						[
							[["扶汉：请选择获得至多三个技能"], "addNewRow"],
							[
								dialog => {
									const { list, skillMap } = get.event();
									//算出来需要多少列，最多八列
									const num = 8;
									const column = Math.min(list.length, num);
									//重新创建一个容器，不然css之后会导致dialog.content内的其他元素也加入到布局中
									const contentx = ui.create.div(".content", dialog.content);
									contentx.css({
										display: "grid",
										gridTemplateColumns: `repeat(${column}, 1fr)`,
										width: "fit-content",
										margin: "0 auto",
										justifyItems: "center",
										alignItems: "start",
									});
									//一个一个塞进去
									for (const i of list) {
										const div = ui.create.div(".buttons", contentx);
										const button = ui.create.button(i, "character", div);
										const skills = skillMap[i];
										//让角色和技能按钮水平居中垂直排列
										div.css({
											display: "flex",
											flexDirection: "column",
											alignItems: "center",
										});
										//角色因为不是可选按钮所以需要调整一下透明度
										button.style.setProperty("opacity", "1", "important");
										if (skills.length) {
											//创建技能按钮
											const buttons = ui.create.buttons(
												skills.map(i => [i, get.translation(i)]),
												"tdnodes",
												div
											);
											//丢进可选按钮中
											dialog.buttons = dialog.buttons.concat(buttons);
										}
									}
								},
								"handle",
							],
						],
						[1, 3],
						true
					)
					.set("list", list.slice())
					//.set("list2", list.slice().add("xinxhjfuhan_kongwei"))
					//.set("num2", num2)
					.set("skillMap", skillMap)
					.set("ai", button => {
						const skill = button.link;
						return get.skillRank(skill, "inout");
					})
					.forResult();
				if (result?.links?.length) {
					await player.addSkills(result.links);
				}
				/* if (player.isMinHp()) {
					await player.recover();
				} */
			},
			ai: {
				combo: "rexinxhjfanghun",
			},
		},
		rexinxhjfanghun: {
			mod: {
				aiValue(player, card, num) {
					if (card.name != "sha" && card.name != "shan") {
						return;
					}
					var geti = function () {
						var cards = player.getCards("hs", function (card) {
							return card.name == "sha" || card.name == "shan";
						});
						if (cards.includes(card)) {
							return cards.indexOf(card);
						}
						return cards.length;
					};
					return Math.max(num, [7, 5, 5, 3][Math.min(geti(), 3)]);
				},
			},
			locked: false,
			audio: "fanghun",
			inherit: "xinxhjfanghun",
			trigger: {
				player: "useCard",
				target: "useCardToTargeted",
			},
		},
		xinxhjfanghun: {
			hiddenCard(player, name) {
				if (!player.storage.xinxhjfanghun || player.storage.xinxhjfanghun <= 0) {
					return false;
				}
				if (name == "tao") {
					return player.countCards("hs", "jiu") > 0;
				}
				if (name == "jiu") {
					return player.countCards("hs", "tao") > 0;
				}
				return false;
			},
			audio: 2,
			marktext: "影",
			intro: {
				content: "mark",
				name: "梅影",
			},
			trigger: {
				source: "damageSource",
				player: "damageEnd",
			},
			forced: true,
			locked: false,
			filter(event) {
				return event.card && get.is.damageCard(event.card);
			},
			content() {
				player.addMark("xinxhjfanghun", trigger.num || 1);
				player.addMark("xinxhjfanghun2", trigger.num || 1, false);
			},
			derivation: "xinxhjfanghun_sha",
			group: ["xinxhjfanghun_sha", "xinxhjfanghun_draw"],
			subSkill: {
				draw: {
					trigger: { player: ["useCardAfter", "respondAfter"] },
					forced: true,
					popup: false,
					filter(event) {
						return event.skill == "xinxhjfanghun_sha" || event.skill == "xinxhjfanghun_shan";
					},
					content() {
						player.draw();
					},
				},
				sha: {
					audio: "fanghun",
					inherit: "ollongdan",
					enable: ["chooseToUse", "chooseToRespond"],
					prompt: "弃置一枚【梅影】标记，将杀当做闪，或将闪当做杀，或将桃当做酒，或将酒当做桃使用或打出",
					filter(event, player) {
						return player.hasMark("xinxhjfanghun") && get.info("ollongdan").filter(event, player);
					},
					onrespond() {
						return this.onuse.apply(this, arguments);
					},
					onuse(result, player) {
						player.removeMark("xinxhjfanghun", 1);
					},
					ai: {
						respondSha: true,
						respondShan: true,
						skillTagFilter(player, tag) {
							if (!player.hasMark("xinxhjfanghun")) {
								return false;
							}
							return get.info("ollongdan").ai.skillTagFilter(player, tag);
						},
						order(item, player) {
							if (!player || !player.storage) {
								player = _status.event.player;
								if (!player || !player.storage) {
									return 0;
								}
								if (
									Object.keys(player.storage).some(i => {
										return typeof i == "string" && i.indexOf("fuhan") != -1;
									})
								) {
									return 4;
								}
								return 1;
							}
							const awakened = Object.keys(player.storage).some(i => typeof i == "string" && i.indexOf("fuhan") != -1);
							if (_status.event.type == "phase") {
								var max = 0;
								var list = ["sha", "tao", "jiu"];
								var map = { sha: "shan", tao: "jiu", jiu: "tao" };
								for (var i = 0; i < list.length; i++) {
									var name = list[i];
									if (player.countCards("hs", map[name]) > (name == "jiu" ? 1 : 0) && player.getUseValue({ name: name }) > 0) {
										var temp = get.order({ name: name });
										if (temp > max) {
											max = temp;
										}
									}
								}
								if (max > 0) {
									max += awakened ? 0.3 : -0.3;
								}
								return max;
							}
							return awakened ? 4 : 1;
						},
					},
				},
			},
		},
		//吴质
		xinxhjweiti: {
			audio: 'dcweiti',
			enable: "phaseUse",
			usable: 1,
			//filterTarget: true,
			filterTarget: lib.filter.notMe,
			async content(event, trigger, player) {
				const target = event.target;
				const targets = [player, target];
				const result = await player
					.chooseControl("受到伤害", "回复体力")
					.set("prompt", "伪涕：请选择一项")
					.set("choiceList", [`与${get.translation(target)}各受到1点伤害，然后获得两张点数与你所有手牌均不同的牌`, `回复1点体力，然后与${get.translation(target)}弃置两张点数不相同的牌`])
					.set("ai", () => {
						const player = get.player();
						let eff1 = 3 + get.recoverEffect(player, player) - Math.min(2, player.countCards("he")),
							eff2 = 1 + get.damageEffect(player, target, player);
						return eff1 > eff2 ? "回复体力" : "受到伤害";
					})
					.forResult();
				if (result.control == "受到伤害") {
					for (let target of targets) {
						await target.damage();
					}
					const nums = player.getCards("h").map(card => get.number(card, player));
					let cards = [];
					while (cards.length < 2) {
						const card = get.cardPile2(card => !nums.includes(get.number(card, player)) && !cards.includes(card));
						if (card) {
							cards.push(card);
						} else {
							break;
						}
					}
					if (cards.length) {
						await player.gain(cards, "gain2");
					}
				} else {
					await player.recover();
					const num = Math.min(
						2,
						player
							.getCards("h")
							.map(card => get.number(card, target))
							.toUniqued().length
					);
					for (let target of targets) {
						await target
							.chooseToDiscard(num, true, `弃置${get.cnNumber(num)}张点数不同的牌`, "he")
							.set("filterCard", card => {
								const player = get.player();
								return !ui.selected.cards?.some(cardx => get.number(cardx, player) == get.number(card, player));
							})
							.set("complexCard", true);
					}
				}
			},
			ai: {
				order: 1,
				result: {
					target: -1,
				},
			},
		},
		xinxhjyuanrong: {
			audio: 'dcyuanrong',
			trigger: {
				global: "phaseEnd",
			},
			filter(event, player) {
				if (!player.getHistory("lose").length) {
					return false;
				}
				/* if (![player.getPrevious(), player].includes(event.player)) {
					return false;
				} */
				if (player !== event.player) {
					return false;
				}
				let cardsLost = [];
				game.getGlobalHistory("cardMove", evt => {
					if (evt.name === "cardsDiscard" || (evt.name === "lose" && evt.position === ui.discardPile)) {
						cardsLost.addArray(evt.cards);
					}
				});
				cardsLost = cardsLost.filterInD("d");
				//return cardsLost?.some(card => get.color(card) == "black");
				return cardsLost;
			},
			async cost(event, trigger, player) {
				let cardsLost = [];
				game.getGlobalHistory("cardMove", evt => {
					if (evt.name === "cardsDiscard" || (evt.name === "lose" && evt.position === ui.discardPile)) {
						cardsLost.addArray(evt.cards);
					}
				});
				//cardsLost = cardsLost.filterInD("d").filter(card => get.color(card) == "black");
				cardsLost = cardsLost.filterInD("d");
				let cards = get.inpileVCardList(info => {
					if (get.type(info[2]) != "trick") {
						return false;
					}
					return cardsLost.some(card => {
						const cardx = get.autoViewAs({ name: info[2] }, [card]);
						return player.hasUseTarget(cardx, true, true);
					});
				});
				if (!cards.length) {
					return;
				}
				const result = await player
					.chooseButton([`###${get.prompt(event.skill)}###弃牌堆`, cardsLost, "###可转化锦囊牌###", [cards, "vcard"]], 2)
					.set("filterButton", button => {
						if (!Array.isArray(button.link)) {
							return ui.selected.buttons.length == 0;
						}
						if (ui.selected.buttons.length != 1) {
							return false;
						}
						const cardx = get.autoViewAs(
							{ name: button.link[2] },
							ui.selected.buttons.map(i => i.link)
						);
						return get.player().hasUseTarget(cardx, true, true) && ui.selected.buttons.length;
					})
					.set("complexSelect", true)
					.set("ai", button => {
						if (ui.selected.buttons.length == 0) {
							return Math.random();
						}
						if (!Array.isArray(button.link)) {
							return 0;
						}
						const cardx = get.autoViewAs({ name: button.link[2] });
						return get.player().getUseValue(cardx, true, true);
					})
					.forResult();
				event.result = {
					bool: result.bool,
					cards: [result?.links?.[0]],
					cost_data: result?.links?.[1][2],
				};
			},
			async content(event, trigger, player) {
				const { cards, cost_data: name } = event;
				const card = get.autoViewAs({ name: name }, cards);
				if (player.hasUseTarget(card, true, true)) {
					await player.chooseUseTarget(card, true, cards);
				}
				let cardsLost = [];
				game.getGlobalHistory("cardMove", evt => {
					if (evt.name === "cardsDiscard" || (evt.name === "lose" && evt.position === ui.discardPile)) {
						cardsLost.addArray(evt.cards);
					}
				});
				cardsLost = cardsLost.filterInD("d").filter(card => get.color(card) == "red");
				let cardxs = get.inpileVCardList(info => {
					if (get.type(info[2]) != "basic") {
						return false;
					}
					return cardsLost.some(card => {
						const cardx = get.autoViewAs({ name: info[2], nature: info[3] }, [card]);
						return player.hasUseTarget(cardx, true, true);
					});
				});
				if (!cardxs.length) {
					return;
				}
				let bcard, btarget;
				if (cardsLost.length == 1 && cardxs.length == 1) {
					bcard = cardsLost;
					btarget = cardxs[0];
				} else {
					const result = await player
						.chooseButton([`###圆融：将一张红色牌当基本牌使用###弃牌堆`, cardsLost, "###可转化基本牌###", [cardxs, "vcard"]], 2, true)
						.set("filterButton", button => {
							if (!Array.isArray(button.link)) {
								return ui.selected.buttons.length == 0;
							}
							if (ui.selected.buttons.length != 1) {
								return false;
							}
							const cardx = get.autoViewAs(
								{ name: button.link[2], nature: button.link[3] },
								ui.selected.buttons.map(i => i.link)
							);
							return get.player().hasUseTarget(cardx, true, true) && ui.selected.buttons.length;
						})
						.set("complexSelect", true)
						.set("ai", button => {
							if (ui.selected.buttons.length == 0) {
								return Math.random();
							}
							if (!Array.isArray(button.link)) {
								return 0;
							}
							const cardx = get.autoViewAs({ name: button.link[2] });
							return get.player().getUseValue(cardx, true, true);
						})
						.forResult();
					if (!result.bool) {
						return;
					}
					bcard = [result.links[0]];
					btarget = result.links[1];
				}
				const cardx = get.autoViewAs({ name: btarget[2], nature: btarget[3] }, bcard);
				if (player.hasUseTarget(cardx, true, true)) {
					await player.chooseUseTarget(cardx, true, bcard);
				}
			},
		},
		//族钟会
		xinxhjyuzhi: {
			/* init(player) {
				player.addSkill("xinxhjyuzhi_effect");
			}, */
			mod: {
				aiOrder(player, card, num) {
					if (card.name == "tao") {
						return num / 114514;
					}
				},
				ignoredHandcard(card, player) {
					if (card.hasGaintag("xinxhjyuzhi")) {
						return true;
					}
				},
				cardDiscardable(card, player, name) {
					if (name == 'phaseDiscard' && card.hasGaintag("xinxhjyuzhi")) {
						return false;
					}
				},
			},
			audio: 'clanyuzhi',
			trigger: { global: ["roundStart", "roundEnd"] },
			filter(event, player, name) {
				if (name === "roundStart") {
					return player.countCards("h");
				}
				if (player.hasCard(card => card.hasGaintag("xinxhjyuzhi") && lib.filter.cardDiscardable(card, player), "h")) {
					return true;
				}
				const num1 = player.getRoundHistory("gain", evt => evt.getParent().name == "draw" && evt.getParent(2).name == "xinxhjyuzhi").reduce((sum, evt) => sum + evt.cards.length, 0);
				const num2 = player.getRoundHistory("gain", evt => evt.getParent().name == "draw" && evt.getParent(2).name == "xinxhjyuzhi", 1).reduce((sum, evt) => sum + evt.cards.length, 0);
				//const num3 = player.getRoundHistory("useCard").length;
				return (num1 > 0 && num2 > 0 && num1 > num2);
				//|| num1 > num3
			},
			forced: true,
			async content(event, trigger, player) {
				const name = event.triggername;
				const num1 = player.getRoundHistory("gain", evt => evt.getParent().name == "draw" && evt.getParent(2).name == "xinxhjyuzhi", name === "roundStart" ? 1 : 0).reduce((sum, evt) => sum + evt.cards.length, 0);
				switch (name) {
					case "roundStart": {
						const result = await player
							.chooseCard(
								"迂志：请展示一张手牌",
								"摸此牌牌名字数的牌，以此展示和获得的牌不计入手牌上限。若上一轮你以此法摸的牌数小于此牌牌名字数，则你受到1点雷属性伤害。",
								(card, player) => {
									const num = get.cardNameLength(card);
									return typeof num == "number" && num > 0;
								},
								true
							)
							.set("ai", card => {
								const { dying, num } = get.event();
								if (dying && num > 0 && get.cardNameLength(card) > num) {
									return 1 / get.cardNameLength(card); //怂
								}
								return get.cardNameLength(card); //勇
							})
							.set(
								"dying",
								player.hp +
								player.countCards("hs", {
									name: ["tao", "jiu"],
								}) <
								1
							)
							.set("num", num1)
							.forResult();
						if (result?.bool && result.cards?.length) {
							await player.showCards(result.cards, get.translation(player) + "发动了【迂志】");
							player.addGaintag(result.cards, "xinxhjyuzhi");
							await player.draw(get.cardNameLength(result.cards[0])).set('gaintag', ["xinxhjyuzhi"]);
							player.storage.xinxhjyuzhi_mark = get.cardNameLength(result.cards[0]);
							player.addTempSkill("xinxhjyuzhi_mark", "roundStart");
						}
						break;
					}
					case "roundEnd": {
						const cards = player.getCards("h", card => card.hasGaintag("xinxhjyuzhi") && lib.filter.cardDiscardable(card, player));
						/* if (cards.length) {
							player.removeGaintag("xinxhjyuzhi");
						} */
						const num2 = player.getRoundHistory("gain", evt => evt.getParent().name == "draw" && evt.getParent(2).name == "xinxhjyuzhi", 1).reduce((sum, evt) => sum + evt.cards.length, 0);
						const num3 = player.getRoundHistory("useCard").length;
						if ((num1 > 0 && num2 > 0 && num1 > num2)) {
							//let result;
							if (num2 > 0 && num1 > num2) {
								game.log(player, "的野心已开始膨胀", "#y(" + num1 + "张>" + num2 + "张)");
							}
							/* if (num1 > num3) {
								game.log(player, "的行动未达到野心", "#y(" + num3 + "张<" + num1 + "张)");
							} */
							await player.damage(1, "thunder");
							/* if (player.hasSkill("clanbaozu", null, false, false)) {
								result = await player.chooseBool("迂志：是否失去〖保族〗？", "若选择“否”，则你受到1点雷属性伤害").set("choice", player.awakenedSkills.includes("clanbaozu")).forResult();
							} else {
								result = { bool: false };
							}
							if (result?.bool) {
								await player.removeSkills("clanbaozu");
							} else {
								await player.damage(1, "thunder");
							} */
						}
					}
				}
			},
			ai: {
				threaten: 3,
				nokeep: true,
			},
			onremove(player, skill) {
				player.removeGaintag(skill);
				player.removeSkill(skill + "_mark");
			},
			subSkill: {
				mark: {
					charlotte: true,
					onremove: true,
					mark: true,
					intro: { content: "本轮野心：#张" },
				},
			},
		},
		xinxhjxieshu: {
			init(player) {
				player.addSkill("xinxhjxieshu_effect");
			},
			audio: 'clanxieshu',
			trigger: { player: "damageEnd", source: "damageSource" },
			filter(event, player) {
				if (!event.card) {
					return false;
				}
				let num = get.cardNameLength(event.card);
				return typeof num == "number" && num > 0 && player.countCards("he") > 0;
			},
			async cost(event, trigger, player) {
				let num = get.cardNameLength(trigger.card),
					str = "";
				if (player.getDamagedHp() > 0) {
					str += "，然后摸" + get.cnNumber(player.getDamagedHp()) + "张牌";
				}
				event.result = await player
					.chooseToDiscard(get.prompt(event.skill), "弃置" + get.cnNumber(num) + "张牌" + str, "he", num, "chooseonly")
					.set("ai", (card) => {
						let player = _status.event.player;
						let num = _status.event.num;
						let num2 = player.getDamagedHp();
						if (!num2) {
							return 0;
						}
						if (num < num2) {
							return 8 - get.value(card);
						}
						if (num == num2 || num2 >= 2 + num - num2) {
							return lib.skill.zhiheng.check(card);
						}
						return 0;
					})
					.set("num", num)
					//.set("logSkill", "xinxhjxieshu")
					.forResult();
			},
			//popup: false,
			async content(event, trigger, player) {
				await player.discard(event.cards);
				//await player.link(true);
				if (player.getDamagedHp() > 0) {
					let result = await player.draw(player.getDamagedHp()).set('gaintag', ["xinxhjxieshu_effect"]).forResult();
					/* if (result?.bool && result.cards?.length) {
						result.cards.forEach(card => card.classList.add('silver-flowing-card'));
					} */
				}
				/* if (
					game.getGlobalHistory("everything", evt => {
						return evt.name == "dying";
					}).length
				) {
					player.tempBanSkill("xinxhjxieshu");
				} */
			},
			ai: { threaten: 3 },
			subSkill: {
				effect: {
					charlotte: true,
					onremove(player) {
						player.removeGaintag("xinxhjxieshu_effect");
					},
					trigger: {
						player: "useCard1",
					},
					filter(event, player) {
						return (
							event.addCount !== false &&
							player.hasHistory("lose", evt => {
								if (evt.getParent() != event) {
									return false;
								}
								return Object.values(evt.gaintag_map).flat().includes("xinxhjxieshu_effect");
							})
						);
					},
					async cost(event, trigger, player) {
						trigger.addCount = false;
						const stat = player.getStat().card,
							name = trigger.card.name;
						if (typeof stat[name] === "number") {
							stat[name]--;
						}
					},
					name: "<span style='text-shadow:rgba(0, 183, 255, 1) 0 0 2px, rgba(0, 183, 255, 1) 0 0 2px, rgba(0, 183, 255, 1) 0 0 2px, rgba(0, 183, 255, 1) 0 0 2px, black 0 0 1px'>挟术</span>",
					mod: {
						targetInRange(card, player, target) {
							if (get.suit(card) == "unsure") {
								return true;
							}
							if (!card.cards) {
								return;
							}
							for (var i of card.cards) {
								if (i.hasGaintag("xinxhjxieshu_effect")) {
									return true;
								}
							}
						},
						cardUsable(card, player, num) {
							if (get.suit(card) == "unsure") {
								return Infinity;
							}
							if (!card.cards) {
								return;
							}
							for (var i of card.cards) {
								if (i.hasGaintag("xinxhjxieshu_effect")) {
									return Infinity;
								}
							}
						},
					},
				},
			}
		},
		xinxhjbaozu: {
			audio: "ext:永夜之境/audio:6",
			logAudio: index => "ext:永夜之境/audio/xinxhjbaozu" + get.rand(1, 3) + ".mp3",
			trigger: { global: "dying" },
			limited: true,
			skillAnimation: true,
			animationColor: "water",
			filter(event, player) {
				return (event.player == player || event.player.hasClan("颍川钟氏")) && event.player.hp <= 0;
			},
			logTarget: "player",
			check(event, player) {
				return lib.skill.wanlan.check(event, player);
			},
			async content(event, trigger, player) {
				await player.awakenSkill(event.name);
				player.addSkill('xinxhjbaozu_sunben');
				//await trigger.player.link(true);
				await trigger.player.recoverTo(1);
			},
			subSkill: {
				clan_zhonghui: { audio: 6 },
				sunben: {
					charlotte: true,
					trigger: {
						global: "die",
					},
					forced: true,
					nopop: true,
					filter(event, player, name) {
						return event.player != player;
					},
					async content(event, trigger, player) {
						game.playAudio("../extension/永夜之境/audio/", 'xinxhjbaozu' + [get.rand(4, 6)] + '.mp3');
						player.restoreSkill('xinxhjbaozu');
						game.log(player, "重置了技能", "#g【保族】");
					},
				}

			},
		},
		// 谋张辽
		xinxhjtuxi: {
			audio: 'sbtuxi',
			trigger: {
				player: "gainAfter",
				global: "loseAsyncAfter",
			},
			filter(event, player) {
				if (player != _status.currentPhase || event.getParent("xinxhjtuxi").player == player) {
					return false;
				}
				return event.getg(player).length;
			},
			get usable() {
				return 2;
			},
			async cost(event, trigger, player) {
				const cards = trigger.getg(player).filter(i => get.owner(i) == player);
				const htargets = game.filterPlayer(current => {
					return current != player && current.countCards("hej");
				});
				if (htargets.length) {
					event.result = await player
						.chooseCard(
							get.prompt(event.name.slice(0, -5)),
							`<div class="text center">移出获得数张牌，然后获得至多等量名其他角色的各一张牌</div>`,
							//card => get.event().cards.includes(card),
							'he',
							[1, cards.length],
							"allowChooseAll"
						)
						.set("ai", card => {
							const player = get.player();
							const targets = game.filterPlayer(
								current =>
									player != current &&
									current.countGainableCards(player, "he") &&
									get.effect(current, { name: "shunshou_copy2" }, player, player) > 0
							);
							if (ui.selected.cards.length > targets.length) {
								return 0;
							}
							return 6.5 - get.value(card);
						})
						.set("cards", cards)
						.forResult();
				}
			},
			async content(event, trigger, player) {
				const { cards } = event,
					num = cards.length;
				//await player.loseToDiscardpile(cards);
				await player.addToExpansion(cards, "gain2").set("gaintag", ["xinxhjtuxi"]);
				if (!game.hasPlayer(current => player != current && current.countGainableCards(player, "he"))) {
					return;
				}
				const { bool, targets } = await player
					.chooseTarget(
						`获得至多${get.cnNumber(num)}名其他角色的各一张牌`,
						(card, player, target) => {
							return player != target && target.countGainableCards(player, "he");
						},
						[1, num],
						true
					)
					.set("ai", target => {
						const player = get.player();
						return get.effect(target, { name: "shunshou_copy2" }, player, player);
					})
					.forResult();
				if (bool) {
					await player.gainMultiple(targets.sortBySeat(), "he");
				}
			},
			marktext: "🔪",
			intro: {
				markcount: "expansion",
				mark(dialog, storage, player) {
					const cards = player.getExpansions("xinxhjtuxi");
					dialog.css({ width: "50%" });
					if (get.is.phoneLayout()) {
						dialog.classList.add("fullheight");
					}
					dialog.addText('<div class="text center" style="font-size:18px; font-weight:bold; padding:5px; margin-top:15px; border-bottom:1px solid rgba(128,128,128,0.3)">🎴移出的牌</div>');
					if (cards.length && player.isUnderControl(true)) {
						dialog.addAuto(cards);
					} else {
						dialog.addText(`<div class="text center" style="opacity:0.6">共有${get.cnNumber(cards.length)}张牌</div>`);
					}
				},
			},
		},
		xinxhjdengfeng: {
			audio: 'sbdengfeng',
			trigger: {
				player: "phaseZhunbeiBegin",
			},
			filter(event, player) {
				return game.hasPlayer(current => player != current);
			},
			async cost(event, trigger, player) {
				const { bool, targets, links } = await player
					.chooseButtonTarget({
						createDialog: [
							`###${get.prompt(event.skill)}###选择一名其他角色并执行一项`,
							[
								[
									["equip", "获得一名其他角色装备区里的至多两张牌"],
									["sha", "获得牌堆里的一张【杀】"],
									["gain", "获得你的一张移出牌"],
									["all", "背水！失去1点体力并执行所有选项"],
								],
								"textbutton",
							],
						],
						complexSelect: true,
						filterButton(button) {
							/* if (
								!['sha'].includes(button.link) &&
								!game.hasPlayer(current => {
									return current != get.player() && current.countCards("e");
								})
							) {
								return false;
							}
							if (
								button.link == "gain"  
							) {
								return player.countCards("xs", card => !card._cardid) > 0;
							}
							return true; */
							const player = get.player();
							const canEquip = game.hasPlayer(current => current != player && current.countCards("e") > 0);
							const canSha = true;
							const canGain = player.countCards("xs", card => !card._cardid) > 0;
							if (button.link === "equip") return canEquip;
							if (button.link === "sha") return canSha;
							if (button.link === "gain") return canGain;
							if (button.link === "all") {
								let validCount = 0;
								if (canEquip) validCount++;
								if (canSha) validCount++;
								if (canGain) validCount++;
								return validCount >= 2;
							}
							return false;
						},
						filterTarget(card, player, target) {
							/* if (ui.selected.buttons[0]?.link != "sha") {
								return target.countCards("e") && target != player;
							}
							return target != player; */
							if (target === player) { return false; }
							const link = ui.selected.buttons[0]?.link;
							if (link === "equip") {
								return target.countCards("e") > 0;
							}
							if (link === "all") {
								const anyHasEquip = game.hasPlayer(current => current != player && current.countCards("e") > 0);
								if (anyHasEquip) {
									return target.countCards("e") > 0;
								}
								return true;
							}
							return true;
						},
						ai1(button) {
							const { player } = get.event();
							const bool1 = game.hasPlayer(current => {
								const es = current.getCards("e"),
									att = get.attitude(player, current);
								return (
									current != player &&
									es.some(card => {
										if (att > 0) {
											return get.equipValue(card, current) <= 4;
										}
										return get.equipValue(card, current) > 7;
									})
								);
							});
							let num = 0;
							if (bool1 && ["all", "equip"].includes(button.link)) {
								num++;
							}
							const bool2 = !player.countCards("hs", { name: "sha" }) || player.hasSkill("xinxhjtuxi");
							if (bool2 && ["all", "sha", 'gain'].includes(button.link)) {
								num++;
							}
							if (player.getHp() <= 2 && get.effect(player, { name: "losehp" }, player, player) <= 0) {
								if (button.link == "all") {
									num = 0;
								}
							}
							return num;
						},
						ai2(target) {
							const player = get.player();
							const att = get.attitude(player, target);
							const es = target.getCards("e");
							if (
								(es.some(card => get.equipValue(card, target) <= 4) && att > 0) ||
								(es.some(card => get.equipValue(card, target) > 7) && att < 0)
							) {
								return 10;
							}
							return 1;
						},
					})
					.forResult();
				event.result = {
					bool: bool,
					targets: targets,
					cost_data: links,
				};
			},
			async content(event, trigger, player) {
				const {
					cost_data: [control],
					targets: [target],
				} = event;
				if (["equip", "all"].includes(control) && target.countCards("e")) {
					const { cards } = await player
						.choosePlayerCard(target, true, "e", `选择${get.translation(target)}的至多两张装备牌获得之`, [1, 2])
						.forResult();
					if (cards?.length) {
						await player.gain(cards, "gain2");
					}
				}
				if (["sha", "all"].includes(control)) {
					const card = get.cardPile2(card => card.name == "sha");
					if (card) {
						await player.gain(card, "gain2");
					}
				}
				if (["gain", "all"].includes(control)) {
					const cards = player.getCards("xs").filter(card => !card._cardid);
					const result = await player.chooseButton(['登锋：选择获得一张移出牌', cards])
						.set('ai', button => {
							return get.value(button.link, get.event().player);
						}).forResult();
					if (result?.bool) {
						await player.gain(result.links, 'gain2');
					}
				}
				if (control == "all") {
					await player.loseHp();
				}
			},
		},
		//闪张辽
		xinxhjzhengbing: {
			audio: "jsrgzhengbing",
			enable: "phaseUse",
			usable: 3,
			initGroup: "qun",
			filter(event, player) {
				return player.countCards("he");
			},
			filterCard: lib.filter.cardRecastable,
			check(card) {
				var player = _status.event.player,
					val = 5 + ['sha', 'tao'].includes(get.name(card)) * 1.5;
				if (player.needsToDiscard() > 2 && get.name(card) == "sha" && player.countCards("hs", "shan") > 1) {
					val += 0.5;
				}
				return val - get.value(card);
			},
			position: "he",
			lose: false,
			discard: false,
			delay: false,
			async content(event, trigger, player) {
				const { cards, name } = event;
				await player.recast(cards);
				let type;
				switch (get.name(cards[0])) {
					case "sha":
						type = "sha";
						player.addSkill("xinxhjzhengbing_sha");
						player.addMark("xinxhjzhengbing_sha", 1, false);
						player.addSkill("xinxhjzhengbing_draw");
						player.addMark("xinxhjzhengbing_draw", 1, false);
						break;
					case "shan":
						type = "shan";
						await player.draw(2);
						break;
					case "tao":
					case "jiu":
						type = "tao/jiu";
						player.addTempSkill("xinxhjzhengbing_dianjun", { global: ["phaseAfter", "phaseBeforeStart"] });
						break;
				}
				if (type) {
					player.getHistory("custom").push({ skill: name, type });
				}
				if (
					player
						.getAllHistory("custom", evt => {
							return evt.skill == name;
						})
						.map(evt => evt.type)
						.toUniqued().length >= 3
				) {
					await player.changeGroup("wei");
				}
			},
			ai: {
				order: 7,
				result: { player: 1 },
			},
			subSkill: {
				dianjun: {
					audio: "jsrgzhengbing",
					charlotte: true,
					trigger: { player: "phaseEnd" },
					forced: true,
					locked: false,
					async content(event, trigger, player) {
						trigger.phaseList.splice(trigger.num, 0, `phaseUse|${event.name}`);
					},
				},
				draw: {
					markimage: "image/card/wuzhong.png",
					charlotte: true,
					onremove: true,
					trigger: {
						player: "drawBegin",
					},
					silent: true,
					filter(event, player) {
						return player.countMark("xinxhjzhengbing_draw");
					},
					async content(event, trigger, player) {
						trigger.num += player.countMark("xinxhjzhengbing_draw");
						await player.removeSkill('xinxhjzhengbing_draw');
					},
					intro: {
						content: "下次摸牌数+#",
					},
				},
				sha: {
					markimage: "image/card/handcard.png",
					charlotte: true,
					onremove: true,
					mod: {
						maxHandcard(player, num) {
							return num + player.countMark("xinxhjzhengbing_sha");
						},
					},
					intro: {
						content: "手牌上限+#",
					},
				},
			},
		},
		xinxhjtuwei: {
			audio: 'jsrgtuwei',
			trigger: {
				player: "phaseUseBegin",
			},
			filter(event, player) {
				return (
					player.group == "wei" &&
					game.hasPlayer(current => {
						return player.inRange(current) && current.countGainableCards(player, "he") > 0;
					})
				);
			},
			groupSkill: "wei",
			//direct: true,
			popup: false,
			async cost(event, trigger, player) {
				const result = await player.chooseTarget(
					get.prompt("xinxhjtuwei"),
					"获得攻击范围内任意名角色的各一张牌。然后回合结束时这些角色中未受过伤害的角色依次弃置你的一张牌。",
					(card, player, target) => {
						return player.inRange(target) && target.countGainableCards(player, "he") > 0;
					},
					[1, Infinity]
				).set("ai", target => {
					let player = _status.event.player;
					return get.effect(target, { name: "shunshou_copy2" }, player, player);
				}).forResult();
				event.result = {
					bool: result?.bool,
					targets: result?.targets,
				};
			},
			async content(event, trigger, player) {
				let targets = event.targets.slice();
				targets.sortBySeat();
				player.logSkill("xinxhjtuwei", targets);
				await player.gainMultiple(targets, "he");
				player.addTempSkill("xinxhjtuwei_backfire");
				player.markAuto("xinxhjtuwei_backfire", targets);
			},
			subSkill: {
				backfire: {
					audio: "jsrgtuwei",
					trigger: {
						player: "phaseEnd",
					},
					charlotte: true,
					onremove: true,
					forced: true,
					filter(event, player) {
						return player.getStorage("xinxhjtuwei_backfire").some(target => {
							return !target.getHistory("damage").length && target.isIn();
						});
					},
					async content(event, trigger, player) {
						let targets = player.getStorage("xinxhjtuwei_backfire").filter(target => {
							return !target.getHistory("damage").length && target.isIn();
						});
						targets.sortBySeat();
						for (let target of targets) {
							if (!player.countCards("he")) break;
							if (target.isIn() && player.countGainableCards(target, "he")) {
								target.line(player);
								//await target.gainPlayerCard(player, true, "he");
								await target.discardPlayerCard(player, true, "he");
							}
						}
					},
					ai: {
						effect: {
							player(card, player, target) {
								if (player != target && get.tag(card, "damage") && target && player.getStorage("xinxhjtuwei_backfire").includes(target) && !target.getHistory("damage").length) {
									return [1, 1, 1, 0];
								}
							},
						},
					},
				},
			},
		},
		//势钟会
		xinxhjsizi: {
			audio: 'mbsizi',
			logAudio(event) {
				if (typeof event == "number") {
					return `mbsizi${event}.mp3`;
				}
				return 2;
			},
			enable: "phaseUse",
			usable: 1,
			beginMarkCount: 4,
			chargeSkill: 4,
			filter(event, player) {
				return player.countCharge() > 0;
			},
			chooseButton: {
				dialog(event, player) {
					return ui.create.dialog(get.prompt2("xinxhjsizi"), "hidden");
				},
				chooseControl(event, player) {
					const choices = Array.from(Array(player.countCharge())).map((v, i) => i + 1);
					return [...choices, "cancel2"];
				},
				check(event, player) {
					return get.rand(1, player.countCharge());
				},
				backup(result, player) {
					return {
						audio: "mbsizi",
						logAudio: () => 2,
						control: result.control,
						async content(event, trigger, player) {
							const { control: num } = get.info(event.name),
								skill = "xinxhjsizi_effect";
							player.removeCharge(num);
							//player.draw(num);
							player.addTempSkill(skill, { player: "phaseBegin" });
							player.addMark(skill, num, false);
							if (num > player.getHp()) {
								player.addTempSkill("xinxhjsizi_extra", { player: "phaseBegin" });
							}
						},
					};
				},
				prompt(result, player) {
					let prompt = `直到你的回合开始，接下来${get.cnNumber(result.control)}个回合：`;
					let list = [
						"所有角色使用【杀】造成的伤害+1",
						"每个回合结束时，本回合内使用过【杀】的其他角色失去一点体力，你摸两张牌",
						"每个回合结束时，若本回合未有角色使用过【杀】，你与当前回合角色各失去1点体力",
					];
					if (result.control <= player.hp) {
						list = list.slice(0, 2);
					}
					return `###${prompt}###${list.join("<br>")}`;
				},
			},
			group: "xinxhjsizi_init",
			subSkill: {
				backup: {},
				init: {
					audio: "mbsizi",
					logAudio: () => "mbsizi3.mp3",
					trigger: {
						player: "enterGame",
						global: "phaseBefore",
					},
					filter(event, player) {
						if (!player.countCharge(true)) {
							return false;
						}
						return event.name != "phase" || game.phaseNumber == 0;
					},
					forced: true,
					locked: false,
					async content(event, trigger, player) {
						const num = lib.skill.xinxhjsizi.beginMarkCount;
						player.addCharge(num);
						await game.delayx();
					},
				},
				extra: {
					charlotte: true,
				},
				effect: {
					charlotte: true,
					onremove(player, skill) {
						player.clearMark(skill, false);
						player.removeSkill("xinxhjsizi_extra");
					},
					intro: {
						content(storage, player) {
							if (!storage) {
								return "已无效果";
							}
							let list = [
								"你使用【杀】造成的伤害+1",
								"每个回合结束时，你摸两张牌且本回合内使用过【杀】的其他角色失去一点体力",
								"每个回合结束时，若本回合未有角色使用过【杀】，当前回合角色失去1点体力",
							];
							if (!player.hasSkill("xinxhjsizi_extra")) {
								list = list.slice(0, 2);
							}
							return `剩余可用${storage || "0"}个回合<br>${list.map(i => `<li>${i}`).join("<br>")}`;
						},
					},
					trigger: {
						global: ["phaseEnd", "damageBegin1"],
					},
					filter(event, player) {
						if (!player.countMark("xinxhjsizi_effect")) {
							return false;
						}
						if (event.name == "damage") {
							return event.source == player && (event.card?.name == "sha" && event.notLink());
						}
						return event.name == "phase";
					},
					async cost(event, trigger, player) {
						if (trigger.name == "phase") {
							player.removeMark(event.skill, 1, false);
							event.result = {
								bool: true,
								skill_popup: false,
							};
						} else {
							trigger.num++;
						}
					},
					async content(event, trigger, player) {
						const targets = game.filterPlayer2(
							current => {
								if (current == player) {
									return false;
								}
								return current.hasHistory("useCard", evt => evt.card?.name == "sha");
							},
							undefined,
							true
						);
						const func = async target => {
							if (!target?.isIn()) {
								return;
							}
							await target.loseHp();
						};
						player.logSkill("xinxhjsizi", null, null, null, [get.rand(4, 5)]);
						await player.draw(2);
						if (targets.length) {
							await game.doAsyncInOrder(targets, func);
						}
						if (player.hasSkill("xinxhjsizi_extra") && !targets?.length) {
							player.logSkill("xinxhjsizi", null, null, null, [get.rand(6, 7)]);
							await game.doAsyncInOrder([_status.currentPhase], func);
						}
					},
				},
			},
			ai: {
				order: 10,
				result: {
					player: 1,
				},
			},
		},
		xinxhjxiezhi: {
			audio: 'mbxiezhi',
			trigger: {
				source: "damageSource",
				player: "changeHpAfter",
				//player: "damageEnd",
			},
			filter(event, player) {
				return event.num != 0;
			},
			forced: true,
			async content(event, trigger, player) {
				const max = Math.max(player.countCharge(true), 0);
				const num = Math.min(Math.abs(trigger.num), max);
				if (num > 0) {
					player.addCharge(num);
				}
				const num2 = Math.abs(trigger.num) - num;
				if (num2 > 0) {
					const buff = `${event.name}_effect`;
					player.addSkill(buff);
					player.draw(num2);
					player.addMark(buff, 1, false);
					game.log(player, "的手牌上限和出杀次数", "#y+1");
					await game.delayx();
				}
			},
			subSkill: {
				effect: {
					charlotte: true,
					onremove: true,
					mark: true,
					marktext: '志',
					intro: {
						content: "手牌上限和出杀次数+#",
					},
					mod: {
						maxHandcard(player, num) {
							return num + player.countMark("xinxhjxiezhi_effect");
						},
						cardUsable(card, player, num) {
							if (card.name == "sha") {
								return num + player.countMark("xinxhjxiezhi_effect");
							}
						},
					},
				},
			},
		},
		xinxhjyunan: {
			audio: 'mbyunan',
			trigger: {
				source: "dying",
			},
			juexingji: true,
			initGroup: "wei",
			forced: true,
			skillAnimation: true,
			animationColor: "purple",
			/* filter(event, player) {
				return game.getRoundHistory("everything", evt => evt.name == "die").length > 0;
			}, */
			async content(event, trigger, player) {
				await player.changeGroup("qun");
				player.awakenSkill(event.name);
				const skill = "xinxhjkechang";
				if (!player.hasSkill(skill, null, null, false)) {
					await player.addSkills(skill);
				} else {
					player.setStorage(skill, true);
					player.popup(skill, "purple");
					game.log(player, "升级了技能", `#g【${get.translation(skill)}】`);
					await game.delayx();
				}
			},
			derivation: ["xinxhjkechang"],
		},
		xinxhjkechang: {
			audio: 'mbkechang',
			onremove: true,
			forced: true,
			trigger: {
				player: "useCard1",
			},
			filter(event, player) {
				if (event.card.name != "sha") {
					return false;
				}
				return player.getStorage("xinxhjkechang", false) === true;
			},
			async content(event, trigger, player) {
				trigger.directHit.addArray(game.players);
			},
			ai: {
				directHit_ai: true,
				skillTagFilter(player, tag, arg) {
					return player.getStorage("xinxhjkechang", false) && arg?.card?.name == "sha";
				},
			},
			derivation: ["xinxhjkechang_rewrite"],
			global: "xinxhjkechang_global",
			subSkill: {
				rewrite: {
					nopop: true,
				},
				global: {
					charlotte: true,
					mod: {
						targetInRange(card, player) {
							if (card.name != "sha") {
								return;
							}
							if (game.hasPlayer(current => current.hasSkill("xinxhjkechang"))) {
								return true;
							}
						},
					},
				},
			},
		},
		//骥张辽
		xinxhjchonglei: {
			audio: 'hefeichonglei',
			forced: true,
			trigger: {
				global: ["useCard", "respond"],
			},
			//usable: 1,
			filter(event, player) {
				/* if (!player.isPhaseUsing()) {
					return false;
				} */
				if (!event.respondTo || !Array.isArray(event.respondTo)) {
					return false;
				}
				if (player != event.player && player != event.respondTo[0]) {
					return false;
				}
				if (event.player == event.respondTo[0]) {
					return false;
				}
				const target = event.player == player ? event.respondTo[0] : event.player;
				return target.countGainableCards(player, "he");
			},
			logTarget(event, player) {
				if (event.player == player) {
					return event.respondTo[0];
				}
				return event.player;
			},
			async content(event, trigger, player) {
				const {
					targets: [target],
				} = event;
				await player.gainPlayerCard(target, "he", true);
			},
			global: "xinxhjchonglei_wansha",
			subSkill: {
				wansha: {
					enable: ["chooseToUse", "chooseToRespond"],
					filterCard(card, player) {
						const target = get.event()?.getParent("phaseUse", true, true)?.player;
						if (!target || !target.hasSkill("xinxhjchonglei") || target == player || player.isDying()) {
							return false;
						}
						if (target.hasSkill("xinxhjheyuzhangliao") && get.info("friendgongli").isFriendOf(target, "hefei_lidian")) {
							return true;
						}
						return get.name(card) != "sha";
					},
					position: "hs",
					viewAs: {
						name: "shan",
					},
					viewAsFilter(player) {
						const target = get.event()?.getParent("phaseUse", true, true)?.player;
						if (!target || !target.hasSkill("xinxhjchonglei") || target == player || player.isDying()) {
							return false;
						}
						if (
							player.countCards("hs", card => {
								if (target.hasSkill("xinxhjheyuzhangliao") && get.info("friendgongli").isFriendOf(target, "hefei_lidian")) {
									return true;
								}
								return get.name(card) != "sha";
							})
						) {
							return true;
						}
						return false;
					},
					prompt() {
						const target = get.event()?.getParent("phaseUse", true, true)?.player;
						if (!target || !target.hasSkill("xinxhjchonglei")) {
							return "";
						}
						if (target.hasSkill("xinxhjheyuzhangliao") && get.info("friendgongli").isFriendOf(target, "hefei_lidian")) {
							return "将一张手牌当作闪使用或打出";
						}
						return "将一张非【杀】手牌当作闪使用或打出";
					},
					check(card) {
						const val = get.value(card);
						if (_status.event.name == "chooseToRespond") {
							return 1 / Math.max(0.1, val);
						}
						return 5 - val;
					},
					locked: false,
					ai: {
						respondShan: true,
						skillTagFilter(player) {
							const target = get.event()?.getParent("phaseUse", true, true)?.player;
							if (!target || !target.hasSkill("xinxhjchonglei") || target == player || player.isDying()) {
								return false;
							}
							if (
								!player.countCards("hs", card => {
									if (target.hasSkill("xinxhjheyuzhangliao") && get.info("friendgongli").isFriendOf(target, "hefei_lidian")) {
										return true;
									}
									return get.name(card) != "sha";
								})
							) {
								return false;
							}
						},
					},
					mod: {
						cardEnabled(card, player) {
							if (get.name(card) == "shan" || player.isDying()) {
								return;
							}
							const target = get.event()?.getParent("phaseUse", true, true)?.player;
							if (!target || !target.hasSkill("xinxhjchonglei") || target == player) {
								return;
							}
							const hs = player.getCards("hs", card => {
								if (target.hasSkill("xinxhjheyuzhangliao") && get.info("friendgongli").isFriendOf(target, "hefei_lidian")) {
									return true;
								}
								return get.name(card) != "sha";
							});
							if ("cards" in card && Array.isArray(card.cards) && card.cards.containsSome(...hs)) {
								return false;
							}
						},
						cardRespondable(card, player) {
							if (get.name(card) == "shan" || player.isDying()) {
								return;
							}
							const target = get.event()?.getParent("phaseUse", true, true)?.player;
							if (!target || !target.hasSkill("xinxhjchonglei") || target == player) {
								return;
							}
							const hs = player.getCards("hs", card => {
								if (target.hasSkill("xinxhjheyuzhangliao") && get.info("friendgongli").isFriendOf(target, "hefei_lidian")) {
									return true;
								}
								return get.name(card) != "sha";
							});
							if ("cards" in card && Array.isArray(card.cards) && card.cards.containsSome(...hs)) {
								return false;
							}
						},
						cardSavable(card, player) {
							if (get.name(card) == "shan" || player.isDying()) {
								return;
							}
							const target = get.event()?.getParent("phaseUse", true, true)?.player;
							if (!target || !target.hasSkill("xinxhjchonglei") || target == player) {
								return;
							}
							const hs = player.getCards("hs", card => {
								if (target.hasSkill("xinxhjheyuzhangliao") && get.info("friendgongli").isFriendOf(target, "hefei_lidian")) {
									return true;
								}
								return get.name(card) != "sha";
							});
							if ("cards" in card && Array.isArray(card.cards) && card.cards.containsSome(...hs)) {
								return false;
							}
						},
					},
				},
			},
		},
		xinxhjdangshi: {
			audio: 'hefeidangshi',
			trigger: { player: "useCardAfter" },
			filter(event, player) {
				if (!event.targets?.length) {
					return false;
				}
				return get.is.damageCard(event.card) && game.hasPlayer(target => event.targets.includes(target));
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt2(event.skill), (card, player, target) => {
						const trigger = get.event().getTrigger();
						return trigger.targets?.includes(target);
					})
					.set("ai", target => {
						const player = get.player();
						if (get.attitude(player, target) > 0) {
							return 0;
						}
						if (!target.countCards("he")) {
							return get.damageEffect(target, player, player);
						}
						return 10 / target.countCards("he");
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const {
					targets: [target],
					name,
				} = event;
				const getNum = (player, target) => {
					let num = target.countMark(`xinxhjdangshi_count`) + 1;
					if (player.hasSkill("xinxhjheyuzhangliao") && get.info("friendgongli").isFriendOf(player, "hefei_yuejin")) {
						num = 3;
					}
					return num;
				};
				const list = [
					["useCard", `对${get.translation(player)}使用一张${get.translation(trigger.card.name)}`],
					["discard", `弃置${get.cnNumber(getNum(player, target))}张牌`],
					["damage", `受到1点伤害`],
				];
				const canChoose = list
					.map(info => info[0])
					.filter(info => {
						switch (info) {
							case "useCard": {
								return (
									target.countCards("hs", card => {
										if (get.name(card) != trigger.card.name) {
											return false;
										}
										return target.canUse(card, player);
									}) > 0
								);
							}
							case "discard": {
								const num = getNum(player, target);
								return target.countDiscardableCards(target, "he") >= num;
							}
							default: {
								return true;
							}
						}
					});
				const result =
					canChoose.length > 1
						? await target
							.chooseButton(["荡势：请选择一项", [list, "textbutton"]], true)
							.set("filterButton", button => {
								return get.event().canChoose?.includes(button.link);
							})
							.set("ai", button => {
								const { player, getNum } = get.event(),
									trigger = get.event().getTrigger();
								if (button.link == "useCard") {
									const cards = player.getCards("hs", card => {
										if (get.name(card) != trigger.card.name) {
											return false;
										}
										return player.canUse(card, trigger.player);
									}),
										check = card => get.effect(trigger.player, card, player, player);
									return check(cards.maxBy(check));
								}
								if (button.link == "discard") {
									return get.effect(player, { name: "guohe_copy2" }, player, player) / getNum;
								}
								return get.damageEffect(player, player, player);
							})
							.set("getNum", getNum(player, target) + 1)
							.set("canChoose", canChoose)
							.forResult()
						: {
							bool: true,
							links: canChoose,
						};
				if (!result?.bool || !result.links?.length) {
					return;
				}
				const type = result.links[0],
					next = { skill: name, type: type, event: event };
				game.log(target, "选择了", `#y${list.find(info => info[0] == type)?.[1]}`);
				player.getHistory("custom").push(next);
				if (
					!player.hasHistory("custom", evt => {
						if (evt.skill != name || evt.type != type) {
							return false;
						}
						return evt.event != event;
					})
				) {
					await player.draw();
					player.addTempSkill('xinxhjdangshi_effect', 'phaseChange');
					player.addMark('xinxhjdangshi_effect', 1, false);
				}
				switch (type) {
					case "useCard": {
						await target
							.chooseToUse({
								filterCard(card, player, event) {
									if (get.itemtype(card) != "card" || get.name(card) != get.event().cardx) {
										return false;
									}
									return lib.filter.filterCard.apply(this, arguments);
								},
								prompt: `荡势：对${get.translation(player)}使用一张${get.translation(trigger.card.name)}`,
								addCount: false,
								forced: true,
								filterTarget(card, player, target) {
									if (target != get.event().sourcex) {
										return false;
									}
									return lib.filter.filterTarget.apply(this, arguments);
								},
							})
							.set("targetRequired", true)
							.set("complexTarget", true)
							.set("cardx", trigger.card.name)
							.set("sourcex", player);
						return;
					}
					case "discard": {
						const num = Math.min(target.countDiscardableCards(target, "he"), getNum(player, target));
						target.addMark(`${name}_count`, 1, false);
						if (num > 0) {
							await target.chooseToDiscard("he", true, num);
						}
						return;
					}
					default: {
						await target.damage();
						return;
					}
				}
			},
			subSkill: {
				effect: {
					charlotte: true,
					onremove: true,
					intro: {
						content: "出杀次数+#",
					},
					mod: {
						cardUsable(card, player, num) {
							if (card.name == "sha") {
								return num + player.countMark("xinxhjdangshi_effect");
							}
						},
					},
				},
			},
		},
		xinxhjheyuzhangliao: {
			audio: 'heifeiheyuzhangliao',
			locked: true,
			ai: {
				combo: ["xinxhjchonglei", "xinxhjdangshi"],
			},
		},


		//张绣
		xinxhjsbfuxi: {
			audio: "ext:永夜之境/audio:2",
			trigger: { global: "phaseUseBegin" },
			filter(event, player) {
				const target = event.player;
				if (
					!player.countCards("he") &&
					!target.countCards("he") &&
					!player.canUse(new lib.element.VCard({ name: "sha", isCard: true }), target, false)
				) {
					return false;
				}
				//return event.player != player;
				return true;
			},
			async cost(event, trigger, player) {
				const target = trigger.player,
					str = get.translation(target);
				let result;
				if (!player.countCards("he")) {
					result = await player
						.chooseBool(get.prompt(event.skill, target), "弃置" + str + "的一张牌，然后视为对其使用一张【杀】")
						.set(
							"choice",
							get.effect(target, { name: "guohe_copy2" }, player, player) +
							get.effect(target, new lib.element.VCard({ name: "sha", isCard: true }), player, player) >
							0
						)
						.forResult();
					result.index = 1;
				}
				else if (player == target && target.countCards("he")) {
					result = await player.chooseToGive(target, "是否交给" + str + "一张牌，然后摸两张牌", "he")
						.set("ai", () => true)
						.forResult();
					if (result?.bool) {
						player.logSkill('xinxhjsbfuxi');
						await player.draw(2);
					}
					return;
				}
				else if (!target.countCards("he") && !player.canUse(new lib.element.VCard({ name: "sha", isCard: true }), target, false) || player == target) {
					result = await player
						.chooseBool(get.prompt(event.skill, target), "交给" + str + "一张牌，然后摸两张牌")
						.set("choice", get.attitude(player, target) > 0 || player.hasCard(card => card.name == "du", "h"))
						.forResult();
					result.index = 0;
				} else {
					result = await player
						.chooseControl("给牌", "出杀", "cancel2")
						.set("choiceList", ["交给" + str + "一张牌，然后摸两张牌", "弃置" + str + "的一张牌，然后视为对其使用一张【杀】"])
						.set("ai", () => {
							const player = get.event().player,
								target = get.event().target;
							const num =
								get.effect(target, { name: "guohe_copy2" }, player, player) +
								get.effect(target, new lib.element.VCard({ name: "sha", isCard: true }), player, player);
							if (num <= 0 && get.attitude(player, target) < 0) {
								return "cancel2";
							}
							return get.attitude(player, target) >= 0 ? 0 : 1;
						})
						.set("target", target)
						.forResult();
					result.bool = result.control != "cancel2";
				}
				if (result.bool) {
					result.targets = [target];
					result.cost_data = result.index;
				}
				event.result = result;
			},
			async content(event, trigger, player) {
				const target = trigger.player;
				if (event.cost_data == 0) {
					await player.chooseToGive(target, "he", true);
					await player.draw(2);
				} else {
					await player.discardPlayerCard(target, "he", true);
					const sha = new lib.element.VCard({ name: "sha", isCard: true });
					if (player.canUse(sha, target, false)) {
						await player.useCard(sha, target, false);
					}
				}
			},
		},
		xinxhjsbhaoyi: {
			audio: "ext:永夜之境/audio:2",
			trigger: { player: "phaseJieshuBegin" },
			filter(event, player) {
				return lib.skill.xinxhjsbhaoyi.getCards().length;
			},
			frequent: true,
			prompt(event, player) {
				return get.prompt("xinxhjsbhaoyi") + "（可获得" + get.translation(lib.skill.xinxhjsbhaoyi.getCards()) + "）";
			},
			async content(event, trigger, player) {
				let cardx = lib.skill.xinxhjsbhaoyi.getCards();
				await player.gain(cardx, "gain2");
				cardx = cardx.filter(i => get.owner(i) == player && get.position(i) == "h");
				if (!cardx.length) {
					return;
				}
				if (_status.connectMode) {
					game.broadcastAll(() => (_status.noclearcountdown = true));
				}
				let given_map = [];
				while (
					player.hasCard(card => cardx.includes(card) && !card.hasGaintag("olsujian_given"), "h") &&
					game.hasPlayer(current => player !== current)
				) {
					const { bool, cards, targets } = await player
						.chooseCardTarget({
							filterCard(card, player) {
								return get.event().cards.includes(card) && !card.hasGaintag("olsujian_given");
							},
							selectCard: [1, Infinity],
							position: "h",
							filterTarget: lib.filter.notMe,
							prompt: "豪义：请选择要分配的卡牌和目标",
							allowChooseAll: true,
							ai1(card) {
								return !ui.selected.cards.length && card.name == "du" ? 1 : 0;
							},
							ai2(target) {
								const player = get.event().player;
								const card = ui.selected.cards[0];
								if (card) {
									return get.value(card, target) * get.attitude(player, target);
								}
								return 0;
							},
						})
						.set("cards", cardx)
						.forResult();
					if (bool) {
						const target = targets[0];
						if (given_map.some(i => i[0] == target)) {
							given_map[given_map.indexOf(given_map.find(i => i[0] == target))][1].addArray(cards);
						} else {
							given_map.push([target, cards]);
						}
						player.addGaintag(cards, "olsujian_given");
					} else {
						break;
					}
				}
				if (_status.connectMode) {
					game.broadcastAll(() => {
						delete _status.noclearcountdown;
						game.stopCountChoose();
					});
				}
				if (given_map.length) {
					await game
						.loseAsync({
							gain_list: given_map,
							player: player,
							cards: given_map.slice().flatMap(list => list[1]),
							giver: player,
							animate: "giveAuto",
						})
						.setContent("gaincardMultiple");
				}
			},
			getCards() {
				let cards = [],
					targets = game.players.slice().concat(game.dead.slice());
				for (const target of targets) {
					const history = target.getHistory("lose", evt => evt.position == ui.discardPile);
					if (history.length) {
						for (const evt of history) {
							cards.addArray(evt.cards2.filterInD("d"));
						}
					}
				}
				const historyx = game.getGlobalHistory("cardMove", evt => evt.name == "cardsDiscard");
				if (historyx.length) {
					for (const evtx of historyx) {
						cards.addArray(evtx.cards.filterInD("d"));
					}
				}
				/* for (const target of targets) {
					const history = target.getHistory(
						"useCard",
						evt =>
							(evt.cards || []).length &&
							target.getHistory("sourceDamage", evtx => {
								return evtx.card && evtx.card == evt.card;
							}).length
					);
					if (history.length) {
						for (const evt of history) {
							cards.removeArray(evt.cards.filterInD("d"));
						}
					}
				} */
				return cards.filter(card => get.is.damageCard(card));
			},
		},
		xinxhjniji: {
			audio: 'dcniji',
			trigger: {
				target: "useCardToTargeted",
			},
			filter(event, player) {
				return event.card;
			},
			frequent: true,
			async content(event, trigger, player) {
				let num = Math.min(2, player.getHistory("useSkill", evt => evt.skill == "xinxhjniji").length);
				if (num > 0) {
					//await player.draw(num).set("gaintag", ["xinxhjniji"]);
					await player.draw().set("gaintag", ["xinxhjniji"]);
				}
			},
			group: "xinxhjniji_effect",
			subSkill: {
				effect: {
					trigger: {
						global: "phaseJieshuBegin"
					},
					filter(event, player, name) {
						return player.hasCard(card => card.hasGaintag("xinxhjniji"), "h");
					},
					frequent: true,
					popup: false,
					async content(event, trigger, player) {
						let cards = player.getCards("h", card => card.hasGaintag("xinxhjniji"));
						//while (cards.some(card => player.hasUseTarget(card))) {
						if (cards.some(card => player.hasUseTarget(card))) {
							await player.chooseToUse({
								filterCard(card) {
									if (get.itemtype(card) != "card" || !["h", "s"].includes(get.position(card))) {
										return false;
									}
									if (![card].concat(card.cards || []).some(c => get.itemtype(c) == "card" && c.hasGaintag("xinxhjniji"))) {
										return false;
									}
									return lib.filter.filterCard.apply(this, arguments);
								},
								filterTarget(card, player, target) {
									return lib.filter.targetEnabled.apply(this, arguments);
								},
								prompt: "逆击：使用一张牌（无距离限制）",
								addCount: false,
								//forced: true,
							}).set("logSkill", ["xinxhjniji"]);
						}

					},
				}
			}
		},
		//司马师
		xinxhjjinglve: {
			audio: "jinglve",
			enable: "phaseUse",
			usable: 1,
			filter(event, player) {
				return game.hasPlayer(target => lib.skill.xinxhjjinglve.filterTarget(null, player, target));
			},
			filterTarget(card, player, target) {
				return target.countCards("hejxs") > 0;
			},
			async content(event, trigger, player) {
				const target = event.target;
				const result = await player
					.chooseCardButton("选择一张牌作为「死士」", target.getCards("hejxs"), 1)
					.set('filterButton', button => {
						const card = button.link;
						const selected = ui.selected.buttons;
						if (card.hasGaintag('eternal_xinxhjjinglve_tag')) {
							return false;
						}
						return true;
					})
					.set("ai", button => {
						const card = button.link;
						const val = get.event().getParent().target.getUseValue(card);
						return Math.max(val, get.value(card));
					})
					.forResult();
				if (result?.bool) {
					player.markAuto("xinxhjjinglve", result.links);
					target.addGaintag(result.links, 'eternal_xinxhjjinglve_tag');
				}
			},
			mark: true,
			marktext: "🤺",
			intro: {
				markcount(storage, player) {

				},
				mark(dialog, storage, player) {
					dialog.css({ width: "50%" });
					if (get.is.phoneLayout()) {
						dialog.classList.add("fullheight");
					}
					if (!player.isUnderControl(true)) {
						return '已散⌈死士⌋';
					}
					dialog.addText('<div class="text center" style="font-size:18px; font-weight:bold; padding:5px; margin-top:15px; border-bottom:1px solid rgba(128,128,128,0.3)">🎴⌈死士⌋牌</div>');
					let targets = game.filterPlayer(target => {
						return target.hasCard(card => {
							return card.hasGaintag('eternal_xinxhjjinglve_tag');
						}, 'hejxs');
					}).sortBySeat(player);
					if (targets.length) {
						for (const target of targets) {
							dialog.addText(get.translation(target));
							dialog.addSmall(target.getCards('hejxs', card => {
								return card.hasGaintag('eternal_xinxhjjinglve_tag');
							}));
						}
					}
					else { dialog.addText('<div class="text center" style="opacity:0.6; margin-top:10px;">暂无⌈死士⌋</div>'); }
				},
			},
			ai: {
				order: 12,
				result: { target: -1 },
			},
			group: "xinxhjjinglve_effect",
			subSkill: {
				tag: {

				},
				effect: {
					audio: "jinglve",
					trigger:
					{
						global: ["useCard"]
					},
					filter(event, player) {
						if (event.player == player) {
							return false;
						}
						return player.getStorage("xinxhjjinglve").length && event.cards.filter(card => {
							return player.getStorage("xinxhjjinglve").includes(card);
						}).length > 0;
					},
					forced: true,
					async content(event, trigger, player) {
						if (trigger.name == "useCard") {
							trigger.all_excluded = true;
							trigger.targets.length = 0;
							game.log(trigger.card, "被无效了");
							const list = trigger.cards.filter(card => {
								return player.getStorage("xinxhjjinglve").includes(card);
							});
							player.unmarkAuto("xinxhjjinglve", list);
						} else {

						}
					},

				}
			}
		},
		xinxhjbaiyi: {
			audio: "baiyi",
			trigger: { player: ["damageAfter"] },
			/* filter(event, player) {
				return game.players.length > 2;
			}, */
			multitarget: true,
			multiline: true,
			seatRelated: "changeSeat",
			async cost(event, trigger, player) {
				if (trigger.source?.isIn() && trigger.source.countCards('he')) {
					await player.useSkill("xinxhjjinglve", null, [trigger.source]);
				}
				if (game.players.length > 2) {
					//AI策略：以当前回合角色为参考线，找到“后置位友方与前位敌方交换”的方案
					//交换后友方提前行动、敌方延后行动；不存在这种方案时不发动
					const current = _status.currentPhase || player;
					const players = game.players;
					const idx = players.indexOf(current);
					const queue = [];
					for (let i = 1; i < players.length; i++) {
						queue.push(players[(idx + i) % players.length]);
					}
					const att = t => (t == player ? 10 : get.attitude(player, t));
					let best = null;
					for (let i = 1; i < queue.length; i++) {
						const friend = queue[i];
						if (att(friend) <= 0) { continue; }
						for (let j = 0; j < i; j++) {
							const enemy = queue[j];
							const value = att(friend) - att(enemy) + (i - j) * 0.1;
							if (value > 0 && (!best || value > best.value)) {
								best = { value, pair: [friend, enemy] };
							}
						}
					}
					event.result = await player
						.chooseTarget("败移：请选择要交换座位的角色", 2)
						.set("baiyi_pair", best ? best.pair : [])
						.set("baiyi_value", best ? best.value : 0)
						.set("ai", target => {
							const { baiyi_pair, baiyi_value } = get.event();
							return baiyi_pair.includes(target) ? baiyi_value : 0;
						})
						.forResult();
				}
			},
			async content(event, trigger, player) {
				player.$fullscreenpop("败移", "thunder");
				const targets = event.targets;
				game.broadcastAll(
					function (target1, target2) {
						game.swapSeat(target1, target2);
					},
					targets[0],
					targets[1]
				);

			},
		},
		xinxhjshanli: {
			audio: "shanli",
			trigger: {
				//target: "useCardToTargeted",
				global: "useCard1",
			},
			firstDo: true,
			forced: true,
			filter(event, player) {
				return event.cards && event.cards.some(card => { return card.hasGaintag("eternal_xinxhjjinglve_tag") })
					&& event.player != player;
			},
			async content(event, trigger, player) {
				await player.gain(trigger.cards, 'gain2');
				//await player.draw();
			}
		},
		//二刘
		xinxhjqixin: {
			audio: 'dcllqixin',
			trigger: {
				player: ["gainAfter", "useCard"],
				global: "loseAsyncAfter",
			},
			filter(event, player) {
				if (event.name === "useCard") {
					return (event.getParent().name !== "chooseToUse" || event.getParent(2).name !== "xinxhjqixin")
						//&& get.type(event.card) === "basic"
						&& player.countMark("xinxhjqixin_draw") < 2;
				}
				if (event.name === "gain" && (event.getParent().name !== "draw" || event.getParent(2).name === "xinxhjqixin")) {
					return false;
				}
				if (event.name !== "gain" && event.type !== "draw") {
					return false;
				}
				//return event.getg(player).length === 2;
				return event.getg(player).length && player.countMark("xinxhjqixin_use") < 2;
			},
			frequent: true,
			direct: true,
			async content(event, trigger, player) {
				let result;
				if (trigger.name === "useCard") {
					result = await player.chooseBool(get.prompt(event.name), "摸一张牌").set("frequentSkill", event.name).forResult();
					if (result?.bool) {
						player.logSkill(event.name);
						await player.draw();
						player.addTempSkill("xinxhjqixin_draw");
						player.addMark("xinxhjqixin_draw", 1, false);
					}
				} else {
					result = await player
						.chooseToUse(
							function (card, player, event) {
								/* if (get.type(card) !== "basic") {
									return false;
								} */
								return lib.filter.cardEnabled.apply(this, arguments);
							},
							`###${get.prompt(event.name)}###使用一张牌`
						)
						.set("logSkill", event.name)
						.set("addCount", false)
						.forResult();
				}
				if (!result?.bool) {
					const stat = player.getStat().triggerSkill;
					if (typeof stat[event.name] == "number") {
						stat[event.name]--;
					}
				} else {
					player.addTempSkill("xinxhjqixin_use");
					player.addMark("xinxhjqixin_use", 1, false);
				}
			},
			subSkill: {
				use: {
					onremove: true,
					charlotte: true,
				},
				draw: {
					onremove: true,
					charlotte: true,
				}
			}
		},
		xinxhjjiusi: {
			audio: 'dcjiusi',
			enable: "chooseToUse",
			filter(event, player) {
				return get
					.inpileVCardList(info => {
						const name = info[2];
						if (player.getStorage('xinxhjjiusi_used').includes(name)) return false;
						return ['basic', 'trick'].includes(get.type(name));
					})
					.some(card => {
						return event.filterCard({ name: card[2], nature: card[3] }, player, event);
					});
			},
			usable: 1,
			chooseButton: {
				dialog(event, player) {
					const list = get
						//.inpileVCardList(info => get.type(info[2]) == "basic")
						.inpileVCardList(info => {
							const name = info[2];
							if (player.getStorage('xinxhjjiusi_used').includes(name)) return false;
							return ['basic', 'trick'].includes(get.type(name));
						})
						.filter(card => {
							return event.filterCard({ name: card[2], nature: card[3] }, player, event);
						});
					return ui.create.dialog("纠思", [list, "vcard"], "hidden");
				},
				check(button) {
					const event = get.event().getParent();
					if (event.type !== "phase") {
						return 1;
					}
					return get.player().getUseValue({ name: button.link[2], nature: button.link[3] });
				},
				prompt(links) {
					return "视为使用" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]);
				},
				backup(links, player) {
					return {
						selectCard: -1,
						filterCard: () => false,
						viewAs: {
							name: links[0][2],
							nature: links[0][3],
							isCard: true,
						},
						log: false,
						async precontent(event, trigger, player) {
							player.logSkill("xinxhjjiusi");
							player.addTempSkill('xinxhjjiusi_used', 'roundEnd');
							player.markAuto('xinxhjjiusi_used', [event.result.card.name]);
							/* await player.chooseToDiscard('he', 2, true)
								.set("ai", card => {
									return 6 - get.value(card);
								}); */
						},
					};
				},
			},
			hiddenCard(player, name) {
				if (player.getStat("skill").xinxhjjiusi) {
					return false;
				}
				return ['basic', 'trick'].includes(get.type(name)) && lib.inpile.includes(name) && !player.getStorage('xinxhjjiusi_used').includes(name);
			},
			ai: {
				order: 10,
				respondShan: true,
				respondSha: true,
				skillTagFilter(player, tag, arg) {
					if (arg === "respond") {
						return false;
					}
					return get.info("xinxhjjiusi").hiddenCard(player, tag.slice("respond".length).toLowerCase());
				},
				result: {
					player(player) {
						if (_status.event.dying) {
							return get.attitude(player, _status.event.dying);
						}
						return 1;
					},
				},
			},
			subSkill: {
				used: {
					charlotte: true,
					onremove: true,
					marktext: '纠',
					intro: {
						content: "本轮已使用牌名：$",
					},
				}
			}
		},
		//朱铄
		xinxhjzsshuhe: {
			audio: 'dczsshuhe',
			trigger: { global: "useCard" },
			usable: 1,
			filter(event, player) {
				if (event.player == player) {
					return false;
				}
				return get.is.damageCard(event.card);
			},
			logTarget: "player",
			check(event, player) {
				if (get.attitude(player, event.player) > 0) {
					return true;
				}
				let eff = 2;
				if (event.targets) {
					for (let target of event.targets) {
						eff += get.effect(target, event.card, event.player, player);
					}
				}
				return eff <= 0;
			},
			async content(event, trigger, player) {
				const card = get.cardPile2(card => card.name == "jiu");
				if (card) {
					await player.gain(card, "gain2");
				}
				let eff = -1;
				if (trigger.targets) {
					for (let target of trigger.targets) {
						eff += get.effect(target, trigger.card, trigger.player, trigger.player);
					}
				}
				const result = await trigger.player
					.chooseBool()
					.set("prompt", "疏和")
					.set("prompt2", `令${get.translation(trigger.card)}无效并视为使用一张【酒】，或点取消令${get.translation(player)}摸一张牌`)
					.set("choice", eff < 0)
					.forResult();
				if (result.bool) {
					trigger.targets.length = 0;
					trigger.all_excluded = true;
					game.log(trigger.card, "被无效了");
					const card = { name: "jiu", isCard: true };
					if (trigger.player.hasUseTarget(card)) {
						const next = trigger.player.chooseUseTarget(card, false, true);
						event.next.remove(next);
						trigger.after.push(next);
					}
				} else {
					await player.draw();
				}
			},
		},
		xinxhjjilie: {
			audio: 'dcjilie',
			enable: "phaseUse",
			position: "he",
			selectCard() {
				return [1, Infinity];
			},
			complexCard: true,
			complexSelect: true,
			usable: 1,
			filterCard: lib.filter.cardRecastable,
			filter(event, player) {
				return player.countCards("he");
			},
			check(card) {
				const player = get.player(),
					value = get.value(card);
				if (ui.selected.cards?.some(cardx => get.suit(cardx, player) == get.suit(card, player))) {
					return 2 - value;
				}
				return 3 - value;
			},
			async content(event, trigger, player) {
				await player.recast(event.cards);

				let num = event.cards.map(i => get.suit(i, player)).toUniqued().length * 2;
				while (num > 0) {
					num--;
					const judgeEvent = player.judge(card => (card.name == "sha" ? 10 : -1));
					judgeEvent.set("callback", async event => {
						if (event.card.name == "sha" && player.hasUseTarget(event.card, false)) {
							const next = player.chooseUseTarget(event.card, false, "nodistance");
							next.set("oncard", () => {
								_status.event.baseDamage += player.getHistory("useCard", evt => evt.card.name == "sha").length;
							});
							await next;
						}
					});
					await judgeEvent;
				}
			},
			ai: {
				order: 9,
				result: {
					player: 1,
				},
			},
		},
		//徐妏
		xinxhjfuhui: {
			audio: "ext:永夜之境/audio:6",
			enable: "chooseToUse",
			onChooseToUse(event) {
				if (game.online) {
					return;
				}
				const player = event.player;
				const used = game
					.getGlobalHistory("useCard", evt => {
						return evt.card?.storage?.xinxhjfuhui == player && (evt.cards ?? []).length == 2;
					})
					.map(evt => evt.cards.map(card => get.suit(card, evt.player)).toUniqued());
				event.set("usedSuit", used);
			},
			filter(event, player) {
				if (player.countCards("hse") < 2) {
					return false;
				}
				return get
					.inpileVCardList(info => {
						const name = info[2];
						if (get.type(name) != "basic" && get.type(name) != "trick") {
							return false;
						}
						return !player.getStorage("xinxhjfuhui_used").includes(name);
					})
					.some(card => event.filterCard(get.autoViewAs({ name: card[2], nature: card[3] }, "unsure"), player, event));
			},
			chooseButton: {
				dialog(event, player) {
					const list = get
						.inpileVCardList(info => {
							const name = info[2];
							if (get.type(name) != "basic" && get.type(name) != "trick") {
								return false;
							}
							return !player.getStorage("xinxhjfuhui_used").includes(name);
						})
						.filter(card => event.filterCard(get.autoViewAs({ name: card[2], nature: card[3] }, "unsure"), player, event));
					return ui.create.dialog("赋绘", [list, "vcard"]);
				},
				check(button) {
					if (get.event().getParent().type != "phase") {
						return 1;
					}
					return get.event().player.getUseValue({
						name: button.link[2],
						nature: button.link[3],
					});
				},
				backup(links, player) {
					return {
						filterCard: true,
						selectCard: 2,
						popname: true,
						viewAs: {
							name: links[0][2],
							nature: links[0][3],
							storage: {
								xinxhjfuhui: player,
							},
						},
						ai1(card) {
							return 1 / (get.value(card) || 0.5);
						},
						log: false,
						position: "hse",
						async precontent(event, trigger, player) {
							player.logSkill("xinxhjfuhui");
							player.addTempSkill("xinxhjfuhui_used");
							player.markAuto("xinxhjfuhui_used", [event.result.card.name]);
							player
								.when({
									global: "useCard",
								})
								.filter(evt => evt.getParent() == event.getParent())
								.step(async (event, trigger, player) => {
									const sort = (a, b) => lib.suits.indexOf(a) - lib.suits.indexOf(b);
									const suits = trigger.cards.map(i => get.suit(i, player)).sort(sort);
									if (
										!game.hasGlobalHistory(
											"useCard",
											evt => {
												if (evt === trigger || (evt.cards ?? []).length !== 2) {
													return false;
												}
												if (evt.card?.storage?.xinxhjfuhui !== player) {
													return false;
												}
												const suits2 = evt.cards.map(i => get.suit(i, evt.player)).sort(sort);
												return suits.length === suits2.length && suits.every((suit, i) => suit == suits2[i]);
											},
											trigger
										)
									) {
										await player.draw();
									}
									//await player.draw();
								});
						},
					};
				},
				prompt(links, player) {
					//花色各不相同的
					let prompt = `将两张牌当作${get.translation(links[0][3] || "")}【${get.translation(links[0][2])}】使用`,
						prompt2 = [];
					const used = get.event().usedSuit;
					const suits = lib.suit.slice(0).addArray(player.getCards("hs").map(card => get.suit(card)));
					for (const suit1 of suits) {
						let list = [];
						for (const suit2 of suits) {
							const combo = [suit1, suit2].toUniqued();
							if (
								used?.length &&
								used.some(record => {
									if (record.length != combo.length) {
										return false;
									}
									return record.containsAll(...combo);
								})
							) {
								list.add(`<span style="opacity:0.5">${get.translation(suit1)}${get.translation(suit2)}</span>`);
							} else {
								list.add(`<span class="greentext">${get.translation(suit1)}${get.translation(suit2)}</span>`);
							}
						}
						prompt2.add(`<div class="text center">${list.join(" ")}</div>`);
					}
					return `###${prompt}###${prompt2.join("<br>")}`;
					//return `将两张牌当作${get.translation(links[0][3] || "")}【${get.translation(links[0][2])}】使用`;
				},
			},
			hiddenCard(player, name) {
				/*if (
					player
						.getCards("hs")
						.map(i => get.suit(i))
						.unique().length < 2
				) {
					return false;
				}*/
				if (player.countCards("hse") < 2) {
					return false;
				}
				if (get.type(name) != "basic" && get.type(name) != "trick") {
					return false;
				}
				if (player.getStorage("xinxhjfuhui_used").includes(name)) {
					return false;
				}
				return lib.inpile.includes(name);
			},
			ai: {
				order(item, player) {
					if (player && get.event().type == "phase") {
						let list = get
							.inpileVCardList(info => {
								const name = info[2];
								if (get.type(name) != "basic" && get.type(name) != "trick") {
									return false;
								}
								return !player.getStorage("xinxhjfuhui_used").includes(name);
							})
							.map(card => {
								return { name: card[2], nature: card[3] };
							})
							.filter(card => player.getUseValue(card, true, true) > 0);
						if (!list.length) {
							return 0;
						}
						list.sort((a, b) => (player.getUseValue(b, true, true) || 0) - (player.getUseValue(a, true, true) || 0));
						return get.order(list[0], player) * 0.99;
					}
					return 0.001;
				},
				respondSha: true,
				respondShan: true,
				skillTagFilter(player, tag, arg) {
					if (arg == "respond") {
						return false;
					}
					const name = tag == "respondSha" ? "sha" : "shan";
					return lib.skill["xinxhjfuhui"].hiddenCard(player, name);
				},
				result: {
					player(player) {
						if (_status.event?.dying) {
							return get.attitude(player, _status.event.dying);
						}
						return 1;
					},
				},
			},
			subSkill: {
				backup: {},
				used: {
					charlotte: true,
					onremove: true,
				},
				effect: {
					charlotte: true,
					trigger: { player: "useCard" },
					filter(event, player) {
						if (event.skill !== "xinxhjfuhui_backup" || (event.cards ?? []).length !== 2) {
							return false;
						}
						const sort = (a, b) => lib.suits.indexOf(a) - lib.suits.indexOf(b);
						const suits = event.cards.map(i => get.suit(i, player)).sort(sort);
						return !player.hasHistory(
							"useCard",
							evt => {
								if (evt === event || (evt.cards ?? []).length !== 2) {
									return false;
								}
								const suits2 = evt.cards.map(i => get.suit(i, player)).sort(sort);
								return suits.length === suits2.length && suits.every((suit, i) => suit == suits2[i]);
							},
							event
						);
					},
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						await player.draw();
					},
				},
			},
		},
		xinxhjmohua: {
			audio: "ext:永夜之境/audio:6",
			trigger: { global: "phaseEnd" },
			filter(event, player) {
				if (_status.currentPhase == player) {
					return false;
				}
				const history = event.player.getHistory("useCard", evt => evt.isPhaseUsing(event.player) && ['basic', 'trick'].includes(get.type(evt.card)));
				return history.length
				// && player.hasUsableCard(history[0].card.name);
			},
			check(event, player) {
				const history = event.player.getHistory("useCard", evt => evt.isPhaseUsing(event.player) && ['basic', 'trick'].includes(get.type(evt.card)));
				const { name } = history[0].card;
				/* const card = { name, storage: { xinxhjmohua: history[0] } };
				return event.player.hasValueTarget(new lib.element.VCard(card), true, true); */
				const card = { name: name, isCard: true };
				return event.player.hasValueTarget(card, false);
			},
			round: 1,
			logTarget: "player",
			async content(event, trigger, player) {
				player.addTempSkill("xinxhjmohua_effect");
				player.setStorage("xinxhjmohua_effect", trigger.player);
				const history = trigger.player.getHistory("useCard", evt => evt.isPhaseUsing(trigger.player) && ['basic', 'trick'].includes(get.type(evt.card)));
				for (const evt of history) {
					const { name } = evt.card;
					/* const card = (event.card = { name, storage: { xinxhjmohua: evt } });
					const next = player.chooseToUse(function (card, player, target) {
						const { cardx } = get.event();
						if (!cardx || get.name(card) !== cardx.name) {
							return false;
						}
						return lib.filter.filterCard.apply(this, arguments);
					}); */
					//提取原目标的名字，拼接成字符串
					// 必须用 get.autoViewAs 构造 VCard：VCard 自带 getCacheKey，
					// 否则 AI 决策时 CacheContext 会递归序列化 storage 里的整个 useCard 事件
					// （连同 parent 事件链与所有函数属性的 MD5），每次计算缓存键都极其耗时，导致卡顿
					const card = get.autoViewAs({ name: name, isCard: true, storage: { xinxhjmohua: evt } });
					const originalTargetNames = evt.targets.map(t => get.translation(t)).join('、');

					const next = player.chooseUseTarget({
						// 把原目标高亮显示在选牌提示上，替代 onChooseToUse
						card: card,
						prompt: `是否发动【摹画】视为使用【${get.translation(name)}】？<br><span style="color:#FFD700; font-size:14px">（原目标：${originalTargetNames}）</span>`,
						forced: false,
						/* ai1(target) {
							return get.effect(target, card, trigger.player, player);
						}, */
					});
					next.set("xinxhjmohua", true);
					/* next.set("manualConfirm", true);
					next.set("openskilldialog", `${get.translation(event.name)}：请选择【${get.translation(card.name)}】的目标`);
					next.set("cardx", card); */
					const result = await next.forResult();
					if (!result?.bool) {
						break;
					}
				}
				player.removeSkill("xinxhjmohua_effect");
			},
			onChooseToUse(event) {
				const evt = event.getParent();
				if (evt.name === "chooseUseTarget" && evt.xinxhjmohua && evt.player === event.player) {
					const evt2 = evt.card.storage.xinxhjmohua;
					if (Array.isArray(evt2.targets)) {
						event.targetprompt2.add(target => {
							if (target.isIn() && evt2.targets.includes(target)) {
								return "原目标";
							}
						});
					}
				}
			},
			subSkill: {
				effect: {
					charlotte: true,
					priority: Infinity,
					trigger: { player: "useCardBefore" },
					direct: true,
					filter(event, player) {
						const target = player.getStorage("xinxhjmohua_effect");
						return get.itemtype(target) == "player" && target?.isIn();
					},
					logTarget: (event, player) => player.getStorage("xinxhjmohua_effect"),
					async content(event, trigger, player) {
						trigger.player = player.getStorage("xinxhjmohua_effect");
						trigger.noai = true;
						await game.delay(0.5);
					},
					mod: {
						selectTarget(card, player, range) {
							const source = player.getStorage("xinxhjmohua_effect");
							if (!source.isIn() || get.itemtype(source) != "player") {
								return;
							}
							const evt = get.event().getParent("chooseUseTarget", true, true);
							if (!evt?.xinxhjmohua) {
								return;
							}
							let info = get.info(card);
							let select = get.copy(info.selectTarget);
							if (select == undefined) {
								if (info.filterTarget == undefined) {
									return [0, 0];
								}
								range = [1, 1];
							} else if (typeof select == "number") {
								range = [select, select];
							} else if (get.itemtype(select) == "select") {
								range = select;
							} else if (typeof select == "function") {
								range = select(card, source);
								if (typeof range == "number") {
									range = [range, range];
								}
							}
							game.checkMod(card, source, range, "selectTarget", source);
						},
						cardEnabled2(card, player, event) {
							const source = player.getStorage("xinxhjmohua_effect");
							if (!source.isIn() || get.itemtype(source) != "player") {
								return;
							}
							const evt = get.event().getParent("chooseUseTarget", true, true);
							if (!evt?.xinxhjmohua) {
								return;
							}
							let check = game.checkMod(card, source, event, "unchanged", "cardEnabled2", source);
							return check;
						},
						cardEnabled(card, player, event) {
							const source = player.getStorage("xinxhjmohua_effect");
							if (!source.isIn() || get.itemtype(source) != "player") {
								return;
							}
							const evt = get.event().getParent("chooseUseTarget", true, true);
							if (!evt?.xinxhjmohua) {
								return;
							}
							if (event === "forceEnable") {
								let mod = game.checkMod(card, source, event, "unchanged", "cardEnabled", source);
								if (mod != "unchanged") {
									return mod;
								}
								return true;
							} else {
								let filter = get.info(card).enable;
								if (!filter) {
									return;
								}
								let mod = game.checkMod(card, player, source, "unchanged", "cardEnabled", source);
								if (mod != "unchanged") {
									return mod;
								}
								if (typeof filter == "boolean") {
									return filter;
								}
								if (typeof filter == "function") {
									return filter(card, source, event);
								}
							}
						},
						cardUsable(card, player, num) {
							const source = player.getStorage("xinxhjmohua_effect");
							if (!source.isIn() || get.itemtype(source) != "player") {
								return;
							}
							const evt = get.event().getParent("chooseUseTarget", true, true);
							if (!evt?.xinxhjmohua) {
								return;
							}
							let event = _status.event;
							if (event.type == "chooseUseTarget_button") {
								event = event.getParent();
							}
							/*if (source != _status.event.player) {
								return true;
							}*/
							const info = get.info(card);
							if (info.updateUsable == "phaseUse") {
								if (event.getParent().name != "phaseUse") {
									return true;
								}
								if (event.getParent().player != source) {
									return true;
								}
							}
							event.addCount_extra = true;
							num = info.usable;
							if (typeof num == "function") {
								num = num(card, source);
							}
							num = game.checkMod(card, source, num, event, "cardUsable", source);
							if (typeof num != "number") {
								return true;
							}
							if (source.countUsed(card) < num) {
								return true;
							}
							if (
								game.hasPlayer(function (current) {
									return game.checkMod(card, source, current, false, "cardUsableTarget", source);
								})
							) {
								return true;
							}
							return false;
						},
						playerEnabled(card, player, target) {
							const source = player.getStorage("xinxhjmohua_effect");
							if (!source.isIn() || get.itemtype(source) != "player") {
								return;
							}
							const evt = get.event().getParent("chooseUseTarget", true, true);
							if (!evt?.xinxhjmohua) {
								return;
							}
							return lib.filter.targetEnabledx(card, source, target);
						},
						targetInRange(card, player, target) {
							const source = player.getStorage("xinxhjmohua_effect");
							if (!source.isIn() || get.itemtype(source) != "player") {
								return;
							}
							const evt = get.event().getParent("chooseUseTarget", true, true);
							if (!evt?.xinxhjmohua) {
								return;
							}
							return lib.filter.targetInRange(card, source, target);
						},
					},
					group: "xinxhjmohua_draw",
				},
				draw: {
					charlotte: true,
					trigger: { global: "useCard" },
					filter(event, player) {
						/* let evt = event.getParent(2);
						if (!event.targets?.length || evt.name !== "xinxhjmohua" || evt.player !== player) {
							return false;
						}
						evt = evt.card.storage.xinxhjmohua;
						return evt.targets?.length && evt.targets.containsSome(...event.targets); */
						const chooseEvt = event.getParent("chooseUseTarget");
						if (!chooseEvt || !chooseEvt.xinxhjmohua || chooseEvt.player !== player) {
							return false;
						}
						const originalEvt = chooseEvt.card.storage?.xinxhjmohua;
						return originalEvt && originalEvt.targets && originalEvt.targets.containsSome(...event.targets);
					},
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						/* const evt = trigger.getParent(2);
						const targets = evt.card.storage.xinxhjmohua.targets.filter(target => trigger.targets.includes(target));
						await player.draw(targets.length); */
						const chooseEvt = trigger.getParent("chooseUseTarget");
						const originalEvt = chooseEvt.card.storage.xinxhjmohua;
						const originalTargets = originalEvt.targets;

						// 计算重合目标的数量
						const overlapCount = originalTargets.filter(target => trigger.targets.includes(target)).length;
						if (overlapCount > 0) {
							game.log(player, "与原目标有", "#y" + overlapCount, "个重合，摸", "#y" + overlapCount, "张牌");
							await player.draw(overlapCount);
						}
					},
				},
			},
		},
		//法正
		xinxhjzhiji: {
			audio: "starzhiji",
			trigger: { player: "phaseZhunbeiBegin" },
			filter(event, player) {
				return player.hasCard(card => _status.connectMode || lib.filter.cardDiscardable(card, player), "h");
			},
			async cost(event, trigger, player) {
				const next = player.chooseToDiscard(get.prompt2(event.skill), [1, Infinity], "allowChooseAll").set("logSkill", "xinxhjzhiji");
				if (_status.auto || !(player === game.me || player.isOnline())) {
					next.complexCard = true;
					next.ai = function (card) {
						const player = get.player();
						switch (get.sgn(player.countCards("h") - 5)) {
							case 1: {
								const num = game.countPlayer(target => target !== player && get.damageEffect(target, player, player) > 0);
								if (ui.selected.cards.length < num) {
									return 8 - get.value(card);
								}
								return 0;
							}
							default:
								return (
									lib.skill.zhiheng.check(card) + (5 - player.countCards("h")) * get.effect(player, { name: "draw" }, player, player)
								);
						}
					};
				}
				event.result = await next.forResult();
			},
			popup: false,
			async content(event, trigger, player) {
				const num = event.cards.length - ((await player.drawTo(5).forResult()).cards || []).length;
				switch (get.sgn(num)) {
					case 1: {
						const result = await player
							.chooseTarget("是否对至多" + num + "名其他角色各造成1点伤害？", lib.filter.notMe, [1, num])
							.set("ai", target => {
								const player = get.player();
								return get.damageEffect(target, player, player);
							})
							.forResult();
						if (result.bool) {
							const targets = result.targets.sortBySeat();
							player.line(targets);
							for (const i of targets) {
								await i.damage();
							}
						}
						break;
					}
					case 0:
						player.addTempSkill("xinxhjzhiji_fuqi");
						break;
					case -1:
						player.addTempSkill("xinxhjzhiji_hand");
						player.addMark("xinxhjzhiji_hand", 2, false);
						break;
				}
			},
			subSkill: {
				fuqi: {
					charlotte: true,
					audio: "starzhiji",
					trigger: { player: "useCard" },
					forced: true,
					content() {
						trigger.baseDamage++;
						trigger.directHit.addArray(game.players);
						game.log(trigger.cards, "不可被响应");

					},
					ai: { directHit_ai: true },
					mark: true,
					intro: { content: "使用牌不可被响应且数值+1" },
				},
				hand: {
					charlotte: true,
					onremove: true,
					mod: { maxHandcard: (player, num) => num + player.countMark("xinxhjzhiji_hand") },
					intro: { content: "手牌上限+#" },
				},
			},
		},
		xinxhjanji: {
			getUsed(player) {
				let history = game.getRoundHistory("useCard"),
					suits = lib.suit.slice();
				const map = history.reduce((map, evt) => {
					const suit = get.suit(evt.card);
					if (!map[suit]) {
						map[suit] = 1;
						suits.add(suit);
					} else {
						map[suit]++;
					}
					return map;
				}, {});
				return [map, suits];
			},
			audio: "staranji",
			trigger: { global: "useCard" },
			/* filter(event, player) {
				 const [map, suits] = get.info("xinxhjanji").getUsed(player),
					min = Math.min(...suits.slice().map(suit => map[suit] || 0));
				return map[get.suit(event.card)] === min; 
				const [map, suits] = get.info("old_staranji").getUsed(player),
					min = Math.min(...suits.slice().map(suit => map[suit]));
				return map[get.suit(event.card)] === min;
			}, */
			filter(event, player) {
				const suit = get.suit(event.card);
				if (!lib.suit.includes(suit)) { return false; }
				const history = game.getRoundHistory("useCard") || [];
				const map = {};
				// 还原“出这张牌之前”的状况
				for (const evt of history) {
					// 一旦在记录里遇到当前正在结算的这张牌，停止统计
					if (evt === event) break;
					const s = get.suit(evt.card);
					if (lib.suit.includes(s)) {
						map[s] = (map[s] || 0) + 1;
					}
				}
				// 找出出牌前的最小值
				let min = Infinity;
				for (const s of lib.suit) {
					const count = map[s] || 0;
					if (count < min) min = count;
				}
				//只要当前花色在出牌前等 最小值（允许并列），就触发
				return (map[suit] || 0) === min;
			},
			forced: true,
			firstDo: true,
			logTarget: "player",
			content() {
				player.draw();
			},
			init(player, skill) {
				const [map] = get.info(skill).getUsed(player);
				if (Object.keys(map).length) {
					player.storage[skill] = map;
					player.markSkill(skill);
				}
			},
			onremove: true,
			intro: {
				content(storage = {}, player) {
					if (!storage) {
						return "当前暂无记录";
					}
					let str = "本轮游戏所有角色使用牌的花色情况：<br>";
					const list = lib.suit.slice();
					const entries = Object.entries(storage).sort((a, b) => list.indexOf(a[0]) - list.indexOf(b[0]));
					for (const entry of entries) {
						str += "<li>" + get.translation(entry[0]) + "：" + entry[1];
					}
					return str;
				},
			},
			ai: { threaten: 2 },
			group: "xinxhjanji_count",
			subSkill: {
				count: {
					charlotte: true,
					trigger: { global: ["useCard1", "roundStart"] },
					filter(event, player, name) {
						return name == "useCard1" || Object.keys(player.storage.xinxhjanji || {}).length;
					},
					firstDo: true,
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						if (event.triggername == "roundStart") {
							delete player.storage.xinxhjanji;
							player.unmarkSkill("xinxhjanji");
						} else {
							const key = get.suit(trigger.card);
							player.storage.xinxhjanji ??= {};
							player.storage.xinxhjanji[key] ??= 0;
							player.storage.xinxhjanji[key]++;
							player.markSkill("xinxhjanji");
						}
					},
				},
			},
		},
		//汉曹操
		xinxhjdingxi: {
			audio: 'oldingxi',
			trigger: { global: "cardsDiscardAfter" },
			filter(event, player) {
				const list = [player.getNext(), player.getPrevious()];
				if (
					!list.some(current => current.isIn()) ||
					!event.cards.filterInD("d").some(card => {
						//return get.is.damageCard(card) && list.some(target => player.canUse(card, target));
						return ['basic', 'trick'].includes(get.type(card)) && list.some(target => player.canUse(card, target));
					})
				) {
					return false;
				}
				const evt = event.getParent();
				if (evt.name != "orderingDiscard") {
					return false;
				}
				const evtx = evt.relatedEvent || evt.getParent();
				return player.hasHistory("useCard", evtxx => {
					if (evtxx.getParent().name === "xinxhjdingxi") {
						return false;
					}
					return evtx.getParent() == (evtxx.relatedEvent || evtxx.getParent()) && ['basic', 'trick'].includes(get.type(evtxx.card));
				});
			},
			async cost(event, trigger, player) {
				const list = [player.getNext(), player.getPrevious()];
				const cards = trigger.cards.filterInD("d").filter(card => ['basic', 'trick'].includes(get.type(card)));
				const count = game.countPlayer(current => current !== player);
				if (count == 1) {
					const target = player.getPrevious();
					event.result = await player
						.chooseButton([get.prompt2(event.skill, target), cards])
						.set("filterButton", button => {
							const player = get.player(),
								target = get.event().target;
							return player.canUse(button.link, target);
						})
						.set("target", target)
						.set("ai", button => {
							const player = get.player(),
								target = get.event().target;
							return get.effect(target, button.link, player, player);
						})
						.forResult();
					if (event.result.bool) {
						event.result.cards = event.result.links;
						event.result.targets = [target];
					}
				} else {
					let result = await player
						.chooseButtonTarget({
							createDialog: [
								`${get.prompt2(event.skill)}`,
								cards],
							cards: cards,
							filterTarget(card, player, target) {
								return get.event().list.includes(target);
							},
							filterButton(button) {
								const player = get.player();
								const list = get.event().list;
								return list.some(target => player.canUse(button.link, target));
							},
							ai1(button) {
								return get.value(button.link);
							},
							ai2(target) {
								//return get.effect(target, button.link, player, player);
								return get.damageEffect(target, player, player);
							},
						})
						.set('list', list)
						.forResult();
					if (result.bool && result.targets && result.links) {
						event.result = {
							bool: true,
							targets: result.targets,
							cards: result.links
						};
					}
				}
			},
			async content(event, trigger, player) {
				player.$gain2(event.cards, false);
				await game.delayx();
				const useCardEvent = player.useCard(event.cards[0], event.targets[0], false);
				await useCardEvent;
				const cards = useCardEvent.cards.filterInD("d");
				if (cards.length) {
					const next = player.addToExpansion(cards, "gain2");
					next.gaintag.add("xinxhjdingxi");
					await next;
				}
			},
			intro: {
				content: "expansion",
				markcount: "expansion",
			},
			onremove(player, skill) {
				const cards = player.getExpansions(skill);
				if (cards.length) {
					player.loseToDiscardpile(cards);
				}
			},
			group: "xinxhjdingxi_biyue",
			subSkill: {
				biyue: {
					audio: "oldingxi",
					trigger: { player: "phaseJieshuBegin" },
					forced: true,
					locked: false,
					filter(event, player) {
						return player.countExpansions("xinxhjdingxi") > 0;
					},
					async content(event, trigger, player) {
						await player.draw(player.countExpansions("xinxhjdingxi"));
					},
				},
			},
		},
		xinxhjnengchen: {
			audio: 'olnengchen',
			trigger: { player: "damageEnd" },
			filter(event, player) {
				return event.card && player.getExpansions("xinxhjdingxi").some(card => card.name === event.card.name);
			},
			forced: true,
			async content(event, trigger, player) {
				//const cards = player.getExpansions("xinxhjdingxi").filter(card => card.name === trigger.card.name);
				//player.gain(cards.randomGet(), player, "give");
				const card = get.cardPile(card => get.name(card) == get.name(trigger.card));
				if (card) {
					await player.gain(card, "gain2");
				}
				//await player.draw();
			},
			ai: { combo: "xinxhjdingxi" },
		},
		xinxhjhuojie: {
			audio: 'olhuojie',
			trigger: { player: "phaseUseBegin" },
			filter(event, player) {
				return player.countExpansions("xinxhjdingxi") > game.players.length + game.dead.length;
			},
			forced: true,
			async content(event, trigger, player) {
				let usenum = player.getExpansions("xinxhjdingxi").length;
				let num = 1;
				while (num > 0) {
					num--;
					const next = player.executeDelayCardEffect("shandian");
					await next;
					if (player.hasHistory("damage", evt => evt.getParent(2) == next)) {
						const cards = player.getExpansions("xinxhjdingxi");
						if (cards.length) {
							while (cards.some(card => player.hasUseTarget(card))) {
								const result1 = await player.chooseCardButton(`祸结：选择要使用的牌`, cards, true)
									.set('filterButton', button => {
										return get.player().hasUseTarget(button.link);
									})
									.set("ai", button => {
										return get.player().getUseValue(button.link);
									}).forResult();
								if (result1?.bool && result1.links?.length > 0) {
									const card = result1.links[0];
									cards.remove(card);
									player.$gain2(card, false);
									await game.delayx();
									/* let xcard = get.autoViewAs(
										{
											name: card.name,
											cards: [card],
											storage: { xinxhjdingxix: true },
										},
										card
									);
									await player.chooseUseTarget(xcard, true, false); */
									await player.chooseUseTarget(card, true, false);
								}
								else {
									break;
								}
								break;
							}
						}
					}
				}
			},
			ai: {
				combo: "xinxhjdingxi",
				neg: true,
			},
		},
		//新杀夏侯玄
		xinxhjboxuan: {
			audio: 'dcboxuan',
			trigger: { player: "useCardAfter" },
			filter(event, player) {
				if (!event.targets?.length || !event.cards?.length) {
					return false;
				}
				/* if (!event.targets?.some(target => target != player) && !player.storage.xinxhjboxuan) {
					return false;
				} */
				return player.hasHistory("lose", evt => {
					const evtx = evt.relatedEvent || evt.getParent();
					if (evtx != event) {
						return false;
					}
					return evt.getl(player)?.hs?.length;
				});
			},
			frequent: true,
			check: () => true,
			async content(event, trigger, player) {
				const cards = get.bottomCards(3, true);
				await player
					.showCards(cards, `${get.translation(player)}发动了【博玄】`)
					.set("log", (cards, player) => [player, "展示了牌堆底的", cards]);
				const list = ["cardNameLength", "suit", "type2"].map(attri => cards.some(card => get[attri](trigger.card) == get[attri](card)));
				if (list[0]) {
					await player.draw();
				}
				if (
					list[1] &&
					game.hasPlayer(target => {
						return target.countDiscardableCards(player, "he") && target != player;
					})
				) {
					const result = await player
						.chooseTarget(`博玄：你可弃置一名其他角色一张牌`, (card, player, target) => {
							return target.countDiscardableCards(player, "he") && target != player;
						})
						.set("ai", target => get.effect(target, { name: "guohe_copy2" }, get.player(), get.player()))
						.forResult();
					if (result?.targets) {
						player.line(result.targets);
						await player.discardPlayerCard(result.targets[0], "he", true);
					}
				}
				if (list[2] && cards.some(card => player.hasUseTarget(card, false, true))) {
					const result = await player
						.chooseCardButton(`博玄：你可以使用一张展示牌`, cards)
						.set("filterButton", button => get.player().hasUseTarget(button.link, false, true))
						.set("ai", button => get.player().getUseValue(button.link))
						.forResult();
					if (result?.links) {
						const card = result.links[0];
						if (player.hasUseTarget(card, false, true)) {
							await player.chooseUseTarget(card, true, 'nodistance');
						}
					}
				}
				if (player.storage.xinxhjboxuan) {
					const put = trigger.cards.filterInD("od");
					if (!put.length) return;
					const result = await player
						.chooseBool()
						.set("createDialog", [`博玄：是否将这些牌置于牌堆底`, put])
						.set("ai", () => Math.random() > 0.5)
						.forResult();
					if (result?.bool) {
						game.log(player, "将", put, "置于牌堆底");
						await game.cardsGotoPile(put);
					}
				}
			},
		},
		xinxhjboxuan_rewrite: {
			//空技能，博玄修改后
		},
		xinxhjxinxhjyizheng: {
			audio: 'dcxinxhjyizheng',
			trigger: { player: ["phaseBegin"] }, //, "phaseEnd"
			filter(event, player) {
				return (
					player.countCards("h") &&
					game.hasPlayer(target => {
						return target != player && target.countCards("h");
					})
				);
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseTarget(get.prompt2(event.skill), [1, player.maxHp], (card, player, target) => {
						return target != player && target.countCards("h");
					})
					.set("ai", target => {
						if (player.hp == 1) {
							return 0;
						}
						return -get.attitude(get.player(), target);
					})
					.forResult();
			},
			async content(event, trigger, player) {
				const targets = [player].concat(event.targets).sortBySeat();
				//先选牌
				let showEvent = player
					.chooseCardOL(targets, "议政：请选择要展示的牌", true)
					.set("ai", function (card) {
						return -get.value(card);
					})
					.set("source", player);
				showEvent.aiCard = function (target) {
					const hs = target.getCards("h");
					return { bool: true, cards: [hs.randomGet()] };
				};
				showEvent._args.remove("glow_result");
				const result = await showEvent.forResult();
				const cards = [];
				for (var i = 0; i < targets.length; i++) {
					cards.push(result[i].cards[0]);
				}
				await player
					.showCards(cards, `${get.translation(player)} 发动了【${get.translation(event.name)}】`, false)
					.set("multipleShow", true)
					.set("customButton", button => {
						const target = get.owner(button.link);
						if (target) {
							button.node.gaintag.innerHTML = target.getName();
						}
					})
					.set("delay_time", targets.length * 1.5);
				if (cards.map(card => get.type2(card)).unique().length == 1) {
					player.popup("洗具");
					const result = await player
						.chooseTarget(true)
						.set("createDialog", [`议政：令一名角色获得这些牌`, cards])
						.set("ai", target => get.attitude(get.player(), target))
						.forResult();
					if (result?.targets) {
						const target = result.targets[0];
						player.line(target);
						let gainEvent = target.gain(cards);
						gainEvent.set(
							"givers",
							targets.filter(i => i != target)
						);
						gainEvent.set("animate", function (event) {
							const player = event.player,
								cards = event.cards,
								givers = event.givers;
							for (let i = 0; i < givers.length; i++) {
								givers[i].$give(cards[i], player);
							}
							return 500;
						});
						await gainEvent;
					}
				} else {
					player.popup("杯具");
					await game
						.loseAsync({
							lose_list: targets.map((target, index) => {
								return [target, [cards[index]]];
							}),
							discarder: player,
						})
						.setContent("discardMultiple");
				}
			},
		},
		xinxhjguilin: {
			audio: 'dcguilin',
			derivation: ["xinxhjboxuan_rewrite"],
			limited: true,
			unique: true,
			skillAnimation: true,
			animationColor: "thunder",
			enable: "phaseUse",
			trigger: { player: "dying" },
			filter(event, player) {
				if (event.name == "dying") {
					return player.isDying();
				}
				return true;
			},
			async content(event, trigger, player) {
				player.awakenSkill(event.name);
				const num = player.getDamagedHp();
				await player.recover(num);
				//await player.draw(num);
				await player.removeSkills("xinxhjxinxhjyizheng");
				if (player.hasSkill("xinxhjboxuan", null, null, false)) {
					player.storage.xinxhjboxuan = true;
				}
				game.log(player, `修改了〖博玄〗`);
			},
			ai: {
				order: 10,
				result: {
					player: player => get.recoverEffect(player, player, player),
				},
			},
		},
		//新谋郭嘉
		xinxhjxianmou: {
			mark: true,
			marktext: "☯",
			zhuanhuanji(player, skill) {
				player.storage[skill] = !player.storage[skill];
				player.changeSkin({ characterName: "xinxhj_yj_sb_guojia" }, "xinxhj_yj_sb_guojia" + (player.storage[skill] ? "_shadow" : ""));
			},
			intro: {
				content(storage) {
					if (!storage) {
						return "你失去过牌的回合结束时，你可以观看牌堆顶五张牌并获得至多X张牌（X为本回合失去牌数）";
					}
					return "你失去过牌的回合结束时，你可以观看一名角色手牌并获得其至多X张牌，若获得X张牌则当前回合角色进行一次【闪电】判定（X为你本回合失去牌数）";
				},
			},
			audio: 'xianmou',
			audioname: ["yj_sb_guojia_shadow"],
			trigger: {
				global: "phaseEnd",
			},
			filter(event, player) {
				return player.getHistory("lose", evt => evt.cards2 && evt.cards2.length).length;
			},
			getNum(player) {
				let num = 0;
				player.getHistory("lose", evt => {
					if (evt.cards2) {
						num += evt.cards2.length;
					}
				});
				/* game.countPlayer(current => {
					if (current.hasHistory("lose", evt => {
						if (evt.cards2) {
							num += evt.cards2.length;
						}
					}
					));
				}); */
				/* game.countPlayer(current => {
					if (current === player || current !== _status.currentPhase) {
						const history = current.getHistory("lose");
						for (const evt of history) {
							if (evt.cards2) {
								num += evt.cards2.length;
							}
						}
					}
				}); */
				return num;
			},
			async cost(event, trigger, player) {
				let num = get.info(event.skill)?.getNum(player);
				if (player.storage[event.skill]) {
					event.result = await player
						.chooseTarget(get.prompt(event.skill), `观看一名角色手牌并获得其至多${num}张牌`, function (card, player, target) {
							return target.countCards("he");
						})
						.set("ai", (target) => {
							const player = _status.event.player;
							return get.effect(target, { name: "shunshou_copy2" }, player, player) * target.countCards('he');
						})
						.forResult();
				} else {
					event.result = await player.chooseBool(get.prompt(event.skill), `观看牌堆顶五张牌并获得至多${num}张牌`).forResult();
				}
				event.result.cost_data = num;
			},
			async content(event, trigger, player) {
				let num = event.cost_data;
				player.changeZhuanhuanji(event.name);
				if (player.storage[event.name]) {
					player.addAdditionalSkills(event.name, []);
					let cards = game.cardsGotoOrdering(get.cards(5)).cards;
					const result = await player
						.chooseButton([`是否获得至多${num}张牌？`, cards], [1, num])
						.set("ai", function (button) {
							/* if (ui.selected.buttons.length + 1 >= _status.event.maxNum) {
								return 0;
							} */
							return get.value(button.link);
						})
						.set("maxNum", num)
						.forResult();
					if (result.bool) {
						await player.gain(result.links, "gain2");
						cards.removeArray(result.links);
					}
					await game.cardsGotoPile(cards.reverse(), "insert");
					//await player.addSkills('new_reyiji');
					/* if (!result.bool || result.links.length < num) {
						//await player.addAdditionalSkills(event.name, get.info(event.name)?.derivation);
						await player.addSkills('new_reyiji');
					} */
				} else {
					const target = event.targets[0];
					const result = await player
						//.discardPlayerCard(target, "he", `是否弃置${get.translation(target)}至多${num}张牌?`, [1, num], "visible")
						.gainPlayerCard(target, "he", `是否获得${get.translation(target)}至多${num}张牌?`, [1, num], "visible")
						.set("ai", function (button) {
							if (ui.selected.buttons.length + 1 >= _status.event.maxNum && player == _status.currentPhase) {
								return 5 - get.value(button.link);
							}
							return get.value(button.link);
						})
						.set("maxNum", num)
						.forResult();
					if (result?.bool && result.links?.length >= num) {
						if (_status.currentPhase) {
							await _status.currentPhase.executeDelayCardEffect("shandian");
						}
					}
				}
			},
			//derivation: "new_reyiji",
			group: "xinxhjxianmou_change",
			subSkill: {
				change: {
					audio: "xianmou",
					audioname: ["yj_sb_guojia_shadow"],
					trigger: {
						global: "phaseBefore",
						player: "enterGame",
					},
					filter(event, player) {
						return event.name != "phase" || game.phaseNumber == 0;
					},
					prompt2(event, player) {
						return "切换【先谋】为状态" + (player.storage.xianmou ? "阳" : "阴");
					},
					check: () => Math.random() > 0.5,
					content() {
						player.changeZhuanhuanji("xinxhjxianmou");
					},
				},
			},
		},
		xinxhjlunshi: {
			audio: 'lunshi',
			audioname: ["yj_sb_guojia_shadow"],
			position: "hse",
			enable: "chooseToUse",
			filter(event, player) {
				if (!player.countCards("hs")) {
					return false;
				}
				if (player.countCards("h", { color: "black" }) != player.countCards("h", { color: "red" })) {
					return false;
				}
				if (event.type != "wuxie") {
					return false;
				}
				let info = event.info_map;
				if (!info || get.type(info.card) != "trick") {
					return false;
				}
				return info.player != info.target;
			},
			filterCard: true,
			viewAs: {
				name: "wuxie",
			},
			viewAsFilter(player) {
				if (!player.countCards("hes")) {
					return false;
				}
				if (player.countCards("h", { color: "black" }) != player.countCards("h", { color: "red" })) {
					return false;
				}
				return true;
			},
			prompt: "将一张手牌当无懈可击使用",
			check(card) {
				return 8 - get.value(card);
			},
			group: "xinxhjlunshi_nowuxie",
			subSkill: {
				nowuxie: {
					trigger: {
						player: "useCard",
					},
					forced: true,
					locked: false,
					popup: false,
					filter(event, player) {
						return event.card.name == "wuxie" && event.skill && event.skill == "xinxhjlunshi";
					},
					content() {
						trigger.directHit.addArray(game.players);
					},
				},
			},
		},
		//谋沮授
		xinxhjzuojun: {
			audio: 'dcsbzuojun',
			enable: "phaseUse",
			usable: 1,
			filterTarget: true,
			async content(event, trigger, player) {
				const target = event.targets[0];
				const result = (await target.draw(3).forResult()).cards;
				const { index } = await target
					.chooseControl()
					.set("choiceList", [
						`${get.translation(result)}不能被你使用且不计入你的手牌上限`,
						`失去1点体力，再摸一张牌并使用其中任意张牌`,
					])
					.set("ai", () => {
						const player = get.player(),
							cards = get.event().cards;
						let eff = get.effect(player, { name: "losehp" }, player, player) + get.effect(player, { name: "draw" }, player, player);
						for (const card of cards) {
							eff += player.getUseValue(card);
						}
						return eff > 6 ? 1 : 0;
					})
					.set("cards", result)
					.forResult();
				if (index == 0) {
					target.addGaintag(result, "xinxhjzuojun_tag");
					target.addSkill("xinxhjzuojun_effect");
					target
						.when({ player: "phaseBegin" }, false)
						.filter(evt => evt != event.getParent("phase"))
						.assign({
							firstDo: true,
						})
						.step(async (event, trigger, player) => {
							player.removeGaintag("xinxhjzuojun_tag", result);
							if (!player.hasCard(card => card.hasGaintag("xinxhjzuojun_tag"))) {
								player.removeSkill("xinxhjzuojun_effect");
							}
						})
						.finish();
				} else {
					await target.loseHp();
					const result2 = (await target.draw().forResult()).cards;
					let cards = result.slice().concat(result2);
					while (cards.some(i => get.owner(i) == target && target.hasUseTarget(i))) {
						const result = await target
							.chooseToUse(function (card, player, event) {
								if (get.itemtype(card) != "card" || !get.event().cards.includes(card)) {
									return false;
								}
								return lib.filter.filterCard.apply(this, arguments);
							}, "佐军：是否使用其中的一张牌？")
							.set("cards", cards)
							.set("addCount", false)
							.forResult();
						if (result.bool) {
							cards.removeArray(result.cards);
							await game.delayx();
						} else {
							break;
						}
					}
					/* cards = cards.filter(i => get.owner(i) == target);
					if (cards.length) {
						await target.modedDiscard(cards);
					} */
				}
			},
			ai: {
				order: 10,
				result: {
					target: 1,
				},
			},
			subSkill: {
				tag: {},
				effect: {
					charlotte: true,
					onremove(player) {
						player.removeGaintag("xinxhjzuojun_tag");
					},
					mod: {
						ignoredHandcard(card, player) {
							if (card.hasGaintag("xinxhjzuojun_tag")) {
								return true;
							}
						},
						cardDiscardable(card, player, name) {
							if (name == "phaseDiscard" && card.hasGaintag("xinxhjzuojun_tag")) {
								return false;
							}
						},
						cardEnabled(card, player) {
							if (card.cards?.some(i => i.hasGaintag("xinxhjzuojun_tag"))) {
								return false;
							}
						},
						cardSavable(card, player) {
							if (card.cards?.some(i => i.hasGaintag("xinxhjzuojun_tag"))) {
								return false;
							}
						},
					},
				},
			},
		},
		xinxhjmuwang: {
			audio: 'dcsbmuwang',
			trigger: {
				player: "loseAfter",
				global: ["cardsDiscardAfter", "loseAsyncAfter", "equipAfter"],
			},
			forced: true,
			filter(event, player) {
				if (player.getHistory("useSkill", evt => evt.skill == "xinxhjmuwang").length) {
					return false;
				}
				const filter = card => ["basic", "trick"].includes(get.type(card));
				if (event.name != "cardsDiscard") {
					return event.getd(player, "cards2").filter(filter).length > 0;
				} else {
					if (event.cards.filterInD("d").filter(filter).length <= 0) {
						return false;
					}
					const evt = event.getParent();
					if (evt.name != "orderingDiscard") {
						return false;
					}
					const evtx = evt.relatedEvent || evt.getParent();
					if (evtx.player != player) {
						return false;
					}
					return player.hasHistory("lose", evtxx => {
						return evtx == (evtxx.relatedEvent || evtxx.getParent());
					});
				}
			},
			async content(event, trigger, player) {
				let cards;
				if (trigger.name != "cardsDiscard") {
					cards = trigger.getd(player, "cards2");
				} else {
					cards = trigger.cards.filterInD("d");
				}
				cards = cards.filter(card => ["basic", "trick"].includes(get.type(card)));
				if (cards.length) {
					const next = player.gain(cards.randomGet(), "gain2");
					next.gaintag.add("xinxhjmuwang_tag");
					await next;
					player.addTempSkill("xinxhjmuwang_lose");
				}
			},
			subSkill: {
				tag: {},
				lose: {
					charlotte: true,
					onremove(player) {
						player.removeGaintag("xinxhjmuwang_tag");
					},
					trigger: {
						player: "loseAfter",
						global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
					},
					filter(event, player) {
						if (!player.countCards("he")) {
							return false;
						}
						const evt = event.getl(player);
						if (!evt || !evt.cards2 || !evt.cards2.length) {
							return false;
						}
						if (event.name == "lose") {
							return evt.cards2.some(card => (evt.gaintag_map[card.cardid] || []).includes("xinxhjmuwang_tag"));
						}
						return player.hasHistory("lose", evt => {
							if (event != evt.getParent()) {
								return false;
							}
							return evt.cards2.some(card => (evt.gaintag_map[card.cardid] || []).includes("xinxhjmuwang_tag"));
						});
					},
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						/* if (player.countCards("he")) {
							await player.chooseToDiscard("he", true);
						} */
						player.draw()
					},
				},
			},
		},
		//手杀黄祖
		xinxhjmbchizhang: {
			mod: {
				targetInRange(card, player, target) {
					if (get.is.damageCard(card)) {
						return true;
					}
				},
			},
			locked: false,
			audio: "mbchizhang",
			trigger: { player: "useCardToPlayered" },
			filter(event, player) {
				return (
					event.isFirstTarget &&
					get.is.damageCard(event.card) &&
					player.countDiscardableCards(player, "h") &&
					player.hasHistory("lose", evt => {
						const evtx = evt.relatedEvent || evt.getParent();
						return evtx == event.getParent() && evt.hs?.length;
					})
				);
			},
			async cost(event, trigger, player) {
				event.result = await player
					.chooseToDiscard(get.prompt2(event.skill), [1, Infinity], "chooseonly")
					.set("ai", card => {
						const suits = ui.selected.cards?.map(card => get.suit(card, get.player())).unique();
						if (suits?.includes(get.suit(card, get.player()))) {
							return 0;
						}
						return 6 - get.value(card);
					})
					.forResult();
			},
			logTarget(event, player) {
				return game.filterPlayer(target => target != player);
			},
			async content(event, trigger, player) {
				const cards = event.cards,
					colors = cards.map(card => get.color(card)).unique(),
					targets = game.filterPlayer(target => target != player);
				await player.discard(cards);
				targets.forEach(target => target.addTempSkill(event.name + "_global"));
				trigger.card.storage ??= {};
				trigger.card.storage.xinxhjmbchizhang = [targets, colors];
			},
			ai: {
				unequip: true,
				"unequip_ai": true,
				skillTagFilter(player, tag, arg) {
					if (tag == "unequip" && !get.is.damageCard(arg)) {
						return false;
					}
					if (tag == "unequip_ai" && (!arg)) {
						return false;
					}
				},
			},
			subSkill: {
				global: {
					charlotte: true,
					mod: {
						cardEnabled(card, player) {
							let evt = get.event();
							if (evt.name != "chooseToUse") {
								evt = evt.getParent("chooseToUse");
							}
							if (!evt?.respondTo || !evt.respondTo[1]?.storage?.xinxhjmbchizhang) {
								return;
							}
							const color = get.color(card, player),
								colors = evt.respondTo[1].storage.xinxhjmbchizhang[1],
								targets = evt.respondTo[1].storage.xinxhjmbchizhang[0];
							if (color === "unsure" || !targets.includes(player)) {
								return;
							}
							if (colors.includes(color)) {
								return false;
							}
						},
						cardRespondable(card, player) {
							let evt = get.event();
							if (evt.name != "chooseToRespond") {
								evt = evt.getParent("chooseToRespond");
							}
							if (!evt?.respondTo || !evt.respondTo[1]?.storage?.xinxhjmbchizhang) {
								return;
							}
							const color = get.color(card, player),
								colors = evt.respondTo[1].storage.xinxhjmbchizhang[1],
								targets = evt.respondTo[1].storage.xinxhjmbchizhang[0];
							if (color === "unsure" || !targets.includes(player)) {
								return;
							}
							if (colors.includes(color)) {
								return false;
							}
						},
					},
				},
			},
		},
		xinxhjmbduanyang: {
			audio: "mbduanyang",
			logAudio: index => (typeof index === "number" ? "mbduanyang" + index + ".mp3" : 2),
			trigger: {
				player: "loseAfter",
				global: ["loseAsyncAfter", "equipAfter", "addJudgeAfter", "gainAfter", "addToExpansionAfter"],
			},
			filter(event, player) {
				if (event.getParent().name == "useCard") {
					return false;
				}
				return event.getl(player)?.hs?.some(card => get.is.damageCard(card, false) && !get.owner(card));
			},
			async content(event, trigger, player) {
				const cards = trigger
					.getl(player)
					.hs.filter(card => get.is.damageCard(card, false) && !get.owner(card))
				//.randomGet();
				await player.addToExpansion(cards, "gain2").set("gaintag", ["xinxhjmbduanyang"]);
			},
			intro: {
				markcount: "expansion",
				content: "expansion",
			},
			group: ["xinxhjmbduanyang_damage", "xinxhjmbduanyang_use"],
			subSkill: {
				use: {
					audio: ["mbduanyang1.mp3", "mbduanyang2.mp3"],
					charlotte: true,
					trigger: {
						global: "phaseEnd",
					},
					filter(event, player) {
						return player.getExpansions("xinxhjmbduanyang").length;
					},
					forced: true,
					async content(event, trigger, player) {
						for (const card of player.getExpansions("xinxhjmbduanyang")) {
							if (!player.hasUseTarget(card, true, false)) {
								continue;
							}
							player.$gain2(card);
							const sha = get.autoViewAs(card, [card]);
							//sha.storage ??= {};
							sha.storage.xinxhjmbduanyang = true;
							await player.chooseUseTarget(sha, [card], true, false);
						}
						await player.loseToDiscardpile(player.getExpansions("xinxhjmbduanyang"));
					},
				},
				damage: {
					popup: false,
					trigger: { source: "damageSource" },
					filter(event, player) {
						const target = event.player;
						return (
							event.card?.storage?.xinxhjmbduanyang &&
							event.card?.name == "sha" &&
							target.isIn() &&
							target.countDiscardableCards(player, "hej") > 0
						);
					},
					async cost(event, trigger, player) {
						const target = trigger.player;
						event.result = await player
							.discardPlayerCard(get.prompt2(event.skill, target), target, "hej", [1, 2])
							.forResult();
					},
					logTarget: "player",
					async content(event, trigger, player) {
						const target = trigger.player;
						player.logSkill("mbduanyang", target, null, null, [3]);
						await player.draw(4);
					},
				},
			},
		},
		//新杀谋吕蒙
		xinxhjdcsbhengye: {
			audio: "ext:永夜之境/audio:2",
			audioname: ["xinxhj_dc_sb_lvmeng_shadow"],
			trigger: {
				source: ["damageSource"],
				player: ["phaseDrawBegin2", 'damageAfter'],
				global: "phaseBegin",
			},
			init(player, skill) {
				player.setStorage(skill, [0, 0, 0, 0]);
				player.addTip(skill, `${get.translation(skill)} ${player.getStorage(skill).join(" ")}`);
			},
			onremove(player, skill) {
				player.setStorage(skill, [0, 0, 0, 0]);
				player.removeTip(skill);
			},
			forced: true,
			filter(event, player) {
				const list = player.getStorage("xinxhjdcsbhengye", [0, 0, 0, 0]);
				if (event.name == "phase") {
					return event.player == player && list.some(num => num >= 3);
				}
				if (event.name == "phaseDraw") {
					return !event.numFixed && list[0] > 0;
				}
				/*if (!event.hasNature()) {
					return false;
				}*/
				return list.some(num => num < 5);
			},
			async content(event, trigger, player) {
				const skill = event.name;
				/* if (trigger.name == "die") {
					get.info(skill).init(player, skill);
					return;
				} */
				if (trigger.name == "phase") {
					await player.recover();
					return;
				}
				const list = player.getStorage(skill, [0, 0, 0, 0]);
				if (trigger.name == "phaseDraw") {
					trigger.num += list[0];
					return;
				}
				const result = await player
					.chooseButton(
						[
							"横野：令一项数值+1（至多+5）",
							[
								[0, "摸牌阶段摸牌数"],
								[1, "出牌阶段出杀次数"],
								[2, "手牌上限"],
								[3, "攻击范围"],
							].map(i => [[i], "tdnodes"]),
							[
								dialog => {
									dialog.buttons.forEach(i => {
										i.style.setProperty("width", "200px", "important");
										i.style.setProperty("text-align", "center", "important");
									});
								},
								"handle",
							],
						],
						true
					)
					.set("filterButton", button => {
						const { link } = button,
							{ player, numList } = get.event();
						return numList[link] < 5;
					})
					.set("numList", list)
					.set("ai", button => {
						const { link } = button,
							{ player, numList } = get.event();
						if (link == 1) {
							if (
								player.countCards("hs", card => {
									if (get.name(card) != "sha") {
										return false;
									}
									return player.hasValueTarget(card, null, false) && !player.hasValueTarget(card);
								})
							) {
								return 3;
							}
							return 0;
						}
						return 3.1 - link;
					})
					.forResult();
				if (result?.bool) {
					for (let i = 0; i < list.length; i++) {
						if (result.links?.length && !result.links.includes(i)) {
							continue;
						}
						list[i] = Math.min(5, list[i] + 1);
					}
					player.setStorage(skill, list);
					player.addTip(skill, `${get.translation(skill)} ${player.getStorage(skill).join(" ")}`);
					if (list.some(num => num >= 5)) {
						player.changeSkin({ characterName: "xinxhj_dc_sb_lvmeng" }, "xinxhj_dc_sb_lvmeng_shadow");
					}
				}
			},
			mod: {
				maxHandcard(player, num) {
					const list = player.getStorage("xinxhjdcsbhengye", [0, 0, 0, 0]);
					return num + list[2];
				},
				attackRange(player, num) {
					const list = player.getStorage("xinxhjdcsbhengye", [0, 0, 0, 0]);
					return num + list[3];
				},
				cardUsable(card, player, num) {
					if (card.name != "sha") {
						return;
					}
					const list = player.getStorage("xinxhjdcsbhengye", [0, 0, 0, 0]);
					return num + list[1];
				},
			},
		},
		xinxhjdcsbyingbo: {
			audio: "ext:永夜之境/audio:2",
			audioname: ["xinxhj_dc_sb_lvmeng_shadow"],
			trigger: { player: "useCard" },
			filter(event, player) {
				return get.is.damageCard(event.card);
			},
			forced: true,
			async content(event, trigger, player) {
				/* if (
					game.getRoundHistory("useCard",
						evt => {
							return evt.card.name == trigger.card.name && evt != trigger;
						},
						0,
						trigger
					).length
				){ */
				const hasUsed =
					//game.players.concat(game.dead).some(p => {
					game.findPlayer2(p => {
						return p.getRoundHistory(
							"useCard",
							evt => {
								return evt.card.name == trigger.card.name && evt != trigger;
							},
							0,
							null,
							trigger
						).length > 0;
					});
				if (hasUsed) {
					player.markAuto("xinxhjdcsbyingbo_fire", trigger.card);
					player.addTempSkill("xinxhjdcsbyingbo_fire");
				} else {
					trigger.directHit.addArray(game.players);
					player
						.when("useCardAfter")
						.filter(evt => evt == trigger)
						.step(async (event, trigger, player) => {
							if (!game.hasPlayer(current => current != player)) {
								return;
							}
							const cards = trigger.cards?.filterInD();
							if (!cards?.length) {
								return;
							}
							const result = await player
								.chooseTarget(`英博：是否将${get.translation(cards)}交给一名其他角色？`, lib.filter.notMe)
								.set("ai", target => {
									const { player, cardx } = get.event();
									return cardx.reduce((sum, card) => {
										return sum + get.value(card, target) * get.attitude(player, target);
									}, 0);
								})
								.set("cardx", cards)
								.forResult();
							if (result?.bool && result.targets?.length) {
								const target = result.targets[0];
								player.logSkill("xinxhjdcsbyingbo", target);
								await target.gain(cards, "gain2");
							}
						});
				}
			},
			subSkill: {
				fire: {
					charlotte: true,
					onremove: true,
					trigger: { source: "damageBegin1" },
					filter(event, player) {
						if (!event.card || !event.notLink()) {
							return false;
						}
						return player.getStorage("xinxhjdcsbyingbo_fire").includes(event.card);
					},
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						game.setNature(trigger, "fire");
						trigger.num++;
					},
				},
			},
		},
		//司马师
		xinxhjdcsanshi: {
			audio: "dcsanshi",
			trigger: {
				global: "phaseBefore",
				player: "enterGame",
			},
			forced: true,
			filter(event, player) {
				return event.name != "phase" || game.phaseNumber == 0;
			},
			group: ["xinxhjdcsanshi_gain", "xinxhjdcsanshi_directHit"],
			async content(event, trigger, player) {
				const recordedNumbers = [];
				let num = get.rand(0, ui.cardPile.childNodes.length - 1);
				for (let i = 0; i < ui.cardPile.childNodes.length; i++) {
					let j = i + num;
					if (j >= ui.cardPile.childNodes.length) {
						j -= ui.cardPile.childNodes.length;
					}
					const card = ui.cardPile.childNodes[j],
						number = get.number(card, false);
					if (!recordedNumbers.includes(number)) {
						recordedNumbers.add(number);
						card.storage.xinxhjdcsanshi = true;
						num = get.rand(0, ui.cardPile.childNodes.length - 1);
					}
				}
				player.addSkill("xinxhjdcsanshi_mark");
			},
			subSkill: {
				gain: {
					audio: "dcsanshi",
					trigger: { global: "phaseEnd" },
					filter(event, player) {
						return game.hasGlobalHistory("cardMove", evt => {
							if (evt.name == "lose") {
								if (evt.position !== ui.discardPile) {
									return false;
								}
							} else if (evt.name !== "cardsDiscard") {
								return false;
							}
							if (lib.skill.xinxhjdcsanshi_gain.notUseOrRespond(evt, player)) {
								return evt.cards.some(card => {
									return card.storage.xinxhjdcsanshi && get.position(card) === "d";
								});
							}
							return false;
						});
					},
					forced: true,
					notUseOrRespond(event, player) {
						if (event.name !== "cardsDiscard") {
							return true;
						}
						const evtx = event.getParent();
						if (evtx.name !== "orderingDiscard") {
							return true;
						}
						const evt2 = evtx.relatedEvent || evtx.getParent();
						return !["useCard", "respond"].includes(evt2.name) || evt2.player !== player;
					},
					async content(event, trigger, player) {
						const cards = [];
						game.checkGlobalHistory("cardMove", evt => {
							if (evt.name == "lose") {
								if (evt.position !== ui.discardPile) {
									return false;
								}
							} else if (evt.name !== "cardsDiscard") {
								return false;
							}
							if (lib.skill.xinxhjdcsanshi_gain.notUseOrRespond(evt, player)) {
								cards.addArray(
									evt.cards.filter(card => {
										return card.storage.xinxhjdcsanshi && get.position(card) === "d";
									})
								);
							}
						});
						if (cards.length) {
							player.gain(cards, "gain2");
						}
					},
				},
				directHit: {
					audio: "dcsanshi",
					trigger: { player: "useCard" },
					forced: true,
					filter(event, player) {
						return (
							event.cards &&
							event.cards.some(card => {
								return card.storage.xinxhjdcsanshi;
							})
						);
					},
					async content(event, trigger, player) {
						trigger.directHit.addArray(game.filterPlayer());
						game.log(trigger.card, "不可被响应");
					},
				},
				mark: {
					trigger: {
						player: "gainEnd",
						global: "loseAsyncEnd",
					},
					forced: true,
					popup: false,
					silent: true,
					lastDo: true,
					filter(event, player) {
						if (!["xinxhjdcsanshi", "xinxhjdcchenlve"].every(skill => player.hasSkill(skill, null, false, false))) {
							return false;
						}
						const cards = event.getg(player);
						if (!cards.length) {
							return false;
						}
						return cards.some(card => card.storage.xinxhjdcsanshi);
					},
					async content(event, trigger, player) {
						var cards = trigger.getg(player);
						if (cards.length) {
							cards = cards.filter(card => card.storage.xinxhjdcsanshi);
							player.addGaintag(cards, "xinxhjdcsanshi_tag");
						}
					},
				},
			},
			ai: {
				threaten: 3,
			},
		},
		xinxhjdczhenrao: {
			audio: "dczhenrao",
			trigger: { global: "useCardToPlayered" },
			filter(event, player) {
				if (
					(() => {
						if (event.player === player) {
							if (!event.isFirstTarget) {
								return false;
							}
							return event.targets.some(target => target !== player);
						}
						return event.target === player;
					})()
				) {
					return event.targets.concat(event.player).some(target => {
						return target.countCards("h") > player.countCards("h") && !player.getStorage("xinxhjdczhenrao").includes(target);
					});
				}
				return false;
			},
			direct: true,
			async content(event, trigger, player) {
				const result = await player
					.chooseTarget(get.prompt("xinxhjdczhenrao"), "对一名可选角色造成1点伤害", (card, player, target) => {
						return get.event().targets.includes(target) && !player.getStorage("xinxhjdczhenrao").includes(target);
					})
					.set(
						"targets",
						trigger.targets.concat(trigger.player).filter(target => target.countCards("h") > player.countCards("h"))
					)
					.set("ai", target => {
						const player = get.player();
						return get.damageEffect(target, player, player);
					})
					.forResult();
				if (!result.bool) {
					return;
				}
				const target = result.targets[0];
				player.logSkill("xinxhjdczhenrao", target);
				if (!player.storage.xinxhjdczhenrao) {
					player.when({ global: "phaseAfter" }).step(async () => player.unmarkSkill("xinxhjdczhenrao"));
				}
				player.markAuto("xinxhjdczhenrao", target);
				await target.damage();
				await game.delayx();
			},
			intro: {
				content: "已以此法对$造成过伤害",
				onunmark: true,
			},
			ai: {
				expose: 0.2,
				threaten: 3,
			},
		},
		xinxhjdcchenlve: {
			audio: "dcchenlve",
			enable: "phaseUse",
			limited: true,
			skillAnimation: true,
			animationColor: "thunder",
			manualConfirm: true,
			async content(event, trigger, player) {
				player.awakenSkill(event.name);
				const cards = ["cardPile", "discardPile"].map(pos => Array.from(ui[pos].childNodes)).flat();
				const sishiList = [];
				const isSishi = card => card.storage.xinxhjdcsanshi;
				const lose_list = [],
					players = game.filterPlayer();
				players.forEach(current => {
					const pos = "ej" + (current !== player ? "h" : "");
					const sishis = current.getCards(pos, isSishi);
					if (sishis.length > 0) {
						current.$throw(sishis);
						lose_list.push([current, sishis]);
						sishiList.addArray(sishis);
					}
				});
				if (lose_list.length) {
					await game.loseAsync({ lose_list }).setContent("chooseToCompareLose");
					await game.delayx();
				}
				sishiList.addArray(cards.filter(isSishi));
				player.gain(sishiList, "gain2");
				player
					.when("phaseUseEnd")
					.filter(evt => evt === event.getParent("phaseUse"))
					.step(async () => {
						const lose_list = [],
							players = game.filterPlayer();
						players.forEach(current => {
							const cards = current.getCards("hej").filter(card => sishiList.includes(card));
							if (cards.length > 0) {
								current.$throw(cards, 1000);
								lose_list.push([current, cards]);
							}
						});
						if (lose_list.length) {
							await game.loseAsync({ lose_list }).setContent("chooseToCompareLose");
						}
						await game.cardsGotoSpecial(sishiList);
						game.log(sishiList, "被移出了游戏");
					});
				player
					.when("phaseBegin")
					.assign({
						forceDie: true,
					})
					.step(async () => {
						await game.cardsDiscard(sishiList);
						game.log(sishiList, "被置入了弃牌堆");
					});
			},
			ai: {
				order: 10,
				result: {
					player(player) {
						/* if (player.getHp(true) > 1 && player.countCards("he") > 1) {
							return 0;
						}
						if (!player.isDamaged() && (player.countCards("h") > 1 || player.countCards("e") > 0)) {
							return 0;
						} */
						return 10;
					},
				},
				combo: "xinxhjdcsanshi",
			},
		},
		//威张辽
		xinxhjdcyuxi: {
			audio: "dcyuxi",
			trigger: {
				source: "damageBegin3",
				player: "damageBegin4",
			},
			frequent: true,
			async content(event, trigger, player) {
				player.addSkill(event.name + "_effect");
				await player.draw().set('gaintag', [event.name]);
			},
			subSkill: {
				effect: {
					inherit: "nocount",
					filter(event, player) {
						return (
							event.addCount !== false &&
							player.hasHistory("lose", evt => {
								return (
									(evt.relatedEvent || evt.getParent()) == event &&
									evt.hs.length &&
									Object.values(evt.gaintag_map).flat().includes("xinxhjdcyuxi")
								);
							})
						);
					},
					mod: {
						cardUsable(card) {
							if (get.number(card) === "unsure" || card.cards?.some(card => card.hasGaintag("xinxhjdcyuxi"))) {
								return Infinity;
							}
						},
						ignoredHandcard(card, player) {
							if (card.hasGaintag("xinxhjdcyuxi")) {
								return true;
							}
						},
						cardDiscardable(card, player, name) {
							if (name == 'phaseDiscard' && card.hasGaintag("xinxhjdcyuxi")) {
								return false;
							}
						},
					},
				},
			},
		},
		xinxhjdcporong: {
			audio: "dcporong",
			comboSkill: true,
			mod: {
				aiOrder(player, card, num) {
					if (typeof card == "object") {
						const evt = lib.skill.xinxhjdcporong.getLastUsed(player);
						if (evt?.card && get.is.damageCard(evt.card) && !evt.xinxhjdcporong && get.name(card, player) == "sha") {
							return num + 10;
						}
					}
				},
			},
			getLastUsed(player, event) {
				/* var history = player.getAllHistory("useCard");
				var index;
				if (event) {
					index = history.indexOf(event) - 1;
				} else {
					index = history.length - 1;
				}
				if (index >= 0) {
					return history[index];
				}
				return false; */
				var history = player.getAllHistory("useCard");
				var index;
				if (event) {
					index = history.indexOf(event) - 1;
				} else {
					index = history.length - 1;
				}
				while (index >= 0) {
					var evt = history[index];
					//伤害牌返回
					if (get.is.damageCard(evt.card) || evt.card.name === "sha") {
						return evt;
					}
					//否则跳过
					index--;
				}
				return false;
			},
			trigger: { player: "useCard" },
			filter(event, player) {
				if (event.card.name != "sha") {
					return false;
				}
				const evt = lib.skill.xinxhjdcporong.getLastUsed(player, event);
				if (!evt || !evt.card || evt.xinxhjdcporong) {
					return false;
				}
				return get.is.damageCard(evt.card);
			},
			locked: false,
			logTarget(event, player) {
				return event.targets.sortBySeat();
			},
			check(event, player) {
				if (event.targets.reduce((sum, target) => sum + get.effect(target, event.card, player, player), 0) > 0) {
					return true;
				}
				const targets = event.targets
					.map(target =>
						[target, target.getNext(), target.getPrevious()].filter(current => current != player && current.countGainableCards(player, "he"))
					)
					.flat();
				return targets.reduce((sum, target) => sum + get.effect(target, { name: "shunshou_copy2" }, player, player), 0) > 0;
			},
			async content(event, trigger, player) {
				const { targets, name } = event;
				trigger.set(name, true);
				//game.log(trigger.card, "不可被响应");
				//trigger.directHit.addArray(game.filterPlayer());
				for (const target of targets) {
					const targetsx = [target, target.getNext(), target.getPrevious()]
						.filter(current => current != player && current.countGainableCards(player, "he"))
						.sortBySeat();
					if (targetsx.length) {
						await player.gainMultiple(targetsx, "he");
					}
				}
				trigger.effectCount++;
				await player.changeSkin({ characterName: "xinxhj_v_zhangliao" }, "xinxhj_v_zhangliao");
			},
			init(player, skill) {
				player.addSkill(skill + "_mark");
			},
			onremove(player, skill) {
				player.removeSkill(skill + "_mark");
			},
			ai: {
				directHit_ai: true,
				skillTagFilter(player, tag, arg) {
					if (!arg?.card || get.name(arg.card) !== "sha") {
						return;
					}
					const evt = lib.skill.xinxhjdcporong.getLastUsed(player);
					return evt?.card && get.is.damageCard(evt.card) && !evt.xinxhjdcporong;
				},
			},
			subSkill: {
				mark: {
					init(player, skill) {
						const evt = lib.skill.xinxhjdcporong.getLastUsed(player);
						if (evt?.card && get.is.damageCard(evt.card) && !evt.xinxhjdcporong) {
							player.addTip(skill, "破戎 可连击");
						}
					},
					onremove(player, skill) {
						player.removeTip(skill);
					},
					charlotte: true,
					trigger: { player: ["useCard1", "useCardAfter"] },
					forced: true,
					popup: false,
					firstDo: true,
					async content(event, trigger, player) {
						if (event.triggername == "useCard1") {
							if (get.is.damageCard(trigger.card)) {
								player.changeSkin({ characterName: "xinxhj_v_zhangliao" }, "xinxhj_v_zhangliao_shadow");
								player.addTip(event.name, "破戎 可连击");
							}
							/* else {
								player.removeTip(event.name);
							} */
						}
						if (trigger.xinxhjdcporong) {
							player.removeTip(event.name);
						}
					},
				},
			},
		},
		//应天司马懿
		xinxhjjilin: {
			audio: "jilin",
			trigger: {
				global: "phaseBefore",
				player: "enterGame",
			},
			filter(event, player) {
				return event.name != "phase" || game.phaseNumber == 0;
			},
			forced: true,
			locked: false,
			logAudio: () => ["jilin1.mp3"],
			async content(event, trigger, player) {
				const cards = get.cards(2);
				const next = player.addToExpansion(cards, "draw");
				next.gaintag.add(event.name);
				await next;
			},
			marktext: "志",
			intro: {
				markcount: "expansion",
				mark(dialog, content, player) {
					const cards = player.getExpansions("xinxhjjilin"),
						mingzhi = cards.filter(card => card.storage.xinxhjjilin),
						hidden = cards.removeArray(mingzhi);
					if (mingzhi.length) {
						dialog.addText("已明之志");
						dialog.addSmall(mingzhi);
					}
					if (hidden.length) {
						if (player == game.me || player.isUnderControl()) {
							dialog.addText("未明之志");
							dialog.addSmall(hidden);
						} else {
							return "共有" + get.cnNumber(hidden.length) + "张暗“志”";
						}
					}
				},
				async content(event, trigger, player) {
					const cards = player.getExpansions("xinxhjjilin"),
						mingzhi = cards.filter(card => card.storage.xinxhjjilin),
						hidden = cards.removeArray(mingzhi);
					if (mingzhi.length) {
						dialog.addText("已明之志");
						dialog.addSmall(mingzhi);
					}
					if (hidden.length) {
						if (player == game.me || player.isUnderControl()) {
							dialog.addText("未明之志");
							dialog.addSmall(hidden);
						} else {
							return "共有" + get.cnNumber(hidden.length) + "张暗“志”";
						}
					}
				},
			},
			group: ["xinxhjjilin_kanpo", "xinxhjjilin_change"],
			subSkill: {
				kanpo: {
					audio: "jilin",
					logAudio: () => ["jilin2.mp3", "jilin3.mp3"],
					trigger: {
						target: "useCardToTarget",
					},
					filter(event, player) {
						return event.player != player && player.getExpansions("xinxhjjilin").some(card => !card.storage.xinxhjjilin);
					},
					async cost(event, trigger, player) {
						const hidden = player.getExpansions("xinxhjjilin").filter(card => !card.storage.xinxhjjilin);
						const goon = get.effect(player, trigger.card, trigger.player, player) < 0;
						const suits = player
							.getExpansions("xinxhjjilin")
							.filter(card => card.storage.xinxhjjilin)
							.map(card => get.suit(card))
							.toUniqued();
						if (hidden.length == 1) {
							const { bool } = await player
								.chooseBool("戢鳞：明置一张“志”", `令${get.translation(trigger.card)}对你无效`)
								.set("choice", goon)
								.forResult();
							event.result = {
								bool: bool,
								cost_data: hidden,
							};
						} else {
							const { bool, links } = await player
								.chooseButton(["戢鳞：明置一张“志”", hidden])
								.set("ai", button => {
									const player = get.player(),
										card = button.link,
										suits = get.event().suits;
									if (!get.event().goon) {
										return 0;
									}
									if (!suits.includes(get.suit(card))) {
										return 10;
									}
									return 6 - get.value(card);
								})
								.set("suits", suits)
								.set("goon", goon)
								.forResult();
							event.result = {
								bool: bool,
								cost_data: links,
							};
						}
					},
					async content(event, trigger, player) {
						await player.showCards(event.cost_data, get.translation(player) + "发动了【戢鳞】");
						event.cost_data[0].storage.xinxhjjilin = true;
						trigger.getParent().excluded.add(player);
					},
				},
				change: {
					audio: "jilin",
					logAudio: () => ["jilin4.mp3", "jilin5.mp3"],
					trigger: {
						player: "phaseBegin",
					},
					filter(event, player) {
						return player.countCards("h") && player.getExpansions("xinxhjjilin").some(card => !card.storage.xinxhjjilin);
					},
					async cost(event, trigger, player) {
						const hidden = player.getExpansions("xinxhjjilin").filter(card => !card.storage.xinxhjjilin);
						const next = player.chooseToMove("戢鳞：是否交换“志”和手牌？");
						next.set("list", [
							[get.translation(player) + "（你）的未明之“志”", hidden],
							["手牌区", player.getCards("h")],
						]);
						next.set("filterMove", (from, to) => {
							return typeof to != "number";
						});
						next.set("processAI", list => {
							let player = get.player(),
								cards = list[0][1].concat(list[1][1]).sort(function (a, b) {
									return get.useful(a) - get.useful(b);
								}),
								cards2 = cards.splice(0, player.getExpansions("xinxhjjilin").length);
							return [cards2, cards];
						});
						const { bool, moved } = await next.forResult();
						event.result = {
							bool: bool,
							cost_data: moved,
						};
					},
					async content(event, trigger, player) {
						const moved = event.cost_data;
						const pushs = moved[0],
							gains = moved[1];
						pushs.removeArray(player.getExpansions("xinxhjjilin"));
						gains.removeArray(player.getCards("h"));
						if (!pushs.length || pushs.length != gains.length) return;
						const next = player.addToExpansion(pushs);
						next.gaintag.add("xinxhjjilin");
						await next;
						await player.gain(gains, "draw");
					},
				},
			},
		},
		xinxhjyingyou: {
			audio: "yingyou",
			trigger: {
				player: "phaseUseBegin",
			},
			filter(event, player) {
				return player.countCards("h") && player.getExpansions("xinxhjjilin").some(card => !card.storage.xinxhjjilin);
			},
			async cost(event, trigger, player) {
				const hidden = player.getExpansions("xinxhjjilin").filter(card => !card.storage.xinxhjjilin);
				const suits = player
					.getExpansions("xinxhjjilin")
					.filter(card => card.storage.xinxhjjilin)
					.map(card => get.suit(card))
					.toUniqued();
				const { bool, links } = await player
					.chooseButton(["英猷：你可以明志", hidden])
					.set("ai", button => {
						const player = get.player(),
							card = button.link,
							suits = get.event().suits;
						const getNum = player => {
							var list = [];
							for (var i of lib.suit) {
								list.push(player.countCards("h", { suit: i }) + 3);
							}
							return list.sort((a, b) => b - a)[0];
						};
						if (!suits.includes(get.suit(card))) {
							return 10;
						}
						if (get.suit(card) == getNum(player)) {
							return 5;
						}
						return 0;
					})
					.set("suits", suits)
					.forResult();
				event.result = {
					bool: bool,
					cost_data: links,
				};
			},
			logAudio: () => 2,
			async content(event, trigger, player) {
				await player.showCards(event.cost_data, get.translation(player) + "发动了【英猷】");
				event.cost_data[0].storage.xinxhjjilin = true;
				const num = player.getExpansions("xinxhjjilin").filter(card => card.storage.xinxhjjilin).length;
				await player.draw(num);
			},
			ai: {
				combo: "xinxhjjilin",
			},
			group: "xinxhjyingyou_draw",
			subSkill: {
				draw: {
					audio: "yingyou",
					logAudio: () => ["yingyou3.mp3", "yingyou4.mp3"],
					trigger: {
						player: "loseAfter",
						global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
					},
					filter(event, player) {
						const suits = player
							.getExpansions("xinxhjjilin")
							.filter(card => card.storage.xinxhjjilin)
							.map(card => get.suit(card))
							.toUniqued();
						const evt = event.getl(player);
						if (!evt || !evt.cards2 || !evt.cards2.length) {
							return false;
						}
						return evt.cards2.some(card => {
							return suits.includes(get.suit(card, player));
						});
					},
					forced: true,
					locked: false,
					async content(event, trigger, player) {
						const suits = player
							.getExpansions("xinxhjjilin")
							.filter(card => card.storage.xinxhjjilin)
							.map(card => get.suit(card))
							.toUniqued();
						const num = trigger.getl(player).cards2.filter(card => {
							return suits.includes(get.suit(card, player));
						}).length;
						await player.draw(num);
					},
				},
			},
		},
		xinxhjyingtian: {
			audio: "yingtian",
			trigger: {
				global: "dieAfter",
			},
			filter(event, player) {
				return game.countGroup() < 3;
			},
			forced: true,
			juexingji: true,
			skillAnimation: true,
			animationColor: "gray",
			async content(event, trigger, player) {
				const skill = event.name;
				player.awakenSkill(skill);
				//await player.changeSkills(get.info(skill).derivation, ["xinxhjyingyou"]);
				player.addSkill(skill + "_effect");
			},
			//derivation: ["reguicai", "rewansha", "lianpo"],
			subSkill: {
				effect: {
					mod: {
						targetInRange: () => true,
					},
				},
			},
		},
		//张怀
		xinxhjlaoyan: {
			audio: 'dclaoyan',
			trigger: { target: "useCardToTargeted" },
			filter(event, player) {
				return event.targets.length > 1;
			},
			forced: true,
			logTarget(event, player) {
				return event.targets.filter(i => i !== player);
			},
			content() {
				trigger.getParent().excluded.addArray(event.targets);
				game.log(trigger.card, "对", event.targets, "无效");
			},
			global: "xinxhjlaoyan_zhuiji",
			subSkill: {
				zhuiji: {
					ai: {
						effect: {
							player_use(card, player) {
								if (_status._zhuiji_check || typeof card !== "object") return;
								const targets = game.filterPlayer(target => player.canUse(card, target) && target.hasSkill("xinxhjlaoyan")).sortBySeat(player);
								if (!targets.length || game.countPlayer(target => player.canUse(card, target)) < 2) return;
								const select = get.info(card).selectTarget;
								let range;
								if (select === undefined) range = [1, 1];
								else if (typeof select === "number") range = [select, select];
								else if (get.itemtype(select) === "select") range = select;
								else if (typeof select == "function") range = select(card, player);
								game.checkMod(card, player, range, "selectTarget", player);
								if (range[1] === -1 || (range[1] > 1 && ui.selected.targets?.length)) {
									_status._zhuiji_check = true;
									const result = get.effect(targets[0], card, player, player);
									delete _status._zhuiji_check;
									return [0, result];
								}
							},
						},
					},
				},
			},
		},
		xinxhjjueyan: {
			audio: 'dcjueyan',
			trigger: { player: "useCardAfter" },
			filter(event, player) {
				if (!event.targets || event.targets.length !== 1) return false;
				if (event.targets[0] === player || !event.targets[0].isIn()) return false;
				return player.storage.xinxhjjueyan[3] || player.canCompare(event.targets[0]);
			},
			logTarget: event => event.targets[0],
			check(event, player) {
				const [target] = event.targets,
					storage = player.storage.xinxhjjueyan;
				if (!storage[3] && get.attitude(player, target) > 0) return false;
				return Math.max(...[(get.damageEffect(player, player, player) + get.damageEffect(target, player, player)) * storage[0], get.recoverEffect(player, player, player) * storage[1], get.effect(target, { name: "shunshou_copy", position: "h" }, player, player) * Math.min(target.countGainableCards(player, "h") - !storage[3], storage[2])]) > 0;
			},
			async content(event, trigger, player) {
				const [target] = trigger.targets,
					storage = player.storage[event.name];
				const { bool: goon } = storage[3] || (await player.chooseToCompare(target).forResult());
				if (!goon) return;
				let list = ["造成伤害", "回复体力", "获得手牌"],
					choices = list.slice(); ///[list[0]];
				let choiceList = ["依次对你与" + get.translation(target) + "各造成" + storage[0] + "点伤害", "回复" + storage[1] + "点体力", "获得" + get.translation(target) + get.cnNumber(storage[2]) + "张手牌"];
				/*
				因为可以叠数值所以不能执行的也能选（?）
				if (player.isDamaged()) choices.add("回复体力");
				else choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "（无法选择）</span>";
				if (target.countCards("h")) choices.add("获得手牌");
				else choiceList[2] = '<span style="opacity:0.5">' + choiceList[2] + "（无法选择）</span>";
				*/
				const { control: choice } =
					choices.length > 1
						? await player
							.chooseControl(choices)
							.set("ai", () => {
								const player = get.player(),
									target = get.event().getParent().targets[0],
									storage = player.storage.xinxhjjueyan;
								const map = {
									造成伤害: (get.damageEffect(player, player, player) + get.damageEffect(target, player, player)) * storage[0],
									回复体力: get.recoverEffect(player, player, player) * storage[1],
									获得手牌: get.effect(target, { name: "shunshou_copy", position: "h" }, player, player) * Math.min(target.countGainableCards(player, "h"), storage[2]),
								};
								return get
									.event()
									.controls.slice()
									.sort((a, b) => map[b] - map[a])[0];
							})
							.set("choiceList", choiceList)
							.set("prompt", "诀言：请选择一项执行，执行后该项目数值变为1，其余项目数值+1")
							.forResult()
						: choices[0];
				const index = (event.index = list.indexOf(choice));
				switch (index) {
					case 0:
						await player.damage(storage[0]);
						await target.damage(storage[0]);
						break;
					case 1:
						await player.recover(storage[1]);
						break;
					case 2:
						await player.gainPlayerCard(target, "h", storage[2], true);
						break;
				}
				player.storage[event.name][index] = 1;
				const nums = Array.from({ length: 3 })
					.map((_, i) => i)
					.filter(i => i !== index);
				for (const num of nums) player.storage[event.name][num]++;
				get.info(event.name).updateMark(player, event.name);
				if (
					!storage[3] &&
					Array.from({ length: 3 })
						.map((_, i) => i)
						.every(num => {
							return (
								game.getAllGlobalHistory("everything", evt => {
									return evt.name === event.name && evt.player === player && evt.index === num;
								}).length > 0
							);
						})
				) {
					player.storage[event.name][3] = true;
					player.popup(event.name);
					game.log(player, "修改了技能", "#g【" + get.translation(event.name) + "】");
				}
			},
			init(player, skill) {
				player.storage[skill] = [1, 1, 1, false];
				get.info(skill).updateMark(player, skill);
			},
			onremove(player, skill) {
				player.removeTip(skill);
				delete player.storage[skill];
			},
			updateMark(player, skill) {
				player.markSkill(skill);
				player.addTip(skill, [get.translation(skill), ...player.storage[skill].slice(0, 3)].join(" "));
			},
			intro: {
				markcount: storage =>
					storage
						.slice(0, 3)
						.map(i => i.toString())
						.join(""),
				content: storage => "当前选项数值为：" + storage.slice(0, 3),
			},
		},
		//势于吉
		xinxhjdaozhuan: {
			audio: 'potdaozhuan',
			logAudio: index => (typeof index === "number" ? "potdaozhuan" + index + ".mp3" : 2),
			enable: "chooseToUse",
			filter(event, player) {
				if (event.xinxhjdaozhuan) return false;
				let num = game
					.getGlobalHistory("useCard")
					.map(evt => get.type2(evt.card))
					.unique().length;
				num -= player.countCards("he");
				if (_status.currentPhase?.isIn() && _status.currentPhase !== player) num -= _status.currentPhase.countCards("he");
				if (num > 0) return false;
				return get
					.inpileVCardList(info => {
						const name = info[2];
						if (get.type(name) !== "basic") return false;
						return !player.getStorage("xinxhjdaozhuan_used").includes(name);
					})
					.some(card => event.filterCard(new lib.element.VCard({ name: card[2], nature: card[3] }), player, event));
			},
			chooseButton: {
				dialog(event, player) {
					return ui.create.dialog("道转", [get.inpileVCardList(info => get.type(info[2]) === "basic"), "vcard"]);
				},
				filter(button, player) {
					const event = get.event().getParent();
					if (player.getStorage("xinxhjdaozhuan_used").includes(button.link[2])) return false;
					return event.filterCard(new lib.element.VCard({ name: button.link[2], nature: button.link[3] }), player, event);
				},
				check(button) {
					const event = get.event().getParent();
					if (event.type !== "phase") return 1;
					return get.player().getUseValue(new lib.element.VCard({ name: button.link[2], nature: button.link[3] }));
				},
				prompt(links, player) {
					const num = game
						.getGlobalHistory("useCard")
						.map(evt => get.type2(evt.card))
						.unique().length;
					let prompt = "";
					if (num > 0) {
						prompt += "将你";
						if (_status.currentPhase?.isIn() && _status.currentPhase !== player) prompt += "与" + get.translation(_status.currentPhase);
						prompt += "的共计" + get.cnNumber(num) + "张牌置入弃牌堆，";
					}
					return '###道转###<div class="text center">' + prompt + "视为使用" + (get.translation(links[0][3]) || "") + "【" + get.translation(links[0][2]) + "】</div>";
				},
				backup(links) {
					return {
						filterCard: () => false,
						selectCard: -1,
						viewAs: { name: links[0][2], nature: links[0][3] },
						log: false,
						async precontent(event, trigger, player) {
							const num = game
								.getGlobalHistory("useCard")
								.map(evt => get.type2(evt.card))
								.unique().length;
							let result;
							if (num === 0) result = { bool: true };
							else {
								const goon = _status.currentPhase?.isIn() && _status.currentPhase !== player;
								let prompt = "将你";
								if (goon) prompt += "与" + get.translation(_status.currentPhase);
								prompt += "的共计" + get.cnNumber(num) + "张牌置入弃牌堆";
								let dialog = ["道转：" + prompt];
								if (player.countCards("h")) {
									dialog.push('<div class="text center">你的手牌</div>');
									dialog.push(player.getCards("h"));
								}
								if (player.countCards("e")) {
									dialog.push('<div class="text center">你的装备牌</div>');
									dialog.push(player.getCards("e"));
								}
								if (goon) {
									const target = _status.currentPhase;
									if (target.countCards("h")) {
										const cards = target.getCards("h");
										dialog.push('<div class="text center">' + get.translation(target) + "的手牌</div>");
										if (player.hasSkillTag("viewHandcard", null, target, true)) dialog.push(cards);
										else dialog.push([cards.slice().randomSort(), "blank"]);
									}
									if (target.countCards("e")) {
										dialog.push('<div class="text center">' + get.translation(target) + "的装备牌</div>");
										dialog.push(target.getCards("e"));
									}
								}
								result = await player
									.chooseButton(dialog, num, true)
									.set("ai", button => {
										const player = get.player(),
											source = get.owner(button.link);
										return get.value(button.link, get.owner(source)) * Math.sign(-get.attitude(player, source));
									})
									.forResult();
							}
							if (result?.bool) {
								player.changeSkin({ characterName: "xinxhj_yuji" }, "xinxhj_yuji");
								player.logSkill("potdaozhuan", null, null, null, [get.rand(1, 2)]);
								//player.changeSkin({ characterName: "xinxhj_yuji" }, "xinxhj_yuji_shadow");
								player.addTempSkill("xinxhjdaozhuan_used", "roundStart");
								player.markAuto("xinxhjdaozhuan_used", [event.result.card.name]);
								if (result.links?.length) {
									const target = _status.currentPhase;
									const owners = result.links.map(i => get.owner(i)).unique();
									if (owners.length > 1) {
										const cards = [player.getCards("he", i => result.links.includes(i)), target.getCards("he", i => result.links.includes(i))];
										await game
											.loseAsync({
												lose_list: [
													[player, cards[0]],
													[target, cards[1]],
												],
											})
											.setContent(get.info("mbzengou").loseToDiscardpileMultiple);
									}
									else {
										await owners[0].loseToDiscardpile(result.links);
										//if (owners[0] === target) player.tempBanSkill("xinxhjdaozhuan");
										if (owners[0] === target) {
											player.changeSkin({ characterName: "xinxhj_yuji" }, "xinxhj_yuji_shadow");
											player.tempBanSkill("xinxhjdaozhuan", "roundStart");
											player.logSkill("potdaozhuan", null, null, null, [get.rand(3, 4)]);
										}
									}
									// if (owners[0] === target) {
									// 	player.tempBanSkill("xinxhjdaozhuan", "roundStart");
									// 	player.logSkill("potdaozhuan", null, null, null, [get.rand(3, 4)]);
									// }
								}
								return;
							}
							const evt = event.getParent();
							evt.set("xinxhjdaozhuan", true);
							evt.goto(0);
						},
					};
				},
			},
			hiddenCard(player, name) {
				if (player.isTempBanned("xinxhjdaozhuan")) return false;
				return get.type(name) === "basic" && !player.getStorage("xinxhjdaozhuan_used").includes(name);
			},
			ai: {
				fireAttack: true,
				respondSha: true,
				respondShan: true,
				skillTagFilter(player, tag, arg) {
					if (arg === "respond") return false;
					return get.info("xinxhjdaozhuan").hiddenCard(
						player,
						(() => {
							switch (tag) {
								case "fireAttack":
									return "sha";
								default:
									return tag.slice("respond".length).toLowerCase();
							}
						})()
					);
				},
				order(item, player) {
					if (player && _status.event.type === "phase") {
						let max = 0,
							names = get.inpileVCardList(info => {
								const name = info[2];
								if (get.type(name) !== "basic") return false;
								return !player.getStorage("xinxhjdaozhuan_used").includes(name);
							});
						names = names.map(namex => new lib.element.VCard({ name: namex[2], nature: namex[3] }));
						names.forEach(card => {
							if (player.getUseValue(card) > 0) {
								let temp = get.order(card);
								if (temp > max) max = temp;
							}
						});
						return max + (max > 0 ? 0.2 : 0);
					}
					return 10;
				},
				result: {
					player(player) {
						if (_status.event.dying) return get.attitude(player, _status.event.dying);
						return 1;
					},
				},
			},
			subSkill: {
				backup: {},
				used: {
					charlotte: true,
					onremove: true,
					intro: { content: "本轮已使用牌名：$" },
				},
			},
		},
		xinxhjfuji: {
			audio: 'potfuji',
			enable: "phaseUse",
			filter(event, player) {
				return game.countPlayer(t => t.countCards("h")) > 0 && game.hasPlayer(target => target !== player);
			},
			usable: 1,
			chooseButton: {
				dialog(event, player) {
					const targets = game.filterPlayer(target => target.countCards("h"));
					return ui.create.dialog(
						"符济",
						...targets
							.map(target => {
								let list = [],
									cards = target.getCards("h");
								list.push('<div class="text center">' + get.translation(target) + "的手牌</div>");
								if (target === player || player.hasSkillTag("viewHandcard", null, target, true)) list.push(cards);
								else list.push([cards.slice().randomSort(), "blank"]);
								return list;
							})
							.flat(),
						"hidden"
					);
				},
				select: () => [1, game.countPlayer(target => target !== get.player())],
				check(button) {
					const player = get.player(),
						owner = get.owner(button.link);
					return get.value(button.link, owner) * Math.sign(-get.attitude(player, owner));
				},
				prompt(links) {
					let prompt = "将" + get.translation(links) + "交给至多等量角色。";
					prompt += "因此获得【杀】的角色使用【杀】造成的伤害+1直到你的下个回合开始；";
					prompt += "因此获得【闪】的角色使用【闪】结算完毕后摸一张牌直到你的下个回合开始。";
					prompt += "然后若你的手牌数为全场最低，则你获得摸两张牌，获得这两项效果直到你的下个回合开始。";
					return '###符济###<div class="text center">' + prompt + "</div>";
				},
				backup(links) {
					return {
						giveCards: links,
						logAudio: () => ["potfuji1.mp3", "potfuji2.mp3", "potfuji3.mp3"],
						filterCard: () => false,
						selectCard: -1,
						filterTarget: true,
						selectTarget: links.length,
						targetprompt() {
							const links = get.info("xinxhjfuji_backup").giveCards;
							return ["获得", get.translation(links[ui.selected.targets.length - 1])].join("<br>");
						},
						multiline: true,
						multitarget: true,
						complexSelect: true,
						async content(event, trigger, player) {
							const targets = event.targets;
							const links = get.info("xinxhjfuji_backup").giveCards;
							let map = new Map(),
								lose_list = [];
							for (const link of links) {
								const owner = get.owner(link);
								map.set(owner, (map.get(owner) || []).concat([link]));
							}
							for (const [owner, cards] of Array.from(map.entries())) {
								owner.$throw(cards.length, 500);
								game.log(owner, "将", get.cnNumber(cards.length), "张牌置入了处理区");
								lose_list.push([owner, cards]);
							}
							await game
								.loseAsync({
									lose_list: lose_list,
								})
								.setContent("chooseToCompareLose");
							await game.delayx();
							const gain_list = links.map((link, i) => [targets[i], [link]]);
							await game
								.loseAsync({
									gain_list: gain_list,
									giver: player,
									animate: "gain2",
								})
								.setContent("gaincardMultiple");
							for (const [target, [link]] of gain_list) {
								const name = get.name(link, false);
								if (["sha", "shan"].includes(name)) {
									player.addTempSkill("xinxhjfuji_clear", { player: "phaseBegin" });
									await target.addAdditionalSkills("xinxhjfuji_" + player.playerid, "xinxhjfuji_" + name, true);
								}
							}
							if (player.isMinHandcard()) {
								player.changeSkin({ characterName: "pot_yuji" }, "pot_yuji_shadow");
								await player.draw(2);
								player.addTempSkill("xinxhjfuji_clear", { player: "phaseBegin" });
								await player.addAdditionalSkills("xinxhjfuji_" + player.playerid, ["xinxhjfuji_sha", "xinxhjfuji_shan"], true);
							}
							player.when({ player: "phaseBegin" }).step(async () => {
								player.changeSkin({ characterName: "pot_yuji" }, "pot_yuji");
							});
						},
						ai: {
							result: {
								target(player, target) {
									const links = get.info("xinxhjfuji_backup").giveCards;
									return get.value(links[ui.selected.targets.length], target) * get.attitude(player, target);
								},
							},
						},
					};
				},
			},
			ai: {
				order: 15,
				threaten: 4,
				result: {
					player(player, target) {
						return 1;
					},
				},
			},
			subSkill: {
				backup: {},
				clear: {
					charlotte: true,
					onremove(player) {
						game.countPlayer(current => current.removeAdditionalSkills("xinxhjfuji_" + player.playerid));
					},
				},
				sha: {
					audio: ["potfuji4.mp3", "potfuji5.mp3"],
					charlotte: true,
					mark: true,
					marktext: "杀",
					intro: {
						name: "符济 - 杀",
						content: "使用【杀】造成的伤害+1",
					},
					trigger: { source: "damageBegin1" },
					filter(event, player) {
						return event.card && event.card.name === "sha";
					},
					forced: true,
					logTarget: "player",
					content() {
						trigger.num++;
					},
				},
				shan: {
					audio: ["potfuji4.mp3", "potfuji5.mp3"],
					charlotte: true,
					mark: true,
					marktext: "闪",
					intro: {
						name: "符济 - 闪",
						content: "使用【闪】结算完毕后摸一张牌",
					},
					trigger: { player: "useCardAfter" },
					filter(event, player) {
						return event.card.name === "shan";
					},
					forced: true,
					content() {
						player.draw();
					},
				},
			},
		},
		//谋吕布
		xinxhjsbwushuang: {
			audio: 'sbwushuang',
			inherit: "wushuang",
			init(player) {
				player.storage.sbwushuangCount = false;
			},
			trigger: { source: "damageBegin1" },
			filter(event, player) {
				const target = event.player;
				const evtx = event.getParent(2);
				const card = event.card;
				const name = card?.name;
				if (!card || !["sha", "juedou"].includes(name)) {
					return false;
				}
				if (target == player) {
					return false;
				}
				if (name == "sha") {
					return !target.hasHistory("useCard", evt => {
						return evt.card.name == "shan" && evt.respondTo && evt.getParent(3) == evtx;
					});
				} else if (name == "juedou") {
					return !target.hasHistory("respond", evt => {
						return evt.card.name == "sha" && evt.respondTo && evt.getParent(3) == evtx;
					});
				}
				return false;
			},
			forced: true,
			logTarget: "player",
			logAudio: () => ["sbwushuang4.mp3", "sbwushuang5.mp3"],
			content() {
				trigger.num++;
			},
			group: ["sbwushuang_1", "sbwushuang_2"],
			preHidden: ["sbwushuang_1", "sbwushuang_2"],
			subSkill: {
				1: {
					audio: "sbwushuang",
					logAudio(event, player) {
						const storage = player.storage.sbwushuangCount;
						if (storage) {
							return ["sbwushuang2.mp3", "sbwushuang3.mp3"];
						}
						return ["sbwushuang1.mp3", "sbwushuang6.mp3"];
					},
					inherit: "wushuang1",
				},
				2: {
					audio: "sbwushuang",
					logAudio(event, player) {
						const storage = player.storage.sbwushuangCount;
						if (storage) {
							return ["sbwushuang2.mp3", "sbwushuang3.mp3"];
						}
						return ["sbwushuang1.mp3", "sbwushuang6.mp3"];
					},
					inherit: "wushuang2",
				},
			},
		},
		xinxhjsbliyu: {
			audio: 'sbliyu',
			logAudio: index => (typeof index === "number" ? "sbliyu" + index + ".mp3" : 2),
			trigger: { source: "damageSource" },
			filter(event, player) {
				return event.player != player && event?.card?.name == "sha" && event.player.countGainableCards(player, "hej") > 0 && event.player.isIn();
			},
			popup: false,
			async cost(event, trigger, player) {
				event.result = await player.gainPlayerCard(get.prompt2(event.skill), trigger.player, "hej", [1, trigger.num]).set("chooseOnly", true).forResult();
			},
			async content(event, trigger, player) {
				const cards = event.cards;
				const target = trigger.player;
				await player.gain(cards, target, "bySelf");
				const draw = (await target.draw(cards.length).forResult()).cards;
				let types = [cards, draw]
					.map(list => list.map(card => get.type2(card)))
					.flat()
					.unique();
				player.logSkill("sbliyu", [target], null, null, [get.rand(1, 2)]);
				if (types.length >= 3) {
					let list = [`${get.translation(player)}视为对你指定的另一名其他角色使用一张【决斗】`, `你获得技能〖无双〗直至你下个回合结束`];
					let result;
					if (
						!game.hasPlayer(function (current) {
							return current != player && current != target && player.canUse("juedou", current);
						})
					) {
						result = {
							bool: true,
							control: "选项二",
						};
					} else {
						result = await target
							.chooseControl()
							.set("choiceList", list)
							.set("ai", () => {
								const player = get.player();
								const source = get.event().getParent().player;
								const juedou = new lib.element.VCard({ name: "juedou", isCard: true });
								return game.hasPlayer(target => {
									return ![player, source].includes(target) && source.canUse(juedou, target, false) && get.effect(target, juedou, source, player) > 0;
								})
									? "选项一"
									: "选项二";
							})
							.forResult();
					}
					player.logSkill("sbliyu", null, null, null, [result.control == "选项一" ? get.rand(3, 4) : 5]);
					if (result.control == "选项一") {
						const result2 = await target
							.chooseTarget(
								true,
								(card, player, target) => {
									var evt = get.event().getParent();
									return evt.player.canUse({ name: "juedou" }, target) && target != get.player();
								},
								"利驭：请选择一名角色，视为" + get.translation(player) + "对其使用【决斗】"
							)
							.set("ai", function (target) {
								var evt = get.event().getParent();
								return get.effect(target, { name: "juedou" }, evt.player, get.player()) - 2;
							})
							.forResult();
						target.line(player);
						await player.useCard({ name: "juedou", isCard: true }, result2.targets[0], "noai");
					} else {
						await target.addTempSkills("sbwushuang", { player: "phaseAfter" });
						target.storage.sbwushuangCount = true;
					}
				}
			},
			derivation: "sbwushuang",
		},
		//谋陆逊
		xinxhjdcsbjunmou: {
			audio: 'dcsbjunmou',
			group: "xinxhjdcsbjunmou_change",
			audioname: ["dc_sb_luxun_shadow"],
			zhuanhuanji(player, skill) {
				player.storage[skill] = !player.storage[skill];
				player.changeSkin({ characterName: "xinxhj_dc_sb_luxun" }, "dc_sb_luxun" + (player.storage[skill] ? "_shadow" : ""));
			},
			marktext: "☯",
			mark: true,
			intro: {
				content(storage, player) {
					if (!storage) {
						return `一张牌结算结束后，若此牌的目标包括你，你可以摸一张牌并选择一张手牌，此牌视为无次数限制的火【杀】。`;
					}
					return `一张牌结算结束后，若此牌的目标包括你，你可以摸一张牌并选择一张手牌，重铸此牌并横置一名角色。`;
				},
			},
			trigger: {
				global: ["useCardAfter"],
			},
			filter(event, player) {
				return event.targets?.includes(player);
			},
			check: () => true,
			frequent: true,
			async content(event, trigger, player) {
				const bool = player.storage[event.name];
				player.changeZhuanhuanji(event.name);
				await player.draw();
				if (!player.countCards("h")) {
					return;
				}
				const result = await player.chooseCard(`隽谋：选择一张手牌，${bool ? "重铸此牌并横置一名角色" : "此牌视为无次数限制的火【杀】"}`, "h", true).forResult();
				if (result?.cards?.length) {
					const card = result.cards[0];
					if (!bool) {
						player.addSkill(event.name + "_sha");
						player.addGaintag(card, event.name + "_sha");
					} else {
						await player.recast(card);
						if (game.hasPlayer(target => !target.isLinked())) {
							const resultx = await player
								.chooseTarget("隽谋：横置一名角色", true, (card, player, target) => {
									return !target.isLinked();
								})
								.set("ai", target => -get.attitude(get.player(), target))
								.forResult();
							if (resultx?.targets?.length) {
								const target = resultx.targets[0];
								player.line(target, "yellow");
								await target.link(true);
							}
						}
					}
				}
			},
			subSkill: {
				sha: {
					mod: {
						cardname(card, player, name) {
							if (card.hasGaintag("xinxhjdcsbjunmou_sha")) {
								return "sha";
							}
						},
						cardnature(card, player, nature) {
							if (card.hasGaintag("xinxhjdcsbjunmou_sha")) {
								return "fire";
							}
						},
						cardUsable(card, player, num) {
							if (card.cards?.length !== 1 || !card.isCard) {
								return;
							}
							if (card.cards[0].hasGaintag("xinxhjdcsbjunmou_sha")) {
								return Infinity;
							}
						},
					},
					forced: true,
					popup: false,
					charlotte: true,
					firstDo: true,
					trigger: {
						player: "useCard1",
					},
					filter(event, player) {
						return (
							event.addCount !== false &&
							event.card.isCard &&
							event.cards?.length == 1 &&
							player.hasHistory("lose", evt => {
								if ((evt.relatedEvent || evt.getParent()) !== event) {
									return false;
								}
								return evt.hs.length == 1 && Object.values(evt.gaintag_map).flat().includes("xinxhjdcsbjunmou_sha");
							})
						);
					},
					async content(event, trigger, player) {
						trigger.addCount = false;
						const stat = player.getStat().card,
							name = trigger.card.name;
						if (typeof stat[name] == "number") {
							stat[name]--;
						}
						game.log(trigger.card, "不计入次数");
					},
				},
				change: {
					audio: "dcsbjunmou",
					audioname: ["dc_sb_luxun_shadow"],
					trigger: {
						global: "phaseBefore",
						player: "enterGame",
					},
					filter(event, player) {
						return event.name != "phase" || game.phaseNumber == 0;
					},
					prompt2(event, player) {
						return "切换【隽谋】为状态" + (player.storage.xinxhjdcsbjunmou ? "阳" : "阴");
					},
					check: () => Math.random() > 0.5,
					content() {
						player.changeZhuanhuanji("xinxhjdcsbjunmou");
					},
				},
			},


		},
		xinxhjdcsbzhanyan: {
			audio: 'dcsbzhanyan',
			audioname: ["dc_sb_luxun_shadow"],
			limited: true,
			enable: "phaseUse",
			skillAnimation: true,
			animationColor: "wood",
			filter(event, player) {
				return game.hasPlayer(target => target.isLinked() && target != player);
			},
			filterTarget(card, player, target) {
				return target.isLinked() && target != player;
			},
			selectTarget: [1, Infinity],
			multitarget: true,
			multiline: true,
			async content(event, trigger, player) {
				player.awakenSkill(event.name);
				player.addTempSkill(event.name + "_draw");
				let { targets } = event;
				await player.draw(targets.length);
				while (true) {
					targets = targets.filter(target => target.isIn() && target.countCards("h"));
					if (!targets.length) {
						break;
					}
					const showEvent = player
						.chooseCardOL(targets, "绽炎：请选择要展示的牌", true)
						.set("ai", function (card) {
							return Math.random();
						})
						.set("source", player);
					showEvent.aiCard = function (target) {
						const hs = target.getCards("h");
						return { bool: true, cards: [hs.randomGet()] };
					};
					showEvent._args.remove("glow_result");
					const result = await showEvent.forResult();
					const cards = [];
					for (var i = 0; i < targets.length; i++) {
						cards.push(result[i].cards[0]);
					}
					const suits = cards.map(card => get.suit(card)).unique();
					const next = player
						.showCards(cards, `${get.translation(player)} 发动了【${get.translation(event.name)}】`, false)
						.set("showers", targets)
						.set("customButton", button => {
							const target = get.owner(button.link);
							if (target) {
								const div = button.querySelector(".info");
								div.innerHTML = "<span style = 'font-weight:bold'>" + get.translation(get.suit(button.link, target)) + target.getName() + "</span>";
							}
						})
						.set("delay_time", targets.length * 2)
						.set("closeDialog", false);
					await next;
					const id = next.videoId;

					const update = function (id, suits) {
						const dialog = get.idDialog(id);
						if (dialog) {
							const div = dialog.querySelector(".caption");
							div.innerHTML = `绽炎：你可以弃置任意张花色为<span style = "font-weight:bold;font-size: 150%">${get.translation(suits)}</span>的牌对所选角色造成1点火焰伤害`;
							ui.update();
						}
					};
					if (player == game.me) {
						update(id, suits);
					} else if (player.isOnline()) {
						player.send(update, id, suits);
					}
					const nextx = player.chooseCardTarget({
						prompt: false,
						dialog: get.idDialog(id),
						filterCard(card) {
							if (!get.event().suits.includes(get.suit(card, get.player()))) {
								return false;
							}
							return lib.filter.cardDiscardable.apply(this, arguments);
						},
						selectCard: [1, Infinity],
						filterTarget(card, player, target) {
							const selected = ui.selected.cards;
							if (!selected.length) {
								return false;
							}
							const suits = selected.map(card => get.suit(card, player)).unique();
							return suits.includes(get.suit(get.event().cards[get.event().targets.indexOf(target)], target));
						},
						//complexTarget: true,
						selectTarget: -1,
						suits: suits,
						cards: cards,
						targets: targets,
						position: "he",
						ai1(card) {
							return 10 - get.value(card);
						},
					});
					nextx.set(
						"targetprompt2",
						nextx.targetprompt2.concat([
							target => {
								const evt = get.event();
								if (!target.isIn() || !evt.filterTarget(null, get.player(), target)) {
									return;
								}
								const card = evt.cards[evt.targets.indexOf(target)];
								if (!card) {
									return;
								}
								const suit = get.suit(card, target);
								const color = get.color(card, target);
								const str = get.translation(suit);
								return `<span style = "color:${color};font-weight:bold;font-size: 200%">${str}</span>`;
							},
						])
					);
					const resultx = await nextx.forResult();
					game.broadcastAll("closeDialog", id);
					if (resultx?.cards?.length && resultx.targets?.length) {
						const damage = resultx.targets;
						await player.discard(resultx.cards);
						player.line(damage, "fire");
						const damaged = [];
						await game.doAsyncInOrder(damage, async target => {
							const next = target.damage("fire");
							await next;
							damaged.addArray(targets.filter(i => i.hasHistory("damage", evt => (evt.getParent()?.getTrigger() || evt) == next)));
						});
						if (damaged.length != event.targets.length) {
							targets.forEach(target => {
								if (!damaged.includes(target)) {
									target.chat("☝🤓唉，没打着");
									target.throwEmotion(player, ["egg", "shoe"].randomGet());
								}
							});
							break;
						}
					} else {
						targets.forEach(target => {
							target.chat("☝🤓唉，没打着");
							target.throwEmotion(player, ["egg", "shoe"].randomGet());
						});
						break;
					}
				}
				player.removeSkill(event.name + "_draw");
			},
			subSkill: {
				draw: {
					audio: "dcsbzhanyan",
					charlotte: true,
					forced: true,
					trigger: {
						player: "loseAfter",
						global: ["gainAfter", "loseAsyncAfter", "addJudgeAfter", "addToExpansionAfter", "equipAfter"],
					},
					filter(event, player) {
						return event.getl?.(player)?.cards2?.length;
					},
					async content(event, trigger, player) {
						await player.draw(trigger.getl?.(player)?.cards2?.length);
					},
				},
			},
			ai: {
				order: 1,
				result: {
					target: -1,
				},
			},

		},
		//谋曹丕
		xinxhjxingshang: {
			getLimit: 9,
			getList: [
				{
					cost: 2,
					prompt: () => "令一名角色复原武将牌",
					filter: () => game.hasPlayer(target => target.isLinked() || target.isTurnedOver()),
					filterTarget: {
						filterTarget: (card, player, target) => target.isLinked() || target.isTurnedOver(),
					},
					async content(player, target) {
						if (target.isLinked()) {
							await target.link(false);
						}
						if (target.isTurnedOver()) {
							await target.turnOver(false);
						}
					},
					ai: {
						result: {
							target(player, target) {
								let res = 0;
								if (target.isLinked()) {
									res = 0.3;
								}
								if (target.isTurnedOver()) {
									res += 3.5 * get.threaten(target, player);
								}
								return res;
							},
						},
					},
				},
				{
					cost: 2,
					prompt: () => "令一名角色摸" + get.cnNumber(Math.min(5, Math.max(2, game.dead.length))) + "张牌",
					filter: () => true,
					filterTarget: {
						filterTarget: true,
					},
					async content(player, target) {
						await target.draw(Math.min(5, Math.max(2, game.dead.length)));
					},
					ai: {
						result: {
							player(player, target) {
								return get.effect(target, { name: "draw" }, player, player) * Math.min(5, Math.max(2, game.dead.length));
							},
						},
					},
				},
				{
					cost: 5,
					prompt: () => "令一名体力上限小于10的角色回复1点体力，增加1点体力上限，随机恢复一个废除的装备栏",
					filter: () => game.hasPlayer(target => target.maxHp < 10),
					filterTarget: {
						filterTarget: (card, player, target) => target.maxHp < 10,
					},
					async content(player, target) {
						await target.recover();
						await target.gainMaxHp();
						let list = Array.from({ length: 13 }).map((_, i) => "equip" + parseFloat(i + 1));
						list = list.filter(i => target.hasDisabledSlot(i));
						if (list.length) {
							await target.enableEquip(list.randomGet());
						}
					},
					ai: {
						result: {
							target(player, target) {
								let res = 0.2;
								if (target.isHealthy()) {
									res += 0.4;
								}
								if (
									Array.from({ length: 5 })
										.map((_, i) => "equip" + parseFloat(i + 1))
										.some(i => target.hasDisabledSlot(i))
								) {
									res += 0.3;
								}
								return res + get.recoverEffect(target, target, target) / 16;
							},
						},
					},
				},
				{
					cost: 5,
					prompt: () => "获得一名已阵亡角色的武将牌上的所有技能，然后失去〖行殇〗〖放逐〗〖颂威〗",
					filter: () => game.dead.some(target => target.getStockSkills(true, true).some(i => get.info(i) && !get.info(i).charlotte)),
					filterTarget: {
						filterTarget(card, player, target) {
							if (!target.isDead()) {
								return false;
							}
							return target.getStockSkills(true, true).some(i => get.info(i) && !get.info(i).charlotte);
						},
						deadTarget: true,
					},
					async content(player, target) {
						await player.changeSkills(
							target.getStockSkills(true, true).filter(skill => get.info(skill) && !get.info(skill).charlotte),
							["xinxhjxingshang", "xinxhjfangzhu", "xinxhjsongwei"]
						);
					},
					ai: {
						result: {
							player(player, target) {
								return ["name", "name1", "name2"].reduce((sum, name) => {
									if (!target[name] || !lib.character[target[name]] || (name == "name1" && target.name1 == target.name)) {
										return sum;
									}
									return sum + get.rank(target[name], true);
								}, 0);
							},
						},
					},
				},
			],
			marktext: "颂",
			intro: {
				name: "颂",
				content: "mark",
			},
			audio: "sbxingshang",
			enable: "phaseUse",
			filter(event, player) {
				return get.info("xinxhjxingshang").getList.some(effect => {
					return player.countMark("xinxhjxingshang") >= effect.cost && effect.filter(player);
				});
			},
			usable: 2,
			chooseButton: {
				dialog() {
					let dialog = ui.create.dialog("行殇：请选择一项", "hidden");
					const list = get.info("xinxhjxingshang").getList.slice();
					dialog.add([
						list.map(effect => {
							return [effect, "移去" + effect.cost + "个“颂”标记，" + effect.prompt()];
						}),
						"textbutton",
					]);
					return dialog;
				},
				filter(button, player) {
					const effect = button.link;
					return player.countMark("xinxhjxingshang") >= effect.cost && effect.filter(player);
				},
				check(button) {
					const player = get.event().player,
						effect = button.link;
					return Math.max(
						...game
							.filterPlayer(target => {
								const filterTarget = effect.filterTarget.filterTarget;
								if (!filterTarget) {
									return target == player;
								}
								if (typeof filterTarget == "function") {
									return filterTarget(null, player, target);
								}
								return true;
							})
							.map(target => {
								game.broadcastAll(effect => (lib.skill["xinxhjxingshang_aiSkill"].ai = effect.ai || {}), effect);
								return get.effect(target, "xinxhjxingshang_aiSkill", player, player);
							})
					);
				},
				backup(links, player) {
					const effect = links[0];
					return {
						effect: effect,
						audio: "sbxingshang",
						filterCard: () => false,
						selectCard: -1,
						...effect.filterTarget,
						async content(event, trigger, player) {
							const effect = lib.skill.xinxhjxingshang_backup.effect;
							player.removeMark("xinxhjxingshang", effect.cost);
							await effect.content(player, ...event.targets);
						},
						ai: effect.ai,
					};
				},
				prompt(links, player) {
					const effect = links[0],
						str = "###行殇###";
					return str + '<div class="text center">' + "移去" + effect.cost + "个“颂”标记，" + effect.prompt() + "</div>";
				},
			},
			ai: {
				order: 6.5,
				result: {
					player(player) {
						const list = get.info("xinxhjxingshang").getList.filter(effect => {
							return player.countMark("xinxhjxingshang") >= effect.cost && effect.filter(player);
						});
						return Math.max(
							...list.map(effect => {
								return Math.max(
									...game
										.filterPlayer(target => {
											const filterTarget = effect.filterTarget.filterTarget;
											if (!filterTarget) {
												return target == player;
											}
											if (typeof filterTarget == "function") {
												return filterTarget(null, player, target);
											}
											return true;
										})
										.map(target => {
											game.broadcastAll(effect => (lib.skill["xinxhjxingshang_aiSkill"].ai = effect.ai || {}), effect);
											return get.effect(target, "xinxhjxingshang_aiSkill", player, player);
										})
								);
							})
						);
					},
				},
			},
			group: "xinxhjxingshang_gain",
			subSkill: {
				aiSkill: {},
				backup: {},
				gain: {
					audio: "sbxingshang",
					trigger: { global: ["die", "damageEnd"] },
					filter(event, player) {
						if (player.countMark("xinxhjxingshang") >= get.info("xinxhjxingshang").getLimit) {
							return false;
						}
						return event.name == "die" || !player.getHistory("custom", evt => evt.xinxhjxingshang).length;
					},
					forced: true,
					locked: false,
					async content(event, trigger, player) {
						player.addMark("xinxhjxingshang", Math.min(2, get.info("xinxhjxingshang").getLimit - player.countMark("xinxhjxingshang")));
						if (trigger.name == "damage") {
							player.getHistory("custom").push({ xinxhjxingshang: true });
						}
					},
				},
			},
		},
		xinxhjfangzhu: {
			getList: [
				{
					cost: 1,
					prompt: () => "令一名其他角色于手牌中只能使用基本牌直到其回合结束",
					filter: player => get.mode() != "doudizhu" && game.hasPlayer(target => target != player && !target.getStorage("xinxhjfangzhu_ban").includes("basic")),
					filterTarget: {
						filterTarget: (card, player, target) => target != player && !target.getStorage("xinxhjfangzhu_ban").includes("basic"),
					},
					async content(player, target) {
						target.addTempSkill("xinxhjfangzhu_ban", { player: "phaseEnd" });
						target.markAuto("xinxhjfangzhu_ban", ["basic"]);
						lib.skill.xinxhjfangzhu_ban.init(target, "xinxhjfangzhu_ban");
					},
					ai: {
						result: {
							target(player, target) {
								return -(target.countCards("hs") + 2) / 3;
							},
						},
					},
				},
				{
					cost: 2,
					prompt: () => "令一名其他角色于手牌中只能使用锦囊牌直到其回合结束",
					filter: player => game.hasPlayer(target => target != player && !target.getStorage("xinxhjfangzhu_ban").includes("trick")),
					filterTarget: {
						filterTarget: (card, player, target) => target != player && !target.getStorage("xinxhjfangzhu_ban").includes("trick"),
					},
					async content(player, target) {
						target.addTempSkill("xinxhjfangzhu_ban", { player: "phaseEnd" });
						target.markAuto("xinxhjfangzhu_ban", ["trick"]);
						lib.skill.xinxhjfangzhu_ban.init(target, "xinxhjfangzhu_ban");
					},
					ai: {
						result: {
							target(player, target) {
								return -(target.countCards("hs") + 2) / 2;
							},
						},
					},
				},
				{
					cost: 3,
					prompt: () => "令一名其他角色于手牌中只能使用装备牌直到其回合结束",
					filter: player => get.mode() != "doudizhu" && game.hasPlayer(target => target != player && !target.getStorage("xinxhjfangzhu_ban").includes("equip")),
					filterTarget: {
						filterTarget: (card, player, target) => target != player && !target.getStorage("xinxhjfangzhu_ban").includes("equip"),
					},
					async content(player, target) {
						target.addTempSkill("xinxhjfangzhu_ban", { player: "phaseEnd" });
						target.markAuto("xinxhjfangzhu_ban", ["equip"]);
						lib.skill.xinxhjfangzhu_ban.init(target, "xinxhjfangzhu_ban");
					},
					ai: {
						result: {
							target(player, target) {
								return -target.countCards("hs") - 2;
							},
						},
					},
				},
				{
					cost: 2,
					prompt: () => "令一名其他角色的非Charlotte技能失效直到其回合结束",
					filter: player => get.mode() != "doudizhu" && game.hasPlayer(target => target != player),
					filterTarget: {
						filterTarget: lib.filter.notMe,
					},
					async content(player, target) {
						target.addTempSkill("xinxhjfangzhu_baiban", { player: "phaseEnd" });
					},
					ai: {
						result: {
							target(player, target) {
								return -target.getSkills(null, false).filter(i => get.info(i) && !get.info(i).charlotte).length * get.threaten(target, player);
							},
						},
					},
				},
				{
					cost: 2,
					prompt: () => "令一名其他角色不能响应另一名角色使用的牌直到其回合结束",
					filter(player) {
						return game.hasPlayer(target => {
							if (target !== player) {
								return game.hasPlayer(current => {
									if (current !== target) {
										return !current.getStorage("xinxhjfangzhu_kill").includes(target);
									}
									return false;
								});
							}
							return false;
						});
					},
					filterTarget: {
						filterTarget(card, player, target) {
							return ui.selected.targets.length > 0 || target !== player;
						},
						selectTarget: 2,
						targetprompt: ["被响应", "响应源"],
						multitarget: true,
					},
					async content(player, target, source) {
						source.addTempSkill("xinxhjfangzhu_kill", { player: "phaseEnd" });
						source.markAuto("xinxhjfangzhu_kill", [target]);
					},
				},
				{
					cost: 3,
					prompt: () => "令一名其他角色将武将牌翻面",
					filter: player => game.hasPlayer(target => target != player),
					filterTarget: {
						filterTarget: lib.filter.notMe,
					},
					async content(player, target) {
						await target.turnOver();
					},
					ai: {
						result: {
							target(player, target) {
								return target.isTurnedOver() ? 3.5 : -3.5;
							},
						},
					},
				},
			],
			audio: "sbfangzhu",
			enable: "phaseUse",
			filter(event, player) {
				return get.info("xinxhjfangzhu").getList.some(effect => {
					return player.countMark("xinxhjxingshang") >= effect.cost && effect.filter(player);
				});
			},
			usable: 1,
			chooseButton: {
				dialog() {
					let dialog = ui.create.dialog("放逐：请选择一项", "hidden");
					const list = get.info("xinxhjfangzhu").getList.slice();
					dialog.add([
						list.map(effect => {
							return [effect, "移去" + effect.cost + "个“颂”标记，" + effect.prompt()];
						}),
						"textbutton",
					]);
					return dialog;
				},
				filter(button, player) {
					const effect = button.link;
					return player.countMark("xinxhjxingshang") >= effect.cost && effect.filter(player);
				},
				check(button) {
					const player = get.event().player,
						effect = button.link;
					return Math.max(
						...game
							.filterPlayer(target => {
								const filterTarget = effect.filterTarget.filterTarget;
								if (!filterTarget) {
									return target == player;
								}
								if (typeof filterTarget == "function") {
									return filterTarget(null, player, target);
								}
								return true;
							})
							.map(target => {
								game.broadcastAll(effect => (lib.skill["xinxhjxingshang_aiSkill"].ai = effect.ai || {}), effect);
								return get.effect(target, "xinxhjxingshang_aiSkill", player, player);
							})
					);
				},
				backup(links, player) {
					const effect = links[0];
					return {
						effect: effect,
						audio: "sbfangzhu",
						audioname: ["mb_caomao"],
						filterCard: () => false,
						selectCard: -1,
						...effect.filterTarget,
						async content(event, trigger, player) {
							const effect = lib.skill.xinxhjfangzhu_backup.effect;
							player.removeMark("xinxhjxingshang", effect.cost);
							await effect.content(player, ...event.targets);
						},
						ai: effect.ai,
					};
				},
				prompt(links, player) {
					const effect = links[0],
						str = "###放逐###";
					return str + '<div class="text center">' + "移去" + effect.cost + "个“颂”标记，" + effect.prompt() + "</div>";
				},
			},
			ai: {
				combo: "xinxhjxingshang",
				order: 7,
				result: {
					player(player) {
						const list = get.info("xinxhjfangzhu").getList.filter(effect => {
							return player.countMark("xinxhjxingshang") >= effect.cost && effect.filter(player);
						});
						return Math.max(
							...list.map(effect => {
								return Math.max(
									...game
										.filterPlayer(target => {
											const filterTarget = effect.filterTarget.filterTarget;
											if (!filterTarget) {
												return target == player;
											}
											if (typeof filterTarget == "function") {
												return filterTarget(null, player, target);
											}
											return true;
										})
										.map(target => {
											game.broadcastAll(effect => (lib.skill["xinxhjxingshang_aiSkill"].ai = effect.ai || {}), effect);
											return get.effect(target, "xinxhjxingshang_aiSkill", player, player);
										})
								);
							})
						);
					},
				},
			},
			subSkill: {
				backup: {},
				baiban: {
					init(player, skill) {
						player.addSkillBlocker(skill);
						player.addTip(skill, "放逐 技能失效");
					},
					onremove(player, skill) {
						player.removeSkillBlocker(skill);
						player.removeTip(skill);
					},
					inherit: "baiban",
					marktext: "逐",
				},
				kill: {
					charlotte: true,
					onremove: true,
					marktext: "放",
					intro: { content: "$不能响应你使用的牌" },
					trigger: { player: "useCard1" },
					forced: true,
					popup: false,
					async content(event, trigger, player) {
						trigger.directHit.addArray(player.getStorage(event.name));
					},
					ai: {
						directHit_ai: true,
						skillTagFilter(player, tag, arg) {
							return player.getStorage("xinxhjfangzhu_kill").includes(arg?.target);
						},
					},
				},
				ban: {
					charlotte: true,
					mark: true,
					marktext: "禁",
					intro: {
						markcount: () => 0,
						content(storage) {
							if (storage.length > 1) {
								return "不能使用手牌";
							}
							return "于手牌中只能使用" + get.translation(storage[0]) + "牌";
						},
					},
					init(player, skill) {
						let storage = player.getStorage(skill);
						if (storage.length) {
							player.addTip(skill, "放逐 限" + (storage.length === 1 ? get.translation(storage[0])[0] : "手牌"));
						}
					},
					onremove(player, skill) {
						player.removeTip(skill);
						delete player.storage[skill];
					},
					mod: {
						cardEnabled(card, player) {
							const storage = player.getStorage("xinxhjfangzhu_ban");
							const hs = player.getCards("h"),
								cards = [card];
							if (Array.isArray(card.cards)) {
								cards.addArray(card.cards);
							}
							if (cards.containsSome(...hs) && (storage.length > 1 || !storage.includes(get.type2(card)))) {
								return false;
							}
						},
						cardSavable(card, player) {
							const storage = player.getStorage("xinxhjfangzhu_ban");
							const hs = player.getCards("h"),
								cards = [card];
							if (Array.isArray(card.cards)) {
								cards.addArray(card.cards);
							}
							if (cards.containsSome(...hs) && (storage.length > 1 || !storage.includes(get.type2(card)))) {
								return false;
							}
						},
					},
				},
			},
		},
		xinxhjsongwei: {
			audio: "sbsongwei",
			trigger: { player: "phaseUseBegin" },
			filter(event, player) {
				if (player.countMark("xinxhjxingshang") >= get.info("xinxhjxingshang").getLimit) {
					return false;
				}
				return game.hasPlayer(target => target.group == "wei" && target != player);
			},
			zhuSkill: true,
			forced: true,
			locked: false,
			async content(event, trigger, player) {
				player.addMark("xinxhjxingshang", Math.min(get.info("xinxhjxingshang").getLimit - player.countMark("xinxhjxingshang"), 2 * game.countPlayer(target => target.group == "wei" && target != player)));
			},
			group: "xinxhjsongwei_delete",
			subSkill: {
				delete: {
					audio: "sbsongwei",
					enable: "phaseUse",
					filter(event, player) {
						if (player.storage.xinxhjsongwei_delete) {
							return false;
						}
						return game.hasPlayer(target => lib.skill.xinxhjsongwei.subSkill.delete.filterTarget(null, player, target));
					},
					filterTarget(card, player, target) {
						return target != player && target.group == "wei" && target.getStockSkills(false, true).length;
					},
					skillAnimation: true,
					animationColor: "thunder",
					async content(event, trigger, player) {
						player.storage.xinxhjsongwei_delete = true;
						player.awakenSkill(event.name);
						event.target.removeSkills(event.target.getStockSkills(false, true));
					},
					ai: {
						order: 13,
						result: {
							target(player, target) {
								return -target.getStockSkills(false, true).length;
							},
						},
					},
				},
			},
		},





	},



};
