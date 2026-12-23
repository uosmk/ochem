from rdkit import Chem
from rdkit.Chem.rdMolDescriptors import CalcMolFormula as F
from collections import defaultdict
for l in open('f3.txt'):
    p=l.rstrip('\n').split('|')
    if p[0]=='S':
        assert len(p)==13,(len(p),l[:60])
        _,t,s,fo,ir,h,c,a,w1,w2,w3,hi,ex=p
        m=Chem.MolFromSmiles(a)
        if F(m)!=fo:print('식',a,F(m),fo)
        for w in(w1,w2,w3):
            f=F(Chem.MolFromSmiles(w.split('~')[0]))
            if f!=fo:print('  보기 식',w[:40],f,fo)
        H=[x.split(',') for x in h.split(';')];tot=sum(int(x[1]) for x in H);nh=Chem.AddHs(m);
        n=sum(x.GetTotalNumHs() for x in m.GetAtoms());
        if tot!=n:print('H수',a,tot,n)
        r=list(Chem.CanonicalRankAtoms(m,breakTies=False));g=defaultdict(int)
        for x in m.GetAtoms():
            if x.GetTotalNumHs():g[r[x.GetIdx()]]+=x.GetTotalNumHs()
        A=sorted(g.values());B=sorted(int(x[1]) for x in H)
        if A!=B:print('신호',a,A,B)
        cc=len({r[x.GetIdx()] for x in m.GetAtoms() if x.GetSymbol()=='C'})
        if c and len(c.split(';'))!=cc:print('13C',a,cc,c)
    else:
        assert len(p)==9 if False else len(p) in(9,),(len(p),l[:80])
        for x in(p[3],p[4]):
            if Chem.MolFromSmiles(x) is None:print('BAD',x)
