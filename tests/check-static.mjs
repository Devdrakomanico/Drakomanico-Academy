import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=fs.readFileSync('index.html','utf8');
const files=[...html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)].map(m=>m[1]);
for(const f of files)assert(fs.existsSync(f),'Missing asset '+f);
for(const f of fs.readdirSync('assets').filter(f=>f.endsWith('.js')))new vm.Script(fs.readFileSync(path.join('assets',f),'utf8'),{filename:f});
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
const ctx={window:{}};vm.runInNewContext(fs.readFileSync('assets/academy-exams-bank.js','utf8'),ctx);
const {bank,lessons,quickSheet}=ctx.window.academyExamData;
assert.equal(bank.length,180);assert.equal(new Set(bank.map(q=>q.id)).size,180);
assert.equal(lessons.length,6);assert.equal(quickSheet.length,6);
for(const q of bank){assert(q.options.length>=2&&new Set(q.options).size===q.options.length);assert(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.options.length);assert(q.e&&q.p);if(q.why)assert(q.why.length===q.options.length&&q.why[q.correct]===q.e)}
for(let l=1;l<=6;l++)for(let t=1;t<=5;t++)assert(bank.some(q=>q.l===l&&q.t===t));
assert(html.includes('drakomanico-academy-v1')&&html.includes('n.exams21='));
console.log('Static checks OK: '+files.length+' assets, 180 questions, 30 topics.');
