import test from 'node:test';
import assert from 'node:assert/strict';
import {tools} from '../src/catalog.mjs';
import {discover} from '../src/discovery.mjs';
import {normalizeHttpsUrl} from '../src/core.mjs';
const search=filters=>discover(tools,{query:'',category:'All',platform:'All',...filters});
test('catalogue evidence and download links',()=>{
  assert.ok(tools.length>=300);
  for(const t of tools){
    assert.ok(t.license && t.licenseSource && t.download,t.id);
    for(const k of ['licenseSource','download','windowsSource','macSource','requirements','officialDownload']){
      if(t[k])assert.ok(normalizeHttpsUrl(t[k]),t.id);
    }
    if(t.minRAM)assert.ok(t.requirements&&t.hardwareNote);
  }
});
test('hardware filters never infer unknown support',()=>{
  const results=search({ram:'4',cpu:'x86_64'});
  assert.ok(results.length);
  assert.ok(results.every(t=>t.minRAM&&t.minRAM<=4&&t.linuxCPU.includes('x86_64')));
  assert.ok(search({cpu:'ARM64'}).every(t=>t.linuxCPU.includes('ARM64')));
});
test('experience and platform filters combine',()=>{
  assert.ok(search({level:'advanced',platform:'Linux'}).some(t=>t.id==='blender'));
  assert.ok(search({level:'starter',platform:'Windows'}).every(t=>t.beginner&&t.platforms.includes('Windows')));
});
