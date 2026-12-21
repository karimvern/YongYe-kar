import { lib, game, ui, get, ai, _status } from '../../../noname.js';

/** 对决模式候选武将数配置键 */
export const VERSUS_CHOICE_NUM_KEY = 'extension_永夜之境_versus_choice_num';
/** 自由选将势力折叠与自适应高度开关配置键 */
export const FREE_CHOOSE_OPTIMIZE_KEY = 'extension_永夜之境_free_choose_optimize';

/** 自由选将优化开关是否开启（默认开启） */
export function isFreeChooseOptimizeEnabled() {
	return lib.config[FREE_CHOOSE_OPTIMIZE_KEY] !== false;
}

/**
 * 读取永夜之境设置中的“对决候选武将数”
 * @param {number} [minNum=1] 最小兜底值（如开启代替队友选将/替补/双将时避免可选数不足）
 * @param {number} [fallback=7] 配置未设置或非法时的默认值
 * @returns {number}
 */
export function getVersusChoiceNum(minNum = 1, fallback = 7) {
	const raw = lib.config[VERSUS_CHOICE_NUM_KEY];
	let num = Number(raw);
	if (raw === undefined || raw === null || raw === '' || Number.isNaN(num)) {
		num = fallback;
	} else {
		num = Math.round(num);
	}
	return Math.max(minNum, num);
}

/* ============================================================================
 * 一、对决模式候选武将数覆盖（不修改本体 mode/versus.js）
 * 覆盖范围：欢乐（two）、四国（siguo）、剑阁（jiange）
 * ========================================================================== */

let versusPatchInstalled = false;

/**
 * 在对决模式下覆盖单机随机选将函数，使初始选将与换将卡均读取永夜之境配置。
 * 须在 arenaReady（loadMode 之后、mode.start 之前）调用。
 */
export function installVersusChoicePatch() {
	if (versusPatchInstalled) return;
	if (get.mode() !== 'versus') return;
	versusPatchInstalled = true;

	// 1. 欢乐成双（versus_mode === "two"）
	if (typeof game.chooseCharacterTwo === 'function') {
		game.chooseCharacterTwo = () => {
			const next = game.createEvent('chooseCharacter');
			next.showConfig = true;
			next.setContent(async (event, trigger, player) => {
				ui.arena.classList.add('choose-character');
				const bool = Math.random() < 0.5;
				const bool2 = Math.random() < 0.5;
				const ref = game.players[0];
				ref.side = bool;
				ref.next.side = bool2;
				ref.next.next.side = !bool;
				ref.previous.side = !bool2;
				let firstChoose = game.players.randomGet();
				if (firstChoose.next.side === firstChoose.side) {
					firstChoose = firstChoose.next;
				}
				_status.firstAct = firstChoose;
				for (let i = 0; i < 4; i++) {
					firstChoose.node.name.innerHTML = get.verticalStr(`${get.cnNumber(i + 1, true)}号位`);
					firstChoose = firstChoose.next;
				}
				for (const current of game.players) {
					if (current.side === game.me.side) {
						current.node.identity.firstChild.innerHTML = '友';
					} else {
						current.node.identity.firstChild.innerHTML = '敌';
					}
					current.node.identity.dataset.color = `${current.side}zhu`;
				}
				const list = [];
				const list4 = [];
				for (const i in lib.characterReplace) {
					const ix = lib.characterReplace[i];
					for (let j = 0; j < ix.length; j++) {
						if (lib.filter.characterDisabled(ix[j])) {
							ix.splice(j--, 1);
						}
					}
					if (ix.length) {
						list.push(i);
						list4.addArray(ix);
					}
				}
				for (const i in lib.character) {
					if (!list4.includes(i) && !lib.filter.characterDisabled(i)) {
						list.push(i);
						list4.push(i);
					}
				}
				event.list = list;
				_status.characterlist = list4;
				const addSetting = (dialog2) => {
					dialog2.add('选择座位').classList.add('add-setting');
					const seats = document.createElement('table');
					seats.classList.add('add-setting');
					seats.style.margin = '0';
					seats.style.width = '100%';
					seats.style.position = 'relative';
					for (let i = 1; i <= game.players.length; i++) {
						const td = ui.create.div('.shadowed.reduce_radius.pointerdiv.tdnode');
						td.innerHTML = get.cnNumber(i, true);
						td.link = i - 1;
						seats.appendChild(td);
						if (get.distance(_status.firstAct, game.me, 'absolute') === i - 1) {
							td.classList.add('bluebg');
						}
						td.addEventListener(lib.config.touchscreen ? 'touchend' : 'click', function () {
							if (_status.dragged) {
								return;
							}
							if (_status.justdragged) {
								return;
							}
							if (get.distance(_status.firstAct, game.me, 'absolute') === this.link) {
								return;
							}
							const current = this.parentNode.querySelector('.bluebg');
							if (current) {
								current.classList.remove('bluebg');
							}
							this.classList.add('bluebg');
							_status.firstAct = game.me;
							for (let i2 = 0; i2 < this.link; i2++) {
								_status.firstAct = _status.firstAct.previous;
							}
							let firstChoose2 = _status.firstAct;
							firstChoose2.next.side = !firstChoose2.side;
							firstChoose2.next.next.side = !firstChoose2.side;
							firstChoose2.previous.side = firstChoose2.side;
							for (const current2 of game.players) {
								if (current2.side === game.me.side) {
									current2.node.identity.firstChild.innerHTML = '友';
								} else {
									current2.node.identity.firstChild.innerHTML = '敌';
								}
								current2.node.identity.dataset.color = `${current2.side}zhu`;
							}
							for (let i2 = 0; i2 < 4; i2++) {
								firstChoose2.node.name.innerHTML = get.verticalStr(`${get.cnNumber(i2 + 1, true)}号位`);
								firstChoose2 = firstChoose2.next;
							}
						});
					}
					dialog2.content.appendChild(seats);
					if (game.me === game.zhu) {
						seats.previousSibling.style.display = 'none';
						seats.style.display = 'none';
					}
					dialog2.add(ui.create.div('.placeholder.add-setting'));
					dialog2.add(ui.create.div('.placeholder.add-setting'));
					if (get.is.phoneLayout()) {
						dialog2.add(ui.create.div('.placeholder.add-setting'));
					}
				};
				const removeSetting = () => {
					const dialog2 = _status.event.dialog;
					if (dialog2) {
						dialog2.style.height = '';
						delete dialog2._scrollset;
						const list2 = Array.from(dialog2.querySelectorAll('.add-setting'));
						while (list2.length) {
							list2.shift().remove();
						}
						ui.update();
					}
				};
				event.addSetting = addSetting;
				event.removeSetting = removeSetting;

				let basenum = 1;
				let basestr = '选择角色';
				if (get.config('two_assign')) {
					basenum = 2;
					basestr = '选择你和队友的角色';
					event.two_assign = true;
				}
				if (get.config('replace_character_two')) {
					basestr += '（含一名替补角色）';
					_status.replacetwo = true;
					game.additionaldead = [];
					basenum *= 2;
				}
				const choiceNum = getVersusChoiceNum(basenum, 7);

				let characterChoice;
				if (_status.brawl && _status.brawl.chooseCharacter) {
					characterChoice = _status.brawl.chooseCharacter(list, game.me);
				} else {
					characterChoice = list.randomGets(choiceNum);
				}
				const dialog = ui.create.dialog(basestr, [characterChoice, 'characterx']);
				const choice = game.me.chooseButton({ dialog, forced: true, selectButton: basenum }).set('onfree', true);
				if (!_status.brawl || !_status.brawl.noAddSetting) {
					if (get.config('change_identity')) {
						addSetting(dialog);
					}
				}
				ui.create.cheat = () => {
					_status.createControl = ui.cheat2;
					ui.cheat = ui.create.control('更换', () => {
						if (ui.cheat2 && ui.cheat2.dialog === _status.event.dialog) {
							return;
						}
						if (game.changeCoin) {
							game.changeCoin(-3);
						}
						const buttons = ui.create.div('.buttons');
						const node = _status.event.dialog.buttons[0].parentNode;
						const nextNum = getVersusChoiceNum(basenum, 7);
						_status.event.dialog.buttons = ui.create.buttons(list.randomGets(nextNum), 'characterx', buttons);
						_status.event.dialog.content.insertBefore(buttons, node);
						buttons.addTempClass('start');
						node.remove();
						game.uncheck();
						game.check();
						ui.update();
					});
					delete _status.createControl;
				};
				if (lib.onfree) {
					lib.onfree.push(() => {
						event.dialogxx = ui.create.characterDialog('heightset');
						if (ui.cheat2) {
							ui.cheat2.addTempClass('controlpressdownx', 500);
							ui.cheat2.classList.remove('disabled');
						}
					});
				} else {
					event.dialogxx = ui.create.characterDialog('heightset');
				}
				ui.create.cheat2 = () => {
					ui.cheat2 = ui.create.control('自由选将', function () {
						if (this.dialog === _status.event.dialog) {
							if (game.changeCoin) {
								game.changeCoin(10);
							}
							this.dialog.close();
							_status.event.dialog = this.backup;
							this.backup.open();
							delete this.backup;
							game.uncheck();
							game.check();
							if (ui.cheat) {
								ui.cheat.addTempClass('controlpressdownx', 500);
								ui.cheat.classList.remove('disabled');
							}
						} else {
							if (game.changeCoin) {
								game.changeCoin(-10);
							}
							this.backup = _status.event.dialog;
							_status.event.dialog.close();
							_status.event.dialog = _status.event.parent.dialogxx;
							this.dialog = _status.event.dialog;
							this.dialog.open();
							game.uncheck();
							game.check();
							if (ui.cheat) {
								ui.cheat.classList.add('disabled');
							}
						}
					});
					ui.cheat2.classList.add('disabled');
				};
				if (!_status.brawl || !_status.brawl.chooseCharacterFixed) {
					if (!ui.cheat && get.config('change_choice')) {
						ui.create.cheat();
					}
					if (!ui.cheat2 && get.config('free_choose')) {
						ui.create.cheat2();
					}
				}
				const result = await choice.forResult();
				if (ui.cheat) {
					ui.cheat.close();
					delete ui.cheat;
				}
				if (ui.cheat2) {
					ui.cheat2.close();
					delete ui.cheat2;
				}
				for (const item of result.links) {
					game.addRecentCharacter(item);
				}
				game.me.init(result.links[0]);
				if (_status.replacetwo) {
					game.me.replacetwo = result.links[1];
				}
				event.list.remove(game.me.name1);
				for (const current of game.players) {
					if (current !== game.me) {
						if (_status.brawl && _status.brawl.chooseCharacter) {
							const brawlList = _status.brawl.chooseCharacter(event.list, current);
							current.init(brawlList.randomGet());
							event.list.remove(current.name1);
							if (_status.replacetwo) {
								current.replacetwo = brawlList.randomGet(current.name1);
								event.list.remove(current.replacetwo);
							}
						} else {
							if (event.two_assign && current.side === game.me.side) {
								if (_status.replacetwo) {
									current.init(result.links[2]);
									current.replacetwo = result.links[3];
								} else {
									current.init(result.links[1]);
								}
							} else {
								let name = event.list.randomRemove();
								if (lib.characterReplace[name] && lib.characterReplace[name].length) {
									name = lib.characterReplace[name].randomGet();
								}
								current.init(name);
								if (_status.replacetwo) {
									let name2 = event.list.randomRemove();
									if (lib.characterReplace[name2] && lib.characterReplace[name2].length) {
										name2 = lib.characterReplace[name2].randomGet();
									}
									current.replacetwo = name2;
								}
							}
						}
					}
				}
				for (const current of game.players) {
					_status.characterlist.remove(current.name1);
					_status.characterlist.remove(current.replacetwo);
				}
				setTimeout(() => {
					ui.arena.classList.remove('choose-character');
				}, 500);
				if (get.config('olfeiyang_four')) {
					const target = _status.firstAct.previous;
					if (target.isIn()) {
						target.addSkill('olfeiyang');
					}
				}
				game.addGlobalSkill('versus_viewHandcard');
				if (get.config('two_phaseswap')) {
					game.addGlobalSkill('autoswap');
					if (lib.config.show_handcardbutton) {
						ui.versushs = ui.create.system('手牌', null, true);
						lib.setPopped(ui.versushs, game.versusHoverHandcards, 220);
					}
				}
			});
		};
	}

	// 2. 四国（versus_mode === "siguo"）
	if (typeof game.chooseCharacterSiguo === 'function') {
		game.chooseCharacterSiguo = () => {
			const next = game.createEvent('chooseCharacter');
			next.showConfig = true;
			next.setContent(async (event, trigger, player) => {
				ui.arena.classList.add('choose-character');
				for (const i in lib.characterPack.mode_versus) {
					lib.character[i] = lib.characterPack.mode_versus[i];
				}
				const list = {
					wei: [],
					shu: [],
					wu: [],
					qun: [],
				};
				event.list = list;
				for (const i in lib.character) {
					if (lib.filter.characterDisabled(i)) {
						continue;
					}
					if (lib.characterPack.mode_versus[i] && get.config('siguo_character') === 'off') {
						continue;
					}
					if (get.is.double(i)) {
						continue;
					}
					if (list[lib.character[i][1]]) {
						list[lib.character[i][1]].push(i);
					}
				}
				const duallist = [];
				if (get.config('siguo_character') === 'increase') {
					for (const i in lib.characterPack.mode_versus) {
						if (lib.characterPack.mode_versus[i][1] === game.me.identity) {
							duallist.push(i);
						}
					}
				}
				if (duallist.length && Math.random() < 0.5) {
					event.friendChoice = duallist.randomGet();
					list[game.me.identity].remove(event.friendChoice);
					duallist.length = 0;
				} else {
					event.friendChoice = list[game.me.identity].randomRemove();
				}
				const choiceNum = getVersusChoiceNum(1, 7);
				const myChoice = list[game.me.identity].randomGets(choiceNum);
				if (duallist.length) {
					const myChoiceName = duallist.randomGet();
					if (list[game.me.identity].includes(myChoiceName) && !myChoice.includes(myChoiceName)) {
						myChoice.randomRemove();
						myChoice.push(myChoiceName);
					}
				}
				const dialog = ui.create.dialog('选择角色', [myChoice.concat([event.friendChoice]), 'character']);
				const friendBtn = dialog.buttons[dialog.buttons.length - 1];
				if (friendBtn?.node?.name) {
					friendBtn.node.name.innerHTML = get.verticalStr('队友选择');
				}
				const addSetting = (dialog2) => {
					dialog2.add('选择座位').classList.add('add-setting');
					const seats = document.createElement('table');
					seats.classList.add('add-setting');
					seats.style.margin = '0';
					seats.style.width = '100%';
					seats.style.position = 'relative';
					for (let i = 1; i <= game.players.length; i++) {
						const td = ui.create.div('.shadowed.reduce_radius.pointerdiv.tdnode');
						td.innerHTML = get.cnNumber(i, true);
						td.link = i - 1;
						seats.appendChild(td);
						if (get.distance(_status.firstAct, game.me, 'absolute') === i - 1) {
							td.classList.add('bluebg');
						}
						td.addEventListener(lib.config.touchscreen ? 'touchend' : 'click', function () {
							if (_status.dragged) {
								return;
							}
							if (_status.justdragged) {
								return;
							}
							if (get.distance(_status.firstAct, game.me, 'absolute') === this.link) {
								return;
							}
							const current = this.parentNode.querySelector('.bluebg');
							if (current) {
								current.classList.remove('bluebg');
							}
							this.classList.add('bluebg');
							_status.firstAct = game.me;
							for (let i2 = 0; i2 < this.link; i2++) {
								_status.firstAct = _status.firstAct.previous;
							}
							for (const current2 of game.players) {
								current2.node.name.innerHTML = get.verticalStr(`${get.cnNumber(get.distance(_status.firstAct, current2, 'absolute') + 1, true)}号位`);
							}
						});
					}
					dialog2.content.appendChild(seats);
					if (game.me === game.zhu) {
						seats.previousSibling.style.display = 'none';
						seats.style.display = 'none';
					}
					dialog2.add(ui.create.div('.placeholder.add-setting'));
					dialog2.add(ui.create.div('.placeholder.add-setting'));
					if (get.is.phoneLayout()) {
						dialog2.add(ui.create.div('.placeholder.add-setting'));
					}
				};
				const removeSetting = () => {
					const dialog2 = _status.event.dialog;
					if (dialog2) {
						dialog2.style.height = '';
						delete dialog2._scrollset;
						const list2 = Array.from(dialog2.querySelectorAll('.add-setting'));
						while (list2.length) {
							list2.shift().remove();
						}
						ui.update();
					}
				};
				event.addSetting = addSetting;
				event.removeSetting = removeSetting;
				if (get.config('change_identity')) {
					addSetting(dialog);
				}
				ui.create.cheat = () => {
					_status.createControl = ui.cheat2;
					ui.cheat = ui.create.control('更换', () => {
						if (ui.cheat2 && ui.cheat2.dialog === _status.event.dialog) {
							return;
						}
						if (game.changeCoin) {
							game.changeCoin(-3);
						}
						const buttons = ui.create.div('.buttons');
						const node = _status.event.dialog.buttons[0].parentNode;
						list[game.me.identity].add(event.friendChoice);
						event.friendChoice = list[game.me.identity].randomRemove();
						_status.event.friendChoice = event.friendChoice;
						const nextNum = getVersusChoiceNum(1, 7);
						const newButtons = ui.create.buttons(list[game.me.identity].randomGets(nextNum).concat([event.friendChoice]), 'character', buttons);
						_status.event.dialog.buttons = newButtons;
						const nextFriendBtn = newButtons[newButtons.length - 1];
						if (nextFriendBtn?.node?.name) {
							nextFriendBtn.node.name.innerHTML = get.verticalStr('队友选择');
						}
						_status.event.dialog.content.insertBefore(buttons, node);
						buttons.addTempClass('start');
						node.remove();
						game.uncheck();
						game.check();
						ui.update();
					});
					delete _status.createControl;
				};
				const createCharacterDialog = () => {
					event.dialogxx = ui.create.characterDialog('heightset', (name) => {
						if (lib.character[name][1] !== game.me.identity) {
							return true;
						}
					});
					if (ui.cheat2) {
						ui.cheat2.addTempClass('controlpressdownx', 500);
						ui.cheat2.classList.remove('disabled');
					}
				};
				if (lib.onfree) {
					lib.onfree.push(createCharacterDialog);
				} else {
					createCharacterDialog();
				}
				ui.create.cheat2 = () => {
					ui.cheat2 = ui.create.control('自由选将', function () {
						if (this.dialog === _status.event.dialog) {
							if (game.changeCoin) {
								game.changeCoin(10);
							}
							this.dialog.close();
							_status.event.dialog = this.backup;
							this.backup.open();
							delete this.backup;
							game.uncheck();
							game.check();
							if (ui.cheat) {
								ui.cheat.addTempClass('controlpressdownx', 500);
								ui.cheat.classList.remove('disabled');
							}
						} else {
							if (game.changeCoin) {
								game.changeCoin(-10);
							}
							this.backup = _status.event.dialog;
							_status.event.dialog.close();
							_status.event.dialog = _status.event.parent.dialogxx;
							this.dialog = _status.event.dialog;
							this.dialog.open();
							game.uncheck();
							game.check();
							if (ui.cheat) {
								ui.cheat.classList.add('disabled');
							}
						}
					});
					if (lib.onfree) {
						ui.cheat2.classList.add('disabled');
					}
				};
				const choice = game.me
					.chooseButton({ dialog, forced: true, filterButton: (button) => button.link !== _status.event.friendChoice })
					.set('onfree', true)
					.set('friendChoice', event.friendChoice);
				if (!ui.cheat && get.config('change_choice')) {
					ui.create.cheat();
				}
				if (!ui.cheat2 && get.config('free_choose')) {
					ui.create.cheat2();
				}
				const result = await choice.forResult();
				if (ui.cheat) {
					ui.cheat.close();
					delete ui.cheat;
				}
				if (ui.cheat2) {
					ui.cheat2.close();
					delete ui.cheat2;
				}
				game.me.init(result.links[0]);
				event.list[game.me.side].remove(result.links[0]);
				const added = { wei: 0, shu: 0, wu: 0, qun: 0 };
				const dualside = { wei: [], shu: [], wu: [], qun: [] };
				if (get.config('siguo_character') === 'increase') {
					for (const i in lib.characterPack.mode_versus) {
						if (Math.random() < 0.5) {
							dualside[lib.characterPack.mode_versus[i][1]].push(i);
						}
					}
				}
				for (const current of game.players) {
					current.node.identity.style.display = '';
					if (current !== game.me) {
						if (current.identity === game.me.identity) {
							current.init(event.friendChoice);
						} else {
							if (dualside[current.side] && dualside[current.side].length) {
								const enemyChoice = dualside[current.side];
								if (enemyChoice._skipped || Math.random() < 0.5) {
									const enemyChoiceName = enemyChoice.randomRemove();
									if (event.list[current.side].includes(enemyChoiceName)) {
										current.init(enemyChoiceName);
										event.list[current.side].remove(enemyChoiceName);
									}
								} else {
									enemyChoice._skipped = true;
								}
							}
							if (!current.name1) {
								current.init(event.list[current.side].randomRemove());
							}
						}
					}
					current.addSkill('longchuanzhibao');
					if (added[current.side] === 0) {
						if (Math.random() < 0.5) {
							current.gainZhibao();
							added[current.side] = 1;
						} else {
							added[current.side] = -1;
						}
					} else if (added[current.side] < 0) {
						current.gainZhibao();
					}
				}
				_status.firstAct.gainZhibao();
				game.addRecentCharacter(game.me.name1);
				setTimeout(() => {
					ui.arena.classList.remove('choose-character');
				}, 500);
				ui.longchuanzhibao = ui.create.system('龙船至宝', null, true);
				lib.setPopped(
					ui.longchuanzhibao,
					() => {
						const map = { wei: 0, shu: 0, wu: 0, qun: 0 };
						for (const current of game.players) {
							map[current.side] += current.storage.longchuanzhibao;
						}
						const uiintro = ui.create.dialog('hidden');
						for (const i in map) {
							uiintro.addText(`${get.translation(i)}势力：${get.cnNumber(map[i])}个`);
						}
						uiintro.content.lastChild.style.paddingBottom = '8px';
						return uiintro;
					},
					150,
				);
			});
		};
	}

	// 3. 剑阁（versus_mode === "jiange"）
	if (typeof game.chooseCharacterJiange === 'function') {
		game.chooseCharacterJiange = () => {
			const next = game.createEvent('chooseCharacter');
			next.showConfig = true;
			next.setContent(async (event, trigger, player) => {
				ui.arena.classList.add('choose-character');
				for (const i in lib.characterPack.mode_versus) {
					lib.character[i] = lib.characterPack.mode_versus[i];
				}
				lib.characterIntro.boss_liedixuande = lib.characterIntro.liubei;
				lib.characterIntro.boss_gongshenyueying = lib.characterIntro.huangyueying;
				lib.characterIntro.boss_tianhoukongming = lib.characterIntro.shen_zhugeliang;
				lib.characterIntro.boss_yuhuoshiyuan = lib.characterIntro.pangtong;
				lib.characterIntro.boss_qiaokuijunyi = lib.characterIntro.zhanghe;
				lib.characterIntro.boss_jiarenzidan = lib.characterIntro.caozhen;
				lib.characterIntro.boss_duanyuzhongda = lib.characterIntro.simayi;
				lib.characterIntro.boss_juechenmiaocai = lib.characterIntro.xiahouyuan;
				lib.characterIntro.boss_kumuyuanrang = lib.characterIntro.xiahoudun;
				lib.characterIntro.boss_baijiwenyuan = lib.characterIntro.zhangliao;
				lib.characterIntro.boss_yihanyunchang = lib.characterIntro.guanyu;
				lib.characterIntro.boss_fuweizilong = lib.characterIntro.zhaoyun;
				lib.characterIntro.boss_weiwuyide = lib.characterIntro.zhangfei;
				lib.characterIntro.boss_elaiziman = lib.characterIntro.dianwei;
				lib.characterIntro.boss_shenjianhansheng = lib.characterIntro.huangzhong;
				lib.characterIntro.boss_yiyongwenze = lib.characterIntro.yujin;
				for (const i in lib.skill) {
					if (lib.skill[i].seatRelated === true) {
						lib.skill[i] = {};
						if (lib.translate[`${i}_info`]) {
							lib.translate[`${i}_info`] = '此模式下不可用';
						}
					}
				}
				const list = {
					weilist: [],
					shulist: [],
					weimech: [],
					shumech: [],
					weiboss: [],
					shuboss: [],
				};
				if (lib.characterPack.boss) {
					for (const i in lib.characterPack.boss) {
						if (!lib.character[i]) {
							if (lib.characterPack.boss[i].isJiangeBoss || lib.characterPack.boss[i].isJiangeMech) {
								lib.character[i] = lib.characterPack.boss[i];
							}
						}
					}
				}
				for (const i in lib.character) {
					if (lib.character[i].isJiangeBoss) {
						list[`${lib.character[i].group}boss`].push(i);
						continue;
					} else if (lib.character[i].isJiangeMech) {
						list[`${lib.character[i].group}mech`].push(i);
						continue;
					}
					if (lib.filter.characterDisabled(i)) {
						continue;
					}
					if (get.is.double(i)) {
						continue;
					}
					if (lib.character[i].group === 'wei') {
						list.weilist.push(i);
					} else if (lib.character[i].group === 'shu') {
						list.shulist.push(i);
					}
				}
				const minJiange = get.config('double_character_jiange') ? 2 : 1;
				let dialog;
				switch (game.me.type) {
					case 'human': {
						for (const current of game.players) {
							if (current.type !== 'human') {
								current.init(list[`${current.identity}${current.type}`].randomRemove());
							}
						}
						const choiceNum = getVersusChoiceNum(minJiange, 8);
						dialog = ui.create.dialog('选择角色', [list[`${game.me.identity}list`].randomGets(choiceNum), 'character']);
						ui.create.cheat = () => {
							_status.createControl = ui.cheat2;
							ui.cheat = ui.create.control('更换', () => {
								if (ui.cheat2 && ui.cheat2.dialog === _status.event.dialog) {
									return;
								}
								if (game.changeCoin) {
									game.changeCoin(-3);
								}
								const buttons = ui.create.div('.buttons');
								const node = _status.event.dialog.buttons[0].parentNode;
								const nextNum = getVersusChoiceNum(minJiange, 8);
								_status.event.dialog.buttons = ui.create.buttons(list[`${game.me.identity}list`].randomGets(nextNum), 'character', buttons);
								_status.event.dialog.content.insertBefore(buttons, node);
								buttons.addTempClass('start');
								node.remove();
								game.uncheck();
								game.check();
								ui.update();
							});
							delete _status.createControl;
						};
						const createCharacterDialog = () => {
							event.dialogxx = ui.create.characterDialog('heightset', (name) => {
								if (lib.character[name].isJiangeBoss) {
									return true;
								}
								if (lib.character[name].isJiangeMech) {
									return true;
								}
								if (lib.character[name][1] !== game.me.identity) {
									return true;
								}
							});
							if (ui.cheat2) {
								ui.cheat2.addTempClass('controlpressdownx', 500);
								ui.cheat2.classList.remove('disabled');
							}
						};
						if (lib.onfree) {
							lib.onfree.push(createCharacterDialog);
						} else {
							createCharacterDialog();
						}
						ui.create.cheat2 = () => {
							ui.cheat2 = ui.create.control('自由选将', function () {
								if (this.dialog === _status.event.dialog) {
									if (game.changeCoin) {
										game.changeCoin(10);
									}
									this.dialog.close();
									_status.event.dialog = this.backup;
									this.backup.open();
									delete this.backup;
									game.uncheck();
									game.check();
									if (ui.cheat) {
										ui.cheat.addTempClass('controlpressdownx', 500);
										ui.cheat.classList.remove('disabled');
									}
								} else {
									if (game.changeCoin) {
										game.changeCoin(-10);
									}
									this.backup = _status.event.dialog;
									_status.event.dialog.close();
									_status.event.dialog = _status.event.parent.dialogxx;
									this.dialog = _status.event.dialog;
									this.dialog.open();
									game.uncheck();
									game.check();
									if (ui.cheat) {
										ui.cheat.classList.add('disabled');
									}
								}
							});
							if (lib.onfree) {
								ui.cheat2.classList.add('disabled');
							}
						};
						if (!_status.brawl || !_status.brawl.chooseCharacterFixed) {
							if (!ui.cheat && get.config('change_choice')) {
								ui.create.cheat();
							}
							if (!ui.cheat2 && get.config('free_choose')) {
								ui.create.cheat2();
							}
						}
						break;
					}
					case 'mech':
						dialog = ui.create.dialog('选择角色', [list[`${game.me.identity}mech`], 'character']);
						break;
					case 'boss':
						for (const current of game.players) {
							if (current.type === 'mech') {
								current.init(list[`${current.identity}${current.type}`].randomRemove());
							}
						}
						dialog = ui.create.dialog('选择角色', [list[`${game.me.identity}boss`], 'character']);
						break;
				}
				const choice = game.me
					.chooseButton({
						dialog,
						forced: true,
						selectButton: () => {
							if (get.config('double_character_jiange')) {
								return [2, 2];
							}
							return [1, 1];
						},
					})
					.set('onfree', true);
				const result = await choice.forResult();
				if (ui.cheat) {
					ui.cheat.close();
					delete ui.cheat;
				}
				if (ui.cheat2) {
					ui.cheat2.close();
					delete ui.cheat2;
				}
				const double = result.links.length === 2;
				game.me.init(result.links[0], result.links[1]);
				for (const current of game.players) {
					if (current.name1) {
						continue;
					}
					if (current.type !== 'human') {
						current.init(list[`${current.identity}${current.type}`].randomRemove());
					} else {
						if (double) {
							current.init(list[`${current.identity}list`].randomRemove(), list[`${current.identity}list`].randomRemove());
						} else {
							current.init(list[`${current.identity}list`].randomRemove());
						}
					}
				}
				game.addRecentCharacter(game.me.name, game.me.name2);
				setTimeout(() => {
					ui.arena.classList.remove('choose-character');
				}, 500);
			});
		};
	}
}

/* ============================================================================
 * 二、选将框高度自适应补丁（解决最底下“选择座位/选择身份”等按钮被截断遮挡）
 *
 * 根因：
 *   1. 十周年UI 在 PC 端（!decadeUI.isMobile()）的 ui.update 中把所有 .dialog
 *      的最大高度死卡为 bodySize.height * 0.45；本体非 default 布局也卡在 380px。
 *   2. 选将界面（#arena.choose-character）没有手牌区，.dialog 贴近底部控制栏
 *      （bottom: 70px/80px），上方到顶部敌方玩家之间有 65%~72% 屏高的空间，
 *      被硬截断后底部的“一二三四 / 随机 地主 农民”按钮会被拦腰切掉。
 *   3. 动态切换身份（如斗地主切换农民显示“选择座位”）或点“更换”时未重算高度。
 *
 * 方案：
 *   在 arenaReady 阶段（晚于十周年UI 的 content 覆写）包装 ui.update：
 *   选将界面下按 #arena 实际可用高度（动态避让顶部重叠玩家，并自动换算 zoom 比例）
 *   重新计算 dialog 高度；同时对 dialog.content 挂载轻量 ResizeObserver 自动响应
 *   内容高度变化。
 * ========================================================================== */

let dialogFixInstalled = false;
const observedContents = new WeakSet();

/**
 * 判断当前对话框是否为需要放宽高度上限的普通选将框
 * @param {HTMLElement} dialog
 */
function isTargetChooseDialog(dialog) {
	if (!dialog || !dialog.content || !ui.arena) return false;
	if (game.chess) return false;
	if (!ui.arena.classList.contains('choose-character')) return false;
	if (
		dialog.classList.contains('noupdate') ||
		dialog.classList.contains('prompt') ||
		dialog.classList.contains('fullheight') ||
		dialog.classList.contains('bosscharacter') ||
		dialog.classList.contains('addNewRow') ||
		dialog.classList.contains('dclieqiong') ||
		dialog.classList.contains('hidden')
	) {
		return false;
	}
	return true;
}

/**
 * 计算选将界面（#arena.choose-character）中对话框的最大安全可用高度（CSS px）。
 * 动态避让与对话框水平重叠的顶部玩家头像，并自动换算 document.body.style.zoom。
 * @param {HTMLElement} dialog
 * @returns {number} 返回 0 表示暂无法测量
 */
function computeChooseDialogMaxHeight(dialog) {
	const arena = ui.arena;
	if (!arena || !dialog) return 0;

	const arenaHeight = arena.offsetHeight;
	if (!arenaHeight) return 0;

	const arenaRect = arena.getBoundingClientRect();
	const dialogRect = dialog.getBoundingClientRect();
	if (!arenaRect.height || !dialogRect.width) return 0;

	// 换算系数：兼容 document.body.style.zoom，使所有坐标严格统一在 CSS px 坐标系
	const scaleY = arenaRect.height / arenaHeight || 1;
	const computed = getComputedStyle(dialog);
	const dialogBottom = Number.parseFloat(computed.bottom) || 70;

	// 计算顶部与选将框水平重叠的玩家下缘，避免选将框盖住顶部武将
	let topSafeY = 48;
	const players = arena.querySelectorAll(':scope > .player');
	for (const p of players) {
		if (p.classList.contains('hidden') || p.style.display === 'none') continue;
		const pRect = p.getBoundingClientRect();
		if (!pRect.width || !pRect.height) continue;
		// 仅检查水平范围与选将框有交集的顶部玩家（忽略左右两侧玩家）
		if (pRect.right <= dialogRect.left + 8 || pRect.left >= dialogRect.right - 8) continue;
		const topCss = (pRect.top - arenaRect.top) / scaleY;
		const bottomCss = (pRect.bottom - arenaRect.top) / scaleY;
		if (topCss < arenaHeight * 0.35 && bottomCss < arenaHeight * 0.45) {
			topSafeY = Math.max(topSafeY, bottomCss + 12);
		}
	}

	const maxAvailable = arenaHeight - dialogBottom - topSafeY;
	const hardCap = arenaHeight - dialogBottom - 36;
	const minCap = Math.min(380, arenaHeight - dialogBottom - 20);
	return Math.max(Math.min(maxAvailable, hardCap), minCap);
}

/**
 * 按当前选将界面的真实可用垂直空间自适应调整选将框高度
 * @param {HTMLElement} dialog
 */
function adjustChooseCharacterDialog(dialog) {
	if (!isTargetChooseDialog(dialog)) return;

	const maxHeight = computeChooseDialogMaxHeight(dialog);
	if (!maxHeight) return;

	const contentHeight = Math.max(dialog.content.offsetHeight, dialog.content.scrollHeight);
	if (contentHeight <= 0) return;

	const targetHeight = Math.ceil(Math.min(maxHeight, contentHeight));
	const targetCss = `${targetHeight}px`;
	if (dialog.style.height !== targetCss) {
		dialog.style.height = targetCss;
	}
}

/**
 * 为选将框内容挂载一次性 ResizeObserver，响应动态显隐“选择座位”或换将后的高度变化
 * @param {HTMLElement} dialog
 */
function ensureContentObserver(dialog) {
	if (typeof ResizeObserver === 'undefined' || !dialog?.content) return;
	if (observedContents.has(dialog.content)) return;
	observedContents.add(dialog.content);

	let rafId = 0;
	const observer = new ResizeObserver(() => {
		if (!dialog.isConnected) {
			observer.disconnect();
			return;
		}
		if (rafId) cancelAnimationFrame(rafId);
		rafId = requestAnimationFrame(() => {
			rafId = 0;
			if (ui.dialog === dialog && isTargetChooseDialog(dialog)) {
				adjustChooseCharacterDialog(dialog);
			}
		});
	});
	observer.observe(dialog.content);
}

/**
 * 安装选将框防遮挡补丁（包装 ui.update + 监听窗口尺寸变化）
 */
export function installChooseDialogFix() {
	if (dialogFixInstalled) return;
	if (typeof ui === 'undefined' || typeof ui.update !== 'function') return;
	dialogFixInstalled = true;

	const originalUpdate = ui.update;
	ui.update = function () {
		const ret = originalUpdate.apply(this, arguments);
		try {
			if (ui.dialog && isTargetChooseDialog(ui.dialog)) {
				adjustChooseCharacterDialog(ui.dialog);
				ensureContentObserver(ui.dialog);
			}
		} catch (e) {
			console.warn('[永夜之境] 选将框高度自适应调整失败：', e);
		}
		return ret;
	};

	window.addEventListener('resize', () => {
		if (!ui.dialog) return;
		if (isTargetChooseDialog(ui.dialog)) {
			requestAnimationFrame(() => adjustChooseCharacterDialog(ui.dialog));
		} else if (ui.dialog.classList.contains('yongye-free-choose-dialog')) {
			requestAnimationFrame(() => adjustFreeChooseDialogHeight(ui.dialog));
		}
	});
}

/* ============================================================================
 * 三、自由选将框优化（不修改本体 ui.create.characterDialog）
 *
 * 1. 常用势力单行常驻：魏、蜀、吴、群、晋、神、双 + 永夜之境（杏 xing、穹 xinx）
 * 2. 其余扩展势力自动收进「更多(N) ▾」折叠面板，点选后自动收起并高亮显示当前势力名
 * 3. 自动过滤当前将池中无可选武将的空势力
 * 4. 解除 heightset 写死的 430px 高度限制，自动向上利用顶部玩家下方的可用空间
 * ========================================================================== */

let charDialogPatchInstalled = false;

/** 第一行常驻显示的常用势力（含永夜之境自定义势力 xing=杏、xinx=穹） */
const COMMON_CHARACTER_GROUPS = ['wei', 'shu', 'wu', 'qun', 'jin', 'shen', 'double', 'xing', 'xinx'];

/**
 * 自适应调整自由选将框高度，充分利用顶部玩家下方到控制栏之间的垂直空间
 * @param {HTMLElement} dialog
 */
function adjustFreeChooseDialogHeight(dialog) {
	if (!isFreeChooseOptimizeEnabled()) return;
	if (!dialog || !ui.arena) return;
	if (game.chess) return;
	if (!ui.arena.classList.contains('choose-character')) return;
	if (dialog.classList.contains('hidden')) return;

	const maxHeight = computeChooseDialogMaxHeight(dialog);
	if (!maxHeight) return;

	const targetCss = `${Math.ceil(maxHeight)}px`;
	if (dialog.style.height !== targetCss) {
		dialog.style.height = targetCss;
	}
}

/**
 * 折叠自由选将框中的多余扩展势力，保留常用势力在第一行
 * @param {HTMLElement} dialog
 */
function enhanceCharacterDialogGroups(dialog) {
	if (!dialog?.content || dialog.dataset.yongyeGroupFolded === '1') return;

	// 在 dialog.content 中定位包含势力筛选按钮的 newlined 容器：
	// 本体结构：newlined 内含 [收藏/最近...] + <span>(分隔1) + [势力按钮...] + <span>(分隔2) + [筛选/武将包]
	let newlined = null;
	let sep1 = null;
	let sep2 = null;
	const candidates = dialog.content.querySelectorAll('div');
	for (const div of candidates) {
		const children = Array.from(div.children);
		const seps = children.filter((el) => el.tagName === 'SPAN' && !el.classList.contains('tdnode'));
		if (seps.length < 2) continue;
		const idx1 = children.indexOf(seps[0]);
		const idx2 = children.indexOf(seps[1]);
		if (idx2 <= idx1 + 1) continue;
		const between = children.slice(idx1 + 1, idx2);
		if (between.some((el) => el.classList.contains('tdnode') && typeof el.link === 'string')) {
			newlined = div;
			sep1 = seps[0];
			sep2 = seps[1];
			break;
		}
	}
	if (!newlined || !sep1 || !sep2) return;
	dialog.dataset.yongyeGroupFolded = '1';
	newlined.classList.add('yongye-group-toolbar');

	const allChildren = Array.from(newlined.children);
	const idx1 = allChildren.indexOf(sep1);
	const idx2 = allChildren.indexOf(sep2);
	const groupButtons = allChildren.slice(idx1 + 1, idx2).filter((el) => el.classList.contains('tdnode'));
	if (!groupButtons.length) return;

	const packsource = allChildren.slice(idx2 + 1).find((el) => el.classList.contains('tdnode')) || null;

	// 收集当前自由选将框中真实存在武将的势力，过滤空势力
	const presentGroups = new Set();
	if (Array.isArray(dialog.buttons) && dialog.buttons.length) {
		for (const btn of dialog.buttons) {
			if (btn._changeGroup) presentGroups.add('double');
			if (btn.group) presentGroups.add(btn.group);
		}
	}

	const commonBtns = [];
	const extraBtns = [];
	for (const btn of groupButtons) {
		const groupId = btn.link;
		if (presentGroups.size > 0 && groupId && !presentGroups.has(groupId)) {
			btn.remove();
			continue;
		}
		if (COMMON_CHARACTER_GROUPS.includes(groupId)) {
			commonBtns.push(btn);
		} else {
			extraBtns.push(btn);
		}
	}

	// 按既定顺序排布第一行的常用势力（魏 蜀 吴 群 晋 神 双 杏 穹）
	commonBtns.sort((a, b) => COMMON_CHARACTER_GROUPS.indexOf(a.link) - COMMON_CHARACTER_GROUPS.indexOf(b.link));
	for (const btn of commonBtns) {
		newlined.insertBefore(btn, sep2);
	}

	// 若没有多余扩展势力（例如限定势力的模式），无需生成折叠按钮
	if (!extraBtns.length) return;

	// 创建折叠面板并插入到第一行工具栏正下方（原武将包列表之前）
	const morePanel = ui.create.div('.yongye-group-more-panel');
	morePanel.style.display = 'none';
	for (const btn of extraBtns) {
		btn.classList.add('yongye-group-extra-item');
		morePanel.appendChild(btn);
	}
	newlined.insertAdjacentElement('afterend', morePanel);

	// 创建“更多势力”触发按钮，放在常用势力后、筛选/武将包按钮前
	const moreBtn = ui.create.div('.tdnode.pointerdiv.shadowed.reduce_radius.reduce_margin.yongye-group-more-btn');
	moreBtn.style.margin = '3px';
	newlined.insertBefore(moreBtn, sep2);

	let isOpen = false;
	const syncMoreBtnState = () => {
		const arrow = isOpen ? '▴' : '▾';
		const activeExtra = dialog.currentgroupnode && morePanel.contains(dialog.currentgroupnode) ? dialog.currentgroupnode : null;
		if (activeExtra) {
			moreBtn.classList.add('thundertext');
			const label = activeExtra.textContent.trim();
			moreBtn.innerHTML = `${label} ${arrow}`;
		} else {
			moreBtn.classList.remove('thundertext');
			moreBtn.innerHTML = `更多(${extraBtns.length}) ${arrow}`;
		}
	};

	const setPanelOpen = (open) => {
		isOpen = Boolean(open);
		morePanel.style.display = isOpen ? 'flex' : 'none';
		// 展开更多势力时，若原生“武将包”面板正开着则顺手收起，避免双抽屉叠放
		if (isOpen && morePanel.nextElementSibling && morePanel.nextElementSibling.classList.contains('pointernode')) {
			morePanel.nextElementSibling.style.display = 'none';
		}
		syncMoreBtnState();
	};

	const clickEvt = lib.config.touchscreen ? 'touchend' : 'click';

	moreBtn.addEventListener(clickEvt, (e) => {
		if (_status.dragged) return;
		e.stopPropagation();
		setPanelOpen(!isOpen);
	});

	// 冒泡监听折叠面板内的势力点击（按钮自身的原生 clickGroup 已先执行完毕）
	morePanel.addEventListener(clickEvt, (e) => {
		if (_status.dragged) return;
		const hit = e.target && e.target.closest ? e.target.closest('.tdnode') : null;
		if (!hit || !morePanel.contains(hit)) return;
		setPanelOpen(false);
	});

	// 冒泡监听第一行工具栏点击：切换常用势力/收藏/最近/筛选时同步刷新按钮高亮并收起面板
	newlined.addEventListener(clickEvt, (e) => {
		if (_status.dragged) return;
		const hit = e.target && e.target.closest ? e.target.closest('.tdnode') : null;
		if (!hit || hit === moreBtn) return;
		if (hit === packsource || commonBtns.includes(hit)) {
			if (isOpen) {
				setPanelOpen(false);
			} else {
				syncMoreBtnState();
			}
		} else {
			syncMoreBtnState();
		}
	});

	syncMoreBtnState();
}

/**
 * 包装 ui.create.characterDialog：
 * 1. 自动折叠冗余扩展势力；
 * 2. 对 heightset 自由选将框在打开时自适应撑高。
 */
export function installCharacterDialogGroupFold() {
	if (charDialogPatchInstalled) return;
	if (typeof ui === 'undefined' || !ui.create || typeof ui.create.characterDialog !== 'function') return;
	charDialogPatchInstalled = true;

	const originalCreateCharacterDialog = ui.create.characterDialog;
	ui.create.characterDialog = function (...args) {
		const dialog = originalCreateCharacterDialog.apply(this, args);
		try {
			if (!isFreeChooseOptimizeEnabled()) return dialog;
			if (!dialog || args.includes('thiscard')) return dialog;
			enhanceCharacterDialogGroups(dialog);

			if (args.includes('heightset')) {
				dialog.classList.add('yongye-free-choose-dialog');
				const originalOpen = dialog.open;
				if (typeof originalOpen === 'function') {
					dialog.open = function () {
						const res = originalOpen.apply(this, arguments);
						try {
							adjustFreeChooseDialogHeight(this);
							requestAnimationFrame(() => adjustFreeChooseDialogHeight(this));
						} catch (err) {
							console.warn('[永夜之境] 自由选将框高度调整失败：', err);
						}
						return res;
					};
				}
			}
		} catch (e) {
			console.warn('[永夜之境] 自由选将框势力折叠处理失败：', e);
		}
		return dialog;
	};
}

/** 统一入口：在 arenaReady 阶段调用 */
export function initVersusAndDialogPatch() {
	installVersusChoicePatch();
	installChooseDialogFix();
	installCharacterDialogGroupFold();
}
