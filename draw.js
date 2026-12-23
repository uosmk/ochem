'use strict';
// 글자(화학식·용어)와 분자 그림을 그리는 도구
// C3H8 → 아래첨자, sp3 → 위첨자, NH4+ → 전하. 글은 항상 글자로만 넣음
const FORM=/(?<![\w.])O3(?!\w)|(?<=OAc\))2|(?<![\w.])[1-5][spdf]\d{1,2}(?![\w])|\bsp([23])\b|\bpKa\b|(?<![A-Za-z])(?!\(SN[12])(?:(?:\(?(?:Cl|Br|Na|Li|Mg|Al|Fe|Os|Hg|Cr|Mn|Zn|Pd|Pt|Cu|Sn|Ce|Ag|Cs|Si|Ti|Ca|Ph|Et|Me|Bu|Ac|R'?|[CHNOSPFIKBD])\d{0,2}\)?\d{0,2}){2,}|(?:H|Br|Cl|O|N|I|F)2)(?![a-z\d])([+]|-(?=[\s,.)이가은는을를의과와]|$))?/g;
function rich(el,t){t=String(t);el.textContent='';let at=0;const add=(x,tag)=>{if(x)el.append(tag?Object.assign(document.createElement(tag),{textContent:x}):x)};
  for(const m of t.matchAll(FORM)){add(t.slice(at,m.index));at=m.index+m[0].length;
    if(/^[1-5][spdf]\d/.test(m[0])){add(m[0].slice(0,2));add(m[0].slice(2),'sup');continue}
    if(/^SN[12]/.test(m[0])){add('S');add('N','sub');add(m[0].slice(2));continue}if(m[0]==='pKa'){add('pK');add('a','sub');continue}
    if(m[1]){add('sp');add(m[1],'sup');continue}
    const ch=m[2]||'';for(const p of m[0].slice(0,m[0].length-ch.length).split(/(\d+)/))add(p,/^\d/.test(p)&&'sub');add(ch&&(ch==='-'?'−':ch),'sup')}
  add(t.slice(at))}
// *굵게* 표시한 영어 용어
function bold(el,t){el.textContent='';t.split('*').forEach((x,i)=>{if(!x)return;const n=document.createElement(i%2?'b':'span');rich(n,x);el.append(n)})}
// 분자식 코드(SMILES)를 교과서식 구조로 그림
const COL=Object.fromEntries('C H B P S SI'.split(' ').map(k=>[k,'currentColor']).concat([['O','var(--o)'],['N','var(--n)'],['F','var(--x)'],['CL','var(--x)'],['BR','var(--x)'],['I','var(--x)'],['BACKGROUND','transparent']]));
function parses(s){let ok=false;try{window.SmilesDrawer.parse(s,()=>{ok=true},()=>{})}catch{}return ok}
// 구조식으로 못 그리는 Newman 투영과 의자형
function special(k){
  {const i=k.indexOf(':'),f=PICS[i<0?k:k.slice(0,i)];if(f)return f(i<0?'':k.slice(i+1))}
  if(k.startsWith('m:')){const[,i,n]=k.split(':');const st=ARW[+i].st;return mech({...st,R:st.R.slice(0,+n),lp:1})}
  if(k.startsWith('en:')){const two=k[3]==='2',E=document.createElementNS('http://www.w3.org/2000/svg','svg'),t=(x,y,s,c='currentColor')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="13" font-weight="600" fill="${c}">${s}</text>`;
    E.setAttribute('viewBox','0 0 270 132');E.innerHTML='<path d="M14 8V118H262" fill="none" stroke="var(--edge)" stroke-width="1.4"/>'+(two?'<path d="M22 84H52C74 84 78 24 98 24S120 62 138 62S154 40 170 40S196 100 218 100H250" fill="none" stroke="currentColor" stroke-width="2"/>'+t(98,17,'TS 1','var(--no)')+t(172,33,'TS 2','var(--no)')+t(138,80,'중간체','var(--link)')+t(40,102,'출발')+t(236,92,'도착'):'<path d="M22 76H58C92 76 98 26 126 26S172 100 206 100H250" fill="none" stroke="currentColor" stroke-width="2"/><path d="M126 30V76" stroke="var(--link)" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M62 76H134" stroke="var(--edge)" stroke-width="1" stroke-dasharray="3 3"/>'+t(126,19,'TS','var(--no)')+t(198,46,'언덕 높이','var(--link)')+t(40,95,'출발')+t(230,92,'도착'));return E}
  if(k.startsWith('rs:')){const g=k.slice(3).split(','),w=document.createElementNS('http://www.w3.org/2000/svg','svg'),Q=[[0,-46],[-44,17],[22,42],[46,4]],T=[['middle',0,-6],['end',-6,6],['middle',4,18],['start',6,4]];let h='<text x="0" y="5" text-anchor="middle" font-size="15" font-weight="600" fill="currentColor">C</text>';
    Q.forEach(([x,y],i)=>{const l=Math.hypot(x,y),u=x/l,v=y/l,a=[u*10,v*10],c=g[i][0]==='C'&&!g[i].startsWith('Cl')?'currentColor':COL[g[i].replace(/[^A-Za-z]/g,'').match(/^(Br|Cl|[A-Z])/)[0].toUpperCase()]||'currentColor';
      if(i<2)h+=`<path d="M${a}L${x} ${y}" stroke="currentColor" stroke-width="1.6"/>`;else if(i===2)h+=`<path d="M${a}L${x-v*5} ${y+u*5}L${x+v*5} ${y-u*5}Z" fill="currentColor"/>`;else for(let j=1;j<=6;j++){const t=.28+.72*j/6,r=t*5;h+=`<path d="M${x*t-v*r} ${y*t+u*r}L${x*t+v*r} ${y*t-u*r}" stroke="currentColor" stroke-width="1.5"/>`}
      const[an,dx,dy]=T[i];h+=`<text x="${x+dx}" y="${y+dy}" text-anchor="${an}" font-size="14" font-weight="600" fill="${c}">${g[i]}</text>`});w.setAttribute('viewBox','-104 -66 216 134');w.innerHTML=h;return w}
  let nl=null;if(k.startsWith('n:')){const q=k.split(':');nl=[q[2],q[3]];k=q[1]}if(k==='e2'){nl=['H','Br'];k='anti'}let ch=null;if(k.startsWith('ch:')){const q=k.split(':');ch=[q[1]==='a'?0:1,+q[2]];k='chair'}
  let h='';const L=(x,y,a,b,w=1.4)=>`<path d="M${x} ${y}L${a} ${b}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>`,X=(x,y,t,c)=>`<text x="${x}" y="${y+4.5}" text-anchor="middle" font-size="12" font-weight="600" fill="${c||'currentColor'}">${t}</text>`,
    P=(r,d)=>[r*Math.sin(d*Math.PI/180),-r*Math.cos(d*Math.PI/180)];let box;
  if(k==='chair'){ // 실제 입체 좌표(반지름 1.45, 높이 ±0.25 Å)를 비스듬히 본 그림
    const V=(x,y,z)=>[36*x,-36*(z*.94+y*.34)],A=[0,1,2,3,4,5].map(i=>{const t=(i*60+12)*Math.PI/180;return{c:Math.cos(t),s:Math.sin(t),z:i%2?-1:1}}),at=a=>V(1.45*a.c,1.45*a.s,.25*a.z);
    A.forEach((a,i)=>{h+=L(...at(a),...at(A[(i+1)%6]),1.6)});
    for(const a of ch?[A[ch[1]?0:3]]:[A[0],A[3]])for(const eq of ch?[ch[0]]:[0,1]){const f=d=>eq?V((1.45+d*.94)*a.c,(1.45+d*.94)*a.s,(.25-d*.33)*a.z):V(1.45*a.c,1.45*a.s,(.25+d)*a.z);h+=L(...at(a),...f(.9))+X(...f(ch?1.35:1.2),ch?'CH₃':eq?'e':'a',ch?'var(--link)':eq?'var(--n)':'var(--o)')}
    box=ch?'-124 -78 248 156':'-98 -66 196 132'}
  else{const rot=k==='anti'||k==='gauche'?60:+k,me=k==='anti'?180:k==='gauche'?60:nl?rot:-1,fl=nl?.[0]||'CH₃',bl=nl?.[1]||'CH₃',cl=t=>/Br/.test(t)?'var(--x)':'var(--o)';
    const ec=rot<20?9:0;for(const d of[0,120,240]){const a=P(40,d),t=me>=0&&d===0;h+=L(0,0,...a)+X(...P(t&&ec?54:49,d-(t&&ec?15:ec)),t?fl:'H',t&&cl(fl))}
    for(const q of[0,120,240]){const d=(q+rot)%360,t=d===me;h+=L(...P(22,d),...P(40,d))+X(...P(t?(ec?54:52):49,d+(t&&ec?15:ec)),t?bl:'H',t?cl(bl):rot<20&&'var(--soft)')}
    h+='<circle r="22" fill="none" stroke="currentColor" stroke-width="1.4"/><circle r="2.5" fill="currentColor"/>';box='-66 -58 132 116'}
  const v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('viewBox',box);v.innerHTML=h;return v}
function mol(el,s,max,bare){
  if(s?.[0]==='~'){s=s.slice(1);bare=true}
  if(s&&s[0]!=='@'&&drawSet(el,s,max,{bare}))return;
  if(s&&s[0]!=='@'&&!s.includes('[H]')&&/[@\/\\c[]/.test(s.replace(/Cl/g,''))&&drawXY(el,s,max,{bare,big:1}))return;
  if(s&&s[0]!=='@'&&!/[@\/\\c]|\[H\]/.test(s.replace(/Cl/g,'')))return fig(el,(bare?'~':'')+s+'!',max);
  if(s?.[0]==='@'){const v=special(s.slice(1)),b=v.getAttribute('viewBox').split(' ');if(v.dataset.wide){const W=el.clientWidth||300,k=Math.min((v.dataset.max||(innerHeight>=740&&!window.figFit?Math.max(max,170):max)*1.0)/b[3],W/b[2],1.5);v.setAttribute('width',b[2]*k);v.setAttribute('height',b[3]*k)}else{v.setAttribute('height',max);v.setAttribute('width',max*b[2]/b[3])}el.replaceChildren(v);el.hidden=false;return}
  el.replaceChildren();el.hidden=!s;if(!s||!window.SmilesDrawer)return;
  try{SmilesDrawer.parse(s,tree=>{
    const full=s.includes('[H]'),d=new SmilesDrawer.SvgDrawer({width:300,height:150,compactDrawing:false,terminalCarbons:!bare,explicitHydrogens:full,bondThickness:1.1,themes:{app:COL}});
    let v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('width',300);v.setAttribute('height',150);d.draw(tree,v,'app');
    if(full)v=fullForm(d.preprocessor.graph);
    else{v.style.cssText='position:absolute;visibility:hidden';document.body.append(v);const q=[...v.querySelectorAll('text,line,polygon,path,circle')].filter(e=>!e.closest('mask,defs')).map(e=>e.getBoundingClientRect()).filter(e=>e.width||e.height),m=v.getScreenCTM().inverse(),A=new DOMPoint(Math.min(...q.map(e=>e.left)),Math.min(...q.map(e=>e.top))).matrixTransform(m),B=new DOMPoint(Math.max(...q.map(e=>e.right)),Math.max(...q.map(e=>e.bottom))).matrixTransform(m);
      v.remove();v.style.cssText='';v.setAttribute('viewBox',`${A.x-1} ${A.y-1} ${B.x-A.x+2} ${B.y-A.y+2}`)}
    const b=v.getAttribute('viewBox').split(' ').map(Number),k=Math.min(max/b[3],(el.clientWidth||300)/b[2],full?1.05:1.3);
    v.setAttribute('width',b[2]*k);v.setAttribute('height',b[3]*k);v.style.width=v.style.height='';v.setAttribute('role','img');v.setAttribute('aria-label','분자 구조 그림');el.append(v)},()=>{el.hidden=true})}catch{el.hidden=true}
}
// 수소까지 다 보이는 그림: 탄소 글자도 적음
function fullForm(g){
  const P=g.vertices.map(v=>({e:v.value.element,x:v.position.x,y:v.position.y,c:v.value.bracket?.charge||0}));line(P,g.edges);const X=P.map(p=>p.x),Y=P.map(p=>p.y),x0=Math.min(...X)-10,y0=Math.min(...Y)-11;
  let h='';for(const e of g.edges){const a=P[e.sourceId],b=P[e.targetId],L=Math.hypot(b.x-a.x,b.y-a.y),u=(b.x-a.x)/L,w=(b.y-a.y)/L,n={'=':2,'#':3}[e.bondType]||1;
    for(let i=0;i<n;i++){const o=(i-(n-1)/2)*4;h+=`<path d="M${a.x+u*9-w*o} ${a.y+w*9+u*o}L${b.x-u*9-w*o} ${b.y-w*9+u*o}" stroke="currentColor" stroke-width="1.3"/>`}}
  for(const p of P){const col=COL[p.e.toUpperCase()]||'currentColor';h+=`<text x="${p.x}" y="${p.y+5}" text-anchor="middle" font-size="14" font-weight="600" fill="${col}">${/^[A-Z][a-z]?$/.test(p.e)?p.e:''}</text>`;if(p.c)h+=`<text x="${p.x+9}" y="${p.y-3}" font-size="10" fill="${col}">${p.c>0?'+':'−'}</text>`}
  const v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('viewBox',`${x0} ${y0} ${Math.max(...X)+10-x0} ${Math.max(...Y)+11-y0}`);v.innerHTML=h;return v}
// 가지 없는 사슬은 교과서처럼 한 줄로 곧게 펴고 수소를 위·아래·양 끝에 둠
function line(P,E){
  const nb=P.map(()=>[]);for(const e of E){nb[e.sourceId].push(e.targetId);nb[e.targetId].push(e.sourceId)}
  const H=i=>P[i].e==='H',hv=P.map((_,i)=>i).filter(i=>!H(i)),hn=i=>nb[i].filter(j=>!H(j)),R=30;
  if(hv.length===1){const i=hv[0],hs=nb[i],D={4:[[-R,0],[0,-R],[R,0],[0,R]],3:[[-R,0],[R,0],[0,R]],2:[[-23,19],[23,19]],1:[[R,0]]}[hs.length];if(D&&hs.length===P.length-1){P[i].x=P[i].y=0;hs.forEach((j,n)=>{P[j].x=D[n][0];P[j].y=D[n][1]})}return}
  if(hv.length<2||hv.length>7||hv.some(i=>hn(i).length>2))return;
  const ends=hv.filter(i=>hn(i).length===1);if(ends.length!==2)return;
  const path=[ends[0]];while(path.length<hv.length){const k=hn(path.at(-1)).find(j=>!path.includes(j));if(k===undefined)return;path.push(k)}
  path.forEach((i,k)=>{const x=k*R,hs=nb[i].filter(H),s=k===0?-1:1,end=k===0||k===path.length-1;P[i].x=x;P[i].y=0;
    const D=end?(hs.length===3?[[s*R,0],[0,-R],[0,R]]:hs.length===2?[[s*21,-21],[s*21,21]]:[[s*R,0]]):[[0,-R],[0,R]];
    hs.forEach((j,n)=>{P[j].x=x+D[n][0];P[j].y=D[n][1]})})}

// 반응 mechanism 그림. A 원자[글자,x,y], B 결합[i,j,차수,점선], R 굽은 화살표[출발,도착,휨] (숫자=원자, 배열=결합 가운데)
function mech(st){
  const A=st.A,w=i=>6+A[i][0].replace(/[⁺⁻]/g,'').length*4.2,at=p=>Array.isArray(p)?[(A[p[0]][1]+A[p[1]][1])/2,(A[p[0]][2]+A[p[1]][2])/2]:[A[p][1],A[p][2]];let h='';
  for(const[i,j,n=1,dash]of st.B||[]){const[a,b]=at(i),[c,d]=at(j),L=Math.hypot(c-a,d-b),u=(c-a)/L,v=(d-b)/L,s=k=>Math.abs(u)>.6?w(k)+2:10;
    for(let k=0;k<n;k++){const o=(k-(n-1)/2)*5;h+=`<path d="M${a+u*s(i)-v*o} ${b+v*s(i)+u*o}L${c-u*s(j)-v*o} ${d-v*s(j)+u*o}" stroke="currentColor" stroke-width="1.5"${dash?' stroke-dasharray="4 4"':''}/>`}}
  for(const[t,x,y]of A){const col=/Br|Cl/.test(t)?'var(--x)':/O/.test(t)&&!/C/.test(t)?'var(--o)':'currentColor';h+=`<text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="600" fill="${col}">${t}</text>`}
  // 비공유 전자쌍: 결합이 없는 쪽에 점 두 개씩
  if(st.lp)A.forEach(([t,x,y],i)=>{let n=LP[t];if(!n)return;const ds=(st.B||[]).filter(b=>b[0]===i||b[1]===i).map(b=>{const q=A[b[0]===i?b[1]:b[0]];return Math.atan2(q[2]-y,q[1]-x)}),L=t.replace(/[⁺⁻]/g,m=>m),ch=[...L],k=ch.findIndex(c=>/[ONFC]/.test(c)||c==='B'),big=/^(EtO₂CCH₂⁻|CH₂⁻|CH⁻|C⁻)$/.test(t)?ch.lastIndexOf('C'):/^(CH₃O⁻|CH₃OH|CH₃CH₂O⁻)$/.test(t)?ch.lastIndexOf('O'):/^(H₃N|⁻NH₂|NH₃)$/.test(t)?ch.indexOf('N'):/^⁻CN$/.test(t)?ch.indexOf('C'):k,ox=(big+.5-ch.length/2)*7.6,
    side=[[-Math.PI/2,ox,-15],[Math.PI/2,ox,15],[0,ch.length*4.2+8,0],[Math.PI,-ch.length*4.2-8,0]].filter(([a])=>ds.every(d=>Math.abs(Math.atan2(Math.sin(a-d),Math.cos(a-d)))>.8));
    for(const[a,dx,dy]of side.slice(0,n)){const v=Math.abs(dy)>1;for(const z of[-3,3])h+=`<circle cx="${x+dx+(v?z:0)}" cy="${y+dy+(v?0:z)}" r="1.7" fill="var(--link)"/>`}});
  for(const[f,t,b,tone='var(--no)']of st.R||[]){const p=at(f),q=at(t),L=Math.hypot(q[0]-p[0],q[1]-p[1])||1,c=[(p[0]+q[0])/2-(q[1]-p[1])/L*b,(p[1]+q[1])/2+(q[0]-p[0])/L*b],
      cut=(z,k)=>{const D=Math.hypot(c[0]-z[0],c[1]-z[1]);return[z[0]+(c[0]-z[0])/D*k,z[1]+(c[1]-z[1])/D*k]},s=cut(p,Array.isArray(f)?4:13),e=cut(q,Array.isArray(t)?6:13),g=Math.atan2(e[1]-c[1],e[0]-c[0]),k=d=>`${e[0]-8*Math.cos(g+d)} ${e[1]-8*Math.sin(g+d)}`;
    h+=`<path d="M${s}Q${c} ${e}" class="arr" fill="none" stroke="${tone}" stroke-width="2"/><path d="M${k(.45)}L${e}L${k(-.45)}" class="arr" fill="none" stroke="${tone}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`}
  const v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('viewBox',st.lp?'0 -8 320 140':'0 0 320 124');v.setAttribute('role','img');v.setAttribute('aria-label','반응 mechanism 그림: '+st.p.replaceAll('*',''));v.style.cssText='width:100%;max-height:150px';v.innerHTML=h;return v}

// 설명용 그림: 원자 번호, 숨은 수소, 전자쌍, 강조, 누를 수 있는 자리. 좌표는 smiles-drawer가 잡고 글자와 선은 여기서 그림
const HV={C:4,N:3,O:2,S:2,F:1,Cl:1,Br:1,I:1,H:1};
function graph(s){let g=null;const d=new SmilesDrawer.SvgDrawer({width:300,height:150,compactDrawing:false,terminalCarbons:true,explicitHydrogens:true,themes:{app:COL}});
  SmilesDrawer.parse(s,t=>{const v=document.createElementNS('http://www.w3.org/2000/svg','svg');d.draw(t,v,'app');g=d.preprocessor.graph},()=>{});if(!g)return null;
  const P=g.vertices.map(v=>{const b=v.value.bracket,e=v.value.element;return{e:e[0].toUpperCase()+e.slice(1).toLowerCase(),ar:e[0]!==e[0].toUpperCase()||!!v.value.isPartOfAromaticRing,x:v.position.x,y:v.position.y,c:b?.charge==='-'?-1:b?.charge==='+'?1:+b?.charge||0,bh:b?+b.hcount||0:null,n:0,d:0}});
  const E=g.edges.map(e=>({a:e.sourceId,b:e.targetId,n:{'=':2,'#':3}[e.bondType]||1,sourceId:e.sourceId,targetId:e.targetId}));
  for(const e of E)for(const i of[e.a,e.b]){P[i].n+=e.n;P[i].d++}
  for(const p of P)p.h=p.e==='H'?0:p.bh!=null?p.bh:p.ar?(p.e==='C'?3-p.d:0):Math.max(0,HV[p.e]-p.n);return{P,E}}
function fig(el,code,max,o={}){
  if(code[0]==='@'||!code.includes('!')&&!o.tap&&code[0]!=='+')return mol(el,code,max);
  let[s,fl='',lab3='']=code.split('!');let bare=s[0]==='~';const full=s[0]==='+';if(bare||full)s=s.slice(1);if(fl.includes('n'))bare=true;if(full)s=chem(s).full;
  const g=graph(s);if(!g){el.hidden=true;return}const{P,E}=g,exp=full||s.includes('[H]'),num=/n/.test(fl),hid=/h/.test(fl),lp=/l/.test(fl),HH=/H/.test(fl),star=(fl.match(/\*([\d,]+)/)||[])[1];
  if(exp)line(P,E);const k=hid?1.55:1,heavy=P.map((_,i)=>i).filter(i=>P[i].e!=='H'),on=new Set([...(star?star.split(',').map(i=>heavy[+i]):[]),...(HH?P.map((_,i)=>i).filter(i=>P[i].e==='H'):[])]);
  const real=P.map(p=>p.c);if(o.qs)P.forEach((p,i)=>{p.c=0});for(const p of P){p.x*=exp?k:-k;p.y*=k} // 첫 탄소가 왼쪽에 오게
  const lab=p=>p.e!=='C'||exp||hid||p.c||(o.qs&&real[P.indexOf(p)])?p.e:(!bare&&p.d===1?'C':''),hs=p=>exp?0:lab(p)?p.h:0,sub=n=>n>1?'₀₁₂₃₄'[n]:'';
  // 글자가 오른쪽 이웃과 부딪히면 수소를 왼쪽에 적음
  const left=i=>{const nb=E.filter(e=>e.a===i||e.b===i).map(e=>P[e.a===i?e.b:e.a]);return nb.length>0&&nb.every(q=>q.x>P[i].x+4)};
  let bg='',h='',top='',box=[1e9,1e9,-1e9,-1e9];const grow=(x,y,r,q=r)=>{box=[Math.min(box[0],x-r),Math.min(box[1],y-q),Math.max(box[2],x+r),Math.max(box[3],y+q)]};
  for(const e of E){const a=P[e.a],b=P[e.b],L=Math.hypot(b.x-a.x,b.y-a.y),u=(b.x-a.x)/L,w=(b.y-a.y)/L,cut=p=>lab(p)?8.5:0;
    // 고리와 사슬의 두 번째 줄은 안쪽에 짧게
    for(let i=0;i<e.n;i++){const c=(i-(e.n-1)/2)*4;h+=`<path d="M${a.x+u*cut(a)-w*c} ${a.y+w*cut(a)+u*c}L${b.x-u*cut(b)-w*c} ${b.y-w*cut(b)+u*c}" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`}}
  const lpN=(p,i)=>{const v={N:5,O:6,C:4}[p.e]||0,u=p.n+(p.bh??p.h);return Math.max(0,Math.floor((v-real[i]-u)/2))};
  const free=ang=>{let best=-Math.PI/4,bd=-1;for(let a=0;a<24;a++){const t=-Math.PI/2+a*Math.PI/12,d=ang.length?Math.min(...ang.map(z=>Math.abs(Math.atan2(Math.sin(t-z),Math.cos(t-z))))):9;if(d>bd+1e-6){bd=d;best=t}}ang.push(best);return best};
  const GR=lab3?lab3.split(';').map(x=>{const[a,b]=x.split('=');return[a.split(',').map(i=>heavy[+i]),b]}):[],GC=['var(--g1)','var(--g2)','var(--g3)','var(--g4)'];
  GR.forEach(([I],k)=>{for(const e of E)if(I.includes(e.a)&&I.includes(e.b))bg+=`<path d="M${P[e.a].x} ${P[e.a].y}L${P[e.b].x} ${P[e.b].y}" stroke="${GC[k]}" stroke-width="24" stroke-linecap="round"/>`;for(const i of I){bg+=`<circle cx="${P[i].x}" cy="${P[i].y}" r="12" fill="${GC[k]}"/>`;grow(P[i].x,P[i].y,13)}});
  P.forEach((p,i)=>{const dirs=E.filter(e=>e.a===i||e.b===i).map(e=>{const q=P[e.a===i?e.b:e.a];return Math.atan2(q.y-p.y,q.x-p.x)});grow(p.x,p.y,on.has(i)?12:8);if(on.has(i))bg+=`<circle cx="${p.x}" cy="${p.y}" r="12" fill="var(--mark)"/>`;
    const t=lab(p),col=COL[p.e.toUpperCase()]||'currentColor';
    if(t){const H=hs(p),L=H&&left(i),ht=H?'H'+sub(H):'',w0=t.length>1?7:5;
      top+=`<text x="${p.x}" y="${p.y+5}" text-anchor="middle" font-size="14" font-weight="600" fill="${col}" class="halo${on.has(i)?' m':''}">${/^[A-Z][a-z]?$/.test(t)?t:''}</text>`;
      if(ht){const x=L?p.x-w0-1:p.x+w0+1;top+=`<text x="${x}" y="${p.y+5}" text-anchor="${L?'end':'start'}" font-size="14" font-weight="600" fill="${hid&&p.e==='C'?'var(--link)':col}" class="halo${on.has(i)?' m':''}">${ht}</text>`;grow(x+(L?-9:9),p.y,H>1?11:7,9)}
      const duo=lp&&lpN(p,i)===2&&dirs.length===2?Math.atan2(-dirs.reduce((z,d)=>z+Math.sin(d),0),-dirs.reduce((z,d)=>z+Math.cos(d),0)):null;
      if(lp&&('NO'.includes(p.e)||p.e==='C'&&real[i]<0))for(let j=0;j<lpN(p,i);j++){const a=duo==null?free(dirs):duo+(j?.7:-.7),x=p.x+Math.cos(a)*12,y=p.y+Math.sin(a)*12;for(const z of[-3,3])top+=`<circle cx="${x-Math.sin(a)*z}" cy="${y+Math.cos(a)*z}" r="1.7" fill="${col}"/>`;grow(x,y,5)}
      if(p.c&&!ht){const a=free(dirs),x=p.x+Math.cos(a)*13,y=p.y+Math.sin(a)*13;top+=`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="13" font-weight="700" fill="${col}">${p.c>0?'+':'−'}</text>`;grow(x,y,6)}
      else if(p.c){const x=p.x+(ht&&!L?w0+(H>1?18:12):w0+3);top+=`<text x="${x}" y="${p.y-2}" font-size="11" font-weight="700" fill="${col}">${p.c>0?'+':'−'}</text>`;grow(x+4,p.y-6,5)}}
    if(num&&p.e==='C'){const a=free(dirs),x=p.x+Math.cos(a)*12,y=p.y+Math.sin(a)*12,no=P.slice(0,i+1).filter(q=>q.e==='C').length;
      top+=`<circle cx="${p.x}" cy="${p.y}" r="2.6" fill="var(--link)"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--link)">${no}</text>`;grow(x,y,7)}
  });
  if(o.qs)P.forEach((p,i)=>{const c=o.qs[i]||0,w=o.ans?.[i]||0;if(!c&&!w)return;const dirs=E.filter(e=>e.a===i||e.b===i).map(e=>{const q=P[e.a===i?e.b:e.a];return Math.atan2(q.y-p.y,q.x-p.x)});if(hs(p)&&lab(p))dirs.push(left(i)?Math.PI:0);const a=free(dirs),x=p.x+Math.cos(a)*19,y=p.y+Math.sin(a)*19,v=o.ans?w:c,ok=!o.ans||c===w;top+=(v||!ok)?`<circle cx="${x}" cy="${y}" r="7.5" fill="${o.ans?(ok?'var(--ok)':'var(--no)'):v>0?'var(--no)':'var(--link)'}"/><text x="${x}" y="${y+4.6}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--bg)">${v>0?'+':v<0?'−':'0'}</text>`:'';grow(x,y,8)});
  if(o.tap)P.forEach((p,i)=>{top+=`<g class="hit" data-i="${i}" data-e="${p.e}" tabindex="0" role="button" aria-label="${p.e==='C'?'탄소 자리':p.e+' 글자'}"><circle cx="${p.x}" cy="${p.y}" r="13" fill="transparent"/></g>`});
  if(o.tap)for(const p of P)grow(p.x,p.y,14);
  if(GR.length){const z=GR.map(([,t])=>[...t].reduce((a,c)=>a+(/[가-힣]/.test(c)?11:6.6),24)),wid=z.reduce((a,b)=>a+b,0),row=wid<=Math.max(180,box[2]-box[0]+20),cx=(box[0]+box[2])/2;let x=row?cx-wid/2:cx-Math.max(...z)/2,y=box[3]+14;GR.forEach(([,t],k)=>{top+=`<circle cx="${x+6}" cy="${y}" r="5" fill="${GC[k].replace(')','s)')}"/><text x="${x+15}" y="${y+4}" font-size="12" font-weight="600" fill="currentColor">${t}</text>`;grow(x+z[k]/2,y,z[k]/2,8);if(row)x+=z[k];else y+=17})}
  const v=document.createElementNS('http://www.w3.org/2000/svg','svg'),W=box[2]-box[0]+2,Hh=box[3]-box[1]+2,z=Math.min(max/Hh,(el.clientWidth||300)/W,o.tap?2.2:o.big?(hid?1.5:1.9):hid?1.15:1.35);
  v.setAttribute('viewBox',`${box[0]-1} ${box[1]-1} ${W} ${Hh}`);v.setAttribute('width',W*z);v.setAttribute('height',Hh*z);v.setAttribute('role',o.tap?'group':'img');v.setAttribute('aria-label','분자 구조 그림');v.innerHTML=bg+h+top;el.replaceChildren(v);el.hidden=false}
