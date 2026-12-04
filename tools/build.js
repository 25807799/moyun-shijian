// 重新生成单文件页面：先校验数据，再把 build/data*.js 拼进 build/app.html 的占位符
// 用法：node tools/build.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const build = path.join(root, 'build');
const OUT_NAME = '\u58a8\u97f5\u8bd7\u7b3a.html'; // 墨韵诗笺.html

console.log('[1/2] 校验数据 ...');
try {
  const out = execFileSync(process.execPath, [path.join(build, 'validate.js')], { encoding: 'utf8' });
  process.stdout.write(out);
} catch (e) {
  if (e.stdout) process.stdout.write(e.stdout);
  console.error('数据校验未通过，未生成页面。');
  process.exit(1);
}

console.log('[2/2] 合成单文件 ...');
let chunks = [];
for (let i = 1; i <= 5; i++) {
  chunks.push(fs.readFileSync(path.join(build, `data${i}.js`), 'utf8').trim());
}
const poems = chunks.join('\n');
const tpl = fs.readFileSync(path.join(build, 'app.html'), 'utf8');
if (tpl.indexOf('/*__POEMS__*/') < 0) {
  console.error('app.html 里找不到 POEMS 占位符，已中止。');
  process.exit(1);
}
const html = tpl.replace('/*__POEMS__*/', poems);
const outFile = path.join(root, OUT_NAME);
fs.writeFileSync(outFile, html, 'utf8');
console.log('完成：' + outFile + '（' + html.length + ' 字符）');
