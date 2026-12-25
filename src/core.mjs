import { categories, platforms } from './catalog.mjs?release=3.0.1';

export function searchTools(tools, { query = '', category = 'All', platform = 'All', savedOnly = false, saved = [], sort = 'recommended' } = {}) {
  const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = tools.filter(tool => {
    const haystack = [tool.name, tool.description, tool.category, ...tool.tasks, ...tool.alternatives, ...tool.platforms].join(' ').toLowerCase();
    return tokens.every(token => haystack.includes(token))
      && (category === 'All' || tool.category === category)
      && (platform === 'All' || tool.platforms.includes(platform))
      && (!savedOnly || saved.includes(tool.id));
  });
  return sort === 'az' ? matches.sort((a, b) => a.name.localeCompare(b.name, 'en')) : matches;
}

export function readSaved(storage, tools) {
  try {
    const raw = JSON.parse(storage.getItem('openaccess.saved.v1') || '[]');
    return Array.isArray(raw) ? [...new Set(raw.filter(id => tools.some(tool => tool.id === id)))] : [];
  } catch { return []; }
}

export function toggleSaved(saved, id) {
  return saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
}

export function normalizeHttpsUrl(value) {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' || !url.hostname.includes('.') || url.username || url.password) return null;
    return url.href;
  } catch { return null; }
}

export function validateSuggestion(input) {
  const name = input.name?.trim() || '';
  const website = normalizeHttpsUrl(input.website || '');
  const source = normalizeHttpsUrl(input.source || '');
  const description = input.description?.trim() || '';
  const caveat = input.caveat?.trim() || '';
  if (name.length < 2 || name.length > 80) return { error: 'Enter a tool name between 2 and 80 characters.' };
  if (!website || !source) return { error: 'Enter valid HTTPS links for the official website and evidence.' };
  if (!categories.includes(input.category)) return { error: 'Select a category from the list.' };
  if (!Array.isArray(input.platforms) || !input.platforms.length || !input.platforms.every(p => platforms.includes(p))) return { error: 'Select at least one supported platform.' };
  if (description.length < 15 || description.length > 400) return { error: 'Write a description between 15 and 400 characters.' };
  if (caveat.length < 5 || caveat.length > 300) return { error: 'Add a limitation or caveat between 5 and 300 characters.' };
  return { value: { name, website, source, category: input.category, platforms: [...new Set(input.platforms)], description, caveat, checked: null } };
}
