import { entries } from './catalog.js';
import { completedWeeks } from './weeks.js';
import { article, featured, skill, tagOrder, tagsFor } from './tags.js';

const weeks = completedWeeks(entries.map(entry => ({...entry, tags: tagsFor(entry)})));
const published = weeks.flatMap(week => week.entries);

const byId = id => document.getElementById(id);
const tags = byId('tags');
const results = byId('results');
const selected = new Set();
const tagButtons = new Map();

function node(type, text, className) {
  const element = document.createElement(type);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function makeTag(tag) {
  const button = node('button', tag, 'chip');
  button.type = 'button';
  button.dataset.tag = tag;
  if (tag === featured) button.classList.add('chip-featured');
  if (tag === article) button.classList.add('chip-article');
  if (tag === skill) button.classList.add('chip-skill');
  button.setAttribute('aria-pressed', selected.has(tag));
  return button;
}

function makeCard(entry) {
  const card = node('article', undefined, 'card');
  const meta = node('div', undefined, 'meta');
  meta.append(node('span', entry.source), node('time', entry.date + (entry.roundup ? ' · 周刊收录' : '')));
  meta.querySelector('time').dateTime = entry.date;
  if (entry.stars) meta.append(node('span', '★ ' + entry.stars + ' 仓库星标', 'star'));
  const link = node('a', entry.title);
  link.href = entry.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  const title = node('h4');
  title.append(link);
  const chips = node('div', undefined, 'chips');
  chips.append(...entry.tags.map(makeTag));
  card.append(meta, title, node('p', entry.description));
  if (entry.roundup) {
    const attribution = node('a', 'FuTalk 周刊出处', 'attribution');
    attribution.href = entry.roundup;
    attribution.target = '_blank';
    attribution.rel = 'noopener noreferrer';
    card.append(attribution);
  }
  card.append(chips);
  return card;
}

for (const tag of tagOrder) {
  const button = makeTag(tag);
  tagButtons.set(tag, button);
  tags.append(button);
}

function render() {
  const matching = new Set(published.filter(entry => [...selected].every(tag => entry.tags.includes(tag))));

  byId('count').textContent = matching.size + ' 条';
  for (const [tag, button] of tagButtons) button.setAttribute('aria-pressed', selected.has(tag));
  results.replaceChildren();
  if (!matching.size) {
    results.append(node('p', '没有符合所选标签的资料。试试减少标签。', 'empty'));
  }

  const restoreTag = results.dataset.focusTag;
  for (const group of weeks) {
    const inWeek = group.entries.filter(entry => matching.has(entry));
    if (!inWeek.length) continue;
    const section = node('section');
    const heading = node('div', undefined, 'week-head');
    heading.append(node('h3', group.label), node('span', inWeek.length + ' 条'));
    const cards = node('div', undefined, 'cards');
    cards.append(...inWeek.map(makeCard));
    section.append(heading, cards);
    results.append(section);
  }
  if (restoreTag) {
    (results.querySelector('[data-tag="' + CSS.escape(restoreTag) + '"]') ?? tagButtons.get(restoreTag)).focus();
    delete results.dataset.focusTag;
  }
}

for (const container of [tags, results]) container.addEventListener('click', event => {
  const button = event.target.closest('[data-tag]');
  if (!button) return;
  const tag = button.dataset.tag;
  if (selected.has(tag)) selected.delete(tag);
  else selected.add(tag);
  if (container === results) results.dataset.focusTag = tag;
  render();
});
byId('reset').addEventListener('click', () => {
  selected.clear();
  render();
});
render();
