/**
 * 《永夜将临》图鉴 / 构筑卡片原生图片解析工具
 * - 经典技能：按官方武将包优先级与显式来源映射解析来源武将立绘候选 URL（带单次索引缓存）
 * - 永夜战法：解析 lib.yyZhanfa 注册的卡图路径（image/zhanfa/zf_*.png）
 * - 多级候选 URL 失败回退：全部加载失败时切换为线性 SVG 兜底
 */

import { _status } from '../../../../../../noname.js';
import { YYJL_CUSTOM_SKILLS } from '../data/boons.js';

const SKILL_PORTRAIT_MAP = {
	mashu: ['re_machao', 'machao'],
	qicai: ['re_huangyueying', 'huangyueying'],
	keji: ['re_lvmeng', 'lvmeng'],
	wusheng: ['re_guanyu', 'guanyu'],
	tiandu: ['re_guojia', 'guojia'],
	wushuang: ['re_lvbu', 'lvbu'],
	jijiu: ['huatuo'],
	kongcheng: ['zhugeliang'],
	tieji: ['re_machao', 'machao'],
	longdan: ['re_zhaoyun', 'zhaoyun'],
	guanxing: ['zhugeliang'],
	jianxiong: ['re_caocao', 'caocao'],
	ganglie: ['re_xiahoudun', 'xiahoudun'],
	jizhi: ['re_huangyueying', 'huangyueying'],
	fankui: ['re_simayi', 'simayi'],
	yingzi: ['re_zhouyu', 'zhouyu'],
	biyue: ['re_diaochan', 'diaochan'],
	zhiheng: ['re_sunquan', 'sunquan'],
	yiji: ['re_guojia', 'guojia'],
	xinliegong: ['re_huangzhong', 'huangzhong', 'ol_huangzhong'],
	dangxian: ['liaohua', 're_liaohua'],
	olbenxi: ['wuyi', 'ol_wuyi'],
	rechengxiang: ['re_caochong', 'caochong'],
	chengxiang: ['caochong', 're_caochong'],
	decadejingce: ['re_guohuai', 'guohuai'],
	huituo: ['re_caorui', 'caorui'],
};

const OFFICIAL_PACK_PRIORITY = [
	'standard',
	'shenhua',
	'yijiang',
	'refresh',
	'extra',
	'sp',
	'xinghuoliaoyuan',
	'sp2',
	'mobile',
	'tw',
	'yingbian',
	'offline',
	'sb',
	'clan',
	'huicui',
	'shiji',
	'bingshi',
	'xianding',
	'jsrg',
	'onlyOL',
	'newjiang',
	'sixiang',
	'sxrm',
];

const ownerIndexCache = new WeakMap();

export function normalizeAssetUrl(src, lib) {
	if (!src || typeof src !== 'string') return '';
	const base = lib?.assetURL || '';
	if (/^(?:https?:|data:|blob:|file:)/.test(src) || (base && src.startsWith(base))) return src;
	return `${base}${src}`;
}

function getCharacterSkillList(info) {
	if (!info) return [];
	if (Array.isArray(info)) return Array.isArray(info[3]) ? info[3] : [];
	return Array.isArray(info.skills) ? info.skills : [];
}

function isCharacterUnseen(info) {
	if (!info) return true;
	const tags = Array.isArray(info) ? info[4] : info?.tags;
	return Array.isArray(tags) && tags.includes('unseen');
}

function isExtensionCharacter(info) {
	if (!info) return false;
	const tags = Array.isArray(info) ? info[4] : info?.tags;
	if (
		Array.isArray(tags) &&
		tags.some(
			tag =>
				typeof tag === 'string' &&
				(tag.startsWith('ext:') || tag.startsWith('db:extension') || tag.startsWith('extension:'))
		)
	) {
		return true;
	}
	const img = info.img;
	return typeof img === 'string' && (img.startsWith('extension/') || img.includes('/extension/'));
}

function getSkillOwnerIndex(lib) {
	if (!lib || typeof lib !== 'object') return null;
	if (ownerIndexCache.has(lib)) return ownerIndexCache.get(lib);

	const map = new Map();
	if (lib.characterPack && typeof lib.characterPack === 'object') {
		const packOrder = [...OFFICIAL_PACK_PRIORITY].reverse();
		const packs = Object.keys(lib.characterPack).sort(
			(a, b) => packOrder.indexOf(b) - packOrder.indexOf(a)
		);
		for (const packName of packs) {
			const pack = lib.characterPack[packName];
			if (!pack || typeof pack !== 'object') continue;
			for (const charId of Object.keys(pack)) {
				const info = lib.character?.[charId] || pack[charId];
				if (isCharacterUnseen(info)) continue;
				for (const sk of getCharacterSkillList(info)) {
					if (sk && !map.has(sk)) map.set(sk, charId);
				}
			}
		}
	} else if (lib.character) {
		for (const [charId, info] of Object.entries(lib.character)) {
			if (isCharacterUnseen(info) || isExtensionCharacter(info)) continue;
			for (const sk of getCharacterSkillList(info)) {
				if (sk && !map.has(sk)) map.set(sk, charId);
			}
		}
	}

	ownerIndexCache.set(lib, map);
	return map;
}

export function findSkillOwnerCharacter(skillId, lib) {
	if (!skillId || !lib) return null;
	const nativeOwner = _status?.skillOwner?.[skillId] || globalThis?._status?.skillOwner?.[skillId];
	if (nativeOwner && nativeOwner !== 'shibing' && lib.character?.[nativeOwner]) {
		return nativeOwner;
	}
	return getSkillOwnerIndex(lib)?.get(skillId) || null;
}

export function resolveCharacterPortraitCandidates(charId, lib) {
	if (!charId) return [];
	const urls = [];
	const seen = new Set();
	const push = src => {
		const url = normalizeAssetUrl(src, lib);
		if (!url || seen.has(url)) return;
		seen.add(url);
		urls.push(url);
	};

	const info = lib?.character?.[charId];
	const skinSrc = lib?.config?.skin?.[charId]?.[1];
	if (typeof skinSrc === 'string' && skinSrc) push(skinSrc);

	if (info) {
		if (typeof info.img === 'string' && info.img) push(info.img);
		const trashBin = Array.isArray(info) ? info[4] : info.trashBin;
		if (Array.isArray(trashBin)) {
			for (const tag of trashBin) {
				if (typeof tag !== 'string') continue;
				if (tag.startsWith('img:')) {
					push(tag.slice(4));
					break;
				}
				if (tag.startsWith('ext:')) {
					push(tag.replace(/^ext:/, 'extension/'));
					break;
				}
				if (tag.startsWith('mode:')) {
					push(`image/mode/${tag.slice(5)}/character/${charId}.jpg`);
					break;
				}
				if (tag.startsWith('character:')) {
					push(`image/character/${tag.slice(10)}.jpg`);
					break;
				}
				if (tag.startsWith('db:')) {
					break;
				}
			}
		}
	}

	push(`image/character/${charId}.jpg`);
	const sex = info ? (Array.isArray(info) ? info[0] : info.sex) : '';
	if (lib?.characterDefaultPicturePath && ['male', 'female', 'double'].includes(sex)) {
		push(`${lib.characterDefaultPicturePath}${sex}.jpg`);
	}
	return urls;
}

export function getSkillPortraitCandidates(skillId, lib) {
	if (!skillId || YYJL_CUSTOM_SKILLS[skillId]) return [];
	const mapped = SKILL_PORTRAIT_MAP[skillId];
	const charIds = mapped && mapped.length ? mapped : [findSkillOwnerCharacter(skillId, lib)].filter(Boolean);
	const urls = [];
	const seen = new Set();
	for (const charId of charIds) {
		for (const url of resolveCharacterPortraitCandidates(charId, lib)) {
			if (!url || seen.has(url)) continue;
			seen.add(url);
			urls.push(url);
		}
	}
	return urls;
}

export function getZhanfaImageCandidates(zhanfaInfo, lib) {
	const url = normalizeAssetUrl(zhanfaInfo?.image, lib);
	return url ? [url] : [];
}

/**
 * 为带多级图片候选的卡片绑定 error 回退逻辑（全部失败后切回 SVG 兜底）
 */
export function bindMediaCardFallbacks(root, cardSelector, imgSelector) {
	if (!root) return;
	root.querySelectorAll(cardSelector).forEach(card => {
		const img = card.querySelector(imgSelector);
		if (!img) {
			card.classList.add('is-fallback');
			return;
		}
		let candidates = [];
		try {
			candidates = JSON.parse(card.dataset.candidates || '[]');
		} catch {}
		let idx = 0;
		const onErr = () => {
			idx += 1;
			if (idx < candidates.length) {
				img.src = candidates[idx];
				return;
			}
			card.classList.add('is-fallback');
		};
		img.addEventListener('error', onErr);
		if (img.complete && img.naturalWidth === 0) {
			onErr();
		}
	});
}
