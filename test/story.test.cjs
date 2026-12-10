const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const scenes=html.slice(html.indexOf('const S ='),html.indexOf('// ===== 环境音乐'));
const endingFn=html.match(/function selectEnding\(score\) \{[^}]+\}/)[0];
const {S,END,selectEnding}=vm.runInNewContext(scenes+'\n'+endingFn+';({S,END,selectEnding})',{}, {timeout:1000});
test('all story targets exist and every scene has choices',()=>{
 assert.equal(Object.keys(S).length,9);
 for(const scene of Object.values(S)){
  assert.ok(scene.text.length>0);assert.ok(scene.choices.length>0);
  for(const c of scene.choices){assert.ok(c.n==='ending'||Object.hasOwn(S,c.n));assert.ok(Number.isFinite(c.e));}
 }
});
test('all three endings are reachable through actual authored choices',()=>{
 const queue=[['prologue',5]],seen=new Set(),endings=new Set(),visited=new Set();
 while(queue.length){
  const [node,score]=queue.shift(),key=node+':'+score;if(seen.has(key))continue;seen.add(key);
  if(node==='ending'){endings.add(selectEnding(score));continue;}
  visited.add(node);
  for(const c of S[node].choices)queue.push([c.n,Math.max(0,Math.min(10,score+c.e))]);
 }
 assert.equal(visited.size,9);assert.deepEqual([...endings].sort(),['flow','glow','hope']);
});
test('ending thresholds are stable at 4 and 7',()=>{
 for(const [score,key] of [[0,'glow'],[3,'glow'],[4,'flow'],[6,'flow'],[7,'hope'],[10,'hope']])assert.equal(selectEnding(score),key);
});
test('every ending contains title and narrative and restarts exist',()=>{
 for(const e of Object.values(END)){assert.ok(e.title);assert.ok(e.text.length);}
 assert.ok(html.includes('onclick="restartGame()"'));assert.ok(html.includes('function restartGame()'));
});
