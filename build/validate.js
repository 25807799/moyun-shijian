/* Validate build/data*.js before assembly.
   Usage: node validate.js   (exit code 1 when errors found) */
const fs = require('fs');
const path = require('path');

const DY = ['先秦', '汉', '魏', '晋', '南北朝', '唐', '五代', '宋', '元', '明', '清', '近现代'];
const GEN = ['诗', '词', '曲', '赋', '文'];

const { loadAll } = require('./load_data.js');
const { files, src } = loadAll(__dirname);
if (!files.length) { console.error('no data*.js found'); process.exit(1); }

let POEMS;
try {
  POEMS = eval('[' + src + ']');
} catch (e) {
  console.error('SYNTAX ERROR in data files: ' + e.message);
  process.exit(1);
}

const errs = [];
const warns = [];
const seen = new Set();

POEMS.forEach((p, i) => {
  const at = '#' + (i + 1) + (p && p.title ? '《' + p.title + '》' : '');
  if (!p || typeof p !== 'object') { errs.push(at + ' is not an object'); return; }
  ['id', 'title', 'author', 'dynasty', 'genre', 'form'].forEach(k => {
    if (!p[k] || typeof p[k] !== 'string') errs.push(at + ' missing field: ' + k);
  });
  if (p.id && seen.has(p.id)) errs.push(at + ' duplicate id: ' + p.id);
  if (p.id) seen.add(p.id);
  if (!Array.isArray(p.lines) || p.lines.length === 0) errs.push(at + ' lines[] is empty');
  if (p.dynasty && DY.indexOf(p.dynasty) < 0) errs.push(at + ' unknown dynasty: ' + p.dynasty);
  if (p.genre && GEN.indexOf(p.genre) < 0) errs.push(at + ' unknown genre: ' + p.genre);
  if (!p.prose && p.split != null && (p.split <= 0 || p.split >= (p.lines || []).length)) errs.push(at + ' split out of range');
  if (!Array.isArray(p.tags) || p.tags.length === 0) errs.push(at + ' tags[] is empty');
  if (!p.trans) errs.push(at + ' missing trans');
  if (!p.appreciation) errs.push(at + ' missing appreciation');
  if (p.pre != null && typeof p.pre !== 'string') errs.push(at + ' pre must be a string');
  if (p.prose && p.genre !== '赋' && p.genre !== '文') errs.push(at + ' prose entry must be genre 赋/文');
  if (!p.prose && (p.genre === '赋' || p.genre === '文')) errs.push(at + ' genre 赋/文 needs prose:true');
  if (!Array.isArray(p.notes) || p.notes.length === 0) {
    errs.push(at + ' notes[] is empty');
  } else {
    const hay = p.title + (p.lines || []).join('');
    p.notes.forEach(n => {
      if (!Array.isArray(n) || n.length !== 2 || !n[0] || !n[1]) {
        errs.push(at + ' bad note entry ' + JSON.stringify(n));
      } else if (!p.prose && hay.indexOf(n[0]) < 0) {
        warns.push(at + ' note "' + n[0] + '" is not in title/lines (ok if it comes from 序)');
      }
    });
  }
  (p.lines || []).forEach(l => {
    if (typeof l !== 'string') errs.push(at + ' non-string line');
    else if (!p.prose && l.length > 16) warns.push(at + ' long line (' + l.length + ' chars)');
  });
});

const by = arr => arr.reduce((o, p) => { o[p] = (o[p] || 0) + 1; return o; }, {});
console.log('POEMS ' + POEMS.length + '  (files: ' + files.join(', ') + ')');
console.log('  dynasty ' + JSON.stringify(by(POEMS.map(p => p.dynasty))));
console.log('  genre   ' + JSON.stringify(by(POEMS.map(p => p.genre))));
warns.slice(0, 40).forEach(w => console.log('  warn  ' + w));
if (warns.length > 40) console.log('  ... ' + (warns.length - 40) + ' more warnings');
errs.slice(0, 60).forEach(e => console.log('  ERROR ' + e));
if (errs.length > 60) console.log('  ... ' + (errs.length - 60) + ' more errors');
if (errs.length) {
  console.log('VALIDATION FAILED: ' + errs.length + ' error(s)');
  process.exit(1);
}
console.log('VALIDATION OK' + (warns.length ? ' (' + warns.length + ' warning(s))' : ''));
