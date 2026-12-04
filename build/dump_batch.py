import json,re,glob,sys,os
B='/home/claude/build'
s=open(B+'/template.html',encoding='utf-8').read()
m=re.search(r'window\.vocabularyData\s*=\s*',s);v,_=json.JSONDecoder().raw_decode(s[m.end():])
for f in sorted(glob.glob(B+'/data/extra_terms*.json')): v+=json.load(open(f,encoding='utf-8'))
plain={}
for f in sorted(glob.glob(B+'/data/*.json')):
    if 'extra' in f: continue
    plain.update(json.load(open(f,encoding='utf-8')))
done=set()
for f in glob.glob(B+'/tr/*.txt'):
    for l in open(f,encoding='utf-8'):
        if l.startswith('## '): done.add(l[3:].strip())
order={'Graphic Communication':0,'Engineering Science':1,'Design & Manufacture':2,'Practical Woodworking':3,'Practical Metalworking':4}
rows=[r for r in v if f"{r['subject']}|{r['term']}" in plain]
rows.sort(key=lambda r:(0 if r['meaning_relationship']=='specialist_meaning' else 1, order[r['subject']], r['term']))
n=int(sys.argv[1]); mode=sys.argv[2] if len(sys.argv)>2 else 'all'
out=0
for r in rows:
    k=f"{r['subject']}|{r['term']}"
    if k in done: continue
    if mode=='spec' and r['meaning_relationship']!='specialist_meaning': continue
    p=plain[k]
    print('##',k,'[SPEC]' if r['meaning_relationship']=='specialist_meaning' else '')
    print(' S:',p['simple']);print(' E:',p['everyday']);print(' X:',p['example'])
    out+=1
    if out>=n: break
print('remaining (all):',sum(1 for r in rows if f"{r['subject']}|{r['term']}" not in done)-out)
