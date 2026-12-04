import json,re,os,sys
sys.path.insert(0,'/home/claude/build')
from mi_build import parse,pdfpath,norm,lookup
from mi_pos import parse_pos
B='/home/claude/build'
rev={'Graphic Communication':'gc','Engineering Science':'es','Design & Manufacture':'dm'};rl={'National 5':'N5','Higher':'Higher','Advanced Higher':'AH'}
def lookup2(idx,qid):
    k=norm(qid)
    if k in idx:return idx[k]
    c=[v for kk,v in idx.items() if kk.startswith(k)]
    if c:return min(c,key=lambda v:(v[0],v[1]))
    m=re.match(r'^(\d+)([a-z])',k)
    if m and m.group(1)+m.group(2) in idx:return idx[m.group(1)+m.group(2)]
    m=re.match(r'^(\d+)',k)
    return idx.get(m.group(1)) if m else None
js=open(f'{B}/pp_gc_higher.js',encoding='utf-8').read()
i=js.index('window.PP_OTH=');j=js.index(';\n',i);OTH=json.loads(js[i+14:j])
i=js.index('window.PP_GC_H=');j=js.index(';\n',i);GH=json.loads(js[i+15:j])
d=json.load(open(f'{B}/mi_data.json'))
out={};stat={}
for key,yrs in d.items():
    s,l=key.split('|')
    if key=='Graphic Communication|Higher':
        qs={}
        for y,q,p,_ in GH['q']: qs.setdefault(y,set()).add(q)
    else:
        qs={pp['year']:set(r[0] for r in pp['q']) for pp in OTH.get(key,[])}
    for ys,v in yrs.items():
        y=int(ys);f=pdfpath(rev[s],rl[l],y)
        P={};Y={}
        if y>=2022 and os.path.exists(f):
            idx=parse_pos(f);old=parse(f)
            for q in sorted(qs.get(y,[])):
                r=lookup2(idx,q)
                if r: P[q]=r[0];Y[q]=int(round(r[1]))
                else:
                    pg=lookup(old,q)
                    if pg:P[q]=pg
        elif v['p']:
            P=v['p']   # older Advanced Higher Graphic Communication pages: page only
        if P:
            out.setdefault(key,{})[ys]={'u':v['u'],'p':P,'y':Y}
        stat[(key,ys)]=(len(qs.get(y,[])),len(P),len(Y))
for k,v in sorted(stat.items()): print(k,v)
json.dump(out,open(f'{B}/mi_data.json','w'),separators=(',',':'))
print('entries kept',sum(len(v) for v in out.values()))
