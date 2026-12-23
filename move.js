'use strict';
// 새 주소
const NEW = 'https://haru-ochem.github.io/';
const $ = id => document.getElementById(id), say = t => { $('p').textContent = t; };
// 옛 앱이 폰에 담아 둔 파일과 일꾼(서비스 워커)을 치워요. 공부 기록은 지우지 않아요
async function sweep() { try { for (const r of await navigator.serviceWorker.getRegistrations()) if (r.scope === new URL('./', location.href).href) await r.unregister(); for (const k of await caches.keys()) if (/^ochem(qb)?-/.test(k)) await caches.delete(k); } catch {} }
// 앱의 '기록 담아 주소 복사'와 같은 방식: 기록을 압축해 주소의 # 뒤에 담아요. # 뒤는 서버로 가지 않아요
async function pack(d) { const g = { ...d }; delete g.book; delete g.noBook; const b = new Uint8Array(await new Response(new Blob([JSON.stringify(g)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
(async () => {
  let d = null; try { d = JSON.parse(localStorage.getItem('ochem-unsynced') || localStorage.getItem('ochem:state') || 'null'); } catch {}
  const has = d && Number.isInteger(d.topic) && d.stats && Array.isArray(d.words); let u = NEW;
  if (has) { try { u += '#r=' + await pack(d); } catch { say('기록을 담지 못했어요. 이 화면을 Chrome에서 다시 열어 주세요.'); } }
  else { say('이 폰에는 옮길 기록이 없어요'); $('go').textContent = '새 주소로 가기'; }
  $('go').href = u; $('go').dataset.ok = '1'; await sweep();
})();
