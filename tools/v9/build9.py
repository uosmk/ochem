import json,re,subprocess,os,shutil,sys
from collections import Counter
sys.path.insert(0,'.')
A='/home/claude/app/'
F=json.load(open('/home/claude/v7/pub.json'));NEW=json.load(open('new.json'));AU=json.load(open('auto.json'))
D={};P={};ED=[]
for l in open('dec.txt'):
    l=l.rstrip('\n');p=l.split()
    if len(p)<3:continue
    T=int(p[0])
    if p[1]=='d':D.setdefault(T,set()).update(p[2:])
    elif p[1]=='p':P.setdefault(T,[]).append(p[2])
    elif p[1]=='e':ED.append((T,p[2],p[3],l.split(' ',4)[4]))
def sid(i):i=re.sub(r'^\d\d-','',i);return re.sub(r'^P\d+-','P',i)
old={}
for t in F:
    T=int(t)+1;ex={a for a,b in AU[str(T)]};old[T]=[]
    for o in F[t]:
        i=sid(o['id'])
        drw=o['t']=='draw' and T>=14 and T not in(17,18,19,20,29,33)
        if not drw and (i in D.get(T,()) or i.replace('P','P-') in D.get(T,())) or o['id'] in ex or any(i.startswith(x) for x in P.get(T,())):continue
        old[T].append(o)
for T,i,f,v in ED:
    for o in old[T]:
        if sid(o['id'])==i:o[f]=v
# 정답에만 붙은 덧붙임말 떼기
def lead(o):
    L=[len(x[0]) for x in o['o']];m=max(v for i,v in enumerate(L) if i!=o['a']);return L[o['a']]>max(m*1.25,m+6)
PA=re.compile(r'\s+\((?![RSEZ±+\-]\)|\d[RSEZ])[^()]*(?:\([^()]*\)[^()]*)*\)$|\s+—\s.*$|\s+\u2013\s.*$|, because .*$')
n0=n1=cut=0;CUT=[]
for T in old:
    for o in old[T]:
        if o['t']!='choice':continue
        n0+=lead(o);has=[bool(PA.search(x[0])) for x in o['o']]
        if has[o['a']] and lead(o) or (has[o['a']] and sum(has)==1):
            z=[PA.sub('',x[0]).strip() for x in o['o']];k=[re.sub(r'\s*\([^()]*(?:\([^()]*\)[^()]*)*\)$|\s+—\s.*$','',x[1]).strip() for x in o['o']]
            if len(set(z))==4 and all(len(x)>1 for x in z) and not re.search(r'name|how many|formula',o['q'],re.I):
                for x,a,b,h in zip(o['o'],z,k,has):
                    if h:x[0]=a
                    if len(set(k))==4 and len(b)>1:x[1]=b
                cut+=1;CUT.append(o)
        n1+=lead(o)
print('정답만 긴 문제',n0,'→',n1,'덧붙임 뗌',cut)
# 이름으로 된 보기 → 구조 그림도 함께
names={}
def cand(x):
    y=PA.sub('',x).strip();y=re.sub(r'^(?:Racemic|racemic|Only|A racemic mixture of|The|\(±\)-)\s*','',y);y=re.sub(r'\s+only$','',y);return y
SK=re.compile(r'IUPAC|\bname|named|classif|how many|formula|suffix|prefix|which carbon|What is the relationship|isomer pair|solvent|reagent|convert|substituent|priority|boil|melt|acidic|pKa|strong|weak',re.I)
Z=[]
for T in old:
    for o in old[T]:
        if o['t']=='choice' and T>9 and not SK.search(o['q']) and not o.get('m'):
            c=[cand(x[0]) for x in o['o']]
            if all(re.fullmatch(r"[A-Za-z0-9,'()\[\]\- .]+",y) and len(y)>4 for y in c):Z.append((o,c))
from py2opsin import py2opsin
U=sorted({y for _,c in Z for y in c})
cache=json.load(open('opsin.json')) if os.path.exists('opsin.json') else {}
new=[u for u in U if u not in cache]
if new:
    r=py2opsin(new);cache.update({a:b or '' for a,b in zip(new,r)});json.dump(cache,open('opsin.json','w'))
import gen_xy as gx
ns=0
for o,c in Z:
    s=[cache[y] for y in c]
    if not all(s) or any('.' in x for x in s):continue
    k=[gx.S(x) for x in s]
    if len(set(k))<4:continue
    from rdkit import Chem
    if max(Chem.MolFromSmiles(x).GetNumAtoms() for x in k)>16:continue
    o['os']=k;ns+=1
print('구조 그림을 붙인 옛 문제',ns)
XY={**gx.XY,**NEW['XY']}
# 합치기: 단계마다 새 문제를 앞에
OUT={}
for T in range(1,47):
    N=NEW['Q'][str(T)]
    for q in N:q['c']=999;q['s']=6 if q['s']>=5 or T<9 else 5 if q['s']==4 else 4
    # 전공책 단계가 비지 않게 5단계의 새 문제를 올림
    n6=sum(x['s']==6 and x['t']!='essay' for x in N+old[T])
    for q in N:
        if n6<8 and q['s']==5:q['s']=6;n6+=1
    if sum(q['s']==6 for q in N)>=8:
        for o in old[T]:
            if o['s']==6 and o['t']!='essay':o['s']=5
    OUT[str(T-1)]=N+old[T]
json.dump(OUT,open('pub9.json','w'),ensure_ascii=False)
mp=subprocess.run(['node','map9.js'],capture_output=True,text=True);print(mp.stdout.strip()[:400],mp.stderr[:300]);MC=json.load(open('mapc.json'))
for t in OUT:
    for o in OUT[t]:o['c']=MC['c'][o['id']];o.pop('c0',None)
json.dump(OUT,open('pub9.json','w'),ensure_ascii=False)
shutil.rmtree(A+'qb',ignore_errors=True);os.makedirs(A+'qb');NB=[]
for t in range(46):
    L=OUT[str(t)];NB.append([sum(o['s']==k and o['t']!='essay' for o in L) for k in range(1,7)])
    open(A+f'qb/{t+1}.js','w').write(f'(window.QBD??={{}})[{t}]='+json.dumps(L,ensure_ascii=False,separators=(',',':'))+';\n')
open(A+'qbn.js','w').write('// 단계별 문제 수: 주제마다 1~6단계 (서술형 제외). 자료는 qb/번호.js\nconst QBN='+json.dumps(NB,separators=(',',':'))+';\n// 단계별 문제가 다루는 개념 번호 (부별 복습에 씀)\nconst QBC='+json.dumps(MC['QBC'],separators=(',',':'))+';\n')
KT={'prod':lambda o:bool(o.get('rx')) and len(o['rx'])<3,'reag':lambda o:bool(o.get('rx')) and o['rx'][1]=='?','back':lambda o:bool(o.get('rx')) and o['rx'][0]=='?','match':lambda o:o['t']=='match','order':lambda o:o['t']=='order','rank':lambda o:o['t']=='rank','spec':lambda o:bool(o.get('sp')),'ster':lambda o:bool(o.get('m2')) or ('-T' in o['id'] and bool(re.search(r'meso|\(\d[RS]|achiral|resolved',o['q'])))}
QBK={k:{t:sum(f(o) for o in OUT[str(t)] if o['t']!='essay') for t in range(46) if any(f(o) for o in OUT[str(t)] if o['t']!='essay')} for k,f in KT.items()}
open(A+'qbn.js','a').write('// 유형별 문제 수: 유형 → 주제 → 개수\nconst QBK='+json.dumps(QBK,separators=(',',':'))+';\n');print({k:sum(v.values()) for k,v in QBK.items()})
open(A+'qxy.js','w').write("'use strict';\n// 문제에 나오는 구조의 좌표. tools/gen.py가 만듦\nconst XYQ="+json.dumps(XY,separators=(',',':'))+';\n')
DD={o['id']:o for t in OUT for o in OUT[t]};EX={}
for k,i in MC['EX'].items():
    o=DD[i];E={'q':o['q'],'ko':o['ko'],'e':o['e'][:4],'a':(o['o'][o['a']][0] if o['t']=='choice' else str(o['a'])+(' '+o['u'] if o.get('u') else '')),'i':i}
    if o.get('m') and o['t']=='choice':E['m']=o['m']
    if o.get('k') and all(o['k'][:12] not in x for x in o['e']):
        if len(E['e'])<2:E['e']=[o['k']]+E['e']
        else:E['k']=o['k']
    EX[k]=E
open(A+'ex.js','w').write("'use strict';\n// 개념마다 붙는 예제 풀이. 문제은행에서 그 개념에 가장 가까운 쉬운 문제를 골라 만듦(tools/pub.py)\nfor(const[k,E]of Object.entries("+json.dumps(EX,ensure_ascii=False,separators=(',',':'))+")){const[t,c]=k.split('-').map(Number),x=C[t]?.[c];if(x)(x.st||x.s)?.push({h:'예제를 함께 풀어 봐요',p:E.ko,E})}\n")
al=[o for t in OUT for o in OUT[t]]
print('예제',len(EX),'문제',len(al),Counter(o['t'] for o in al),'단계',Counter(o['s'] for o in al),'가장 적은 칸',min(min(x) for x in NB),[(t+1,x) for t,x in enumerate(NB) if min(x)<4],'좌표',len(XY),os.path.getsize(A+'qxy.js')//1024,'KB',sum(os.path.getsize(A+'qb/'+f) for f in os.listdir(A+'qb'))//1024,'KB')

import random;random.seed(5)
for o in random.sample(CUT,14):print('떼기',o['id'],o['q'][:70],'|',[x[0][:40] for x in o['o']],o['a'],'|',o['o'][o['a']][1][:40])
for o,c in random.sample([z for z in Z if z[0].get('os')],8):print('구조',o['id'],o['q'][:80],'|',[(x[0][:34],y) for x,y in zip(o['o'],o['os'])],o['a'])
