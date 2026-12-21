import {lib,game,ui,get,ai,_status} from '../../noname.js'
import {content, initMultiZhuanhuanjiCompat} from './source/content.js'
import {precontent} from './source/precontent.js'
import config from './source/config.js'
import help from './source/help.js'
import character from './source/packages/main/character.js'
import skill from './source/packages/main/skill.js'
import card from './source/packages/main/card.js'
import basic from './source/basic.js'
import { refreshBackgroundItem, installDisableCleanupHook } from './source/background.js'
import modePrepare from './source/mode/prepare.js'
import { initRightLayout, applyRightLayout } from './source/right/rightLayout.js'
import { initMenuStyle } from './source/menuStyle.js'
import { initCardDragSort } from './source/cardDragSort.js'
import { initExtensionMenuEnhance } from './source/extensionMenuEnhance.js'
import { initCharacterDetail } from './source/characterDetail/characterDetail.js'
import { initVersusAndDialogPatch } from './source/versusPatch.js'
//import { initFullfaceStyle } from './source/fullfaceStyle.js'
export let type = 'extension';
lib.init.css(lib.assetURL + 'extension/永夜之境', 'extension');
lib.init.css(lib.assetURL + 'extension/永夜之境', 'card');



// 自建整卡面卡样式（见 source/fullfaceStyle.js）
//initFullfaceStyle();

// 自建整卡面卡：卡定义里写 fullface: true，这里按卡名注入样式；
// 不修改十周年UI，只影响带标记的卡
const fullfaceCards = Object.keys(card.card).filter(name => card.card[name]?.fullface);
if (fullfaceCards.length) {
    document.getElementById('yongye-fullface-style')?.remove();
    const style = document.createElement('style');
    style.id = 'yongye-fullface-style';
    style.textContent = fullfaceCards
        .map(
            name => `
.card[data-card-name="${name}"] > .top-name {
    display: none !important;
}
.card[data-card-name="${name}"][data-suit="heart"] > .suit-num,
.card[data-card-name="${name}"][data-suit="diamond"] > .suit-num {
    color: #df0101;
    text-shadow: 0 0 3px #fff, 0 0 8px #fff;
}
.card[data-card-name="${name}"][data-suit="club"] > .suit-num,
.card[data-card-name="${name}"][data-suit="spade"] > .suit-num {
    color: #010101;
    text-shadow: 0 0 3px #fff, 0 0 8px #fff;
}`,
        )
        .join('\n');
    document.head.appendChild(style);
}



// 《永夜将临》UI 重构统一设计变量（:root 规范）
const yyjlTokensCssLink = document.createElement('link');
yyjlTokensCssLink.rel = 'stylesheet';
yyjlTokensCssLink.href = `${lib.assetURL}extension/永夜之境/source/mode/yyjl/ui/tokens.css?t=${Date.now()}`;
document.head.appendChild(yyjlTokensCssLink);
// 《永夜将临》类杀戮尖塔肉鸽模式样式表
const yyjlCssLink = document.createElement('link');
yyjlCssLink.rel = 'stylesheet';
yyjlCssLink.href = `${lib.assetURL}extension/永夜之境/source/mode/yyjl/ui/yyjl.css?t=${Date.now()}`;
document.head.appendChild(yyjlCssLink);
// 《永夜将临》第一批重构：入口大厅样式表
const yyjlLobbyCssLink = document.createElement('link');
yyjlLobbyCssLink.rel = 'stylesheet';
yyjlLobbyCssLink.href = `${lib.assetURL}extension/永夜之境/source/mode/yyjl/ui/lobby.css?t=${Date.now()}`;
document.head.appendChild(yyjlLobbyCssLink);
// 《永夜将临》第二批重构：开局筹备页（选命途 + 选武将）样式表
const yyjlSetupCssLink = document.createElement('link');
yyjlSetupCssLink.rel = 'stylesheet';
yyjlSetupCssLink.href = `${lib.assetURL}extension/永夜之境/source/mode/yyjl/ui/setup.css?t=${Date.now()}`;
document.head.appendChild(yyjlSetupCssLink);
// 《永夜将临》第三批重构：局内顶部通用状态栏 + 通用事件与抉择界面样式表
const yyjlEventCssLink = document.createElement('link');
yyjlEventCssLink.rel = 'stylesheet';
yyjlEventCssLink.href = `${lib.assetURL}extension/永夜之境/source/mode/yyjl/ui/event.css?t=${Date.now()}`;
document.head.appendChild(yyjlEventCssLink);
// 《永夜将临》第四批重构：战后奖励三选一界面样式表
const yyjlRewardCssLink = document.createElement('link');
yyjlRewardCssLink.rel = 'stylesheet';
yyjlRewardCssLink.href = `${lib.assetURL}extension/永夜之境/source/mode/yyjl/ui/reward.css?t=${Date.now()}`;
document.head.appendChild(yyjlRewardCssLink);
// 《永夜将临》第五批重构：爬塔路线地图界面样式表
const yyjlMapCssLink = document.createElement('link');
yyjlMapCssLink.rel = 'stylesheet';
yyjlMapCssLink.href = `${lib.assetURL}extension/永夜之境/source/mode/yyjl/ui/map.css?t=${Date.now()}`;
document.head.appendChild(yyjlMapCssLink);
// 《永夜将临》重构：永夜商铺界面样式表
const yyjlShopCssLink = document.createElement('link');
yyjlShopCssLink.rel = 'stylesheet';
yyjlShopCssLink.href = `${lib.assetURL}extension/永夜之境/source/mode/yyjl/ui/shop.css?t=${Date.now()}`;
document.head.appendChild(yyjlShopCssLink);
// 《永夜将临》通用浮层弹窗四件套（图鉴 / 构筑总览 / 技能替换 / 秘宝宝箱）样式表
const yyjlModalsCssLink = document.createElement('link');
yyjlModalsCssLink.rel = 'stylesheet';
yyjlModalsCssLink.href = `${lib.assetURL}extension/永夜之境/source/mode/yyjl/ui/modals.css?t=${Date.now()}`;
document.head.appendChild(yyjlModalsCssLink);
// 《永夜将临》抽卡模式样式表
const yyjlGachaCssLink = document.createElement('link');
yyjlGachaCssLink.rel = 'stylesheet';
yyjlGachaCssLink.href = `${lib.assetURL}extension/永夜之境/source/mode/yyjl/ui/gacha.css?t=${Date.now()}`;
document.head.appendChild(yyjlGachaCssLink);
// 本体UI右手布局：样式表（带时间戳防 service-worker/磁盘缓存）+ data 标记 + 镜像补丁
const rightLayoutCssLink = document.createElement('link');
rightLayoutCssLink.rel = 'stylesheet';
rightLayoutCssLink.href = `${lib.assetURL}extension/永夜之境/source/right/right-layout.css?t=${Date.now()}`;
document.head.appendChild(rightLayoutCssLink);
// 叠置牌右键详情（图四小卡面区）样式表
const diezhiCssLink = document.createElement('link');
diezhiCssLink.rel = 'stylesheet';
diezhiCssLink.href = `${lib.assetURL}extension/永夜之境/source/js/diezhi.css?t=${Date.now()}`;
document.head.appendChild(diezhiCssLink);
export default async function(){
    const extensionInfo = await lib.init.promises.json(`${basic.extensionDirectoryPath}info.json`);
    // 扫描 image/newbackground 文件夹，填充设置页中的背景列表
    await refreshBackgroundItem();
    // 扩展被关闭后本体不会加载扩展代码（importExtension 用空扩展顶替），
    // 所以“关闭时清理启动背景”只能在还开着的时候接管：见 background.js
    installDisableCleanupHook();
    // 本体UI右手布局：安装 updatec 镜像补丁并按配置打 data 标记
    initRightLayout();
    // 独立武将资料页面：接管 ui.click.charactercard（受扩展设置开关控制，开始界面即可生效）
    initCharacterDetail();
    // 扩展列表位置记忆与拖拽排序（零本体修改：在 ui.create.menu 创建扩展菜单后挂载）
    initExtensionMenuEnhance();
    let extension = {
        name:extensionInfo.name,
        editable:false,
        content,
        precontent,
        prepare: modePrepare,
        // 本体在 ui.create.arena() 完成后调用 lib.arenaReady 队列；
        // 注意扩展的 content 运行于 arena 创建之前，不能在那里设置 #arena 的 data 标记
        //arenaReady: applyRightLayout,
        arenaReady() {
            applyRightLayout();
            // 菜单美化同样要等 arena 创建后再挂样式，避免影响开始菜单
            initMenuStyle();
            // 手牌拖拽排序（移植自十周年UI，兼容十周年UI与本体UI）
            initCardDragSort();
            // 对决候选武将数覆写 + 选将框防遮挡自适应高度补丁（晚于模式与十周年UI加载）
            initVersusAndDialogPatch();
            // 多段转换技（段数>2）十周年UI通用兼容：放行传统标记并隐藏阴阳标志
            initMultiZhuanhuanjiCompat();
            // 兜底确保扩展列表位置记忆与拖拽排序已挂载
            initExtensionMenuEnhance();
        },
        config,
        help,
        package:{
        intro: `<li>扩展版本：${extensionInfo.version}`,
		author:extensionInfo.author,
        character,
        card,
        skill},
        files:{'character':[],'card':[],'skill':[],'audio':[]}
    };
    Object.keys(extensionInfo).filter(key=>key!='name').forEach(key=>extension.package[key]=extensionInfo[key]);
    return extension;
}
