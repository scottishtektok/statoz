import json,re,sys,glob,os
import os
B=os.path.dirname(os.path.abspath(__file__))
OUT=sys.argv[1] if len(sys.argv)>1 else '/mnt/user-data/outputs/index.html'
s=open(f'{B}/template.html',encoding='utf-8').read()
# vocabulary: source + extra terms
m=re.search(r'window\.vocabularyData\s*=\s*',s)
vocab,end=json.JSONDecoder().raw_decode(s[m.end():])
extras=[]
for f in sorted(glob.glob(f'{B}/data/extra_terms*.json')): extras+=json.load(open(f,encoding='utf-8'))
have={(r['subject'],r['term']) for r in vocab}
vocab+= [e for e in extras if (e['subject'],e['term']) not in have]
RENAME={'Graphic Communication|Extrude along a path':'Graphic Communication|Extrude along a path (Sweep)','Graphic Communication|Contour line':'Graphic Communication|Contours'}  # QS official term + common name
def rk(k): return RENAME.get(k,k)
for r in vocab:
    r['term']=RENAME.get(r['subject']+'|'+r['term'],r['subject']+'|'+r['term']).split('|',1)[1]
REMOVED={('Graphic Communication','Projector'),('Graphic Communication','Hole basis system'),('Graphic Communication','Zebra stripe analysis'),('Graphic Communication','Station point'),('Graphic Communication','Linear section'),('Graphic Communication','Sectional shape'),('Graphic Communication','Barrel nut'),('Graphic Communication','Development'),('Graphic Communication','Sweep'),('Graphic Communication','Sweep along a path'),('Graphic Communication','Auxiliary elevation'),('Graphic Communication','Auxiliary plan'),('Graphic Communication','Normal'),('Graphic Communication','Off-set lithography')}  # spec audit decision 16 Nov
HIDDEN={('Design & Manufacture','Mock-up')}  # hidden for now, data kept (owner 9 Dec 2026: no source defines it; Review queue 9 Dec 11:36)
REMOVED=REMOVED|HIDDEN
vocab=[r for r in vocab if (r['subject'],r['term']) not in REMOVED]
import json as _j
import os as _os
_LV=_os.environ.get('STATOZ_LEVELS')=='1'  # level changes are held back until the audit is done
_FX=_j.load(open(f'{B}/level_fix.json')) if _LV else {}
for _r in vocab:
    _k=_r['subject']+'|'+_r['term']
    if _k in _FX: _r['level']=_FX[_k]  # level audit vs course specifications, 21 Nov
# cumulative levels (21 Nov, agreed): a term shown at a level also shows at every level above it that the subject offers
_ORDER=['National 4','National 5','Higher','Advanced Higher']
_TOP={'Practical Metalworking':'National 5','Practical Woodworking':'National 5'}
for _r in (vocab if _LV else []):
    _L=[x.strip() for x in _r['level'].split(';') if x.strip()]
    _idx=[_ORDER.index(x) for x in _L if x in _ORDER]
    if _idx:
        _top=_ORDER.index(_TOP.get(_r['subject'],'Advanced Higher'))
        _r['level']='; '.join(_ORDER[min(_idx):_top+1])
# Review-approved wording overrides (overrides/*.json, applied last so they win)
_OV=[json.load(open(f,encoding='utf-8')) for f in sorted(glob.glob(f'{B}/overrides/*.json'))]
_vk={r['subject']+'|'+r['term']:r for r in vocab}
for _o in _OV:
    for _k,_v in _o.get('data',{}).items():
        assert _k in _vk,('override term missing',_k)
        for _f in ('course_meaning','everyday_meaning_contrast'):
            if _f in _v: _vk[_k][_f]=_v[_f]
s=s[:m.end()]+json.dumps(vocab,ensure_ascii=False)+s[m.end()+end:]
keys={f"{r['subject']}|{r['term']}" for r in vocab}
import json as _j
s=s.replace('//PPDATA','window.TOPIC_MAP='+_j.dumps(_j.load(open(B+'/topics_map.json',encoding='utf-8'))['map'],ensure_ascii=False)+';window.TOPIC_ORDER='+_j.dumps(_j.load(open(B+'/topics_map.json',encoding='utf-8'))['order'],ensure_ascii=False)+';\n//PPDATA',1)  # TOPICMAP
from reportlab.graphics.barcode.qrencoder import QRCode as _QR, QRErrorCorrectLevel as _QL
_q=_QR(4,_QL.M);_q.addData('https://www.statoz.co.uk/#about');_q.make();_n=_q.getModuleCount()
_svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 %d %d" shape-rendering="crispEdges" role="img" aria-label="QR code linking to statoz.co.uk"><rect x="-2" y="-2" width="%d" height="%d" fill="#fff"/>'%(_n+4,_n+4,_n+4,_n+4)+''.join('<rect x="%d" y="%d" width="1" height="1"/>'%(c,r) for r in range(_n) for c in range(_n) if _q.isDark(r,c))+'</svg>'
s=s.replace('<!--QRSVG-->',_svg,1)
s=s.replace('//PPDATA',open(B+'/pp_gc_higher.js',encoding='utf-8').read(),1)
# plain English: merge all data files
plain={}
for f in sorted(glob.glob(f'{B}/data/*.json')):
    if 'extra_terms' in f: continue
    plain.update({rk(k):v for k,v in json.load(open(f,encoding='utf-8')).items()})
for _o in _OV:
    for _k,_v in _o.get('data',{}).items():
        for _f in ('simple','example','everyday','example2'):
            if _f in _v:
                assert _k in plain,('override plain missing',_k); plain[_k][_f]=_v[_f]
# lint
bad=[]
for k,v in plain.items():
    if k not in keys:
        if k.split('|',1)[0:2] and tuple(k.split('|',1)) in REMOVED: continue
        bad.append((k,'term not in vocabulary'))
    for fld in ('simple','everyday','example'):
        if not v.get(fld,'').strip(): bad.append((k,'missing '+fld))
    if len(v.get('simple','').split())>45: bad.append((k,'simple too long'))
    txt=' '.join(str(x) for x in v.values())
    if re.search(r'\bregister marks?\b',txt,re.I): bad.append((k,'use "registration mark(s)"'))
    if re.search(r'\bcameo\b',txt,re.I): bad.append((k,'remove "cameo"'))
    if re.search(r'\bcut lines?\b|\btrim lines?\b',txt,re.I): bad.append((k,'use "crop marks"/"trimmed"'))
if bad:
    for b in bad: print('LINT',b)
    sys.exit(1)
SAY={'Lathe':'layth','Gouge (woodturning gouge)':'gowj','Mortise and tenon joint':'mortiss and tenon joint','Haunched mortise and tenon':'haunched mortiss and tenon','Through mortise and tenon':'through mortiss and tenon','Mortise chisel':'mortiss chisel','Mortise gauge':'mortiss gayj','Mortise machine':'mortiss machine','Stopped mortise (blind mortise)':'stopped mortiss, blind mortiss','Chopping (mortise chopping)':'chopping, mortiss chopping','Tenon saw':'tenn-un saw','Mahogany':'muh-hogg-uh-nee','Meranti':'meh-ran-tee','Facia board (Fascia)':'fay-sha board','Lacquer':'lacker','Gantt chart':'gant chart','Chamfer':'chamfer','2D chamfer':'two D chamfer','3D chamfer':'three D chamfer','Fillet':'fill-it','2D fillet':'two D fill-it','3D fillet':'three D fill-it','Bradawl':'brad-awl','Dowel':'dow-el','Dowel joint':'dow-el joint','Dowel rod':'dow-el rod','Scriber':'skry-ber','Spelter':'spel-ter','Planishing':'plan-ish-ing','Sedum roof (Green roof)':'see-dum roof, green roof','Datum':'day-tum','Datum edge':'day-tum edge','Veneered board':'ven-eared board','Ferrous metal':'fe-russ metal','Non-ferrous metal':'non fe-russ metal','Ball-pein hammer':'ball peen hammer','Cross-pein hammer':'cross peen hammer','ABS':'A B S','BMP':'B M P','DPC (Damp Proof Course)':'D P C, damp proof course','DPM (Damp Proof Membrane)':'D P M, damp proof membrane','DRM':'D R M','DXF':'D X F','FEA':'F E A','RGB':'R G B','CMYK':'C M Y K','IGES':'eye-jess','STL file':'S T L file','SVG':'S V G','JPEG':'jay-peg','PNG':'P N G','MDF':'M D F','PVA adhesive':'P V A adhesive','LDR':'L D R','Light-dependent resistor (LDR)':'light dependent resistor, L D R','Light-emitting diode (LED)':'light emitting diode, L E D','MOSFET':'moss-fet','N-channel enhancement MOSFET':'N channel enhancement moss-fet','NURBS curve':'nurbs curve','PPE':'P P E','MMA welding':'M M A welding','MIG welding':'mig welding','TIG welding':'tig welding','Quenching':'quenching','Pincers':'pin-serz','Haunch':'haunch','Kerf':'kerf','Swarf':'sworf','Hacksaw':'hack saw','Junior hacksaw':'junior hack saw','Bevel-edged chisel':'bevel edged chiz-el','Firmer chisel':'firmer chiz-el','Skew chisel':'skew chiz-el','Cold chisel':'cold chiz-el','Pawl and ratchet':'pawl and ratchet'}
for k,v in plain.items():
    t=k.split('|',1)[1]
    if t in SAY: v['say']=SAY[t]
a=s.index('window.plainEnglish = {'); b=s.index(';\nwindow.plainFor')
s=s[:a]+'window.plainEnglish = '+json.dumps(plain,ensure_ascii=False)+s[b:]

# translations (tr/*.json): list of {"k": "Subject|Term", "zh-CN": {t,s,e,x}, "pl": {...}, ...}
CODES=['zh-CN','pl','ur','ar','uk','gd']
PRCODES=list(CODES)   # pronunciation files cover only these
NEWL=[x for x in os.environ.get('STATOZ_NEWLANG','').split(',') if x]   # es, ru, pa, fr, it: enabled per build (tr_<code> folders may be missing/empty)
SCRIPT={'zh-CN':r'[\u4e00-\u9fff]','ur':r'[\u0600-\u06ff]','ar':r'[\u0600-\u06ff]','uk':r'[\u0400-\u04ff]','ru':r'[\u0400-\u04ff]','pa':r'[\u0a00-\u0a7f]'}
OPTL={'es':'Español · Spanish','ru':'Русский · Russian','pa':'ਪੰਜਾਬੀ · Punjabi','fr':'Français · French','it':'Italiano · Italian'}
trs={c:{} for c in CODES+NEWL}; tbad=[]
for nc in NEWL:
    for f in sorted(glob.glob(f'{B}/tr_{nc}/*.json')):
        for e in json.load(open(f,encoding='utf-8')):
            k=rk(e['k'])
            if k not in keys:
                if tuple(k.split('|',1)) in REMOVED: continue
                tbad.append((k,nc,'not in vocabulary')); continue
            v=e.get(nc) or {}
            for fld in ('t','s'):
                if not v.get(fld,'').strip(): tbad.append((k,nc,'missing '+fld))
                elif nc in SCRIPT and not re.search(SCRIPT[nc],v[fld]) and nc not in ('es','fr','it'): tbad.append((k,nc,fld,'wrong script'))
            trs[nc][k]={x:v[x].strip() for x in ('t','s','e','x') if v.get(x,'').strip()}
for f in sorted(glob.glob(f'{B}/tr_gd/g*.json')):
    for e in json.load(open(f,encoding='utf-8')):
        k=rk(e['k'])
        if k in keys: trs['gd'][k]={x:e['gd'][x] for x in ('t','s','e','x') if e['gd'].get(x,'').strip()}
for f in sorted(glob.glob(f'{B}/tr/*.json')):
    for e in json.load(open(f,encoding='utf-8')):
        k=rk(e['k'])
        if k not in keys:
            if tuple(k.split('|',1)) in REMOVED: continue
            tbad.append((k,'not in vocabulary')); continue
        for c in CODES:
            v=e.get(c)
            if not v: continue
            for fld in ('t','s'):
                if not v.get(fld,'').strip(): tbad.append((k,c,'missing '+fld))
                elif c in SCRIPT and not re.search(SCRIPT[c],v[fld]): tbad.append((k,c,fld,'wrong script'))
            trs[c][k]={x:v[x].strip() for x in ('t','s','e','x') if v.get(x,'').strip()}
if tbad:
    for b in tbad[:60]: print('TRLINT',b)
    print('TRLINT total',len(tbad)); sys.exit(1)
for _o in _OV:
    for _c,_m in _o.get('translations',{}).items():
        for _k,_v in _m.items():
            assert _k in trs[_c],('override translation missing',_c,_k)
            trs[_c][_k].update(_v)
s=s.replace('window.verifiedTranslations = window.verifiedTranslations || {};','window.verifiedTranslations = '+json.dumps(trs,ensure_ascii=False)+';',1)

# pronunciations: pr/*.txt  -> "## Subject" then "Term ¦ zh ¦ pl ¦ ur ¦ ar ¦ uk"
prs={c:{} for c in PRCODES}; pbad=[]
for f in sorted(glob.glob(f'{B}/pr/*.txt')):
    subj=None
    for ln in open(f,encoding='utf-8'):
        ln=ln.rstrip('\n')
        if not ln.strip(): continue
        if ln.startswith('## '): subj=ln[3:].strip(); continue
        p=[x.strip() for x in ln.split(' ¦ ')]
        k=rk(subj+'|'+p[0])
        if k not in keys:
            if tuple(k.split('|',1)) in REMOVED: continue
            pbad.append((k,'not in vocabulary')); continue
        if len(p)!=6 or not all(p[1:]): pbad.append((k,'need 5 pronunciations')); continue
        for c,v in zip(PRCODES,p[1:]):
            if c in SCRIPT and not re.search(SCRIPT[c],v): pbad.append((k,c,'wrong script'))
            prs[c][k]=v
if pbad:
    for b_ in pbad[:60]: print('PRLINT',b_)
    print('PRLINT total',len(pbad)); sys.exit(1)
s=s.replace('window.pronunciations = window.pronunciations || {};','window.pronunciations = '+json.dumps(prs,ensure_ascii=False)+';',1)
print('pronunciations:',{c:len(v) for c,v in prs.items()})
STATIC=not (len(sys.argv)>2 and sys.argv[2]=='anim')  # deliverable is static until animations are signed off
vis=''.join(open(f'{B}/{n}',encoding='utf-8').read()+'\n' for n in [x for x in ['data_visuals.js','v2_core.js','v2_gc1.js','v2_gc2.js','v2_gc3.js','v2_gc4.js','v2_gc5.js','v2_gc6.js','v2_gc7.js','v2_gc8.js','v2_gc9.js','v2_ww3.js','v2_mw3.js','v2_es3.js','v2_dm3.js','v2_ww4.js','v2_ww.js','v2_mw.js','v2_es.js','v2_es2.js','v2_dm.js','v2_dm2.js','v2_mw4.js','v2_redraw.js','v2_fix.js','v2_fix2.js','v2_alias.js','v2_new.js','v2_wrap.js','v2_ov.js','v2_caps.js','v2_anim.js','v2_anim2.js','v2_anim3.js','v2_anim4.js','v2_anim5.js','v2_anim6.js','v2_anim7.js','v2_anim8.js','v2_anim9.js','v2_anim10.js','v3_3d.js','v3_dmnew.js','v3_gcnew.js','v3_gcnew2.js','v3_dmnew2.js','v3_kc.js','v3_fix3.js','v3_fix5.js','v3_clarity.js','v3_mwfix2.js','v3_anim_shelf.js','v2_freeze.js','v2_static_t.js'] if os.path.exists(f'{B}/{x}') and not (STATIC and x=='v3_anim_shelf.js') and not (x=='v3_mwfix2.js' and os.environ.get('STATOZ_NOMWFIX'))])
if STATIC: vis+="\n;(function(){var g=window.getTermVisualSvg,TT=window.STATIC_T||{};window.getTermVisualSvg=function(r){var x=g(r);if(!x||!/<anim|<set /.test(x))return x;var T=TT[r.subject+'|'+r.term];if(T==null)var F=(window.STATIC_F||{})[r.subject+'|'+r.term];T=window.V2_cycle(x)*(F!=null?F:(window.STATIC_FRAC||0.62));try{return window.V2_freeze(x,T);}catch(e){return x.replace(/<animate(Transform|Motion)?\\b[^>]*\\/>/g,'');}};})();\n"
_capov={k:v for _o in _OV for k,v in _o.get('captions',{}).items()}
if _capov: vis+='\n;(function(){var C=window.CAPS||{};var O='+json.dumps(_capov,ensure_ascii=False)+';for(var k in O){if(!C[k])throw new Error("caption override missing "+k);C[k]=O[k];}})();\n'
mark='<!-- Flashcard Study Mode Modal -->'
assert mark in s
s=s.replace(mark,'<script>\n'+vis+'\n</script>\n'+mark,1)

# ---- provenance fingerprints (invisible) ----
import hashlib,datetime
BUILD=hashlib.sha256(('STATOZ|Scottish TekTok|'+datetime.date.today().isoformat()).encode()).hexdigest()[:12]
ZW={'0':'\u200b','1':'\u200c'}
def zwid(txt): return ''.join(ZW[c] for c in format(int(hashlib.sha256(txt.encode()).hexdigest()[:4],16),'016b'))
m2=re.search(r'window\.vocabularyData\s*=\s*',s)
v2,e2=json.JSONDecoder().raw_decode(s[m2.end():])
for i,r in enumerate(v2):
    if i%40==7: r['course_meaning']=r['course_meaning'].rstrip()+zwid('STATOZ-ST-'+str(i))
s=s[:m2.end()]+json.dumps(v2,ensure_ascii=False)+s[m2.end()+e2:]
s=s.replace('<head>','<head>\n<!-- STATOZ (c) Scottish TekTok. All rights reserved. Unauthorised copying, republication or reuse of this file, its content, diagrams or translations is prohibited. Build '+BUILD+' -->\n<meta name="copyright" content="(c) Scottish TekTok. All rights reserved.">\n<meta name="statoz-build" content="'+BUILD+'">',1)
s=s.replace('Works offline. † Technical','Works offline. All rights reserved: please do not copy, republish or redistribute this file or its content without written permission. † Technical',1)
import re as _re
if not os.environ.get('STATOZ_QUIZ'): s=_re.sub(r'<!--QUIZ-->.*?<!--/QUIZ-->','',s,flags=_re.S)
else: s=s.replace('<!--QUIZ-->','').replace('<!--/QUIZ-->','')
s=s.replace('<!--ABUILD-->',('<script>'+''.join(open(B+'/'+_x,encoding='utf-8').read() for _x in ['ab_bank.js','ab_bank2.js','ab_bank3.js','ab_bank4.js','ab_bank6.js','ab_bank8.js','ab_bank5.js','ab_bank9.js','ab_bank10.js','ab_bank11.js','ab_gloss.js','ab_hidden.js'])+open(B+'/ab_engine.js',encoding='utf-8').read()+'</script>') if os.environ.get('STATOZ_QUIZ') else '')
if os.environ.get('STATOZ_QUIZ'): s=s.replace('//QBANK',''.join(open(B+'/'+_f,encoding='utf-8').read() for _f in sorted(os.path.basename(x) for x in glob.glob(B+'/quiz_bank_*.js'))))
s=s.replace('<!--ZHTRAD-->',('<script>'+open('zh_trad.js',encoding='utf8').read()+'</script>') if os.environ.get('STATOZ_ZHTRAD') else '')
s=s.replace('<!--NEWLANG-->',''.join('<option value="%s">%s</option>\n'%(c,OPTL[c]) for c in NEWL)).replace('<!--NLANG-->',str(7+len(NEWL)))
# language menu order: English, Gaelic, home languages (most common first), then school languages
_m=re.search(r'(<select id="language">\s*)(.*?)(\s*</select>)',s,re.S)
_opts=re.findall(r'<option value="([^"]+)"[^>]*>.*?</option>',_m.group(2),re.S)
_raw=re.findall(r'(<option value="[^"]+"[^>]*>.*?</option>)',_m.group(2),re.S)
_by=dict(zip(_opts,_raw))
_ORDER=['en','gd','pl','ur','ar','pa','zh-CN','uk','ru','es','fr','it']
_new=[_by[c] for c in _ORDER if c in _by]+[v for c,v in _by.items() if c not in _ORDER]
s=s[:_m.start(2)]+'\n          '.join(_new)+s[_m.end(2):]
open(OUT,'w',encoding='utf-8').write(s)
from collections import Counter
c=Counter(k.split('|')[0] for k in plain); tot=Counter(r['subject'] for r in vocab)
print('built',OUT,'| plain-English coverage:',{k:f'{c.get(k,0)}/{tot[k]}' for k in tot})

print('translations:',{c:len(v) for c,v in trs.items()})
