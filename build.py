# 앱 원본 폴더에서 사이트를 만듦: python3 build.py <원본 폴더> <글꼴.woff2> <seed.json> <버전>
import sys,re,json,shutil,os,hashlib
src,font,seed,v=sys.argv[1:5];o=os.path.dirname(os.path.abspath(__file__))+'/'
H=open(src+'/index.html').read()
H=re.sub(r'<meta name="claude:search"[^>]*>\n?','',H)
H=re.sub(r'<link rel="stylesheet" href="https://cdn[^>]*>','<meta name="robots" content="noindex"><meta name="description" content="유기화학을 처음부터, 하루 20분씩 배우는 앱">\n<meta name="theme-color" media="(prefers-color-scheme:light)" content="#fafbfd"><meta name="theme-color" media="(prefers-color-scheme:dark)" content="#17191e">\n<meta property="og:title" content="유기화학1"><meta property="og:description" content="유기화학을 처음부터, 하루 20분씩 배우는 앱"><meta property="og:image" content="https://uosmk.github.io/ochem/icon-512.png"><meta property="og:url" content="https://uosmk.github.io/ochem/">\n<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">',H)
H=H.replace('<style>','<style>\n@font-face{font-family:"Pretendard Variable";src:url(font.woff2) format("woff2");font-weight:45 920;font-display:swap}\nbody{overscroll-behavior:none;user-select:none;-webkit-user-select:none}input,textarea{user-select:text;-webkit-user-select:text}#app{padding-bottom:env(safe-area-inset-bottom)}',1)
H=H.replace('initial-scale=1"','initial-scale=1,viewport-fit=cover"',1)
js=re.findall(r'<script src="([^"]+)"></script>',H)
H=H.replace('<script src="smiles','<script src="own.js"></script><script src="smiles',1)
open(o+'index.html','w').write(H)
for f in js: shutil.copy(src+'/'+f,o+f)
if os.path.abspath(font)!=o+'font.woff2': shutil.copy(font,o+'font.woff2')
open(o+'seed.js','w').write('window.SEED='+open(seed).read()+';\n');
F=['./','manifest.webmanifest','icon-192.png','icon-512.png','font.woff2','own.js','seed.js']+js
H=open(o+'index.html').read().replace('<script src="own.js">','<script>window.VER='+v+'</script><script src="seed.js"></script><script src="own.js">');open(o+'index.html','w').write(H)
# 단계별 문제: 앱 본체와 따로 담아, 문제가 바뀌었을 때만 다시 받게 함
shutil.rmtree(o+'qb',ignore_errors=True);shutil.copytree(src+'/qb',o+'qb')
QB=sorted(os.listdir(o+'qb'),key=lambda x:int(x[:-3]));qh=hashlib.sha256(b''.join(open(o+'qb/'+f,'rb').read() for f in QB)).hexdigest()[:10]
open(o+'sw.js','w').write(f"""// 앱 전체를 폰에 담아 두어 인터넷이 없어도 열리게 함. build.py가 만드는 파일
const N='ochem-v{v}',F={json.dumps(F)};
const QN='ochemqb-{qh}',QF={json.dumps(['qb/'+f for f in QB])};
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F.map(f=>new Request(f,{{cache:'reload'}})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ochem-')&&x!==N||x.startsWith('ochemqb-')&&x!==QN).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// 문제 파일은 앱을 연 뒤 뒤에서 조용히 받아 둠. 실패해도 앱은 그대로 쓸 수 있음
const fill=async()=>{{const c=await caches.open(QN);for(const f of QF)if(!await c.match(f))await c.add(new Request(f,{{cache:'reload'}}))}};let filling;
addEventListener('message',e=>{{if(e.data==='qb')e.waitUntil(filling??=fill().catch(()=>{{}}).finally(()=>{{filling=null}}))}});
addEventListener('fetch',e=>{{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||e.request.url.includes('version.json')||u.pathname.includes('/orgo-v7/'))return;const q=u.pathname.includes('/qb/');
  e.respondWith(caches.open(q?QN:N).then(async c=>{{const r=await c.match(e.request,{{ignoreSearch:true}});if(r)return r;const n=await fetch(e.request);if(q&&n.ok)c.put(e.request,n.clone());return n}}))}});
""")
M=json.load(open(o+'manifest.webmanifest'));M.update(description='유기화학을 처음부터, 하루 20분씩',background_color='#fafbfd',theme_color='#fafbfd',categories=['education']);open(o+'version.json','w').write('{"v":'+v+'}\n');json.dump(M,open(o+'manifest.webmanifest','w'),ensure_ascii=False)
