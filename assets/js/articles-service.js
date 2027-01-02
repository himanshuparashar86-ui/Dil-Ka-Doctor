/**
 * Dil Ka Doctor® — Latest Articles Service
 * Pulls live published posts from https://drhimanshucardiocare.in/wp-json/wp/v2/posts
 * Caches metadata locally for offline use. Never fabricates articles.
 */
(function (global) {
  'use strict';

  const CACHE_KEY = 'dk_articles_cache_v1';
  const apiUrl = (global.DKD_CONFIG && global.DKD_CONFIG.articlesApiUrl) ||
    'https://drhimanshucardiocare.in/wp-json/wp/v2/posts?per_page=10&_embed=1';

  function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = String(html || '');
    return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
  }

  function readCache() {
    try {
      const c = JSON.parse(global.localStorage.getItem(CACHE_KEY) || 'null');
      return c && Array.isArray(c.items) ? c : null;
    } catch (e) {
      return null;
    }
  }

  function writeCache(items) {
    try {
      global.localStorage.setItem(CACHE_KEY, JSON.stringify({
        fetchedAt: new Date().toISOString(),
        items: items
      }));
    } catch (e) {}
  }

  async function fetchArticles(forceRefresh) {
    const cached = readCache();
    if (!forceRefresh && cached && cached.items.length) {
      const ageMs = Date.now() - new Date(cached.fetchedAt).getTime();
      if (ageMs < 15 * 60 * 1000) {
        return { items: cached.items, source: 'cache', fetchedAt: cached.fetchedAt };
      }
    }

    if (!navigator.onLine) {
      return {
        items: cached ? cached.items : [],
        source: cached ? 'offline-cache' : 'offline-empty',
        fetchedAt: cached ? cached.fetchedAt : null
      };
    }

    try {
      const res = await fetch(apiUrl, { mode: 'cors' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const raw = await res.json();
      const items = (Array.isArray(raw) ? raw : []).map((p) => {
        let img = '';
        try {
          img = p._embedded['wp:featuredmedia'][0].source_url || '';
        } catch (e) {}
        return {
          id: p.id,
          date: (p.date || '').slice(0, 10),
          title: stripHtml(p.title && p.title.rendered),
          excerpt: stripHtml(p.excerpt && p.excerpt.rendered).slice(0, 180),
          link: p.link || 'https://drhimanshucardiocare.in/',
          image: img
        };
      });
      writeCache(items);
      return { items: items, source: 'live', fetchedAt: new Date().toISOString() };
    } catch (e) {
      return {
        items: cached ? cached.items : [],
        source: cached ? 'error-cache' : 'error-empty',
        fetchedAt: cached ? cached.fetchedAt : null
      };
    }
  }

  global.DKD_ARTICLES = {
    fetchArticles: fetchArticles,
    readCache: readCache
  };
})(window);
