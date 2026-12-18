'use strict';
// 효과음: 소리 파일 없이 그 자리에서 만들어 냄. 맞음, 틀림, 맞물림, 끝남 네 순간에만
const SOUND=(()=>{let cx=null,out=null,on=true;const AC=window.AudioContext||window.webkitAudioContext;
// 음 하나: 종처럼 맑게 시작해 서서히 사라짐
const note=(c,to,f,at,len,vol,kind='sine')=>{for(const[k,v]of kind==='sine'?[[1,1],[2,.28],[3.01,.1]]:[[1,1]]){const o=c.createOscillator(),g=c.createGain();o.type=kind;o.frequency.value=f*k;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol*v,at+.008);g.gain.exponentialRampToValueAtTime(.0001,at+len/Math.sqrt(k));o.connect(g).connect(to);o.start(at);o.stop(at+len+.02)}};
const hz=n=>440*2**((n-69)/12);
const PLAY={
  // 연속으로 맞힐수록 조금씩 높아짐
  right:(c,to,t,k=0)=>{const b=[0,2,4,5,7][Math.min(4,k)];note(c,to,hz(74+b),t,.22,.2);note(c,to,hz(81+b),t+.09,.42,.22)},
  wrong:(c,to,t)=>{note(c,to,hz(57),t,.2,.2,'triangle');note(c,to,hz(53),t+.13,.34,.2,'triangle')},
  half:(c,to,t)=>{note(c,to,hz(72),t,.2,.18);note(c,to,hz(72),t+.12,.3,.16)},
  click:(c,to,t,k=0)=>{note(c,to,hz(79+Math.min(6,k)),t,.16,.18)},
  done:(c,to,t)=>{[67,71,74,79].forEach((n,i)=>note(c,to,hz(n),t+i*.1,.36,.18));[74,79,83].forEach(n=>note(c,to,hz(n),t+.44,.9,.12))}};
const wake=()=>{if(!on||!AC)return;try{cx??=new AC;if(!out){out=cx.createDynamicsCompressor();out.connect(cx.destination)}if(cx.state!=='running')cx.resume().catch(()=>{})}catch{}};
// 브라우저는 손이 닿은 뒤에만 소리를 허락함
for(const n of['pointerdown','keydown'])addEventListener(n,wake,true);
return{PLAY,set:v=>{on=v},play(k,n){if(!on||!cx||document.hidden)return;if(cx.state==='running')PLAY[k](cx,out,cx.currentTime+.005,n);SOUND.last=k}}})();
