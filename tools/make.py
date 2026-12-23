# 네온 문제(orgo-v7/parts_min) → 앱 문제은행(qb). 기준에 못 미치는 문제는 까닭과 함께 빼 둠
import json,re,subprocess,collections as C,sys
from rdkit import Chem,RDLogger
RDLogger.DisableLog('rdApp.*')
from trunc import cut
Q=json.load(open('Q.json'));out=C.defaultdict(list);drop={}
BADQ=set('''36-65 37-46 37-79 25-81 25-82 19-83 16-31 23-70 24-84 P39-05 40-32 22-92 23-69 01-92 01-34 36-94 30-12
41-71 41-72 37-24 38-93 39-63 44-29 31-61 31-66 32-68 21-69 21-50 21-88 44-81 34-86 39-89 39-90 39-92 P39-16 40-70 41-12 40-13 45-25
16-27 18-68 20-83 22-65 23-88 23-91 23-24 24-44 24-48 25-45 P25-25 26-81 28-10 P28-28 26-63 28-41 09-54 12-24 12-26 10-108 10-110 08-32 02-49 02-73'''.split())
def bal(x):
    y=re.sub(r'(^|[;:,→+ (])(\d|[a-c])\)',r'\1',x);return y.count('(')==y.count(')') or x.count('(')==x.count(')')
no=lambda q,w:drop.setdefault(q['id'],w)
nz=lambda s:re.sub(r'[^a-z0-9가-힣+≡=]+',' ',s.lower()).split()
GEN=re.compile(r'핵심 규칙과 맞지 않아요|찾는 조건에 해당하지 않아요|구하는 조건|틀린 (보기|선택지)')
IDX=re.compile(r'(?<![A-Za-z가-힣\d(-])\d+번|번호 ?\d|인덱스|\(\d+번\)|\d+번 (탄소|산소|질소|원자|자리)')
def clean(s):
    s=re.sub(r'\s+[—–-]\s+[^.]*?핵심 규칙과 맞지 않아요\.?','',s or '').strip();s=re.sub(r'(요|다)(예요|이에요)(?=[.!?]|$)',r'\1',s)
    s=re.sub(r'([!?])(예요|이에요)\.?',r'\1',s).replace('탭해 주세요','누르세요').replace('탭하세요','누르세요').replace('탭해야','눌러야').replace('탭하지','누르지').replace('맥머리','McMurry')
    return s
def opt_ko(ko,en):
    ko=re.sub(r'(이에요|예요|입니다)[.!]?$','',ko.strip()).strip()
    if '(' not in en:ko=re.sub(r'\s*\([^()]*\)$','',ko) or ko
    return ko
def kek(s):
    m=Chem.MolFromSmiles(s);Chem.Kekulize(m,clearAromaticFlags=True);return Chem.MolToSmiles(m,kekuleSmiles=True,isomericSmiles=False)
KOT={'carbons':'탄소','atoms':'원자'}
TX=[]  # 번역기로 보낼 글
def T(s):TX.append(s);return len(TX)-1
for q in Q:
    t=q['topic'];ty=q['type']
    if not 1<=t<=46:no(q,'앱 범위 밖');continue
    if ty=='essay':
        if len(q['rubric'])!=3:no(q,'채점 기준 수');continue
        out[t-1].append(dict(id=q['id'],s=q['step'],t='essay',q=q['q'],ko=T(q['ko']),r=[T(re.sub(r'(함|됨|음)$',r'\1',x)) for x in q['rubric']],m=T(clean(q['model']))));continue
    if q['id'] in BADQ:no(q,'읽어 보니 질문과 답이 어긋남');continue
    if re.search(r'd[- ]?(?:오비탈|orbital)|확장 ?옥텟|expanded octet',json.dumps(q,ensure_ascii=False)):no(q,'옛 설명(d 오비탈)');continue
    if re.search(r'\bWait\b',q['q']):no(q,'읽어 보니 질문과 답이 어긋남');continue
    if len(q['q'])>170:no(q,'질문이 너무 김');continue
    o=dict(id=q['id'],s=q['step'],t=ty,c=max(0,q['card']-1),q=q['q'],ko=T(clean(q['ko'])))
    H=clean(q['hint1']);K=clean(q['keep']);S=[clean(x) for x in q['steps'] if x.strip()]
    if ty=='choice':
        a=q['options'][q['answer']];tx=[x['text'] for x in q['options']];r=cut(q)
        bad=[x for x in r if x in('paren','word')] or ('steps' in r and q['id'] not in('07-39','11-70')) or 'ko-more' in r or q['id'] in('29-66','20-90','P05-11')
        if bad or not all(map(bal,tx)):no(q,'보기가 잘림');continue
        if len(tx)!=4:no(q,'보기 수');continue
        ns=lambda s:re.sub(r'\s+','',s.lower())
        if len(set(map(ns,tx)))<4:no(q,'보기가 겹침');continue
        n=sorted(len(x) for i,x in enumerate(tx) if i!=q['answer'])
        if len(a['text'])>1.6*n[-1] and len(a['text'])>14:no(q,'정답만 유독 김');continue
        if max(map(len,tx))>84 or sum(map(len,tx))>250:no(q,'보기가 너무 김');continue
        W=[clean(x.get('why','')) if i!=q['answer'] else '' for i,x in enumerate(q['options'])]
        W=['' if GEN.search(x) else x for x in W]
        if sum(not x for i,x in enumerate(W) if i!=q['answer'])>1:no(q,'오답 까닭이 비어 있음');continue
        o['o']=[[x['text'],T(opt_ko(x['ko'],x['text'])),T(W[i])] for i,x in enumerate(q['options'])];o['a']=q['answer']
        if q.get('smiles') and Chem.MolFromSmiles(q['smiles']):o['m']=q['smiles']
        ak=ns(a['text']);lk=lambda s:len(ak)>3 and ak in ns(s) or len(ns(a['ko']))>2 and ns(opt_ko(a['ko'],a['text'])) in ns(s)
        if lk(H):H=''
    elif ty=='number':
        if q['answer']<0:no(q,'음수 답');continue
        o['a']=q['answer'];o['u']=T({'무차원':'','당량':'당량','원자 고리':'원자 고리','carbons':'탄소 수','atoms':'원자 수','hydrogens':'수소 수'}.get(q['unit'],q['unit']))
        if q.get('tol'):o['l']=q['tol']
        if re.search(r'(?<![\d.])'+re.escape(str(q['answer']))+r'(?![\d.])',H):H=''
    elif ty=='tap':
        m=Chem.MolFromSmiles(q['code']);w=q['want']
        if not m or not w or max(w)>=m.GetNumAtoms():no(q,'그림 오류');continue
        if q['need']=='one' and len(w)>1 and not re.search(r'\bone\b|\ba\b|\bany\b|either',q['q'],re.I):
            r=list(Chem.CanonicalRankAtoms(m,breakTies=False))
            if len({r[i] for i in w})>1:no(q,'정답 자리가 모호함');continue
        r=list(Chem.CanonicalRankAtoms(m,breakTies=False))
        # 대칭인 자리도 똑같이 정답이어야 함
        sym=[i for i in range(m.GetNumAtoms()) if r[i] in {r[j] for j in w} and i not in w]
        if sym:
            if q['need']=='one':w=sorted(w+sym)
            else:no(q,'대칭 자리가 빠짐');continue
        if re.search(r'[@/\\\\]',q['code']):no(q,'그리기로 가릴 수 없는 입체');continue
        if m.GetNumAtoms()>16 or m.GetNumAtoms()<2:no(q,'그림이 너무 큼');continue
        if re.search(r'\d번|index|hydrogen atom|수소를 누르',q['ko']+q['q']) or IDX.search(q['ko']):no(q,'그림에 없는 번호를 말함');continue
        code=q['code']
        if any(a.GetIsAromatic() for a in m.GetAtoms()):
            # 원자 순서를 지키며 케쿨레 식으로
            mm=Chem.RWMol(m);Chem.Kekulize(mm,clearAromaticFlags=True);code=Chem.MolToSmiles(mm,kekuleSmiles=True,canonical=False,isomericSmiles=False);od=list(map(int,re.findall(r'\d+',mm.GetProp('_smilesAtomOutputOrder'))));w=sorted(od.index(i) for i in w);mp={i:od.index(i) for i in range(len(od))}
        else:mp={i:i for i in range(m.GetNumAtoms())}
        def wy(s):
            s=clean(s)
            if GEN.search(s):return ''
            s=re.sub(r'^\d+번(?:\s*(?:탄소|산소|질소|원자|자리))?(?:\([^)]*\))?(?:은|는)\s*','여기는 ',s);s=re.sub(r'^\d+번(?:이|도)\s*','이 자리는 ',s)
            return '' if IDX.search(s) else s
        y={}
        for k,v in q['why'].items():
            if k=='*':v2=wy(v);y['*']=v2
            elif k.isdigit() and int(k) in mp and mp[int(k)] not in w:
                v2=wy(v)
                if v2:y[mp[int(k)]]=v2
        if not y.get('*'):y['*']='이 자리는 찾는 곳이 아니에요.'
        o.update(m=code,w=w,n='all' if q['need']=='all' and len(w)>1 else 'any',y={k:T(v) for k,v in y.items()})
        S=[x for x in S if not IDX.search(x)]
        if IDX.search(H):H=''
        if IDX.search(K):
            if not S:no(q,'설명이 번호에 기댐');continue
            K=S[-1]
    elif ty=='draw':
        L=[q['start'],q['target']];M=[Chem.MolFromSmiles(x) if x else None for x in L]
        if not M[1] or not M[0] or any(m and (m.GetNumAtoms()>10 or any(a.GetFormalCharge() or a.GetSymbol() not in('C','N','O','Br','Cl') for a in m.GetAtoms()) or any(len(r) not in(3,6) for r in m.GetRingInfo().AtomRings())) for m in M):no(q,'그리기 판 밖의 구조');continue
        if '.' in ''.join(L):no(q,'그리기 판 밖의 구조');continue
        if re.search(r'\bcis\b|\btrans\b|\(E\)|\(Z\)|\(R\)|\(S\)|meso|stereo|enantio',q['q']) or '@' in q['target']:no(q,'그리기로 가릴 수 없는 입체');continue
        a,b=map(kek,L)
        if a==b:no(q,'출발과 정답이 같음');continue
        if {'Br','Cl'}<={x.GetSymbol() for m in M for x in m.GetAtoms()}:no(q,'그리기 판 밖의 구조');continue
        tr=[]
        for x in q['traps']:
            m=Chem.MolFromSmiles(x['smiles']) if x['smiles']!='code' else None
            if m and '.' not in x['smiles']:
                k=Chem.MolToSmiles(m,isomericSmiles=False)
                if k==Chem.MolToSmiles(M[1],isomericSmiles=False):tr=None;break
                if x.get('why') and not GEN.search(x['why']) and not m.GetNumAtoms()>12:
                    try:tr.append([kek(x['smiles']),T(clean(x['why']))])
                    except Exception:pass
        if tr is None:no(q,'오답 그림이 정답과 같음');continue
        o.update(x=T(q['reagent']) if q['reagent'] else None,f=a,g=b,p=tr)
    if len(K)>170:K=K[:170].rsplit('. ',1)[0]
    if len(K)>170 or not S:no(q,'풀이가 없거나 김');continue
    o['h']=T(H) if H else None;o['k']=T(K);o['e']=[T(x) for x in S[:5]]
    out[t-1].append(o)
# 번역기
json.dump(TX,open('w/tx.json','w'),ensure_ascii=False)
subprocess.run(['node','-e',"const fs=require('fs'),{conv}=require('./conv2.js');fs.writeFileSync('ty.json',JSON.stringify(JSON.parse(fs.readFileSync('tx.json')).map(conv)))"],cwd='w',check=True)
TY=json.load(open('w/ty.json'));TY=[re.sub(r'\b([A-Za-z][A-Za-z -]{2,}) \(\1(?:, )?([^()]*)\)',lambda m:m[1]+(f' ({m[2]})' if m[2] else ''),x,flags=re.I) for x in TY]
def R(x):return '' if x is None else TY[x] if isinstance(x,int) else x
for L in out.values():
    for o in L:
        for k in('ko','u','x','h','k'):
            if k in o:o[k]=R(o[k])
        for k in('e',) :
            if k in o:o[k]=[R(x) for x in o[k]]
        if 'r' in o:o['r']=[R(x) for x in o['r']];o['m']=R(o['m'])
        if 'o' in o:o['o']=[[a,R(b),R(c)] for a,b,c in o['o']]
        if 'y' in o:o['y']={k:R(v) for k,v in o['y'].items()}
        if 'p' in o:o['p']=[[a,R(b)] for a,b in o['p']]
# 남은 소리말
SND=re.compile('알켄|알카인|알케인|케톤|에스터|에터|아민(?!산)|아마이드|데하이드|오비탈|라디칼|카보닐|알코올|에탄|메탄|벤젠|카이랄|라세미|헤테로|할라이드|에놀|엔올|메틸|에틸|프로필|뷰틸|페닐|뷰테|펜테|헥세|헥사|뷰타|펜타|다이(?!아몬|어)|트라이|아세트|벤즈|니트릴|이미드|카베|글리|글라|토실|아실|아릴|알릴|바이닐|비닐|옥소|사이클로|크라프|마이클|그리냐')
key=lambda o:C.Counter(nz(o['q']))
def near(a,b):
    x,y=a['_k'],b['_k'];i=sum((x&y).values());u=sum((x|y).values());return i/u if u else 0
old=C.defaultdict(list)
D=json.loads(subprocess.run(['node','-e',"const R=require('/tmp/inv.js');const o=[];for(let t=0;t<46;t++)for(const q of[...R.BANK[t],...R.APP[t],...(R.ACT[t]||[])])o.push([t,q.question,q.code||q.start||'',q.target||'']);console.log(JSON.stringify(o))"],capture_output=True,text=True).stdout)
for t,a,b,c in D:old[t].append(dict(q=a,_k=C.Counter(nz(a)),m=b,g=c))
fin={}
for t in range(46):
    keep=[]
    for o in sorted(out[t],key=lambda o:(o['s'],)):
        txt=json.dumps({k:v for k,v in o.items() if k not in('q',)},ensure_ascii=False)
        m=SND.search(txt)
        if m:drop[o['id']]='소리말이 남음: '+txt[max(0,m.start()-6):m.end()+6];continue
        o['_k']=key(o);sig=lambda z:(z.get('m') if z.get('t')!='essay' else None,tuple(z.get('w',())),z.get('g'))
        if any(near(o,z)>=.86 and (sig(o)==sig(z) or 'a' in z) and nums(o['q'])==nums(z['q']) for z in keep) if (nums:=lambda s:re.findall(r'[A-Z][A-Za-z0-9]*\d|\d+',s)) else 0:drop[o['id']]='앞 문제와 거의 같음';continue
        if any(near(o,z)>=.86 for z in old[t]) and o['t']=='choice':drop[o['id']]='앱에 이미 있음';continue
        if o['t']=='draw' and any(z['g'] and z['m']==o['f'] and z['g']==o['g'] for z in old[t]):drop[o['id']]='앱에 이미 있음';continue
        keep.append(o)
    for o in keep:o.pop('_k')
    fin[t]=keep
if __name__=='__main__':
    json.dump(fin,open('fin.json','w'),ensure_ascii=False);json.dump(drop,open('drop.json','w'),ensure_ascii=False)
    print('남은 문제',sum(map(len,fin.values())),C.Counter(o['t'] for L in fin.values() for o in L));print(C.Counter(v.split(':')[0] for v in drop.values()).most_common())
    print([(t+1,len(fin[t])) for t in fin]);print([v for v in drop.values() if '소리말' in v][:40])
