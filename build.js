'use strict';
// 앞의 16개 뒤에 이어 붙임
const ALL=[...FULL.slice(0,12),...MINI,...FULL.slice(12),...REST];
for(const f of ALL){const t=T.length;T.push(f.t);PIC.push(f.pic);GOAL.push(f.goal);LIFE.push(f.life);PRE[t]=f.pre;K.push(f.k);
  C.push(f.c.map(({st,ask,...c})=>st?{...c,st:[...st.split('\n').map(l=>{const k=l.indexOf('|');return k<0?{p:l}:{p:l.slice(0,k),f:l.slice(k+1).split('&&').map(x=>{const[a,b]=x.split('::');return[a,b||'']})}}),{p:'배운 것을 바로 확인해요.',ask}]}:c));
  BANK.push(f.q.split('\n').map((l,i)=>({...line2q(l,`${t}x${i}`),smiles:l.split('|')[9]||''})));
  const[q,ko,r,model]=f.es.split('|');ESSAY.push({q,ko,rubric:r.split(';'),model});
  f.c.forEach((c,i)=>(c.s||[]).forEach((st,k)=>{if(st.R?.length)ARW.push({t,c:i,st,name:c.h.split(': ')[1]||c.h,k})}))}
U.push(['5부 에너지와 입체','2/16–3/1',16,20],['6부 alkene과 alkyne','3/2–3/21',20,25],['7부 halide와 합성','3/22–4/4',25,28],['8부 1학기 보충','4/5–4/11',28,30],
['9부 산소, 방향족, 분석','여름방학',30,35],['10부 carbonyl의 시작','여름방학',35,39],['11부 carboxylic acid 식구','2학기',39,42],['12부 alpha 탄소와 amine','2학기',42,46]);
const ORG2=30; // 여기부터 유기화학2
// 원서 장 번호(McMurry 10판)
const CH=['1','1','3','1','1','2','2','3','2','3, 7','3, 4','5','6','11','11','7','6','4','5','7','8','8','9','9','8, 10','10, 17','11','9, 11','1, 2, 3','4, 5, 8, 9, 11','17, 18','14','15, 16','12, 13',...REST.map(x=>x.ch)];
// 앱이 계산해서 내는 문제
// 서로 바꿔도 같은 탄소끼리 묶기: 이웃을 거듭 견주어 이름표를 붙임
function carbonKinds(s){const A=chem(s).A;let L=A.map(a=>a.e+a.h);for(let i=0;i<A.length;i++)L=A.map((a,k)=>L[k]+'('+a.b.map(([j,o])=>o+L[j]).sort().join(',')+')').map((x,_,all)=>String([...new Set(all)].sort().indexOf(x)));return new Set(L.filter((_,i)=>A[i].e==='C')).size}
add(16,()=>{const n=2+rnd(3),ts=rnd(2);return num('16a',3,`A reaction has ${n} steps. How many ${ts?'transition states':'intermediates'} are in its energy diagram?`,`${n}단계로 된 반응이에요. 에너지 그림에 ${ts?'전이 상태':'중간체'}는 몇 개일까요?`,ts?n:n-1,ts?'transition states':'intermediates','언덕과 골짜기를 손으로 그려 보세요.',ts?`단계마다 언덕이 하나라 전이 상태는 ${n}개예요.`:`언덕 ${n}개 사이의 골짜기는 ${n-1}개예요.`,'',[tm(ts?'transition state':'intermediate',ts?'전이 상태':'중간체')])});
add(18,()=>{const a=55+5*rnd(9);return num('18a',1,`A sample is ${a}% R and ${100-a}% S. What is the enantiomeric excess in percent?`,`시료가 R ${a}%, S ${100-a}%예요. 거울상 초과량은 몇 %일까요?`,2*a-100,'percent','많은 쪽에서 적은 쪽을 빼세요.',`${a} − ${100-a} = ${2*a-100}%예요.`,'',[tm('enantiomeric excess','거울상 초과량')])});
add(19,()=>{const n=3+rnd(6),u=rnd(Math.min(5,n-1)),x=rnd(3)?0:1,H=2*n+2-2*u-x;return num('19a',0,`What is the degree of unsaturation of C${n}H${H}${x?'Br':''}?`,`C${n}H${H}${x?'Br':''}의 불포화도는 얼마일까요?`,u,'','가득 차면 H가 2n+2개예요. halogen은 H로 세요.',`가득 차면 ${2*n+2}개, 지금은 ${H+x}개예요. (${2*n+2} − ${H+x}) ÷ 2 = ${u}예요.`,'',[tm('degree of unsaturation','불포화도')])});
add(20,()=>arrowQ('20a',20));add(21,()=>arrowQ('21a',21));
add(22,st=>{const m=pick(of('alkyne')),one=m[0]==='C#C'||m[0]==='CC#CC'?0:rnd(2);return num('22a',0,`How many moles of H2 turn one mole of this alkyne into an alk${one?'ene':'ane'}?`,`이 alkyne 1몰을 ${one?'alkene':'alkane'}으로 바꾸려면 H2가 몇 몰 필요할까요?`,one?1:2,'moles of H2','π 결합 하나에 H2 하나예요.',one?'π 결합을 하나만 없애니 1몰이에요. 촉매는 Lindlar예요.':'π 결합이 둘이라 2몰이에요.',m[0],[tm('alkyne','alkyne')])});
add(23,()=>arrowQ('23a',23));add(32,()=>arrowQ('32a',32));for(const t of[37,40,43])add(t,()=>arrowQ(t+'a',t));
add(33,st=>{const m=pick(size(M.filter(m=>m[0].length>3),st)),k=carbonKinds(m[0]),n=chem(m[0]).n.C;return num('33a',2,'How many signals does this molecule show in its 13C NMR spectrum?','이 분자는 13C NMR에서 신호를 몇 개 보일까요?',k,'signals','가운데를 접어 똑같은 탄소끼리 묶어 보세요.',k===n?`똑같은 탄소가 없어 탄소 수 그대로 ${k}개예요.`:`탄소는 ${n}개지만 똑같은 자리를 묶으면 ${k}종류예요.`,m[0],[tm('signal','신호')])},
()=>{const[a,ko,n]=pick([['CH3 next to a CH2','CH2 옆에 있는 CH3',2],['CH3 next to a CH','CH 옆에 있는 CH3',1],['CH2 next to one CH3','CH3 하나 옆에 있는 CH2',3],['CH between two CH3 groups','CH3 둘 사이에 있는 CH',6],['CH3 next to C=O','C=O 옆에 있는 CH3',0]]);return num('33b',3,`Into how many lines is the 1H NMR signal split for a ${a}?`,`${ko}의 1H NMR 신호는 몇 줄로 갈라질까요?`,n+1,'lines','옆 탄소의 H를 세고 1을 더하세요.',`이웃 H가 ${n}개라 ${n} + 1 = ${n+1}줄이에요.`,'',[tm('split','갈라지다')])});
