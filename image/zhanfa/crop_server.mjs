import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HTML_PATH = path.join(__dirname, '战法图标可视化裁剪器.html');
// extension/永夜之境/image/zhanfa -> 向上 4 层即为无名杀 app 根目录
const APP_ROOT = path.resolve(__dirname, '../../../..');
const DEFAULT_REL_DIR = path.relative(APP_ROOT, __dirname).replace(/\\/g, '/');

function resolveTargetFile(exportDir, fileName) {
	const safeName = path.basename(String(fileName || 'yyzf_custom.png').trim() || 'yyzf_custom.png');
	const finalName = /\.png$/i.test(safeName) ? safeName : `${safeName}.png`;
	const rawDir = String(exportDir || DEFAULT_REL_DIR).trim() || DEFAULT_REL_DIR;
	const targetDir = path.isAbsolute(rawDir) ? path.resolve(rawDir) : path.resolve(APP_ROOT, rawDir);

	// 安全边界：仅允许写入游戏根目录内部（或原脚本所在目录）
	const relToApp = path.relative(APP_ROOT, targetDir);
	if (relToApp.startsWith('..') || path.isAbsolute(relToApp)) {
		throw new Error(`出于安全限制，导出路径需位于游戏目录内：${APP_ROOT}`);
	}
	return { targetDir, targetFile: path.join(targetDir, finalName), relDir: relToApp.replace(/\\/g, '/'), finalName };
}

const server = http.createServer((req, res) => {
	const url = new URL(req.url || '/', 'http://127.0.0.1');

	if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
		const html = fs.readFileSync(HTML_PATH, 'utf8');
		res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
		res.end(html);
		return;
	}

	if (req.method === 'GET' && url.pathname === '/api/info') {
		res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
		res.end(
			JSON.stringify({
				ok: true,
				appRoot: APP_ROOT,
				defaultRelDir: DEFAULT_REL_DIR,
			})
		);
		return;
	}

	if (req.method === 'POST' && url.pathname === '/api/save') {
		const chunks = [];
		let total = 0;
		req.on('data', chunk => {
			total += chunk.length;
			if (total > 20 * 1024 * 1024) {
				req.destroy();
				return;
			}
			chunks.push(chunk);
		});
		req.on('end', () => {
			try {
				const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
				const dataUrl = String(body.dataUrl || '');
				const match = dataUrl.match(/^data:image\/png;base64,(.+)$/);
				if (!match) {
					throw new Error('无效的 PNG 图片数据');
				}
				const { targetDir, targetFile, relDir, finalName } = resolveTargetFile(body.exportDir, body.fileName);
				fs.mkdirSync(targetDir, { recursive: true });
				fs.writeFileSync(targetFile, Buffer.from(match[1], 'base64'));
				console.log(`[已保存] ${targetFile}`);
				res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
				res.end(
					JSON.stringify({
						ok: true,
						savedPath: targetFile,
						imagePath: relDir ? `${relDir}/${finalName}` : finalName,
					})
				);
			} catch (err) {
				res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
				res.end(JSON.stringify({ ok: false, error: err?.message || String(err) }));
			}
		});
		return;
	}

	res.writeHead(404);
	res.end('Not Found');
});

server.listen(0, '127.0.0.1', () => {
	const { port } = server.address();
	const pageUrl = `http://127.0.0.1:${port}/`;
	console.log('===============================================');
	console.log('  永夜战法图标可视化裁剪器（本地直写模式）');
	console.log(`  访问地址：${pageUrl}`);
	console.log(`  默认导出：${path.join(APP_ROOT, DEFAULT_REL_DIR)}`);
	console.log('  提示：关闭此窗口即可退出本地服务');
	console.log('===============================================');

	if (process.env.NO_OPEN !== '1') {
		spawn('cmd', ['/c', 'start', '', pageUrl], { detached: true, stdio: 'ignore' }).unref();
	}
});
