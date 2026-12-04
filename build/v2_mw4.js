(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,F=X.frame,sd=X.sdef,S='Practical Metalworking';
var M1='#cbd5e1',M2='#94a3b8',M3='#64748b';
function lab(x,y,t,c,a,s){return tx(x,y,t,{a:a||'middle',s:s||12,w:800,c:c||C.navy});}
function pth(dd,f,s,w){return '<path d="'+dd+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||2)+'" stroke-linejoin="round" stroke-linecap="round"/>';}
function d(n,f){sd(S,n,f);}
d(['Tin snips'],function(){
 var o=rc(246,101,110,6,'#e2e8f0',C.navy,{w:1.6})
  +ln(80,152,190,104,'#2563eb',11)+ln(80,56,190,104,'#2563eb',11)
  +ln(190,104,292,80,M3,9)+ln(190,104,292,128,M3,9)
  +ln(190,104,292,80,C.navy,1.4)+ln(190,104,292,128,C.navy,1.4)
  +ci(190,104,7,'#fff',C.navy,2.4)
  +lab(60,108,'handles',C.blue,'middle',12)
  +lab(190,132,'pivot',C.slate,'middle',12)
  +lab(300,70,'blades',C.red,'start',12)
  +ln(330,128,330,108,C.slate,1.2)+lab(392,142,'thin sheet metal',C.slate,'end',12);
 return F('TIN SNIPS',o,'Tin snips = hand shears for cutting thin sheet metal','Squeeze the handles to shear the metal');});
d(['Dividers'],function(){
 var o=ln(100,152,300,152,C.slate,1.6)+ln(171,146,171,158,C.slate,1.6)+ln(229,146,229,158,C.slate,1.6)
  +ln(200,70,172,146,M3,7)+ln(200,70,228,146,M3,7)
  +pg('168,144 176,144 171,160','#475569',C.navy,1.4)+pg('224,144 232,144 229,160','#475569',C.navy,1.4)
  +pth('M185 108 Q200 124 215 108',null,C.navy,2.4)
  +ci(200,68,8,'#fff',C.navy,2.4)
  +lab(216,62,'hinge',C.slate,'start',12)
  +lab(244,112,'two sharp points',C.red,'start',12)+ar(244,116,230,142,C.red)
  +lab(40,152,'copy a distance',C.slate,'start',11).replace(/.*/,'');
 return F('DIVIDERS',o,'Dividers = a two-point tool to scribe circles and copy distances','Not "dividers" that separate a room');});
d(['Tinning'],function(){
 var o=rc(48,98,92,26,'#b45309',C.navy,{w:2})+rc(140,104,70,14,M3,C.navy,{w:2})
  +pg('210,100 266,106 266,114 210,120','#e5e7eb',C.navy,2)
  +ci(270,110,5,'#f8fafc',C.navy,1.6)
  +ln(340,64,274,104,M2,5)
  +lab(94,92,'iron handle',C.slate,'middle',12)
  +lab(346,58,'solder',C.slate,'middle',12)
  +ar(240,140,240,122,C.red)+lab(240,156,'tip coated with bright solder',C.red,'middle',12);
 return F('TINNING',o,'Tinning = covering the iron or the joint with a thin layer of solder','Not putting food in a tin');});
d(['Vernier calipers'],function(){
 var o=rc(40,100,324,14,M1,C.navy,{w:1.8})+rc(40,70,14,80,M1,C.navy,{w:1.8})
  +rc(56,124,70,26,'#bfdbfe',C.navy,{w:1.6})+lab(91,141,'part',C.navy,'middle',11)
  +rc(126,70,86,52,M2,C.navy,{w:1.8})+rc(126,122,14,28,M2,C.navy,{w:1.8})
  +ln(222,100,222,107,C.navy,1.4)+ln(236,100,236,107,C.navy,1.4)+ln(250,100,250,107,C.navy,1.4)+ln(264,100,264,107,C.navy,1.4)+ln(278,100,278,107,C.navy,1.4)+ln(292,100,292,107,C.navy,1.4)+ln(306,100,306,107,C.navy,1.4)+ln(320,100,320,107,C.navy,1.4)+ln(334,100,334,107,C.navy,1.4)+ln(348,100,348,107,C.navy,1.4)
  +ln(134,122,134,114,C.navy,1.4)+ln(142,122,142,114,C.navy,1.4)+ln(150,122,150,114,C.navy,1.4)+ln(158,122,158,114,C.navy,1.4)+ln(166,122,166,114,C.navy,1.4)
  +lab(47,62,'fixed jaw',C.blue,'start',12)
  +lab(150,62,'sliding jaw',C.red,'start',12)
  +lab(200,148,'vernier scale',C.red,'middle',12)+ln(180,138,162,123,C.red,1.4)
  +lab(300,140,'main scale',C.blue,'middle',12)+ln(300,128,300,111,C.blue,1.4);
 return F('VERNIER CALIPERS',o,'Vernier calipers = measure outside, inside and depth accurately','Read the main scale, then the vernier scale');});
d(['Micrometer'],function(){
 var o=pth('M124 98 H106 V72 H218 V90',null,M3,11)
  +rc(114,88,14,20,M1,C.navy,{w:1.6})
  +rc(150,94,64,8,M2,C.navy,{w:1.4})
  +rc(206,86,60,24,M1,C.navy,{w:1.6})
  +rc(266,82,50,32,M2,C.navy,{w:1.6})
  +rc(316,90,22,16,M3,C.navy,{w:1.6})
  +ln(220,86,220,92,C.navy,1.2)+ln(232,86,232,92,C.navy,1.2)+ln(244,86,244,92,C.navy,1.2)+ln(256,86,256,92,C.navy,1.2)
  +ln(121,108,121,124,C.slate,1.2)+lab(121,138,'anvil',C.blue,'middle',12)
  +ln(182,102,182,140,C.slate,1.2)+lab(182,154,'spindle',C.blue,'middle',12)
  +ln(236,110,236,124,C.slate,1.2)+lab(236,138,'sleeve',C.slate,'middle',12)
  +ln(291,114,291,140,C.slate,1.2)+lab(291,154,'thimble',C.red,'middle',12)
  +ln(327,106,327,124,C.slate,1.2)+lab(334,138,'ratchet',C.slate,'middle',12)
  +lab(160,58,'frame',C.slate,'middle',12);
 return F('MICROMETER',o,'Micrometer = a precise tool that measures small sizes with a screw','It reads to 0.01 mm');});
})();
