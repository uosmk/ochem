import json,re,collections
from py2opsin import py2opsin
from rdkit import Chem
from rdkit.Chem.rdMolDescriptors import CalcMolFormula
F=json.load(open('pub.json'));app=json.load(open('/tmp/apptext.json'))
S=collections.Counter()
def walk(o):
    if isinstance(o,str):
        yield o
    elif isinstance(o,dict):
        for v in o.values():yield from walk(v)
    elif isinstance(o,list):
        for v in o:yield from walk(v)
T=[*walk(F),*walk(app)]
tok=re.compile(r"(?:\((?:\d*[RSEZ],?)+\)-|cis-|trans-|tert-|sec-|iso|meso-|[NO]-)*[\d,'()\[\].a-z-]*[a-z]{3,}[a-z\d,()\[\]'-]*(?:-(?:cis|trans)-[a-z\d,()\-]+)*")
two=re.compile(r"\b((?:[\d,()\[\]a-z-]+ )?[\d,()\[\]a-z-]+(?:yl|oic|ic|ium|diethyl|dimethyl|phenyl|ammonium|sodium|potassium) (?:acid|anhydride|chloride|bromide|iodide|fluoride|alcohol|ether|ketone|amine|[a-z\d-]*oate|acetate|formate|benzoate|cyanide|acetylide|ethoxide|methoxide|tosylate|vinyl ether|vinyl ketone))\b")
for s in T:
    s=s.replace('*','').replace('–','-')
    for m in tok.finditer(s):S[m[0].strip('.,-').rstrip("'")]+=1
    for m in two.finditer(s):S[m[1]]+=1
c=[x for x in S if len(x)>3 and x.count('(')==x.count(')')]
print(len(c))
r=py2opsin(c,output_format='SMILES')
D={}
for n,s in zip(c,r):
    if s and '.' not in s:
        m=Chem.MolFromSmiles(s)
        if m:D[n]=[s,CalcMolFormula(m),S[n]]
print(len(D));json.dump(D,open('names.json','w'))
print([ (k,v[0]) for k,v in sorted(D.items(),key=lambda x:-x[1][2])[:260]])
