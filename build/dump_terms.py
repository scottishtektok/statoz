import json,re,glob,sys
B='/home/claude/build'
v=json.load(open(B+'/vocab_source.json',encoding='utf-8'))
order={'Graphic Communication':0,'Engineering Science':1,'Design & Manufacture':2,'Practical Woodworking':3,'Practical Metalworking':4}
done=set()
for f in glob.glob(B+'/pr/*.txt'):
    subj=None
    for l in open(f,encoding='utf-8'):
        l=l.rstrip('\n')
        if l.startswith('## '): subj=l[3:].strip()
        elif l.strip(): done.add(subj+'|'+l.split(' ¦ ')[0].strip())
rows=sorted(v,key=lambda r:(order[r['subject']],r['term']))
todo=[r for r in rows if r['subject']+'|'+r['term'] not in done]
n=int(sys.argv[1]);cur=None
for r in todo[:n]:
    if r['subject']!=cur: cur=r['subject'];print('## '+cur)
    print(r['term'])
print('remaining:',len(todo)-min(n,len(todo)),file=sys.stderr)
