from rdkit import Chem
from rdkit.Chem import AllChem
import numpy as np
def face(s):
    m=Chem.AddHs(Chem.MolFromSmiles(s));AllChem.EmbedMolecule(m,randomSeed=1);X=m.GetConformer().GetPositions();r=max(m.GetRingInfo().AtomRings(),key=len)
    P=X[list(r)];c=P.mean(0);n=np.linalg.svd(P-c)[2][2];R=[]
    for i in r:
        a=m.GetAtomWithIdx(i);b=[x.GetIdx() for x in a.GetNeighbors() if x.GetIdx() not in r]
        if len(b)<2:continue
        h=[(X[j]-X[i])@n for j in b]
        for j,v in zip(b,h):
            y=m.GetAtomWithIdx(j)
            if y.GetSymbol()=='H' and not y.GetIsotope():continue
            if Chem.MolFromSmiles(s).GetAtomWithIdx(i).GetChiralTag()!=Chem.ChiralType.CHI_UNSPECIFIED:R.append(y.GetSymbol()+str(j)+('↑' if v>sum(h)/2 else '↓'))
    return ' '.join(R)
for n,s in [('NaSCH3 출발','C[C@@H]1CC[C@@H](Br)CC1'),('답','C[C@H]1CC[C@@H](SC)CC1'),('오답','C[C@@H]1CC[C@@H](SC)CC1'),('cis여야','C[C@H]1CCCC[C@H]1Br'),('trans여야','C[C@@H]1CCCC[C@H]1Br'),('Br2 trans','Br[C@@H]1CCCC[C@H]1Br'),('할로히드린 OH/Br trans','C[C@]1(O)CCCC[C@H]1Br'),('방향반대','C[C@]1(Br)CCCC[C@H]1O'),('Br2','C[C@]1(Br)CCCC[C@H]1Br'),('HB trans','C[C@@H]1CCCC[C@H]1O'),('D,OH cis','C[C@]1([2H])CCC[C@H]1O'),('OsO4 cis','C[C@]1(O)CCCC[C@H]1O'),('trans diol','O[C@@H]1CCCC[C@H]1O'),('H2 cis','C[C@H]1CCCC[C@H]1C'),('trans CP','C[C@H]1C[C@@H]1C'),('DA trans','COC(=O)[C@@H]1CC(C)=C(C)C[C@H]1C(=O)OC'),('cis13','C[C@H]1CCC[C@@H](C)C1'),('trans13','C[C@@H]1CCC[C@@H](C)C1'),('trans12','C[C@@H]1CCCC[C@H]1C'),('M Br2 답','C[C@]1(Br)CCCC[C@H]1Br')]:print(n,s,face(s))
