# 문제은행 글 다듬기: 상투 문장 빼기, 섞인 낱말 고치기, 맞춤법, "학생이 하는 실수" 말 빼기
import re
from rdkit import Chem,RDLogger
RDLogger.DisableLog('rdApp.*')
MAP=[('이소propyl','isopropyl'),('이소butylene','isobutylene'),('이소butyl','isobutyl'),('역aldol','retro-aldol'),('비enolization','enol이 될 수 없는'),('염화vinyl','vinyl chloride'),('염화thio닐','thionyl chloride'),('염화sodium','sodium chloride'),('염화alkyl','alkyl chloride'),('dimethyl폼amide','dimethylformamide'),('폼amide','formamide'),('포름amide','formamide'),('포름aldehyde','formaldehyde'),('cyclo프로phenyl','cyclopropenyl'),('살리실aldehyde','salicylaldehyde'),('디coupling','decoupling'),('탈amination','deamination'),('탄산수소sodium','sodium bicarbonate'),('만델로nitrile','mandelonitrile'),('핵spin','핵의 스핀'),('바이aryl','biaryl'),('과alkylation','여러 번 alkylation'),('일anti','anti'),('수소화sodium','sodium hydride'),('수산화sodium','sodium hydroxide'),('삼fluorination','trifluoride'),('중수소화','D로 바꾼'),('아지도','azido'),('호모chirality','homochirality'),('호모chiral','homochiral'),('하이퍼conjugation','hyperconjugation'),('탈sulfonation','desulfonation'),('탈carbonyl','decarbonylation'),('이웃methyl','이웃 methyl'),('유기boronic','organoboronic'),('cyano보로hydride','cyanoborohydride'),('보로hydride','borohydride'),('반ester','half-ester'),('나머지methyl','나머지 methyl'),('S-아데노실methionine','S-adenosylmethionine'),('S-아데노실호모cysteine','S-adenosylhomocysteine'),('삼bromination','tribromination'),('헤미ketal','hemiketal'),('프로파diene','propadiene'),('탈methylation','demethylation'),('탈alkylation','dealkylation'),('중hydride','deuteride'),('일halogenation','monohalogenation'),('이sodium','disodium'),('이alkylation','두 번 alkylation'),('유기halide','organohalide'),('유기borane','organoborane'),('옥시phosphonium','oxyphosphonium'),('에스트라diol','estradiol'),('수소화알루미늄lithium','lithium aluminum hydride'),('삼halogenation','trihalogenation'),('비meso','meso가 아닌'),('비halogen','halogen이 아닌'),('분halo','분할로'),('발ergonic','exergonic'),('무수acetic','acetic anhydride'),('다리head','bridgehead'),('네트work','그물'),('과산화carboxylic','peroxycarboxylic'),('과manganese산','과망간산'),('과iodine산sodium','sodium periodate'),('과iodine산','periodic acid'),('계피aldehyde','cinnamaldehyde'),('카보nitrile','carbonitrile'),('아니스aldehyde','anisaldehyde'),('oxabenzo노르보르나diene','oxabenzonorbornadiene'),('폼일','formyl'),('운데카tetraene','undecatetraene'),('삼bromophenol','tribromophenol'),('삼bromoaniline','tribromoaniline'),('pyrrole리디노','pyrrolidino'),('phenyl렌diamine','phenylenediamine'),('말로노nitrile','malononitrile'),('cyclohexyl리덴','cyclohexylidene'),('글루코pyranose','glucopyranose'),('하이드록사이드','hydroxide'),('프로톤화','양성자화'),('벤치마크','기준'),('초강염기','아주 센 염기'),('치명적 오류','틀린 곳'),('영향력 최고','가장 큰'),('mercury ion','mercurinium ion'),('비공유쌍','비공유 전자쌍')]
DROP=re.compile(r"핵심 분석\]|바닥을 결정|함께 묶어 기억|어떻게 맞물리는지|모든 성질의 뿌리|중간고사|시험 함정|시험에서는|시험 신호|속지 않으려면 IUPAC|표처럼 익혀 두면|습관이 |복합 문제에서 가장|검산해요\.?$")
def bat(w): # 받침 여부
    c=w[-1]
    if '가'<=c<='힣':return (ord(c)-0xAC00)%28>0
    if c.isdigit():return c in '013678'
    return None
END={'앞섭니다':'앞서요','얻습니다':'얻어요','맞습니다':'맞아요','띱니다':'띠어요','작아집니다':'작아져요','나타났습니다':'나타났어요','나타납니다':'나타나요','남습니다':'남아요','커집니다':'커져요','떨어집니다':'떨어져요','있습니다':'있어요','않습니다':'않아요','높습니다':'높아요','가깝습니다':'가까워요','같습니다':'같아요','합니다':'해요','됩니다':'돼요','만듭니다':'만들어요','보입니다':'보여요','아닙니다':'아니에요','큽니다':'커요','향합니다':'향해요','가집니다':'가져요','나타냅니다':'나타내요','낮아집니다':'낮아져요','다릅니다':'달라요','바뀝니다':'바뀌어요','생깁니다':'생겨요','만들어집니다':'만들어져요','느껴집니다':'느껴져요','냅니다':'내요','멈춥니다':'멈춰요','바꿉니다':'바꿔요','고릅니다':'골라요','매깁니다':'매겨요','쓰입니다':'쓰여요','부릅니다':'불러요','일어납니다':'일어나요'}
ENDR=re.compile('|'.join(sorted((k for k in END),key=len,reverse=True)))
def soft(s):
    s=ENDR.sub(lambda m:END[m[0]],s);return re.sub(r'(.)입니다',lambda m:m[1]+('이에요' if bat(m[1])!=False else '예요'),s)
def clean(s,ko=True):
    if not isinstance(s,str) or not s:return s
    s=nosm(soft(s)).replace('σ(σ)','σ').replace('π(π)','π')
    for a,b in MAP:s=s.replace(a,b)
    s=re.sub(r'\bdi중수소(?=[a-z])','dideuterio',s);s=re.sub(r'중수소(?=[a-z])','deuterio',s)
    s=re.sub(r'\s*\(McMurry[^()]*\)','',s);s=re.sub(r"McMurry(?: 교과서)?(?: 10판)?(?:과 시험)?(?: 기준으?로?| 표 [\d.]+ 기준| 10판에서는| ΔH°hyd 기준)[:,]? ?",'',s)
    s=re.sub(r'(?:대표 )?교과서(?:적| 대표)? ?','대표 ',s).replace('대표 대표','대표');s=s.replace('100% ','').replace('절대 ','').replace('실수 없이 ','').replace('실수예요. ','경우예요. ')
    s=re.sub(r'(요)\)(예요|이에요)',r'\1)',s);s=re.sub(r'(이에요|예요) (\([^()]*\))(예요|이에요)',r'\1 \2',s)
    # "비공유쌍 (예: NH3)예요" → "비공유쌍이에요 (예: NH3)"
    s=re.sub(r'([가-힣])( ?)(\((?:예|즉|단|주의|참고)[:,]? ?[^()]*(?:\([^()]*\)[^()]*)*\))(예요|이에요)',lambda m:m[1]+('이에요' if bat(m[1]) else '예요')+' '+m[3],s)
    s=re.sub(r'!\s*(\([^()]*\))(예요|이에요)',r'! \1',s)
    s=re.sub(r'(\d)(예요|이에요)',lambda m:m[1]+('이에요' if bat(m[1]) else '예요'),s)
    s=re.sub(r'한 학생이 (.*?)라고 했어요',r'누군가 \1라고 했어요',s)
    def jo(m):
        w=re.sub(r'\([^()]*\)$','',m[1]).rstrip(')') or m[1];v=bool(re.search(r'(acid|ate|ide|ether|er|or|y|[aeiou2459])$',w,re.I)) and not re.search(r'(ane|ene|yne|one|ine|ole|ile)$',w,re.I);b=bat(w)
        if b is not None:v=not b
        A,B={'은(는)':('은','는'),'을(를)':('을','를'),'이(가)':('이','가'),'와(과)':('과','와'),'과(와)':('과','와')}[m[2]];return m[1]+(B if v else A)
    s=re.sub(r'(\S+)(은\(는\)|을\(를\)|이\(가\)|와\(과\)|과\(와\))',jo,s)
    if '핵심 분석]' in s:return ''
    s=re.sub(r'맥머리(?: 표)? ?(?:값|기준)?(?:을 써서|으로|을 이용해)? ?','',s)
    s=re.sub(r'그리고 McMurry 10판의 결합 규칙을 차근차근','결합 규칙을 차근차근',s)
    s=re.sub(r"McMurry(?:'s)? ?(?:§[\d.]+(?: 및 §[\d.]+)?에서 강조하는|§[\d.]+의|10\.7에 나오는|1\.12 관점에서 보면,|[\d.]+절 표에 나오는|에 자주 등장해요|규칙:|핵심 표 암기 1번:|상호작용 4대 숫자:|5대 기준:|대표 실전 합성!|(?:Table|Fig) [\d.]+(?:에서|에 나오는|의|:)?|표 [\d.]+의|표의)? ?",'',s)
    return s.strip()
EDIT={'08-71':dict(q='Tap the bridging oxygen atom of the acid anhydride in acetic anhydride.'),'P20-34':dict(ko='그림의 alkene에서 양쪽 C=C 탄소에 각각 붙은 CIP 1순위 원자 2개를 누르세요.'),'22-55':dict(q='Tap the more electron-rich alkene carbons of the diene shown that react first with 1 eq mCPBA.',ko='그림의 diene에 mCPBA 1당량만 넣을 때 먼저 epoxide가 되는 두 탄소를 누르세요.'),'22-73':dict(q='Tap the two carbons of the diene shown that are hydrogenated first with 1 eq H2, Pd/C.',ko='그림의 diene에 H2 1당량과 Pd/C를 넣을 때 먼저 수소가 붙는 두 탄소를 누르세요.'),'07-74':dict(ko='그림의 분자에서 carbonyl group과 공명하지 못해 lone pair가 한자리에 묶인 질소를 누르세요.'),'07-61':dict(k='allyl cation의 +는 양 끝 탄소가 나눠 가져요. 가운데 탄소에는 오지 않아요.',e=['CH2=CH–CH2⁺에서 이중결합을 빈자리 쪽으로 한 칸 옮기면 ⁺CH2–CH=CH2가 돼요.','두 그림에서 +가 있던 자리는 양 끝 탄소예요. 실제로는 반씩 나눠 가져요.']),'07-75':dict(h='산소의 lone pair가 이중결합을 한 칸 밀어요.',k='lone pair, 단일결합, 이중결합 순서로 놓이면 끝 탄소가 −를 받아요.',e=['산소의 lone pair가 내려와 C=O를 만들어요.','그 탄소의 이중결합 전자는 맨 끝 CH2로 밀려가요.','그래서 산소는 +, 끝 CH2는 −가 돼요.']),'P20-31':dict(k='H는 H가 많은 CH2로 가고, +는 더 많이 붙은 탄소에 생겨요.',e=['CH2 쪽에 H가 붙으면 옆 탄소에 methyl, ethyl, 새 CH3가 달려 3차 carbocation이 돼요.','반대로 붙으면 1차라 훨씬 불편해요. 그래서 3차로 가는 언덕이 낮아요.']),'22-54':dict(k='염기 조건은 SN2라 덜 붐비는 탄소를 공격해요.',e=['epoxide의 두 탄소 가운데 하나는 methyl이 붙어 붐비고, 하나는 H가 있어요.','CH3O⁻는 H가 있는 쪽을 뒤에서 공격해요. 산 조건이라면 반대로 붐비는 쪽이에요.']),'24-94':dict(h='NaNH2는 삼중결합 끝의 H를 떼요.',k='끝 alkyne의 H만 pKa 25라 NaNH2가 뗄 수 있어요.',e=['NaNH2가 맨 끝 탄소의 H를 떼어 acetylide가 돼요.','D2O를 넣으면 그 자리에 D가 붙어요.']),'25-54':dict(h='Br radical은 3차 H를 훨씬 좋아해요.',k='bromination은 3차, 2차, 1차 순서로 아주 까다롭게 골라요.',e=['가운데 탄소는 이웃 탄소가 셋이고 H가 하나예요. 3차예요.','3차 radical이 가장 편해서 그 자리의 H가 떨어지고 Br이 붙어요.']),'25-74':dict(k='ROOR이 있으면 Br이 먼저 붙어서 자리가 반대가 돼요.',e=['Br radical이 H가 있는 이중결합 탄소에 먼저 붙어요.','그러면 methyl이 있는 탄소에 3차 radical이 남아 편해요. 그 자리에 H가 붙어 끝나요.']),'02-10':dict(q='In the skeletal drawing of CH3CH2CH2OH, how many carbon atoms are there?',ko='CH3CH2CH2OH의 골격 그림에서 탄소는 몇 개일까요?'),
'12-83':dict(q='What is the relationship between (2R,3S)-2-chloro-3-methylpentane and (2S,3S)-2-chloro-3-methylpentane?'),
'P12-40':dict(ko="'anti 형태의 (2R,3S)-2,3-dibromobutane Newman 투영식에는 대칭면이 안 보이므로 이 분자는 chiral이다'라는 주장이 있어요. 형태 회전과 대칭성(반전 중심 또는 가리움 대칭면)을 이용해 이 주장이 왜 틀렸는지 설명하세요."),
'P16-03':dict(q='A curved arrow is drawn from H+ to the oxygen lone pair of H2O. What is wrong?',ko='H+에서 물(H2O)의 산소 비공유 전자쌍 쪽으로 굽은 화살표를 그렸어요. 무엇이 틀렸나요?'),
'20-111':dict(q='A compound has molecular formula C7H8O (IHD = 4). With six or more carbons, which structural feature does IHD = 4 suggest?',ko='분자식 C7H8O(불포화도 4)인 화합물이 있어요. 탄소가 6개 이상이고 불포화도가 4이면 어떤 구조를 떠올릴 수 있나요?'),
'P20-04':dict(q='A chiral catalyst is added to an exergonic reaction (ΔG° = −25 kJ/mol). Which quantity can the catalyst change?'),
'26-91':dict(q='1-Bromo-3-chloropropane is treated with 1 equiv Mg in THF, then D2O. Major product?'),
'P28-26':dict(q='What is wrong in: 2-Propanol → 1) PBr3, 2) NaC≡CH/DMSO → 3-methyl-1-butyne?',ko='2-propanol → 1) PBr3, 2) NaC≡CH/DMSO → 3-methyl-1-butyne. 어디가 틀렸나요?'),
'34-22':dict(q='Which mass loss in the MS of an alcohol corresponds to dehydration (loss of H2O)?',ko='alcohol의 질량 스펙트럼에서 탈수(물 분자 손실) 피크는 M+에서 얼마를 뺀 값인가요?'),
'34-63':dict(q='Why do primary alcohols (R-CH2OH) produce a strong m/z = 31 fragment in EI-MS?',ko='1차 alcohol(R-CH2OH)의 EI-MS에서 m/z = 31 조각 이온이 강하게 나타나는 이유는?')}
def deep(v):
    if isinstance(v,str):return clean(v) if re.search('[가-힣]',v) else v
    if isinstance(v,list):return [deep(x) for x in v]
    if isinstance(v,dict):return {k:deep(x) for k,x in v.items()}
    return v
SM=[]
def _sm(c):
    c=c.strip()
    if c in('PCC','DCC','NBS','NCS') or not re.search(r'CC|=|#|c1|C\(',c) or 'H' in c or re.search(r'[^A-Za-z0-9=#()\[\]@/\\+-]',c):return False
    m=Chem.MolFromSmiles(c);return bool(m and m.GetNumAtoms()>=3)
def nosm(s):
    # 사람이 읽는 글에 섞인 컴퓨터용 표기(SMILES)를 뺌
    i=0
    while i<len(s):
        if s[i]=='(' :
            d=0
            for j in range(i,len(s)):
                d+=(s[j]=='(')-(s[j]==')')
                if d==0:break
            if d==0:
                c=s[i+1:j]
                if _sm(c):s=s[:i].rstrip()+s[j+1:];continue
                a=c.split(', ',1)
                if len(a)==2 and _sm(a[0]):s=s[:i]+'('+a[1]+')'+s[j+1:]
        i+=1
    return s
def polish(F):
    n=d=0
    for t in F:
        for o in F[t]:
            for k in('q','ko'):
                y=nosm(o[k])
                if y!=o[k]:SM.append((o['id'],o[k],y));o[k]=y
            if o['id'] in EDIT:o.update(EDIT[o['id']])
            o['q']=re.sub(r"(?:,? )?(?:according to|per) McMurry(?:'s)?[^,?.]*",'',o['q'])
            o['ko']=re.sub(r'McMurry(?: 교과서| 교재)?(?: 표 [\d.]+)?(?: 기준으로| 기준)? ?(?:\d+판의 )?','',o['ko'])
            for k in('ko','h','k'):
                if o.get(k):
                    y=clean(o[k]);n+=y!=o[k];o[k]=y
            for x in o.get('o',[]):
                for i in(1,2):
                    if len(x)>i and x[i]:
                        y=clean(x[i]);n+=y!=x[i];x[i]=y
            for k,v in list(o.items()):
                if k not in('q','ko','h','k','o','e','id','t'):o[k]=deep(v)
            if o.get('e'):
                L=[clean(re.sub(r'^\[[^\]]*McMurry[^\]]*\]\s*','',x)) for x in o['e'] if not DROP.search(x)];d+=len(o['e'])-len(L);o['e']=[x for x in L if x] or ([o['k']] if o.get('k') else [])
    print('글 다듬음',n,'상투 문장 뺌',d)
