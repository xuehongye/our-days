const CACHE_PREFIX = 'our-days-';
// 每次 sw.js 被浏览器重新安装时，自动生成唯一的缓存名
const CACHE_NAME = `${CACHE_PREFIX}${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const CORE_ASSETS = [
  './',
  './index.html',
  './index.css',
  './index.js',
  './manifest.json',
  './icon.svg',
  './世界正中.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.all(
        CORE_ASSETS.map(url => cache.add(url).catch(() => {}))
      );
      self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
          .map(k => caches.delete(k))
      );
      self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Supabase API 不缓存
  if (url.hostname.includes('supabase.co')) {
    event.respondWith(fetch(req));
    return;
  }

  // 只处理同源资源
  if (url.origin !== self.location.origin) return;

  // HTML：网络优先，失败回退缓存
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html')) {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(req);
          const cache = await caches.open(CACHE_NAME);
          cache.put(req, fresh.clone()).catch(() => {});
          return fresh;
        } catch (e) {
          const cached = await caches.match(req);
          if (cached) return cached;
          const fallback = await caches.match('./index.html');
          return fallback || new Response('离线中，暂时无法加载页面', {
            status: 503,
            headers: { 'Content-Type': 'text/plain;charset=utf-8' }
          });
        }
      })()
    );
    return;
  }

  // 其他静态资源：缓存优先，后台更新
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req);
      const fetchPromise = fetch(req).then(res => {
        if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
        return res;
      }).catch(() => null);

      return cached || (await fetchPromise) || new Response('', { status: 504 });
    })()
  );
});