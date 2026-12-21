import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
import { xinx1Character as character } from "./character.js";

export let info = {
    name: 'xinx1',
    connect: true,
    character,
    connectBanned: [],//联机禁用，里面填武将ID会导致联机该武将被隐藏。
    //武将分包
    characterSort: {
        xinx1: {
            // 分包: ["武将ID","武将ID"],
            'xinxwanxi': ["xinx_zhenfu", "xinx_caoxian", "xinx_lingju", "xinx_diaochan", 'xinx_liutan', 'xinx_huangwudie', 'xinx_lvlingqi',
                'xinx_yanghuiyu', 'xinx_sunshangxiang', 'xinx_zhangchunhua', 'xinx_moqiongshu', 'xinx_bailingyun', 'xinxzhu_sunshangxiang'],
            'xinxyuhui': ['xinx_liuzan', 'xinx_zhangyì', 'xinxzhu_zhonghui', 'xinxzhu_jiangwei', 'xinx_zhugezhan', "xinx_jiangwei", "xinshu_jiangwei", "xinx_zhaoxiang",
                "xinx_caoying", "xinx_simashi", 'xinx_zhonghui', 'xinxyin_simashi', 'xinxying_jiangwei', 'xinx_dengai', 'xinxying_zhonghui',
                'xinx_simazhao', 'xinx_zhugedan', 'xinx_caoshuang', 'xinxzhu_simashi', 'xinxnew_zhonghui', 'xinx_duyu'],
            'sanfendingding': ['xinxzhu_luxun', "xinx_zhangliao", "xinx_zhaoyun", "xinx_zhouyu", "xinwei_zhangliao", "xxin_luxun", "xinx_caocao", 'xinx_guanyu',
                'xinx_zhugeliang', 'xinxshu_zhugeliang', 'xinx_simayi', 'xinx_lvmeng', 'xinxzhu_zhouyu', 'xinxying_simayi', 'xinx_shamoke'],
            'qunxiong': ['xinx_zuoci','xinxzhu_jiaxu', 'xinxzhu_lvbu', "xinx_xushao", "xinxqun_jiaxu", "xinx_guojia", 'xinx_jiaxu', 'xinx_lvbu', 'xinx_dongxie', 'xinxzhu_zhangliao',
                'xinxzhu_caocao', 'xinxzhu_zhaoyun', 'xinx_dongzhuo', 'xinx_wangyun', 'xinx_xurong', 'xinx_zoushi', 'xinx_yuanshao', 'xinx_chengong', 'xinx_yanrou',
                'xinxzhu_liubei', 'xinxzhu_hanfu'],
            'zigou': ['xinx_jiangzhuo', "xxyuexi", 'xinx_zengao', 'xinx_qinxi', 'xinx_qinlian', 'xinxying_zhangliao'],
            //'xuandiesheji': ['xinx_hanzhuo', 'xinxzhuowenjun'],


        }
    },
    //武将 'rare', 'epic', 'legend',['legend']

    /* character: {
        
    }, */
    //武将称号
    characterTitle: {
        xinxqun_jiaxu: '<font color=#d2b4de>线下★贾诩改</font>',
        xinxying_jiangwei: '<font color=#bb8fce>困麟求生</font>',
        xinxzhu_hanfu: '<font color=#C4B1FB>临晓却步</font>',
        xinxnew_zhonghui: '<font color=#A0B2DF>潜蛟觊天</font>',
        xinx_yanrou: '<font color=#F6D29C>度辽霜止</font>',
        xinxying_zhangliao: '<font color=#AEA5CA>醉刃同斟</font>',
    },
    characterSubstitute: {//皮肤切换

        xinx_zhaoxiang: [
            ['xinx_zhaoxiang_shadow', [((lib.device || lib.node) ? 'ext:' : 'db:extension-') + '永夜之境/image/xinx_zhaoxiang_shadow.png']],
        ],
        xinx_diaochan: [
            ['xinx_diaochan_shadow', [((lib.device || lib.node) ? 'ext:' : 'db:extension-') + '永夜之境/image/xinx_diaochan_shadow.png']],
        ],
        xinx_zhonghui: [
            ['xinx_zhonghui_shadow', [((lib.device || lib.node) ? 'ext:' : 'db:extension-') + '永夜之境/image/xinx_zhonghui_shadow.png']],
        ],
        xinx_jiangwei: [
            ['xinx_jiangwei_shadow', [((lib.device || lib.node) ? 'ext:' : 'db:extension-') + '永夜之境/image/xinx_jiangwei_shadow.png']],
        ],
        xinx_simayi: [
            ['xinx_simayi_shadow', [((lib.device || lib.node) ? 'ext:' : 'db:extension-') + '永夜之境/image/xinx_simayi_shadow.png']],
        ],
        xinx_simazhao: [
            ['xinx_simazhao_shadow', [((lib.device || lib.node) ? 'ext:' : 'db:extension-') + '永夜之境/image/xinx_simazhao_shadow.png']],
        ],
        xinxzhu_caocao: [
            ['xinxzhu_caocao_shadow', [((lib.device || lib.node) ? 'ext:' : 'db:extension-') + '永夜之境/image/xinxzhu_caocao_shadow.png']],
            //['xinxzhu_caocao_shadow',['ext:永夜之境/image/'+karimcop+'/xinxzhu_caocao_shadow.png']],
        ],
        xinx_caoxian: [
            ['xinx_caoxian_shadow', [((lib.device || lib.node) ? 'ext:' : 'db:extension-') + '永夜之境/image/xinx_caoxian_shadow.png']],
        ],
        xinx_moqiongshu: [
            ['xinx_moqiongshu_shadow', [((lib.device || lib.node) ? 'ext:' : 'db:extension-') + '永夜之境/image/xinx_moqiongshu_shadow.png']],
        ],
        xinxnew_zhonghui: [
            ['xinxnew_zhonghui_shadow', ['ext:永夜之境/image/xinx_zhonghui_shadow.png']],
        ],
    },
    //翻译
    translate: {
        xinx_zuoci:'杏左慈',
        xinx_zuoci_prefix: '杏',
        xinxzhu_jiaxu: '逐贾诩',
        xinxzhu_jiaxu_prefix: '逐',
        xinxzhu_luxun: '逐陆逊',
        xinxzhu_luxun_prefix: '逐',
        xinxzhu_zhonghui: '逐钟会',
        xinxzhu_zhonghui_prefix: '逐',
        xinxzhu_jiangwei: '逐姜维',
        xinxzhu_jiangwei_prefix: '逐',
        xinx_zhugezhan: '杏诸葛瞻',
        xinx_zhugezhan_prefix: '杏',
        xinx_shamoke: '杏沙摩柯',
        xinx_shamoke_prefix: '杏',
        xinxzhu_lvbu: '逐吕布',
        xinxzhu_lvbu_prefix: '逐',
        xinxying_zhangliao: '影张辽',
        xinxying_zhangliao_prefix: '影',
        xinx_duyu: '杏杜预',
        xinx_duyu_prefix: '杏',
        xinxzhu_hanfu: '逐韩馥',
        xinxzhu_hanfu_prefix: '逐',
        xinxzhu_liubei: '逐刘备',
        xinxzhu_liubei_prefix: '逐',
        xinx_yanrou: '杏阎柔',
        xinx_yanrou_prefix: '杏',
        xinxwanxi: '婉如清扬',
        xinxyuhui: '三分余晖',
        sanfendingding: '三分定鼎',
        qunxiong: '汉鹿争镞',
        zigou: '金焕刃',
        xxyuexi: "杏悦溪",
        xxyuexi_prefix: '杏',
        xxin_luxun: "杏陆逊",
        xxin_luxun_prefix: '杏',
        xinx_zhaoxiang: "杏赵襄",
        xinx_zhaoxiang_prefix: '杏',
        xinx_zhangliao: "杏张辽",
        xinx_zhangliao_prefix: '杏',
        xinx_lingju: "杏灵睢",
        xinx_lingju_prefix: '杏',
        xinx_caoxian: "杏曹宪",
        xinx_caoxian_prefix: '杏',
        xinx_zhenfu: "杏甄宓",
        xinx_zhenfu_prefix: '杏',
        xinx_zhaoyun: "杏赵云",
        xinx_zhaoyun_prefix: '杏',
        xinx_xushao: "杏许劭",
        xinx_xushao_prefix: '杏',
        xinx_zhouyu: "杏周瑜",
        xinx_zhouyu_prefix: '杏',
        xinx_jiangwei: "杏姜维",
        xinx_jiangwei_prefix: '杏',
        xinshu_jiangwei: "初姜维",
        xinshu_jiangwei_prefix: '初',
        xinxqun_jiaxu: '初贾诩',
        xinxqun_jiaxu_prefix: '初',
        xinwei_zhangliao: '初张辽',
        xinwei_zhangliao_prefix: '初',
        xinx_caoying: '杏曹婴',
        xinx_caoying_prefix: '杏',
        xinx_simashi: '杏司马师',
        xinx_simashi_prefix: '杏',
        xinx_diaochan: '杏貂蝉',
        xinx_diaochan_prefix: '杏',
        xinx_caocao: '杏曹操',
        xinx_caocao_prefix: '杏',
        xinx_guojia: '杏郭嘉',
        xinx_guojia_prefix: '杏',
        xinx_zhonghui: '旧杏钟会',
        xinx_zhonghui_prefix: '旧杏',
        xinx_jiaxu: '影贾诩',
        xinx_jiaxu_prefix: '影',
        xinx_liutan: '杏柳婒',
        xinx_liutan_prefix: '杏',
        xinx_huangwudie: '杏黄舞蝶',
        xinx_huangwudie_prefix: '杏',
        xinx_guanyu: '杏关羽',
        xinx_guanyu_prefix: '杏',
        xinx_zhugeliang: '杏卧龙',
        xinx_zhugeliang_prefix: '杏',
        xinxshu_zhugeliang: '杏诸葛亮',
        xinxshu_zhugeliang_prefix: '杏',
        xinxyin_simashi: '影司马师',
        xinxyin_simashi_prefix: '影',
        xinx_simayi: '杏司马懿',
        xinx_simayi_prefix: '杏',
        xinx_jiangzhuo: '杏姜灼',
        xinx_jiangzhuo_prefix: '杏',
        xinx_lvmeng: '杏吕蒙',
        xinx_lvmeng_prefix: '杏',
        xinx_lvlingqi: '杏吕玲绮',
        xinx_lvlingqi_prefix: '杏',
        xinx_zengao: '杏曾敖',
        xinx_zengao_prefix: '杏',
        xinxying_jiangwei: '影姜维',
        xinxying_jiangwei_prefix: '影',
        xinx_yanghuiyu: '杏羊徽瑜',
        xinx_yanghuiyu_prefix: '杏',
        xinx_sunshangxiang: '杏孙尚香',
        xinx_sunshangxiang_prefix: '杏',
        xinx_dengai: '杏邓艾',
        xinx_dengai_prefix: '杏',
        xinxying_zhonghui: '影钟会',
        xinxying_zhonghui_prefix: '影',
        xinx_lvbu: '杏吕布',
        xinx_lvbu_prefix: '杏',
        xinx_dongxie: '杏董翓',
        xinx_dongxie_prefix: '杏',
        xinx_zhangchunhua: '杏张春华',
        xinx_zhangchunhua_prefix: '杏',
        xinx_qinxi: '杏秦汐',
        xinx_qinxi_prefix: '杏',
        xinx_qinlian: '杏秦潋',
        xinx_qinlian_prefix: '杏',
        xinxzhu_zhangliao: '逐张辽',
        xinxzhu_zhangliao_prefix: '逐',
        xinx_simazhao: '杏司马昭',
        xinx_simazhao_prefix: '杏',
        xinxzhu_caocao: '逐曹操',
        xinxzhu_caocao_prefix: '逐',
        xinxzhu_zhouyu: '逐周瑜',
        xinxzhu_zhouyu_prefix: '逐',
        xinxying_simayi: '影司马懿',
        xinxying_simayi_prefix: '影',
        xinxzhu_zhaoyun: '逐赵云',
        xinxzhu_zhaoyun_prefix: '逐',
        xinx_dongzhuo: '杏董卓',
        xinx_dongzhuo_prefix: '杏',
        xinx_wangyun: '杏王允',
        xinx_wangyun_prefix: '杏',
        xinx_xurong: '杏徐荣',
        xinx_xurong_prefix: '杏',
        xinx_zoushi: '杏邹氏',
        xinx_zoushi_prefix: '杏',
        xinx_zhugedan: '杏诸葛诞',
        xinx_zhugedan_prefix: '杏',
        xinx_yuanshao: '杏袁绍',
        xinx_yuanshao_prefix: '杏',
        xinx_chengong: '杏陈宫',
        xinx_chengong_prefix: '杏',
        xinx_caoshuang: '杏曹爽',
        xinx_caoshuang_prefix: '杏',
        xinx_moqiongshu: '杏莫琼树',
        xinx_moqiongshu_prefix: '杏',
        xinx_bailingyun: '杏柏灵筠',
        xinx_bailingyun_prefix: '杏',
        xinxzhu_simashi: '逐司马师',
        xinxzhu_simashi_prefix: '逐',
        xinxnew_zhonghui: '杏钟会',
        xinxnew_zhonghui_prefix: '杏',
        xinxzhu_sunshangxiang: '逐孙尚香',
        xinxzhu_sunshangxiang_prefix: '逐',
        xinx_zhangyì: "杏张翼",
        xinx_zhangyì_prefix: "杏",
        xinx_liuzan: "杏留赞",
        xinx_liuzan_prefix: "杏",




        //技能翻译
        xinxhuashen: '化身',
        xinxhuashen_info: `游戏开始时，你将剩余武将牌堆中的随机三张牌置于武将牌上，称为“化身”，然后可以选择一张展示。你拥有展示“化身”的所有技能直到其被替换，且你的体力上限与上限最高的已展示“化身”相同。出牌阶段结束时或你受到伤害后，你可以更换任意张展示的“化身”。`,
        xinxxinsheng: '新生',
        xinxxinsheng_info: `你造成伤害后，可以重铸一张未展示的“化身”。第奇数轮/偶数轮结束时，你获得一张新“化身”/展示一张“化身”。`,
        xinxyihuo: '移祸',
        xinxyihuo_info: `出牌阶段各限一次。若你本轮未造成/造成过伤害，你可以选择一名角色半数向上张牌，令其将这些牌当作由你指定目标的【兵临城下】/【决斗】使用，期间目标可以将一个区域的所有牌当作【闪】/【杀】来使用/打出。`,
        xinxjiece: '劫策',
        xinxjiece_info: `每回合限一次，有角色使用或打出转化牌后，你可以获得${get.poptip('xinx_dipai')}，或令其对自己依次使用底牌。`,
        xinxfenyin: '奋音',
        xinxfenyin_info: `锁定技，你的判定阶段/摸牌阶段改为①视为使用一张基本牌/②视为使用一张单目标普通锦囊牌。若结算后你未造成伤害/造成过伤害，将①/②的时机上移/下移一个阶段（若移动时被另一者阻挡，则不移动）。`,
        xinxliji: '力激',
        xinxliji_info: `觉醒技，当${get.poptip('xinxfenyin')}的①位于结束阶段，且②位于弃牌阶段时，你删除${get.poptip('xinxfenyin')}的移动效果，然后将判定阶段/摸牌阶段改为①/②。`,
        xinxqiedai: '且待',
        xinxqiedai_info: `你使用实体${get.poptip('xinx_jishipai')}结算后，将之${get.poptip('xinx_diezhi')}于一张牌A上，然后可以视为使用牌A中的一张牌且仅能指定一名目标。`,
        xinxqiezhi: '且至',
        xinxqiezhi_info: `①你的叠置牌不计入手牌上限且无法使用。②准备阶段，你可以失去本项，选择你上轮造成或受到伤害数的之一，然后分配等量火焰伤害（至多为3）。期间有角色因此进入濒死时，你回复1点体力并摸两张牌。`,
        xinxnewzhiyi: "执义",
        xinxnewzhiyi_info: `你每回合使用或打出前三张实体${get.poptip('xinx_jishipai')}时，摸一张牌并可以于此牌结算后视为使用一张无距离限制的同名牌。（若响应了牌，则视为使用被响应的牌）`,
        xinxnewquanpao: '权袍',
        xinxnewquanpao_info: `出牌阶段限一次或你受到伤害后，你可以摸两张牌并将至多三张牌${get.poptip('xinx_diezhi')}于一张牌上，然后若当前回合角色不为你，其将一张牌叠置于此牌上。`,
        xinxlingyun: '凌云',
        xinxlingyun_info: `你因${get.poptip('xinx_diezhi')}收回剩余牌时，重铸之并摸一张牌。`,//你不因使用手牌造成伤害时，
        xinxnewpixing: '披星',
        xinxnewpixing_info: '你摸牌时，改为观看牌堆顶两倍摸牌数张牌，获得摸牌数+1张牌。若获得的牌类型相同，你使用之时无次数限制。',
        xinxnewpanzhi: '磐志',
        xinxnewpanzhi_info: '你弃牌时，改为选择一名其他角色等量张牌，将其与你即将弃置的牌置于牌堆底。若这些牌颜色相同，你获得之。',
        xinxqiongfa: '穷伐',
        xinxqiongfa_info: '你每回合首次造成伤害时，改为摸等量张牌，若获得的牌花色相同，则弃置之并令受伤角色失去等量体力。',
        xinxxiyan: '熄炎',
        xinxxiyan_info: '限定技，出牌阶段，你可以将手牌弃至体力值，以移至一名其他角色的上家，你获得其原座次，其余角色座次依次后移，然后获得经过角色各一张牌并于本轮调离之。',
        xinxnewjingong: '矜功',
        xinxnewjingong_info: '锁定技，你对座位号大于你的一名角色连续使用牌时，若与上一张被使用的牌名字数不同，令一名目标角色交给你一个勾玉或技能；你被其他角色连续使用牌时，此牌改为受伤角色摸两张牌的【杀】。',//座位号小于你的一名角色
        xinxhuangzhan: '惶战',
        xinxhuangzhan_info: '你或队友每回合首次使用牌时，你可以令此牌无效并摸目标数张牌。当前回合结束时，若其本回合未造成伤害，你与其各失去1点体力，否则其执行一个额外回合。',
        xinxfuwang: '负望',
        xinxfuwang_info: '转换技，你的体力值变为1或更低时，你可以：阳，令一名角色将所有牌当作【杀】对你使用，若未造成伤害，你回复体力至2点；阴，将所有牌当作【决斗】使用，若造成伤害，你摸牌至体力上限。',
        xinxfuwang_append: '<span style="font-family: yuanli">辜负众望，亦或不负所望。</span>',
        xinxjili: '蒺藜',
        xinxjili_info: '每回合每项限一次，你使用或打出牌时可以选择一项：摸X张牌，令此牌结算X次，本轮攻击范围+1。（X为你的攻击范围）',
        xinxnewshiji: '弑戟',
        xinxnewshiji_info: '你造成伤害时，若受伤角色与你阵营相同，你可以杀死之，然后获得其所有牌和技能，增加其体力值点体力上限并回复等量体力值、摸等量张牌。',
        xinxnewwushuang: '无双',
        xinxnewwushuang_info: '锁定技，准备阶段，你获得一张【杀】，你使用因此获得的牌时无次数限制且无法被响应。',
        xinxyufu: '迂覆',
        xinxyufu_info: `连招技（黑色牌+${get.poptip('xinx_jishipai')}）。你选择一名目标角色，将你与其至多X张牌替换为【影】（X为本回合本技能发动次数）。【影】无法被弃置，进入弃牌堆时不会被销毁。`,
        xinxliangye: '良夜',
        xinxliangye_info: `每回合每种牌名限一次，你可以将1/2张【影】当任意普通锦囊牌/基本牌使用，然后失去并获得${get.poptip('xinxyinghuanren')}/获得并发动${get.poptip('xinxyinghuanren')}①。`,
        xinxyinghuanren: '焕刃',
        xinxyinghuanren_info: `①每轮开始时，你可以视为使用无距离限制的［【杀】］。②你造成伤害后，选择你与受伤角色的一张牌，若此牌有合法目标，你将之加入${get.poptip('xinxyinghuanren')}的[]中，否则你获得之并令本技能本回合失效。`,
        xinxcongfeng: '从风',
        xinxcongfeng_info: '锁定技，你于出牌阶段的可用牌名范围为你上家本轮使用过的牌名。你于本阶段使用牌无距离次数限制，每使用一张牌便摸两张牌，若无牌可用，你结束本回合。',
        xinxchouhuang: '踌惶',
        xinxchouhuang_info: `每轮限一次，当你成为其他角色使用牌的目标后，你可以将半数向上手牌交给一名其他角色并令此牌对你无效，然后交出牌的牌名不受${get.poptip('xinxcongfeng')}限制。`,
        xinxlianlin: '敛麟',
        xinxlianlin_info: '每回合限一次，准备阶段或当你受到伤害后，你可以重铸一名角色一张牌，令你下次摸牌数+X（X为此牌在其区域内保留的回合数，至多为5）。',
        xinxshibei: '誓北',
        xinxshibei_info: `每回合限一次，你使用伤害牌指定其他角色为目标时，或成为其他角色使用伤害牌的目标时，若目标唯一，你可以摸X张牌，然后选择一项：<br>1.你弃置点数小于X的手牌，其弃置点数大于X的手牌。<br>2.此阶段结束时可将X张牌当额外亮出X张牌的【兵临城下】对其使用。（X为其手牌数）。`,
        xinxsaran: '飒然',
        xinxsaran_info: `准备阶段，你可以选择你与一名其他角色至多各三张牌，将之置入各自的装备区。然后你重铸因此被顶替或未置入装备区的牌。`,
        xinxnigong: '逆弓',
        xinxnigong_info: `你不因本技能使用牌指定其他角色为唯一目标时，或成为其他角色使用牌的目标时，你可以将你/其装备区的一张牌当【无中生有】/火【杀】使用（无距离限制）。`,
        xinxyinxi: "吟兮",
        xinxyinxi_info: "锁定技。准备阶段，你可以令一名其他角色获得一枚“吟”标记。有“吟”的角色使用牌时，你可令此牌无效或无法被响应，然后你获得此牌对应的实体牌，其移去所有“吟”并令你摸等量张牌。",
        xinxjiangchun: "绛唇",
        xinxjiangchun_info: "锁定技，当你受到其他角色造成的伤害后，你令伤害来源获得一枚“吟”标记。然后场上有“吟”的角色选择一项：1.交给你一张牌。2.获得一枚“吟”标记。",
        dz_xing_duanmou: "断谋",
        dz_xing_duanmou_info: "其他角色的回合开始时，若其体力值大于手牌数，你可为其指定两张任意牌名。若如此做，该角色摸牌阶段，改为从牌堆／弃牌堆获得你指定的牌（若没有指定的牌，则改为获得一张【杀】）。",
        xing_dengbei: "登北",
        xing_dengbei_info: "每轮限一次。其他角色的回合内，当你使用牌指定其他角色为目标后或成为其他角色使用牌的目标后，你可与一名其他角色交换手牌或装备区里的牌。",
        xing_xingyu: "星雨",
        xing_xingyu_xingluo: "星落",
        xing_xingyu_info: "锁定技。①准备阶段，你将牌堆顶X张牌（X为场上存活其他角色数）标记为“星落”，并令所有其他角色随机以一张非“星落”手牌交换。②“星落”仅你可使用或打出。当你获得牌时，将其标记为“星落”。",
        xing_ningshuang: "凝霜",
        xing_ningshuang_info: `转换技。一名角色的回合结束时，若你本回合使用过基本牌，则你可以：阳，观看一名角色的手牌并获得其区域一张牌，然后将其随机一张非“星落”手牌标记为“星落”；阴，令${get.poptip('xinx_ewaidepai')}+1且获得${get.poptip('xing_zhupo')}直到再次发动此技能。`,
        xing_zhupo: "铸魄",
        xing_zhupo_info: "锁定技。每回合限一次，你可将一张牌当做任意基本牌使用或打出。",
        xing_hanming: '汉明',
        xing_hanming_info: '限定技，当你进入濒死状态时，你可以弃置所有牌，令其他角色弃置所有非“星落”手牌。',
        xxxhuanren: "焕刃",
        xxxhuanren_info: "每回合限一次，当你使用牌指定一名其他角色为唯一目标后，你可以令一名其他角色重铸其区域的所有牌，然后若其重铸的牌中有：基本牌，你获得之；锦囊牌，你可以使用其中的一张牌；装备牌，你令此牌额外结算一次。",
        xxxzhenxi: "震袭",
        xxxzhenxi_info: "锁定技，每回合限一次。当你对其他角色造成伤害时，你可以获得其武将牌上的一个技能，然后其失去此技能。当其对你造成伤害后，你为其恢复一个以此法失去的技能。",
        xxxzhenxi1: "金焕刃",
        xxxzhenxi_append: '<span style="font-family: yuanli">金焕刃。以至亲之血，哺其锐锋。此刃出鞘，无人不惧。</span>',
        xinxsongqu: "送曲",
        xinxsongqu_info: "出牌阶段限一次，你将一张牌交给一名其他角色。直到你下回合开始：①当其使用与此牌类型和颜色均相同的牌时，你可以选择至多两项未选择过的：1.令其对自己造成1点伤害； 2.令此牌无效；3.令其回复1点体力；4.令其获得此牌。",
        xinxfushen: "浮生",
        xinxfushen_info: "锁定技。当一名角色造成1点伤害后，你令其获得1枚“生”；一名角色的结束阶段，你移除场上所有的“生”并摸等量的牌。",
        xinxguizi: "瑰姿",
        xinxguizi_info: "锁定技，每回合限一次，当你受到伤害时，若伤害来源有“生”，你防止此伤害。",
        xinxchiyu: "赤羽",
        xinxchiyu_tag: "羽",
        xinxchiyu_info: "锁定技。当你使用或打出红色牌时，将牌堆顶的一张牌置于你的武将牌上，称为“羽”。你可以将“羽”如手牌般使用或打出（无次数距离限制）。",
        xinxshuangmang: "霜芒",
        xinxshuangmang_info: "当你将“羽”置于武将牌上时，若此“羽”可以使用，可立即使用“羽”。每回合限一次，你可将一张“羽”当作任意基本牌或锦囊牌使用。",
        xinxshiren: "识人",
        xinxshiren_info: "锁定技。每回合限两次。每轮开始时或当你造成伤害后，若你以此法获得的技能数不大于3，你从五张武将牌中选择一个技能获得之。每轮结束时，你可以失去任意个以此法获得的技能，然后摸等量的牌。",
        xinxqianqiu: "千秋",
        xinxqianqiu_info: "锁定技，你不能成为延时锦囊的目标。当你受到不为实体牌造成的伤害时，防止此伤害。",
        xinxzhuoshao: "灼灭",
        xinxzhuoshao_info: "①一名的角色准备阶段开始前，若其有“灼”，你移去其一枚“灼”并选择一项：1.令其受到1点火焰伤害。2.令其摸一张牌。②有“灼”的角色受到伤害后，你摸一张牌。",
        xinxcangyan: "苍焱",
        xinxcangyan_info: "锁定技。当你获得或失去牌后，若此牌花色:<br>为♦️，你随机令一名其他角色获得一枚“灼”；<br>为♥️，你回复1点体力；<br>为♠️，你随机令一名其他角色弃置一张手牌；<br>为♣️，你随机获得一名其他角色场上一张牌。",
        xing_sizhu: '思助',
        xing_sizhu_info: '锁定技，每回合每种牌字数限一次。当你不因本技能使用或打出牌结算完毕后，你视为使用一张与此牌字数相同的基本牌或普通锦囊牌（无距离和次数限制），然后你可将此牌对应的所有实体牌交给一名其他角色。',
        xing_mengran: '梦染',
        xing_mengran_info: '每轮限一次，你可以视为使用或打出一张基本牌。',
        dz_xing_beifa: "北伐",
        dz_xing_beifa_info: "锁定技。①当你对一名其他角色造成伤害时，令其将一张牌置于其武将牌上，称为“伐”，然后其获得技能〖悖逆〗。②当你使用牌指定其他角色为目标时，若其有“伐”，你摸一张牌。",
        dz_xing_beini: "悖逆",
        dz_xing_beini_info: "锁定技。一名角色的结束阶段，若你本回合造成过伤害，你选择一名拥有技能【北伐】的其他角色。你交给其一张手牌并令其摸一张牌。否则你失去1点体力。",
        dz_xing_quanxiang: "劝降",
        dz_xing_quanxiang_info: "出牌阶段限一次。你可以选择一名其他角色，其移去所有“伐”并受到等量的伤害（至少为1）。当有“伐”因你移除而进入弃牌堆时，你获得之。",
        dz_xing_bugui: "不归",
        dz_xing_bugui_info: "结束阶段，若场内有“伐”的角色数大于1，你加1点体力上限并回复1点体力，移去场内所有的“伐”，并对因此而移去“伐”的角色造成等同于移除数的伤害。",
        xinxpanzhi: '磐志',
        xinxpanzhi_info: '锁定技。准备阶段，你观看牌堆顶X张牌（X为你的体力值且至多为5），使用其中任意张牌，然后获得剩余的牌并失去1点体力。',
        xinxlinyou: '麟佑',
        xinxlinyou_info: '锁定技。 每回合每项限一次。你使用或打出以下牌时，获得附加效果。<li>「杀」：可将此【杀】改为任意属性。<li>「闪/无懈可击/装备牌/延时类锦囊牌」：对一名其他角色造成1点伤害。<li>「桃/酒」：增加1点体力上限/回复1点体力。<li>「具有唯一目标且非伤害类的普通锦囊牌」：令此牌额外结算一次。<li>「伤害类普通锦囊牌」：可令此牌伤害值+1。<li>「五谷丰登/桃源结义」：可令此牌对任意目标无效。',
        xinxfuhan: '复汉',
        xinxfuhan_info: `觉醒技。当你进入濒死状态时，将体力回复至1点，并修改${get.poptip('xinxpanzhi')}。`,
        xinxpanzhi_re: '磐志·改',
        xinxpanzhi_re_info: '锁定技。准备阶段，你观看牌堆顶3张牌，使用其中任意张牌，然后获得剩余的牌。',
        xinxyice: '遗策',
        xinxyice_info: '锁定技。当你使用/打出/弃置的牌进入弃牌堆后，你将这些牌以任意顺序置于你的武将牌上，称为“策”。若这些“策”中有点数相同的牌，则你获得这两张牌中间的所有牌，将这两张牌置于牌堆两端，然后你对一名角色造成1点伤害并摸一张牌。',
        xinxwansha: '完杀',
        xinxwansha_info: '锁定技。你的回合内，只有你能使用基本牌。',
        xinxshixi: '噬袭',
        xinxshixi_info: '每轮限一次，当你使用牌指定其他角色为唯一目标后，或成为其他角色使用牌的唯一目标后，可观看对方的手牌，然后获得其区域一张牌。',
        xinxyingfu: '影伏',
        xinxyingfu_info: '锁定技。①每回合限一次，当你造成或受到1点伤害后，将一名角色的一张牌置于你的武将牌上，称为“伏”。②其他角色的准备阶段，你可移去任意张“伏”对其造成无来源的X点伤害（X为移去“伏”数的一半，向上取整）。③结束阶段，若你的“伏”大于3，你摸三张牌，并可用任意张手牌替换等量的“伏”。',
        xinxqianlong: '潜龙',
        xinxqianlong_tag: '死士',
        xinxqianlong_info: '①你使用牌后，若此牌与你使用的上一张牌的类型不同，你将牌堆一张方块牌置于你的武将牌上，称为“死士”。你可以将“死士”如手牌般使用或打出。②你使用“死士”牌无距离限制、无法被响应且数值+1。',
        xinxyini: '夷逆',
        xinxyini_info: '每名角色限一次。当你造成伤害后，你可令受伤角色失去等量体力上限，然后你增加等量体力上限。其进入濒死状态时，恢复以此法失去的体力上限。',
        xinxchenlan: '沉澜',
        xinxchenlan_info: '锁定技。结束阶段，若你本回合造成伤害数:小于2，你失去1点体力；大于2，你回复1点体力；大于3，你将牌堆的一张【杀】置入“死士”中。',
        xinxyiyue: '倚月',
        xinxyiyue_info: '每回合限一次，你成为伤害牌的目标时，可以选择一名不为此牌使用者的角色，令其视为对此牌使用者使用一张【决斗】。若其因此【决斗】造成了伤害，你令此牌无效，并与其各摸一张牌。',
        xinxjuewu: '绝舞',
        xinxjuewu_info: "结束阶段，你可令所有其他角色依次对你使用一张牌（无距离限制），否则你弃置其一张牌。结算完成后，你获得此期间内进入弃牌堆的牌。",
        xinxqingchen: '倾城',
        xinxqingchen_info: '蓄力技（1/7）。①出牌阶段限一次，你可消耗7点蓄力值，令一名其他角色的下回合改为由你操控。该回合结束时，其可将一张牌当【决斗】使用。②当你造成1点伤害后，你获得1点蓄力值。',
        xinxqingchen2: '倾城',
        xinxxieling: "挟令",
        xinxxieling_info: '①出牌阶段限一次。你可以令一名其他角色获得一枚“敕”，并交给你X张牌（因此获得的牌不计入手牌上限且无距离次数限制）。②有“敕”的角色受到伤害时，令此伤害+X，然后移去所有“敕”。（X为其“敕”数）',
        xinxjianxiong: "奸雄",
        xinxjianxiong_info: "限定技，当你受到伤害时，你可对伤害来源造成Y点伤害（Y为本回合进入弃牌堆的伤害牌数）。若其因此死亡，重置本技能。",
        xinxchuanren: "焕刃",
        xinxchuanren_info: "锁定技，每回合限一次，你使用牌指定其他角色为唯一目标后，或成为其他角色使用牌的唯一目标后，令对方摸两张牌，然后其受到来自你的1点伤害。本回合弃牌阶段，你观看其手牌，获得其X张牌。（X为其牌数一半且向下取整，X至少为一）",
        xinxcwuqian: "无前",
        xinxcwuqian_info: `锁定技，当你杀死一名角色后，令${get.poptip('xinxchuanren')}的X的数值+1。`,
        xinxcangren: "藏刃",
        xinxcangren_info: "锁定技。①一名角色的准备阶段或有角色死亡时，若场上没有“藏”，你令一名角色获得“藏”。有“藏”的角色于弃牌阶段外因使用或弃置而失去非装备牌后，你获得此牌。②当你杀死一名有“藏”的角色后，你加1点体力上限。",
        xinxfenglu: "锋露",
        xinxfenglu_info: "锁定技。一名角色的结束阶段，若其有“藏”且体力值小于你，你视为对其使用一张刺【杀】。",
        xinxfenglu_tag: '锋',
        xinxtianzhi: "天智",
        xinxtianzhi_info: `锁定技，①当你使用${get.poptip('xinx_jishipai')}时，你记录此牌名。②每回合限一次，当一名其他角色使用已被本技能记录的牌后，你可以视为使用一张与此牌同名牌。③结束阶段，你从牌堆中获得一张基本牌。若已记录牌名数不小于10，则改为两张。`,
        xinxshisheng: '十胜',
        xinxshisheng_info: "锁定技。每回合限一次。你可以视为使用一张〖天智〗记录过的牌（无次数限制）。",
        xinxquanmou: "权谋",
        xinxquanmou_info: "每轮限一次。其他角色的结束阶段，若其本回合于摸牌阶段外获得的牌不小于其体力值，你加1点体力上限，获得一个额外回合，并令手牌上限和额定摸牌数+1。",
        xinxwugui: "无归",
        xinxwugui_info: `觉醒技。当你令一名其他角色进入濒死状态时，你减1点体力上限，获得技能${get.poptip('xinxwuyi')}。`,
        xinxwuyi: "诬异",
        xinxwuyi_info: "每回合限一次。其他角色于摸牌阶段外获得牌时，你可对其造成1点雷电伤害，且直到本回合结束，其下次回复体力时，取消之。",
        xinxhuoji: "祸济",
        xinxhuoji_info: "每轮每项限一次。①当你使用非伤害牌指定目标后，你令一名角色视为对令另一名角色A使用一张火【杀】，并令A的手牌上限视为0直到其下个回合结束。②其他角色于出牌阶段使用伤害牌指定除你外的唯一目标后，你可令使用者摸一张牌，然后取消此牌的所有目标。",
        xinxcanjing: "残旌",
        xinxcanjing_info: "锁定技。当你使用牌被抵消时，或有牌被你抵消时，你可以使用一张牌（无距离和次数限制）。",
        xxinxsanku: '逝影',
        xxinxsanku_info: "觉醒技。当你进入濒死状态时，你可以令伤害来源失去1点体力，然后你将体力回复至X点（X为其手牌数且至少为1），获得技能〖〗。",
        xinxsanku: '三窟',
        xinxsanku_info: "锁定技。①每轮开始时，你获得一张【影】。你的【影】不计入手牌上限。②你可将一张【影】当【闪】使用或打出。③当你处于濒死状态时，你可弃置两张【影】将体力回复至1点。",
        xinxluexin: '掠星',
        xinxluexin_info: "每个结束阶段，若本回合你的牌因弃置而进入过弃牌堆，你可以使用之。",
        xinxyangjian: '佯箭',
        xinxyangjian_info: `锁定技。当你不因${get.poptip('xinxluexin')}使用或打出基本牌时，你弃置半数向上手牌数张牌，然后将手牌摸至体力上限。`,
        xinxjinbi: "矜愎",
        xinxjinbi_info: "锁定技。①你每回合首次受到伤害时，你防止此伤害并将伤害来源的一张牌置于你的武将牌上，称为“愎”；当你造成1点伤害后，你获得一张“愎”。②结束阶段，你弃置所有“愎”，然后失去等量体力上限。",
        xinxwusheng: '武圣',
        xinxwusheng_info: "锁定技。①当你造成或受到伤害时，你令此伤害+X（X为游戏轮数-1）。②每回合限一次。当你使用牌指定其他角色为唯一目标后，你令其展示所有手牌，其选择一种颜色，你获得该颜色的所有手牌，然后其摸因此失去牌数的牌。你以此法或通过“愎”获得的牌不计入本回合手牌上限。",
        xinxwusheng_tag: '武',
        xinxwusheng2: '武圣',
        xinxmingshi: '明势',
        xinxmingshi_info: "每回合限X次（X为你的体力值）。一名角色的判定牌生效前，你摸一张牌，然后可将判定结果改为任意花色且点数为2。",
        xinxqizhen_tag: '奇',
        xinxqizhen: "奇阵",
        xinxqizhen_info: "锁定技。①当你获得牌时，你将所有手牌置于武将牌上，称为“奇”。你可以如手牌般使用或打出“奇”。②准备阶段，你可以获得一名其他角色一张牌，然后失去1点体力。③当你的体力值减少时，你摸一张牌。④每回合限一次。当你失去“奇”时，你回复1点体力。",
        xinxshiyu: '识愚',
        xinxshiyu_info: "锁定技。每轮限一次。当其他角色使用【无懈可击】时，你可弃置两张“奇”取消此牌的所有目标，然后你获得此牌并可使用之。",
        xinxlihuo: '离火',
        xinxlihuo_info: "结束阶段，你可弃置两张“奇”对一名其他角色造成1点火焰伤害。",
        xinxzhaohan: '昭汉',
        xinxzhaohan_info: "锁定技。一名角色的回合开始时，你观看牌堆顶X张牌（X为你的体力值），并可使用其中一张牌（无距离限制）。若此时在你的回合内，你可用任意手牌替换这些牌。",
        xinxrenshi: '任势',
        xinxrenshi_info: "每回合限一次。当你使用牌指定其他角色为唯一目标后，你观看其手牌，使用其中一张牌。若未使用牌，你弃置所有手牌。",
        xinxchushi: '出师',
        xinxchushi_info: `限定技。出牌阶段，你可以选择一名角色。你减1点体力上限，从${get.poptip('xinxchushid')}/${get.poptip('xinxchushi_draw')}/${get.poptip('xinxchushi_lose')}中选择未选择过的一项，然后其获得此技能。`,
        'xinxchushi_damage': '北定',
        'xinxchushi_damage_info': '当你每回合首次造成伤害时，此伤害+1。',
        'xinxchushi_draw': '整驽',
        'xinxchushi_draw_info': '准备阶段或结束阶段，你摸一张牌，然后重铸一张牌。',
        'xinxchushi_lose': '攘奸',
        'xinxchushi_lose_info': '每轮开始时，你失去1点体力。若为偶数次发动此技能，则减少1点体力上限。',
        'xinxchushid': '北定',
        'xinxchushid_info': '当你每回合首次造成伤害时，此伤害+1。当你受到大于1的伤害时，此伤害改为1。',
        xinxxzhaohan: '昭汉',
        xinxxzhaohan_info: "锁定技。牌堆顶的X张牌始终对你可见（X为你的体力值）。每轮限X次，你可以将牌堆顶的X张牌如手牌般使用或打出。",
        xinxyinshi_tag: '死士',
        xinxruilue_tag: '对方的牌',
        xinxruilue: '睿略',
        xinxruilue_info: "出牌阶段限一次。你可观看一名其他角色的手牌，然后可用任意张牌替换其任意张牌。",
        '#ext:永夜之境/audio/xinxruilue1': '天下诸事，现在由我定夺！',
        '#ext:永夜之境/audio/xinxruilue2': '趁此良宵，待吾一探朝中虚实。',
        xinxyinshi: '阴士',
        xinxyinshi_info: '①每回合限一次。当你使用或打出基本牌和普通锦囊牌时，你可获得一张此牌的复制和一张【影】。②你以此获得的牌不计入手牌上限。当其离开你的手牌区时，将其移出游戏。',
        '#ext:永夜之境/audio/xinxyinshi1': '吾尽用间之谋，亦极用人之要。',
        '#ext:永夜之境/audio/xinxyinshi2': '尔等暂且不麾不动，来日必有奇用。',
        xinxbainei: '败馁',
        xinxbainei_info: `持恒技。①一名角色的回合结束后，你失去所有${get.poptip('xinx_Charlotte')}。②你受到伤害后，可以使用对你造成伤害的实体牌。若此牌造成过伤害，此技能本回合失效。`,
        '#ext:永夜之境/audio/xinxbainei1': '败而不馁，围骄兵以敌之。',
        '#ext:永夜之境/audio/xinxbainei2': '此吾之过也，望诸君勿复言之。',
        xinxlianyin_tag: '夷',
        xinxlianyin: '连营',
        xinxlianyin_info: '每轮开始时，你令一名其他角色将其随机一张牌置于其武将牌上，称为“营”。其对自己使用牌时，将一张牌置于其武将牌上。其死亡时，你获得其武将牌上的“营”。',
        '#ext:永夜之境/audio/xinxlianyin1': '先观大势，然后方可成形。',
        '#ext:永夜之境/audio/xinxlianyin2': '小不忍则乱大谋。',
        xinxfenkui: '焚溃',
        xinxfenkui_info: "锁定技。有“营”的角色使用与“营”花色相同的牌时，你选择一项：<br>1.横置至多两名角色；<br>2.对一名其他角色造成X点火焰伤害（X为你连续选择选项1的次数）。",
        '#ext:永夜之境/audio/xinxfenkui1': '不灭之火！',
        '#ext:永夜之境/audio/xinxfenkui2': '感受一下火的力量吧！',
        xinxqianyi: '潜翼',
        xinxqianyi_info: "锁定技。一名角色的回合结束时，你可以选择获得至多X张本回合弃牌堆中不为延时锦囊的牌（X为你本回合使用的非伤害牌数，至少为1且至多为3）。",
        '#ext:永夜之境/audio/xinxqianyi1': '洛水为誓，皇天为证，吾意不在刀兵。',
        '#ext:永夜之境/audio/xinxqianyi2': '以谋代战，攻形不以力，攻心不以勇。',
        '#ext:永夜之境/audio/xinxqianyi3': '率土之滨皆为王臣，辽土亦居普天之下。',
        '#ext:永夜之境/audio/xinxqianyi4': '青云远上，寒锋试刃，北雁当寄红翎。',
        xinxqianyi_tag: '潜翼',
        xinxquanbian: '权变',
        xinxquanbian_info: "限定技，其他角色的回合开始时，若你手牌中因〖潜翼〗获得的牌不小于3张，你可以执行一个额外的出牌阶段，并获得场上一张牌。此后你使用“潜翼”牌指定其他角色为目标后，其弃置一张红色手牌。",
        '#ext:永夜之境/audio/xinxquanbian1': '鸿门之宴虽歇，会稽之胆尚悬，孤岂姬、项之辈。',
        '#ext:永夜之境/audio/xinxquanbian2': '昔藏青锋于沧海，今潮落，可现兵！',
        '#ext:永夜之境/audio/xinxquanbian3': '烽烟起大荒，戎军远役，问不臣者谁？',
        '#ext:永夜之境/audio/xinxquanbian4': '挥斥千军之贲，长驱万里之远。',
        xinxzengren: '赠刃',
        xinxzengren_info: `锁定技。①游戏开始时，你选择一项：1.令一名其他角色获得${get.poptip('xinxzengren_lose')}，然后你失去之；2.将${get.poptip('jinhuanren')}置入装备区。②当你失去装备区的武器牌时，若你的武器栏为空，你将一张${get.poptip('jinhuanren')}置入装备区。`,
        xinxzengren_lose: '赠刃',
        xinxzengren_lose_info: `锁定技。①游戏开始时，你将${get.poptip('jinhuanren')}置入装备区。②当你失去装备区的武器牌时，若你的武器栏为空，你将一张${get.poptip('jinhuanren')}置入装备区。`,
        '#ext:永夜之境/audio/xinxzengren1': '君携此焕刃，可解燃眉之危。',
        '#ext:永夜之境/audio/xinxzengren2': '灯火灼烁酒微映，与君同醉，此情可寄夜雨时。',
        xinxshunhua: '舜华',
        xinxshunhua_info: "每回合限一次。当有角色使用虚拟牌时，你可以选择一名其他角色，并从牌堆或弃牌堆中获得3-X张类型各不相同的牌（X为本局游戏此技能的已发动次数，至多为2），然后你选择一项：<br>1.令其执行与你同样的操作；<br>2.令其弃置一种类型的所有手牌。",
        //'#ext:永夜之境/audio/xinxshunhua1':'有女同车，颜如舜华。',
        //'#ext:永夜之境/audio/xinxshunhua2':'彼美孟姜，德音不忘。',
        '#ext:永夜之境/audio/xinxshunhua1': '我心悦君，愿为卿而死，愿为君刀俎。',
        '#ext:永夜之境/audio/xinxshunhua2': '我之私君者，爱也，君之私我者，情也。',
        xinxbaiyi: '白衣',
        xinxbaiyi_info: `出牌阶段每项限一次，你可选择一项：<br>1.将一名角色区域内的半数向上张牌置于其武将牌上，你于其回合结束时可获得其中一张牌；<br>2.失去${get.poptip('xinxtaoyin')}并获得一名角色武将牌上的牌。`,
        '#ext:永夜之境/audio/xinxbaiyi1': '该是谁的，就是谁的！',
        '#ext:永夜之境/audio/xinxbaiyi2': '来！给你看点好东西！',
        xinxtaoyin: '韬隐',
        xinxtaoyin_info: `锁定技，你失去黑色${get.poptip('xinx_jishipai')}时移出之；你失去此技能时，摸等同「韬隐」牌数张牌，并可以对一名角色依次使用「韬隐」牌。`,
        '#ext:永夜之境/audio/xinxtaoyin1': '多读书，总是有好处。',
        '#ext:永夜之境/audio/xinxtaoyin2': '落后并不可怕，可怕的是甘于落后。',
        xinxpixing: '披星',
        xinxpixing_info: "准备阶段，你可以观看牌堆底X+2张牌，获得其中X张牌（X为你杀死过的角色数+1），然后将其中任意数量的牌以任意顺序置于牌堆顶，其余以任意顺序置于牌堆底。",
        '#ext:永夜之境/audio/xinxpixing1': '观今夜天象，议丞相遗志。',
        '#ext:永夜之境/audio/xinxpixing2': '知天意，逆天安不可为？',
        xinxbeifa: '北伐',
        xinxbeifa_info: "锁定技。①当你指定或成为牌的唯一目标时，若此牌不为转化牌且对应的实体牌牌数为1且不为装备牌且此时在一名角色的出牌阶段，则你将此牌置于目标角色的武将牌上，称为“伐”。②一名角色的回合开始时，你可以依次使用其武将牌上的“伐”。",
        '#ext:永夜之境/audio/xinxbeifa1': '潜麟虽困，其志犹宏！',
        '#ext:永夜之境/audio/xinxbeifa2': '困守非良策，奋战突险围！',
        xinxlianbing: '敛兵',
        xinxlianbing_info: "每回合限一次。当你于出牌阶段外使用牌指定其他角色为唯一目标后，你可以摸一张牌并与目标角色拼点。若你赢，你获得对方的拼点牌，然后重复此流程直到其手牌数不大于你。",
        '#ext:永夜之境/audio/xinxlianbing1': '撤营百步，汝敢来追？',
        '#ext:永夜之境/audio/xinxlianbing2': '藏头露尾，可是大丈夫所为？',
        xinxbugui: '不归',
        xinxbugui_info: `觉醒技。结束阶段，若场上有“伐”的角色数大于1，你减1点体力上限，获得技能${get.poptip('xinxpixing')}。`,
        '#ext:永夜之境/audio/xinxbugui1': '臣誓讨贼，以报国恩。',
        '#ext:永夜之境/audio/xinxbugui2': '继丞相遗略，以攻代守，伺图中原。',
        xinxfeiyan: '飞燕',
        xinxfeiyan_info: "锁定技，你的判定阶段改为出牌阶段，此阶段开始时，你观看五张武将牌，将你的武将牌改为其中一名角色。此阶段结束后把武将牌替换回吕玲绮。当你因此技能变更武将牌时，你摸一张牌。",
        '#ext:永夜之境/audio/xinxfeiyan1': '可听说过飞将军大名？',
        '#ext:永夜之境/audio/xinxfeiyan2': '尝尝这个！',
        '#ext:永夜之境/audio/xinxfeiyan3': '我会保护大家。',
        '#ext:永夜之境/audio/xinxfeiyan4': '我从不后悔拿起兵刃。',
        xinxciyou_tag: '刺幽',
        xinxciyou: '刺幽',
        xinxciyou_info: "锁定技。①出牌阶段开始时，你获得一张伤害牌。结束阶段，你获得位于弃牌堆的此牌。②当你使用此牌造成伤害时，受伤角色失去1点体力，你回复1点体力并跳过下个弃牌阶段。",
        '#ext:永夜之境/audio/xinxciyou1': '这世上，最可靠的人，只有自己。',
        '#ext:永夜之境/audio/xinxciyou2': '我，不会放弃！',
        '#ext:永夜之境/audio/xinxciyou3': '可不要小看小姑娘！',
        '#ext:永夜之境/audio/xinxciyou4': '父亲的失败，我铭记在心。',
        xinxjishi: '犄势',
        xinxjishi_info: `锁定技，当一名角色不因本技能使用不为其手牌区的${get.poptip('xinx_jishipai')}时，你视为使用一张同名牌（无距离限制）。`,
        '#ext:永夜之境/audio/xinxjishi1': '筹谋部划，知天机，行人事。',
        '#ext:永夜之境/audio/xinxjishi2': '兵法谙熟于胸，今乃施为之时。',
        xinxxinlue: '心略',
        xinxxinlue_info: "当你成为牌的目标时，你观看当前回合角色手牌并可以重铸其一张牌，然后你可以使用此牌（无距离限制）且此技能本回合失效。",
        '#ext:永夜之境/audio/xinxxinlue1': '读兵书千卷，今到用时，可左右施为。',
        '#ext:永夜之境/audio/xinxxinlue2': '我军待时而动，以有备击不备。',
        xinxhemou: '合谋',
        xinxhemou_info: "准备阶段，你可以选择一名其他角色并展示牌堆底X张牌，其依次使用其中的伤害牌。若其以此法使用的牌造成过伤害，你摸X张牌，否则其失去1点体力并交给你一张♠牌（X为场上存活人数，至多为5）。",
        '#ext:永夜之境/audio/xinxhemou1': '蜀中自成天地，士季何必俯首称臣？',
        '#ext:永夜之境/audio/xinxhemou2': '司马氏篡曹，大逆之贼也，君何不复义于天下？',
        '#ext:永夜之境/audio/xinxhemou3': '益州千里，高祖以为龙兴之地，将军亦可图之。',
        xinxweixi: '未息',
        xinxweixi_info: "①回合开始前，你获得一张【影】，然后将任意张牌置于牌堆底并摸等量的牌。②每回合限一次。你可以展示手牌中的【影】，视为使用一张基本牌。",
        '#ext:永夜之境/audio/xinxweixi1': '秋风卷孤灯，七星并落，愿以我身饲五丈原之烛。',
        '#ext:永夜之境/audio/xinxweixi2': '大河将竭，桃园霜落，夸父岂存畏死之心。',
        '#ext:永夜之境/audio/xinxweixi3': '光始于薪，众人皆承光之惠，我独续光之源。',
        '#ext:永夜之境/audio/xinxweixi4': '哀兵多艰，犹被甲带戈，诚非束手之时。',
        xinxquanpao_tag: '权',
        xinxquanpao: '权袍',
        xinxquanpao_info: "摸牌阶段结束时，你从游戏外创造X张【影】并置于牌堆顶（X为你的手牌上限），从牌堆或弃牌堆中获得X张牌名各不相同的牌，将其标记为“权”，然后获得位于弃牌堆/牌堆/一名角色区域内的所有“权”。",
        '#ext:永夜之境/audio/xinxquanpao1': '风水轮流转，轮到我钟某问鼎重几何了。',
        '#ext:永夜之境/audio/xinxquanpao2': '今长缨在手，欲问鼎九州。',
        '#ext:永夜之境/audio/xinxquanpao3': '空将宝地赠他人，某怎会心甘情愿？',
        '#ext:永夜之境/audio/xinxquanpao4': '心怀屠龙之术，何患手无长缨？',
        xinxqingqiang: '倾戕',
        xinxqingqiang_info: "锁定技，每回合限一次，当你成为其他角色使用牌的目标后，其展示所有手牌，若其手牌中有【影】，你无法响应此牌，且本回合结束后，你的手牌上限+1，否则其视为对一名由你指定的你与其以外的角色使用一张不计入次数的【杀】。",
        '#ext:永夜之境/audio/xinxqingqiang1': '既已功高盖主，何妨冕服加身？',
        '#ext:永夜之境/audio/xinxqingqiang2': '天下大势无常，钟某亦可为王！',
        '#ext:永夜之境/audio/xinxqingqiang3': '我若束手无策，诸位又有何施为？',
        '#ext:永夜之境/audio/xinxqingqiang4': '我既搏一世之功，亦求万世之名！',
        xinxshanjiao: '善教',
        xinxshanjiao_info: '锁定技。一名角色使用牌时，若其手牌中没有与此牌花色相同的牌，你进行一次判定，若为红色，你摸X张牌（X为你手牌中花色数的一半，至少为1）；若为黑色，你令一名其他角色无法使用或打出与此判定牌类型相同的牌，直到本回合结束。',
        '#ext:永夜之境/audio/xinxshanjiao1': '清风透碧，彩线轻缠。',
        '#ext:永夜之境/audio/xinxshanjiao2': '书香彩慧，香囊幽沁。',
        xinxhuiyan: '蕙言',
        xinxhuiyan_info: "其他角色/你的判定牌生效后，若你手牌中有与此牌花色/颜色相同的牌，你可以使用此判定牌。",
        '#ext:永夜之境/audio/xinxhuiyan1': '婵媛优姿，美好之时。',
        '#ext:永夜之境/audio/xinxhuiyan2': '端清才德，仙媛捧瓣。',
        '#ext:永夜之境/audio/xinxhuiyan3': '袭龟筮之良辰，启幽房之潜邃。',
        '#ext:永夜之境/audio/xinxhuiyan4': '整武驾之隆牡，结龙辀之缟驷。',
        xinxzhenying: '砧影',
        xinxzhenying_info: "隐匿技。你于其他角色的回合登场时，你可对当前回合的角色造成1点伤害。若如此做，你下次受到来自其造成的伤害时，其摸两张牌。",
        '#ext:永夜之境/audio/xinxzhenying1': '佳燕并头语，不恋雕梁而归于万里。',
        '#ext:永夜之境/audio/xinxzhenying2': '灵禽非醴泉不饮，非积善之家不栖。',
        xinxzhebian: '蛰变',
        xinxzhebian_info: "锁定技。回合结束时，你进入隐匿状态。当你的武将牌状态变化时，你可以对一名角色造成1点伤害，然后其摸两张牌。",
        '#ext:永夜之境/audio/xinxzhebian1': '大智若愚，女子之锦绣常隐于华服。',
        '#ext:永夜之境/audio/xinxzhebian2': '知者不惑，心有明镜以照人。',
        '#ext:永夜之境/audio/xinxzhebian3': '若与君之情可绝，此间天地又何存焉？',
        '#ext:永夜之境/audio/xinxzhebian4': '昔年之颜可化为泥，唯与君之情不可逝。',
        '#ext:永夜之境/audio/xinxzhebian5': '此身着无当硬铠，唯一软肋即恋君之心。',
        xinxxuanxiao: '旋枭',
        xinxxuanxiao_info: "出牌阶段限一次。你可以与一名其他角色议事。若你与其意见：相同，你将势力变更为与其相同，从牌堆获得一张坐骑牌；不同，你从牌堆获得一张【杀】，本回合你对其使用牌无次数和距离限制，其无法响应你的牌。",
        xinxbenhuai: '崩坏',
        xinxshiji: '弑戟',
        xinxshiji_info: `当你造成伤害时，可以获得场上一张牌。若被获得牌的角色与你势力相同，此伤害+1；若此牌为装备牌，你获得${get.poptip('xinxwushuang')}直到本回合结束。`,
        xinxwushuang: '无双',
        xinxwushuang_info: "每回合限一次。你的回合内，当有角色进入濒死状态时，你加1点体力上限并回复1点体力，并可弃置相邻角色的一张牌。",
        xinxjiaojue: '狡谲',
        xinxjiaojue_info: "锁定技。当你使用黑色牌指定其他角色为唯一目标后，你选择一项：<br>1.你摸[1]张牌；<br>2.你重铸[1]张牌；<br>3.你弃置目标角色[1]张牌。<br>然后你将所选选项[ ]中的数值-1，其余选项[ ]中的数值+1（每项数值至多为3）。",
        xinxfengyao: '凤瑶',
        xinxfengyao_info: "锁定技。准备阶段或当你造成伤害/结束阶段或当你受到伤害时，你令下个摸牌阶段的摸牌数、攻击范围/出杀次数、体力上限+1。",
        xinxyingqi: '影骑',
        xinxyingqi_info: "每轮开始时，你可以令一名其他角色跳过其下回合的一个阶段（每项限选一次），然后你执行一个额外的相同阶段。若如此做，其下个回合结束后，你执行一个没有摸牌阶段的额外回合。",
        xinxyanhui: '雁徊',
        xinxyanhui_info: "出牌阶段开始时，你可以重铸至多两张牌。若这些牌的牌名不同，你可以使用其中任意张牌。",
        xinxduanzhi: '断织',
        xinxduanzhi_info: "每轮限一次，其他角色的结束阶段，你可以令一名角色使用当前回合角色本回合使用的且进入弃牌堆的牌（至多使用2张），然后当前回合角色选择获得剩余的一张牌。",
        xinxjinshu: '锦书',
        xinxjinshu_info: `锁定技。当你受到伤害后，你获得“念”。结束阶段，你可以移去“念”并发动${get.poptip('xinxduanzhi')}。`,
        xinxqueyi: '阙弈',
        xinxqueyi_info: "锁定技。当你成为其他角色使用实体牌的目标时，你将此牌扣置于武将牌上并与其各摸一张牌。若其本回合因此获得的牌数大于2，你观看其手牌，获得其一张牌。",
        xinxshexin: '摄衅',
        xinxshexin_info: "判定阶段开始时，你可以展示武将牌上任意张牌，然后令一名其他角色选择一项：<br>1.将展示的牌置入牌堆，然后交给你所有手牌；<br>2.令你弃置其等量张牌，并使用展示的牌。<br>执行完毕后，你将未展示的牌置入弃牌堆。",
        xinxjinmian: '晋冕',
        xinxjinmian_info: `出牌阶段开始时，若你本回合使用的牌数大于体力值或造成过伤害，你变更势力为晋，获得技能${get.poptip('xinxsukan')}和${get.poptip('xinxbingjun')}直到回合结束。`,
        xinxsukan: '肃戡',
        xinxsukan_info: "出牌阶段限一次。你可选择一名其他角色：当你本回合使用牌指定其为目标时，你进行一次判定，<br>若为红色，你选择一项效果直到回合结束：<br>1.获得其武将牌上的一个技能；<br>2.从三张魏或晋势力武将牌中获得一个技能。<br>若为黑色，其受到1点无来源的雷电伤害。",
        xinxbingjun: '秉钧',
        xinxbingjun_info: "你的回合内，当有角色死亡后，你摸两张牌，并令〖肃戡〗视为未发动过。",
        xinxzhiyi: '知懿',
        xinxzhiyi_info: "游戏开始时，你摸两张牌。当你失去牌时，若你的手牌区没有因本技能获得的牌，你摸两张牌。",
        xinxzhiyi_tag: '知懿',
        xinxshenai: '蜃霭',
        xinxshenai_info: "转换技。当你受到伤害后，你须：阳，重铸一张牌；阴，交给一名其他角色一张牌，然后你获得其一张牌。",
        xinxxishuo: '西槊',
        xinxxishuo_info: `准备阶段，你可以重铸所有非伤害手牌，令所有角色选择是否将一张伤害牌置于牌堆顶，然后你视为使用一张额外亮出以此法放置牌数张牌、改为对目标使用亮出牌的${get.poptip('binglinchengxiax')}，且结算后移出未使用的牌。（不可被【无懈可击】响应）。`,
        xinxxishuo_re: '西槊·改',
        xinxxishuo_re_info: `准备阶段，你可以将所有非伤害手牌置于武将牌上，称为“青州”，令所有角色选择是否将一张伤害牌置于牌堆顶，然后你视为使用一张亮出五张牌、使用亮出牌的${get.poptip('binglinchengxiax')}，且结算后移出未使用的牌。（不可被【无懈可击】响应）。`,
        xinxhaopo: '蒿魄',
        xinxhaopo_info: `觉醒技。当你体力值变为1或更低时，你令一名其他角色将手牌摸至体力上限，然后你将体力回复至2点，修改${get.poptip('xinxxishuo')}并获得${get.poptip('xinxjuyan')}。`,
        xinxjuyan: '踞兖',
        xinxjuyan_info: "你使用【杀】指定其他角色为目标后，令其将两张非伤害牌置于你的武将牌上。结束阶段或当你进入濒死状态时，你可以选择获得武将牌上的至多X张牌（X为你的体力上限）。",
        xinxqianjun_card: '千军',
        xinxqianjun_eff: '千军',
        xinxqiansi_tag: 'invisible',
        xinxqiansi: '潜嗣',
        xinxqiansi_info: "每轮开始时，你可以观看一名其他角色的手牌，将其中一张牌标记为“嗣”，其他角色使用“嗣”指定唯一目标时，你可以将此牌目标转移给一名角色，并清除此牌对应的“嗣”记录。一名角色的回合结束后，你获得位于弃牌堆中的“嗣”并清除此牌记录。",
        xinxxiaoling: '枭翎',
        xinxxiaoling_info: "锁定技。当你需要使用或打出【杀】或【闪】时，你可以获得场上一张牌，视为使用或打出之。若此牌不为防具牌或当你造成伤害后，此技能本回合失效；若为防具牌，你下次受到的伤害+1。",
        xinxyuanyan: '渊偃',
        xinxyuanyan_info: "锁定技，一张牌结算后，若你为此牌的使用者或目标，且你不因本技能造成或受到伤害，你可以使用一张本回合进入弃牌堆的牌。若此牌为基本牌或普通锦囊牌，你将其置于武将牌上，称为“渊”，然后对方获得一张【影】。",
        xinxchengshu: '承枢',
        xinxchengshu_info: "锁定技。其他角色失去【影】后，你摸一张牌并可用任意张手牌替换等量的“渊”，然后你可以使用一张“渊”（无距离限制），若此时你的“渊”颜色均相同，你摸一张牌。",
        xinxlongxiang: '龙骧',
        xinxlongxiang_info: `锁定技。当你失去最后的手牌时，你摸一张牌，然后声明一张${get.poptip('xinx_jishipai')}，从牌堆或弃牌堆中获得此牌并移除此牌名。若所有基本牌均被移除，你视为使用一张本回合未使用过的基本牌。`,
        xinxcangnuo: '沧诺',
        xinxcangnuo_info: "当你于回合外成为伤害牌的目标后，你可以将至多X张牌当作无距离限制的【杀】使用（X为本回合此技能的触发次数），此【杀】结算后，你弃置目标角色对应实体牌数张牌。",
        xinxlujing: '掳京',
        xinxlujing_info: "每回合限一次，你使用牌指定其他角色为目标后，你可以选择其中一个目标，直到你下回合开始，其获得牌后/回复体力时，你观看并获得其中一半的牌（向下取整）/改为你增加等量体力上限。",
        xinxzisui: '恣睢',
        xinxzisui_info: "锁定技，结束阶段，你令一名其他角色执行一项并删除之：<br>1.令其摸X张牌；<br>2.令其回复X点体力；<br>3.令其将X张手牌当【决斗】对你使用，否则你与其各失去1点体力。<br>当所有项删除后，你减4点体力上限（X为场上牌数）。",
        xinxqiyi: '契翊',
        xinxqiyi_info: `准备阶段，你可以与一名其他角色${get.poptip('xinx_gongxiang')}直到你下回合开始。回合结束时，你摸X张牌，然后可以令其摸X张牌（X为其本回合失去的牌数）。`,
        xinxfanjian_tag: 'invisible',
        xinxfanjian: '反间',
        xinxfanjian_info: "出牌阶段开始时，你选择一张手牌，然后从牌堆随机记录一张与此牌花色相同的牌。当有角色使用你记录的牌时，你可以对一名其他角色A造成1点火焰伤害，此牌结算后，若A未响应此牌，则A不能使用或打出非手牌区的牌直到其下回合开始。",
        xinxjinjie: '劲节',
        xinxjinjie_info: `锁定技。一名其他角色不因摸牌而获得牌时，你可将一张牌当本轮未使用过的${get.poptip('xinx_jishipai')}对其使用。`,
        xinxyunjue: '韫决',
        xinxyunjue_info: `锁定技。①你无法响应其他角色使用的牌。②其他角色A对你使用牌时，你可以选择一名不为A的角色的一张牌并令A获得之，然后你摸一张牌。若此效果的发动次数大于2，你修改本技能。`,
        xinxyunjue_re: '韫决·改',
        xinxyunjue_re_info: `锁定技。其他角色A对你使用牌时，你可以选择一名角色的一张牌，若此牌为装备牌，则你获得之，否则A获得之，然后你可以将一张牌当作一张本轮使用过的${get.poptip('xinx_jishipai')}使用。`,
        xinxjieshuo: '截槊',
        xinxjieshuo_info: `锁定技，每回合限一次，你成为其他角色使用伤害牌的目标后，选择其非手牌区的4-X张牌（无牌则观看牌堆顶4-X张牌），将其中任意张牌当作一张名字数与底牌数相同的${get.poptip('xinx_jishipai')}使用（无距离限制）。若你选择了牌堆顶的牌，你获得剩余与使用牌名字数不同的牌（X为此技能本轮的发动次数）。`,
        xinxhuolu: '镬戮',
        xinxhuolu_info: "锁定技。①其他角色使用伤害牌后，若结算期间其失去过非手牌区的牌，你将此伤害牌置于你的武将牌上。②你使用伤害牌结算后，若此牌未造成伤害，你可以选择一项：1.使用武将牌上的一张牌；2.弃置武将牌上的任意张牌，然后摸等量的牌。",
        xinxkejing: '恪旌',
        xinxkejing_info: "每轮开始时，你记录一名角色A直到下轮开始。其他角色的出牌阶段结束后，若A本回合未受到伤害，当前回合角色需交给你两张牌，然后你交给其等量的牌，随后A获得其中的伤害牌，并对其使用手牌中所有的非装备牌。若A未使用牌，你视为对A使用一张伤害牌。",
        xinxjuyi: '举义',
        xinxjuyi_info: `觉醒技。一名角色的回合开始前，若${get.poptip('xinxkejing')}记录的角色于本局游戏造成的伤害值不小于存活人数，你回复1点体力并获得${get.poptip('xinxgushu')}。`,
        xinxgushu: '孤戍',
        xinxgushu_info: `锁定技，每回合限一次，当你受到或造成来自牌的伤害后，你将体力上限调整为此牌点数，然后摸X张牌（X为你因此变化的体力上限）。②结束阶段，若你本回合的体力上限发生过变化，你减1点体力上限。`,
        xinxchanyi: '蝉翼',
        xinxchanyi_info: "一名角色的出牌阶段限一次。其可以交给你一张牌（若其为你改为重铸一张牌），并与你各摸一张牌，然后你可以令其选择获得一个额外装备栏。若其因此获得了3个装备栏，改为其回复1点体力，否则增加1点体力上限。",
        xinxzejuan: '泽眷',
        xinxzejuan_info: "锁定技。",
        xinxsanshi: '散士',
        xinxsanshi_info: "当你不因使用而失去牌后，你移出之。否则你随机获得场上角色的一张移出牌。",
        xinxsanshi_tag: '死士',
        xinxchenlue: '沉略',
        xinxchenlue_info: "每轮开始时，你可以选择一名其他角色，你/其各重铸/弃置一种类型的所有牌，若这些牌类型相同，你与其依次对彼此使用一张牌并重复之，未使用牌的角色受到对方造成的1点伤害并结束此流程。",
        xinxnewquanmou: '权谋',
        xinxnewquanmou_info: `锁定技，你使用指定自己为目标的牌时，或于回合外失去牌时，移出当前回合角色等量张牌并<u>摸一张牌</u>。你的额定摸牌数+X（X为点数大于你手牌点数最小值的移出牌数）。`,
        xinxnewwugui: '无归',
        xinxnewwugui_info: `觉醒技，当你进入濒死状态或移出牌数达到13时，你回复1点体力并将${get.poptip('xinxnewquanmou')}的划线描述改为“视为使用等量张移出牌”，然后你可以将半数向下张移出牌交给一名其他角色。`,
        xinxnewquanmoux: '权谋·改',
        xinxnewquanmoux_info: `锁定技，你使用指定自己为目标的牌时，或于回合外失去牌时，移出当前回合角色等量张牌并视为使用等量张移出牌。你的额定摸牌数+X（X为点数大于你手牌点数最小值的移出牌数）。`,










    },
    //动态翻译
    dynamicTranslate: {
        xing_ningshuang(player) {
            const storage = player.storage.xing_ningshuang;
            let str = '转换技，一名角色的回合结束时，若你本回合使用过基本牌，则你可以：';
            if (!storage) str += '<span class="bluetext">';
            str += '阳，观看一名角色的手牌并获得其区域一张牌，将其随机一张非“星落”手牌标记为“星落”；';
            if (!storage) str += '</span>';
            if (storage) str += '<span class="bluetext">';
            str += `阴，令${get.poptip('xinx_ewaidepai')}+1且获得〖铸魄〗直到再次发动此技能。`;
            if (storage) str += '</span>';
            return str;
        },
        xinxshenai(player) {
            const storage = player.storage.xinxshenai;
            let str = '转换技，当你受到伤害后，你须：';
            if (!storage) str += '<span class="bluetext">';
            str += '阳，重铸一张牌；';
            if (!storage) str += '</span>';
            if (storage) str += '<span class="bluetext">';
            str += '阴，交给一名其他角色一张牌，然后你获得其一张牌。';
            if (storage) str += '</span>';
            return str;
        },
        xinxnewquanmou(player) {
            if (player.storage.xinxnewwuguix) return lib.translate.xinxnewquanmoux_info;
            return lib.translate.xinxnewquanmou_info;
        },
        xinxpanzhi(player) {
            if (player.storage.xinxfuhan) return "锁定技。准备阶段，你观看牌堆顶3张牌，使用其中任意张牌，然后你获得剩余的牌。";
            return "锁定技。准备阶段，你观看牌堆顶X张牌（X为你的体力值且至多为5），使用其中任意张牌，然后你获得剩余的牌并失去1点体力。";
        },
        xinxxishuo(player) {
            if (player.storage.xinxhaopo) return lib.translate.xinxxishuo_re_info;
            return lib.translate.xinxxishuo_info;
        },
        xinxyunjue(player) {
            if (player.storage.xinxyunjue_count >= 3) return lib.translate.xinxyunjue_re_info;
            return "锁定技。①你无法响应其他角色使用的牌。②其他角色A对你使用牌时，你可以选择一名不为A的角色一张牌并令A获得之，然后你摸一张牌。若此效果的发动次数大于3次，你修改〖韫决〗。";
        },
        xinxjiaojue(player, skill) {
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
                result = result.replace("").replace("");
            }
            return result;
        },

        xinxfengyao(player) {
            const storage = player.storage.xinxfengyao;
            const str = lib.translate.xinxfengyao_info;
            if (!storage) return str;
            const regex = /\[\d+\]/g;
            let match,
                result = str,
                index = 0;
            while ((match = regex.exec(str)) !== null) {
                if (index < storage.length) {
                    result = result.replace(match[0], `[${storage[index]}]`);
                }
                index++;
            }
            return result;
        },
        xinxzisui(player) {
            let str = [
                "结束阶段，你可以选择一名其他角色并选择一项：",
                "1.令其摸X张牌；",
                "2.令其回复X点体力；",
                "3.令其将X张手牌当【决斗】对你使用，否则你与其各失去1点体力。",
                "然后你移除此选项。当所有选项移除后，你减4点体力上限（X为场上牌数）。"
            ]
            let stroage = player.getStorage("xinxzisui");
            if (stroage.includes("摸牌")) str[1] = `<s>${str[1]}</s>`;
            if (stroage.includes("回复")) str[2] = `<s>${str[2]}</s>`;
            if (stroage.includes("决斗")) str[3] = `<s>${str[3]}</s>`;
            return str.join('<br>')

        },
        xinxbaiyi(player) {
            let str = [
                "出牌阶段每项限一次，你可选择一项：",
                "1.将一名角色区域内的一半牌置于其武将牌上，你于其回合结束时可获得其中一张牌；",
                `2.失去${get.poptip('xinxtaoyin')}并获得一名角色武将牌上的牌。`,
            ]
            let stroage = player.getStorage("xinxbaiyi_used");
            if (stroage.includes("draw")) str[1] = `<s>${str[1]}</s>`;
            if (stroage.includes("gain")) str[2] = `<s>${str[2]}</s>`;
            return str.join('<br>')
        },
        xinxyinghuanren(player) {
            const storage = player.getStorage('xinxyinghuanren');
            let cardNames = "无";
            if (storage && storage.length > 0) {
                cardNames = storage.map(item => {
                    let nameStr = get.translation(item.name);
                    if (item.nature) {
                        nameStr = get.translation(item.nature) + nameStr; // 变成 火杀
                    }
                    return '【' + nameStr + '】';
                }).join("、");
            }
            let str = `①每轮开始时，你可以视为使用无距离限制的［${cardNames}］。②你造成伤害后，选择你与受伤角色的一张牌，若此牌有合法目标，你将之加入${get.poptip('xinxyinghuanren')}的[]中，否则你获得之并令本技能本回合失效。`;
            return str;
        },
        xinxjili(player) {
            const storage = player.getStorage("xinxjili_used");
            const options = [
                ["draw", `摸X张牌`],
                ["damage", `令此牌结算X次`],
                ["add", `本轮攻击范围+1`],
            ];
            let str = "每回合每项限一次，你使用或打出牌时可以选择一项：<br>";
            options.forEach((opt, i) => {
                const [key, text] = opt;
                const punctuation = i === options.length - 1 ? `。<br>` : `；<br>`;
                if (storage.includes(key)) {
                    str += `<span class="greytext" style="text-decoration:line-through">${text}</span>${punctuation}`;
                } else {
                    str += `${text}${punctuation}`;
                }
            });
            str += "（X为你的攻击范围）";
            return str;
        },
        xinxfuwang(player) {
            const bool = player.getStorage("xinxfuwang", false);
            let yang = "令一名角色将所有牌当作【杀】对你使用，若未造成伤害，你回复体力至2点",
                yin = "将所有牌当作【决斗】使用，若造成伤害，你摸牌至体力上限";
            if (bool) {
                yin = `<span class='bluetext'>${yin}</span>`;
            } else {
                yang = `<span class='firetext'>${yang}</span>`;
            }
            let start = "转换技，你的体力值变为1或更低时，你可以：",
                end = "。";
            return `${start}阳：${yang}；阴：${yin}${end}`;
        },
        xinxfenyin(player) {
            const skill = lib.skill.xinxfenyin;
            const storage = player.getStorage("xinxfenyin", null);
            if (!storage) return lib.translate.xinxfenyin_info;
            //①/②当前生效的阶段（①、②均到达终点后包含判定阶段/摸牌阶段）
            const basic = skill.getPhases("basic", storage).map(index => skill.phaseNames[index]).join("、");
            const trick = skill.getPhases("trick", storage).map(index => skill.phaseNames[index]).join("、");
            const list = [`锁定技，你的${basic}/${trick}改为①视为使用一张基本牌/②视为使用一张单目标普通锦囊牌。`];
            //①、②均到达终点后，移动效果已被删除
            if (!storage.awakened) {
                list.push("若结算后你未造成伤害/造成过伤害，将①/②的时机上移/下移一个阶段。（若移动时被另一者阻挡，则不移动）");
                /* list.push("若①上个/②下个阶段有另一者，则不移动。");
                list.push("若①/②的时机均变为结束阶段/弃牌阶段，则删除移动的效果，然后将判定阶段/摸牌阶段改为①/②。"); */
            }
            return list.join("");
        },
        xinxqiezhi(player) {
            if (player.hasSkill("xinxqiezhi_used")) return `你的叠置牌不计入手牌上限且无法使用。`;
            return lib.translate.xinxqiezhi_info;
        },


    },
    //武将介绍
    characterIntro: {

    },
    //武将替换
    characterReplace: {
        xinx_jiangwei: ['xinx_jiangwei', 'xinshu_jiangwei', 'xinxying_jiangwei'],
        xinx_zhonghui: ['xinx_zhonghui', 'xinxying_zhonghui', 'xinxnew_zhonghui'],
        xinx_simayi: ['xinx_simayi', 'xinxying_simayi'],
        xinx_simashi: ['xinx_simashi', 'xinxyin_simashi'],
        xinx_zhangliao: ['xinx_zhangliao', 'xinwei_zhangliao', 'xinxzhu_zhangliao'],
        xinx_zhugeliang: ['xinx_zhugeliang', 'xinxshu_zhugeliang'],
        xinx_caocao: ['xinx_caocao', 'xinxzhu_caocao'],
        xinx_zhaoyun: ['xinx_zhaoyun', 'xinxzhu_zhaoyun'],


    },
    characterFilter: {//本体禁将

    },

    //武将姓名
    pinyins: {

    },
    //珠联璧合
    perfectPair: {

    },
    //衍生卡牌
    card: {

    },
    //技能
    skill: {//group: ["xinxnewjishi_refresh"],
        xinxhuashen: {
            audio: "ext:永夜之境/audio:2",
            init(player) {
                if (!player.storage.xinxhuashen) {
                    player.storage.xinxhuashen = {
                        huashen: [],//全部的“化身”（置于武将牌上的武将牌）
                        shown: [],//已展示的“化身”
                        bonus: 0,//展示的“化身”造成的体力上限修正
                    };
                }
            },
            trigger: {
                global: "phaseBefore",
                player: "enterGame",
            },
            filter(event, player) {
                //enterGame与phaseBefore均有可能触发，已经获得过“化身”则不重复获得
                if (lib.skill.xinxhuashen.getStorage(player).huashen.length) {
                    return false;
                }
                return event.name != "phase" || game.phaseNumber == 0;
            },
            async cost(event, trigger, player) {
                event.result = { bool: true };
            },
            async content(event, trigger, player) {
                const skill = "xinxhuashen", info = lib.skill[skill];
                //游戏开始时，你将剩余武将牌堆中的随机三张牌置于武将牌上，称为“化身”
                const characters = info.getCharacter().randomGets(3);
                if (!characters.length) {
                    return;
                }
                info.addHuashen(characters, player);
                await game.delayx();
                //然后你可以选择一张展示
                const result = await player
                    .chooseButton([
                        get.prompt(skill),
                        `<div class="text center">你可以选择一张“化身”展示，视为拥有其所有技能</div>`,
                        [info.getStorage(player).huashen.slice(0), info.$createButton],
                    ])
                    .set("selectButton", [1, 1])
                    .set("ai", button => info.getCharacterValue(button.link, player) + Math.random())
                    .forResult();
                if (result?.bool && result.links?.length) {
                    await info.showHuashen(result.links.slice(0), player);
                    player.flashAvatar('xinxhuashen', result.links.slice(0));
                }
            },
            group: ["xinxhuashen_end"],
            subSkill: {
                //用未展示的化身替换任意张展示的化身
                end: {
                    audio: "xinxhuashen",
                    charlotte: true,
                    lastDo:true,
                    trigger: { player: ["damageEnd", "phaseUseEnd"] },
                    filter(event, player) {
                        const info = lib.skill.xinxhuashen;
                        //需要有展示的化身供替换，也需要有未展示的化身用于替换
                        return info.getStorage(player).shown.length > 0 && info.getUnshown(player).length > 0;
                    },
                    async cost(event, trigger, player) {
                        const skill = "xinxhuashen", info = lib.skill[skill];
                        const shown = info.getStorage(player).shown.slice(0);
                        //一次性显示两行：上方为展示的“化身”，下方为未展示的“化身”
                        const result = await player
                            .chooseButton([
                                get.prompt(skill),
                                `<div class="text center">选择任意张展示的“化身”，再选择等量未展示的“化身”完成替换</div>`,
                                [shown, info.$createButton],
                                [info.getUnshown(player), info.$createButton],
                            ])
                            .set("shownList", shown)
                            .set("unshownList", info.getUnshown(player))
                            //上下两行各选等量张后才能确定
                            .set("selectButton", () => {
                                const shownList = get.event().shownList || [];
                                const total = ui.selected.buttons.length;
                                const up = ui.selected.buttons.filter(button => shownList.includes(button.link)).length;
                                if (up > 0 && up * 2 == total) {
                                    //可以确定，也可以继续替换下一组
                                    return [total, total + 1];
                                }
                                return [total + 1, total + 2];
                            })
                            .set("filterButton", button => {
                                const shownList = get.event().shownList || [];
                                const up = ui.selected.buttons.filter(item => shownList.includes(item.link)).length;
                                const down = ui.selected.buttons.length - up;
                                //上方已选数量多于下方时，从下方补齐；否则从上方开始新的一组
                                return up > down ? !shownList.includes(button.link) : shownList.includes(button.link);
                            })
                            .set("ai", button => {
                                const shownList = get.event().shownList || [];
                                const info = lib.skill.xinxhuashen, player = get.player();
                                //用价值高的未展示化身换掉价值低的展示化身
                                const value = info.getCharacterValue(button.link, player);
                                return shownList.includes(button.link) ? -value : value;
                            })
                            //AI：按价值成对替换，没有更优的化身时不替换
                            .set("processAI", () => {
                                const evt = get.event(), info = lib.skill.xinxhuashen, player = get.player();
                                const shownList = (evt.shownList || []).slice(0).sort((a, b) => info.getCharacterValue(a, player) - info.getCharacterValue(b, player));
                                const unshownList = (evt.unshownList || []).slice(0).sort((a, b) => info.getCharacterValue(b, player) - info.getCharacterValue(a, player));
                                const replaced = [], news = [];
                                for (let i = 0; i < Math.min(shownList.length, unshownList.length); i++) {
                                    if (info.getCharacterValue(unshownList[i], player) <= info.getCharacterValue(shownList[i], player)) {
                                        break;
                                    }
                                    replaced.push(shownList[i]);
                                    news.push(unshownList[i]);
                                }
                                if (!replaced.length) {
                                    return { bool: false };
                                }
                                return { bool: true, links: replaced.concat(news) };
                            })
                            .forResult();
                        const replaced = (result?.links || []).filter(name => shown.includes(name));
                        const news = (result?.links || []).filter(name => !shown.includes(name));
                        if (!result?.bool || !replaced.length || replaced.length != news.length) {
                            event.result = { bool: false };
                            return;
                        }
                        event.result = { bool: true, cost_data: { replaced, news } };
                    },
                    async content(event, trigger, player) {
                        const info = lib.skill.xinxhuashen, storage = info.getStorage(player);
                        const { replaced, news } = event.cost_data;
                        storage.shown.removeArray(replaced);
                        storage.shown.addArray(news);
                        player.flashAvatar('xinxhuashen', news);
                        game.log(player, "将", "#y" + get.translation(replaced), "替换为了", "#y" + get.translation(news));
                        await info.updateShown(player);
                    },
                },
            },
            //对象形式的storage
            getStorage(player) {
                const skill = "xinxhuashen";
                if (!player.storage[skill]) {
                    player.storage[skill] = { huashen: [], shown: [], bonus: 0 };
                }
                const storage = player.storage[skill];
                if (!Array.isArray(storage.huashen)) {
                    storage.huashen = [];
                }
                if (!Array.isArray(storage.shown)) {
                    storage.shown = [];
                }
                if (typeof storage.bonus != "number") {
                    storage.bonus = 0;
                }
                return storage;
            },
            //剩余武将牌堆中的武将牌
            getCharacter() {
                if (!_status.characterlist) {
                    game.initCharacterList();
                }
                return _status.characterlist.filter(name => {
                    if (name.startsWith("gz_shibing") || name.startsWith("gz_jun_")) {
                        return false;
                    }
                    const info = get.character(name);
                    return info && !info.isNull && Array.isArray(info.skills) && info.skills.length > 0;
                });
            },
            //未展示的化身
            getUnshown(player) {
                const storage = lib.skill.xinxhuashen.getStorage(player);
                return storage.huashen.filter(name => !storage.shown.includes(name));
            },
            //展示的武将牌可以被获得的技能（可以获得其所有技能）
            getSkills(name) {
                const info = get.character(name);
                return (info.skills || []).filter(skill => Boolean(get.info(skill)));
            },
            //获得“化身”
            addHuashen(characters, player) {
                if (!characters?.length) {
                    return;
                }
                const skill = "xinxhuashen", info = lib.skill[skill], storage = info.getStorage(player);
                storage.huashen.addArray(characters);
                if (!_status.characterlist) {
                    game.initCharacterList();
                }
                _status.characterlist.removeArray(characters);
                game.log(player, "将", "#y" + get.translation(characters), "置于武将牌上，称为“化身”");
                info.updateMark(player);
                //置牌动画
                game.broadcastAll((player, list) => {
                    const cards = [];
                    for (const name of list) {
                        const cardname = "xinx_huashen_card_" + name;
                        lib.card[cardname] = {
                            fullimage: true,
                            image: player.isUnderControl(true) ? "character:" + name : "ext:永夜之境/image/card/xinx_tao_unknown.jpg",
                        };
                        lib.translate[cardname] = player.isUnderControl(true) ? get.rawName2(name) : " ";
                        cards.push(game.createCard(cardname, "", ""));
                    }
                    player.$draw(cards, "nobroadcast");
                }, player, characters);
            },
            //重铸一张“化身”：将此牌放回剩余武将牌堆，然后将剩余武将牌堆顶的一张置于“化身”中
            recastHuashen(name, player) {
                if (!name) {
                    return;
                }
                const skill = "xinxhuashen", info = lib.skill[skill], storage = info.getStorage(player);
                if (!storage.huashen.includes(name)) {
                    return;
                }
                storage.huashen.remove(name);
                storage.shown.remove(name);
                if (!_status.characterlist) {
                    game.initCharacterList();
                }
                _status.characterlist.addArray([name]);
                game.log(player, "将", "#y" + get.translation(name), "放回剩余武将牌堆");
                info.updateMark(player);
                //弃置动画
                game.broadcastAll((player, list) => {
                    const cards = [];
                    for (const character of list) {
                        const cardname = "xinx_huashen_card_" + character;
                        lib.card[cardname] = {
                            fullimage: true,
                            image: "character:" + character,
                        };
                        lib.translate[cardname] = get.rawName2(character);
                        cards.push(game.createCard(cardname, "", ""));
                    }
                    player.$throw(cards, "nobroadcast");
                }, player, [name]);
                //重铸掉的牌不参与本次补充，避免拿回同一张
                const characters = info.getCharacter().filter(character => character != name).randomGets(1);
                if (characters.length) {
                    info.addHuashen(characters, player);
                }
            },
            //展示化身（可以是多张）
            async showHuashen(characters, player) {
                const info = lib.skill.xinxhuashen, storage = info.getStorage(player);
                for (const name of characters) {
                    if (storage.huashen.includes(name) && !storage.shown.includes(name)) {
                        storage.shown.add(name);
                    }
                }
                game.log(player, "展示了", "#y" + get.translation(characters));
                await info.updateShown(player);
            },
            //展示的化身发生变化后：更新技能与体力上限
            async updateShown(player) {
                const skill = "xinxhuashen", info = lib.skill[skill], storage = info.getStorage(player);
                //1.你拥有展示的武将牌的所有技能
                const skills = [];
                for (const name of storage.shown) {
                    skills.addArray(info.getSkills(name, player));
                }
                skills.unique();
                //技能没有变化时不重复获得，避免多余的日志
                const old = player.additionalSkills[skill];
                const same = Array.isArray(old) && old.length == skills.length && skills.every(i => old.includes(i));
                if (!same) {
                    await player.addAdditionalSkills(skill, skills);
                }
                //2.体力上限与其相同（多张展示时取其中最大者）
                info.updateMaxHp(player);
                //3.刷新标记
                info.updateMark(player);
            },
            //体力上限：展示的化身有多张时取其中最大者
            updateMaxHp(player) {
                const info = lib.skill.xinxhuashen, storage = info.getStorage(player);
                const list = storage.shown.filter(name => storage.huashen.includes(name));
                let target = null;
                for (const name of list) {
                    const num = get.character(name).maxHp;
                    if (typeof num != "number") {
                        continue;
                    }
                    target = target == null ? num : Math.max(target, num);
                }
                //不含“化身”修正的体力上限（化身被替换或失去时只会抹去这部分修正）
                const baseHp = player.maxHp - (storage.bonus || 0);
                const maxHp = target == null ? baseHp : target;
                storage.bonus = maxHp - baseHp;
                if (player.maxHp == maxHp) {
                    return;
                }
                const num = maxHp - player.maxHp;
                player.maxHp = maxHp;
                if (player.hp > player.maxHp) {
                    player.hp = player.maxHp;
                }
                player.update();
                game.log(player, "体力上限", num > 0 ? "增加了" : "减少了", "#y" + Math.abs(num));
            },
            updateMark(player) {
                const skill = "xinxhuashen";
                player.markSkill(skill);
                player.syncStorage(skill);
                player.updateMarks(skill);
            },
            //AI：化身牌的价值
            getCharacterValue(name, player) {
                const info = lib.skill.xinxhuashen;
                const values = info.getSkills(name, player)
                    .map(skill => Math.max(0, get.skillRank(skill, "phaseUse") || 0))
                    .sort((a, b) => b - a);
                const value = values.slice(0, 2).reduce((num, i) => num + i, 0);
                return value + (get.character(name).maxHp || 0) * 0.5;
            },
            $createButton(item, type, position, noclick, node) {
                node = ui.create.buttonPresets.character(item, "character", position, noclick);
                const info = get.character(item);
                const skills = lib.skill.xinxhuashen.getSkills(item);
                if (skills.length) {
                    const skillstr = skills.map(i => `[${get.translation(i)}]`).join("<br>");
                    const skillnode = ui.create.caption(`<div class="text" data-nature=${get.groupnature(info.group, "raw")}m style="font-family: ${(lib.config.name_font || "xinwei")},xinwei">${skillstr}</div>`, node);
                    skillnode.style.left = "2px";
                    skillnode.style.bottom = "2px";
                }
                node._customintro = function (uiintro) {
                    const character = node.link, characterInfo = get.character(character);
                    let capt = get.translation(character);
                    if (characterInfo) {
                        capt += `&nbsp;&nbsp;${get.translation(characterInfo.sex)}`;
                        let charactergroup;
                        const charactergroups = get.is.double(character, true);
                        if (charactergroups) {
                            charactergroup = charactergroups.map(i => get.translation(i)).join("/");
                        } else {
                            charactergroup = get.translation(characterInfo.group);
                        }
                        capt += `&nbsp;&nbsp;${charactergroup}&nbsp;&nbsp;${characterInfo.maxHp}勾玉`;
                    }
                    uiintro.add(capt);
                    if (lib.characterTitle[node.link]) {
                        uiintro.addText(get.colorspan(lib.characterTitle[node.link]));
                    }
                    for (const skill of skills) {
                        if (lib.translate[skill + "_info"]) {
                            const translation = lib.translate[skill + "_ab"] || get.translation(skill).slice(0, 2);
                            if (lib.skill[skill] && lib.skill[skill].nobracket) {
                                uiintro.add('<div><div class="skilln">' + get.translation(skill) + '</div><div>' + get.skillInfoTranslation(skill) + '</div></div>');
                            } else {
                                uiintro.add('<div><div class="skill">【' + translation + '】</div><div>' + get.skillInfoTranslation(skill) + '</div></div>');
                            }
                            if (lib.translate[skill + "_append"]) {
                                uiintro._place_text = uiintro.add('<div class="text">' + lib.translate[skill + "_append"] + '</div>');
                            }
                        }
                    }
                };
                return node;
            },
            mark: true,
            intro: {
                mark(dialog, storage, player) {
                    const huashen = storage?.huashen || [];
                    if (!huashen.length) {
                        return "当前没有“化身”";
                    }
                    const mine = player.isUnderControl(true);
                    const shown = huashen.filter(name => (storage.shown || []).includes(name));
                    const unshown = huashen.filter(name => !shown.includes(name));
                    //已展示的化身对所有角色可见，未展示的化身只显示数量
                    if (shown.length) {
                        if (mine) {
                            dialog.addText("<div class='text center'>展示的“化身”</div>");
                        }
                        dialog.addSmall([shown, lib.skill.xinxhuashen.$createButton]);
                    }
                    if (unshown.length) {
                        if (mine) {
                            dialog.addText("<div class='text center'>未展示的“化身”</div>");
                            dialog.addSmall([unshown, lib.skill.xinxhuashen.$createButton]);
                        } else {
                            dialog.addText("共有" + get.cnNumber(huashen.length) + "张“化身”");
                        }
                    }
                },
                markcount(storage) {
                    return storage?.huashen?.length || 0;
                },
            },
            onremove(player, skill) {
                const info = lib.skill[skill], storage = player.storage[skill];
                if (storage) {
                    const huashen = (storage.huashen || []).slice(0);
                    if (huashen.length) {
                        if (!_status.characterlist) {
                            game.initCharacterList();
                        }
                        _status.characterlist.addArray(huashen);
                        game.log(player, "将", "#y" + get.translation(huashen), "放回剩余武将牌堆");
                    }
                    //抹去“化身”造成的体力上限修正
                    if (storage.bonus) {
                        player.maxHp -= storage.bonus;
                        if (player.hp > player.maxHp) {
                            player.hp = player.maxHp;
                        }
                        player.update();
                    }
                }
                player.unmarkSkill(skill);
                delete player.storage[skill];
            },
        },
        xinxxinsheng: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                source: "damageSource",
                //player: "damageEnd",
            },
            filter(event, player, triggerName) {
                const info = lib.skill.xinxhuashen;
                if (!player.hasSkill("xinxhuashen")) {
                    return false;
                }
                //剩余武将牌堆中没有牌时，既无法获得也无法重铸
                if (!info.getCharacter().length) {
                    return false;
                }
                //自己造成的伤害（包括对自己造成的伤害）统一由damageEnd处理，避免重复发动
                if (triggerName == "damageSource") {
                    //造成伤害后：重铸一张未展示的化身
                    return event.player != player && info.getUnshown(player).length > 0;
                }
                //受到伤害后：获得一张新的化身牌
                return true;
            },
            async cost(event, trigger, player) {
                const skill = "xinxxinsheng", info = lib.skill.xinxhuashen;
                
                if (event.triggername != "damageSource") {
                    event.result = { bool: true, cost_data: { type: "gain" } };
                    return;
                }
                
                const result = await player
                    .chooseButton([
                        get.prompt(skill),
                        `<div class="text center">重铸一张未展示的“化身”</div>`,
                        [info.getUnshown(player), info.$createButton],
                    ])
                    .set("selectButton", [1, 1])
                    .set("ai", button => -info.getCharacterValue(button.link, player))
                    .forResult();
                if (!result?.bool || !result.links?.length) {
                    event.result = { bool: false };
                    return;
                }
                event.result = { bool: true, cost_data: { type: "recast", name: result.links[0] } };
            },
            async content(event, trigger, player) {
                const hInfo = lib.skill.xinxhuashen;
                const data = event.cost_data || {};
                if (data.type == "recast" && data.name) {
                    //重铸一张化身
                    hInfo.recastHuashen(data.name, player);
                } else {
                    //获得一张新的化身牌
                    const characters = hInfo.getCharacter().randomGets(1);
                    if (characters.length) {
                        hInfo.addHuashen(characters, player);
                    }
                }
                //化身变化后更新技能与体力上限
                await hInfo.updateShown(player);
            },
            group: ["xinxxinsheng_round"],
            subSkill: {
                round: {
                    audio: "xinxxinsheng",
                    charlotte: true,
                    trigger: { global: "roundEnd" },
                    filter(event, player) {
                        const info = lib.skill.xinxhuashen;
                        if (!player.hasSkill("xinxhuashen")) {
                            return false;
                        }
                        //每两轮结束
                        /* if (game.roundNumber % 2 != 0) {
                            return false;
                        } */
                        return info.getUnshown(player).length > 0;
                    },
                    async cost(event, trigger, player) {
                        const skill = "xinxxinsheng", info = lib.skill.xinxhuashen;
                        if (game.roundNumber % 2 != 0) {
                            event.result = { bool: true, cost_data: { type: "gain" } };
                            return;
                        }
                        const result = await player
                            .chooseButton([
                                get.prompt(skill),
                                `<div class="text center">展示一张“化身”</div>`,
                                [info.getUnshown(player), info.$createButton],
                            ])
                            .set("selectButton", [1, 1])
                            .set("ai", button => info.getCharacterValue(button.link, player) + Math.random())
                            .forResult();
                        if (!result?.bool || !result.links?.length) {
                            event.result = { bool: false };
                            return;
                        }
                        event.result = { bool: true, cost_data: { name: result.links[0] } };
                    },
                    async content(event, trigger, player) {
                        const hInfo = lib.skill.xinxhuashen;
                        const data = event.cost_data || {};
                        if (data.type == "gain") {
                            const characters = hInfo.getCharacter().randomGets(1);
                            if (characters.length) {
                                hInfo.addHuashen(characters, player);
                            }
                            return;
                        }
                        //展示后体力上限按体力上限最高的已展示化身计算
                        player.flashAvatar('xinxxinsheng', event.cost_data.name);
                        await hInfo.showHuashen([event.cost_data.name], player);
                    },
                },
            },
        },
        xinxyihuo: {
            audio: ["xinxhuoji"],
            logAudio: (links) => {
                if (!Array.isArray(links)) return false;
                if (links.includes("lose")) {
                    return "ext:永夜之境/audio/xinxhuoji" + (get.rand(1, 2)) + ".mp3";
                }
                return "ext:永夜之境/audio/xinxhuoji" + (get.rand(3, 4)) + ".mp3";
            },
            enable: "phaseUse",
            //预发动时选择两名角色：前者为“打人”（出牌者），后者为“被打”（目标）
            selectTarget: 2,
            multitarget: true,
            targetprompt: ["打人", "被打"],
            //本轮造成过伤害则为【决斗】，否则为【兵临城下】
            getCardName(player) {
                return player.getRoundHistory("sourceDamage", evt => evt.num > 0).length ? "juedou" : "binglinchengxiax";
            },
            getVCard(name) {
                return get.autoViewAs({ name: name, isCard: true });
            },
            getPositionName(position) {
                return { h: "手牌区", e: "装备区", j: "判定区" }[position];
            },
            getAICard(name) {
                return { name: name == "binglinchengxiax" ? "sha" : "juedou" };
            },
            //某区域的所有牌能否当作name牌使用或打出
            canViewAs(event, player, name, position) {
                const cards = player.getCards(position);
                if (!cards.length) return false;
                return event.filterCard(get.autoViewAs({ name: name, cards: cards }, cards, player), player, event);
            },
            //AI：是否存在牌数不足2的区域（整区转化只需付出至多一张牌）
            hasCheapRegion(player) {
                return ["h", "e", "j"].some(position => {
                    const num = player.countCards(position);
                    return num > 0 && num < 2;
                });
            },
            filter(event, player) {
                const name = lib.skill.xinxyihuo.getCardName(player);
                //出牌阶段每个牌名各限一次
                if (player.getStorage("xinxyihuo_used").includes(name)) return false;
                const card = lib.skill.xinxyihuo.getVCard(name);
                return game.hasPlayer(user => {
                    return user.countCards("he") > 0 && game.hasPlayer(target => target != user && user.canUse(card, target, false));
                });
            },
            //前者为“打人”，后者为“被打”
            filterTarget(card, player, target) {
                const vcard = lib.skill.xinxyihuo.getVCard(lib.skill.xinxyihuo.getCardName(player));
                if (!ui.selected.targets.length) {
                    return game.hasPlayer(current => current != target && target.canUse(vcard, current, false));
                }
                const user = ui.selected.targets[0];
                return user != target && user.canUse(vcard, target, false) && user.countCards("he");
            },
            promptfunc(event, player) {
                const name = lib.skill.xinxyihuo.getCardName(player);
                const respond = name == "juedou" ? "sha" : "shan";
                return `选择两名角色，前者将半数向上张牌当作【${get.translation(name)}】对后者使用。期间目标可以将一个区域的所有牌当【${get.translation(respond)}】${name == "juedou" ? "打出" : "使用或打出"}。`;
            },
            ai2(target) {
                const player = get.player();
                const name = lib.skill.xinxyihuo.getCardName(player);
                const card = lib.skill.xinxyihuo.getVCard(name);
                const aicard = lib.skill.xinxyihuo.getAICard(name);
                const isEnemy = current => current != player && get.attitude(player, current) < 0;
                const canUseOn = (from, to) => from != to && from.canUse(card, to, false);
                //第一步：选“打人”。优先让敌方去打敌方，场上凑不出两名敌方时改用手牌最少的友方
                if (!ui.selected.targets.length) {
                    if (isEnemy(target)) {
                        const victims = game.filterPlayer(current => isEnemy(current) && canUseOn(target, current));
                        if (!victims.length) return 0;
                        const eff = victims.reduce((max, current) => Math.max(max, get.effect(current, aicard, target, player) || 0), 0);
                        return 10 + Math.max(eff, 0);
                    }
                    if (get.attitude(player, target) > 0 && game.hasPlayer(current => isEnemy(current) && canUseOn(target, current))) {
                        return 1 / (1 + target.countCards("h"));
                    }
                    return 0;
                }
                //第二步：选“被打”，只打敌方（get.effect的第四个参数已按player立场计算，无需再乘态度）
                const user = ui.selected.targets[0];
                if (!isEnemy(target)) return 0;
                return Math.max(0.1, get.effect(target, aicard, user, player) || 0);
            },
            async content(event, trigger, player) {
                const [user, target] = event.targets;
                const name = lib.skill.xinxyihuo.getCardName(player);
                player.addTempSkill("xinxyihuo_used");
                player.markAuto("xinxyihuo_used", [name]);
                //player.logSkill("xinxyihuo", [user, target]);
                const sub = name == "juedou" ? "xinxyihuo_sha" : "xinxyihuo_shan";
                game.trySkillAudio("xinxyihuo", player, true, null, null, [[name == "juedou" ? "gain" : "lose"]]);
                const num = Math.ceil(user.countCards("he") / 2);
                if (num < 1) return;
                target.addSkill(sub);
                const choose = await player
                    .choosePlayerCard(user, "he", true, num)
                    //.set("visible", true)
                    .set("prompt2", `令其将${get.cnNumber(num)}张牌当作【${get.translation(name)}】对${get.translation(target)}使用`)
                    .set("ai", button => Math.max(0.1, 20 - get.value(button.link, user)))
                    .forResult();
                const cards = (choose.cards || []).filter(card => get.itemtype(card) == "card");

                if (cards.length) {
                    let vcard = get.autoViewAs({ name: name, }, cards);
                    //await user.useCard(vcard, cards, target, "noai");
                    const next = user.useCard(vcard, cards, target, "noai");
                    user.when({ player: "useCardAfter" })
                        .filter(evt => evt === next)
                        .step(async (event, trigger, player) => {
                            target.removeSkill(sub);
                        });
                    await next;
                }
                target.removeSkill(sub);
            },
            ai: {
                order: 10,
                result: {
                    target(player, target) {
                        if (ui.selected.targets.length === 0) {
                            return -3;
                        } else {
                            return get.effect(target, { name: "juedou" }, ui.selected.targets[0], target);
                        }
                    },
                },
            },
            subSkill: {
                used: {
                    mark: true,
                    marktext: "祸",
                    onremove: true,
                    intro: {
                        name: "移祸",
                        content(storage) {
                            return `本阶段已使用牌名：${storage.map(name => `【${get.translation(name)}】`).join('、')}`;
                        },
                    },
                },
                shan: {
                    enable: ["chooseToUse"],
                    filter(event, player) {
                        return ["h", "e", "j"].some(position => lib.skill.xinxyihuo.canViewAs(event, player, "shan", position));
                    },
                    chooseButton: {
                        dialog(event, player) {
                            const list = ["h", "e", "j"]
                                .filter(position => lib.skill.xinxyihuo.canViewAs(event, player, "shan", position))
                                .map(position => [position, lib.skill.xinxyihuo.getPositionName(position)]);
                            return ui.create.dialog(`###${get.translation("xinxyihuo")}###是否将一个区域的所有牌当【闪】使用？`, [list, "tdnodes"], "hidden");
                        },
                        select: 1,
                        //AI优先转判定区（顺手清掉判定牌），其次挑区域总价值最低的（代价最小）
                        check(button) {
                            const player = get.player();
                            const position = button.link;
                            //判定区固定最高分
                            if (position == "j") return 10;
                            const cards = player.getCards(position);
                            if (!cards.length) return 0;
                            //其它区域：牌的总价值越低越优先（张数少、牌不心疼）
                            const value = cards.reduce((sum, card) => sum + get.value(card, player), 0);
                            return 1 / (1 + Math.max(0, value));
                        },
                        backup(links, player) {
                            const position = links[0];
                            const cards = player.getCards(position).slice(0);
                            return {
                                filterCard: () => false,
                                selectCard: -1,
                                position: position,
                                viewAs: { name: "shan" },
                                cards: cards,
                                async precontent(event, trigger, player) {
                                    const cards = lib.skill[event.result.skill].cards;
                                    event.result.cards = cards.slice(0);
                                    event.result.card.cards = cards.slice(0);
                                },
                            };
                        },
                    },
                    ai: {
                        respondShan: true,
                        //技能本身没有viewAs，点到技能后AI会按“技能名当作牌”计算收益，
                        //没有result.player时effect_use恒为0，AI会判定失败并把技能加入_aiexclude
                        result: {
                            player: 1,
                        },
                        //AI选牌时技能也参与打分（get.order），返回0才不会被主动选择
                        order(item, player) {
                            return lib.skill.xinxyihuo.hasCheapRegion(player) ||
                                (player.hp <= 1 && !player.countCards("h", card => ["tao", "jiu"].includes(get.name(card)))) ||
                                (!player.countCards("hs", card => get.name(card) == "shan"))
                                ? 1
                                : 0;
                        },
                        skillTagFilter(player, tag, arg) {
                            //本技能只能【使用】闪，不能【打出】闪
                            if (arg == "respond") return false;
                            //有区域不足2张，或体力为1且无实体【闪】、无【桃】【酒】时才肯付出整区的代价
                            return (
                                lib.skill.xinxyihuo.hasCheapRegion(player) ||
                                (player.hp <= 1 && !player.countCards("h", card => ["tao", "jiu"].includes(get.name(card)))) ||
                                (!player.countCards("hs", card => get.name(card) == "shan"))
                            );
                        },
                    },
                },
                sha: {
                    enable: ["chooseToRespond"],
                    filter(event, player) {
                        return ["h", "e", "j"].some(position => lib.skill.xinxyihuo.canViewAs(event, player, "sha", position));
                    },
                    chooseButton: {
                        dialog(event, player) {
                            const list = ["h", "e", "j"]
                                .filter(position => lib.skill.xinxyihuo.canViewAs(event, player, "sha", position))
                                .map(position => [position, lib.skill.xinxyihuo.getPositionName(position)]);
                            return ui.create.dialog(`###${get.translation("xinxyihuo")}###是否将一个区域的所有牌当【杀】打出？`, [list, "tdnodes"], "hidden");
                        },
                        select: 1,
                        check(button) {
                            const player = get.player();
                            const position = button.link;
                            //判定区固定最高分
                            if (position == "j") return 10;
                            const cards = player.getCards(position);
                            if (!cards.length) return 0;
                            //其它区域：牌的总价值越低越优先（张数少、牌不心疼）
                            const value = cards.reduce((sum, card) => sum + get.value(card, player), 0);
                            return 1 / (1 + Math.max(0, value));
                        },
                        backup(links, player) {
                            const position = links[0];
                            const cards = player.getCards(position).slice(0);
                            return {
                                filterCard: () => false,
                                selectCard: -1,
                                position: position,
                                viewAs: { name: "sha" },
                                cards: cards,
                                async precontent(event, trigger, player) {
                                    const cards = lib.skill[event.result.skill].cards;
                                    event.result.cards = cards.slice(0);
                                    event.result.card.cards = cards.slice(0);
                                },
                            };
                        },
                    },
                    ai: {
                        //AI选牌时技能也参与打分（get.order），返回0才不会被主动选择
                        respondSha: true,
                        //技能本身没有viewAs，需要给出result.player，否则AI在chooseTarget阶段算出的收益为0而放弃技能
                        result: {
                            player: 1,
                        },
                        order(item, player) {
                            return lib.skill.xinxyihuo.hasCheapRegion(player) ||
                                (player.hp <= 1 && !player.countCards("h", card => ["tao", "jiu"].includes(get.name(card)))) ||
                                (!player.countCards("hs", card => get.name(card) == "shan"))
                                ? 1
                                : 0;
                        },
                        skillTagFilter(player, tag, arg) {
                            //本技能只能【打出】杀，不能【使用】杀
                            if (arg == "use") return false;
                            //有区域不足2张，或体力为1且无实体【闪】、无【桃】【酒】时才肯付出整区的代价
                            return (
                                lib.skill.xinxyihuo.hasCheapRegion(player) ||
                                (player.hp <= 1 && !player.countCards("h", card => ["tao", "jiu"].includes(get.name(card)))) ||
                                (!player.countCards("hs", card => get.name(card) == "shan"))
                            );
                        },
                    },
                },
            },
        },
        xinxjiece: {
            audio: ["xinxcanjing", "xinxsanku",],
            trigger: {
                global: ["useCardAfter", 'respondAfter']
            },
            logAudio: (links) => {
                if (!Array.isArray(links)) return false;
                if (links.includes("lose")) {
                    return "ext:永夜之境/audio/xinxcanjing" + (get.rand(1, 2)) + ".mp3";
                }
                return "ext:永夜之境/audio/xinxsanku" + (get.rand(1, 4)) + ".mp3";
            },
            filter(event, player) {
                return get.is.convertedCard(event.card) && event.cards;
            },
            usable: 1,
            async cost(event, trigger, player) {
                let target = trigger.player;
                let cards = trigger.cards.filterInD('od');
                const result = await player
                    .chooseButton([
                        get.prompt(event.skill),
                        [
                            [
                                ["gain", `获得${get.translation(trigger.cards)}`],
                                ["use", `令${get.translation(trigger.player)}依次对自己使用${get.translation(trigger.cards)}`],
                            ],
                            "textbutton",
                        ],
                    ])
                    .set("filterButton", button => {
                        const player = get.player();
                        const target = get.event().target;
                        const cards = get.event().cards;
                        if (button.link == "gain") {
                            return cards;
                        }
                        if (button.link == "use") {
                            return target.isIn();
                        }
                        return true;
                    })
                    .set("ai", button => {
                        const player = get.player();
                        const target = get.event().target;
                        const cards = get.event().cards;
                        if (cards.filter(card => get.is.damageCard(card)).length < cards.filter(card => !get.is.damageCard(card)).length && button.link === "gain") {
                            if (get.attitude(player, target) < 0) {
                                return 10;
                            } else {
                                return 8;
                            }
                        }
                        if (cards.filter(card => get.is.damageCard(card)).length > cards.filter(card => !get.is.damageCard(card)).length && button.link === "use") {
                            return 10;
                        }
                        return 1;
                    })
                    .set('cards', cards)
                    .set('target', target)
                    .forResult();
                event.result = {
                    bool: result.bool,
                    cost_data: result.links,
                };
            },
            async content(event, trigger, player) {
                let target = trigger.player;
                let cards = trigger.cards.filterInD('od');
                const result = event.cost_data[0];
                game.trySkillAudio("xinxjiece", player, true, null, null, [[result == 'gain' ? "gain" : "lose"]]);
                if (result == 'gain') {
                    await player.gain(cards, 'gain2');
                } else {
                    for (const card of cards) {
                        if (target.isIn()) {
                            await target.useCard({
                                card,
                                targets: [target],
                                addCount: false
                            });
                        }
                    }
                }
            },
        },
        xinxfenyin: {
            audio: "xinxhjfenyin",
            trigger: {
                player: "phaseChange",
            },
            logAudio: (links) => {
                if (!Array.isArray(links)) return false;
                if (links.includes("lose")) {
                    return "ext:永夜之境/audio/xinxhjfenyin" + (get.rand(1, 2)) + ".mp3";
                }
                return "ext:永夜之境/audio/xinxhjfenyin" + (get.rand(3, 4)) + ".mp3";
            },
            forced: true,
            onremove: true,
            //六大额定阶段，首尾相连
            phases: ["phaseZhunbei", "phaseJudge", "phaseDraw", "phaseUse", "phaseDiscard", "phaseJieshu"],
            phaseNames: {
                phaseZhunbei: "准备阶段",
                phaseJudge: "判定阶段",
                phaseDraw: "摸牌阶段",
                phaseUse: "出牌阶段",
                phaseDiscard: "弃牌阶段",
                phaseJieshu: "结束阶段",
            },
            //从phaseList的当前项中取出阶段名；已被跳过的阶段返回null
            getPhaseName(phase) {
                if (typeof phase !== "string") return null;
                const name = phase.split("|")[0].split("-")[0];
                if (!name.startsWith("phase")) return null;
                return name;
            },
            //获取①/②当前生效的阶段；①、②均到达终点后，判定阶段/摸牌阶段也会生效
            getPhases(key, storage) {
                const skill = lib.skill.xinxfenyin;
                const indexes = [storage[key]];
                if (storage.awakened) {
                    indexes.push(key === "basic" ? 1 : 2);
                }
                return indexes.sort((a, b) => a - b).map(index => skill.phases[index]);
            },
            //判断一张锦囊是否为“单目标普通锦囊”
            isSingleTarget(name) {
                const cardInfo = lib.card[name];
                if (!cardInfo || cardInfo.notarget) return false;
                const select = cardInfo.selectTarget;
                if (select === undefined) return true;
                if (typeof select === "function") return false;
                if (Array.isArray(select)) {
                    if (select[0] < 0) return !!cardInfo.toself;
                    return select[0] === 1 && select[1] === 1;
                }
                if (select < 0) return !!cardInfo.toself;
                return select === 1;
            },
            //视为使用一张基本牌/单目标普通锦囊牌，使用成功则返回所使用的虚拟牌
            async useViewAsCard(player, skillName, type, phase) {
                const skill = lib.skill.xinxfenyin;
                const isBasic = type === "basic";
                const phaseName = skill.phaseNames[phase];
                const prompt = `${isBasic ? "视为使用一张基本牌" : "视为使用一张单目标普通锦囊牌"}${phaseName ? `（${phaseName}）` : ""}`;
                const storage = player.getStorage("xinxfenyin", null);
                //已到达终点（①结束阶段、②弃牌阶段，即已觉醒）：按正常逻辑使用牌
                const reachedEndpoint = !!storage?.awakened || (storage?.basic === 5 && storage?.trick === 4);
                //AI未到达终点时以到达终点为目的：①未到结束阶段用非伤害牌（未造成伤害时上移），到达后用伤害牌留在终点；
                //②未到弃牌阶段用伤害牌（造成伤害时下移），到达后用非伤害牌留在终点。
                const wantDamage = isBasic ? storage?.basic === 5 : storage?.trick !== 4;
                const list = get.inpileVCardList(info => {
                    const name = info[2];
                    if (isBasic) {
                        return info[0] === "basic" && player.hasUseTarget(get.autoViewAs({ name, nature: info[3], isCard: true }), null, true);
                    }
                    return info[0] === "trick" && skill.isSingleTarget(name) && player.hasUseTarget(get.autoViewAs({ name, isCard: true }), null, true);
                });
                if (!list.length) return null;
                let link = list.length === 1 ? list[0] : null;
                if (!link) {
                    const result = await player
                        .chooseButton([`###${get.translation(skillName)}###${prompt}`, [list, "vcard"]], true)
                        .set("ai", button => {
                            const current = get.player();
                            const card = get.autoViewAs({ name: button.link[2], nature: button.link[3], isCard: true });
                            //到达终点后按正常逻辑使用牌
                            if (reachedEndpoint) return current.getUseValue(card);
                            //AI以到达终点为目的：不符合移动方向的牌不优先选择
                            if (!!get.is.damageCard(card) !== wantDamage) return 0;
                            return current.getUseValue(card);
                        })
                        .forResult();
                    if (!result?.links?.length) return null;
                    link = result.links[0];
                }
                const card = get.autoViewAs({ name: link[2], nature: link[3], isCard: true });
                //玩家点击“视为使用”后立即播放语音：基本牌1/2，锦囊牌3/4
                game.trySkillAudio(skillName, player, true, null, null, [[isBasic ? "lose" : "gain"]]);
                const next = player.chooseUseTarget(card, true, false);
                next.set("prompt", `###${get.translation(skillName)}###${prompt}`);
                const result = await next.forResult();
                return result?.bool ? card : null;
            },
            init(player) {
                //basic：①（基本牌）所在阶段；trick：②（单目标普通锦囊牌）所在阶段
                //awakened：①停在结束阶段、②停在弃牌阶段后，已删除移动效果
                if (!player.getStorage("xinxfenyin", null)) {
                    player.setStorage("xinxfenyin", { basic: 1, trick: 2, awakened: false });
                }
            },
            filter(event, player) {
                const skill = lib.skill.xinxfenyin;
                const storage = player.getStorage("xinxfenyin", null);
                if (!storage) return false;
                const phase = skill.getPhaseName(event.phaseList?.[event.num]);
                if (!phase) return false;
                return skill.getPhases("basic", storage).includes(phase) || skill.getPhases("trick", storage).includes(phase);
            },
            async content(event, trigger, player) {
                const skill = lib.skill.xinxfenyin;
                const storage = player.getStorage("xinxfenyin", null);
                if (!storage) return;
                const phase = skill.getPhaseName(trigger.phaseList[trigger.num]);
                const isBasic = skill.getPhases("basic", storage).includes(phase);
                if (!isBasic && !skill.getPhases("trick", storage).includes(phase)) return;
                const skillName = event.name;
                //“改为”即原阶段被跳过，由本技能接管此时机
                trigger.phaseList[trigger.num] = `skip${phase.slice(5)}|${skillName}`;
                game.log(player, `将${skill.phaseNames[phase]}改为${isBasic ? "视为使用一张基本牌" : "视为使用一张单目标普通锦囊牌"}`);
                const damageCount = player.getHistory("sourceDamage").length;
                const card = await skill.useViewAsCard(player, skillName, isBasic ? "basic" : "trick", phase);
                if (!card || !player.isIn()) return;
                //①停在结束阶段、②停在弃牌阶段时，由【力激】觉醒
                if (lib.skill.xinxliji.tryAwaken(player)) return;
                //①未造成伤害才上移，②造成伤害才下移
                const damaged = player.getHistory("sourceDamage").length > damageCount;
                const shouldMove = isBasic ? !damaged : damaged;
                if (!shouldMove) return;
                //移动效果已被删除
                if (storage.awakened) return;
                const key = isBasic ? "basic" : "trick";
                const index = storage[key];
                const next = (index + (isBasic ? -1 : 1) + skill.phases.length) % skill.phases.length;
                //①的上个阶段/②的下个阶段有另一者，则不移动
                if (next === (isBasic ? storage.trick : storage.basic)) {
                    game.log(player, `${isBasic ? "①的上" : "②的下"}个阶段有${isBasic ? "②" : "①"}，不移动`);
                    return;
                }
                player.setStorage("xinxfenyin", { ...storage, [key]: next });
                game.log(player, `${isBasic ? "①上移" : "②下移"}为${skill.phaseNames[skill.phases[next]]}`);
                //移动后再次检查是否已达到①结束、②弃牌的稳定状态
                lib.skill.xinxliji.tryAwaken(player);
            },
            mark: true,
            marktext: "奋",
            intro: {
                name: "奋音",
                content(storage, player) {
                    const skill = lib.skill.xinxfenyin;
                    const current = storage || player.getStorage("xinxfenyin", null);
                    if (!current) return "①：判定阶段　②：摸牌阶段";
                    const basic = skill.getPhases("basic", current).map(index => skill.phaseNames[index]).join("、");
                    const trick = skill.getPhases("trick", current).map(index => skill.phaseNames[index]).join("、");
                    return `①：${basic}　②：${trick}`;
                },
            },
            ai: {
                effect: {
                    target(card, player, target) {
                        if (get.type(card) !== "delay" || !target) return;
                        const storage = target.getStorage("xinxfenyin", null);
                        if (!storage) return;
                        //仅在判定阶段被本技能接管时，延时锦囊才无法结算
                        const phases = lib.skill.xinxfenyin.getPhases("basic", storage).concat(lib.skill.xinxfenyin.getPhases("trick", storage));
                        if (!phases.includes("phaseJudge")) return;
                        return "zeroplayertarget";
                    },
                },
            },
        },
        //力激：觉醒技，【奋音】①、②均停在结束阶段/弃牌阶段时，删除其移动的效果
        xinxliji: {
            audio: "xinxhjliji",
            juexingji: true,
            skillAnimation: true,
            animationColor: "metal",
            //是否已发动过觉醒
            isAwakened(player) {
                return player.awakenedSkills.includes("xinxliji");
            },
            //①、②均停在终点时觉醒：删除【奋音】移动的效果，判定阶段/摸牌阶段也会生效
            tryAwaken(player) {
                const skill = lib.skill.xinxliji;
                if (skill.isAwakened(player)) return true;
                const storage = player.getStorage("xinxfenyin", null);
                if (!storage || storage.awakened || storage.basic !== 5 || storage.trick !== 4) return false;
                player.setStorage("xinxfenyin", { ...storage, awakened: true });
                //player.unmarkSkill("xinxfenyin");
                player.awakenSkill("xinxliji");
                player.logSkill("xinxliji");
                game.log(player, `【${get.translation("xinxliji")}】删除【${get.translation("xinxfenyin")}】移动的效果，将判定阶段改为①、摸牌阶段改为②`);
                return true;
            },
        },
        xinxqiedai: {
            audio: ["ext:永夜之境/audio/fyrhzhuying7.mp3", "ext:永夜之境/audio/fyrhzhuying8.mp3"
                , "ext:永夜之境/audio/fyrhzhuying1.mp3", "ext:永夜之境/audio/fyrhzhuying2.mp3"
            ],
            trigger: {
                player: ["useCardAfter"],
            },
            forced: true,
            locked: false,
            logAudio: (event, player) => {
                if (!player.hasSkill('xinxqiezhi_used')) {
                    return "ext:永夜之境/audio/fyrhzhuying" + (get.rand(7, 8)) + ".mp3";
                }
                return "ext:永夜之境/audio/fyrhzhuying" + (get.rand(1, 6)) + ".mp3";
            },
            filter(event, player, name) {
                return event.cards?.length && ['basic', 'trick'].includes(get.type(event.card));
            },
            async content(event, trigger, player) {
                const cards = trigger.cards;
                const baseResult = await player
                    .chooseCard({
                        prompt: `且待：选择一张牌作为${get.translation(cards)}的叠置底部牌`,
                        position: "he",
                        filterCard: card => !cards.includes(card),
                        ai: card => 5 - get.useful(card),
                        forced:true,
                    })
                    .forResult();
                if (!baseResult?.bool || !baseResult.cards?.length) return;
                const base = baseResult.cards[0];
                await game.xinxqp.stackOn(player, base, cards);
                //牌A的叠置数组（不含底牌，从下到上顺序）；getStack返回实时引用，这里取副本以免误改叠置数据
                //const dcards = game.xinxqp.getStack(base).slice();
                //const dcards = [base, ...game.xinxqp.getStack(base)];
                const dcards = game.xinxqp.getAllCards(base);
                if (!dcards.length) return;
                //可用性按虚拟牌名判断：底牌是壳牌，直接对实体牌hasUseTarget会被"壳牌无法使用"类mod（如且至）误拦
                const viewAs = card => get.autoViewAs({ name: card.name, nature: card.nature, isCard: true });
                const result = await player
                    .chooseButton([`###且待###<div class="text center">视为使用叠置牌A中的一张牌（仅能选择一名目标）</div>`, dcards])
                    .set("filterButton", button => get.player().hasUseTarget(viewAs(button.link)))
                    .set("ai", button => {
						return get.player().getUseValue(button.link);
					})
                    .forResult();
                if (!result?.bool || !result.links?.length) return;
                const card = result.links[0];
                const vcard = get.autoViewAs(
                    { name: card.name, nature: card.nature, isCard: true, storage: { xinxqiedai: true } },
                );
                //桃、无中生有等只有唯一合法目标（通常为自己）的牌：跳过选目标直接使用
                //注意：此处视为使用不计次数（useCard第三参addCount=false），所以判断目标时第4个参数必须为false，
                //否则【酒】等「usable:1」且本阶段已用过的牌会对自己也判定为不可用，导致退化成手动选目标
                const useTargets = game.filterPlayer(cur => player.canUse(vcard, cur, true, false));
                if (!useTargets.length) return;
                if (useTargets.length === 1) {
                    await player.useCard(vcard, useTargets, false);
                } else {
                    await player.chooseUseTarget(vcard, true, false)
                        .set("selectTarget", 1)
                        .set("prompt", `选择${get.translation(card)}的目标`);
                }
            },
        },
        xinxqiezhi: {
            group: ["xinxqiezhi_mark"],
            subSkill: {
                mark: {
                    charlotte: true,
                    trigger: {
                        global: 'roundStart',
                        source: "damageEnd",
                        player: "damageEnd",
                    },
                    forced: true,
                    silent: true,
                    firstDo: true,
                    filter(event, player) {
                        return !player.hasSkill("xinxqiezhi_used");
                    },
                    async content(event, trigger, player) {
                        player.updateMarks("xinxqiezhi");
                    },
                },
                used: {
                    charlotte: true,
                    silent: true,
                    popup: false,
                    init(player) {
                        player.unmarkSkill("xinxqiezhi");
                    },
                },
            },
            audio: "fyrhzhuying",
            logAudio: () => "ext:永夜之境/audio/fyrhzhuying3.mp3",
            trigger: {
                player: ["phaseZhunbeiBegin"],
            },
            locked: false,
            filter(event, player, name) {
                /* const dNum = player.getAllHistory("sourceDamage").reduce((sum, evt) => sum + evt.num, 0);
                const tNum = player.getAllHistory("damage").reduce((sum, evt) => sum + evt.num, 0); */
                if (player.hasSkill('xinxqiezhi_used')) {
                    return false;
                }
                const dNum = player.getRoundHistory("sourceDamage", null, 1).reduce((sum, evt) => sum + evt.num, 0);
                const tNum = player.getRoundHistory("damage", null, 1).reduce((sum, evt) => sum + evt.num, 0);
                return dNum > 0 || tNum > 0;
            },
            mark: true,
            marktext: "至",
            intro: {
                name: "且至",
                content(storage, player) {
                    const dNum = player.getRoundHistory("sourceDamage", null, 1).reduce((sum, evt) => sum + evt.num, 0);
                    const tNum = player.getRoundHistory("damage", null, 1).reduce((sum, evt) => sum + evt.num, 0);
                    return `上轮造成伤害数：${dNum}，上轮受到伤害数：${tNum}`;
                },
            },
            //带叠置的牌（壳牌）不计入手牌上限，且无法使用（含濒死时的桃）
            mod: {
                ignoredHandcard(card) {
                    if (game.xinxqp.isShell(card)) return true;
                },
                cardDiscardable(card, player, name) {
                    if (name == 'phaseDiscard' && game.xinxqp.isShell(card)) return false;
                },
                cardEnabled(card) {
                    if (game.xinxqp.isShell(card)) return false;
                },
                cardSavable(card) {
                    if (game.xinxqp.isShell(card)) return false;
                },
            },
            async cost(event, trigger, player) {
                const dNum = player.getRoundHistory("sourceDamage", null, 1).reduce((sum, evt) => sum + evt.num, 0);
                const tNum = player.getRoundHistory("damage", null, 1).reduce((sum, evt) => sum + evt.num, 0);
                const cannum = tNum > 2 || dNum > 2 || player.hp < 2;
                //const cannum = true;
                const list = [`造成伤害数（${dNum}）`, `受到伤害数（${tNum}）`];
                const result = await player
                    .chooseButton([`###且至###<div class="text center">选择一项，分配至多${get.cnNumber(Math.min(Math.max(dNum, tNum), 3))}点伤害</div>`, [list, "textbutton"]])
                    .set("ai", button => {
                        if (!cannum) {
                            return false;
                        }
                        return button.link.includes("造成") ? dNum : tNum
                    }
                    )
                    .forResult();
                event.result = {
                    bool: result.bool,
                    cost_data: result.links
                };
                /* event.result = await player.chooseBool(get.prompt('xinxqiezhi'), `分配至多${get.cnNumber(Math.min(Math.max(dNum, tNum), 3))}点伤害`)//失去〖且至〗并
                    .set("choice", cannum)
                    .forResult(); */
            },
            async content(event, trigger, player) {
                player.addSkill("xinxqiezhi_used");
                //player.removeSkills(player.getStockSkills(false, true));
                const dNum = player.getRoundHistory("sourceDamage", null, 1).reduce((sum, evt) => sum + evt.num, 0);
                const tNum = player.getRoundHistory("damage", null, 1).reduce((sum, evt) => sum + evt.num, 0);
                /* const list = [`造成伤害数（${dNum}）`, `受到伤害数（${tNum}）`];
                const result1 = await player
                    .chooseButton([`###且至###<div class="text center">选择你上轮造成伤害数或受到伤害数中的一项</div>`, [list, "textbutton"]])
                    .set("ai", button => button.link.includes("造成") ? dNum : tNum)
                    .forResult();
                if (!result1?.bool || !result1.links?.length) return; */
                const result1 = event.cost_data[0];
                const num1 = result1.includes("造成") ? dNum : tNum;
                const num = Math.min(num1, 3);
                const result = await player
                    .chooseTarget({
                        prompt: `且至：分配${num}点伤害`,
                        selectTarget: [num, num],
                        filterTarget(card, player, target) {
                            const { targets } = ui.selected;
                            if (targets.length >= get.event().selectTarget[0]) {
                                return false;
                            }
                            return true;
                        },
                        complexTarget: true,
                        processAI() {
                            const event = get.event();
                            const player = event.player;
                            const num = event.num;
                            const forced = event.forced;
                            const range = get.select(event.selectTarget);
                            let allTargets = game.filterPlayer(current => {
                                return event.filterTarget(void 0, player, current);
                            });
                            let selected = [];
                            let iwhile = 100;
                            while (iwhile-- && selected.length < range[1]) {
                                let best = null;
                                let bestScore = -Infinity;
                                for (const target of allTargets) {
                                    let score = get.damageEffect(target, player, player);
                                    if (score > bestScore) {
                                        best = target;
                                        bestScore = score;
                                    }
                                }
                                if (!best) break;
                                if (bestScore <= 0) {
                                    if (!forced || selected.length >= range[0]) break;
                                }
                                selected.push(best);
                            }
                            if (selected.length < range[0]) {
                                return { bool: false };
                            }
                            return { bool: true, targets: selected };
                        },
                        num,
                    })
                    .set("promptbar", "none")
                    .set("custom", {
                        add: {},
                        replace: {
                            target(target, e) {
                                const event = get.event();
                                if (!event.isMine() || !event.filterTarget(void 0, event.player, target)) {
                                    return;
                                }
                                if (target.classList.contains("selectable") == false) {
                                    return;
                                }
                                target.unprompt();
                                target.classList.add("selected");
                                ui.selected.targets.push(target);
                                const count = get.numOf(ui.selected.targets, target);
                                target.prompt(`伤害×${count}`);
                                game.check();
                            },
                        },
                    })
                    .forResult();
                if (result.bool && result.targets?.length) {
                    const { targets } = result;
                    if (targets?.length) {
                        const list = targets.slice();
                        targets.unique();
                        game.playAudio("../extension/永夜之境/audio/", 'fyrhzhuying' + [get.rand(4, 5)] + '.mp3');
                        player.changeSkin({ characterName: "xinx_qianyeren" }, "xinx_qianyeren_shadow");
                        await game.doAsyncInOrder(targets, async target => {
                            player.line(target);
                            const count = get.numOf(list, target);
                            const next = target.damage(count, "fire");
                            await next;
                            if (target) {
                                const history = game.getGlobalHistory("everything", evt => evt.name == "dying" && evt.player == target && evt.reason == next);
                                const dieEvent = history[history.length - 1];
                                if (dieEvent) {
                                    player.line(target);
                                    await player.recover();
                                    await player.draw(2);
                                }
                            }
                            //return target.damage(count, "fire");
                        });
                    }
                }

            },
        },
        xinxnewzhiyi: {
            group: ["xinxnewzhiyi_mark"],
            subSkill: {
                mark: {
                    charlotte: true,
                    silent: true,
                    popup: false,
                    forced: true,
                    trigger: {
                        global: "phaseBegin",
                        player: ["useCardAfter", "respondAfter"],
                    },
                    async content(event, trigger, player) {
                        player.updateMarks("xinxnewzhiyi");
                    },
                },
            },
            audio: "ext:永夜之境/audio:2",
            //audio: 'zhiyi',
            trigger: { player: ["useCard", "respond"] },
            frequent: true,
            filter(event, player) {
                /* if (get.type(event.card) != "basic") {
                    return false;
                } */
                if (!event.cards || !event.cards.length) {
                    return false;
                }
                if (!["basic", 'trick'].includes(get.type(event.card))) {
                    return false;
                }
                let history = player
                    .getHistory("useCard", function (evt) {
                        return evt.cards.length && ["basic", 'trick'].includes(get.type(evt.card));
                    })
                    .concat(
                        player.getHistory("respond", function (evt) {
                            return evt.cards.length && ["basic", 'trick'].includes(get.type(evt.card));
                        })
                    );
                return history.length <= 3;
                //return event.cards.length;
            },
            async content(event, trigger, player) {
                const info = get.info(trigger.card);
                let evt = trigger;
                if (evt.respondTo && evt.getParent("useCard").name == "useCard") {
                    evt = evt.getParent("useCard");
                }
                event.evt = evt;
                await player.draw();
                const next = player.chooseUseTarget({
                    card: get.autoViewAs({ name: evt.card.name, nature: evt.card.nature, isCard: true }),
                    nodistance: true,
                    addCount: false,
                    //forced: true,
                });
                _status.event.next.remove(next);
                event.evt.after.push(next);
                //next.logSkill = "xinxzhiyi";
            },
            mark: true,
            marktext: "义",
            intro: {
                name: "执义",
                markcount: (storage, player) => {
                    const count = player
                        .getHistory("useCard", (evt) => evt.cards.length && ["basic", "trick"].includes(get.type(evt.card)))
                        .concat(
                            player.getHistory("respond", (evt) => evt.cards.length && ["basic", "trick"].includes(get.type(evt.card)))
                        ).length;
                    return Math.min(count, 3);
                },
                content: (storage, player) => {
                    const count = player
                        .getHistory("useCard", (evt) => evt.cards.length && ["basic", "trick"].includes(get.type(evt.card)))
                        .concat(
                            player.getHistory("respond", (evt) => evt.cards.length && ["basic", "trick"].includes(get.type(evt.card)))
                        ).length;
                    return `本回合已使用或打出${Math.min(count, 3)}/3张${get.poptip('xinx_jishipai')}`;
                },
            },
        },
        xinxnewquanpao: {
            audio: ["ext:永夜之境/audio/xinxnewquanmou20.mp3", "ext:永夜之境/audio/xinxnewquanmou4.mp3",
                "ext:永夜之境/audio/xinxnewquanmou16.mp3", "ext:永夜之境/audio/xinxnewquanmou11.mp3",
                "ext:永夜之境/audio/xinxnewquanmou15.mp3", "ext:永夜之境/audio/xinxnewquanmou12.mp3",
                "ext:永夜之境/audio/xinxnewquanmou13.mp3", "ext:永夜之境/audio/xinxnewquanmou14.mp3",
            ],
            logAudio: (event, player, name) => {
                if (name == "damageEnd") {
                    return "ext:永夜之境/audio/xinxnewquanmou" + (get.rand(12, 15)) + ".mp3";
                }
                return ["ext:永夜之境/audio/xinxnewquanmou20.mp3", "ext:永夜之境/audio/xinxnewquanmou4.mp3",
                    "ext:永夜之境/audio/xinxnewquanmou16.mp3", "ext:永夜之境/audio/xinxnewquanmou11.mp3",
                ];
            },
            trigger: {
                player: "damageEnd",
            },
            enable: "phaseUse",
            discard: false,
            lose: false,
            log: false,
            direct: true,
            frequent: true,
            prompt2(event) {
                const { player } = event;
                return `<div class="text center">摸一张牌并将任意张牌叠置在一张牌上，然后${get.translation(_status.currentPhase)}将至少一张牌叠置在此牌上</div>`;
            },
            filter(event, player, name) {
                if (name !== "damageEnd" && player.hasSkill('xinxnewquanpao_used')) {
                    return false;
                }
                return true;
            },
            ai: {
                order: 10,
                maixie: true,
                result: {
                    player(player) {
                        //if (player.getCards("he").some(card => game.xinxqp.isShell(card))) return 0;
                        //return player.countCards("h") >= 1 ? 1 : 0;
                        return 1;
                    },
                },
            },
            init(player) {
                //叠置机制为全局技能（globalskill.js 的 _xinxqp_diezhi），授予技能负责安装断线重连重建
                lib.skill._xinxqp_diezhi.install();
            },
            onremove(player) {
                game.xinxqp.clearAll(player);
            },
            async content(event, trigger, player) {
                const target = _status.currentPhase;
                await player.draw(2);
                if (player.countCards("h") < 2) {
                    return false;
                }
                const baseResult = await player
                    .chooseCard({
                        prompt: "权袍：选择一张牌作为叠置底部牌",
                        position: "he",
                        ai: card => get.useful(card),
                    })
                    .forResult();
                if (!baseResult?.bool || !baseResult.cards?.length) return;
                const base = baseResult.cards[0];
                player.logSkill(event.name);
                let topResult = await player
                    .chooseCard({
                        prompt: `权袍：选择至多三张牌，按选择顺序叠置于${get.translation(base)}之上`,
                        position: "he",
                        selectCard: [1, 3],
                        filterCard: card => card != base,
                        ai(card) {
                            const player = get.player();
                            let val = 0;
                            if (get.name(card) == 'sha') {
                                val += 5;
                            }
                            return player.getUseValue(card) + val;
                        },
                        //ai: card => 5 - get.value(card),
                    })
                    .forResult();
                if (topResult?.bool && topResult.cards?.length) {
                    player.addTempSkill('xinxnewquanpao_used', 'phaseChange');
                    //叠置交给通用机制处理（并入原有叠置、移入ui.special、标记归属、登记与同步）
                    await game.xinxqp.stackOn(player, base, topResult.cards);
                };
                if (target !== player && target) {
                    let topResult2 = await target
                        .chooseCard({
                            prompt: `权袍：选择至少一张牌，按选择顺序叠置于${get.translation(base)}之上`,
                            position: "he",
                            selectCard: [1, Infinity],
                            filterCard: card => card != base,
                            forced: true,
                            ai(card) {
                                const player = get.player();
                                if (ui.selected.cards.length) {
                                    return 0;
                                }
                                return 6 - get.value(card);
                            },
                            //ai: card => 5 - get.value(card),
                        })
                        .forResult();
                    if (!topResult2?.bool || !topResult2.cards?.length) return;
                    await game.xinxqp.stackOn(player, base, topResult2.cards);
                }
            },
            mod: {
                aiUseful(player, card, num) {
                    if (game.xinxqp.isShell(card) && get.position(card) == "h") {
                        return num * 2.35;
                    }
                },
            },
            subskill: {
                used: {
                    charlotte: true,
                    onremove: true,
                }
            }
        },
        xinxlingyun: {
            audio: ["ext:永夜之境/audio/xinxnewquanmou17.mp3", "ext:永夜之境/audio/xinxnewquanmou18.mp3",
                "ext:永夜之境/audio/xinxnewquanmou19.mp3"
            ],
            /* trigger: {
                source: "damageEnd",
            },
            forced: true,
            locked: false,
            filter(event, player) {
                if (!event.cards.length) {
                    return true;
                }
                return !game.hasPlayer2((current) => {
                    if (current != player) {
                        return false;
                    }
                    return current.hasHistory("lose", (evt) => {
                        const evtx = evt.relatedEvent || evt.getParent();
                        return evtx == event && evt.hs.length > 0;
                    });
                });
            },
            async content(event, trigger, player) {
                //统计手牌中带有叠置的牌（壳牌）数量；若要统计叠置实体牌总数（含其上的叠置牌）
                //const num = player.countCards('h', card => card.storage?.xinxqp_stack?.length > 0);
                //const num = player.getCards('h').reduce((sum, card) => sum + (card.storage?.xinxqp_stack?.length || 0), 0);
                //await player.draw(num);
                 await player.useSkill("xinxnewquanpao", null, [player]);
                //player.removeSkill('xinxnewquanpao_used');
            }, */
            group: "xinxlingyun_gain",
            subSkill: {
                gain: {
                    audio: "xinxlingyun",
                    trigger: { player: "gainAfter" },
                    forced: true,
                    locked: false,
                    filter(event, player) {
                        //仅响应由 _loop/_lose 收回叠置实体牌的 gain（收回时已打标记）
                        return event.xinxqp_recoup === true;
                    },
                    async content(event, trigger, player) {
                        //重铸收回的剩余实体牌（排除已不在手牌区的）
                        const cards = (trigger.cards || []).filter(card => player.getCards("h").includes(card));
                        if (cards.length) {
                            await player.recast(cards);
                            await player.draw("nodelay");
                        }
                    },
                },
                use: {
                    trigger: {
                        player: "useCardAfter",
                    },
                    filter(event, player) {
                        //使用的是带叠置的壳牌（快照存在且不止底牌一张）
                        return event.xinxqp_used_all?.length > 1;
                    },
                    async content(event, trigger, player) {
                        const all = trigger.xinxqp_used_all; // [底牌, ...使用时刻的剩余实体牌]
                        const base = all[0];                 // 底牌
                        const stacks = all.slice(1);         // 剩余实体牌
                        //...后续结算

                    }
                },
                losecards: {
                    charlotte: true,
                    trigger: {
                        player: "loseAfter",
                        global: "loseAsyncAfter",
                    },
                    forced: true,
                    filter(event, player) {
                        if (event.name == "lose" && event.parent?.name == "loseAsync") return false;
                        return game.xinxqp.getLostStackCards(event, player).length > 0;
                    },
                    async content(event, trigger, player) {
                        const cards = game.xinxqp.getLostStackCards(trigger, player); //本次失去叠置牌的实体牌
                        // 连同底牌一起取——底牌（本次失去的那张壳牌本身）插在各组叠置牌之前
                        const all = game.xinxqp.getLostStackCards(trigger, player, { includeBase: true });
                        //...用 cards 做后续结算
                    },

                },
                effect: {
                    audio: "xinxlingyun",
                    charlotte: true,
                    trigger: {
                        player: "loseAfter",
                        global: "loseAsyncAfter",
                    },
                    forced: true,
                    usable: 1,
                    //统计此次失去的叠置牌中剩余实体牌总数（filter与content共用）：
                    //①普通失去：优先读壳牌storage；已被收回机制清理时，读lose结算存档gaintag_map中的"xinxqp:"载荷（段数即叠置数）
                    //②使用/打出壳牌：stash分支在useCardBegin已将叠置转入useCard/respond事件的xinxqp_stash暂存并清空壳牌，
                    //  storage与载荷此时均为空，需沿事件祖先链读取暂存（仅当本次失去的牌就是该壳牌本身时计入）
                    countStack(event, player) {
                        const evt = event.name == "loseAsync" ? event.getl?.(player) : event;
                        const hs = (evt?.hs || []).concat(evt?.es || []); //手牌与装备区离手的壳牌都统计
                        const gaintag_map = evt?.gaintag_map || {};
                        let num = 0;
                        for (const card of hs) {
                            const stackNum = game.xinxqp.countStack(card);
                            if (stackNum) {
                                num += stackNum;
                                continue;
                            }
                            const payload = (gaintag_map[card.cardid] || []).find(
                                tag => typeof tag == "string" && tag.startsWith("xinxqp:")
                            );
                            if (payload) num += game.xinxqp.parsePayload(payload).length;
                        }
                        let anc = event;
                        while (anc) {
                            if (anc.xinxqp_stash?.length) {
                                if ((anc.cards || []).some(c => hs.includes(c))) {
                                    num += anc.xinxqp_stash.length;
                                }
                                break;
                            }
                            anc = anc.parent;
                        }
                        return num;
                    },
                    filter(event, player) {
                        //loseAsync派生的子lose事件由loseAsyncAfter统一处理，防止重复计数
                        if (event.name == "lose" && event.parent?.name == "loseAsync") return false;
                        return get.info("xinxlingyun_effect").countStack(event, player) > 0;
                    },
                    async content(event, trigger, player) {
                        const num = get.info("xinxlingyun_effect").countStack(trigger, player);
                        if (num > 0) await player.draw(num);
                    },
                }
            }
        },
        //逐姜维
        xinxnewpixing: {
            audio: "ext:永夜之境/audio:5",
            trigger: {
                player: "drawBegin",
            },
            /* filter(event, player) {
                return event.num;
            }, */
            forced: true,
            locked: false,
            logAudio: (event, player, name) => {
                const fromQiongzhi = event.xinxqiongfa_draw === true;
                if (fromQiongzhi) {
                    return "ext:永夜之境/audio/xinxnewpixing" + (get.rand(4, 5)) + ".mp3";
                }
                return "ext:永夜之境/audio/xinxnewpixing" + (get.rand(1, 3)) + ".mp3";
            },
            async content(event, trigger, player) {
                let num = trigger.num * 2;
                //trigger.cancel();
                let cards = game.cardsGotoOrdering(get.cards(num)).cards;
                //仅当这次摸牌由〖穷伐〗造成时，AI才倾向整组同花色
                const fromQiongzhi = trigger.xinxqiongfa_draw === true;
                let bestSuit = null;
                if (fromQiongzhi) {
                    //取张数最多的一门花色（平局取总价值更高者），花色不同宁可少选
                    const suitCount = {}, suitValue = {};
                    for (const card of cards) {
                        const suit = get.suit(card);
                        suitCount[suit] = (suitCount[suit] || 0) + 1;
                        suitValue[suit] = (suitValue[suit] || 0) + get.value(card);
                    }
                    let bestScore = -1;
                    for (const suit in suitCount) {
                        const score = suitCount[suit] * 10 + suitValue[suit];
                        if (score > bestScore) {
                            bestScore = score;
                            bestSuit = suit;
                        }
                    }
                }
                let str = fromQiongzhi ? `若获得的花色相同，则弃置之并令受伤角色失去等量体力` : ``;
                const result = await player
                    .chooseButton([`###披星###<div class="text center">获得至多${trigger.num + 1}张牌${str}</div>`, cards], [1, trigger.num + 1])
                    .set("ai", function (button) {
                        if (!fromQiongzhi) {
                            return get.value(button.link);
                        }
                        return get.suit(button.link) === bestSuit ? get.value(button.link) : 0;
                    })
                    .forResult();
                if (result.bool) {
                    const all = result.links.every(card =>
                        get.type(card) === get.type(result.links[0])
                    );
                    await player.gain(result.links, "gain2");
                    if (all) {
                        player.addGaintag(result.links, "xinxnewpixing");
                    }
                    cards.removeArray(result.links);
                }
                await game.cardsGotoPile(cards.reverse(), "insert");
                trigger.changeToZero();
            },
            group: ["xinxnewpixing_effect"],
            subSkill: {
                effect: {
                    inherit: "nocount",
                    mod: {
                        cardUsable(card) {
                            if (get.number(card) === "unsure" || card.cards?.some((card2) => card2.hasGaintag("xinxnewpixing"))) {
                                return Infinity;
                            }
                        },
                    },
                    trigger: {
                        player: "useCard",
                    },
                    popup: false,
                    firstDo: true,
                    forced: true,
                    charlotte: true,
                    filter(event, player) {
                        return player.hasHistory("lose", (evt) => {
                            return (evt.relatedEvent || evt.getParent()) === event && evt.hs.length && Object.values(evt.gaintag_map).flat().includes("xinxnewpixing");
                        });
                    },
                    async content(event, trigger, player) {
                        /* trigger.directHit.addArray(game.filterPlayer());
                        game.log(trigger.card, "不可被响应"); */
                        trigger.addCount = false;
                        const stat = player.getStat().card, name = trigger.card.name;
                        if (typeof stat[name] == "number") {
                            stat[name]--;
                        }
                        game.log(trigger.card, "不计入次数");
                    },
                }
            }
        },
        xinxnewpanzhi: {
            audio: "ext:永夜之境/audio:7",
            logAudio: () => "ext:永夜之境/audio/xinxnewpanzhi" + get.rand(1, 4) + ".mp3",
            trigger: {
                player: ["discardBefore"],
            },
            filter(event, player) {
                return event.cards.length && event.cards.someInD("he");
            },
            forced: true,
            locked: false,
            async content(event, trigger, player) {
                //discard事件的num恒为0（引擎创建时硬编码为0），应弃张数在cards上
                const num = trigger.cards.length;
                const cards = trigger.cards;
                trigger.cancel();
                //磐志接管后没有任何牌真正被弃置（改为置于牌堆底），故cards为空数组
                trigger.result = { bool: true, cards: [] };
                if (!game.hasPlayer(current => current !== player && current.countCards('he'))) {
                    return;
                }//lib.translate.xinxnewpanzhi_info
                const result = await player
                    .chooseTarget(`###磐志###选择一名其他角色等量张牌，将其与${get.translation(cards)}置于牌堆底。若这些牌颜色相同，你获得之`, true, (card, player, target) => {
                        return target !== player && target.countCards('he');
                    })
                    .set("ai", target => {
                        const player = get.player();
                        return get.effect(target, { name: "guohe_copy2" }, target, player);
                    })
                    .forResult();
                if (result.bool && result.targets?.length) {
                    const target = result.targets[0];
                    const numSelf = Math.min(num, player.countCards("he"));
                    const numTarget = Math.min(num, target.countCards("he"));
                    //你本次弃置的牌若颜色一致，则优先选择该颜色的目标牌；否则按默认价值逻辑
                    const color = cards.length && cards.every(card => get.color(card) === get.color(cards[0])) ? get.color(cards[0]) : null;
                    const result2 = await player.choosePlayerCard(target, true, "he", numTarget, `磐志：选择${get.translation(target)}${numTarget}张牌`)
                        .set("ai", button => {
                            const card = button.link;
                            if (color && get.color(card) !== color) {
                                //不同色给低分兜底：同色的不够numTarget张时仍能精确选满
                                return get.value(card) / 10;
                            }
                            return get.value(card);
                        })
                        .forResult();

                    if (result2?.bool && result2.links?.length) {
                        const allcards = [...cards, ...result2.links].unique();
                        //const allcards = [...new Set([...hs, ...result2.links])];
                        const all = allcards.every(card =>
                            get.color(card) === get.color(result2.links[0])
                        );
                        game.log(player, "将", allcards, "置于牌堆底");
                        await player.lose(cards, ui.cardPile);
                        await target.lose(result2.links, ui.cardPile);
                        player.$throw(allcards.length, null);

                        if (all) {
                            if (trigger.xinxqiongfa_draw === true) {

                            } else {
                                game.playAudio("../extension/永夜之境/audio/", 'xinxnewpanzhi' + get.rand(5, 7) + '.mp3');
                            }
                            await player.gain(allcards, 'gain2');
                        }
                    }
                }
            },
            group: ["xinxnewpanzhi_ai"],
            subskill: {
                //弃牌阶段的选牌AI：优先弃同一颜色的牌，使置入牌堆底的全套牌同色以触发获得效果
                ai: {
                    charlotte: true,
                    trigger: {
                        player: "chooseToDiscardBegin",
                    },
                    filter(event, player) {
                        //仅对弃牌阶段的弃置生效
                        return !!event.getParent("phaseDiscard", true) && player.countCards("h") > 0;
                    },
                    forced: true,
                    popup: false,
                    async content(event, trigger, player) {
                        const cards = player.getCards("h");
                        const count = { red: 0, black: 0 }, value = { red: 0, black: 0 };
                        for (const card of cards) {
                            const color = get.color(card);
                            if (color != "red" && color != "black") continue;
                            count[color]++;
                            value[color] += get.value(card);
                        }
                        //优先弃数量较多的一色（保证够弃）；数量相同取总价值较低的一色
                        const color = count.red === count.black ? (value.red <= value.black ? "red" : "black") : (count.red > count.black ? "red" : "black");
                        //同色牌高分优先弃（价值低者先弃）；异色牌低分兜底（同色不够时才补）
                        trigger.set("ai", card => (get.color(card) === color ? 100 : 10) - get.value(card));
                    },
                },
            },
        },
        xinxqiongfa: {
            audio: "ext:永夜之境/audio:5",
            logAudio: (links) => {
                if (!Array.isArray(links)) return false;
                return "ext:永夜之境/audio/xinxqiongfa" + (get.rand(1, 5)) + ".mp3";
            },
            trigger: {
                source: "damageBefore",
            },
            filter(event, player) {
                return event.num;
            },
            forced: true,
            locked: false,
            usable: 1,
            async content(event, trigger, player) {
                let num = trigger.num;
                const target = trigger.player;
                trigger.cancel();
                //记录摸牌前的获得历史长度：摸牌可能被〖披星〗等技能转化为其他获得方式，
                const mark = player.getAllHistory("gain").length;
                //打标记供〖披星〗识别
                await player.draw(num).set("xinxqiongfa_draw", true);
                const gains = player.getAllHistory("gain").slice(mark).filter(evt => evt.player == player);
                const cards = gains.reduce((list, evt) => list.addArray(evt.cards || []), []);
                if (!cards.length) return;
                const all = cards.every(card => get.suit(card) === get.suit(cards[0]));
                if (all) {
                    await player.discard(cards).set("xinxqiongfa_draw", true);
                    if (target && target.isIn()) {
                        game.playAudio("../extension/永夜之境/audio/", 'xinxqiongfa' + get.rand(1, 5) + '.mp3');
                        await target.loseHp(cards.length);
                    }
                }
            }

        },
        //邓艾
        xinxxiyan: {
            audio: "ext:永夜之境/audio:2",
            logAudio: () => "ext:永夜之境/audio/xinxxiyan1.mp3",
            enable: 'phaseUse',
            limited: true,
            skillAnimation: false,
            seatRelated: "changeSeat",
            prompt(event, player) {
                const num = get.info("xinxxiyan").getDiscardNum(player);
                let str = lib.translate.xinxxiyan_info.slice(lib.translate.xinxxiyan_info.indexOf("以移至")).slice(0, -1)
                return `弃置${get.cnNumber(num)}张牌${str}`;
            },
            filter(event, player) {
                /* if (player.countCards('h') < 2) {
                    return false;
                } */
                const num = get.info("xinxxiyan").getDiscardNum(player);
                //if (num <= 0) return false;
                return game.hasPlayer(current => current != player);//&& current.getSeatNum() > player.getSeatNum()
            },
            filterTarget: lib.filter.notMe,
            getDiscardNum(player) {
                return Math.max(0, player.countCards("h") - player.getHp());//Math.min(...game.filterPlayer().map(i => i.countCards("h")))
            },
            async content(event, trigger, player) {
                player.awakenSkill(event.name);
                const target = event.targets[0];
                /* const num = player.countCards("h");
                if (num > 1) {
                    await player.chooseToDiscard("h", num - 1, true);
                } else if (num < 1) {
                    await player.draw(1 - num);
                } */
                //const num = player.countCards("h") - 1;
                const num = get.info("xinxxiyan").getDiscardNum(player);
                if (player.hasDiscardableCards(target, "h") && num > 0) {
                    await player.chooseToDiscard({ forced: true, position: "h", selectCard: num });
                }
                //计算两个方向经过的角色（参考saodi.getTargets，此处两侧弧线均需完整遍历）
                const nextArc = [];
                let current = player.getNext();
                while (current != target) {
                    nextArc.push(current);
                    current = current.getNext();
                }
                const prevArc = [];
                current = player.getPrevious();
                while (current != target) {
                    prevArc.push(current);
                    current = current.getPrevious();
                }
                //顺时针（沿上家方向）：越过目标落位，经过 prevArc 与目标本身；逆时针（沿下家方向）：经过 nextArc
                const passedClockwise = prevArc.concat([target]);
                const passedCounter = nextArc;

                const { control } = await player
                    .chooseControl({
                        controls: ["顺时针", "逆时针"],
                        prompt: `选择移动至${get.translation(target)}上家的方向`,
                        prompt2: `顺时针：经过${get.translation(passedClockwise)}；逆时针：经过${get.translation(passedCounter)}`,
                        ai() {
                            const evt = get.event();
                            const evaluate = arc => arc.reduce((sum, current) => {
                                return sum + (current.countGainableCards(evt.player, "he") ? get.effect(current, { name: "shunshou_copy2" }, evt.player, evt.player) : 0);
                            }, 0);
                            const effClockwise = evaluate(evt.passedClockwise);
                            const effCounter = evaluate(evt.passedCounter);
                            return effClockwise >= effCounter ? "顺时针" : "逆时针";
                        },
                    })
                    .set("passedClockwise", passedClockwise)
                    .set("passedCounter", passedCounter)
                    .forResult();

                const passed = control == "顺时针" ? passedClockwise : passedCounter;

                //按所选方向逐位换位移至目标上家，然后显式重排座位号：
                //发动者获得目标原座位号，其后按行动顺序依次+1（超过总人数回到1），即目标座位号向后一位
                const targetSeat = target.getSeatNum();
                game.broadcastAll(
                    (player, target, clockwise, targetSeat) => {
                        const total = game.players.length + game.dead.length;
                        for (let i = 0; i <= total; i++) {
                            if (player.next == target) {
                                break;
                            }
                            game.swapSeat(player, clockwise ? player.previous : player.next, false, false);
                        }
                        game.log(player, "将座位移至", target, "的上家");
                        //swapSeat换位会沿途交换座位号，此处统一覆盖为期望编号
                        const start = game.players.indexOf(player);
                        if (start > -1) {
                            for (let i = 0; i < game.players.length; i++) {
                                const current = game.players[(start + i) % game.players.length];
                                const num = ((targetSeat - 1 + i) % total) + 1;
                                current.seatNum = num;
                                //十周年UI等界面用player.seat与node.seat显示座位号，需一并同步
                                if (typeof current.seat == "number") {
                                    current.seat = num;
                                }
                                if (current.node?.seat) {
                                    current.node.seat.innerHTML = get.cnNumber(num, true);
                                }
                            }
                        }
                        _status.seatNumSettled = true;
                    },
                    player,
                    target,
                    control == "顺时针",
                    targetSeat
                );
                game.playAudio("../extension/永夜之境/audio/xinxxiyan2.mp3");
                await game.doAsyncInOrder(
                    passed,
                    async current => {
                        return player.gainPlayerCard({ target: current, position: "he" });
                    },
                    () => 0
                );
                for (const current of passed) {
                    if (current.isIn()) {
                        current.addTempSkill("diaohulishan", 'roundEnd');
                    }
                }
            },
            ai: {
                order(item, player) {
                    const seat = player.getSeatNum();
                    //座次大于所有角色：移动后无更靠前的位置可去
                    const hasBehindPlayer = game.hasPlayer(current => current != player && current.getSeatNum() > seat);
                    //座次大于所有敌方角色：无法移动至敌方上家，无收益
                    const hasBehindEnemy = game.hasPlayer(current => current != player && current.getSeatNum() > seat && get.attitude(player, current) < 0);
                    if (!hasBehindPlayer || !hasBehindEnemy) {
                        return 0;
                    }
                    let num = player.countCards('h') - player.hp;
                    return 2 - num;
                },
                result: {
                    target(player, target) {
                        //优先移动至一号位或座位号最靠前角色的上家：座位号越小收益越高
                        const total = game.players.length + game.dead.length;
                        let value = (total + 1 - target.getSeatNum()) * 2;
                        /* const attitude = get.attitude(player, target);
                        value += attitude < 0 ? 2 : attitude > 0 ? -2 : 0; */
                        return -value;
                    },
                },
            },
        },
        xinxnewjingong: {
            init(player, skill) {
                player.addSkill(`${skill}_mark`);
            },
            onremove(player, skill) {
                player.removeSkill(`${skill}_mark`);
            },
            audio: "ext:永夜之境/audio:5",
            trigger: {
                player: "useCardToPlayered",
                target: "useCardToTargeted",
            },
            logAudio: (event, player) => {
                if (event?.name == "useCardToPlayered") {
                    return false;
                }
                return ["dcsbshijin1.mp3", "dcsbshijin2.mp3"];
            },
            filter(event, player, name) {
                if (name == 'useCardToPlayered') {
                    /* let evt = player.getLastUsed(1);
                    if (!evt?.targets?.length) {
                        return false;
                    }
                    for (let i = 0; i < event.targets.length; i++) {
                        if (evt.targets.includes(event.targets[i])) {
                            return event.isFirstTarget && event.targets.some(current => current.getSeatNum() > player.getSeatNum());
                        }
                    }
                    return false; */

                    //此处event是useCardToPlayered触发事件，并不在useCard历史中，须取其父级useCard事件
                    const useEvt = event.getParent("useCard");
                    const history1 = game.getAllGlobalHistory("useCard");
                    const index1 = history1.indexOf(useEvt);
                    if (index1 < 1) {
                        return false;
                    }
                    const evt = history1[index1 - 1];
                    if (get.cardNameLength(evt.card) === get.cardNameLength(event.card)) {
                        return false;
                    }
                    const history = player.getAllHistory("useCard");
                    const index = history.indexOf(event.getParent());
                    if (index > 0) {
                        return history[index - 1]?.targets?.includes(event.target) && event.targets.some(current => current.getSeatNum() > player.getSeatNum());
                    }
                    return false;
                } else {
                    if (event.player == player) {
                        return false;
                    }
                    const history = event.player.getAllHistory("useCard");
                    const index = history.indexOf(event.getParent());
                    if (index > 0) {
                        return history[index - 1]?.targets?.includes(player);//&& event.player.getSeatNum() < player.getSeatNum()//event.isFirstTarget && 
                    }
                    return false;
                }
            },
            forced: true,
            logTarget: "targets",
            async content(event, trigger, player) {
                if (event.triggername == 'useCardToPlayered') {
                    const result1 = trigger.targets.length > 1
                        ? await player
                            .chooseTarget({
                                prompt: get.prompt2("xinxnewjingong"),
                                forced: true,
                                filterTarget(_card, _player, target) {
                                    const event = get.event();
                                    return event.targets.includes(target) && target.getSeatNum() > player.getSeatNum();
                                },
                                ai(target) {
                                    const player = get.player();
                                    const trigger = get.event().getTrigger();
                                    const att = get.attitude(player, target);
                                    if (att >= 0) {
                                        return -1;
                                    }
                                    return -att;
                                },
                            })
                            .set("targets", trigger.targets)
                            .forResult() : { bool: true, targets: trigger.targets };
                    if (result1.bool && result1.targets?.length) {
                        //trigger.getParent().all_excluded = true;
                        const target = result1.targets[0];
                        player.line(target);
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
                            for (let skill of skills) {
                                if (skill == "bahu") skill = "jsrgbahu";
                                if (skill == "feiyang") skill = "jsrgfeiyang";
                                list.push([skill, `<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">【` + get.translation(skill) + "】</div><div>" + lib.translate[skill + "_info"] + "</div></div>"]);
                            }
                            const result =
                                skills.length > 1
                                    ? await target
                                        .chooseButton({
                                            createDialog: [`###矜功###交给${get.translation(player)}一个技能，或点“取消”将一个勾玉交给其`, [list, "textbutton"]],
                                            //forced: true,
                                            ai(button) {
                                                const info = get.info(button.link);
                                                if (info.ai?.neg || info.ai?.halfneg) {
                                                    return 2;
                                                }
                                                if (target.maxHp <= 2) {
                                                    return 1;
                                                }
                                                return 0;
                                            },
                                        })
                                        .forResult()
                                    : { bool: true, links: skills };
                            if (result?.bool && result.links?.length) {
                                const skill = result.links[0];
                                await target.removeSkills(skill);
                                await player.addSkills(skill);
                                game.playAudio("../extension/永夜之境/audio/", "xinxnewjingong" + get.rand(4, 5) + ".mp3");
                            } else {
                                await player.addxGouyu();
                                await target.loseMaxHp();
                                game.playAudio("../extension/永夜之境/audio/", "xinxnewjingong" + get.rand(1, 3) + ".mp3");
                            }
                        } else {
                            await player.addxGouyu();
                            await target.loseMaxHp();
                            game.playAudio("../extension/永夜之境/audio/", "xinxnewjingong" + get.rand(1, 3) + ".mp3");
                        }
                    }
                }
                else {
                    const { card, cards: cards2 } = trigger;
                    trigger.card.name = "sha";
                    trigger.player.addTempSkill('xinxnewjingong_effect');
                    trigger.player.markAuto('xinxnewjingong_effect', [card]);
                    for (const node of cards2) {
                        const clone = node.clone;
                        if (clone) {
                            ui.create.cardTempName(card, clone);
                        }
                    }
                }
            },
            /* mod: {
                aiOrder(player, card, num) {
                    if (typeof card == "object") {
                        let history = game.getAllGlobalHistory("useCard");
                        if (!history.length) {
                            return;
                        }
                        let evt = history[history.length - 1];
                        if (evt?.card && get.cardNameLength(evt.card) !== get.cardNameLength(card)) {
                            return num + 10;
                        }
                    }
                },
            }, */
            subSkill: {
                mark: {
                    charlotte: true,
                    silent: true,
                    init(player, skill) {
                        const history = game.getAllGlobalHistory("useCard");
                        const length = history.length;
                        if (!length) {
                            return;
                        }
                        const card = history[length - 1].card;
                        player.storage[skill] = card;
                        player.markSkill(skill);
                        game.broadcastAll(
                            (player, type) => {
                                if (player.marks.peculv_mark) {
                                    player.marks.peculv_mark.firstChild.innerHTML = get.translation(type).slice(0, 1);
                                }
                            },
                            player,
                        );
                    },
                    onremove(player, skill) {
                        delete player.storage[skill];
                    },
                    marktext: '矜',
                    intro: {
                        markcount(storage, player) {
                            return get.cardNameLength(storage);
                        },
                        content(storage, player) {
                            let str = "";
                            str += `<li>牌名字数：${get.cardNameLength(storage)}`;
                            /* const list = game.getAllGlobalHistory("useCard").filter(evt => evt.card === storage);
                            const last = list.length ? list[list.length - 1] : null; */
                            const history = player.getAllHistory("useCard")
                            const list = history.filter(evt => evt.card === storage);
                            const last = list.length ? list[list.length - 1] : history[history.length - 1];
                            str += `<br><li>你上次使用牌的目标：${last?.targets?.length ? get.translation(last.targets) : "无"}`;
                            return str;
                        },
                    },
                    trigger: {
                        global: "useCard1",
                    },
                    async content(event, trigger, player) {
                        lib.skill[event.name].init(player, event.name);
                    },
                    forced: true,
                    popup: false,
                },
                effect: {
                    charlotte: true,
                    onremove: true,
                    trigger: {
                        source: "damageBegin1",
                    },
                    filter(event, player) {
                        if (!event.card) {
                            return false;
                        }
                        return player.getStorage("xinxnewjingong_effect").includes(event.card);
                    },
                    forced: true,
                    popup: false,
                    async content(event, trigger, player) {
                        //trigger.num++;
                        await trigger.player.draw(2);
                    },
                }
            }
        },
        //诸葛瞻
        xinxhuangzhan: {
            forbid: 'identity',
            audio: "ext:永夜之境/audio:9",
            logAudio: () => "ext:永夜之境/audio/xinxhuangzhan" + get.rand(1, 3) + ".mp3",
            trigger: {
                global: "useCard",
            },
            filter(event, player) {
                if (!event.player.isFriendOf(player)) {
                    return false;
                }
                return event.player.getHistory("useCard").indexOf(event) === 0;
            },
            check(event, player) {
                if (get.name(event.card) == 'shan' || get.name(event.card) == 'wuxie') {
                    return false;
                }
                return !get.is.damageCard(event.card) || event.targets?.length > 2;
            },
            logTarget: "player",
            prompt2(event, player) {
                const num = event.targets?.length || 0;
                return `令${get.translation(event.card)}无效并摸${get.cnNumber(num)}张牌`;
            },
            async content(event, trigger, player) {
                const target = trigger.player;
                const num = trigger.targets.length;
                trigger.targets.length = 0;
                trigger.all_excluded = true;
                await player.draw(num);
                player.when({ global: "phaseEnd" })
                    //.filter((evt) => evt == trigger)
                    .step(async (event, trigger, player) => {
                        if (!target.getHistory("sourceDamage").length) {
                            game.playAudio("../extension/永夜之境/audio/", "xinxhuangzhan" + get.rand(6, 7) + '.mp3');
                            await player.loseHp();
                            await target.loseHp();
                        } else {
                            game.playAudio("../extension/永夜之境/audio/", "xinxhuangzhan" + get.rand(8, 9) + '.mp3');
                            target.insertPhase('xinxhuangzhan');
                        }
                    });
            },
            locked: false,
            mod: {
                aiOrder(player, card, num) {
                    if (get.is.damageCard(card)) {
                        return num - 1;
                    }
                    if (lib.skill.xunshi.isXunshi(card)) {
                        return num + 5;
                    }
                },
            },
            group: ["xinxhuangzhan_audio"],
            subSkill: {
                audio: {
                    trigger: {
                        source: "damageSource",
                    },
                    filter(event, player) {
                        return player.getHistory("sourceDamage").indexOf(event) == 0;
                    },
                    forced: true,
                    silent: true,
                    charlotte: true,
                    async content(event, trigger, player) {
                        game.playAudio("../extension/永夜之境/audio/", "xinxhuangzhan" + get.rand(4, 5) + '.mp3');
                    }
                }
            }
        },
        xinxfuwang: {
            audio: "ext:永夜之境/audio:2",
            mark: true,
            zhuanhuanji: true,
            locked: false,
            marktext: "☯",
            intro: {
                content(storage, player, skill) {
                    return `转换技，你的体力值变为1或更低时，你可以${storage ? "将所有牌当作【决斗】使用，若造成伤害，你摸牌至体力上限" : "令一名角色将所有牌当作【杀】对你使用，若未造成伤害，你回复体力至2点"}`;
                },
            },
            trigger: {
                player: "changeHpAfter",
            },
            logAudio: (event, player, name) => {
                const bool = player.getStorage('xinxfuwang', false);
                if (bool) {
                    return "ext:永夜之境/audio/xinxfuwang1.mp3";
                }
                return "ext:永夜之境/audio/xinxfuwang2.mp3";
            },
            filter(event, player) {
                if (event.changedHp == 0) return false;
                if (player.hp > 1) {
                    return false;
                }
                const bool = player.getStorage(event.skill, false);
                if (bool) {
                    if (!player.countCards("he")) return false;
                    return game.hasPlayer(target => player.canUse({ name: "juedou", isCard: true }, target));
                }
                return game.hasPlayer(target => target.countCards("he") && target.canUse({ name: "sha", isCard: true }, player, false));
            },
            async cost(event, trigger, player) {
                const bool = player.getStorage(event.skill, false);
                if (bool) {
                    event.result = await player
                        .chooseTarget(get.prompt(event.skill), `<div class="text center">将所有手牌当【决斗】对一名角色使用</div>`, (card, player, target) => {
                            return player.canUse({ name: "juedou", isCard: true }, target);
                        })
                        .set("ai", target => {
                            const player = get.player();
                            return -get.attitude(player, target) - target.countCards('he');
                        })
                        .forResult();
                } else {
                    event.result = await player
                        .chooseTarget(get.prompt(event.skill), `<div class="text center">令一名角色将所有牌当作【杀】对${get.translation(player)}使用</div>`, (card, player, target) => {
                            return target.countCards("he") && target.canUse({ name: "sha", isCard: true }, player, false);
                        })
                        .set("ai", target => {
                            const player = get.player();
                            return -get.attitude(player, target) * target.countCards("h");
                        })
                        .forResult();
                }
            },
            async content(event, trigger, player) {
                const bool = player.getStorage(event.name, false);
                const target = event.targets[0];
                player.changeZhuanhuanji(event.name);
                if (bool) {
                    const hs = player.getCards("he");
                    const vcard = get.autoViewAs({ name: "juedou", isCard: true, xinxfuwang: true }, hs);
                    const useEvt = player.useCard(vcard, target, hs);
                    await useEvt;
                    if (target.getHistory("damage", evt => evt.getParent("useCard") == useEvt).length) {
                        await player.drawTo(player.maxHp);
                    }
                } else {
                    let damaged = false;
                    const hs = target.getCards("he");
                    if (hs.length) {
                        const vcard = get.autoViewAs({ name: "sha", isCard: true, xinxfuwang: true }, hs);
                        const useEvt = target.useCard(vcard, player, hs);
                        await useEvt;
                        damaged = player.getHistory("damage", evt => evt.getParent("useCard") == useEvt).length > 0;
                    }
                    if (!damaged) {
                        await player.recoverTo(2);
                    }
                }
            }
        },
        //沙摩柯
        xinxjili: {
            audio: "ext:永夜之境/audio:6",
            logAudio: (links) => {
                if (!Array.isArray(links)) return false;
                const item = links[0] || 0;
                if (item == "damage") {
                    return "ext:永夜之境/audio/xinxjili" + (get.rand(1, 2)) + ".mp3";
                }
                if (item == "draw") {
                    return "ext:永夜之境/audio/xinxjili" + (get.rand(5, 6)) + ".mp3";
                }
                if (item == "add") {
                    return "ext:永夜之境/audio/xinxjili" + (get.rand(3, 4)) + ".mp3";
                }
                return false;
            },
            locked: false,
            trigger: {
                player: ["useCard", 'respond']
            },
            filter(event, player) {
                const num = player.getAttackRange();
                if (num < 0) {
                    return false;
                }
                if (!player.getStorage("xinxjili_used").includes('damage') && (!['basic', 'trick'].includes(get.type(event.card)) || !event.targets?.length)) {
                    return player.getStorage("xinxjili_used").length < 2;
                }
                return player.getStorage("xinxjili_used").length < 3;
            },
            async cost(event, trigger, player) {
                const num = player.getAttackRange();
                const result = await player
                    .chooseButton([
                        get.prompt(event.skill, trigger.player),
                        [
                            [
                                ["draw", `摸${get.cnNumber(num)}张牌`],
                                ["damage", `令${get.translation(trigger.card)}结算${num}次`],
                                ["add", `本轮攻击范围+1`],
                            ],
                            "textbutton",
                        ],
                    ])
                    .set("filterButton", button => {
                        const player = get.player();
                        if (button.link == "damage" && (!['basic', 'trick'].includes(get.type(trigger.card)) || !trigger.targets?.length)) {
                            return false;
                        }
                        return !player.getStorage("xinxjili_used").includes(button.link);
                    })
                    .set("ai", button => {
                        const { player, numx } = get.event();
                        const evt = get.event().getTrigger();
                        switch (button.link) {
                            case "draw":
                                return numx;
                            case "damage":
                                if (!get.is.damageCard(trigger.card)) {
                                    return 0;
                                }
                                if (evt.targets?.some(target => get.effect(target, evt.card, player, player) > 0)) {
                                    return numx - 0.2;
                                }
                                return 0;
                            case "add":
                                return numx + 0.1;
                        }
                    })
                    .set("numx", num)
                    .forResult();
                event.result = {
                    bool: result.bool,
                    cost_data: result.links,
                };
            },
            async content(event, trigger, player) {
                const num = player.getAttackRange();
                const result = event.cost_data[0];
                player.addTempSkill("xinxjili_used");
                player.markAuto("xinxjili_used", result);
                game.trySkillAudio('xinxjili', player, true, null, null, [[result]]);
                if (result == "draw") {
                    await player.draw(num);
                }
                if (result == "damage") {
                    game.log(trigger.card, "结算", `#g${get.cnNumber(num)}`, "次");
                    trigger.effectCount += num - 1;
                }
                if (result == "add") {
                    player.addTempSkill(`${event.name}_add`, 'roundEnd');
                    player.addMark(`${event.name}_add`, 1, false);
                }
            },
            subSkill: {
                used: {
                    charlotte: true,
                    onremove: true,
                },
                add: {
                    charlotte: true,
                    onremove: true,
                    mod: {
                        attackRange(player, num) {
                            return num + player.countMark("xinxjili_add");
                        },
                    },
                    markimage: "image/card/attackRange.png",
                    intro: {
                        content(num, player) {
                            let str = "<li>攻击范围+";
                            str += num;
                            str += "<br><li>当前攻击范围：";
                            str += player.getAttackRange(false);
                            return str;
                        },
                    },
                }
            },
        },
        //逐吕布
        xinxnewshiji: {
            forbid: 'identity',
            audio: "xinxxuanxiao",
            trigger: {
                source: "damageBegin2",
            },
            filter(event, player) {
                if (!event.player.getFriends(true).includes(player)) {
                    return false;
                }
                return true;
            },
            logTarget: "player",
            prompt2(event, player) {
                return lib.translate.xinxnewshiji_info.slice(lib.translate.xinxnewshiji_info.indexOf("你可以")).slice(0, -1);
            },
            check(event, player) {
                return event.player !== player;
            },
            async content(event, trigger, player) {
                trigger.cancel();
                const target = trigger.player;
                const num = target.getHp();
                const cards = target.getCards('he');
                target.die().source = player;
                const skills = target.getStockSkills().filter(skill => {
                    const info = get.info(skill);
                    return info && !info.hiddenSkill && !info.zhuSkill && !info.charlotte;
                });
                if (skills.length) {
                    await player.addSkills(skills);
                }
                await player.gain(cards, 'gain2');
                await player.gainMaxHp(num);
                await player.recover(num);
                await player.draw(num);
            },
            ai: {
                effect: {
                    player(card, player, target) {
                        if (!target || target === player || !target.isFriendOf(player)) {
                            return;
                        }
                        if (!get.is.damageCard(card)) {
                            return;
                        }
                        // 目标倍率0抹掉伤害友方的负分；自身加值随目标体力/手牌数浮动
                        return [1, 1 + target.getHp() + Math.floor(target.countCards("he") / 2), 0, 1];
                    },
                },
            },
        },
        xinxnewwushuang: {
            audio: ["xinxshiji", "xinxwushuang"],
            trigger: {
                player: "phaseZhunbeiBegin",
            },
            firstDo: true,
            forced: true,
            async content(event, trigger, player) {
                const card = get.cardPile(card => card.name === 'sha');
                if (card) {
                    await player.gain(card, 'gain2').set('gaintag', ['eternal_xinxnewwushuang']);;
                }
            },
            group: ["xinxnewwushuang_effect"],
            subSkill: {
                effect: {
                    mod: {
                        cardUsable(card) {
                            if (get.number(card) === "unsure" || card.cards?.some(card => card.hasGaintag("eternal_xinxnewwushuang"))) {
                                return Infinity;
                            }
                        },
                        aiOrder(player, card, num) {
                            if (card?.hasGaintag?.("eternal_xinxnewwushuang")) {
                                return num + 1;
                            }
                        },
                    },
                    trigger: {
                        player: "useCard",
                    },
                    filter(event, player) {
                        return (
                            event.addCount !== false &&
                            player.hasHistory("lose", evt => {
                                return (
                                    (evt.relatedEvent || evt.getParent()) == event &&
                                    evt.hs.length &&
                                    Object.values(evt.gaintag_map).flat().includes("eternal_xinxnewwushuang")
                                );
                            })
                        );
                    },
                    charlotte: true,
                    firstDo: true,
                    forced: true,
                    async content(event, trigger, player) {
                        if (trigger.addCount !== false) {
                            trigger.addCount = false;
                            const stat = player.getStat().card,
                                name = trigger.card.name;
                            if (typeof stat[name] === "number") {
                                stat[name]--;
                            }
                        }
                        trigger.directHit.addArray(game.filterPlayer());
                        game.log(trigger.card, "无法被响应");
                    }
                }

            }
        },
        //影张辽
        xinxyufu: {
            audio: "ext:永夜之境/audio:5",
            comboSkill: true,
            mod: {
                aiOrder(player, card, num) {
                    if (typeof card == "object") {
                        const evt = lib.skill.dcjianying.getLastUsed(player);
                        if (evt?.card && get.color(evt.card) == "black" && !evt.xinxyufu && ['basic', 'trick'].includes(get.type(card))) {
                            return num + 10;
                        }
                        if (evt && get.color(evt.card) == "black" && get.info(card).filterTarget) {
                            return num + 10;
                        }
                    }
                },
            },
            trigger: {
                player: "useCard",
            },
            filter(event, player) {
                if (!['basic', 'trick'].includes(get.type(event.card))) {
                    return false;
                }
                if (!player.countCards("he") && !game.hasPlayer(current => current.countCards("he") && event?.targets.includes(current))) {
                    return false;
                }
                const evt = lib.skill.dcjianying.getLastUsed(player, event);
                if (!evt || !evt.card || evt.xinxyufu) {
                    return false;
                }
                return get.color(evt.card) == "black" && event.targets?.length;
            },
            locked: false,
            async cost(event, trigger, player) {
                event.result = await player
                    .chooseTarget(get.prompt2(event.skill), (card, player, target) => {
                        return trigger.targets.includes(target);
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
                trigger.set(event.name, true);
                //let num = player.getAllHistory("useSkill", evt => evt.skill == event.name).length;
                let num = player.getHistory("useSkill", evt => evt.skill == event.name).length;
                const target = event.targets[0];
                /* const dialog = ui.create.dialog('hidden', `###${get.prompt(event.name)}###<div class="text center">选择你与${get.translation(target)}至多共${num}张牌</div>`);
                dialog.add(`<div class="text center">${get.translation(player)}的牌</div>`);
                dialog.add(player.getCards("he"));
                if (player !== target) {
                    dialog.add(`<div class="text center">${get.translation(target)}的牌</div>`);
                    const targetCards = target.getCards("he");
                if (target === player || player.hasSkillTag("viewHandcard", null, target, true)) {
                    dialog.add(targetCards);
                } else {
                    const shown = targetCards.filter(c => get.is.shownCard(c) || get.position(c) === 'e');
                    const hidden = targetCards.filter(c => !get.is.shownCard(c) && get.position(c) === 'h');
                    if (shown.length) {
                        dialog.add(shown);
                    }
                    if (hidden.length) {
                        dialog.add([hidden.slice().randomSort(), 'blank']);
                    }
                }
                } */
                const targets = [player, target].unique();
                const dialog =
                    ui.create.dialog(
                        `###${get.prompt(event.name)}###<div class="text center">选择你与${get.translation(target)}至多共${num}张牌，替换为【影】</div>`,
                        ...targets
                            .map(target => {
                                let list = [],
                                    cards = target.getCards("h"),
                                    ecards = target.getCards("e");
                                if (target.getCards("h").length) {
                                    list.push('<div class="text center">' + get.translation(target) + "的手牌</div>");
                                }
                                if (target === player || player.hasSkillTag("viewHandcard", null, target, true)) list.push(cards);
                                else list.push([cards.slice().randomSort(), "blank"]);
                                if (target.getCards("e").length) {
                                    list.push('<div class="text center">' + get.translation(target) + "的牌</div>");
                                    list.push(ecards);
                                }
                                return list;
                            })
                            .flat(),
                        "hidden"
                    );

                const result2 = await player.chooseButton(dialog, [1, num])
                    .set('ai', button => {
                        const card = button.link;
                        const num = ui.selected.buttons.length;
                        const owner = get.owner(card) || target;
                        const val = get.value(card);
                        if (owner === target) {
                            let count = 0;
                            count += val;
                            if (get.position(card) == 'e') {
                                count += 2;
                            }
                            return count;
                        } else {
                            if (get.color(card) !== "black") {
                                return 15 + val;
                            }
                            return 12 - val;
                        }
                    }).forResult();
                if (result2?.bool && result2.links?.length) {
                    const pCards = [];
                    const tCards = [];
                    result2.links.forEach(card => {
                        if (get.owner(card) === target) tCards.push(card);
                        else pCards.push(card);
                    });
                    if (pCards.length) {
                        await player.loseToDiscardpile(pCards);
                        await player.gain(lib.card.ying.getYing(pCards.length), "gain2");
                    }
                    if (tCards.length) {
                        await target.loseToDiscardpile(tCards);
                        await target.gain(lib.card.ying.getYing(tCards.length), "gain2");
                    }
                }
            },
            init(player, skill) {
                player.addSkill(skill + "_mark");
                game.addGlobalSkill("xinxyufu_effect");
                game.broadcastAll(() => {
                    if (lib.card.ying.destroy) delete lib.card.ying.destroy;
                    lib.translate.ying_info = '';
                });
            },
            onremove(player, skill) {
                player.removeSkill(skill + "_mark");
            },
            subSkill: {
                mark: {
                    init(player, skill) {
                        const evt = lib.skill.dcjianying.getLastUsed(player);
                        if (evt?.card && get.color(evt.card) == "black" && !evt.xinxyufu) {
                            player.addTip(skill, "迂覆 可连击");
                        }
                    },
                    onremove(player, skill) {
                        player.removeTip(skill);
                    },
                    charlotte: true,
                    trigger: {
                        player: ["useCard1", "useCardAfter"],
                    },
                    forced: true,
                    popup: false,
                    firstDo: true,
                    async content(event, trigger, player) {
                        if (event.triggername == "useCard1") {
                            if (get.color(trigger.card) == "black") {
                                player.addTip(event.name, "迂覆 可连击");
                            } else {
                                player.removeTip(event.name);
                            }
                        } else if (trigger.xinxyufu) {
                            player.removeTip(event.name);
                        }
                    },
                },
                effect: {
                    mod: {
                        cardDiscardable(card, player) {
                            if (get.name(card, player) == "ying") {
                                return false;
                            }
                        },
                        canBeDiscarded(card, player) {
                            if (get.name(card, player) == "ying") {
                                return false;
                            }
                        },
                        aiOrder(player, card, num) {
                            if (player.hasSkill('xinxyufu') && get.name(card, player) == "ying") {
                                return 6;
                            }
                        },
                        aiUseful(player, card, num) {
                            if (player.hasSkill('xinxyufu') && get.name(card, player) == "ying") {
                                return 6;
                            }
                        },
                    },
                }
            },
        },
        xinxliangye: {
            derivation: 'xinxyinghuanren',
            audio: "ext:永夜之境/audio:6",
            logAudio: index => (typeof index === "number" ? `ext:永夜之境/audio/xinxliangye${index}.mp3` : 2),
            enable: ["chooseToUse"],
            hiddenCard(player, name) {
                if (!lib.inpile.includes(name)) {
                    return false;
                }
                if (player.getStorage("xinxliangye_used").includes(name)) {
                    return false;
                }
                const type = get.type(name);
                if (type === "basic") {
                    return player.countCards("hse", card => get.name(card) == 'ying') > 1;
                }
                if (type === "trick") {
                    return player.countCards("hse", card => get.name(card) == 'ying') > 0;
                }
                return false;
            },
            popup: false,
            filter(event, player) {
                if (!player.countCards("hse", card => get.name(card) == 'ying')) {
                    return false;
                }
                const hasone = player.countCards("hse", card => get.name(card) == 'ying') > 0;
                const hastwo = player.countCards("hse", card => get.name(card) == 'ying') > 1;
                /* return get.inpileVCardList(info => {
                    if (!["basic", "trick"].includes(info[0])) {
                        return false;
                    }
                    return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
                }).length; */
                /* return get.inpileVCardList(info => ['basic', 'trick'].includes(get.type(info[2]))).some(card => {
                    const type = get.type(card[2]);
                    if (type === "basic" && !hastwo) return false;
                    if (type === "trick" && !hasone) return false;
                    return event.filterCard({ name: card[2], nature: card[3], isCard: true }, player, event);
                }); */
                return get
                    .inpileVCardList(info => {
                        const name = info[2];
                        const type = get.type(name);
                        if (!["basic", "trick"].includes(get.type(name))) {
                            return false;
                        }
                        if (type === "basic" && !hastwo) return false;
                        if (type === "trick" && !hasone) return false;
                        return !player.getStorage("xinxliangye_used").includes(name);
                    })
                    .some(card => event.filterCard(({ name: card[2], nature: card[3], isCard: true }), player, event))
            },
            chooseButton: {
                dialog(event, player) {
                    /* const list = get.inpileVCardList(info => {
                        if (!["basic", "trick"].includes(info[0])) {
                            return false;
                        }
                        return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
                    }); */
                    const hasone = player.countCards("hse", card => get.name(card) == 'ying') > 0;
                    const hastwo = player.countCards("hse", card => get.name(card) == 'ying') > 1;
                    const list = get.inpileVCardList(info => {
                        if (player.getStorage("xinxliangye_used").includes(info[2])) {
                            return false;
                        }
                        const type = get.type(info[2]);
                        if (type === "basic" && hastwo) return true;
                        if (type === "trick" && hasone) return true;
                        return false;
                    }).filter(card => {
                        return event.filterCard({ name: card[2], nature: card[3], isCard: true }, player, event);
                    });
                    return ui.create.dialog("良夜", [list, "vcard"]);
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
                        filterCard(card) {
                            return get.itemtype(card) == "card" && get.name(card) == "ying";
                        },
                        popname: true,
                        ai1(card) {
                            return 1;
                        },
                        selectCard() {
                            const viewName = lib.skill.xinxliangye_backup.viewAs.name;
                            const type = get.type(viewName);
                            const player = get.player();
                            if (type === "basic") {
                                return [2, 2];
                            }
                            if (type === "trick") {
                                return [1, 1];
                            }
                            return -1;
                        },
                        position: "hse",
                        viewAs: { name: links[0][2], nature: links[0][3], isCard: true },
                        log: false,
                        async precontent(event, trigger, player) {
                            player.addTempSkill("xinxliangye_used");
                            player.markAuto("xinxliangye_used", [event.result.card.name]);
                            const type = get.type(event.result.card.name);

                            if (type === "basic") {
                                player.logSkill("xinxliangye", null, null, null, [get.rand(1, 3)]);
                            } else {
                                player.logSkill("xinxliangye", null, null, null, [get.rand(4, 6)]);
                                await player.removeSkills('xinxyinghuanren');
                                await player.addSkills('xinxyinghuanren');
                            }


                            player.when({ player: ["useCardAfter", "respondAfter"] })
                                .filter(evt => evt.getParent() == event.getParent())
                                .step(async (event, trigger, player) => {
                                    if (type === "basic") {
                                        player.addSkills('xinxyinghuanren');
                                        const next = game.createEvent("xinxyinghuanren" + event.name);
                                        next.player = player;
                                        next.setContent(lib.skill.xinxyinghuanren.content);
                                        await next;
                                    }
                                    /* else {
                                        await player.removeSkills('xinxyinghuanren');
                                        await player.addSkills('xinxyinghuanren');
                                    } */
                                });


                        },
                    };
                },
                prompt(links, player) {
                    const type = get.type(links[0][2]);
                    const actionStr = type === "basic" ? "两张" : "一张";
                    return `将${actionStr}【影】，当作` + (get.translation(links[0][3]) || "") + "【" + get.translation(links[0][2]) + "】" + "使用";
                },
            },
            ai: {
                combo: "xinxyuxi",
                fireAttack: true,
                respondSha: true,
                respondShan: true,
                skillTagFilter(player) {
                    if (!player.countCards("hse", card => get.name(card) == 'ying')) {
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
                backup: {
                },
                used: {
                    charlotte: true,
                    onremove: true,
                },
            },
        },
        xinxyinghuanren: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => "ext:永夜之境/audio/xinxyinghuanren" + (typeof index === "number" ? index : get.rand(3, 4)) + ".mp3",
            init(player, skill) {
                player.markAuto(skill, { name: 'sha' });
            },
            onremove(player, skill) {
                delete player.storage[skill];
            },
            trigger: {
                global: "roundStart",
            },
            forced: true,
            async content(event, trigger, player) {
                let cards = player.getStorage('xinxyinghuanren');
                if (cards.length > 1) {
                    let hcards = cards.map(item => game.createCard({
                        name: item.name,
                        nature: item.nature,
                        isCard: true
                    }));
                    while (hcards.some(card => player.hasUseTarget(card)) && hcards.length > 0) {
                        const result2 = await player.chooseButton([`焕刃：选择要视为使用的牌`, [hcards, 'vcard']])
                            .set('filterButton', button => {
                                return get.player().hasUseTarget(button.link);
                            })
                            .set("ai", button => {
                                return get.player().getUseValue(button.link);
                            }).forResult();
                        if (result2?.bool && result2.links?.length > 0) {
                            const card = result2.links[0];
                            hcards.remove(card);
                            const cardx = {
                                name: card.name,
                                nature: card.nature,
                                suit: card.suit,
                                isCard: true,
                            };
                            player.$gain2(card, false);
                            await game.delayx();
                            await player.chooseUseTarget(cardx, true, false, "nodistance");
                        } else {
                            break;
                        }
                    }
                } else {
                    player.chooseUseTarget({ name: "sha" }, `###${get.prompt("jinhuanren")}###视为使用一张无距离限制的【杀】`, false, "nodistance");
                }
            },
            markimage: 'extension/永夜之境/image/mark/jinhuanren.png',
            intro: {
                markcount(storage, player) {
                    return (storage || []).length;
                },
                mark(dialog, storage, player) {
                    dialog.css({ width: "50%" });
                    if (get.is.phoneLayout()) {
                        dialog.classList.add("fullheight");
                    }
                    dialog.addText('<div class="text center" style="font-size:18px; font-weight:bold; padding:5px; margin-top:15px; border-bottom:1px solid rgba(128,128,128,0.3)">🎴金焕刃</div>');
                    /* const allCards = lib.inpile.filter(name => {
                        return name;
                    }); */
                    let allCards = [];
                    for (let name of lib.inpile) {
                        /* let type = get.type(name);
                        if ((type === 'basic' || type === 'trick')) { */
                        allCards.push({ name: name });
                        if (name === 'sha' && lib.inpile_nature) {
                            for (let nat of lib.inpile_nature) {
                                allCards.push({ name: name, nature: nat, isCard: true });
                            }
                        }
                        //}
                    }
                    //const recordedNames = (storage || []).map(item => item.name);
                    const recorded = storage || [];
                    if (allCards.length) {
                        dialog.addSmall([allCards, 'vcard']);
                        dialog.buttons.forEach(btn => {
                            let cardName = '';
                            let cardNature = undefined;
                            /* if (typeof btn.link === 'string') {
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
                            } */
                            if (typeof btn.link === 'string') {
                                cardName = btn.link;
                            } else if (btn.link && btn.link.name) {
                                cardName = btn.link.name;
                                cardNature = btn.link.nature;
                            } else if (Array.isArray(btn.link)) {
                                cardName = btn.link[2];
                                cardNature = btn.link[3]; //数组牌格式: [花色, 点数, 牌名, 属性]
                            }
                            const isMatched = recorded.some(item => {
                                return item.name === cardName && item.nature === cardNature;
                            });
                            if (isMatched) {
                                btn.style.opacity = '1';
                                btn.style.filter = 'none';
                                btn.style.boxShadow = '0 0 8px rgba(255, 215, 0, 0.8)';
                            } else {
                                btn.style.opacity = '0.5';
                                btn.style.boxShadow = 'none';
                            }
                        });
                    }
                    else {
                        dialog.addText('<div class="text center" style="opacity:0.6">暂无卡牌</div>');
                    }
                },
            },
            group: ["xinxyinghuanren_add"],
            subSkill: {
                add: {
                    trigger: {
                        source: "damageSource",
                    },
                    filter(event, player) {
                        return event.player.countCards("he") || player.countCards('he');
                    },
                    forced: true,
                    popup: false,
                    async content(event, trigger, player) {
                        const target = trigger.player;
                        const targets = [player, target].unique();
                        const dialog =
                            ui.create.dialog(
                                `###${get.prompt(event.name)}###<div class="text center">选择你与${get.translation(target)}的一张牌，将之加入${get.poptip('xinxyinghuanren')}</div>`,
                                ...targets
                                    .map(target => {
                                        let list = [],
                                            cards = target.getCards("h"),
                                            ecards = target.getCards("e");
                                        if (target.getCards("h").length) {
                                            list.push('<div class="text center">' + get.translation(target) + "的手牌</div>");
                                        }
                                        if (target === player || player.hasSkillTag("viewHandcard", null, target, true)) list.push(cards);
                                        else list.push([cards.slice().randomSort(), "blank"]);
                                        if (target.getCards("e").length) {
                                            list.push('<div class="text center">' + get.translation(target) + "的牌</div>");
                                            list.push(ecards);
                                        }
                                        return list;
                                    })
                                    .flat(),
                                "hidden"
                            );

                        const result2 = await player.chooseButton(dialog, 1, true)
                            .set('ai', button => {
                                const card = button.link;
                                const num = ui.selected.buttons.length;
                                const owner = get.owner(card) || target;
                                const val = get.value(card);
                                const use = player.getUseValue(card);
                                if (owner === target) {
                                    let count = 0;
                                    count += val;
                                    if (get.position(card) == 'h') {
                                        count += 5;
                                    }
                                    if (get.name(card) == 'ying') {
                                        count += 15;
                                    }
                                    return count;
                                } else {
                                    if (card.name == 'sha') {
                                        return 7;
                                    }
                                    if (get.name(card) == 'ying') {
                                        return -1;
                                    }
                                    return use;
                                }
                            }).forResult();
                        if (result2?.bool && result2.links?.length) {
                            const card = result2.links[0];
                            player.logSkill("xinxyinghuanren", [target], null, null, [get.rand(1, 2)]);
                            if (get.info(card).filterTarget) {
                                const vcard = {
                                    name: card.name,
                                    nature: card.nature,
                                    isCard: true,
                                };
                                await player.markAuto("xinxyinghuanren", vcard);
                            } else {
                                //await player.loseHp();
                                await player.gain(card, "gain2");
                                await player.tempBanSkill("xinxyinghuanren")
                            }
                        }
                    }
                }
            }

        },
        //韩馥
        xinxcongfeng: {
            audio: "ext:永夜之境/audio:3",
            trigger: {
                player: ["useCard", 'phaseUseBegin',],
            },
            filter(event, player) {
                if (event.name == "useCard") {
                    return player.isPhaseUsing();
                }
                return !player.hasCard(card => {
                    return player.hasUseTarget(card, false);
                });
            },
            lastDo: true,
            forced: true,
            async content(event, trigger, player) {
                const history = player.getHistory("useCard", evt => evt.getParent("phaseUse", true));
                const num = history.length;
                const num1 = Math.max(5, num);
                if (trigger.name == "phaseUse") {
                    player.addTempSkill("xinxcongfeng_use", 'phaseChange');
                } else {
                    await player.draw(2);
                }
                if (!player.hasCard(card => {
                    return player.hasUseTarget(card, true, true);
                })) {
                    for (const phase of lib.phaseName) {
                        const evt = event.getParent(phase);
                        if (evt?.name === phase && !evt.finished) {
                            //不触发cancelled时机
                            evt.cancel(true, null, true);
                            break;
                        }
                    }
                    const evt = event.getParent("phase", true);
                    if (evt) {
                        game.log(player, "结束了回合");
                        evt.num = evt.phaseList.length;
                        evt.goto(11);
                    }
                }
            },
            mod: {
                cardEnabled(card, player) {
                    let stroage = player.getStorage("xinxcongfeng");
                    let stroage1 = player.getStorage("xinxchouhuang");
                    if (player.isPhaseUsing()) {
                        if (!stroage.includes(card.name) && !stroage1.includes(card.name)) {
                            return false;
                        }
                    }
                },
                cardSavable(card, player) {
                    let stroage = player.getStorage("xinxcongfeng");
                    let stroage1 = player.getStorage("xinxchouhuang");
                    if (player.isPhaseUsing()) {
                        if (!stroage.includes(card.name) && !stroage1.includes(card.name)) {
                            return false;
                        }
                    }
                },
            },
            group: ['xinxcongfeng_record', 'xinxcongfeng_use'],
            subSkill: {
                use: {
                    charlotte: true,
                    mod: {
                        cardUsable: () => Infinity,
                        targetInRange() {
                            return true;
                        },
                    },
                },
                record: {
                    trigger: {
                        global: "useCard",
                    },
                    filter(event, player) {
                        if (player.getStorage("xinxcongfeng").includes(event.card.name)) {
                            return false;
                        }
                        return event.player == player.getPrevious();// || event.player == player.getNext()
                    },
                    silent: true,
                    async content(event, trigger, player) {
                        player.markAuto("xinxcongfeng", [trigger.card.name]);
                        player.when({ global: "roundStart" })
                            //player.when("phaseAfter")
                            .step(async (event, trigger, player) => {
                                player.removeStorage("xinxcongfeng");
                            });
                    },
                }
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
                    dialog.addText('<div class="text center" style="font-size:18px; font-weight:bold; padding:5px; margin-top:15px; border-bottom:1px solid rgba(128,128,128,0.3)">🎴可用牌名</div>');
                    const allCards = lib.inpile.filter(name => {
                        return name;
                    });
                    const recorded = storage || [];
                    const recorded2 = player.getStorage("xinxchouhuang") || [];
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
                            if (recorded.includes(cardName) || recorded2.includes(cardName)) {
                                btn.style.opacity = '1';
                                btn.style.filter = 'none';
                                btn.style.boxShadow = '0 0 8px rgba(255, 215, 0, 0.8)';
                            } else {
                                btn.style.opacity = '0.5';
                                //btn.style.filter = 'grayscale(100%) brightness(0.6)'; //全黑白滤镜
                                btn.style.boxShadow = 'none';
                            }
                        });
                    }
                    else {
                        dialog.addText('<div class="text center" style="opacity:0.6">暂无卡牌</div>');
                    }
                },
            },
        },
        xinxchouhuang: {
            audio: "ext:永夜之境/audio:3",
            trigger: {
                target: "useCardToTargeted",
            },
            round: 1,
            filter(event, player) {
                if (player.hasSkill("xinxchouhuang_used") || player == event.player) return false;
                return player.countCards('h');
            },
            async cost(event, trigger, player) {
                let num = Math.ceil(player.countCards('h') / 2);

                const aiButton = ui.create.control("AI代选", function () {
                    // 当玩家点击按钮时，游戏正暂停在 chooseCardTarget 事件里
                    let evt = _status.event;
                    // 如果玩家反复点击，先清空之前的选择，避免数据叠加
                    while (ui.selected.targets.length) {
                        ui.selected.targets[0].classList.remove('target');
                        ui.selected.targets.shift();
                    }
                    while (ui.selected.cards.length) {
                        ui.selected.cards[0].classList.remove('selected');
                        ui.selected.cards[0].updateTransform(false);
                        ui.selected.cards.shift();
                    }
                    // AI选牌选人
                    if (evt.ai1) ai.basic.chooseCard(evt.ai1);
                    if (evt.ai2) ai.basic.chooseTarget(evt.ai2);
                    // 强制刷新卡牌 UI（卡牌浮起特效）
                    if (ui.selected.cards) {
                        ui.selected.cards.forEach(c => c.updateTransform(true));
                    }
                    // 刷新人物 UI
                    if (ui.selected.targets) {
                        ui.selected.targets.forEach(t => t.classList.add('target'));
                    }
                });


                event.result =
                    await player
                        .chooseCardTarget({
                            prompt: get.prompt(event.skill),
                            prompt2: `<div class="text center">将半数向上的手牌交给一名其他角色，令${get.translation(trigger.card)}对你无效</div>`,
                            filterCard: true,
                            filterTarget: lib.filter.notMe,
                            selectTarget: 1,
                            selectCard: num,
                            position: 'h',
                            ai1(card) {
                                let stroage = player.getStorage("xinxcongfeng");
                                let stroage1 = player.getStorage("xinxchouhuang");
                                let combined = [...stroage, ...stroage1];
                                /* let isRecorded = stroage1.includes(card.name);
                                if (isRecorded) {
                                    return 0;
                                } else{
                                    if (card.name == 'sha') {
                                        return 15;
                                    }
                                }
                                if (ui.selected && ui.selected.cards && ui.selected.cards.length > 0) {
                                    const selectedNames = ui.selected.cards.map(c => c.name);
                                    if (selectedNames.includes(card.name)) {
                                        return 0.1; 
                                    }
                                }
                                return 3 - get.value(card); */
                                let score = 0;
                                if (stroage1.includes(card.name)) {
                                } else if (card.name == 'sha') {
                                    score = 15;
                                } else {
                                    score = 10 - get.value(card);
                                }
                                if (ui.selected && ui.selected.cards && ui.selected.cards.length > 0) {
                                    const selectedNames = ui.selected.cards.map(c => c.name);
                                    if (selectedNames.includes(card.name)) {
                                        score = 0.1;
                                    }
                                }
                                return Math.max(0.01, score);
                            },
                            ai2(target) {
                                const player = get.player();
                                let eff = get.effect(player, event.card, event.player, player);
                                if (eff > 0) {
                                    return 0;
                                }
                                let att = get.attitude(player, target);
                                if (target.hasSkillTag("nogain")) {
                                    att /= 9;
                                }
                                return att;
                            },
                        })
                        .forResult();

                if (aiButton) {
                    aiButton.close();
                }
            },
            async content(event, trigger, player) {
                const target = event.targets[0];
                const cards = event.cards;
                player.markAuto("xinxchouhuang", cards.map(c => c.name));
                await player.give(cards, target);
                trigger.getParent().excluded.add(player);
                game.log(trigger.card, "对", player, "无效");
            },
            subSkill: {
                used: {
                    charlotte: true,
                }
            },
            ai: {
                nokeep: true,
            },
        },
        //刘备
        xinxlianlin: {
            audio: "ext:永夜之境/audio:5",
            logAudio: index => (typeof index === "number" ? `ext:永夜之境/audio/xinxlianlin${index}.mp3` : "ext:永夜之境/audio/xinxlianlin" + get.rand(1, 2) + ".mp3"),
            trigger: {
                player: ["damageEnd", "phaseZhunbeiBegin"],
            },
            filter(event, player) {
                return game.hasPlayer((current) => current.countCards("he"));
            },
            getCards() {
                let cards = [];
                game.countPlayer(current => {
                    cards.push(...current.getCards('he'));
                });
                return cards;
            },
            updateMarks(player) {
                if (player !== game.me) return;
                const cards = player.getCards("h");
                for (let c of cards) {
                    if (!c.node.fyrh_mark) {
                        c.node.fyrh_mark = ui.create.div('.fyrh-mark', c);
                        c.node.fyrh_mark.style.cssText = 'position:absolute; top:75%; left:50%; transform:translate(-50%, -50%); width:90%; background:rgba(0,0,0,0.7); color:white; font-size:14px; text-align:center; z-index:3; pointer-events:none; padding: 2px 0; font-family: "kaiti"; text-shadow: 1px 1px 2px black; line-height:1.2; border-radius:4px; box-shadow: 0 0 4px black;';
                    }
                    c.node.fyrh_mark.style.display = 'block';
                    let { age } = get.info("_yyzjbaoliu").getCardAge(player, c);
                    c.node.fyrh_mark.innerHTML = `<span style="color:#FFD700;font-weight:bold;">保留中</span><br>已留${age}回合`;
                }
            },
            usable: 1,
            async cost(event, trigger, player) {
                let allPlayers = game.filterPlayer().sortBySeat(player);
                /* allPlayers.sort((a, b) => {
                    if (a === player) return -1;
                    if (b === player) return 1;
                    return a.seatNum - b.seatNum;
                }); */
                const dialog = ui.create.dialog('hidden', '###敛麟###<div class="text center">是否重铸一名角色一张牌，令你下次摸牌数增加其保留回合数（至多为5）</div>');
                let hasCard = false;
                for (let target of allPlayers) {
                    let cards = target.getCards("he");
                    if (!cards.length) continue;
                    hasCard = true;
                    let shown = [];
                    let hidden = [];
                    for (let card of cards) {
                        if (target === player || player.hasSkillTag("viewHandcard", null, target, true)) {
                            shown.add(card);
                        }
                        else if (target !== player && !get.is.shownCard(card) && get.position(card) === 'h') {
                            hidden.add(card);
                        } else {
                            shown.add(card);
                        }
                    }
                    // 添加玩家名字分隔横幅
                    let ownerName = (target === player) ? "你" : get.translation(target);
                    dialog.add(`<div class="text center" style="color:#FFD700">${ownerName}的牌</div>`);
                    if (shown.length) dialog.add(shown);
                    if (hidden.length) dialog.add([hidden.slice().randomSort(), 'blank']);
                }
                if (!hasCard) {
                    event.result = { bool: false };
                    return;
                }
                //贴上“寿命”标签
                for (let button of dialog.buttons) {
                    let card = button.link;
                    let target = get.owner(card);
                    if (!target) continue;
                    let { age } = get.info("_yyzjbaoliu").getCardAge(target, card);
                    if (target !== player && !player.hasSkillTag("viewHandcard", null, target, true) && !get.is.shownCard(card) && get.position(card) === 'h') {
                        //换成牌背
                        button.style.backgroundImage = `url('extension/永夜之境/image/card/paibei.png')`;
                        button.style.backgroundSize = "100% 100%";
                    }
                    // 动态创建一个定位标签，盖在按钮正下方
                    let mark = ui.create.div('.fyrh-mark', button);
                    mark.innerHTML = `${age} 回合`;
                    mark.style.cssText = 'position:absolute; bottom:2px; left:5%; width:90%; background:rgba(0,0,0,0.7); color:#00FF00; font-size:14px; font-weight:bold; font-family:"kaiti"; text-align:center; border-radius:4px; pointer-events:none; z-index:3;';
                }
                const result = await player.chooseButton(dialog).set('ai', button => {
                    let card = button.link;
                    let target = get.owner(card);
                    if (!target) return -1;
                    let { age } = get.info("_yyzjbaoliu").getCardAge(target, card);
                    if (get.attitude(player, target) < 0) {
                        return age + (get.position(card) === 'e' ? 6 : 0);
                    }
                    else if (target === player) { return age - get.value(card); }
                    return age;
                }).forResult();
                if (result?.bool && result.links?.length) {
                    event.result = {
                        bool: result?.bool,
                        cost_data: result.links,
                    };
                }
            },
            async content(event, trigger, player) {
                const cards = event.cost_data;
                const card = cards[0];
                const owner = get.owner(card);
                let target = owner;
                if (target && card) {
                    let { age } = get.info("_yyzjbaoliu").getCardAge(target, card);
                    player.line(target);
                    await target.recast(card);
                    if (age > 0) {
                        await player.addMark("xinxlianlin_effect", age, false);
                    }
                }
            },
            mod: {
                aiUseful(player, card, num) {
                    let { age } = get.info("_yyzjbaoliu").getCardAge(player, card);
                    if (age > 0) {
                        return num + age;
                    }
                },
            },
            group: ["xinxlianlin_effect", 'xinxlianlin_ui'],
            subSkill: {
                effect: {
                    trigger: {
                        player: ["drawBegin"],
                    },
                    silent: true,
                    firstDo: true,
                    onremove: true,
                    filter(event, player) {
                        return player.countMark("xinxlianlin_effect") > 0;
                    },
                    marktext: '🍶',
                    intro: {
                        content: "下次摸牌数+$",
                    },
                    async content(event, trigger, player) {
                        game.playAudio("../extension/永夜之境/audio/", 'xinxlianlin' + [get.rand(3, 5)] + '.mp3');
                        let addNum = Math.min(player.countMark("xinxlianlin_effect"), 5);
                        trigger.num += addNum;
                        await player.clearMark("xinxlianlin_effect", false);
                        game.log(player, "令摸牌数+", "#y" + addNum);
                    },
                },
                ui: {
                    trigger: {
                        global: ["gameDrawAfter", "gainAfter", "loseAfter", "loseAsyncAfter", "addToExpansionAfter", "useCardAfter", "equipAfter", "addJudgeAfter", "phaseAfter"],
                    },
                    forced: true,
                    silent: true,
                    charlotte: true,
                    async content(event, trigger, player) {
                        get.info("xinxlianlin").updateMarks(player);
                        if (trigger.cards) {
                            for (let c of trigger.cards) {
                                if (!player.getCards("h").includes(c) && c.node.fyrh_mark) {
                                    c.node.fyrh_mark.style.display = 'none';
                                }
                            }
                        }
                    }
                }
            },
        },


        //阎柔
        xinxshibei: {
            audio: "ext:永夜之境/audio:8",
            logAudio: index => (typeof index === "number" ? `ext:永夜之境/audio/xinxshibei${index}.mp3` : 2),
            trigger: {
                target: "useCardToTarget",
                player: "useCardToPlayer",
            },
            usable: 1,
            popup: false,
            filter(event, player) {
                if (event.targets.length !== 1) { return false; }
                let target;
                if (event.name === "useCardToPlayer") {
                    if (event.target === player) {
                        return false;
                    }
                    target = event.target;
                } else {
                    if (event.player === player) {
                        return false;
                    }
                    target = event.player;
                }
                return get.is.damageCard(event.card) && (target.countCards("h"));//|| player.countCards("h")
            },
            logTarget(event, player) {
                return player == event.player ? event.target : event.player;
            },
            async cost(event, trigger, player) {
                const target = (trigger.name == "useCardToPlayer" ? trigger.target : trigger.player),
                    //num = Math.max(player.countCards("h"), target.countCards("h")),
                    num = target.countCards("h"),
                    hs = player.countCards("h"),
                    prompt = get.prompt(event.skill, target);
                if (num == 0) { return; }
                let str = ``;
                if (num > 0) {
                    str = `摸${get.cnNumber(num)}张牌`;
                }
                event.result = await player
                    .chooseBool(prompt, str)
                    .set("ai", () => true)
                    .forResult();
                /*  
                if (hs == num) { return; }
                if (hs > num) {
                     event.result = await player
                         .chooseToDiscard(prompt, player.countCards("h") - num, "allowChooseAll")
                         .set("ai", card => {
                             const { player, selectCard } = get.event();
                             let cards = player.getDiscardableCards(player, "h");
                             const select = selectCard?.[1] ?? 1;
                             if (cards.length < select) {
                                 return 0;
                             }
                             cards.sort((a, b) => get.value(a) - get.value(b));
                             return cards.slice(0, select).reduce((s, c) => s + get.value(c), 0) && cards.includes(card) ? 1 : 0;
                         })
                         .set("prompt2", "将手牌数弃至" + get.cnNumber(num) + "张")
                         .set("chooseonly", true)
                         .forResult();
                 } else {
                     let str = ``;
                     if (hs < num) {
                         str = `将手牌摸至${get.cnNumber(num)}张`;
                     }
                     event.result = await player
                         .chooseBool(prompt, str)
                         .set(
                             "choice",
                             (() => {
                                 const count = Math.max(0, num - hs);
                                 return count;
                             })()
                         )
                         .forResult();
                 } */
            },
            async content(event, trigger, player) {
                const target = (trigger.name == "useCardToPlayer" ? trigger.target : trigger.player);
                if (trigger.name == "useCardToPlayer") {
                    player.logSkill("xinxshibei", [target], null, null, [get.rand(1, 2)]);
                } else {
                    player.logSkill("xinxshibei", [target], null, null, [get.rand(3, 4)]);
                }
                //let num = Math.max(player.countCards("h"), target.countCards("h"));
                let num = target.countCards("h");
                await player.draw(num);
                /* let num;
                if (event.cards?.length) {
                    num = event.cards.length;
                    await player.discard(event.cards);
                } else {
                    num = target.countCards("h") - player.countCards("h");
                    await player.drawTo((target.countCards("h")));
                } */
                const pdiscards = player.getCards('h').filter(card => {
                    const isLess = get.number(card) < num;
                    const canDiscard = lib.filter.cardDiscardable(card, player, 'xinxshibei');
                    return isLess && canDiscard;
                });
                const tdiscards = target.getCards('h').filter(card => {
                    const isress = get.number(card) > num;
                    const canDiscard = lib.filter.cardDiscardable(card, target, 'xinxshibei');
                    return isress && canDiscard;
                });
                const nousecards = player.getCards('h').filter(card => {
                    return !player.hasUseTarget(card);
                });
                const choiceInfo = [
                    `${get.translation(player)}弃置点数小于${num}的手牌，${get.translation(target)}弃置点数大于${num}的手牌`,
                    `此阶段结束时可将${num}张牌当额外亮出${num}张牌的【兵临城下】对${get.translation(target)}使用`,
                ];
                const result = await player.chooseControl("弃牌", "兵临城下")
                    .set('prompt', get.skillTranslation(event.name) + ':请选择一项')
                    .set("choiceList", choiceInfo)
                    .set(
                        "resultx",
                        (() => {
                            if (pdiscards.length <= 2 && !player.countCards("h", { name: "zhuge" }) && nousecards.length <= 3 && get.attitude(player, target) <= 0) {
                                return '弃牌';
                            }
                            if (pdiscards.length > 3 || nousecards.length >= 4) {
                                return '兵临城下';
                            }
                            return '兵临城下';
                        })()
                    )
                    .set("ai", () => {
                        return get.event().resultx;
                    })
                    /* .set("ai", () => {
                        const player = get.player();
                        return 0;
                    }) */
                    .forResult();
                if (result.index == 0) {
                    game.playAudio("../extension/永夜之境/audio/", 'xinxshibei' + [get.rand(5, 6)] + '.mp3');
                    if (pdiscards.length) {
                        await player.discard(pdiscards);
                    }
                    if (tdiscards.length) {
                        await target.discard(tdiscards);
                    }
                } else {
                    game.playAudio("../extension/永夜之境/audio/", 'xinxshibei' + [get.rand(7, 8)] + '.mp3');
                    await player.addTempSkill("xinxshibei_use", 'phaseChange');
                    await player.addTempSkill("xinxshibei_tar", 'phaseChange');
                    player.setStorage('xinxshibei_use', num);
                    player.setStorage('xinxshibei_tar', [target]);
                }
            },
            subSkill: {
                tar: {
                    charlotte: true,
                    onremove: true,
                },
                use: {
                    charlotte: true,
                    onremove: true,
                    trigger: {
                        global: "phaseAnyEnd",
                    },
                    filter(event, player) {
                        let starget = player.getStorage("xinxshibei_tar");
                        return player.countCards("he") && starget[0]?.isIn();
                    },
                    forced: true,
                    async content(event, trigger, player) {
                        const num = Math.min(player.countCards('he'), player.getStorage("xinxshibei_use"));
                        let starget = player.getStorage("xinxshibei_tar");
                        if (num < 1) { return; }
                        game.broadcastAll(num => {
                            lib.skill.xinxshibei_backup.selectCard = num;
                        }, num);
                        player.addTempSkill("xinxshibei_binglin");
                        const next = player.chooseToUse();
                        next.set("openskilldialog", `誓北：是否将${num}张牌当作【兵临城下】对${get.translation(starget)}使用`);
                        next.set("norestore", true);
                        next.set("_backupevent", "xinxshibei_backup");
                        next.set("custom", {
                            add: {},
                            replace: { window() { } },
                        });
                        next.backup("xinxshibei_backup");
                        next.set("targetRequired", true);
                        next.set("complexSelect", true);
                        next.set("complexTarget", true);
                        //next.set("filterTarget", (card, player, target) => target != player && target.countCards("hs"));
                        next.set("filterTarget", function (card, player, target) {
                            if (!player.getStorage("xinxshibei_tar").includes(target) && !ui.selected.targets.includes(player.getStorage("xinxshibei_tar"))) {
                                return false;
                            }
                            return lib.filter.targetEnabled.apply(this, arguments);
                        });
                        next.set("logSkill", event.name);
                        //next.set("forced", true);


                        const aiBtn = ui.create.control("AI代选", function () {
                            const selecteds = [...ui.selected.cards];
                            // 清空当前选的牌，并取消它们的悬浮高亮
                            ui.selected.cards.length = 0;
                            for (const card of selecteds) {
                                card.classList.remove("selected");
                                card.updateTransform(false, 0);
                            }
                            //抓取合法的牌
                            let available = player.getCards('he').filter(c => lib.skill.xinxshibei_backup.filterCard(c, player));
                            //available.sort((a, b) => get.number(a) - get.number(b));
                            available.sort((a, b) => {
                                return lib.skill.xinxshibei_backup.ai1(b) - lib.skill.xinxshibei_backup.ai1(a);
                            });
                            const cardsToSelect = available.slice(0, num);
                            //将牌塞入已选数组
                            ui.selected.cards.push(...cardsToSelect);
                            for (const card of ui.selected.cards) {
                                card.classList.add("selected");
                                card.updateTransform(true, 0); // true让卡牌翘起来
                            }
                            game.check();
                            if (typeof _status.event.custom?.add?.card == "function") {
                                _status.event.custom.add.card();
                            }
                        });
                        //清空按钮
                        next.promptdiscard = aiBtn;
                        const cleaner = setInterval(() => {
                            if (_status.event !== next) {
                                if (aiBtn && typeof aiBtn.close === "function") {
                                    aiBtn.close();
                                }
                                clearInterval(cleaner);
                            }
                        }, 10);
                        await next;
                        if (aiBtn && typeof aiBtn.close === "function") {
                            aiBtn.close();
                            clearInterval(cleaner);
                        }
                        /* if (next.promptdiscard && typeof next.promptdiscard.close === "function") {
                            next.promptdiscard.close();
                            delete next.promptdiscard;
                        } */
                        /* player.when("useCardAfter").filter((evt) => evt.getParent() == event.getParent())
                            .step(async (event, trigger, player) => {
                                delete player.storage.xinxshibei_use;
                                delete player.storage.xinxshibei_tar;
                            }); */

                    }
                },
                backup: {
                    filterCard: (card, player) => get.itemtype(card) == "card",
                    viewAs: {
                        name: "binglinchengxiax",
                        storage: { xinxshibei: true },
                    },
                    position: "hes",
                    /* ai1(card) {
                        return 6 - get.value(card);
                    }, */
                    ai1(card) {
                        let keepValue = get.useful(card) || get.value(card) || 0;
                        // 点数越小，保留价值越低
                        keepValue += get.number(card) / 10;
                        if (get.is.damageCard(card)) {
                            keepValue += 5;
                        }
                        if (get.position(card) === 'e') {
                            keepValue += 4;
                        }
                        return 20 - keepValue;
                    },
                    log: false,
                },
                binglin: {
                    trigger: {
                        player: "binglinchengxiaxBegin",
                    },
                    silent: true,
                    charlotte: true,
                    filter(event, player) {
                        return event.card.name === 'binglinchengxiax' && event.card?.storage.xinxshibei;
                    },
                    async content(event, trigger, player) {
                        trigger.setContent(async (event) => {
                            const player = event.player;
                            const target = event.targets[0];
                            if (!player.isIn() || !target.isIn()) {
                                event.finish();
                                return;
                            }
                            const num = player.getStorage("xinxshibei_use");
                            delete player.storage.xinxshibei_use;
                            delete player.storage.xinxshibei_tar;
                            event.showCards = get.cards(4 + num, true);
                            await game.cardsGotoOrdering(event.showCards);
                            await player.showCards(event.showCards, `${get.translation(player)}使用了【${get.translation(event.card)}】`, true).set("clearArena", false);
                            if (player.isIn() && target.isIn() && event.showCards.length) {
                                for (const card of event.showCards.slice()) {
                                    if (get.name(card) == "sha" && player.canUse(card, target, false)) {
                                        event.showCards.remove(card);
                                        await player.useCard(card, target, false);
                                    }
                                }
                            }
                            game.broadcastAll(ui.clear);
                            if (event.showCards.length) {
                                await game.cardsGotoPile(event.showCards.reverse(), "insert");
                            }
                            player.removeSkill("xinxshibei_binglin");
                        });
                    },
                },
            }

        },
        //孙尚香
        xinxsaran: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "phaseBegin",
            },
            filter(event, player) {
                return game.hasPlayer((current) => current.countCards("he") && current !== player);
            },
            async cost(event, trigger, player) {
                event.result = await player
                    .chooseTarget(get.prompt2(event.skill), (card, player, target) => {
                        return target != player && target.countCards('he');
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
                const dialog = ui.create.dialog('hidden', `###${get.prompt(event.name)}###<div class="text center">选择你与${get.translation(target)}各至多3张牌</div>`);
                if (player.getCards("h").length) {
                    dialog.add(`<div class="text center">${get.translation(player)}的手牌</div>`);
                    dialog.add(player.getCards("h"));
                }
                if (player.getCards("e").length) {
                    dialog.add(`<div class="text center">${get.translation(player)}的装备</div>`);
                    dialog.add(player.getCards("e"));
                }
                let hcards = target.getCards("h");
                let ecards = target.getCards("e");
                if (hcards.length) {
                    dialog.addText(`<div class="text center">${get.translation(target)}的手牌</div>`);
                    let knows = target.getKnownCards(player);
                    let unknows = hcards.filter(card => !knows.includes(card));
                    if (knows.length) {
                        dialog.add(knows);
                    }
                    if (unknows.length) {
                        dialog.add([unknows.slice().randomSort(), "blank"]);
                    }
                }
                if (ecards.length) {
                    dialog.addText(`<div class="text center">${get.translation(target)}的装备</div>`);
                    dialog.add(ecards);
                }


                const result2 = await player.chooseButton(dialog, [1, 6])
                    .set('filterButton', button => {
                        const card = button.link;
                        if (typeof card.name == "string" && card.name.startsWith("xinxsaran_equip") && card.cards && card.cards.length) {
                            return false;
                        }
                        // 判断这张牌是谁的
                        const owner = get.owner(card) || target;
                        let ownerSelectedCount = 0;
                        ui.selected.buttons.forEach(btn => {
                            const btnOwner = get.owner(btn.link) || target;
                            if (btnOwner === owner) {
                                ownerSelectedCount++;
                            }
                        });
                        return ownerSelectedCount < 3;
                    })
                    .set('ai', button => {
                        const card = button.link;
                        const num = ui.selected.buttons.length;
                        const owner = get.owner(card) || target;
                        if (owner === target) {
                            return 100;
                        } else {
                            if (num <= 1) {
                                const val = get.value(card);
                                return 10 - val;
                            }
                            return 0;
                        }
                    }).forResult();

                if (result2?.bool && result2.links?.length) {
                    const pCards = [];
                    const tCards = [];
                    result2.links.forEach(card => {
                        if (get.owner(card) === target) tCards.push(card);
                        else pCards.push(card);
                    });
                    const toRecast = []; // 收集需要重铸的牌
                    if (pCards.length > 0) {
                        // 放入ui.special强制刷新 UI
                        await player.lose(pCards, ui.special, 'visible');
                    }
                    if (tCards.length > 0) {
                        await target.lose(tCards, ui.special, 'visible');
                    }
                    const doEquip = async (p, cards) => {
                        if (!p.isIn()) {
                            toRecast.addArray(cards);
                            return;
                        }

                        //随机武将卡面
                        let availableChars = [];
                        if (lib.characterPack['xinx1']) {
                            availableChars = Object.keys(lib.characterPack['xinx1']);
                        }
                        if (availableChars.length === 0) {
                            availableChars = ['liubei', 'guanyu', 'zhangfei', 'zhaoyun', 'machao'];
                        }
                        //一次性抽出N个【互不重复】的武将
                        const randomAvatars = availableChars.randomGets(cards.length);

                        for (const card of cards) {
                            let targetSlot = null;
                            /* // 优先找空装备栏
                            for (let i = 1; i <= 5; i++) {
                                if (p.hasEmptySlot(i)) { targetSlot = i; break; }
                            }
                            // 如果没有空栏，找可以被替换的装备栏（排除废除栏）
                            if (!targetSlot) {
                                for (let i = 1; i <= 5; i++) {
                                    if (p.hasEquipableSlot(i)) { targetSlot = i; break; }
                                }
                            } */
                            /* const emptySlots = [1, 2, 3, 4, 5].filter(i => p.hasEmptySlot(i));
                            if (emptySlots.length > 0) {
                                targetSlot = emptySlots.randomGet();
                            }
                            else {
                                const equipableSlots = [1, 2, 3, 4, 5].filter(i => p.hasEquipableSlot(i));
                                if (equipableSlots.length > 0) {
                                    targetSlot = equipableSlots.randomGet();
                                }
                            } */

                            const ghostSlots = [];
                            if (p.extraEquip && p.extraEquip.length) {
                                p.extraEquip.forEach(info => {
                                    const subtype = get.subtype(info[1]);
                                    if (subtype && subtype.startsWith('equip')) {// 获取视为装备的位置，比如 "equip2"
                                        const num = parseInt(subtype.replace('equip', ''));
                                        if (!isNaN(num)) ghostSlots.push(num); // 记录下被占用的槽位号
                                    }
                                });
                            }
                            const validSlots = [1, 2, 3, 4, 5].filter(i => {
                                if (ghostSlots.includes(i)) return false;
                                if (!p.hasEquipableSlot(i)) return false;
                                //按测试栏位使用对应的动态牌名
                                const vcard = get.autoViewAs({ name: `xinxsaran_equip${i}` }, [card]);
                                vcard.subtypes = ['equip' + i];
                                return p.canEquip(vcard);
                            });
                            if (validSlots.length > 0) {
                                const emptySlots = validSlots.filter(i => p.getEquips(i).length === 0);
                                if (emptySlots.length > 0) {
                                    targetSlot = emptySlots.randomGet();
                                }
                                else {
                                    targetSlot = validSlots.randomGet();
                                }
                            }

                            if (targetSlot) {
                                // 将被顶替的原装备放入ui.special
                                const oldEquips = p.getEquips(targetSlot);
                                if (oldEquips && oldEquips.length) {
                                    await p.lose(oldEquips, ui.special, 'visible');
                                    toRecast.addArray(oldEquips);
                                }
                                const vcard = get.autoViewAs({ name: `xinxsaran_equip${targetSlot}` }, [card]);
                                vcard.subtypes = ['equip' + targetSlot];
                                // 打上信标，用于渲染立绘
                                vcard.storage ??= {};
                                vcard.storage.xinxsaran_source = player;
                                vcard.storage.xinxsaran_avatar = randomAvatars.shift();
                                game.addVideo("skill", player, ["xinxsaran", [`equip${targetSlot}`]]);
                                await p.equip(vcard);
                            } else {
                                toRecast.push(card);
                            }
                        }
                    };
                    // 执行置入
                    //注册各装备栏对应的动态牌信息（联机广播；录像回放时经video()按subtype重建）
                    game.broadcastAll(() => {
                        for (let i = 1; i <= 5; i++) lib.skill.xinxsaran.createCard(`equip${i}`);
                    });
                    if (pCards.length) await doEquip(player, pCards);
                    if (tCards.length) await doEquip(target, tCards);
                    if (toRecast.length > 0) {
                        await player.$throw(toRecast);
                        await player.recast(toRecast);
                    }
                }
            },
            //动态注册虚拟装备牌信息（参照fyrhduren的createCard(type)模式）：
            //subtype为对应装备栏（equip1~5），卡牌信息按栏位动态命名；
            //注册时顺带挂载tooltip增强（原init的nodeintro覆写，随broadcastAll在全客户端生效）；
            //postReconnect/video保证联机重连与录像回放时按subtype重建
            createCard(subtype = "equip1") {
                _status.postReconnect.xinxsaran ??= [
                    list => { for (const s of list) lib.skill.xinxsaran.createCard(s); },
                    [],
                ];
                _status.postReconnect.xinxsaran[1].add(subtype);
                const name = `xinxsaran_equip${subtype.slice(5)}`;
                if (lib.card[name]) return;
                lib.translate[name] = "飒然";
                lib.translate[name + "_info"] = "由【飒然】转化而来的装备。";
                lib.card[name] = {
                    type: "equip",
                    subtype,
                    fullimage: true,
                    blankCard: true,
                    image: 'character:xinxzhu_sunshangxiang',
                    skills: [],
                    description: "由【飒然】转化而来的装备。",
                    //立绘：置入时按实例随机武将头像换肤（按VCard实例storage工作）
                    onEquip(card) {
                        const source = card.storage?.xinxsaran_source;
                        const avatar = card.storage?.xinxsaran_avatar || source?.name;
                        if (get.itemtype(source) !== 'player') return;
                        game.broadcastAll((player, card, source, avatar) => {
                            let cardx;
                            for (const node of player.node.equips.childNodes) {
                                if (node.cardSymbol && node[node.cardSymbol] === card) {
                                    cardx = node;
                                    break;
                                }
                            }
                            const vcards = card.cards ?? [];
                            if (cardx?.node?.name2 && (vcards.length !== 1 || vcards[0].name !== cardx.name)) {
                                const typeStr = vcards[0] ? get.translation(get.type2(vcards[0])) : '虚拟';
                                cardx.node.name2.innerHTML = `飒然·${source.isUnderControl(true) ? typeStr : '未知'}`;
                            }
                            if (cardx && avatar) {
                                cardx.setBackground(avatar, 'character');
                            }
                        }, player, card, source, avatar);
                    }
                };
                game.finishCard(name);
                //tooltip增强（对应实体牌显示）已全局挂载于precontent.js，无需在此处理
            },
            video(player, info) {
                for (const subtype of info[0]) {
                    lib.skill.xinxsaran.createCard(subtype);
                }
            },
        },
        xinxnigong: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? `ext:永夜之境/audio/xinxnigong${index}.mp3` : 2),
            trigger: {
                player: "useCardToPlayer",
                target: "useCardToTarget",
            },
            /* filter(event, player) {
                if (event.card.storage.xinxnigong) { return false; }
                if (event.targets.length !== 1 || player === event.target) return false;
                const target = event.target;
                return player.countCards("e") > 0 || target.countCards("e") > 0;
            }, */
            filter(event, player) {
                if (event.card.storage.xinxnigong) { return false; }
                let target;
                if (event.name === "useCardToPlayer") {
                    if (event.targets.length !== 1 || event.target === player) { return false; }
                    target = event.target;
                } else {
                    if (event.player === player) { return false; }
                    target = event.player;
                }
                return player.countCards("e") > 0 || target.countCards("e") > 0;
            },
            logTarget(event, player) {
                return player == event.player ? event.target : event.player;
            },
            check(event, player) {
                return get.attitude(player, player == event.player ? event.target : event.player) <= 0;
            },
            popup: false,
            async cost(event, trigger, player) {
                //const target = trigger.targets[0];
                const target = (trigger.name == "useCardToPlayer" ? trigger.targets[0] : trigger.player);
                const pCards = player.getCards("e");
                const tCards = target.getCards("e");
                const dialog = ui.create.dialog('逆弓:选择一张装备区的牌');
                if (pCards.length) {
                    dialog.add('<div class="text center">你的装备（当作【无中生有】）</div>');
                    dialog.add(pCards);
                }
                if (tCards.length) {
                    dialog.add(`<div class="text center">${get.translation(target)}的装备（当作【火杀】）</div>`);
                    dialog.add(tCards);
                }
                let result = await player.chooseButton(dialog).set("ai", button => {
                    const player = get.player();
                    const card = button.link;
                    const owner = get.owner(card);
                    if (owner === player) {
                        return 8 - get.value(card);
                    } else {
                        if (get.attitude(player, owner) < 0) {
                            return 10 + get.value(card);
                        }
                        return 0;
                    }
                }).forResult();
                if (result.bool) {
                    event.result = {
                        bool: true,
                        cost_data: result.links,
                    };
                }
            },
            async content(event, trigger, player) {
                const cards = event.cost_data;
                const card = cards[0];
                const owner = get.owner(card);
                if (owner === player) {
                    player.logSkill("xinxnigong", null, null, null, [get.rand(3, 4)]);
                    await player.chooseUseTarget(cards, {
                        name: 'wuzhong',
                        isCard: true,
                        storage: { xinxnigong: true }
                    }, false)
                } else {
                    player.logSkill("xinxnigong", null, null, null, [get.rand(1, 2)]);
                    await player.chooseUseTarget(cards, {
                        name: 'sha',
                        nature: 'fire',
                        isCard: true,
                        storage: { xinxnigong: true }
                    }, false, 'nodistance');
                }
            }
        },

        //钟会
        xinxnewquanmou: {
            audio: "ext:永夜之境/audio:22",
            logAudio: index => (typeof index === "number" ? `ext:永夜之境/audio/xinxnewquanmou${index}.mp3` : 2),
            trigger: {
                player: ["loseAfter", "useCard"],
                global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
            },
            forced: true,
            popup: false,
            filter(event, player) {
                if (!_status.currentPhase) {
                    return false;
                }
                //使用指定自己为目标的牌
                if (event.name == "useCard") {
                    return event.targets?.some(target => target == player);
                }
                //回合外失去牌
                if (player == _status.currentPhase) {
                    return false;
                }
                if (event.name == "gain" && event.player == player) {
                    return false;
                }
                const evt = event.getl(player);
                return evt && evt.cards2 && evt.cards2.length > 0;
            },
            async content(event, trigger, player) {
                const target = _status.currentPhase;
                const cards = trigger.name === "useCard" ? trigger.cards : trigger.getl(player).cards2;
                const num = cards.length;
                if (num > 0 && target.countCards('he')) {
                    const result = await player.choosePlayerCard(true, target, 'he', [1, num], `移出${get.translation(target)}至多${num}牌`)
                        .set("ai", button => {
                            let point = get.number(button);
                            if (point > 0) {
                                return 2 + (10 + point);
                            }
                            return point;
                        })
                        .forResult();
                    if (result?.bool && result.cards?.length) {
                        if (trigger.name === "useCard") {
                            if (!player.storage?.xinxnewwuguix) {
                                player.logSkill("xinxnewquanmou", [target], null, null, [get.rand(1, 4)]);
                            } else {
                                player.logSkill("xinxnewquanmou", [target], null, null, [get.rand(10, 14)]);
                            }
                        } else {
                            /* if (!player.storage?.xinxnewwuguix) {
                                game.playAudio("../extension/永夜之境/audio/", 'xinxnewquanmou' + [7, 9].randomGet() + '.mp3');
                            } else {
                                game.playAudio("../extension/永夜之境/audio/", 'xinxnewquanmou' + [8, 15].randomGet() + '.mp3');
                            } */
                            if (!player.storage?.xinxnewwuguix) {
                                player.logSkill("xinxnewquanmou", [target], null, null, [[7, 9].randomGet()]);
                            } else {
                                player.logSkill("xinxnewquanmou", [target], null, null, [[8, 15].randomGet()]);
                            }
                            player.line(target);
                        }
                        await player.addToExpansion(result.cards, "gain2").set("gaintag", ["xinxnewquanmou"]);
                        if (!player.storage?.xinxnewwuguix) {
                            player.draw();
                        } else {
                            const expansions = player.getExpansions("xinxnewquanmou").filter(card => {
                                return player.hasUseTarget(card);
                            });
                            const hcards = expansions.reverse();
                            let useCount = 0;
                            while (hcards.some(card => player.hasUseTarget(card)) && useCount < num) {
                                const result = await player.chooseCardButton(`###权谋###视为使用其中一张牌（还可使用${get.cnNumber(num - useCount)}张）`, hcards, true)
                                    .set('filterButton', button => {
                                        return get.player().hasUseTarget(button.link);
                                    }).set('ai', button => {
                                        return get.player().getUseValue(button.link);
                                    }).forResult();
                                if (result?.bool && result.links?.length > 0) {
                                    const card = result.links[0];
                                    hcards.remove(card);
                                    if (lib.card[card.name]?.notarget || !lib.card[card.name]?.enable) {
                                        return;
                                    }
                                    const [suit, number, name, nature] = get.cardInfo(card);
                                    const cardx = get.autoViewAs({ name, number, suit, nature }, []);
                                    player.$gain2(card, false);
                                    await game.delayx();
                                    game.playAudio("../extension/永夜之境/audio/", 'xinxnewquanmou' + [get.rand(16, 19)] + '.mp3');
                                    await player.chooseUseTarget(cardx, true, false);
                                    useCount++;
                                }
                            }
                        }
                    }
                }
            },
            marktext: "权",
            intro: {
                markcount: "expansion",
                mark(dialog, storage, player) {
                    dialog.css({ width: "50%" });
                    if (get.is.phoneLayout()) {
                        dialog.classList.add("fullheight");
                    }
                    dialog.addText('<div class="text center" style="font-size:18px; font-weight:bold; padding:5px; border-bottom:1px solid rgba(128,128,128,0.3)">📔次数统计</div>');
                    const cards = player.getExpansions("xinxnewquanmou");
                    let hs = player.getCards("h");
                    let minCount = 0;
                    let minPoint = 0;
                    if (hs.length > 0) {
                        // 取出所有手牌的点数，剔除没有点数的牌
                        let nums = hs.map(c => get.number(c)).filter(n => n > 0);
                        if (nums.length > 0) {
                            minPoint = Math.min(...nums); // 最小点数
                            minCount = nums.filter(n => n === minPoint).length; // 统计最小点数的牌数
                        }
                    }
                    let x = cards.filter(c => get.number(c) > minPoint).length;
                    /* let ewai = !player.storage.xinxnewwuguix ? `<div>额定摸牌数：<span style="color:#00BFFF">${x}</span></div>` :
                        `<div>额外摸牌数：<span style="color:#00BFFF">${x}</span></div>`; */
                    let ewai = `<div>额定摸牌数：<span style="color:#00BFFF">${x}</span></div>`;

                    const infoHtml =
                        // "text center"居中
                        // font-size 改为 20px 
                        // font-weight: bold 全局加粗
                        '<div class="text center" style="margin: 15px 0; font-size: 20px; line-height: 2.2; font-weight: bold;">' +
                        `<div>当前手牌最小点数：<span style="color:#FFFF00">${minPoint}</span></div>` +
                        //`<div>该点数手牌数：<span style="color:#FFFF00">${minCount}张</span></div>` +
                        ewai
                        +
                        '</div>';
                    dialog.addText(infoHtml);
                    dialog.addText('<div class="text center" style="font-size:18px; font-weight:bold; padding:5px; margin-top:15px; border-bottom:1px solid rgba(128,128,128,0.3)">🎴移出的牌</div>');
                    if (cards.length && player.isUnderControl(true)) {
                        dialog.addAuto(cards);
                    } else {
                        dialog.addText(`<div class="text center" style="opacity:0.6">共有${get.cnNumber(cards.length)}张牌</div>`);
                    }
                },
            },
            mod: {
                aiUseful(player, card, num) {
                    let point = get.number(card);
                    if (point > 0) {
                        return num + (14 - point);
                    }
                },
            },
            group: ['xinxnewquanmou_draw'],
            subSkill: {
                draw: {
                    trigger: {
                        player: ["phaseDrawBegin2"]
                    },
                    forced: true,
                    charlotte: true,
                    filter(event, player) {
                        return !event.numFixed && player.getExpansions("xinxnewquanmou").length > 0;
                    },
                    async content(event, trigger, player) {
                        const cards = player.getExpansions("xinxnewquanmou");
                        const hs = player.getCards("h");
                        let minCount = 0;
                        let minPoint = 0;
                        if (hs.length > 0) {
                            let nums = hs.map(c => get.number(c)).filter(n => n > 0);
                            if (nums.length > 0) {
                                minPoint = Math.min(...nums);
                                minCount = nums.filter(n => n === minPoint).length;
                            }
                        }
                        let x = cards.filter(c => get.number(c) > minPoint).length;
                        if (x > 0) {
                            if (!player.storage?.xinxnewwuguix) {
                                game.playAudio("../extension/永夜之境/audio/", 'xinxnewquanmou' + [get.rand(5, 6)] + '.mp3');
                            } else {
                                game.playAudio("../extension/永夜之境/audio/", 'xinxnewquanmou' + [get.rand(20, 22)] + '.mp3');
                            }
                            trigger.num += x;
                        }
                    },
                },
                add: {
                    trigger: {
                        player: ["drawBegin"],
                    },
                    forced: true,
                    charlotte: true,
                    filter(event, player) {
                        return player.getExpansions("xinxnewquanmou").length > 0;
                    },
                    async content(event, trigger, player) {
                        const cards = player.getExpansions("xinxnewquanmou");
                        const hs = player.getCards("h");
                        let minCount = 0;
                        let minPoint = 0;
                        if (hs.length > 0) {
                            let nums = hs.map(c => get.number(c)).filter(n => n > 0);
                            if (nums.length > 0) {
                                minPoint = Math.min(...nums);
                                minCount = nums.filter(n => n === minPoint).length;
                            }
                        }
                        let x = cards.filter(c => get.number(c) > minPoint).length;
                        if (x > 0) {
                            game.playAudio("../extension/永夜之境/audio/", 'xinxnewquanmou' + [get.rand(18, 20)] + '.mp3');
                            trigger.num += x;
                        }
                    },
                }
            }
        },
        xinxnewquanmoux: {
            audio: "ext:永夜之境/audio:22",
            "audioname2": {
                xinxnew_zhonghui: "xinxnewquanmou",
            },
        },
        xinxnewwugui: {
            audio: "ext:永夜之境/audio:5",
            logAudio: index => (typeof index === "number" ? `ext:永夜之境/audio/xinxnewwugui${index}.mp3` : 2),
            trigger: {
                player: ["dying", "addToExpansionAfter"],
            },
            derivation: "xinxnewquanmoux",
            juexingji: true,
            forced: true,
            popup: false,
            skillAnimation: true,
            animationColor: "thunder",
            filter(event, player) {
                if (event.name = 'addToExpansion' && player.countExpansions("xinxnewquanmou") < 13 && player.hp > 0) {
                    return false;
                }
                return player.getExpansions("xinxnewquanmou").length;
            },
            async content(event, trigger, player) {
                player.logSkill("xinxnewwugui", null, null, null, [get.rand(3, 5)]);
                player.changeSkin({ characterName: "xinxnew_zhonghui" }, "xinxnew_zhonghui_shadow");
                player.storage.xinxnewwuguix = true;
                player.awakenSkill(event.name);
                //await player.addSkill('xinxnewquanmou_add');
                //player.removeSkill("xinxnewquanmou_draw");
                //await player.gainMaxHp();
                await player.recover();
                if (player.countExpansions("xinxnewquanmou")) {
                    const num = Math.max(1, Math.floor(player.countExpansions("xinxnewquanmou") / 2));
                    const cards = player.getExpansions("xinxnewquanmou");
                    let result = await player
                        .chooseButtonTarget({
                            createDialog: [
                                `###${get.prompt('xinxnewwugui')}###<div class="text center">将${num}张移出牌交给一名其他角色</div>`,
                                cards],
                            cards: cards,
                            //forced: true,
                            selectButton: num,
                            filterButton(button) {
                                return true;
                            },
                            filterTarget(card, player, target) {
                                return player != target;
                            },
                            ai1(button) {
                                let point = get.number(button.link);
                                if (point > 0) {
                                    return 2 + (14 - point);
                                }
                                return point;
                            },
                            ai2(target) {
                                //return get.attitude(get.player(), target);
                                return 0;
                            },
                        })
                        .forResult();
                    if (result?.bool && result.links?.length) {
                        const target = result.targets[0],
                            cards = result.links;
                        player.line(target);
                        game.playAudio("../extension/永夜之境/audio/", 'xinxnewwugui' + [get.rand(1, 2)] + '.mp3');
                        await target.gain(cards, "gain2");
                    }
                }
            },
        },
        jinhuanren: {
            trigger: {
                global: "roundStart",
            },
            forced: true,
            priority: 100,
            popup: false,
            async content(event, trigger, player) {
                const card = new lib.element.VCard({
                    name: "sha",
                });
                const result = await player
                    .chooseUseTarget(`###${get.prompt("jinhuanren")}###视为使用一张无距离限制的【杀】`, card, false, "nodistance", true)
                    .set("logSkill", "jinhuanren")
                    .forResult();
                // if (result.bool) logged = true;
            }

        },
        xinxzengren: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: "phaseBefore",
                player: "enterGame",
            },
            filter: function (event, player) {
                return (
                    (event.name != "phase" || game.phaseNumber == 0) &&
                    game.hasPlayer(current => {
                        return !current.hasSkill("xinxzengren");
                    })
                );
            },
            popup: false,
            forced: true,
            priority: 1000,
            content: function () {
                "step 0";
                player
                    .chooseTarget(get.prompt("xinxzengren"), "失去〖赠刃〗并令一名其他角色获得此技能", (card, player, target) => {
                        return !target.hasSkill("xinxzengren_lose");
                    })
                    .set("ai", target => get.attitude(player, target) - 2);
                "step 1";
                if (result.bool) {
                    var target = result.targets[0];
                    player.logSkill("xinxzengren", target);
                    target.addSkills("xinxzengren_lose");
                    target.addSkills("xinxzengren_give");
                    player.removeSkills("xinxzengren");
                    if (target != player) player.addExpose(0.25);
                }
            },
            group: ['xinxzengren_lose', 'xinxzengren_give'],
            subSkill: {
                lose: {
                    audio: "ext:永夜之境/audio:2",
                    trigger: {

                        player: ["loseAfter"],
                        global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
                    },
                    filter(event, player) {
                        const evt = event.getl(player);
                        return evt && (evt.es.length && evt.cards2.some(i => get.subtype(i) == "equip1"));
                    },

                    forced: true,

                    async content(event, trigger, player) {
                        if (player.getEquip(1)) return false;

                        const card = get.cardPile("jinhuanren", "field") || game.createCard2("jinhuanren", "heart", 7);
                        if (get.owner(card)) get.owner(card).$give(card, player, false);
                        else {
                            player.$gain2(card, false);
                            await game.delayx();
                        }
                        player.equip(card);
                    },
                    sub: true,
                    sourceSkill: "xinxzengren",
                    "_priority": 0,
                },
                give: {

                    audio: "ext:永夜之境/audio:2",

                    trigger: {
                        global: "roundStart",
                    },
                    filter: function (event, player, name) {
                        return game.roundNumber < 2;
                    },
                    priority: 1000,
                    forced: true,
                    popup: false,
                    async content(event, trigger, player) {
                        if (player.getEquip(1)) return false;
                        const card = get.cardPile("jinhuanren", "field") || game.createCard2("jinhuanren", "heart", 7);
                        if (get.owner(card)) get.owner(card).$give(card, player, false);
                        else {
                            player.$gain2(card, false);
                            await game.delayx();
                        }
                        player.equip(card);

                    }
                }
            }
        },




        //曹宪
        xing_sizhu: {
            audio: "ext:永夜之境/audio:2",
            audioname: ["xinx_caoxian_shadow"],
            trigger: { player: ['useCardAfter', 'respondAfter'] },
            locked: true,
            unique: true,
            onremove(player) {
                delete player.storage.xing_sizhu;
                player.unmarkSkill("xing_sizhu");
            },
            filter(event, player) {
                if (event.getParent(2).name === 'xing_sizhu_cost') return false;
                const currentCardNameLength = get.cardNameLength(event.card);
                if (player.getStorage("xing_sizhu").includes(currentCardNameLength)) {
                    return false;
                }
                return get.inpileVCardList(info => {
                    const name = info[2];
                    if (get.cardNameLength(event.card) !== get.cardNameLength(name)) return false;
                    return ['basic', 'trick'].includes(get.type(name));
                }).some(info => player.hasUseTarget(new lib.element.VCard({ name: info[2], nature: info[3] }), false));
            },
            async cost(event, trigger, player) {
                const cardname = get.cardNameLength(trigger.card);
                player.markAuto('xing_sizhu', cardname);
                const list = get.inpileVCardList(info => {
                    const name = info[2];
                    if (get.cardNameLength(trigger.card) !== get.cardNameLength(name)) return false;
                    return ['basic', 'trick'].includes(get.type(name));
                }).filter(info => player.hasUseTarget(new lib.element.VCard({ name: info[2], nature: info[3] }), false));
                const choice = list.length > 1 ? await player.chooseButton([
                    '###思助###<div class="text center">视为使用一张牌名字数为' + get.cardNameLength(trigger.card) + '的牌</div>',
                    [list, 'vcard'],
                ], true).set('ai', button => {
                    const player = get.player();
                    return player.getUseValue({ name: button.link[2], nature: button.link[3] }, false, false);
                }).forResult() : { bool: true, links: list };
                if (choice?.bool && choice.links?.length) {
                    const card = new lib.element.VCard({ name: choice.links[0][2], nature: choice.links[0][3] });
                    event.result = await player.chooseUseTarget(card, true, false, 'nodistance').set('prompt', '思助：请选择' + get.translation(card) + '的目标').set('logSkill', 'xing_sizhu').forResult();
                }
                else event.result = { bool: false };
                player.when({ global: "phaseEnd" }).step(async () => {
                    delete player.storage.xing_sizhu;
                    player.unmarkSkill("xing_sizhu");
                });

            },
            popup: false,
            async content(event, trigger, player) {
                const cards = trigger.cards.filterInD('ode');
                if (cards.length) {
                    const result = await player.chooseTarget('思助：是否令一名其他角色获得' + get.translation(cards) + '？', lib.filter.notMe).set('ai', target => {
                        const player = get.player(), cards = get.event().getTrigger().cards.filterInD('ode');
                        return cards.reduce((sum, card) => sum + get.value(card, target) * get.attitude(player, target), 0);
                    }).forResult();
                    if (result?.bool && result.targets?.length) {
                        const [target] = result.targets;
                        player.line(target);
                        await target.gain(cards, 'gain2');
                    }
                }
            },
            mark: true,
            marktext: '思',
            intro: {
                content(storage, player) {
                    if (storage) {
                        return '本回合已通过思助记录的牌字数：' + storage.join('字、') + '字';
                    }
                    return '本回合尚未通过思助记录牌字数';
                },
            },
        },
        xing_mengran: {
            audio: "ext:永夜之境/audio:2",
            audioname: ["xinx_caoxian_shadow"],
            locked: true,
            enable: ["chooseToUse", "chooseToRespond"],
            filter(event, player) {
                if (event.type === "wuxie") return false;
                return get
                    .inpileVCardList(info => get.type(info[2]) == "basic")
                    .some(card => {
                        return event.filterCard({ name: card[2], nature: card[3] }, player, event);
                    });
            },
            //usable: 1,
            round: 1,
            chooseButton: {
                dialog(event, player) {
                    const list = get
                        .inpileVCardList(info => get.type(info[2]) == "basic")
                        .filter(card => {
                            return event.filterCard({ name: card[2], nature: card[3] }, player, event);
                        });
                    return ui.create.dialog("梦染", [list, "vcard"], "hidden");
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
                        precontent() {
                            player.logSkill("xing_mengran");
                            player.storage['xing_mengran'] = !player.storage['xing_mengran'];
                            player.changeSkin({ characterName: "xinx_caoxian" }, "xinx_caoxian" + (player.storage['xing_mengran'] ? "_shadow" : ""));
                        },
                    };
                },
            },
            hiddenCard(player, name) {
                if (player.getStat("skill").xing_mengran) return false;
                return get.type(name) == "basic" && lib.inpile.includes(name);
            },
            ai: {
                order(item, player) {
                    return 10;
                },
                respondShan: true,
                respondSha: true,
                skillTagFilter(player, tag, arg) {
                    if (arg == 'respond') return false;
                    return !player.hasSkill('xing_mengran_used');
                },
                result: {
                    player(player) {
                        if (_status.event.dying) return get.attitude(player, _status.event.dying);
                        return 1;
                    },
                },
            },
        },
        xinxyinxi: {
            trigger: {
                player: "phaseZhunbeiBegin",
            },
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxyinxi" + index + ".mp3" : 2),
            direct: true,
            locked: true,
            priority: 10,
            async content(event, trigger, player) {
                const result = await player.chooseTarget(get.prompt("xinxyinxi"), "令一名其他角色获得一枚“吟”标记", lib.filter.notMe)
                    .set("ai", function (target) {
                        return Math.max(0.1, -get.attitude(_status.event.player, target));
                    })
                    .forResult();
                if (result.bool) {
                    const target = result.targets[0];
                    player.logSkill("xinxyinxi", [target], null, null, [get.rand(1, 2)]);
                    target.addMark("xinxyinxi", 1);
                }
            },
            marktext: "吟",
            intro: {
                "name2": "吟",
                content: "mark",
            },
            group: "xinxyinxi_card",
            subSkill: {
                card: {
                    audio: "xinxyinxi",
                    logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxyinxi" + index + ".mp3" : 2),
                    trigger: {
                        global: "useCard",
                    },
                    filter(event, player) {
                        return event.player.hasMark("xinxyinxi");
                    },
                    async cost(event, trigger, player) {
                        let target = trigger.player;
                        let card = trigger.card;
                        const result = await player
                            .chooseButton([
                                get.prompt(event.skill),
                                [
                                    [
                                        ["gain", '令' + get.translation(trigger.card) + '无效'],
                                        ["use", '令' + get.translation(trigger.card) + '不可被响应'],
                                    ],
                                    "textbutton",
                                ],
                            ])
                            .set("ai", button => {
                                const evt = get.event();
                                const player = get.player();
                                const user = evt.target;
                                const card = evt.card;
                                const triggerEvt = evt.triggerEvt;
                                const choice = button.link;
                                const attUser = get.attitude(player, user);
                                const marks = user.countMark("xinxyinxi");
                                const targets = triggerEvt.targets || [];
                                const realCards = triggerEvt.cards ? triggerEvt.cards.filterInD("od") : [];
                                const cardVal = realCards.reduce((sum, c) => sum + Math.max(0, get.value(c, player)), 0);
                                const cardType = get.type(card);
                                const isDamage = Boolean(get.tag(card, "damage"));
                                const baseDamage = triggerEvt.baseDamage || 1;
                                // 额外收益：获得实体牌 + 移去所有“吟”并摸等量张牌
                                const extraGain = Math.min(cardVal, 12) * 0.4 + marks * 1.8 + (player.countCards("h") <= 1 ? 2 : 0);

                                // 计算此牌对己方阵营的净收益（>0 对己方有利，<0 对己方有害）
                                let netEffect = 0;
                                if (targets.length) {
                                    for (const t of targets) {
                                        netEffect += get.effect(t, card, user, player);
                                    }
                                } else if (card.name === "shan") {
                                    netEffect = attUser > 0 ? 3 : attUser < 0 ? -3 - (user.hp <= 1 ? 5 : 0) : 0;
                                } else if (card.name === "wuxie") {
                                    netEffect = attUser > 0 ? 3 : attUser < 0 ? -3 : 0;
                                }

                                // 选项1：令此牌无效
                                if (choice === "gain") {
                                    // 对己方有利的牌不无效（含友方正常用牌，或敌方开的惠及己方的五谷/桃园）
                                    if (netEffect >= 0) {
                                        return 0;
                                    }
                                    let score = -netEffect;
                                    if (card.name === "tao" || (card.name === "jiu" && user.hp <= 0)) {
                                        // 敌方救濒死角色，最高优先级打断
                                        if (targets.some(t => t.hp <= 0 && get.attitude(player, t) < 0) || (card.name === "jiu" && user.hp <= 0 && attUser < 0)) {
                                            score += 18;
                                        } else {
                                            score += 6;
                                        }
                                    } else if (card.name === "shan") {
                                        // 令敌方【闪】无效，直接命中（残血敌人极高优先级）
                                        score += user.hp <= 1 ? 10 : 3;
                                    } else if (card.name === "wuxie") {
                                        // 令敌方【无懈可击】无效并顺走
                                        score += 4;
                                    } else if (["wuzhong", "shunshou", "lebu", "bingliang", "juedou", "nanman", "wanjian"].includes(card.name)) {
                                        score += 4;
                                    } else if (isDamage) {
                                        // 威胁己方残血角色或酒杀等高伤牌，优先拦截
                                        if (targets.some(t => get.attitude(player, t) > 0 && t.hp <= baseDamage)) {
                                            score += 10;
                                        } else if (baseDamage > 1) {
                                            score += 4;
                                        }
                                    }
                                    score += extraGain;
                                    // 仅1枚“吟”且收益偏低时保留标记，等关键牌再发动
                                    const threshold = marks >= 2 ? 2.5 : 5;
                                    return score >= threshold ? score : 0;
                                }

                                // 选项2：令此牌不可被响应
                                if (choice === "use") {
                                    // 对己方有害的牌不强化
                                    if (netEffect < 0) {
                                        return 0;
                                    }
                                    // 装备牌在 useCard 时机被夺走实体牌会影响友方置入装备区，直接跳过
                                    if (cardType === "equip") {
                                        return 0;
                                    }
                                    // AOE（南蛮/万箭）若强命会威胁自己或残血队友生命，禁止强命
                                    if (["nanman", "wanjian"].includes(card.name)) {
                                        const dangerAlly = targets.some(t => get.attitude(player, t) > 0 && t.hp <= baseDamage && !triggerEvt.directHit?.includes(t));
                                        if (dangerAlly) {
                                            return 0;
                                        }
                                    }

                                    let score = 0;
                                    const hasEnemyTarget = targets.some(t => get.attitude(player, t) < 0);
                                    const canBeDodged = targets.some(t => {
                                        if (get.attitude(player, t) >= 0) return false;
                                        if (triggerEvt.directHit?.includes(t)) return false;
                                        return t.countCards("h") > 0 || (card.name === "sha" && (t.getEquip("bagua") || t.hasSkill("bazhen")));
                                    });
                                    const enemyHasCards = game.hasPlayer(cur => get.attitude(player, cur) < 0 && cur.countCards("h") > 0);

                                    if (card.name === "sha" && hasEnemyTarget) {
                                        // 友方【杀】敌方且目标有闪/八卦可能时强命（酒杀/斩杀极高优先级）
                                        if (canBeDodged) {
                                            score += 6 + (baseDamage - 1) * 4;
                                            if (targets.some(t => get.attitude(player, t) < 0 && t.hp <= baseDamage)) {
                                                score += 10;
                                            }
                                        }
                                    } else if (["juedou", "nanman", "wanjian", "huogong"].includes(card.name) && hasEnemyTarget) {
                                        // 进攻锦囊对有手牌的敌方强命
                                        const hitEnemies = targets.filter(t => get.attitude(player, t) < 0 && !triggerEvt.directHit?.includes(t) && t.countCards("h") > 0);
                                        if (hitEnemies.length) {
                                            score += hitEnemies.length * 4 + (baseDamage - 1) * 3;
                                            if (hitEnemies.some(t => t.hp <= baseDamage)) {
                                                score += 8;
                                            }
                                        }
                                    } else if (card.name === "wuxie" && attUser > 0) {
                                        // 友方【无懈可击】，敌方有手牌可能反无懈时强命
                                        if (enemyHasCards) {
                                            score += 5;
                                        }
                                    } else if (cardType === "trick" && netEffect > 0) {
                                        // 友方关键锦囊，防敌方无懈
                                        if (["wuzhong", "shunshou", "guohe", "jiedao"].includes(card.name) && enemyHasCards) {
                                            score += 3.5;
                                        }
                                    }

                                    // 友方使用高价值非装备实体牌（桃/无中/顺手/无懈）时，选“不可被响应”既正常结算又能白嫖实体牌+摸牌
                                    if (attUser > 0 && realCards.length && ["tao", "wuzhong", "shunshou", "wuxie"].includes(card.name)) {
                                        score += 4.5;
                                    }

                                    // 无强命也无高价值顺牌时，仅在标记较多或自身断牌时变现
                                    if (score <= 0) {
                                        if (attUser > 0 && (marks >= 3 || (marks >= 2 && player.countCards("h") <= 1))) {
                                            return extraGain;
                                        }
                                        return 0;
                                    }

                                    score += extraGain;
                                    const threshold = marks >= 2 ? 3.5 : 6;
                                    return score >= threshold ? score : 0;
                                }

                                return 0;
                            })
                            .set('target', target)
                            .set('card', card)
                            .set('triggerEvt', trigger)
                            .forResult();
                        event.result = {
                            bool: result.bool,
                            cost_data: result.links,
                        };
                    },
                    async content(event, trigger, player) {
                        let target = trigger.player;
                        const result = event.cost_data[0];
                        let cards = trigger.cards.filterInD('od');
                        if (result == 'gain') {
                            //player.logSkill("xinxyinxi", [trigger.player], null, null, [get.rand(3, 4)]);
                            game.log(player, "选择", "令", trigger.card, "无效了");
                            trigger.targets.length = 0;
                            trigger.all_excluded = true;
                        } else {
                            game.log(player, "选择", "令", trigger.card, "不可被响应");
                            trigger.directHit.addArray(game.filterPlayer2());
                        }
                        if (cards.length) {
                            player.gain(cards, "gain2");
                        }
                        let num = trigger.player.countMark('xinxyinxi');
                        trigger.player.clearMark("xinxyinxi");
                        await player.draw(num);
                    },
                },
            },
        },
        xinxjiangchun: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "damageEnd",
            },
            filter(event, player) {
                return event.source && event.source != player;
            },
            forced: true,
            multiline: true,
            logTarget: "source",
            async content(event, trigger, player) {
                const target = trigger.source;
                target.addMark("xinxyinxi", 1);
                const targets = game.filterPlayer(current => current.hasMark("xinxyinxi")).sortBySeat(_status.currentPhase);
                for (const current of targets) {
                    if (current.isIn()) {
                        await player.line(current);
                        if (!current.countCards("he")) {
                            current.addMark("xinxyinxi");
                            continue;
                        }
                        const list = ['交牌', '获得标记'];
                        const result = await current
                            .chooseControl(list)
                            .set('prompt', get.skillTranslation(event.name) + ':请选择一项')
                            .set('source', player)
                            .set('ai', () => {
                                const evt = get.event();
                                const current = get.player();
                                const player = evt.source;
                                const cards = current.getCards("he");
                                if (!cards.length) {
                                    return '获得标记';
                                }
                                const att = get.attitude(current, player);
                                const evalGiveCard = card => {
                                    const pos = get.position(card);
                                    let loseCost = get.value(card, current);
                                    if (pos === "e") {
                                        if (card.name === "baiyin" && current.isDamaged()) {
                                            loseCost -= 8;
                                        }
                                        if (current.hasSkillTag("loseEquip")) {
                                            loseCost -= 5;
                                        }
                                    } else if (pos === "h") {
                                        if (current.countCards("h") === 1 && current.hasSkillTag("noh")) {
                                            loseCost -= 5;
                                        }
                                        if (_status.currentPhase === current && current.countCards("h") > current.getHandcardLimit()) {
                                            loseCost *= 0.6;
                                        }
                                    }
                                    let gainForPlayer = get.value(card, player);
                                    if (player.hp <= 1 && ["tao", "jiu", "shan"].includes(card.name)) {
                                        gainForPlayer += 5;
                                    }
                                    return att > 0 ? gainForPlayer - loseCost : -loseCost - gainForPlayer;
                                };
                                const bestGiveScore = Math.max(...cards.map(evalGiveCard));
                                const hasYinxi = player.hasSkill("xinxyinxi");
                                const markUnit = !hasYinxi ? 0 : player.hp <= 1 ? 3.5 : 5.5;
                                const markScore = att > 0 ? markUnit : -markUnit;
                                return bestGiveScore > markScore ? '交牌' : '获得标记';
                            })
                            .set('choiceList', ["交给" + get.translation(player) + "一张牌", "获得一枚“吟”"])
                            .forResult();
                        switch (result.control) {
                            case '交牌':
                                const result1 = await current
                                    .chooseCard("交给" + get.translation(player) + "一张牌", "he", true)
                                    .set('source', player)
                                    .set('ai', card => {
                                        const current = get.player();
                                        const player = get.event().source;
                                        const att = get.attitude(current, player);
                                        const pos = get.position(card);
                                        let loseCost = get.value(card, current);
                                        if (pos === "e") {
                                            if (card.name === "baiyin" && current.isDamaged()) {
                                                loseCost -= 8;
                                            }
                                            if (current.hasSkillTag("loseEquip")) {
                                                loseCost -= 5;
                                            }
                                        } else if (pos === "h") {
                                            if (current.countCards("h") === 1 && current.hasSkillTag("noh")) {
                                                loseCost -= 5;
                                            }
                                        }
                                        let gainForPlayer = get.value(card, player);
                                        if (player.hp <= 1 && ["tao", "jiu", "shan"].includes(card.name)) {
                                            gainForPlayer += 5;
                                        }
                                        return att > 0 ? gainForPlayer - loseCost : -loseCost - gainForPlayer;
                                    })
                                    .forResult();
                                if (result1.bool) {
                                    await player.gain(result1.cards, "giveAuto", current);
                                    //await player.addMark("xinxjiangchun_handcard", 1, false);
                                }
                                break;
                            case '获得标记':
                                current.addMark("xinxyinxi");
                                break;
                        }
                    }
                }
            },
            group: "xinxjiangchun_handcard",
            subSkill: {
                handcard: {
                    markimage: "image/card/handcard.png",
                    intro: {
                        content: function (storage, player) {
                            return "手牌上限+" + storage;
                        },
                    },
                    mod: {
                        maxHandcard: function (player, num) {
                            return num + player.countMark("xinxjiangchun_handcard");
                        },
                    },
                    sub: true,
                    sourceSkill: "xinxjiangchun",
                    "_priority": 0,
                }
            }
        },
        dz_xing_duanmou: {
            trigger: {
                global: "phaseBegin",
            },
            filter: function (event, player) {
                if (event.player == player) return false;
                return event.player.hp > event.player.countCards("h");
            },
            audio: "ext:永夜之境/audio:2",
            logTarget: "player",
            direct: true,
            content: function () {
                "step 0"
                var list = [];
                for (var i = 0; i < lib.inpile.length; i++) {
                    var name = lib.inpile[i];
                    var type = get.type(name, 'trick');
                    list.push([type, '', name]);
                }
                player.chooseButton([get.prompt("dz_xing_duanmou", trigger.player), [list, 'vcard']], 2).set('ai', function (button) {
                    var target = _status.event.getTrigger().player;
                    var card = { name: button.link[2] };
                    if (get.type(card) == 'basic' || !target.hasUseTarget(card)) return false;
                    return get.attitude(_status.event.player, target) * (target.getUseValue(card) - 0.1);
                });
                "step 1"
                if (result.bool) {
                    var id = trigger.player.playerid;
                    var names = [];
                    for (var i of result.links) names.add(i[2])
                    player.logSkill("dz_xing_duanmou", trigger.player);
                    if (!player.storage.dz_xing_duanmou) player.storage.dz_xing_duanmou = {};
                    if (!player.storage.dz_xing_duanmou[id]) player.storage.dz_xing_duanmou[id] = [];
                    player.storage.dz_xing_duanmou[id].addArray(result.links.slice(0));
                    game.log(player, "选择了", get.translation(names))
                };
            },
            group: "dz_xing_duanmou_gain",
            subSkill: {
                gain: {
                    trigger: {
                        global: "phaseDrawBegin1",
                    },
                    filter: function (event, player) {
                        var storage = player.storage.dz_xing_duanmou;
                        var id = event.player.playerid;
                        return storage && storage[id] && storage[id].length > 0 && !event.numFixed;
                    },
                    logTarget: "player",
                    forced: true,
                    content: function () {
                        "step 0"
                        trigger.changeToZero();
                        "step 1"
                        var cards = [];
                        var id = trigger.player.playerid;
                        var storage = player.storage.dz_xing_duanmou[id];
                        for (var i of storage) {
                            var card = get.cardPile(function (card) {
                                return i[2] == card.name && !cards.contains(card);
                            });
                            if (!card) {
                                var card = get.cardPile(function (card) {
                                    return "sha" == card.name && !cards.contains(card);
                                });
                            };
                            if (card) cards.add(card);
                        };
                        delete player.storage.dz_xing_duanmou[id];
                        trigger.player.gain(cards, "gain2");
                    },
                    sub: true,
                    sourceSkill: "dz_xing_duanmou",
                },
            },
        },
        xing_dengbei: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                // player: "useCardToPlayered",
                target: "useCardToTargeted",
            },
            filter(event, player) {
                if (event.player === event.target) return false;
                return ['h', 'e'].some(pos => game.hasPlayer(target => {
                    if (target === player) return false;

                    return player != _status.currentPhase && player.countCards(pos) || target.countCards(pos);
                }));
            },
            usable: 1,
            async cost(event, trigger, player) {
                event.result = await player.chooseTarget(get.prompt2('xing_dengbei'), (card, player, target) => {
                    if (target === player) return false;
                    return ['h', 'e'].some(pos => player.countCards(pos) || target.countCards(pos));
                }).set('ai', target => {
                    const player = get.player(), att = get.sgn(get.sgn(get.attitude(player, target)) - 0.5);
                    return Math.max(...['h', 'e'].filter(pos => player.countCards(pos) || target.countCards(pos)).map(pos => target.countCards(pos) - player.countCards(pos)));
                }).forResult();
            },
            async content(event, trigger, player) {
                const [target] = event.targets;
                const position = ['h', 'e'].filter(pos => player.countCards(pos) || target.countCards(pos));
                const result = position.length > 1 ? await player.chooseButton([
                    '选择一个区域和' + get.translation(target) + '交换',
                    [position.slice().map(pos => [pos, { 'h': '交换手牌', 'e': '交换装备' }[pos]]), 'tdnodes'],
                ], true).set('ai', button => {
                    const player = get.player(), [target] = get.event().getParent().targets;
                    return target.countCards(button.link) - player.countCards(button.link);
                }).forResult() : { bool: true, links: position };
                if (result.bool) {
                    const [pos] = result.links;
                    await player[pos === 'h' ? 'swapHandcards' : 'swapEquip'](target);
                }
            },

        },
        //赵襄
        xing_hanming: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "dying",
            },
            filter(event, player) {
                return player.getHp() !== 1;
            },
            unique: true,
            limited: true,
            skillAnimation: true,
            animationColor: 'fire',
            prompt(event, player) {
                return get.prompt2("xing_hanming");
            },
            check(event, player) {
                //if (event.player.getCards("h", "tao") == 0 && event.player.getCards("h", "jiu") == 0) { return 2; }
                return 0;
            },
            async content(event, trigger, player) {
                player.awakenSkill(event.name);
                player.discard(player.getCards("he"));
                // await player[player.hp > 1 ? 'loseHp' : 'recover'](Math.abs(player.hp - 1));    // 体力调整至一点
                game.addGlobalSkill('xing_xingyu_xingluo');
                const cards = game.filterPlayer(target => target !== player).reduce((sum, target) => {
                    return sum.addArray(target.getGainableCards(player, 'h', card => !card.hasGaintag('xing_xingyu_xingluo')));
                }, []);
                let targets = game.filterPlayer(current => current != player).sortBySeat();
                if (cards.length) {
                    player.line(targets);
                    for (const target of targets) {
                        await target.discard(cards);
                    }
                }
                //await 
                // player.loseToDiscardpile(cards);

                //player.discard(cards);
                // player.gain(cards, 'give');
                // const marks = Array.from(ui.cardPile.childNodes).filter(card => get.suit(card) === 'diamond');
                // if (marks.length) player.markAuto('xing_xingyu', marks);
                // game.log(player, '标记了牌堆中的所有', '#y♦', '牌');
            },
        },

        xing_xingyu: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "phaseZhunbeiBegin",
            },
            filter(event, player) {
                return game.hasPlayer(target => target !== player);
            },
            forced: true,
            async content(event, trigger, player) {
                game.addGlobalSkill('xing_xingyu_xingluo');
                const targets = game.filterPlayer(target => target !== player).sortBySeat();
                const cards = get.cards(targets.length, true);
                player.markAuto('xing_xingyu', cards);
                player.line(targets);
                for (const target of targets) {
                    let cards = target.getCards('h', card => !game.hasPlayer2(target => target.getStorage('xing_xingyu').includes(card)));
                    if (cards.length) {
                        cards = cards.randomGets(1);
                        target.$throw(cards.length);
                        await target.lose(cards, ui.cardPile, 'insert');
                        const card = get.cardPile2(card => game.hasPlayer2(target => target.getStorage('xing_xingyu').includes(card)));
                        if (card) await target.gain(card, 'gain2');
                    }
                    //else await target.loseHp();

                }

            },
            priority: 100,
            group: ["xing_xingyu_gain", 'xing_xingyu_biao'],
            subSkill: {
                gain: {
                    trigger: {
                        player: "gainEnd",
                    },
                    filter(event, player) {
                        return event.getg?.(player)?.some(card => !player.getStorage('xing_xingyu').includes(card));
                    },
                    popup: false,
                    forced: true,
                    content() {
                        game.addGlobalSkill('xing_xingyu_xingluo');
                        const cards = trigger.getg(player).filter(card => !player.getStorage('xing_xingyu').includes(card));
                        player.markAuto('xing_xingyu', cards);
                    },
                    sub: true,
                    sourceSkill: "xing_xingyu",
                },
                biao: {
                    trigger: {
                        global: "phaseBefore",
                        player: "enterGame",
                    },
                    filter: function (event, player) {
                        return event.name != "phase" || game.phaseNumber == 0;
                    },
                    forced: true,
                    popup: false,
                    async content(event, trigger, player) {
                        game.addGlobalSkill('xing_xingyu_xingluo');
                        let cards = player.getCards("h");
                        await player.addGaintag(cards, "xing_xingyu_xingluo");
                        player.markAuto("xing_xingyu", cards);
                    },

                },
                xingluo: {
                    trigger: {
                        player: "gainAfter",
                        global: "loseAsyncAfter",
                    },
                    filter(event, player) {
                        return event.getg?.(player)?.some(card => game.hasPlayer2(target => target.getStorage('xing_xingyu').includes(card)));
                    },

                    forced: true,
                    popup: false,
                    content() {
                        player.addGaintag(trigger.getg(player).filter(card => game.hasPlayer2(target => target.getStorage('xing_xingyu').includes(card))), event.name);
                    },
                    mod: {
                        cardEnabled2(card, player) {
                            if (get.itemtype(card) === 'card') {
                                if (card.hasGaintag('xing_xingyu_xingluo') && game.hasPlayer2(target => {
                                    return target !== player && target.getStorage('xing_xingyu').includes(card);
                                })) return false;
                            }
                            else if (card.cards?.some(cardx => {
                                return cardx.hasGaintag('xing_xingyu_xingluo') && game.hasPlayer2(target => {
                                    return target !== player && target.getStorage('xing_xingyu').includes(cardx);
                                });
                            })) return false;
                        },
                    },
                    sub: true,
                    sourceSkill: "xing_xingyu",
                },
            },
        },
        xing_ningshuang: {
            mark: true,
            marktext: "☯",
            zhuanhuanji(player, skill) {
                player.storage[skill] = !player.storage[skill];
                player.changeSkin({ characterName: "xinx_zhaoxiang" }, "xinx_zhaoxiang" + (player.storage[skill] ? "_shadow" : ""));
            },
            intro: {
                content(storage) {
                    if (!storage) return "观看一名角色的手牌并获得其区域一张牌，然后将其随机一张非“星落”手牌标记为“星落”";
                    return "令额外摸牌数+1，并获得【铸魄】直到再次发动此技能";
                },
            },
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: "phaseEnd",
            },
            locked: true,
            priority: 20,
            filter(event, player) {
                /* let bool = false;
                const history = player.getHistory("useCard");
                let count = 0;
                for (const evt of history) {
                    if (get.type2(evt.card) == "basic") {
                        count++;
                        if (count >= 1) {
                            bool = true;
                            break;
                        }
                    }
                }
                return bool; */
                return player.hasHistory('useCard', evt => ['basic'].includes(get.type2(evt.card)));
            },
            async cost(event, trigger, player) {
                if (player.storage.xing_ningshuang) {
                    event.result = await player.chooseBool(get.prompt('xing_ningshuang'), '令额外摸牌数+1且获得〖铸魄〗直到再次发动此技能。').forResult();
                }
                else {
                    event.result = await player.chooseTarget(get.prompt('xing_ningshuang'), '观看一名角色的手牌并获得其区域一张牌，将其随机一张手牌标记为“星落"牌', (card, player, target) => {
                        return target => target !== player && target.countCards('h');
                    }).set('ai', target => {
                        const player = get.player();
                        return get.effect(target, { name: 'shunshou' }, player, player);
                    }).forResult();
                }
            },
            async content(event, trigger, player) {
                await player.addAdditionalSkills(event.name, []);
                player.changeZhuanhuanji(event.name);
                if (player.storage[event.name]) {
                    const [target] = event.targets;
                    await player.gainPlayerCard(target, 'hej', true, 'visible');
                    if (target.countCards('h')) {
                        game.addGlobalSkill('xing_xingyu_xingluo');
                        // const cards = target.getCards('h').randomGets(2);
                        let cards = target.getCards('h', card => !game.hasPlayer2(target => target.getStorage('xing_xingyu').includes(card))).randomGets(1);
                        // target.getCards('h'); 
                        player.markAuto('xing_xingyu', cards);
                        target.addGaintag(cards, 'xing_xingyu_xingluo');

                        await player.removeSkill('xing_ningshuang_draw');
                    }

                }
                else {
                    await player.addAdditionalSkills(event.name, ['xing_zhupo']);
                    await player.addSkill('xing_ningshuang_draw');
                    if (player.countMark("xing_ningshuang_draw") < 1) {
                        player.addMark("xing_ningshuang_draw", 1, false)
                    };

                }
            },
            derivation: ["xing_zhupo", 'xing_ewaimopai'],
            subSkill:
            {
                draw: {
                    markimage: "image/card/handcard.png",
                    intro: {
                        content: "额外摸牌数+#",
                    },
                    onremove: function (player) {
                        player.clearMark('xing_ningshuang_draw');
                    },
                    trigger: {
                        player: "gainBegin",
                    },
                    popup: false,
                    forced: true,
                    charlotte: true,
                    onremove: true,
                    silent: true,
                    audio: "ext:永夜之境/audio:2",
                    filter: function (event, player) {

                        if (event.getg(player).length == 0) return false;
                        return event.getParent(2).name != "xing_ningshuang_draw" && !event.numFixed && player.countMark("xing_ningshuang_draw");
                    },
                    content: function () {
                        // player.draw(player.countMark("xing_ningshuang_draw"));
                        player.draw();

                    },
                }
            },
        },
        xing_zhupo: {
            audio: "ext:永夜之境/audio:2",
            usable: 1,
            locked: true,
            enable: ["chooseToUse", "chooseToRespond"],
            filter(event, player) {
                return get.inpileVCardList(info => {
                    const name = info[2];
                    return get.type(name) === 'basic'
                }).some(info => {
                    return player.hasCard(card => event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, [card]), player, event), 'hes');
                });
            },
            chooseButton: {
                dialog(event, player) {
                    const list = get.inpileVCardList(info => {
                        const name = info[2];
                        return get.type(name) === 'basic'
                    }).filter(info => {
                        return player.hasCard(card => event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, [card]), player, event), 'hes');
                    });
                    const dialog = ui.create.dialog("铸魄", [list, "vcard"]);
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
                        onuse(result, player) {
                            game.log(player, '发动了【铸魄】');
                            player.logSkill('xing_zhupo');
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
                    if (!player.countCards("hes") || player.isTempBanned("xing_zhupo")) return false;
                },
                order: 1,
                result: {
                    player(player) {
                        if (_status.event.dying) return get.attitude(player, _status.event.dying);
                        return 1;
                    },
                },
            },
        },
        xxxhuanren: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "useCardToPlayered",
            },
            filter(event, player) {
                return event.target != player && event.targets.length == 1 && game.hasPlayer(target => target != player && target.hasCard(card => target.canRecast(card), 'hej'));
            },
            async cost(event, trigger, player) {
                event.result = await player.chooseTarget(get.prompt2('xxxhuanren'), (card, player, target) => {
                    //return target.hasCard(card => target.canRecast(card), 'hej');
                    return target != player && target.hasCard(card => target.canRecast(card), 'hej');
                }).set('ai', (target) => {
                    const player = get.player();
                    return -get.sgn(get.attitude(player, target)) * target.countCards('hej', card => target.canRecast(card));
                }).forResult();
            },
            usable: 1,
            async content(event, trigger, player) {
                const target = event.targets[0];
                const cards = target.getCards('hej', card => target.canRecast(card));
                if (cards.length) {
                    await target.recast(cards);
                    if (cards.some(i => get.type2(i) == 'basic')) {
                        await player.gain(cards.slice().filter(i => get.type2(i) == 'basic'), 'gain2');
                    }
                    if (cards.some(i => get.type2(i) == 'trick' && player.hasUseTarget(i))) {
                        const result = await player.chooseButton(['是否使用其中的牌？', cards.slice().filter(i => get.type2(i) == 'trick')]).set('filterButton', button => {
                            return get.event().player.hasUseTarget(button.link);
                        }).set('ai', button => {
                            return get.event().player.getUseValue(button.link);
                        }).forResult();
                        if (result.bool) {
                            const card = result.links[0];
                            player.$gain2(card, false);
                            await game.delayx();
                            await player.chooseUseTarget(true, card, false);
                        }
                    }
                    if (cards.some(i => get.type2(i) == 'equip')) {
                        //trigger.getParent().directHit.addArray(game.players);
                        trigger.getParent().effectCount++;
                        //game.log(trigger.card, '不能被响应');
                        game.log(trigger.card, '额外结算一次');
                    }
                    await game.delayx();;
                }
            },
        },
        xxxzhenxi: {
            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xxxzhenxi1.mp3", "ext:永夜之境/audio/xxxzhenxi2.mp3"],
            trigger: {
                source: "damageBegin1",
            },
            locked: true,
            priority: 100,
            usable: 1,
            filter(event, player) {
                return event.player.isIn() && event.player != player && event.player.getStockSkills(false, true).length;
                /* && game.getGlobalHistory('everything', evt => {
                    return evt.name == 'damage' && evt.source == player;
                }, event).indexOf(event) == 0; */
                // get.skillInfoTranslation(skill)
            },
            async cost(event, trigger, player) {
                const skills = trigger.player.getStockSkills(false, true);//定义技能
                const result = await player.chooseControl(trigger.player.getStockSkills(false, true), 'cancel2')
                    .set('prompt', get.prompt2('xxxzhenxi', trigger.player))
                    .set('choiceList', skills.map(i => {
                        return '<div class="skill">【' + get.translation(lib.translate[i + '_ab'] || get.translation(i).slice(0, 2)) + '】</div><div>' + get.skillInfoTranslation(i, player) + '</div>';
                    })).set('displayIndex', false)
                    .set('ai', () => {
                        const player = get.event().player, target = get.event().getTrigger().player;
                        if (get.attitude(player, target) > 0) return 'cancel2';
                        return get.event().controls.slice().sort((a, b) => get.skillRank(b, 'in') - get.skillRank(a, 'in'))[0];
                    }).forResult();
                event.result = { bool: (result.control != 'cancel2'), cost_data: result.control };
            },
            logTarget: "player",
            async content(event, trigger, player) {
                player.$fullscreenpop("找到你了", "thunder");
                const skill = event.cost_data;
                await player.addSkills(skill);
                const target = trigger.player;
                await target.removeSkills(skill);
                await target.markAuto('xxxzhenxi', { player, skill });
                target.addSkill("xxxzhenxi_mark");
            },
            group: 'xxxzhenxi_re',
            subSkill: {
                re: {
                    audio: "xxxzhenxi",
                    logAudio: () => ["ext:永夜之境/audio/xxxzhenxi3.mp3", "ext:永夜之境/audio/xxxzhenxi4.mp3"],
                    trigger: {
                        player: "damageEnd",
                    },
                    forced: true,
                    filter(event, player) {
                        const source = event.source;
                        if (!source || !source.isIn() || !source.hasSkill("xxxzhenxi_mark")) {
                            return false;
                        }
                        const records = source.getStorage('xxxzhenxi').filter(record => record?.player == player && record.skill);
                        return records.some(record => !source.hasSkill(record.skill));
                    },
                    async content(event, trigger, player) {
                        const source = trigger.source;
                        if (!source || !source.isIn()) {
                            return;
                        }
                        const records = source.getStorage('xxxzhenxi').filter(record => record?.player == player && record.skill && !source.hasSkill(record.skill));
                        if (records.length === 0) return;
                        const disabledSkills = records.map(record => record.skill);
                        const result = await player.chooseControl(...disabledSkills, true)
                            .set('prompt', '选择要为' + get.translation(source) + '恢复的技能：')
                            .set('choiceList', disabledSkills.map(i => {
                                return '<div class="skill">【' + get.translation(lib.translate[i + '_ab'] || get.translation(i).slice(0, 2)) + '】</div><div>' + get.skillInfoTranslation(i, player) + '</div>';
                            })).set('displayIndex', false)
                            .set('ai', () => {
                                return disabledSkills[Math.floor(Math.random() * disabledSkills.length)];
                            }).forResult();
                        const chosenSkill = result.control === 'cancel2' ? null : result.control;
                        if (chosenSkill) {
                            source.addSkills(chosenSkill);
                            await game.delayx();
                            game.log(source, "恢复了技能【", chosenSkill, "】");
                            const storage = source.getStorage('xxxzhenxi');
                            const index = storage.findIndex(record => record && record.player == player && record.skill == chosenSkill);
                            if (index !== -1) {
                                storage.splice(index, 1);
                            }
                            // 检查禁用技能是否全部恢复
                            if (storage.length === 0) {
                                source.removeSkill("xxxzhenxi_mark");
                            }
                        }
                        source.update();
                    }
                },
                mark: {
                    init(player, skill) {
                        const records = player.getStorage('xxxzhenxi') || [];
                        for (const record of records) {
                            if (!record || !record.skill) continue;
                            const s = record.skill;
                            player.storage.disabledSkills = player.storage.disabledSkills || {};
                            player.storage.disabledSkills[s] = true;
                        }
                    },
                    onremove(player, skill) {
                        const records = player.getStorage('xxxzhenxi') || [];
                        for (const record of records) {
                            if (record && record.skill && !player.hasSkill(record.skill)) {
                                player.addSkills(record.skill);
                            }
                        }
                    },
                    mark: true,
                    charlotte: true,
                    marktext: "焕",
                    intro: {
                        content(storage, player, skill) {
                            const records = player.getStorage('xxxzhenxi') || [];
                            const disabledSkills = records.map(record => record?.skill ? record.skill : record).filter(s => !!s);
                            if (disabledSkills.length === 0) return;
                            let str = "已失去技能：";
                            for (let i = 0; i < disabledSkills.length; i++) {
                                str += get.translation(disabledSkills[i]) + "、";
                            }
                            return str.slice(0, -1);
                        },
                    },
                }
            },
        },
        xinxchuanren: {
            trigger: {
                player: "useCardToPlayered",
                target: "useCardToTargeted",
            },
            audio: "ext:永夜之境/audio:2",
            filter(event, player, name) {
                if (event.player == event.target || event.targets.length != 1) return false;
                return (player == event.player ? event.target : event.player);
            },
            forced: true,
            usable: 1,
            logTarget(event, player) {
                return player == event.player ? event.target : event.player;
            },
            async content(event, trigger, player) {
                const target = (player == trigger.player ? trigger.target : trigger.player);
                target.draw(2);
                await target.damage('nocard');
                player.addTempSkill("xinxchuanren_buff");
                player.markAuto(event.name + "_buff", [target]);
            },
            subSkill: {
                1: {
                    charlotte: true,
                },
                buff: {
                    trigger: {
                        global: "phaseDiscard",
                    },
                    forced: true,
                    charlotte: true,
                    onremove: true,
                    audio: "xinxchuanren",
                    filter(event, player) {
                        return game.hasPlayer(current => current.isIn() && current.countGainableCards(player, "he")
                            && player.getStorage("xinxchuanren_buff").includes(current));
                    },
                    logTarget(event, player) {
                        return player.getStorage("xinxchuanren_buff").filter(target =>
                            target.isIn() && target.countGainableCards(player, "he")
                        );
                    },
                    async content(event, trigger, player) {
                        const targets = game
                            .filterPlayer(target => {
                                return target.isIn() && target.countGainableCards(player, "he") && player.getStorage("xinxchuanren_buff").includes(target);
                            }).sortBySeat();
                        for (const target of targets) {
                            let num = Math.max(1, Math.floor(target.countGainableCards(player, "he") / 2));
                            if (typeof player.storage.xinxcwuqian == "number") {
                                num += player.storage.xinxcwuqian;
                            }
                            num = Math.min(target.countGainableCards("h"), num);
                            player.line(target, "green");
                            await player.gainPlayerCard(target, "he", num, "visible", true);
                        }
                        /* for (const target of player.getStorage(event.name)) {
                            if (!target.isIn()) {
                                continue;
                            }
                            let num = Math.max(1, Math.floor(target.countGainableCards("h") / 2));
                            if (typeof player.storage.xinxcwuqian == "number") {num += player.storage.xinxcwuqian;}
                            num = Math.min(target.countGainableCards("h"), num);
                            player.line(target, "green");
                           await player.gainPlayerCard(target, "he", num, "visible", true);
                        } */
                    },
                },
            },
        },
        xinxcwuqian: {
            trigger: {
                source: "dieAfter",
            },
            audio: "ext:永夜之境/audio:2",
            forced: true,
            content() {
                if (typeof player.storage.xinxcwuqian != "number") player.storage.xinxcwuqian = 0;
                player.storage.xinxcwuqian++;
                player.markSkill("xinxcwuqian");
            },
            intro: {
                content: "发动【焕刃】时描述中的X在计算完毕后+#",
            },
        },
        xinxsongqu: {
            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xinxsongqu1.mp3", "ext:永夜之境/audio/xinxsongqu2.mp3"],
            enable: "phaseUse",
            usable: 1,
            filter(event, player) {
                return player.countCards('he');
            },
            filterTarget: function notMe(card, player, target) {
                return player !== target;
            },
            filterCard: true,
            check(card) {
                let num = get.value(card);
                if (get.type2(card) == 'basic') {
                    return 9 - num;
                }
                else return 7 - num;
            },
            usable: 1,
            discard: false,
            lose: false,
            delay: false,
            position: "he",
            async content(event, trigger, player) {
                const target = event.target;
                const card = event.cards[0];
                const type = get.type2(card, player);
                const color = get.color(card, player);
                player.addTempSkill('xinxsongqu_used', { player: "phaseBegin" });
                player.markAuto('xinxsongqu_used', [type, color]);
                await player.give(card, target).gaintag.add("xinxsongqu");//.gaintag.add("xinxsongqu")
                player.markAuto('xinxsongqu_used', target);
                player.addTempSkill("xinxsongqu_draw", { player: "phaseBegin" });
            },
            /* async content(event, trigger, player) {
                const result = await player.chooseButtonTarget({
                    createDialog: [
                        `###${get.prompt("xinxsongqu")}###<div class="text center">选择一张牌、一种类型与一种花色，并指定一名其他角色</div>`,
                        player.getCards("he"),
                        [["basic", "trick", "equip"].map(type => [type, get.translation(type)]), "tdnodes"],
                        [["red", "black"].map(color => [color, get.translation(color)]), "tdnodes"]
                    ],
                    selectButton: 3,
                    selectTarget: 1,
                    filterButton(button) {
                        const selectedLinks = ui.selected.buttons.map(btn => btn.link);
                        const hasCard = selectedLinks.some(link => typeof link === 'object' && link.name);
                        const hasType = selectedLinks.some(link => ['basic', 'trick', 'equip'].includes(link));
                        const hasColor = selectedLinks.some(link => ['red', 'black'].includes(link));
                        // 获取当前正在进行可选性判定的这个按钮的类别
                        const link = button.link;
                        const isCard = get.itemtype(link) === 'card';
                        const isType = ['basic', 'trick', 'equip'].includes(link);
                        const isColor = ['red', 'black'].includes(link);
                        // 如果当前判定的按钮是实体牌，且已经选过实体牌了，则不可选
                        if (isCard && hasCard) return false;
                        if (isType && hasType) return false;
                        if (isColor && hasColor) return false;
                        // 都不冲突，则该按钮可选
                        return true;
                    },
                    filterTarget(card, player, target) {
                        return player !== target;
                    },
                    complexSelect: true,
                    ai1(button) {
                        if (button.link && button.link.name === 'shan') return 10;
                        if (['basic', 'red'].includes(button.link)) return 10;
                        return Math.random();
                    },
                    ai2(target) {
                        let att = get.attitude(_status.event.player, target);
                        if (att <= 0) return 10;
                        return 2;
                    }
                })
                    .forResult();
                if (result?.bool) {
                    const target = result.targets[0];
                    const cards = result.links.filter(link => typeof link === 'object' && link.name);
                    const type = result.links.find(link => ['basic', 'trick', 'equip'].includes(link));
                    const color = result.links.find(link => ['red', 'black'].includes(link));
                    player.markAuto('xinxsongqu', [type, color]);
                    await player.give(cards, target);//.gaintag.add("xinxsongqu")
                    player.markAuto('xinxsongqu_tag', cards);
                    player.markAuto('xinxsongqu', target);
                    player.addSkill("xinxsongqu_draw");
                    player.when({ player: "phaseBegin" })
                        .step(async (event, trigger, player) => {
                            player.unmarkAuto("xinxsongqu", player.getStorage("xinxsongqu"));
                            await target.removeSkill("xinxsongqu_used");
                        });
                }
                }, */
            /*   chooseButton: {
                  dialog(event, player) {
                      return ui.create.dialog("###送曲###选择一种类型与花色", [["basic", "trick", "equip"].map(type => [type, get.translation(type)]), "tdnodes"], [["red", "black"].map(color => [color, get.translation(color)]), "tdnodes"]);
                  },
                  check(button) {
                      if (button.link === "basic" || button.link === "red") return 20;
                      return 5 + Math.random();
                  },
                  filter(button, player) {
                      if (!ui.selected.buttons.length) return true;
                      return ui.selected.buttons[0].parentNode != button.parentNode;
                  },
                  select: 2,
                  backup(links, player) {
                      if (links[0].includes("牌堆")) links.reverse();
                      return {
                          audio: "xinxsongqu",
                          logAudio: () => ["ext:永夜之境/audio/xinxsongqu1.mp3", "ext:永夜之境/audio/xinxsongqu2.mp3"],
                          type: links[0],
                          color: links[1],
                          filterCard: () => false,
                          selectCard: -1,
                          async content(event, trigger, player) {
                              const { type, color } = lib.skill.xinxsongqu_backup;
                              player.markAuto('xinxsongqu', [type, color]);
                              //   player.popup([type, color]);
                              //  game.log(player, '记录了', '#y' + get.translation(type) + get.translation(color));
                              const result = await player.chooseCardTarget({
                                  position: "he", filterCard: true, selectCard: 1,
                                  filterTarget(card, player, target) {
                                      return player != target;
                                  },
                                  ai1(card) {
                                      if (card.name === 'shan') return 10;
                                      return -get.value(card);
                                  },
                                  ai2(target) {
                                      var att = get.attitude(_status.event.player, target);
                                      if (att <= 0) return 10;
                                      return 2;
                                  },
                                  prompt: "选择一张牌，交给一名其他角色。",
                                  forced: true,
                              }).forResult();
                              if (result?.bool) {
                                  const target = result.targets[0];
                                  const num = result.cards.length;
                                  await player.give(result.cards, target).gaintag.add("xinxsongqu");
                                  player.markAuto('xinxsongqu_tag', result.cards);
                                  player.markAuto('xinxsongqu', target);
                                  // target.addSkill("xinxsongqu_debuff");
                                  player.addSkill("xinxsongqu_draw");
                                  // await target.addSkill("xinxsongqu_used");
                                  // target.markSkill("xinxsongqu_used");
                              }
                              player.when({ player: "phaseBegin" }).step(async (event, trigger, player) => {
                                  player.unmarkAuto("xinxsongqu", player.getStorage("xinxsongqu"));
                                  await target.removeSkill("xinxsongqu_used");
                              });
                          }, }*/
            /* ai: {
                order: 10,
                result: {
                    player: 2,
                },
            }, */
            ai: {
                order: 10,
                result: {
                    target: -1,
                },
            },

            subSkill: {
                used: {
                    intro: {
                        content(event, player) {
                            if (game.me == player) {
                                return `指定的内容：${get.translation(
                                    player.storage.xinxsongqu_used
                                )}`;
                            } else
                                return `有${player.storage.xinxsongqu_used.length}个记录的内容`;
                        },
                    },
                    charlotte: true,
                    onremove: true,
                    marktext: "送曲",
                    /* intro: {
                        markcount: () => 0,
                        content: "使用“送曲”牌后才能使用其他牌",
                    },
                    charlotte: true,
                    mod: {
                        cardEnabled(card, player) {
                            if ([card].concat(card.cards || []).some(c => get.itemtype(c) === "card" && !c.hasGaintag("xinxsongqu"))) return false;
                        },
                        cardSavable(card, player) {
                            if ([card].concat(card.cards || []).some(c => get.itemtype(c) === "card" && !c.hasGaintag("xinxsongqu"))) return false;
                        }
                    } */
                },
                backup: {
                },
                draw: {
                    audio: "xinxsongqu",
                    logAudio: () => ["ext:永夜之境/audio/xinxsongqu3.mp3", "ext:永夜之境/audio/xinxsongqu4.mp3"],
                    trigger: {
                        global: ["useCard"],
                    },
                    logTarget: "player",
                    charlotte: true,
                    filter(event, player) {
                        if (player == event.player) return false;
                        let storage = player.getStorage('xinxsongqu_used'),
                            card = event.card;
                        if (player.getStorage("xinxsongqu_draw").length > 3) {
                            return false;
                        }
                        if (!player.getStorage("xinxsongqu_used").includes(event.player)) {
                            return false;
                        }
                        if (storage.includes(get.color(card, event.player)) && storage.includes(get.type(card, event.player))) return true;
                    },
                    async cost(event, trigger, player) {
                        let choiceList = ["1.令其对自己造成1点伤害", "2.令此牌无效", "3.令其回复1点体力", "4.令其获得此牌"];
                        const result =
                            await player
                                .chooseButton([get.prompt2("xinxsongqu"), [choiceList.slice(0, 2), "tdnodes"], [choiceList.slice(2, 4), "tdnodes"]])
                                .set("selectButton", [1, 2])
                                .set("filterButton", button => {
                                    const player = get.player();
                                    return !player.getStorage("xinxsongqu_draw").includes(button.link);
                                })
                                .set("ai", button => {
                                    const player = get.player();
                                    const target = trigger.player;
                                    const attitude = get.attitude(player, target);
                                    if (button.link === "1.令其对自己造成1点伤害" && attitude < 0) return 3;
                                    if (button.link === "2.令此牌无效") return 2;
                                    if (button.link === "3.令其回复1点体力" && attitude >= 0 && target.hp <= 2) return 3;
                                    if (button.link === "4.令其获得此牌" && attitude >= 0) return 3;
                                    return 0;
                                })
                                .forResult();
                        event.result = {
                            bool: result.bool,
                            cost_data: result.links,
                        };
                    },
                    async content(event, trigger, player) {
                        const results = event.cost_data;
                        if (results?.length) {
                            const cards = trigger.cards.filterInD('od');
                            await player.markAuto("xinxsongqu_draw", results);
                            for (const choice of results) {
                                switch (choice) {
                                    case "1.令其对自己造成1点伤害":
                                        await trigger.player.damage(trigger.player, 1);
                                        break;
                                    case "2.令此牌无效":
                                        game.log(trigger.card, "无效了");
                                        trigger.targets.length = 0;
                                        trigger.all_excluded = true;
                                        break;
                                    case "3.令其回复1点体力":
                                        await trigger.player.recover();
                                        break;
                                    case "4.令其获得此牌":
                                        await trigger.player.gain(cards);
                                        break;
                                }
                            }
                        }
                        /* player.when({ global: "roundStart" }).step(async () => {
                            player.unmarkAuto("xinxsongqu_draw", player.getStorage("xinxsongqu_draw"));
                        }); */
                    },
                },
                debuff: {
                    charlotte: true,
                    trigger: {
                        player: ["useCard"],
                    },
                    filter(event, player) {
                        return event.cards.length;
                    },
                    forced: true,
                    popup: false,
                    priority: -100,
                    content() {
                        player.removeSkill("xinxsongqu_used");
                    },
                    mod: {
                        aiValue(player, card, num) {
                            if (get.itemtype(card) == "card" && card.hasGaintag("xinxsongqu")) return -1;
                        },
                        aiUseful() {
                            return lib.skill.xinxsongqu.subSkill.debuff.mod.aiValue.apply(this, arguments);
                        },
                        aiOrder(player, card, num) {
                            if (get.itemtype(card) == "card" && card.hasGaintag("xinxsongqu") && !player.hasSkill("xinxsongqu_used")) {
                                const cards = player.getCards("h", card => card.hasGaintag("xinxsongqu"));
                                //if (cards.length == 1) return num + 10;
                                return num - 10;
                            }
                        },
                    },
                },
            },
        },
        xinxfushen: {
            audio: "ext:永夜之境/audio:2",
            marktext: "生",
            intro: {
                name: "浮生",
                "name2": "生",
                content: "mark",
            },
            trigger: {
                global: "damageSource",
            },
            filter: function (event) {
                return event.source && event.num > 0;
            },
            logTarget: "source",
            locked: true,
            forced: true,
            popup: false,
            content: function () {
                trigger.source.addMark("xinxfushen", trigger.num);
            },
            group: "xinxfushen_draw",
            subSkill: {
                draw: {
                    audio: "ext:永夜之境/audio:2",
                    trigger: {
                        global: "phaseJieshuBegin",
                    },
                    priority: -100,
                    forced: true,
                    filter: function (event, player) {
                        return game.hasPlayer(function (i) {
                            return i.hasMark("xinxfushen");
                        }) && event.player.isAlive();
                    },
                    content: function () {
                        var count = 0;
                        game.hasPlayer(function (i) {
                            var num = i.countMark("xinxfushen");
                            if (num > 0) {
                                count += num;
                                i.removeMark("xinxfushen", num);
                            };
                        });
                        if (count > 0) player.draw(count);
                    },
                    sub: true,
                    sourceSkill: "xinxfushen",
                },
            },
        },
        xinxguizi: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "damageBegin4",
            },
            forced: true,
            usable: 1,
            filter(event, player) {
                return event.source && event.source.hasMark("xinxfushen");
            },
            content() {
                trigger.cancel();
            },
            ai: {
                nodamage: true,
                nofire: true,
                nothunder: true,
                effect: {
                    target(card, player, target, current) {
                        if (get.tag(card, 'damage') && player.hasMark("xinxfushen")) return 'zerotarget';
                    },
                },
            },
        },
        xinxshuangmang: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: ["loseAsyncEnd"],
            },
            filter(event, player) {
                return event.tag && event.tag == "xinxchiyu_tag" && player.hasUseTarget(event.cards[0]);
            },
            locked: true,
            direct: true,
            content() {
                player.chooseUseTarget(trigger.cards[0]).set("logSkill", "xinxshuangmang");
            },
            group: "xinxshuangmang_use",
            subSkill: {
                backup: {
                    charlotte: true,
                },
                use: {
                    audio: "ext:永夜之境/audio:2",
                    enable: ["chooseToUse", "chooseToRespond"],
                    usable: 1,
                    filter(event, player) {
                        if (!player.hasCard((card) => card.hasGaintag("xinxchiyu_tag"), "s")) return false;
                        var cards = [];
                        cards.addArray(lib.inpile.filter(function (i) {
                            return get.type(i) == "basic" || get.type(i) == "trick";
                        }));
                        return cards.filter(function (i) {
                            return lib.filter.filterCard({ name: i }, player, _status.event.getParent());
                        }).length > 0;
                    },
                    chooseButton: {
                        // dialog(event, player) {
                        //var list = get.inpileVCardList(info => info[0] != 'equip').filter(info => event.filterCard({ name: info[2], nature: info[3] }, player, event));
                        dialog(event, player) {
                            var list = [];
                            for (var i = 0; i < lib.inpile.length; i++) {
                                var name = lib.inpile[i];
                                if (name == "sha") {
                                    if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) list.push(["基本", "", "sha"]);
                                    for (var nature of lib.inpile_nature) {
                                        if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) list.push(["基本", "", "sha", nature]);
                                    }
                                } else if (get.type2(name) == "trick" && event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) list.push(["锦囊", "", name]);
                                else if (get.type(name) == "basic" && event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) list.push(["基本", "", name]);
                            }
                            return ui.create.dialog('霜芒', [list, 'vcard']);
                        },
                        filter(button, player) {
                            return get.event().getParent().filterCard({ name: button.link[2] }, player, _status.event.getParent());
                        },
                        check(button) {
                            if (get.event().getParent().type != 'phase') return 1;
                            const player = get.event().player;
                            return player.getUseValue({ name: button.link[2], nature: button.link[3] });
                        },
                        backup(links, player) {
                            return {
                                charlotte: true,
                                filterCard(card) {
                                    return card.hasGaintag("xinxchiyu_tag");
                                },
                                audio: "ext:永夜之境/audio:2",
                                popname: true,
                                check(card) {
                                    return 6 - get.value(card);
                                },
                                position: 'hes',
                                viewAs: { name: links[0][2], nature: links[0][3] },
                                precontent() {

                                },
                            };
                        },
                        prompt(links, player) {
                            return '将一张【羽】当做' + (get.translation(links[0][3]) || '') + get.translation(links[0][2]) + '使用或打出';
                        },
                    },
                    hiddenCard(player, name) {
                        if (player.getStat("skill").xinxshuangmang_use) {
                            return false;
                        }
                        let type = get.type2(name);
                        return (type == "basic" || type == "trick") && player.getCards('s', function (card) {
                            return card.hasGaintag('xinxchiyu_tag')
                        }).length > 0;
                    },
                },
                ai: {
                    fireAttack: true,
                    respondSha: true,
                    respondShan: true,
                    order: 1,
                    result: {
                        player: function (player) {
                            if (_status.event.dying) return get.attitude(player, _status.event.dying);
                            return 1;
                        },
                    },
                },
            },
        },
        xinxchiyu: {
            trigger: {
                player: ["useCard", "respond"],
            },
            audio: "ext:永夜之境/audio:4",
            filter: function (event, player) {
                //   if (event.name == "useCardToTargeted" && event.player == player) return false;
                return get.color(event.card) == "red";
            },
            forced: true,
            content() {
                player.loseToSpecial(get.cards(), 'xinxchiyu_tag');
                player.markSkill("xinxchiyu");
            },
            mod: {
                targetInRange: function (card, player, target) {
                    if (!card.cards) return;
                    for (var i of card.cards) {
                        if (i.hasGaintag("xinxchiyu_tag")) return true;
                    };
                },
                cardUsable: function (card, player, num) {
                    if (!card.cards) return;
                    for (var i of card.cards) {
                        if (i.hasGaintag("xinxchiyu_tag")) return Infinity;

                    };
                },
            },
            marktext: "羽",
            intro: {
                mark(dialog, storage, player) {
                    if (player.hasCard((card) => card.hasGaintag("xinxchiyu_tag"), "s")) {
                        dialog.addAuto(player.getCards('s', function (card) {
                            return card.hasGaintag('xinxchiyu_tag');
                        }));
                    } else dialog.addText("暂无卡牌");
                },
                markcount(storage, player) {
                    return player.getCards('s', function (card) {
                        return card.hasGaintag('xinxchiyu_tag');
                    }).length;
                },
                onunmark(storage, player) {
                    var cards = player.getCards('s', function (card) {
                        return card.hasGaintag('xinxchiyu_tag');
                    });
                    if (cards.length) {
                        player.lose(cards, ui.discardPile);
                        player.$throw(cards, 1000);
                        game.log(cards, '进入了弃牌堆');
                    }
                },
            },
        },
        xinxshiren: {
            audio: "ext:永夜之境/audio:6",
            logAudio: () => ["ext:永夜之境/audio/xinxshiren1.mp3", "ext:永夜之境/audio/xinxshiren2.mp3",
                "ext:永夜之境/audio/xinxshiren3.mp3", "ext:永夜之境/audio/xinxshiren4.mp3"],
            trigger: {
                global: "roundStart",
                //player: ["phaseZhunbeiBegin"],
                source: "damageEnd",
            },
            filter: function (event, player) {
                //var skillList = player.storage.xinxshiren_skillList || [];
                let skillList = player.additionalSkills.xinxshiren || [];
                if (skillList.length >= 3) return false;
                return true;
            },
            forced: true,
            priority: 100,
            usable: 2,
            async content(event, trigger, player) {
                /* const _removeSkill = player.removeSkill;
                player.removeSkill = function (skill, ...args) {
                    if (this.additionalSkills.xinxshiren) {
                        this.additionalSkills.xinxshiren.remove(skill);
                    }
                    return _removeSkill.apply(this, [skill, ...args]);
                }; */
                let list = [];
                if (_status.characterlist) {
                    list = _status.characterlist.slice();
                } else if (_status.connectMode) {
                    list = game.charactersOL();
                } else {
                    list = game.getCharacters(true).map(info => info[0]);
                }
                const players = game.players.concat(game.dead);
                for (let i = 0; i < players.length; i++) {
                    list.remove(players[i].name);
                    list.remove(players[i].name1);
                    list.remove(players[i].name2);
                }
                //list = list.filter(name => !xinx1Characters.includes(name) && !xinx2Characters.includes(name)); 
                list = list.filter(name => {
                    const isXinx1 = lib.characterPack['xinx1'] && lib.characterPack['xinx1'][name];
                    const isXinx2 = lib.characterPack['xinx2'] && lib.characterPack['xinx2'][name];
                    const isXinxfenyu = lib.characterPack['xinxfenyu'] && lib.characterPack['xinxfenyu'][name];
                    const isXinxhuaijiu = lib.characterPack['xinxhuaijiu'] && lib.characterPack['xinxhuaijiu'][name];
                    return !isXinx1 && !isXinxfenyu && !isXinxhuaijiu && !isXinx2;
                });
                const filter = skill => {
                    //改用静态翻译判断，避免执行带intro技能的动态描述（如dcranlv中storage为undefined时报错）
                    const translation = lib.translate[skill + "_info"];
                    if (!translation) return false;
                    const info = get.info(skill);
                    if (player.hasSkill(skill, null, null, false)) {
                        return false;
                    }
                    return info && !info.zhuSkill && !info.hiddenSkill && !info.charlotte;
                };
                list = list.filter(name => (lib.character[name][3] || []).some(filter));
                if (!list.length) return;
                /* const skillList = {};
                for (const name of list.randomGets(5)) skillList[name] = (lib.character[name][3] || []).filter(filter); */
                list = list.randomGets(5);
                const skillMap = {};
                for (const name of list) {
                    skillMap[name] = (lib.character[name][3] || []).filter(filter);
                }

                if (!Object.keys(skillMap).length) return;

                const result = await player
                    .chooseButton(
                        [
                            [["识人：请选择获得其中一个技能"], "addNewRow"],
                            [
                                dialog => {
                                    const { list, skillMap } = get.event();
                                    // 算出来需要多少列，最多等于抽取武将的数量（5列）
                                    const column = list.length;
                                    if (column > 4) {
                                        dialog.css({
                                            width: "100%",
                                            left: 0,
                                        });
                                    }
                                    // 创建一个 Grid 容器
                                    const contentx = ui.create.div(".content", dialog.content);
                                    contentx.css({
                                        display: "grid",
                                        gridTemplateColumns: `repeat(${column}, 1fr)`,
                                        width: "fit-content",
                                        margin: "auto",
                                    });
                                    // 遍历武将，垂直排列武将头像和技能
                                    for (const i of list) {
                                        const div = ui.create.div(".buttons", contentx);
                                        // 添加武将头像
                                        const button = ui.create.button(i, "character", div);
                                        const skills = skillMap[i];

                                        // 设置为垂直居中布局
                                        div.css({
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                        });

                                        // 强制显示武将头像，不让其变灰
                                        button.style.setProperty("opacity", "1", "important");

                                        if (skills.length) {
                                            // 创建该武将下方的技能按钮
                                            const buttons = ui.create.buttons(
                                                skills.map(s => [s, get.translation(s)]),
                                                "tdnodes",
                                                div
                                            );
                                            // 只有技能按钮被加到 dialog.buttons 里，武将头像是点不了的
                                            dialog.buttons = dialog.buttons.concat(buttons);
                                        }
                                    }
                                },
                                "handle",
                            ],
                        ],
                        [1, 1],
                        true
                    )
                    .set("list", list)
                    .set("skillMap", skillMap)
                    .set("ai", button => {
                        const skill = button.link;
                        return get.skillRank(skill, "inout");
                    })
                    .forResult();
                if (result.links?.length) {
                    const links = result.links;
                    await player.addAdditionalSkills(event.name, links, true);
                    for (const link of links) {
                        player.flashAvatar('xinxshiren', link);
                    }
                }
                /* if (Object.keys(skillList).length) {
                    const next = player.chooseButton(3, ["识人：获得其中一个技能", [Object.keys(skillList), "character"]], true, [1, 1]);
                    next.set("skillList", skillList);
                    next.set("processAI", function () {
                        const map = get.event().skillList;
                        return {
                            links: Object.values(map).flat().randomGets(2),
                            bool: true,
                        };
                    });
                    next.set("custom", {
                        replace: {
                            button(button) {
                                if (!_status.event.isMine()) return;
                                if (button.classList.contains("selectable") == false) return;
                                const dialog = get.event().dialog;
                                const nodes = Array.from(dialog.content.childNodes[1].childNodes);
                                if (nodes.includes(button)) {
                                    if (button.classList.contains("selected")) {
                                        button.classList.remove("selected");
                                        while (dialog.content.childElementCount > 2) dialog.content.removeChild(dialog.content.lastChild);
                                        dialog.buttons.splice(nodes.length);
                                        ui.update();
                                    } else {
                                        const node = nodes.find(node => node.classList.contains("selected"));
                                        if (node) {
                                            node.classList.remove("selected");
                                            while (dialog.content.childElementCount > 2) dialog.content.removeChild(dialog.content.lastChild);
                                            dialog.buttons.splice(nodes.length);
                                            ui.update();
                                        }
                                        button.classList.add("selected");
                                        dialog.add([get.event().skillList[button.link].map(value => [value, get.translation(value)]), "tdnodes"]);
                                        dialog.buttons.forEach(function (button) {
                                            if (ui.selected.buttons.some(value => value.link == button.link)) button.classList.add("selected");
                                        });
                                        game.check();
                                    }
                                } else {
                                    if (button.classList.contains("selected")) {
                                        ui.selected.buttons.remove(button);
                                        button.classList.remove("selected");
                                        if (_status.multitarget || _status.event.complexSelect) {
                                            game.uncheck();
                                            game.check();
                                        }
                                    } else {
                                        button.classList.add("selected");
                                        ui.selected.buttons.add(button);
                                    }
                                    const custom = get.event().custom;
                                    if (custom && custom.add && custom.add.button) custom.add.button();
                                }
                                game.check();
                                nodes.forEach(button => button.classList.add("selectable"));
                            },
                            window() {
                                const dialog = get.event().dialog;
                                const node = dialog.content.childNodes[1];
                                const selected = Array.from(node.childNodes).find(node => node.classList.contains("selected"));
                                if (selected) {
                                    selected.classList.remove("selected");
                                    while (dialog.content.lastChild != node) dialog.content.removeChild(dialog.content.lastChild);
                                    dialog.buttons.splice(node.childElementCount);
                                }
                                game.uncheck();
                                game.check();
                                ui.update();
                            },
                        },
                        add: next.custom.add,
                    });
                    const { links } = await next.forResult();
                    await player.addAdditionalSkills(event.name, links, true);
                    for (const link of links) {
                        player.flashAvatar('xinxshiren', link);
                    } */
                /* if (!player.storage.xinxshiren_skillList) { player.storage.xinxshiren_skillList = []; }
                player.storage.xinxshiren_skillList = player.storage.xinxshiren_skillList.concat(links); */
                //}
            },
            group: ["xinxshiren_lose", "xinxshiren_ch"],
            subSkill: {
                lose: {
                    audio: "xinxshiren",
                    logAudio: () => ["ext:永夜之境/audio/xinxshiren5.mp3", "ext:永夜之境/audio/xinxshiren6.mp3",],
                    trigger: {
                        //player: "phaseEnd"
                        global: 'roundEnd'
                    },
                    filter(event, player) {
                        let skillList = player.additionalSkills.xinxshiren;
                        return skillList?.length > 0;
                    },
                    async cost(event, trigger, player) {
                        const skills = player.additionalSkills.xinxshiren;
                        if (skills.length === 0) {
                            event.result = { bool: false, cost_data: [] };
                            return;
                        }
                        const list = [];
                        for (const skill of skills) {
                            list.push([skill, '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">【' + get.translation(skill) + "】</div><div>" + lib.translate[skill + "_info"] + "</div></div>"]);
                        }
                        const next = player.chooseButton(["识人：你可以失去任意个技能", [list, "textbutton"]], [1, Infinity]);
                        next.set("ai", button => {
                            const skill = button.link;
                            let skillsCopy = skills.slice(0);
                            const prioritySkills = get.info("xinxshiren").prioritySkills || [];
                            skillsCopy.removeArray(prioritySkills);
                            if (skillsCopy.length < 6) return 0;
                            if (skillsCopy.includes(skill)) return 2;
                            return Math.random();
                        })
                        next.set("skills", skills);
                        //const { result } = await next;
                        const result = await next.forResult();
                        console.log("Cost method result:", result);
                        if (result.bool && result.links?.length) {
                            event.result = {
                                bool: result.bool,
                                cost_data: result.links,
                            };
                        } else {
                            event.result = { bool: false, cost_data: [] };
                        }
                    },
                    async content(event, trigger, player) {
                        player.changeSkills([], event.cost_data).set("$handle", (player, addSkills, removeSkills) => {
                            game.log(
                                player,
                                "失去了技能",
                                ...removeSkills.map(i => {
                                    return "#g【" + get.translation(i) + "】";
                                })
                            );
                            player.removeSkill(removeSkills);
                            player.draw(removeSkills.length);
                            const additionalSkills = player.additionalSkills.xinxshiren;
                            additionalSkills.removeArray(removeSkills);
                            if (!additionalSkills.length) { delete player.additionalSkills.xinxshiren; }
                        });
                    }
                },
                ch: {
                    trigger: {
                        player: "changeSkillsAfter",
                    },
                    forced: true,
                    silent: true,
                    popup: false,
                    filter: function (event, player) {
                        return event.removeSkills && event.removeSkills.length > 0 && player.additionalSkills.xinxshiren.length;
                    },
                    async content(event, trigger, player) {
                        const storageSkills = player.additionalSkills.xinxshiren;
                        const removedSkills = trigger.removeSkills;

                        let hasChanged = false;
                        for (const skill of removedSkills) {
                            if (storageSkills.includes(skill)) {
                                storageSkills.remove(skill);
                                hasChanged = true;
                                game.log(player, '的识人记录中移除了技能', '#g【' + get.translation(skill) + '】');
                            }
                        }
                        if (hasChanged && storageSkills.length === 0) {
                            delete player.additionalSkills.xinxshiren;
                        }
                    },
                },
            }
        },
        xinxqianqiu:
        {

            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "damageBegin4",
            },
            locked: true,
            forced: true,
            filter: function (event) {
                return !event.card || !event.cards || !event.cards.length;
            },
            content: function () {
                trigger.cancel();
            },
            mod: {
                targetEnabled: function (card, player, target) {
                    if (get.type(card) == 'delay') {
                        return false;
                    }
                },
            }
        },
        xinxzhuoshao: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: "phaseZhunbeiBefore",
            },
            direct: true,
            filter: function (event, player) {
                return event.player.countMark("xinxzhuoshao") > 0;
            },
            async content(event, trigger, player) {
                const target = trigger.player;
                await target.removeMark(("xinxzhuoshao"), 1);
                //  if (!target.countMark("xinxzhuoshao")) await target.removeSkill("xinxzhuoshao");

                const attitude = get.attitude(player, target);

                // 根据态度选择不同的选项
                let choiceIndex;
                if (attitude > 0) {
                    choiceIndex = 1;
                } else {
                    choiceIndex = 0;
                }
                const list = ['令其受伤', '令其摸牌']
                const result = await player.chooseControl(list).set('prompt', get.skillTranslation(event.name) + ':请选择一项')
                    .set('ai', () => choiceIndex)
                    .set('choiceList', ["令" + get.translation(target.name) + "受到1点火焰伤害", "令" + get.translation(target.name) + "摸一张牌"])
                    .forResult();
                switch (result.control) {
                    case '令其受伤':
                        player.logSkill("xinxzhuoshao", target);
                        await target.damage("fire", 1, "nosource");
                        break;
                    case '令其摸牌':
                        player.logSkill("xinxzhuoshao", target);
                        await target.draw();
                        break;
                }
            },
            group: "xinxzhuoshao_add",
            subSkill: {
                add: {
                    trigger: {
                        global: "damageEnd",
                    },
                    audio: "ext:永夜之境/audio:2",
                    forced: true,
                    filter: function (event, player) {
                        return event.player.countMark("xinxzhuoshao") > 0;
                    },
                    // usable:1,
                    content: function () {
                        trigger.player.addMark("xinxzhuoshao", trigger.num);
                        player.draw();
                        // trigger.source.draw(trigger.num);
                    },
                    sub: true,
                },
            },
            onremove: true,
            marktext: "灼",
            intro: {
                "name2": "灼",
                content: "mark",
            },

        },





        xinxcangyan:
        {
            trigger: {
                player: ["gainEnd", "loseEnd"],
            },
            direct: true,
            locked: true,
            init(player, skill) {
                player.storage[skill] = [];
            },
            intro: {
                content(event, player) {
                    let storage = player.storage.xinxcangyan;
                    return `·本回合已使用的花色：${get.translation(storage)}`;
                },
            },
            filterx: function (suit, player) {

                switch (suit) {
                    case 'spade': return game.hasPlayer(function (current) {
                        return current != player && current.countCards("h");
                    });
                    case 'club': return game.hasPlayer(function (current) {
                        return current != player && current.countGainableCards(player, "ej");
                    });
                    case 'heart': return player.isDamaged();
                    case 'diamond': return game.hasPlayer(function (current) {
                        return current != player;
                    });
                };
                return false;
            },
            filter: function (event, player) {

                var filterx = lib.skill.xinxcangyan.filterx;
                if (event.name == "useCard") {
                    return filterx(event.card.suit, player);
                } else {
                    if (event.cards && event.cards.length > 0) {
                        for (var i of event.cards) {
                            var suit = get.suit(i);
                            var bool = filterx(suit, player);
                            if (bool) return true;
                        };
                    };
                };

                return false;
            },
            audio: "ext:永夜之境/audio:6",
            content: function () {
                "step 0"
                if (!player.storage.xinxcangyan) {
                    player.storage.xinxcangyan = [];
                }
                event.suit_spade = 0;
                event.suit_club = 0;
                event.suit_heart = 0;
                event.suit_diamond = 0;
                if (trigger.name == "useCard") event["suit_" + get.suit(trigger.card)]++;
                else {
                    for (var i of trigger.cards) {
                        event["suit_" + get.suit(i)]++;
                    };
                };
                "step 1"
                if (event.suit_diamond > 0) {
                    event.suit_diamond--;
                    player.storage.xinxcangyan.push(get.suit(trigger.card));
                    var target = game.filterPlayer(function (current) {
                        return current != player;
                    }).randomGet();
                    if (target) {
                        player.logSkill("xinxcangyan", target);
                        target.addMark("xinxzhuoshao");

                        if (event.suit_diamond) event.redo();
                    };
                };

                "step 2"
                if (event.suit_heart) {
                    event.suit_heart--;
                    if (player.isDamaged()) {
                        player.logSkill("xinxcangyan");
                        player.recover();
                        player.storage.xinxcangyan.push(get.suit(trigger.card));
                        if (event.suit_heart) event.redo();
                    };
                };
                "step 3"
                if (event.suit_spade) {
                    event.suit_spade--;

                    var target = game.filterPlayer(function (current) {
                        return current != player && current.countCards("h");
                    }).randomGet();
                    if (target) {
                        player.logSkill("xinxcangyan", target);
                        target.chooseToDiscard("h", true);
                        player.storage.xinxcangyan.push(get.suit(trigger.card));
                        if (event.suit_spade) event.redo();
                    };
                };
                "step 4"
                if (event.suit_club) {
                    event.suit_club--;
                    var target = game.filterPlayer(function (current) {
                        return current != player && current.countGainableCards(player, "je");
                    }).randomGet();
                    if (target) {
                        player.logSkill("xinxcangyan", target);
                        var card = target.getCards("je", function (card) {
                            return lib.filter.canBeGained(card, player, target);
                        }).randomGet();
                        if (card) player.gain(card, target, 'giveAuto', 'bySelf');
                        player.storage.xinxcangyan.push(get.suit(trigger.card));
                        if (event.suit_club) event.redo();
                    };
                };
            },

            group: "xinxcangyan_remove",
            subSkill: {

                remove: {
                    audio: false,
                    charlotte: true,
                    silent: true,
                    trigger: {
                        player: "phaseAfter",
                    },
                    lastDo: true,
                    async content(event, trigger, player) {
                        if (!player.storage.xinxcangyan) {
                            player.storage.xinxcangyan = [];
                        } else {
                            delete player.storage.xinxcangyan
                        };
                    },
                    sub: true,
                    sourceSkill: "xinxcangyan",
                    forced: true,
                    popup: false,
                    "_priority": 1,




                },

            }


        },

        xinxtianzhi: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "phaseJieshuBegin",
            },
            forced: true,
            content() {
                'step 0'
                var dialog = [get.prompt('xinxtianzhi')]; list1 = player.getStorage('xinxtianzhi'), list2 = lib.inpile.filter(function (i) {
                    return ["trick", "basic"].contains(get.type(i, false)) && !list1.contains(i);
                });
                if (list1.length) {
                    dialog.push('<div class="text center">已记录</div>');
                    dialog.push([list1, 'vcard']);
                }
                if (list2.length) {
                    dialog.push('<div class="text center">未记录</div>');
                    dialog.push([list2, 'vcard']);
                };
                if (list1.length < 10) {
                    var list = [];
                    for (var i = 0; i < 1; i++) {
                        var cardx = get.cardPile2(function (card) {
                            return get.type(card) == 'basic' && !list.includes(card)
                        });
                        if (cardx) list.push(cardx);
                    }
                    if (list.length) player.gain(list, 'draw');
                }
                else {
                    var list = [];
                    for (var i = 0; i < 2; i++) {
                        var cardx = get.cardPile2(function (card) {
                            return get.type(card) == 'basic' && !list.includes(card)
                        });
                        if (cardx) list.push(cardx);
                    }
                    if (list.length) player.gain(list, 'draw')
                };
                'step 1'
                if (result.bool) {
                    player.logSkill('xinxtianzhi');
                    var name = result.links[0][2];
                    player.markAuto('xinxtianzhi', [name]);
                    game.log(player, '向“天智”记录中添加了', '#y' + get.translation(name));
                    game.delayx();
                };
            },
            onremove: true,
            marktext: "➕",
            intro: {
                markcount(storage, player) {
                    return (storage || []).length;
                },
                mark(dialog, storage, player) {
                    dialog.css({ width: "50%" });
                    if (get.is.phoneLayout()) {
                        dialog.classList.add("fullheight");
                    }
                    dialog.addText('<div class="text center" style="font-size:18px; font-weight:bold; padding:5px; margin-top:15px; border-bottom:1px solid rgba(128,128,128,0.3)">🎴已用即时牌</div>');

                    const allCards = lib.inpile.filter(name => {
                        const type = get.type(name);
                        return type === "basic" || type === "trick";
                    });
                    const recorded = storage || [];
                    if (allCards.length) {
                        // 将所有目标牌画到面板上
                        dialog.addSmall([allCards, 'vcard']);
                        // 遍历刚刚画上去的所有卡牌UI节点（存放在 dialog.buttons 里）
                        dialog.buttons.forEach(btn => {
                            // 生成 vcard 时，牌名信息通常存放在 btn.link 中
                            let cardName = '';
                            if (typeof btn.link === 'string') {
                                cardName = btn.link;
                            } else if (btn.link && btn.link.name) {
                                cardName = btn.link.name;
                            } else if (Array.isArray(btn.link)) {
                                cardName = btn.link[2]; // vcard 的标准底层结构: [suit, number, name]
                            }
                            //根据是否收集，赋予不同的视觉样式
                            if (recorded.includes(cardName)) {
                                btn.style.opacity = '1';
                                btn.style.filter = 'none';
                                btn.style.boxShadow = '0 0 8px rgba(255, 215, 0, 0.8)';
                            } else {
                                // 【未解锁】：半透明、全黑白滤镜、降低亮度
                                btn.style.opacity = '0.5';
                                //btn.style.filter = 'grayscale(100%) brightness(0.6)'; 
                                btn.style.boxShadow = 'none';
                            }
                        });
                    }
                    else {
                        dialog.addText('<div class="text center" style="opacity:0.6">暂无卡牌</div>');
                    }
                },
            },
            group: ["xinxtianzhi_use", "xinxtianzhi_count"],
            subSkill: {
                use: {
                    audio: "ext:永夜之境/audio:2",
                    trigger: {
                        global: "useCardAfter",
                    },
                    filter(event, player) {
                        return player.hasUseTarget(event.card.name) && player.getStorage('xinxtianzhi').contains(event.card.name) && event.player != player;
                    },
                    forced: true,
                    usable: 1,
                    content() {
                        "step 0"
                        player.chooseUseTarget
                            (get.prompt('xinxtianzhi'), "视为使用一张【" + get.translation(trigger.card.name) + "】",
                                { name: trigger.card.name, nature: trigger.card.nature, isCard: true }, false, 'nodistance');
                        "step 1"
                        if (!result.bool) player.storage.counttrigger.xinxtianzhi_use--;
                    },
                    sub: true,
                },
                count: {
                    trigger: {
                        player: "useCard1",
                    },
                    forced: true,
                    charlotte: true,
                    popup: false,
                    firstDo: true,
                    filter(event, player) {
                        //  return!player.getStorage('xinxtianzhi').contains(event.card.name);
                        return get.type(event.card) != 'equip' && get.type(event.card) != 'delay' && !player.getStorage('xinxtianzhi').contains(event.card.name);
                    },
                    content() {
                        trigger.xinxtianzhi_counted = true;
                        player.markAuto('xinxtianzhi', [trigger.card.name]);
                    },
                },
            },
        },
        xinxshisheng: {
            audio: "ext:永夜之境/audio:2",
            usable: 1,
            enable: "chooseToUse",
            locked: true,
            filter(event, player) {
                let storage = player.getStorage("xinxtianzhi");
                if (!storage.length) return false;
                let storage2 = player.getStorage("xinxtianzhi_used");
                return storage.some(name => {
                    return !storage2.includes(name) && event.filterCard(get.autoViewAs({ name }, "unsure"), player, event);
                });
            },
            hiddenCard(player, name) {
                let list = player.getStorage("xinxtianzhi");
                if (player.getStorage("xinxtianzhi_used").includes(name)) return false;
                return list.includes(name) && !player.hasSkill("xinxshisheng2");
            },
            chooseButton: {
                dialog(event, player) {
                    let list = [];
                    for (let name of player.storage.xinxtianzhi) {
                        if (name == "sha") {
                            if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) list.push(["基本", "", "sha"]);
                            for (let nature of lib.inpile_nature) {
                                if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) list.push(["基本", "", "sha", nature]);
                            }
                        } else if (get.type2(name) == "trick" && event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) list.push(["锦囊", "", name]);
                        else if (get.type(name) == "basic" && event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) list.push(["基本", "", name]);
                    }
                    return ui.create.dialog("十胜", [list, "vcard"]);
                },
                filter(button, player) {
                    let card = { name: button.link[2], storage: { xinxtianzhi: true } };
                    // if (player.getStorage("xinxtianzhi_used").includes(card.name)) return false;
                    return _status.event.getParent().filterCard(get.autoViewAs(card, "unsure"), player, _status.event.getParent());
                },
                check(button) {
                    if (_status.event.getParent().type != "phase") return 1;
                    let player = _status.event.player;
                    if (["wugu", "zhulu_card", "yiyi", "lulitongxin", "lianjunshengyan", "diaohulishan"].includes(button.link[2])) return 0;
                    return player.getUseValue({
                        name: button.link[2],
                        nature: button.link[3],
                    });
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
                        position: "hse",
                        viewAs: {
                            name: links[0][2],
                            nature: links[0][3],
                        },
                        precontent() {
                            player.logSkill("xinxshisheng");
                            event.getParent().addCount = false;
                            delete event.result.skill;
                            player.addTempSkill("xinxshisheng2");
                            player.tempBanSkill("xinxshisheng");
                        },
                    };
                },
                prompt(links, player) {
                    return '视为使用' + (get.translation(links[0][3]) || "") + get.translation(links[0][2]);
                },
            },
            mod: {
                targetInRange(card) {
                    if (card.storage && card.storage.xinxtianzhi) return true;
                },
                cardUsable(card, player) {
                    if (card.storage && card.storage.xinxtianzhi) return Infinity;
                },
            },
            ai: {
                order: 4,
                result: {
                    player(player) {
                        if (_status.event.dying) return get.attitude(player, _status.event.dying);
                        return 1;
                    },
                },
                threaten: 2,
            },
            subSkill: {
                used: {
                    charlotte: true,
                    onremove: true,
                    intro: {
                        content: "已使用过$",
                    },
                },
            },
            "_priority": 0,
        },
        xinxshisheng2: {
            forced: true,
            charlotte: true,
            popup: false,
        },

        dz_xing_bugui: {
            trigger: {
                player: "phaseJieshuBegin",
            },
            audio: "ext:永夜之境/audio:2",

            filter: function () {
                return game.countPlayer(function (current) {
                    return current.getExpansions('dz_xing_beifa_mark').length > 0;
                }) > 1;
            },
            // juexingji:true,
            locked: true,
            forced: true,
            // skillAnimation:true,
            //  animationColor:"fire",
            logTarget: function () {
                return game.filterPlayer(function (current) {
                    return current.getExpansions('dz_xing_beifa_mark').length > 0;
                });
            },
            content: function () {
                "step 0"
                // player.awakenSkill('dz_xing_bugui');
                player.$fullscreenpop("不归", "orange");
                event.map = {};
                "step 1"

                player.gainMaxHp();
                player.recover();
                var targets = game.filterPlayer(function (current) {
                    return current.getExpansions('dz_xing_beifa_mark').length > 0;
                });
                event.targets = targets;
                for (var i of targets) {
                    var id = i.playerid;
                    var cards = i.getExpansions('dz_xing_beifa_mark');
                    event.map[id] = cards.length;
                    i.loseToDiscardpile(cards);
                    player.$gain2(card);
                    player.gain(cards);
                };
                "step 2"
                game.delay();
                for (var i of targets) {
                    var id = i.playerid;
                    i.damage(event.map[id], "nocard");
                };
            },
            "audioname2": {
                "key_shiki": "xqianqiu",
            },
            "_priority": 100,
        },
        dz_xing_beifa: {
            trigger: {
                source: "damageBegin1",
            },
            audio: "ext:永夜之境/audio:2",
            locked: true,
            forced: true,
            derivation: "dz_xing_beini",
            filter: function (event, player) {
                return event.player != player && event.player.countCards("he");
            },
            logTarget: "player",
            content: function () {
                "step 0"
                trigger.player.chooseCard("北伐：选择一张牌置于武将牌上称为“伐”", "he", true);
                "step 1"
                if (result.cards) {
                    trigger.player.addToExpansion(result.cards, trigger.player, 'give').gaintag.add('dz_xing_beifa_mark');
                };
                trigger.player.addSkill("dz_xing_beini");
            },
            group: "dz_xing_beifa_gain",
            subSkill: {
                gain: {
                    trigger: {
                        player: "useCardToPlayer",
                    },
                    direct: true,
                    filter: function (trigger, player) {

                        return trigger.target.getExpansions('dz_xing_beifa_mark').length > 0;

                    },
                    content: function () {

                        player.draw();



                    },
                    sub: true,
                    "_priority": 0,
                    sourceSkill: "dz_xing_beifa",
                },
                mark: {
                    marktext: "伐",
                    intro: {
                        name: "伐",
                        content: "expansion",
                        markcount: "expansion",
                    },
                    charlotte: true,
                    onremove: function (player, skill) {
                        var cards = player.getExpansions(skill);
                        if (cards.length) player.loseToDiscardpile(cards);
                    },
                    sub: true,
                    "_priority": 0,
                    sourceSkill: "dz_xing_beifa",
                },
            },
            "_priority": 0,
        },
        dz_xing_quanxiang: {
            enable: "phaseUse",
            audio: "ext:永夜之境/audio:2",
            usable: 1,
            locked: true,
            filterTarget: function (card, player, target) {
                return target != player;
            },
            content: function () {
                "step 0"
                var cards = target.getExpansions('dz_xing_beifa_mark');
                var num = cards.length;
                if (cards.length) {
                    target.chooseCardButton('将所有“伐”置入弃牌堆', num, cards, true);
                    player.$gain2(card);
                    player.gain(cards);
                } else {
                    target.damage("nocard");
                    event.finish();
                };
                "step 1"
                target.loseToDiscardpile("nocard");
                target.damage(result.links.length, "nocard");
                // result.links
            },
            ai: {
                damage: true,
                order: 8,
                result: {
                    target: function (player, target) {
                        if (!ui.selected.cards.length) {
                            if (player.hp < 2) return 0;
                            if (player.hp == 2 && target.hp >= 2) return 0;
                            if (target.hp > player.hp) return 0;
                        };
                        return get.damageEffect(target, player);
                    },
                },
            },
        },
        dz_xing_beini: {
            trigger: {
                global: "phaseJieshuBegin",
            },
            audio: "ext:永夜之境/audio:2",
            filter: function (event, player) {
                var targets = game.filterPlayer(function (current) {
                    return current != player && current.hasSkill('dz_xing_beifa');
                });
                return player.hasHistory("sourceDamage", () => true) && targets.length > 0;
            },
            locked: true,
            forced: true,
            content: function () {
                "step 0"
                var targets = game.filterPlayer(function (current) {
                    return current != player && current.hasSkill('dz_xing_beifa');
                });
                if (targets.length == 1) {
                    event.target = targets[0];
                    player.chooseCard('h', '悖逆：将一张手牌交给' + get.translation(targets) + '否则失去一点体力');
                }
                else player.chooseCardTarget({
                    prompt: '悖逆：将一张手牌交给' + get.translation(targets) + '中的一名角色' + '否则失去一点体力',
                    filterCard: true,
                    position: 'h',
                    targets: targets,
                    filterTarget: function (card, player, target) {
                        return _status.event.targets.contains(target);
                    },
                });
                "step 1"
                event.count = 1;
                if (target.hp < target.maxHp) {
                    trigger.player.line(player, 'green');
                } else {
                    trigger.player.line(player, 'green');
                }
                if (result.bool) {
                    if (!target) target = result.targets[0];
                    player.line(target);
                    target.gain(result.cards, player, 'giveAuto');
                    target.draw();
                } else player.loseHp();
            },
            "_priority": 0,
        },
        xinxyice: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "loseAfter",
                global: ["cardsDiscardAfter", "loseAsyncAfter"],
            },
            filter(event, player) {
                if (event.name === "cardsDiscard") {
                    const evt2 = event.getParent();
                    if (evt2.name !== "orderingDiscard" || !evt2.relatedEvent || evt2.relatedEvent.player !== player || !["useCard", "respond"].includes(evt2.relatedEvent.name)) {
                        return false;
                    }
                    return event.cards.filterInD("d").length > 0;
                }
                if (event.type !== "discard") {
                    return false;
                }
                const evt = event.getl(player);
                return evt.cards2 && evt.cards2.filterInD("d").length > 0;
            },
            forced: true,
            async content(event, trigger, player) {
                const relatedEvent = trigger.getParent().relatedEvent;
                if (trigger.name === "discard" && !trigger.delay || relatedEvent && relatedEvent.name === "respond") {
                    await game.delayx();
                }
                let discardedCards;
                if (trigger.getl) {
                    discardedCards = trigger.getl(player).cards2.filterInD("d");
                } else {
                    discardedCards = trigger.cards.filterInD("d");
                }
                let result;
                if (discardedCards.length === 1) {
                    result = { bool: true, links: discardedCards };
                } else {
                    const dialog = ["遗策：选择要放置的卡牌", '<div class="text center">（从左到右为从旧到新，后选择的后置入）</div>', discardedCards];
                    const expansionCards = player.getExpansions("xinxyice");
                    expansionCards.reverse();
                    if (expansionCards.length) {
                        dialog.push('<div class="text center">原有“策”</div>');
                        dialog.push(expansionCards);
                    }
                    result = await player.chooseButton(dialog, true, "allowChooseAll", discardedCards.length).set("filterButton", (button) => _status.event.cards.includes(button.link)).set("cards", discardedCards).forResult();
                }
                const expansionEvent = player.addToExpansion(result.links, "gain2");
                expansionEvent.gaintag.add("xinxyice");
                await expansionEvent;
                const storage = player.getExpansions("xinxyice");
                let matchedCards;
                for (const [startIndex, startCard] of storage.entries()) {
                    const followingCards = storage.slice(startIndex + 1).reverse();
                    for (const [reverseIndex, endCard] of followingCards.entries()) {
                        if (get.number(startCard) !== get.number(endCard)) {
                            continue;
                        }
                        const endIndex = storage.length - 1 - reverseIndex;
                        matchedCards = storage.splice(startIndex, endIndex - startIndex + 1);
                        break;
                    }
                    if (matchedCards) {
                        break;
                    }
                }
                if (!matchedCards) {
                    return;
                }
                const edgeCards = [matchedCards.shift(), matchedCards.pop()];
                if (matchedCards.length) {
                    await player.gain(matchedCards, "gain2");
                }
                const arrangeResult = await player.chooseButton(["将一张牌置于牌堆顶，将另一张牌置于牌堆底", edgeCards], true).forResult();
                const loseEvent = player.lose(edgeCards, ui.cardPile).set("topper", arrangeResult.links[0]);
                loseEvent.insert_index = (event2, card) => card === event2.topper ? ui.cardPile.firstChild : null;
                //const canDamage = !_status.dying.length;
                await loseEvent;
                /* if (!canDamage) {
                    return;
                } */
                const targetResult = await player.chooseTarget("对一名角色造成1点伤害", true).
                    set("ai", (target2) => get.damageEffect(target2, _status.event.player, _status.event.player)).forResult();
                if (targetResult.bool) {
                    const target2 = targetResult.targets[0];
                    player.line(target2);
                    await target2.damage("nocard");
                    await player.draw();
                }
            },
            onremove(player, skill) {
                const cards2 = player.getExpansions(skill);
                if (cards2.length) {
                    player.loseToDiscardpile(cards2);
                }
            },
            marktext: "策",
            intro: {
                content: "expansion",
                markcount: "expansion",
            },
        },
        xinxwansha: {
            audio: "ext:永夜之境/audio:2",
            global: "xinxwansha2",
            trigger: {
                global: "dying",
            },
            forced: true,
            preHidden: true,
            filter: function (event, player, name) {
                return _status.currentPhase == player && event.player != player;
            },
            content: function () { },
        },
        xinxwansha2: {
            mod: {
                cardSavable(card, player) {
                    const target = _status.currentPhase;
                    if (!target?.isIn()) return;
                    if ((target.hasSkill('xinxwansha')) && target != player) {
                        if (get.type(card) == "basic") return false;
                    }
                },
                cardEnabled(card, player) {
                    return lib.skill.xinxwansha2.mod.cardSavable.apply(this, arguments);
                },
            },
        },
        xinxpanzhi: {
            trigger: {
                player: "phaseZhunbeiBegin",
            },
            audio: "ext:永夜之境/audio:2",
            forced: true,
            async content(event, trigger, player) {
                let cards = [];
                if (!player.storage.xinxfuhan) {
                    const num = Math.min(5, player.hp);
                    cards = get.cards(num);
                } else {
                    cards = get.cards(3);
                }
                game.cardsGotoOrdering(cards);
                while (cards.some(card => player.hasUseTarget(card))) {
                    if (cards.length > 0) {
                        const result = await player.chooseButton([
                            `使用其中一张牌`,
                            cards
                        ]).set('filterButton', button => {
                            return get.event().player.hasUseTarget(button.link);
                        })
                            .set("ai", button => {
                                return get.event().player.getUseValue(button.link);
                            }).forResult();
                        if (result.bool) {
                            const selectedCard = result.links[0];
                            player.$gain2(selectedCard, false);
                            await game.delayx();
                            await player.chooseUseTarget(selectedCard, true, false);
                            cards.remove(selectedCard);
                        } else {
                            break;
                        }
                    }
                }
                if (cards.length > 0) {
                    player.gain(cards, 'gain2');
                }
                if (!player.storage.xinxfuhan) {
                    player.loseHp();
                }
            },
            priority: 10,
        },
        xinxlinyou: {
            audio: "ext:永夜之境/audio:12",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxlinyou" + index + ".mp3" : 2),
            trigger: {
                player: ["useCard", "respond"],
            },
            usable: 1,
            popup: false,
            filter: function (event) {
                return event.card.name == 'shan' || event.card.name == 'wuxie' || get.type(event.card) == 'equip' || get.type(event.card) == 'delay';
            },
            async cost(event, trigger, player) {
                event.result = await player.chooseTarget('麟佑：是否对一名其他角色造成1点伤害', function (card, player, target) {
                    return player !== target;
                })
                    .set("ai", target => {
                        const player = get.player();
                        return get.damageEffect(target, player, player);
                    }).forResult();
            },
            async content(event, trigger, player) {
                const target = event.targets[0];
                player.$fullscreenpop("麟佑", "fire");
                player.logSkill("xinxlinyou", target, null, null, [get.rand(1, 2)]);
                await target.damage();
            },
            group: ["xinxlinyou_tao", "xinxlinyou_sha", "xinxlinyou_sg", "xinxlinyou_da", "xinxlinyou_wt"],
            subSkill: {
                tao: {
                    audio: "xinxlinyou",
                    logAudio: () => ["ext:永夜之境/audio/xinxlinyou3.mp3", "ext:永夜之境/audio/xinxlinyou4.mp3"],
                    trigger: {
                        player: "useCard",
                    },
                    usable: 1,
                    forced: true,
                    filter(event) {
                        return event.card.name == 'tao' || event.card.name == 'jiu';
                    },
                    content() {
                        trigger.card.name == 'tao' ? player.gainMaxHp() : player.recover();
                    },
                    sub: true,
                    "_priority": 1,
                    sourceSkill: "xinxlinyou",
                },
                sha: {
                    audio: "xinxlinyou",
                    trigger: {
                        player: "useCard",
                    },
                    usable: 1,
                    popup: false,
                    filter: function (event) {
                        return event.card.name == 'sha';
                    },
                    async cost(event, trigger, player) {
                        //let natures = lib.linked.slice(0);
                        let natures = lib.linked.slice(0).filter(n => ['fire', 'thunder', 'ice'].includes(n));
                        let choose = [];
                        let map = {};
                        for (let n of natures) {
                            let cn = get.translation(n) + '属性';
                            map[cn] = n; //{"火属性": "fire"}
                            choose.push(cn);
                        }
                        const result = await player.chooseButton([
                            `###${get.prompt(event.skill)}###<div class="text center">更改${get.translation(trigger.card)}的属性</div>`,
                            [choose, 'tdnodes']
                        ], 1)
                            .set('ai', () => {
                                return Math.random();
                            }).forResult();
                        if (result.bool) {
                            trigger._xinxlinyou_nature = map[result.links[0]];
                            event.result = { bool: true };
                        } else {
                            event.result = { bool: false };
                        }
                    },
                    async content(event, trigger, player) {
                        const nature = trigger._xinxlinyou_nature;
                        delete trigger._xinxlinyou_nature;
                        if (nature) {
                            player.logSkill("xinxlinyou", null, null, null, [get.rand(5, 6)]);
                            trigger.nature = nature;
                            if (trigger.card) {
                                trigger.card.nature = nature;
                            }
                            player.popup(get.translation(nature) + '杀', nature);
                            game.log(trigger.card, '被改为了', '#y' + get.translation(nature), '属性');
                        }
                    },
                },
                sg: {
                    audio: "xinxlinyou",
                    logAudio: () => ["ext:永夜之境/audio/xinxlinyou9.mp3", "ext:永夜之境/audio/xinxlinyou10.mp3"],
                    trigger: {
                        player: "useCardToTargeted",
                    },
                    usable: 1,
                    filter(event) {
                        const card = event.card;
                        if (get.type(card) != 'trick') return false;
                        if (get.tag(card, 'damage')) return false;
                        if (!event.targets || event.targets.length != 1) return false;
                        return true;
                    },
                    async cost(event, trigger, player) {
                        event.result = await player.chooseBool("麟佑：是否令" + get.translation(trigger.card) + "额外结算一次").set("choice")
                            .set("ai", () => {
                                let evt = _status.event.getParent();
                                return get.attitude(evt.player, evt.target) <= 0;
                            }).forResult();
                    },
                    async content(event, trigger, player) {
                        trigger.getParent().effectCount++;
                        game.log(player, '令', trigger.card, '额外结算一次');
                    },
                    sub: true,
                    "_priority": 0,
                    sourceSkill: "xinxlinyou",
                },
                da: {
                    audio: "xinxlinyou",
                    logAudio: () => ["ext:永夜之境/audio/xinxlinyou7.mp3", "ext:永夜之境/audio/xinxlinyou8.mp3"],
                    trigger: {
                        player: "useCard",
                    },
                    usable: 1,
                    filter: function (event) {
                        return event.card && get.type(event.card) == 'trick' && get.tag(event.card, 'damage');
                    },
                    async cost(event, trigger, player) {
                        event.result = await player.chooseBool("麟佑：是否令" + get.translation(trigger.card) + "造成的伤害+1").set("choice")
                            .set("ai", () => {
                                let evt = _status.event.getParent();
                                return get.attitude(evt.player, evt.target) <= 0;
                            }).forResult();
                    },
                    async content(event, trigger, player) {
                        trigger.baseDamage++;
                        game.log(trigger.card, '造成的伤害+1');
                    }

                },
                wt: {
                    trigger: {
                        target: "useCardToTarget",
                    },
                    usable: 1,
                    forced: true,
                    popup: false,
                    filter: function (event) {
                        if (!event.player.hasSkill('xinxlinyou')) return false;
                        return event.card.name == 'wugu' || event.card.name == 'taoyuan';
                    },
                    content: function () {
                        "step 0"
                        player.chooseTarget(get.prompt('xinxlinyou'), "令" + get.translation(trigger.card) + "对任意目标无效",
                            [1, trigger.targets.length], function (card, player, target) {
                                return _status.event.targets.includes(target);
                            }).set('ai', function (target) {
                                var trigger = _status.event.getTrigger();
                                return -get.effect(target, trigger.card, trigger.player, _status.event.player);
                            }).set('targets', trigger.targets);
                        "step 1"
                        if (result.bool) {
                            player.logSkill("xinxlinyou", result.targets, null, null, [get.rand(11, 12)]);
                            trigger.getParent().excluded.addArray(result.targets);
                            game.delay();
                            game.log(player, '令', trigger.card, '对', result.targets, '无效');
                        }
                        else { player.storage.counttrigger.xinxlinyou_wt--; }
                    },
                    sub: true,
                    "_priority": 0,
                    sourceSkill: "xinxlinyou",
                },
            },
            "_priority": 0,
        },
        xinxfuhan: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "dying",
            },
            derivation: "xinxpanzhi_re",
            juexingji: true,
            forced: true,
            skillAnimation: true,
            animationColor: "fire",
            async content(event, trigger, player) {
                player.changeSkin({ characterName: "xinx_jiangwei" }, "xinx_jiangwei_shadow");
                player.awakenSkill(event.name);
                // var num = (Math.ceil(player.maxHp / 2));                                    
                await player.recoverTo(1);
            },
            "_priority": 0,
        },
        xinxyingfu: {
            audio: "ext:永夜之境/audio:6",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxyingfu" + index + ".mp3" : 2),
            trigger: {
                source: "damageSource",
                player: 'damageEnd',
            },
            locked: true,
            popup: false,
            usable: 1,
            filter(event, player) {
                return game.hasPlayer(current => current.hasGainableCards(player, 'he'));
            },
            getIndex(event, player, triggername) {
                return event.num;
            },
            async cost(event, trigger, player) {
                event.result = await player
                    .chooseTarget(get.prompt("xinxyingfu"), '将一名角色的一张牌置于武将牌上', function (card, player, target) {
                        return target.countGainableCards(player, 'he');
                    })
                    .set("ai", target => {
                        const player = get.player(),
                            hs = game.countPlayer();
                        if (get.attitude(player, target) <= 0) return hs * 2;
                        return hs;
                    })
                    .forResult();
            },
            async content(event, trigger, player) {
                const target = event.targets[0];
                const result1 = await player.choosePlayerCard(target, "he", true).forResult();
                if (result1?.bool) {
                    player.logSkill("xinxyingfu", [target], null, null, [get.rand(1, 2)]);
                    await player.addToExpansion(result1.links, target, "give").gaintag.add('xinxyingfu');
                }
            },
            marktext: "伏",
            onremove(player, skill) {
                let cards = player.getExpansions(skill);
                if (cards.length) player.loseToDiscardpile(cards);
            },
            intro: {
                content: "expansion",
                markcount: "expansion",
            },
            ai: {
                maixie: true,
                expose: 0.2,
            },
            group: ["xinxyingfu_push", "xinxyingfu_gain"],
            subSkill: {
                push: {
                    trigger: {
                        global: "phaseZhunbeiBegin",
                    },
                    forced: true,
                    popup: false,
                    filter: function (event, player) {
                        if (event.player == player || event.player.isDead()) return false;
                        if (!player.getExpansions("xinxyingfu").length) return false;
                        return player.getExpansions("xinxyingfu").length > 0;
                    },
                    content: function () {
                        "step 0";
                        player
                            .chooseCardButton(get.prompt("xinxyingfu_push", trigger.player), player.getExpansions("xinxyingfu"), [1, Infinity])
                            .set("ai", function () {
                                const player = get.player();
                                if (player.getExpansions("xinxyingfu").length > 4 && get.attitude(player, _status.currentPhase) <= 0) return 5;
                                return 0;
                            })
                        "step 1";
                        if (result.bool) {
                            player.logSkill("xinxyingfu", [trigger.player], null, null, [get.rand(3, 4)]);
                            player.loseToDiscardpile(result.links);
                            const num = (Math.ceil(result.links.length / 2));
                            trigger.player.damage("nosource", num, "nocard");

                        }
                    },
                },
                gain: {
                    audio: "xinxyingfu",
                    logAudio: () => ["ext:永夜之境/audio/xinxyingfu5.mp3", "ext:永夜之境/audio/xinxyingfu6.mp3"],
                    trigger: {
                        player: "phaseEnd",
                    },
                    filter: function (event, player) {
                        return player.getExpansions("xinxyingfu").length > 3;
                    },

                    forced: true,
                    content: function () {
                        'step 0'
                        player.draw(3);
                        'step 1'
                        if (player.countCards('h') == 0) event.finish();
                        else {
                            var next = player.chooseToMove("影伏：是否交换“伏”和牌？");
                            next.set('list', [
                                [get.translation(player) + '（你）的“伏”', player.getExpansions('xinxyingfu'), 'xinxyingfu'],
                                ['手牌区', player.getCards('h')],
                            ]);
                            next.set('filterMove', (from, to) => typeof to != 'number');
                            next.set('processAI', function (list) {
                                var player = _status.event.player, cards = list[0][1].concat(list[1][1]).sort(function (a, b) {
                                    return player.getUseValue(a) - player.getUseValue(b);
                                }), cards2 = cards.splice(0, player.getExpansions('xinxyingfu').length);
                                return [cards2, cards];
                            });
                        }
                        'step 2'
                        if (result.bool) {
                            var pushs = result.moved[0], gains = result.moved[1];
                            pushs.removeArray(player.getExpansions('xinxyingfu'));
                            gains.removeArray(player.getCards('h'));
                            if (!pushs.length || pushs.length != gains.length) return;
                            player.addToExpansion(pushs, player, 'giveAuto').gaintag.add('xinxyingfu');
                            game.log(player, '将', pushs, '作为“伏”置于武将牌上');
                            player.gain(gains, 'gain2');

                        }
                    },
                    sub: true,
                    sourceSkill: "xinxyingfu",
                    "_priority": 0,

                },
            },
        },
        xinxqianlong: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                /* global: "gameDrawAfter",
                player: ["useCardAfter", "enterGame"], */
                player: ["useCardAfter"],
            },
            filter(event, player) {
                /* if (!["useCard"].includes(event.name)) return event.name !== "phase" || game.phaseNumber === 0;
                if (event.name === "useCard") {
                    let history = player.getAllHistory("useCard");
                    if (history.length <= 1) return false;
                    const evt = history[history.length - 2];
                    if (!evt || !evt.card) return false;
                    return get.type2(evt.card) != get.type2(event.card);
                } */
                let history = player.getAllHistory("useCard");
                if (history.length <= 1) return false;
                const evt = history[history.length - 2];
                if (!evt || !evt.card) return false;
                return get.type2(evt.card) != get.type2(event.card);
            },
            mod: {
                aiOrder(player, card, num) {
                    if (typeof card == "object" && player == _status.currentPhase) {
                        var evt = player.getLastUsed();
                        if (evt && evt.card && get.type2(evt.card) != get.type2(card)) {
                            return num + 10;
                        }
                    }
                },
            },
            forced: true,
            locked: false,
            content: function () {
                "step 0";
                var cards = [];
                for (var i = 1; i <= 1; i++) {
                    var card = get.cardPile2(function (card) {
                        return !cards.includes(card) && get.suit(card) == "diamond";
                    });
                    if (card) cards.push(card);
                }
                if (cards.length) {
                    player.$gain2(cards, false);
                    game.log(player, "将", cards, "作为“死士”置于了武将牌上");
                    player.loseToSpecial(cards, "xinxqianlong_tag").visible = true;
                } else event.finish();
                "step 1";
                //player.loseToSpecial(get.cards(3),'xinxqianlong_tag');
                player.markSkill("xinxqianlong");
                game.delayx();
            },
            ai: {

                result: {
                    player: 7,
                },
            },
            "_priority": 20,
            marktext: "死士",
            intro: {
                mark(dialog, storage, player) {
                    if (player == game.me || player.isUnderControl()) {
                        var cards = player.getCards("s", function (card) {
                            return card.hasGaintag("xinxqianlong_tag");
                        });
                        if (!cards || !cards.length) return;
                        dialog.addAuto(cards);
                    }
                },
                markcount(storage, player) {
                    return player.getCards('s', function (card) {
                        return card.hasGaintag('xinxqianlong_tag');
                    }).length;
                },
                onunmark(storage, player) {
                    var cards = player.getCards('s', function (card) {
                        return card.hasGaintag('xinxqianlong_tag');
                    });
                    if (cards.length) {
                        player.lose(cards, ui.discardPile);
                        player.$throw(cards, 1000);
                        game.log(cards, '进入了弃牌堆');
                    }
                },
            },

            init(player) {
                var history = player.getAllHistory("useCard");
                if (history.length) {
                    var trigger = history[history.length - 1];
                    if (get.type(trigger.card, player) == "none") return;
                    player.storage.xinxqianlong_mark = trigger.card;
                    player.markSkill("xinxqianlong_mark");
                    game.broadcastAll(
                        function (player, type) {
                            if (player.marks.xinxqianlong_mark) player.marks.xinxqianlong_mark.firstChild.innerHTML = get.translation(type);
                        },
                        player,
                        get.type(trigger.card, player)
                    );
                }
            },
            onremove: function (player) {
                player.unmarkSkill("xinxqianlong_mark");
                delete player.storage.xinxqianlong_mark;
                player.removeTip("xinxqianlong");
            },
            group: ["xinxqianlong_da", 'xinxqianlong_mark'],
            subSkill: {
                mark: {
                    charlotte: true,
                    trigger: {
                        player: ["useCard1"],
                    },
                    forced: true,
                    popup: false,
                    firstDo: true,
                    content: function () {
                        if (get.type(trigger.card, player) == "none") player.unmarkSkill("xinxqianlong_mark");
                        else {
                            player.storage.xinxqianlong_mark = trigger.card;
                            player.markSkill("xinxqianlong_mark");
                            game.broadcastAll(
                                function (player, type) {
                                    if (player.marks.xinxqianlong_mark) player.marks.xinxqianlong_mark.firstChild.innerHTML = get.translation(type);
                                },
                                player,
                                get.type(trigger.card, player)
                            );
                        }
                    },
                    intro: {
                        content: function (card, player) {
                            var type = get.type(card, player);
                            var str = "<li>上一张牌的类型：" + get.translation(type);
                            return str;
                        },
                    },
                },
                da: {
                    mod: {
                        targetInRange: function (card, _player, _target) {
                            if (!card.cards) return;
                            for (var i of card.cards) {
                                if (i.hasGaintag("xinxqianlong_tag")) return true;
                            };
                        },
                    },
                    trigger: {
                        player: "useCard",
                    },
                    filter: function (event, player) {
                        player.addTip("xinxqianlong", '潜龙 ' + get.translation(get.type2(event.card, player)));
                        return (
                            player.getHistory("lose", function (evt) {
                                if (evt.getParent() != event) return false;
                                for (var i in evt.gaintag_map) {
                                    if (evt.gaintag_map[i].includes("xinxqianlong_tag")) return true;
                                }
                                return false;
                            }).length > 0
                        );
                    },
                    forced: true,
                    charlotte: true,
                    content: function () {
                        trigger.baseDamage++;
                        trigger.directHit.addArray(game.filterPlayer());
                        game.log(trigger.card, "不可被响应");
                    },
                    ai: {
                        combo: "xinxqianlong",
                        halfneg: true,
                    },
                },
            }
        },

        xinxyini: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                source: "damageSource",
            },
            // locked:true,
            //forced: true,
            // usable: 1,
            filter: function (event, player) {

                return !player.getAllHistory('useSkill', evt => evt.skill == 'xinxyini' && evt.targets[0] == event.player).length;
            },
            logTarget: "player",
            check(event, player) {
                return get.attitude(player, event.player) <= 0;
            },
            content: function () {
                trigger.player.addSkill('xinxyini_add');
                if (!player.storage.xinxyini_add) player.storage.xinxyini_add = 0;
                var num = trigger.num;
                if (num > 0) {
                    trigger.player.storage.xinxyini_add = num;
                    trigger.player.loseMaxHp(trigger.num);
                }
                player.gainMaxHp(trigger.num);
                if (!player.storage.xinxyini) player.storage.xinxyini = [];
                player.storage.xinxyini.push(trigger.player);
                // player.markSkill('xinxyini');

            },

            intro: {
                content: "已对$发动过",
            },
            "_priority": 0,
            subSkill: {

                add: {
                    trigger: {
                        player: "dying",
                    },
                    charlotte: true,
                    forced: true,
                    onremove: true,
                    sourceSkill: "xinxyini",
                    content() {
                        var map = player.storage.xinxyini_add;
                        if (map > 0) player.gainMaxHp(map);
                        player.removeSkill('xinxyini_add');
                    }
                }
            }
        },

        xinxchenlan: {
            audio: "ext:永夜之境/audio:5",
            trigger: {
                player: "phaseEnd",
            },
            forced: true,
            logAudio: (links) => {
                if (!Array.isArray(links)) return false;
                const damage = links[0] || 0;
                if (damage < 2) {
                    return "ext:永夜之境/audio/xinxchenlan5.mp3";
                }
                if (damage == 3) {
                    return "ext:永夜之境/audio/xinxchenlan" + (get.rand(1, 4)) + ".mp3";
                }
                return "ext:永夜之境/audio/xinxchenlan" + (get.rand(1, 4)) + ".mp3";
            },
            async content(event, trigger, player) {
                let damage = 0;
                /* const history = player.getHistory("sourceDamage");
                for (const evt of history) {
                    damage += evt.num || 0;
                } */
                player.getHistory("sourceDamage", evt => {
                    damage += evt.num;
                });
                //args会展开传给logAudio：logAudio(links)收到的links = args[0]，所以用[[damage]]
                game.trySkillAudio('xinxchenlan', player, true, null, null, [[damage]]);
                if (damage < 2) {
                    await player.loseHp();
                } else if (player.isDamaged() && damage > 2) {
                    await player.recover();
                }
                if (damage > 3) {
                    var cards = [];
                    for (var i = 1; i <= 1; i++) {
                        var card = get.cardPile2(function (card) {
                            return !cards.includes(card) && get.name(card) == "sha";
                        });
                        if (card) cards.push(card);
                    }
                    if (cards.length) {
                        player.$gain2(cards, false);
                        game.log(player, "将", cards, "作为“死士”置于了武将牌上");
                        await player.loseToSpecial(cards, "xinxqianlong_tag").visible == true;
                        //player.loseToSpecial(get.cards(3),'xinxqianlong_tag');
                        player.markSkill("xinxqianlong");
                        await game.delayx();
                    }
                }
            },
            group: "xinxchenlan_mark",
            subSkill: {
                mark: {
                    charlotte: true,
                    trigger: {
                        global: "phaseBefore",
                        source: "damageSource",
                    },
                    forced: true,
                    popup: false,
                    firstDo: true,
                    content() {
                        if (trigger.name == 'phase') delete player.storage.xinxchenlan;
                        else player.addMark('xinxchenlan', trigger.num, false);
                    },
                }
            }
        },


        xinxshixi: {
            audio: "ext:永夜之境/audio:2",
            round: 1,
            trigger: {
                player: "useCardToPlayered",
                target: "useCardToTargeted",
            },
            filter: function (event, player) {
                if (event.player == event.target || event.targets.length != 1) return false;
                return (player == event.player ? event.target : event.player).countCards('h');
            },
            logTarget: function (event, player) {
                return player == event.player ? event.target : event.player;
            },
            check: function (event, player) {
                return get.attitude(player, player == event.player ? event.target : event.player) <= 0;
            },
            content() {
                'step 0'
                var target = (player == trigger.player ? trigger.target : trigger.player);
                event.target = target;
                'step 1'
                if (target.countCards("hej") > 0) player.gainPlayerCard(target, "hej", "visible");
            },
            ai: {
                expose: 0.25,
            },
        },

        xinxyiyue: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                target: "useCardToTarget",
            },
            filter: function (event, player) {
                return get.is.damageCard(event.card);
            },
            usable: 1,
            async cost(event, trigger, player) {
                event.result = await player
                    .chooseTarget(get.prompt2(event.skill), (card, player, target) => {
                        return target != _status.event.getTrigger().player;
                    })
                    .set("ai", target => {
                        let source = _status.event.getTrigger().player;
                        return get.effect(source, { name: "juedou" }, target, player);
                    })
                    .forResult();
            },
            async content(event, trigger, player) {
                const target = event.targets[0];
                if (target.canUse("juedou", trigger.player)) {
                    let useCardx = get.autoViewAs({ name: "juedou", isCard: true });
                    const useEvent = target.useCard(useCardx, trigger.player, "noai");
                    await useEvent;
                    if (target.hasHistory("sourceDamage", function (evt) {
                        return evt.card == useEvent.card;
                    })) {
                        await game.asyncDraw([player, target]);
                        trigger.targets.length = 0;
                        trigger.all_excluded = true;
                    };
                }
            },
        },
        xinxjuewu: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "phaseEnd",
            },
            filter(event, player) {
                return game.hasPlayer(function (target) {
                    return player != target && target.countCards('he');

                });
            },
            logTarget(event, player) {
                return game.filterPlayer(current => {
                    return current != player && current.countCards("he");
                });
            },
            async content(event, trigger, player) {
                player.storage.xinxjuewu = !player.storage.xinxjuewu;
                player.changeSkin({ characterName: "xinx_diaochan" }, "xinx_diaochan" + (player.storage.xinxjuewu ? "_shadow" : ""));
                const targetsx = event.targets.slice(0);
                player.addTempSkill("xinxjuewu_record", "phaseUseEnd");
                while (targetsx.length > 0) {
                    const target = targetsx.shift();
                    event.target = target;
                    const result = await target.chooseToUse({
                        prompt: '绝舞：请对' + get.translation(player) + '使用一张牌(无距离限制)，否则其弃置你一张牌',
                        complexSelect: true,
                        filterCard(card, user, evt) {
                            // 过滤出能对技能拥有者使用的牌
                            if (!lib.filter.filterCard(card, user, evt)) return false;
                            return user.canUse(card, player, false);
                        },
                        filterTarget(card, user, current) {
                            // 仅能以技能拥有者为目标，且无距离限制
                            return current == player && lib.filter.targetEnabledx(card, user, current);
                        },
                    }).forResult();
                    if (!result.bool && target.countDiscardableCards(player, "he")) {
                        await player.discardPlayerCard("he", target, true);
                    }
                }
                player.removeSkill("xinxjuewu_record");
            },
            subSkill: {
                record: {
                    trigger: {
                        global: ["loseAfter", "cardsDiscardAfter"],
                    },
                    direct: true,
                    priority: -1,
                    onremove(player) {
                        if (player.storage.xinxjuewu_record && player.storage.xinxjuewu_record.length > 0) {
                            if (player.isAlive()) player.gain(player.storage.xinxjuewu_record.filterInD('d'), "gain2");
                            player.storage.xinxjuewu_record = [];
                        };
                    },
                    charlotte: true,
                    filter (event, player) {
                        if (event.name == 'lose' && event.position != ui.discardPile) return false;
                        return event.cards && event.cards.length > 0;
                    },
                    async content(event, trigger, player) {
                        if (!player.storage.xinxjuewu_record) player.storage.xinxjuewu_record = [];
                        player.storage.xinxjuewu_record.addArray(trigger.cards);
                    },
                },
            },
        },
        xinxqingchen: {
            group: ["xinxqingchen_control", "xinxqingchen_draw", "xinxqingchen_charge", "xinxqingchen_init"],
            audio: "ext:永夜之境/audio:6",
            logAudio: () => ["ext:永夜之境/audio/xinxqingchen1.mp3", "ext:永夜之境/audio/xinxqingchen2.mp3"],
            enable: "phaseUse",
            filter: function (event, player, name) {
                return player.countCharge() > 6;
            },
            usable: 1,
            chargeSkill: 7,
            locked: true,
            filterTarget: function (card, player, target) {
                return target != player;
                // && player.countCards("h") > 0
            },
            content: function () {
                "step 0"
                player.removeMark('charge', 7);
                "step 1"
                target.addSkill("xinxqingchen2");
            },
            ai: {
                order: 1,
                result: {
                    target: function (player, target) {
                        return -1;
                    },
                },
            },
            subSkill: {
                charge: {
                    trigger: {
                        source: "damageSource",
                        //player: "enterGame",
                    },
                    forced: true,
                    popup: false,
                    filter(event, player, name) {
                        if (event.name == "damage") return true;
                        return event.name != "phase" || game.phaseNumber == 0;
                    },
                    content() {
                        player.addCharge(trigger.num);
                    },
                },
                init: {
                    trigger: {
                        global: "phaseBefore",
                        player: "enterGame",
                    },
                    forced: true,

                    popup: false,
                    filter: function (event, player) {
                        return (event.name != "phase" || game.phaseNumber == 0) && player.countCharge(true);
                    },
                    content: function () {
                        player.addCharge(1);
                    },
                },
                control: {
                    audio: "xinxqingchen",
                    logAudio: () => ["ext:永夜之境/audio/xinxqingchen3.mp3", "ext:永夜之境/audio/xinxqingchen4.mp3", "ext:永夜之境/audio/xinxqingchen5.mp3", "ext:永夜之境/audio/xinxqingchen6.mp3"],
                    forced: true,
                    trigger: {
                        global: "phaseBeginStart",
                    },
                    filter: function (event, player) {
                        return player != event.player && !event.player._trueMe && event.player.hasSkill("xinxqingchen2");
                    },
                    content: function () {
                        player.$fullscreenpop("倾城", "orange");
                        trigger.player._trueMe = player;
                        game.addGlobalSkill('autoswap');
                        if (trigger.player == game.me) {
                            game.notMe = true;
                            if (!_status.auto) ui.click.auto();
                        }
                        trigger.player.addTempSkill("xinxqingchen_buff");
                        trigger.player.addSkill('huoxin2');
                    },
                },

                buff: {
                    trigger: {
                        player: "phaseJieshuBegin",
                    },
                    filter: function (event, player) {
                        return player.countCards("hes");
                    },
                    direct: true,
                    charlotte: true,
                    content: function () {
                        var next = player.chooseToUse();
                        next.set('openskilldialog', '倾城：你可以将一张牌当【决斗】使用');
                        next.set('norestore', true);
                        next.set('_backupevent', 'xinxqingchen_viewAs');
                        next.set('custom', {
                            add: {},
                            replace: { window: function () { } }
                        });
                        next.backup('xinxqingchen_viewAs');

                    },
                    sub: true,
                    "_priority": 20,
                },
                viewAs: {
                    filterCard: function (card) {
                        return get.itemtype(card) == 'card';
                    },
                    viewAs: {
                        name: "juedou",
                    },
                    selectCard: 1,
                    position: "hes",
                    popname: true,
                    sub: true,
                    ai: {
                        wuxie: function (target, card, player, viewer) {
                            if (player == game.me && get.attitude(viewer, player) > 0) {
                                return 0;
                            }
                        },
                        basic: {
                            order: 5,
                            useful: 1,
                            value: 5.5,
                        },
                        result: {
                            target: -1.5,
                            player: function (player, target, card) {
                                if (player.hasSkillTag('directHit_ai', true, {
                                    target: target,
                                    card: card,
                                }, true)) {
                                    return 0;
                                }
                                if (get.damageEffect(target, player, target) > 0 && get.attitude(player, target) > 0 && get.attitude(target, player) > 0) {
                                    return 0;
                                }
                                var hs1 = target.getCards('h', 'sha');
                                var hs2 = player.getCards('h', 'sha');
                                if (hs1.length > hs2.length + 1) {
                                    return -2;
                                }
                                var hsx = target.getCards('h');
                                if (hsx.length > 2 && hs2.length == 0 && hsx[0].number < 6) {
                                    return -2;
                                }
                                if (hsx.length > 3 && hs2.length == 0) {
                                    return -2;
                                }
                                if (hs1.length > hs2.length && (!hs2.length || hs1[0].number > hs2[0].number)) {
                                    return -2;
                                }
                                return -0.5;
                            },
                        },
                        tag: {
                            respond: 2,
                            respondSha: 2,
                            damage: 1,
                        },
                    },
                },

            },
        },
        xinxqingchen2:
        {
            charlotte: true,
            forceDie: true,
            mark: true,
            marktext: "倾城",
            intro: {
                markcount: () => 0,
                content: function (storage, player) {
                    return "已被倾倒，由貂蝉控制";
                },
            },
            popup: false,
            forced: true,
            trigger: {
                player: ["phaseEnd", "dieAfter"],
            },
            content: function () {
                player.removeSkill("xinxqingchen2");
            },
            "_priority": -100,
        },
        xinxxieling: {
            enable: "phaseUse",
            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xinxxieling1.mp3", "ext:永夜之境/audio/xinxxieling2.mp3"],
            usable: 1,
            onremove: true,
            filterTarget(card, player, target) {
                return player != target;
            },
            async content(event, trigger, player) {
                const target = event.target;
                target.addMark('xinxxieling_mark', 1, false);
                let num = target.countMark("xinxxieling_mark");
                const result = await target.chooseCard('he', num, '挟令：交给' + get.translation(player) + num + '张牌', true)
                    .set('ai', (card) => {
                        if (get.attitude(_status.event.player, _status.event.getParent().player) > 0) {
                            return 7 - get.value(card);
                        }
                        return -get.value(card);
                    }).forResult();
                if (result.bool) {
                    const next = player.gain(result.cards, target, 'giveAuto');
                    next.gaintag.add('xinxxieling');
                    await next;
                }
            },
            ai: {
                order: 8,
                threaten: 4,
                expose: 0.6,
                result: {
                    target: -1,
                },
            },
            mod: {
                targetInRange(card, player, target) {
                    if (get.number(card) === "unsure" || card.cards?.some(card => card.hasGaintag("xinxxieling"))) {
                        return true;
                    }
                },
                cardUsable(card) {
                    if (get.number(card) === "unsure" || card.cards?.some(card => card.hasGaintag("xinxxieling"))) {
                        return Infinity;
                    }
                },
                ignoredHandcard(card, player) {
                    if (card.hasGaintag('xinxxieling')) return true;
                },
                cardDiscardable(card, player, name) {
                    if (name == 'phaseDiscard' && card.hasGaintag('xinxxieling')) return false;
                }
            },
            group: 'xinxxieling_mark',
            subSkill: {
                mark: {
                    markimage: "image/card/identity_enemy.jpg",
                    intro: {
                        content: "受到的伤害+#",
                    },
                    audio: "xinxxieling",
                    logAudio: () => ["ext:永夜之境/audio/xinxxieling3.mp3", "ext:永夜之境/audio/xinxxieling4.mp3"],
                    trigger: {
                        global: "damageBegin1",
                    },
                    priority: 20,
                    charlotte: true,
                    forced: true,
                    onremove: true,
                    logTarget: "player",
                    filter(event, player) {
                        return event.player.hasMark("xinxxieling_mark");
                    },
                    content() {
                        trigger.num += trigger.player.countMark('xinxxieling_mark');
                        game.log(trigger.player, '受到的伤害+' + trigger.player.countMark('xinxxieling_mark'));
                        trigger.player.clearMark('xinxxieling_mark', false);
                    },
                },
            }
        },
        //奸雄 
        xinxjianxiong: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxjianxiong" + index + ".mp3" : 2),
            trigger: {
                player: "damageBefore",
            },
            popup: false,
            limited: true,
            skillAnimation: true,
            animationColor: "thunder",
            filter(event, player) {
                return lib.skill.xinxjianxiong.getNum(event).length;
            },
            check(event, player) {
                let target = event.source;
                if (get.attitude(player,target)>0){
                    return false;
                }
                return player.hp < 1 || (target.hp <= 2 && target.countMark("xinxxieling_mark") > 0) || lib.skill.xinxjianxiong.getNum(event).length >= target.hp;
            },
            prompt2(event, player) {
                return `对${get.translation(event?.source)}造成${lib.skill.xinxjianxiong.getNum(event).length}点伤害。若其因此死亡则重置本技能`;
            },
            async content(event, trigger, player) {
                player.awakenSkill('xinxjianxiong');
                const num = lib.skill.xinxjianxiong.getNum(trigger).length;
                player.logSkill("xinxjianxiong", trigger.source, null, null, [get.rand(1, 2)]);
                await trigger.source.damage(num);
                /* if (
                    trigger.source.getHistory("damage", function (evt) {
                        return evt.getParent("xinxjianxiong") == event && evt._dyinged;
                    }).length
                )  */
                if (
                    game.getGlobalHistory("everything", evt => {
                        if (evt.name != "die" || evt.player != trigger.source) return false;
                        return evt.reason?.getParent() == event;
                    }).length > 0
                ) {
                    player.logSkill("xinxjianxiong", null, null, null, [get.rand(3, 4)]);
                    player.restoreSkill('xinxjianxiong');
                    game.log(player, "重置了技能", "#g【奸雄】");
                }
            },
            getNum(event) {
                return game
                    .getGlobalHistory("everything", evt => {
                        return evt.name == "cardsDiscard" || (evt.name == "lose" && evt.position == ui.discardPile);
                    })
                    .reduce((list, evt) => list.addArray(evt.cards.filter(i => get.is.damageCard(i))), []);
            },
            subSkill: {
                die: {
                    audio: "xinxjianxiong",
                    logAudio: () => ["ext:永夜之境/audio/xinxjianxiong3.mp3", "ext:永夜之境/audio/xinxjianxiong4.mp3"],
                    trigger: {
                        global: "die",
                    },
                    filter(event, player) {
                        return (
                            event.player.hasMark("xinxxieling_mark") && event.player.getStockSkills().filter(function (skill) {
                                var info = get.info(skill);
                                return info && !info.hiddenSkill && !info.zhuSkill && !info.charlotte;
                            }).length > 0
                        );
                    },
                    logTarget: "player",
                    locked: true,
                    content() {
                        "step 0";
                        var list = trigger.player.getStockSkills().filter(function (skill) {
                            var info = get.info(skill);
                            return info && !info.hiddenSkill && !info.zhuSkill && !info.charlotte;
                        });
                        if (list.length == 1) event._result = { control: list[0] };
                        else
                            player
                                .chooseControl(list)
                                .set("prompt", "选择获得" + get.translation(trigger.player) + "的一个技能")
                                .set("forceDie", true)
                                .set("ai", function () {
                                    return list.randomGet();
                                });
                        "step 1";
                        player.addSkills(result.control);
                        game.broadcastAll(function (skill) {
                            var list = [skill];
                            game.expandSkills(list);
                            for (var i of list) {
                                var info = lib.skill[i];
                                if (!info) continue;
                                if (!info.audioname2) info.audioname2 = {};
                            }
                        }, result.control);
                    }
                }
            }
        },
        xinxcangren: {
            audio: "ext:永夜之境/audio:6",
            logAudio: () => ["ext:永夜之境/audio/xinxcangren1.mp3", "ext:永夜之境/audio/xinxcangren2.mp3"],
            trigger: {
                global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter"],
            },
            popup: false,
            forced: true,
            filter: function (event, player) {
                const evt1 = event.getParent();
                const evt = event.getParent("phaseDiscard");
                if (evt && evt.name == "phaseDiscard") return false;
                if (evt1.name != "useCard" && evt1.name != "discard" || !event.player.hasMark("xinxcangren")) return false;
                for (let i = 0; i < event.cards2.length; i++) {
                    if (get.type(event.cards2[i], null, event.hs.includes(event.cards2[i]) ? event.player : false) !== 'equip') {
                        return true;
                    }
                }
            },
            async content(event, trigger, player) {
                let cards;
                if (trigger.name == 'cardsDiscard') cards = trigger.cards.filterInD('d');
                else {
                    let players = game.players.slice().concat(game.dead);
                    players.remove(player);
                    cards = players.reduce((list, target) => {
                        const evt = trigger.getl(target);
                        if (evt && evt.cards2 && evt.cards2.length) {
                            return list.addArray(evt.cards2);
                        }
                        return list;
                    }, []).filterInD('d');
                }
                player.gain(trigger.cards, "gain2");
            },
            group: ['xinxcangren_init', 'xinxcangren_da'],
            marktext: '藏',
            onremove: true,
            intro: {
                nocount:true,
                content: '已被灵雎标记',
            },
            subSkill: {
                effect: {
                    mod: {
                        aiValue(player, card, num) {
                            if (get.itemtype(card) == "card" && get.type(card, player) == 'delay') {
                                return -1;
                            }
                        },
                        aiUseful() {
                            return lib.skill.xinxcangren.subSkill.effect.mod.aiValue.apply(this, arguments);
                        },
                        aiOrder(player, card, num) {
                            if (get.itemtype(card) == "card" && get.type(card, player) == 'delay') {
                                return 0;
                            }
                        },
                    },

                },
                init: {
                    audio: "xinxcangren",
                    logAudio: () => ["ext:永夜之境/audio/xinxcangren3.mp3", "ext:永夜之境/audio/xinxcangren4.mp3"],
                    trigger:
                    {
                        global: ['phaseBefore', 'die'],

                    },
                    filter(event, player) {
                        if (
                            !game.hasPlayer(function (current) {
                                return current.hasMark('xinxcangren');
                            })
                        )
                            return true;
                    },
                    forced: true,
                    async content(event, trigger, player) {
                        const result = await player.chooseTarget('藏刃：令一名其他角色获得“藏”标记', (card, player, target) => {
                            return target != player && !target.hasMark("xinxcangren");
                        }, true).set('ai', target => {
                            const self = get.player();
                            const attitude = get.attitude(self, target);
                            return attitude * (target === self ? 1 : -5);
                        }).forResult();
                        if (result?.bool && result.targets?.length) {
                            const [target] = result.targets;
                            player.line(target);
                            target.addSkill("xinxcangren_effect");
                            target.addMark('xinxcangren', 1);
                        }
                    },
                },
                da: {
                    audio: "xinxcangren",
                    logAudio: () => ["ext:永夜之境/audio/xinxcangren5.mp3", "ext:永夜之境/audio/xinxcangren6.mp3"],
                    trigger: {
                        source: "dieAfter",
                    },
                    forced: true,
                    filter: function (event, player) {
                        return event.player.hasMark("xinxcangren");
                    },
                    async content(event, trigger, player) {
                        await player.gainMaxHp();
                    }
                },
            },
            ai: {
                order: 1,
                result: {
                    target: function (player, target) {
                        if (get.attitude(player, target) > 0) {
                            return Math.sqrt(target.countCards('he'));
                        }
                        if (target.hasMark('xinxcangren')) {
                            return -Math.sqrt(target.countCards('he'));
                        }
                        return 0;
                    },
                    player: 1,
                }
            }
        },
        xinxfenglu: {
            mod: {
                // {       targetInRange:function(card,player,target){
                //    if(!card.cards) return;
                //   for(var i of card.cards){
                //   if(!i.hasGaintag('xinxfenglu_tag')) return;
                //   }
                //   return true;
                //    },  
                cardUsable: function (card, player, target) {
                    if (!card.cards) return;
                    for (var i of card.cards) {
                        if (i.hasGaintag('xinxfenglu_tag')) return Infinity;
                    }
                },
                // ignoredHandcard:function(card,player){
                //  if(card.hasGaintag('xinxfenglu_tag')) return true;
                //  },
                // cardDiscardable:function(card,player,name){
                // if(name=='phaseDiscard'&&card.hasGaintag('xinxfenglu_tag')) return false;
                //  }
            },
            audio: "ext:永夜之境/audio:2",
            trigger:
            {
                global: "phaseEnd",
            },

            filter(event, player) {
                return event.player.hasMark("xinxcangren") && event.player.hp < player.hp;
            },
            forced: true,
            locked: true,
            logTarget: "player",
            async content(event, trigger, player) {
                const card = new lib.element.VCard({ name: "sha", nature: 'stab' });
                await player.useCard(card, trigger.player, false);
            },
            //group: ['xinxfenglu_da'],
            //  ,'xinxfenglu_ch'
            subSkill: {
                da: { //你于回合外获得的牌无次数限制。
                    trigger:
                    {
                        player: "gainAfter",
                    },
                    forced: true,
                    filter: function (event, player) {

                        return player !== _status.currentPhase;
                    },
                    async content(event, trigger, player) {
                        var hs = player.getCards("h"),
                            cards = trigger.getg(player);
                        cards = cards.filter(card => hs.includes(card));
                        player.addGaintag(cards, "xinxfenglu_tag");
                    }

                },
                ch: {
                    trigger: {
                        player: "useCardToPlayered",
                    },
                    forced: true,
                    usable: 1,
                    logTarget: "target",
                    filter: function (event, player) {
                        return event.target.hasMark("xinxcangren") && event.targets.length == 1
                    },
                    async content(event, trigger, player) {

                        trigger.getParent().effectCount++;

                    },
                },
            }
        },


        xinxquanmou: {
            audio: "ext:永夜之境/audio:6",
            trigger: {
                global: "phaseEnd",
            },
            logAudio: () => ["ext:永夜之境/audio/xinxquanmou3.mp3", "ext:永夜之境/audio/xinxquanmou4.mp3", "ext:永夜之境/audio/xinxquanmou5.mp3", "ext:永夜之境/audio/xinxquanmou6.mp3"],
            round: 1,
            filter(event, player) {
                const gainedOutsideDraw = event.player.getHistory('gain').filter(record => record.phase !== 'phaseDraw').length;
                return event.player !== player && gainedOutsideDraw >= event.player.getHp();
            },
            forced: true,
            locked: false,
            async content(event, trigger, player) {
                player.addMark("xinxquanmou_Draw", 1, false);
                await player.gainMaxHp();
                player.insertPhase();
            },
            group: ["xinxquanmou_Draw", "xinxquanmou_jie"],
            subSkill: {
                jie: {
                },
                Draw: {
                    markimage: "image/card/handcard.png",
                    intro: {
                        content: "手牌上限、额定摸牌数+#",
                    },
                    trigger: {
                        player: "phaseDrawBegin2",
                    },
                    mark: true,
                    charlotte: true,
                    onremove: true,
                    forced: true,
                    audio: "ext:永夜之境/audio:2",
                    filter: function (event, player) {
                        return !event.numFixed && player.hasMark("xinxquanmou_Draw");
                    },
                    content() {
                        trigger.num += player.countMark("xinxquanmou_Draw");
                    },
                    mod: {
                        maxHandcard: function (player, num) {
                            return num + player.countMark("xinxquanmou_Draw");
                        },
                    },
                },
            },
        },
        xinxwugui: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: "dying",
            },
            filter: function (event, player) {
                return event.source === player && event.player != player;
            },
            derivation: "xinxwuyi",
            juexingji: true,
            forced: true,
            skillAnimation: true,
            animationColor: "thunder",
            async content(event, trigger, player) {
                player.changeSkin({ characterName: "xinx_zhonghui" }, "xinx_zhonghui_shadow");
                player.awakenSkill(event.name);
                await player.loseMaxHp();
                player.addSkills('xinxwuyi');
            }
        },
        xinxwuyi: {
            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xinxwuyi1.mp3", "ext:永夜之境/audio/xinxwuyi2.mp3"],
            trigger: {
                global: "gainAfter",
            },
            usable: 1,
            filter(event, player) {
                if (event.parent.parent.name == 'phaseDraw') return false;
                if (event.player == player) return false;
                return event.cards && event.cards.length > 0;
            },
            check(event, player) {
                return get.attitude(player, event.player) <= 0;
            },
            logTarget: "player",
            async content(event, trigger, player) {
                trigger.player.damage("thunder");
                trigger.player.addTempSkill("xinxwuyi_norecover");
            },
            subSkill: {
                norecover: {
                    mark: true,
                    markimage: "image/card/tao.png",
                    intro: {
                        content: "不能回复体力",
                    },
                    audio: "xinxwuyi",
                    logAudio: () => ["ext:永夜之境/audio/xinxwuyi3.mp3", "ext:永夜之境/audio/xinxwuyi4.mp3"],
                    trigger: {
                        player: "recoverBefore",
                    },
                    charlotte: true,
                    forced: true,
                    firstDo: true,
                    async content(event, trigger, player) {
                        trigger.cancel();
                        await trigger.player.removeSkill('xinxwuyi_norecover');
                    }
                },
            }
        },

        xinxhuoji: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxhuoji" + index + ".mp3" : 2),
            trigger: {
                player: "useCardToPlayered",
            },
            filter(event, player) {
                // if (!event.targets || event.targets.length != 1) return false;
                return !get.is.damageCard(event.card) && !player.hasSkill('xinxhuoji_used');
            },
            forced: true,
            direct: true,
            async content(event, trigger, player) {
                if (game.countPlayer() < 2) {
                    event.finish();
                    return;
                }
                var result = await player
                    .chooseTarget("祸济：请选择两名角色", "前者视为对后者使用一张火【杀】", true, 2, (card, player, target) => {
                        var sha = new lib.element.VCard({ name: "sha", isCard: true });
                        if (ui.selected.targets.length) {
                            var targetx = ui.selected.targets[0];
                            return targetx.canUse(sha, target, false);
                        }
                        return lib.filter.cardEnabled(sha, target);
                    })
                    .set("targetprompt", ["打人", "被打"])
                    .set("multitarget", true)
                    .set("ai", target => {
                        var aiTargets = get.event().aiTargets;
                        if (aiTargets) {
                            return aiTargets[ui.selected.targets.length] == target ? 10 : 0;
                        }
                        return 0;
                    })
                    .set(
                        "aiTargets",
                        (() => {
                            var targets = [],
                                eff = 0;
                            var sha = new lib.element.VCard({ name: "sha", isCard: true });
                            for (var user of game.filterPlayer()) {
                                for (var target of game.filterPlayer()) {
                                    if (user == target) continue;
                                    var targetsx = [user, target];
                                    var effx = get.effect(target, sha, user, player);
                                    if (user == player) effx += 1;
                                    if (get.attitude(player, user) > 0) effx -= 0.1;
                                    if (effx > eff) {
                                        eff = effx;
                                        targets = targetsx;
                                    }
                                }
                            }
                            if (targets.length) return targets;
                            return null;
                        })()
                    ).forResult();
                if (result.bool) {
                    let user = result.targets[0],
                        target = result.targets[1];
                    player.logSkill("xinxhuoji", [target], null, null, [get.rand(1, 2)]);
                    var sha = new lib.element.VCard({ name: "sha", nature: "fire", isCard: true });
                    if (user.canUse(sha, target, false)) user.useCard(sha, target, false, "noai");
                    // player.gainPlayerCard(target, "hej", 1);
                    target.addMark("xinxhuoji_zero", 1, false);
                    target.addTempSkill('xinxhuoji_zero', { player: 'phaseEnd' });
                    player.addTempSkill('xinxhuoji_used', "roundStart");
                    target.addMark("xinxhuoji", 1, false);
                    //  if(target.countMark('xinxhuoji')>1)
                    //    player.gainPlayerCard(target, "hej", 1);
                }
            },
            group: ['xinxhuoji_gian'],
            subSkill: {
                gianused: {
                    charlotte: true,
                    onremove: true,
                },
                used: {
                    charlotte: true,
                    onremove: true,
                },
                gian: {
                    audio: "xinxhuoji",
                    logAudio: () => ["ext:永夜之境/audio/xinxhuoji3.mp3", "ext:永夜之境/audio/xinxhuoji4.mp3"],
                    trigger: {
                        global: "useCardToPlayered",
                    },
                    filter(event, player) {
                        if (player == event.player || event.targets.length != 1 || event.target == player || player.hasSkill('xinxhuoji_gianused')) return false;
                        var bool = function (card) {
                            // return (card.name == "sha" || get.type(event.card) == "trick" && get.tag(event.card, "damage"));
                            return get.tag(event.card, 'damage');
                        };
                        if (!bool(event.card)) return false;
                        var evt = event.getParent("phaseUse");
                        if (evt.player != event.player) return false;
                        return true;
                    },
                    logTarget: "player",
                    check: function (event, player) {
                        return get.attitude(player, event.target) > 0;
                    },
                    async content(event, trigger, player) {
                        player.addTempSkill("xinxhuoji_gianused", "roundStart");
                        trigger.player.draw();
                        trigger.targets.length = 0;
                        trigger.all_excluded = true;
                        // var evt = event.getParent("phaseUse");
                        // if (evt) evt.skipped = true;
                    }
                },
                zero: {
                    charlotte: true,
                    markimage: "image/card/group_ye.png",
                    intro: {
                        markcount: () => 0,
                        content: "手牌上限视为0",
                    },
                    mod: {
                        maxHandcard: function (player, num) {
                            return num - 1000;
                        },
                    },
                }
            }
        },
        xinxcanjing: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: ["shaMiss", "eventNeutralized"],
            },
            filter(event, player) {
                if (event.type != "card") return false;
                let responder;
                if (event.name == "sha") {
                    responder = event.target;
                } else {
                    responder = event._neutralize_event.player;
                }
                return player == responder;
            },
            forced: true,
            popup: false,
            async content(event, trigger, player) {
                await player
                    .chooseToUse(function (card, player, event) {
                        return lib.filter.filterCard.apply(this, arguments);
                    }, "残旌：是否使用一张牌？")
                    .set("targetRequired", true)
                    .set("complexSelect", true)
                    .set("logSkill", ["xinxcanjing"])
                    .set("filterTarget", function (card, player, target) {
                        return lib.filter.targetEnabled.apply(this, arguments);
                    })
                    .set("addCount", false);
            },
            group: 'xinxcanjing_dixiao',
            subSkill: {
                dixiao: {
                    audio: "ext:永夜之境/audio:2",
                    trigger: {
                        player: ["shaMiss", "eventNeutralized"],
                    },
                    forced: true,
                    popup: false,
                    filter: function (event, player) {
                        if (event.type != "card" && event.name != "_wuxie") return false;
                        if (!player.hasCard(card => lib.filter.cardDiscardable(card, player), "he")) return false;
                        var history = game.getGlobalHistory("everything");
                        for (var evt of history) {
                            if (evt._neutralized || (evt.responded && (!evt.result || !evt.result.bool))) {
                                var evtx = evt.getParent();
                                return evtx.name == "useCard";
                            }
                        }
                        return false;
                    },
                    async content(event, trigger, player) {
                        await player
                            .chooseToUse(function (card, player, event) {
                                return lib.filter.filterCard.apply(this, arguments);
                            }, "残旌：是否使用一张牌？")
                            .set("targetRequired", true)
                            .set("complexSelect", true)
                            .set("logSkill", ["xinxcanjing"])
                            .set("filterTarget", function (card, player, target) {
                                return lib.filter.targetEnabled.apply(this, arguments);
                            })
                            .set("addCount", false);
                    },
                }
            }
        },
        xinxsanku: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxsanku" + index + ".mp3" : 2),
            trigger: {
                global: "roundStart",
            },
            popup: false,
            forced: true,
            content() {
                "step 0";
                player.logSkill("xinxsanku", null, null, null, [get.rand(1, 3)]);
                player.gain(lib.card.ying.getYing(1), "gain2");
            },
            mod: {
                cardDiscardable(card, player, name) {
                    if (name == "phaseDiscard" && (get.name(card) == "ying")) return false;
                },
                ignoredHandcard(card, player) {
                    if (get.name(card) == "ying") return true;
                },
            },
            group: ['xinxsanku_huo', 'xinxsanku_re'],
            subSkill: {
                huo: {
                    enable: ["chooseToUse", "chooseToRespond"],
                    filterCard: {
                        name: "ying",
                    },
                    position: "hs",
                    locked: true,
                    viewAs: {
                        name: "shan",
                        storage: {
                            xinxsanku_huo: true,
                        },
                    },
                    viewAsFilter(player) {
                        if (!player.countCards("hs", "ying")) return false;
                    },
                    prompt: "将一张【影】当【闪】使用",
                    check(card) {
                        const val = get.value(card);
                        return 5 - val;
                    },
                    mod: {
                        targetInRange: function (card, player, target) {
                            if (card.storage && card.storage.xinxsanku_huo) return true;
                        },
                        cardUsable: function (card) {
                            if (card.storage && card.storage.xinxsanku_huo) return Infinity;
                        },
                    },
                },
                re:
                {
                    audio: "xinxsanku",
                    logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxsanku" + index + ".mp3" : 2),
                    trigger: {
                        player: "dying",
                    },
                    forced: true,
                    popup: false,
                    filter: function (event, player) {
                        return player.countCards("h", "ying") > 1;
                    },
                    filterCard: {
                        name: "ying",
                    },
                    content() {
                        "step 0";
                        var next = player.chooseToDiscard("三窟：是否弃置两张影将体力回复至一点？", { name: "ying" }, 2);
                        next.set("ai", function (card) {
                            return 9 - get.value(card);
                        });
                        "step 1";
                        if (result.bool) {
                            player.logSkill("xinxsanku", null, null, null, [get.rand(3, 4)]);
                            player.recoverTo(1);
                        }
                    },
                }
            }
        },

        xinxluexin: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                global: "phaseEnd",
            },
            forced: true,
            priority: -100,
            filter(event, player) {
                return player.hasHistory("lose", (evt) => {
                    if (evt.type != "discard") return false;
                    for (let i of evt.cards2) {
                        if (get.position(i, true) == "d" && player.hasUseTarget(i)) return true;
                    }
                    return false;
                });
            },
            getCards(event, player) {
                const cards = [];
                player.getHistory("lose", evt => {
                    if (evt.type == "discard") cards.addArray(evt.cards2.filterInD("d"));
                });
                return cards;
            },
            mark: true,
            marktext: '🏹',
            intro: {
                mark(dialog, storage, player) {
                    dialog.css({ width: "50%" });
                    if (get.is.phoneLayout()) {
                        dialog.classList.add("fullheight");
                    }
                    dialog.addText('<div class="text center" style="font-size:18px; font-weight:bold; padding:5px; margin-top:15px; border-bottom:1px solid rgba(128,128,128,0.3)">🎴可使用的牌</div>');
                    if (storage.length && player.isUnderControl(true)) {
                        dialog.addAuto(storage);
                    } else {
                        dialog.addText(`<div class="text center" style="opacity:0.6">共有${get.cnNumber(cards.length)}张牌</div>`);
                    }
                },
            },
            async content(event, trigger, player) {
                const usedCards = get.info("xinxluexin").getCards(trigger, player);
                const cards = usedCards.filter(i => {
                    return get.position(i, true) == "d" && player.hasUseTarget(i);
                });
                /* let list = cards.slice();
                while (list.length > 0) {
                    const useResult = await player.chooseButton([
                        '掠星：是否使用其中一张牌？',
                        list
                    ]).set('filterButton', button => {
                        return get.player().hasUseTarget(button.link);
                    }).set('ai', button => {
                        if (button.link.name == 'jiu') return 10;
                        return get.player().getUseValue(button.link);
                    }).forResult();
                    if (useResult.bool) {
                        const card = useResult.links[0];
                        list.remove(card);
                        player.$gain2(card, false);
                        await game.delayx();
                        await player.chooseUseTarget(true, card, false);
                    } else {
                        break;
                    }
                } */
                while (cards.length) {
                    // 每次使用前重新生成假牌
                    const cardsx = game.createFakeCards(cards);
                    player.directgains(cardsx, null, "xinxluexin");
                    const result = await player
                        .chooseToUse({
                            filterCard(card, player, event) {
                                if (!card?.hasGaintag?.("xinxluexin")) {
                                    return false;
                                }
                                //return lib.filter.filterCard.apply(this, arguments);
                                // 同 lib.filter.filterCard，但跳过 cardUsable 检查
                                // （解除酒“每回合限一次”等使用次数限制，addCount:false 已保证实际使用时不计入次数）
                                const info = get.info(card);
                                if (!lib.filter.cardEnabled(card, player, event)) {
                                    return false;
                                }
                                if (info.notarget) {
                                    return true;
                                }
                                let range;
                                const select = get.copy(info.selectTarget);
                                if (select == null) {
                                    if (info.filterTarget == null) {
                                        return true;
                                    }
                                    range = [1, 1];
                                } else if (typeof select === "number") {
                                    range = [select, select];
                                } else if (get.itemtype(select) === "select") {
                                    range = select;
                                } else if (typeof select === "function") {
                                    range = select(card, player);
                                    if (typeof range === "number") {
                                        range = [range, range];
                                    }
                                }
                                game.checkMod(card, player, range, "selectTarget", player);
                                if (!range || range[1] !== -1) {
                                    return true;
                                }
                                const filterTarget = event?.filterTarget || lib.filter.filterTarget;
                                return game.hasPlayer2((current) => filterTarget(card, player, current), true);
                            },
                            prompt: `是否使用一张牌`,
                            addCount: false,
                            chooseonly: true,
                        }).forResult();
                    if (result?.bool && result.cards?.length) {
                        let hasSwapped = false;
                        for (let i = 0; i < result.cards.length; i++) {
                            const chosenCard = result.cards[i];
                            if (chosenCard.hasGaintag && chosenCard.hasGaintag("xinxluexin")) {
                                const realCard = cards.find(c => c.cardid === chosenCard._cardid);
                                if (realCard) {
                                    cards.remove(realCard);
                                    chosenCard.delete();
                                    hasSwapped = true;
                                    // 将 result 里的假牌替换成对应的真牌
                                    result.cards[i] = realCard;
                                    if (result.card === chosenCard) {
                                        result.card = realCard;
                                    } else if (result.card && result.card.cards) {
                                        const idx = result.card.cards.indexOf(chosenCard);
                                        if (idx !== -1) result.card.cards[idx] = realCard;
                                    }
                                }
                            }
                        }
                        // 清理剩余假牌，防止在useResult过程中被用于响应其他事件
                        const fakeCards = player.getCards("hs", card => card.hasGaintag("xinxluexin"));
                        if (fakeCards.length) {
                            game.deleteFakeCards(fakeCards);
                        }
                        if (hasSwapped) {
                            ui.updatehl();
                        }
                        //await player.useResult(result);
                        const useEvt = player.useResult(result);
                        useEvt.set("from_xinxluexin", true);
                        await useEvt;
                    } else {
                        // 玩家未选择使用，清理假牌后退出
                        const fakeCards = player.getCards("hs", card => card.hasGaintag("xinxluexin"));
                        if (fakeCards.length) {
                            game.deleteFakeCards(fakeCards);
                        }
                        break;
                    }
                }
                player.setStorage('xinxluexin', [], true);
            },
            group: ['xinxluexin_when'],
            subSkill: {
                when: {
                    trigger: {
                        global: 'loseAfter',
                    },
                    forced: true,
                    popup: false,
                    charlotte: true,
                    filter(event, player) {
                        return event.type === 'discard' && event.player === player;
                    },
                    async content(event, trigger, player) {
                        const cards = [];
                        player.getHistory("lose", evt => {
                            if (evt.type === "discard") cards.addArray(evt.cards2.filterInD("d"));
                        });
                        const usableCards = cards.filter(card => player.hasUseTarget(card));
                        player.setStorage('xinxluexin', usableCards, true);
                    }
                },
            }
        },
        xinxyangjian: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                player: ["useCard", "respond"],
            },
            forced: true,
            locked: true,
            priority: -1,
            filter(event, player) {
                if (event.from_xinxluexin) return false;
                return get.type(event.card) == 'basic';
                //&& event.getParent(2).name != "xinxluexin"
            },
            async content(event, trigger, player) {
                if (player.countCards("h")) {
                    await player.chooseToDiscard("he", true, Math.ceil(player.countCards("h") / 2));
                    player.drawTo(player.maxHp);
                }
                else { 
                    player.drawTo(player.maxHp); 
                }
            },
        },
        xinxjinbi: {
            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xinxjinbi1.mp3", "ext:永夜之境/audio/xinxjinbi2.mp3"],
            trigger: {
                player: "phaseEnd",
            },
            forced: true,
            filter: function (event, player) {
                return player.getExpansions('xinxjinbi').length > 0;
            },
            async content(event, trigger, player) {
                var cards = player.getExpansions("xinxjinbi");
                var count = cards.length;
                if (cards.length) player.loseToDiscardpile(cards);
                //  if (cards.length) player.gain(cards).gaintag = ['xinxwusheng_tag']; 获得所有
                player.loseMaxHp(count);
            },
            marktext: "愎",
            mark: true,
            markimage: "image/card/sha.png",
            intro: {
                name: "愎",
                content: "expansion",
                markcount: "expansion",
            },
            group: ["xinxjinbi_damageCancle", "xinxjinbi_gain"],
            subSkill: {
                gain: {
                    audio: "xinxjinbi",
                    logAudio: () => ["ext:永夜之境/audio/xinxjinbi3.mp3", "ext:永夜之境/audio/xinxjinbi4.mp3"],
                    trigger: {
                        source: "damageSource",
                    },
                    forced: true,
                    filter: function (event, player) {
                        return player.getExpansions('xinxjinbi').length > 0;
                    },
                    async content(event, trigger, player) {
                        let num = trigger.num;
                        let cards = player.getExpansions("xinxjinbi");
                        if (cards.length) {
                            let result =
                                cards.length > num ? await player.chooseButton(
                                    [`###矜愎###请选择获得的“愎”`, cards], [1, num], true
                                ).set("ai", button => {
                                    return get.value(button.link);
                                }).forResult() : { bool: true, links: cards };
                            if (result.bool && result?.links) {
                                await player.gain(result.links, "gain2").set("gaintag", ["xinxwusheng_tag"]);
                            }
                        }
                    },
                },
                damageCancle: {
                    audio: "xinxjinbi",
                    logAudio: () => ["ext:永夜之境/audio/xinxjinbi1.mp3", "ext:永夜之境/audio/xinxjinbi2.mp3"],
                    trigger: {
                        player: "damageBegin4",
                    },
                    forced: true,
                    usable: 1,
                    logTarget: "source",
                    filter: function (event, player) {
                        return event.source && event.num > 0 && event.source.countGainableCards(player, event.source != player ? "he" : "e");
                    },
                    content: function () {
                        "step 0"
                        trigger.cancel();
                        "step 1"
                        if (trigger.source && trigger.source.countCards("he")) {
                            player.choosePlayerCard(trigger.source, "he", true);
                        } else event.finish();
                        "step 2"
                        if (result.links) {
                            player.addToExpansion(result.links, trigger.source, 'give').gaintag.add('xinxjinbi');
                        };
                    },
                },
            },
            "_priority": 100,
        },

        xinxwusheng: {
            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xinxwusheng1.mp3", "ext:永夜之境/audio/xinxwusheng2.mp3"],
            trigger: {
                player: "damageBegin4",
                source: "damageBegin2",
            },
            forced: true,
            async content(event, trigger, player) {
                trigger.num += (game.roundNumber - 1);
            },
            group: "xinxwusheng_draw",
            subSkill: {
                draw: {
                    audio: "xinxwusheng",
                    logAudio: () => ["ext:永夜之境/audio/xinxwusheng3.mp3", "ext:永夜之境/audio/xinxwusheng4.mp3"],
                    trigger: {
                        player: "useCardToPlayered",
                    },
                    logTarget: "target",
                    usable: 1,
                    prompt2(event, player) {
                        return lib.translate.xinxwusheng_info.slice(lib.translate.xinxwusheng_info.indexOf("每")).slice(0, -1);
                    },
                    filter(event, player) {
                        return event.target != player && event.targets.length == 1 && event.target.countCards("h") > 0;
                    },
                    locked: true,
                    content() {
                        "step 0";
                        trigger.target.showHandcards();
                        game.delayx();
                        "step 1";
                        var cards = trigger.target.getCards("h");
                        var list = [];
                        for (var i = 0; i < cards.length; i++) {
                            list.add(get.color(cards[i]));
                        }
                        if (list.length == 1) event._result = { control: list[0] };
                        else {
                            list.sort();
                            trigger.target
                                .chooseControl(list)
                                .set("prompt", "选择一种颜色")
                                .set("ai", () => {
                                    let player = _status.event.player;
                                    if (get.value(player.getCards("h", { color: "red" })) >= get.value(player.getCards("h", { color: "black" }))) return "black";
                                    return "red";
                                });
                        }
                        "step 2";
                        var cards = trigger.target.getCards("h", { color: result.control });
                        if (cards.length) {
                            player.gain(cards, trigger.target, "giveAuto", "bySelf").gaintag = ['xinxwusheng_tag'];
                            trigger.target.draw(cards.length);
                        }
                        player.addTempSkill('xinxwusheng2');
                    },
                    sub: true,
                    "_priority": 0,
                },
            },
            "_priority": -20,
        },

        xinxwusheng2: {
            charlotte: true,
            onremove(player) {
                player.removeGaintag('xinxwusheng_tag');
            },
            mod: {
                ignoredHandcard: function (card, player) {
                    if (card.hasGaintag('xinxwusheng_tag')) return true;
                },
                cardDiscardable: function (card, player, name) {
                    if (name == 'phaseDiscard' && card.hasGaintag('xinxwusheng_tag')) return false;
                },
            },
        },
        xinxmingshi: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: "judge",
            },
            forced: true,
            usable(skill, player) {
                return player.hp;
            },
            content: function () {
                "step 0";
                player.draw();
                var str = get.translation(trigger.player) + "的" + (trigger.judgestr || "") + "判定为" + get.translation(trigger.player.judging[0]) + "，是否发动【明势】修改判定结果？";
                player
                    .chooseControl("spade", "heart", "diamond", "club", "cancel2")
                    .set("prompt", str)
                    .set("ai", function () {
                        //return '取消';
                        var judging = _status.event.judging;
                        var trigger = _status.event.getTrigger();
                        var res1 = trigger.judge(judging);
                        var list = lib.suit.slice(0);
                        var attitude = get.attitude(player, trigger.player);
                        if (attitude == 0) return 0;
                        var getj = function (suit) {
                            return trigger.judge({
                                name: get.name(judging),
                                nature: get.nature(judging),
                                suit: suit,
                                number: 5,
                            });
                        };
                        list.sort(function (a, b) {
                            return (getj(b) - getj(a)) * get.sgn(attitude);
                        });
                        if ((getj(list[0]) - res1) * attitude > 0) return list[0];
                        return "cancel2";
                    })
                    .set("judging", trigger.player.judging[0]);
                "step 1";
                if (result.control != "cancel2") {
                    player.addExpose(0.25);
                    //player.logSkill("xinfu_zhenyi", trigger.player);
                    player.popup(result.control);
                    game.log(player, "将判定结果改为了", "#y" + get.translation(result.control + 2) + 2);
                    trigger.fixedResult = {
                        suit: result.control,
                        color: get.color({ suit: result.control }),
                        number: 2,
                    };
                }
            },
            ai: {
                rejudge: true,
                tag: {
                    rejudge: 1,
                },
                expose: 0.5,
            },
            "_priority": 20,

        },
        xinxqizhen: {
            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xinxqizhen1.mp3", "ext:永夜之境/audio/xinxqizhen2.mp3"],
            trigger: {
                player: "phaseZhunbeiBegin",
            },
            locked: true,
            priority: 20,
            popup: false,
            filter(event, player) {
                return game.hasPlayer(function (current) {
                    return current != player && current.countCards('he');
                });
            },
            async cost(event, trigger, player) {
                event.result = await player
                    .chooseTarget(get.prompt("xinxqizhen"), `<div class="text center">获得一名其他角色一张牌</div>`, lib.filter.notMe, function (card, player, target) {
                        return target.countCards('he');
                    })
                    .set("ai", target => {
                        if (get.player().hp < 2) { return false };
                        return get.effect(target, { name: "guohe_copy2" }, get.player(), get.player())
                    }
                    )
                    .forResult();
            },
            async content(event, trigger, player) {
                const target = event.targets[0];
                player.logSkill('xinxqizhen', target);
                await player.gainPlayerCard(target, "he", 1, true);
                await player.loseHp();
            },
            ai: {
                order: 10,
                result: {
                    player: function (player, target) {
                        if (player.hp <= 2) return 0;
                    },
                },
            },
            marktext: "奇",
            intro: {
                mark: function (dialog, storage, player) {
                    if (player == game.me || player.isUnderControl()) {
                        var cards = player.getCards("s", function (card) {
                            return card.hasGaintag("xinxqizhen_tag");
                        });
                        if (!cards || !cards.length) return;
                        dialog.addAuto(cards);
                    }
                },
                markcount: function (storage, player) {
                    return player.countCards("s", function (card) {
                        return card.hasGaintag("xinxqizhen_tag");
                    });
                },
                onunmark: function (storage, player) {
                    var cards = player.getCards("s", function (card) {
                        return card.hasGaintag("xinxqizhen_tag");
                    });
                    if (cards.length) {
                        player.loseToDiscardpile(cards);
                    }
                },
            },
            mod: {
                aiOrder: function (player, card, num) {
                    if (get.itemtype(card) == "card" && card.hasGaintag("xinxqizhen_tag"))
                        return (
                            num +
                            (player.countCards("s", function (card) {
                                return card.hasGaintag("xinxqizhen_tag");
                            }) > player.maxHp
                                ? 0.5
                                : -0.5)
                        );
                },
            },
            group: ['xinxqizhen_hp', 'xinxqizhen_ls', 'xinxqizhen_be', 'xinxqizhen_damage'],

            subSkill: {
                hp: {
                    audio: "xinxqizhen",
                    logAudio: () => ["ext:永夜之境/audio/xinxqizhen3.mp3", "ext:永夜之境/audio/xinxqizhen4.mp3"],
                    trigger: {
                        player: "changeHp",
                    },
                    forced: true,
                    // line: {
                    //     color: [235, 96, 138],
                    // },
                    // getIndex: event => Math.abs(event.num),
                    filter(event, player) {
                        return event.num < 0;
                    },
                    async content(event, trigger, player) {
                        //player.loseToSpecial(get.cards(),'xinxqizhen_tag');
                        await player.draw();
                    },
                    priority: 20,
                    sourceSkill: "xinxqizhen",
                },
                ls: {
                    trigger: {
                        player: "loseEnd",
                    },
                    usable: 1,
                    forced: true,
                    sourceSkill: "xinxqizhen",
                    filter: function (event, player) {
                        if (!event.ss || !event.ss.length) return false;
                        for (var i in event.gaintag_map) {
                            if (event.gaintag_map[i].includes("xinxqizhen_tag")) return true;
                            return false;
                        }
                        return player.isDamaged();
                    },
                    async content(event, trigger, player) {
                        await player.recover();
                        //     if (player.maxHp < 5&&player !== _status.currentPhase)
                        //    { player.gainMaxHp();}
                    },
                    priority: 20,
                },
                be: {
                    trigger: {
                        global: ["gameDrawAfter"],
                        player: "gainAfter",
                    },
                    forced: true,
                    popup: false,
                    priority: 20,
                    filter: function (event, player) {
                        if (event.name == 'gain') return event.cards && event.cards.length;
                        return player.countCards('h');
                    },
                    async content(event, trigger, player) {
                        var cards = player.getCards('h');
                        if (cards.length) {
                            player.$give(cards, player, false);
                            game.log(player, "将", cards, "置于了武将牌上");
                            await player.loseToSpecial(cards, "xinxqizhen_tag").visible == true;
                            player.markSkill('xinxqizhen');
                        } else event.finish();
                    }

                }
            }
        },
        xinxshiyu: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                global: "useCard",
            },
            locked: true,
            filter(event, player) {
                if (event.all_excluded || event.player == player) return false;
                //return event.card.name == "tao"|| event.card.name == "jiu";
                return player.getCards('s', function (card) {
                    return card.hasGaintag('xinxqizhen_tag');
                }).length > 0 && event.card.name == "wuxie";
            },
            round: 1,
            async cost(event, trigger, player) {
                let str = "弃置两张“奇”取消" + get.translation(trigger.card) + "的所有目标";
                if (get.type(trigger.card) == "tao") str += "，然后你获得此牌且你可以使用之";
                event.result = await player
                    .chooseToDiscard('s', 2, get.prompt('xinxshiyu', trigger.player), str)
                    .set("ai", card => {
                        return _status.event.goon / 1.4 - get.value(card);
                    })
                    .set(
                        "goon",
                        (function () {
                            if (!trigger.targets.length) return -get.attitude(player, trigger.player);
                            var num = 0;
                            for (var i of trigger.targets) {
                                num -= get.effect(i, trigger.card, trigger.player, player);
                            }
                            return num;
                        })()
                    )
                    .setHiddenSkill("xinxshiyu")
                    .set("logSkill", ["xinxshiyu", trigger.player])
                    .forResult();

            },
            preHidden: true,
            popup: false,
            async content(event, trigger, player) {
                trigger.targets.length = 0;
                trigger.all_excluded = true;
                const cards = trigger.cards.filterInD();
                if (cards.length) {

                    await player.gain(cards, "gain2");
                    for (let i of cards) {
                        //if (player.getCards("h").includes(i) && player.hasUseTarget(i)) {
                        if (player.hasUseTarget(i)) {
                            await player.chooseUseTarget(i);
                        }
                    }
                }
            },
            // group:'xinxshiyu_clear',
            subSkill: {

                clear: {//②当你受到大于1点的伤害时，你可弃置一张“奇”令此伤害减半（向下取整）。

                    audio: "ext:永夜之境/audio:2",
                    trigger: {
                        player: "damageBegin4",
                    },

                    forced: true,
                    round: 1,
                    filter: function (event, player) {
                        return event.num > 1 && player.getCards('s', function (card) {
                            return card.hasGaintag('xinxqizhen_tag');
                        }).length > 0;
                    },
                    content: function () {
                        "step 0"
                        player.chooseToDiscard('s', get.prompt('xinxshiyu'), '弃置一张“奇”令此伤害减半', 1, function (card, player) {
                            if (!card.hasGaintag('xinxqizhen_tag')) return false;
                            return true;
                        }).set('complexCard', true).logSkill = 'xinxshiyu';
                        "step 1"
                        if (result.bool) {
                            //event.num=Math.floor(result.cards.length);
                            event.num = Math.floor(result.cards.length);
                        }
                        else {
                            player.storage.counttrigger.xinxshiyu_clear--;
                            event.finish();
                        }
                        "step 2"
                        //var num = (Math.ceil(trigger.num / 2)); //向上取整

                        var num = (Math.floor(trigger.num / 2));//向下取整
                        trigger.num = num;

                    },
                }

            }

        },
        xinxlihuo: {
            trigger: {

                player: "phaseJieshuBegin",
            },
            audio: "ext:永夜之境/audio:4",
            popup: false,
            filter: function (event, player) {
                return player.getCards('s', function (card) {
                    return card.hasGaintag('xinxqizhen_tag');
                }).length > 1;
            },
            check(event, player) {
                return player.getCards('s', function (card) {
                    return card.hasGaintag('xinxqizhen_tag');
                }).length > 5;
            },
            async cost(event, trigger, player) {
                event.result = await player.chooseCardTarget({
                    prompt: get.prompt("xinxlihuo"),
                    prompt2: `<div class="text center">弃置两张“奇”，并对一名其他角色造成一点火焰伤害。</div>`,
                    position: "s",
                    filterCard(card, player) {
                        return card.hasGaintag('xinxqizhen_tag');
                    },
                    selectCard: 2,
                    filterTarget(card, player, target) {
                        return player != target;
                    },
                    ai1(card) {
                        return -get.value(card);
                    },
                    ai2(target) {
                        let att = get.attitude(_status.event.player, target);
                        if (att <= 0) return 10;
                        return 2;
                    },
                }).
                    set('complexCard', true).forResult();

            },
            async content(event, trigger, player) {
                await player.discard(event.cards);
                player.logSkill('xinxlihuo', event.targets[0]);
                await event.targets[0].damage('fire', player);
            },
        },
        xinxzhaohan: {
            audio: "ext:永夜之境/audio:4",

            trigger: {
                global: "phaseBegin",

            },
            locked: true,
            forced: true,
            preHidden: true,
            priority: 20,
            async content(event, trigger, player) {
                // var num = player.hp
                // await player.chooseToDiscard(true, 'he',num);
                // player.draw();
                let cards = get.cards(player.hp);
                await game.cardsGotoOrdering(cards);

                const {
                    result: { bool, links },
                } = await player
                    .chooseButton(["昭汉：是否使用其中的一张牌？", cards])
                    .set("filterButton", button => {
                        return get.player().hasUseTarget(button.link);
                    })
                    .set("ai", button => {
                        return get.event().player.getUseValue(button.link);
                    });
                if (bool) {
                    const card = links[0];
                    cards.remove(card);
                    // player.$gain2(card, false);
                    await game.delayx();
                    await player.chooseUseTarget(true, card, false, 'nodistance');
                    cards = cards.filterInD();
                }
                if (cards.length) {
                    cards.reverse();
                    game.cardsGotoPile(cards.filterInD(), "insert");
                    game.log(player, "将", get.cnNumber(cards.length), "张牌置于了牌堆顶");
                }

                if (_status.currentPhase !== player) return false;
                const next = player.chooseToMove('昭汉：替换其中任意张牌');
                next.set('list', [['牌堆顶', cards], ['你的手牌', player.getCards('h')]]);
                next.set('filterMove', (from, to) => typeof to != 'number');
                next.set('filterOk', moved => moved[1].some(i => !get.event().player.getCards('h').includes(i)));
                next.set('processAI', list => {
                    const player = get.event().player;
                    let allcards = list[0][1].slice(0), cards = [];
                    if (list.length > 1) allcards = allcards.concat(list[1][1]);
                    let canchoose = allcards.slice();
                    const getv = button => {
                        if (button.name == 'sha' && allcards.filter(card => {
                            return card.name == 'sha' && !cards.filter(() => button == card).length;
                        }).length > player.getCardUsable({ name: 'sha' })) return 10;
                        return -player.getUseValue(button, player);
                    };
                    while (cards.length < 100) {
                        canchoose.sort((a, b) => getv(b) - getv(a));
                        cards.push(canchoose.shift());
                    }
                    return [cards, canchoose];
                });

                const result = await next.forResult();
                if (result.bool) {
                    event.forceDie = true;
                    const moved = result.moved[0];
                    const hs = player.getCards('h');
                    let lose = [], gain = cards.slice();
                    for (const i of moved) {
                        if (hs.includes(i)) lose.push(i);
                        else gain.remove(i);
                    }
                    if (lose.length) await player.lose(lose.slice().reverse(), ui.cardPile, 'insert');
                    if (gain.length) await player.gain(gain, 'draw');
                    for (const i of moved.slice().reverse()) {
                        if (!(('hejsdx').includes(get.position(i, true)))) {
                            i.fix();
                            ui.cardPile.insertBefore(i, ui.cardPile.firstChild);
                        }
                    }
                    game.updateRoundNumber();
                }
            },
        },
        xinxrenshi: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                player: "useCardToPlayered",
            },
            usable: 1,
            forced: true,
            locked: false,
            filter(event, player) {
                if (event.player == event.target || event.targets.length != 1) return false;
                return (player == event.player ? event.target : event.player).countCards('h');
            },
            logTarget(event, player) {
                return player == event.player ? event.target : event.player;
            },
            check(event, player) {
                return get.attitude(player, player == event.player ? event.target : event.player) <= 0;
            },
            async content(event, trigger, player) {
                const target = trigger.targets[0];
                const result = await player
                    .choosePlayerCard(target, "h", "visible", "使用其中一张牌")
                    .set("filterButton", button => {
                        return _status.event.player.hasUseTarget(button.link);
                    })
                    .set("ai", button => {
                        return _status.event.player.getUseValue(button.link);
                    }).forResult();
                if (result.bool && result.links?.length) {
                    let card = result.links[0];
                    event.card = card;
                    player.$gain2(card, false);
                    await game.delayx();
                    await player.chooseUseTarget(card, true, false, 'nodistance');
                } else {
                    const cards = player.getCards('h');
                    await player.modedDiscard(cards);
                }
            },
            priority: 20,
        },
        xinxchushi: {
            derivation: ["xinxchushid", "xinxchushi_draw", "xinxchushi_lose"],
            audio: "ext:永夜之境/audio:2",
            limited: true,
            skillAnimation: true,
            animationColor: "fire",
            enable: "phaseUse",
            usable: 1,
            filterTarget: true,
            filter(event, player) {
                const storage = player.getStorage("xinxchushi");
                return storage.length < 3;
            },
            async content(event, trigger, player) {
                player.awakenSkill('xinxchushi');
                const target = event.target || player;
                player.loseMaxHp();
                const list = ["xinxchushid", "xinxchushi_draw", "xinxchushi_lose"];
                let choice;
                if (list.length == 1) choice = {
                    control: list[0]
                };
                else
                    choice = await player.chooseControl(list)
                        .set('choiceList', (() => {
                            return list.map(i => '<div class="skill">【' + lib.translate[i] + '】</div><div>' + lib.translate[i + '_info'] + '</div>');
                        })())
                        .set("ai", () => {
                            return get.event().choice;
                        })
                        .set("choice", get.attitude(player, target) > 0 ? "xinxchushid" : "xinxchushi_lose")
                        .set("filterButton", button => {
                            const name = button.link[2];
                            return !player.getStorage("xinxchushi").includes(name);
                        })
                        .set("prompt", "选择令" + get.translation(target.name) + "获得一种效果")
                        .set('displayIndex', false).forResult();
                if (choice.control) {
                    const control = choice.control;
                    player.popup(control);
                    target.addSkills(control);
                    //player.markAuto("xinxchushi", [control]);
                    await game.delayx();
                }
            },
            ai: {
                order: 10,
                result: {
                    player(target) {
                        const player = _status.event.player;
                        const usedOptions = player.storage.xinxchushi || [];
                        if (usedOptions.length === 1) return -30;
                        if (player == target) {
                            if (!usedOptions.includes("xinxchushid")) {
                                return 20;
                            } else if (!usedOptions.includes("xinxchushi_draw")) {
                                return 15;
                            }
                        }
                        if (player.isEnemyOf(target)) {
                            if (usedOptions.includes("xinxchushid") && usedOptions.includes("xinxchushi_draw")) {
                                return -10;
                            }
                        }
                        return -10;
                    }
                },
            },
            subSkill: {
                damage: {
                    audio: "ext:永夜之境/audio:2",
                    trigger: {
                        source: "damageBegin2",
                    },
                    forced: true,
                    charlotte: true,
                    //nopop: true,
                    usable: 1,
                    async content(event, trigger, player) {
                        trigger.num++;
                    },
                    mark: true,
                    marktext: "北定",
                    intro: {
                        content: "<li>来自$杏诸葛亮<br><li>当你每回合首次造成伤害时，此伤害+1。当你受到大于1的伤害时，此伤害改为1。",
                    },
                },
                draw: {
                    audio: "ext:永夜之境/audio:2",
                    trigger: {
                        player: ["phaseZhunbeiBegin", "phaseEnd"],
                    },
                    charlotte: true,
                    forced: true,
                    async content(event, trigger, player) {
                        await player.draw();
                        const result =
                            await player.
                                chooseCard("请重铸一张牌", 'he', 1, true)
                                .forResult();
                        if (result?.bool && result.cards?.length) {
                            await player.recast(result.cards);
                        }
                    },
                    mark: true,
                    marktext: "整驽",
                    intro: {
                        content: "<li>来自$杏诸葛亮<br><li>准备阶段或结束阶段，你摸一张牌，然后重铸一张牌。",
                    },
                    "_priority": 10,
                },
                lose: {
                    audio: "ext:永夜之境/audio:2",
                    trigger: {
                        global: "roundStart",
                    },
                    priority: 100,
                    charlotte: true,
                    forced: true,
                    //nopop: true,
                    async content(event, trigger, player) {
                        if (game.getAllGlobalHistory('everything', evt => {
                            return evt.name == 'xinxchushi_lose' && evt.player == player;
                        }).indexOf(event) % 2 == 1) {
                            await
                                player.loseMaxHp();
                            return false;
                        }
                        else player.loseHp();
                    },
                    mark: true,
                    marktext: "攘奸",
                    intro: {
                        content: "<li>来自$杏诸葛亮<br><li>每轮开始时，你失去1点体力。若为偶数次发动技能，则减少1点体力上限。",
                    },
                }
            }
        },
        xinxchushid: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                source: "damageBegin2",
            },
            forced: true,
            charlotte: true,
            //nopop: true,
            usable: 1,
            async content(event, trigger, player) {
                trigger.num++;
            },
            mark: true,
            marktext: "北定",
            intro: {
                content: "<li>来自$杏诸葛亮<br><li>当你每回合首次造成伤害时，此伤害+1。当你受到大于1的伤害时，此伤害改为1。",
            },
            group: 'xinxchushid_cl',
            subSkill: {
                cl: {
                    audio: "ext:永夜之境/audio:1",
                    trigger: {
                        player: "damageBegin4"
                    },
                    forced: true,
                    filter: function (event, player) {
                        return event.num > 1;
                    },
                    async content(event, trigger, player) {
                        trigger.num = 1;
                    },
                }
            }
        },

        xinxyinshi: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: ["useCard", "respond"],
            },
            //chargeSkill: 1,
            usable: 1,
            locked: false,
            // forced: true,
            filter(event, player, name) {
                //  if ((!event.cards) || !player.countCharge()) return false;
                if ((!event.cards)) return false;
                return get.type(event.card) == 'basic' || get.type(event.card) == 'trick';
            },
            async content(event, trigger, player) {
                // await  player.removeMark('charge', 1);
                //   player.gain(game.createCard(trigger.card), "gain2").gaintag = ['xinxyinshi_tag'];
                const card = game.createCard(trigger.card);
                card.classList.add('glow');
                await player.gain(card, "gain2");
                player.addGaintag(card, 'xinxyinshi_tag');
                player.gain(lib.card.ying.getYing(1), "gain2").gaintag = ['xinxyinshi_tag'];

            },
            mod: {
                ignoredHandcard: function (card, player) {
                    if (card.hasGaintag('xinxyinshi_tag')) return true;

                },
                cardDiscardable: function (card, player, name) {
                    if (name == 'phaseDiscard' && card.hasGaintag('xinxyinshi_tag')) return false;

                },

            },
            group: ['xinxyinshi_lose'],
            subSkill: {
                charge: {
                    trigger: {
                        global: "phaseBefore",
                        player: "enterGame",
                    },
                    forced: true,
                    popup: false,
                    // filter(event, player, name) {
                    //  if (!player.countCharge(true)) return false;
                    // return (name != 'phaseBefore' || game.phaseNumber == 0);
                    // },
                    content() {
                        player.addCharge(3);
                    },
                },
                add: {
                    charlotte: true,
                    mod: {
                        ignoredHandcard(card, player) {
                            if (get.name(card) == "ying") return true;
                        },

                        cardDiscardable(card, player, name) {
                            if (name == "phaseDiscard" && (get.name(card) == "ying")) return false;
                        },
                    },

                    sub: true,
                    sourceSkill: "xinxyinshi",
                    "_priority": 0,
                },

                lose: {
                    charlotte: true,
                    trigger: {
                        player: ["loseAfter"],
                        global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
                    },
                    filter: function (event, player) {
                        var evt = event.getl(player);
                        if (!evt || !evt.cards || !evt.cards.length) return false;
                        if (event.name == 'lose') {
                            for (var i in event.gaintag_map) {
                                if (event.gaintag_map[i].includes('xinxyinshi_tag')) return true;
                            }
                            return false;
                        }
                        return player.hasHistory('lose', function (evt) {
                            if (event != evt.getParent()) return false;
                            for (var i in evt.gaintag_map) {
                                if (evt.gaintag_map[i].includes('xinxyinshi_tag')) return true;
                            }
                            return false;
                        });
                    },
                    direct: true,
                    popup: false,
                    priority: 70,
                    content: function () {
                        'step 0'
                        var cardx = []
                        var cards = trigger.getl(player).cards, ids = [];
                        if (trigger.name == 'lose') {
                            for (var i in trigger.gaintag_map) {
                                if (trigger.gaintag_map[i].includes('xinxyinshi_tag')) ids.push(i);
                            }
                        }
                        else player.getHistory('lose', function (evt) {
                            if (trigger != evt.getParent()) return false;
                            for (var i in evt.gaintag_map) {
                                if (evt.gaintag_map[i].includes('xinxyinshi_tag')) ids.push(i);
                            }
                        });
                        for (var card of cards) {
                            if (ids.includes(card.cardid)) cardx.push(card);
                        }
                        game.cardsGotoSpecial(cardx);
                        game.log(cardx, '已移出游戏');
                        'step 1'
                        if (!player.countCards('s', function (card) {
                            return card.hasGaintag('xinxyinshi_tag');
                        })) player.unmarkSkill('xinxyinshi');
                    },
                    sub: true,
                    sourceSkill: "xinxyinshi",
                    "_priority": 100,
                },

            },

        },




        xinxruilue: {
            audio: "ext:永夜之境/audio:2",
            enable: "phaseUse",

            usable: 1,
            filterTarget: function (card, player, target) {
                return target != player && target.countCards("he");
            },
            content() {

                "step 0";
                var ts = target.getCards("he");
                if (ts.length < 1) event.finish();
                else {
                    var hs = player.getCards("he");

                    if (!hs.length) {
                        player.viewCards(get.translation(target) + "的牌");
                        event.finish();
                        return;
                    }
                    var next = player.chooseToMove("睿略：交换任意张牌");
                    next.set("list", [
                        [get.translation(target) + "的牌", ts, "xinxruilue_tag"],
                        ["你的牌", hs],
                    ]);
                    next.set("filterMove", function (from, to, moved) {
                        if (typeof to == "number") return false;
                        var player = _status.event.player;
                        var hs = player.getCards("he");
                        var changed = hs.filter(function (card) {
                            return !moved[1].includes(card);
                        });
                        var changed2 = moved[1].filter(function (card) {
                            return !hs.includes(card);
                        });
                        if (changed.length < 100) return true;
                        var pos1 = moved[0].includes(from.link) ? 0 : 1,
                            pos2 = moved[0].includes(to.link) ? 0 : 1;
                        if (pos1 == pos2) return true;
                        if (pos1 == 0) {
                            if (changed.includes(from.link)) return true;
                            return changed2.includes(to.link);
                        }
                        if (changed2.includes(from.link)) return true;
                        return changed.includes(to.link);
                    });
                    next.set("max", Math.min(hs.length, ts.length, Infinity));
                    next.set('processAI', list => {
                        if (_status.event.max) {
                            let gain = list[0][1].sort((a, b) => {
                                return player.getUseValue(b, null, true) - player.getUseValue(a, null, true);
                            }).slice(0, _status.event.max), give = list[1][1].sort((a, b) => {
                                return get.value(a, player) - get.value(b, player);
                            }).slice(0, _status.event.max);
                            for (let i of gain) {
                                if (get.value(i, player) < get.value(give[0], player)) continue;
                                let j = give.shift();
                                list[0][1].remove(i);
                                list[0][1].push(j);
                                list[1][1].remove(j);
                                list[1][1].push(i);
                                if (!give.length) break;
                            }
                        }
                        return [list[0][1], list[1][1]];
                    });
                }
                "step 1";
                var hs = player.getCards("he"),
                    ts = target.getCards("he");
                var cards1 = [],
                    cards2 = [];
                for (var i of result.moved[0]) {
                    if (!ts.includes(i)) cards1.push(i);
                }
                for (var i of result.moved[1]) {
                    if (!hs.includes(i)) cards2.push(i);
                }
                if (cards1.length) {
                    player.swapHandcards(target, cards1, cards2);
                }
            },
            ai: {
                order: 12,
                result: {
                    target: -1,
                },
            },
        },
        xinxbainei: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "damageEnd",
            },
            persevereSkill: true,
            forced: true,
            filter(event, player) {
                return event.card;
            },
            async content(event, trigger, player) {
                // let cards = [],
                //     num = player.getDamagedHp();
                // while (cards.length < num) {
                //     const card = get.cardPile(card => {
                //         if (get.type(card) != "basic") return false;
                //         if (!cards.length) return true;
                //         return cards.every(cardx => cardx.name != card.name);
                //     });
                //     if (card) cards.add(card);
                //     else break;
                // }
                // if (cards.length) await player.gain(cards, "gain2"); 从牌堆或弃牌堆中获得X张牌名各不相同的基本牌（X为你已损失的体力值）
                if (get.itemtype(trigger.cards) == "cards" && get.position(trigger.cards[0], true) == "o") {
                    await player.chooseUseTarget(trigger.cards, false);
                    if (player.hasHistory('sourceDamage', (evt) => evt.getParent(4) == event)) {
                        await player.tempBanSkill("xinxbainei");
                    }
                }
            },
            group: 'xinxbainei_chong',
            subSkill: {
                chong: {
                    trigger: {
                        global: "phaseAfter",
                    },
                    forced: true,
                    popup: false,
                    logTarget: "player",
                    lastDo: true,
                    async content(event, trigger, player) {
                        const skills = player.getSkills(null, false, false).filter(skill => {
                            var info = get.info(skill);
                            if (info && info.charlotte) {
                                return true;
                            }
                        });
                        if (skills.length) await player.removeSkills(skills);

                    },
                    ai: {
                        expose: 0.5,
                        threaten: 3,
                    },

                },
            }

        },

        xinxlianyin: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: "roundStart",

            },
            filter(event, player) {
                return game.hasPlayer(target => {
                    return player != target && target.countCards('he');
                });
            },
            async cost(event, trigger, player) {
                event.result = await player.chooseTarget(get.prompt2('xinxlianyin'), (card, player, target) => {
                    return player != target && target.countCards('he');
                }).set('ai', target => {
                    let player = _status.event.player;
                    return -get.sgn(get.attitude(player, target)) * target.countCards('he');
                }).forResult();
            },
            async content(event, trigger, player) {
                const target = event.targets[0];
                await target.addToExpansion(target.getCards('he').randomGets(1), 'giveAuto', target).set("gaintag", ["xinxlianyin"]);;
                target.addSkill('xinxlianyin_add');
            },
            ai: {
                order: 9,
                result: {
                    target: function (player, target) {
                        if (player.inRange(target)) return -1.3;
                        return -1;
                    },
                },
            },
            //marktext: "营",
            markimage: "image/card/huogong.png",
            onremove: function (player, skill) {
                var cards = player.getExpansions(skill);
                if (cards.length) player.loseToDiscardpile(cards);
            },
            intro: {
                content: "expansion",
                markcount: "expansion",
            },

            group: 'xinxlianyin_gain',
            subSkill: {
                gain: {
                    charlotte: true,
                    audio: "ext:永夜之境/audio:2",
                    trigger: {
                        global: "die",
                    },
                    filter: function (event, player) {
                        return event.player.getExpansions('xinxlianyin').length;
                    },
                    priority: 100,
                    logTarget: "player",
                    forced: true,
                    content() {
                        player.gain(trigger.player.getExpansions('xinxlianyin'), trigger.player, 'give');

                    },
                    sub: true,
                    sourceSkill: "xinxlianyin",

                },
                add: {
                    audio: "ext:永夜之境/audio:2",
                    trigger: {
                        //player: ["phaseZhunbeiBegin","phaseJieshuBegin"],
                        player: "useCardToPlayered",
                    },
                    filter: function (event, player) {
                        return player.countCards('he') && player == event.target;
                    },
                    charlotte: true,
                    forced: true,
                    content() {
                        'step 0'
                        player.chooseCard("选择一张牌置于武将牌上称为“营”", "he", true);
                        'step 1'
                        if (result.cards) {
                            player.addToExpansion(result.cards, trigger.player, 'give').gaintag.add('xinxlianyin');
                        };
                    },
                }
            },

        },
        xinxfenkui: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: "useCard",
            },
            forced: true,
            filter(event, player) {
                let cards = event.player.getExpansions('xinxlianyin');
                let suits = cards.map(card => get.suit(card));
                return suits.includes(get.suit(event.card));
            },
            logTarget: "player",
            async content(event, trigger, player) {
                var num = player.countMark("xinxfenkui");
                const list = ['横置角色', '造成伤害']
                const enemies = game.filterPlayer(current => current != player && !current.isLinked() && -get.attitude(player, current));
                const result = await player.chooseControl(list).set('prompt', get.skillTranslation(event.name) + ':请选择一项')
                    .set('ai', () => {
                        if (enemies.length > 0) {
                            return '横置角色';
                        } else {
                            return '造成伤害';
                        }
                    })
                    .set('choiceList', ["横置至多两名角色", "对一名其他角色造成" + (num) + "点火焰伤害"])
                    .forResult();
                switch (result.control) {
                    case '横置角色':
                        const result = await player
                            .chooseTarget("横置至多两名角色", [1, 2], (card, player, target) => {
                                return !target.isLinked();
                            })
                            .set('ai', function (target) {
                                return -get.attitude(_status.event.player, target);
                            })
                            .forResult();
                        if (result.bool) {
                            const targets = result.targets;
                            player.line(targets);
                            player.addMark("xinxfenkui", 1);
                            targets.forEach(i => i.link(true));
                        }
                        break;
                    case '造成伤害':
                        const result1 = await player
                            .chooseTarget("选择一名其他角色，对其造成" + (num) + "点伤害", (card, player, target) => {
                                return target !== player;
                            })
                            .set("ai", target => -get.attitude(_status.event.player, target))
                            .forResult();
                        if (result1.bool) {
                            const target = result1.targets[0];
                            player.line(target);
                            await player.removeMark(("xinxfenkui"), player.countMark("xinxfenkui"));
                            await target.damage('fire', player, num);
                        }
                        break;
                }
            },
            onremove: true,
            marktext: "焚",
            intro: {
                content: `${get.poptip('xinxfenkui')}造成的火焰伤害+#`,
            },
        },
        xinxqianyi: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                global: "phaseJieshuBegin",
            },
            filter(event, player) {
                return get.discarded().filterInD("d").length;
            },
            forced: true,
            async content(event, trigger, player) {
                player.changeSkin({ characterName: "xinx_simayi" }, "xinx_simayi");
                const history = player.getHistory('useCard', evt => evt.card && !get.is.damageCard(evt.card)).length || 1;
                let cards = get.discarded().filterInD("d");
                const num = Math.min(3, history);
                if (num) {
                    const result = await player.chooseButton(['###潜翼###选择获得至多' + get.cnNumber(num) + '张非延时牌', cards], [1, num])
                        .set("filterButton", button => {
                            return get.type(button.link) !== 'delay';
                        })
                        .set('ai', button => {
                            return get.value(button.link, get.event().player);
                        }).forResult();
                    if (result?.bool) {
                        await player.gain(result.links, 'gain2').set('gaintag', ["xinxqianyi"]);
                    }
                }
                player.when({ global: 'phaseEnd' }).step(async () => {
                    player.unmarkSkill('xinxqianyi');
                    player.removeMark('xinxqianyi', player.countMark('xinxqianyi'));
                });
            },
            getCards() {
                let cards = [],
                    targets = game.players.slice().concat(game.dead.slice());
                for (const target of targets) {
                    const history = target.getHistory("lose", evt => evt.position == ui.discardPile);
                    if (history.length) {
                        for (const evt of history) cards.addArray(evt.cards2.filterInD("d"));
                    }
                }
                const historyx = game.getGlobalHistory("cardMove", evt => evt.name == "cardsDiscard");
                if (historyx.length) {
                    for (const evtx of historyx) cards.addArray(evtx.cards.filterInD("d"));
                }
                return cards.filter(card => get.tag(card, "damage"));
            },
            lastDo: true,
            onremove: true,
            marktext: "潜翼",
            intro: {
                content: "本回合已至少使用#张非伤害牌",
            },
            group: ['xinxqianyi_add'],
            subSkill: {
                add: {
                    trigger: {
                        player: "useCard",
                    },
                    forced: true,
                    popup: false,
                    "_priority": -10,
                    filter: function (event, player) {
                        return !get.is.damageCard(event.card) && player.countMark("xinxqianyi") < 3;
                    },
                    async content(event, trigger, player) {
                        player.addMark('xinxqianyi', 1, false);
                    },
                },
            }
        },
        xinxquanbian: {
            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xinxquanbian1.mp3", "ext:永夜之境/audio/xinxquanbian2.mp3"],
            trigger: {
                global: "phaseBegin",
            },
            limited: true,
            skillAnimation: true,
            animationColor: "thunder",
            filter: function (event, player) {
                return player.countCards("h", card => card.hasGaintag("xinxqianyi")) >= 3 && event.player != player;
            },
            //async content(event, trigger, player) {
            content: function () {
                "step 0";
                player.awakenSkill(event.name);
                //player.addTempSkill('xinxquanbian_buff', { player: 'phaseUseAfter' });
                player.addSkill('xinxquanbian_buff');
                player.$fullscreenpop("权变", "thunder");
                player.changeSkin({ characterName: "xinx_simayi" }, "xinx_simayi_shadow");
                var next = player.phaseUse();
                event.next.remove(next);
                trigger.next.push(next);
                "step 1";
                var targets = game.filterPlayer(current => {
                    return current.countGainableCards(player, "ej");
                });
                if (targets.length == 0) event._result = { bool: false };
                else if (targets.length == 1) event._result = { bool: true, targets: targets };
                else
                    player
                        .chooseTarget("权变：获得场上的一张牌", true, (card, player, target) => {
                            return target.countGainableCards(player, "ej");
                        })
                        .set("ai", target => {
                            if (target == _status.event.player) return 10;
                            if (get.attitude(_status.event.player, target) < 0) {
                                if (
                                    target.hasCard(card => {
                                        return get.value(card, player) >= 6;
                                    })
                                )
                                    return 12;
                                return 8;
                            }
                            return 0;
                        });
                "step 2";
                if (result.bool) {
                    var target = result.targets[0];
                    event.target = target;
                    player.gainPlayerCard("ej", target, true);
                }
            },
            subSkill: {
                buff: {
                    audio: "xinxquanbian",
                    logAudio: () => ["ext:永夜之境/audio/xinxquanbian3.mp3", "ext:永夜之境/audio/xinxquanbian4.mp3"],
                    trigger: {
                        player: "useCardToPlayer",
                    },
                    forced: true,
                    charlotte: true,
                    filter(event, player) {
                        if (event.target == player || !event.target.countCards("h")) { return false; }
                        if (event.cards && event.cards.some(c => c.hasGaintag('xinxqianyi'))) return true;
                        var parent = event.getParent();
                        var history = player.getHistory('lose', function (evt) {
                            return evt.getParent() === parent;
                        });
                        for (var i = 0; i < history.length; i++) {
                            var evt = history[i];
                            if (evt.gaintag_map) {
                                for (var key in evt.gaintag_map) {
                                    if (evt.gaintag_map[key].includes("xinxqianyi")) {
                                        return true;
                                    }
                                }
                            }
                            if (evt.cards && evt.cards.some(c => c.hasGaintag('xinxqianyi'))) {
                                return true;
                            }
                        }
                        return false;
                    },
                    logTarget: "target",
                    async content(event, trigger, player) {
                        const target = trigger.target;
                        target.chooseToDiscard(1, "h", true, { color: "red" })
                            .set('prompt', "权变：弃置一张红色手牌");
                    },
                }
            }
        },
        //当有角色使用虚拟牌或点数为7的牌时，你可以选择一名其他角色，并从牌堆或弃牌堆中获得三张类型各不相同的牌，然后你选择一项：1.令其执行与你同样的操作；2.令其弃置一种类型的所有手牌。
        xinxshunhua: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: "useCard",
            },
            filter(event, player) {
                // if (event.getParent(2).name === 'xinxshunhua') return false;
                // return (get.is.convertedCard(event.card) || get.is.virtualCard(event.card));
                return (get.is.virtualCard(event.card));
            },
            usable: 1,
            frequent: true,
            init(player) {
                player.storage.xinxshunhuaCount = 0;
            },
            async cost(event, trigger, player) {
                event.result = await player
                    .chooseTarget(get.prompt2("xinxshunhua"), function (card, player, target) {
                        return target != player;
                    })
                    .set("ai", target => {
                        const player = get.player();
                        const attitude = get.attitude(player, target);

                        const hasAlly = game.hasPlayer(current => get.attitude(player, current) > 0 && current !== target);

                        if (hasAlly && attitude >= 1) {
                            return 3;
                        }

                        if (hasAlly && attitude <= 0) {
                            return 1;
                        }
                    })
                    .forResult();
            },
            async content(event, trigger, player) {
                const num = Math.max(1, 3 - player.storage.xinxshunhuaCount);
                const target = event.targets[0];
                var cards = [];
                for (var i = 0; i < num; i++) {
                    var card = get.cardPile(cardx => {
                        return cards.filter(cardxx => get.type2(cardxx) == get.type2(cardx)).length == 0;
                    }, "random");
                    if (card) cards.push(card);
                }
                if (cards.length) player.gain(cards, "gain2");
                const attitude = get.attitude(player, target);

                let choiceIndex;
                if (attitude > 0) {
                    choiceIndex = 0;
                } else {
                    choiceIndex = 1;
                }
                const list = ['令其摸牌', '令其弃牌']
                const result = await player.chooseControl(list).set('prompt', get.skillTranslation(event.name) + ':请选择一项').set('ai', () => choiceIndex)
                    .set('choiceList', ["令其从牌堆或弃牌堆中获得" + num + "张类型各不相同的牌", "令其弃置一种类型的所有手牌"])
                    .forResult();
                switch (result.control) {
                    case '令其摸牌':
                        var cards = [];
                        for (var i = 0; i < num; i++) {
                            var card = get.cardPile(cardx => {
                                return cards.filter(cardxx => get.type2(cardxx) == get.type2(cardx)).length == 0;
                            }, "random");
                            if (card) cards.push(card);
                        }
                        if (cards.length) target.gain(cards, "gain2");
                        break;
                    case '令其弃牌':
                        const getNum = type => {
                            let num = ["basic", "trick", "equip"].indexOf(type);
                            if (num === -1) num = 3;
                            return num;
                        };
                        const types = target
                            .getDiscardableCards(target, "h")
                            .reduce((list, card) => {
                                return list.add(get.type2(card));
                            }, [])
                            .sort((a, b) => getNum(a) - getNum(b));
                        if (types.length) {
                            const {
                                control
                            } = await target
                                .chooseControl(types)
                                .set("ai", () => {
                                    const target = get.event().player,
                                        types = get.event().controls.slice();
                                    const getNum = type => {
                                        const cards = target.getDiscardableCards(target, "h").filter(card => get.type2(card) == type);
                                        const countCards = (target, player, cards) => {
                                            return target.countCards("h") - (target == player ? cards.length : 0);
                                        };
                                        const max = game
                                            .findPlayer(target => {
                                                return !game.hasPlayer(target2 => {
                                                    return countCards(target2, player, cards) > countCards(target, player, cards);
                                                });
                                            })
                                            .countCards("h");
                                        return (
                                            Math.min(
                                                max,
                                                cards.reduce((sum, card) => sum + get.cardNameLength(card), 0)
                                            ) / cards.length
                                        );
                                    };
                                    return types.sort((a, b) => {
                                        return getNum(b) - getNum(a);
                                    })[0];
                                })
                                .set("prompt", "弃置一种类别的所有手牌").forResult();
                            if (control) {
                                const cards = target.getDiscardableCards(target, "h").filter(card => get.type2(card) == control);
                                await target.discard(cards);
                            }
                        }
                        break;
                }
                player.storage.xinxshunhuaCount++;
            }
        },
        xinxbaiyi: {
            audio: "ext:永夜之境/audio:2",
            enable: "phaseUse",
            // usable: 1,
            filter(event, player, name) {
                if (!player.hasSkill('xinxtaoyin') && player.getStorage("xinxbaiyi_used").length > 0) {
                    return false;
                }
                return player.getStorage("xinxbaiyi_used").length < 2;
            },
            filterTarget(card, player, target) {
                if (player.getStorage("xinxbaiyi_used").length >= 2) {
                    return false;
                }
                if (!player.getStorage("xinxbaiyi_used").includes('draw')) {
                    return target.countCards("hejxs") > 0;
                }
                return target.countCards("x") > 0;
            },
            log: false,
            async content(event, trigger, player) {
                const target = event.targets[0];
                const name = get.translation(target.name);
                const dialog = ["请选择一项", [[["draw", `将${name}区域内的一半牌置于其武将牌上`],
                ["gain", `失去${get.poptip('xinxtaoyin')}并获得${name}武将牌上所有的牌`],], "textbutton",],
                ];
                const next = player.chooseButton(dialog);
                next.set("targetx", target);
                next.set("filterButton", function (button) {
                    const evt = _status.event;
                    const { targetx } = evt;
                    if (player.getStorage("xinxbaiyi_used").includes(button.link)) return false;
                    if (button.link == "gain") {
                        return targetx.countCards("xs", card => !card._cardid) > 0 && player.hasSkill('xinxtaoyin');
                    }
                    if (button.link === "draw") {
                        return targetx.countCards("hej") > 0;
                    }
                    return true;
                })
                next.set("ai", (button) => {
                    let player = get.player();
                    const evt = _status.event;
                    const { targetx } = evt;
                    const buttons = get.event().dialog.buttons.slice();
                    /* if (buttons.includes('gain') && targetx.countCards("xs", card => !card._cardid) > 0&& player.hasSkill('xinxtaoyin')) {
                        return "gain";
                    } */
                    const cards = player.getExpansions('xinxbaiyi');
                    if (button.link == 'gain' && cards.filter(card => get.is.damageCard(card)).length > 3) {
                        return 5;
                    }
                    if (button.link == 'draw' && !player.getStorage("xinxbaiyi_used").includes("draw")) {
                        return 5;
                    }
                    return -1;//(!player.getStorage("xinxbaiyi_used").includes(button.link))
                });
                const result = await next.forResult();
                if (result?.bool) {
                    switch (result.links[0]) {
                        case "gain":
                            player.logSkill(event.name);
                            player.removeSkills('xinxtaoyin');
                            await player.gain(target.getCards("xs", card => !card._cardid), "draw");
                            break;
                        case "draw":
                            player.logSkill(event.name);
                            var num = Math.ceil(target.countCards("hej") / 2);
                            const {
                                cards
                            } = await player.choosePlayerCard(target, "hej", num, "将一半牌置于其武将牌上", true).forResult();
                            if (result.cards) {
                                target.addToExpansion(cards, "giveAuto", target).gaintag.add("xinxbaiyi_gain");
                                player.addSkill("xinxbaiyi_gain");
                            }
                            break;
                    }
                    player.addTempSkill("xinxbaiyi_used", "phaseEnd");
                    player.markAuto("xinxbaiyi_used", [result.links[0]]);
                }
            },
            ai: {
                order: 8,
                expose: 0.2,
                result: {
                    target(player, target) {
                        const cards = player.getExpansions('xinxbaiyi');
                        if (cards.filter(card => get.is.damageCard(card)).length > 3 && !player.getStorage("xinxbaiyi_used").includes("gain")) {
                            return -1;
                        }
                        if (target.countCards("h") > 3 && !player.getStorage("xinxbaiyi_used").includes("draw")) {
                            return -3;
                        }
                        if (player.getStorage("xinxbaiyi_used").includes("draw") && player.hasSkill('xinxtaoying')) {
                            return 0;
                        }
                        return 0;
                    },
                },
            },
            subSkill: {
                used: {
                    charlotte: true,
                    onremove: true,
                },
                gain: {
                    trigger: {
                        global: "phaseEnd",
                    },
                    forced: true,
                    popup: false,
                    charlotte: true,
                    filter(event, player) {
                        return event.player.getExpansions('xinxbaiyi_gain').length > 0;
                    },
                    async content(event, trigger, player) {
                        const cards = trigger.player.getExpansions("xinxbaiyi_gain");
                        const result = await player.chooseButton(["请选择获得的“白衣”", cards], 1).forResult();
                        if (result.bool && result.links?.length) {
                            await player.gain(result.links[0], "gain2");
                        }
                    },
                    intro: {
                        markcount: "expansion",
                        mark(dialog, storage, player) {
                            var cards = player.getExpansions('xinxbaiyi_gain');
                            if (player.isUnderControl(true)) dialog.addAuto(cards);
                            else return '共有' + get.cnNumber(cards.length) + '张牌';
                        },
                    },
                },
            },
        },
        xinxtaoyin: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "loseAfter",
                global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
            },
            forced: true,
            //popup: false,
            onremove(player, skill) {
                //创建一个新事件（自动进入当前事件链，稍后执行），在事件content里写异步逻辑
                if (!player.isIn() || !player.getExpansions(skill).length) return;
                const next = game.createEvent("xinxtaoyin_clear");
                next.player = player;
                next.setContent(async (event, trigger, player) => {
                    while (player.getExpansions("xinxtaoyin").length) {
                        /* const card = player.getExpansions("xinxtaoyin")[0];
                        if (!player.hasUseTarget(card)) break;
                        const result = await player.chooseUseTarget(card, false, 'nodistance').forResult();
                        if (!result.bool) break; */
                        const cards = player.getExpansions("xinxtaoyin");
                        await player.draw(cards.length);
                        if (cards.length) {
                            const result = await player.chooseTarget({
                                prompt: "###韬隐###选择一名角色，对其使用所有移出牌",
                                //forced: true,
                                filterTarget: (card, player, target) => cards.some(c => player.canUse(c, target)),
                                ai: target => get.effect(target, { name: "sha" }, player, player),
                            }).forResult();
                            if (result.bool) {
                                for (const card of cards) {
                                    if (player.canUse(card, result.targets[0])) {
                                        await player.useCard(card, result.targets[0]);
                                    }
                                }
                            }
                            await player.loseToDiscardpile(cards);
                        }
                    }
                });
            },
            filter(event, player) {
                const suits = 'spade';
                const colors = 'black';
                const evt = event.getl(player);
                if (!evt || !evt.cards2 || !evt.cards2.length) return false;
                return evt.cards2.some(card => {
                    return colors.includes(get.color(card, player)) && ['basic', 'trick'].includes(get.type(card));
                });
            },
            async content(event, trigger, player) {
                const suits = 'spade';
                const colors = 'black';
                const cards = trigger.getl(player).cards2.filter(card => {
                    return colors.includes(get.color(card, player)) && ['basic', 'trick'].includes(get.type(card));
                });
                const next = player.addToExpansion(cards, "gain2");
                next.gaintag.add("xinxtaoyin");
                await next;
            },
            marktext: "韬",
            intro: {
                mark(dialog, storage, player) {
                    const cards = player.getExpansions("xinxtaoyin");
                    if (player.isUnderControl(true)) {
                        dialog.addAuto(cards);
                    } else {
                        return "共有" + get.cnNumber(cards.length) + "张牌";
                    }
                },
                markcount: "expansion",
            },
        },
        //锁定技。①当你使用黑色牌时，你获得一枚“学”。你的手牌上限+X（X为你的“学”数）。②当你造成或受到伤害时，你可移去任意枚“学”，摸等量的牌并观看牌堆顶五张牌，然后获得等量的牌。
        xinxoldtaoyin: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "loseAfter",
                global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
            },
            forced: true,
            popup: false,
            filter: function (event, player) {
                const suits = 'spade';
                const evt = event.getl(player);
                if (!evt || !evt.cards2 || !evt.cards2.length) return false;
                return evt.cards2.some(card => {
                    return suits.includes(get.suit(card, player));
                });
            },
            async content(event, trigger, player) {
                const suits = 'spade';
                const num = trigger.getl(player).cards2.filter(card => {
                    return suits.includes(get.suit(card, player));
                }).length;
                //player.addMark('xinxtaoyin_buff', num, false);
                if (!player._xinxtaoyin_count) player._xinxtaoyin_count = 0;
                player._xinxtaoyin_count += num;
                while (player._xinxtaoyin_count >= 3) {
                    player.logSkill("xinxtaoyin");
                    player.addMark('xinxtaoyin_buff', 1, false);
                    player._xinxtaoyin_count -= 3;
                }
            },
            group: ['xinxtaoyin_buff', 'xinxtaoyin_damage'],
            subSkill: {
                buff: {

                    markimage: "image/card/handcard.png",
                    intro: {
                        name: "学",
                        content: function (storage, player) {
                            return "手牌上限+" + storage;
                        },
                    },
                    mod: {
                        maxHandcard: function (player, num) {
                            return num + player.countMark("xinxtaoyin_buff");
                        },
                    },
                    sub: true,
                    sourceSkill: "xinxtaoyin",
                    "_priority": 0,
                },
                damage: {

                    audio: "ext:永夜之境/audio:3",
                    trigger: {
                        source: "damageBegin1",
                        player: "damageBefore",
                    },
                    // usable:1,
                    filter: function (event, player) {
                        return player.hasMark('xinxtaoyin_buff');
                    },
                    async content(event, trigger, player) {
                        const target = trigger.target;
                        // player.countMark("xinxtaoyin_buff")
                        const list = Array.from({ length: Math.min(5, player.countMark("xinxtaoyin_buff")) }, (_, i) => {
                            return get.cnNumber(i + 1, true);
                        });
                        const result = await player
                            .chooseControl(list, "cancel2")
                            .set("prompt", "韬隐：是否移去任意枚“学”？")
                            .set("prompt2", `若如此做，你摸等量的牌并观看牌堆顶五张牌获得等量的牌`)
                            .set("ai", () => get.event().choice)
                            .forResult();
                        if (result.control === "cancel2") return;
                        const toRemoveCount = result.index + 1;

                        player.popup(get.cnNumber(toRemoveCount) + "张");
                        player.removeMark("xinxtaoyin_buff", toRemoveCount);
                        // player.changeHujia(toRemoveCount);
                        var num = toRemoveCount
                        // player.draw(toRemoveCount);
                        let cards = game.cardsGotoOrdering(get.cards(5)).cards;
                        const result1 = await player
                            .chooseButton([`获得${num}张牌`, cards], num, true)
                            .set("ai", function (button) {
                                var player = _status.event.player,
                                    card = button.link;
                                var getn = function (card) {
                                    return player.countCards("h", card.name) + ui.selected.buttons.filter(button => button.link.name == card.name).length;
                                };
                                var val = player.getUseValue(card);
                                if (card.name == "tao" && getn(card) >= player.getDamagedHp()) return 0;
                                if (card.name == "sha" && getn(card) >= player.getCardUsable("sha")) return 0;
                                if (get.suit(card) === 'spade') {
                                    val += 50; // 为黑桃牌增加50的价值
                                }
                                return val;
                            })
                            .forResult();
                        if (result1.bool) {
                            await player.gain(result1.links, "gain2");
                            cards.removeArray(result1.links);
                        }
                        cards.reverse();
                        for (var i = 0; i < cards.length; i++) {
                            ui.cardPile.insertBefore(cards[i], ui.cardPile.firstChild);
                        }
                    },
                }
            }
        },

        xinxpixing: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "phaseZhunbeiBegin",
            },
            frequent: true,
            async content(event, trigger, player) {

                //get.cards
                // bottomCards
                var num = Math.min(5, 1 + player.countMark("xinxpixing"));
                let cards = game.cardsGotoOrdering(get.bottomCards(num + 2)).cards;
                const result1 = await player
                    .chooseButton([`是否获得${num}张牌？`, cards], num)
                    .set("ai", function (button) {
                        if (ui.selected.buttons.length + 1 >= _status.event.maxNum) return 0;
                        return get.value(button.link);
                    })
                    .set("maxNum", num)
                    .forResult();
                if (result1.bool) {
                    await player.gain(result1.links, "gain2");
                    cards.removeArray(result1.links);
                }
                cards.reverse();


                const next = player.chooseToMove();
                next.set("list", [["牌堆顶", cards.filterInD()], ["牌堆底"]]);
                next.set("prompt", "披星：点击或拖动将牌移动到牌堆顶或牌堆底");
                next.processAI = list => {
                    const cards = list[0][1],
                        player = _status.event.player;
                    const top = [];
                    const judges = player.getCards("j");
                    let stopped = false;
                    if (!player.hasWuxie()) {
                        for (let i = 0; i < judges.length; i++) {
                            const judge = get.judge(judges[i]);
                            cards.sort((a, b) => judge(b) - judge(a));
                            if (judge(cards[0]) < 0) {
                                stopped = true;
                                break;
                            } else {
                                top.unshift(cards.shift());
                            }
                        }
                    }
                    let bottom;
                    if (!stopped) {
                        cards.sort((a, b) => get.value(b, player) - get.value(a, player));
                        while (cards.length) {
                            if (get.value(cards[0], player) <= 5) break;
                            top.unshift(cards.shift());
                        }
                    }
                    bottom = cards;
                    return [top, bottom];
                };
                const { moved } = await next.forResult();
                const top = moved[0];
                const bottom = moved[1];
                top.reverse();
                game.cardsGotoPile(top.concat(bottom), ["top_cards", top], (event, card) => {
                    if (event.top_cards.includes(card)) return ui.cardPile.firstChild;
                    return null;
                });
                player.popup(get.cnNumber(top.length) + "上" + get.cnNumber(bottom.length) + "下");
                game.log(player, "将" + get.cnNumber(top.length) + "张牌置于牌堆顶");
                await game.delayx();


            },
            //  marktext: "披星",
            // mark: true,
            intro: {
                content: "〖披星〗可获得的牌+#",
            },
            "_priority": 1000,
            group: 'xinxpixing_kill',
            subSkill: {
                kill: {
                    trigger: {
                        source: "dieAfter",
                    },
                    forced: true,
                    async content(event, trigger, player) {
                        player.addMark('xinxpixing');
                        player.markSkill("xinxpixing");
                    }

                },
            }
        },
        xinxbeifa: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "useCardToPlayer",
                target: "useCardToTarget",
            },

            forced: true,
            filter(event, player) {
                const phaseUse = event.getParent("phaseUse");
                if (!phaseUse || phaseUse.name !== "phaseUse") return false;
                //|| phaseUse.player === player
                return event.card.isCard && event.cards.length == 1 && event.targets.length == 1 && get.type2(event.card) != 'equip' && get.position(event.cards[0], true) == "o" && event.card.name == event.cards[0].name;
                //event.targets.length == 1     && get.position(event.cards[0], true) == "o" && event.card.name == event.cards[0].name
            },
            logTarget(event, player) {
                return player == event.player ? event.target : event.player;
            },
            check(event, player) {
                return get.attitude(player, player == event.player ? event.target : event.player) <= 0;
            },
            async content(event, trigger, player) {
                const target = trigger.target;
                await target.addToExpansion(trigger.cards, 'gain2').set('gaintag', ["xinxbeifa"]);
            },
            marktext: "伐",
            intro: {
                name: "伐",
                content: "expansion",
                markcount: "expansion",
            },
            group: "xinxbeifa_jieshu",
            subSkill: {
                jieshu: {
                    trigger: {
                        global: "phaseBegin",
                    },
                    forced: true,
                    filter(event, player) {
                        return event.player.getExpansions("xinxbeifa").length;
                    },
                    async content(event, trigger, player) {
                        //player.addTempSkill("xinxbeifa_use");
                        while (trigger.player.getExpansions("xinxbeifa").length) {
                            const card = trigger.player.getExpansions("xinxbeifa")[0];
                            if (player.hasUseTarget(card)) {
                                const result = await player.chooseUseTarget(card, false, 'nodistance').forResult();
                                if (!result.bool) break;
                            } else break;
                        }
                        //player.removeSkill("xinxbeifa_use");
                    },
                    priority: 100,
                },
                use: {
                    enable: ["chooseToUse", "chooseToRespond"],
                    filter(event, player) {
                        if (!event.xinxbeifa) return false;
                        let card = event.xinxbeifa;
                        return event.filterCard(card, player, event);
                    },
                    onChooseToUse(event) {
                        if (game.online) return;
                        var player = event.player;
                        if (!player.getExpansions("xinxbeifa").length) event.set("xinxbeifa", false);
                        else event.set("xinxbeifa", player.getExpansions("xinxbeifa")[0]);
                    },
                    onChooseToRespond(event) {
                        if (game.online) return;
                        var player = event.player;
                        if (!player.getExpansions("xinxbeifa").length) event.set("xinxbeifa", false);
                        else event.set("xinxbeifa", player.getExpansions("xinxbeifa")[0]);
                    },
                    filterCard(card, player) {
                        return card == _status.event.xinxbeifa;
                    },
                    selectCard: -1,
                    position: "x",
                    viewAs(cards, player) {
                        let card = _status.event.xinxbeifa;
                        if (card) return card;
                        return null;
                    },
                    prompt(event, player) {
                        let card = _status.event.xinxbeifa;
                        return `是否使用${get.translation(card)}？`;
                    },
                    precontent() {
                        event.result.card = event.result.cards[0];
                    },
                    /* hiddenCard(player, name) {
                        if (!player.getExpansions("xinxbeifa").length) {return false;}
                        return get.name(player.getExpansions("xinxbeifa")[0], false) == name;
                    }, */
                    ai: {
                        respondSha: true,
                        respondShan: true,
                        skillTagFilter(player, tag) {
                            let name = tag.slice(7).toLowerCase();
                            if (!player.getExpansions("xinxbeifa").length) return false;
                            return get.name(player.getExpansions("xinxbeifa")[0], false) == name;
                        },
                    },
                },
            },
        },
        xinxlianbing: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "useCardToPlayered",
            },
            usable: 1,
            check(event, player) {
                return get.attitude(player, event.target) < 0;
            },
            filter(event, player) {
                if (player.isPhaseUsing()) return false;
                return event.targets.length == 1 && event.target !== player;
            },
            logTarget: "target",
            async content(event, trigger, player) {
                while (true) {
                    await player.draw();
                    if (!player.canCompare(trigger.target)) {
                        break;
                    }
                    const result = await player.chooseToCompare(trigger.target).forResult();
                    if (result?.bool) {
                        const card2 = result.target;
                        if (get.position(card2) === "d") {
                            await player.gain(card2, "gain2");
                        }
                    } else {
                        break;
                    }
                    if (trigger.target.countCards('h') >= player.countCards('h')) {
                        continue;
                    } else {
                        break;
                    }
                }
            },
            priority: 10,
        },
        xinxbugui: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "phaseJieshuBegin",
            },
            filter(event, player) {
                return game.countPlayer((current) => {
                    return current.getExpansions('xinxbeifa').length > 0;
                }) > 1;
            },
            forced: true,
            animationColor: "thunder",
            skillAnimation: true,
            juexingji: true,
            logTarget(event, player) {
                return game.filterPlayer((current) => {
                    return current.getExpansions('xinxbeifa').length > 0;
                });
            },
            derivation: "xinxpixing",
            async content(event, trigger, player) {
                await player.awakenSkill('xinxbugui');
                await player.loseMaxHp();
                player.addSkills('xinxpixing');
            }
        },
        xinxfeiyan: {
            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xinxfeiyan1.mp3", "ext:永夜之境/audio/xinxfeiyan2.mp3"],
            trigger: {
                player: "phaseChange",

            },
            filter: function (event, player) {
                if (event.phaseList[event.num].startsWith("phaseJudge")) return true;
                // phaseJudge
                // phaseZhunbei
                return false;
            },
            unique: true,
            forced: true,
            "_priority": 1000,
            async content(event, trigger, player) {
                var list;
                var grouplist;
                if (_status.characterlist) {
                    list = [];
                    grouplist = [];
                    for (var i = 0; i < _status.characterlist.length; i++) {
                        var name = _status.characterlist[i];
                        list.push(name);
                    }
                }
                var players = game.players.concat(game.dead);
                for (var i = 0; i < players.length; i++) {
                    list.remove(players[i].name);
                    list.remove(players[i].name1);
                    list.remove(players[i].name2);
                }
                list.remove(name);
                trigger.phaseList[trigger.num] = "phaseUse|xinxfeiyan";
                const newPair = [];
                for (const i of [player.name1, player.name2]) {
                    if (!i) continue;
                    if (i == "xinx_lvlingqi") {

                        const next = player.chooseButton(["请选择变身对象", [list.randomGets(5), "character"]], true);
                        next.set("ai", function (button) {
                            return Math.random() - 1;
                        });
                        //const { result } = await next;
                        const result = await next.forResult();
                        if (result.bool) {
                            newPair.push(result.links[0]);
                        }
                    } else {
                        newPair.push(i);
                    }
                }
                await player.changeCharacter(newPair);
                player.draw();
                player.addSkill("xinxfeiyan_back");
            },
            ai: {
                effect: {
                    target(card) {
                        if (get.type(card) === 'delay') return 'zeroplayertarget';
                    },
                },
            },
            subSkill: {
                back: {
                    audio: "xinxfeiyan",
                    logAudio: () => ["ext:永夜之境/audio/xinxfeiyan3.mp3", "ext:永夜之境/audio/xinxfeiyan4.mp3"],
                    trigger: {
                        player: "phaseUseAfter",
                        // player:"phaseEnd",
                    },
                    // silent: true,
                    charlotte: true,
                    async content(event, trigger, player) {
                        const newPair = [];
                        for (const i of [player.name1, player.name2]) {
                            if (!i) continue;
                            newPair.push("xinx_lvlingqi");
                        }
                        await player.changeCharacter(newPair);
                        await player.draw();
                        player.removeSkill("xinxfeiyan_back");
                    },
                    sub: true,
                    sourceSkill: "xinxfeiyan",
                    forced: true,
                    "_priority": 100,
                },
            },
        },
        xinxciyou: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                player: "phaseUseBegin",
            },
            popup: false,
            forced: true,
            async content(event, trigger, player) {
                const card = get.cardPile2(card => {
                    return get.is.damageCard(card);
                });
                if (card) {
                    event.card = card;
                    await player.gain(card, "gain2").gaintag.add("xinxciyou_tag");
                    player.markAuto("xinxciyou", card);
                }
            },
            mod: {
                aiOrder(player, card, num) {
                    if (card?.hasGaintag?.("xinxciyou_tag")) {
                        return num + 10;
                    }
                },
            },
            group: ["xinxciyou_gain", "xinxciyou_effect", 'xinxciyou_cancel'],
            subSkill: {
                gain: {
                    audio: "xinxciyou",
                    logAudio: () => ["ext:永夜之境/audio/xinxciyou3.mp3", "ext:永夜之境/audio/xinxciyou4.mp3"],
                    trigger: {
                        player: "phaseJieshuBegin",
                    },
                    filter: function (event, player) {
                        const targets = game.players.slice().concat(game.dead);
                        return targets.some(target => target.getStorage("xinxciyou").filterInD("d").length);
                    },
                    forced: true,
                    async content(event, trigger, player) {
                        const targets = game.players.slice().concat(game.dead);
                        const cards = targets.reduce((list, target) => list.addArray(target.getStorage("xinxciyou").filterInD("d")), []);
                        await player.gain(cards, "gain2").gaintag.add("xinxciyou_tag");
                    },
                    sub: true,
                    sourceSkill: "xinxciyou",
                    "_priority": 100,
                },
                effect: {
                    audio: "ext:永夜之境/audio:2",
                    trigger: {
                        source: "damageBegin1",
                    },
                    filter: function (event, player) {
                        return event.cards && event.cards.some(card => player.getStorage("xinxciyou").includes(card));
                    },
                    forced: true,
                    charlotte: true,
                    direct: true,
                    async content(event, trigger, player) {
                        player.logSkill("xinxciyou_effect", trigger.player);
                        await trigger.player.loseHp();
                        await player.recover();
                        player.addMark('xinxciyou_cancel', 1, false);
                    },
                    sub: true,
                    sourceSkill: "xinxciyou",
                    "_priority": 100,
                },
                cancel: {
                    trigger: {
                        player: "phaseDiscardBefore",
                    },
                    charlotte: true,
                    forced: true,
                    popup: false,
                    filter: function (event, player) {
                        return player.countMark("xinxciyou_cancel") > 0;
                    },
                    async content(event, trigger, player) {
                        trigger.cancel();
                        await player.clearMark(("xinxciyou_cancel"));
                    },
                    intro: {
                        markcount: () => 0,
                        content: "跳过下个弃牌阶段",
                    },
                },
            }
        },
        xinxjishi: {          //犄势：锁定技。当一名角色使用不为其手牌区的牌时，你视为使用一张牌名和元素相同牌。
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: "useCard",
            },
            filter(event, player) {
                if (event.getParent(2).name === 'xinxjishi') return false;
                if (!event.targets.length) {
                    return false;
                }
                if (get.type(event.card) == "equip" || get.type(event.card) == 'delay') return false;
                return !game.hasPlayer2(current => {
                    if (current != event.player) return false;
                    return current.hasHistory("lose", evt => {
                        return evt.getParent() == event && evt.hs.length > 0;
                    });
                });
            },
            forced: true,
            async content(event, trigger, player) {
                const card = {
                    name: trigger.card.name,
                    nature: trigger.card.nature,
                    isCard: true,
                };
                player.$gain2(card, false);
                await game.delayx();
                if (player.hasUseTarget(card, false, false)) {
                    await player.chooseUseTarget(card, false, 'nodistance');
                }
            },
        },
        xinxxinlue: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                target: "useCardToTargeted",
            },
            logTarget: "player",
            filter(event, player) {
                return _status.currentPhase;
            },
            usable: 1,
            async cost(event, trigger, player) {
                const target = _status.currentPhase;
                const result = await player
                    .choosePlayerCard(target, "he", "visible", 1, "是否重铸" + get.translation(target) + "一张牌？")
                    .set("filterButton", button => {
                        const player = get.event().getParent().target;
                        return lib.filter.cardRecastable(button.link, player);
                    })
                    .set("ai", button => {
                        const card = button.link;
                        if (card.name === "sha") return 6;
                        if (get.type(card) === 'trick' && get.is.damageCard(card)) return 4;
                        if (card.name === "tao") return 3;
                        return lib.skill.zhiheng.check(card);
                    })
                    .forResult();
                event.result = {
                    bool: result?.bool,
                    cards: result?.cards,
                };
            },
            async content(event, trigger, player) {
                const target = _status.currentPhase;
                const cards = event.cards;
                await target.recast(cards);
                if (get.type(event.card) == 'delay') return false;
                player.$gain2(cards, false);
                await game.delayx();
                if (player.hasUseTarget(cards[0], false, false)) {
                    await player.chooseUseTarget(cards, false, 'nodistance');
                }
            },
        },


        xinxhemou: {//合谋：准备阶段，你可以选择一名其他角色并展示牌堆底X张牌（X为场上存活人数，至多为5），其依次使用其中的伤害牌。若其以此法使用的牌造成过伤害，你摸X张牌，否则其失去2点体力。
            audio: "ext:永夜之境/audio:3",
            trigger: {
                player: "phaseZhunbeiBegin",
            },
            filter(event, player) {
                return game.hasPlayer(current => current != player);
            },
            async cost(event, trigger, player) {
                event.result = await player
                    .chooseTarget(get.prompt2("xinxhemou"), (card, player, target) => {
                        return target != player;
                    })
                    .set("ai", target => {
                        const player = get.player(),
                            hs = game.countPlayer();
                        if (get.attitude(player, target) <= 0 && target.hp <= Math.floor(target.maxHp)) return hs * 2;
                        return hs;
                    })
                    .forResult();
            },
            async content(event, trigger, player) {
                const target = event.targets[0];
                let cards = game.cardsGotoOrdering(get.bottomCards(Math.min(5, game.countPlayer()))).cards;
                await player.showCards(cards, get.translation(player) + "发动了〖合谋〗");
                let damages = cards.filter(card => get.is.damageCard(card) && target.hasUseTarget(card));
                let card;
                if (damages.length == 1) {
                    card = damages[0];
                }
                for (let i = 0; i < cards.length; i++) {
                    let result = { bool: false };
                    const card = cards[i];
                    if (get.is.damageCard(card) >= 1 && target.hasUseTarget(card)) {
                        result = await target.chooseUseTarget(card, true).forResult();
                    };
                    if (result.bool) {
                        cards.splice(i--, 1);
                    }
                };
                if (cards.length) {
                    //  await game.cardsGotoPile(cards,'insert');
                    await game.cardsGotoPile(cards, 'bottom');
                };
                if (target.hasHistory('sourceDamage', (evt) => evt.getParent(4) == event)) {
                    await player.draw(game.countPlayer());
                }
                else {
                    await target.loseHp();
                    const cards2 = target.getCards("he", function (card) {
                        return get.suit(card) == "spade";
                    });
                    if (cards2.length) {
                        const result1 =
                            await target.chooseCard("选择交给" + get.translation(player) + "一张♠牌", 'he', true)
                                .set('filterCard', (card, player) => {
                                    return get.suit(card) == "spade";
                                })
                                .set("ai", card => {
                                    return 5 - get.value(card);
                                }).forResult()
                        if (result1.bool && result1.cards?.length) {
                            await player.gain(result1.cards, target, 'giveAuto');
                        }
                    }
                }
            },
        },
        xinxweixi: {
            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xinxweixi1.mp3", "ext:永夜之境/audio/xinxweixi2.mp3"],
            trigger: {
                player: "phaseBefore",
            },
            logTarget: "player",
            forced: true,
            locked: false,
            async content(event, trigger, player) {
                const num = game.countPlayer();
                await player.gain(lib.card.ying.getYing(1), "gain2");
                const result = await player.chooseCard("he", true, [1, Infinity], "将任意张牌置于牌堆底")
                    .set('ai', card => {
                        if (card.name == "ying" && player.countCards("h", card => card.name == "ying") <= 1) {
                            return -5;
                        }
                        return 6 - get.value(card);
                    }).forResult();
                if (result?.bool && result.cards?.length) {
                    game.log(player, "将 " + result.cards.length + "张牌置于了牌堆底");
                    player.lose(result.cards, ui.cardPile, 'bottom');
                    await player.$throw(result.cards.length, 1000);
                }
                await player.draw(result.cards.length);
                await game.delayx();
            },
            mod: {
                aiUseful(player, card, num) {
                    if (card.name === "ying" && player.countCards("h", card => card.name == "ying") <= 1) {
                        return 16;
                    }
                }
            },
            group: ['xinxweixi_use'],
            subSkill: {
                use: {
                    audio: "ext:永夜之境/audio:2",
                    enable: "chooseToUse",
                    hiddenCard(player, name) {
                        return get.type(name) == 'basic' && player.hasCard(function (card) {
                            return get.name(card) == "ying";
                        });
                    },
                    filter(event, player) {
                        for (var i of lib.inpile) {
                            if (get.type(i) != 'basic') continue;
                            if (event.filterCard({ name: i }, player, event)) {
                                return player.hasCard(function (card) {
                                    return get.name(card) == "ying";
                                });
                            }
                        }
                        return false;
                    },
                    usable: 1,
                    chooseButton: {
                        dialog: function (event, player) {
                            var list = [];
                            for (var name of lib.inpile) {
                                if (name == "sha") {
                                    if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) list.push(["基本", "", "sha"]);
                                    for (var nature of lib.inpile_nature) {
                                        if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) list.push(["基本", "", "sha", nature]);
                                    }
                                } else if (get.type(name) == "basic" && event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) list.push(["基本", "", name]);
                            }
                            var dialog = ui.create.dialog("未息", [list, "vcard"]);
                            dialog.direct = true;
                            return dialog;
                        },
                        filter: function (button, player) {
                            return _status.event.getParent().filterCard(get.autoViewAs({ name: button.link[2], nature: button.link[3] }, "unsure"), player, _status.event.getParent());
                        },
                        check: function (button) {
                            if (_status.event.getParent().type != "phase") return 1;
                            var player = _status.event.player;
                            if (["wugu", "zhulu_card", "yiyi", "lulitongxin", "lianjunshengyan", "diaohulishan"].includes(button.link[2])) return 0;
                            return player.getUseValue({
                                name: button.link[2],
                                nature: button.link[3],
                            });
                        },
                        backup(links, player) {
                            return {
                                check: function (card) {
                                    return 6 - get.value(card);
                                },
                                //  filterCard(card) {
                                //      return  get.name(card) == "ying";
                                //  },
                                filterCard: () => false,
                                selectCard: -1,
                                viewAs: {
                                    name: links[0][2],
                                    nature: links[0][3],
                                    suit: 'none',
                                    number: null,
                                    isCard: true,
                                },
                                position: 'he',
                                popname: true,
                                ignoreMod: true,
                                async precontent(event, trigger, player) {
                                    player.logSkill('xinxweixi_use');
                                    await player.showCards(
                                        player.getCards("h", card => get.name(card) == "ying"),
                                    );
                                    // const result = await player.chooseCardTarget({
                                    //     position: "he", filterCard: { name: "ying" }, selectCard: 1,
                                    //     filterTarget(card, player, target) {
                                    //         return player != target;
                                    //     },
                                    //     prompt: "选择一张【影】，交给一名其他角色。",
                                    //     forced: true,
                                    // }).forResult();
                                    // if (result.bool) {
                                    //     var target = result.targets[0];
                                    //     player.line(target);
                                    //     await player.give(result.cards, target);
                                    // }
                                    // await  game.delayx();
                                },
                            }
                        },
                        prompt(links, player) {
                            return '展示手牌中的【影】并视为使用一张' + get.translation(links[0][3] || '') + get.translation(links[0][2]);
                        },
                    },
                    ai: {
                        order(item, player) {
                            return 10;
                        },
                        respondShan: true,
                        respondSha: true,
                        skillTagFilter: function (player, tag, arg) {
                            if (arg == 'respond') return false;
                            return true;
                        },
                        result: {
                            player: function (player) {
                                if (_status.event.dying) return get.attitude(player, _status.event.dying);
                                return 1;
                            },
                        },
                    }
                },
                draw: {

                    trigger: {
                        player: ["loseAfter", "loseAsyncAfter"],
                    },
                    filter(event, player) {
                        return game.hasPlayer2(current => {
                            var evt = event.getl(current);
                            return evt?.cards2?.some(card => card.name == 'ying');

                        });
                    },
                    forced: true,
                    popup: false,
                    content() {
                        var num = 0;
                        game.countPlayer2(current => {
                            var evt = trigger.getl(current);
                            if (evt?.cards2) num += evt.cards2.filter(card => card.name == 'ying').length;
                        });
                        if (num) player.draw(num);
                    },
                }
            }


        },

        xinxquanpao: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                player: "phaseDrawAfter",

            },
            locked: false,
            forced: true,
            async content(event, trigger, player) {
                let num = player.getHandcardLimit();
                const cards1 = lib.card.ying.getYing(player.getHandcardLimit());
                if (cards1.length) {
                    player.$throw(cards1.length, 1000);
                    await game.cardsGotoPile(cards1, 'insert');
                    game.log(player, "将 " + cards1.length + "张【影】置于牌堆顶");
                }
                await game.delayx();
                let cards = [];

                while (cards.length < num) {
                    const card = get.cardPile(card => {
                        if (get.name(card) == "ying") return false;
                        if (!cards.length) return true;
                        return cards.every(cardx => cardx.name != card.name);
                    });
                    if (card) cards.add(card);
                    else { break; }
                }
                if (cards.length) {
                    await player.gain(cards, "gain2").gaintag.add("xinxquanpao_tag");
                    await player.markAuto("xinxquanpao", cards);
                }
            },
            "_priority": 1000,
            group: ['xinxquanpao_gain'],
            subSkill: {
                gain: {
                    trigger: {
                        player: "phaseDrawAfter",
                        // player: "phaseJieshuBegin",
                    },
                    filter: function (event, player) {
                        const targets = game.players.slice().concat(game.dead);
                        return targets.some(target => target.getStorage("xinxquanpao").filterInD("dcehsj").length);
                    },
                    forced: true,
                    content: function () {
                        const targets = game.players.slice().concat(game.dead);
                        const cards = targets.reduce((list, target) => list.addArray(target.getStorage("xinxquanpao").filterInD("dcehsj")), []);
                        player.gain(cards, "gain2").gaintag.add("xinxquanpao_tag");
                    },
                    sub: true,
                    sourceSkill: "xinxquanpao",
                    "_priority": 100,
                },
                jie: {
                    trigger: {

                        player: "phaseJieshuBegin",
                    },
                    forced: true,
                    async content(event, trigger, player) {
                        let num = player.countCards('h');
                        let cards = get.cards(num);
                        game.cardsGotoOrdering(cards);
                        let hs = player.getCards("h");

                        game.log(player, '将', '#y' + get.cnNumber(hs.length) + '张手牌', '置于了牌堆顶');
                        await player.lose(hs, ui.cardPile).set('insert_card', true);
                        await player.gain(cards, 'draw');
                    },

                }


            }
        },

        xinxqingqiang: {

            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xinxqingqiang1.mp3", "ext:永夜之境/audio/xinxqingqiang2.mp3"],

            trigger: {
                target: "useCardToTargeted",
            },
            filter(event, player) {
                return event.player != player && event.player.countCards("h") > 0;
            },
            forced: true,
            usable: 1,
            async content(event, trigger, player) {
                //var hs = target.getCards("h", "ying");
                await trigger.player.showHandcards();
                await game.delayx();
                var cards = trigger.player.getCards("h", function (card) {
                    return get.name(card) == "ying" && lib.filter.cardDiscardable(card, player, event);

                });
                if (cards.length) {
                    trigger.getParent().directHit.add(player)
                    player.addTempSkill("xinxqingqiang_effect")
                }
                else {
                    //await player.gainPlayerCard(trigger.player, "h", true)
                    const target = trigger.player;
                    const result = await player
                        .chooseTarget("选择" + get.translation(target) + "使用【杀】的目标", function (card, player, target) {
                            return target != trigger.player && target != player;
                        },
                        )
                        .set("ai", function (target) {
                            return get.damageEffect(target, _status.event.source, player);
                        })
                        .set("source", target)
                        .forResult();
                    if (result.bool) {
                        target.line(result.targets[0], "green");
                        await target.useCard({ name: "sha", isCard: true }, result.targets[0], false);
                    }
                };
            },


            subSkill: {
                effect: {
                    audio: "xinxqingqiang",
                    logAudio: () => ["ext:永夜之境/audio/xinxqingqiang3.mp3", "ext:永夜之境/audio/xinxqingqiang4.mp3"],
                    charlotte: true,
                    onremove: true,
                    trigger: {

                        global: "phaseEnd",
                    },
                    forced: true,
                    async content(event, trigger, player) {
                        player.addMark("xinxqingqiang_handcard", 1, false);
                        player.addSkill("xinxqingqiang_handcard");
                        game.log(player, "的手牌上限", "#y+1");
                    }

                },

                handcard: {
                    markimage: "image/card/handcard.png",
                    intro: {
                        content: function (storage, player) {
                            return "手牌上限+" + storage;
                        },
                    },
                    charlotte: true,
                    mod: {
                        maxHandcard: function (player, num) {
                            return num + player.countMark("xinxqingqiang_handcard");
                        },
                    },
                }

            }
        },

        xinxxzhaohan: {
            audio: "ext:永夜之境/audio:4",
            clickableFilter(player) {
                //return player.isPhaseUsing();
                return player.hasSkill("xinxxzhaohan");
            },
            clickable(player) {
                if (player.isUnderControl(true)) {
                    const cards = lib.skill.xinxxzhaohan.getCards(player);
                    function createDialogWithControl(result) {
                        const dialog = ui.create.dialog("昭汉", "peaceDialog");
                        result.length > 0 ? dialog.add(result, true) : dialog.addText("牌堆顶无牌");
                        const control = ui.create.control("确定", () => dialog.close());
                        dialog._close = dialog.close;
                        dialog.hide = dialog.close = function (...args) {
                            control.close();
                            return dialog._close(...args);
                        };
                        if (_status.xinxxzhaohan_clickable) {
                            _status.xinxxzhaohan_clickable.close();
                        }
                        _status.xinxxzhaohan_clickable = dialog;
                        dialog.open();
                    }
                    if (cards instanceof Promise) {
                        cards.then(([ok, result]) => createDialogWithControl(result));
                    } else {
                        createDialogWithControl(cards);
                    }
                }
            },
            hiddenCard(player, name) {
                if (player.hp <= 0) return false;
                const info = lib.skill.xinxxzhaohan.getLimitInfo(player);
                if (info.used >= info.limit) return false;
                if (name && ui.cardPile.hasChildNodes !== false) {
                    const pile = Array.from(ui.cardPile.childNodes).slice(0, info.limit);
                    return pile.some(card => card.name === name);
                }
                return true;
            },
            // 获取牌堆顶 X 张牌 (X=体力值)
            getCards(player) {
                let cards = [];
                const count = Math.max(0, player.hp);
                if (count === 0) return [];

                if (game.online) {
                    return game.requestSkillData("xinxxzhaohan", "getTopCards", 10000);
                } else {
                    if (ui.cardPile.hasChildNodes !== false) {
                        cards = Array.from(ui.cardPile.childNodes).slice(0, count);
                    }
                }
                game.addCardKnower(cards, player);
                return cards;
            },
            sync: {
                getTopCards(client) {
                    const count = Math.max(0, player.hp);
                    if (ui.cardPile.hasChildNodes !== false && count > 0) {
                        let cards = Array.from(ui.cardPile.childNodes).slice(0, count);
                        game.addCardKnower(cards, player);
                        return cards;
                    }
                    return [];
                },
            },
            mark: true,
            marktext: "汉",
            intro: {
                // 显示本轮剩余可用次数
                markcount(storage, player) {
                    const info = lib.skill.xinxxzhaohan.getLimitInfo(player);
                    return info.limit - info.used;
                },
                /* content(storage, player) {
                    const info = lib.skill.xinxxzhaohan.getLimitInfo(player);
                    return `牌堆顶的${info.limit}张牌对你可见。<br>每轮限${info.limit}次，你可以使用其中的牌。<br>当前本轮剩余次数：${info.limit - info.used}`;
                }, */
                /* mark(dialog, storage, player) {
                    if (player.isUnderControl(true) && ui.cardPile.childNodes.length) {
                        let cards = [];
                        let num = ui.cardPile.childElementCount;
                        for (var i = 0; i < player.hp && i < num; i++) {
                            cards.push(ui.cardPile.childNodes[i]);
                        }
                        dialog.addAuto(cards);
                        return '牌堆顶的' + get.cnNumber(player.hp) + '张牌';
                    };
                    return '';
                }, */
                mark(dialog, count = 0, player, event, skill) {
                    const intronode = ui.create.div(".menubutton.pointerdiv", "点击发动", function () {
                        if (!this.classList.contains("disabled")) {
                            this.classList.add("disabled");
                            this.style.opacity = 0.5;
                            lib.skill[skill].clickable(player);
                        }
                    });
                    if (!_status.gameStarted || !player.isUnderControl(true) || !lib.skill[skill].clickableFilter(player)) {
                        intronode.classList.add("disabled");
                        intronode.style.opacity = 0.5;
                    }
                    dialog.addText(`牌堆顶的牌`);
                    dialog.add(intronode);
                },
            },
            getLimitInfo(player) {
                let data = player.storage.xinxxzhaohan_data || { round: 0, used: 0 };
                // 如果记录的轮数不是当前游戏轮数，重置计数
                if (data.round != game.roundNumber) {
                    data.round = game.roundNumber;
                    data.used = 0;
                    player.storage.xinxxzhaohan_data = data;
                }
                return {
                    used: data.used,
                    limit: Math.max(0, player.hp)
                };
            },
            group: "xinxxzhaohan_aocai",
            subSkill: {
                aocai: {
                    mod: {
                        aiOrder(player, card, num) {
                            if (card?.hasGaintag?.("xinxxzhaohan")) {
                                return num + 0.1;
                            }
                        },
                    },
                    onChooseToUse(event) {
                        if (game.online) return;
                        const player = event.player;

                        // 检查限制：如果本轮已用次数 >= 体力值，则不发动
                        const info = lib.skill.xinxxzhaohan.getLimitInfo(player);
                        if (info.used >= info.limit) return;

                        let cards = player.getCards("s", card => card.hasGaintag("xinxxzhaohan"));
                        if (cards.length) {
                            game.deleteFakeCards(cards);
                        }
                        if (ui.cardPile.hasChildNodes !== false) {
                            cards = Array.from(ui.cardPile.childNodes).slice(0, info.limit);
                            player.directgains(game.createFakeCards(cards), null, "xinxxzhaohan");
                        }
                    },
                    onChooseToRespond(event) {
                        if (game.online) return;
                        const player = event.player;

                        // 检查限制
                        const info = lib.skill.xinxxzhaohan.getLimitInfo(player);
                        if (info.used >= info.limit) return;

                        let cards = player.getCards("s", card => card.hasGaintag("xinxxzhaohan"));
                        if (cards.length) {
                            game.deleteFakeCards(cards);
                        }
                        if (ui.cardPile.hasChildNodes !== false) {
                            cards = Array.from(ui.cardPile.childNodes).slice(0, info.limit);
                            player.directgains(game.createFakeCards(cards), null, "xinxxzhaohan");
                        }
                    },
                    trigger: {
                        player: ["useCardBefore", "respondBefore", "chooseToUseAfter", "chooseToRespondAfter"],
                    },
                    filter(event, player) {
                        if (["useCard", "respond"].includes(event.name)) {
                            // 判断使用的牌是否确实来源于牌堆顶的合法范围内
                            const info = lib.skill.xinxxzhaohan.getLimitInfo(player);
                            // 如果已经超限，理论上不会走到这里，但双重保险
                            if (info.used >= info.limit) return false;

                            const pile = Array.from(ui.cardPile.childNodes).slice(0, info.limit);
                            return event.cards?.some(card => pile.some(cardx => cardx.cardid == card._cardid));
                        }
                        return true;
                    },
                    forced: true,
                    popup: false,
                    async content(event, trigger, player) {
                        if (["useCard", "respond"].includes(trigger.name)) {
                            // 记录发动
                            if (!trigger.skill) {
                                trigger.skill = "xinxxzhaohan";
                            } else {
                                await player.logSkill("xinxxzhaohan");
                            }

                            // 增加使用计数
                            let data = player.storage.xinxxzhaohan_data;
                            data.used++;
                            player.updateMark("xinxxzhaohan"); // 更新标记显示的剩余次数

                            // 处理牌的数据交换（将虚拟牌替换为真牌）
                            const cards = await get.info("xinxxzhaohan").getCards(player);
                            for (let i = 0; i < trigger.cards.length; i++) {
                                const card = trigger.cards[i];
                                const cardx = cards.find(cardx => cardx.cardid == card._cardid);
                                if (cardx) {
                                    trigger.cards[i] = cardx;
                                    trigger.card.cards[i] = cardx;
                                }
                            }
                        }
                        // 清理未使用的虚拟牌
                        let cards = player.getCards("s", card => card.hasGaintag("xinxxzhaohan"));
                        if (cards.length) {
                            game.deleteFakeCards(cards);
                        }
                    },
                },
            },
        },
        xinxduanwan: {//锁定技。每回合限一次。一名角色的体力值变化时，若其体力值不大于2，你选择一项：1.获得一名角色等同其体力值张牌；2.弃置装备区一张牌，令一名角色弃置所有基本牌，然后你与其距离视为1直到下轮开始。
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: "changeHp",
            },
            filter(event, player) {
                return event.player.hp <= 2 && event.num < 2;
            },
            usable: 1,
            locked: true,
            //     check(event, player) {
            // return  get.attitude(player, event.player) <= 0 && event.player.countCards("he") > 1;
            //     },
            async content(event, trigger, player) {
                const cards1 = player.getCards("e");
                if (cards1.length) { await player.discard(cards1); }
                const list = ['获得牌', '弃置牌']
                const result = await player.chooseControl(list).set('prompt', get.skillTranslation(event.name) + ':请选择一项').set('ai', () => {
                    return 0;
                }).set('choiceList', ["获得一名角色X张牌（X为其体力值）", "令一名角色弃置所有基本牌"])
                    .forResult();
                switch (result.control) {
                    case '获得牌':
                        const result = await player
                            .chooseTarget("请选择一名角色，获得其体力值张牌", true)
                            .set("ai", target => get.effect(target, { name: "guohe_copy2" }, player, player))
                            .forResult();
                        if (result.bool) {
                            const target = result.targets[0];
                            let num = Math.max(1, target.hp);
                            player.line(target);
                            await player.gainPlayerCard(target, "he", num, true);
                            player.markAuto("xinxduanwan_eff", [target]);
                            player.addTempSkill("xinxduanwan_eff", { global: 'roundStart' });
                        }
                        break;
                    case '弃置牌':
                        const result1 = await player
                            .chooseTarget("请选择一名角色，令其弃置所有基本牌", true)
                            .set("ai", target => get.effect(target, { name: "guohe_copy" }, player, player))
                            .forResult();
                        if (result1.bool) {
                            const target = result1.targets[0];
                            player.line(target);
                            //  await player.discard(player.getCards("e"), true);
                            var cards = target.getCards("he", function (card) {
                                return get.type(card) == "basic" && lib.filter.cardDiscardable(card, player, event);

                            });
                            if (cards.length) target.discard(cards);
                            player.markAuto("xinxduanwan_eff", [target]);
                            player.addTempSkill("xinxduanwan_eff", { global: 'roundStart' });
                            // await   player.discardPlayerCard(target,target.getCards("e"), true);
                        }
                        break;
                }

            },

            subSkill: {

                eff: {
                    mark: "character",
                    onremove: true,
                    intro: {
                        content: "到$的距离视为1",
                    },
                    mod: {
                        globalFrom: function (from, to) {
                            if (from.getStorage("xinxduanwan_eff").includes(to)) {
                                return -Infinity;
                            }
                        },
                    },
                    "_priority": 0,
                },

            }



        },
        xinxshanjiao: { //一名角色使用牌后，若其手牌中没有与此牌花色相同的牌，你可以进行一次判定，若为红色，你摸等同你手牌中花色数的牌；若为黑色，你令一名其他角色无法使用或打出与此判定牌类型或花色相同的牌，直到其下个回合结束。
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: "useCard",

            },
            forced: true,
            logTarget: "player",
            filter(event, player) {
                if (!lib.suit.includes(get.suit(event.card))) return false;
                const suit = get.suit(event.card);
                return !event.player.hasCard(card => get.suit(card) == get.suit(event.card), "h");
            },
            async content(event, trigger, player) {
                const result = await player.judge().forResult();
                if (result.color == "red") {
                    const suits = {};
                    player.getCards('h').forEach(card => {
                        var suit = get.suit(card);
                        if (!suits[suit]) {
                            suits[suit] = true;
                        }
                    });
                    var suitCount = Object.keys(suits).length;
                    const num = Math.ceil(suitCount / 2);
                    const num1 = Math.max(1, num);
                    await player.draw(num1);
                }
                else if (result.color == "black") {

                    const result = await player
                        .chooseTarget("请选择一名角色，令其不能打出同类型的牌")
                        .set("ai", target => get.effect(target, { name: "guohe_copy2" }, player, player))
                        .forResult();
                    if (result.bool) {
                        const target = result.targets[0];
                        player.logSkill('xinxshanjiao_use', target);
                        const suit = get.suit(trigger.card);
                        const type = get.type(trigger.card);
                        targets[0].addTempSkill("xinxshanjiao_limit");
                        //, { player: 'phaseEnd'}
                        // targets[0].markAuto("xinxshanjiao_limit", [type]);
                        targets[0].markAuto('xinxshanjiao_limit', [get.type(result.card)]);

                    }

                }


            },

            subSkill: {
                limit: {
                    onremove: true,
                    charlotte: true,
                    mod: {
                        cardEnabled: function (card, player) {
                            //  if (player.getStorage("xinxshanjiao_limit").includes(get.suit(card))) return false;
                            if (player.getStorage("xinxshanjiao_limit").includes(get.type(card))) return false;
                        },
                        cardRespondable: function (card, player) {
                            //  if (player.getStorage("xinxshanjiao_limit").includes(get.suit(card))) return false;
                            if (player.getStorage("xinxshanjiao_limit").includes(get.type(card))) return false;
                        },
                        cardSavable: function (card, player) {
                            //  if (player.getStorage("xinxshanjiao_limit").includes(get.suit(card))) return false;
                            if (player.getStorage("xinxshanjiao_limit").includes(get.type(card))) return false;
                        },
                    },
                    mark: true,
                    marktext: "教",
                    intro: {
                        content: "不能使用或打出$类型的牌",
                    },
                    sub: true,
                    sourceSkill: "xinxshanjiao",
                    "_priority": 0,

                },
            },



        },
        xinxhuiyan: {
            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xinxhuiyan1.mp3", "ext:永夜之境/audio/xinxhuiyan2.mp3"],
            trigger: {
                player: "judgeEnd",
            },
            filter(event, player, name) {
                const color = get.color(event.result.card);
                return player.hasUseTarget(event.result.card) && player.hasCard(card => get.color(card) == get.color(event.result.card), "h");

            },
            frequent: true,
            async content(event, trigger, player) {
                await player.chooseUseTarget(trigger.result.card, false);
            },
            group: 'xinxhuiyan_gl',
            subSkill: {
                gl: {
                    audio: "xinxhuiyan",
                    logAudio: () => ["ext:永夜之境/audio/xinxhuiyan3.mp3", "ext:永夜之境/audio/xinxhuiyan4.mp3"],
                    trigger: {
                        global: "judgeEnd",
                    },
                    filter(event, player, name) {
                        const suit = get.suit(event.result.card);
                        return event.player != player && player.hasUseTarget(event.result.card) && player.hasCard(card => get.suit(card) == get.suit(event.result.card), "h");

                    },
                    frequent: true,
                    async content(event, trigger, player) {
                        await player.chooseUseTarget(trigger.result.card, false);
                    },

                }

            }
        },


        xinxzhenying: {

            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "showCharacterAfter",
            },
            hiddenSkill: true,
            filter: function (event, player) {
                var target = _status.currentPhase;
                return event.toShow?.some(i => get.character(i).skills?.includes("xinxzhenying")) && target && target != player && target.isIn();
            },
            direct: true,
            async content(event, trigger, player) {
                var target = _status.currentPhase;
                // await target.damage(player);
                const {
                    bool
                } = await player.chooseBool("砧影：是否对" + get.translation(target) + "造成1点伤害？").set("choice", get.damageEffect(target, player, player) > 0).forResult();
                if (bool) {
                    player.line(target);
                    player.logSkill('xinxzhenying', target);
                    await target.damage();
                    player.addSkill("xinxzhenying_debuff");
                    player.markAuto("xinxzhenying_debuff", target);
                }
            },
            subSkill: {
                debuff: {
                    charlotte: true,
                    onremove: true,
                    trigger: {
                        player: "damageBegin3",
                    },
                    silent: true,
                    usable: 1,
                    filter(event, player) {
                        return player.getStorage("xinxzhenying_debuff").includes(event.source);
                        // return _status.currentPhase && _status.currentPhase != player;
                        // const markedTargets = player.getStorage("xinxzhenying_debuff") || [];
                        // for (const target of markedTargets) {
                        //     if (target && target.isIn()) {
                        //         return true;
                        //     }
                        // }
                        // return false;
                    },
                    async content(event, trigger, player) {
                        //if (_status.currentPhase) await _status.currentPhase.draw(2);
                        const target = trigger.source;
                        await target.draw(2);
                        player.unmarkAuto("xinxzhenying_debuff", [target]);


                    },
                    sub: true,
                    sourceSkill: "xinxzhenying",
                    forced: true,
                    popup: false,
                    "_priority": 1,
                },
            }
        },
        xinxzhebian: {
            audio: "ext:永夜之境/audio:5",
            logAudio: () => ["ext:永夜之境/audio/xinxzhebian1.mp3", "ext:永夜之境/audio/xinxzhebian2.mp3"],
            trigger: {
                player: "phaseEnd",
            },
            forced: true,
            async content(event, trigger, player) {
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
            group: 'xinxzhebian_change',
            subSkill: {
                change: {
                    //audio: "xinxzhebian",
                    audio: "ext:永夜之境/audio:3",
                    logAudio: () => ["ext:永夜之境/audio/xinxzhebian3.mp3", "ext:永夜之境/audio/xinxzhebian4.mp3", "ext:永夜之境/audio/xinxzhebian5.mp3"],
                    trigger: {
                        player: ["turnOverEnd", "linkEnd", "showCharacterEnd", "hideCharacterEnd", "removeCharacterEnd"],
                    },
                    forced: true,
                    popup: false,
                    async content(event, trigger, player) {
                        const result = await player
                            .chooseTarget("选择一名角色，对其造成1点伤害")
                            .set("ai", target => get.damageEffect(target, _status.event.player, _status.event.player))
                            .forResult();
                        if (result.bool && result.targets?.length) {
                            const target = result.targets[0];
                            player.logSkill('xinxzhebian_change', target);
                            await target.damage();
                            await target.draw(2);
                            // await  player.gainPlayerCard(target,"he",true);
                        }
                    },

                }
            }
        },

        xinxxuanxiao: {//出牌阶段限一次。你可以与一名其他角色议事。若结果为：红色，你回复1点体力；黑色，你视为使用一张【出其不意】。
            //若你与其意见:相同，你将势力变更为与其相同，从牌堆获得一张坐骑牌，然后重复执行一次议事的红黑结果；不同，你摸一张牌并从牌堆获得两张【杀】，本回合你对其使用牌无次数距离限制，其无法响应你的牌。
            audio: "ext:永夜之境/audio:2",
            enable: "phaseUse",
            usable: 1,
            filter(event, player) {
                return game.hasPlayer(current => current != player);
            },
            filterTarget(card, player, target) {
                return player != target;
            },
            selectTarget: [1],
            multitarget: true,
            multiline: true,
            async content(event, trigger, player) {
                await player.chooseToDebate(event.targets.concat([player])).set("callback", lib.skill.xinxxuanxiao.callback);
            },
            async callback(event, trigger, player) {
                const result = event.debateResult;
                var target = event.getParent(2).target;
                if (result.opinions.some(idea => idea != "others" && result[idea].length == 1 && result[idea][0][0] == player)) {
                    const list = lib.group.slice();
                    list.remove(player.group);
                    list.push("cancel2");
                    player.line(target);
                    let cards = [];
                    for (let i = 0; i < 1; i++) {
                        let card = get.cardPile2(function (card) {
                            return card.name == 'sha' && !cards.includes(card);
                        });
                        if (card) cards.push(card);
                    }
                    if (cards.length) {
                        player.gain(cards, 'gain2');
                    }
                    player.addTempSkill("xinxxuanxiao_effect");
                    target.addTempSkill("xinxxuanxiao_effect1");
                    //target.addSkill("xinxbenhuai");
                } else {
                    const card2 = get.cardPile2(card => get.subtypes(card).includes("equip3") || get.subtypes(card).includes("equip4") && player.hasUseTarget(card));
                    if (card2) {
                        await player.gain(card2, 'gain2', true);
                    }
                    player.line(target);
                    player.changeGroup(target.group);
                    player.popup(target.group + "2", get.groupnature(target.group, "raw"));
                    // const card = { name: "chuqibuyi", isCard: true };
                    // if (player.hasUseTarget(card)) await player.chooseUseTarget(card, true);
                }
            },
            ai: {
                order: 8,
                expose: 0.2,
                result: {
                    target: -1,
                },
            },
            subSkill: {
                effect: {
                    marktext: "父",
                    intro: {
                        "name2": "父",
                        markcount: () => 0,
                        content: "父",
                    },
                    charlotte: true,
                    trigger: {
                        player: "useCard",
                    },
                    forced: true,
                    locked: false,
                    popup: false,
                    filter(event, player) {
                        return game.hasPlayer(current => {
                            return current != player && current.hasSkill("xinxxuanxiao_effect1");
                        });
                    },
                    content() {
                        trigger.directHit.addArray(
                            game.filterPlayer(current => {
                                return current != player && current.hasSkill("xinxxuanxiao_effect1");
                            })
                        );
                    },
                    mod: {
                        targetInRange: function (card, player, target) {
                            if (target.hasSkill("xinxxuanxiao_effect1")) {
                                return true;
                            }
                        },
                        cardUsableTarget: function (card, player, target) {
                            if (target.hasSkill("xinxxuanxiao_effect1")) return true;
                        },

                    },
                },
                effect1: {
                    charlotte: true,
                },
            }
        },
        xinxbenhuai: {
            trigger: {
                player: "phaseJieshuBegin",
            },
            forced: true,
            check() {
                return false;
            },
            filter(event, player) {
                return !player.isMinHp();
            },
            async content(event, trigger, player) {
                const { control } = await player
                    .chooseControl("baonue_hp", "baonue_maxHp", function (event, player) {
                        if (player.hp == player.maxHp) return "baonue_hp";
                        if (player.hp < player.maxHp - 1 || player.hp <= 2) return "baonue_maxHp";
                        return "baonue_hp";
                    })
                    .set("prompt", "崩坏：失去1点体力或减1点体力上限")
                    .forResult();
                if (control == "baonue_hp") await player.loseHp();
                else await player.loseMaxHp(true);
            },
            ai: {
                threaten: 0.5,
                neg: true,
            },
        },
        xinxshiji: {
            derivation: "xinxwushuang",
            audio: "ext:永夜之境/audio:2",
            trigger: {
                source: "damageBegin1",
            },
            popup: false,
            filter(event, player) {
                return game.hasPlayer(current => {
                    return current.countCards("ej") > 0;
                });
            },
            logTarget: 'player',
            async content(event, trigger, player) {
                const result = await player.chooseTarget('是否获得场上的一张牌？', (card, player, target) => {
                    //return target.countDiscardableCards(player, 'ej');
                    return target.countGainableCards(player, 'ej');
                }).set('ai', target => {
                    const player = get.player();
                    let val = 0
                    if (target.group == player.group) {
                        val += 5;
                    }
                    return val * lib.card.shunshou.ai.result.target(player, target);
                }).forResult();
                if (result.bool) {
                    player.logSkill('xinxshiji', result.targets[0]);
                    const { cards }
                        = await player.gainPlayerCard(result.targets[0], 'ej', true).forResult();
                    if (["equip"].includes(get.type(cards[0]))) {
                        await player.addTempSkill('xinxwushuang');
                    }
                    player.addExpose(0.2);
                    if (result.targets[0].group == player.group) {
                        trigger.num++;
                    }
                }
            },
        },
        xinxwushuang: {
            audio: "ext:永夜之境/audio:2",
            logAudio: () => ["ext:永夜之境/audio/xinxwushuang1.mp3", "ext:永夜之境/audio/xinxwushuang2.mp3"],
            trigger: {
                global: "dyingBegin",
            },
            frequent: true,
            logTarget: "player",
            usable: 1,
            filter: function (event, player) {
                return player == _status.currentPhase;
            },
            async content(event, trigger, player) {
                await player.gainMaxHp();
                player.recover();
                const targets = game.filterPlayer(target => {
                    if (![player.getNext(), player.getPrevious()].includes(target)) return false;
                    return target.countCards('he');
                }).sortBySeat(player);
                const result = event.result = await player.chooseBool(get.prompt(event.name), '弃置' + get.translation(targets) + (targets.length > 1 ? '各' : '的') + '一张牌').set('choice', (() => {
                    return targets.reduce((sum, target) => sum + get.effect(target, { name: 'guohe_copy2', position: 'he' }, player, player), 0) >= 0;
                })()).forResult();
                if (result?.bool) {
                    player.line(targets);
                    for (const i of targets) await player.discardPlayerCard(i, 'he', true);
                }
            },
        },
        xinxjiaojue: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                player: "useCardToPlayered",
            },
            filter(event, player) {
                //if (event.name != 'useCard' && event.player == event.target) return false;
                return event.targets.length == 1 && get.color(event.card) == 'black' && event.target !== player;
            },
            forced: true,
            async content(event, trigger, player) {
                const [target] = trigger.targets,
                    storage = player.storage[event.name];
                let list = ["摸牌", "重铸", "弃置牌"];
                let choices = [];
                let choiceList = [];
                if (storage[0] > 0) {
                    choices.push(list[0]);
                    choiceList.push("你摸" + storage[0] + "张牌");
                }
                if (storage[1] > 0) {
                    choices.push(list[1]);
                    choiceList.push("你重铸" + storage[1] + "张牌");
                }
                if (storage[2] > 0) {
                    choices.push(list[2]);
                    choiceList.push("弃置" + get.translation(target) + get.cnNumber(storage[2]) + "张牌");
                }
                if (choices.length === 0) {
                    event.finish();
                    return;
                }
                const { control: choice } =
                    choices.length > 1
                        ? await player
                            .chooseControl(choices)
                            .set("ai", () => {
                                const player = get.player(),
                                    // target = get.event().getParent().targets[0],
                                    storage = player.storage.xinxjiaojue;
                                const map = {
                                    '摸牌': get.recoverEffect(player, player, player) * storage[0],
                                    '重铸': get.recoverEffect(player, player, player) * storage[1],
                                    '弃置牌': get.effect(target, { name: "guohe_copy", position: "he" }, player, player) * Math.min(target.countGainableCards(player, "he"), storage[2]),
                                };
                                return get
                                    .event()
                                    .controls.slice()
                                    .sort((a, b) => map[b] - map[a])[0];
                            })
                            .set("choiceList", choiceList)
                            .set("prompt", "狡谲：请选择一项执行，执行后该项数值-1，其余项数值+1")
                            .forResult()
                        : choices[0];
                const index = (event.index = list.indexOf(choice));
                switch (index) {
                    case 0:
                        await player.draw(storage[0]);
                        break;
                    case 1:
                        const result =
                            await player.
                                chooseCard("请重铸" + storage[1] + "张牌", 'he', storage[1], true)
                                .forResult();
                        if (result?.bool && result.cards?.length) {
                            await player.recast(result.cards);
                        }
                        break;
                    case 2:
                        player.line(target);
                        await player.discardPlayerCard(target, storage[2], "he", true);
                        break;
                }
                player.storage[event.name][index]--;
                for (let i = 0; i < 3; i++) {
                    storage[i] = Math.max(0, Math.min(storage[i], 2));
                }
                const nums = Array.from({ length: 3 })
                    .map((_, i) => i)
                    .filter(i => i !== index);
                for (const num of nums) player.storage[event.name][num]++;
                get.info(event.name).updateMark(player, event.name);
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
                // player.addTip(skill, [get.translation(skill), ...player.storage[skill].slice(0, 3)].join(" "));
            },
            marktext: "狡",
            intro: {
                markcount: storage => storage.slice(0, 3).map(i => i.toString()).join(""),
                content: storage => "当前选项数值为：" + storage.slice(0, 3),
            },
            //group:'xinxjiaojue_counter',
            subSkill: {
                counter: {
                    audio: "xinxjiaojue",
                    logAudio: () => ["ext:永夜之境/audio/xinxjiaojue3.mp3", "ext:永夜之境/audio/xinxjiaojue4.mp3"],
                    trigger: {
                        player: "damageEnd",
                    },
                    forced: true,
                    async content(event, trigger, player) {
                        const storage = player.storage.xinxjiaojue || [1, 1, 1];
                        const randomIndex = Math.floor(Math.random() * 3);
                        if (storage[randomIndex] < 3) {
                            storage[randomIndex]++;
                        }
                        get.info('xinxjiaojue').updateMark(player, 'xinxjiaojue');
                    },
                    init(player, skill) {
                    },
                    onremove(player, skill) {
                        delete player.storage[skill];
                    },
                }
            },
        },
        xinxfengyao: {
            audio: "ext:永夜之境/audio:5",
            trigger: {
                player: ["phaseBegin", "phaseEnd"],
                source: "damageSource",
            },
            forced: true,
            popup: false,
            async content(event, trigger, player) {
                if (event.triggername === 'phaseEnd') {
                    player.gainMaxHp();
                    player.storage.xinxfengyao_sha++;
                }
                else {
                    player.logSkill("xinxfengyao");
                    player.storage.xinxfengyao_mark++;
                    player.storage.xinxfengyao_att++;
                }
            },
            //mod: { maxHandcard: (player, num) => num + (player.storage?.["xinxfengyao"]?.[1] || 0)},
            mod: {
                cardUsable(card, player, num) {
                    if (card.name == "sha") return num += player.storage.xinxfengyao_sha;
                },
                attackRange: (player, num) => num += player.storage.xinxfengyao_att,
            },
            init(player) {
                player.storage.xinxfengyao_mark = 0;
                player.storage.xinxfengyao_sha = 0;
                player.storage.xinxfengyao_att = 0;
            },
            onremove(player, skill) {
                delete player.storage[skill];
            },
            mark: true,
            marktext: "凤",
            intro: {
                content(storage, player) {
                    var str = "";
                    var mark = player.storage.xinxfengyao_mark,
                        att = player.storage.xinxfengyao_att,
                        sha = player.storage.xinxfengyao_sha;
                    if (mark > 0) {
                        str += "<li>下个额定摸牌数+" + mark + "；";
                    }
                    if (att > 0) {
                        str += "<li>攻击范围+" + att + "；";
                    }
                    if (sha > 0) {
                        str += "<li>出杀次数+" + sha + "；";
                    }
                    if (sha > 0) {
                        str += "<li>体力上限+" + sha + "；";
                    }
                    str = str.slice(0, -1) + "";
                    return str;
                },
            },
            group: 'xinxfengyao_draw',
            subSkill: {
                draw: {
                    audio: "xinxfengyao",
                    logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxfengyao" + index + ".mp3" : 2),
                    trigger: {
                        player: ["phaseDrawBegin2", "damageBegin3"]
                    },
                    forced: true,
                    popup: false,
                    async content(event, trigger, player) {
                        if (event.triggername === 'damageBegin3') {
                            player.logSkill("xinxfengyao", [], null, null, [get.rand(1, 2, 5)]);
                            player.gainMaxHp();
                            player.storage.xinxfengyao_sha++;
                        }
                        else {
                            trigger.num += player.storage.xinxfengyao_mark;
                            player.storage.xinxfengyao_mark = 0;
                        }
                    }
                }
            }
        },


        xinxyingqi: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: "roundStart",
            },
            filter(event, player) {
                let storage = player.getStorage('xinxyingqi_use');
                return player.getStorage('xinxyingqi_use').length < 6;
            },
            async cost(event, trigger, player) {
                event.result = await player.chooseTarget(get.prompt(event.name.replace('_cost', '')), '令一名其他角色跳过其下个阶段', (card, player, target) => {
                    return target != player;
                }).set("ai", target => -get.attitude(_status.event.player, target))
                    .forResult();
            },
            async content(event, trigger, player) {
                let target = event.targets[0];
                let map = {};
                let list = ['phaseZhunbei', 'phaseJudge', 'phaseDraw', 'phaseUse', 'phaseDiscard', 'phaseJieshu'];
                let choose = [];
                for (let phase of list) {
                    let cn = get.translation(phase);
                    map[cn] = phase;
                    choose.push(cn);
                };
                const result = await player.chooseButton(['〖' + get.skillTranslation(event.name) + '〗:选择执行的阶段', [choose, 'tdnodes']], 1, true).set('ai', (button) => {
                    const player = get.player();
                    if (get.attitude(player, target) < 0) {
                        if (button.link == '摸牌阶段') return 2;
                        else if (button.link == '出牌阶段') return 3;
                        return 1;
                    } else {
                        if (button.link == '弃牌阶段') return 2;
                        if (button.link == '判定阶段' && target.countCards('j') > 0) { return 2; }
                        else {
                            return 1;
                        }
                    }
                    return 1;
                }).set('filterButton', (button, player) => {
                    return !player.getStorage(event.name + '_use').includes(button.link);
                }).forResult();
                if (result.bool) {
                    player.addSkill(event.name + '_use');
                    player.markAuto(event.name + '_use', [result.links[0]]);
                    player.markSkill(event.name + '_use');

                    const phase = map[result.links[0]];
                    target.skip(phase);
                    target.storage.xinxyingqi_skip_phase = phase;
                    target.addTempSkill('xinxyingqi_skip', { player: 'phaseEnd' });

                    let next = player[map[result.links[0]]]();
                    event.next.remove(next);
                    trigger.next.push(next);
                    player
                        .when({ global: "phaseEnd" })
                        .filter(evt => evt.player == target)
                        .step(async (event, trigger, player) => {
                            if (player.isAlive()) {
                                player.insertPhase('xinxyingqi').set('phaseList', ['phaseZhunbei', 'phaseJudge', 'phaseUse', 'phaseJieshu', 'phaseDiscard']);
                            };
                        });
                }
            },
            subSkill: {
                use: {
                    charlotte: true,
                    mark: true,
                    intro: {
                        name: "已选择阶段",
                        content(storage, player) {
                            return get.translation(storage);
                        },
                        markcount() {
                            return 0;
                        },
                    },
                    init(player, skill) {
                        player.storage[skill] = [];
                    },
                    onremove(player, skill) {
                        delete player.storage[skill];
                    },
                },
                skip: {
                    mark: true,
                    charlotte: true,
                    marktext: "影",
                    intro: {
                        name: "影骑",
                        content(storage, player) {
                            return "跳过下个" + get.translation(player.storage.xinxyingqi_skip_phase) + "";
                        },
                    },
                },
            },
        },
        xinxyanhui: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                player: "phaseUseBegin",
            },
            filter(event, player) {
                return player.countCards("he") > 1;
            },
            direct: true,
            async content(event, trigger, player) {
                const result = await player.chooseCard(get.prompt("xinxyanhui"), "重铸至多两张牌", 'he', [1, 2])
                    .set("ai", function (card) {
                        const selectedCards = ui.selected.cards;
                        const selectedNames = new Set(selectedCards.map(c => c.name));
                        const hasSha = selectedCards.some(c => get.name(c) === 'sha');
                        if (selectedNames.has(card.name)) {
                            return -1;
                        }
                        switch (get.name(card)) {
                            case 'sha':
                                return 4;
                            case 'tao':
                            case 'shan':
                            case 'wuxie':
                                return 1;
                            default:
                                if (['equip'].includes(get.type(card))) {
                                    return 3;
                                }
                                return 2;
                        }
                    })
                    .forResult();
                if (result.bool && result.cards?.length) {
                    player.logSkill("xinxyanhui");
                    await player.recast(result.cards);
                    const cards = result.cards;
                    if (cards.length) {
                        const names = cards.map(card => card.name).unique();
                        if (names.length === cards.length) {
                            let list = cards.slice();
                            while (list.some(card => player.hasUseTarget(card))) {
                                const result = await player.chooseButton(['是否使用其中的一张牌？', list]).set('filterButton', button => {
                                    return get.player().hasUseTarget(button.link);
                                }).set('ai', button => {
                                    if (button.link.name == 'jiu') return 10;
                                    return get.player().getUseValue(button.link);
                                }).forResult();
                                if (result.bool) {
                                    const card = result.links[0];
                                    list.remove(card);
                                    player.$gain2(card, false);
                                    await game.delayx();
                                    await player.chooseUseTarget(true, card, false);
                                    //await player.chooseUseTarget(true, card, false, 'nodistance');
                                } else {
                                    break;
                                }
                            }
                        }
                    }
                }
            }
        },
        xinxduanzhi: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                global: "phaseJieshuBegin",
            },
            filter(event, player) {
                if (event.player === player) {
                    return event.player.hasHistory("useCard", evt => {
                        return (evt.cards || []).some(card => get.position(card, true) == "d");
                    }) && player.hasMark("xinxjinshu");
                }
                return event.player.hasHistory("useCard", evt => {
                    return (evt.cards || []).some(card => get.position(card, true) == "d");
                }) && !player.hasSkill("xinxduanzhi_used");
            },
            async cost(event, trigger, player) {
                event.result = await player
                    .chooseTarget(get.prompt("xinxduanzhi"), "令一名角色使用当前回合角色本回合因使用的且进入弃牌堆的牌")
                    .set("ai", target =>
                        get.attitude(_status.event.player, target))
                    .forResult();
            },
            async content(event, trigger, player) {
                if (trigger.player !== player) {
                    player.addTempSkill("xinxduanzhi_used", 'roundEnd');
                } else {
                    player.clearMark('xinxjinshu', false);
                }
                const usedCards = trigger.player.getHistory('useCard', evt => {
                    return (evt.cards || []).some(card => get.position(card, true) === "d");
                });
                const cards = usedCards.reduce((sum, evt) => {
                    return sum.addArray(evt.cards.filter(card => get.position(card, true) === "d"));
                }, []);
                const target = event.targets[0];

                let list = cards.slice();

                let useCount = 0;
                while (list.length > 0 && useCount < 2) {
                    const useResult = await target.chooseButton([
                        "断织：是否使用一张牌？（还可使用" + get.cnNumber(2 - useCount) + "张）",
                        list
                    ]).set('filterButton', button => {
                        return get.player().hasUseTarget(button.link);
                    }).set('ai', button => {
                        return get.player().getUseValue(button.link);
                    }).forResult();
                    if (useResult.bool) {
                        const card = useResult.links[0];
                        list.remove(card);
                        target.$gain2(card, false);
                        await game.delayx();
                        await target.chooseUseTarget(true, card, false);
                        useCount++;
                    } else {
                        break;
                    }
                }
                if (list.length > 1) {
                    // target.gain(list, "gain2");
                    const result1 = await trigger.player.chooseButton(['断织：选择获得其中一张牌', list], 1, true)
                        .forResult();
                    if (result1.bool) {
                        await trigger.player.gain(result1.links, 'gain2');
                    }
                } else {
                    await trigger.player.gain(list, 'gain2');
                }

            },
            ai: {
                order: 10,
                threaten: 5,
            },
            subSkill: {
                used: {
                    mark: true,
                    charlotte: true,
                    onremove: true,
                    marktext: "织",
                    intro: {
                        content: "本轮已发动",
                    },
                }
            }
        },
        xinxjinshu: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "damageEnd",
            },
            forced: true,
            priority: 100,
            filter(event, player) {
                return !player.hasMark('xinxjinshu');
            },
            async content(event, trigger, player) {
                player.addMark('xinxjinshu', 1);
            },
            intro: {
                name: "锦书",
                markcount: () => 0,
                content: '拥有"念"标记',
            },
            marktext: "念",
        },
        xinxceshi1: {
            trigger: {
                player: "useCardToPlayered",
                target: "useCardToTargeted",
            },
            filter(event, player) {
                if (event.player === event.target) return false;
                return event.targets.length === 1;
            },
            forced: true,
            // logTarget: "target",
            logTarget: function (event, player) {
                return player == event.player ? event.target : event.player;
            },
            check: function (event, player) {
                return get.attitude(player, player == event.player ? event.target : event.player) <= 0;
            },

            async content(event, trigger, player) {
                var target = (player == trigger.player ? trigger.target : trigger.player);
                // const target = event.targets[0];
                const cards = target.getCards("h");
                if (cards.length > 0) {
                    target.addGaintag(cards, "xinxceshi1_card");
                    target.addSkill('xinxceshi1_card');
                    game.log(player, "令", target, "的所有手牌视为无色牌");
                }
            },
            subSkill: {
                card: {
                    charlotte: true,
                    isxinxceshi(card) {
                        return card.hasGaintag("xinxceshi1_card");
                    },
                    mod: {
                        suit(card) {
                            if (lib.skill.xinxceshi1_card.isxinxceshi(card)) return "none";
                        },
                    },
                    sub: true,
                    sourceSkill: "xinxceshi1",
                    "_priority": 0,
                },
            },


        },

        xinxceshi2: {

            audio: 2,
            trigger: {
                target: "useCardToTargeted",
            },
            filter(event, player) {
                return get.suit(event.card) === "none";
            },
            forced: true,
            logTarget: " player",
            async content(event, trigger, player) {
                const cards = trigger.cards?.filterInD();
                if (cards.length) {
                    await player.gain(cards, 'gain2', 'log');
                    player.$gain2(cards, false);
                    await game.delayx();
                    await player.chooseUseTarget(cards, false);


                }
                else { player.draw() };
            },
        },
        xinxqueyi: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                target: "useCardToTargeted",
            },
            forced: true,
            filter(event, player) {
                return event.cards.length && event.player != player;
            },
            async content(event, trigger, player) {
                const cards = trigger.cards;
                await player.addToExpansion(cards, "gain2").gaintag.add("xinxqueyi");
                await game.asyncDraw([player, trigger.player]);
                // if (cards.filter(card => get.tag(card, "damage")).length>0) {
                //     //  await player.addJudge({ name: "xumou_jsrg" },cards);
                //     await player.addToExpansion(cards, "gain2").gaintag.add("xinxqueyi");
                // }
                if (trigger.player.getHistory("gain", (evt) => evt.getParent(2).name == event.name).length > 2 && trigger.player.countGainableCards(player, "he")) {
                    await player.gainPlayerCard(trigger.player, "he", 1, "visible", true);
                }
            },
            marktext: "阙",
            intro: {
                markcount: "expansion",
                mark(dialog, storage, player) {
                    let cards = player.getExpansions('xinxqueyi');
                    if (player.isUnderControl(true)) dialog.addAuto(cards);
                    else return '共有' + get.cnNumber(cards.length) + '张牌';
                },
            },
            subSkill: {
                use: {
                    charlotte: true,
                },
            },
            ai: {
                effect: {
                    target(card, player, target) {
                        if (get.type(card) == "delay") {
                            return "zeroplayertarget";
                        }
                    },
                },
            },
        },
        xinxshexin: {//判定阶段开始时，你可以展示判定区任意张牌，然后令一名其他角色选择一项：1.将所有手牌置入牌堆，然后获得展示的牌；2.令你弃置其等量张牌，并使用展示的牌。

            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxshexin" + index + ".mp3" : 2),
            trigger: {
                player: "phaseJudgeBegin",
            },
            filter: function (event, player) {
                //return player.countCards('j') > 0;
                return player.countCards("xs") > 0;
            },
            forced: true,
            popup: false,
            usable: 1,
            async content(event, trigger, player) {
                // const judgeCards = player.getCards('j');
                // await   delete player.storage.xumou_jsrg;
                //player.unmarkAuto("xumou_jsrg", judgeCards);

                const judgeCards = player.getCards("xs", card => !card._cardid);
                const cardCountMap = {};
                for (const card of judgeCards) {
                    if (card.name in cardCountMap) {
                        cardCountMap[card.name]++;
                    } else {
                        cardCountMap[card.name] = 1;
                    }
                }
                // 找出数量大于 1 的牌
                const duplicateCards = [];
                for (const [cardName, count] of Object.entries(cardCountMap)) {
                    if (count > 1) {
                        duplicateCards.push(...judgeCards.filter(card => card.name === cardName));
                    }
                }
                player.logSkill("xinxshexin", null, null, null, [get.rand(1, 2)]);
                const result = await player
                    .chooseButtonTarget({
                        createDialog: [
                            //`###${get.prompt2('xinxshexin')}###<div class="text center">展示任意张牌，并选择一名其他角色执行</div>`,
                            get.prompt2('xinxshexin'),
                            judgeCards],
                        cards: judgeCards,
                        selectButton: [1, Infinity],
                        filterButton(button) {
                            return true;
                        },
                        filterTarget(card, player, target) {
                            return player != target;
                        },
                        ai1(button) {
                            if (duplicateCards.length > 0) {
                                return duplicateCards.includes(button.link) ? 1 : 0;
                            } else {
                                return Math.random();
                            }
                        },
                        ai2(target) {
                            return -get.attitude(get.player(), target);
                        },
                    })
                    .forResult();
                if (result?.bool && result.links?.length) {
                    const target1 = result.targets[0];
                    const cards = result.links;
                    if (cards.length) { await player.showCards(cards); }
                    const cards2 = target1.countCards('h');
                    const choiceList = [];
                    if (cards2 > 0) {
                        choiceList.push('选项一', '选项二');
                    } else {
                        choiceList.push('选项二');
                    }

                    const choice = await target1.chooseControl(...choiceList)
                        .set('prompt', '请选择一项:')
                        .set('choiceList', [
                            '将展示的牌置入牌堆，然后交给' + get.translation(player) + '所有手牌',
                            '令' + get.translation(player) + '弃置你等量张牌，并使用展示的牌'
                        ])
                        .set('ai', () => {
                            if (choiceList.length === 1) return '选项二';
                            const ths = target1.countCards('h');
                            let handValueTotal = 0;
                            target1.getCards('h').forEach(c => {
                                handValueTotal += get.value(c, target1);
                            });
                            const handAvgValue = handValueTotal / ths;
                            //计算展示牌的总价值与平均值
                            let cardsValueTotal = 0;
                            let usecardsCount = 0;
                            cards.forEach(c => {
                                cardsValueTotal += get.value(c, player);
                                if (player.hasUseTarget(c)) usecardsCount++;
                            });
                            const cardsAvgValue = cards.length > 0 ? (cardsValueTotal / cards.length) : 0;
                            if (
                                (handAvgValue * ths <= cards.length * cardsAvgValue) &&
                                (usecardsCount >= cards.length / 2)
                            ) {
                                return '选项一';
                            }
                            return '选项二';
                            //return target1.countCards('h') > cards.length ? 1 : 0;
                        })
                        .forResult();
                    if (cards2 > 0) {
                        if (choice.index === 0) {
                            player.logSkill("xinxshexin", [target1], null, null, [3]);
                            const card = target1.getCards("h");
                            game.log(player, `将${get.cnNumber(cards.length)}张牌置入了牌堆`);
                            player.loseToDiscardpile(cards, ui.cardPile, "blank").set("log", false).insert_index = function () {
                                return ui.cardPile.childNodes[get.rand(0, ui.cardPile.childNodes.length - 1)];
                            };
                            await target1.give(card, player);
                            // await player.give(cards, target1);
                        }
                        else if (choice.index === 1) {
                            player.logSkill("xinxshexin", [target1], null, null, [4]);
                            game.log(target1, '选择了让', player, '使用这些牌');
                            await player.discardPlayerCard('he', true, target1, cards.length);
                            for (const card of cards) {
                                await player.chooseUseTarget(card, false);
                            }
                        }
                    }
                    else {
                        // 只有选项二的逻辑
                        player.logSkill("xinxshexin", [target1], null, null, [4]);
                        game.log(target1, '选择了让', player, '使用这些牌');
                        for (const card of cards) {
                            await player.discardPlayerCard('he', true, target1, cards.length);
                            await player.chooseUseTarget(card, false);
                        }
                    }
                }
                /* if (player.getCards("xs", card => !card._cardid).length) {
                    let list = player.getCards("xs", card => !card._cardid).slice(); 
                    while (list.some(card => player.hasUseTarget(card))) {
                        const result = await player.chooseButton(['是否使用其中的一张牌？', list]).set('filterButton', button => {
                            return get.player().hasUseTarget(button.link);
                        }).set('ai', button => {
                            if (button.link.name == 'jiu') return 10;
                            return get.player().getUseValue(button.link);
                        }).forResult();
                        if (result.bool) {
                            const card = result.links[0];
                            list.remove(card);
                            player.$gain2(card, false);
                            await game.delayx();
                            await player.chooseUseTarget(true, card, false);
                        } else {
                            break;
                        }
                    }
                } */
                await player.loseToDiscardpile(player.getCards("xs", card => !card._cardid));
            },
        },
        xinxjinmian: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                player: "phaseUseBegin",
            },
            forced: true,
            filter(event, player) {
                return player.getHistory("useCard").length > player.hp || player.getHistory("sourceDamage").length;
            },
            async content(event, trigger, player) {
                player.$fullscreenpop("晋冕", "thunder");
                player.changeSkin({ characterName: "xinx_simazhao" }, "xinx_simazhao_shadow");
                await player.changeGroup("jin");
                player.addTempSkills(['xinxsukan', 'xinxbingjun']);
                //await player.changeSkills(["jsrgweisi", "jsrgdangyi"], ["jsrgqiantun"]);

            },
            derivation: ['xinxsukan', 'xinxbingjun'],
            group: 'xinxjinmian_chan',
            subSkill: {
                chan: {
                    trigger: {
                        player: "phaseEnd",
                    },
                    forced: true,
                    popup: false,
                    priority: -100,
                    filter(event, player) {
                        return player.hasSkill('xinxsukan');
                    },
                    async content(event, trigger, player) {
                        player.changeSkin({ characterName: "xinx_simazhao" }, "xinx_simazhao");
                        await player.changeGroup("wei");

                    },
                }
            }
        },
        xinxsukan: {
            enable: "phaseUse",
            audio: "ext:永夜之境/audio:7",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxsukan" + index + ".mp3" : "ext:永夜之境/audio/xinxsukan" + get.rand(6, 7) + ".mp3"),
            usable: 1,
            filterTarget: function (card, player, target) {
                return player != target;
            },
            async content(event, trigger, player) {
                const target = event.targets[0];
                //target.addMark('xinxsukan',1,false);
                target.addTempSkill('xinxsukan_mark');
                target.markSkill('xinxsukan_mark');
            },
            ai: {
                order: 10,
                result: {
                    target: -1,
                },
            },
            group: 'xinxsukan_use',
            subSkill: {
                use: {
                    audio: "xinxsukan",
                    trigger: {
                        player: "useCardToPlayered",
                    },
                    forced: true,
                    popup: false,
                    logTarget: "target",
                    filter: function (event, player) {
                        return event.target.hasSkill("xinxsukan_mark");
                    },
                    async content(event, trigger, player) {
                        const target = event.targets[0];
                        const result = await player.judge().forResult();
                        if (result.color === 'black') {
                            player.logSkill("xinxsukan", [target], null, null, [get.rand(3, 5)]);
                            target.damage("thunder", 'nosource');

                        }
                        if (result.color === 'red') {
                            // const skills = target.getStockSkills(true, true);角色固有 / 库存的技能
                            // const skills = target.getSkills(null, false, false).filter(skill => {当前实时生效的技能
                            //     const info = get.info(skill);
                            //     return info && !info.charlotte;
                            // });
                            // if (!skills.length) {
                            //     return;
                            // }
                            const skills = target.getSkills(null, false, false).filter(s => {
                                if (player.getSkills().includes(s)) return false;
                                const info = lib.skill[s];
                                return info && !info.charlotte;
                            });
                            let list;
                            if (!skills.length) {
                                list = ['获得魏晋技能'];
                            } else {
                                list = ['获得其技能', '获得魏晋技能'];
                            }
                            const result = await player.chooseControl(list).set('prompt', get.skillTranslation(event.name) + ':请选择一项').set('ai', () => {
                                return get.event().controls.randomGet();
                            }).set('choiceList', [`获得${get.translation(target)}武将牌上的一个技能`, "从三张魏或晋势力武将牌中获得一个技能"])
                                .forResult();
                            switch (result.control) {
                                case '获得其技能':
                                    if (skills.length) {
                                        player.logSkill("xinxsukan", [target], null, null, [get.rand(1, 2)]);
                                        const result = await player.chooseButton([`请选择获得${get.translation(target)}一个技能`, [skills, 'skill']])
                                            .set('ai', button => get.priority(button.link))
                                            .set('forced', true)
                                            .forResult();
                                        if (result.links && result.links.length) {
                                            const chosenSkill = result.links[0];
                                            player.addTempSkills(chosenSkill);
                                            player.popup(chosenSkill);
                                            game.log(player, '获得了临时技能', `【${get.translation(chosenSkill)}】`);
                                        }
                                    }
                                    break;
                                case '获得魏晋技能':
                                    player.logSkill("xinxsukan", [target], null, null, [get.rand(1, 2)]);

                                    let list = [];
                                    if (_status.characterlist) {
                                        for (const name of _status.characterlist) if (["jin", "wei"].includes(lib.character[name][1])) list.push(name);
                                    } else if (_status.connectMode) {
                                        list = get.charactersOL(name => !["jin", "wei"].includes(lib.character[name][1]));
                                    } else {
                                        list = get.gainableCharacters(info => ["jin", "wei"].includes(info[1]));
                                    }
                                    const players = game.players.concat(game.dead);
                                    for (var i = 0; i < players.length; i++) {
                                        list.remove(players[i].name);
                                        list.remove(players[i].name1);
                                        list.remove(players[i].name2);
                                    }
                                    const filter = skill => {
                                        const translation = get.skillInfoTranslation(skill, player);
                                        if (!translation) return false;
                                        const info = get.info(skill);
                                        return info && !info.zhuSkill && !info.juexingji && !info.hiddenSkill && !info.charlotte && !info.dutySkill;
                                    };
                                    list = list.filter(name => (lib.character[name][3] || []).some(filter));
                                    if (!list.length) return;
                                    const skillList = {};
                                    for (const name of list.randomGets(3)) skillList[name] = (lib.character[name][3] || []).filter(filter);
                                    if (Object.keys(skillList).length) {
                                        const next = player.chooseButton(3, ["肃戡：获得其中一个技能", [Object.keys(skillList), "character"]], true, [1, 1]);
                                        next.set("skillList", skillList);
                                        next.set("processAI", function () {
                                            const map = get.event().skillList;
                                            return {
                                                links: Object.values(map).flat().randomGets(2),
                                                bool: true,
                                            };
                                        });
                                        next.set("custom", {
                                            replace: {
                                                button(button) {
                                                    if (!_status.event.isMine()) return;
                                                    if (button.classList.contains("selectable") == false) return;
                                                    const dialog = get.event().dialog;
                                                    const nodes = Array.from(dialog.content.childNodes[1].childNodes);
                                                    if (nodes.includes(button)) {
                                                        if (button.classList.contains("selected")) {
                                                            button.classList.remove("selected");
                                                            while (dialog.content.childElementCount > 2) dialog.content.removeChild(dialog.content.lastChild);
                                                            dialog.buttons.splice(nodes.length);
                                                            ui.update();
                                                        } else {
                                                            const node = nodes.find(node => node.classList.contains("selected"));
                                                            if (node) {
                                                                node.classList.remove("selected");
                                                                while (dialog.content.childElementCount > 2) dialog.content.removeChild(dialog.content.lastChild);
                                                                dialog.buttons.splice(nodes.length);
                                                                ui.update();
                                                            }
                                                            button.classList.add("selected");
                                                            dialog.add([get.event().skillList[button.link].map(value => [value, get.translation(value)]), "tdnodes"]);
                                                            dialog.buttons.forEach(function (button) {
                                                                if (ui.selected.buttons.some(value => value.link == button.link)) button.classList.add("selected");
                                                            });
                                                            game.check();
                                                        }
                                                    } else {
                                                        if (button.classList.contains("selected")) {
                                                            ui.selected.buttons.remove(button);
                                                            button.classList.remove("selected");
                                                            if (_status.multitarget || _status.event.complexSelect) {
                                                                game.uncheck();
                                                                game.check();
                                                            }
                                                        } else {
                                                            button.classList.add("selected");
                                                            ui.selected.buttons.add(button);
                                                        }
                                                        const custom = get.event().custom;
                                                        if (custom && custom.add && custom.add.button) custom.add.button();
                                                    }
                                                    game.check();
                                                    nodes.forEach(button => button.classList.add("selectable"));
                                                },
                                                window() {
                                                    const dialog = get.event().dialog;
                                                    const node = dialog.content.childNodes[1];
                                                    const selected = Array.from(node.childNodes).find(node => node.classList.contains("selected"));
                                                    if (selected) {
                                                        selected.classList.remove("selected");
                                                        while (dialog.content.lastChild != node) dialog.content.removeChild(dialog.content.lastChild);
                                                        dialog.buttons.splice(node.childElementCount);
                                                    }
                                                    game.uncheck();
                                                    game.check();
                                                    ui.update();
                                                },
                                            },
                                            add: next.custom.add,
                                        });
                                        const { links } = await next.forResult();
                                        await player.addTempSkills(links);
                                    }
                                    break;
                            }

                        }
                    },
                },
                mark: {
                    charlotte: true,
                    marktext: "肃戡",
                    intro: {
                        markcount: () => 0,
                        content: "已成为镇压对象",
                    },
                },
            }
        },
        xinxbingjun: {
            audio: "ext:永夜之境/audio:3",
            trigger: {
                global: "die",
            },
            forced: true,
            filter: function (event, player, name) {
                return _status.currentPhase == player && event.player != player;
            },
            async content(event, trigger, player) {
                player.draw(2);
                game.log(player, '重置了技能', '#g【肃戡】')
                delete player.getStat().skill.xinxsukan;
            },
        },

        xinxzhiyi: {
            audio: "ext:永夜之境/audio:2",
            logAudio: () => ["ext:永夜之境/audio/xinxzhiyi1.mp3", "ext:永夜之境/audio/xinxzhiyi2.mp3"],
            trigger: {
                global: "gameDrawAfter",
                player: "enterGame",
            },
            forced: true,
            async content(event, trigger, player) {

                await player.draw(2).gaintag.add("xinxzhiyi_tag");
            },

            group: "xinxzhiyi_gain",
            subSkill: {
                gain: {
                    audio: "xinxzhiyi",
                    logAudio: () => ["ext:永夜之境/audio/xinxzhiyi1.mp3", "ext:永夜之境/audio/xinxzhiyi2.mp3"],
                    trigger: {
                        player: "loseAfter",
                        global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
                    },
                    filter(event, player) {
                        return player.countCards("h", card => card.hasGaintag("xinxzhiyi_tag")) == 0;
                    },
                    forced: true,
                    async content(event, trigger, player) {
                        await player.draw(2).gaintag.add("xinxzhiyi_tag");
                    },

                }
            }
        },
        xinxshenai: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxshenai" + index + ".mp3" : 2),
            zhuanhuanji: true,
            mark: true,
            marktext: "☯",
            intro: {
                content(storage) {
                    if (storage) return "交给一名其他角色一张牌，然后你获得其一张牌";
                    return "重铸一张牌";
                },
            },
            trigger: {
                player: "damageEnd",
            },
            forced: true,
            locked: false,
            filter(event, player) {
                return player.countCards("he");
            },
            async content(event, trigger, player) {
                player.changeZhuanhuanji("xinxshenai");
                if (player.storage.xinxshenai) {
                    player.logSkill("xinxshenai", null, null, null, [get.rand(3, 4)]);
                    const result = await player.
                        chooseCard("蜃霭：请重铸一张牌", 'he', 1, true)
                        .forResult();
                    if (result?.bool && result.cards?.length) {
                        await player.recast(result.cards);
                    }
                } else {
                    const result = await player.chooseCardTarget({
                        position: "he", filterCard: true, selectCard: 1,
                        filterTarget(card, player, target) {
                            return player != target;
                        },
                        ai1(card) {
                            return -get.value(card);
                        },
                        ai2(target) {
                            var att = get.attitude(_status.event.player, target);
                            if (att > 0) return 10;
                            return 2;
                        },
                        prompt: "蜃霭：选择一张牌，交给一名其他角色。",
                        forced: true,
                    }).forResult();
                    if (result.bool) {
                        const target = result.targets[0];
                        player.logSkill("xinxshenai", [target], null, null, [get.rand(1, 2)]);
                        await player.give(result.cards, target);
                        await player.gainPlayerCard(target, "he", true);
                    }

                }
            },

        },
        xinxxishuo: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "phaseZhunbeiBegin",
            },
            logTarget: (event, player) => game.filterPlayer().sortBySeat(),
            async content(event, trigger, player) {
                const cards = player.getCards('h', card => !get.is.damageCard(card) && player.canRecast(card));
                if (!player.storage.xinxhaopo) {
                    event.result =
                        await player.recast(cards);
                }
                else {
                    event.result =
                        await player.addToExpansion(cards, 'giveAuto', player).gaintag.add('xinxxishuo');
                    // await player.draw(2);
                }
                for (const target of event.targets) {
                    if (!target.countCards("h", { name: 'sha' })) continue;
                    const result = await target
                        .chooseCard("hes", "是否将一张伤害牌置于牌堆顶", (card, target) => {
                            return get.is.damageCard(card);
                        })
                        .set("targetx", player)
                        .set("ai", card => {
                            const { player, targetx } = get.event();
                            let att = 0;
                            if (player && target) att = get.sgnAttitude(player, targetx);
                            if (att > 0) {
                                let val = 7 - get.value(card);
                                if (get.is.damageCard(card)) val += att * 4;
                                return val;
                            }
                            return 0;
                        })
                        .forResult();
                    if (result.bool) {
                        player.addTempSkill('xinxxishuo_used');
                        player.addMark('xinxxishuo_used', 1, false);
                        target.$throw(1, 1000);
                        game.log(target, "将", "#y一张伤害牌", "置于了牌堆顶");
                        await target.lose(result.cards, ui.cardPile, "insert");
                        game.updateRoundNumber();
                    }
                }
                //const card = { name: "qianjungongjin", isCard: true,  storage: { xinxxishuo: true,nowuxie: true } };
                const card = { name: "binglinchengxiax", isCard: true, storage: { nowuxie: true, xinxxishuo: true } };
                if (player.hasUseTarget(card)) await player.chooseUseTarget(card, true);
            },
            marktext: "青州",
            intro: {
                content: "expansion",
                markcount: "expansion",
            },
            onremove(player, skill) {
                player.removeGaintag(skill);
                const cards = player.getExpansions(skill);
                if (cards.length) player.loseToDiscardpile(cards);
            },
            group: ["xinxxishuo_effect"],
            subSkill: {
                effect: {
                    trigger: {
                        player: ["binglinchengxiaxBegin"],
                    },
                    silent: true,
                    charlotte: true,
                    filter(event, player) {
                        return event.card.storage?.xinxxishuo;
                    },
                    async content(event, trigger, player) {
                        //整体替换【兵临城下】的结算
                        trigger.setContent(async (event) => {
                            const player = event.player;
                            const target = event.targets[0];
                            if (!player.isIn() || !target || !target.isIn()) {
                                event.finish();
                                return;
                            }
                            let num = 4 + player.countMark('xinxxishuo_used');
                            event.showCards = get.cards(num, true);
                            await game.cardsGotoOrdering(event.showCards);
                            await player.showCards(event.showCards, `${get.translation(player)}使用了【${get.translation(event.card)}】`, true).set("clearArena", false);
                            if (player.isIn() && target.isIn() && event.showCards.length) {
                                for (const card of event.showCards.slice()) {
                                    if (!player.isIn() || !target.isIn()) break;
                                    if (player.canUse(card, target, false)) {
                                        event.showCards.remove(card);
                                        await player.useCard({ card, targets: [target], addCount: false });
                                    }
                                }
                            }
                            game.broadcastAll(ui.clear);
                            player.clearMark('xinxxishuo_used');
                            if (event.showCards.length) {
                                await game.cardsGotoPile(event.showCards.reverse(), "insert");
                                if (player.isIn()) {
                                    const next = player.addToExpansion(event.showCards.reverse(), "gain2");
                                    next.gaintag.add("xinxxishuo");
                                    await next;
                                } else {
                                    await game.cardsGotoPile(event.showCards.reverse(), "insert");
                                }
                            }
                        });
                    },
                },
            },
            subskill: {
                used: {
                    charlotte: true,
                    onremove: true,
                }
            }
        },
        xinxhaopo: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "changeHp",
            },
            filter(event, player) {
                return event.player.hp <= 1 && event.num < 1;
            },
            derivation: ["xinxjuyan", "xinxxishuo_re"],
            juexingji: true,
            forced: true,
            skillAnimation: true,
            animationColor: "thunder",
            async content(event, trigger, player) {
                const result = await player
                    .chooseTarget(get.prompt2("xinxhaopo"), '选择一名其他角色，其将手牌摸至体力上限，你将体力回复至2点', lib.filter.notMe, true)
                    .set("ai", target => {
                        const player = get.player(),
                            att = get.attitude(player, target);
                        return att / target.countCards('h');
                    })
                    .forResult();
                if (result.bool) {
                    const target = result.targets[0];
                    player.line(target);
                    await target.drawTo(target.maxHp);
                    //await player.gainPlayerCard(target, "he", true, 2);
                    await player.recoverTo(2);
                }
                player.addSkill('xinxjuyan');
                await player.changeSkin({ characterName: "xinxzhu_caocao" }, "xinxzhu_caocao_shadow");
                player.awakenSkill(event.name);
            },

        },
        xinxjuyan: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                player: "useCardToPlayer",
            },
            filter(event, player) {
                return event.card.name === 'sha' && event.player !== event.target;
            },
            forced: true,
            locked: false,
            popup: false,
            //usable: 1,
            logTarget: "target",
            async content(event, trigger, player) {
                //await    player.addToExpansion(trigger.cards.filterInD(), "gain2").gaintag.add("xinxxishuo");
                // const target =trigger.target;
                //     const  cards1 = target.getCards("he", card =>!get.tag(card, "damage"));
                // if (cards1)    await player.addToExpansion(cards1, target, "give").gaintag.add("xinxxishuo");
                const target = trigger.target;
                const num = target.getDiscardableCards(target, "he").length;
                const cards1 = target.getCards("he", function (card) {
                    return !get.tag(card, "damage") && lib.filter.cardDiscardable(card, player, event);
                });
                if (cards1.length > 0) {
                    const minCards = cards1.length === 1 ? 1 : 2;
                    const maxCards = cards1.length === 1 ? 1 : 2;
                    const
                        result
                            =
                            await target
                                .chooseCard("he", true, [minCards, maxCards], '选择最多两张牌置于' + get.translation(player) + '的武将牌上称为“青州”', function (card) {
                                    return !get.tag(card, "damage");
                                }
                                ).forResult();
                    if (result.bool) {
                        const cards = result.cards;
                        const next = player.addToExpansion(cards, target, "give").gaintag.add("xinxxishuo");
                    }
                }
            },
            group: "xinxjuyan_gain",
            subSkill: {
                gain: {
                    audio: "xinxjuyan",
                    logAudio: () => ["ext:永夜之境/audio/xinxjuyan1.mp3", "ext:永夜之境/audio/xinxjuyan2.mp3"],
                    trigger: {
                        player: ["phaseJieshuBegin", "dying"],
                    },
                    filter(event, player) {
                        return player.countCards("xs", card => !card._cardid) > 0;
                    },
                    forced: true,
                    async content(event, trigger, player) {
                        const cards = player.getCards("xs").filter(card => !card._cardid);
                        let num = player.maxHp;
                        const result = await player.chooseButton(['踞兖：选择获得至多' + get.cnNumber(num) + '张牌', cards], [1, num]).set('ai', button => {
                            return get.value(button.link, get.event().player);
                        }).forResult();
                        if (result.bool) {
                            await player.gain(result.links, 'gain2');
                        }
                    }
                }
            }
        },
        xinxqianjun_card: {
            superCharlotte: true,
            marktext: "军",
            intro: {
                content: "expansion",
                markcount: "expansion",
            },
            onremove(player, skill) {
                player.removeGaintag(skill);
                const cards = player.getExpansions(skill);
                if (cards.length) player.loseToDiscardpile(cards);
            },
        },
        xinxqianjun_eff: {
            charlotte: true,
            mark: true,
            marktext: "千军",
            markimage: "image/card/sha.png",
            intro: {
                content: "不能使用伤害牌",
            },
            mod: {
                cardEnabled(card) {
                    if (get.tag(card, 'damage')) return false;
                },
            },
        },

        xinxqiansi: {
            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xinxqiansi1.mp3", "ext:永夜之境/audio/xinxqiansi2.mp3"],
            trigger: {
                // player: "phaseZhunbeiBegin",
                // global: "phaseZhunbeiBegin",
                global: "roundStart",

            },
            priority: 10,
            filter(event, player, name, target) {
                return event.target != player && game.hasPlayer(target => target != player && target.hasCard(card => target.canRecast(card), 'h'));;
            },
            async cost(event, trigger, player) {
                event.result = await player
                    .chooseTarget(get.prompt2("xinxqiansi"), function (card, player, target) {
                        return target != player && target.countCards('h');
                    })
                    .set("ai", target => {
                        const player = get.player(),
                            hs = game.countPlayer();
                        if (get.attitude(player, target) <= 0 && target.hp <= Math.floor(target.maxHp)) return hs * 2;
                        return hs;
                    })
                    .forResult();
            },
            async content(event, trigger, player) {
                const target = event.targets[0];

                let cards = target.getCards('h', card => !game.hasPlayer2(target => target.getStorage('xinxqiansi').includes(card)));
                if (cards.length) {
                    // const result=await player.choosePlayerCard("选择" + get.translation(target) + "的两张手牌",2,target,'h',true,"visible").forResult();
                    const result = await player.chooseButton(["选择" + get.translation(target) + "一张手牌标记为“嗣”", cards], 1, true)
                        .set('filterButton', button => {
                            const card = button.link;
                            const selected = ui.selected.buttons;
                            if (card.hasGaintag('xinxqiansi_tag')) {
                                return false;
                            }
                            return true;
                        })
                        .forResult();
                    if (result.bool) {
                        player.markAuto("xinxqiansi", result.links);
                        target.addGaintag(result.links, 'xinxqiansi_tag');
                        player.$draw(result.links.length);
                    }
                }

            },
            mark: true,
            intro: {
                mark(dialog, storage, player) {
                    if (!player.isUnderControl(true)) return '阿斗已被' + get.translation(player) + '掳走';
                    let targets = game.filterPlayer(target => {
                        return target.hasCard(card => {
                            return card.hasGaintag('xinxqiansi_tag');
                        }, 'h');
                    }).sortBySeat(player);
                    if (targets.length) {
                        for (const target of targets) {
                            dialog.addText(get.translation(target));
                            dialog.addSmall(target.getCards('h', card => {
                                return card.hasGaintag('xinxqiansi_tag');
                            }));
                        }
                    }
                    else return '阿斗不在此处';
                },
            },
            group: ["xinxqiansi_use", "xinxqiansi_gain"],
            subSkill: {

                use: {
                    audio: "xinxqiansi",
                    logAudio: () => ["ext:永夜之境/audio/xinxqiansi3.mp3", "ext:永夜之境/audio/xinxqiansi4.mp3"],
                    trigger: {
                        global: "useCardToTarget",
                    },
                    filter(event, player) {
                        return (
                            player.getStorage("xinxqiansi").length &&
                            event.player != player &&
                            event.targets.length == 1 &&
                            event.cards.filter(function (i) {
                                return player.getStorage("xinxqiansi").includes(i);
                            }).length > 0
                        );
                    },
                    check(event, player) {
                        return get.effect(player, event.card, event.player, player) >= get.effect(event.targets[0], event.card, event.player, player);
                    },
                    logTarget: "player",
                    async cost(event, trigger, player) {

                        const card = trigger.card;
                        const cardName = get.name(card);
                        const cardType = get.type(card);

                        const isEquipmentOrHeal = [
                            'tao',
                            'jiu',
                            'wuzhongsengyou'
                        ].includes(cardName) || cardType === 'equip';

                        event.result = await player
                            .chooseTarget('选择此牌的转移目标')
                            .set("ai", target => {
                                const att = get.attitude(player, target);
                                if (isEquipmentOrHeal) {
                                    if (att >= 0) return 1; // 自己或友方
                                    return 0; // 敌人
                                } else {
                                    if (att <= 0) return 1; // 敌人
                                    return 0; // 自己或友方
                                }
                            })
                            .forResult();
                    },
                    async content(event, trigger, player) {

                        const target1 = event.targets[0];
                        const evt = trigger.getParent();

                        trigger.targets.remove(trigger.target);
                        trigger.getParent().triggeredTargets1.remove(trigger.target);
                        trigger.untrigger();

                        trigger.target.line(target1);
                        await trigger.targets.push(target1);
                        const list = trigger.cards.filter(function (i) {
                            return player.getStorage("xinxqiansi").includes(i);
                        });
                        player.unmarkAuto("xinxqiansi", list);


                    },
                    sub: true,
                    sourceSkill: "xinxqiansi",
                    "_priority": 10,
                },
                gain: {
                    charlotte: true,
                    trigger: {
                        global: ["phaseAfter"],
                    },
                    sourceSkill: "xinxqiansi",
                    filter(event, player) {

                        const targets = game.players.slice().concat(game.dead);
                        return targets.some(target => target.getStorage("xinxqiansi").filterInD("d").length);
                    },
                    forced: true,
                    logTarget: "player",
                    async content(event, trigger, player) {
                        const targets = game.players.slice().concat(game.dead);
                        const cards = targets.reduce((list, target) => list.addArray(target.getStorage("xinxqiansi").filterInD("d")), []);
                        await player.gain(cards, "gain2");
                        const list = cards.filter(function (i) {
                            return player.getStorage("xinxqiansi").includes(i);
                        });
                        player.unmarkAuto("xinxqiansi", list);
                    },
                }
            }
        },

        xinxxiaoling: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxxiaoling" + index + ".mp3" : 2),
            enable: ["chooseToUse", "chooseToRespond"],
            locked: true,
            hiddenCard(player, card) {
                return ['sha', 'shan'].includes(card.name);
            },
            filter(event, player) {
                if (event.type == 'wuxie' || player.hasSkill('xinxxiaoling_used')) return false;
                for (let name of ['sha', 'shan']) {
                    if (event.filterCard({ name: name, isCard: true }, player, event) && game.hasPlayer(current => {
                        return current.countCards("ej") > 0;
                    })) return true;
                };
                return false;
            },
            chooseButton: {
                dialog(event, player) {
                    let vcards = [];
                    for (let name of ['sha', 'shan']) {
                        let card = { name: name, isCard: true };
                        if (event.filterCard(card, player, event)) vcards.push(['基本', '', name]);
                    };
                    let dialog = ui.create.dialog('枭翎', [vcards, 'vcard'], 'hidden');
                    dialog.direct = true;
                    return dialog;
                },
                backup(links, player) {
                    return {
                        filterCard: () => false,
                        selectCard: -1,
                        viewAs: {
                            name: links[0][2],
                            isCard: true,
                        },
                        popname: true,
                        async precontent(event, trigger, player) {
                            //  player.logSkill('xinxxiaoling');
                            player.when({ source: "damageSource" }).step(async () => { player.addTempSkill('xinxxiaoling_used') });
                            const result = await player.chooseTarget('枭翎：获得场上的一张牌', true, (card, player, target) => {
                                return target.countDiscardableCards(player, 'ej');
                            }).set('ai', target => {
                                const player = get.player();
                                let att = get.attitude(player, target);
                                if (att < 0) att = -Math.sqrt(-att);
                                else att = Math.sqrt(att);
                                return att * lib.card.shunshou.ai.result.target(player, target);
                            }).forResult();
                            if (result.bool) {
                                //  player.logSkill('xinxxiaoling',[result.targets[0]],null, null,[get.rand(1,2)]);
                                const { cards } = await player.gainPlayerCard(result.targets[0], 'ej', true).forResult();
                                if (["equip1"].includes(get.subtype(cards[0]))) {
                                    player.logSkill('xinxxiaoling', [result.targets[0]], null, null, [get.rand(1, 2)]);
                                    await player.addTempSkill('xinxxiaoling_used');
                                }
                                else if (["equip2"].includes(get.subtype(cards[0]))) {
                                    player.logSkill('xinxxiaoling', [result.targets[0]], null, null, [get.rand(1, 2)]);
                                    await player.addSkill("xinxxiaoling_attack");
                                    player.addMark("xinxxiaoling_attack", 1, false);
                                }
                                else if (["equip3", "equip4", "equip5"].includes(get.subtype(cards[0]))) {
                                    player.logSkill('xinxxiaoling', [result.targets[0]], null, null, [get.rand(3, 4)]);
                                    // await player.draw();
                                    await player.addTempSkill('xinxxiaoling_used');
                                }
                                else if (["delay"].includes(get.type(cards[0]))) {
                                    player.logSkill('xinxxiaoling', [result.targets[0]], null, null, [get.rand(3, 4)]);
                                    // await player.draw();
                                    await player.addTempSkill('xinxxiaoling_used');
                                }
                                player.addExpose(0.2);
                            }
                        },
                    };
                },
                prompt(links, player) {
                    return '枭翎：选择【' + get.translation(links[0][2]) + '】的目标';
                },
            },
            ai: {
                respondSha: true,
                respondShan: true,
                order: 10,
                result: {
                    player: 2,
                },
            },
            subSkill: {
                used: {
                    charlotte: true,
                    mark: true,
                    onremove: true,
                    intro: {
                        content: "本回合已失效",
                    },
                    sub: true,
                    sourceSkill: "xinxxiaoling",
                    "_priority": 0,
                },
                attack: {
                    charlotte: true,
                    onremove: true,
                    trigger: {
                        player: "damageBegin2",
                    },
                    forced: true,
                    content() {
                        trigger.num += player.countMark(event.name);
                        player.removeSkill(event.name);
                    },
                    markimage: "image/card/pss_paper.png",
                    intro: {
                        name: "枭翎 - 受伤",
                        content: "下次受到的伤害+#",
                    },
                    ai: {
                        effect: {
                            target(card, player, target) {
                                if (get.tag(card, "damage")) {
                                    return 2;
                                }
                            }
                        },
                    },
                    sub: true,
                    sourceSkill: "olsbyangwei",
                    "_priority": 0,
                },

            },
            "_priority": 0,

        },
        xinxyuanyan: {
            audio: "ext:永夜之境/audio:4",
            trigger: {
                global: "useCardAfter",
            },
            filter(event, player) {
                if (event.getParent(2).name === 'xinxyuanyan') return false;
                const { card, targets } = event;
                return player == event.player || targets.includes(player);
            },
            forced: true,
            lastDo: true,
            popup: false,
            logTarget(event, player) {
                return player == event.player ? event.target : event.player;
            },
            check(event, player) {
                return get.attitude(player, player == event.player ? event.target : event.player) <= 0;
            },
            async content(event, trigger, player) {
                const target = (player == trigger.player ? trigger.targets[0] : trigger.player);
                if (
                    game.hasPlayer2(target => {
                        return target.getHistory("damage", evt => evt.card && evt.card == trigger.card).length;
                    })
                ) {
                    let cards = lib.skill.xinxyuanyan.getCards().filter(card => get.player().hasUseTarget(card));
                    if (cards.length > 0) {
                        const result = await player
                            .chooseButton(["渊偃：是否使用其中的一张牌？", cards])
                            .set("filterButton", button => {
                                return get.player().hasUseTarget(button.link);
                            })
                            .set("ai", button => {
                                return get.event().player.getUseValue(button.link);
                            }).forResult();
                        if (result?.bool) {
                            player.logSkill("xinxyuanyan");
                            const card = result.links[0];
                            cards.remove(card);
                            player.$gain2(card, false);
                            await game.delayx();
                            await player.chooseUseTarget(true, card, false);
                            if (get.type(card) != "equip" && get.type(card) != "delay") {
                                await player.addToExpansion(card, "gain2", player).gaintag.add('xinxyuanyan');
                            }
                            await target.gain(lib.card.ying.getYing(1), "gain2");
                        }
                    }
                }
            },
            getCards() {
                let cards = [],
                    targets = game.players.slice().concat(game.dead.slice());
                for (const target of targets) {
                    const history = target.getHistory("lose", evt => evt.position == ui.discardPile);
                    if (history.length) {
                        for (const evt of history) cards.addArray(evt.cards2.filterInD("d"));
                    }
                }
                const historyx = game.getGlobalHistory("cardMove", evt => evt.name == "cardsDiscard");
                if (historyx.length) {
                    for (const evtx of historyx) cards.addArray(evtx.cards.filterInD("d"));
                }
                return cards;
            },
            marktext: "渊",
            intro: {
                content: "expansion",
                markcount: "expansion",
            },
            onremove(player, skill) {
                player.removeGaintag(skill);
                const cards = player.getExpansions(skill);
                if (cards.length) player.loseToDiscardpile(cards);
            },
        },

        xinxchengshu: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxchengshu" + index + ".mp3" : 2),
            trigger: {
                global: ["loseAfter", "equipAfter", "addJudgeAfter", "loseAsyncAfter", "addToExpansionAfter"],
            },
            filter(event, player) {
                const cards = event.cards || event.getl(player)?.cards2 || [];
                return cards.some(card => get.name(card, false) == "ying") && player.getExpansions("xinxyuanyan").length > 0 && event.player !== player;
            },
            forced: true,
            popup: false,
            async content(event, trigger, player) {
                player.logSkill("xinxchengshu", [], null, null, [get.rand(1, 2)]);
                await player.draw();
                const cards = player.getExpansions("xinxyuanyan");
                if (cards.length && player.countCards("h")) {
                    const next = player.chooseToMove("渊偃：是否交换“渊”和手牌？");
                    next.set("list", [
                        [get.translation(player) + "（你）的“渊”", cards],
                        ["手牌区", player.getCards("h")],
                    ]);
                    next.set("filterMove", function (from, to) {
                        return typeof to != "number";
                    });
                    next.set("processAI", function (list) {
                        const player = _status.event.player,
                            cards = list[0][1].concat(list[1][1]).sort(function (a, b) {
                                return get.value(a) - get.value(b);
                            }),
                            cards2 = cards.splice(0, player.getExpansions("xinxyuanyan").length);
                        return [cards2, cards];
                    });
                    const result = await next.forResult();
                    if (result?.bool) {
                        const pushs = result.moved[0],
                            gains = result.moved[1];
                        pushs.removeArray(player.getExpansions("xinxyuanyan"));
                        gains.removeArray(player.getCards("h"));
                        if (pushs.length && pushs.length == gains.length) {
                            const next = player.addToExpansion(pushs);
                            next.gaintag.add("xinxyuanyan");
                            await next;
                            await player.gain(gains, "gain2", "log");
                            const Cards = player.getExpansions('xinxyuanyan');
                            const cards = Cards.filter(card => {
                                return player.hasUseTarget(card);
                            });
                            /* const
                                result = await player
                                    .chooseButton(["承枢：是否使用其中的一张牌？", cards])
                                    .set("filterButton", button => {
                                        return get.player().hasUseTarget(button.link);
                                    })
                                    .set("ai", button => {
                                        return get.event().player.getUseValue(button.link);
                                    }).forResult(); */
                            const cardsx = game.createFakeCards(cards);
                            player.directgains(cardsx, null, "xinxchengshu");
                            const result = await player
                                .chooseToUse({
                                    filterCard(card) {
                                        if (!card.hasGaintag("xinxchengshu")) {
                                            return false;
                                        }
                                        const info = get.info(card);
                                        if (!lib.filter.cardEnabled(card, player, event)) {
                                            return false;
                                        }
                                        if (info.notarget) {
                                            return true;
                                        }
                                        let range;
                                        const select = get.copy(info.selectTarget);
                                        if (select == null) {
                                            if (info.filterTarget == null) {
                                                return true;
                                            }
                                            range = [1, 1];
                                        } else if (typeof select === "number") {
                                            range = [select, select];
                                        } else if (get.itemtype(select) === "select") {
                                            range = select;
                                        } else if (typeof select === "function") {
                                            range = select(card, player);
                                            if (typeof range === "number") {
                                                range = [range, range];
                                            }
                                        }
                                        game.checkMod(card, player, range, "selectTarget", player);
                                        if (!range || range[1] !== -1) {
                                            return true;
                                        }
                                        const filterTarget = event?.filterTarget || lib.filter.filterTarget;
                                        return game.hasPlayer2((current) => filterTarget(card, player, current), true);
                                    },
                                    filterTarget(card, player, target) {
                                        return lib.filter.targetEnabled.apply(this, arguments);
                                    },
                                    prompt: `是否使用一张牌（无距离限制）`,
                                    addCount: false,
                                    chooseonly: true,
                                })
                                .forResult();
                            if (result?.bool &&
                                result.cards?.length) {
                                player.logSkill("xinxchengshu", [], null, null, [get.rand(3, 4)]);
                                /* const card = result.links[0];
                                cards.remove(card);
                                player.$gain2(card, false);
                                await game.delayx();
                                await player.chooseUseTarget(true, card, false, 'nodistance'); */
                                let hasSwapped = false;
                                for (let i = 0; i < result.cards.length; i++) {
                                    const chosenCard = result.cards[i];
                                    // 如果选择的牌是假牌，则替换成真牌
                                    if (chosenCard.hasGaintag && chosenCard.hasGaintag("xinxchengshu")) {
                                        const realCard = cards.find(c => c.cardid === chosenCard._cardid);
                                        if (realCard) {
                                            cards.remove(realCard);
                                            chosenCard.delete();
                                            hasSwapped = true;
                                            // 将 result 里的假牌替换成对应的真牌
                                            result.cards[i] = realCard;
                                            if (result.card === chosenCard) {
                                                result.card = realCard;
                                            } else if (result.card && result.card.cards) {
                                                const idx = result.card.cards.indexOf(chosenCard);
                                                if (idx !== -1) result.card.cards[idx] = realCard;
                                            }
                                        }
                                    }
                                }
                                // 清理剩余假牌，防止在useResult过程中被用于响应其他事件
                                const fakeCards = player.getCards("hs", card => card.hasGaintag("xinxchengshu"));
                                if (fakeCards.length) {
                                    game.deleteFakeCards(fakeCards);
                                }
                                if (hasSwapped) { ui.updatehl(); }
                                await player.useResult(result);

                                const xs = player.getExpansions("xinxyuanyan");
                                let bool1 =
                                    xs.every(c => {
                                        return get.color(c) == get.color(xs[0]);
                                    });
                                if (bool1) {
                                    await player.draw();
                                }
                            }
                            const fakeCards = player.getCards("hs", card => card.hasGaintag("xinxchengshu"));
                            if (fakeCards.length) {
                                game.deleteFakeCards(fakeCards);
                            }
                        }
                    }
                }
            },
            //group: ["xinxchengshu_catch"],
            subSkill: {
                catch: {
                    mod: {
                        cardSavable(card, player) {
                            for (let i of card.cards) {
                                if (i.hasGaintag("xinxchengshu")) {
                                    return false;
                                }
                            }
                        },
                        cardRespondable(card) {
                            for (let i of card.cards) {
                                if (i.hasGaintag("xinxchengshu")) {
                                    return false;
                                }
                            }
                        },
                    },
                    trigger: {
                        player: ["useCardBefore", "respondBefore", 'gainBefore', 'loseBefore'],
                    },
                    forced: true,
                    popup: false,
                    charlotte: true,
                    filter(event, player) {
                        return event.cards && event.cards.some(c => c.hasGaintag("xinxchengshu"));
                    },
                    async content(event, trigger, player) {
                        const cards = player.getExpansions("xinxyuanyan");
                        let hasSwapped = false;
                        for (let i = 0; i < trigger.cards.length; i++) {
                            const fakeCard = trigger.cards[i];
                            if (fakeCard.hasGaintag("xinxchengshu")) {
                                const realCard = cards.find(c => c.cardid === fakeCard._cardid);
                                if (realCard) {
                                    cards.remove(realCard);
                                    trigger.cards[i] = realCard;
                                    if (trigger.card === fakeCard) {
                                        trigger.card = realCard;
                                    } else if (trigger.card && trigger.card.cards) {
                                        const idx = trigger.card.cards.indexOf(fakeCard);
                                        if (idx !== -1) trigger.card.cards[idx] = realCard;
                                    }
                                    fakeCard.delete();
                                    hasSwapped = true;
                                }
                            }
                        }
                        if (hasSwapped) {
                            ui.updatehl();
                        }
                    }
                }
            }
        },
        xinxlongxiang: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxlongxiang" + index + ".mp3" : 2),
            trigger: {
                player: ["loseAfter"],
                global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
            },
            filter(event, player) {
                if (player.countCards("h")) { return false; }
                const evt = event.getl(player);
                return evt && evt.hs && evt.hs.length;
            },
            popup: false,
            locked: true,
            getUsed: (player) => player.getHistory("useCard", (evt) => ["basic"].includes(get.type(evt.card, null, false))).map((evt) => get.name(evt.card)).toUniqued(),
            async cost(event, trigger, player) {
                const list = get.inpileVCardList(info => {
                    return ["basic", "trick", "delay"].includes(info[0]) && !player.getStorage("xinxlongxiang_used").includes(info[2]);
                });
                await player.draw();
                player.logSkill("xinxlongxiang", [], null, null, [get.rand(1, 2)]);
                if (list.length === 0) {
                    game.log(player, "没有可选的卡牌");
                    const list1 = get.inpileVCardList(info => {
                        if (info[0] != "basic") return false;
                        const name = info[2];
                        if (get.info("xinxlongxiang").getUsed(player).includes(name)) {
                            return false;
                        }
                        return player.hasUseTarget({ name: info[2], nature: info[3], isCard: true });
                    });
                    if (list1.length) {
                        const next = player.chooseButton(["是否视为使用一张基本牌？", [list1, "vcard"]]).forResult();
                        next.set("ai", button => {
                            const card = {
                                name: button.link[2],
                                nature: button.link[3],
                                isCard: true,
                            };
                            return player.getUseValue(card);
                        });
                        const { links } = await next.forResult();
                        if (!links?.length) return;
                        const card = { name: links[0][2], nature: links[0][3], isCard: true };
                        await player.logSkill("xinxlongxiang", [], null, null, [get.rand(3, 4)]);
                        await player.chooseUseTarget(card, true);
                    }
                    return;
                }
                const dialog = [`###${get.prompt("xinxlongxiang")}###<div class="text center">从牌堆或弃牌堆中获得一张牌</div>`, [list, "vcard"]];
                const { bool, links } = await player.chooseButton(dialog)
                    .set("ai", button => {
                        const trigger = _status.event.getTrigger();
                        const player = get.player(),
                            name = button.link[2];
                        if (!get.cardPile2(card => card.name == name)) return 0;
                        const value = get.value({ name: name });
                        if (get.type(name) === 'basic') {
                            return value * 100;
                        }
                        return value;
                    }).set("filterButton", button => {
                        const name = button.link[2];
                        return !player.getStorage("xinxlongxiang_used").includes(name);
                        return event.filterCard(new lib.element.VCard({ name: button.link[2], nature: button.link[3] }), player, event);
                    }).forResult();
                event.result = {
                    bool: bool,
                    cost_data: links,
                };
            },
            async content(event, trigger, player) {
                const {
                    cost_data: links,
                    name: skillName,
                } = event;
                const name = links[0][2],
                    type = links[0][0],
                    nature = links[0][3];

                const cardx = { name: name, nature: nature };
                player.popup(cardx);
                player.markAuto('xinxlongxiang_used', [name]);
                player.addSkill('xinxlongxiang_used');
                game.log(player, "声明了", `#y${get.translation(cardx)}`);
                const card = get.cardPile(card => get.name(card, false) == name && get.nature(card, false) == nature);
                if (card) {
                    const next = player.gain([card], "gain2");
                    await next;
                } else { player.chat("无牌可得？"); }

                const basicCards = get.inpileVCardList(info => info[0] === 'basic');
                //const basicCards = get.inpileVCardList(info => ["basic", "trick", "delay"].includes(info[0]));
                const remainingBasics = basicCards.filter(info => !player.getStorage("xinxlongxiang_used").includes(info[2]));
                if (remainingBasics.length === 0) {
                    const list = get.inpileVCardList(info => {
                        if (info[0] != "basic") return false;
                        const name = info[2];
                        if (get.info("xinxlongxiang").getUsed(player).includes(name)) {
                            return false;
                        }
                        return player.hasUseTarget({ name: info[2], nature: info[3], isCard: true });
                    });
                    if (list.length) {
                        const next = player.chooseButton(["是否视为使用一张基本牌？", [list, "vcard"]]);
                        next.set("ai", button => {
                            const card = {
                                name: button.link[2],
                                nature: button.link[3],
                                isCard: true,
                            };
                            return player.getUseValue(card);
                        });
                        const { links } = await next.forResult();
                        if (!links?.length) return;
                        const card = { name: links[0][2], nature: links[0][3], isCard: true };
                        await player.logSkill("xinxlongxiang", [], null, null, [get.rand(3, 4)]);
                        await player.chooseUseTarget(card, true, false);
                    }
                }
                /* const allCards = get.inpileVCardList(info => ["basic", "trick", "delay"].includes(info[0]));
                const usedCards = player.getStorage("xinxlongxiang_used");
                const remainingCards = allCards.filter(info => !usedCards.includes(info[2]));
                if (remainingCards.length === 0) {
                    player.draw(2);
                } */
            },
            ai: {
                threaten: 0.8,
                effect: {
                    player_use(card, player, target) {
                        if (player.countCards("h") === 1) return [1, 0.8];
                    },
                    target(card, player, target) {
                        if (get.tag(card, "loseCard") && target.countCards("h") === 1) return 0.5;
                    },
                },
                noh: true,
                nokeep: true,
                skillTagFilter(player, tag) {
                    if (tag == "noh") {
                        if (player.countCards("h") != 1) return false;
                    }
                },
            },
            subSkill: {
                used: {
                    charlotte: true,
                    onremove: true,
                    mark: true,
                    intro: {
                        //content: "已移除牌名：$",
                        mark(dialog, storage, player) {
                            dialog.css({ width: "50%" });
                            if (get.is.phoneLayout()) {
                                dialog.classList.add("fullheight");
                            }
                            dialog.addText('<div class="text center" style="font-size:18px; font-weight:bold; padding:5px; margin-top:15px; border-bottom:1px solid rgba(128,128,128,0.3)">🎴已移除牌名</div>');
                            const cards = player.getStorage("xinxlongxiang_used");
                            if (cards.length > 0) {
                                const uniqueNames = [...new Set(cards)];
                                dialog.addSmall([uniqueNames, 'vcard']);
                            } else {
                                dialog.addText('<div class="text center" style="opacity:0.6">暂无牌名</div>');
                            }
                        },
                    },
                },
            }
        },
        xinxcangnuo: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxcangnuo" + index + ".mp3" : 2),
            trigger: {
                target: "useCardToTargeted",
            },
            filter(event, player) {
                if (player == _status.currentPhase) return false;
                return get.tag(event.card, 'damage') >= 1;
            },
            popup: false,
            direct: true,
            async content(event, trigger, player) {
                let num = player.getHistory("useSkill", evt => evt.skill == "xinxcangnuo").length + 1;
                game.broadcastAll(num => {
                    lib.skill.xinxcangnuo_backup.selectCard = [1, num];
                }, num);
                const next = player.chooseToUse();
                next.set("openskilldialog", `###沧诺###将至多${get.cnNumber(num)}张手牌当作不计入次数的【杀】使用，此牌结算后你弃置目标角色对应实体牌数张手牌`);
                next.set("norestore", true);
                next.set("_backupevent", "xinxcangnuo_backup");
                next.set("custom", {
                    add: {},
                    replace: { window() { } },
                });
                next.backup("xinxcangnuo_backup");
                next.set("targetRequired", true);
                next.set("complexSelect", true);
                next.set("filterTarget", (...args) => lib.filter.targetEnabled.apply(this, args));
                // next.set("logSkill", event.name);
                player.logSkill("xinxcangnuo", null, null, null, [get.rand(3, 4)]);
                next.set("addCount", false);
                await next;
                if (next.result && next.result.bool) {
                    const cards = next.result.cards;
                    const targets = next.result.targets;
                    if (cards && cards.length > 0 && targets && targets.length > 0) {
                        for (const target of targets) {
                            if (target.countCards('he')) {
                                game.playAudio("../extension/永夜之境/audio/", 'xinxcangnuo' + [get.rand(1, 2)] + '.mp3');
                                // target.chooseToDiscard(true, 'h', cards.length).set('prompt', `弃置${get.cnNumber(cards.length)}张手牌`).set('ai', card => get.unuseful(card));
                                player.discardPlayerCard(target, true, 'he', cards.length);
                            }
                        }
                    }
                }
            },
            subSkill: {
                backup: {
                    filterCard: (card, player) => get.itemtype(card) == "card",
                    viewAs: {
                        name: "sha",
                    },
                    position: "h",
                    ai1(card) {
                        return 8 - get.value(card);
                    },
                    log: false,
                }
            }
        },

        xinxlujing: {
            audio: "ext:永夜之境/audio:4",
            logAudio: () => ["ext:永夜之境/audio/xinxlujing1.mp3", "ext:永夜之境/audio/xinxlujing2.mp3"],
            trigger: {
                player: "useCardToPlayered",
            },
            filter(event, player) {
                return player != event.target && event.target.isIn();

                // && event.target.hp <= player.hp
            },
            //forced: true,
            locked: true,
            usable: 1,
            logTarget: "target",
            async cost(event, trigger, player) {
                event.result = await player
                    .chooseTarget(get.prompt2("xinxlujing"), (card, player, target) => {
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
                if (!player.storage.xinxlujing) {
                    player.storage.xinxlujing = [];
                }
                await target.addMark('xinxlujing_gain', 1, false);
                await player.addTempSkill('xinxlujing_gain', { player: "phaseBegin" });


                // 将目标玩家添加到 player.storage.xinxlujing 数组中
                player.storage.xinxlujing.push(target);

                if (!_status.characterlist) lib.skill.pingjian.initList();
                const extensionCharacters = Object.keys(lib.characterPack['xinx1'] || {});
                const filteredNames = extensionCharacters.filter(name => {
                    const info = get.character(name);
                    return ['double', 'female'].includes(info.sex) && info.skills?.some(skill => !player.hasSkill(skill, false, false));
                }).randomGets(1);

                if (filteredNames?.length) {
                    for (const name of filteredNames) {
                        target.flashAvatar(event.name, name);

                        // if (target.node.avatar) {
                        //     target.node.avatar.setBackgroundImage(`extension/永夜之境/image/${name}.png`);
                        // }
                        // if (target.node.avatar2) {
                        //     target.node.avatar2.setBackgroundImage(`extension/永夜之境/image/${name}.png`);    //永久替换武将图片
                        // }
                    }
                }


                player.when({ player: "phaseBegin" })
                    .step(async (event, trigger, player) => {
                        const targets = player.storage.xinxlujing;
                        if (targets && Array.isArray(targets)) {
                            for (const target of targets) {
                                if (target && !target.isDead() && target.isIn() && target.hasMark('xinxlujing_gain')) {
                                    await target.removeMark('xinxlujing_gain');
                                }
                            }
                        }
                        delete player.storage.xinxlujing;
                    });

            },
            subSkill: {
                gain: {
                    marktext: "掳",
                    intro: {
                        name: "掳京",
                        content: "已被太师掳获",
                        markcount: () => 0,
                    },
                    audio: "ext:永夜之境/audio:2",
                    trigger: {
                        global: ["recoverBefore", "gainAfter", "loseAsyncAfter"],
                    },
                    direct: true,
                    superCharlotte: true,
                    filter(event, player) {
                        if (!event.player) return false;
                        return player != event.player && event.player.hasMark('xinxlujing_gain');
                    },
                    async content(event, trigger, player) {
                        if (trigger.name == "gain" || trigger.name == "loseAsync") {
                            const lostCards = trigger.getg(trigger.player);
                            if (lostCards.length > 0) {
                                const num = Math.floor(lostCards.length / 2);
                                if (num > 0) {
                                    // if (num === 1) {
                                    //     await player.gain([lostCards[0]], 'gain2', trigger.player);
                                    // } else {
                                    const result = await player.chooseButton(['掳京：选择获得' + get.cnNumber(num) + '张牌', lostCards], num).forResult();
                                    await player.line(trigger.player);
                                    if (result.bool) await player.gain(result.links, 'gain2', trigger.player);
                                }
                            }
                        }
                        else {
                            trigger.cancel();
                            await player.logSkill("xinxlujing_gain", trigger.player);
                            await player.gainMaxHp(trigger.num);
                        }
                    }
                },
            }
        },
        xinxzisui: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxzisui" + index + ".mp3" : 2),
            trigger: {
                player: "phaseJieshuBegin",
            },
            filter(event, player) {
                return player.getStorage("xinxzisui").length < 3;
            },
            popup: false,
            forced: true,
            async content(event, trigger, player) {
                const num = Math.max(1, game.countPlayer(current => current.countCards('ej')));
                const storage = player.getStorage("xinxzisui") || [];
                let btnList = [];
                if (!storage.includes("摸牌")) btnList.push(["摸牌", `令其摸${get.cnNumber(num)}张牌`]);
                if (!storage.includes("回复")) btnList.push(["回复", `令其回复${get.cnNumber(num)}点体力`]);
                if (!storage.includes("决斗")) btnList.push(["决斗", `令其将${get.cnNumber(num)}张牌当决斗对你使用，否则你与其各失去1点体力。`])
                const result = await player.chooseButtonTarget({
                    createDialog: [
                        `###恣睢###<div class="text center">选择一名其他角色并选择一项执行（执行后将移除该选项）：<br>X当前为${num}</div>`,
                        [
                            btnList,
                            "textbutton",
                        ],
                    ],
                    filterButton(button) {
                        return true;
                    },
                    filterTarget(card, player, target) {
                        return target !== player;
                    },
                    forced: true,
                    ai1(button) {
                        return 1;
                    },
                    ai2(target) {
                        const player = get.player();
                        const att = get.attitude(player, target);
                        if (ui.selected.buttons && ui.selected.buttons.length > 0) {
                            const link = ui.selected.buttons[0].link;
                            if (link === "摸牌") {
                                return att > 0 ? att : 0;
                            }
                            if (link === "回复") {
                                return (att > 0 && target.isDamaged()) ? att + (target.maxHp - target.hp) * 2 : 0;
                            }
                            if (link === "决斗") {
                                if (att >= 0) return 0;
                                return -att + Math.max(0, 5 - target.countCards("h"));
                            }
                        }
                        return Math.abs(att);
                    },
                }).forResult();
                if (result.bool && result.links?.length && result.targets?.length) {
                    const choice = result.links[0];
                    const target = result.targets[0];
                    player.popup(choice);
                    game.log(player, "对", target, "选择了", "#y" + choice);
                    player.markAuto("xinxzisui", [choice]);
                    switch (choice) {
                        case "摸牌":
                            player.logSkill("xinxzisui", [target], null, null, [get.rand(1, 2)]);
                            await target.draw(num);
                            break;
                        case "回复":
                            player.logSkill("xinxzisui", [target], null, null, [get.rand(1, 2)]);
                            await target.recover(num);
                            break;
                        case "决斗":
                            const count = target.countCards("h");
                            player.logSkill("xinxzisui", [target], null, null, [get.rand(3, 4)]);
                            if (count >= num) {
                                game.broadcastAll(n => {
                                    lib.skill.xinxzisui_backup.selectCard = n;
                                }, num);

                                const next = target.chooseToUse();
                                next.set("openskilldialog", `恣睢：将${get.cnNumber(num)}张手牌当作【决斗】对${get.translation(player)}使用`);
                                next.set("norestore", true);
                                next.set("_backupevent", "xinxzisui_backup");
                                next.set("custom", {
                                    add: {},
                                    replace: { window() { } },
                                });
                                next.backup("xinxzisui_backup");
                                next.set("targetRequired", true);
                                next.set("complexSelect", true);
                                next.set("filterTarget", function (card, p, t) {
                                    if (t != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) return false;
                                    return lib.filter.targetEnabled.apply(this, arguments);
                                });
                                next.set("sourcex", player);
                                next.set("addCount", false);
                                next.set("forced", true);
                                await next;
                            }
                            else {
                                await player.loseHp();
                                await target.loseHp();
                            }
                            break;
                    }
                    if (player.getStorage("xinxzisui").length >= 3) {
                        await player.loseMaxHp(4);
                    }
                }

            },
            mark: true,
            intro: {
                markcount: storage => 3 - (storage || []).length,
                content: storage => ((storage || []).length ? `已移去了${storage}` : "暂未移去任何项"),
            },
            subSkill: {
                backup: {
                    filterCard: (card, player) => get.itemtype(card) == "card",
                    viewAs: {
                        name: "juedou",
                    },
                    position: "h",
                    ai1(card) {
                        return 8 - get.value(card);
                    },
                    log: false,
                    sub: true,
                },
            }
        },

        xinxqiyi: {
            audio: "ext:永夜之境/audio:3",
            logAudio: () => ["ext:永夜之境/audio/xinxqiyi1.mp3", "ext:永夜之境/audio/xinxqiyi2.mp3", "ext:永夜之境/audio/xinxqiyi3.mp3"],
            trigger: { player: "phaseBegin" },
            filter(event, player) {
                return game.hasPlayer(target => target != player);
            },
            async cost(event, trigger, player) {
                event.result = await player
                    .chooseTarget(get.prompt2(event.skill), (card, player, target) => {
                        return target != player;
                    })
                    .set("ai", target => {
                        const player = get.player(),
                            hs = game.countPlayer();
                        if (get.attitude(player, target) > 0 || target.isMaxHandcard()) return hs * 2;
                        return hs;
                    })
                    .forResult();
            },
            async content(event, trigger, player) {
                const target = event.targets[0];
                player.storage.xinxqiyi_target = target;
                target.storage.xinxqiyi_target = player;
                player.markAuto("xinxqiyi_use", [target]);
                target.markAuto("xinxqiyi_use", [player]);
                player.addAdditionalSkill(`xinxqiyi_use_${target.playerid}`, "xinxqiyi_use");
                target.addAdditionalSkill(`xinxqiyi_use_${player.playerid}`, "xinxqiyi_use");
                player.addTempSkill("xinxqiyi_clear", { player: "phaseBegin" });
                player.when("phaseEnd")
                    .step(async (event, trigger, player) => {
                        let num = 0;
                        target.getHistory("lose", evt => {
                            if (evt.cards2) { num += evt.cards2.length; }
                        });
                        await player.draw(num);
                        if (num > 0 && target.isIn()) {
                            const result =
                                await player.chooseBool("契翊：是否令" + get.translation(target) + "摸" + get.cnNumber(num) + "张牌？", lib.filter.notMe).set("choice")
                                    .set("ai", () => {
                                        let player = get.player();
                                        return get.attitude(player, target) >= 0;
                                    }).forResult();
                            if (result?.bool) {
                                game.playAudio("../extension/永夜之境/audio/", 'xinxqiyi' + [get.rand(1, 3)] + '.mp3');
                                player.line(target, 'green');
                                await target.draw(num);
                            }
                        }
                    });

            },
            subSkill: {
                tag: {},
                clear: {
                    charlotte: true,
                    onremove(player, skill) {
                        const target = player.storage.xinxqiyi_target;
                        if (target) {
                            target.removeAdditionalSkill(`xinxqiyi_use_${player.playerid}`);
                            target.unmarkAuto("xinxqiyi_use", [player]);
                            delete target.storage.xinxqiyi_target;
                        }
                        player.removeAdditionalSkill(`xinxqiyi_use_${target ? target.playerid : ""}`);
                        player.unmarkAuto("xinxqiyi_use", [target]);
                        delete player.storage.xinxqiyi_target;
                    }
                },
                use: {
                    mod: {
                        aiOrder(player, card, num) {
                            if (card.hasGaintag && card.hasGaintag('xinxqiyi_tag')) {
                                let boost = 10;
                                return num + boost;
                            }
                        }
                    },
                    charlotte: true,
                    mark: true,
                    intro: {
                        //content: "可以如手牌般使用或打出<span class=thundertext>$</span>的手牌",
                        content: `与<font color=#FFD700>$</font>琴剑同鸣`,
                    },
                    init(player, skill) {
                        // 技能刚获得时，克隆对方现在的全部手牌
                        const target = player.storage.xinxqiyi_target;
                        if (!target) return;
                        const toRemove = player.getCards("s", card => card.hasGaintag("xinxqiyi_tag"));
                        game.deleteFakeCards(toRemove);

                        const fakeCards = target.isAlive() && target.countCards("h") ? game.createFakeCards(target.getCards("h")) : [];
                        if (fakeCards.length) {
                            player.directgains(fakeCards, null, "xinxqiyi_tag");
                        }
                    },
                    onremove(player, skill) {
                        // 技能失去时，销毁身上所有的假牌
                        const toRemove = player.getCards("s", card => card.hasGaintag("xinxqiyi_tag"));
                        if (toRemove.length) {
                            game.deleteFakeCards(toRemove);
                        }
                    },
                    trigger: {
                        player: ["useCardBefore", "respondBefore"],
                        global: ["loseEnd", "loseAsyncEnd", "gainEnd", "addToExpansionEnd", "equipEnd", "addJudgeEnd", "cardsDiscardEnd"],
                    },
                    forced: true,
                    popup: false,
                    silent: true,
                    filter(event, player) {
                        const target = player.storage.xinxqiyi_target;
                        if (!target) return false;
                        // 自己要打出/使用牌了
                        if (["useCard", "respond"].includes(event.name)) {
                            if (event.player !== player) return false;
                            const fakeCards = player.getCards("s", card => card.hasGaintag("xinxqiyi_tag"));
                            // 判断打出的牌里有没有假牌
                            return event.cards && event.cards.some(card => fakeCards.includes(card));
                        }
                        // 检测对方（宿主）的手牌是否发生了增减
                        // 用 getl 和 getg 侦测目标是否物理掉牌，不去管 event.player 是谁
                        const toAdd = event.getg?.(target);
                        const toRemove = event.getl?.(target)?.hs;
                        return (toAdd && toAdd.length > 0) || (toRemove && toRemove.length > 0);
                    },
                    async content(event, trigger, player) {
                        const target = player.storage.xinxqiyi_target;
                        if (!target) return;
                        if (["useCard", "respond"].includes(trigger.name)) {
                            // 如果自己打出了假牌，在结算前一瞬间，把假牌“掉包”成对方手中真实的牌
                            const realCards = target.getCards("h");
                            for (let i = 0; i < trigger.cards.length; i++) {
                                const fakeCard = trigger.cards[i];
                                if (fakeCard.hasGaintag("xinxqiyi_tag")) {
                                    // 假牌的 _cardid 记录了原牌的 cardid
                                    const realCard = realCards.find(c => c.cardid == fakeCard._cardid);
                                    if (realCard) {
                                        trigger.cards[i] = realCard;
                                        if (trigger.card && Array.isArray(trigger.card.cards)) {
                                            const idx = trigger.card.cards.indexOf(fakeCard);
                                            if (idx !== -1) trigger.card.cards[idx] = realCard;
                                        }
                                    }
                                }
                            }
                        } else {
                            // 如果对方的手牌物理上变多了或变少了，立刻同步更新自己身上的假牌
                            const toAdd = trigger.getg?.(target) || [];
                            const toRemove = trigger.getl?.(target)?.hs || [];
                            // 对方失去了牌，赶紧把身上对应的假牌销毁掉
                            if (toRemove.length > 0) {
                                const fakesToRemove = player.getCards("s", card =>
                                    card.hasGaintag("xinxqiyi_tag") && toRemove.some(cardx => cardx.cardid == card._cardid)
                                );
                                if (fakesToRemove.length > 0) {
                                    game.deleteFakeCards(fakesToRemove);
                                }
                            }
                            // 对方摸了新牌，给自己印一批对应的假牌
                            if (toAdd.length > 0) {
                                const newFakes = game.createFakeCards(toAdd);
                                player.directgains(newFakes, null, "xinxqiyi_tag");
                            }
                        }
                    }
                }
            }
        },

        xinxfanjian: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxfanjian" + index + ".mp3" : 2),
            trigger: {
                player: "phaseUseBegin",
            },
            forced: true,
            popup: false,
            filter(event, player) {
                return player.countCards('h');
            },
            async content(event, trigger, player) {
                game.addGlobalSkill('xinxfanjian_biao');
                const result = await player.chooseCard('反间：选择一张牌，并标记一张牌堆中与之相同花色的牌', 'h', true)
                    .set('filterCard', (card, player) => {
                        return !player.getStorage('xinxfanjian').includes(card);
                    })
                    .set("ai", card => {
                        if (get.type(card) === 'equip') return 5;
                        if (get.type(card) === 'trick') return 4;
                        if (get.name(card) === 'jiu') return 3;
                        return 1;
                    })
                    /* .set("filterButton", button => {
                        return !player.getStorage('xinxfanjian').includes(button.link);
                    })
                    .set("ai", button => {
                        let card = button.link;
                        if (get.type(card) === 'equip') return 5;
                        if (get.type(card) === 'trick') return 4;
                        if (get.name(card) === 'jiu') return 3;
                        return 1;
                    }) */
                    .forResult();
                if (result?.bool) {
                    player.logSkill("xinxfanjian", [], null, null, [get.rand(1, 2)]);
                    const selectedCard = result.cards[0];
                    const suit = get.suit(selectedCard);
                    const card = get.cardPile2(card => get.suit(card) === suit);
                    if (card) {
                        const next = player.markAuto('xinxfanjian', card);
                    } else { player.chat("没牌了"); }
                    await game.delayx();
                };
            },
            intro: {
                mark(dialog, content, player) {
                    if (player == game.me || player.isUnderControl()) dialog.addAuto(content);
                },
            },
            group: 'xinxfanjian_use',
            subSkill:
            {
                use: {
                    audio: "ext:永夜之境/audio:2",
                    charlotte: true,
                    trigger: {
                        // global: "useCardAfter",
                        //  global: "useCardToTargeted",
                        global: "useCard",
                    },
                    forced: true,
                    direct: true,
                    filter(event, player) {
                        return event.cards && event.cards.some(card => player.getStorage("xinxfanjian").includes(card));
                        //    var history = event.player.getHistory('useCard').concat(event.player.getHistory('respond'));
                        //    return !history.some(evt => evt.respondTo && evt.respondTo[1] == event.card);
                    },
                    async content(event, trigger, player) {
                        game.addGlobalSkill('xinxfanjian_biao');
                        const result = await player
                            .chooseTarget("反间：选择一名其他角色，对其造成1点火焰伤害", lib.filter.notMe, true)
                            .set("ai", target => get.damageEffect(target, get.player(), get.player()))
                            .forResult();
                        if (result.bool) {
                            const target = result.targets[0];
                            player.logSkill('xinxfanjian_use', target);
                            await target.damage('fire');
                            target.when({ global: 'useCardAfter' })
                                .filter(evt => evt.card == trigger.card)
                                .step(async (event, trigger, player) => {
                                    /* if (
                                        !target.hasHistory('useCard', evt => evt.respondTo && evt.respondTo[1] === trigger.card) &&
                                        !target.hasHistory('respond', evt => evt.respondTo && evt.respondTo[1] === trigger.card)
                                    ) {
                                        target.addTempSkill("xinxfanjian_blocker", { player: 'phaseBegin' });
                                    } */
                                    if (
                                        !target.hasHistory("useCard", evt => {
                                            return evt.respondTo && evt.respondTo[1] == trigger.card;
                                        }) &&
                                        !target.hasHistory('respond', evt => evt.respondTo && evt.respondTo[1] === trigger.card)
                                    ) {
                                        target.addTempSkill("xinxfanjian_blocker", { player: 'phaseBegin' });
                                    }
                                });
                        }
                    }
                },
                blocker: {
                    charlotte: true,
                    silent: true,
                    mod: {
                        cardEnabled2(card, player) {
                            // if (card.hasGaintag("xinxqiyi")) return false;
                            if (!player.getCards("h").includes(card)) return false;
                        },
                    },
                    mark: true,
                    marktext: "封",
                    intro: {
                        content: "不能使用或打出非手牌区的牌",
                    },
                },
                biao: {
                    trigger: {
                        player: "gainAfter",
                        global: "loseAsyncAfter",
                    },
                    filter(event, player) {
                        return event.getg?.(player)?.some(card => game.hasPlayer2(target => target.getStorage('xinxfanjian').includes(card)));
                    },
                    forced: true,
                    popup: false,
                    content() {
                        player.addGaintag(trigger.getg(player).filter(card => game.hasPlayer2(target => target.getStorage('xinxfanjian').includes(card))), 'xinxfanjian_tag');
                    },
                }
            }
        },
        xinxjinjie: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxjinjie" + index + ".mp3" : 2),
            trigger: {
                global: "gainAfter",
            },
            forced: true,
            popup: false,
            filter(event, player) {
                // var evt = event;
                // if (evt[event.name == "gain" ? "bySelf" : "notBySelf"] != true) return false;
                // var evtx = event.getl(player);
                // return evtx && evtx.cards2 && evtx.cards2.length > 0 && player.getStorage("xinxjinjie_mark").length > 0;
                return event.getParent().name != "draw"  && event.player != player && player.countCards('he');
            },
            async content(event, trigger, player) {
                const target = trigger.player;
                //本轮所有角色已使用过的基本牌、锦囊牌名
                const usedNames = [];
                for (let i = _status.globalHistory.length - 1; i >= 0; i--) {
                    for (const evt of _status.globalHistory[i].useCard) {
                        if (evt.card && !usedNames.includes(evt.card.name)) usedNames.push(evt.card.name);
                    }
                    if (_status.globalHistory[i].isRound) break;
                }
                //本轮所有角色均未使用过的基本牌或锦囊牌名
                const list = lib.inpile.filter((name) => {
                    const type = get.type(name);
                    return (type === "basic" || type === "trick") && !usedNames.includes(name);
                });
                const list1 = list.filter(function (i) { return player.canUse({ name: i, isCard: true, }, target) });
                if (list1.length) {
                    player.logSkill("xinxjinjie", [target], null, null, [get.rand(3, 4)]);
                    const result = await player.chooseButton([get.prompt("xinxjinjie", target), '<div class="text center">将一张牌当以下牌对' + get.translation(target) + "使用</div>", [list1, "vcard"]])
                        .set("ai", function (button) {
                           let card = {
                                name: button.link[2],
                                nature: button.link[3],
                                storage: { xinxjinjie: true },
                            },
                                player = _status.event.player,
                                target = _status.event.getTrigger().player;
                            return get.effect(target, card, player, player);
                        }).forResult();
                    if (result.bool) {
                        var card = {
                            name: result.links[0][2],
                            nature: result.links[0][3],
                            storage: { xinxjinjie: true },
                        };
                        event.card = card;
                    }
                    if (!result.bool) {
                        event._result = { bool: false };
                        return;
                    }
                    const result2 = await player
                        .chooseCard("hes", "劲节：将一张牌当" + get.translation(card) + "对" + get.translation(trigger.player) + "使用", function (card, player) {
                            return player.canUse(get.autoViewAs(_status.event.getParent().card, [card]), _status.event.target, false);
                        })
                        .set("target", trigger.player)
                        .set("ai", function (card) {
                            if (get.effect(_status.event.target, get.autoViewAs(_status.event.getParent().card, [card]), player) <= 0) return false;
                            return 6 - get.value(card);
                        }).forResult();
                    if (result2.bool) {
                        player.logSkill("xinxjinjie", [target], null, null, [get.rand(1, 2)]);
                        await player.useCard(get.autoViewAs(event.card, result2.cards), result2.cards, false, trigger.player);
                    }
                }
            },
            group: ["xinxjinjie_mark"],
            subSkill: {
                mark: {
                    trigger: {
                        global: "useCard",
                    },
                    filter(event, player) {
                        return !player.getStorage("xinxjinjie_mark").includes(event.card.name) && ['basic', 'trick'].includes(get.type(event.card));
                    },
                    frequent: true,
                    popup: false,
                    charlotte: true,
                    content() {
                        player.markAuto("xinxjinjie_mark", [trigger.card.name]);
                        player.when({ global: "roundStart" }).step(async () => {
                            delete player.storage.xinxjinjie_mark;
                        });
                    },
                    marktext: "节",
                    intro: {
                        markcount(storage, player) {
                            return (storage || []).length;
                        },
                        mark(dialog, storage, player) {
                            dialog.css({ width: "50%" });
                            if (get.is.phoneLayout()) {
                                dialog.classList.add("fullheight");
                            }
                            dialog.addText('<div class="text center" style="font-size:18px; font-weight:bold; padding:5px; margin-top:15px; border-bottom:1px solid rgba(128,128,128,0.3)">🎴本轮已用牌名</div>');
                            const allCards = lib.inpile.filter(name => {
                                const type = get.type(name);
                                return type === "basic" || type === "trick";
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
                backup: {

                }
            },
        },
        xinxyunjue: {
            derivation: ["xinxyunjue_re"],
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxyunjue" + index + ".mp3" : 2),
            // filter: function (event, player) {
            //     if (player.getStorage("xinxyunjue_debuff")) return true;
            //     return event.getParent(4).name == "xinxyunjue_debuff";
            // },
            trigger: {
                target: "useCardToTargeted",
            },
            forced: true,
            filter(event, player) {
                //return event.player != player;
                return event.player != player && game.hasPlayer(function (current) {
                    return current != event.player && current.countCards("he");
                });
            },
            popup: false,
            async content(event, trigger, player) {
                const result = await player
                    .chooseTarget(get.prompt2("xinxyunjue"), "选择一名角色的一张牌令" + get.translation(trigger.player) + "获得", function (card, player, target) {
                        if (player.storage.xinxyunjue_count < 3) {
                            return target != trigger.player && target.countCards('he')
                        }
                        return target.countCards('he');
                    })
                    .set("ai", target => {
                        const att = get.attitude(player, target);
                        if (att <= 0) return 10;
                        return 5;
                    })
                    .forResult();
                if (result.bool) {
                    const target = result.targets[0];
                    player.logSkill("xinxyunjue", [target], null, null, [get.rand(1, 2)]);
                    player.storage.xinxyunjue_count++;
                    let { cards } = await player
                        .choosePlayerCard("韫决：选择" + get.translation(target) + "的一张牌", target, "he", true)
                        .set("ai", function (button) {
                            if (get.position(button.link) == "e") {
                                if (get.subtype(button.link) == "equip2") return 5 * get.value(button.link);
                                return get.value(button.link);
                            }
                            return 1;
                        })
                        .forResult();
                    if (["equip"].includes(get.type(cards[0])) && player.storage.xinxyunjue_count >= 3) {
                        await player.gain(cards, target, "give");
                    }
                    else await trigger.player.gain(cards, target, "give");
                    if (player.storage.xinxyunjue_count < 3) {
                        await player.draw();
                    }
                    if (player.storage.xinxyunjue_count >= 3) {
                        player.storage.xinxyunjue_debuff;
                        /* const list = get
                            .inpileVCardList(info => {
                                const name = info[2];
                                return !player.getStorage("xinxjinjie_mark").includes(name) && get.type(name) != 'equip' && get.type(name) != 'delay';
                            })
                            .filter(card => player.hasUseTarget({ name: card[2], nature: card[3] })); */
                        const usedNames = [];
                        for (let i = _status.globalHistory.length - 1; i >= 0; i--) {
                            for (const evt of _status.globalHistory[i].useCard) {
                                if (evt.card && !usedNames.includes(evt.card.name)) usedNames.push(evt.card.name);
                            }
                            if (_status.globalHistory[i].isRound) break;
                        }
                      
                        const list =  get.inpileVCardList(info => {
                            const name = info[2];
                            return (get.type(name) === "basic" || get.type(name) === "trick") && usedNames.includes(name);
                        }).filter(card => player.hasUseTarget({ name: card[2], nature: card[3] }));;

                        if (list.length) {
                            /* const links = await player.chooseButton([get.prompt('xinxyunjue'), '视为使用一张本轮未使用的牌', [list, "vcard"]], true)
                                .set("ai", button => {
                                    return get.event().player.getUseValue({
                                        name: button.link[2],
                                        nature: button.link[3],
                                    });
                                })
                                .forResult("links");
                            const evt = event.getParent(2);
                            let name = links[0][2],
                                nature = links[0][3];
                             await player.chooseUseTarget(true, false,{ name, nature, isCard: true });
                             player.logSkill("xinxyunjue", null, null, null, [get.rand(3, 4)]); */
                            const result = await player.chooseButton(["是否将一张牌当做一张本轮使用的牌使用？", [list, "vcard"]])
                                .set("ai", button => get.player().getUseValue({ name: button.link[2], nature: button.link[3] }, false))
                                .forResult();
                            if (!result?.links?.length) return;
                            player.addSkill(event.name + "_add");
                            const card = { name: result.links[0][2], nature: result.links[0][3] };
                            game.broadcastAll(card => {
                                lib.skill.xinxyunjue_backup.viewAs = card;
                            }, card);
                            const next = player.chooseToUse();
                            next.set("openskilldialog", "将一张牌当做" + get.translation(card) + "使用");
                            next.set("norestore", true);
                            next.set("addCount", false);
                            next.set("_backupevent", "xinxyunjue_backup");
                            next.set("logSkill", ["xinxyunjue", null, null, null, [get.rand(3, 4)]]);
                            next.set("custom", {
                                add: {},
                                replace: { window() { } },
                            });
                            next.backup("xinxyunjue_backup");
                            await next;
                        }
                    }
                }
            },
            init(player) {
                player.storage.xinxyunjue_count = 0;
            },
            onremove(player, skill) {
                delete player.storage[skill];
            },
            group: "xinxyunjue_debuff",
            subSkill: {
                debuff: {
                    charlotte: true,
                    onremove: true,
                    trigger: {
                        target: "useCardToTargeted",
                    },
                    filter(event, player) {
                        return event.player != player && player.storage.xinxyunjue_count < 3;
                        // return !player.getStorage("xinxyunjue_debuff");
                    },
                    silent: true,
                    async content(event, trigger, player) {
                        trigger.getParent().directHit.add(player);
                    },
                },
                backup: {
                    filterCard(card) {
                        return get.itemtype(card) == "card";
                    },
                    position: "hes",
                    filterTarget: function (card, player, target) {
                        if (!card) return false;
                        if (!target || !target.isIn()) return false;
                        var info = get.info(card);
                        var filter = info.filterTarget;
                        if (!info.singleCard || ui.selected.targets.length == 0) {
                            var mod = game.checkMod(card, player, target, "unchanged", "playerEnabled", player);
                            if (mod != "unchanged") return mod;
                            var mod = game.checkMod(card, player, target, "unchanged", "targetEnabled", target);
                            if (mod != "unchanged") return mod;
                        }
                        if (typeof filter == "boolean") return filter;
                        if (typeof filter == "function") return Boolean(filter(card, player, target));
                    },
                    selectCard: 1,
                    check: card => 6 - get.value(card),
                    log: false,
                    sub: true,
                    sourceSkill: "xinxyunjue",
                    "_priority": 0,
                    viewAs: {
                        name: "sha",
                        nature: undefined,
                    },
                },
            }
        },
        xinxyunjue_re: {
            audio: "ext:永夜之境/audio:4",
            "audioname2": {
                xinx_wangyun: "xinxyunjue",
            },
        },
        xinxpanzhi_re: {
            audio: "ext:永夜之境/audio:2",
            "audioname2": {
                xinx_jiangwei: "xinxpanzhi",
            },
        },
        xinxxishuo_re: {
            audio: "ext:永夜之境/audio:2",
            "audioname2": {
                xinxzhu_caocao: "xinxxishuo",
            },
        },
        // xinxjieshuo: {
        //     audio: "ext:永夜之境/audio:4",
        //     logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxjieshuo" + index + ".mp3" : "ext:永夜之境/audio/xinxjieshuo" + get.rand(1, 2) + ".mp3"),
        //     init(player) {
        //         player.storage.xinxjieshuoCount = 0;
        //     },
        //     onremove(player, skill) {
        //         delete player.storage[skill];
        //     },
        //     trigger: {
        //         target: "useCardToTargeted",
        //     },
        //     filter(event, player) {
        //         let num1 = 4 - player.storage.xinxjieshuoCount;
        //         return get.tag(event.card, 'damage') > 0.5 && event.player !== player && num1 > 0;
        //         //  && event.targets.length === 1
        //     },
        //     usable: 1,
        //     forced: true,
        //     async content(event, trigger, player) {
        //         const target = trigger.player;
        //         //const num1 = Math.max(1, 4 - player.storage.xinxjieshuoCount);
        //         const num1 = 4 - player.storage.xinxjieshuoCount;
        //         let cards1, num, cards2;
        //         if (target.countCards("xsej") > 0) {
        //             const cards = target.getCards("xsej").filter(card => !card._cardid);
        //             const dialog = '###截槊：选择其区域内至多' + get.cnNumber(num1) + '张牌###<div class="text center">当做一张等量名字数的牌使用</div><div class="text center">';
        //             const result = await player.chooseButton([dialog, cards], [1, num1], true)
        //                 .set('ai', button => {
        //                     return get.value(button.link, get.event().player);
        //                 }).forResult();
        //             if (result.bool) {
        //                 num = result.links.length;
        //                 cards1 = result.links;
        //             }
        //         }
        //         else {
        //             cards2 = get.cards(num1);
        //             // const dialog1 = [`###${get.prompt("twshenyi", target)}###<div class="text center">从牌堆中将一张牌作为“侠义”置于武将牌上${player != target && player.countCards("h") ? "，然后将任意张手牌交给其" : ""}</div>`, [list, "vcard"]];
        //             const dialog2 = '###截槊：选择牌堆顶至多' + get.cnNumber(num1) + '张牌###<div class="text center">当做一张等量名字数的牌使用</div><div class="text center">然后你获得剩余与之名字数不同的牌</div>';
        //             const result2 = await player.chooseButton([dialog2, cards2], [1, num1], true)
        //                 .set('ai', button => {
        //                     // return get.value(button.link, get.event().player);
        //                     return 2 - get.value(button.link);
        //                 }).forResult();
        //             if (result2.bool) {
        //                 num = result2.links.length;
        //                 cards1 = result2.links;
        //             }
        //         }
        //         const list = get.inpileVCardList(info => {
        //             const name = info[2];
        //             if (get.cardNameLength(name) !== num) return false;
        //             return ['basic', 'trick'].includes(get.type(name));
        //         }).filter(info => player.hasUseTarget(new lib.element.VCard({ name: info[2], nature: info[3] }), false));

        //         if (!list.length) {
        //             event.result = { bool: false };
        //             return;
        //         }

        //         const choice = list.length > 1 ? await player.chooseButton([
        //             '###截槊###<div class="text center">请使用一张名字数为' + num + '的牌</div>',
        //             [list, 'vcard'],
        //         ], true).set('ai', button => {
        //             const player = get.player();
        //             return player.getUseValue({ name: button.link[2], nature: button.link[3] });
        //         }).forResult() : { bool: true, links: list };

        //         if (choice?.bool && choice.links?.length) {
        //             const card = new lib.element.VCard({ name: choice.links[0][2], nature: choice.links[0][3] });
        //             const useResult = await player.chooseUseTarget(cards1, card, true, false, 'nodistance')
        //                 .set('prompt', '截槊：请选择' + get.translation(card) + '的目标')
        //                 .set('logSkill', ["xinxjieshuo", null, null, null, [get.rand(3, 4)]]).forResult();
        //             if (useResult.bool) {
        //                 if (cards2) {
        //                     const reCards = cards2.filter(card => !cards1.includes(card));
        //                     const filteredRemainingCards = reCards.filter(card => get.cardNameLength(card.name) !== num);
        //                     if (filteredRemainingCards.length > 0) {
        //                         await player.gain(filteredRemainingCards, 'gain2');
        //                     }
        //                 }
        //             }

        //         } else {
        //             event.result = { bool: false };
        //         }
        //         player.storage.xinxjieshuoCount++;
        //         player.when({ global: "roundStart" }).step(async () => {
        //             player.storage.xinxjieshuoCount = 0;
        //         });
        //     }

        // },
        xinxjieshuo: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxjieshuo" + index + ".mp3" : "ext:永夜之境/audio/xinxjieshuo" + get.rand(3, 4) + ".mp3"),
            init(player) {
                player.storage.xinxjieshuoCount = 0;
            },
            onremove(player, skill) {
                delete player.storage[skill];
            },
            trigger: {
                target: "useCardToTargeted",
            },
            filter(event, player) {
                let num1 = 4 - player.storage.xinxjieshuoCount;
                return get.tag(event.card, 'damage') > 0.5 && event.player !== player && num1 > 0;
            },
            usable: 1,
            logTarget: "player",
            check(event, player) {
                return true;
            },
            async cost(event, trigger, player) {
                game.playAudio("../extension/永夜之境/audio/", 'xinxjieshuo' + get.rand(1, 2) + '.mp3');
                const target = trigger.player;
                const num1 = 4 - player.storage.xinxjieshuoCount;
                let cards, isFromDeck = false;
                // 确定实体牌来源（区域牌 或 牌堆顶）
                if (target.countCards("xsej") > 0) {
                    cards = target.getCards("xsej").filter(card => !card._cardid);
                } else {
                    cards = get.cards(num1);
                    isFromDeck = true;
                }

                if (!cards.length) {
                    event.result = { bool: false };
                    return;
                }
                // 计算当前可选的最大字数
                const maxLen = Math.min(cards.length, num1);
                const vcards = get.inpileVCardList(info => {
                    const name = info[2];
                    const len = get.cardNameLength(name);
                    // 筛选条件：基本牌或锦囊，且名字长度在可选范围内
                    if (len < 1 || len > maxLen) return false;
                    return ['basic', 'trick'].includes(get.type(name));
                }).filter(info => player.hasUseTarget(new lib.element.VCard({ name: info[2], nature: info[3] }), false));

                if (!vcards.length) {
                    if (isFromDeck) {
                        // 如果是从牌堆拿了牌但无法转化，按规则应当处理这些牌（此处简单处理为放入弃牌堆，防止卡死）
                        game.cardsDiscard(cards);
                    }
                    event.result = { bool: false };
                    return;
                }

                // 循环选择直到合法（One Window Logic）
                let selectedPhys = [];
                let selectedVCardInfo = null;
                let validSelection = false;

                while (!validSelection) {
                    const dialogPrompt = isFromDeck
                        ? `###截槊：选择牌堆顶至多${get.cnNumber(num1)}张牌###<div class="text center">请选择实体牌（1-${maxLen}张），然后选择使用一张字数相同的转化牌，并获得剩余与之名字数不同的牌</div>`
                        : `###截槊：选择其区域内至多${get.cnNumber(num1)}张牌###<div class="text center">请选择实体牌（1-${maxLen}张），然后选择使用一张字数相同的转化牌</div>`;

                    // [提示, 实体牌数组, 分割线, 转化牌数组]
                    const result = await player.chooseButton(
                        [
                            dialogPrompt,
                            cards,
                            '<div class="text center">——— 转化目标 ———</div>',
                            [vcards, 'vcard']
                        ],
                        // 允许选择的数量范围：最少2张（1实体+1转化），最多 N+1 张
                        [2, maxLen + 1],

                    ).set('filterButton', button => {
                        if (!ui.selected.buttons.length) return true;
                        // 分离当前已选中的实体牌和转化牌
                        const selected = ui.selected.buttons;
                        const phys = selected.filter(b => !Array.isArray(b.link));
                        const virt = selected.filter(b => Array.isArray(b.link));
                        // 如果当前按钮是转化牌（link是数组）
                        if (Array.isArray(button.link)) {
                            // 只能选1张转化牌，如果已经选了别的，禁止此按钮
                            if (virt.length && virt[0] !== button) return false;
                            // 如果已经选了实体牌，只能选字数匹配的转化牌
                            if (phys.length) {
                                return get.cardNameLength(button.link[2]) === phys.length;
                            }
                            return true;
                        }
                        // 如果当前按钮是实体牌
                        else {
                            // 如果已经选了转化牌，实体牌数量不能超过转化牌字数
                            if (virt.length) {
                                const reqLen = get.cardNameLength(virt[0].link[2]);
                                if (phys.length >= reqLen && !phys.includes(button)) return false;
                            }
                            return true;
                        }
                    }).set('ai', button => {
                        const link = button.link;
                        if (Array.isArray(link)) {
                            return player.getUseValue({ name: link[2], nature: link[3] });
                        }
                        return isFromDeck ? 1 : get.value(link, get.event().player);
                    }).forResult();

                    if (!result.bool) {
                        if (isFromDeck) game.cardsDiscard(cards);
                        event.result = { bool: false };
                        return;
                    }
                    const links = result.links;
                    const phys = links.filter(l => !Array.isArray(l)); // 实体牌是对象
                    const virt = links.filter(l => Array.isArray(l));  // 转化牌是数组
                    // 必须有且仅有1张转化牌，且实体牌数量等于转化牌名字长度
                    if (virt.length === 1 && phys.length === get.cardNameLength(virt[0][2])) {
                        selectedPhys = phys;
                        selectedVCardInfo = virt[0];
                        validSelection = true;
                    } else {
                        if (isFromDeck) game.cardsDiscard(cards);
                        event.result = { bool: false };
                        return;
                    }
                }

                // links 不自动传给 content，整理进 cost_data
                event.result = {
                    bool: true,
                    cards: selectedPhys,
                    cost_data: {
                        vcard: selectedVCardInfo,
                        isFromDeck: isFromDeck,
                        deckCards: isFromDeck ? cards : null,
                    },
                };
            },
            async content(event, trigger, player) {
                const selectedVCardInfo = event.cost_data.vcard;
                const isFromDeck = event.cost_data.isFromDeck;
                const selectedPhys = event.cards;
                const card = new lib.element.VCard({ name: selectedVCardInfo[2], nature: selectedVCardInfo[3] });
                const useResult = await player.chooseUseTarget(selectedPhys, card, true, false, 'nodistance')
                    .set('prompt', '截槊：请选择' + get.translation(card) + '的目标').forResult();

                if (useResult.bool) {
                    // 处理牌堆顶剩余牌的获得逻辑
                    if (isFromDeck) {
                        // 剩余的牌 = 所有牌 - 已作为转化的实体牌
                        const remaining = event.cost_data.deckCards.filter(c => !selectedPhys.includes(c));
                        const nameLen = get.cardNameLength(card.name);
                        // 获得剩余与使用牌名字数【不同】的牌
                        const toGain = remaining.filter(c => get.cardNameLength(c.name) !== nameLen);
                        if (toGain.length > 0) {
                            await player.gain(toGain, 'gain2');
                        }
                        // 丢弃剩余不需要的牌
                        const toDiscard = remaining.filter(c => !toGain.includes(c));
                        if (toDiscard.length) {
                            game.cardsDiscard(toDiscard);
                        }
                    }
                } else {
                    // 选择了卡牌但取消了目标选择（chooseUseTarget返回false）
                    if (isFromDeck) game.cardsDiscard(event.cost_data.deckCards);
                }

                player.storage.xinxjieshuoCount++;
                player.when({ global: "roundStart" }).step(async () => {
                    player.storage.xinxjieshuoCount = 0;
                });
            }
        },
        xinxhuolu: {
            audio: "ext:永夜之境/audio:6",
            logAudio: index => (typeof index === "number" ? `ext:永夜之境/audio/xinxhuolu${index}.mp3` : 2),
            marktext: "镬",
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
            trigger: {
                global: "useCardAfter",
            },
            forced: true,
            onremove: true,
            popup: false,
            filter(event, player) {
                if (!get.is.damageCard(event.card)) {
                    return false;
                }
                if (event.player === player || !event.cards || !event.cards.filterInD().length) {
                    return false;
                }
                return event.player.hasMark("xinxhuolu_marked");
                /* const user = event.player;
                const usedCards = event.cards || [];
                let found = false;
                const walk = (evt) => {
                    if (found || !evt) return;
                    if (typeof evt.getl == "function") {
                        const lost = evt.getl(user);
                        const cards = lost && Array.isArray(lost.cards) ? lost.cards : null;
                        if (cards && cards.length) {
                            const inD = cards.filterInD();
                            if (inD.some(card => !usedCards.includes(card))) {
                                found = true;
                                return;
                            }
                        }
                    }
                    for (const child of evt.childEvents || []) {
                        walk(child);
                    }
                };
                walk(event);
                return found; */
            },
            async content(event, trigger, player) {
                const target = trigger.player;
                target.removeSkill("xinxhuolu_marked");
                player.logSkill("xinxhuolu", [target], null, null, [get.rand(1, 2)]);
                await player.addToExpansion(trigger.cards.filterInD(), "gain2").gaintag.add("xinxhuolu");
            },
            group: ["xinxhuolu_use", "xinxhuolu_mark"],
            subSkill: {
                mark: {
                    trigger: {
                        global: "useCard1",
                    },
                    charlotte: true,
                    silent: true,
                    onremove: true,
                    filter(event, player) {
                        return get.is.damageCard(event.card);
                    },
                    async content(event, trigger, player) {
                        trigger.player.addTempSkill("xinxhuolu_marked");
                    }
                },
                marked: {
                    trigger: {
                        //global: ["drawAfter", "gainAfter", "equipAfter", "addJudgeAfter", "loseAfter", "loseAsyncAfter", "addToExpansionAfter"],
                        global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
                    },
                    /* getIndex(event, player) {
                        return game.filterPlayer(target => event.getl?.(target)?.cards?.length).sortBySeat();
                    },
                    filter(event, player, name, target) {
                        return target.isIn();
                    },
                    logTarget(event, player, name, target) {
                        return target;
                    }, */
                    filter(event, player, name, target) {
                        const evt = event.getl(target);
                        return evt && ((evt.es && evt.es.length) || (evt.xs && evt.xs.length) || (evt.js && evt.js.length));
                        //return event.getl?.(target)?.cards?.length;
                    },
                    getIndex(event, player) {
                        return game.filterPlayer(target => {
                            const evt = event.getl(target);
                            return evt && ((evt.es && evt.es.length) || (evt.xs && evt.xs.length) || (evt.js && evt.js.length));
                            //return event.getl?.(target)?.cards?.length;
                        });
                    },
                    logTarget: (_1, _2, _3, target) => target,
                    charlotte: true,
                    silent: true,
                    onremove: true,
                    async content(event, trigger, player) {
                        const target = event.indexedData;
                        await target.addMark("xinxhuolu_marked", 1, false);
                    }
                },
                use: {
                    trigger: {
                        player: "useCardAfter",
                    },
                    filter(event, player) {
                        return get.is.damageCard(event.card) && player.countCards("xs") > 0 && !game.hasPlayer2(current => {
                            return current.hasHistory("damage", evt => evt.card === event.card);
                        }, true);
                    },
                    popup: false,
                    async cost(event, trigger, player) {
                        const result = await player
                            .chooseButton([get.prompt("xinxhuolu", trigger.player),
                            [
                                [
                                    ["usecard", `令${get.translation(player)}使用武将牌上的一张牌`],
                                    ["discard", `令${get.translation(player)}弃置武将牌上的任意张牌，然后摸等量的牌`],
                                ],
                                "textbutton",
                            ],
                            ])
                            .set("filterButton", button => {
                                return true;
                            })
                            .set("ai", button => {
                                const options = ["usecard", "discard"];
                                return options[Math.floor(Math.random() * options.length)];
                            })
                            .forResult();
                        event.result = {
                            bool: result.bool,
                            cost_data: result.links,
                        };
                    },
                    async content(event, trigger, player) {
                        const cards = player.getCards("xs").filter(card => !card._cardid);
                        const result = event.cost_data[0];
                        if (result == "usecard") {
                            const result1
                                = await player
                                    .chooseButton(["镬戮：是否使用其中的一张牌？", cards])
                                    .set("filterButton", button => {
                                        return get.player().hasUseTarget(button.link);
                                    })
                                    .set("ai", button => {
                                        return get.event().player.getUseValue(button.link);
                                    }).forResult();
                            if (result1.bool) {
                                const card = result1.links;
                                cards.remove(card);
                                player.$gain2(card, false);
                                await game.delayx();
                                player.logSkill("xinxhuolu", null, null, null, [get.rand(3, 4)]);
                                await player.chooseUseTarget(true, card, false);
                            }
                        }
                        else {
                            const result2
                                = await player
                                    .chooseButton(["镬戮：是否弃置其中任意张牌并摸等量张牌？", cards], [1, Infinity])
                                    .set("ai", button => {
                                        return get.event().player.getUseValue(button.link);
                                        // return 2 - get.value(button.link);
                                    }).forResult();
                            if (result2.bool) {
                                const card = result2.links;
                                player.logSkill("xinxhuolu", null, null, null, [get.rand(5, 6)]);
                                await player.discard(card);
                                player.draw(card.length);
                            }
                        }
                    },
                }
            }
        },
        xinxkejing: {
            audio: "ext:永夜之境/audio:6",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxkejing" + index + ".mp3" : 2),
            trigger: {
                global: "roundStart",
            },
            // filter(event, player) {
            //     return !game.hasPlayer(current => player.getStorage("xinxkejing").includes(current));
            // },
            priority: -10,
            popup: false,
            async cost(event, trigger, player) {
                const result = await player
                    .chooseTarget(1, lib.filter.notMe, get.prompt2("xinxkejing"))
                    .set("ai", target => {
                        const player = get.player();
                        let val = target.countCards('h');
                        if (get.attitude(player, target) <= 0) val *= 2;
                        return val;
                    })
                    .forResult();
                if (!result?.targets) result.targets = [];
                event.result = {
                    bool: true,
                    targets: result.targets,
                };
            },
            async content(event, trigger, player) {
                const target = event.targets;
                if (!player.storage.xinxjuyi) {
                    player.logSkill("xinxkejing", null, null, null, [get.rand(3, 4)]);
                }
                else player.logSkill("xinxkejing", null, null, null, [get.rand(5, 6)]);
                player.line(target);
                player.markAuto("xinxkejing", target);
                player.markSkill("xinxkejing");
            },
            intro: {
                markcount(storage, player) {
                    let num = player.countMark("xinxjuyi_add");
                    if (num == 0) return null;
                    return num;
                },
                mark(dialog, storage, player) {
                    if (storage) dialog.addSmall([storage.map(key => key.name), "character"]);
                    let num = player.countMark("xinxjuyi_add");
                    if (num != 0) dialog.addText(`已造成伤害值${num > 0 ? ":" : ""}${num}`);
                },
            },
            group: ["xinxkejing_use", 'xinxkejing_clear'],
            subSkill: {
                clear: {
                    trigger: {
                        global: "roundStart",
                    },
                    charlotte: true,
                    popup: false,
                    forced: true,
                    priority: 100,
                    filter(event, player) {
                        return game.hasPlayer(current => player.getStorage("xinxkejing").includes(current));
                    },
                    async content(event, trigger, player) {
                        const targets =
                            game.filterPlayer(target => {
                                return player.getStorage("xinxkejing").includes(target);
                            }).sortBySeat();
                        for (const target of targets) {
                            player.unmarkAuto("xinxkejing", target);
                            player.unmarkSkill("xinxkejing");
                        }
                    },
                },
                use: {
                    trigger: {
                        global: "phaseUseEnd",
                    },
                    forced: true,
                    popup: false,
                    filter(event, player) {
                        if (event.player == player) return false;
                        // const targets = game
                        //     .filterPlayer(target => {
                        //         return player.getStorage("xinxkejing").includes(target);
                        //     }).sortBySeat();
                        //     for (const target of targets) {
                        //         if (target && !target.getHistory("damage").length && event.player.countCards("he")) {
                        //             return true;
                        //         }
                        const markedTargets = player.getStorage("xinxkejing") || [];
                        for (const target of markedTargets) {
                            if (target && target.isIn() && !target.getHistory("damage").length && event.player.countCards("he")) {
                                return true;
                            }
                        }
                        return false;
                    },
                    async content(event, trigger, player) {
                        const markedTargets =
                            game.filterPlayer(target => {
                                return player.getStorage("xinxkejing").includes(target);
                            }).sortBySeat();
                        const target = trigger.player;
                        const result = await target.chooseToGive(player, 'he', 2, true).forResult();
                        if (!result.bool | !result.cards?.length) return;
                        const cards = result.cards;
                        const result2 = await player.chooseToGive(target, 'he', cards.length, true).forResult();
                        if (!result2.bool || !result2.cards?.length) return;
                        const cards2 = result2.cards;
                        const allCards = [...cards, ...cards2];
                        let name = allCards
                            .map(card => get.name(card))
                            .flat()
                            .unique();
                        if (allCards.some(card => get.is.damageCard(card))) {
                            const shaCards = allCards.filter(card => get.is.damageCard(card));

                            for (const markedTarget of markedTargets) {
                                for (const shaCard of shaCards) {
                                    await markedTarget.gain([shaCard], target, 'give');
                                }
                            }
                        }
                        player.logSkill("xinxkejing", [target], null, null, [get.rand(1, 2)]);
                        for (const markedTarget of markedTargets) {
                            let
                                discard = true;
                            while (true) {
                                const damageCards = markedTarget.getCards("h", card => {
                                    // if (get.name(card) !== "sha" && (get.type(card) !== "trick" || !get.tag(card, "damage"))) return false;

                                    if ((get.type(card) == "equip")) return false;
                                    return markedTarget.canUse(card, target, false);
                                });
                                if (damageCards.length) {
                                    if (discard) discard = false;
                                    await markedTarget.useCard(damageCards.randomGet(), target, false);
                                } else break;
                            }
                            if (discard) {
                                const list = get.inpileVCardList(info => {
                                    const name = info[2];
                                    if (!get.tag({ name }, 'damage') > 0.5) return false;
                                    return ['basic', 'trick'].includes(get.type(name));
                                }).filter(info => player.hasUseTarget(new lib.element.VCard({ name: info[2], nature: info[3] })));
                                if (!list.length) {
                                    event.result = { bool: false };
                                    return;
                                }
                                //const list1 = list.filter(function (i) { return player.canUse({ name: i, isCard: true, }, target2) });
                                const { links } = await player.chooseButton([`视为对${get.translation(markedTarget)}使用一张伤害锦囊牌`, [list, "vcard"]], true)
                                    .set("ai", button => {
                                        return get.event().player.getUseValue({
                                            name: button.link[2],
                                            nature: button.link[3],
                                        });
                                    })
                                    .forResult();
                                const evt = event.getParent(2);
                                let name = links[0][2],
                                    nature = links[0][3];
                                for (const markedTarget of markedTargets) {
                                    //await player.chooseUseTarget(true, false, { name, nature, isCard: true }, markedTarget, 'nodistance');
                                    if (player.canUse({ name, nature, isCard: true }, markedTarget, false)) {
                                        await player.useCard({ name, nature, isCard: true }, markedTarget, false);
                                    }
                                }
                            }
                        }
                    },
                }
            }
        },
        xinxjuyi: {
            audio: "ext:永夜之境/audio:2",
            trigger: {
                global: "phaseBefore",
            },
            derivation: "xinxgushu",
            juexingji: true,
            skillAnimation: true,
            forced: true,
            animationColor: "fire",
            filter: function (event, player) {
                return player.countMark('xinxjuyi_add') >= game.countPlayer();
            },
            async content(event, trigger, player) {
                player.awakenSkill(event.name);
                await player.recover();
                player.addSkills('xinxgushu');
            },
            group: "xinxjuyi_add",
            subSkill: {
                add: {
                    trigger: {
                        global: "damageEnd",
                    },
                    priority: 1,
                    forced: true,
                    popup: false,
                    charlotte: true,
                    filter: function (event, player) {
                        const targets = game
                            .filterPlayer(target => {
                                return player.getStorage("xinxkejing").includes(target);
                            }).sortBySeat();
                        return targets.includes(event.source);
                    },
                    async content(event, trigger, player) {
                        player.addMark('xinxjuyi_add', trigger.num, false);
                    },
                }
            }
        },


        xinxgushu: {
            audio: "ext:永夜之境/audio:5",
            logAudio: () => "ext:永夜之境/audio/xinxgushu" + get.rand(1, 3) + ".mp3",
            trigger: {
                source: "damageSource",
                player: "damageEnd",
            },
            forced: true,
            usable: 1,
            /* filter: function (event, player) {
                if (!event.card) return false;
                const targets = game
                    .filterPlayer(target => {
                        return player.getStorage("xinxkejing").includes(target);
                    }).sortBySeat();
                const source = event.source;
                const target = event.player;
                // return targets.includes(event.player);
                return targets.includes(source) || targets.includes(target) && typeof get.number(event.card) == 'number';
            }, */
            filter(event, player) {
                if (!event.card) return false;
                return typeof get.number(event.card) == 'number';
            },
            async content(event, trigger, player) {
                const num = player.maxHp - get.number(trigger.card);
                await player[num > 0 ? "loseMaxHp" : "gainMaxHp"](Math.abs(num));
                await player.draw(Math.abs(num));
            },
            mod: {
                aiOrder(player, card, num) {
                    if (get.number(card) == 1) {
                        return num - 10;
                    }
                },
            },
            group: ["xinxgushu_lose"],
            subSkill: {
                lose: {
                    trigger: {
                        player: "phaseJieshuBegin",
                    },
                    forced: true,
                    charlotte: true,
                    popup: false,
                    filter: function (event, player) {
                        //game.getGlobalHistory
                        return game.hasGlobalHistory("everything", evt => {
                            return ["gainMaxHp", "loseMaxHp"].includes(evt.getParent().name) && event.player == player;
                        });
                    },
                    async content(event, trigger, player) {
                        player.logSkill("xinxgushu", null, null, null, [get.rand(4, 5)]);
                        await player.loseMaxHp();
                    },
                }
            }
        },
        xinxchanyi: {
            audio: "ext:永夜之境/audio:2",
            audioname: ["xinx_moqiongshu_shadow"],
            global: "xinxchanyi_global",
            subSkill: {
                global: {
                    forceaudio: true,
                    enable: "phaseUse",
                    usable: 1,
                    filter(event, player) {
                        if (!player.countCards("he")) return false;
                        return game.hasPlayer(current => current.hasSkill("xinxchanyi"));
                    },
                    filterTarget(card, player, target) {
                        return target.hasSkill("xinxchanyi");
                    },
                    selectTarget() {
                        const num = game.countPlayer(current => current.hasSkill("xinxchanyi"));
                        return num > 1 ? 1 : -1;
                    },
                    filterCard: true,
                    position: "he",
                    check(card) {
                        const player = get.player();
                        const hasFriend = game.hasPlayer(current => {
                            return current.hasSkill("xinxchanyi") && get.attitude(player, current) > 0;
                        });
                        return (hasFriend ? 7 : 1) - get.value(card);
                    },
                    prompt() {
                        const list = game.filterPlayer(current => {
                            return current.hasSkill("xinxchanyi");
                        });
                        return `将一张牌交给${get.translation(list)}${list.length > 1 ? "中的一人" : ""}，然后执行后续效果。`;
                    },
                    discard: false,
                    lose: false,
                    prepare(cards, player, targets) {
                        if (targets[0] != player) player.$give(cards, targets[0], false);
                    },
                    async content(event, trigger, player) {
                        const card = event.cards[0],
                            target = event.target;
                        if (target != player) await player.give(card, target);
                        else await player.recast(card);
                        await game.delayx();
                        await game.asyncDraw([player, target]);
                        const result =
                            player.countMark("xinxchanyi") < 3 ? await target.chooseBool(`蝉翼：是否令${get.translation(player)}选择获得一个额外装备栏?`)
                                .set("choice")
                                .set("ai", () => {
                                    let evt = _status.event.getParent();
                                    return get.attitude(evt.player, evt.target) > 0;
                                })
                                :
                                player.isDamaged() ? await target.chooseBool(`蝉翼：是否令${get.translation(player)}回复1点体力?`) :
                                    await target.chooseBool(`蝉翼：是否令${get.translation(player)}增加1点体力上限?`)
                                        .set("choice")
                                        .set("ai", () => {
                                            let evt = _status.event.getParent();
                                            return get.attitude(evt.player, evt.target) > 0;
                                        }).forResult();
                        if (result.bool) {
                            target.line(player);
                            target.logSkill("xinxchanyi");
                            target.storage['xinxchanyi_global'] = !target.storage['xinxchanyi_global'];
                            target.changeSkin({ characterName: "xinx_moqiongshu" }, "xinx_moqiongshu" + (target.storage['xinxchanyi_global'] ? "_shadow" : ""));
                            if (player.countMark("xinxchanyi") < 3) {
                                let map = {};
                                let list = ['equip1', 'equip2', 'equip3', 'equip4'];
                                let choose = [];
                                for (let equip of list) {
                                    let cn = get.translation(equip);
                                    map[cn] = equip;
                                    choose.push(cn);
                                };
                                const result1 = await player.chooseButton(['〖' + get.skillTranslation(event.name) + '〗:选择要获得的额外装备栏', [choose, 'tdnodes']], 1, true)
                                    .set('ai', (button) => {
                                        const player = get.player();
                                        const randomValue = Math.random();
                                        if (randomValue < 0.7 && button.link === "武器") {
                                            return 3;
                                        }
                                        if (button.link === "防具") {
                                            return 2;
                                        }
                                        return 1;
                                    })
                                    // .set('filterButton', (button, player) => {
                                    //     return !player.getStorage("xinxchanyi").includes(button.link);
                                    // })
                                    .forResult();
                                if (result1.bool) {
                                    player.addMark("xinxchanyi", 1, false);
                                    const equip = map[result1.links[0]];
                                    await player.expandEquip(equip);
                                }
                            } else {
                                player.isDamaged() ? await player.recover() : await player.gainMaxHp();
                            }
                        }
                    },
                    ai: {
                        order: 10,
                        result: {
                            player(player, target) {
                                if (get.attitude(player, target) > 0) return 1;
                                return 0;
                            },
                            target: 0.5,
                        },
                    },
                    sub: true,
                    sourceSkill: "xinxchanyi",
                    "_priority": 0,
                },
            }

        },

        xinxzejuan: {



        },
        xinxsanshi: {
            audio: "ext:永夜之境/audio:5",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxsanshi" + index + ".mp3" : "ext:永夜之境/audio/xinxsanshi" + get.rand(4, 5) + ".mp3"),
            trigger: {
                player: "loseAfter",
                global: ["loseAsyncAfter", "addJudgeAfter", "gainAfter", "addToExpansionAfter"],
                //"equipAfter", 
            },
            forced: true,
            locked: false,
            //popup: false,
            filter(event, player) {
                if (event.getParent().name == "useCard") {
                    return false;
                }
                return event.getl(player)?.cards?.some(card => !get.owner(card));
                // // return event.getl(player)?.cards?.length > 0;
            },
            async content(event, trigger, player) {
                const card = trigger
                    .getl(player)
                    .cards.filter(card => !get.owner(card));
                //const cards = trigger.getl(player).cards;
                const next = player.addToExpansion(card, "gain2");
                next.gaintag.add("xinxsanshi");
                await next;
                //await player.addToExpansion(card, "gain2").set("gaintag", ["xinxsanshi"]);
            },
            marktext: "士",
            intro: {
                mark(dialog, storage, player) {
                    const cards = player.getExpansions("xinxsanshi");
                    if (player.isUnderControl(true)) {
                        dialog.addAuto(cards);
                    } else {
                        return "共有" + get.cnNumber(cards.length) + "张牌";
                    }
                },
                markcount: "expansion",
            },
            group: 'xinxsanshi_use',
            subSkill: {
                use: {
                    logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxsanshi" + index + ".mp3" : 2),
                    trigger: {
                        player: "useCardAfter",
                    },
                    filter(event, player) {
                        return game.hasPlayer(function (current) {
                            return current.countCards("xs") > 0;
                        }) && event.cards.length;
                    },
                    popup: false,
                    forced: true,
                    locked: false,
                    async content(event, trigger, player) {
                        const cards = [];
                        game.countPlayer(function (current) {
                            cards.addArray(current.getCards("xs", card => !card._cardid));
                            // cards.addArray(current.getExpansions());
                        });
                        if (cards.length > 0) {
                            /* const result = await player.chooseButton(
                                ["是否获得一张“移出游戏”的牌？", cards]
                            ).forResult();
                            if (result.bool) {
                                let card = result.links[0];
                                player.line(get.owner(card) || player, "green");
                                player.logSkill("xinxsanshi", null, null, null, [get.rand(1, 3)]);
                                await player.gain(card, "gain2");
                            } */
                            player.logSkill("xinxsanshi", null, null, null, [get.rand(1, 3)]);
                            const card = cards.randomGet();
                            player.line(get.owner(card) || player, "green");
                            await player.gain(card, "gain2");
                        }
                    }
                }
            },
        },
        xinxchenlue: {
            audio: "ext:永夜之境/audio:4",
            logAudio: index => (typeof index === "number" ? "ext:永夜之境/audio/xinxchenlue" + index + ".mp3" : 2),
            trigger: {
                global: "roundStart",
            },
            filter(event, player) {
                if (player.countCards('he') == 0) return false;
                return game.hasPlayer(function (current) {
                    return current != player && current.countCards('he') > 0;
                });
            },
            async cost(event, trigger, player) {
                event.result = await player.chooseTarget(
                    get.prompt2("xinxchenlue"),
                    function (card, player, target) {
                        return target != player && target.countCards('he') > 0;
                    }
                )
                    .set("ai", function (target) {
                        let player = _status.event.player;
                        let att = get.attitude(player, target);
                        if (att > 0) return 0;
                        return target.countCards('h') - att;
                    }).forResult();
            },
            async content(event, trigger, player) {
                const target = event.targets[0];
                player.line(target, "fire");
                player.logSkill("xinxchenlue", null, null, null, [get.rand(1, 2)]);

                const getCardType = function (card) {
                    const type = get.type2(card);
                    if (type == 'delay') return 'trick';
                    return type;
                };
                //获取玩家手牌中存在的类型列表
                const getExistTypes = (p) => {
                    const cards = p.getDiscardableCards(p, 'he');
                    const list = [];
                    for (let i = 0; i < cards.length; i++) {
                        const t = getCardType(cards[i]);
                        list.add(t);
                    }
                    const sortMap = { basic: 0, trick: 1, equip: 2 };
                    list.sort((a, b) => (sortMap[a] || 3) - (sortMap[b] || 3));
                    return list;
                };

                const typeTranslate = { basic: "基本牌", trick: "锦囊牌", equip: "装备牌" };

                const myTypes = getExistTypes(player);
                const targetTypes = getExistTypes(target);

                let myType;
                if (myTypes.length == 1) {
                    myType = myTypes[0];
                } else {
                    const choice1 = await player.chooseControl(myTypes)
                        .set("prompt", "沉略：请选择一种类型的牌进行重铸")
                        .set("ai", () => {
                            return myTypes.sort((typeA, typeB) => {
                                const cardsA = player.getCards('he', { type: typeA });
                                const cardsB = player.getCards('he', { type: typeB });
                                const isUsableA = cardsA.some(card => player.hasUseTarget(card));
                                const isUsableB = cardsB.some(card => player.hasUseTarget(card));
                                // 优先选不可用的
                                // if (isUsableA !== isUsableB) return isUsableA ? 1 : -1;
                                // 次选数量最多的
                                return cardsB.length - cardsA.length;
                            })[0];
                        })
                        /* .set("ai", () => {
                            return myTypes.sort((a, b) => {
                                return player.countCards('he', {type: a}) - player.countCards('he', {type: b});
                            })[0];
                        }) */
                        .forResult();
                    myType = choice1.control;
                }

                let targetType;
                if (targetTypes.length == 1) {
                    targetType = targetTypes[0];
                } else {
                    const choice2 = await target.chooseControl(targetTypes)
                        .set("prompt", "沉略：请选择一种类型的牌进行弃置")
                        /* .set("ai", () => {
                            return targetTypes.sort((typeA, typeB) => {
                                const cardsA = target.getCards('he', { type: typeA });
                                const cardsB = target.getCards('he', { type: typeB });

                                const isUsableA = cardsA.some(card => target.hasUseTarget(card));
                                const isUsableB = cardsB.some(card => target.hasUseTarget(card));

                               // if (isUsableA !== isUsableB) return isUsableA ? 1 : -1;

                                return cardsB.length - cardsA.length;
                            })[0];
                        }) */
                        .set("ai", () => {
                            return targetTypes.sort((a, b) => {
                                return target.countCards('he', { type: a }) - target.countCards('he', { type: b });
                            })[0];
                        })
                        .forResult();
                    targetType = choice2.control;
                }
                game.log(player, "选择了", typeTranslate[myType]);
                game.log(target, "选择了", typeTranslate[targetType]);
                const cards1 = player.getCards("he", card => get.type2(card) == myType);
                const cards2 = target.getCards("he", card => get.type2(card) == targetType);
                const discardTasks = [];
                if (cards1.length) discardTasks.push(player.recast(cards1));
                if (cards2.length) discardTasks.push(target.discard(cards2));
                if (discardTasks.length > 0) {
                    await Promise.all(discardTasks);
                }
                if (myType == targetType) {
                    await game.delay(0.5);
                    let active = player;
                    let passive = target;
                    while (true) {
                        if (!active.isAlive() || !passive.isAlive()) break;
                        const canFight = active.hasCard(function (card) {
                            return get.type(card) != 'equip' && active.canUse(card, passive);
                        }, "h");

                        let next = { bool: false };
                        if (canFight) {
                            next = await active.chooseToUse(
                                function (card, player, event) {
                                    return get.type(card) != 'equip' && player.canUse(card, passive);
                                },
                                "###沉略###对" + get.translation(passive) + "使用一张牌，否则你将受到1点伤害并结束此流程。",
                            ).set("targetRequired", true)
                                .set("complexSelect", true)
                                .set("filterTarget", function (card, player, target) {
                                    return target === passive;
                                })
                                .set("addCount", false)
                                .forResult();
                        }
                        if (next.bool) {
                            await game.delay(0.5);
                            const temp = active;
                            active = passive;
                            passive = temp;
                        } else {
                            game.log(active, "未使用牌，受到伤害");
                            const damageEvt = await active.damage(1, passive);
                            if (active === player && damageEvt && damageEvt.num > 0 && !damageEvt.cancelled && active.isAlive()) {
                                await active.logSkill("xinxchenlue", null, null, null, [get.rand(3, 4)]);
                            }
                            break;
                        }
                    }
                }
                else {
                    game.log("类型不同，不进行对决");
                }
            }
        },




    },


};
