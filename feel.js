'use strict';
// ───────── 손맛: 눌림, 스프링, 손으로 끄는 아래 창 ─────────
// 화면마다 따로 만들지 않고 여기 한 곳에서만 정함. 수치는 직접 만져 본 뒤 조정
const FEEL={slop:10,resp:.35,throwZ:.8,rate:.998};
const calmQ=matchMedia('(prefers-reduced-motion: reduce)');
const project=(v,rate=FEEL.rate)=>v/1000*rate/(1-rate),rubber=(over,size,c=.55)=>over*size*c/(size+c*Math.abs(over));
// 튕김 없는 스프링을 CSS 곡선으로 옮긴 것. 버튼으로 여는 화면에 씀
const SPRING=(()=>{const w=2*Math.PI/FEEL.resp,v=[];for(let i=0;i<=24;i++){const t=i/24*.36;v.push((1-(1+w*t)*Math.exp(-w*t)).toFixed(4))}v[24]=1;const e=`linear(${v.join(',')})`;return window.CSS?.supports?.('transition-timing-function',e)?e:'cubic-bezier(.2,.7,.2,1)'})();
// 지금 위치와 속도에서 이어서 출발하는 스프링. m={x,v}, 언제든 stop으로 멈추고 다시 잡을 수 있음
function springTo(m,to,{z=1,r=FEEL.resp}={},draw,done){cancelAnimationFrame(m.raf);const w=2*Math.PI/r;let last=0;
  const tick=now=>{const dt=Math.min(.032,last?(now-last)/1000:1/60);last=now;for(let k=0;k<8;k++){const h=dt/8;m.v+=(-w*w*(m.x-to)-2*z*w*m.v)*h;m.x+=m.v*h}
    if(Math.abs(m.x-to)<.4&&Math.abs(m.v)<12){m.x=to;m.v=0;m.raf=0;draw(to);return done?.()}draw(m.x);m.raf=requestAnimationFrame(tick)};m.raf=requestAnimationFrame(tick)}
// 최근 0.08초의 움직임으로 속도를 잼. 멈췄다가 놓으면 0
const tracker=()=>{const P=[];return{add(p,t=performance.now()){P.push([p,t]);while(P.length>2&&t-P[0][1]>80)P.shift()},speed(t=performance.now()){const b=P.at(-1),a=P[0];return!b||t-b[1]>80||b[1]-a[1]<4?0:(b[0]-a[0])/(b[1]-a[1])*1000}}};
// 아래에서 올라오는 창. 머리 부분을 잡아 끌고, 던지면 속도를 이어받아 닫히거나 돌아옴
function sheetFeel(sh,onclosed,from){const m=sh.feel={x:0,v:0,raf:0},H=()=>Math.max(1,sh.offsetHeight),set=x=>{sh.style.transform=Math.abs(x)<.05?'':`translateY(${x.toFixed(2)}px)`};let d=null,ended=false;
  const end=()=>{if(!ended){ended=true;onclosed()}},back=(z=1)=>calmQ.matches?(m.x=m.v=0,set(0)):springTo(m,0,{z},set);
  const close=()=>{if(ended)return;if(calmQ.matches){sh.animate?.([{opacity:1},{opacity:0}],{duration:100,fill:'forwards'});return end()}const h=H(),far=x=>{set(x);if(x>=h){cancelAnimationFrame(m.raf);end()}};springTo(m,h+24,{},far,end)};
  sh.addEventListener('pointerdown',e=>{if(d||ended||!e.target.closest('.grab')||e.target.closest('button'))return;cancelAnimationFrame(m.raf);m.v=0;d={id:e.pointerId,y:e.clientY,x0:m.x,max:0,t:tracker()};d.t.add(e.clientY,e.timeStamp);try{sh.setPointerCapture(e.pointerId)}catch{}});
  sh.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const dy=e.clientY-d.y,raw=d.x0+dy;d.max=Math.max(d.max,Math.abs(dy));d.t.add(e.clientY,e.timeStamp);m.x=raw<0?-rubber(-raw,H()):raw;set(m.x)});
  const up=(e,cut)=>{if(!d||e.pointerId!==d.id)return;const g=d;d=null;m.v=cut?0:g.t.speed(e.timeStamp);if(cut||g.max<FEEL.slop)return back();if(m.x+project(m.v)>H()/2)return close();back(Math.abs(m.v)>80||m.x<0?FEEL.throwZ:1)};
  sh.addEventListener('pointerup',e=>up(e));sh.addEventListener('pointercancel',e=>up(e,1));sh.addEventListener('lostpointercapture',e=>up(e,1));
  if(from!=null){m.x=from.x;m.v=from.v;set(m.x);back()}else if(calmQ.matches)sh.animate?.([{opacity:0},{opacity:1}],120);else{m.x=H();set(m.x);back()}
  return close}
// 누르는 순간 눌린 표시, 벗어나면 풀림. 실행은 손을 뗄 때(click) 그대로
{let el=null,id=null;const off=()=>{el?.classList.remove('pr');el=null;id=null};
addEventListener('pointerdown',e=>{if(el||e.button>0)return;const b=e.target.closest?.('button,.tw,.qt,.read b,.hit,[role=button]');if(!b||b.disabled||b.getAttribute('aria-disabled')==='true')return;el=b;id=e.pointerId;b.classList.add('pr')},true);
addEventListener('pointermove',e=>{if(!el||e.pointerId!==id)return;const r=el.getBoundingClientRect();if(e.clientX<r.left-8||e.clientX>r.right+8||e.clientY<r.top-8||e.clientY>r.bottom+8)off()},true);
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId===id)off()},true);addEventListener('blur',off)}
