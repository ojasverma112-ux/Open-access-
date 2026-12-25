import { tools, categories, platforms } from './catalog.mjs';
import { discover as searchTools } from './discovery.mjs';
import { setup } from './extras.mjs';
import { readSaved, toggleSaved, validateSuggestion } from './core.mjs';

const $ = id => document.getElementById(id);
const make = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};
const external = (url, label, cls = '') => {
  const a = make('a', cls, label);
  a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
  return a;
};
let storage;
try { storage = window.localStorage; } catch { storage = null; }
const state = { query: '', category: 'All', platform: 'All', savedOnly: false, saved: readSaved(storage, tools), sort: 'recommended' };
$('hero-count').textContent = String(tools.length);

const extra=setup(tools);
const params=new URLSearchParams(location.search);
for(const [key,allowed] of Object.entries({platform:platforms,category:categories,sort:['az']})){
 if(allowed.includes(params.get(key)))state[key]=params.get(key);
}
state.query=params.get('q')||'';
for(const key of ['offline','beginner']){
 state[key]=params.has(key);
 $(key).onchange=()=>{state[key]=$(key).checked;render()};
}
for(const label of new Set(tools.flatMap(t=>[t.name,...t.alternatives,...t.tasks])))$('suggestions').append(new Option(label,label));
for (const category of ['All', ...categories]) {
  const button = make('button', 'category', category === 'All' ? 'All tools' : category);
  button.type = 'button'; button.dataset.category = category;
  button.addEventListener('click', () => { state.category = category; render(); });
  $('categories').append(button);
}
function options(select, choices) {
  for (const choice of choices) {
    const option = make('option', '', choice); option.value = choice; select.append(option);
  }
}
options($('platform'), platforms); options($('tool-category'), categories);
for (const platform of platforms) {
  const label = make('label'); const input = make('input');
  input.type = 'checkbox'; input.name = 'platforms'; input.value = platform;
  label.append(input, document.createTextNode(platform)); $('tool-platforms').append(label);
}
$('search').addEventListener('input', event => { state.query = event.target.value; render(); });
$('platform').addEventListener('change', event => { state.platform = event.target.value; render(); });
$('sort').addEventListener('change', event => { state.sort = event.target.value; render(); });
$('nav-saved').addEventListener('click', () => {
  state.savedOnly = !state.savedOnly;
  // Show the entire saved collection when entering Saved, not a stale search.
  if (state.savedOnly) reset(false);
  render(); $('directory').scrollIntoView();
});
function reset(renderNow = true) {
  state.offline=state.beginner=false; state.query = ''; state.category = 'All'; state.platform = 'All'; state.sort = 'recommended';
  if (renderNow) { state.savedOnly = false; render(); }
}
$('reset').addEventListener('click', () => reset());
function makeCard(tool) {
  const card = make('article', 'tool');
  card.dataset.tool = tool.id;
  const top = make('div', 'tool-top');
  const save = make('button', 'save', state.saved.includes(tool.id) ? 'Saved ✓' : 'Save');
  save.type = 'button'; save.setAttribute('aria-pressed', String(state.saved.includes(tool.id)));
  save.setAttribute('aria-label', (state.saved.includes(tool.id) ? 'Remove saved ' : 'Save ') + tool.name);
  save.addEventListener('click', () => {
    state.saved = toggleSaved(state.saved, tool.id);
    try { storage.setItem('openaccess.saved.v1', JSON.stringify(state.saved)); } catch {$('warning').textContent='Saved only in this tab. Browser storage unavailable.'}
    render();
    const replacement = Array.from($('cards').querySelectorAll('[data-tool]')).find(el => el.dataset.tool === tool.id)?.querySelector('.save');
    if (replacement) replacement.focus({ preventScroll: true }); else $('nav-saved').focus({ preventScroll: true });
  });
  top.append(make('span', 'category-label', tool.category), save);
  const tasks = make('div', 'task-list');
  for (const task of tool.tasks) tasks.append(make('span', 'task', task));
  const details = make('details', 'details');
  const checked = make('p', '', 'Source reviewed: ' + tool.checked + '. ');
  checked.append(external(tool.source, 'Official evidence ↗'));
  details.append(make('summary', '', 'Platforms, limitations & source'), make('p', '', tool.platforms.join(' · ')), make('p', '', tool.caveat), checked);
  const bottom = make('div', 'tool-bottom');
  bottom.append(make('span', 'cost', 'Open source · Free edition'), external(tool.website, 'Official site ↗'));
  const label=make('label','compare-label','Compare '),check=make('input');
  check.type='checkbox';check.dataset.compare=tool.id;check.onchange=()=>extra.toggle(tool.id);label.append(check);top.append(label);
  const title=make('h3'),link=make('a','',tool.name);
  link.href='?tool='+tool.id;
  link.onclick=e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();const u=new URL(location.href);u.searchParams.set('tool',tool.id);history.replaceState(null,'',u);extra.profile(tool)};
  title.append(link);
  card.append(top,title,make('span','platforms',tool.platforms.join(' · ')), make('p', 'description', tool.description), tasks,
    make('p', 'alternatives', tool.alternatives.length?'Similar tasks: ' + tool.alternatives.join(', '):tool.caveat), details, bottom);
  return card;
}
function render() {
  const u=new URL(location.href);
  for(const [k,v] of Object.entries({q:state.query,platform:state.platform,category:state.category,sort:state.sort,offline:state.offline,beginner:state.beginner})){
    if(v&&v!=='All'&&v!=='recommended')u.searchParams.set(k,v);else u.searchParams.delete(k);
  }
  history.replaceState(null,'',u);
  for(const key of ['offline','beginner'])$(key).checked=state[key];
  $('search').value = state.query; $('platform').value = state.platform; $('sort').value = state.sort;
  for (const button of $('categories').querySelectorAll('button')) button.setAttribute('aria-pressed', String(button.dataset.category === state.category));
  $('nav-saved').setAttribute('aria-pressed', String(state.savedOnly)); $('saved-count').textContent = String(state.saved.length);
  const filtered = searchTools(tools, state);
  $('results').textContent = (state.savedOnly ? 'Saved tools: ' : '') + filtered.length + (filtered.length === 1 ? ' tool' : ' tools') + ' found';
  $('cards').replaceChildren();
  if (filtered.length) for (const tool of filtered) $('cards').append(makeCard(tool));
  else {
    const empty = make('div', 'empty');
    empty.append(make('h3', '', state.savedOnly && !state.saved.length ? 'No saved tools yet' : 'No matching tools'),
      make('p', '', 'Browse the full directory, or try a different search.'));
    const clear = make('button', 'button secondary', 'Show all tools'); clear.type = 'button'; clear.addEventListener('click', () => { reset(); $('search').focus(); });
    empty.append(clear); $('cards').append(empty);
  }
  extra.sync();
}
$('suggest-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const result = validateSuggestion({ ...Object.fromEntries(data), platforms: data.getAll('platforms') });
  const status = $('form-status');
  if (result.error) { status.textContent = result.error; status.className = 'form-status error'; return; }
  if(tools.some(t=>t.name.toLowerCase()===result.value.name.toLowerCase()||t.website===result.value.website)){
    status.textContent='Already listed. Submit a correction through GitHub.';return;
  }
  const blob = new Blob([JSON.stringify(result.value, null, 2) + '\n'], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = make('a'); a.href = url; a.download = 'openaccess-proposal.json'; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.className = 'form-status'; status.textContent = 'Proposal generated. Nothing was sent or uploaded.';
});
render();
