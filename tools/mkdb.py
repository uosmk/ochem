import json,re,collections,warnings,os,sys
warnings.filterwarnings('ignore')
from cond import cond
from rdkit import Chem,RDLogger
from rdkit.Chem import AllChem,rdDepictor
from rdkit.Chem.rdMolDescriptors import CalcMolFormula
RDLogger.DisableLog('rdApp.*');rdDepictor.SetPreferCoordGen(True)
def walk(o):
    if isinstance(o,str):yield o
    elif isinstance(o,dict):
        for v in o.values():yield from walk(v)
    elif isinstance(o,list):
        for v in o:yield from walk(v)
T=[x.replace('*','').replace('–','-') for x in [*walk(json.load(open('pub.json'))),*walk(json.load(open('/tmp/apptext.json')))]]
ALL=' \n '.join(T)
# 이름
D=json.load(open('names.json'));words=collections.Counter(re.findall(r"(?<![A-Za-z\d(])[\w(\[][\w,'()\[\]-]*",ALL))
low=collections.Counter()
for k,v in words.items():low[k.strip('.,').lower() if k[:1].isupper() and not re.match(r'\(?\d*[RSEZN]\b',k) else k.strip('.,')]+=v
BADN=set('carbon oxygen nitrogen hydrogen sodium lithium mercury phosphorus sulfur potassium boron bromide chloride iodide fluoride hydride acetylide bromonium chloronium mercurinium carbonate phosphate isocyanate methyl ketone,methyl ether,silyl ether,oxonium,phosphonium,ammonium,cyanide,azide,tosylate,oxaphosphetane'.replace(',',' ').split())|{'methyl ketone','methyl ether','silyl ether','methyl ester','ethyl ester','ethyl ether','phenyl ether','imidazolium','malonate','acetoacetate','oxide','peroxide','magnesium','zinc','iron','palladium','platinum','nickel','copper','chromium','aluminum','silver','ozonide','polyethylene','sulfide','disulfide','sulfone','urethane','carbamate','thiol','amide','imine','oxime','hydrazone','silane','nitrile','ester','enamine'}
NM={}
for n,(s,f,c) in D.items():
    n0=n
    if n.startswith('(') and n.endswith(')') and n.count('(')==1:n=n[1:-1]
    if n in BADN or len(n)<5 or n in('thane',):continue
    if ' ' in n:
        if n.lower() not in ALL.lower():continue
    elif low[n]==0 and low[n0]==0:continue
    m=Chem.MolFromSmiles(s)
    if m is None or m.GetNumHeavyAtoms()>16 or m.GetNumHeavyAtoms()<2 and n not in('methane','ammonia','water'):continue
    NM[n]=s
# 첫 글자가 잘린 이름 빼기: 앞에 글자를 붙인 낱말이 더 흔하면 잘린 것
for n in list(NM):
    if re.match(r'[a-z]',n) and ' ' not in n:
        q=len(re.findall(r'[A-Za-z]'+re.escape(n),ALL));r=len(re.findall(r'(?<![A-Za-z\d,-])'+re.escape(n),ALL))
        if r==0:del NM[n]
EX={'acetone':'CC(C)=O','DMSO':'CS(C)=O','DMF':'CN(C)C=O','THF':'C1CCOC1','NBS':'O=C1CCC(=O)N1Br','PCC':None,'mCPBA':'O=C(OO)c1cccc(Cl)c1','glucose':'OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O','aspirin':'CC(=O)Oc1ccccc1C(=O)O','ibuprofen':'CC(C)Cc1ccc(C(C)C(=O)O)cc1','caffeine':'Cn1c(=O)c2c(ncn2C)n(C)c1=O'}
for k,v in EX.items():
    if v:NM[k]=v
# 축약식
FM={}
for m in re.finditer(r"(?<![A-Za-z\d(=≡#.-])(?:\([A-Z][A-Za-z\d()]*\)\d?|H\d?|[A-Z])[A-Za-z\d()=≡#-]*",ALL):
    x=m[0].rstrip('-=')
    while x and x.count('(')<x.count(')') and x[-1]==')':x=x[:-1]
    x=x.rstrip('-=');
    if x in FM or len(x)<3 or not re.search(r'C|N|O',x) or re.search(r'[a-z]{3}',x):continue
    s=cond(x);FM[x]=s
FM={k:v for k,v in FM.items() if v and Chem.MolFromSmiles(v).GetNumHeavyAtoms()>=1 and Chem.MolFromSmiles(v).GetNumHeavyAtoms()<=16}
print('이름',len(NM),'식',len(FM));print(list(FM.items())[:60])
json.dump([NM,FM],open('db0.json','w'),ensure_ascii=False)
