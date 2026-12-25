import test from 'node:test';
import assert from 'node:assert/strict';
import { tools, categories, platforms } from '../src/catalog.mjs';
import { searchTools, readSaved, toggleSaved, normalizeHttpsUrl, validateSuggestion } from '../src/core.mjs';

test('catalogue has unique IDs and complete, valid records', () => {
  assert.equal(new Set(tools.map(t => t.id)).size, tools.length);
  for (const t of tools) {
    assert.match(t.id, /^[a-z0-9-]+$/);
    for (const k of ['name','description','caveat','checked']) assert.ok(t[k]);
    assert.ok(categories.includes(t.category));
    assert.ok(t.platforms.length && t.platforms.every(x => platforms.includes(x)));
    assert.ok(t.tasks.length && Array.isArray(t.alternatives));
    assert.ok(normalizeHttpsUrl(t.website) && normalizeHttpsUrl(t.source));
    assert.match(t.checked, /^\d{4}-\d{2}-\d{2}$/);
  }
});
test('search matches names and familiar alternatives case-insensitively', () => {
  assert.equal(searchTools(tools, { query:'  WORD ' })[0].id, 'libreoffice');
  assert.ok(searchTools(tools, { query:'video editing' }).some(t => t.id === 'shotcut'));
});
test('category and platform combine with search, and empty results work', () => {
  assert.deepEqual(searchTools(tools, {category:'Productivity',platform:'Android'}).map(t=>t.id), ['joplin']);
  assert.deepEqual(searchTools(tools, {category:'Study',query:'Photoshop'}), []);
});
test('saved-only filter, removal, and corrupted storage', () => {
  assert.deepEqual(searchTools(tools, {savedOnly:true,saved:['krita']}).map(t=>t.id), ['krita']);
  assert.deepEqual(toggleSaved(['krita'],'krita'), []);
  assert.deepEqual(toggleSaved([],'krita'), ['krita']);
  assert.deepEqual(readSaved({getItem:()=>'{invalid'}, tools), []);
  assert.deepEqual(readSaved({getItem:()=>JSON.stringify(['gimp','gimp','missing'])}, tools), ['gimp']);
  assert.deepEqual(readSaved(null, tools), []);
});
test('A–Z sorting does not mutate catalogue', () => {
  const before = tools.map(t=>t.id);
  const sorted = searchTools(tools,{sort:'az'}).map(t=>t.name);
  assert.deepEqual(sorted,[...sorted].sort((a,b)=>a.localeCompare(b,'en')));
  assert.deepEqual(tools.map(t=>t.id),before);
});
test('only HTTPS URLs without embedded credentials are accepted', () => {
  for(const url of ['javascript:alert(1)','data:text/html,test','http://example.org','https://user:pass@example.org','https://localhost','not-url']) assert.equal(normalizeHttpsUrl(url),null);
  assert.equal(normalizeHttpsUrl('https://example.org'),'https://example.org/');
});
test('proposal validates links, platforms, text and evidence', () => {
  const valid = {name:'Test editor',website:'https://example.org',source:'https://example.org/license',category:'Coding',platforms:['Linux','Linux'],description:'An editor for writing and learning code.',caveat:'Desktop only.'};
  const result = validateSuggestion(valid);
  assert.equal(result.value.name,'Test editor');
  assert.deepEqual(result.value.platforms,['Linux']);
  assert.equal(result.value.checked,null);
  for(const change of [{name:''},{source:'javascript:alert(1)'},{platforms:[]},{category:'invalid'},{description:'short'},{caveat:''}]) assert.ok(validateSuggestion({...valid,...change}).error);
});
