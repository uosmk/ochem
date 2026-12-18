// 앱 전체를 폰에 담아 두어 인터넷이 없어도 열리게 함. build.py가 만드는 파일
const N='ochem-v5',F=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "font.woff2", "own.js", "seed.js", "smiles-drawer.min.js", "feel.js", "sound.js", "draw.js", "lessons.js", "bank.js", "steps.js", "content.js", "full.js", "full2.js", "build.js", "explain.js", "lexicon.js", "courses.js", "more.js", "extra.js", "apply.js", "tools.js", "app.js"];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ochem-')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.open(N).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
