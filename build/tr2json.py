import json,glob,re,os
B='/home/claude/build'
D=' ¦ '
for f in sorted(glob.glob(B+'/tr/*.txt')):
    out=[];cur=None
    for l in open(f,encoding='utf-8'):
        l=l.rstrip('\n')
        if l.startswith('## '):
            cur={'k':l[3:].strip()};out.append(cur)
        elif cur is not None and re.match(r'^(zh|pl|ur|ar|uk): ',l):
            c=l[:2]; p=l[4:].split(D)
            while len(p)<4:p.append('')
            code='zh-CN' if c=='zh' else c
            cur[code]={'t':p[0].strip(),'s':p[1].strip(),'e':p[2].strip(),'x':p[3].strip()}
    json.dump(out,open(f[:-4]+'.json','w',encoding='utf-8'),ensure_ascii=False)
