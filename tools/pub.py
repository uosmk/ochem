# fin.json → app/qb/*.js, app/qbn.js. 앱의 그리기 판과 채점기로 그림 문제를 한 번 더 검사
import json,subprocess,os,shutil,sys
V='/home/claude/v7/';A='/home/claude/app/'
F=json.load(open(V+'fin.json'))
import re
def q_(x):
    y=re.sub(r"\s*\((?:see )?McMurry(?:'s)?,? (?:Ch|Chapter|Section|Table|Fig|Figure)\.? ?[\d.–-]+\)",'',x)
    y=re.sub(r"^(?:According to|In|Per|From|Based on) McMurry(?:'s)?,? (?:Ch|Chapter|Section)\.? ?[\d.–-]*\d,? (.)",lambda m:m[1].upper(),y);return y
def bare(ko,en):
    if '(' not in en:
        y=re.sub(r'\s*\([^()]*\)(예요|이에요|입니다)?\.?$','',ko)
        if len(y)>1:ko=y
    if '—' not in en and ' — ' in ko:
        y=ko.split(' — ')[0]
        if len(y)>1:ko=y
    return ko
nq=nk=long0=long1=0
def lead(o):
    L=[len(x[1]) for x in o['o']];m=max(v for i,v in enumerate(L) if i!=o['a']);return L[o['a']]>max(m*1.5,m+10)
for t in F:
    for o in F[t]:
        y=q_(o['q']);nq+=y!=o['q'];o['q']=y;o['ko']=re.sub(r'^(?:McMurry(?:에서|에 따르면|\s*[\d.]+(?:장|절)(?:에서|에 따르면))),? ','',o['ko'])
        if o['t']=='choice':
            long0+=lead(o)
            for x in o['o']:
                z=bare(x[1],x[0]);nk+=z!=x[1];x[1]=z
            long1+=lead(o)
import sys as _s;_s.path.insert(0,V)
from polish import polish
polish(F)
for t in F:
    for o in F[t]:o['q']=re.sub(r'\s*\(McMurry[^()]*\)|(?:, )?(?:according to|in|per) McMurry[^,?]*(?=[,?])|^According to McMurry[^,]*, ','',o['q'],flags=re.I).strip();o['q']=re.sub(r'\b(the |Which |using |Using )?McMurry(?: benchmark| Table [\d.]+:?)? ',lambda m:m[1] or '',o['q']);o['q']=re.sub(r', McMurry [\d.]+|McMurry Table [\d.]+: ','',o['q']);o['ko']=re.sub(r'^\d+\.\d+절 기준 ','',o['ko']);o['q']=re.sub(r', \d+\.\d+\)',')',o['q']).replace('Using values (','Using the values (');o['h']=re.sub(r'\d+\.\d+ 관점에서 보면, ','',o.get('h') or '');o['k']=(o.get('k') or '').replace('모여 있어 .','모여 있어요.');o['q']=o['q'][0].upper()+o['q'][1:]
print('영어 질문 머리말 뺌',nq,'번역 보기에서 덧붙은 설명 뺌',nk,'정답 번역만 김',long0,'→',long1)
json.dump(F,open(V+'pub.json','w'),ensure_ascii=False)
chk=subprocess.run(['node','-e',r'''
const fs=require("fs"),rd=f=>fs.readFileSync("/home/claude/app/"+f+".js","utf8").replace("'use strict';","");
const R=new Function("innerHeight",["lessons","bank","steps","content","full","full2","build","explain","tools","lexicon","courses","more","extra","apply","act"].map(rd).join("\n")+";return{place,judge,molG,parses:typeof parses==='function'?parses:null,C}")(780);
const F=JSON.parse(fs.readFileSync("/home/claude/v7/pub.json")),bad=[];
for(const t in F)for(const o of F[t]){try{if(o.t==="draw"){if(!R.place(o.f))bad.push([o.id,"place"]);else{const j=R.judge(R.molG(o.g),o.g,{start:o.f,traps:o.p});if(j.s!==1)bad.push([o.id,"judge "+j.m]);for(const[s]of o.p){const k=R.judge(R.molG(s),o.g,{start:o.f,traps:o.p});if(k.s===1)bad.push([o.id,"trap"])}}}}catch(e){bad.push([o.id,String(e).slice(0,60)])}}
console.log(JSON.stringify(bad))'''],capture_output=True,text=True)
print(chk.stderr[:500]);bad=json.loads(chk.stdout);print('그리기에서 뺌',len(bad),bad[:6]);B={x[0] for x in bad}|{o['id'] for t in F for o in F[t] if o['t']=='choice' and len({x[1] for x in o['o']})<len(o['o'])}
mp=subprocess.run(['node',V+'map.js'],capture_output=True,text=True);print(mp.stdout.strip()[:300],mp.stderr[:300]);MC=json.load(open(V+'mapc.json'))
for t in F:
    for o in F[t]:o['c']=MC['c'][o['id']]
json.dump(F,open(V+'pub.json','w'),ensure_ascii=False)
shutil.rmtree(A+'qb',ignore_errors=True);os.makedirs(A+'qb');N=[];tot=0;typ={}
for t in range(46):
    L=[o for o in F[str(t)] if o['id'] not in B];tot+=len(L)
    for o in L:typ[o['t']]=typ.get(o['t'],0)+1
    N.append([sum(o['s']==k and o['t']!='essay' for o in L) for k in range(1,7)])
    open(A+f'qb/{t+1}.js','w').write(f'(window.QBD??={{}})[{t}]='+json.dumps(L,ensure_ascii=False,separators=(',',':'))+';\n')
open(A+'qbn.js','w').write('// 단계별 문제 수: 주제마다 1~6단계 (서술형 제외). 자료는 qb/번호.js\nconst QBN='+json.dumps(N,separators=(',',':'))+';\n// 단계별 문제가 다루는 개념 번호 (부별 복습에 씀)\nconst QBC='+json.dumps(MC['QBC'],separators=(',',':'))+';\n')
D={o['id']:o for t in F for o in F[t]};EX={}
for k,i in MC['EX'].items():
    o=D[i];E={'q':o['q'],'ko':o['ko'],'e':o['e'][:4],'a':(o['o'][o['a']][0] if o['t']=='choice' else str(o['a'])+(' '+o['u'] if o.get('u') else '')),'i':i}
    if o.get('m') and o['t']=='choice':E['m']=o['m']
    if o.get('k') and all(o['k'][:12] not in x for x in o['e']):
        if len(E['e'])<2:E['e']=[o['k']]+E['e']
        else:E['k']=o['k']
    EX[k]=E
open(A+'ex.js','w').write("'use strict';\n// 개념마다 붙는 예제 풀이. 문제은행에서 그 개념에 가장 가까운 쉬운 문제를 골라 만듦(tools/pub.py)\nfor(const[k,E]of Object.entries("+json.dumps(EX,ensure_ascii=False,separators=(',',':'))+")){const[t,c]=k.split('-').map(Number),x=C[t]?.[c];if(x)(x.st||x.s)?.push({h:'예제를 함께 풀어 봐요',p:E.ko,E})}\n")
print('예제',len(EX))
print('앱에 넣음',tot,typ,'가장 적은 단계',min(min(x) for x in N),sum(os.path.getsize(A+'qb/'+f) for f in os.listdir(A+'qb'))//1024,'KB')
