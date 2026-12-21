import { lib, game, get } from '../../../../noname.js';

const AUDIO_BASE = 'ext:永夜之境/audio/';
// 自动搜索语音目录列表（按从上到下顺序查找，越靠前优先级越高；后续新增目录直接往这里加）
export const AUDIO_SEARCH_DIRS = [
    'ext:永夜之境/audio/cardVoice/',
    'ext:永夜之境/audio/',
];
const FALLBACK_NATURES = new Set(['fire', 'thunder', 'ice', 'kami', 'stab', 'poison', 'water']);
// 缓存已成功命中的路径，避免同一文件名每次重复试探
const resolvedPathCache = new Map();

/**
 * 区间语音辅助函数：voiceRange('xinxzhaoyue', 5, 8)
 * 生成 ['xinxzhaoyue5', 'xinxzhaoyue6', 'xinxzhaoyue7', 'xinxzhaoyue8']
 * @param {string} prefix 文件名前缀
 * @param {number} start 起始编号
 * @param {number} end 结束编号
 * @param {string} [ext=''] 可选扩展名，如 '.mp3' / '.ogg'
 * @returns {string[]}
 */
export function voiceRange(prefix, start, end, ext = '') {
    const step = start <= end ? 1 : -1;
    const list = [];
    for (let i = start; step > 0 ? i <= end : i >= end; i += step) {
        list.push(`${prefix}${i}${ext}`);
    }
    return list;
}

/**
 * ==========================================
 * 角色自定义出牌语音配置表
 * ==========================================
 * 匹配优先级（命中非空语音即播放；留空数组 [] 或未填则自动向下一级兜底，全部未命中走原版语音）：
 *   1. 带属性牌名：如 sha_fire / sha_thunder / sha_ice / sha_kami
 *   2. 基础牌名：如 sha / shan / tao / jiu / wuxie / juedou ...
 *      （属性杀如 sha_fire / sha_thunder 未单独配置或留空 [] 时，会自动继承 sha 的语音数组）
 *      （多个牌名共用一组语音时，用引号+逗号合写键名即可：'wugu,taoyuan': [...]；单牌键优先于合写键）
 *   3. 自定义条件 rules：[{ filter(card, player) { ... }, audio: ... }]
 *   4. 伤害牌兜底 damage：get.is.damageCard(card) 为 true 时生效
 *   5. 任意牌兜底 default（可选）
 *
 * 每项的值均支持以下写法：
 *   - 数组：['xinxzhaoyue1', 'xinxzhaoyue2']
 *   - 区间简写：'xinxzhaoyue5~8' 或 ['xinxzhaoyue1', 'xinxzhaoyue5~8']
 *   - 辅助函数：voiceRange('xinxzhaoyue', 5, 8)
 *   - 动态函数：() => 'xinxzhaoyue' + get.rand(5, 8)  （每次出牌实时随机，也支持 (card, player) 参数）
 *
 * 目录查找顺序：
 *   - 支持在角色配置里填可选的 audioDir（字符串或字符串数组，如 'cardVoice/xinx_xin/'）作为该角色优先目录
 *   - 然后按 AUDIO_SEARCH_DIRS 顺序依次查找（默认：audio/cardVoice/ -> audio/）
 */
export const characterCardVoices = {
    xinx_xin: {
        audioDir: 'cardVoice/xinx_xin/',
        sha: ['xinxzhaoyue1.mp3', 'xinxzhaoyue2.mp3' ,'xinxzhaoyue3~4.mp3'],
        // 属性杀（sha_fire / sha_thunder / sha_ice / sha_kami 等）留空或不写时，自动继承 sha 的数组语音
        sha_fire: [],
        sha_thunder: [],
        shan: ['xinxzhaoyue11~12.mp3'],
        tao:['……何似在人间。.mp3'],
        shunshou:['xinxzhaoyue7.mp3'],
        guohe:['xinxzhaoyue8.mp3'],
        'wugu,taoyuan':['此身本无我，不过借尘寰。.mp3'],
        'lebu,bingliang':['嗯？但凭御者差遣。.mp3'],
        wuzhong:['xinxxinding7.mp3'],
        juedou:['xinxzhaoyue9.mp3'],
        wuxie:['一念千相。.mp3'],
        // 伤害牌通用兜底（对应 get.is.damageCard(card)，在未命中上面具体牌名时生效）
        damage: ['xinxzhaoyue5~6.mp3','xinxzhaoyue10.mp3',],
    },
    xinx_jinxi: {
        audioDir: 'cardVoice/xinx_jinxi/',
        //sha: ['xinxchengsui1~4.mp3'],
        // 属性杀（sha_fire / sha_thunder / sha_ice / sha_kami 等）留空或不写时，自动继承 sha 的数组语音
        sha_fire: [],
        sha_thunder: [],
        shan: ['万物流转。.mp3','朝月辰夕。.mp3'],
        damage: ['xinxchengsui1~6.mp3'],
    },
};

/**
 * 展开区间简写，如 'xinxzhaoyue5~8' -> ['xinxzhaoyue5', 'xinxzhaoyue6', 'xinxzhaoyue7', 'xinxzhaoyue8']
 * @param {string} item
 * @returns {string[]}
 */
function expandVoiceItem(item) {
    if (typeof item !== 'string' || !item) return [];
    const match = item.match(/^(.*?)(\d+)\s*~\s*(\d+)(\.[a-z0-9]+)?$/i);
    if (!match) return [item];
    const [, prefix, startStr, endStr, ext = ''] = match;
    return voiceRange(prefix, Number(startStr), Number(endStr), ext);
}

/**
 * 解析单条语音配置，返回最终选中的文件名（未配置或空数组返回 null）
 * @param {string | string[] | Function | undefined} entry
 * @param {object} card
 * @param {object} player
 * @returns {string | null}
 */
function resolveVoiceEntry(entry, card, player) {
    if (!entry) return null;
    if (typeof entry === 'function') {
        entry = entry(card, player);
    }
    if (!entry) return null;

    if (typeof entry === 'string') {
        const list = expandVoiceItem(entry);
        return list.length ? list.randomGet() : null;
    }

    if (Array.isArray(entry)) {
        if (!entry.length) return null;
        const pool = [];
        for (const item of entry) {
            const val = typeof item === 'function' ? item(card, player) : item;
            if (typeof val === 'string' && val) {
                pool.push(...expandVoiceItem(val));
            } else if (Array.isArray(val)) {
                for (const sub of val) {
                    if (typeof sub === 'string' && sub) {
                        pool.push(...expandVoiceItem(sub));
                    }
                }
            }
        }
        return pool.length ? pool.randomGet() : null;
    }

    return null;
}

/**
 * 规范化传入 playCardAudio 的 card 参数，同时兼容字符串形式的 'sha_fire'
 * @param {string | object} card
 * @returns {object | null}
 */
function normalizeCardObject(card) {
    if (!card) return null;
    if (typeof card === 'string') {
        const idx = card.lastIndexOf('_');
        if (idx > 0) {
            const base = card.slice(0, idx);
            const maybeNature = card.slice(idx + 1);
            const isNature = (lib.nature && typeof lib.nature.has === 'function' && lib.nature.has(maybeNature))
                || FALLBACK_NATURES.has(maybeNature);
            if (isNature && (!lib.card || lib.card[base])) {
                return { name: base, nature: maybeNature };
            }
        }
        return { name: card };
    }
    return card;
}

/**
 * 从角色配置中查找与指定牌名匹配的条目（支持单键如 'wugu' 及逗号合写键如 'wugu,taoyuan'）
 * 精确单键优先于逗号合写键
 * @param {object} config
 * @param {string} targetKey
 * @returns {Array}
 */
function getConfigEntries(config, targetKey) {
    const matched = [];
    if (Object.prototype.hasOwnProperty.call(config, targetKey)) {
        matched.push(config[targetKey]);
    }
    for (const rawKey of Object.keys(config)) {
        if (!rawKey.includes(',') && !rawKey.includes('，')) continue;
        const keys = rawKey.split(/[,，]/).map(k => k.trim()).filter(Boolean);
        if (keys.includes(targetKey)) {
            matched.push(config[rawKey]);
        }
    }
    return matched;
}

/**
 * 按优先级从角色配置中匹配一条语音
 * @param {object} config
 * @param {object} card
 * @param {object} player
 * @returns {string | null}
 */
function pickCharacterCardVoice(config, card, player) {
    const natures = typeof get.natureList === 'function' ? get.natureList(card).filter(Boolean) : (card.nature ? [card.nature] : []);
    const candidates = [];

    // 1. 优先匹配带属性的牌名（多属性组合 -> 单属性，如 sha_fire / sha_thunder）
    if (natures.length > 1) {
        candidates.push(...getConfigEntries(config, `${card.name}_${natures.join('_')}`));
    }
    for (const nature of natures) {
        candidates.push(...getConfigEntries(config, `${card.name}_${nature}`));
    }

    // 2. 兜底匹配基础牌名（所有属性杀如 sha_fire / sha_thunder / sha_ice / sha_kami 均在此自动继承 sha 的数组语音）
    candidates.push(...getConfigEntries(config, card.name));

    // 3. 自定义条件规则
    if (Array.isArray(config.rules)) {
        for (const rule of config.rules) {
            if (rule && typeof rule.filter === 'function' && rule.filter(card, player)) {
                candidates.push(rule.audio);
            }
        }
    }

    // 4. 伤害牌兜底（get.is.damageCard）
    if (get.is && typeof get.is.damageCard === 'function' && get.is.damageCard(card)) {
        candidates.push(config.damage);
    }

    // 5. 角色通用出牌兜底（可选）
    candidates.push(config.default);

    for (const entry of candidates) {
        const picked = resolveVoiceEntry(entry, card, player);
        if (picked) return picked;
    }
    return null;
}

/**
 * 规范化搜索目录路径
 * @param {string} dir
 * @returns {string}
 */
function normalizeDir(dir) {
    const full = /^(ext:|db:|blob:|data:|https?:|\.\.\/)/i.test(dir)
        ? dir
        : `${AUDIO_BASE}${dir.replace(/^\/+/, '')}`;
    return full.endsWith('/') ? full : `${full}/`;
}

/**
 * 为目标语音文件名生成按优先级排序的候选路径列表
 * @param {string} file
 * @param {string[]} [extraDirs=[]]
 * @returns {string[]}
 */
function buildCandidatePaths(file, extraDirs = []) {
    if (/^(ext:|db:|blob:|data:|https?:|\.\.\/)/i.test(file)) {
        return [file];
    }
    const cleanFile = file.replace(/^\/+/, '');
    const dirs = [];
    // 若文件名本身已显式带子目录（如 'cardVoice/xxx.mp3'），优先直接拼接在 AUDIO_BASE 下
    if (cleanFile.includes('/')) {
        dirs.push(AUDIO_BASE);
    }
    dirs.push(...extraDirs, ...AUDIO_SEARCH_DIRS);
    const uniqueDirs = [...new Set(dirs.filter(Boolean).map(normalizeDir))];
    // game.playAudio 在无扩展名时会自动补 .mp3，显式带 .ogg/.wav 等后缀时原样保留
    return uniqueDirs.map(dir => `${dir}${cleanFile}`);
}

/**
 * 按候选路径顺序尝试播放，失败自动回退下一个目录，并缓存成功命中的路径
 * @param {string} file
 * @param {string[]} [extraDirs=[]]
 */
function playAudioWithFallback(file, extraDirs = []) {
    const cacheKey = `${extraDirs.join('|')}::${file}`;
    if (resolvedPathCache.has(cacheKey)) {
        game.playAudio(resolvedPathCache.get(cacheKey));
        return;
    }

    const candidates = buildCandidatePaths(file, extraDirs);
    const tryNext = index => {
        if (index >= candidates.length) return;
        const currentPath = candidates[index];
        game.playAudio({
            path: currentPath,
            onCanPlay: () => {
                resolvedPathCache.set(cacheKey, currentPath);
            },
            onError: () => {
                tryNext(index + 1);
            },
        });
    };
    tryNext(0);
}

/**
 * 安装角色自定义出牌语音拦截（兼容原有钟会/郭嘉/杜预出牌语音）
 */
export function initCustomCardVoices() {
    if (typeof game.playCardAudio !== 'function' || game.playCardAudio.__xinxCustomVoiceWrapped) {
        return;
    }

    const originPlayCardAudio = game.playCardAudio;

    const wrapped = function (card, sex) {
        if (lib.config?.extension_永夜之境_custom_voice_switch === false) {
            return originPlayCardAudio.call(this, card, sex);
        }

        const cardObj = normalizeCardObject(card);
        if (!cardObj?.name || get.itemtype(sex) !== 'player') {
            return originPlayCardAudio.call(this, card, sex);
        }

        if (!lib.config.background_audio || (get.type(cardObj) === 'equip' && !lib.config.equip_audio)) {
            return;
        }

        const player = sex;
        const charNames = [player.name, player.name1, player.name2].filter(Boolean);
        for (const charName of charNames) {
            const voiceConfig = characterCardVoices[charName];
            if (!voiceConfig) continue;
            const voice = pickCharacterCardVoice(voiceConfig, cardObj, player);
            if (voice) {
                const extraDirs = voiceConfig.audioDir
                    ? (Array.isArray(voiceConfig.audioDir) ? voiceConfig.audioDir : [voiceConfig.audioDir])
                    : [];
                playAudioWithFallback(voice, extraDirs);
                return;
            }
        }

        return originPlayCardAudio.call(this, card, sex);
    };

    wrapped.__xinxCustomVoiceWrapped = true;
    game.playCardAudio = wrapped;
}
