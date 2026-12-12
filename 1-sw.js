/* كاشير الكافيه - service worker: التطبيق يشتغل بدون إنترنت + التحديثات بتوصل لوحدها */
var CACHE = 'disha-pos-v18';
var ASSETS = ['./3-styles.css', './app-v11.js', './manifest.webmanifest', './6-icon-192.png', './7-icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      var reqs = ASSETS.map(function (u) { return new Request(u, { cache: 'reload' }); });
      return c.addAll(reqs).then(function () {
        return fetch(new Request('./index.html', { cache: 'reload' })).then(function (res) {
          if (res && res.ok) return c.put('./index.html', res);
        }).catch(function () {});
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var isDoc = e.request.mode === 'navigate' || e.request.destination === 'document';

  /* صفحات HTML: من الشبكة الأول عشان أي تحديث يوصل فوراً، والكاش لو مفيش نت */
  if (isDoc) {
    e.respondWith(
      fetch(new Request(e.request.url, { cache: 'no-store', credentials: 'same-origin' })).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) {
            c.put('./index.html', copy.clone());
            c.put(e.request, copy);
          }).catch(function () {});
        }
        return res;
      }).catch(function () {
        return caches.match(e.request).then(function (hit) { return hit || caches.match('./index.html'); });
      })
    );
    return;
  }

  /* باقي الملفات: من الكاش فوراً مع تحديث في الخلفية */
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      var net = fetch(e.request).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); }).catch(function () {});
        }
        return res;
      }).catch(function () { return hit || caches.match('./index.html'); });
      return hit || net;
    })
  );
});
