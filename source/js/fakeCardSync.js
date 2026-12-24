import { lib, game, ui, get, _status } from "../../../../noname.js";

/**
 * 判断在某个 chooseToUse / chooseToRespond / useCard / respond / phaseUse 事件结束后，
 * 是否应该暂时保留假牌（避免出牌阶段内或嵌套询问时频繁销毁再重建导致手牌区反复刷新）。
 *
 * @param {object} event 当前触发事件
 * @param {object} player 角色
 * @returns {boolean}
 */
export function shouldKeepFakeCards(event, player) {
    if (!event || !player || !player.isAlive()) {
        return false;
    }

    // 1. 当前处于该角色未跳过且未结束的出牌阶段内
    const phaseUse = event.getParent?.("phaseUse");
    if (
        phaseUse &&
        phaseUse.name === "phaseUse" &&
        phaseUse.player === player &&
        !phaseUse.skipped &&
        !phaseUse.finished
    ) {
        // 如果是出牌阶段主 chooseToUse 且玩家选择了“结束出牌”（result.bool 为假），则阶段即将结束，立即清理
        if (event.name === "chooseToUse" && event.type === "phase" && !event.result?.bool) {
            return false;
        }
        return true;
    }

    // 2. 如果外层仍有同角色未结束的 chooseToUse / chooseToRespond（如嵌套无懈、八卦、护驾等）
    let parent = event.getParent?.();
    while (parent && parent.name) {
        if (
            (parent.name === "chooseToUse" || parent.name === "chooseToRespond") &&
            parent.player === player &&
            !parent.finished
        ) {
            return true;
        }
        parent = parent.getParent?.();
    }

    return false;
}

/**
 * 检查角色是否持有指定 tag 的假牌。
 *
 * @param {object} player
 * @param {string | string[]} tags
 * @returns {boolean}
 */
export function hasManagedFakeCards(player, tags) {
    if (!player) return false;
    const tagList = Array.isArray(tags) ? tags : [tags];
    return player.getCards("s", card => card.isFake && tagList.some(tag => card.hasGaintag(tag))).length > 0;
}

/**
 * 清理指定 tag 列表对应的所有假牌。
 *
 * @param {object} player
 * @param {string | string[]} tags
 */
export function clearFakeCards(player, tags) {
    if (!player) return;
    const tagList = Array.isArray(tags) ? tags : [tags];
    const cards = player.getCards("s", card => card.isFake && tagList.some(tag => card.hasGaintag(tag)));
    if (cards.length) {
        game.deleteFakeCards(cards);
    }
}

/**
 * 将 useCard / respond 事件中的假牌替换为对应的真牌，并返回被替换掉的假牌列表（仅删除用掉的那几张，不动其余假牌）。
 *
 * @param {object} trigger useCard 或 respond 事件
 * @param {Array} realCards 当前合法的真牌集合
 * @param {string | string[]} tags 该技能对应的 gaintag 列表
 * @returns {Array} 实际被使用并替换掉的假牌数组
 */
export function replaceFakeCardsInEvent(trigger, realCards, tags) {
    const usedFakes = [];
    if (!trigger?.cards?.length || !realCards?.length) {
        return usedFakes;
    }
    const tagList = Array.isArray(tags) ? tags : [tags];
    for (let i = 0; i < trigger.cards.length; i++) {
        const card = trigger.cards[i];
        if (!card?.isFake || !tagList.some(tag => card.hasGaintag?.(tag))) {
            continue;
        }
        const realCard = realCards.find(c => c.cardid == card._cardid);
        if (realCard) {
            usedFakes.push(card);
            trigger.cards[i] = realCard;
            if (trigger.card && Array.isArray(trigger.card.cards)) {
                const idx = trigger.card.cards.indexOf(card);
                if (idx !== -1) {
                    trigger.card.cards[idx] = realCard;
                } else if (trigger.card.cards[i] === card) {
                    trigger.card.cards[i] = realCard;
                }
            }
        }
    }
    return usedFakes;
}

/**
 * 增量同步假牌：
 * - 复用 _cardid、tag、牌面信息完全一致的已有假牌（不销毁、不重建、不触发手牌区闪烁）
 * - 仅删除已失效的假牌
 * - 仅创建并 directgains 新增的假牌
 * - 若有新增假牌或真手牌穿插到假牌之后（如十周年UI directgain append），仅做最小化 DOM 顺序微调
 *
 * @param {object} player 角色
 * @param {Array<{ card: object, tag: string, className?: string, label?: string }>} entries 目标假牌条目（按期望顺序）
 * @param {string | string[]} allTags 该技能管理的所有 gaintag
 */
export function syncFakeCards(player, entries, allTags) {
    if (!player || game.online) {
        return;
    }
    const tagList = Array.isArray(allTags) ? allTags : [allTags];
    const existing = player.getCards("s", card => card.isFake && tagList.some(tag => card.hasGaintag(tag)));

    if (!entries || !entries.length) {
        if (existing.length) {
            game.deleteFakeCards(existing);
        }
        return;
    }

    // 1. 按 tag:cardid 归类现有假牌
    const existingByKey = new Map();
    for (const fake of existing) {
        const matchedTag = tagList.find(tag => fake.hasGaintag(tag));
        const key = `${matchedTag}:${fake._cardid}`;
        if (!existingByKey.has(key)) {
            existingByKey.set(key, []);
        }
        existingByKey.get(key).push(fake);
    }

    // 2. 逐项匹配：能复用的假牌保留原 DOM 节点，无法复用的进入待创建列表
    const keptSet = new Set();
    const matchedFakes = new Array(entries.length).fill(null);
    const toAddByTag = new Map();

    for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        const real = entry?.card;
        if (!real) continue;

        const key = `${entry.tag}:${real.cardid}`;
        const pool = existingByKey.get(key);
        let reused = null;
        if (pool && pool.length) {
            const idx = pool.findIndex(
                fake =>
                    fake.name === real.name &&
                    fake.suit === real.suit &&
                    fake.number === real.number &&
                    (fake.nature || null) === (real.nature || null)
            );
            if (idx !== -1) {
                reused = pool.splice(idx, 1)[0];
            }
        }

        if (reused) {
            keptSet.add(reused);
            matchedFakes[i] = reused;
            if (entry.className && !reused.classList.contains(entry.className)) {
                reused.classList.add(entry.className);
            }
            if (entry.label !== undefined && reused.node?.gaintag && reused.node.gaintag.innerHTML !== entry.label) {
                reused.node.gaintag.innerHTML = entry.label;
            }
        } else {
            if (!toAddByTag.has(entry.tag)) {
                toAddByTag.set(entry.tag, []);
            }
            toAddByTag.get(entry.tag).push({ index: i, entry });
        }
    }

    // 3. 仅删除失效的旧假牌
    const toRemove = existing.filter(fake => !keptSet.has(fake));
    if (toRemove.length) {
        game.deleteFakeCards(toRemove);
    }

    // 4. 仅创建并添加新增的假牌
    for (const [tag, list] of toAddByTag.entries()) {
        const realCards = list.map(item => item.entry.card);
        const fakes = game.createFakeCards(realCards);
        for (let j = 0; j < fakes.length; j++) {
            const fake = fakes[j];
            const { index, entry } = list[j];
            if (entry.className) {
                fake.classList.add(entry.className);
            }
            matchedFakes[index] = fake;
        }
        player.directgains(fakes, null, tag);
        for (let j = 0; j < fakes.length; j++) {
            const fake = fakes[j];
            const { entry } = list[j];
            if (entry.label !== undefined && fake.node?.gaintag) {
                fake.node.gaintag.innerHTML = entry.label;
            }
        }
    }

    // 5. 最小化 DOM 顺序校正：
    //    (a) 若出牌阶段摸入的新真手牌被十周年UI追加在 glows 假牌后面，把那几张真手牌挪回首个 glows 假牌之前
    //    (b) 若同技能假牌相对顺序变化（如牌堆底补牌、观星改序），仅移动错位节点而不重建
    const orderedFakes = matchedFakes.filter(Boolean);
    if (orderedFakes.length) {
        const parent = orderedFakes[0].parentNode;
        if (parent) {
            let reordered = false;

            const children = Array.from(parent.children);
            const firstGlow = children.find(
                node => !node.classList.contains("removing") && node.classList.contains("glows")
            );
            if (firstGlow) {
                let seenGlow = false;
                for (const node of children) {
                    if (node.classList.contains("removing")) continue;
                    if (node === firstGlow) {
                        seenGlow = true;
                        continue;
                    }
                    if (seenGlow && !node.classList.contains("glows")) {
                        parent.insertBefore(node, firstGlow);
                        reordered = true;
                    }
                }
            }

            if (orderedFakes.length > 1 && orderedFakes.every(f => f.parentNode === parent)) {
                for (let i = orderedFakes.length - 2; i >= 0; i--) {
                    const cur = orderedFakes[i];
                    const next = orderedFakes[i + 1];
                    if (cur.nextSibling !== next) {
                        parent.insertBefore(cur, next);
                        reordered = true;
                    }
                }
            }

            if (reordered && (player == game.me || _status.video)) {
                ui.updatehl();
            }
        }
    }
}

/**
 * 判断单张候选牌当前是否可被角色使用（统一用于循环前预检、技能 filter、UI 过滤）。
 *
 * 相比直接调用 player.hasUseTarget(card)：
 * - 正确处理 notarget:true 牌
 * - 正确校验 info.multicheck（如【借刀杀人】）
 * - 正确校验 selectTarget 最小目标数（并对 singleCard 牌做专门处理）
 * - 显式区分是否无视距离（nodistance）与是否无视使用次数（ignoreUsable）
 *
 * @param {object} card 候选真牌或假牌
 * @param {object} player 使用者
 * @param {object} [options]
 * @param {boolean} [options.nodistance=false] 是否无距离限制
 * @param {boolean} [options.ignoreUsable=true] 是否跳过使用次数检查（如酒每回合限一次、杀出牌阶段限一次）
 * @param {Function|object} [options.filterCard] 额外的牌过滤条件（不要在此检查 get.position，位置校验请用 validateCard）
 * @param {Function} [options.filterTarget] 自定义目标过滤函数 (card, player, target) => boolean
 * @param {object} [options.event] 可选事件上下文
 * @returns {boolean}
 */
export function canUseFakeCardCandidate(card, player, options = {}) {
    if (!card || !player || player.isDead() || player.isOut()) {
        return false;
    }
    const {
        nodistance = false,
        ignoreUsable = true,
        filterCard,
        filterTarget,
        event,
    } = options;
    const evt = event || _status.event;
    if (filterCard) {
        const cardFilterFn = typeof filterCard === "function" ? filterCard : get.filter(filterCard);
        if (!cardFilterFn(card, player, evt)) {
            return false;
        }
    }
    const info = get.info(card);
    if (!info) {
        return false;
    }
    if (info.multicheck && !info.multicheck(card, player)) {
        return false;
    }
    if (!lib.filter.cardEnabled(card, player, evt)) {
        return false;
    }
    const prevAddCountExtra = evt?.addCount_extra;
    try {
        if (!ignoreUsable && !lib.filter.cardUsable(card, player, evt)) {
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
        if (!range) {
            return false;
        }
        const targetCheck = typeof filterTarget === "function"
            ? current => Boolean(filterTarget(card, player, current, evt))
            : current => {
                if (!nodistance && !lib.filter.targetInRange(card, player, current)) {
                    return false;
                }
                return Boolean(lib.filter.targetEnabledx(card, player, current));
            };
        if (range[1] === -1) {
            return game.hasPlayer2(targetCheck, true);
        }
        // 借刀杀人等 singleCard 牌，只需存在合法第一目标（filterTarget 本身会校验第二目标）
        const minNeed = info.singleCard ? 1 : Math.max(1, range[0] || 1);
        let count = 0;
        return game.hasPlayer2(current => {
            if (targetCheck(current)) {
                count++;
                if (count >= minNeed) {
                    return true;
                }
            }
            return false;
        }, true);
    } finally {
        if (evt && evt.addCount_extra !== prevAddCountExtra) {
            if (prevAddCountExtra === undefined) {
                delete evt.addCount_extra;
            } else {
                evt.addCount_extra = prevAddCountExtra;
            }
        }
    }
}

/**
 * 内部函数：将 chooseToUse 返回结果中的指定 tag 假牌替换为真牌，并修复 VCard 的 cardid / storage / skills。
 *
 * @param {object} result chooseToUse 的 result
 * @param {Map<object, object>} fakeToReal 假牌节点 -> 真牌映射
 * @param {Map<string, object>} idToReal realCard.cardid -> 真牌映射
 * @param {string} tag 假牌 gaintag
 * @param {object} player 角色
 * @param {Function} [validateCard] 真牌有效性二次校验
 * @param {object} ctx 上下文
 * @returns {{ ok: boolean, swappedRealCards: Array, usedFakeCards: Array }}
 */
function restoreFakeCardsInChooseResult(result, fakeToReal, idToReal, tag, player, validateCard, ctx) {
    const swappedRealCards = [];
    const usedFakeCards = [];
    if (!result || !result.bool) {
        return { ok: false, swappedRealCards, usedFakeCards };
    }
    const cards = Array.isArray(result.cards) ? result.cards : [];
    for (let i = 0; i < cards.length; i++) {
        const chosen = cards[i];
        if (!chosen?.isFake) {
            continue;
        }
        if (!fakeToReal.has(chosen) && !chosen.hasGaintag?.(tag)) {
            // 非本封装托管的假牌不应被误用
            return { ok: false, swappedRealCards, usedFakeCards };
        }
        const realCard = fakeToReal.get(chosen) || idToReal.get(chosen._cardid);
        if (!realCard) {
            return { ok: false, swappedRealCards, usedFakeCards };
        }
        if (typeof validateCard === "function" && !validateCard(realCard, player, ctx)) {
            return { ok: false, swappedRealCards, usedFakeCards };
        }
        usedFakeCards.push(chosen);
        swappedRealCards.push(realCard);
        cards[i] = realCard;
        if (result.card === chosen) {
            result.card = realCard;
        } else if (result.card && Array.isArray(result.card.cards)) {
            const idx = result.card.cards.indexOf(chosen);
            if (idx !== -1) {
                result.card.cards[idx] = realCard;
            } else if (result.card.cards[i] === chosen) {
                result.card.cards[i] = realCard;
            }
            if (result.card.cardid === chosen.cardid) {
                result.card.cardid = realCard.cardid;
            }
        }
    }
    // 普通直接用牌（非转化技）：用真牌重建 VCard，确保 cardid / storage / skills / wunature 完整同步
    if (!result.skill && cards.length === 1 && swappedRealCards.length === 1 && cards[0] === swappedRealCards[0]) {
        result.card = get.autoViewAs(swappedRealCards[0]);
    }
    // 最终防线：禁止任何假牌流入 useCard / 弃牌堆
    if (cards.some(c => c?.isFake) || result.card?.isFake || (Array.isArray(result.card?.cards) && result.card.cards.some(c => c?.isFake))) {
        return { ok: false, swappedRealCards, usedFakeCards };
    }
    return { ok: true, swappedRealCards, usedFakeCards };
}

/**
 * 将一组非手牌（如弃牌堆、武将牌上、牌堆等）以假牌形式复制到手牌区，通过原生 chooseToUse 供玩家选择并使用对应真牌。
 *
 * 适用场景：替代早期的 `chooseButton + chooseUseTarget` 或手写 `createFakeCards + directgains + chooseToUse + useResult`。
 * 作为普通 async 辅助函数执行，不额外嵌套 GameEvent，从而保持 `useCard` 的父事件链与原技能一致。
 *
 * @param {object} player 执行用牌的角色
 * @param {object} options 配置项
 * @param {Array|Function} options.cards 候选真牌数组，或动态获取函数 `(ctx) => Card[]`
 * @param {string} [options.tag] 假牌 gaintag（决定牌角标文字，默认自动生成唯一 tag；传入技能名如 `"xinxluexin"` 会自动显示技能名）
 * @param {string|Function} [options.prompt] 询问提示语，支持字符串或 `(ctx) => string`
 * @param {string|Function} [options.prompt2] 次级提示语，支持字符串或 `(ctx) => string`
 * @param {boolean} [options.loop=false] 是否循环使用直至玩家取消或无牌可用（与 maxUse 二选一）
 * @param {number} [options.maxUse] 最多使用次数（默认 loop=true 时为 Infinity，否则为 1）
 * @param {boolean} [options.includeHand=false] 是否同时允许使用玩家真实手牌（如【保和】）
 * @param {boolean} [options.addCount=false] 使用的牌是否计入使用次数（默认 false，并正确同步到 useCard 事件）
 * @param {boolean} [options.ignoreUsable] 选牌时是否跳过次数上限检查（默认等于 `addCount === false`）
 * @param {boolean} [options.nodistance=false] 是否无距离限制（兼容【借刀杀人】等 singleCard 目标选择）
 * @param {boolean|Function} [options.forced=false] 是否强制使用，支持布尔或 `(ctx) => boolean`
 * @param {boolean} [options.allowSkill=false] 是否允许在本次选牌中发动转化技/主动技（默认 false，防止无关技能劫持牌池）
 * @param {boolean} [options.allowReuse=false] 循环模式下是否允许同一张真牌被再次纳入候选（默认 false，防止弃牌堆循环复用同一张牌）
 * @param {boolean} [options.chooseonly=false] 若为 true，则仅选牌并还原真牌后返回结果，不自动执行 useResult
 * @param {Function} [options.validateCard] 每次循环前及使用前的真牌有效性校验 `(card, player, ctx) => boolean`（例如 `card => get.position(card, true) === "d"`）
 * @param {Function|object} [options.filterCard] 额外的牌过滤条件（注意：须可联机序列化，勿引用外部局部变量；位置判断请放 validateCard）
 * @param {Function} [options.filterTarget] 自定义目标过滤 `(card, player, target, event) => boolean`（须可联机序列化）
 * @param {Function} [options.ai1] 自定义选牌 AI（默认使用 chooseToUse 原生 `get.cacheOrder`）
 * @param {Function} [options.ai2] 自定义选目标 AI（默认使用 chooseToUse 原生 `get.cacheEffectUse`）
 * @param {string} [options.className] 附加到假牌节点的自定义 CSS 类名
 * @param {string|Function} [options.label] 覆写假牌角标文本，支持字符串或 `(realCard) => string`
 * @param {string|Array} [options.logSkill] 实际确认用牌时调用 `player.logSkill` 的参数
 * @param {object} [options.useProps] 附加到每次 `useCard` 事件上的额外属性（如 `{ from_xinxluexin: true }`）
 * @param {Function} [options.beforeUse] 假牌清理完毕、即将执行 `useResult` 前的回调 `(ctx) => boolean|void|Promise`，返回 `false` 可中止本次使用
 * @param {Function} [options.onUseEvent] `player.useResult` 创建出事件后、`await` 执行前的回调 `(useEvent, ctx) => void`
 * @param {Function} [options.afterUse] 每次 `await useEvent` 结算完毕后的回调 `(ctx) => boolean|void|Promise`，返回 `false` 可提前结束循环
 * @returns {Promise<{ bool: boolean, count: number, cards: Array, events: Array, results: Array, lastResult: object|null, lastEvent: object|null }>}
 */
export async function chooseToUseFakeCards(player, options = {}) {
    const emptyReturn = {
        bool: false,
        count: 0,
        cards: [],
        events: [],
        results: [],
        lastResult: null,
        lastEvent: null,
    };
    if (!player || player.isDead() || player.isOut() || game.online) {
        return emptyReturn;
    }

    const {
        cards: cardsInput,
        tag = `_xinx_fake_use_${get.id()}`,
        prompt = "是否使用一张牌",
        prompt2,
        loop = false,
        maxUse: maxUseInput,
        includeHand = false,
        addCount = false,
        ignoreUsable: ignoreUsableInput,
        nodistance = false,
        forced = false,
        allowSkill = false,
        allowReuse = false,
        chooseonly = false,
        validateCard,
        filterCard: customFilterCard,
        filterTarget: customFilterTarget,
        ai1,
        ai2,
        className,
        label,
        logSkill,
        useProps,
        beforeUse,
        onUseEvent,
        afterUse,
    } = options;

    const maxUse = typeof maxUseInput === "number" ? maxUseInput : (loop ? Infinity : 1);
    const ignoreUsable = ignoreUsableInput !== undefined ? Boolean(ignoreUsableInput) : addCount === false;
    const staticPool = Array.isArray(cardsInput) ? cardsInput.slice() : null;
    const usedRealSet = new Set();
    const usedRealCards = [];
    const usedEvents = [];
    const usedResults = [];
    let usedCount = 0;

    const cardCheckOpts = {
        nodistance,
        ignoreUsable,
        filterCard: customFilterCard,
        filterTarget: customFilterTarget,
    };

    const userFilterCardFn = customFilterCard
        ? (typeof customFilterCard === "function" ? customFilterCard : get.filter(customFilterCard))
        : null;

    while (usedCount < maxUse) {
        if (!player.isIn() || player.isDead() || player.isOut()) {
            break;
        }

        const iterCtx = {
            player,
            usedCount,
            maxUse,
            remaining: Number.isFinite(maxUse) ? maxUse - usedCount : Infinity,
            usedCards: usedRealCards.slice(),
            usedEvents: usedEvents.slice(),
        };

        // 1. 实时获取并去重、校验当前合法的候选真牌
        const rawList = typeof cardsInput === "function" ? (cardsInput(iterCtx) || []) : (staticPool || []);
        const seenIds = new Set();
        const validRealCards = [];
        for (const c of rawList) {
            if (!c || c.isFake) continue;
            if (!allowReuse && usedRealSet.has(c)) continue;
            const key = c.cardid || c;
            if (seenIds.has(key)) continue;
            seenIds.add(key);
            if (typeof validateCard === "function" && !validateCard(c, player, iterCtx)) continue;
            validRealCards.push(c);
        }

        // 2. 动态筛选当前真正可用的候选牌（防止牌面/位置/目标变化后弹出空选牌窗口）
        const usableFakePool = validRealCards.filter(c => canUseFakeCardCandidate(c, player, cardCheckOpts));
        const hasUsableHand = includeHand && player.getCards("h").some(c => !c.isFake && canUseFakeCardCandidate(c, player, cardCheckOpts));
        if (!usableFakePool.length && !hasUsableHand) {
            break;
        }

        // 3. 仅在有可用候选真牌时创建并注入假牌，使用 try/finally 保证绝对不泄漏
        const fakeToReal = new Map();
        const idToReal = new Map();
        let createdFakes = [];
        let chooseEvt = null;
        let result = null;
        let restored = null;

        try {
            if (usableFakePool.length) {
                createdFakes = game.createFakeCards(usableFakePool);
                for (let i = 0; i < createdFakes.length; i++) {
                    const fake = createdFakes[i];
                    const real = usableFakePool[i];
                    fakeToReal.set(fake, real);
                    if (real.cardid) {
                        idToReal.set(real.cardid, real);
                    }
                    if (real.storage && Object.keys(real.storage).length) {
                        fake.storage = get.copy(real.storage);
                    }
                    if (className) {
                        fake.classList.add(className);
                    }
                }
                player.directgains(createdFakes, null, tag);
                if (label !== undefined) {
                    for (let i = 0; i < createdFakes.length; i++) {
                        const fake = createdFakes[i];
                        const real = usableFakePool[i];
                        const text = typeof label === "function" ? label(real, player) : label;
                        if (text !== undefined && fake.node?.gaintag) {
                            fake.node.gaintag.innerHTML = text;
                        }
                    }
                }
            }

            iterCtx.usableCards = usableFakePool.slice();
            const promptText = typeof prompt === "function" ? prompt(iterCtx) : prompt;
            const prompt2Text = typeof prompt2 === "function" ? prompt2(iterCtx) : prompt2;
            const isForced = typeof forced === "function" ? Boolean(forced(iterCtx)) : Boolean(forced);

            chooseEvt = player.chooseToUse();
            chooseEvt.set("position", includeHand ? "hs" : "s");
            chooseEvt.set("prompt", promptText);
            if (prompt2Text !== undefined) {
                chooseEvt.set("prompt2", prompt2Text);
            }
            chooseEvt.set("addCount", addCount);
            chooseEvt.set("chooseonly", true);
            if (isForced) {
                chooseEvt.set("forced", true);
            }
            chooseEvt.set("_xinxFakeTag", tag);
            chooseEvt.set("_xinxFakeAllowHand", Boolean(includeHand));
            chooseEvt.set("_xinxFakeIgnoreUsable", Boolean(ignoreUsable));
            chooseEvt.set("_xinxFakeNoDistance", Boolean(nodistance));
            chooseEvt.set("_xinxFakeAllowSkill", Boolean(allowSkill));
            if (userFilterCardFn) {
                chooseEvt.set("_xinxFakeUserFilterCard", userFilterCardFn);
            }
            if (typeof customFilterTarget === "function") {
                chooseEvt.set("_xinxFakeUserFilterTarget", customFilterTarget);
            }
            if (!allowSkill) {
                chooseEvt.set("_skillChoice", []);
            }
            if (typeof ai1 === "function") {
                chooseEvt.set("ai1", ai1);
            }
            if (typeof ai2 === "function") {
                chooseEvt.set("ai2", ai2);
            }

            // 注意：filterCard 与 filterTarget 会被 event.send() 序列化到联机客机，不可引用任何外部闭包变量！
            chooseEvt.set("filterCard", function (card, player2, event2) {
                const evt = event2 || _status.event;
                const p = player2 || get.player();
                const fakeTag = evt?._xinxFakeTag;
                const allowHand = evt?._xinxFakeAllowHand;
                const skipUsable = evt?._xinxFakeIgnoreUsable;
                const isRealCardItem = get.itemtype(card) === "card";
                if (isRealCardItem) {
                    const isTaggedFake = Boolean(card.isFake && fakeTag && card.hasGaintag?.(fakeTag));
                    if (!isTaggedFake) {
                        if (!allowHand || get.position(card) !== "h" || card.isFake) {
                            return false;
                        }
                    }
                } else if (!evt?._xinxFakeAllowSkill) {
                    return false;
                }
                if (typeof evt?._xinxFakeUserFilterCard === "function" && !evt._xinxFakeUserFilterCard(card, p, evt)) {
                    return false;
                }
                const info = get.info(card);
                if (!info) {
                    return false;
                }
                if (info.multicheck && !info.multicheck(card, p)) {
                    return false;
                }
                if (!lib.filter.cardEnabled(card, p, evt)) {
                    return false;
                }
                if (!skipUsable && !lib.filter.cardUsable(card, p, evt)) {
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
                    range = select(card, p);
                    if (typeof range === "number") {
                        range = [range, range];
                    }
                }
                game.checkMod(card, p, range, "selectTarget", p);
                if (!range) {
                    return false;
                }
                const filterTargetFn = evt?.filterTarget || lib.filter.filterTarget;
                if (range[1] === -1) {
                    return game.hasPlayer2(current => Boolean(filterTargetFn(card, p, current)), true);
                }
                const minNeed = info.singleCard ? 1 : Math.max(1, range[0] || 1);
                let count = 0;
                return game.hasPlayer2(current => {
                    if (filterTargetFn(card, p, current)) {
                        count++;
                        if (count >= minNeed) {
                            return true;
                        }
                    }
                    return false;
                }, true);
            });

            chooseEvt.set("filterTarget", function (card, player2, target) {
                const evt = _status.event;
                if (typeof evt?._xinxFakeUserFilterTarget === "function") {
                    return Boolean(evt._xinxFakeUserFilterTarget(card, player2, target, evt));
                }
                if (evt?._xinxFakeNoDistance) {
                    return Boolean(lib.filter.targetEnabledx(card, player2, target));
                }
                return Boolean(lib.filter.filterTarget(card, player2, target));
            });

            if (Array.isArray(allowSkill)) {
                const enabledWhitelist = allowSkill.filter(skill => lib.filter.filterEnable(chooseEvt, player, skill));
                chooseEvt.set("_skillChoice", enabledWhitelist);
            }

            result = await chooseEvt.forResult();
            if (result?.bool && (result.cards?.length || result.skill)) {
                restored = restoreFakeCardsInChooseResult(result, fakeToReal, idToReal, tag, player, validateCard, iterCtx);
            }
        } finally {
            // 无论确认、取消还是异常，都在进入 useResult 前统一通过 game.deleteFakeCards 清理本轮全部假牌（兼容联机）
            const toDelete = new Set(createdFakes);
            for (const c of player.getCards("s", card => card.isFake && card.hasGaintag?.(tag))) {
                toDelete.add(c);
            }
            if (toDelete.size) {
                game.deleteFakeCards(Array.from(toDelete));
            }
        }

        if (!result?.bool || !restored?.ok) {
            break;
        }

        const stepCtx = {
            player,
            result,
            cards: result.cards ? result.cards.slice() : [],
            swappedRealCards: restored.swappedRealCards.slice(),
            usedCount: usedCount + 1,
            maxUse,
            remaining: Number.isFinite(maxUse) ? maxUse - usedCount - 1 : Infinity,
            usedCards: usedRealCards.slice(),
            usedEvents: usedEvents.slice(),
        };

        if (!chooseonly && typeof beforeUse === "function") {
            const goon = await beforeUse(stepCtx);
            if (goon === false) {
                break;
            }
        }

        // 记录已使用的真牌（防止循环复用）
        for (const realCard of restored.swappedRealCards) {
            if (!allowReuse) {
                usedRealSet.add(realCard);
            }
            usedRealCards.push(realCard);
        }
        // 若使用了真实手牌（includeHand:true），同样计入 usedRealCards
        if (includeHand && Array.isArray(result.cards)) {
            for (const c of result.cards) {
                if (c && !restored.swappedRealCards.includes(c)) {
                    usedRealCards.push(c);
                }
            }
        }

        usedResults.push(result);
        usedCount++;
        stepCtx.usedCards = usedRealCards.slice();

        if (chooseonly) {
            break;
        }

        if (logSkill) {
            if (typeof logSkill === "string") {
                player.logSkill(logSkill);
            } else if (Array.isArray(logSkill)) {
                player.logSkill.apply(player, logSkill);
            }
        }

        // 传入 chooseEvt 作为第二个参数，确保 addCount / oncard / respondTo 等配置正确同步到 useCard
        const useEvt = player.useResult(result, chooseEvt);
        if (useEvt) {
            if (addCount === false) {
                useEvt.set("addCount", false);
            }
            if (useProps && typeof useProps === "object") {
                for (const [k, v] of Object.entries(useProps)) {
                    useEvt.set(k, v);
                }
            }
            if (typeof onUseEvent === "function") {
                onUseEvent(useEvt, stepCtx);
            }
            usedEvents.push(useEvt);
            stepCtx.useEvent = useEvt;
            await useEvt;
        }

        if (typeof afterUse === "function") {
            const goon = await afterUse(stepCtx);
            if (goon === false) {
                break;
            }
        }
    }

    return {
        bool: usedCount > 0,
        count: usedCount,
        cards: usedRealCards,
        events: usedEvents,
        results: usedResults,
        lastResult: usedResults.length ? usedResults[usedResults.length - 1] : null,
        lastEvent: usedEvents.length ? usedEvents[usedEvents.length - 1] : null,
    };
}
