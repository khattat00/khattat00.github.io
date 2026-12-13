const CACHE_NAME = 'khattat-static-v2';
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
      .catch(() => caches.match(event.request))
  );
});

/* ==================== BACKGROUND WEB PUSH ==================== */
self.addEventListener('push', (event) => {
  let payload = {
    title: 'KHATAT',
    body: 'لديك تنبيه جديد من خطط',
    url: '/pages/dashboard.html',
    tag: 'khattat-push'
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      payload = Object.assign(payload, parsed || {});
    } catch (e) {
      payload.body = event.data.text() || payload.body;
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: '/logo/app-icon-sm.png',
      badge: '/logo/app-icon-sm.png',
      tag: payload.tag || 'khattat-push',
      renotify: true,
      vibrate: [200, 100, 200],
      data: { url: payload.url || '/pages/dashboard.html' }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || '/pages/dashboard.html';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientsList) => {
      for (const client of clientsList) {
        if (client.url.includes('/pages/dashboard.html') && 'focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});
