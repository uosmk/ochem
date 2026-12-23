import sys,itertools
from rdkit import Chem
from rdkit.Chem import AllChem
from rdkit.Chem.rdMolDescriptors import CalcMolFormula as F
from collections import Counter
from rdkit import RDLogger;RDLogger.DisableLog('rdApp.*')
import re
def fm(s):
    m=Chem.AddHs(Chem.MolFromSmiles(s));return Counter(a.GetSymbol() for a in m.GetAtoms())
def cs(s):return Chem.CanonSmiles(s)
def P(x):
    return Counter({a:int(n or 1) for a,n in re.findall(r'([A-Z][a-z]?)(\d*)',x)})
def delta(d,a,b):
    A=fm(a);
    for s,x in re.findall(r'([+-])([A-Za-z0-9]+)',d):
        for k,v in P(x).items():A[k]+=v if s=='+' else -v
    return +A==+fm(b)
if __name__=='__main__':
    n=0
    for f in sys.argv[1:]:
        for l in open(f):
            l=l.rstrip('\n')
            if not l:continue
            if l[0]=='#':_,mac,d=(l+' ').split(' ',2);d=d.strip();continue
            p=l.split('|');n+=1
            if len(p)!=9:print('칸 수',len(p),l[:60]);continue
            try:
                a=cs(p[3]);w=[cs(x.split('~')[0]) for x in p[4:7]];cs(p[1])
            except Exception as e:print('SMILES',l[:80]);continue
            if len({a,*w})<4:print('같은 보기',l[:90])
            if d and d!='-' and not delta(d,p[1],p[3]):print('원자 수',d,l[:80])
    print(n)
