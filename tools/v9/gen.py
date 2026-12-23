# 새 문제 원고(g/*.txt) → new.json. 구조는 RDKit으로 확인하고 좌표를 함께 저장
import json,re,random,subprocess,sys,os
from rdkit import Chem,RDLogger
from rdkit.Chem import rdDepictor,AllChem
from rdkit.Chem.EnumerateStereoisomers import EnumerateStereoisomers,StereoEnumerationOptions
sys.path.insert(0,'g')
from chk import delta
RDLogger.DisableLog('rdApp.*');rdDepictor.SetPreferCoordGen(True);random.seed(9)
Q={t:[] for t in range(1,47)};bad=[]
from gen_xy import kek,coord,put,S,XY
def sent(x):return [y.strip() for y in re.split(r'(?<=[요다]\.)\s+',x) if y.strip()]
N={}
def add(t,o):
    t=int(t);N[t]=N.get(t,0)+1;o['id']=f'{t:02d}-T{N[t]:03d}';Q[t].append(o);return o
def choice(t,s,q,ko,opts,h,ex,e=None,**k): # opts: [(en,ko,why)], 첫째가 정답
    o=[list(x) for x in opts];r=o[0];random.shuffle(o);
    if len({x[0] for x in o})<4:bad.append((t,'같은 보기',q[:40],[x[0] for x in o]))
    if len({x[1] for x in o})<4:bad.append((t,'같은 번역',q[:40]))
    return add(t,{'s':int(s),'t':'choice','q':q,'ko':ko,'o':o,'a':o.index(r),'h':h,'k':ex,'e':(e or [])+sent(ex),**k})
mac=dict(l.rstrip('\n').split('|',1) for l in open('g/mac.txt'))
alts={}
for l in open('g/alts.txt'):
    p=re.split(r'\|(?![^~|]*;)',l.rstrip('\n')) if 0 else l.rstrip('\n').split('|')
    alts[p[0]]=[x.split('~') for x in p[1:]]
ST=[("What is the major organic product?","주로 생기는 유기 생성물은 무엇일까요?"),("Predict the major product of this reaction.","이 반응의 주생성물을 예측해 보세요."),("Which structure is the major product?","어느 구조가 주생성물일까요?")]
TWO=("What are the organic products?","생기는 유기 생성물은 무엇일까요?")
nP=nW=0
for f in('g/p1.txt','g/p2.txt','g/p3.txt'):
    last=None
    for l in open(f):
        l=l.rstrip('\n')
        if not l:continue
        if l[0]=='#':T,mc=l[1:].split(' ')[:2];cnt=0;continue
        s,sub,re_,pr,w1,w2,w3,h,ex=l.split('|');A,B=S(sub),S(pr);W=[x.split('~') for x in(w1,w2,w3)]
        st=TWO if '.' in B else ST[nP%3]
        choice(T,s,st[0],st[1],[('§'+B,'§'+B,'')]+[('§'+S(a),'§'+S(a),b) for a,b in W],h,ex,[mac[mc]],rx=[A,re_]);nP+=1;cnt+=1
        if mc in alts and '.' not in sub and 'BD3' not in re_ and not(mc=='NAB' and 'COC(=O)' not in sub) and mc not in('ACET','GRE','GRC','CONJ') and not(mc=='SAN' and cnt>1) and not(mc=='KIN' and cnt>1) and not(mc=='X2' and cnt>1) and cnt<=2:
            choice(T,min(6,int(s)+1),"Which conditions carry out this transformation best?","이 변환에 가장 알맞은 조건은 무엇일까요?",[(re_,re_,'')]+[(a,a,b) for a,b in alts[mc]],'출발 물질과 생성물에서 달라진 곳부터 찾으세요.',ex,[mac[mc]],rx=[A,'?',B]);nW+=1
print('생성물',nP,'시약',nW)
for l in open('g/f1.txt'):
    p=l.rstrip('\n').split('|');assert p[0]=='R' and len(p)==11,(len(p),l[:80])
    _,t,s,_,ko,en,it,hi,lo,h,ex=p;L=[('§'+S(x[1:]) if x[0]=='§' else x) for x in it.split('^')];assert len(L) in (3,4),l
    HK={'largest':'가장 커요','smallest':'가장 작아요','most polar':'극성이 가장 커요','least polar':'극성이 가장 작아요','longest':'가장 길어요','shortest':'가장 짧아요','largest contributor':'기여가 가장 커요','smallest contributor':'기여가 가장 작아요','strongest acid':'가장 센 산','weakest acid':'가장 약한 산','strongest base':'가장 센 염기','weakest base':'가장 약한 염기','lowest energy':'에너지가 가장 낮아요','highest energy':'에너지가 가장 높아요','highest':'가장 높아요','lowest':'가장 낮아요','fastest':'가장 빨라요','slowest':'가장 느려요','best':'가장 좋아요','worst':'가장 나빠요','most stable':'가장 안정','least stable':'가장 불안정','most heat':'열이 가장 많아요','least heat':'열이 가장 적어요','weakest':'가장 약해요','strongest':'가장 세요','most soluble':'가장 잘 녹아요','least soluble':'가장 안 녹아요','most reactive':'가장 잘 반응','least reactive':'가장 안 반응','most downfield':'가장 왼쪽','most upfield':'가장 오른쪽','most hydrate':'가장 많아요','least hydrate':'가장 적어요','most acidic':'가장 산성','least acidic':'가장 덜 산성'}
    add(t,{'s':int(s),'t':'rank','q':en,'ko':ko,'o':L,'hl':[HK[hi],HK[lo]],'h':h,'k':ex,'e':sent(ex)})
def opt(x):
    p=x.split('~')
    if p[0][0]=='§':k='§'+S(p[0][1:]);return (k,k,p[1] if len(p)>1 else '')
    en=p[0];ko=p[1] if len(p)>1 and p[1] else en;return (en,ko,p[2] if len(p)>2 else '')
for l in [*open('g/f2.txt'),*open('g/f7.txt')]:
    p=l.rstrip('\n').split('|');_,t,s,fg,en,ko,r,w1,w2,w3,h,ex=p[:12];k={}
    if len(p)>12:fg='m:'+p[12]
    if fg[:2]=='m:':k['m']=S(fg[2:])
    if fg[:3]=='rx:':a,b,c=fg[3:].split('>');k['rx']=[S(a),b,S(c)]
    R=opt(r);R=(R[0],R[1],'');choice(t,s,en,ko,[R,opt(w1),opt(w2),opt(w3)],h,ex,**k)
for l in open('g/f3.txt'):
    p=l.rstrip('\n').split('|')
    if p[0]=='S':
        _,t,s,fo,ir,hh,c,a,w1,w2,w3,h,ex=p;W=[x.split('~') for x in(w1,w2,w3)]
        sp={'f':fo,'h':[[float(x.split(',')[0]),int(x.split(',')[1]),x.split(',')[2]] for x in hh.split(';')]}
        if ir:sp['i']=ir
        if c:sp['c']=[int(x) for x in c.split(';')]
        choice(t,s,"Which structure fits these data?","이 자료에 맞는 구조는 무엇일까요?",[('§'+S(a),'§'+S(a),'')]+[('§'+S(x),'§'+S(x),y) for x,y in W],h,ex,sp=sp)
    else:
        _,t,s,a,b,w,x,h,ex=p;add(t,{'s':int(s),'t':'order','q':'Put the reagents in the right order to carry out this synthesis.','ko':'이 합성을 하려면 시약을 어떤 순서로 써야 할까요?','f':S(a),'g':S(b),'w':w.split(';'),'x':x.split(';'),'h':h,'k':ex,'e':sent(ex)})
for l in open('g/f4.txt'):
    t,s,m,sm,need,en,ko,why,h,ex=l.rstrip('\n').split('|');M=Chem.MolFromSmiles(m)
    if sm[0]=='#':I=[int(sm[1:])]
    else:I=sorted({x[0] for x in M.GetSubstructMatches(Chem.MolFromSmarts(sm))})
    if need=='1' and len(I)!=1 or not I:
        if not(need=='1' and I):bad.append((t,'탭',m,I))
    add(t,{'s':int(s),'t':'tap','q':en,'ko':ko,'m':m,'w':I,'n':'all' if need=='all' else 1,'y':{'*':why},'h':h,'k':ex,'e':sent(ex)})
# 이름
from py2opsin import py2opsin
rows=[l.rstrip('\n').split('|') for l in open('g/f5.txt')]
nm=sorted({x for r in rows if r[0]=='N' for x in r[3:7] if x and x not in('ISO','TAR')});sm=dict(zip(nm,py2opsin(nm)))
for k,v in sm.items():
    if not v:bad.append(('이름',k))
def lab(m):
    m=Chem.MolFromSmiles(m) if isinstance(m,str) else m
    from rdkit.Chem import rdCIPLabeler;rdCIPLabeler.AssignCIPLabels(m);return ''.join(a.GetProp('_CIPCode') for a in m.GetAtoms() if a.HasProp('_CIPCode'))
def rot(k0,s,flip=False): # 같은 분자를 다른 방향으로 그림
    m=Chem.MolFromSmiles(s);Chem.Kekulize(m,clearAromaticFlags=True);rdDepictor.Compute2DCoords(m);c=m.GetConformer()
    import math;th=math.pi if not flip else math.pi*2/3
    for i in range(m.GetNumAtoms()):
        p=c.GetAtomPosition(i);x,y=(p.x*math.cos(th)-p.y*math.sin(th),p.x*math.sin(th)+p.y*math.cos(th));c.SetAtomPosition(i,(x,y,0))
    m.GetConformer();Chem.AssignStereochemistry(m,cleanIt=True);put(k0,m)
REL={'same':('identical compounds','같은 화합물'),'en':('enantiomers','거울상 이성질체'),'dia':('diastereomers','부분입체 이성질체'),'con':('constitutional isomers','구조 이성질체')}
for r in rows:
    if r[0]=='N':
        _,t,s,n,w1,w2,w3,h,ex=r;a=sm[n];q=f'Which structure is {n}?';ko=f'{n}의 구조는 무엇일까요?'
        if w1 in('ISO','TAR'):
            base=Chem.MolFromSmiles(a);flat=Chem.Mol(base)
            iso={Chem.MolToSmiles(x) for x in EnumerateStereoisomers(Chem.MolFromSmiles(Chem.MolToSmiles(base,isomericSmiles=False)),options=StereoEnumerationOptions(unique=True))}
            me=Chem.CanonSmiles(a);iso.discard(me);iso=list(iso)
            if w1=='TAR':iso.append(Chem.CanonSmiles(sm.get('x','') or 'O=C(O)C(O)CC(=O)O'))
            def nmof(x):
                m=Chem.MolFromSmiles(x);from rdkit.Chem import rdCIPLabeler;rdCIPLabeler.AssignCIPLabels(m);return m
            num={'(2R,3S)-3-chlorobutan-2-ol':('OCc','C2','C3')}
            opts=[('§'+S(a),'§'+S(a),'')]
            # 번호순 R/S: 이름과 같은 순서로 읽도록 OPSIN 이름을 되짚음
            lb=n[n.index('(')+1:n.index(')')].split(',');nums=[x[:-1] for x in lb];alln=[]
            import itertools
            combos=[''.join(x) for x in itertools.product('RS',repeat=len(nums))];names=['('+','.join(a_+b_ for a_,b_ in zip(nums,c))+')'+n[n.index(')')+1:] for c in combos]
            back={Chem.CanonSmiles(z):y for y,z in zip(names,py2opsin(names)) if z}
            for x in iso:
                y=back.get(x);why=f'이 그림은 {y[:y.index(")")+1]}이에요.' if y else 'C3의 OH가 없어요. 다른 화합물이에요.'
                if w1=='TAR' and y and len({y[2],y[5]})==2:why='한쪽은 R, 다른 쪽은 S인 meso 화합물이에요.'
                opts.append(('§'+S(x),'§'+S(x),why))
            if len(opts)!=4:bad.append((n,'입체 보기',len(opts)))
        else:
            opts=[('§'+S(a),'§'+S(a),'')]
            for w in(w1,w2,w3):opts.append(('§'+S(sm[w]),'§'+S(sm[w]),f'이 그림의 이름은 {w}이에요.'))
        choice(t,s,q,ko,opts,h,ex)
    elif r[0]=='Q':
        _,t,s,a,rel,h=r;A=Chem.CanonSmiles(a);iso=[Chem.MolToSmiles(x) for x in EnumerateStereoisomers(Chem.MolFromSmiles(Chem.MolToSmiles(Chem.MolFromSmiles(a),isomericSmiles=False)),options=StereoEnumerationOptions(unique=True))]
        m=Chem.MolFromSmiles(a)
        for x in m.GetAtoms():
            if x.GetChiralTag()!=Chem.ChiralType.CHI_UNSPECIFIED:x.InvertChirality()
        mi=Chem.MolToSmiles(m,canonical=True);mi=Chem.CanonSmiles(mi)
        if rel=='same':b=A
        elif rel=='en':b=mi;assert mi!=A,a
        else:
            c=[x for x in iso if x not in(A,mi)];
            if rel=='ez':c=[x for x in c if lab(x)==lab(A)] or c
            b=c[0]
        k1,k2=kek(A),kek(b);coord(k1);key=k2+'~2';i=Chem.MolFromSmiles(k2)
        rs=Chem.MolToSmiles(i,doRandom=True);rot(key,rs,flip=rel=='same')
        # 돌려 그린 그림이 정말 그 분자인지 그림에서 되읽어 확인
        a0,xy,bs=XY[key].split('|');rw=Chem.RWMol();cf=Chem.Conformer(len(a0.split()));xs=list(map(int,xy.split(',')))
        for j,z in enumerate(a0.split()):rw.AddAtom(Chem.Atom(re.match('[A-Z][a-z]?',z)[0]));cf.SetAtomPosition(j,(xs[2*j]/20,-xs[2*j+1]/20,0))
        dirs=[]
        for z in bs.split():
            p,o,q=re.match(r'(\d+)(.)(\d+)',z).groups();rw.AddBond(int(p),int(q),{'=':Chem.BondType.DOUBLE,'#':Chem.BondType.TRIPLE}.get(o,Chem.BondType.SINGLE));dirs.append(o)
        rw.AddConformer(cf);mm=rw.GetMol()
        for z,o in zip(mm.GetBonds(),dirs):
            if o=='^':z.SetBondDir(Chem.BondDir.BEGINWEDGE)
            if o=='v':z.SetBondDir(Chem.BondDir.BEGINDASH)
        Chem.SanitizeMol(mm);Chem.AssignChiralTypesFromBondDirs(mm);Chem.SetDoubleBondNeighborDirections(mm,mm.GetConformer());Chem.AssignStereochemistry(mm,cleanIt=True,force=True)
        if Chem.CanonSmiles(Chem.MolToSmiles(mm))!=Chem.CanonSmiles(b):bad.append(('그림 되읽기',b,Chem.MolToSmiles(mm)))
        R0='dia' if rel=='ez' else rel;la,lb_=lab(A),lab(b)
        why={'same':'두 그림을 겹치면 완전히 같지 않아요.','en':'모든 중심이 반대가 되어야 거울상이에요.' if R0!='en' else '','dia':'부분입체 이성질체는 중심 가운데 일부만 달라요.','con':'원자가 이어진 순서는 두 그림이 같아요.'}
        if R0=='same':why['en']='거울상처럼 보이지만 돌리면 그대로 겹쳐요.'
        ex={'same':'한쪽을 돌리면 다른 쪽과 그대로 겹쳐요. 각 중심의 R과 S도 같아요.','en':'원자의 연결은 같고 모든 카이랄 중심의 R과 S가 반대예요. 서로 거울상이면서 겹치지 않아요.','dia':'원자의 연결은 같지만 일부 중심만 달라요. 거울상이 아닌 입체 이성질체예요.'}[R0]
        if R0=='same' and mi==A:ex='이 분자에는 거울면이 있어서 거울상이 자기 자신이에요. 그림을 돌리면 그대로 겹쳐요.'
        if rel=='ez':ex='카이랄 중심은 같고 이중결합의 모양만 cis와 trans로 달라요. 거울상이 아닌 입체 이성질체이니 부분입체 이성질체예요.'
        choice(t,s,'What is the relationship between these two structures?','두 구조는 서로 어떤 관계일까요?',[(*REL[R0],'')]+[(*REL[z],why[z]) for z in REL if z!=R0],h,ex,['그림을 돌리지 말고 각 중심의 R과 S를 정해 비교하면 확실해요.'],m2=[k1,key])
    elif r[0]=='W':
        _,t,s,en,ko,a,w1,w2,w3,h,ex=r;W=[x.split('~') for x in(w1,w2,w3)];choice(t,s,en,ko,[('§'+S(a),'§'+S(a),'')]+[('§'+S(x),'§'+S(x),y) for x,y in W],h,ex)
    elif r[0]=='M':
        _,t,s,a,pp,extra,ex=r;P=[x.split('=>') for x in pp.split(';;')];R=[x for x,_ in P];Y=['§'+S(y) for _,y in P]+['§'+S(extra)];ix=list(range(4));random.shuffle(ix)
        add(t,{'s':int(s),'t':'match','q':'Match each set of conditions with its major product. One product is left over.','ko':'조건마다 주생성물을 짝지으세요. 하나는 남아요.','m':S(a),'l':R,'r':[Y[i] for i in ix],'a':[ix.index(i) for i in range(3)],'h':'가장 확실한 짝부터 맞추면 나머지가 쉬워져요.','k':ex,'e':sent(ex)})
for l in open('g/f6.txt'):
    _,t,s,rg,pr,a,w1,w2,w3,h,ex=l.rstrip('\n').split('|');W=[x.split('~') for x in(w1,w2,w3)]
    choice(t,s,'Which starting material gives this product?','이 생성물을 주는 출발 물질은 무엇일까요?',[('§'+S(a),'§'+S(a),'')]+[('§'+S(x),'§'+S(x),y) for x,y in W],h,ex,rx=['?',rg,S(pr)])
print('못 쓰는 것',bad)
def hp(x):
    if isinstance(x,str):return x if x.startswith('§') else re.sub(r'(?<![A-Za-z0-9)\]])H\+','H⁺',x)
    if isinstance(x,list):return [hp(y) for y in x]
    if isinstance(x,dict):return {k:hp(v) for k,v in x.items()}
    return x
Q={t:[{k:(v if k in('id','m','f','g') else hp(v)) for k,v in o.items()} for o in L] for t,L in Q.items()}
json.dump({'Q':Q,'XY':XY},open('new.json','w'),ensure_ascii=False)
from collections import Counter
print(sum(map(len,Q.values())),{t:len(v) for t,v in Q.items()},Counter(o['t'] for v in Q.values() for o in v),'구조',len(XY))
