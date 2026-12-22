/* 작은예수 서비스 워커
   - 페이지(HTML): 인터넷 먼저 → 안 되면 저장해 둔 화면 → 그것도 없으면 offline.html
   - 디자인 파일·그림·아이콘·글꼴: 저장본을 바로 쓰고 뒤에서 새로 받아 둔다
   - 명단(ms-data.js): 고치면 바로 보이도록 인터넷 먼저
   - 데이터 요청(Supabase·Apps Script 등 다른 주소, GET 아닌 요청)은 건드리지 않는다 */
var VERSION = 'littlejesus-v1';
var SHELL = [
  'offline.html',
  'ms-data.js',
  'assets/ms.css?v=1',
  'assets/ms-theme.css?v=1',
  'assets/ms-pages.css?v=1',
  'assets/ms-nav.js?v=1',
  'assets/doodle.js?v=1',
  'assets/art/hero.webp',
  'logo.svg',
  'manifest.webmanifest',
  'icon-192.png',
  'apple-touch-icon.png'
];
var FONT_HOST = 'cdn.jsdelivr.net';

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('littlejesus-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function pageKey(url) { return new Request(url.origin + url.pathname); } // ?key= 등 주소 뒤 값은 저장하지 않는다

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  var same = url.origin === self.location.origin;

  if (req.mode === 'navigate' && same) {
    e.respondWith(fetch(req).then(function (res) {
      if (res && res.ok && res.type === 'basic') {
        var copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put(pageKey(url), copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(pageKey(url)).then(function (hit) { return hit || caches.match('offline.html'); });
    }));
    return;
  }

  if (same && /\/ms-data\.js$/.test(url.pathname)) {
    e.respondWith(fetch(req).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () { return caches.match(req); }));
    return;
  }

  var isStatic = same && /\.(css|js|svg|png|webp|webmanifest|woff2?)$/.test(url.pathname);
  var isFont = url.hostname === FONT_HOST && /pretendard/.test(url.pathname);
  if (!isStatic && !isFont) return;

  e.respondWith(caches.open(VERSION).then(function (c) {
    return c.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone());
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    });
  }));
});
