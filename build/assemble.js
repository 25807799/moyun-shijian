// 组装单文件页面：拼 pooms + 内嵌字体 + 诗笺引擎
const fs = require('fs');
const path = require('path');

function spliceEngine(tpl, engine) {
  const anchor = tpl.indexOf('诗笺引擎 v2');
  if (anchor < 0) throw new Error('engine anchor missing');
  const start = tpl.lastIndexOf('/* =', anchor);
  const sig = tpl.indexOf('window.PosterV2 = ', anchor);
  if (start < 0 || sig < 0) throw new Error('engine markers missing');
  const end = tpl.indexOf('})();', sig);
  if (end < 0) throw new Error('engine end missing');
  return tpl.slice(0, start) + engine.trim() + tpl.slice(end + 5);
}

function assemble(build, outFile) {
  const tpl0 = fs.readFileSync(path.join(build, 'app.html'), 'utf8');
  const engine = fs.readFileSync(path.join(build, 'poster2.js'), 'utf8');
  let html = spliceEngine(tpl0, engine);

  const { loadAll } = require(path.resolve(build, 'load_data.js'));
  const { src, files } = loadAll(build);
  html = html.replace('/*__POEMS__*/', src);

  const fontCss = path.join(build, 'font-face.css');
  if (fs.existsSync(fontCss)) html = html.replace('/*__FONT__*/', fs.readFileSync(fontCss, 'utf8'));

  fs.writeFileSync(outFile, html, 'utf8');
  return { html, files };
}

module.exports = { assemble, spliceEngine };

if (require.main === module) {
  const build = process.argv[2] || path.join(__dirname);
  const out = process.argv[3];
  const r = assemble(build, out);
  console.log('assembled ' + r.html.length + ' chars, ' + r.files.length + ' chunks');
}