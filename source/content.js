import {lib, game, ui, get, ai, _status} from '../../../noname.js'
import { applyBackgroundFromConfig } from './background.js'
import { applyRightLayout } from './right/rightLayout.js'
import { correctContent } from './js/correct.js'
//不知道干嘛，但是不是大佬的话还是别动为妙
export async function content(config, pack){
    // 应用扩展设置里选中的游戏背景
    applyBackgroundFromConfig();
    // 注意：本体在 ui.create.arena() 之前执行扩展 content，此处 arena 尚不存在，
    // applyRightLayout 会静默跳过；真正的打标记由 extension.js 的 arenaReady 钩子完成
    applyRightLayout();
    await correctContent(config, pack);
}

/**
 * 判断技能是否为段数大于 2 的多段转换技
 * @param {string} skill - 技能名
 * @param {Object} [player] - 玩家对象
 * @returns {boolean}
 */
function isMultiZhuanhuanji(skill, player) {
    if (!skill || typeof skill !== 'string') return false;
    const info = get.info(skill);
    if (!info) return false;
    try {
        if (!get.is.zhuanhuanji(skill, player)) return false;
        if (typeof get.zhuanhuanItemNum === 'function') {
            return get.zhuanhuanItemNum(skill, player) > 2;
        }
        if ('zhuanhuanLimit' in info) {
            const { zhuanhuanLimit } = info;
            const num = typeof zhuanhuanLimit === 'function' ? parseInt(zhuanhuanLimit(skill, player)) : parseInt(zhuanhuanLimit);
            return num > 2;
        }
    } catch {}
    return false;
}

/**
 * 清理武将牌右上角与技能栏按钮上属于多段转换技的阴阳标志
 * @param {Object} player - 玩家对象
 */
function cleanupMultiZhuanhuanjiYinYang(player) {
    if (!player) return;
    try {
        player.node?.xSkillMarks?.querySelectorAll('.skillMarkItem.zhuanhuanji').forEach(el => {
            const skill = el.dataset.id;
            if (!isMultiZhuanhuanji(skill, player)) return;
            const info = get.info(skill);
            if (info?.limited || info?.intro?.content === 'limited') {
                el.classList.remove('zhuanhuanji', 'yin', 'yang');
                el.classList.add('xiandingji');
            } else {
                el.remove();
            }
        });

        if (player === game.me) {
            [ui.skillControl, ui.gskillControl].forEach(ctrl => {
                ctrl?.querySelectorAll('[data-id]').forEach(btn => {
                    const skill = btn.dataset.id;
                    if (!isMultiZhuanhuanji(skill, game.me)) return;
                    btn.querySelectorAll('.zhuanhuanji-mark, .skill-zhuanhuanji-img, .skill-zhuanhuan-icon, .yang, .ying').forEach(icon => icon.remove());
                });
            });
        }
    } catch {}
}

/**
 * 包装玩家的 markSkill / unmarkSkill / mark 方法，
 * 绕过原版十周年UI对声明了 zhuanhuanji 的多段转换技传统标记的屏蔽
 * @param {'markSkill'|'unmarkSkill'|'mark'} methodName
 */
function wrapPlayerMarkMethod(methodName) {
    const orig = lib.element.player?.[methodName];
    if (typeof orig !== 'function' || orig.__multiZhuanhuanjiWrapped) return;

    const wrapped = function (item) {
        if (isMultiZhuanhuanji(item, this)) {
            const info = lib.skill[item];
            if (info) {
                const has1 = Object.prototype.hasOwnProperty.call(info, 'zhuanhuanji');
                const has2 = Object.prototype.hasOwnProperty.call(info, 'zhuanhuanji2');
                const v1 = info.zhuanhuanji;
                const v2 = info.zhuanhuanji2;
                if (has1) delete info.zhuanhuanji;
                if (has2) delete info.zhuanhuanji2;
                let res;
                try {
                    res = orig.apply(this, arguments);
                } finally {
                    if (has1) info.zhuanhuanji = v1;
                    if (has2) info.zhuanhuanji2 = v2;
                }
                if (methodName === 'mark' && res?.text?.innerHTML === '☯') {
                    try {
                        const limit = get.zhuanhuanItemNum?.(item, this) || 2;
                        if (limit > 2) {
                            const index = (this.countMark(item) || 0) % limit;
                            const angle = index * (360 / limit);
                            res.text.reversed = angle;
                            res.text.style.transform = `rotate(${angle}deg)`;
                        }
                    } catch {}
                }
                return res;
            }
        }
        return orig.apply(this, arguments);
    };
    wrapped.__multiZhuanhuanjiWrapped = true;
    lib.element.player[methodName] = wrapped;
}

function wrapUpdateSkillControl() {
    const orig = ui.updateSkillControl;
    if (typeof orig !== 'function' || orig.__multiZhuanhuanjiWrapped) return;
    const wrapped = function (player) {
        const res = orig.apply(this, arguments);
        cleanupMultiZhuanhuanjiYinYang(player);
        return res;
    };
    wrapped.__multiZhuanhuanjiWrapped = true;
    ui.updateSkillControl = wrapped;
}

function applyMultiZhuanhuanjiCompat() {
    if (!window.decadeUI) return;

    wrapPlayerMarkMethod('markSkill');
    wrapPlayerMarkMethod('unmarkSkill');
    wrapPlayerMarkMethod('mark');
    wrapUpdateSkillControl();

    if (Array.isArray(game.players)) {
        game.players.forEach(p => cleanupMultiZhuanhuanjiYinYang(p));
    }
}

/**
 * 初始化多段转换技（段数 > 2）的十周年UI通用兼容补丁
 * 须在 extension.arenaReady 中调用（晚于十周年UI content 阶段初始化）
 */
export function initMultiZhuanhuanjiCompat() {
    if (window.__multiZhuanhuanjiDecadeCompat) return;
    window.__multiZhuanhuanjiDecadeCompat = true;

    applyMultiZhuanhuanjiCompat();
    setTimeout(applyMultiZhuanhuanjiCompat, 0);
}
