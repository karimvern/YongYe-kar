import { lib, game, ui, get, _status } from '../../../../noname.js';

/** 稀有度显示配置 */
const RARITY_MAP = {
	legend: { key: 'legend', label: '传说', short: '传说' },
	epic: { key: 'epic', label: '史诗', short: '史诗' },
	rare: { key: 'rare', label: '精品', short: '精品' },
	common: { key: 'common', label: '普通', short: '普通' },
	junk: { key: 'junk', label: '凡品', short: '凡品' },
};

/** 势力默认主题色（用于徽章与点缀色） */
const GROUP_COLOR_MAP = {
	wei: { bg: '#2f5fa8', accent: '#68a4ff', glow: 'rgba(84, 150, 255, 0.45)' },
	shu: { bg: '#b6432e', accent: '#ff7d63', glow: 'rgba(235, 98, 70, 0.45)' },
	wu: { bg: '#2d7a47', accent: '#62d98b', glow: 'rgba(78, 198, 118, 0.45)' },
	qun: { bg: '#8a7a52', accent: '#e2cc8c', glow: 'rgba(218, 192, 122, 0.45)' },
	shen: { bg: '#9e7520', accent: '#ffd56b', glow: 'rgba(255, 206, 86, 0.52)' },
	jin: { bg: '#6a469c', accent: '#c09bff', glow: 'rgba(176, 134, 255, 0.48)' },
	ye: { bg: '#5a4e6b', accent: '#bca9d9', glow: 'rgba(170, 150, 208, 0.42)' },
	western: { bg: '#6c5a3f', accent: '#d8ba8a', glow: 'rgba(216, 186, 138, 0.42)' },
	key: { bg: '#73448c', accent: '#e09cff', glow: 'rgba(215, 146, 255, 0.48)' },
	xing: { bg: '#24667a', accent: '#03f7fe', glow: 'rgba(3, 247, 254, 0.5)' },
	xinx: { bg: '#24667a', accent: '#03f7fe', glow: 'rgba(3, 247, 254, 0.5)' },
};

/**
 * 去除文件扩展名，得到皮肤显示名
 * @param {string} filename
 * @returns {string}
 */
export function stripFileExt(filename) {
	if (!filename || typeof filename !== 'string') return '';
	const lastDot = filename.lastIndexOf('.');
	return lastDot > 0 ? filename.slice(0, lastDot) : filename;
}

/**
 * 获取势力颜色配置
 * @param {string} group
 */
export function getGroupStyle(group) {
	if (GROUP_COLOR_MAP[group]) return GROUP_COLOR_MAP[group];
	const nature = get.groupnature(group, 'raw');
	if (nature === 'water') return GROUP_COLOR_MAP.wei;
	if (nature === 'fire') return GROUP_COLOR_MAP.shu;
	if (nature === 'wood') return GROUP_COLOR_MAP.wu;
	if (nature === 'thunder') return GROUP_COLOR_MAP.jin;
	if (nature === 'soil') return GROUP_COLOR_MAP.qun;
	if (nature === 'metal') return GROUP_COLOR_MAP.shen;
	if (nature === 'key') return GROUP_COLOR_MAP.key;
	return { bg: '#4e5d73', accent: '#9cc2f5', glow: 'rgba(130, 175, 240, 0.42)' };
}

/**
 * 清洗技能名开头的 &nbsp;
 * @param {string} str
 */
function cleanSkillName(str) {
	if (typeof str !== 'string') return '';
	return str.startsWith('&nbsp;') ? str.slice(6) : str;
}

/**
 * 获取拼音或代码标识符标注（对齐本体 show_characternamepinyin / show_skillnamepinyin 设置）
 * @param {string} id
 * @param {string} displayName
 * @param {string} configMode
 * @returns {string}
 */
export function resolvePinyinNote(id, displayName, configMode) {
	if (!configMode || configMode === 'doNotShow') return '';
	if (configMode === 'showCodeIdentifier' || configMode === 'showCodeIdentifier2') {
		return id;
	}
	if (configMode === 'showPinyin' || configMode === 'showPinyin2') {
		if (lib.translate[`${id}_rt`]) return lib.translate[`${id}_rt`];
		try {
			const py = get.pinyin(get.plainText(displayName || ''));
			if (Array.isArray(py)) return py.join(' ');
			return String(py || '');
		} catch {
			return '';
		}
	}
	return '';
}

/**
 * 查找武将所属的武将包与分包名称
 * @param {string} name
 * @returns {{ packId: string, packHtml: string, sortHtml: string, fullHtml: string }}
 */
export function resolveCharacterPack(name) {
	for (const packname in lib.characterPack) {
		if (name in lib.characterPack[packname]) {
			const packHtml = lib.translate[`${packname}_character_config`] || packname;
			let sortHtml = '';
			if (lib.characterSort[packname]) {
				const sorted = lib.characterSort[packname];
				for (const sortname in sorted) {
					if (Array.isArray(sorted[sortname]) && sorted[sortname].includes(name)) {
						sortHtml = lib.translate[sortname] || sortname;
						break;
					}
				}
			}
			const fullHtml = sortHtml ? `${packHtml} · ${sortHtml}` : packHtml;
			return { packId: packname, packHtml, sortHtml, fullHtml };
		}
	}
	return { packId: '', packHtml: '', sortHtml: '', fullHtml: '' };
}

/**
 * 解析武将完整基础档案
 * @param {string} name
 */
export function resolveCharacterMeta(name) {
	const info = get.character(name);
	const trashBin = Array.isArray(info?.trashBin) ? info.trashBin : [];

	// 名称与前缀
	const rawName = get.rawName2(name) || lib.translate[name] || name;
	const fullDisplayHtml = trashBin.includes('ruby')
		? (lib.translate[name] || rawName)
		: (get.slimNameHorizontal(name) || rawName);
	const verticalNameHtml = get.slimName(name) || fullDisplayHtml;
	const namePinyin = resolvePinyinNote(name, rawName, lib.config.show_characternamepinyin);

	// 性别（支持 trashBin 中的 sex: 覆写）
	const exInfoSex = trashBin.find(v => typeof v === 'string' && v.startsWith('sex:'));
	const sex = exInfoSex ? exInfoSex.split(':').pop() : (info?.sex || info?.[0] || '');
	const sexText = get.translation(sex) || sex || '未知';

	// 势力（支持双势力）
	const doubleGroups = get.is.double(name, true);
	const primaryGroup = info?.group || info?.[1] || 'qun';
	const groups = Array.isArray(doubleGroups) && doubleGroups.length ? doubleGroups : [primaryGroup];
	const groupTexts = groups.map(g => get.translation(g) || g);
	const borderGroup = get.bordergroup(name) || primaryGroup;
	const groupNature = get.groupnature(borderGroup, 'raw') || '';
	const groupStyle = getGroupStyle(borderGroup);

	// 体力 / 上限 / 护甲
	const rawHpField = info?.[2] ?? info?.hp ?? 0;
	const hp = get.infoHp(rawHpField);
	const maxHp = get.infoMaxHp(rawHpField);
	const hujia = get.infoHujia(rawHpField) || 0;

	// 稀有度 / 品阶
	let rarityKey = 'common';
	try {
		rarityKey = game.getRarity(name) || 'common';
	} catch {
		rarityKey = 'common';
	}
	const rarity = RARITY_MAP[rarityKey] || RARITY_MAP.common;

	// 称号、分包、简介、引文
	const rawTitle = get.characterTitle(name, false, false) || '';
	const titleHtml = rawTitle ? get.colorspan(rawTitle) : '';
	const pack = resolveCharacterPack(name);
	const introHtml = get.characterIntro(name) || '';
	const appendHtml = lib.characterAppend[name] || '';

	// 多形态列表（characterSubstitute）
	const subRaw = Array.isArray(lib.characterSubstitute[name]) ? lib.characterSubstitute[name] : [];
	const substitutes = subRaw.length
		? [
				{ id: name, isOrigin: true, label: '初始形态', extra: null },
				...subRaw.map((entry, idx) => {
					const subId = entry[0];
					const subTrans = lib.translate[subId];
					return {
						id: subId,
						isOrigin: false,
						label: subTrans && subTrans !== subId ? get.plainText(subTrans) : `形态 ${idx + 1}`,
						extra: entry[1] || [],
					};
				}),
			]
		: [];

	return {
		id: name,
		rawName,
		fullDisplayHtml,
		verticalNameHtml,
		namePinyin,
		sex,
		sexText,
		groups,
		groupTexts,
		groupText: groupTexts.join('/'),
		primaryGroup,
		borderGroup,
		groupNature,
		groupStyle,
		hp,
		maxHp,
		hujia,
		rarity,
		titleHtml,
		pack,
		introHtml,
		appendHtml,
		substitutes,
	};
}

/**
 * 推断技能的类型标签徽章（如 主/被/锁/限/觉/转/主公/使命/持恒/法则 等）
 * @param {string} skillId
 * @returns {Array<{ text: string, kind: string }>}
 */
export function inferSkillBadges(skillId) {
	const info = get.info(skillId) || {};
	const descPlain = get.plainText(get.skillInfoTranslation(skillId, null, false) || '');
	const head = descPlain.slice(0, 28);
	const badges = [];
	const pushUnique = (text, kind) => {
		if (!badges.some(b => b.text === text)) {
			badges.push({ text, kind });
		}
	};

	// 特殊技能类型标签（优先展示）
	if (info.juexingji || head.includes('觉醒技')) pushUnique('觉', 'juexing');
	if (info.limited || head.includes('限定技')) pushUnique('限', 'limited');
	if (info.zhuanhuanji || head.includes('转换技')) pushUnique('转', 'zhuanhuan');
	if (info.dutySkill || head.includes('使命技')) pushUnique('使命', 'duty');
	if (info.zhuSkill || head.includes('主公技')) pushUnique('主公', 'zhu');
	if (info.clanSkill || head.includes('宗族技')) pushUnique('宗族', 'clan');
	if (info.groupSkill || head.includes('势力技')) pushUnique('势力', 'group');
	if (info.hiddenSkill || head.includes('隐匿技')) pushUnique('隐匿', 'hidden');
	if (info.shunshiSkill || head.includes('瞬逝技')) pushUnique('瞬逝', 'shunshi');
	if (head.includes('法则技')) pushUnique('法则', 'faze');
	if (head.includes('持恒技')) pushUnique('持恒', 'chiheng');
	if (head.includes('蓄能技')) pushUnique('蓄能', 'xuneng');
	if (info.locked || head.includes('锁定技')) pushUnique('锁', 'locked');

	// 若尚未标出主动/被动核心类型，补充「主」或「被」对标官方风格
	const hasActive = Boolean(info.enable || info.viewAs);
	const hasTrigger = Boolean(info.trigger || info.mod || info.locked);
	if (badges.length === 0) {
		if (hasActive) {
			pushUnique('主', 'active');
		} else if (hasTrigger) {
			pushUnique('被', 'passive');
		}
	} else if (badges.length === 1 && badges[0].kind !== 'locked' && hasActive) {
		pushUnique('主', 'active');
	}

	return badges.slice(0, 3);
}

/**
 * 解析单个技能的结构化展示信息（含内联 _faq / nopop 衍生说明与引文）
 * @param {string} skillId
 * @param {boolean} isDerivation
 */
function buildSkillEntry(skillId, isDerivation) {
	const info = get.info(skillId) || {};
	const name = cleanSkillName(get.translation(skillId));
	const pinyin = resolvePinyinNote(skillId, name, lib.config.show_skillnamepinyin);
	const descHtml = get.skillInfoTranslation(skillId, null, false) || '';
	const badges = inferSkillBadges(skillId);
	const appendHtml = lib.translate[`${skillId}_append`] || '';

	// 收集内联说明（_faq 或 nopop 的衍生技，本体规则是直接附在主技能正文下方）
	const inlineNotes = [];
	const nopopDerivations = [];
	let derivations = info.derivation;
	if (derivations) {
		if (!Array.isArray(derivations)) derivations = [derivations];
		for (const der of derivations) {
			const derInfo = get.info(der);
			if (!derInfo) continue;
			const isFaq = der.includes('_faq');
			const isNopop = Boolean(derInfo.nopop);
			if (isFaq || isNopop) {
				const derName = cleanSkillName(get.translation(der));
				const derDesc = get.skillInfoTranslation(der, null, false) || '';
				if (derName && derDesc) {
					inlineNotes.push({
						id: der,
						name: derName,
						pinyin: !isFaq && derName.length <= 5 ? resolvePinyinNote(der, derName, lib.config.show_skillnamepinyin) : '',
						descHtml: derDesc,
						isFaq,
					});
				}
				if (isNopop && !isFaq) {
					nopopDerivations.push(der);
				}
			}
		}
	}

	return {
		id: skillId,
		name,
		pinyin,
		descHtml,
		badges,
		appendHtml,
		inlineNotes,
		nopopDerivations,
		isDerivation,
	};
}

/**
 * 解析武将全部主技能与衍生技
 * @param {string} name
 */
export function resolveCharacterSkills(name) {
	const info = get.character(name);
	const rawList = Array.isArray(info?.skills) ? info.skills.slice() : Array.isArray(info?.[3]) ? info[3].slice() : [];
	const primarySkills = [];
	const deriCandidateIds = [];

	for (const skillId of rawList) {
		const skillInfo = get.info(skillId);
		if (skillInfo?.nopop) continue;
		if (!lib.translate[skillId] || !lib.translate[`${skillId}_info`]) continue;
		primarySkills.push(buildSkillEntry(skillId, false));

		let derivations = skillInfo?.derivation;
		if (derivations) {
			if (!Array.isArray(derivations)) derivations = [derivations];
			for (const der of derivations) {
				if (!deriCandidateIds.includes(der)) deriCandidateIds.push(der);
			}
		}
	}

	const derivationSkills = [];
	for (const derId of deriCandidateIds) {
		if (rawList.includes(derId)) continue;
		const derInfo = get.info(derId);
		if (derInfo?.nopop) continue;
		if (derId.includes('_faq')) continue;
		if (!lib.translate[derId] || !lib.translate[`${derId}_info`]) continue;
		derivationSkills.push(buildSkillEntry(derId, true));
	}

	return {
		primarySkills,
		derivationSkills,
		rawSkillIds: rawList,
	};
}

/**
 * 安全获取某技能在当前皮肤/形态下的完整语音列表
 * @param {string} skillId
 * @param {string} charName
 * @param {string} skinName
 * @returns {Array<{ file: string, text: string }>}
 */
function fetchSkillAudioItems(skillId, charName, skinName) {
	try {
		const audioObj = get.Audio.skill({
			skill: skillId,
			player: {
				name: charName,
				skin: { name: skinName },
				tempname: [skinName],
			},
		});
		const list = Array.isArray(audioObj?.audioList) ? audioObj.audioList : [];
		return list
			.filter(item => item && item.file)
			.map((item, idx) => ({
				file: item.file,
				text: item.text || `语音 ${idx + 1}`,
				hasText: Boolean(item.text),
			}));
	} catch (e) {
		console.warn(`[永夜之境] 读取技能 ${skillId} 语音失败:`, e);
		return [];
	}
}

/**
 * 安全获取武将在当前皮肤/形态下的阵亡语音列表
 * @param {string} charName
 * @param {string} skinName
 * @returns {Array<{ file: string, text: string }>}
 */
function fetchDieAudioItems(charName, skinName) {
	try {
		const audioObj = get.Audio.die({
			player: {
				name: charName,
				skin: { name: skinName },
				tempname: [skinName],
			},
		});
		const list = Array.isArray(audioObj?.audioList) ? audioObj.audioList : [];
		return list
			.filter(item => item && item.file)
			.map((item, idx) => ({
				file: item.file,
				text: item.text || (list.length > 1 ? `阵亡语音 ${idx + 1}` : '阵亡语音'),
				hasText: Boolean(item.text),
			}));
	} catch (e) {
		console.warn(`[永夜之境] 读取武将 ${charName} 阵亡语音失败:`, e);
		return [];
	}
}

/**
 * 解析当前皮肤/形态下的全部技能配音与阵亡配音
 * @param {string} charName
 * @param {string} skinName
 * @param {ReturnType<typeof resolveCharacterSkills>} skillData
 */
export function resolveCharacterVoices(charName, skinName, skillData) {
	const groups = [];
	const skillAudioMap = new Map();
	const seenIds = new Set();

	const appendSkillGroup = (skillId, title, isDerivation) => {
		if (seenIds.has(skillId)) return;
		seenIds.add(skillId);
		const items = fetchSkillAudioItems(skillId, charName, skinName);
		skillAudioMap.set(skillId, items);
		if (items.length) {
			groups.push({
				id: skillId,
				title,
				isDerivation,
				isDie: false,
				items,
			});
		}
	};

	for (const skill of skillData.primarySkills) {
		appendSkillGroup(skill.id, skill.name, false);
		for (const nopopId of skill.nopopDerivations) {
			if (!skillData.rawSkillIds.includes(nopopId)) {
				const derTitle = cleanSkillName(get.translation(nopopId));
				appendSkillGroup(nopopId, derTitle || nopopId, true);
			}
		}
	}

	for (const der of skillData.derivationSkills) {
		appendSkillGroup(der.id, der.name, true);
	}

	const dieItems = fetchDieAudioItems(charName, skinName);
	if (dieItems.length) {
		groups.push({
			id: '__die__',
			title: '阵亡',
			isDerivation: false,
			isDie: true,
			items: dieItems,
		});
	}

	return {
		groups,
		skillAudioMap,
		dieItems,
	};
}

/**
 * 解析皮肤上下文（兼容国战 gz_ 前缀与自定义 skinPath）
 * @param {string} name
 */
export function resolveSkinContext(name) {
	let nameskin = name;
	const nameskin2 = name;
	let gzbool = false;
	if (nameskin.startsWith('gz_shibing')) {
		nameskin = nameskin.slice(3, 11);
	} else if (nameskin.startsWith('gz_')) {
		nameskin = nameskin.slice(3);
		gzbool = true;
	}
	const folder = lib.config.change_skin ? get.skinPath(name) : null;
	return {
		name,
		nameskin,
		nameskin2,
		gzbool,
		folder,
	};
}

/**
 * 获取当前已装备的皮肤名（无皮肤则返回「经典形象」）
 * @param {ReturnType<typeof resolveSkinContext>} skinCtx
 * @param {string} activeFormId
 */
export function getCurrentSkinLabel(skinCtx, activeFormId) {
	const saved = lib.config.skin?.[activeFormId] || lib.config.skin?.[skinCtx.nameskin];
	if (Array.isArray(saved) && saved[0]) {
		return stripFileExt(saved[0]);
	}
	if (activeFormId && activeFormId !== skinCtx.name) {
		const subTrans = lib.translate[activeFormId];
		if (subTrans && subTrans !== activeFormId) return get.plainText(subTrans);
		return '特殊形态';
	}
	return '经典形象';
}

/**
 * 异步扫描角色皮肤目录
 * @param {ReturnType<typeof resolveSkinContext>} skinCtx
 * @returns {Promise<Array<{ isOrigin: boolean, skinName: string, src: string, label: string }>>}
 */
export function scanCharacterSkins(skinCtx) {
	return new Promise(resolve => {
		if (!skinCtx.folder || !lib.config.change_skin) {
			resolve([]);
			return;
		}
		try {
			game.getFileList(
				skinCtx.folder,
				(_folders, files) => {
					const imageFiles = (files || []).filter(f => /\.(png|jpe?g|webp|gif|bmp)$/i.test(f));
					if (!imageFiles.length) {
						resolve([]);
						return;
					}
					const result = [
						{ isOrigin: true, skinName: '', src: '', label: '经典形象' },
						...imageFiles.map(file => ({
							isOrigin: false,
							skinName: file,
							src: `${skinCtx.folder}${file}`,
							label: stripFileExt(file),
						})),
					];
					resolve(result);
				},
				() => resolve([])
			);
		} catch {
			resolve([]);
		}
	});
}

/**
 * 写入皮肤选择到 lib.config.skin，并同步更新多形态皮肤与外部节点
 * @param {ReturnType<typeof resolveSkinContext>} skinCtx
 * @param {{ isOrigin: boolean, skinName: string, src: string }} skinItem
 * @param {{ sourcenode?: HTMLElement|null, avatar?: HTMLElement|null, audioName?: string }} targets
 */
export function applySkinSelection(skinCtx, skinItem, targets = {}) {
	const { nameskin, nameskin2, gzbool } = skinCtx;
	const { sourcenode, avatar, audioName } = targets;

	if (!skinItem.isOrigin && skinItem.src) {
		const { skinName, src } = skinItem;
		lib.config.skin[nameskin] = [skinName, src];
		if (Array.isArray(lib.characterSubstitute[nameskin])) {
			const dirBase = src.split('/').slice(0, -1).join('/');
			const dotIdx = skinName.lastIndexOf('.');
			const fold = dotIdx > 0 ? skinName.slice(0, dotIdx) : skinName;
			const ext = dotIdx > 0 ? skinName.slice(dotIdx + 1) : 'png';
			for (const nameList of lib.characterSubstitute[nameskin]) {
				const subName = nameList[0];
				lib.config.skin[subName] = [skinName, `${dirBase}/${fold}/${subName}.${ext}`];
			}
		}
		if (sourcenode) sourcenode.setBackgroundImage(src);
		if (avatar) avatar.setBackgroundImage(src);
		game.saveConfig('skin', lib.config.skin);
	} else {
		delete lib.config.skin[nameskin];
		if (Array.isArray(lib.characterSubstitute[nameskin])) {
			for (const nameList of lib.characterSubstitute[nameskin]) {
				delete lib.config.skin[nameList[0]];
			}
		}
		const targetChar =
			gzbool && lib.character[nameskin2]?.hasSkinInGuozhan && lib.config.mode_config?.guozhan?.guozhanSkin
				? audioName || nameskin2
				: audioName || nameskin;
		if (sourcenode) sourcenode.setBackground(targetChar, 'character');
		if (avatar) avatar.setBackground(targetChar, 'character');
		game.saveConfig('skin', lib.config.skin);
	}
}
