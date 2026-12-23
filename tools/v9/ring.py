from rdkit import Chem
from rdkit.Chem import AllChem
import numpy as np,re
def face(s):
    m=Chem.AddHs(Chem.MolFromSmiles(s));AllChem.EmbedMolecule(m,randomSeed=1);X=m.GetConformer().GetPositions();out=[]
    for r in m.GetRingInfo().AtomRings():
        if len(r)<3:continue
        P=X[list(r)];c=P.mean(0);u,_,v=np.linalg.svd(P-c);n=v[2];R=[]
        for i in r:
            a=m.GetAtomWithIdx(i)
            for b in a.GetNeighbors():
                if b.GetIdx() in r or b.GetAtomicNum()==1 and b.GetIsotope()==0:continue
                R.append((i,b.GetSymbol()+str(b.GetIdx()),'위' if (X[b.GetIdx()]-X[i])@n>0 else '아래'))
        out.append([(x[1],x[2]) for x in R if m.GetAtomWithIdx(x[0]).GetChiralTag()!=Chem.ChiralType.CHI_UNSPECIFIED])
    return out
import sys
for f in('g/p1.txt','g/p2.txt','g/p3.txt','g/f5.txt','g/f3.txt'):
    for l in open(f):
        p=l.split('|')
        for x in re.findall(r'(?<![\w])[A-Za-z0-9@\[\]()=#+\-/\\]*@[A-Za-z0-9@\[\]()=#+\-/\\]*',l):
            try:
                if re.search(r'\d',x.replace('@','')) and Chem.MolFromSmiles(x):print(f[2:4],x,face(x),l[l.find(x)+len(x):][:38].replace('\n','') )
            except Exception as e:print('ERR',x,e)
