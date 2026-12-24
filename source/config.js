import {lib, game, ui, get, ai, _status} from '../../../noname.js';
import { getBackgroundRowHTML, openBackgroundWindow } from './backgroundWindow.js';
import { applyMenuStyle } from './menuStyle.js';
import { applyCardDragSort } from './cardDragSort.js';
import { EXTENSION_MENU_ENHANCE_KEY, applyExtensionMenuEnhance, resetExtensionMenuSort } from './extensionMenuEnhance.js';
import { CONFIG_ENABLE_KEY, setCharacterDetailTheme, setCharacterDetailSkillPinyin, setCharacterDetailSkillBadge, setCharacterDetailBookPalette, setCharacterDetailVoiceSubtitle } from './characterDetail/characterDetail.js';
import { resetGachaProfile } from './mode/yyjl/core/gachaState.js';
import { GACHA_SAVE_RUN_KEY, GACHA_META_PROFILE_KEY } from './mode/yyjl/core/runState.js';

const SECTION_STATE_CONFIG_KEY = 'yyzj_config_collapsed_sections_v1';
let sectionRestoreScheduled = false;

function getSavedSectionStates() {
	const saved = lib.config?.[SECTION_STATE_CONFIG_KEY];
	return saved && typeof saved === 'object' ? { ...saved } : {};
}

function saveSectionState(sectionId, collapsed) {
	const next = getSavedSectionStates();
	if (collapsed) {
		next[sectionId] = true;
	} else {
		delete next[sectionId];
	}
	lib.config[SECTION_STATE_CONFIG_KEY] = next;
	game.saveConfig(SECTION_STATE_CONFIG_KEY, next);
}

function getSectionItems(headerNode) {
	const items = [];
	let cur = headerNode?.nextElementSibling;
	while (cur) {
		if (cur.querySelector && cur.querySelector('.yyzj-cfg-section')) break;
		const cfgName = cur._link?.config?._name;
		if (cfgName === 'extension_永夜之境_edit' || cfgName === 'extension_永夜之境_delete') break;
		const plain = (cur.textContent || '').trim();
		if (plain === '删除此扩展' || plain === '确认删除' || plain === '编辑此扩展') break;
		items.push(cur);
		cur = cur.nextElementSibling;
	}
	return items;
}

function applySectionCollapsed(headerNode, collapsed) {
	const sectionEl = headerNode?.querySelector('.yyzj-cfg-section');
	if (!sectionEl) return;
	const items = getSectionItems(headerNode);
	for (const item of items) {
		item.classList.toggle('yyzj-cfg-collapsed-item', collapsed);
	}
	sectionEl.classList.toggle('is-collapsed', collapsed);
	const arrow = sectionEl.querySelector('.yyzj-cfg-section-arrow');
	if (arrow) arrow.textContent = collapsed ? '▶' : '▼';
	const hint = sectionEl.querySelector('.yyzj-cfg-section-hint');
	if (hint) hint.textContent = collapsed ? `展开 (${items.length})` : '收起';
}

function findExtensionConfigPage() {
	if (!ui.menuContainer) return null;
	// 若扩展页已挂载在菜单 DOM 中，直接查找
	const direct = Array.from(ui.menuContainer.querySelectorAll('.left.pane > .menubutton')).find(
		el => el.mode === 'extension_永夜之境'
	);
	if (direct?.link) return direct.link;
	// 扩展页尚未切到前台时，通过顶部“扩展”标签的 _link 读取离屏页
	const extTab = Array.from(ui.menuContainer.querySelectorAll('.menu-tab > div')).find(
		el => el.textContent?.trim() === '扩展'
	);
	const leftPane = extTab?._link?.firstChild;
	if (!leftPane) return null;
	const btn = Array.from(leftPane.childNodes).find(el => el.mode === 'extension_永夜之境');
	return btn?.link || null;
}

function restoreSavedSections(retryCount = 0) {
	const page = findExtensionConfigPage();
	if (!page) {
		if (retryCount < 5) {
			setTimeout(() => restoreSavedSections(retryCount + 1), 80);
		} else {
			sectionRestoreScheduled = false;
		}
		return;
	}
	const saved = getSavedSectionStates();
	const headers = page.querySelectorAll('.config');
	for (const headerNode of headers) {
		const sectionEl = headerNode.querySelector('.yyzj-cfg-section');
		if (!sectionEl) continue;
		const id = sectionEl.dataset.yyzjSection;
		applySectionCollapsed(headerNode, Boolean(saved[id]));
	}
	sectionRestoreScheduled = false;
}

function scheduleRestoreSections() {
	if (sectionRestoreScheduled) return;
	sectionRestoreScheduled = true;
	queueMicrotask(() => restoreSavedSections(0));
}

function renderSectionHeaderHTML(id, title, color, collapsed) {
	return (
		`<span class="yyzj-cfg-section${collapsed ? ' is-collapsed' : ''}" data-yyzj-section="${id}" style="--yyzj-sec-color:${color};">` +
			`<span class="yyzj-cfg-section-arrow">${collapsed ? '▶' : '▼'}</span>` +
			`<span class="yyzj-cfg-section-title" style="color:${color};">${title}</span>` +
			`<span class="yyzj-cfg-section-line"></span>` +
			`<span class="yyzj-cfg-section-hint" style="color:${color};">${collapsed ? '展开' : '收起'}</span>` +
		`</span>`
	);
}

function createSectionDivider(id, title, color) {
	return {
		get name() {
			scheduleRestoreSections();
			const collapsed = Boolean(getSavedSectionStates()[id]);
			return renderSectionHeaderHTML(id, title, color, collapsed);
		},
		clear: true,
		onclick() {
			const sectionEl = this.querySelector('.yyzj-cfg-section');
			if (!sectionEl) return false;
			const nextCollapsed = !sectionEl.classList.contains('is-collapsed');
			applySectionCollapsed(this, nextCollapsed);
			saveSectionState(id, nextCollapsed);
			return false;
		},
	};
}

export default {
	loadUpdateContent: { //参考《忽悠宇宙》
		// 👇 font-family: \'Songti SC\', \'SimSun\',
		name: '<div style="display:inline-block; padding: 6px 18px; background-color: rgba(255,255,255,0.1); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 6px; color: #ffffff;  serif; font-size: 18px; text-shadow: 0 1px 2px rgba(0,0,0,0.8); cursor: pointer; box-shadow: 0 4px 6px rgba(0,0,0,0.3);">更新日志 · 查看</div>',
		onclick() {
			if (lib.node) game.open(lib.assetURL + 'extension/永夜之境/image/author/history_code.html');
			else {
				const hight = document.body.offsetHeight;
				const wigth = document.body.offsetWidth;
				let xinx_log = ui.create.div('',
					`<div style="z-index:2147483647">
						<div style="top:40px">
							<iframe width="${wigth}px" height="${hight - 40}px" src="${lib.assetURL}extension/永夜之境/image/author/history_code.html"
								style="box-sizing:border-box;border:medium double green">
							</iframe>
						</div>
					</div>`, ui.window);
				ui.create.div('',
					`<div style=" height: 40px; width: ${wigth}px; background-color:rgb(11, 208, 215); text-align: center; z-index: 2147483647">
						<font size="6em">》》》点击此处关闭《《《</font>
					</div>`, xinx_log, () => (xinx_log.delete()));
			}
		},
		clear: true,
	},
	qq: {
			name: '<span style="font-size:17px;">交流群·查看▶</span>',
			clear: true,
			onclick() {
				if (this.group == undefined) {
					var more = ui.create.div('.group',
						`永夜之境：</b>1076996650</br>
						<img src ="${lib.assetURL}extension/永夜之境/image/author/author_qqun.jpg" style ="width: 220px">`);
					this.parentNode.insertBefore(more, this.nextSibling);
					this.group = more;
					this.innerHTML = '<span style = "font-size:17px;">交流群·查看▼</span>';
				} else {
					this.parentNode.removeChild(this.group);
					delete this.group;
					this.innerHTML = '<span style = "font-size:17px; ">交流群·查看▶</span>';
				};
			},
	},
	general_divider: createSectionDivider('general', '常规/常用设置', '#67d5ff'),
	video_skippable: {
		name: "允许点击跳过视频",
		init: false, // 默认值
		intro: "开启后，播放角色变身视频时点击屏幕可直接跳过。默认关闭。",
		onclick: function (item) {
			// 立即保存设置
			game.saveConfig('extension_永夜之境_video_skippable', item);
		}
	},
	/* video_enable: {
		name: "开启技能视频动画",
		init: true, // 默认开启
		intro: "开启后，播放角色变身视频时会播放全屏视频。默认开启。",
		onclick: function (item) {
			game.saveConfig('extension_永夜之境_video_enable', item);
		}
	}, */
	/* yeshunguang_end_video: {
        name: "开启叶瞬光退幻视频",
        init: true,
        intro: "开启后，播放叶瞬光退幻视频。",
        onclick: function(item) {
            game.saveConfig('extension_永夜之境_yeshunguang_end_video', item);
        }
    }, */
	custom_voice_switch: {
		name: "开启特定角色出牌语音",
		init: true, 
		intro: "开启后，特定角色将播放专属出牌语音。<br>目前支持角色：钟会、郭嘉、杜预、心等。",
		onclick: function(item) {
			game.saveConfig('extension_永夜之境_custom_voice_switch', item);
		}
	},
	voice_quick_play: {
		name: "技能台词选择播放按钮",
		init: true,
		intro: "开启后，武将资料页的技能台词前会显示圆形播放按钮，点击可直接播放对应的台词。",
		onclick: function(item) {
			game.saveConfig('extension_永夜之境_voice_quick_play', item);
		}
	},
	versus_choice_num: {
		name: "对决模式候选武将数",
		init: 7,
		input: true,
		intro: "对决模式（欢乐、四国、剑阁等）初始候选武将数（默认 7，修改后下一局生效）。",
		onblur(e) {
			const text = e.target;
			const raw = text.innerText.trim();
			let num = Number(raw);
			if (raw === '' || Number.isNaN(num)) {
				num = 7;
			} else if (num < 1) {
				num = 1;
			} else if (!Number.isInteger(num)) {
				num = Math.round(num);
			}
			text.innerText = num;
			game.saveConfig('extension_永夜之境_versus_choice_num', num);
		},
	},
	free_choose_optimize: {
		name: "自由选将势力折叠优化",
		init: true,
		intro: "开启后，自由选将第一行仅保留常用势力，其余扩展势力折叠进「更多」面板并自适应增高选将框（下一局生效）。",
		onclick(item) {
			game.saveConfig('extension_永夜之境_free_choose_optimize', Boolean(item));
		},
	},
	//========== 界面 ==========
	background_divider: createSectionDivider('beautify', '美化/实用功能', '#5eead4'),
	background_image: {
		// 点击打开独立的选择窗口，所以这里用 getter 让设置行也能显示当前背景
		get name() {
			return getBackgroundRowHTML();
		},
		clear: true,
		onclick() {
			openBackgroundWindow(this);
			// 返回 false 可以撤销点击产生的高亮状态
			return false;
		},
	},
	right_layout: {
		name: "本体UI右手布局",
		init: false,
		intro: "切换后需重启游戏生效，十周年UI开启时保持关闭。",
		onclick: function(item) {
			game.saveConfig('extension_永夜之境_right_layout', item);
			game.reload();
		}
	},
	menu_prettify: {
		name: "菜单美化",
		init: false,
		intro: "移植自《十周年UI》：开启后菜单变为全屏样式。",
		onclick: function (item) {
			game.saveConfig('extension_永夜之境_menu_prettify', item);
			applyMenuStyle(Boolean(item));
		},
	},
	card_drag_sort: {
		name: "优化版卡牌拖拽",
		init: false,
		intro: "开启后手牌可以左右拖拽排序，向上拖出可触发本体拖拽出牌（兼容十周年UI与本体UI，切换后立即生效）。",
		onclick: function (item) {
			const enabled = Boolean(item);
			game.saveConfig('extension_永夜之境_card_drag_sort', enabled);
			applyCardDragSort(enabled);
		},
	},
	extension_menu_enhance: {
		name: "扩展列表拖拽排序",
		init: false,
		intro: "开启后可拖拽左侧扩展项自由调整显示顺序（鼠标拖动 / 触屏长按拖动，按 Esc 取消）。关闭后仅锁定防误拖，已保存的顺序与上次打开位置记忆仍常驻生效。",
		onclick: function (item) {
			const enabled = Boolean(item);
			game.saveConfig(EXTENSION_MENU_ENHANCE_KEY, enabled);
			applyExtensionMenuEnhance(enabled);
		},
	},
	extension_menu_reset_sort: {
		name: "重置扩展列表自定义排序",
		clear: true,
		onclick() {
			if (confirm('确定要恢复扩展列表的默认显示顺序吗？')) {
				resetExtensionMenuSort();
				alert('已恢复扩展列表默认顺序。');
			}
			return false;
		},
	},
	mvp: {
		name: "MVP结算",
		init: false,
		intro: "移植自《点绛唇》：游戏结束后显示MVP页面及结算页。",
	},
	background_ziliaoye: createSectionDivider('ziliaoye', '资料页美化', '#f6c453'),
	character_detail_enable: {
		name: "新版武将资料页",
		init: false,
		intro: "开启后接管本体武将资料页；关闭则切回本体原生资料页，无需重启。",
		onclick: function (item) {
			game.saveConfig(CONFIG_ENABLE_KEY, Boolean(item));
		},
	},
	character_detail_theme: {
		name: "武将资料页风格",
		init: "auto",
		item: {
			sgs: "三国古卷风",
			yongye: "星穹二次元风",
			native: "本体经典半透风",
			auto: "跟随本体主题（简约/音乐/木纹）",
			book: "典藏书页风（可选色板）",
		},
		intro: "切换新版武将资料页的视觉主题（也可在资料页右上角一键实时切换）。",
		onclick: function (item) {
			setCharacterDetailTheme(item);
		},
	},
	character_detail_book_palette: {
		name: "书页风色板选择",
		init: "paper",
		item: {
			paper: "素雅书页（白纸黑字）",
			celadon: "青瓷水墨（淡青国风）",
			frost: "冰霜雪境（冷白档案）",
			sakura: "绯樱手账（暖白柔粉）",
			parchment: "鎏金羊皮（复古古书）",
			midnight: "深海墨蓝（护眼夜读）",
			obsidian: "玄墨鎏金（黑曜香槟金）",
		},
		intro: "选择「典藏书页风」的整体配色方案（共 7 套），切换后立即生效，资料页右上角也提供色板圆点快捷切换。",
		onclick: function (item) {
			setCharacterDetailBookPalette(item);
		},
	},
	character_detail_skill_pinyin: {
		name: "资料页技能名拼音/ID",
		init: "off",
		item: {
			off: "全部风格隐藏",
			native: "仅本体/主题风显示",
			all: "全部风格显示",
		},
		intro: "开启后资料的技能名显示拼音或代码标识符（需同时在本体设置中开启技能拼音/标识符才会有内容）。",
		onclick: function (item) {
			setCharacterDetailSkillPinyin(item);
		},
	},
	character_detail_skill_badge: {
		name: "资料页技能类型标签",
		init: false,
		intro: "开启后在技能名旁显示技能类型徽章（如主/被/锁/限/觉/转等）；关闭后隐藏，无需重启。",
		onclick: function (item) {
			setCharacterDetailSkillBadge(item);
		},
	},
	character_detail_voice_subtitle: {
		name: "资料页播放语音台词浮条",
		init: true,
		intro: "开启后，在技能页点击喇叭试听语音时会在立绘下方弹出对应的台词小窗口；关闭后不再显示，无需重启。",
		onclick: function (item) {
			setCharacterDetailVoiceSubtitle(item);
		},
	},
	/* card_button_skin: {
		name: "选项按钮卡片美化",
		init: false,
		intro: "开启后，本体chooseButton的textbutton/tdnodes选项按钮换成卡片样式。<br>关闭则完全沿用本体外观，改完无需重启。",
		onclick: function(item) {
			game.saveConfig('extension_永夜之境_card_button_skin', item);
		}
	}, */
	yyjl0: createSectionDivider('yyjl', '《永夜将临》模式', '#c084fc'),
	yyjl_gacha_mode: {
		name: '《永夜将临》开启抽卡模式（独立存档）',
		init: true,
		intro: '开启后进入《永夜将临》抽卡模式（与普通模式存档完全隔离）：每周额外限免随机5名永夜之境武将，通关获取钻石用于抽卡。',
		onclick(item) {
			game.saveConfig('extension_永夜之境_yyjl_gacha_mode', Boolean(item));
		},
	},
	yyjl_gacha_pool_scope: {
		name: '《永夜将临》抽卡基础底池范围',
		init: 'inherit',
		item: {
			inherit: '继承当前游戏将池（同身份/对决，默认）',
			yongye_only: '仅永夜之境武将',
			all: '全部已载入武将',
			custom: '自定义勾选将包（需开启下方开关）',
		},
		intro: '控制《永夜将临》抽卡模式的基础底池范围（与 UP 定轨将包解耦并同步生效；常规底池不足 30 将时自动补入永夜四包）。若未开启下方「允许自定义勾选抽卡将包」开关，选自定义将自动回退为当前游戏将池。',
		onclick(item) {
			game.saveConfig('extension_永夜之境_yyjl_gacha_pool_scope', item);
		},
	},
	yyjl_gacha_enable_custom_pool: {
		name: '《永夜将临》自定义勾选抽卡将包',
		init: false,
		intro: '默认关闭（推荐使用 3 档底池 + UP 定轨将包）。开启后，抽卡界面「底池设置」将恢复原版第 4 档「自定义勾选将包」自由模式，且该自由模式下不触发 30 将底池保护。',
		onclick(item) {
			game.saveConfig('extension_永夜之境_yyjl_gacha_enable_custom_pool', Boolean(item));
		},
	},
	yyjl_enemy_pool_scope: {
		name: '《永夜将临》敌方将池范围',
		init: 'inherit',
		item: {
			inherit: '继承当前游戏将池（同身份/对决，推荐）',
			yongye_only: '仅永夜之境武将',
			all: '全部已载入武将',
		},
		intro: '控制《永夜将临》普通战斗与精英战斗的敌方随机将池来源（默认继承你在武将设置中开启的将包与禁将规则）。',
		onclick(item) {
			game.saveConfig('extension_永夜之境_yyjl_enemy_pool_scope', item);
		},
	},
	yyjl_start_shield: {
		name: '《永夜将临》开局基础护甲',
		init: '0',
		item: {
			'0': '0 甲',
			'1': '1 甲',
			'2': '2 甲',
		},
		intro: '开启新远征时，玩家武将保留原生血量上限，每场战斗开局默认自带的基础护甲值（下一局新远征生效）。',
		onclick(item) {
			game.saveConfig('extension_永夜之境_yyjl_start_shield', item);
		},
	},
	yyjl_ui_sfx: {
		name: '《永夜将临》开启界面按钮音效',
		init: true,
		intro: '开启后为《永夜将临》各界面按钮、星轨五连跃迁、交易与强化交互播放程序化音效（音量可在大厅右上角「设置」中独立调节，不受本体游戏音量影响）。',
		onclick(item) {
			game.saveConfig('extension_永夜之境_yyjl_ui_sfx', Boolean(item));
		},
	},
	yyjl_clear_save: {
		name: '清除《永夜将临》普通模式当前远征存档',
		clear: true,
		onclick() {
			if (confirm('确定要清除当前未完成的《永夜将临》普通模式远征进度吗？（不影响局外进阶解锁、历史战绩与抽卡模式存档）')) {
				lib.config.yyjl_save_run_v2 = null;
				lib.config.yyjl_save_run_v1 = null;
				game.saveConfig('yyjl_save_run_v2', null);
				game.saveConfig('yyjl_save_run_v1', null);
				alert('已清除普通模式当前远征存档。');
			}
			return false;
		},
	},
	yyjl_gacha_clear_save: {
		name: '清除《永夜将临》抽卡模式当前远征存档',
		clear: true,
		onclick() {
			if (confirm('确定要清除抽卡模式当前未完成的远征进度吗？（不影响抽卡已拥有武将、晶钻与普通模式存档）')) {
				lib.config[GACHA_SAVE_RUN_KEY] = null;
				game.saveConfig(GACHA_SAVE_RUN_KEY, null);
				alert('已清除抽卡模式当前远征存档。');
			}
			return false;
		},
	},
	yyjl_gacha_reset_profile: {
		name: '重置《永夜将临》抽卡模式独立档案',
		clear: true,
		onclick() {
			if (
				confirm('警告：此操作将清空抽卡模式的全部已拥有武将、永夜晶钻、抽卡记录、进阶解锁与未完成远征，并重置初始四卡包！（不影响普通模式存档）\n确定继续吗？') &&
				confirm('再次确认：重置后无法恢复，确定要重置《永夜将临》抽卡模式独立档案吗？')
			) {
				resetGachaProfile(lib, game);
				lib.config[GACHA_SAVE_RUN_KEY] = null;
				lib.config[GACHA_META_PROFILE_KEY] = null;
				game.saveConfig(GACHA_SAVE_RUN_KEY, null);
				game.saveConfig(GACHA_META_PROFILE_KEY, null);
				alert('已重置《永夜将临》抽卡模式独立档案，下次进入抽卡模式将重新开启初始四卡包！');
			}
			return false;
		},
	},
	yyjl_reset_hud_pos: {
		name: '重置《永夜将临》战斗部件拖拽位置',
		clear: true,
		onclick() {
			lib.config.yyjl_hud_positions_v1 = {};
			game.saveConfig('yyjl_hud_positions_v1', {});
			try {
				localStorage.removeItem('yyjl_hud_positions_v1');
			} catch {}
			alert('已重置所有战斗部件（左上信息栏、构筑大厅、战备道具栏）为默认位置。');
			return false;
		},
	},
	fgx0: createSectionDivider('debug_tools', '武将测试工具', '#fb923c'),
	//搬运《奇妙工具》
	autoSwap: {
		name: "控制AI武将",
		init: false,
		intro: "开启后立即生效，接管场上所有角色的操作。",
	},
	autoSwapSetting: {
		name: "控制AI设置",
		init: "all",
		item: {
			"all": "全部都操控",
			"onlyFriend": "仅限队友",
			"onlyRealFriend": "仅限真实队友",
		},
		intro: "关于控制AI的设置",
	},
	replaceCharacter: {
		name: "AI换将",
		init: false,
		intro: "开启后在游戏开始时可以给其他人换将",
	},
	//搬运《自用插件》
	AIcheat: {
		init: false,
		name: "武将测试辅助",
		intro: '<font color="#FFFF00">开启后可以使用一些测试武将的小功能。',
	},


}
