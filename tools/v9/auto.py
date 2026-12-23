# 거의 같은 문제 찾기: 같은 정답 + 문장 단어가 많이 겹침 → 나중 것을 뺌
import json,re,sys
F=json.load(open('/home/claude/v7/pub.json'))
dec={}
for l in open('dec.txt'):
    p=l.rstrip('\n').split(' ',3)
    if len(p)>1 and p[1]=='d': dec.setdefault(int(p[0]),set()).update(l.split()[2:])
def sid(o): return re.sub(r'^\d\d-','',o['id']) if not o['id'].startswith('P') else o['id']
STOP=set('the a an of in is are what which how many does do for with and to on at by from as this that it its when then if'.split())
def tok(s): return {w for w in re.findall(r"[a-z0-9+\-']+",s.lower()) if w not in STOP}
def ans(o):
    if o['t']=='choice': return o['o'][o.get('a',0)][0] if isinstance(o.get('a'),int) else o['o'][0][0]
    if o['t']=='number': return str(o.get('a'))
    return ''
auto={}
for t in F:
    T=int(t)+1; keep=[]; out=[]
    for o in sorted(F[t],key=lambda o:(o['t'] not in('choice','essay','draw'),o['id'])):
        i=sid(o)
        if i in dec.get(T,()) or re.sub(r'^P\d+-','P-',o['id']) in dec.get(T,()): continue
        k=tok(o['q']); a=tok(ans(o)); m=o.get('m') or ''
        d=None
        for k2,a2,m2,o2 in keep:
            j=len(k&k2)/max(1,len(k|k2)); ja=len(a&a2)/max(1,len(a|a2))
            if o['t']==o2['t'] and m==m2 and ((j>.72 and ja>.5) or (j>.55 and ja>.85 and o['t']!='number') or (o['t']=='choice' and j>.45 and ja==1 and len(a)>3)): d=o2;break
            if o['t']=='number' and o2['t']=='choice' and j>.5 and a and a<=a2: d=o2;break
        if o['t']=='tap' and len(o['w'][0] if isinstance(o['w'][0],list) else o['w'])<=1 and o['s']<=3 and re.search(r'^Tap (the|both|the two) .*(atom|carbon|nitrogen|oxygen|sulfur|bromine|leaving group)',o['q']) and T>9: d={'id':'쉬운 톡'}
        if d: out.append((o['id'],d['id']))
        else: keep.append((k,a,m,o))
    auto[T]=out
json.dump(auto,open('auto.json','w'))
if __name__=='__main__':
    for T in auto: print(T,len(F[str(T-1)]),'손',len(dec.get(T,())),'자동',len(auto[T]),end=' | ')
    print(sum(len(v) for v in auto.values()))
