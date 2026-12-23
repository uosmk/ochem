'use strict';
// ───────── 물질 이름과 식 → 구조 그림. 자료는 db.js ─────────
const XYI=new Map(XYK.map((k,i)=>[k,i]));
const XQ=typeof XYQ==='undefined'?{}:XYQ,hasXY=s=>Object.hasOwn(XQ,s);
function xyOf(s){const i=XYI.get(s),q=hasXY(s)?XQ[s]:null;if(i==null&&!q)return null;const[a,c,b]=(q||XYV[i]).split('|'),n=c.split(',').map(Number);
  return{P:a.split(' ').map((t,k)=>{const m=t.match(/^([A-Z][a-z]?)(\d*)([+-]?)/);return{e:m[1],h:+m[2]||0,c:m[3]==='+'?1:m[3]==='-'?-1:0,x:n[2*k],y:n[2*k+1],nb:[]}}),B:b?b.split(' ').map(t=>{const m=t.match(/^(\d+)(.)(\d+)$/);return[+m[1],+m[3],m[2]]}):[]}}
// 쐐기와 고리까지 교과서 모양으로 그림
// 여러 분자는 + 로 이어 한 줄에. 문제의 구조(qxy.js)는 언제나 이 그림으로
function drawSet(el,s,max,o={}){const L=s.split('.');if(!L.every(x=>hasXY(x)))return false;if(L.length<2)return drawXY(el,s,max,{z:1.25,...o});
  const W=(el.clientWidth||300)-24*(L.length-1);el.replaceChildren(...L.flatMap((x,i)=>{const d=document.createElement('span');d.className='mpart';Object.defineProperty(d,'clientWidth',{value:Math.floor(W/L.length)});drawXY(d,x,max,{z:1.25,...o});return i?[Object.assign(document.createElement('i'),{textContent:'+'}),d]:[d]}));el.classList.add('mset');el.hidden=false;return true}
function drawXY(el,s,max,o={}){const g=xyOf(s);if(!g)return false;const{P,B}=g;for(const[a,b]of B){P[a].nb.push(b);P[b].nb.push(a)}
  // 가로로 긴 쪽이 눕게
  const X=P.map(p=>p.x),Y=P.map(p=>p.y);
  const lab=p=>p.e!=='C'||p.c||!p.nb.length||(p.nb.length===1&&!o.bare),cut=i=>lab(P[i])?8.5:0;let h='',box=[1e9,1e9,-1e9,-1e9];const grow=(x,y,r,q=r)=>{box=[Math.min(box[0],x-r),Math.min(box[1],y-q),Math.max(box[2],x+r),Math.max(box[3],y+q)]};
  for(const[a,b,k]of B){const p=P[a],q=P[b],L=Math.hypot(q.x-p.x,q.y-p.y)||1,u=(q.x-p.x)/L,w=(q.y-p.y)/L,A=[p.x+u*cut(a),p.y+w*cut(a)],Z=[q.x-u*cut(b),q.y-w*cut(b)],line=(d,t=0)=>`<path d="M${(A[0]-w*d+u*t).toFixed(1)} ${(A[1]+u*d+w*t).toFixed(1)}L${(Z[0]-w*d-u*t).toFixed(1)} ${(Z[1]+u*d-w*t).toFixed(1)}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`;
    if(k==='^')h+=`<path d="M${A[0].toFixed(1)} ${A[1].toFixed(1)}L${(Z[0]-w*3.4).toFixed(1)} ${(Z[1]+u*3.4).toFixed(1)}L${(Z[0]+w*3.4).toFixed(1)} ${(Z[1]-u*3.4).toFixed(1)}Z" fill="currentColor"/>`;
    else if(k==='v'){const n=6;for(let i=1;i<=n;i++){const t=i/n,x=A[0]+(Z[0]-A[0])*t,y=A[1]+(Z[1]-A[1])*t,r=3.6*t+.4;h+=`<path d="M${(x-w*r).toFixed(1)} ${(y+u*r).toFixed(1)}L${(x+w*r).toFixed(1)} ${(y-u*r).toFixed(1)}" stroke="currentColor" stroke-width="1.4"/>`}}
    else if(k==='#')h+=line(0)+line(3.6)+line(-3.6);
    else if(k==='='){const side=[...p.nb.filter(i=>i!==b),...q.nb.filter(i=>i!==a)].reduce((z,i)=>z+Math.sign(-w*(P[i].x-p.x)+u*(P[i].y-p.y)),0);if(p.nb.length>1&&q.nb.length>1&&!(lab(p)&&lab(q)))h+=line(0)+line(side>=0?4:-4,2.6);else h+=line(2)+line(-2)}
    else h+=line(0)}
  P.forEach((p,i)=>{grow(p.x,p.y,7);if(!lab(p))return;const col=COL[p.e.toUpperCase()]||'currentColor',left=p.nb.length>0&&p.nb.every(j=>P[j].x>p.x+3),w0=p.e.length>1?7:5.2,H=p.h?'H'+(p.h>1?'₀₁₂₃₄'[p.h]:''):'';
    h+=`<text x="${p.x}" y="${p.y+5}" text-anchor="middle" font-size="14" font-weight="600" fill="${col}" class="halo">${p.e}</text>`;let e=p.x+w0;if(H){const x=left?p.x-w0:p.x+w0;h+=`<text x="${x}" y="${p.y+5}" text-anchor="${left?'end':'start'}" font-size="14" font-weight="600" fill="${col}" class="halo">${H}</text>`;grow(x+(left?-8:8),p.y,p.h>1?9:6);if(!left)e=x+(p.h>1?16:10)}if(p.c){const lf=!H&&p.nb.length===1&&P[p.nb[0]].x>p.x+3;if(lf)e=p.x-w0-9;h+=`<text x="${e+1}" y="${p.y-2}" font-size="12" font-weight="700" fill="${col}">${p.c>0?'+':'−'}</text>`;grow(e+5,p.y-6,5)}});
  const W=box[2]-box[0]+4,Hh=box[3]-box[1]+4,k=Math.min(max/Hh,(el.clientWidth||o.w||300)/W,o.z||(o.big?1.8:1.4)),v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('viewBox',`${box[0]-2} ${box[1]-2} ${W} ${Hh}`);v.setAttribute('width',W*k);v.setAttribute('height',Hh*k);v.setAttribute('role','img');v.setAttribute('aria-label','분자 구조 그림');v.innerHTML=h;el.replaceChildren(v);el.hidden=false;return true}
// 글에서 물질을 찾음. [글자, 구조 또는 null]…
const flatten=s=>s.replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).replace(/[–−⁻]/g,'-').replace(/⁺/g,'+');
const nameOf=t=>{const f=flatten(t);let i=NAMEX[f];if(i==null&&/^[A-Z][a-z]/.test(f))i=NAMEX[f[0].toLowerCase()+f.slice(1)];return i==null?null:XYK[i]};
const chemMemo=new Map;
function chemParts(t){t=String(t);if(chemMemo.has(t))return chemMemo.get(t);const out=[];let at=0;const re=/(?<![A-Za-z\d])[([]?[A-Za-z\d][\w,'()[\]=≡#+₀-₉⁺⁻–−-]*/g;let m;
  while(m=re.exec(t)){let x=m[0],two=t.slice(m.index).match(/^[\w,'()[\]–−-]+ [\w,'()[\]–−-]+/)?.[0],hit=null;
    for(let y of[two,x]){if(!y)continue;for(let n=0;n<3&&y;n++){const s=nameOf(y);if(s){hit=[y,s];break}const z=y.replace(/[.,'\-–−+=]$|\)$|\]$/,'');if(z===y)break;y=z}if(!hit&&/^[([]/.test(y||'')){const y2=y.slice(1).replace(/[)\]].*$/,'');}if(hit)break}
    if(hit&&m.index>=at){if(m.index>at)out.push([t.slice(at,m.index),null]);out.push(hit);at=m.index+hit[0].length;re.lastIndex=at}}
  if(at<t.length)out.push([t.slice(at),null]);if(chemMemo.size>400)chemMemo.clear();chemMemo.set(t,out);return out}
// 글 속 물질을 누르면 구조가 뜨게 함
function richC(el,t){el.textContent='';for(const[x,s]of chemParts(t)){const e=document.createElement('span');rich(e,x);if(s){e.className='cm';e.setAttribute('role','button');e.tabIndex=0;e.onclick=ev=>{ev.stopPropagation();popMol(e,x,s)}}el.append(e)}}
function boldC(el,t){el.textContent='';String(t).split('*').forEach((x,i)=>{if(!x)return;const n=document.createElement(i%2?'b':'span');if(i%2)rich(n,x);else richC(n,x);el.append(n)})}
const molsIn=(t,n=3)=>{const L=[];for(const[x,s]of chemParts(String(t).replaceAll('*','')))if(s&&s.length>1&&!L.some(y=>y[1]===s)&&xyOf(s).P.length>1)L.push([x,s]);return L.slice(0,n)};
// 누른 낱말 곁에 뜨는 작은 창: 이름, 뜻, 구조
let popEl=null;function closePop(){const p=popEl;if(!p)return;popEl=null;p.on?.classList.remove('on');p.remove()}
function popMol(on,name,s,mean){closePop();const p=document.createElement('div');p.className='pop';p.setAttribute('role','dialog');p.setAttribute('aria-label',name);const b=document.createElement('b');rich(b,name);p.append(b);
  if(mean){const q=document.createElement('span');rich(q,mean);p.append(q)}const L=Array.isArray(s)?s:s?[[name,s]]:[];if(L.length){const r=document.createElement('div');r.className='popm';p.append(r);for(const[n,k]of L){const f=document.createElement('figure'),d=document.createElement('div');f.append(d);if(L.length>1){const c=document.createElement('figcaption');rich(c,n);f.append(c)}r.append(f);d.w=1;setTimeout(()=>0);if(!drawXY(d,k,L.length>1?72:104,{w:L.length>1?120:230,z:1.7}))fig(d,k,L.length>1?72:120,{big:true})}}
  document.body.append(p);p.on=on;on.classList.add('on');popEl=p;const r=on.getBoundingClientRect(),w=p.offsetWidth,hh=p.offsetHeight,x=Math.min(innerWidth-w-8,Math.max(8,r.left+r.width/2-w/2)),up=r.top-hh-8>8;p.style.left=x+'px';p.style.top=(up?r.top-hh-8:Math.min(innerHeight-hh-8,r.bottom+8))+'px';p.style.transformOrigin=`${r.left+r.width/2-x}px ${up?'100%':'0'}`;
  p.animate?.(calmQ.matches?[{opacity:0},{opacity:1}]:[{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'none'}],{duration:calmQ.matches?100:260,easing:SPRING})}
addEventListener('pointerdown',e=>{if(popEl&&!popEl.contains(e.target)&&e.target!==popEl.on&&!popEl.on.contains(e.target))closePop()},true);
