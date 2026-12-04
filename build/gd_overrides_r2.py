import json,glob,re
files=sorted(glob.glob('tr_gd/g[0-9][0-9].json'))
data={f:json.load(open(f)) for f in files}
idx={}
for f,d in data.items():
    for e in d: idx.setdefault(e['k'].split('|',1)[1],[]).append(e)
# English term -> new Gaelic head (English kept in brackets)
T={
'Add':'Aonaich','Add operation':'Obrachadh aonachaidh','Additive colour':'Dath cur-ris','Annotation':'Nota mìneachaidh',
'Aspect ratio':'Co-mheas leud is àirde','Axis':'Ais','Centre axis':'Ais mheadhanach','Neutral axis':'Ais neodrach',
'Boolean intersection':'Eadar-ghearradh Boolean','Bottom-up modelling':'Modaladh bhon bhonn suas','Top-down modelling':'Modaladh bhon mhullach sìos',
'Box array':'Pàtran bogsa','Linear array':'Pàtran sreathach','Radial array':'Pàtran cearcallach',
'Break line':'Loidhne bhrisidh','Caption':'Fo-thiotal','Cloud computing':'Coimpiutaireachd san sgòth','Cloud storage':'Stòradh san sgòth',
'Colour contrast':'Eadar-dhealachadh dhathan','Colour fill':'Lìonadh le dath','Colour picker':'Inneal-taghaidh dhathan','Column rule':'Loidhne eadar cholbhan',
'Conic section':'Earrann chònach','Cool colour':'Dath fuar','Copy':'Teacsa (copy ann an DTP)','Drawing instrument':'Inneal tarraing',
'Drop shadow':'Sgàil thilgeil','Environmental impact':'Buaidh àrainneachdail','Equipment':'Uidheam',
'Exploded view':'Sealladh spreadhte','Full exploded view':'Sealladh spreadhte slàn','Sectioned exploded view':'Sealladh spreadhte le earrann',
'Freehand sketch':'Sgeidse saor-làimhe','Full section':'Earrann iomlan','Guide':'Loidhne-iùil',
'Housekeeping':'Cumail an àite-obrach glan is sgiobalta','Image resolution':'Rùn ìomhaigh','Resolution':'Rùn ìomhaigh','Resolution independence':'Neo-eisimeileachd bho rùn ìomhaigh',
'Input':'Cur-a-steach','Intersecting surfaces':'Uachdaran a tha a’ trasnadh','Involute':'Lùb involute','Irregular fillet':'Oir-chruinn le radius caochlaideach',
'Line spacing':'Beàrn eadar loidhnichean','Line weight':'Tighead loidhne','Linear section':'Earrann loidhneach','Location plan':'Plana suidheachaidh',
'Manhole':'Toll-sgrùdaidh drèanaidh','Marker':'Peann-comharrachaidh','Mate constraint':'Cuingealachadh co-cheangail','Mesh':'Mogal',
'Mirror':'Sgàthanachadh','Mirror feature':'Feart sgàthanachaidh','Modelling tree':'Craobh nam feartan','Monitor':'Sgrìn',
'PCD':'Trast-thomhas cearcall nan tuill','Page orientation':'Stiùireadh na duilleige','Page size':'Meud na duilleige',
'Parallel dimensioning':'Tomhasadh bho loidhne choitcheann','Part section':'Earrann ionadail','Pixel':'Piogsail','Placeholder text':'Teacsa sealach',
'Plane surface':'Uachdar còmhnard','Plotter':'Clò-bhualadair mòr-chruth','Point of sale (POS)':'Àite pàighidh','Primitive':'Cumadh bunaiteach 3D',
'Projector':'Loidhne thilgeadh','Protractor':'Tomhaire cheàrnan','Reduction':'Lùghdachadh','Reduction scale':'Sgèile lùghdachaidh',
'Reflection':'Frithchaitheamh','Regular chamfer':'Oir-chlaon cunbhalach','Regular fillet':'Oir chruinn le radius cunbhalach','Remote working':'Obair air astar',
'Repetitive strain injury (RSI)':'Leòn bho ghluasadan ath-aithriseach','Reversed type':'Clò geal air cùl dorcha','Review':'Ath-sgrùdadh',
'Revolve':'Tionndadh timcheall ais','Right prism':'Priosam dìreach','Risk':'Cunnart','Ruled surface':'Uachdar riaghlaichte','Running headline':'Ceann-loidhne ath-aithriseach',
'Safe working practice':'Cleachdaidhean obrach sàbhailte','Sans serif type':'Clò sans serif','Serif type':'Clò serif','Saturation':'Sàthachd dath',
'Scale rule':'Rùilear sgèile','Scene':'Sealladh 3D','Script font':'Clò coltach ri làmh-sgrìobhadh','Section hatching':'Loidhnichean sgàileachaidh ann an earrann',
'Spiral':'Spìral','Stock component':'Co-phàirt àbhaisteach','Stock model':'Modail deiseil','Studio':'Stiùidio','Sub-assembly':'Fo-chruinneachadh',
'Sweep along a path':'Sguabadh air slighe','Tangent':'Tangant','Tangent constraint':'Cuingealachadh tangant','Texture map':'Mapa inneach',
'Textured fill':'Lìonadh le inneach','Title block':'Bloc tiotail','Tracing paper':'Pàipear-lorgaidh','White space':'Àite bàn',
'Moment':'Mòmaid','Brake':'Breic','Compression':'Teannadh','Tension':'Tarraing','Compressive member':'Ball fo theannadh','Tensile member':'Ball fo tharraing',
'Current':'Sruth dealain','Current gain':'Buannachd srutha','Gravitational potential energy':'Lùth comais iom-tharraingeach','Kinetic energy':'Lùth cineatach',
'Pneumatic system':'Siostam èadhair dhlùthaichte','Pin-jointed framework':'Frèam le altan prìne','Sensor':'Mothachair','Truth table':'Clàr fìrinn',
'Blow moulding':'Mùldadh sèididh','Physiology':'Fiseòlas','Toughness':'Seasmhachd ri buille','Carbon footprint':'Lorg carboin','Composite material':'Stuth co-dhèanta',
'Design loop':'Cearcall dealbhaidh','Laser cutter':'Gearradair leusair','Market pull':'Iarrtas a’ mhargaidh','Smart material':'Stuth freagairteach',
'Stainless steel':'Stàilinn gun mheirg','User trial':'Deuchainn le luchd-cleachdaidh','Gouge (woodturning gouge)':'Gilb lùbte',
'Bull-nose plane':'Locair shròn-tairbh','Corner rebate joint':'Co-cheangal rebate oisinn','Dip coating':'Còmhdach le bogadh','Dry cramping':'Crampadh tioram',
'Kerf':'Leud an t-sàibh','Personal protective equipment':'Uidheam dìon pearsanta','PPE':'Uidheam dìon pearsanta',
'Case hardening':'Cruadhachadh uachdair','Ferrous metal':'Meatailt iarannach','Non-ferrous metal':'Meatailt neo-iarannach','Lathe':'Deil',
'Spindle speed (RPM)':'Luaths an fhearsaid','Taper turning':'Tionndadh cònach','Weld distortion':'Saobhadh tàthaidh',
}
def brk(e,term):
    t=e['gd']['t']
    m=re.search(r'\(([^()]*)\)\s*$',t)
    if m: return m.group(1)
    return term.split(' (')[0].lower() if term!=term.upper() else term
n=0;miss=[]
for term,head in T.items():
    es=idx.get(term)
    if not es: miss.append(term);continue
    for e in es:
        b=brk(e,term)
        if term in('PPE','PCD') : b=term
        e['gd']['t']=f'{head} ({b})'; n+=1
# extra fixes: PPE bracket in uppercase handled; tolerance family
tol=0
for term,es in idx.items():
    if 'olerance' in term:
        for e in es:
            for k in ('t','s','e','x'):
                v=e['gd'].get(k)
                if v and re.search('[Cc]eadachd',v):
                    v=v.replace('Ceadachd choitcheann','Fulangas coitcheann').replace('ceadachd choitcheann','fulangas coitcheann')
                    v=v.replace('Ceadachd','Fulangas').replace('ceadachd','fulangas'); e['gd'][k]=v; tol+=1
for f,d in data.items():
    json.dump(d,open(f,'w'),ensure_ascii=False,indent=0)
print('changed',n,'tol',tol,'missing',miss)
