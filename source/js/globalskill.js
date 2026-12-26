import { lib, game, ui, get, ai, _status } from "noname";
import { playBleedEffect } from "./bleedfx.js";
import { clearFakeCards, hasManagedFakeCards, shouldKeepFakeCards } from "./fakeCardSync.js";

const XINX_MANAGED_FAKE_SKILLS = [
    ["xinxjueying", ["xinxjueyingt", "xinxjueyingx"]],
    ["xinxcanmeng", ["xinxcanmeng"]],
    ["xinxxzhaohan", ["xinxxzhaohan"]],
];
const XINX_MANAGED_FAKE_TAGS = XINX_MANAGED_FAKE_SKILLS.flatMap(([, tags]) => tags);

Object.assign(lib.skill, {
    //淬心
    _xinxcuixinmod:{
        mod: {
            ignoredHandcard(card, player) {
              if (get.name(card) == "xinxcuixin_card") {
                return true;
              }
            },
            cardDiscardable(card, player, name) {
              if (name === "phaseDiscard" && get.name(card) == "xinxcuixin_card") {
                return false;
              }
            },
        },
        nopop: true,
        charlotte: true,
        forced: true,
        silent: true,
        popup: true,
    },
    //出血（全局状态技能，靠 storage 记录，不往角色身上加技能）
    //规则：进入出血后，每受到1点伤害X+1（非施加者的伤害也计入，但不引爆）；
    //重复被施加出血时X+1，并把施加者刷新为最近一次施加者；
    //受到施加者造成的伤害结算后，施加者可以引爆：令其失去X点体力，然后摸X张牌并清除出血。
    //注：“有出血的角色死亡时视为击杀者”属于施加者的技能（如【终曲】），不在此技能内实现。
    _xinxchuxue: {
        ruleSkill: true,
        charlotte: true,
        silent: true,
        popup: false,
        firstDo: true,
        //dieAfter时机下角色已被标记为死亡，需要forceDie才能触发
        forceDie: true,
        priority: 1,
        trigger: {
            global: ["damageSource", "dieAfter"],
        },
        marktext:'🩸',
        intro: {
            name: "出血",
            content(storage) {
                const num = storage?.count || 0;
                const source = storage?.source;
                const sourceSkill = storage?.sourceSkill;
                let str = `出血数（X）：${num}`;
                if (sourceSkill) str += `<br>施加技能：${get.translation(sourceSkill)}`;
                if (source) {
                    str += `<br>施加者：${get.translation(source)}`;
                    str += `<br>你受到${get.translation(source)}造成的伤害结算后，其可以令你失去${num}点体力并清除“出血”。`;//，然后其摸${num}张牌
                }
                return str;
            },
            markcount(storage) {
                return storage?.count || 0;
            },
        },
        //===== 统一出血语音配置表（按 技能ID 或 武将ID 登记，后续新增出血武将只需在此加一行） =====
        //每项支持：
        //  loseHp：引爆出血（失去体力）时播放
        //  damage：出血者受到伤害时播放（可选）
        //  apply ：施加出血时播放（可选）
        //值支持：字符串("xxx.mp3") / 数组(随机抽一条) / 函数(info => "xxx.mp3")
        //注：也可以直接在技能本体上写 chuxueAudio: { loseHp: ... }，同样会自动识别
        audioDir: "../extension/永夜之境/audio/",
        audioMap: {
            xinxxiangyan: {
                loseHp: "xinxxiangyan11.mp3",
            },
            xinxlueren: {
                loseHp: ["xinxguiren1.mp3", "xinxguiren2.mp3"],
            },
            xinxlixi: {
                loseHp: ["xinxguiren1.mp3", "xinxguiren2.mp3"],
            },
            xinxzhongqu: {
                loseHp: ["xinxzhongqu9.mp3", "xinxzhongqu10.mp3"],
                damage: ["xinxzhongqu5.mp3", "xinxzhongqu6.mp3", "xinxzhongqu7.mp3", "xinxzhongqu8.mp3"],
            },
        },
        //统一播放出血相关语音（匹配优先级：detonateSkill > sourceSkill > 技能本体 chuxueAudio > 施加者武将ID）
        playAudio(stage, info) {
            if (!stage || !info) return;
            const self = lib.skill._xinxchuxue;
            const keys = [];
            const pushSkill = s => {
                if (!s) return;
                if (!keys.includes(s)) keys.push(s);
                const base = get.sourceSkillFor?.(s);
                if (base && !keys.includes(base)) keys.push(base);
            };
            pushSkill(info.detonateSkill);
            pushSkill(info.sourceSkill);

            let entry;
            for (const key of keys) {
                entry = self.audioMap?.[key]?.[stage] ?? lib.skill[key]?.chuxueAudio?.[stage];
                if (entry) break;
            }
            if (!entry && info.source) {
                for (const name of [info.source.name, info.source.name2]) {
                    if (name && self.audioMap?.[name]?.[stage]) {
                        entry = self.audioMap[name][stage];
                        break;
                    }
                }
            }
            if (!entry) return;
            let file;
            if (typeof entry === "function") {
                file = entry(info);
            } else if (Array.isArray(entry)) {
                file = entry.randomGet();
            } else if (typeof entry === "string") {
                file = entry;
            }
            if (!file) return;
            game.broadcastAll((dir, f) => game.playAudio(dir, f), self.audioDir, file);
        },
        //===== 对外接口：施加/查询/清除出血 =====
        //施加出血：重复施加时X+1，并刷新施加者与施加技能
        //source:施加者(source角色)  skill:施加出血的技能ID（不填则自动从当前事件推断）
        apply(target, source, skill) {
            if (!target || typeof target.isIn !== "function" || !target.isIn()) return;
            const exists = !!target.storage._xinxchuxue;
            let storage = target.storage._xinxchuxue;
            if (!storage || typeof storage !== "object") {
                storage = { source: undefined, sourceSkill: undefined, count: 0 };
                target.storage._xinxchuxue = storage;
            }
            if (exists) storage.count = (storage.count || 0) + 1;
            storage.source = source;
            storage.sourceSkill = skill ?? lib.skill._xinxchuxue.getCurrentSkill();
            target.markSkill("_xinxchuxue");
            if (exists) {
                game.log(target, `的“出血”层数+1（当前X为${storage.count}）`);
            } else {
                game.log(target, "进入了“出血”状态");
            }
            lib.skill._xinxchuxue.playEffect(target);
            lib.skill._xinxchuxue.playAudio("apply", {
                type: "apply",
                source,
                sourceSkill: storage.sourceSkill,
                target,
                count: storage.count,
            });
        },
        //出血特效：目标武将牌溅血（纯表现，不参与任何结算）
        //实现见 ./bleedfx.js（Canvas 逐帧绘制：命中高光 → 血泊炸开 → 带拖尾的液滴飞溅 → 落地往下淌）
        //power：强度；heavy=true 用强化喷溅（引爆出血时用）
        playEffect(target, power = 1, heavy = false) {
            playBleedEffect(target, power, heavy);
        },
        //未显式传入技能时，从当前事件推断施加出血的技能
        getCurrentSkill() {
            const evt = _status.event;
            if (!evt) return;
            if (evt.skill) return get.sourceSkillFor(evt.skill);
            if (evt.name) return get.sourceSkillFor(evt.name);
        },
        //是否处于出血状态
        has(target) {
            return !!target?.storage?._xinxchuxue;
        },
        //读取出血信息 { source, sourceSkill, count }
        get(target) {
            return target?.storage?._xinxchuxue;
        },
        //读取施加者
        getSource(target) {
            return target?.storage?._xinxchuxue?.source;
        },
        //读取施加出血的技能ID
        getSourceSkill(target) {
            return target?.storage?._xinxchuxue?.sourceSkill;
        },
        //读取某个事件是否与出血有关，统一入口
        //damageSource/damageEnd时机：{ type:"damage", source, sourceSkill, target, num, count, detonate, lethal? }
        //loseHpBegin时机：{ type:"loseHp", source, sourceSkill, target, num, count }
        //其中 source=施加者（引爆者），sourceSkill=施加出血的技能，target=出血者
        //count：damage为本次伤害累计后的X；loseHp为引爆时的X（等于num）
        //lethal=true：该伤害致死，出血已在dieAfter清除，信息由dieAfter补挂到伤害事件上
        //兼容子事件：damageSource/damageEnd/loseHpBegin等事件自身没有信息，信息挂在父事件（damage/loseHp）上
        getEventInfo(event) {
            if (!event) return;
            return event.xinxchuxue
                || event.getParent?.("damage")?.xinxchuxue
                || event.getParent?.("loseHp")?.xinxchuxue;
        },
        //兼容旧接口：读取“失去体力”事件中的出血引爆信息
        getLoseHpInfo(event) {
            return event?.xinxchuxue;
        },
        //兼容接口：读取“受到伤害”事件中的出血信息
        getDamageInfo(event) {
            return event?.xinxchuxue;
        },
        //清除出血状态
        remove(target) {
            if (!target?.storage?._xinxchuxue) return false;
            delete target.storage._xinxchuxue;
            target.unmarkSkill("_xinxchuxue");
            return true;
        },
        //结算（引爆）出血：询问source是否令target失去X点体力并清除出血
        //source：决定是否引爆的角色（正常为施加者；其它技能手动结算时可传任意角色）
        //detonateSkill：主动调用引爆的技能ID（不填表示伤害引爆），会记录在loseHp事件的info.detonateSkill上
        //返回引爆时的X（>0），未引爆/条件不满足返回false
        async detonate(target, source, detonateSkill) {
            const skill = lib.skill._xinxchuxue;
            const storage = skill.get(target);
            const num = storage?.count || 0;
            if (!source || !target || num <= 0) return false;
            if (typeof target.isIn === "function" && !target.isIn()) {
                skill.remove(target);
                return false;
            }
            const sourceSkill = storage.sourceSkill;
            const cannum = get.attitude(source, target) < 0 && num >= target.getHp();
            const result = await source
                .chooseBool(`###出血###`, `<div class="text center">是否令${get.translation(target)}失去${get.cnNumber(num)}点体力并清除其“出血”状态</div>`)//，然后你摸${get.cnNumber(num)}张牌，
                .set("choice", cannum)
                .forResult();
            if (!result.bool) return false;
            if (!target.isIn()) {
                skill.remove(target);
                return false;
            }
            game.log(source, "清除了", target, "的出血");
            //指示线走快一点，让"刀过 → 血炸开"的时序看得清（默认线要 1 秒才到头）
            source.line(target, { duration: 200 });
            //引爆：用“强化喷溅”——液滴沿命中方向锥形喷出 + 大血块 + 落地二次飞溅 + 武将牌轻微震动
            //强度随 X 提高；压后 160ms 左右，等刀光过去再炸
            const hitPower = Math.min(2, 1 + num * 0.2);
            setTimeout(() => skill.playEffect(target, hitPower, true), 160);
            const loseHp = target.loseHp(num);
            //把引爆信息挂到“失去体力”事件上，供其它技能确认来源
            loseHp.xinxchuxue = { type: "loseHp", source, sourceSkill, detonateSkill, target, num, count: num };
            skill.playAudio("loseHp", loseHp.xinxchuxue);
            await loseHp;
            //if (source.isIn()) await source.draw(num);
            skill.remove(target);
            //返回本次引爆的X，供调用方使用
            return num;
        },
        //filter的第三个参数是具体时机名（damageSource/dieAfter）
        filter(event, player, triggername) {
            const storage = player.storage._xinxchuxue;
            if (!storage || typeof storage !== "object") return false;
            switch (triggername) {
                //伤害结算后（含濒死结算），只统计真实伤害
                case "damageSource":
                    return event.player === player && player.isIn();
                case "dieAfter":
                    return event.player === player;
                default:
                    return false;
            }
        },
        async content(event, trigger, player) {
            switch (event.triggername) {
                //死亡结算后：清除出血残留
                case "dieAfter": {
                    const storage = player.storage._xinxchuxue;
                    if (storage) {
                        //如果是被打死的，把出血信息补挂到致死的那次伤害事件上，
                        //这样damageEnd时机（伤害事件彻底结束后）仍能读到施加者/施加技能
                        const damage = trigger.getParent("damage");
                        if (damage && !damage.xinxchuxue) {
                            damage.xinxchuxue = {
                                type: "damage",
                                source: storage.source,
                                sourceSkill: storage.sourceSkill,
                                target: player,
                                num: damage.num,
                                count: (storage.count || 0) + (damage.num || 0),
                                detonate: false,
                                lethal: true,
                            };
                            lib.skill._xinxchuxue.playAudio("damage", damage.xinxchuxue);
                        }
                    }
                    delete player.storage._xinxchuxue;
                    return;
                }
                //受到伤害结算后：累计X，若伤害来源是施加者则由其决定是否引爆
                case "damageSource": {
                    const storage = player.storage._xinxchuxue;
                    storage.count = (storage.count || 0) + trigger.num;
                    player.markSkill("_xinxchuxue");
                    //层数因伤害而增加时也溅血（不想要这一步，删掉下面这行即可）
                    //伤害越高溅得越狠：1点伤害=1.25，2点=1.5，封顶2
                    if (trigger.num > 0) lib.skill._xinxchuxue.playEffect(player, Math.min(2, 1 + trigger.num * 0.25));
                    const source = storage.source;
                    //把本次“出血者受到伤害”的信息挂到伤害事件上，供其它技能读取
                    //注意：即使这次伤害引爆并清除了出血，这个信息也保留在事件上
                    const info = (trigger.xinxchuxue = {
                        type: "damage",
                        source,
                        sourceSkill: storage.sourceSkill,
                        target: player,
                        num: trigger.num,
                        count: storage.count,
                        detonate: false,
                    });
                    //非施加者的伤害只累计，不引爆
                    if (!source || source === player || !source.isIn() || trigger.source !== source || storage.count <= 0) {
                        lib.skill._xinxchuxue.playAudio("damage", info);
                        return;
                    }
                    //统一走 detonate：询问施加者是否引爆并结算失去体力/清除出血
                    if (await lib.skill._xinxchuxue.detonate(player, source)) info.detonate = true;
                    //未引爆时再播受伤语音，避免与引爆语音重叠
                    if (!info.detonate) lib.skill._xinxchuxue.playAudio("damage", info);
                    return;
                }
            }
        },
    },
    //保留（全局存储版：所有玩家的保留数据统一存放在 _status.xinx_baoliu_dict，key 自带 playerid；其他技能统一通过 getDict/getCardAge 读写）
    _yyzjbaoliu: {
        ruleSkill: true,
        trigger: { global: ["phaseEnd", "roundStart"] },
        silent: true,
        firstDo: true,
        charlotte: true,
        // 获取全局保留数据表
        getDict() {
            if (!_status.xinx_baoliu_dict) _status.xinx_baoliu_dict = {};
            return _status.xinx_baoliu_dict;
        },
        // 统一读取接口：某张牌的保留回合数（age）与保留轮数（roundAge）；position 可传 "h" 等覆盖（默认按牌的当前位置，s 视为 h）
        getCardAge(player, card, position) {
            const dict = get.info("_yyzjbaoliu").getDict();
            let pos = position || get.position(card) || "h";
            if (pos === "s") pos = "h";
            const cid = card._cardid || card.cardid;
            const baseKey = player.playerid + "_" + pos + "_" + cid;
            return { age: dict[baseKey] || 0, roundAge: dict[baseKey + "_round"] || 0 };
        },
        async content(event, trigger, player) {
            const dict = get.info("_yyzjbaoliu").getDict();
            let isRound = event.triggername === "roundStart";
            let hs = player.getCards("he");
            let validKeys = new Set();
            for (let card of hs) {
                let baseKey = player.playerid + "_" + get.position(card) + "_" + card.cardid;
                let roundKey = baseKey + "_round";
                validKeys.add(baseKey);
                validKeys.add(roundKey);
                let oldTurnAge = dict[baseKey] || 0;
                let oldRoundAge = dict[roundKey] || 0;
                dict[baseKey] = isRound ? oldTurnAge : oldTurnAge + 1;
                dict[roundKey] = isRound ? oldRoundAge + 1 : oldRoundAge;
            }
            // 清理该玩家已不在手牌/装备区中的旧条目（不影响其他玩家）
            let prefix = player.playerid + "_";
            for (let key of Object.keys(dict)) {
                if (key.startsWith(prefix) && !validKeys.has(key)) delete dict[key];
            }
        }
    },
    //虚无卡牌
    _xinx_ethereal: {
        ruleSkill: true,
        charlotte: true,
        silent: true,
        lastDo: true,
        trigger: { player: "phaseEnd" },
        forced: true,
        filter(event, player) {
            const targetCards = ['xinxguiji', 'xinxmingxinzhiyue'];
            return player.hasCard(card => targetCards.includes(card.name), 'h');
            //return player.hasCard(card => card.name === 'xinxguiji', 'h');
        },
        async content(event, trigger, player) {
            const targetCards = ['xinxguiji', 'xinxmingxinzhiyue'];
            const cards = player.getCards('h', card => targetCards.includes(card.name));
            if (cards.length) {
                player.lose(cards, ui.special);
                game.log(player, '的手牌', cards, '因【虚无】效果被销毁');
                // 销毁
                game.delay(0, function () {
                    for (let i = 0; i < cards.length; i++) {
                        cards[i].delete();
                    }
                });
            }
        }
    },

    //记忆卡牌
    _xinx_jiyi: {
        ruleSkill: true,
        charlotte: true,
        silent: true,
        firstDo: true,
        trigger: {
            player: "loseAfter",
            global: "loseAsyncAfter",
            //global: ["loseAsyncAfter","equipAfter","addJudgeAfter","gainAfter","addToExpansionAfter"],
        },
        forced: true,
        filter(event, player) {
            if (event.getParent().name == "useCard") {
                return false;
            }
            const targetNames = ['xinxruwosuoshu', 'xinxwangshizhiyue'];
            //return event.getl(player)?.cards?.some(card => !get.owner(card)&& targetNames.includes(get.name(card)));
            if (event.type != "discard") {
                return false;
            }
            /* const data = event.getl && event.getl(player);
            if (!data || !data.cards || !data.cards.length) return false;
            return data.cards.some(card => {
                return targetNames.includes(get.name(card));
            }); */
            const evt = event.getl?.(player);
            if (!evt || !evt.cards || !evt.cards.length) return false;
            return evt.cards.some(card => {
                if (get.info(card)?.xinx_jiyi || card.xinx_jiyi) return true;
                return evt.gaintag_map?.[card.cardid]?.includes("eternal_xinx_jiyi_tag");
            });
        },
        async content(event, trigger, player) {
            const targetCards = ['xinxruwosuoshu', 'xinxwangshizhiyue'];
            /* const cards = trigger.getl(player).cards.filter(card => 
                targetCards.includes(get.name(card))); */
            /* const cards = trigger.getl(player).cards.filter(card => {
                return targetCards.includes(get.name(card));
            }); */

            const evt = trigger.getl?.(player);
            const cards = evt.cards.filter(card => {
                if (get.info(card)?.xinx_jiyi || card.xinx_jiyi) return true;
                return evt.gaintag_map?.[card.cardid]?.includes("eternal_xinx_jiyi_tag");
            });

            if (cards.length) {
                game.log(player, '的', cards, '触发了【记忆】效果');
                player.storage.xinx_jiyi_unlock = true;
                for (let card of cards) {
                    if (player.hasUseTarget(card)) {
                        await player.chooseUseTarget(card, true, false);
                    }
                }
                delete player.storage.xinx_jiyi_unlock;
            }
        },
        mod: {
            cardEnabled(card, player) {
                /*  const targetCards = ['xinxruwosuoshu', 'xinxwangshizhiyue'];
                 if (targetCards.includes(get.name(card))) {
                     if (!player.storage.xinx_jiyi_unlock) {
                         return false;
                     }
                 } */
                const isJiyi = get.info(card)?.xinx_jiyi;
                // || card.xinx_jiyi || card.hasGaintag?.('eternal_xinx_jiyi_tag')
                if (isJiyi) {
                    if (!player.storage.xinx_jiyi_unlock) {
                        return false;
                    }
                }

            }
        },
    },

    //毁灭卡牌
    _xinx_huimie:{
        ruleSkill: true,
        charlotte: true,
        silent: true,
        firstDo: true,
        trigger: {
            player: "useCard",
        },
        forced: true,
        filter(event, player) {
            const targetNames = ['xinxqinchen', 'xinxyishenweiju'];
            return targetNames.includes(get.name(event.card));
        },
        async content(event, trigger, player) {
            await player.damage(1, 'fire', 'nosource');
        }
    },
    //【勘破】卡牌
    _xinxkanpo_effect:{
        trigger: {
            target: "useCardToTarget",
        },
        charlotte: true,
        ruleSkill: true,
        filter(event, player) {
            return get.is.damageCard(event.card) &&
                player.hasCard(card => card.name === 'xinxkanpo', 'h');
        },
        async cost(event, trigger, player) {
            const result = await player.chooseToUse({
                filterCard: { name: 'xinxkanpo' },
                prompt: `是否使用【勘破】取消 ${get.translation(trigger.card)}的所有目标？`,
                prompt2: "取消目标后，你可以对来源使用一张伤害牌",
                ai1(card) {
                    const hasCounter = player.hasCard(c => get.is.damageCard(c), 'h');
                    if (hasCounter) return 15;
                    if (trigger.card.name.includes('sha') && player.hasCard('shan')) {
                        return 0;
                    }
                    if (get.effect(player, trigger.card, trigger.player, player) < 0) {
                        return 10;
                    }
                    return 0;
                }
            })
                .forResult();
            event.result = {
                bool: result?.bool,
                cards: result?.cards,
            };
        },
        async content(event, trigger, player) {
            game.playAudio("../extension/永夜之境/audio/card/xinxkanpo.mp3");
            trigger.targets.length = 0;
            trigger.all_excluded = true;
            game.log(player, '使用了', event.cards[0], '取消了', trigger.card, '的所有目标');
            const target = trigger.player;
            let cards = player.getCards('hs', card => get.tag(card, 'damage'));
            let damages = cards.filter(card => player.canUse(card, target, false));
            if (target && target.isIn() && damages.length) {
                await player.chooseToUse(function (card, player) {
                    return get.tag(card, 'damage');
                }, target)
                    .set('prompt', '【勘破】生效：是否对 ' + get.translation(target) + ' 使用一张伤害牌')
                    .set('addCount', false)
                    .set('nodistance', true)
            }

        }
    },
    // 【消耗】
    _xinx_xiaohao_system:{
        ruleSkill: true,
        silent: true,
        trigger: {
            global: "useCardAfter",
        },
        filter(event, player) {
            if (player !== event.player) { return false; }
            if (!event.cards || event.cards.length === 0) return false;
            if (get.info(event.card)?.xinx_xiaohao || event.card.xinx_xiaohao) return true;
            return event.player.hasHistory("lose", evt => {
                if ((evt.relatedEvent || evt.getParent()) != event) return false;
                return Object.values(evt.gaintag_map || {}).flat().includes("xinx_xiaohao_tag");
            });
        },
        async content(event, trigger, player) {
            let targetCards = [];
            // 如果是逻辑判定（整张牌天生消耗），全清
            if (get.info(trigger.card)?.xinx_xiaohao || trigger.card.xinx_xiaohao) {
                targetCards.addArray(trigger.cards);
            } else {
                // 如果是后天贴标签，捞出带有销毁快照的实体牌
                const loseEvts = trigger.player.getHistory("lose", evt => (evt.relatedEvent || evt.getParent()) == trigger);
                for (const evt of loseEvts) {
                    for (const c of evt.cards) {
                        if (evt.gaintag_map?.[c.cardid]?.includes("xinx_xiaohao_tag") || c.xinx_xiaohao) {
                            targetCards.add(c);
                        }
                    }
                }
            }
            if (targetCards.length) {
                targetCards.forEach(card => {
                    card.fix();
                    card.remove();
                    card.destroyed = true;
                    if (card.delete) card.delete();
                });
                game.log(targetCards, "被销毁了");
            }

        }
    },
    //【玄蚀】卡牌
    _xinxxuanshi_effect:{
        trigger: {
            player: "gainAfter",
            global: "loseAsyncAfter",
        },
        charlotte: true,
        forced: true,
        silent: true,
        ruleSkill: true,
        filter(event, player) {
            return event.getg && event.getg(player)?.some(c => c.name === 'xinxxuanshi') &&
                game.hasPlayer(current => current !== player && current.countCards('h') > 0);
        },
        async content(event, trigger, player) {
            const targetResult = await player.chooseTarget(
                '###【玄蚀】###<div class="text center">请与一名角色拼点</div>',
                (card, player, target) => player.canCompare(target),
                true
            )
                .set("ai", target => {
                    return -get.attitude(get.player(), target);
                })
                .forResult();
            if (targetResult.bool) {
                game.playAudio("../extension/永夜之境/audio/", 'xinxshuohua' + [get.rand(4, 5)] + '.mp3');
                const target = targetResult.targets[0];
                const cardInHand = player.getCards('h').find(c => c.name === 'xinxxuanshi');
                let pindianEvent = player.chooseToCompare(target);
                // 使用 fixedResult 强制指定你的拼点牌
                if (cardInHand) {
                    // 写法：{ [玩家ID]: 卡牌对象 }
                    // 这样系统到“请选择拼点牌”步骤时，发现你有fixedResult，就会直接用这张牌跳过选择
                    pindianEvent.set("fixedResult", {
                        [player.playerid]: cardInHand
                    });
                }
                const result = await pindianEvent.forResult();
                if (cardInHand) {
                    await player.lose(cardInHand, "visible", ui.ordering);
                    cardInHand.isXinxCard = false;
                    cardInHand.destroyed = true;
                    if (_status.xinxDiscard) _status.xinxDiscard.remove(cardInHand);
                    if (_status.xinxPile) _status.xinxPile.remove(cardInHand);
                    game.log(player, '将', cardInHand, '销毁');
                    cardInHand.remove();
                    cardInHand.delete();
                }
                if (result.bool) {
                    if (result.winner !== target) {
                        game.log(target, '拼点失败');
                        player.addSkill('xinxxuanshi_effect_buff');
                        //player.addSkill('xinxxuanshi_effect_source_timer');
                        if (!Array.isArray(player.storage.xinxxuanshi_effect_buff)) {
                            player.storage.xinxxuanshi_effect_buff = [];
                        }
                        player.storage.xinxxuanshi_effect_buff.add(target);
                        target.addSkill('xinxxuanshi_effect_timer');
                        target.storage.xinxxuanshi_timer = player;
                    }
                }
            }
        },
    },
    //搬运《自用插件》
    _xinxastral_draw: {
        filter: function () {
            return !_status.connectMode && lib.config.extension_永夜之境_AIcheat;
        },
        enable: "phaseUse",
        content: function () {
            player.draw(7);
        },
        ai: {
            order: -1,
            result: {
                player: 1,
            },
        },
    },
    _xinxastral_recover: {
        enable: "phaseUse",
        filter: function () {
            return !_status.connectMode && lib.config.extension_永夜之境_AIcheat;
        },
        chooseButton: {
            dialog: function (event, player) {
                return ui.create.dialog("体力", [["回血", "伤害"], "vcard"], "hidden");
            },
            backup: function (links, player) {
                if (links[0][2] == "回血") {
                    return {
                        content: function () {
                            player.recover(player.maxHp - player.hp);
                        },
                    };
                } else {
                    return {
                        filterTarget: true,
                        content: function () {
                            var num = target.hp + target.hujia;
                            if (num > 1) target.damage(num - 1);
                            else target.damage();
                        },
                    };
                }
            },
            prompt: function (links) {
                return "对一名角色造成伤害";
            },
        },
        subSkill: {
            backup: {},
        },
    },
    _xinxastral_action: {
        enable: "phaseUse",
        filter: function () {
            return !_status.connectMode && lib.config.extension_永夜之境_AIcheat;
        },
        chooseButton: {
            dialog: function (event, player) {
                return ui.create.dialog("行动", [["翻面", "额外"], "vcard"], "hidden");
            },
            backup: function (links, player) {
                if (links[0][2] == "翻面") {
                    return {
                        content: function () {
                            for (var i of game.players) {
                                if (i != player) i.turnOver(true);
                            }
                        },
                    };
                } else {
                    return {
                        content: function () {
                            player.insertPhase();
                        },
                    };
                }
            },
        },
        subSkill: {
            backup: {},
        },
    },
    _xinxastral_gain: {
        enable: "phaseUse",
        filter: function () {
            return !_status.connectMode && lib.config.extension_永夜之境_AIcheat;
        },
        chooseButton: {
            dialog: function (event, player) {
                var list = lib.inpile.map(i => ["", "", i]);
                for (var i of lib.inpile_nature) {
                    list.push(["", "", "sha", i]);
                }
                return ui.create.dialog("获得指定牌", [list, "vcard"], "hidden");
            },
            select: [1, Infinity],
            complexSelect: false,
            backup: function (links, player) {
                return {
                    cards: links,
                    content: function () {
                        var cards = lib.skill._xinxastral_gain_backup.cards,
                            cardx = [];
                        for (var i of cards) {
                            var cardz = game.createCard2(i[2], lib.suit.randomGet(), Math.ceil(13 * Math.random()), i[3]);
                            cardx.push(cardz);
                        }
                        if (cardx) player.gain(cardx, "gain2");
                    },
                };
            },
        },
        subSkill: {
            backup: {},
        },
    },
    //叠置牌机制（权袍等技能共用）：任意角色使用/打出叠置牌时均触发，不依赖授予技能。
    //叠置数据与封装函数见 precontent.js 的 game.xinxqp；授予叠置能力的技能应在 init 中
    //调用 lib.skill._xinxqp_diezhi.install()，效果中调用 game.xinxqp.stackOn(player, base, tops)
    _xinxqp_diezhi: {
        ruleSkill: true,
        charlotte: true,
        silent: true,
        //录像回放：game.addVideo("skill", player, ["_xinxqp_diezhi", info]) 由此恢复
        video(player, info) {
            game.xinxqp.video(player, info);
        },
        //机制安装（幂等）：包装addGaintag作显示层兜底 + 断线重连后按壳牌gaintag载荷重建叠置
        install() {
            game.xinxqp.installUI();
            if (!_status.postReconnect._xinxqp_diezhi) {
                _status.postReconnect._xinxqp_diezhi = [
                    function () {
                        const origin = ui.create.me;
                        ui.create.me = function () {
                            ui.create.me = origin;
                            const result = origin.apply(this, arguments);
                            game.xinxqp.rebuildAll();
                            return result;
                        };
                    },
                    [],
                ];
            }
        },
        subSkill: {
            //使用/打出结算开始前（先于lose发生），将壳牌叠置转移至事件暂存，杜绝lose分支误收回
            stash: {
                trigger: { player: ["useCardBegin", "respondBegin"] },
                charlotte:true,
                forced: true,
                silent: true,
                popup: false,
                filter(event, player) {
                    //useCard/respond创建时next.card被get.autoViewAs包装成VCard（player.js:7481/8074），实体牌本体在event.cards[0]；
                    //cardid一致即壳牌作为牌名本体被使用/打出（VCard构造器拷贝cardid），视为技材料不触发，由lose分支收回
                    const card = event.cards?.[0];
                    return game.xinxqp.isShell(card) && event.card?.cardid === card.cardid;
                },
                async content(event, trigger, player) {
                    const shell = trigger.cards[0];
                    trigger.xinxqp_stash = game.xinxqp.getStack(shell).slice();
                    //使用时刻的完整牌组快照：[底牌, ...剩余实体牌]，供useCardAfter等处读取
                    //（勿直接改trigger.cards：那会让叠置牌被useCard的lose一并带走，_loop将无牌可用）
                    trigger.xinxqp_used_all = [shell, ...trigger.xinxqp_stash];
                    game.xinxqp.broadcastClear(player, [shell]);
                },
            },
            //底牌使用/打出结算后，依次选择使用剩余的叠置实体牌
            loop: {
                trigger: { player: ["useCardAfter", "respondAfter"] },
                forced: true,
                charlotte:true,
                filter(event, player) {
                    //叠置列表由stash分支在使用/打出开始时转移至事件暂存
                    return event.xinxqp_stash?.length > 0;
                },
                async content(event, trigger, player) {
                    //事件card是VCard包装（player.js:7481/8074），实体壳牌本体在cards[0]
                    const shell = trigger.cards?.[0] ?? trigger.card;
                    const stack = trigger.xinxqp_stash;
                    delete trigger.xinxqp_stash;
                    //使用被取消（底牌回到手牌）时，将叠置重新挂回壳牌
                    if (player.getCards("h").includes(shell)) {
                        game.xinxqp.getStack(shell).push(...stack);
                        game.xinxqp.syncShell(player, shell);
                        return;
                    }
                    const rest = stack.slice();
                    while (rest.some(card => player.hasUseTarget(card))) {
                        if (player.isDead() || _status.over) break;
                        const result = await player
                            .chooseButton([`###叠置###<div class="text center">选择使用一张叠置牌（剩余${rest.length}张，未使用则收回之）</div>`, rest])
                            .set('filterButton', button => {
                                return get.player().hasUseTarget(button.link);
                            })
                            .set("ai", button => (player.hasUseTarget(button.link) ? get.order(button.link) : -1))
                            .forResult();
                        if (!result?.bool || !result?.links?.length) break;
                        const chosen = result.links[0];
                        if (!player.hasUseTarget(chosen)) {
                            //不可主动使用（如闪/无懈）：收回该牌后继续选择
                            rest.remove(chosen);
                            delete chosen.storage?.xinxqp_master;
                            const next = player.gain(chosen, "gain2");
                            next.xinxqp_recoup = true; //标记：本次gain为收回叠置实体牌，供技能（如重铸）识别
                            await next;
                            //game.log(player, "收回了暂无法使用的", chosen);
                            continue;
                        }
                        //addCount:false绕过次数限制（如已用过杀）
                        await player.chooseUseTarget(chosen, true, false);
                        if (chosen.parentNode !== ui.special) {
                            rest.remove(chosen); //已使用出去
                        }
                        //否则（使用被取消）留在剩余列表重新选择
                    }
                    for (const card of rest) delete card.storage?.xinxqp_master;
                    if (rest.length) {
                        if (player.isDead() || _status.over) {
                           await game.cardsDiscard(rest);
                        } else {
                            const next = player.gain(rest, "gain2");
                            next.xinxqp_recoup = true; //标记：本次gain为收回叠置实体牌，供技能（如重铸）识别
                            await next;
                        }
                    }
                },
            },
            //壳牌以非"作为自身被使用/打出"的方式离手（被弃置/偷取/作为材料等）时，叠置牌收回手牌
            lose: {
                trigger: { player: "loseAfter" },
                forced: true,
                charlotte:true,
                silent: true,
                popup: false,
                filter(event, player) {
                    //手牌（hs）与装备区（es）离手的壳牌都要收回叠置
                    return (event.hs || []).concat(event.es || []).some(card => game.xinxqp.isShell(card));
                },
                async content(event, trigger, player) {
                    const handled = [];
                    for (const card of trigger.hs.slice().concat(trigger.es?.slice() || [])) {
                        if (!game.xinxqp.isShell(card)) continue;
                        const stack = game.xinxqp.getStack(card);
                        //作为自身被使用/打出：由loop分支接管（沿祖先链检查useCard/respond的本身牌，避免误判）
                        let evt = trigger;
                        let inUse = false;
                        while (evt) {
                            //事件card被autoViewAs包装成VCard（player.js:7481/8074），需cardid比对实体牌本体
                            if ((evt.name == "useCard" || evt.name == "respond") && (evt.card === card || evt.card?.cardid === card.cardid)) {
                                inUse = true;
                                break;
                            }
                            evt = evt.parent;
                        }
                        if (inUse) continue;
                        handled.push(card);
                        for (const cardx of stack) delete cardx.storage?.xinxqp_master;
                        if (player.isDead() || _status.over) {
                            await game.cardsDiscard(stack);
                        } else {
                            const next = player.gain(stack, "gain2");
                            next.xinxqp_recoup = true; //标记：本次gain为收回叠置实体牌，供技能（如重铸）识别
                            await next;
                            //game.log(player, "收回了", card, "上的叠置牌");
                        }
                    }
                    if (handled.length) game.xinxqp.broadcastClear(player, handled);
                },
            },
            //角色死亡后，遗留于ui.special的叠置牌置入弃牌堆（死亡流程不走lose，需按归属标记清扫）
            die: {
                trigger: { player: "dieAfter" },
                forced: true,
                charlotte: true,
                silent: true,
                popup: false,
                filter(event, player) {
                    return Array.from(ui.special.childNodes).some(card => card.storage?.xinxqp_master === player);
                },
                async content(event, trigger, player) {
                    const cards = Array.from(ui.special.childNodes).filter(card => card.storage?.xinxqp_master === player);
                    for (const card of cards) delete card.storage.xinxqp_master;
                    if (cards.length) {
                        await game.cardsDiscard(cards);
                        game.log(player, "的叠置牌被置入弃牌堆");
                    }
                },
            },
        },
    },
    //出牌阶段出杀次数耗尽时机派发器（自定义事件：shaUsableExhausted，含 Before/Begin/End/After）
    _xinx_shaUsableExhausted: {
        ruleSkill: true,
        charlotte: true,
        silent: true,
        popup: false,
        firstDo: true,
        trigger: {
            player: ["phaseUseBefore", "chooseToUseBegin", "chooseToUseAfter"],
        },
        filter(event, player, name) {
            if (name === "phaseUseBefore") return true;
            return event.type === "phase" && player.isIn();
        },
        async content(event, trigger, player) {
            const triggerName = event.triggername;
            if (triggerName === "phaseUseBefore") {
                trigger._xinxPhaseStartShaUsable = player.getCardUsable("sha") > 0;
                return;
            }
            let exhausted = false;
            if (triggerName === "chooseToUseBegin") {
                const phaseUse = trigger.getParent("phaseUse");
                if (phaseUse && phaseUse.name === "phaseUse" && !phaseUse._xinxShaFirstChecked) {
                    phaseUse._xinxShaFirstChecked = true;
                    if (phaseUse._xinxPhaseStartShaUsable && player.getCardUsable("sha") <= 0) {
                        exhausted = true;
                    }
                }
                if (!exhausted) {
                    trigger._xinxHadShaUsable = player.getCardUsable("sha") > 0;
                    return;
                }
            } else if (triggerName === "chooseToUseAfter") {
                exhausted = Boolean(trigger._xinxHadShaUsable) && player.getCardUsable("sha") <= 0;
            }
            if (!exhausted) return;
            const next = game.createEvent("shaUsableExhausted");
            next.player = player;
            next.sourceEvent = trigger;
            next.setContent(async evt => {
                await evt.trigger("shaUsableExhausted");
            });
            await next;
            if (triggerName === "chooseToUseBegin" && player.isIn()) {
                trigger._xinxHadShaUsable = player.getCardUsable("sha") > 0;
            }
        },
    },
    //瞬逝技标签全局结算：带有 shunshiSkill: true 的技能在发动后自动失去本技能（同名技能可独立存在，见 precontent.js 的 game.xinxShunshi）
    _xinx_shunshiSkill: {
        ruleSkill: true,
        charlotte: true,
        silent: true,
        popup: false,
        forced: true,
        forceDie: true,
        firstDo: true,
        priority: Infinity,
        trigger: {
            player: ["logSkill", "useSkillAfter"],
        },
        filter(event, player) {
            if (event.skill && get.info(event.skill)?.charlotte) return false;
            const skill = event.sourceSkill || get.sourceSkillFor(event);
            if (!skill || !get.is.shunshiSkill?.(skill, player)) return false;
            return player.getSkills(true, false, false).includes(skill);
        },
        async content(event, trigger, player) {
            const skill = trigger.sourceSkill || get.sourceSkillFor(trigger);
            if (skill && player.getSkills(true, false, false).includes(skill)) {
                await player.removeSkills(skill);
                if (player.isIn()) {
                    const num = player.getSkills(null, false, false).filter(skill => {
                        const info = get.info(skill);
                        if (!info || info.charlotte || get.skillInfoTranslation(skill, player).length === 0) {
                            return false;
                        }
                        return info.shunshiSkill;
                    }).length;
                    const next = player.draw(num);
                    await next;
                }
                /* if (player.isIn()) {
                    const stat = player.getStat("card");
                    if (stat) {
                        stat.sha = 0;
                    }
                    const useCardHistory = player.getHistory("useCard");
                    if (Array.isArray(useCardHistory)) {
                        for (let i = useCardHistory.length - 1; i >= 0; i--) {
                            if (useCardHistory[i]?.card?.name === "sha") {
                                useCardHistory.splice(i, 1);
                            }
                        }
                    }
                    game.log(player, "视为未使用过", "#y【杀】");
                } */
            }
        },
    },
    // 假牌防泄漏全局兜底：
    // 1. 若技能在出牌阶段内被 tempBanSkill / disableSkill / removeSkill 失效，在下一次 chooseToUse/chooseToRespond 检查前自动清理残留假牌
    // 2. 在角色死亡（discard hejsx 之前）或出牌阶段结束时兜底清理，防止假牌流入弃牌堆或跨阶段残留
    _xinx_fakeCardGuard: {
        ruleSkill: true,
        charlotte: true,
        superCharlotte: true,
        silent: true,
        popup: false,
        forced: true,
        forceDie: true,
        firstDo: true,
        onChooseToUse(event) {
            if (game.online || !event?.player) return;
            for (const [skill, tags] of XINX_MANAGED_FAKE_SKILLS) {
                if (!event.player.hasSkill(skill)) {
                    clearFakeCards(event.player, tags);
                }
            }
        },
        onChooseToRespond(event) {
            if (game.online || !event?.player) return;
            for (const [skill, tags] of XINX_MANAGED_FAKE_SKILLS) {
                if (!event.player.hasSkill(skill)) {
                    clearFakeCards(event.player, tags);
                }
            }
        },
        trigger: {
            player: ["phaseUseAfter", "die"],
        },
        filter(event, player) {
            if (!hasManagedFakeCards(player, XINX_MANAGED_FAKE_TAGS)) return false;
            if (event.name === "die") return true;
            return !shouldKeepFakeCards(event, player);
        },
        async content(event, trigger, player) {
            clearFakeCards(player, XINX_MANAGED_FAKE_TAGS);
        },
    },
    // 固定伤害机制（跨模式通用）：
    // 伤害事件带 yyjlFixedDamage 标记时，在 damageBegin4 最后把伤害锁定为创建时的原始数值，
    // 不受任意增伤/减伤影响。用法：
    // target.damage({ num: 1, nature: 'thunder', source: me, yyjlFixedDamage: true })
    _yyjl_fixed_damage_engine: {
        ruleSkill: true,
        charlotte: true,
        forced: true,
        silent: true,
        lastDo: true,
        priority: -10000,
        trigger: {
            global: "damageBegin4",
        },
        filter(event) {
            return Boolean(event.yyjlFixedDamage) && !event._yyjlFixedDamageLocked;
        },
        async content(event, trigger) {
            trigger._yyjlFixedDamageLocked = true;
            trigger.num = typeof trigger.original_num === "number" ? trigger.original_num : 1;
        },
    },
});

//出血状态技能的翻译（_ 开头的技能会被 finishSkill 自动注册为全局技能）
/* lib.translate._xinxchuxue = "出血";
lib.translate._xinxchuxue_info = "你受到施加者造成的伤害结算后，施加者可以令你失去X点体力并清除你的出血状态。（X为你进入出血时至本次伤害结算后，累计受到的伤害数。重复被施加出血时X+1）"; */


