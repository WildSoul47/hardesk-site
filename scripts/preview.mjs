// 零依赖静态预览：node scripts/preview.mjs [port]
// 行为对齐线上（Workers 静态资源）：目录 URL 补尾斜杠、按 dist/_headers 加响应头、找不到返回 404.html。
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const port = Number(process.argv[2] ?? 4321);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};

// 解析 _headers：一行路径模式（/* 或精确路径），下面跟若干缩进的「Name: value」
async function readHeaderRules() {
  const rules = [];
  let pattern = null;
  let text = '';
  try {
    text = await readFile(path.join(dist, '_headers'), 'utf8');
  } catch {
    return rules;
  }
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    if (/^\s/.test(raw)) {
      const i = line.indexOf(':');
      if (pattern && i > 0) rules.push({ pattern, name: line.slice(0, i).trim(), value: line.slice(i + 1).trim() });
    } else {
      pattern = line;
    }
  }
  return rules;
}

// PREVIEW_NO_HEADERS=1 时不加 _headers 里的响应头——给会往页面注入内联样式的审查工具用；
// 严格的 CSP 下这类注入会被浏览器拦掉，工具自己的报错会混进结果。线上始终带响应头。
const RULES = process.env.PREVIEW_NO_HEADERS ? [] : await readHeaderRules();
const headersFor = (p) =>
  Object.fromEntries(
    RULES.filter(({ pattern }) => pattern === p || (pattern.endsWith('/*') && p.startsWith(pattern.slice(0, -1)))).map(
      ({ name, value }) => [name, value],
    ),
  );

const send = async (res, file, status, p) => {
  const data = await readFile(file);
  res.writeHead(status, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream', ...headersFor(p) });
  res.end(data);
};

createServer(async (req, res) => {
  try {
    const p = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
    // _headers 本身不对外提供（线上同样会被消费掉）
    if (p === '/_headers') {
      res.writeHead(404, { 'content-type': 'text/plain' });
      return res.end('not found');
    }
    const file = path.join(dist, p.replace(/^\//, ''));
    if (!file.startsWith(dist)) throw new Error('outside dist');
    let st = await stat(file).catch(() => null);
    if (st?.isDirectory()) {
      // 线上 auto-trailing-slash：/features → 308 → /features/；/features/index.html → 308 → /features/
      if (!p.endsWith('/')) {
        res.writeHead(308, { location: `${p}/` });
        return res.end();
      }
      return await send(res, path.join(file, 'index.html'), 200, p);
    }
    if (p.endsWith('/index.html')) {
      res.writeHead(308, { location: p.slice(0, -'index.html'.length) });
      return res.end();
    }
    if (st?.isFile()) return await send(res, file, 200, p);
    return await send(res, path.join(dist, '404.html'), 404, p);
  } catch {
    res.writeHead(500, { 'content-type': 'text/plain' });
    res.end('error');
  }
}).listen(port, () => console.log(`preview → http://localhost:${port} (404 page + _headers + trailing slash, as on Workers)`));
