// 读取一个数据分片，去掉可能存在的数组外壳与尾部逗号
const fs = require('fs');

function loadChunk(file) {
  let s = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').trim();
  if (s.charAt(0) === '[') s = s.slice(1);
  if (s.charAt(s.length - 1) === ']') s = s.slice(0, -1);
  return s.replace(/[,\s]+$/, '');
}

function loadAll(dir) {
  const files = fs.readdirSync(dir)
    .filter(f => /^data\d+\.js$/.test(f))
    .sort((a, b) => parseInt(a.slice(4), 10) - parseInt(b.slice(4), 10));
  const src = files.map(f => loadChunk(dir + '\\' + f)).join(',\n');
  return { files, src };
}

module.exports = { loadChunk, loadAll };
