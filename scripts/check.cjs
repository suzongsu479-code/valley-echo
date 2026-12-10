const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const s=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
assert.ok(!/sk-[A-Za-z0-9_-]{24,}|gh[pousr]_[A-Za-z0-9]{24,}/.test(s));
assert.ok(!/\bfetch\s*\(|XMLHttpRequest|api\.openai\.com/.test(s));
assert.ok(s.indexOf('@import')<s.indexOf('* {'));
const ids=[...s.slice(0,s.indexOf('<script>')).matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(ids.length,new Set(ids).size);
console.log('Static checks passed; no model API or credentials in game HTML.');
