# 구조 → 좌표
from rdkit import Chem,RDLogger
from rdkit.Chem import rdDepictor
RDLogger.DisableLog('rdApp.*');rdDepictor.SetPreferCoordGen(True)
XY={}
def kek(s):
    m=Chem.MolFromSmiles(s);assert m is not None,s
    Chem.Kekulize(m,clearAromaticFlags=True);return Chem.MolToSmiles(m,kekuleSmiles=True)
def coord(s,ref=None):
    if s in XY:return
    m=Chem.MolFromSmiles(s);Chem.Kekulize(m,clearAromaticFlags=True)
    rdDepictor.Compute2DCoords(m)
    try:rdDepictor.StraightenDepiction(m)
    except Exception:pass
    put(s,m)
def put(k,m):
    m=Chem.Mol(m);Chem.WedgeMolBonds(m,m.GetConformer());c=m.GetConformer();at=[];xy=[]
    X=[c.GetAtomPosition(i) for i in range(m.GetNumAtoms())];L=[(b.GetBeginAtomIdx(),b.GetEndAtomIdx()) for b in m.GetBonds()]
    d=sum(((X[a].x-X[b].x)**2+(X[a].y-X[b].y)**2)**.5 for a,b in L)/len(L) if L else 1.5
    for a in m.GetAtoms():
        p=X[a.GetIdx()];h=a.GetTotalNumHs();q=a.GetFormalCharge();e='D' if a.GetIsotope()==2 and a.GetSymbol()=='H' else a.GetSymbol()
        at.append(e+(str(h) if h else '')+('+' if q>0 else '-' if q<0 else ''));xy+=[round(p.x*30/d),round(-p.y*30/d)]
    b=[]
    for x in m.GetBonds():
        o={1:'-',2:'=',3:'#'}[int(x.GetBondTypeAsDouble())];w=x.GetBondDir()
        if w==Chem.BondDir.BEGINWEDGE:o='^'
        elif w==Chem.BondDir.BEGINDASH:o='v'
        b.append(f'{x.GetBeginAtomIdx()}{o}{x.GetEndAtomIdx()}')
    XY[k]='|'.join([' '.join(at),','.join(map(str,xy)),' '.join(b)])
def S(s): # 여러 분자는 . 으로
    out=[]
    for p in s.split('.'):
        k=kek(p);coord(k);out.append(k)
    return '.'.join(out)
