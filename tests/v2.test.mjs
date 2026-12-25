import test from 'node:test';
import assert from 'node:assert/strict';
import {tools} from '../src/catalog.mjs';
import {discover,choices,plans} from '../src/discovery.mjs';
import {color,count,convert} from '../src/math.mjs';
const search=(query,extra={})=>discover(tools,{query,platform:'All',category:'All',...extra});
test('typos, aliases, ranking and constraints',()=>{
 assert.equal(search('photoshp')[0].id,'gimp');
 assert.ok(search('edit movies').some(t=>t.id==='shotcut'));
 assert.equal(search('python',{platform:'Android'}).length,0);
 assert.ok(search('',{offline:true}).every(t=>t.offline));
 assert.equal(search('kate')[0].id,'kate');
});
test('all toolkit roles have compatible choices',()=>{
 for(const g in plans)for(const os of ['Linux','Windows','macOS']){
  const rows=choices(tools,g,os);assert.equal(rows.length,3);
  for(const [,items] of rows)assert.ok(items.length&&items.every(t=>t.platforms.includes(os)));
 }
});
test('valid dates, unique websites and names',()=>{
 for(const key of ['website','name'])assert.equal(new Set(tools.map(t=>t[key])).size,tools.length);
 for(const t of tools)assert.equal(new Date(t.checked).toISOString().slice(0,10),t.checked);
});
test('temperature, length and incompatible conversions',()=>{
 assert.equal(convert(32,'Temperature','F','C'),0);
 assert.equal(convert(2,'Length','km','m'),2000);
 assert.throws(()=>convert(1,'Time','kg','min'));
});
test('hex, HSL and whitespace',()=>{
 assert.match(color('#ff0000'),/hsl\(0, 100%, 50%\)/);
 assert.throws(()=>color('#zzzzzz'));
 assert.equal(count('  two   words '),2);assert.equal(count(''),0);
});
