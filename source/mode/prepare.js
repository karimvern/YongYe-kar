/**
 * 《永夜将临》模式注册入口（挂载于 extension.prepare）
 */

import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
import { createYyjlMode } from './yyjl/mode.js';

export default function modePrepare() {
	// 记录进入《永夜将临》前所在的模式，方便退出时默认退回原模式而非固定身份模式
	if (lib.config?.mode && lib.config.mode !== 'yyjl') {
		lib.config.yyjl_prev_mode = lib.config.mode;
		game.saveConfig('yyjl_prev_mode', lib.config.mode);
		try {
			localStorage.setItem('yyjl_prev_mode', lib.config.mode);
		} catch {}
	}

	if (lib.mode && lib.mode.yyjl) return;

	const modeDef = createYyjlMode(lib, game, ui, get, ai, _status);
	game.addMode('yyjl', modeDef, {
		translate: '永夜将临',
		extension: '永夜之境',
		config: {
			update: function () {},
		},
	});
}
