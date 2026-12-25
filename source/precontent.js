import { lib, game, ui, get, ai, _status } from '../../../noname.js';
import { voices } from './voices.js';
import { poptip } from './poptip.js';
import { characterIntro } from './characterIntro.js';
import { } from "./js/globalskill.js";
import { chooseToUseFakeCards } from "./js/fakeCardSync.js";
import "./js/effects.js";
//import "./js/xinianfx.js";
import { initExtraContent } from './js/index.js';
//MVP结算（默认关闭，开关在扩展设置里）；副作用导入：注册样式与lib.onover钩子
import './mvp/mvp.js';
import { installBackgroundWatcher } from './background.js';
import { initYongyeZhanfa } from './zhanfa/index.js';

export let charPack = {
    xinx1: {
        translate: '<span style=\'color:#03f7fe\'>杏雅三国</span>',
    },
    xinx2: {
        translate: '<span style=\'color:#03f7fe\'>永夜之始</span>',
    },
    xinxhuaijiu: {
        translate: '<span style=\'color:#03f7fe\'>武将修改</span>',
    },
    xinxfenyu: {
        translate: '<span style=\'color:#03f7fe\'>风雨如晦</span>',
    },
};


const suffixIntroDict = {};
for (let key in characterIntro) {
    // 统一提取出纯后缀作为私有键名
    let suffix = key.includes('_') ? key.substring(key.indexOf('_') + 1) : key;
    suffixIntroDict[suffix] = characterIntro[key];
}


export async function precontent(config, pack) {

    // 让开始界面也能应用扩展设置里选中的游戏背景
    installBackgroundWatcher();

    // 初始化独立「永夜战法」系统（扩展级全局 lib.yyZhanfa，与本体 lib.zhanfa 完全隔离）
    initYongyeZhanfa(lib, game, ui, get, ai, _status);

    await initExtraContent(config, pack);


    const dieWordsDict = {
        //"xinx_liuying": "",
    };

    //皮肤多形态兜底用：形态名 -> 原皮形态图路径（extension/...）
    const skinOriginMap = {};

    // 自定义单前缀配置（只注册一次，避免随武将包循环重复注册）
    const customNamePrefixes = {
        杏: { color: '#03f7fe', nature: 'watermm', showName: '杏' }, //#6affe2 #29b7cb #98F5FF
        影: { color: '#7947ab', nature: 'keymm', showName: '影' },
        初: { color: '#00ffc1', nature: 'watermm', showName: '初' },
        逐: { color: '#ff7461', nature: 'thundermm', showName: '逐' },
        华: { color: '#82e0aa', nature: 'watermm', showName: '华' },
        玄蝶: { color: '#DE3F6C', nature: 'watermm', showName: '蝶' },
        廷: { color: '#696AB5', nature: 'thundermm', showName: '廷' },
        改: { color: '#BCE1DF', nature: 'thundermm', showName: '改' },
        白: { color: '#D2DADA', nature: 'watermm', showName: '白' },
        叶: { color: '#FFD700', nature: 'watermm', showName: '叶' }, //FFDE38 4ED09E FFD700
        秀: { color: '#B3B0DE', nature: 'thundermm', showName: '秀' },
        雨: { color: '#B6C6EC', nature: 'watermm', showName: '雨' },
        正: { color: '#C482CE', nature: 'thundermm', showName: '正' },
        夏: { color: '#9FD1CE', nature: 'watermm', showName: '夏' },
        U: { color: '#59ACD9', nature: 'woodmm', showName: 'U' }, //59ACD9 A0A0B5; woodmm metalmm
        Y: { color: '#44DA67', nature: 'watermm', showName: 'Y' },
        屑: { color: '#EB9395', nature: 'soilmm', showName: '屑' }, //EB9395 ACBDD8
        糖: { color: '#FAFAFA', nature: 'soilmm', showName: '糖' },
        欢: { color: '#BF80DB', nature: 'soilmm', showName: '欢' },
        袍: { color: '#FBA2E2', nature: 'soilmm', showName: '袍' },
        ka: { color: '#97C3ED', nature: 'watermm', showName: 'ka' },
        晓: { color: '#F4F4C2', nature: 'watermm', showName: '晓' },
        泠: { color: '#69EBF2', nature: 'watermm', showName: '泠' },
    };
    for (const [key, cfg] of Object.entries(customNamePrefixes)) {
        lib.namePrefix.set(key, cfg);
    }

    // 自动拆解连写的多前缀（最少未匹配字符优先，其次最长前缀/最少段数优先）
    const splitCompoundPrefix = str => {
        if (!str || lib.namePrefix.has(str)) return null;
        const n = str.length;
        const dp = new Array(n + 1);
        dp[n] = { unknown: 0, count: 0, parts: [] };
        for (let i = n - 1; i >= 0; i--) {
            let best = {
                unknown: 1 + dp[i + 1].unknown,
                count: 1 + dp[i + 1].count,
                parts: [str[i], ...dp[i + 1].parts],
            };
            for (let end = n; end > i; end--) {
                const sub = str.slice(i, end);
                if (lib.namePrefix.has(sub)) {
                    const next = dp[end];
                    const candUnknown = next.unknown;
                    const candCount = 1 + next.count;
                    if (
                        candUnknown < best.unknown ||
                        (candUnknown === best.unknown && candCount < best.count)
                    ) {
                        best = {
                            unknown: candUnknown,
                            count: candCount,
                            parts: [sub, ...next.parts],
                        };
                    }
                }
            }
            dp[i] = best;
        }
        if (dp[0].unknown === n || dp[0].parts.length <= 1) return null;
        // 合并相邻的未注册字符（如 "改☆" -> ["改", "☆"]，保留未注册字符原样渲染）
        const merged = [];
        for (const part of dp[0].parts) {
            if (!lib.namePrefix.has(part) && merged.length && !lib.namePrefix.has(merged[merged.length - 1])) {
                merged[merged.length - 1] += part;
            } else {
                merged.push(part);
            }
        }
        return merged.length > 1 ? merged : null;
    };

    const registerCompoundPrefixes = translate => {
        if (!translate) return;
        for (const [key, val] of Object.entries(translate)) {
            if (!key.endsWith('_prefix') || typeof val !== 'string') continue;
            for (const seg of val.split('|')) {
                if (!seg || lib.namePrefix.has(seg)) continue;
                const parts = splitCompoundPrefix(seg);
                if (parts) {
                    lib.namePrefix.set(seg, {
                        getSpan: (prefix, name) => parts.map(p => get.prefixSpan(p, name)).join(''),
                    });
                }
            }
        }
    };

    for (let packName in charPack) {
        let result = await import(`./character/${packName}.js`).catch(e => alert(`在导入武将包“${charPack[packName] && charPack[packName].translate || packName}”时出现错误:\n${e.stack}`));
        let info = result.info;
        if (!info) continue;
        for (let name in info.character) {
            let char = info.character[name];
            const imagePath = ((lib.device || lib.node) ? 'ext:' : 'db:extension-') + '永夜之境/image/' + name + '.png';
            const objectImagePath = 'extension/永夜之境/image/' + name + '.png';
            if (!char[4]) char[4] = [];
            char[4].push('die:ext:永夜之境/audio/die/' + name);
            const dieAudio = 'die:ext:永夜之境/audio/die/' + name;
            if (Array.isArray(char)) {
                /*  if (!char[4]) char[4] = [];
                 if (!char[4].includes(dieAudio)) char[4].push(dieAudio); */
                if (!char[4].includes(imagePath)) char[4].push(imagePath);
            }
            else if (char && typeof char == 'object') {
                if (!char.img) char.img = objectImagePath;
            }
            /* if (!char[4]) char[4] = [];
            char[4].push(((lib.device || lib.node) ? 'ext:' : 'db:extension-') + '永夜之境/image/' + name + '.png');
            char[4].push('die:ext:永夜之境/audio/die/' + name); */
            //阵亡台词接口
            lib.translate[`#ext:永夜之境/audio/die/${name}:die`] = dieWordsDict[name] || '点击播放阵亡配音';


            //武将介绍
            /* const prefixes = ['xinx', 'fyrh'];
            if (prefixes.some(prefix => name.startsWith(prefix)) && name.includes('_')) {
                let suffix = name.substring(name.indexOf('_') + 1);
                if (suffixIntroDict[suffix] && !lib.characterIntro[name]) {
                    // ib.characterIntro['xinxmeng_liuying'] = "..."
                    lib.characterIntro[name] = suffixIntroDict[suffix];
                }
            } */

            if (!lib.characterIntro[name]) {
                // 全名匹配
                if (characterIntro[name]) {
                    lib.characterIntro[name] = characterIntro[name];
                }
                //后缀通用匹配
                else if (name.includes('_')) {
                    let suffix = name.substring(name.indexOf('_') + 1);
                    if (characterIntro[suffix]) {
                        lib.characterIntro[name] = characterIntro[suffix];
                    }
                }
            }
        }


        if (info.characterSubstitute) {
            // 遍历每一个拥有形态的武将 (baseName 就是 'xinx_qiong' 等)
            for (let baseName in info.characterSubstitute) {
                let forms = info.characterSubstitute[baseName];
                for (let form of forms) {
                    // form[0] 是形态名，如 'xinx_qiong_shadow1'
                    // form[1] 是配置数组，如 ['ext:永夜之境/image/xinx_qiong_shadow1.png']
                    if (!form[1]) form[1] = [];
                    // 检查这个形态是否已经手动写过 'die:'。如果没有，自动把原武将的语音塞进去
                    let hasDieAudio = form[1].some(str => typeof str === 'string' && str.startsWith('die:'));
                    if (!hasDieAudio) {
                        form[1].push('die:ext:永夜之境/audio/die/' + baseName);
                    }
                    //收集形态名→原皮形态图路径，供皮肤多形态兜底使用
                    const originSrc = form[1]?.[0];
                    if (typeof form[0] == "string" && typeof originSrc == "string" && originSrc.startsWith("ext:")) {
                        skinOriginMap[form[0]] = originSrc.replace(/^ext:/, "extension/");
                    }
                }
            }
        }

        game.import('character', () => info);

        // 自动识别并注册当前武将包中的连写多前缀组合（无需手动维护数组）
        registerCompoundPrefixes(info.translate);


        // 首次导入开启将包
        if (!lib.config[packName + '_character_pack_open']) {
            lib.config.characters.add(packName);
            game.saveConfig('characters', lib.config.characters);
            game.saveConfig(packName + '_character_pack_open', true);
        };
        //lib.config.all.characters.push(packName);
        if (!lib.config.characters.includes(packName)) lib.config.characters.remove(packName);
        lib.translate[packName + '_character_config'] = charPack[packName].translate || '永夜之境';
    };


    // 导入台词
    Object.assign(lib.translate, voices);
    // 导入武将介绍
    //Object.assign(lib.characterIntro, characterIntro);
    /* game.import('character', function () {
        return {
            name: "永夜之境_intro",
            characterIntro: characterIntro
        };
    }); */
    // 导入 poptip
    Object.assign(lib.poptip, poptip);

    //lib.config.all.cards.push("永夜之境");

    //十周年UI手杀（移动版）样式专属兜底：group为空/未知/不在有效列表时，手杀UI默认用 name2_qun.png
    if (lib.config.extension_十周年UI_newDecadeStyle !== "off") {
        // 非手杀样式：直接跳过
    } else if (lib.config.extensions && !lib.config.extensions.includes("十周年UI")) {
        // 十周年UI未启用：直接跳过
    } else {
        try {
            const validGroups = ["wei", "shu", "wu", "qun", "ye", "jin", "daqin", "western", "shen", "key", "Han", "qin",'xinx','xing'];
            //自定义势力框图（永夜之境），key为势力名，value为图片路径
            const customGroupImages = {
                xinx: lib.assetURL + "extension/永夜之境/image/UI/name2_xinx.png",
                xing: lib.assetURL + "extension/永夜之境/image/UI/name2_xing.png",
            };
            let pluginPatched = false;
            let setterPatched = false;
            const timer = setInterval(() => {
                if (pluginPatched && setterPatched) {
                    clearInterval(timer);
                    return;
                }
                //等待十周年UI就绪：window.app 在其precontent创建，window.decadeUI与group setter在其content创建
                if (!window.app || !Array.isArray(window.app.plugins)) return;
                if (window.decadeUI?.config?.newDecadeStyle !== "off") return;

                //character 皮肤插件：详情弹窗/露头面板的势力框
                if (!pluginPatched) {
                    const plugin = window.app.plugins.find(p => p && typeof p.getGroupBackgroundImage == "function");
                    if (plugin) {
                        const orig = plugin.getGroupBackgroundImage;
                        plugin.getGroupBackgroundImage = function (group) {
                            //自定义势力（xinx/xing）：使用永夜之境自定义势力框图
                            const customImage = customGroupImages[group];
                            if (customImage) {
                                return customImage;
                            }
                            if (!group || group === "unknown" || !validGroups.includes(group)) {
                                group = "qun";
                            }
                            return orig.call(this, group);
                        };
                        pluginPatched = true;
                    }
                }

                //玩家头像旁的势力框：覆写 player.group 的 setter（内部走 handleGroupStyleV2）
                if (!setterPatched) {
                    const desc = Object.getOwnPropertyDescriptor(lib.element.player, "group");
                    if (desc && typeof desc.set == "function") {
                        const origSet = desc.set;
                        Object.defineProperty(lib.element.player, "group", {
                            configurable: true,
                            enumerable: desc.enumerable,
                            get() {
                                return this._group;
                            },
                            set(group) {
                                const real = group;
                                //自定义势力（如xinx/xing）：直接用永夜之境自定义势力框图，不走十周年UI默认路径
                                const customImage = customGroupImages[real];
                                if (customImage) {
                                    this._group = real;
                                    this.node.campWrap.dataset.camp = get.character(this.name)?.groupBorder || real;
                                    const campName = this.node.campWrap?.node?.campName;
                                    if (campName) {
                                        campName.innerHTML = "";
                                        campName.style.backgroundImage = `url("${customImage}")`;
                                    }
                                    return;
                                }
                                //手杀样式：非法势力渲染兜底qun图，但不改真实势力
                                if (group && !validGroups.includes(group)) {
                                    group = "qun";
                                }
                                origSet.call(this, group);
                                //恢复真实势力（防止内部把 _group / dataset.camp 改成qun）
                                if (real && real !== group) {
                                    this._group = real;
                                    this.node.campWrap.dataset.camp = get.character(this.name)?.groupBorder || real;
                                }
                            },
                        });
                        setterPatched = true;
                    }
                }
            }, 1000);
            setTimeout(() => clearInterval(timer), 30000);
        } catch (e) {
            console.warn("十周年UI势力框兜底补丁失败：", e);
        }
    }


    //装备区无副类别，by《名将杀》暴暴龙
    const xorigin_player_canEquip = lib.element.player.canEquip;
    lib.element.player.canEquip = function (name, replace) {
        if (this.xinxhasEquipType()) {
            if (get.itemtype(name) == "card") {
                const owner = get.owner(name, "judge");
                if (owner && !lib.filter.canBeGained(name, this, owner)) {
                    return false;
                }
            }
            let num = this.xinxgetEquipLimit();
            let num2 = this.getVCards("e").length;
            if (!replace) {
                num += this.getVCards("e").filter(card => lib.filter.canBeReplaced(card, this)).length;
            }
            if (num <= 0) {
                return false;
            }
            return true;
        }
        return xorigin_player_canEquip.apply(this, arguments);
    };
    Object.assign(lib.skill, {
        _xinxchangeToEquip: {
            trigger: {
                player: "equipBegin",
            },
            forced: true,
            silent: true,
            charlotte: true,
            ruleSkill: true,
            filter(event, player) {
                return player.hasSkill('xinxduoyi');
            },
            async content(event, trigger, player) {
                trigger.setContent(lib.skill._xinxchangeToEquip.equipContent);
            },
            async equipContent(event, trigger, player) {
                event.visible = true;
                //先确定这次的cards是什么成分也防止有人在equipBegin之类的时机往里面塞垃圾
                if (event.cards.length > 1 && event.cards.some(cardx => cardx.isViewAsCard)) {
                    //实体牌数大于1且里面有虚拟假牌，终止此事件
                    event.untrigger();
                    return;
                }
                //进行第一轮先行判断，让所有装备牌的原主失去装备牌
                let loseCards = [];
                //判断card是不是假牌，如果是改为失去假牌
                if (event.card.isViewAsCard) {
                    loseCards.add(event.card);
                } else {
                    loseCards.addArray(event.cards);
                }
                if (loseCards.length) {
                    const map = {};
                    for (const i of loseCards) {
                        var owner = get.owner(i, "judge");
                        if (owner && (owner != player || get.position(i) != "e")) {
                            var id = owner.playerid;
                            if (!map[id]) {
                                map[id] = [[], [], []];
                            }
                            map[id][0].push(i);
                            var position = get.position(i);
                            if (position == "h") {
                                map[id][1].push(i);
                            } else {
                                map[id][2].push(i);
                            }
                        } else if (!event.updatePile && get.position(i) == "c") {
                            event.updatePile = true;
                        }
                        if (event.visible) {
                            i.addKnower("everyone");
                        }
                    }
                    event.losing_map = map;
                    for (const i in map) {
                        const owner = (_status.connectMode ? lib.playerOL : game.playerMap)[i];
                        const next = owner.lose(map[i][0], ui.special).set("type", "equip").set("forceDie", true).set("getlx", false);
                        if (event.visible == true) {
                            // @ts-expect-error ignore
                            next.visible = true;
                        }
                        await next;
                        event.relatedLose = next;
                    }
                }
                player.equiping = true;
                const handleEquip = async card => {
                    let cards = [];
                    // @ts-expect-error ignore
                    if (get.itemtype(card) === "card" && !card.isViewAsCard) {
                        cards = [card];
                        card = card.cardSymbol ? card[card.cardSymbol] : get.autoViewAs(card, void 0, false);
                        event.vcards.push(card);
                    } else {
                        if (get.itemtype(card) === "card" && card.isViewAsCard) {
                            event.vcards.push(card[card.cardSymbol]);
                        } else {
                            event.vcards.push(card);
                        }
                        cards = event.cards ?? [];
                    }
                    let cardInfo = get.info(card, false);
                    if (player.isMin() || !player.canEquip(card)) {
                        await game.cardsDiscard(cards);
                        delete player.equiping;
                        return;
                    }
                    let audioSubtype = get.subtype(card);
                    if (audioSubtype == "equip6") {
                        audioSubtype = "equip3";
                    }
                    // @ts-expect-error ignore
                    game.broadcastAll(type => {
                        if (lib.config.background_audio) {
                            // @ts-expect-error ignore
                            game.playAudio("effect", type);
                        }
                    }, audioSubtype);
                    player.addVirtualEquip(card, cards);
                    //player.$equip(card);
                    //game.addVideo("equip", player, get.cardInfo(card));
                    if (event.log != false) {
                        const isViewAsCard = cards.length !== 1 || cards[0].name !== card.name;
                        if (isViewAsCard && cards.length) {
                            game.log(player, '装备了<span class="yellowtext">' + get.translation(card) + "</span>（", cards, "）");
                        } else {
                            game.log(player, "装备了", card);
                        }
                    }
                    if (cardInfo.onEquip && (!cardInfo.filterEquip || cardInfo.filterEquip(card, player))) {
                        if (Array.isArray(cardInfo.onEquip)) {
                            for (var i = 0; i < cardInfo.onEquip.length; i++) {
                                var next = game.createEvent("equip_" + card.name);
                                next.setContent(cardInfo.onEquip[i]);
                                next.player = player;
                                next.card = event.vcards[0];
                                await next;
                            }
                        } else {
                            var next = game.createEvent("equip_" + card.name);
                            next.setContent(cardInfo.onEquip);
                            next.player = player;
                            next.card = event.vcards[0];
                            await next;
                        }
                        if (cardInfo.equipDelay != false) {
                            await game.delayx();
                        }
                    }
                    delete player.equiping;
                    if (event.delay) {
                        await game.delayx();
                    }
                };
                //检查实体牌会不会被销毁
                let stop = false;
                const list = [];
                for (const cardx of event.cards) {
                    if (cardx.willBeDestroyed("equip", player, event)) {
                        cardx.selfDestroy(event);
                        stop = true;
                    } else if ("hejx".includes(get.position(cardx, true))) {
                        stop = true;
                    } else {
                        list.add(cardx);
                    }
                }
                if (stop) {
                    if (list.length) {
                        await game.cardsDiscard(list);
                    }
                    return;
                }
                //同时播放所有装备牌的装备动画
                if (event.cards.length) {
                    if (event.draw) {
                        player.$draw(event.cards);
                        await game.delay(0, 300);
                    } else {
                        // @ts-expect-error ignore
                        game.broadcast(
                            function (cards, player) {
                                cards.forEach(card => {
                                    if (card.clone) {
                                        card.clone.moveDelete(player);
                                    }
                                });
                            },
                            event.cards,
                            player
                        );
                        event.cards.forEach(card => {
                            if (card.clone) {
                                card.clone.moveDelete(player);
                                game.addVideo("gain2", player, get.cardsInfo([card.clone]));
                            }
                        });
                    }
                }
                //将多张装备牌的牌替换事件合并为一个，废弃卡牌的replaceEquip自定义事件属性（反正没人用）
                const replaceEquipEvent = game.createEvent("replaceEquip");
                replaceEquipEvent.player = player;
                // @ts-expect-error ignore
                replaceEquipEvent.card = event.card;
                replaceEquipEvent.setContent(lib.skill._xinxchangeToEquip.replaceEquipContent);
                const result = await replaceEquipEvent.forResult();
                // @ts-expect-error ignore
                if (get.itemtype(result?.cards) == "cards") {
                    // @ts-expect-error ignore
                    event.swapped = true;
                    const loseEvent = player.lose(result.cards, "visible").set("type", "equip").set("getlx", false);
                    loseEvent.swapEquip = true;
                    if (get.info(event.card, true)?.loseThrow) {
                        player.$throw(result.cards, 1000);
                    }
                    await loseEvent;
                    // @ts-expect-error ignore
                    for (let card of result.cards) {
                        if (card.willBeDestroyed("discardPile", player, event)) {
                            card.selfDestroy(event);
                        }
                    }
                }
                //就算是vcard也应该用lose处理
                /*
                result?.vcards?.forEach(card => {
                    player.removeVirtualEquip(card);
                });
                */
                //然后处理每一张装备牌的装备
                event.vcards = [];
                await handleEquip(event.card);
                //如果event.card是实体牌，改为虚拟牌
                if (get.itemtype(event.card) == "card") {
                    event.card = event.card[event.card.cardSymbol];
                }
                if (event.updatePile) {
                    game.updateRoundNumber();
                }
            },
            async replaceEquipContent(event, trigger, player) {
                let vcards = [];
                vcards.push(event.card[event.card.cardSymbol] ? event.card[event.card.cardSymbol] : get.autoViewAs(event.card, void 0, false));
                const specializedVCards = [],
                    normalVCards = [];
                const replacedCards = [];
                vcards.forEach(card => {
                    const info = get.info(card, false);
                    (info?.customSwap ? specializedVCards : normalVCards).push(card);
                });
                specializedVCards.forEach(card => {
                    const info = get.info(card, false);
                    replacedCards.addArray(player.getVCards("e", card => info.customSwap(card)));
                });
                const types = normalVCards.reduce((types, card) => {
                    return types.concat(get.subtypes(card, false));
                }, []);
                if (types.length > 0) {
                    const slots = types,
                        slotsx = [];
                    if (get.is.mountCombined()) {
                        slots.forEach(type => {
                            if (type == "equip3" || type == "equip4") {
                                slotsx.add("equip3_4");
                            } else {
                                slotsx.add(type);
                            }
                        });
                    } else {
                        slotsx.addArray(slots);
                    }
                    slotsx.sort();
                    for (const slot of slotsx) {
                        let left = player.xinxgetEquipLimit(),
                            lose = Math.min(left, normalVCards.length);
                        let result;
                        if (lose <= 0) {
                            continue;
                        } else {
                            const cards = player.getVCards("e").filter(card => {
                                return !replacedCards.includes(card) && lib.filter.canBeReplaced(card, player);
                            });
                            if (cards.length > 0) {
                                if (lose >= left) {
                                    result = { bool: true, links: cards };
                                } else if (cards.length > left - lose) {
                                    var source = event.source,
                                        num = cards.length - (left - lose);
                                    if (!source || !source.isIn()) {
                                        source = player;
                                    }
                                    const chooseEvent = source
                                        .chooseButton(["选择替换掉" + get.cnNumber(num) + "张装备牌", [cards, "vcard"]], true, [1, num]);
                                    result = await chooseEvent.forResult();
                                }
                            }
                        }
                        if (result?.links) {
                            replacedCards.addArray(result.links);
                        }
                    }
                }
                event.result = {
                    vcards: replacedCards,
                    cards: player.getCards("e", i => replacedCards.includes(i[i.cardSymbol])),
                };
            },
            ai: {
                effect: {
                    target(card, player, target) {
                        if (!target.xinxhasEquipType()) return;
                        if (player == target && get.type(card) == "equip") {
                            const cards = target.getVCards("e").filter(card => {
                                return lib.filter.canBeReplaced(card, target);
                            });
                            if (target.xinxgetEquipLimit() >= cards.length + 1) return;
                            if (cards.some(cardx => cardx.name == card.name)) {
                                return 0;
                            }
                            if (cards.every(cardx => get.equipValue(card) <= get.equipValue(cardx))) {
                                return 0;
                            }
                        }
                    },
                },
            }
        },
        xinxequip: {
            mod: {
                maxEquipBase(player, num) {
                    const info = player.storage?.xinxequip;
                    if (typeof info != "number") return;
                    return num + info;
                },
            },
        },
        _xinx_autoswap: {
            firstDo: true,
            trigger: {
                player: [
                    /* "phaseBegin", */
                    "playercontrol",
                    "chooseToUseBegin",
                    "chooseToRespondBegin",
                    "chooseToDiscardBegin",
                    "chooseToCompareBegin",
                    "chooseButtonBegin",
                    "chooseButtonTargetBegin",
                    "chooseCardBegin",
                    "chooseTargetBegin",
                    "chooseCardTargetBegin",
                    "chooseControlBegin",
                    "chooseBoolBegin",
                    "choosePlayerCardBegin",
                    "discardPlayerCardBegin",
                    "gainPlayerCardBegin",
                    "chooseToMoveBegin",
                    "chooseToMove_newBegin",
                    "chooseToPlayBeatmapBegin",
                    "chooseToGiveBegin",
                ],
            },
            forced: true,
            priority: 100,
            forceDie: true,
            popup: false,
            filter: function (event, player) {
                if (!game.getExtensionConfig("永夜之境", "autoSwap"))
                    return false;
                if (event.autochoose && event.autochoose()) return false;
                if (lib.filter.wuxieSwap(event)) return false;
                if (_status.auto || player.isUnderControl(true))
                    return false;
                if (game.getExtensionConfig("永夜之境", "autoSwapSetting") == "all") {
                    return true;
                }
                if ((game.getExtensionConfig("永夜之境", "autoSwapSetting") == "onlyRealFriend" && player.isFriendsOf(game.me))) {
                    return true;
                }
                if (game.getExtensionConfig("永夜之境", "autoSwapSetting") == "onlyFriend" && get.attitude(game.me, player) > 0) {
                    return true;
                }
            },
            content: function () {
                game.swapPlayerAuto(player);
            },
        },

    });

    Object.assign(lib.element.player, {
        xinxgetEquipLimit() {
            var num = 6;
            num = game.checkMod(this, num, "maxEquipBase", this);
            num = game.checkMod(this, num, "maxEquip", this);
            num = game.checkMod(this, num, "maxEquipFinal", this);
            return Math.max(0, num);
        },
        xinxexpandEquip() {
            var next = game.createEvent("xinxexpandEquip");
            next.player = this;
            next.num = 1;
            for (var i = 0; i < arguments.length; i++) {
                if (typeof arguments[i] === "number") {
                    next.num = arguments[i];
                }
            }
            next.setContent("xinxexpandEquip");
            return next;
        },
        xinxcontractEquip() {
            var next = game.createEvent("xinxcontractEquip");
            next.player = this;
            next.num = 1;
            for (var i = 0; i < arguments.length; i++) {
                if (typeof arguments[i] === "number") {
                    next.num = arguments[i];
                }
            }
            next.setContent("xinxcontractEquip");
            return next;
        },
        xinxhasEquipType() {
            return this.hasSkill("xinxduoyi") || this.hasSkill("xinxequip");
        },
        //获得一个勾玉：体力上限与体力同时+1（独立事件，可与本体loseHp等事件一样被await/触发时机）
        addxGouyu(num) {
            var next = game.createEvent("addxGouyu");
            next.player = this;
            next.num = (typeof num === "number") ? num : 1;
            next.setContent("addxGouyu");
            return next;
        },
        //将候选真牌复制为手牌区假牌，通过原生 chooseToUse 选牌并使用真牌（详见 source/js/fakeCardSync.js）
        xinxChooseToUseFakeCards(options) {
            return chooseToUseFakeCards(this, options);
        },
    });
    Object.assign(lib.element.content, {
        async xinxexpandEquip(event, trigger, player) {
            const num = event.num;
            player.addSkill("xinxequip");
            var info = player.storage;
            if (typeof info.xinxequip != "number") {
                info.xinxequip = 0;
            }
            info.xinxequip += num;
            game.log(player, "的装备上限", "#y+" + num);
            player.update();
        },
        async xinxcontractEquip(event, trigger, player) {
            const num = event.num;
            player.addSkill("xinxequip");
            var info = player.storage;
            if (typeof info.xinxequip != "number") {
                info.xinxequip = 0;
            }
            info.xinxequip -= num;
            game.log(player, "的装备上限", "#y-" + num);
            player.update();
            let cards = player.getCards("e");
            let replacedCards = [];
            let left = player.xinxgetEquipLimit(),
                lose = cards.length - left;
            if (left == 0) {
                const next = game.createEvent("xinxcontractEquipAll");
                next.player = player;
                next.setContent("emptyEvent");
                await next;
            }
            if (lose <= 0) {
                return;
            }
            else if (lose > 0 && cards.length == 1) {
                replacedCards.addArray(cards);
            } else if (lose > 0) {
                const result = await player
                    .chooseButton(["选择" + get.cnNumber(num) + "张装备牌置入弃牌堆", cards], lose, true)
                    .forResult();
                if (result?.bool) {
                    replacedCards.addArray(result.links);
                }
            }
            if (replacedCards.length > 0) {
                await player.loseToDiscardpile(replacedCards);
            }
        },
        //获得勾玉
        async addxGouyu(event, trigger, player) {
            const { num } = event;
            if (num <= 0) {
                event._triggered = null;
                return;
            }
            if (lib.config.background_audio) {
                game.playAudio("effect", "recover");
            }
            game.broadcast(() => {
                if (lib.config.background_audio) {
                    game.playAudio("effect", "recover");
                }
            });
            game.broadcastAll(player2 => {
                if (lib.config.animation && !lib.config.low_performance) {
                    player2.$recover();
                }
            }, player);
            player.$damagepop(num, "wood");
            game.log(player, `获得了${get.cnNumber(num)}个勾玉`);
            event.originalHp = player.getHp();
            event.originalMaxHp = player.maxHp;
            player.maxHp += num;
            event.changedMaxHp = player.maxHp - event.originalMaxHp;
            event.changedHp = 0;
            player.update();
            player.changeHp(num, false);
        },
    });

    // ============================================================================
    // 瞬逝技标签封装（shunshiSkill: true）
    // 规则：发动后失去本技能（由 globalskill.js 的 _xinx_shunshiSkill 统一处理），
    //      同名技能可独立存在（重复获得时自动生成独立克隆技能 ID，互不干扰）。
    // ============================================================================
    get.is.shunshiSkill = function (skill, player) {
        const info = get.info(skill);
        if (!info) return false;
        const { shunshiSkill } = info;
        if (typeof shunshiSkill === "function") {
            return Boolean(shunshiSkill(skill, player));
        }
        return Boolean(shunshiSkill);
    };

    if (typeof get.skillCategoriesOf === "function" && !get.skillCategoriesOf._xinxShunshiWrapped) {
        const origSkillCategoriesOf = get.skillCategoriesOf;
        const wrappedSkillCategoriesOf = function (skill, player) {
            const list = origSkillCategoriesOf.apply(this, arguments);
            if (get.is.shunshiSkill(skill, player)) {
                list.add("瞬逝技");
            }
            return list;
        };
        wrappedSkillCategoriesOf._xinxShunshiWrapped = true;
        get.skillCategoriesOf = wrappedSkillCategoriesOf;
    }

    game.xinxShunshi = {
        /** 获取瞬逝技的原始模板技能 ID */
        getBaseSkill(skill) {
            return lib.skill[skill]?.shunshiBase || skill;
        },
        /** 获取角色当前拥有的某个瞬逝技的所有独立实例 ID 列表 */
        getInstances(player, skill) {
            if (!player || typeof skill !== "string") return [];
            const base = this.getBaseSkill(skill);
            return player.getSkills(true, false, false).filter(s => this.getBaseSkill(s) === base);
        },
        /** 为瞬逝技创建并全端广播一个独立的新技能实例 ID */
        createClone(skill) {
            const baseSkill = this.getBaseSkill(skill);
            if (!lib.skill[baseSkill]) return skill;
            _status._xinxShunshiSeq = (_status._xinxShunshiSeq || 0) + 1;
            let seq = _status._xinxShunshiSeq;
            let cloneId = `${baseSkill}__shunshi_${seq}`;
            while (lib.skill[cloneId]) {
                seq = ++_status._xinxShunshiSeq;
                cloneId = `${baseSkill}__shunshi_${seq}`;
            }
            game.broadcastAll((newId, originId, orderSeq) => {
                const origin = lib.skill[originId];
                if (!origin || lib.skill[newId]) return;
                const cloneInfo = Object.assign({}, origin);
                delete cloneInfo.sourceSkill;
                delete cloneInfo._priority;
                cloneInfo.shunshiBase = originId;
                // 微小优先级递减，避免多个同名瞬逝技同时机触发时弹出多个同名“选择下一个触发的技能”按钮
                cloneInfo.priority = (typeof origin.priority === "number" ? origin.priority : 0) - orderSeq * 1e-6;
                if (origin.audio !== false) {
                    cloneInfo.audio = originId;
                }
                if (origin.intro && typeof origin.intro === "object") {
                    cloneInfo.intro = Object.assign({}, origin.intro);
                }
                if (origin.subSkill && typeof origin.subSkill === "object") {
                    const newSub = {};
                    for (const key of Object.keys(origin.subSkill)) {
                        const subDef = Object.assign({}, origin.subSkill[key]);
                        delete subDef.sourceSkill;
                        delete subDef._priority;
                        newSub[key] = subDef;
                    }
                    cloneInfo.subSkill = newSub;
                }
                if (origin.group) {
                    const prefix = `${originId}_`;
                    const mapGroup = g => (typeof g === "string" && g.startsWith(prefix) ? `${newId}_${g.slice(prefix.length)}` : g);
                    cloneInfo.group = Array.isArray(origin.group) ? origin.group.map(mapGroup) : mapGroup(origin.group);
                }
                lib.skill[newId] = cloneInfo;
                if (lib.translate[originId] !== undefined) lib.translate[newId] = lib.translate[originId];
                if (lib.translate[`${originId}_info`] !== undefined) lib.translate[`${newId}_info`] = lib.translate[`${originId}_info`];
                if (lib.translate[`${originId}_append`] !== undefined) lib.translate[`${newId}_append`] = lib.translate[`${originId}_append`];
                if (lib.translate[`${originId}_bg`] !== undefined) lib.translate[`${newId}_bg`] = lib.translate[`${originId}_bg`];
                if (typeof lib.dynamicTranslate[originId] === "function") {
                    lib.dynamicTranslate[newId] = (player, skillName) => lib.dynamicTranslate[originId](player, skillName);
                }
                game.finishSkill(newId);
            }, cloneId, baseSkill, seq);
            return cloneId;
        },
        /** 解析待获得的技能列表：若瞬逝技已存在或在列表内重复，自动分配独立克隆 ID */
        resolveAddList(player, list, ignoreOwned = []) {
            const owned = new Set(player.getSkills(true, false, false));
            for (const s of ignoreOwned) owned.delete(s);
            const allocated = new Set();
            return list.map(skill => {
                if (typeof skill !== "string" || !get.is.shunshiSkill(skill, player)) {
                    return skill;
                }
                if (!owned.has(skill) && !allocated.has(skill)) {
                    allocated.add(skill);
                    return skill;
                }
                const base = this.getBaseSkill(skill);
                if (!owned.has(base) && !allocated.has(base)) {
                    allocated.add(base);
                    return base;
                }
                const cloneId = this.createClone(base);
                allocated.add(cloneId);
                return cloneId;
            });
        },
    };

    lib.element.player.getShunshiSkills = function (skill) {
        return game.xinxShunshi.getInstances(this, skill);
    };

    if (typeof lib.element.player.changeSkills === "function" && !lib.element.player.changeSkills._xinxShunshiWrapped) {
        const origChangeSkills = lib.element.player.changeSkills;
        const wrappedChangeSkills = function (addSkill = [], removeSkill = [], popup = true) {
            if (Array.isArray(addSkill) && addSkill.some(s => typeof s === "string" && get.is.shunshiSkill(s, this))) {
                const ignoreOwned = Array.isArray(removeSkill) ? removeSkill : [];
                addSkill = game.xinxShunshi.resolveAddList(this, addSkill, ignoreOwned);
            }
            return origChangeSkills.call(this, addSkill, removeSkill, popup);
        };
        wrappedChangeSkills._xinxShunshiWrapped = true;
        lib.element.player.changeSkills = wrappedChangeSkills;
    }

    if (typeof lib.element.player.addSkill === "function" && !lib.element.player.addSkill._xinxShunshiWrapped) {
        const origAddSkill = lib.element.player.addSkill;
        const wrappedAddSkill = function (skill, checkConflict, nobroadcast, addToSkills) {
            if (!addToSkills && typeof skill === "string" && get.is.shunshiSkill(skill, this) && this.getSkills(true, false, false).includes(skill)) {
                const cloneId = game.xinxShunshi.createClone(skill);
                return origAddSkill.call(this, cloneId, checkConflict, nobroadcast, addToSkills);
            }
            return origAddSkill.call(this, skill, checkConflict, nobroadcast, addToSkills);
        };
        wrappedAddSkill._xinxShunshiWrapped = true;
        lib.element.player.addSkill = wrappedAddSkill;
    }

    if (typeof lib.element.player.addTempSkill === "function" && !lib.element.player.addTempSkill._xinxShunshiWrapped) {
        const origAddTempSkill = lib.element.player.addTempSkill;
        const wrappedAddTempSkill = function (skill, expire, checkConflict) {
            if (typeof skill === "string" && get.is.shunshiSkill(skill, this) && this.getSkills(true, false, false).includes(skill)) {
                const cloneId = game.xinxShunshi.createClone(skill);
                return origAddTempSkill.call(this, cloneId, expire, checkConflict);
            }
            return origAddTempSkill.call(this, skill, expire, checkConflict);
        };
        wrappedAddTempSkill._xinxShunshiWrapped = true;
        lib.element.player.addTempSkill = wrappedAddTempSkill;
    }

    if (typeof lib.element.player.addTempSkills === "function" && !lib.element.player.addTempSkills._xinxShunshiWrapped) {
        const origAddTempSkills = lib.element.player.addTempSkills;
        const wrappedAddTempSkills = function (skillsToAdd, expire) {
            if (typeof skillsToAdd === "string") skillsToAdd = [skillsToAdd];
            if (Array.isArray(skillsToAdd) && skillsToAdd.some(s => typeof s === "string" && get.is.shunshiSkill(s, this))) {
                skillsToAdd = game.xinxShunshi.resolveAddList(this, skillsToAdd);
            }
            return origAddTempSkills.call(this, skillsToAdd, expire);
        };
        wrappedAddTempSkills._xinxShunshiWrapped = true;
        lib.element.player.addTempSkills = wrappedAddTempSkills;
    }

    if (typeof lib.element.player.addAdditionalSkill === "function" && !lib.element.player.addAdditionalSkill._xinxShunshiWrapped) {
        const origAddAdditionalSkill = lib.element.player.addAdditionalSkill;
        const wrappedAddAdditionalSkill = function (skill, skillsToAdd, keep) {
            if (typeof skillsToAdd === "string") skillsToAdd = [skillsToAdd];
            if (Array.isArray(skillsToAdd) && skillsToAdd.some(s => typeof s === "string" && get.is.shunshiSkill(s, this))) {
                const removing = !keep ? this.getRemovableAdditionalSkills(skill) : [];
                skillsToAdd = game.xinxShunshi.resolveAddList(this, skillsToAdd, removing);
            }
            return origAddAdditionalSkill.call(this, skill, skillsToAdd, keep);
        };
        wrappedAddAdditionalSkill._xinxShunshiWrapped = true;
        lib.element.player.addAdditionalSkill = wrappedAddAdditionalSkill;
    }

    //叠置牌机制的封装函数（触发逻辑在 globalskill.js 的 _xinxqp_diezhi 全局技能）。
    //叠置数据：牌 storage.xinxqp_stack（叠置列表）、storage.xinxqp_master（叠置归属）；
    //壳牌 gaintag 中 "xinxqp:" 前缀载荷为断线重连的数据通道。
    //授予叠置能力的技能：init 中调用 lib.skill._xinxqp_diezhi.install()，效果里调用 game.xinxqp.stackOn(player, base, tops)
    game.xinxqp = {
        //读取壳牌（底牌）上的叠置列表（从下到上的叠置顺序；自动初始化空数组）
        getStack(card) {
            if (!card?.storage) return [];
            if (!Array.isArray(card.storage.xinxqp_stack)) card.storage.xinxqp_stack = [];
            return card.storage.xinxqp_stack;
        },
        //============查询接口（技能与结算统一从这里读叠置数据，勿直接摸 storage）============
        //是否为带叠置的壳牌（底牌）
        isShell(card) {
            return card?.storage?.xinxqp_stack?.length > 0;
        },
        //叠置数量（card非壳牌时为0）
        countStack(card) {
            return card?.storage?.xinxqp_stack?.length || 0;
        },
        //最上方（最后叠置）的一张叠置牌；无叠置时返回null
        getTopCard(card) {
            const stack = this.getStack(card);
            return stack[stack.length - 1] || null;
        },
        //最下方底牌：card本身是壳牌时返回自身；card是叠置牌（或任意牌）时反查其所属壳牌（含装备区），找不到返回null
        getBase(card) {
            if (!card) return null;
            if (this.isShell(card)) return card;
            for (const player of game.players) {
                for (const hand of player.getCards("he")) {
                    if (this.getStack(hand).includes(card)) return hand;
                }
            }
            return null;
        },
        //玩家的手牌/装备区壳牌的剩余实体牌中，是否存在指定牌名（含关联nature）的牌（供hiddenCard/inpileVCardList过滤用）
        hasStackName(player, name, nature) {
            return player.getCards("he").some(shell =>
                this.getStack(shell).some(card => get.name(card) == name && (get.nature(card) || "") == (nature || ""))
            );
        },
        //获取叠置整体中的实体牌：
        //默认返回 [最下方底牌, ...叠置牌]（叠置牌按从下到上的叠置顺序）；
        //options.includeBase为false时只返回叠置牌；card可为壳牌或其叠置牌（内部自动定位底牌）；非有效叠置返回[]
        getAllCards(card, options) {
            const base = this.getBase(card);
            if (!base) return [];
            const stack = this.getStack(base).slice();
            if (options?.includeBase === false) return stack;
            return [base, ...stack];
        },
        //互换壳牌与其叠置中的一张实体牌的位置：stackCard成为新底牌（进入原底牌所在位置），原底牌降为叠置牌（进入ui.special最下层）
        //用于"将叠置牌当作其剩余实体牌使用/打出"类技能（如回廊）：互换后照常使用/打出新底牌即可，物理牌流与描述完全一致
        //成功返回true；shell非有效壳牌、stackCard不在其叠置中时返回false
        swapBase(player, shell, stackCard) {
            if (!this.isShell(shell) || !stackCard) return false;
            const stack = this.getStack(shell);
            const idx = stack.indexOf(stackCard);
            if (idx < 0) return false;
            //新叠置序列：原底牌放最下层（贴近新底牌），其余保持相对顺序
            const rest = stack.slice();
            rest.splice(idx, 1);
            rest.unshift(shell);
            //记录壳牌原位置：手牌区壳牌换到原槽位；装备区壳牌需按失去装备清理（否则装备技会残留在场）
            const parentNode = shell.parentNode;
            const nextNode = shell.nextSibling;
            const isEquip = player.getCards("e").includes(shell);
            const VEquip = isEquip ? shell[shell.cardSymbol] : null;
            //原底牌降级为叠置牌：清壳牌痕迹→移入暂存区→标归属
            this.clearShell(shell);
            shell.goto(ui.special);
            if (!game.online) shell.storage.xinxqp_master = player;
            //装备区壳牌已移出，同步移除其虚拟装备并刷新装备技
            if (VEquip) player.removeVirtualEquip(VEquip);
            //新底牌接管叠置：手牌壳牌换回原槽位，装备区壳牌的新底牌先入手牌（随后由使用/打出结算失去）
            stackCard.fix();
            const handNode = [player.node.handcards1, player.node.handcards2].includes(parentNode) ? parentNode : player.node.handcards1;
            if (nextNode && nextNode.parentNode === handNode) {
                handNode.insertBefore(stackCard, nextNode);
            } else if (!nextNode && parentNode === handNode) {
                handNode.appendChild(stackCard);
            } else {
                handNode.insertBefore(stackCard, handNode.firstChild);
            }
            stackCard.storage.xinxqp_stack = rest;
            //录像：旧壳牌清空+新壳牌载入；syncShell负责载荷/联机同步/刷新显示
            game.addVideo("skill", player, ["_xinxqp_diezhi", [shell.cardid, []]]);
            this.syncShell(player, stackCard);
            return true;
        },
        //============事件取数（失去叠置牌时从lose/loseAsync事件中取数据）============
        //解析壳牌gaintag中的"xinxqp:"载荷 → [suit, number, name, nature, cardid] 列表（非载荷返回[]）
        parsePayload(payload) {
            if (typeof payload != "string" || !payload.startsWith("xinxqp:")) return [];
            //"xinxqp:"前缀长度为7，slice(7)去除前缀（此前slice(6)会把冒号带进花色字段）
            return payload.slice(7).split("|").map(seg => seg.split(",")).filter(info => info.length >= 5);
        },
        //按cardid反查实体牌（lib.cardOL为引擎的cardid→牌对象映射，牌在任何区域都能查到）
        getCardsByIds(ids) {
            return (ids || []).map(id => lib.cardOL?.[id]).filter(card => card);
        },
        //获取一次失去事件中，所失去壳牌上的叠置实体牌（默认不含底牌）：
        //①storage未清（收回机制未先执行）：直接读壳牌storage；
        //②已被收回机制清理：读lose结算存档gaintag_map中的载荷，按cardid经lib.cardOL反查实体牌（无论牌被收回手牌还是留在ui.special）；
        //③使用/打出壳牌：沿事件祖先链读useCard/respond的xinxqp_stash暂存（仅当失去的牌就是该壳牌本体时计入）
        //覆盖手牌与装备区（hs+es）；options.includeBase为true时，每张底牌插在其叠置牌之前返回（[底牌,...叠置牌,底牌2,...]）
        getLostStackCards(event, player, options) {
            const evt = event.name == "loseAsync" ? event.getl?.(player) : event;
            const hs = (evt?.hs || []).concat(evt?.es || []);
            const gaintag_map = evt?.gaintag_map || {};
            const cards = [];
            for (const shell of hs) {
                let stack = null;
                if (this.isShell(shell)) {
                    stack = this.getStack(shell);
                } else {
                    const payload = (gaintag_map[shell.cardid] || []).find(
                        tag => typeof tag == "string" && tag.startsWith("xinxqp:")
                    );
                    if (payload) stack = this.getCardsByIds(this.parsePayload(payload).map(info => info[4]));
                }
                if (stack?.length) {
                    if (options?.includeBase) cards.push(shell);
                    cards.addArray(stack);
                }
            }
            let anc = event;
            while (anc) {
                if (anc.xinxqp_stash?.length) {
                    if ((anc.cards || []).some(c => hs.includes(c))) {
                        if (options?.includeBase) cards.addArray(anc.cards.filter(c => hs.includes(c)));
                        cards.addArray(anc.xinxqp_stash);
                    }
                    break;
                }
                anc = anc.parent;
            }
            return cards;
        },
        //向上偏移的实色阴影，模拟卡牌层叠
        stackShadows: [
            "0 -3px 0 #bdbdbd",
            "0 -3px 0 #bdbdbd, 0 -6px 0 #9e9e9e",
            "0 -3px 0 #bdbdbd, 0 -6px 0 #9e9e9e, 0 -9px 0 #7f7f7f",
            "0 -3px 0 #bdbdbd, 0 -6px 0 #9e9e9e, 0 -9px 0 #7f7f7f, 0 -12px 0 #606060",
        ],
        //重写壳牌gaintag标签：隐藏"xinxqp:"载荷，显示"叠置×N"与原有标签
        refreshGaintag(card, num) {
            if (!card?.node?.gaintag) return;
            const list = (card.gaintag || []).filter(tag => !String(tag).startsWith("xinxqp:"));
            let str = "";
            for (let i = 0; i < list.length; i++) {
                const tag = list[i];
                let trans = get.translation(tag);
                if (trans == tag && tag.startsWith("eternal_")) trans = get.translation(tag.slice(8));
                if (trans != "invisible") str += trans + (i < list.length - 1 ? " " : "");
            }
            if (num > 0) str += (str ? " " : "") + "叠置×" + num;
            card.node.gaintag.innerHTML = str;
        },
        //显示层兜底（幂等安装）：包装Card.addGaintag与右键详情get.nodeintro
        installUI() {
            const proto = lib.element.Card?.prototype || lib.element.card?.prototype;
            if (proto && !proto._xinxqp_addGaintag) {
                proto._xinxqp_addGaintag = proto.addGaintag;
                proto.addGaintag = function (gaintag) {
                    const result = proto._xinxqp_addGaintag.apply(this, arguments);
                    const tags = this.gaintag || [];
                    const payload = tags.find(tag => typeof tag == "string" && tag.startsWith("xinxqp:"));
                    //仅按storage实时叠置数显示；载荷只负责被隐藏，不据此补标签（引擎lose结算会剥离并暂存载荷，
                    //若按载荷补标签，叠置收回后残留的"叠置×N"会跟着牌进入获得者手牌区）
                    if (payload || this.storage?.xinxqp_stack?.length) {
                        game.xinxqp.refreshGaintag(this, this.storage?.xinxqp_stack?.length || 0);
                    }
                    return result;
                };
            }
            //右键详情：屏蔽此牌标签中的 xinxqp: 载荷，保留底牌原生介绍，并在下方以实体小卡面展示叠置牌
            if (typeof get.nodeintro === "function" && !get.nodeintro._xinxqp_wrapped) {
                const originNodeintro = get.nodeintro;
                const wrappedNodeintro = function (node, ...args) {
                    const restored = [];
                    if (node?.classList?.contains("card")) {
                        const targets = [node];
                        const linked = node.relatedCard || node.link;
                        if (linked && linked !== node) targets.push(linked);
                        for (const t of targets) {
                            if (Array.isArray(t.gaintag) && t.gaintag.some(tag => String(tag).startsWith("xinxqp:"))) {
                                restored.push([t, t.gaintag]);
                                t.gaintag = t.gaintag.filter(tag => !String(tag).startsWith("xinxqp:"));
                            }
                        }
                    }
                    let uiintro;
                    try {
                        uiintro = originNodeintro.call(this, node, ...args);
                    } finally {
                        for (const [t, orig] of restored) {
                            t.gaintag = orig;
                        }
                    }
                    if (!uiintro || !node?.classList?.contains("card")) return uiintro;
                    const card = node.relatedCard || node.link || node;
                    const stack = card?.storage?.xinxqp_stack;
                    if (!stack?.length) return uiintro;
                    //观战或非己方控制的手牌不泄露暗牌叠置明细
                    const pos = get.position(card);
                    if (ui.arena?.classList?.contains("observe") && pos === "h") return uiintro;
                    if (pos === "h") {
                        const owner = get.owner(card);
                        if (owner && !owner.isUnderControl?.(true) && !card.isShown?.()) return uiintro;
                    }
                    if (uiintro.querySelector?.(".xinxqp-intro-section")) return uiintro;
                    const section = ui.create.div(".xinxqp-intro-section");
                    const header = ui.create.div(".xinxqp-intro-header", section);
                    header.innerHTML = `<span class="xinxqp-intro-header-title">叠置牌<span class="xinxqp-intro-count">共 ${stack.length} 张</span></span><span class="xinxqp-intro-order-hint">自下而上</span>`;
                    uiintro.add(section);
                    uiintro.addSmall(stack);
                    try {
                        const containers = uiintro.querySelectorAll(".buttons.smallzoom");
                        const lastBox = containers[containers.length - 1];
                        if (lastBox) {
                            lastBox.classList.add("xinxqp-intro-cards");
                            const buttons = lastBox.querySelectorAll(".button.card");
                            buttons.forEach((btn, idx) => {
                                btn.classList.add("xinxqp-intro-card-wrap");
                                const tag = document.createElement("div");
                                tag.className = "xinxqp-intro-card-index";
                                tag.textContent = String(idx + 1);
                                btn.appendChild(tag);
                            });
                        }
                    } catch {}
                    uiintro.add(
                        ui.create.div(
                            ".xinxqp-intro-rule",
                            "失去叠置牌后收回剩余牌；若为使用或打出而失去，可使用剩余牌并收回未使用的牌。"
                        )
                    );
                    return uiintro;
                };
                wrappedNodeintro._xinxqp_wrapped = true;
                get.nodeintro = wrappedNodeintro;
            }
        },
        //刷新一名角色手牌/装备区的叠置显示（堆叠阴影、标签；右键详情由 installUI 的 get.nodeintro 接管）
        refreshVisual(player) {
            if (!player?.node?.handcards1) return;
            for (const container of [player.node.handcards1, player.node.handcards2, player.node.equips]) {
                if (container?.cardMod?._xinxqp_diezhi) delete container.cardMod._xinxqp_diezhi;
            }
            for (const card of player.getCards("he")) {
                const num = card.storage?.xinxqp_stack?.length || 0;
                this.refreshGaintag(card, num);
                card.style.boxShadow = num ? this.stackShadows[Math.min(num, this.stackShadows.length) - 1] : "";
            }
        },
        //清除一枚壳牌的全部叠置痕迹（storage、载荷gaintag、视觉）
        clearShell(shell) {
            if (!shell) return;
            if (shell.storage) delete shell.storage.xinxqp_stack;
            if (Array.isArray(shell.gaintag)) {
                const rest = shell.gaintag.filter(tag => !String(tag).startsWith("xinxqp:"));
                //无条件重写显示：引擎lose结算会先剥离载荷gaintag（数组前后长度相等），
                //若因此短路跳过addGaintag，此前被包装重新写回的"叠置×N"将残留在显示层
                shell.addGaintag(rest);
            } else if (shell.node?.gaintag) {
                shell.node.gaintag.innerHTML = "";
            }
            if (shell.style?.boxShadow) shell.style.boxShadow = "";
        },
        //叠置变动后：录像记录+宿主载荷维护+联机同步+本地刷新
        syncShell(player, shell) {
            //自愈兜底（幂等）：确保addGaintag与nodeintro包装已安装，防止载荷被引擎重渲染时原样显示成乱码
            this.installUI();
            const stack = this.getStack(shell);
            game.addVideo("skill", player, ["_xinxqp_diezhi", [shell.cardid, get.cardsInfo(stack)]]);
            if (!game.online) {
                //宿主侧将叠置编码进壳牌gaintag：手牌gaintag随getState序列化，是断线重连的数据通道
                const gts = (shell.gaintag || []).filter(tag => !String(tag).startsWith("xinxqp:"));
                if (stack.length) {
                    gts.push("xinxqp:" + stack.map(card => [card.suit, card.number, card.name, card.nature || "", card.cardid].join(",")).join("|"));
                }
                shell.addGaintag(gts);
            }
            game.broadcastAll(function (player, shell, stack) {
                game.xinxqp.installUI();
                shell.storage.xinxqp_stack = stack;
                game.xinxqp.refreshVisual(player);
            }, player, shell, stack);
        },
        //清除壳牌并同步所有客户端
        broadcastClear(player, shells) {
            for (const shell of shells) {
                game.addVideo("skill", player, ["_xinxqp_diezhi", [shell.cardid, []]]);
            }
            game.broadcastAll(function (player, shells) {
                for (const shell of shells) {
                    game.xinxqp.clearShell(shell);
                }
                game.xinxqp.refreshVisual(player);
            }, player, shells);
        },
        //整体并入：将壳牌top连同其叠置一起叠加到base上（不分解、不收回）
        mergeShell(player, base, top) {
            const topStack = this.getStack(top);
            if (!topStack.length) return;
            this.getStack(base).push(top, ...topStack.splice(0));
            this.clearShell(top);
            game.addVideo("skill", player, ["_xinxqp_diezhi", [top.cardid, []]]);
            this.syncShell(player, base);
            game.broadcastAll(function (player, top) {
                game.xinxqp.clearShell(top);
                game.xinxqp.refreshVisual(player);
            }, player, top);
        },
        //核心操作：将tops按选择顺序叠置于base上（并入壳牌原有叠置→移入ui.special暂存→标记归属→登记→同步）
        async stackOn(player, base, tops) {
            //先整体并入所选壳牌自带的叠置（不分解收回，避免lose分支按离手处理）
            for (const top of tops) {
                if (Array.isArray(top.storage?.xinxqp_stack) && top.storage.xinxqp_stack.length) {
                    this.mergeShell(player, base, top);
                }
            }
            //牌可能来自任意角色的手牌/装备/判定区：按当前拥有者分组移入ui.special
            const groups = new Map();
            for (const top of tops) {
                const owner = get.owner(top) || player;
                if (!groups.has(owner)) groups.set(owner, []);
                groups.get(owner).push(top);
            }
            for (const [owner, cards] of groups.entries()) {
                owner.$give(cards, player, false);
                await owner.lose(cards, ui.special, "visible");
            }
            for (const top of tops) {
                if (!game.online) top.storage.xinxqp_master = player;
                if (!this.getStack(base).includes(top)) this.getStack(base).push(top);
                game.log(player, "将", top, "叠置于", base, "上");
            }
            this.syncShell(player, base);
        },
        //录像回放：按cardid恢复叠置
        video(player, info) {
            const shell = lib.cardOL?.[info?.[0]];
            if (!shell) return;
            shell.storage.xinxqp_stack = get.infoCards(info[1] || []);
            game.xinxqp.refreshVisual(player);
        },
        //断线重连：在玩家与手牌区重建完成后，依据壳牌gaintag载荷恢复叠置数据与显示
        rebuildAll() {
            for (const player of game.players) {
                for (const card of player.getCards("he")) {
                    const payload = (card.gaintag || []).find(tag => typeof tag == "string" && tag.startsWith("xinxqp:"));
                    if (!payload) continue;
                    const stack = [];
                    for (const info of this.parsePayload(payload)) {
                        const item = get.infoCard([info[0], parseInt(info[1]) || 0, info[2], info[3] || "", info[4]]);
                        if (get.itemtype(item) == "card") {
                            if (item.parentNode !== ui.special) item.goto(ui.special);
                            stack.push(item);
                        }
                    }
                    card.storage.xinxqp_stack = stack;
                }
                this.refreshVisual(player);
            }
        },
        //清除一名角色的全部叠置：壳牌（手牌/装备区）叠置与ui.special遗留牌收回手牌（授予技能被移除时调用）
        clearAll(player) {
            const shells = player.getCards("he").filter(card => card.storage?.xinxqp_stack?.length);
            const spare = Array.from(ui.special.childNodes).filter(card => card.storage?.xinxqp_master === player);
            for (const card of spare) delete card.storage.xinxqp_master;
            for (const shell of shells) {
                for (const card of shell.storage.xinxqp_stack) delete card.storage?.xinxqp_master;
                player.gain(shell.storage.xinxqp_stack, "gain2");
            }
            if (spare.length) player.gain(spare, "gain2");
            if (shells.length || spare.length) this.broadcastClear(player, shells);
        },
    };





    //召唤物的身份翻译键（summonMinion用），在扩展加载时统一注册一次
    lib.translate.xinx_mimi_identity ??= " ";
    lib.translate.xinx_mimi_identity2 ??= "召唤物";
    lib.translate.xinx_juequ_identity ??= " ";
    lib.translate.xinx_juequ_identity2 ??= "幻影";

    //公共召唤方法（迷迷/幻影等召唤物共用）：lib.element.player 即 Player.prototype
    //这里不包装原方法、可重复赋值，所以不需要安装守卫
    Object.assign(lib.element.player, {
        summonMinion(target, character, config) {
            return summonMinion(this, target, character, config);
        },
        //递归解析到第一个主人（没有主人时返回自己）
        getMinionMaster() {
            let current = this, guard = 0;
            while (current.xinx_master && guard++ < 10) {
                current = current.xinx_master;
            }
            return current;
        },
        //是否为随从（「唤灵」的迷迷、「攫取」的幻影等）
        isMinion() {
            return !!this.xinx_master;
        },
        //我名下的所有随从（含随从的随从，递归归到第一个主人）
        //storage是主索引（直接召唤的随从）；xinx_master兜底用于读档/存储丢失的情况
        //type可选：'mimi'（唤灵）、'juequ'（攫取幻影）；不传则返回全部
        getMinions(type) {
            const minions = [];
            const stored = this.storage.xinxkaituo_minions;
            if (Array.isArray(stored)) minions.addArray(stored);
            minions.addArray(game.players.filter(target => target.xinx_master && target.getMinionMaster() === this));
            const list = minions.filter(target => get.itemtype(target) == "player" && target.isIn()).unique();
            if (!type) return list;
            //老存档/未标记类型的随从按武将名兜底推断，避免升级后找不到自己的迷迷
            return list.filter(target => (target.storage?.xinx_minion_type || (target.name === "xinx_mimi" ? "mimi" : "juequ")) === type);
        },
        //我的第一只随从（优先直接召唤的那只）；传type则只在该类型里找，没有则返回undefined
        getMinion(type) {
            return this.getMinions(type)[0];
        },
    });

    //随从离场时使用的子技能（阵亡后移出游戏）与主人死亡清理子技能，均由xinxkaituo定义
    const MINION_EXIT_SKILL = "xinxkaituo_dead";
    const MINION_CLEAR_SKILL = "xinxkaituo_clear";

    /**
     * 公共召唤逻辑：在target的下家召唤一名character，并与player建立主从关系。
     * 「唤灵」的迷迷、「攫取」的幻影等都走这里，保证关系/身份/清理/登场事件只有一份实现。
     * 想让召唤物继承某名角色的武将，直接把character传成该角色的name即可。
     * 用法：await player.summonMinion(target, "xinx_mimi", { identity: "xinx_mimi_identity", draw: 4, type: "mimi" });
     * @param {Player} player 召唤者（主人）
     * @param {Player} target 召唤位置：新角色出现在其下家
     * @param {string} character 召唤物使用的武将名
     * @param {{identity?: string, draw?: number, type?: 'mimi'|'juequ'}} [config]
     *        identity为身份翻译键，draw为登场摸牌数，type为召唤物类型（缺省按武将名推断）
     * @returns {Promise<Player|null>} 召唤出的角色；失败返回null
     */
    async function summonMinion(player, target, character, config = {}) {
        const { identity = "xinx_mimi_identity", draw = 0, type } = config || {};
        //召唤物类型：mimi=「唤灵」的迷迷，juequ=「攫取」的幻影；缺省按武将名推断。
        //类型写进随从的storage，技能通过getMinion("mimi")/getMinions("juequ")精确取用，
        //避免“幻影复制的迷迷”和真正的迷迷被混为一谈。
        const minionType = type || (character === "xinx_mimi" ? "mimi" : "juequ");
        //随从可以再召唤随从（支持嵌套），归属统一由getMinionMaster递归到第一个主人
        //武将名与位置必须合法，否则会造出一个空武将/错位角色
        if (typeof character != "string" || !lib.character[character]) return null;
        if (get.itemtype(target) != "player" || !target.isIn()) return null;
        const fellow = await game.addPlayerOL(target, character, null, true, { source: player });
        if (get.itemtype(fellow) != "player") return null;
        //登记到主人的storage，便于主人死亡/失去技能时精确清理（顺手丢掉已离场的）
        const minions = (player.storage.xinxkaituo_minions || []).filter(current => get.itemtype(current) == "player" && current.isIn());
        minions.push(fellow);
        player.setStorage("xinxkaituo_minions", minions);
        //主人死亡时带走随从；不依赖主人是否拥有xinxkaituo
        player.addSkill(MINION_CLEAR_SKILL);
        //主从关系、身份、AI态度等表现必须各端一致
        game.broadcastAll(function (player, fellow, identity, minionType) {
            //召唤物类型（mimi/juequ）各端一致，技能按类型取自己的迷迷
            fellow.setStorage("xinx_minion_type", minionType);
            //主从关系：xinx_master只记“直接召唤者”，支持多级嵌套；
            //判定统一用getMaster递归解析到第一个主人
            const getMaster = function (current) {
                let guard = 0;
                while (current && current.xinx_master && guard++ < 10) {
                    current = current.xinx_master;
                }
                return current;
            };
            //判断当前是否正在结算“随从（迷迷/幻影等）的死亡”：
            //随从阵亡不参与胜负判定，否则单挑等模式会在随从被击杀时直接判胜。
            //注意不能只看_status.event.name——技能触发事件的name是"trigger"，
            //死亡阶段在triggername里，且随从被移出游戏时还会走removePlayerOL里的dieAfter。
            const isMinionDying = function () {
                //xinx_minion_dying是计数，支持主人死亡带走随从这类嵌套清理
                if (_status.xinx_minion_dying) return true;
                const dieNames = ["die", "dieBegin", "dieBefore", "dieAfter"];
                const isDieEvent = function (current) {
                    return !!current && (dieNames.includes(current.name) || dieNames.includes(current.triggername));
                };
                let guard = 0;
                //沿事件链向上找死亡事件，并检查死亡角色是否为随从
                for (let current = _status.event; current && guard++ < 60; current = current.parent) {
                    if (!isDieEvent(current)) continue;
                    for (const target of [current.player, current._trigger?.player]) {
                        if (target?.xinx_master) return true;
                    }
                }
                return false;
            };
            //沿用核心既有的“主从”字段，兼容其它扩展的友方/胜负判定
            fellow.xinx_master = player;
            fellow.zombieshibian = player;
            //身份跟随主人：各模式（身份局、无尽永夜的单挑等）是按identity统计敌人的，
            //随从若用独立的“召唤物”身份，敌方随从就统计不到，可能提前判胜
            fellow.identity = player.identity || identity;
            fellow.setIdentity();
            //用主人的头像填身份圈
            const bgImage = player.node?.avatar?.style?.backgroundImage;
            if (bgImage) {
                const matches = bgImage.matchAll(/url\(["']?([^"')]+)["']?\)/g);
                let onload = false;
                for (const match of matches) {
                    const src = match[1];
                    if (src) {
                        const testImg = new Image();
                        testImg.onload = function () {
                            if (onload) return;
                            onload = true;
                            const node = fellow.node.identity.firstChild;
                            node.innerHTML = "";
                            node.style.width = "30px";
                            node.style.height = "30px";
                            node.style.backgroundImage = `url('${src}')`;
                            node.style.backgroundSize = "cover"; // 图片铺满圆圈
                            node.style.backgroundPosition = "center"; // 居中显示
                            node.style.borderRadius = "50%";// 裁剪成圆形
                            node.style.boxShadow = "0 0 5px #000";
                        };
                        testImg.src = src;
                        if (onload) break;
                    }
                }
            }
            // 同步阵营和 AI 明暗状态
            if (fellow.ai) {
                fellow.ai.identity_mark = "finished";
                if (typeof player.ai?.shown === "number") {
                    fellow.ai.shown = player.ai.shown;
                }
            }
            if (typeof player.side == "boolean") {
                fellow.side = player.side;
            }
            //态度修正走官方钩子，不要全局改写get.attitude
            //递归到第一个主人后，同阵营一律视为友方
            fellow.ai.modAttitudeFrom = function (from, to) {
                const self = getMaster(from) || from;
                const other = getMaster(to) || to;
                if (other === self) return 114514;
                return get.attitude(self, other);
            };
            fellow.ai.modAttitudeTo = function (from, to, att) {
                const self = getMaster(from) || from;
                const other = getMaster(to) || to;
                if (other === self) return 7;
                return get.attitude(self, other);
            };
            //胜负判定补丁：随从阵亡时跳过胜负判定。
            //这里不能用_status里的“只装一次”标记——重开局会重置game.checkResult，
            //而标记还在，补丁就会静默失效（正是“杀死迷迷后直接判胜”的原因），
            //所以改用函数自身的标记判断，每次召唤时都确保补丁在位。
            if (typeof game.checkResult === "function" && !game.checkResult.xinx_minion_patch) {
                const origin_checkResult = game.checkResult;
                const checkResult = function () {
                    if (isMinionDying()) return;
                    // 永夜将临由 battleManager 自主接管单场战斗胜负与后续奖励/地图流转，严禁直接调用原生 game.over(true) 截断肉鸽循环
                    if (lib.config.mode !== "yyjl" && !_status.yyjlBattleActive) {
                        const me = game.me._trueMe || game.me;
                        if (game.players.filter(i => i !== me).every(i => getMaster(i) === getMaster(me))) {
                            game.over(true);
                        }
                    }
                    return origin_checkResult.apply(this, arguments);
                };
                checkResult.xinx_minion_patch = true;
                game.checkResult = checkResult;
            }
            if (typeof game.checkOnlineResult === "function" && !game.checkOnlineResult.xinx_minion_patch) {
                const origin_checkOnlineResult = game.checkOnlineResult;
                const checkOnlineResult = function (targetPlayer) {
                    if (isMinionDying()) return;
                    if (game.players.filter(i => i !== targetPlayer).every(i => getMaster(i) === getMaster(targetPlayer))) {
                        return true;
                    }
                    return origin_checkOnlineResult.apply(this, arguments);
                };
                checkOnlineResult.xinx_minion_patch = true;
                game.checkOnlineResult = checkOnlineResult;
            }
            //敌友判定补丁：全局只能装一次
            if (!_status.xinx_mimi_mechanic_installed) {
                _status.xinx_mimi_mechanic_installed = true;
                // “获取友军”逻辑：把同主人的角色视为友方
                if (typeof lib.element.player.getFriends === "function") {
                    const origin_getFriends = lib.element.player.getFriends;
                    const getFriends = function (func, includeDie) {
                        const current = this;
                        return [...origin_getFriends.apply(this, arguments), ...game[includeDie ? "filterPlayer2" : "filterPlayer"](target => getMaster(target) === getMaster(current))]
                            .filter(i => i !== current || func === true)
                            .unique()
                            .sortBySeat(current);
                    };
                    lib.element.player.getFriends = getFriends;
                    [...game.players, ...game.dead].forEach(i => (i.getFriends = getFriends));
                }
                // “是否为友军”判断
                if (typeof lib.element.player.isFriendOf === "function") {
                    const origin_isFriendOf = lib.element.player.isFriendOf;
                    const isFriendOf = function (target) {
                        if (getMaster(this) === getMaster(target)) return true;
                        return origin_isFriendOf.apply(this, arguments);
                    };
                    lib.element.player.isFriendOf = isFriendOf;
                    [...game.players, ...game.dead].forEach(i => (i.isFriendOf = isFriendOf));
                }
                // “获取敌军”逻辑：傀儡的敌人就是主人的敌人
                if (typeof lib.element.player.getEnemies === "function") {
                    const origin_getEnemies = lib.element.player.getEnemies;
                    const getEnemies = function (func, includeDie) {
                        const master = getMaster(this);
                        if (master !== this) {
                            //随从的敌人就是（递归后的）主人的敌人
                            return master.getEnemies(func, includeDie);
                        } else {
                            const current = this;
                            return [
                                ...origin_getEnemies.apply(this, arguments),
                                ...game[includeDie ? "filterPlayer2" : "filterPlayer"](target => {
                                    return origin_getEnemies.apply(this, arguments).includes(getMaster(target));
                                }),
                            ]
                                .filter(i => current !== getMaster(i))
                                .unique()
                                .sortBySeat(current);
                        }
                    };
                    lib.element.player.getEnemies = getEnemies;
                    [...game.players, ...game.dead].forEach(i => (i.getEnemies = getEnemies));
                }
            }
        }, player, fellow, identity, minionType);
        if (draw > 0) await fellow.draw(draw);
        fellow.addSkill(MINION_EXIT_SKILL);
        //登场事件：game.addPlayerOL不会触发，需要手动补一次。
        //必须走triggerEnter（内部会trigger("enterGame")）；createEvent同名事件不会触发任何登场技能
        await game.triggerEnter(fellow);
        for (let current of game.players) {
            current.update();
        }
        game.updateRoundNumber();
        return fellow;
    }


    //皮肤多形态渲染兜底：凡是渲染"skin/武将/皮肤名/形态名.png"这类路径（预览按钮或头像数组），
    //缺文件时改为显示原皮形态图；存在性检查按路径缓存，首次检查后即为同步
    try {
        const _skinFileCache = {};
        const _resolveSkinPath = path => {
            if (typeof path != "string" || !path.includes("/skin/")) return null;
            const formName = path.slice(path.lastIndexOf("/") + 1).replace(/\.[^.]+$/, "");
            const origin = skinOriginMap[formName];
            if (!origin || path === origin) return null;
            return { path, origin };
        };
        const _origSetBackgroundImage = HTMLDivElement.prototype.setBackgroundImage;
        HTMLDivElement.prototype.setBackgroundImage = function (img) {
            const node = this;
            const fixPath = path => {
                const r = _resolveSkinPath(path);
                if (!r) return { fixed: false, path };
                const cached = _skinFileCache[r.path];
                if (cached !== undefined) return { fixed: true, path: cached === 1 ? r.path : r.origin };
                return { fixed: false, needCheck: r };
            };
            if (Array.isArray(img)) {
                const result = img.map(fixPath);
                const pending = result.filter(item => item.needCheck);
                if (!pending.length) {
                    return _origSetBackgroundImage.call(node, result.map(item => item.path));
                }
                if (!game.promises?.checkFile) {
                    return _origSetBackgroundImage.call(node, img);
                }
                Promise.all(pending.map(item => {
                    return game.promises?.checkFile?.(item.needCheck.path).then(exists => {
                        _skinFileCache[item.needCheck.path] = exists;
                    }).catch(() => {
                        _skinFileCache[item.needCheck.path] = -1;
                    });
                })).then(() => {
                    _origSetBackgroundImage.call(node, img.map(item => fixPath(item).path));
                });
                return node;
            }
            const single = fixPath(img);
            if (!single.needCheck) {
                return _origSetBackgroundImage.call(node, single.fixed ? single.path : img);
            }
            if (!game.promises?.checkFile) {
                return _origSetBackgroundImage.call(node, img);
            }
            game.promises?.checkFile?.(single.needCheck.path).then(exists => {
                _skinFileCache[single.needCheck.path] = exists;
                _origSetBackgroundImage.call(node, exists === 1 ? single.needCheck.path : single.needCheck.origin);
            }).catch(() => {
                _skinFileCache[single.needCheck.path] = -1;
                _origSetBackgroundImage.call(node, single.needCheck.origin);
            });
            return node;
        };
    } catch (e) {
        console.warn("皮肤多形态渲染兜底补丁失败：", e);
    }


    //来自《奇思妙想》，检测处理区
    /* cardPileObsever();
    discardPileObsever();
    orderingObsever();
    specialObsever(); */

    //牺牲随从，来自《拉拉》
    lib.element.player.xinx_removeSubPlayer = function (name) {
        if (this.hasSkill('subplayer') && this.name == name) {
            this.exitSubPlayer(true);
        }
        else {
            if (this.storage[name].onremove) {
                this.storage[name].onremove(this);
            }
            this.removeSkill(name);
            delete this.storage[name];
            game.log(this, '牺牲了随从', '#g' + name);
            _status.event.trigger('removeSubPlayer');
        }
    };

    //搬运《奇妙工具》，按钮
    lib.arenaReady.push(() => {
        let button = ui.create.system("AI控制", function () {
            var bool = this.classList.toggle("glow");
            game.saveConfig("extension_永夜之境_autoSwap", bool);
        }, true);
        button.classList.toggle("glow", Boolean(game.getExtensionConfig("永夜之境", "autoSwap")));
    });

    lib.announce.subscribe("Noname.Game.Event.GameStart", function () {
        if (game.getExtensionConfig("永夜之境", "replaceCharacter")) {
            var next = game.createEvent("replaceCharacter", false);
            next.player = game.me;
            next.setContent(async function (event, trigger, player) {
                while (true) {
                    var result = await player
                        .chooseTarget("请选择一名角色替换其武将牌")
                        .set("ai", function () {
                            return false;
                        })
                        .forResult();
                    if (result.bool) {
                        var dialog =
                            ui.create.characterDialog("heightset");
                        var select = [1, 2];
                        var result2 = await player
                            .chooseButton(dialog, select)
                            .forResult();
                        if (result2.bool) {
                            lib.element.player.uninit.apply(
                                result.targets[0]
                            );
                            lib.element.player.init.apply(
                                result.targets[0],
                                [result2.links[0], result2.links[1]]
                            );
                        }
                    } else {
                        break;
                    }
                }
            });
        }
    });


    

    /* ============================ 卡牌列表型 poptip ============================ */
    //牌表格式：[花色, 点数, 牌名, 属性(可选)]
    const CARDLIST_COLUMNS = 5; //每行卡牌数
    const CARDLIST_ROW_MAX_WIDTH = 520; //一行卡牌的最大显示宽度，超出则整体缩放
    const CARDLIST_MAX_WIDTH = 620; //弹窗最大宽度
    const CARDLIST_MIN_ZOOM = 0.45; //最小缩放比例
    const CARDLIST_EDGE_MARGIN = 40; //弹窗与屏幕边缘至少留出的高度
    //分组顺序与标题
    const CARDLIST_GROUPS = [
        ['basic', '基本牌'],
        ['trick', '锦囊牌'],
        ['equip', '装备牌'],
        ['other', '其他牌'],
    ];

    //页面实际缩放比例：本体ui.updatez会给body加transform: scale()
    function getCardListPageScale() {
        const body = document.body;
        if (body && body.offsetWidth) {
            const rect = body.getBoundingClientRect();
            if (rect.width) return rect.width / body.offsetWidth;
        }
        return game.documentZoom || 1;
    }

    function getCardListViewportHeight() {
        return window.innerHeight || document.documentElement.clientHeight || 768;
    }

    //牌名 → 分组（延时锦囊算作锦囊牌）
    function getCardListGroupKey(name) {
        const type = lib.card[name]?.type;
        if (type == 'delay') return 'trick';
        return ['basic', 'trick', 'equip'].includes(type) ? type : 'other';
    }

    //按牌表批量造预览牌（挂在临时容器上，不塞进ui.special）
    function createCardListPreviewCards(infos, holder) {
        const cards = [];
        for (const [suit, number, name, nature] of infos) {
            try {
                const card = ui.create.card(holder, 'noclick', true);
                card.init([suit, number, name, nature]);
                cards.push(card);
            } catch (e) {
                console.warn('卡牌列表展示：创建卡牌失败', name, e);
            }
        }
        return cards;
    }

    /**
     * 生成一个「卡牌列表」poptip 弹窗：按基本/锦囊/装备分组，每行至多5张
     * @param {() => Array<[string, number, string, string?]>} getList 返回牌表
     */
    function xcardListDialog(getList) {
        return dialog => {
            const list = getList() || [];
            if (!list.length) {
                dialog.addText('暂无卡牌');
                return dialog;
            }

            //按类型分组
            const groups = {};
            for (const info of list) {
                const key = getCardListGroupKey(info[2]);
                (groups[key] ??= []).push(info);
            }

            const holder = ui.create.div();
            //先在屏幕外排版量出自然宽度，缩放后再搬进弹窗，避免出现后跳动
            const probe = ui.create.div('.content', document.body);
            //按顺序记录「标题/行」，量完尺寸后依序塞回弹窗，保证分组顺序不乱
            const plan = [];
            const windowWidth = ui.window?.offsetWidth || window.innerWidth || 1024;
            let widest = 0;
            let zoom = 1;
            //量尺寸/缩放都在try里，无论是否出错都保证临时探针会被移除
            try {
                probe.style.cssText = 'position:absolute;top:0;left:-10000px;width:max-content;visibility:hidden;';
                for (const [key, label] of CARDLIST_GROUPS) {
                    const infos = groups[key];
                    if (!infos || !infos.length) continue;
                    const labelNode = ui.create.div('.caption', probe);
                    labelNode.innerHTML = `<div class="text center" style="text-align:center;font-weight:bold;">${label}</div>`;
                    plan.push({ label: labelNode });
                    for (let i = 0; i < infos.length; i += CARDLIST_COLUMNS) {
                        const row = ui.create.div('.buttons.poptip-card-row', probe);
                        row.style.cssText =
                            'display:flex;flex-wrap:nowrap;align-items:flex-start;justify-content:center;width:max-content;margin:0 auto;';
                        const cards = createCardListPreviewCards(infos.slice(i, i + CARDLIST_COLUMNS), holder);
                        if (!cards.length) {
                            row.remove();
                            continue;
                        }
                        ui.create.buttons(cards, 'card', row, true);
                        plan.push({ row });
                    }
                }

                //横向：一行5张放不下就统一缩小（卡片大小保持一致）
                for (const item of plan) {
                    if (item.row) widest = Math.max(widest, item.row.offsetWidth);
                }
                const availWidth = Math.min(Math.max(windowWidth * 0.9, 240), CARDLIST_MAX_WIDTH) - 12;
                zoom = widest > 0
                    ? Math.max(CARDLIST_MIN_ZOOM, Math.min(1, Math.min(availWidth, CARDLIST_ROW_MAX_WIDTH) / widest))
                    : 1;
                if (zoom < 1) {
                    for (const item of plan) {
                        if (item.row) item.row.style.zoom = zoom;
                    }
                }
            } catch (e) {
                console.warn('专属牌堆/牌库展示：排版失败', e);
            } finally {
                probe.remove();
            }
            for (const item of plan) dialog.content.appendChild(item.row || item.label);

            const dialogWidth = widest > 0 ? Math.round(widest * zoom) + 26 : 320;
            dialog.style.width = `${Math.min(dialogWidth, Math.max(windowWidth * 0.9, 240))}px`;
            if (dialog.contentContainer) {
                dialog.contentContainer.style.overflowY = 'auto';
                dialog.contentContainer.style.overflowX = 'hidden';
            }

            /**
             * 把弹窗钉死在视口内：高度不超过可视高度，上下不出界，滚动条回到顶部
             * placePoppedDialog定位后可能还有后续样式/布局变化，所以分几帧重复修正
             */
            const fix = () => {
                if (!dialog.parentNode) return;
                const viewHeight = getCardListViewportHeight();
                if (!viewHeight) return;
                let rect = dialog.getBoundingClientRect();
                if (!rect.height) return;
                //用自身offsetHeight反推实际缩放，body/#window上的transform都能覆盖到
                const scale = dialog.offsetHeight ? rect.height / dialog.offsetHeight : getCardListPageScale();
                const limit = Math.max(220, (viewHeight - CARDLIST_EDGE_MARGIN) / scale);
                //高度：内容自然高度与可视上限取小，超出部分交给内容区滚动
                const natural = dialog.content?.scrollHeight || 0;
                const height = Math.min(natural, limit);
                if (natural > 0 && Math.abs(height - dialog.offsetHeight) > 1) {
                    dialog.style.maxHeight = `${Math.round(limit)}px`;
                    dialog.style.height = `${Math.round(height)}px`;
                    rect = dialog.getBoundingClientRect();
                }
                //位置：上下都不许出界
                let top = parseFloat(dialog.style.top) || 0;
                if (rect.top < 8) {
                    top = Math.max(0, top + (8 - rect.top) / scale);
                    dialog.style.top = `${top}px`;
                    rect = dialog.getBoundingClientRect();
                }
                if (rect.bottom > viewHeight - 8) {
                    top = Math.max(0, top - (rect.bottom - viewHeight + 8) / scale);
                    dialog.style.top = `${top}px`;
                }
                if (dialog.contentContainer) dialog.contentContainer.scrollTop = 0;
                if (dialog.content) dialog.content.scrollTop = 0;
            };
            for (const delay of [0, 50, 200]) setTimeout(fix, delay);
            return dialog;
        };
    }
    lib.poptip.add({
        name: '专属牌堆',
        id: 'xinxzhuanshucardpile',
        info: '专属牌堆，点击查看其中包含的卡牌。',
        dialog: xcardListDialog(() => lib.skill.xinxzhanshu?.deckConfig),
    });
    lib.poptip.add({
        name: '专属牌库',
        id: 'xinxzhuanshuLibrary',
        info: '专属牌库，点击查看其中包含的卡牌。',
        dialog: xcardListDialog(() => lib.skill.xinxzhanshu?.pool),
    });
    lib.poptip.add({
        name: '影之装备',
        id: 'xinx_yingzhiwuqi',
        info: '影之装备，点击查看其中包含的卡牌。',
        dialog: xcardListDialog(() => (lib.skill.xinxzhuhun?.getShadowWeaponNames?.() || []).map(name => ['', '', name])),
    });

    //虚数属性
    game.addNature('xinx_xushu', '虚数', {
        linked: true,
        order: 27,
        lineColor: '#f8d976',
        color: '#f8d976',
        background: '',
    })
    lib.translate._xinx_xushu_skill = '虚数',
        lib.translate._xinx_xushu_skill_info = '当你对目标角色造成虚数伤害时，你选择一项：1.令其无法使用或打出伤害牌直到其下回合结束；2.重铸一张牌。';
    lib.skill._xinx_xushu_skill = {
        trigger: { source: 'damageBegin1' },
        forced: true,
        ruleSkill: true,
        filter(event, player) {
            return event.hasNature('xinx_xushu');
        },
        async content(event, trigger, player) {
            const target = trigger.player;
            const list = ['限制使用', '重铸牌'];
            let result;
            if (target.hasSkill('xinxzhuoshi_skip')) result = { index: 1 };
            else
                result = await player.chooseControl(list)
                    .set('prompt', get.skillTranslation(event.name) + ':请选择一项')
                    .set("choiceList", [`令${get.translation(trigger.player)}无法使用或打出伤害牌直到其下回合结束`, "重铸一张牌"])
                    .set("ai", () => {
                        const player = get.player();
                        const attitude = get.attitude(player, target);
                        if (attitude >= 0 || target.hp <= 2 || target.countCards('he') <= 4) {
                            return 1;
                        }
                        return 0;
                    })
                    .forResult();
            if (result.index == 0) {
                player.line(target);
                target.addTempSkill("xinxzhuoshi_skip", {
                    player: "phaseEnd",
                });
            } else {
                const result = await player.chooseToDiscard("he", true, "chooseonly").set("filterCard", lib.filter.cardRecastable)
                    .set("prompt", "请重铸一张牌").forResult();
                await player.recast(result.cards);
            }
        }
    };
    Object.assign(lib.translate, {
        //自用插件
        _xinxastral_draw: "摸牌",
        _xinxastral_draw_info: "出牌阶段，你可以摸七张牌。",
        _xinxastral_recover: "体力",
        _xinxastral_recover_info: "出牌阶段，你可以回复全部体力或受到体力值-1点伤害。",
        _xinxastral_action: "行动",
        _xinxastral_action_info: "出牌阶段，你可以令其他角色翻面或执行一个额外回合。",
        _xinxastral_gain: "定向",
        _xinxastral_gain_info: "出牌阶段，你可以获得指定牌各一张。",
        _xinxastral_change: "换将",
        _xinxastral_change_info: "游戏开始时，你可以更换一名角色的武将。",
    });



    //添加势力
    //game.addGroup('xing', '杏', '杏', { color: '#8abcd1' },)    // #f7cdbc #c6e6e8 #126e82  59f0f4 346c9c 1fb1b5   {nature: 'watermm',}
    //game.addGroup('xinx', '穹', '穹', { color: '#54BCD9' },) 

    game.addGroup('xinx', '穹', '穹', { color: '#54BCD9', image: 'ext:永夜之境/image/author/xinx_qiong.png' });
    game.addGroup('xing', '杏', '杏', { color: '#8abcd1', image: 'ext:永夜之境/image/author/xinx_xing.png' });



    //扩展武将品质
    lib.arenaReady.push(function () {
        for (var pack of ["xinx1", 'xinx2', 'xinxhuaijiu', 'xinxfenyu']) {
            for (var name in lib.characterPack[pack]) {
                // var rarity=lib.characterPack[pack][name][5];
                // if(['junk','common','rare','epic','legend'].includes(rarity)) lib.rank.rarity[rarity].add(name);
                for (var rarity of ['junk', 'common', 'rare', 'epic', 'legend']) {//废材，普通，精品，史诗，传说
                    if (lib.characterPack[pack][name][4].includes(rarity)) {
                        lib.rank.rarity[rarity].add(name);
                        break;
                    }
                }
            }
        }
    });

}
