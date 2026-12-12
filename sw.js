const CACHE_NAME = 'khattat-static-v1';
const STATIC_ASSETS = [
  '/pages/index.html',
  '/pages/dashboard.html',
  '/js/prefs.js',
  '/js/shop-cosmetics.js',
  '/logo/app-icon-sm.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // استثناء طلبات Supabase و Formspree من الكاش عشان تسجيل الدخول والبيانات الفورية
  if (
    event.request.method !== 'GET' ||
    url.hostname.includes('supabase.co') ||
    url.hostname.includes('formspree.io')
  ) {
    return;
  }

  // يجيب الأحدث من السيرفر الأول، ولو مفيش نت يرجع للنسخة المحفوظة
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && url.origin === self.location.origin) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })



    if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .catch((err) => console.error('SW registration failed:', err));
  });
}
      .catch(() => caches.match(event.request))
  );
});
