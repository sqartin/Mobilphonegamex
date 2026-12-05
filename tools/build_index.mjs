// www/js/cases/cNN_tr.js + cNN_en.js dosyalarından bölüm listesini (index.js) üretir.
// Kullanım: node tools/build_index.mjs
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
const dir = path.resolve('www/js/cases');
const ids = [...new Set(fs.readdirSync(dir).map((f) => f.match(/^c(\d\d)_(tr|en)\.js$/)?.[1]).filter(Boolean))].sort();
const list = [];
for (const n of ids) {
  if (!fs.existsSync(path.join(dir, `c${n}_en.js`)) || !fs.existsSync(path.join(dir, `c${n}_tr.js`))) { console.warn(`c${n}: eksik dil, atlandı`); continue; }
  const tr = await import(pathToFileURL(path.join(dir, `c${n}_tr.js`)));
  const en = await import(pathToFileURL(path.join(dir, `c${n}_en.js`)));
  list.push({ id: +n, season: tr.META.season || 1, tr: { title: tr.META.title, place: tr.META.place }, en: { title: en.META.title, place: en.META.place } });
}
fs.writeFileSync(path.join(dir, 'index.js'), '// tools/build_index.mjs tarafından üretildi. Elle düzenleme.\nexport const CASES = ' + JSON.stringify(list, null, 1) + ';\n');
console.log(list.length, 'bölüm');
