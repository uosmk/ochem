import re
from rdkit import Chem,RDLogger
RDLogger.DisableLog('rdApp.*')
def cond(s):
    """축약식 → SMILES. 수소 수가 원자가와 맞지 않으면 None"""
    s=s.replace('–','-').replace('−','-').replace('₂','2').replace('₃','3').replace('₄','4')
    m=Chem.RWMol();pos=0
    def atom(e,h,q=0):
        a=Chem.Atom(e);a.SetNoImplicit(True);a.SetNumExplicitHs(h);a.SetFormalCharge(q);return m.AddAtom(a)
    B={1:Chem.BondType.SINGLE,2:Chem.BondType.DOUBLE,3:Chem.BondType.TRIPLE}
    def link(a,b,o=1):m.AddBond(a,b,B[o])
    def val(i):
        return sum(int(b.GetBondTypeAsDouble()) for b in m.GetAtomWithIdx(i).GetBonds())+m.GetAtomWithIdx(i).GetNumExplicitHs()
    NV={'C':4,'N':3,'O':2,'S':2,'Br':1,'Cl':1,'F':1,'I':1}
    def ph(prev,o=1):
        r=[atom('C',1 if k else 0) for k in range(6)]
        for k in range(6):link(r[k],r[(k+1)%6],2 if k%2==0 else 1)
        if prev is not None:link(prev,r[0],o)
        return r[0]
    def seq(t,prev,order=1):
        """t를 읽어 prev에 이음. (첫 원자, 마지막 원자)"""
        i=0;first=None;pend=[]
        while i<len(t):
            c=t[i]
            if c in '=≡#':order=2 if c=='=' else 3;i+=1;continue
            if c=='-':i+=1;continue
            if c=='(':
                d=1;j=i+1
                while d:
                    if j>=len(t):raise ValueError
                    d+=(t[j]=='(')-(t[j]==')');j+=1
                inner=t[i+1:j-1];k=re.match(r'\d+',t[j:]);n=int(k[0]) if k else 1;j+=len(k[0]) if k else 0
                if prev is None:pend+= [inner]*n
                else:
                    for _ in range(n):
                        f,l=seq(inner,prev,1)
                i=j;continue
            g=re.match(r'NO2(?!\w*H)|COOH|CO2H|COO|CO2|CHO(?![HC])|CN(?![A-Z(])|Ph|C6H5|CO|(Br|Cl|[CNOSFI])(?:H(\d?))?|H',t[i:])
            if not g:raise ValueError
            x=g[0];i+=len(x);a=None
            if x=='NO2':
                a=atom('N',0,1);b=atom('O',0);d_=atom('O',0,-1);link(a,b,2);link(a,d_)
            elif x in('COOH','CO2H'):
                a=atom('C',0);b=atom('O',0);d_=atom('O',1);link(a,b,2);link(a,d_)
            elif x in('COO','CO2'):
                a=atom('C',0);b=atom('O',0);link(a,b,2)
            elif x=='CO':
                a=atom('C',0);b=atom('O',0);link(a,b,2)
            elif x=='CHO':
                a=atom('C',1);b=atom('O',0);link(a,b,2)
            elif x=='CN':
                a=atom('C',0);b=atom('N',0);link(a,b,3)
            elif x in('Ph','C6H5'):a=None;q=ph(prev,order);first=first if first is not None else q;
            else:
                e=g[1] or 'H'
                if e=='H':
                    if prev is None:
                        k=re.match(r'\d',t[i:]);pend+=['H']*int(k[0] if k else 1);i+=1 if k else 0;continue
                    raise ValueError
                hh=re.match(r'^[A-Z][a-z]?H(\d?)$',x)
                n=0
                if hh:n=int(hh[1] or 1)
                a=atom(e,n)
            if x in('Ph','C6H5'):a=q
            else:
                if prev is not None:link(prev,a,order)
            for y in pend:
                if y=='H':m.GetAtomWithIdx(a).SetNumExplicitHs(m.GetAtomWithIdx(a).GetNumExplicitHs()+1)
                else:
                    f_,l_=seq(y,None);link(l_,a)
            pend=[];order=1
            if first is None:first=a
            prev=a
            if x in('COO','CO2') and i<len(t):
                o_=atom('O',0);link(a,o_);prev=o_
        if pend:raise ValueError
        return first,prev
    sp={'H2O':'O','CH2O':'C=O','CH4O':None,'HCHO':'C=O'}
    if s in sp:return sp[s]
    try:
        seq(s,None)
        for a in m.GetAtoms():
            if a.GetFormalCharge()==0 and val(a.GetIdx())!=NV[a.GetSymbol()]:return None
        k=m.GetMol();Chem.SanitizeMol(k);return Chem.MolToSmiles(k)
    except Exception:return None
if __name__=='__main__':
    for x in 'CH3CH2OH (CH3)2CHOH CH3COOH CH3CO2CH3 CH3COCH3 CH3CHO HOCH2CH2OH CH2=CH2 HC≡CH CH3C≡CH (CH3)3CBr CH3CN PhCH2Br CH3CH(OH)CH3 CH3CONH2 CH3NO2 C6H5CH3 CH3OCH3 H2C=O H2C=CHCH3 CH3CH2CH(CH3)2 CH4 NH3 H2O CH3CH3 HCOOH CH3CH=CHCH3 PhCOCH3 H2NCH2COOH CH3CO2H (CH3CH2)2O CH2O CH3CH2'.split():print(x,cond(x))
