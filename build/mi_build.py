import re,json,os,subprocess,glob,sys
B='/home/claude/build'
S='/tmp/claude-0/-home-claude/5e5a43ee-aa06-5f5b-954d-53f16316dc6f/scratchpad/mi'
ROOT='https://detscotland.co.uk/dc-downloads/past-papers/'
SUBJ={'gc':('Graphic Communication','Graphic-Communication','gc'),'es':('Engineering Science','Engineering-Science','es'),'dm':('Design & Manufacture','Design-and-Manufacture','dm')}
LEV={'N5':('National 5','N5','N5'),'Higher':('Higher','NH','Higher'),'AH':('Advanced Higher','NAH',None)}
AHDIR={'gc':'AdvancedHigher','es':'AH','dm':'Advanced%20Higher'}
ROM=r'(?:i{1,3}|iv|v|vi{1,3}|ix|x)'
def parse(pdf):
    txt=subprocess.run(['pdftotext','-layout',pdf,'-'],capture_output=True,text=True).stdout
    pages=txt.split('\f');idx={};q=None;a=None
    for pi,pg in enumerate(pages,1):
        for ln in pg.split('\n'):
            head=ln[:26]
            if not head.strip(): continue
            m=re.match(r'^\s{0,5}(\d{1,2})\.\s',head+' ')
            if m: q=m.group(1);a=None;idx.setdefault(q,pi)
            if q is None: continue
            for mm in re.finditer(r'\(([a-z]|'+ROM+r')\)(?=\s|$)',head):
                col=mm.start();tok=mm.group(1)
                if col<12 and col>=4 and not (m and False):
                    if re.fullmatch('[a-z]',tok):
                        a=tok;idx.setdefault(q+a,pi)
                elif 12<=col<24 and a:
                    idx.setdefault(q+a+tok,pi)
    return idx
def norm(x): return re.sub(r'[^0-9a-z]','',x.lower())
def lookup(idx,qid):
    k=norm(qid)
    if k in idx:return idx[k]
    c=[v for kk,v in idx.items() if kk.startswith(k)]
    if c:return min(c)
    m=re.match(r'^(\d+)([a-z])',k)
    if m and m.group(1)+m.group(2) in idx:return idx[m.group(1)+m.group(2)]
    m=re.match(r'^(\d+)',k)
    return idx.get(m.group(1)) if m else None
def pdfpath(s,l,y):
    sub,slug,fold=SUBJ[s];ln,code,_=LEV[l]
    d={'gc':'Graphic Communication','es':'Engineering Science','dm':'D&M'}[s]
    zf={'N5':'N5','Higher':'Higher','AH':'AH'}[l]
    zdir={'gc':'gc/Graphic Communication','es':'es/Engineering Science','dm':'dm/D&M'}[s]
    return f'{S}/{zdir}/{zf}/mi_{code}_{slug}_mi_{y}.pdf'
def url(s,l,y):
    sub,slug,fold=SUBJ[s];ln,code,_=LEV[l]
    d=AHDIR[s] if l=='AH' else LEV[l][2]
    return f'{ROOT}{fold}/{d}/mi_{code}_{slug}_mi_{y}.pdf'
if __name__=='__main__':
    # question lists from pp_gc_higher.js (existing papers) and the Higher GC table
    js=open(f'{B}/pp_gc_higher.js',encoding='utf-8').read()
    i=js.index('window.PP_OTH=');j=js.index(';\n',i);OTH=json.loads(js[i+14:j])
    i=js.index('window.PP_GC_H=');j=js.index(';\n',i);GH=json.loads(js[i+15:j])
    old=json.load(open(f'{B}/mi_data.json'))
    new={k:dict(v) for k,v in old.items()}
    rep={}
    for s in SUBJ:
        for l in LEV:
            key=SUBJ[s][0]+'|'+LEV[l][0]
            qs={}
            if key=='Graphic Communication|Higher':
                for y,q,p,_ in GH['q']: qs.setdefault(y,set()).add(q)
            else:
                for pp in OTH.get(key,[]): qs.setdefault(pp['year'],set()).update(r[0] for r in pp['q'])
            for y in range(2022,2027):
                if key=='Graphic Communication|Advanced Higher' and str(y) in old.get(key,{}): continue
                f=pdfpath(s,l,y)
                if not os.path.exists(f): continue
                idx=parse(f)
                want=sorted(qs.get(y,[]))
                P={};miss=[]
                for q in want:
                    pg=lookup(idx,q)
                    if pg:P[q]=pg
                    else:miss.append(q)
                new.setdefault(key,{})[str(y)]={'u':url(s,l,y),'p':P}
                rep[(key,y)]=(len(want),len(P),miss,len(idx))
    for k,v in sorted(rep.items()): print(k,'questions',v[0],'linked',v[1],'indexed',v[3],'MISS',v[2][:8])
    json.dump(new,open(f'{B}/mi_data.json','w'),separators=(',',':'))
    print('written',sum(len(v) for v in new.values()),'marking files')
