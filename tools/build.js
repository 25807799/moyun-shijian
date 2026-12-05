// 重新生成单文件页面：先校验数据，再把 build/data*.js 拼进 build/app.html 的占位符
// 用法：node tools/build.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const build = path.join(root, 'build');
const OUT_NAME = '\u58a8\u97f5\u8bd7\u7b3a.html'; // 墨韵诗笺.html
const outFile = path.join(root, OUT_NAME);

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
{
  const { loadAll } = require(path.join(build, 'load_data.js'));
  chunks = [loadAll(build).src];
}
const poems = chunks.join('\n');
const { assemble } = require(path.join(build, 'assemble.js'));
const { html } = assemble(build, outFile, { fontMode: 'external' });

console.log('完成：' + outFile + '（' + html.length + ' 字符）');
