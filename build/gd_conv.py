import json,glob,os,sys
B='/home/claude/build'
unc=[];allk={}
for f in sorted(glob.glob(B+'/tr_gd/g*.txt')):
    n=os.path.basename(f)[:-4]
    src=json.load(open(f'{B}/gd_src/{n}.json'))
    out=[]
    for l in open(f,encoding='utf-8'):
        l=l.rstrip('\n')
        if not l.strip(): continue
        p=l.split('¦'); i=int(p[0])
        while len(p)<6:p.append('')
        k=src[i]['k']
        out.append({'k':k,'gd':{'t':p[1].strip(),'s':p[2].strip(),'e':p[3].strip(),'x':p[4].strip()}})
        if p[5].strip()=='?':unc.append(k)
        allk[k]=1
    missing=[s['k'] for j,s in enumerate(src) if s['k'] not in {o['k'] for o in out}]
    if missing: print(n,'MISSING',len(missing))
    json.dump(out,open(f'{B}/tr_gd/{n}.json','w',encoding='utf-8'),ensure_ascii=False)
open(B+'/tr_gd/uncertain.txt','w').write('\n'.join(unc))
print(len(allk),'terms',len(unc),'flagged')
