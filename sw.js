// 이사한 뒤: 폰에 담아 둔 옛 앱을 치우고, 열려 있는 옛 화면을 이사 페이지로 바꿔요. 공부 기록(localStorage)은 건드리지 않아요
// 이 일꾼을 없애는 일은 이사 페이지(move.js)가 해요. 여기서 먼저 없애면 옛 화면을 바꿀 수 없어요
addEventListener('install', () => skipWaiting());
addEventListener('activate', e => {
  e.waitUntil((async () => { for (const k of await caches.keys()) if (/^ochem(qb)?-/.test(k)) await caches.delete(k); await clients.claim(); })());
  setTimeout(async () => { for (const c of await clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {}); }, 300);
});
// 폰이 기억하는 옛 파일 말고 늘 새로 받아요
addEventListener('fetch', e => { if (e.request.mode === 'navigate') e.respondWith(fetch(e.request.url, { cache: 'reload' }).catch(() => fetch(e.request))); });
