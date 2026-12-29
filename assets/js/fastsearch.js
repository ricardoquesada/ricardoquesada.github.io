import * as params from '@params';

const input = document.getElementById('searchInput');
const list = document.getElementById('searchResults');
const box = document.getElementById('searchbox');

const cfg = params.search ?? {};
const legacy = params.fuseOpts ?? {};
const keys = (cfg.fields ?? legacy.keys ?? ['title', 'tag', 'category', 'content']).map((k) => String(k).toLowerCase());
const caseSensitive = cfg.casesensitive ?? legacy.iscasesensitive ?? false;
const limit = cfg.limit ?? legacy.limit ?? 20;
const fuzzy = cfg.fuzzy ?? true;

const WEIGHTS = { title: 5, tag: 4, tags: 4, category: 3, categories: 3, summary: 2, content: 1 };
const TITLE_PHRASE_BONUS = 10;
const CONTENT_HEAD = 300;
const CONTENT_HEAD_BONUS = 1;
const weights = keys.map((k) => WEIGHTS[k] ?? 1);
const titleIdx = keys.indexOf('title');
const contentIdx = keys.indexOf('content');
const fuzzyIdx = ['title', 'tag', 'tags', 'category', 'categories']
    .map((name) => keys.indexOf(name))
    .filter((i) => i !== -1);

let docs = null;

// Flatten array fields (e.g. tags) with spaces so word-boundary matching stays clean.
const norm = (s) => {
    const raw = Array.isArray(s) ? s.join(' ') : String(s ?? '');
    const str = raw
        .normalize('NFD')
        .replace(/\p{M}/gu, '')
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/[\u201C\u201D]/g, '"');
    return caseSensitive ? str : str.toLowerCase();
};

const toWords = (s) => s.split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 3);

const exactHit = (fields, term) => {
    let hit = 0;
    for (let i = 0; i < fields.length; i++) {
        const at = fields[i].indexOf(term);
        if (at === -1) continue;
        hit += weights[i];
        if (i === contentIdx && at < CONTENT_HEAD) hit += CONTENT_HEAD_BONUS;
    }
    return hit;
};

const maxTypos = (len) => (len < 4 ? 0 : len < 8 ? 1 : 2);

const typos = (a, b, max) => {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev2 = [];
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
        const cur = [i];
        let rowMin = i;
        for (let j = 1; j <= b.length; j++) {
            let d = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, prev2[j - 2] + 1);
            cur[j] = d;
            rowMin = Math.min(rowMin, d);
        }
        if (rowMin > max) return max + 1;
        prev2 = prev;
        prev = cur;
    }
    return prev[b.length];
};

const fuzzyHit = (words, term) => {
    const max = maxTypos(term.length);
    if (!max) return 0;
    let hit = 0;
    for (const { list: wordList, weight } of words) {
        let best = max + 1;
        for (const w of wordList) {
            best = Math.min(best, typos(term, w, best - 1));
            if (best === 1) break;
        }
        if (best <= max) hit += weight * (max + 1 - best);
    }
    return hit;
};

const search = (query) => {
    const q = norm(query);
    const terms = q.split(/\s+/).filter(Boolean);
    let results = [];

    for (const { item, fields } of docs) {
        let score = 0;
        const matched = terms.every((term) => {
            const hit = exactHit(fields, term);
            score += hit;
            return hit > 0;
        });
        if (!matched) continue;

        if (titleIdx !== -1 && fields[titleIdx].includes(q)) score += TITLE_PHRASE_BONUS;
        results.push({ item, score });
    }

    if (!results.length && fuzzy && terms.some((t) => maxTypos(t.length) > 0)) {
        for (const { item, fields, words } of docs) {
            let score = 0;
            const matched = terms.every((term) => {
                const hit = exactHit(fields, term) || fuzzyHit(words, term);
                score += hit;
                return hit > 0;
            });
            if (matched) results.push({ item, score });
        }
    }

    results.sort((a, b) => b.score - a.score);
    return { total: results.length, items: limit ? results.slice(0, limit) : results };
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const chevron = document.createElementNS(SVG_NS, 'svg');
Object.entries({
    width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    class: 'feather feather-chevrons-right search-result-chevron', 'aria-hidden': 'true'
}).forEach(([k, v]) => chevron.setAttribute(k, v));
for (const points of ['13 17 18 12 13 7', '6 17 11 12 6 7']) {
    const line = document.createElementNS(SVG_NS, 'polyline');
    line.setAttribute('points', points);
    chevron.appendChild(line);
}

const getStatusEl = () => {
    let el = document.getElementById('searchStatus');
    if (!el && box && list) {
        el = document.createElement('p');
        el.id = 'searchStatus';
        el.className = 'search-status';
        el.setAttribute('aria-live', 'polite');
        box.insertBefore(el, list);
    }
    return el;
};

const render = (query, output) => {
    const statusEl = getStatusEl();
    if (!query) {
        if (statusEl) statusEl.textContent = '';
        list.replaceChildren();
        return;
    }

    const { total, items } = output;
    if (statusEl) {
        if (total === 0) {
            statusEl.textContent = `No posts found matching "${query}".`;
        } else if (total > items.length) {
            statusEl.textContent = `Showing top ${items.length} of ${total} results`;
        } else {
            statusEl.textContent = `${total} ${total === 1 ? 'result' : 'results'}`;
        }
    }

    const fragment = document.createDocumentFragment();
    for (const { item } of items) {
        const li = document.createElement('li');
        const body = document.createElement('div');
        body.className = 'search-result-body';

        const titleEl = document.createElement('div');
        titleEl.className = 'search-result-title';
        titleEl.textContent = item.title;
        body.appendChild(titleEl);

        if (item.date || item.category) {
            const metaEl = document.createElement('div');
            metaEl.className = 'search-result-meta';
            if (item.date) {
                const dateEl = document.createElement('span');
                dateEl.textContent = item.date;
                metaEl.appendChild(dateEl);
            }
            if (item.category) {
                const catEl = document.createElement('span');
                catEl.className = 'search-result-cat';
                catEl.textContent = Array.isArray(item.category) ? item.category.join(', ') : item.category;
                metaEl.appendChild(catEl);
            }
            body.appendChild(metaEl);
        }

        if (item.summary) {
            const summaryEl = document.createElement('div');
            summaryEl.className = 'search-result-summary';
            summaryEl.textContent = item.summary;
            body.appendChild(summaryEl);
        }

        const link = document.createElement('a');
        link.className = 'entry-link';
        link.href = item.permalink;
        link.setAttribute('aria-label', item.title);

        li.append(body, chevron.cloneNode(true), link);
        fragment.appendChild(li);
    }

    list.replaceChildren(fragment);
};

const update = () => {
    if (!docs) return;
    const query = input.value.trim();
    render(query, query ? search(query) : { total: 0, items: [] });
};

const reset = () => {
    input.value = '';
    const statusEl = getStatusEl();
    if (statusEl) statusEl.textContent = '';
    list.replaceChildren();
    input.focus();
};

const debounce = (fn, delay) => {
    let timer;
    return () => {
        clearTimeout(timer);
        timer = setTimeout(fn, delay);
    };
};

const loadIndex = async () => {
    try {
        const response = await fetch('../index.json');
        if (!response.ok) throw new Error(`Search index load failed: ${response.status}`);

        const data = await response.json();
        if (!Array.isArray(data)) return;

        docs = data.map((item) => {
            const fields = keys.map((k) => norm(item[k]));
            const words = fuzzy ? fuzzyIdx.map((i) => ({ list: [...new Set(toWords(fields[i]))], weight: weights[i] })) : [];
            return { item, fields, words };
        });
        update();
    } catch (error) {
        console.error(error);
    }
};

const onKeydown = (event) => {
    if (event.key === 'Escape') {
        reset();
        return;
    }

    const active = document.activeElement;
    if (!list.firstElementChild || !box?.contains(active)) return;

    const links = [...list.querySelectorAll('.entry-link')];
    const pos = active === input ? -1 : links.indexOf(active);

    if (event.key === 'ArrowDown') {
        event.preventDefault();
        links[Math.min(pos + 1, links.length - 1)]?.focus();
    } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        (pos > 0 ? links[pos - 1] : input).focus();
    } else if (event.key === 'ArrowRight' && pos >= 0) {
        active.click();
    }
};

if (input && list) {
    input.disabled = false;
    input.focus();
    input.addEventListener('input', debounce(update, 50));
    input.addEventListener('search', () => {
        if (!input.value) reset();
    });
    document.addEventListener('keydown', onKeydown);
    loadIndex();
}
