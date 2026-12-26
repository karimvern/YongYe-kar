/**
 * 永夜战法系统入口
 * 负责初始化全局单例 lib.yyZhanfa、挂载玩家独立方法（不覆盖本体 addZhanfa）并应用用户自定义配置
 */

import { createYyZhanfaTemplates } from './templates.js';
import { createYyZhanfaData } from './data.js';
import { YongyeZhanfaManager } from './manager.js';
import { applyCustomYongyeZhanfa } from './custom.js';

export { YongyeZhanfaManager, YY_ZHANFA_RARITIES } from './manager.js';
export { createYyZhanfaTemplates } from './templates.js';
export { createYyZhanfaData, EXCLUDED_VANILLA_ZHANFA_IDS } from './data.js';
export { CUSTOM_YY_ZHANFA_ENTRIES, applyCustomYongyeZhanfa } from './custom.js';

/**
 * 初始化「永夜战法」独立系统（幂等）
 * @param {object} lib
 * @param {object} game
 * @param {object} ui
 * @param {object} get
 * @param {object} ai
 * @param {object} _status
 * @returns {YongyeZhanfaManager}
 */
export function initYongyeZhanfa(lib, game, ui, get, ai, _status) {
	if (!lib) return null;
	if (lib.yyZhanfa && lib._yyZhanfaInited) {
		return lib.yyZhanfa;
	}

	const ctx = { lib, game, ui, get, ai, _status };
	const templates = createYyZhanfaTemplates(ctx);
	const initialData = createYyZhanfaData(ctx);
	const manager = new YongyeZhanfaManager(lib, templates, initialData);
	lib.yyZhanfa = manager;

	// 加载用户自定义增删改配置
	try {
		applyCustomYongyeZhanfa(manager, ctx);
	} catch (err) {
		console.warn('[永夜战法] 加载自定义配置 custom.js 失败：', err);
	}

	// 在 lib.element.player 上挂载独立方法，完全不覆盖本体 hasZhanfa / addZhanfa / removeZhanfa
	if (lib.element?.player) {
		Object.assign(lib.element.player, {
			/**
			 * 是否拥有指定永夜战法
			 * @param {string} id
			 */
			hasYyZhanfa(id) {
				const norm = typeof id === 'string' && !id.startsWith('yyzf_') ? `yyzf_${id}` : id;
				return this.getStorage('yy_zhanfa').includes(norm);
			},

			/**
			 * 获取当前角色持有的全部永夜战法 ID 列表
			 * @returns {string[]}
			 */
			getYyZhanfas() {
				return [...this.getStorage('yy_zhanfa')];
			},

			/**
			 * 令角色获得指定永夜战法
			 * @param {string} id
			 * @param {{ silent?: boolean }} [opts]
			 */
			addYyZhanfa(id, opts = {}) {
				const mgr = lib.yyZhanfa;
				const rec = mgr?.get(id);
				const skill = rec?.skill;
				if (!rec || !skill) {
					console.warn(`[永夜战法] 不存在战法: ${id}`);
					return false;
				}
				const inYyjl = Boolean(mgr.isYyjlMode?.());
				if (rec.yyjlBan && inYyjl) {
					return false;
				}
				if (this.hasYyZhanfa(rec.id)) {
					return false;
				}
				// 永夜将临模式：同系列战法至多持有 1 项，新领自动替换旧项（不影响正常模式）
				if (inYyjl && rec.family) {
					const ownedIds = this.getYyZhanfas();
					for (const ownedId of ownedIds) {
						if (ownedId === rec.id) continue;
						const ownedFam = mgr.getFamily?.(ownedId, true);
						if (ownedFam && ownedFam === rec.family) {
							this.removeYyZhanfa(ownedId, { silent: true });
						}
					}
				}
				const silent = Boolean(opts?.silent);
				if (!silent) {
					game.log(this, '获得永夜战法', `#g【${get.translation(rec.id)}】`);
					try {
						const card = game.createCard(rec.id, '永夜战法', '');
						this.$draw?.(card, void 0, void 0, false);
					} catch {}
				}
				this.addAdditionalSkill('yy_zhanfa', skill, true);
				this.markAuto('yy_zhanfa', rec.id);

				if (!silent && typeof game.createEvent === 'function') {
					const next = game.createEvent('addYyZhanfa', false, get.event());
					next.player = this;
					next.zhanfaId = rec.id;
					next.forceDie = true;
					next.includeOut = true;
					next.setContent(async event => {
						await event.trigger(event.name);
					});
				}
				return true;
			},

			/**
			 * 令角色失去指定永夜战法
			 * @param {string} id
			 * @param {{ silent?: boolean }} [opts]
			 */
			removeYyZhanfa(id, opts = {}) {
				const mgr = lib.yyZhanfa;
				const rec = mgr?.get(id);
				const skill = rec?.skill;
				if (!rec || !skill) {
					console.warn(`[永夜战法] 不存在战法: ${id}`);
					return false;
				}
				if (!this.hasYyZhanfa(rec.id)) {
					return false;
				}
				const silent = Boolean(opts?.silent);
				if (!silent) {
					game.log(this, '失去永夜战法', `#g【${get.translation(rec.id)}】`);
					try {
						const card = game.createCard(rec.id, '永夜战法', '');
						this.$throw?.(card, 1e3, void 0, void 0, false);
					} catch {}
				}
				this.removeAdditionalSkill('yy_zhanfa', skill);
				this.unmarkAuto('yy_zhanfa', rec.id);

				if (!silent && typeof game.createEvent === 'function') {
					const next = game.createEvent('removeYyZhanfa', false, get.event());
					next.player = this;
					next.zhanfaId = rec.id;
					next.forceDie = true;
					next.includeOut = true;
					next.setContent(async event => {
						await event.trigger(event.name);
					});
				}
				return true;
			},

			/**
			 * 将角色已拥有的永夜战法由 oldId 原地升阶为 newId（若省略 newId 则自动取 upgradeTo）
			 * @param {string} oldId
			 * @param {string} [newId]
			 * @param {{ silent?: boolean }} [opts]
			 */
			upgradeYyZhanfa(oldId, newId = null, opts = {}) {
				const mgr = lib.yyZhanfa;
				const oldRec = mgr?.get(oldId);
				if (!oldRec || !this.hasYyZhanfa(oldRec.id)) return false;
				const targetId = newId ? mgr.get(newId)?.id : mgr.getUpgradeTarget(oldRec.id);
				if (!targetId || !mgr.has(targetId)) return false;
				const silent = Boolean(opts?.silent);
				this.removeYyZhanfa(oldRec.id, { silent: true });
				const ok = this.addYyZhanfa(targetId, { silent: true });
				if (ok && !silent) {
					game.log(
						this,
						'将永夜战法',
						`#g【${get.translation(oldRec.id)}】`,
						'升阶为',
						`#y【${get.translation(targetId)}】`
					);
				}
				return ok;
			},
		});
	}

	lib._yyZhanfaInited = true;
	return manager;
}
