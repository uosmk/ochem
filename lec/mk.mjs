// 강의 원고(*.txt) → app/lec.js. 원고 쓰는 법은 README 참고
import fs from 'fs';
const D='/home/claude/lec/',T={},CO={},W=[],PZ=[],LX={},CH=[],PX=[],DK={},GL=[];let err=0;const bad=(f,l,m)=>{err++;console.log(f,l,m)};
const figs=s=>s.split('&&').map(x=>{const[a,b='']=x.split('::');return[a.trim(),b.trim()]}),row=s=>s.split(' // ').map(r=>r.split('|').map(x=>x.trim()));
for(const f of fs.readdirSync(D).filter(f=>f.endsWith('.txt')).sort()){let t=null,co=null,card=null,pg=null,lv=null,mode='';
  fs.readFileSync(D+f,'utf8').split('\n').forEach((l,i)=>{const n=i+1;if(!l.trim()||l.startsWith('//'))return;let m;
    if(m=l.match(/^## (\d+)$/)){t=+m[1]-1;T[t]??={add:[],rep:{}};co=null;mode='t';return}
    if(m=l.match(/^## course (\w+) \| (.+)$/)){const[a,b,c]=m[2].split('|').map(x=>x.trim());co=CO[m[1]]={t:a,d:b,m:c,L:[]};mode='c';return}
    if(l.startsWith('## pics')){mode='g';return}
    if(mode==='g'&&!l.startsWith('##')){const a=l.match(/^(\d+)\.(\d+)\.(\d+) ([fXtF]) (.+)$/);if(!a)return bad(f,n,l);const v=a[5],o=a[4]==='f'?figs(v):a[4]==='X'?v.split('&&').map(x=>x.split(';').map(y=>y.trim())):a[4]==='t'?row(v):v.split(' > ').map(x=>x.trim());if(a[4]==='t'&&o.some(r=>r.length!==o[0].length))bad(f,n,'표 칸');PX.push([+a[1]-1,+a[2],+a[3],a[4],o]);return}
    if(l.startsWith('## charge')){mode='h';return}
    if(mode==='h'&&!l.startsWith('##')){const a=l.split('|');if(a.length!==3)bad(f,n,l);CH.push([+a[0],a[1],a[2]]);return}
    if(l.startsWith('## lexicon')){mode='x';return}
    if(mode==='x'&&!l.startsWith('##')){for(const x of l.split(/\/(?=[^\/=]+=)/)){const j=x.indexOf('=');if(j<1)bad(f,n,x);LX[x.slice(0,j).trim()]=x.slice(j+1).trim()}return}
    if(l.startsWith('## words')){mode='w';return}
    if(m=l.match(/^## puzzle (.+)$/)){const[a,b,c]=m[1].split('|').map(x=>x.trim());lv={n:a,t:+b,d:c,L:[]};PZ.push(lv);mode='p';return}
    if(mode==='w'){const[a,b,c='']=l.split('|').map(x=>x.trim());W.push([a.toLowerCase(),b,c]);return}
    if(mode==='p'){for(const x of l.split(';')){const[a,b]=x.split('|').map(y=>y.trim());if(!b)bad(f,n,x);lv.L.push([a,b])}return}
    const k=l[0],v=l.slice(2).trim();
    if(k==='='){const[h,e,af]=v.split('|').map(x=>x.trim());card={h,e:e||'',af:af?+af.replace('after:',''):null,st:[]};T[t].add.push(card);pg=null;return}
    if(k==='~'){card={st:[]};T[t].rep[+v]=card;pg=null;return}
    if(k==='-'){const j=v.indexOf(' :: ');if(j<0)return bad(f,n,'제목 없음: '+v.slice(0,30));pg={h:v.slice(0,j),p:v.slice(j+4)};(co?co.L:card.st).push(pg);return}
    if(k==='W'){const[a,b,c,d='']=v.split('|').map(x=>x.trim());GL.push([a,b,t,card]);W.push([a.toLowerCase(),c||'',d]);return}
    if(k==='!'){card.p=v;return}if(k==='m'){card.m=figs(v);return}if(k==='R'){card.r=row(v);return}if(k==='T'){card.t=row(v);return}
    if(!pg)return bad(f,n,'쪽이 없음 '+l.slice(0,40));
    if(k==='f')pg.f=figs(v);else if(k==='t'){pg.t=row(v);if(pg.t.some(r=>r.length!==pg.t[0].length))bad(f,n,'표 칸 수가 다름 '+pg.t.map(r=>r.length))}
    else if(k==='X')pg.X=v.split('&&').map(x=>x.split(';').map(y=>y.trim()));else if(k==='F')pg.F=v.split(' > ').map(x=>x.trim());else if(k==='N')pg[co?'name':'N']=v;else if(k==='r')pg.r=row(v);
    else if(k==='Q'){const a=v.split(';').map(x=>x.trim());if(a.length<3)bad(f,n,'보기 부족');pg.ask=a}else if(k==='P'){pg.tap=v.split(';').map(x=>x.trim())}else if(k==='D')pg.deck=v;else if(k==='w')pg.w=row(v);else bad(f,n,'모르는 줄 '+l.slice(0,40))})}
// 작은 화면(360×640)에서 넘치는 쪽은 둘로 나눔. split.json은 화면 검사로 만든 목록
const SP=new Set(JSON.parse(fs.readFileSync(D+'split.json','utf8')));let cutN=0;
for(const t in T)for(const c of[...T[t].add,...Object.values(T[t].rep)])c.st=c.st.flatMap(p=>{if(!SP.has(+t+1+'|'+p.h))return[p];cutN++;const{h,p:tx,t:tb,ask,...r}=p,vis=Object.keys(r).length;
  if(r.F&&r.X&&!tb){const{F,...q}=r;return[{h,p:tx,...q},{h:h+', 차례로',p:'한 걸음씩 따라가 보세요.',F,...(ask?{ask}:{})}]}
  if(tb&&vis)return[{h,p:tx,...r},{h:h+', 한눈에',p:'표로 다시 볼게요.',t:tb,...(ask?{ask}:{})}];
  if(tb&&/말$/.test(h))return[{h,p:tx},{h:h+', 표로',p:'한 줄씩 읽어 보세요. 문제에서 만나면 다시 눌러 볼 수 있어요.',t:tb,...(ask?{ask}:{})}];
  if(tb&&ask)return[{h,p:tx,t:tb},{h:'바로 확인',p:'방금 본 표를 떠올려 보세요.',ask}];
  if(ask)return[{h,p:tx,...r},{h:'바로 확인',p:'앞 쪽의 그림을 떠올려 보세요.',ask}];
  return[{h,p:tx,...r},{h:h+', 한눈에',p:'표로 다시 볼게요.',t:tb}]});
// 순서
const ADD={},ORDX={};for(const t in T){ADD[t]=T[t].add.map(({af,...c})=>({...c,af}))}
const js=`'use strict';
// 초심자용 강의. lec/*.txt를 lec/mk.mjs가 바꾼 것이라 직접 고치지 않음
const LEC=${JSON.stringify(ADD)};
const LECR=${JSON.stringify(Object.fromEntries(Object.entries(T).map(([t,x])=>[t,x.rep]).filter(([,r])=>Object.keys(r).length)))};
const LECC=${JSON.stringify(CO)};
const WD=Object.fromEntries(${JSON.stringify(W)}.map(([k,d,f])=>[k,{d,f}]));
const PZ=${JSON.stringify(PZ)};
const ORD=[];
for(let t=0;t<T.length;t++){for(const i in LECR[t]||{})C[t][i].st=LECR[t][i].st;const n0=C[t].length,o=Array.from({length:n0},(_,i)=>i);let at=null;(LEC[t]||[]).forEach(({af,...c})=>{const i=C[t].push(c)-1;if(af!=null)at=af<0?-1:o.indexOf(af);else if(at==null)at=o.length-1;o.splice(at+1,0,i);at++});ORD.push(o)}
for(const k in LECC)COURSE[k]={...(COURSE[k]||{}),...LECC[k]};
{const o={};for(const k of['w','s','n','r'])if(COURSE[k])o[k]=COURSE[k];for(const k in COURSE)delete COURSE[k];Object.assign(COURSE,o)}
for(const[en,ko,t,c]of ${JSON.stringify(GL.map(([a,b,t,c])=>[a,b,t,T[t].add.indexOf(c)]))}){if(!GLOSS.some(g=>g.en.toLowerCase()===en.toLowerCase()))GLOSS.push({en,ko,t,c:c<0?0:C[t].length-(LEC[t].length-c)})}
// 글만 있던 쪽에 붙이는 그림과 표
for(const[t,c,k,w,o]of ${JSON.stringify(PX)}){const x=C[t]?.[c],p=(x?.st||x?.s)?.[k];if(p&&!p.f&&!p.X&&!p.t&&!p.F&&!p.r&&!p.A&&!p.ask)p[w]=o}
{const L=${JSON.stringify(LX)};for(const k in L)if(!WORD[k])WORD[k]=L[k]}
delete DECK.eng;
// 형식 전하 적기: 구조에서 답과 풀이를 계산함
for(const[t,code,name]of ${JSON.stringify(CH)}){const c=chem(code),want={},line=[],V={H:1,B:3,C:4,N:5,O:6,S:6};c.A.forEach((a,i)=>{if(!a.q)return;want[i]=a.q;});
  c.A.forEach(a=>{if(!a.q)return;const n=a.b.reduce((z,b)=>z+b[1],0)+a.h,v=V[a.e],d=v-a.q-n;line.push(a.e+': 바깥 전자 '+v+'개에서 점 '+d+'개와 선 '+n+'개를 빼면 '+(a.q>0?'+':'−')+'1이에요.')});
  act(t,{type:'charge',g:'chg'+t,card:0,code,want,question:'Write the formal charge on each atom that carries one.',ko:name+'이에요. 전하가 있는 원자를 눌러 + 또는 −를 적으세요.',hint:'바깥 전자 수에서 점의 수와 선의 수를 빼세요. 0이 아닌 원자만 적으면 돼요.',solution:line.join(' '),st:['전하 = 바깥 전자 − 점 − 선이에요. 바깥 전자는 C 4, N 5, O 6, S 6이에요.',...line,'나머지 원자는 모두 0이에요.']})}
DECK.core={n:'필수 낱말',d:'시작하기 전에 알아 둘 말',L:COURSE.w.L.flatMap(p=>p.w||[])};
`;fs.writeFileSync('/home/claude/app/lec.js',js);
const st=Object.values(T).reduce((a,x)=>[a[0]+x.add.length+Object.keys(x.rep).length,a[1]+[...x.add,...Object.values(x.rep)].reduce((b,c)=>b+c.st.length,0)],[0,0]);
console.log('나눈 쪽',cutN,'개념',st[0],'쪽',st[1],'준비',Object.values(CO).reduce((a,c)=>a+c.L.length,0),'낱말',W.length,'퍼즐',PZ.reduce((a,l)=>a+l.L.length,0),'붙인 그림',PX.length,'글자',js.length,'오류',err);
