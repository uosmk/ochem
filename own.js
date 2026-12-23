'use strict';
// 설치한 앱에서 쓰는 저장소. 기록은 이 폰 안에만 있고 어디로도 보내지 않음
window.OWN=true;
{const KEY=p=>'ochem:'+p.split('/').pop(),read=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}},snap=d=>({exists:!!d,data:()=>d||undefined,metadata:{fromCache:false,hasPendingWrites:false}});
// 주소 뒤에 담겨 온 기록을 꺼냄(#r=압축한 기록)
const bring=async()=>{const m=location.hash.match(/^#r=([\w-]+)$/);if(!m)return;history.replaceState(history.state,'',location.pathname);
  try{const b=Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),d=JSON.parse(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
    if(!d||!Number.isInteger(d.topic)||!d.stats||!Array.isArray(d.words))throw 0;const old=read('ochem:state');
    if(old&&Object.keys(old.days||{}).length&&old.rev!==d.rev&&!confirm('이 폰에 공부 기록이 이미 있어요. 가져온 기록으로 바꿀까요?'))return;
    if(old)localStorage.setItem('ochem:state-old',JSON.stringify(old));localStorage.setItem('ochem:state',JSON.stringify(d));localStorage.removeItem('ochem-unsynced')
  }catch{alert('주소에 담긴 기록을 읽지 못했어요. 주소를 다시 복사해서 열어 주세요.')}};
const ready=bring();
const doc=p=>{const k=KEY(p);return{async get(){return snap(read(k)||window.SEED?.[k.slice(6)])},async set(d){localStorage.setItem(k,JSON.stringify(d))},async delete(){localStorage.removeItem(k)},onSnapshot(f){ready.then(()=>f(snap(read(k))));return()=>{}}}};
const tools={db:{doc},user:{id:async()=>'me'},downloads:{async save({filename,data}){const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}}};
window.claude={use:async n=>tools[n]||null};
addEventListener('hashchange',()=>{if(location.hash.startsWith('#r='))location.reload()});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.ASK=e});
navigator.storage?.persist?.().catch(()=>{});
// 설정의 업데이트 단추: 새 파일을 모두 받아 바꿔 끼울 때까지 기다림
window.UPDATE=async()=>{const sw=navigator.serviceWorker;if(!sw)return true;const r=await sw.getRegistration();if(!r)return true;return new Promise(ok=>{const t=setTimeout(()=>ok(false),60000),done=()=>{clearTimeout(t);ok(true)};sw.addEventListener('controllerchange',done,{once:true});r.update().then(()=>{if(!r.installing&&!r.waiting)done()}).catch(()=>{clearTimeout(t);ok(false)})})};
// 새 버전을 받으면, 막 연 참이고 아직 아무것도 누르지 않았을 때만 바로 바꿔 보여 줌
if('serviceWorker'in navigator){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&performance.now()<2e4&&history.state?.g!==1)location.reload()});navigator.serviceWorker.register('sw.js').then(r=>r.update()).catch(()=>{});navigator.serviceWorker.ready.then(r=>setTimeout(()=>r.active?.postMessage('qb'),4000))}}
