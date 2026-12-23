import json,re,sys
from rdkit import Chem,RDLogger
from rdkit.Chem import AllChem,rdDepictor
from rdkit.Geometry import Point3D
RDLogger.DisableLog('rdApp.*');rdDepictor.SetPreferCoordGen(True)
NM,FM=json.load(open('db0.json'))
for k in['H-C≡N','S=O']:FM.pop(k,None)
FM.update({'HO-':'[OH-]','CH3O-':'C[O-]','CH3CH2O-':'CC[O-]','NaOCH3':'C[O-]','NaOCH2CH3':'CC[O-]','NaOEt':'CC[O-]','NaOMe':'C[O-]','t-BuOK':'CC(C)(C)[O-]','KOC(CH3)3':'CC(C)(C)[O-]','CH3COO-':'CC(=O)[O-]','CH3CO2-':'CC(=O)[O-]','HC≡C-':'C#[C-]','NH4+':'[NH4+]','H3O+':'[OH3+]','CH3+':'[CH3+]','(CH3)3C+':'C[C+](C)C','NH2-':'[NH2-]','CH3MgBr':'C[Mg]Br','C6H6':'c1ccccc1','PhOH':'Oc1ccccc1','BF3':'FB(F)F','H2SO4':'OS(=O)(=O)O','CH3S-':'C[S-]'})
NM.update({'acetate':'CC(=O)[O-]','methoxide':'C[O-]','ethoxide':'CC[O-]','tert-butoxide':'CC(C)(C)[O-]','phenoxide':'[O-]c1ccccc1','hydroxide':'[OH-]','hydronium':'[OH3+]'})
app=json.load(open('/tmp/apptext.json'))
S=set(NM.values())|set(FM.values())
def walk(o):
    if isinstance(o,str):yield o
    elif isinstance(o,dict):
        for v in o.values():yield from walk(v)
    elif isinstance(o,list):
        for v in o:yield from walk(v)
extra=set()
for x in [*walk(app),*walk(json.load(open('pub.json'))),*(open('extra.smi').read().split() if __import__('os').path.exists('extra.smi') else [])]:
    y=x.split('!')[0].lstrip('~+').split('::')[0]
    if len(y)<90 and re.fullmatch(r'[A-Za-z0-9@+\-\[\]()=#/\\%.*]+',y) and re.search(r'[@/\\c\[]',y.replace('Cl','')) and not re.fullmatch(r'[a-z(][a-z()-]*',y):
        m=Chem.MolFromSmiles(y)
        if m and m.GetNumAtoms()>1 and '[H]' not in y:extra.add(y)
S|=extra;out={};bad=0
for s in sorted(S):
    m=Chem.MolFromSmiles(s)
    if m is None or '.' in s:bad+=1;continue
    try:Chem.Kekulize(m,clearAromaticFlags=True)
    except Exception:bad+=1;continue
    # 입체 수소는 숨기고 쐐기만
    rdDepictor.Compute2DCoords(m)
    try:rdDepictor.StraightenDepiction(m)
    except Exception:pass
    m2=Chem.Mol(m);Chem.WedgeMolBonds(m2,m2.GetConformer());c=m2.GetConformer()
    at=[];xy=[];
    for a in m2.GetAtoms():
        p=c.GetAtomPosition(a.GetIdx());h=a.GetTotalNumHs();q=a.GetFormalCharge()
        at.append(a.GetSymbol()+(str(h) if h else '')+('+' if q>0 else '-' if q<0 else '')+('.' if a.GetNumRadicalElectrons() else ''));xy+=[round(p.x*20),round(-p.y*20)]
    b=''
    for x in m2.GetBonds():
        i,j=x.GetBeginAtomIdx(),x.GetEndAtomIdx();o={1:'-',2:'=',3:'#'}[int(x.GetBondTypeAsDouble())]
        d=x.GetBondDir()
        if d==Chem.BondDir.BEGINWEDGE:o='^'
        elif d==Chem.BondDir.BEGINDASH:o='v'
        b+=f'{i}{o}{j} '
    out[s]=[' '.join(at),xy,b.strip()]
print(len(out),'못함',bad,'내용',len(extra))
js="'use strict';\n// 물질 이름과 축약식 → 구조. tools/mkdb.py가 만듦(이름은 OPSIN, 좌표는 RDKit)\n"
keys=list(out);ix={k:i for i,k in enumerate(keys)}
js+='const XYK='+json.dumps(keys,separators=(',',':'),ensure_ascii=False)+';\nconst XYV='+json.dumps(['|'.join([a,','.join(map(str,xy)),b]) for a,xy,b in out.values()],separators=(',',':'))+';\n'
js+='const NAMEX='+json.dumps({k:ix[v] for k,v in {**NM,**FM}.items() if v in ix},separators=(',',':'),ensure_ascii=False)+';\n'
open('/home/claude/app/db.js','w').write(js);print(len(js)//1024,'KB')
