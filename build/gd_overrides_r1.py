import json,glob,re
MISS=[]
files={f:json.load(open(f,encoding='utf8')) for f in sorted(glob.glob('tr_gd/g[0-9][0-9].json'))}
idx={}
for f,L in files.items():
    for e in L: idx[e['k']]=e
def K(term,sub=None):
    ks=[k for k in idx if k.split('|',1)[1]==term and (sub is None or k.startswith(sub))]
    
    if not ks: MISS.append(term)
    return ks
T={ # term (optionally 'Sub|term') -> new gaelic title
'Advancing colour':'Dath a tha a’ coimhead nas fhaisge (advancing colour)',
'Ascender':'Ascender (pàirt litreach os cionn x-height)',
'Descender':'Descender (pàirt litreach fon loidhne-bhunait)',
'Assembly constraint hierarchy':'Rangachd nan cuingealachaidhean co-chruinneachaidh (assembly constraint hierarchy)',
'Bill of Materials (BOM)':'Liosta stuthan (Bill of Materials, BOM)',
'Bleed':'Bleed (iomall a bharrachd airson gearradh)',
'Boss':'Boss (pàirt chruinn àrdaichte)',
'Boundary representation (B-rep)':'B-rep (riochdachadh le aghaidhean, oirean is oiseanan)',
'Bump map':'Mapa cnapachd (bump map)',
'Bush (Bushing)':'Muinchill (bush, bushing)',
'Cavity wall':'Balla le beàrn (cavity wall)',
'Clearance fit':'Freagarrachd le beàrn (clearance fit)',
'Collation':'Cur nan duilleagan san òrdugh (collation)',
'Computational fluid dynamics (CFD)':'Dinamaigs lionntan coimpiutaireachd (computational fluid dynamics, CFD)',
'Constraint fixing point':'Puing shocrachaidh (constraint fixing point)',
'Curvature continuity (G2)':'Leantalachd lùbachd (curvature continuity, G2)',
'Graphic Communication|Datum':'Datum (plèana, axis no puing-iùlaidh)',
'Densitometer bar':'Stiall smachd clò-bhualaidh (densitometer bar)',
'Depth of field (DoF)':'Doimhneachd raoin (depth of field, DoF)',
'Development':'Pàtran rèidh (development, flat pattern)',
'Dominance':'Prìomhachas lèirsinneach (dominance)',
'Draft angle':'Ceàrn caolachaidh (draft angle)',
'Draft angle analysis':'Mion-sgrùdadh ceàrn caolachaidh (draft angle analysis)',
'Drainage run':'Slighe phìob-drèanaidh (drainage run)',
'Drop cap':'Drop cap (litir mhòr aig toiseach paragraf)',
'Facia board (Fascia)':'Bòrd fascia (facia board, fascia)',
'Floating item':'Eileamaid air leth on ghriod (floating item)',
'Frustum':'Frustum (pioramaid no còn gearraichte)',
'Hatching':'Loidhnichean sgàileachaidh (hatching)',
'Interpenetration':'Dol a-steach a chèile (interpenetration)',
'Tracking':'Beàrnachadh litrichean (tracking)',
'Trapped white space':'Àite geal glaiste (trapped white space)',
'Stitch / knit surfaces':'Ceangal uachdaran (stitch / knit surfaces)',
'Suppress':'Cuir à comas (suppress)',
'Tangency':'Suathadh ri chèile (tangency)',
'Cosmetic thread':'Snàithlean samhlachail (cosmetic thread)',
'Lintel':'Bìoma os cionn dorais (lintel)',
'Decal':'Decal (stiogair air uachdar)',
'Locus':'Locus (slighe phuingean)',
'Protocol':'Pròtacal (protocol)',
'Drawing protocol':'Riaghailtean tarraing (drawing protocol)',
'Edge-defined surface':'Uachdar air a mhìneachadh leis na h-oirean (edge-defined surface)',
'Free-body diagram':'Diagram bodhaig shaor (free-body diagram)',
'Subroutine':'Fo-phrògram (subroutine)',
'Torque':'Torque (feachd-thionndaidh)',
'Capacitor':'Capacitor (pàirt a stòras cosgais dealain)',
'Stress':'Stress (feachd gach raon)',
'Strain':'Strain (atharrachadh cumaidh coimeasach)',
'Yield stress':'Yield stress (cuideam far am bi cromadh maireannach a’ tòiseachadh)',
'Interference fit':'Freagarrachd teannachaidh (interference fit)',
'Ductility':'Ductility (comas a bhith air a tharraing gu uèir)',
'Malleability':'Malleability (comas a bhith air a chumadh le òrd no roiligeadh)',
'Planned obsolescence':'Obsolesachd dhealbhaichte (planned obsolescence)',
'Journal bearing':'Giùlan sleamhnachaidh (journal bearing)',
'Fixture':'Inneal-socrachaidh (fixture)',
'Beech':'Faidhbhile (beech)',
'Shooting board':'Shooting board (bòrd airson ceann fiodha a locradh)',
'Spokeshave':'Spokeshave (inneal-làimhe airson fiodh lùbte a chumadh)',
'Fluidiser':'Fluidiser (inneal a shèideas èadhar tro phùdar)',
'Denibbing':'Denibbing (toirt air falbh cnapan le pàipear-gainmhich mìn)',
'Tempering':'Tempering (teòthachadh stàilinn chruaidh)',
'Reaming':'Reaming (crìochnachadh toll le reamer)',
'Pinning':'Pinning (meatailt glaiste ann am fiaclan na h-eige)',
'Countersinking':'Countersinking (sloc-cònach a dhèanamh)',
'Tinning':'Tinning (còmhdach tana de sholder)',
'Tin snips':'Siosair meatailt-siota (tin snips)',
'Guillotine':'Guillotine (inneal-gearraidh meatailt-siota)',
'Tool post':'Tool post (pàirt a chumas an t-inneal-gearraidh)',
'Mandrel':'Mandrel (prìne rivet dall)',
'Limitation':'Crìoch (limitation)',
'Rendering':'Renderadh (rendering)',
'Render':'Renderaich (render)',
'3D rendering':'Renderadh 3D (3D rendering)',
'Rendering marker':'Comharradair renderaidh (rendering marker)',
}
done=0
for term,new in T.items():
    sub=None
    if '|' in term: sub,term=term.split('|',1)
    for k in K(term,sub):
        if sub is None and k.split('|',1)[1]!=term: continue
        idx[k]['gd']['t']=new;done+=1
# text patches
P=[('Design & Manufacture|Beech','x','feàrna','faidhbhile'),
('Practical Woodworking|Shooting board','x','bòrd-losgaidh','shooting board'),
('Practical Metalworking|Tin snips','x','siosair-staoin','siosair meatailt-siota'),
('Graphic Communication|Render','x','rèiteachadh','renderadh'),
('Graphic Communication|Rendering','x','rèiteachadh','renderadh'),
('Graphic Communication|3D rendering','x','rèiteachadh','renderadh'),
('Graphic Communication|Rendering marker','x','rèiteachaidh','renderaidh'),
('Graphic Communication|Development','x','pàtran fosgailte','pàtran rèidh'),
('Graphic Communication|Limitation','x','cuingealachadh','crìoch'),
('Graphic Communication|Tracking','x','tracking','tracking'),
]
for k,fld,a,b in P:
    k2=k if k in idx else None
    if k2: idx[k2]['gd'][fld]=idx[k2]['gd'][fld].replace(a,b)
# constraint rename
for k,e in idx.items():
    if 'onstraint' in k:
        g=e['gd']
        for f in 'tsex':
            v=g[f]
            v=v.replace('bacaidhean','cuingealachaidhean').replace('Bacaidhean','Cuingealachaidhean').replace('bacaidh','cuingealachaidh').replace('Bacadh','Cuingealachadh').replace('bacadh','cuingealachadh')
            g[f]=v
for f,L in files.items(): json.dump(L,open(f,'w',encoding='utf8'),ensure_ascii=False,indent=0)
print('titles changed',done,'missing',MISS)
