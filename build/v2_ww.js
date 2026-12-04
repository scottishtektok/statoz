(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,tl=X.tl,F=X.frame,sd=X.sdef,S='Practical Woodworking';
var W1='#f3dfb5',W2='#d9a864',W3='#a8742f',W4='#7a4a1c';
function d(names,fn){sd(S,names,fn);}
function grain(x,y,w,h,n){var o='';for(var i=1;i<=n;i++)o+=ln(x+4,y+i*h/(n+1),x+w-4,y+i*h/(n+1),'#c9a56a',1);return o;}
function lab(x,y,s,c,a){return tx(x,y,s,{a:a||'start',s:13,w:800,c:c||C.red});}
// ---------- JOINTS ----------
d(['Dovetail joint','Pin and tail (dovetail joint)'],function(){
 var o=rc(30,62,160,112,W1,C.navy,{w:1.8})+rc(190,62,160,112,W3,C.navy,{w:1.8});
 [98,140].forEach(function(y){o+=pg('190,'+(y-10)+' 140,'+(y-20)+' 140,'+(y+20)+' 190,'+(y+10),W3,C.navy,1.8);});
 o+=ar(236,182,160,142,C.red)+tx(240,186,'tail',{a:'start',s:14,w:800,c:C.red})+ar(96,119,138,119,C.blue)+tx(78,123,'pin',{s:14,w:800,c:C.blue})+tx(110,82,'board 1',{s:12,w:700,c:C.slate})+tx(290,82,'board 2',{s:12,w:700,c:'#fff'})+tx(300,76,'',{});
 return F('DOVETAIL JOINT',o,'Dovetail = wedge-shaped tails and pins that lock together','They resist pulling apart in one direction');});
d(['Mortise and tenon joint'],function(){
 var o=rc(50,56,56,120,W1,C.navy,{w:1.8})+rc(66,90,24,48,W4,C.navy,{w:1.5})+lab(34,162,'',C.red)+tx(78,190,'',{})+rc(216,92,150,36,W2,C.navy,{w:1.8})+rc(184,100,32,20,W2,C.navy,{w:1.8})+ar(180,110,112,114,C.red,2.5)
 +ar(142,70,92,100,C.blue)+lab(146,66,'mortise = slot',C.blue)+ar(214,150,196,122,C.red)+lab(160,168,'tenon = tongue',C.red);
 return F('MORTISE AND TENON',o,'Tenon (tongue) fits into the mortise (slot)','A very strong frame joint');});
d(['Haunched mortise and tenon','Haunch'],function(){
 var o=rc(50,56,56,120,W1,C.navy,{w:1.8})+rc(66,86,24,52,W4,C.navy,{w:1.5})+rc(216,88,150,44,W2,C.navy,{w:1.8})
 +pg('216,98 184,98 184,108 196,108 196,124 216,124',W2,C.navy,1.8)+ar(236,70,200,102,C.red)+lab(206,62,'haunch (small step)')+tx(0,0,'',{});
 return F('HAUNCHED TENON',o,'Haunch = a small step on the tenon that stops twisting','It also fills the groove at the end of a frame');});
d(['Through mortise and tenon','Stopped mortise (blind mortise)'],function(){
 var o=tx(110,66,'THROUGH',{s:13,w:800,c:C.blue})+rc(60,76,100,70,W1,C.navy,{w:1.8})+rc(60,100,100,22,W4,C.navy)+tx(310,66,'STOPPED (blind)',{s:13,w:800,c:C.blue})+rc(260,76,100,70,W1,C.navy,{w:1.8})+rc(260,100,60,22,W4,C.navy)
 +tx(110,164,'slot goes all the way through',{s:12,w:700,c:C.slate})+tx(310,164,'slot stops inside: hidden',{s:12,w:700,c:C.slate});
 return F('THROUGH / STOPPED MORTISE',o,'Through mortise = tenon end is visible. Stopped = hidden','Seen from the side of the stile');});
d(['Bridle joint'],function(){
 var o=rc(40,60,66,110,W1,C.navy,{w:1.8})+rc(60,60,26,50,'#fff',C.navy,{w:1.4})+tx(73,86,'',{})+rc(190,100,160,40,W2,C.navy,{w:1.8})+rc(172,110,18,20,W2,C.navy,{w:1.8})
 +rc(190,100,0,0)+tx(0,0,'',{});
 o=rc(40,60,160,34,W1,C.navy,{w:1.8})+rc(40,60,0,0)+pg('40,60 80,60 80,94 40,94',W1,'none',0)+rc(200,60,0,0)
 // end view: piece A with open slot, piece B with tongue
 o=pg('50,60 150,60 150,100 110,100 110,80 90,80 90,100 50,100',W1,C.navy,1.8)+tx(100,120,'open slot',{s:12,w:700,c:C.slate})+pg('220,76 280,76 280,64 320,64 320,116 280,116 280,104 220,104',W2,C.navy,1.8)
 +ar(210,90,160,90,C.red,2.5)+tx(270,134,'tongue',{s:12,w:700,c:C.slate});
 o=rc(40,60,24,110,W1,C.navy,{w:1.8})+rc(64,60,24,38,W1,C.navy,{w:1.8})+rc(64,132,24,38,W1,C.navy,{w:1.8})+rc(64,98,24,34,'#fff',C.navy,{w:1.4,d:'4 3'})+tx(76,119,'',{})
 +rc(220,100,140,34,W2,C.navy,{w:1.8})+rc(190,108,30,18,W2,C.navy,{w:1.8})+ar(186,117,96,117,C.red,2.5)+lab(100,52,'open slot',C.blue)+lab(244,160,'tongue',C.red);
 return F('BRIDLE JOINT',o,'Bridle joint = a slot in one piece takes the tongue of the other','The slot is open at the end');});
d(['Cross halving joint'],function(){
 var o=rc(40,72,160,30,W1,C.navy,{w:1.8})+rc(100,72,40,15,'#fff',C.navy,{w:1.4,d:'4 3'})+tx(120,118,'top half removed',{s:12,w:700,c:C.slate})+rc(210,110,150,30,W3,C.navy,{w:1.8})+rc(250,125,40,15,'#fff',C.navy,{w:1.4,d:'4 3'})+tx(270,156,'bottom half removed',{s:12,w:700,c:C.slate});
 return F('HALVING JOINT',o,'Halving = half the thickness is cut from each piece so they overlap','The surfaces finish flush (level)');});
d(['Mitre joint'],function(){
 var o=pg('40,70 190,70 160,100 40,100',W1,C.navy,1.8)+pg('220,70 360,70 360,100 250,100',W1,C.navy,0)+pg('60,120 90,120 90,170 60,170',W3,'none',0)+'';
 o=pg('50,64 150,64 120,94 50,94',W1,C.navy,1.8)+tx(90,112,'45° end',{s:12,w:700,c:C.slate})+pg('230,64 360,64 360,94 260,94',W3,'none',0);
 o=pg('50,62 220,62 190,92 50,92',W1,C.navy,1.8)+pg('50,62 80,92 80,172 50,172',W3,C.navy,1.8)+ln(50,62,80,92,C.red,3.5)+tx(250,92,'45° + 45°',{a:'start',s:15,w:800,c:C.red})+tx(250,110,'= a 90° corner',{a:'start',s:15,w:800,c:C.red});
 return F('MITRE JOINT',o,'Mitre = two pieces cut at 45° to make a 90° corner','Used on picture frames');});
d(['Dowel joint','Dowel'],function(){
 var o=rc(40,80,90,60,W1,C.navy,{w:1.8})+rc(90,100,40,20,'#fff',C.navy,{w:1.3,d:'4 3'})+rc(150,102,100,16,W3,C.navy,{r:8,w:1.8})+rc(270,80,90,60,W2,C.navy,{w:1.8})+rc(270,100,40,20,'#fff',C.navy,{w:1.3,d:'4 3'})
 +ar(200,150,200,122,C.red)+lab(200,166,'dowel (round pin)',C.red,'middle')+tx(85,160,'hole',{s:12,w:700,c:C.slate})+tx(315,160,'hole',{s:12,w:700,c:C.slate});
 return F('DOWEL JOINT',o,'Dowel joint = round wooden pins fit into matching holes','Dowels line up and strengthen the joint');});
d(['Housing joint','Through housing','Stopped housing'],function(){
 var o=tx(110,66,'THROUGH',{s:13,w:800,c:C.blue})+rc(50,76,120,84,W1,C.navy,{w:1.8})+rc(50,108,120,16,W4,C.navy)+tx(110,178,'groove reaches both edges',{s:12,w:700,c:C.slate})
 +tx(300,66,'STOPPED',{s:13,w:800,c:C.blue})+rc(240,76,120,84,W1,C.navy,{w:1.8})+rc(240,108,90,16,W4,C.navy)+tx(300,178,'groove stops before the edge',{s:12,w:700,c:C.slate});
 return F('HOUSING JOINT',o,'Housing = a groove across a board that holds the end of another','Through goes edge to edge. Stopped does not');});
d(['Rebate joint','Corner rebate joint'],function(){
 var o=pg('60,60 160,60 160,100 110,100 110,170 60,170',W1,C.navy,1.8)+rc(190,100,100,70,W2,C.navy,{w:1.8})+ar(185,100,135,100,C.red,0.1)+tx(110,184,'',{})+lab(64,56,'rebate = step',C.red)+ar(250,62,246,96,C.blue,2)+tx(0,0,'',{});
 o=pg('50,60 150,60 150,98 100,98 100,170 50,170',W1,C.navy,1.8)+tx(100,50,'',{})+ar(180,76,126,80,C.red)+lab(186,72,'rebate = a step')+lab(186,88,'cut along an edge')+rc(220,112,110,56,W2,C.navy,{w:1.8})+tx(275,186,'other piece fits',{s:12,w:700,c:C.slate});
 return F('REBATE JOINT',o,'Rebate = a step-shaped recess cut along an edge','Not a refund of money');});
d(['Biscuit joint'],function(){
 var o=rc(40,80,140,50,W1,C.navy,{w:1.8})+rc(200,80,140,50,W2,C.navy,{w:1.8})+'<ellipse cx="190" cy="105" rx="32" ry="12" fill="'+W3+'" stroke="'+C.navy+'" stroke-width="1.8"/>'+ar(190,160,190,120,C.red)+lab(190,176,'biscuit (oval piece of beech)',C.red,'middle')+tx(110,70,'board 1',{s:12,w:700,c:C.slate})+tx(270,70,'board 2',{s:12,w:700,c:C.slate});
 return F('BISCUIT JOINT',o,'Biscuit joint = an oval wooden biscuit in slots in two boards','Glue makes it swell and hold. Not a food biscuit');});
// ---------- MARKING & MEASURING ----------
d(['Try square'],function(){
 var o=rc(40,84,320,60,W1,C.navy,{w:1.8})+rc(40,60,0,0)+rc(34,70,18,88,'#6b4423',C.navy,{w:1.5})+rc(52,100,170,10,'#cbd5e1',C.navy,{w:1.5})+ln(60,100,60,100)+ln(130,84,130,144,C.red,2.4)+tx(110,172,'stock (handle) against the edge',{s:12,w:700,c:C.slate})+tx(200,96,'blade',{s:12,w:700,c:C.slate})+tx(290,124,'line at 90°',{s:13,w:800,c:C.red});
 return F('TRY SQUARE',o,'Try square = checks and marks a 90° angle','Not "try" as in an attempt');});
d(['Marking gauge'],function(){
 var o=rc(40,96,300,56,W1,C.navy,{w:1.8})+rc(40,96,300,0)+rc(92,70,36,28,'#6b4423',C.navy,{w:1.5})+rc(104,98,6,0)+ln(106,98,106,110,C.navy,2.5)+ln(40,110,340,110,C.red,2.2)+dar(60,96,60,110,C.blue,2)+tx(210,72,'set distance from the edge',{s:12,w:800,c:C.blue})+tx(240,134,'scribed line (parallel to the edge)',{s:12,w:800,c:C.red})+tx(60,172,'',{});
 return F('MARKING GAUGE',o,'Marking gauge = scratches a line parallel to an edge','The pin marks at a set distance');});
d(['Marking knife'],function(){
 var o=rc(40,90,300,60,W1,C.navy,{w:1.8})+ln(40,120,340,120,C.navy,1)+pg('130,76 200,76 206,92 130,98','#cbd5e1',C.navy,1.5)+tx(220,70,'',{})+ln(168,98,168,120,C.navy,2.5)+ln(120,120,260,120,C.red,2.2)+lab(210,146,'fine cut line',C.red)+lab(240,84,'marking knife',C.slate,'start');
 return F('MARKING KNIFE',o,'Marking knife = cuts a fine line to guide a saw or chisel','The shoulder line is cut with it');});
d(['Mortise gauge'],function(){
 var o=rc(40,96,300,56,W1,C.navy,{w:1.8})+rc(100,70,40,26,'#6b4423',C.navy,{w:1.5})+ln(112,96,112,108,C.navy,2.5)+ln(128,96,128,108,C.navy,2.5)+ln(40,108,340,108,C.red,2.2)+ln(40,124,340,124,C.red,2.2)+dar(300,108,300,124,C.blue,1.6)+lab(212,86,'two pins = two lines',C.blue)+tx(190,172,'width of the mortise',{s:12,w:700,c:C.slate});
 return F('MORTISE GAUGE',o,'Mortise gauge = a marking gauge with two pins','It marks both sides of a mortise or tenon at once');});
d(['Sliding bevel'],function(){
 var o=rc(40,130,300,26,W1,C.navy,{w:1.8})+rc(110,94,18,44,'#6b4423',C.navy,{w:1.5})+pg('116,100 220,60 226,70 122,112','#cbd5e1',C.navy,1.5)+'<path d="M146 130 A30 30 0 0 0 138 112" fill="none" stroke="'+C.red+'" stroke-width="2.5"/>'+tx(270,100,'copies and',{s:13,w:800,c:C.red})+tx(270,116,'marks any angle',{s:13,w:800,c:C.red});
 return F('SLIDING BEVEL',o,'Sliding bevel = an adjustable tool to set and copy angles','');});
d(['Winding sticks'],function(){
 var o=pg('60,150 300,150 330,128 90,128',W1,C.navy,1.5)+rc(0,0,0,0)+pg('78,116 108,126 108,134 78,124','#6b4423',C.navy,1.4)+pg('292,106 322,116 322,124 292,114','#6b4423',C.navy,1.4)+ln(78,118,322,108,C.red,1.4,'4 3')+ln(78,121,322,112,C.slate,0.1)+tx(200,92,'sight along the tops',{s:13,w:800,c:C.red})+tx(200,176,'if the sticks are not parallel, the board is twisted',{s:12,w:700,c:C.slate});
 return F('WINDING STICKS',o,'Winding sticks = two straight sticks that show if a board is twisted','');});
d(['Face side and face edge'],function(){
 var ox=96,oy=164,a=130,b=50,h=26,u=[0.866,-0.5],v=[-0.866,-0.5];function p(i,j,k){return [ox+i*a*u[0]+j*b*v[0],oy+i*a*u[1]+j*b*v[1]-k*h];}
 var t=p(0.5,0.5,1),e=p(0.5,0,0.5);
 var o=window.V2.cub(ox,oy,a,b,h,W1,W2,W3)+tx(t[0],t[1]+8,'~',{s:26,w:900,c:C.red})+tx(e[0],e[1]+7,'×',{s:20,w:900,c:C.blue})+ar(300,86,t[0]+16,t[1]-2,C.red)+tx(304,84,'face side',{a:'start',s:14,w:800,c:C.red})+ar(300,160,e[0]+14,e[1]+6,C.blue)+tx(304,168,'face edge',{a:'start',s:14,w:800,c:C.blue});
 return F('FACE SIDE AND EDGE',o,'Face side and face edge = two flat, straight surfaces at 90°','All marking out starts from these two');});
d(['Cross-cut saw','Rip saw'],function(){
 var o=tx(110,62,'CROSS-CUT',{s:13,w:800,c:C.blue})+rc(40,72,140,70,W1,C.navy,{w:1.8})+grain(40,72,140,70,6)+ln(110,64,110,150,C.red,2.5,'6 3')+tx(110,164,'cuts ACROSS the grain',{s:12,w:700,c:C.slate})
 +tx(290,62,'RIP',{s:13,w:800,c:C.blue})+rc(220,72,140,70,W1,C.navy,{w:1.8})+grain(220,72,140,70,6)+ln(212,107,368,107,C.red,2.5,'6 3')+tx(290,164,'cuts ALONG the grain',{s:12,w:700,c:C.slate});
 return F('CROSS-CUT AND RIP SAWS',o,'Cross-cut saw cuts across the grain. Rip saw cuts along it','The teeth are shaped differently');});
d(['Bevel-edged chisel','Firmer chisel'],function(){
 function ch(x,y){return rc(x,y,56,20,W4,C.navy,{r:8,w:1.5})+rc(x+56,y+4,16,12,'#94a3b8',C.navy,{w:1.4})+pg((x+72)+','+(y+5)+' '+(x+160)+','+(y+5)+' '+(x+166)+','+(y+15)+' '+(x+72)+','+(y+15),'#cbd5e1',C.navy,1.5);}
 var o=ch(40,70)+tx(68,106,'handle',{s:12,w:700,c:C.slate})+tx(160,106,'steel blade',{s:12,w:700,c:C.slate})
 +tx(120,138,'BEVEL-EDGED',{s:12,w:800,c:C.blue})+pg('70,148 110,148 104,160 76,160','#cbd5e1',C.navy,1.8)+tx(240,138,'FIRMER',{s:12,w:800,c:C.blue})+rc(218,148,44,12,'#cbd5e1',C.navy,{w:1.8})+tx(120,176,'sloping sides: reach corners',{s:11.5,w:700,c:C.slate})+tx(290,176,'square sides: strong',{s:11.5,w:700,c:C.slate})+tx(200,124,'cross-section of each blade:',{s:10.5,w:600,c:C.slate});
 return F('CHISELS',o,'Bevel-edged chisel = sloping sides, good for corners','Firmer chisel = strong, square sides');});
d(['Sole (plane sole)','Mouth (plane mouth)','Cap iron','Cutting iron','Adjusting lever'],function(){
 var o=rc(60,130,260,16,'#94a3b8',C.navy,{w:1.8})+pg('120,130 150,70 170,70 170,130','#cbd5e1',C.navy,1.4)+pg('150,130 196,76 204,82 170,130','#475569',C.navy,1.4)+rc(224,100,60,30,'#6b4423',C.navy,{w:1.5})+ci(110,104,12,'#6b4423',C.navy,1.5)
 +ar(64,170,90,148,C.red)+lab(30,184,'sole = flat bottom',C.red)+ar(176,176,166,148,C.blue)+lab(150,190,'mouth = slot',C.blue)+ar(250,66,196,82,C.green)+lab(210,60,'cutting iron (blade)',C.green)+ar(110,62,140,80,C.amber)+lab(24,60,'cap iron',C.amber);
 return F('HAND PLANE PARTS',o,'Sole = flat bottom. Mouth = slot where the blade shows','Cutting iron = the sharp blade');});
d(['Spokeshave'],function(){
 var o='<path d="M60 150 Q200 98 340 150" fill="none" stroke="'+W3+'" stroke-width="18" stroke-linecap="round"/>'+rc(86,76,24,34,'#6b4423',C.navy,{w:1.5})+rc(290,76,24,34,'#6b4423',C.navy,{w:1.5})+rc(110,86,180,12,'#cbd5e1',C.navy,{w:1.5})+pg('186,98 214,98 206,116 194,116','#475569',C.navy,1.4)+tx(200,70,'two handles',{s:12,w:700,c:C.slate})+tx(200,176,'blade shaves the curved surface',{s:13,w:800,c:C.red});
 return F('SPOKESHAVE',o,'Spokeshave = a hand tool with a short blade for curved shapes','');});
d(['Grain','Knot'],function(){
 var o=rc(40,70,320,90,W1,C.navy,{w:1.8})+grain(40,70,320,90,7)+'<ellipse cx="250" cy="115" rx="22" ry="14" fill="'+W4+'"/>'+ar(250,176,250,134,C.red)+lab(250,190,'knot (hard, dark)',C.red,'middle')+ar(100,176,100,142,C.blue)+lab(100,190,'grain lines',C.blue,'middle');
 return F('GRAIN',o,'Grain = the lines in wood from the direction of its fibres','Cut and plane with the grain, not against it');});
d(['Seasoning'],function(){
 var o=rc(30,72,100,70,'#b7d0a2',C.navy,{w:1.8})+tx(80,112,'GREEN',{s:14,w:900,c:'#166534'})+tx(80,128,'wet wood',{s:12,w:700,c:C.slate})+ar(142,108,230,108,C.red,3)+tx(186,98,'drying',{s:13,w:800,c:C.red})+rc(244,72,100,70,W1,C.navy,{w:1.8})+tx(294,112,'SEASONED',{s:13,w:900,c:C.navy})+tx(294,128,'dry wood',{s:12,w:700,c:C.slate})+tx(190,168,'air: 1 year per 25 mm   ·   kiln: a few days',{s:12,w:700,c:C.slate});
 return F('SEASONING',o,'Seasoning = drying freshly cut wood so it does not bend or crack','Not adding salt to food');});
d(['Hardwood','Softwood'],function(){
 var o=ci(100,98,28,'#86c27a',C.navy,2)+rc(95,124,10,24,W4,C.navy)+tx(100,64,'HARDWOOD',{s:13,w:800,c:C.blue})+tx(100,168,'broad-leaved tree',{s:12,w:700,c:C.slate})+pg('300,76 276,114 324,114','#2f7d4f',C.navy,2)+pg('300,96 270,132 330,132','#2f7d4f',C.navy,2)+rc(294,132,12,18,W4,C.navy)+tx(300,64,'SOFTWOOD',{s:13,w:800,c:C.blue})+tx(300,168,'needle-leaved tree (conifer)',{s:12,w:700,c:C.slate});
 return F('HARDWOOD / SOFTWOOD',o,'Hardwood = broad-leaved trees. Softwood = conifers (needles)','Hard and soft do NOT always mean how hard the wood is');});
d(['Plywood'],function(){
 var o='',cs=[W1,W2,W1,W2,W1];for(var i=0;i<5;i++){o+=rc(70,66+i*16,260,16,cs[i],C.navy,{w:1.4});o+=i%2==0?ln(80,74+i*16,320,74+i*16,'#c9a56a',1):tx(0,0,'',{})+ln(120,70+i*16,120,78+i*16,W4,2)+ln(200,70+i*16,200,78+i*16,W4,2)+ln(280,70+i*16,280,78+i*16,W4,2);}
 o+=tx(200,168,'thin layers, grain at 90° to each other',{s:13,w:800,c:C.red});
 return F('PLYWOOD',o,'Plywood = thin layers of wood glued with grain at 90°','This makes it strong and stops it warping');});
d(['Blockboard','Chipboard','MDF','Manufactured board'],function(){
 var o=tx(70,64,'BLOCKBOARD',{s:11,w:800,c:C.blue});o+=rc(30,72,80,70,W1,C.navy,{w:1.4});for(var i=0;i<6;i++)o+=rc(30,82+i*9,80,0,'none',C.navy,{w:0.8});
 o+=rc(30,72,80,10,W2,C.navy,{w:1.2})+rc(30,132,80,10,W2,C.navy,{w:1.2})+tx(70,160,'strips inside',{s:12,w:700,c:C.slate})
 +tx(200,64,'CHIPBOARD',{s:11,w:800,c:C.blue})+rc(160,72,80,70,W1,C.navy,{w:1.4});for(var j=0;j<22;j++)o+=rc(166+(j*37)%66,78+(j*23)%56,10,5,W3,null);o+=tx(200,160,'chips + glue',{s:12,w:700,c:C.slate})
 +tx(330,64,'MDF',{s:11,w:800,c:C.blue})+rc(290,72,80,70,'#c9a66b',C.navy,{w:1.4});for(var k=0;k<30;k++)o+=ln(296+(k*13)%68,78+(k*17)%56,300+(k*13)%68,80+(k*17)%56,'#a8742f',1);o+=tx(330,160,'fine fibres, smooth',{s:12,w:700,c:C.slate});
 return F('MANUFACTURED BOARDS',o,'Manufactured board = a flat board made from wood pieces and glue','Examples: blockboard, chipboard and MDF');});
// ---------- WORKHOLDING ----------
d(['G-cramp'],function(){
 var o='<path d="M120 70 H250 V150 H120" fill="none" stroke="#475569" stroke-width="14" stroke-linejoin="round"/>'+rc(104,60,0,0)+rc(100,96,70,30,W1,C.navy,{w:1.8})+rc(166,102,14,18,W3,C.navy,{w:1.2})+ln(250,110,200,110,C.navy,6)+rc(172,98,16,24,'#475569',C.navy,{w:1.4})+ln(250,124,280,124,C.navy,5)+ln(280,114,280,134,C.navy,5)+tx(185,172,'shaped like the letter G',{s:12,w:700,c:C.slate})+lab(280,70,'screw tightens',C.red)+ar(300,76,250,104,C.red,0.1);
 o='<path d="M120 66 H260 V148 H120" fill="none" stroke="#475569" stroke-width="12" stroke-linejoin="round"/>'+rc(150,130,60,12,'#94a3b8',C.navy,{w:1.4})+rc(140,100,80,30,W1,C.navy,{w:1.8})+ln(180,48,180,96,'#475569',7)+rc(168,96,24,6,'#94a3b8',C.navy,{w:1.2})+ln(160,48,200,48,C.navy,6)+tx(214,52,'screw',{a:'start',s:12,w:800,c:C.red})+tx(100,138,'fixed jaw',{a:'end',s:11,w:700,c:C.slate})+tx(190,172,'G-cramp: holds work tightly',{s:13,w:800,c:C.slate});
 return F('G-CRAMP',o,'G-cramp = a clamp shaped like the letter G','Cramp = hold tightly. Not a leg cramp');});
d(['Shooting board'],function(){
 var o=rc(40,120,320,22,W3,C.navy,{w:1.8})+rc(40,96,320,0)+rc(100,96,90,24,W1,C.navy,{w:1.8})+rc(190,96,14,24,'#6b4423',C.navy,{w:1.4})+pg('250,86 250,120 330,120 330,100 290,86','#94a3b8',C.navy,1.8)+tx(150,86,'workpiece',{s:12,w:700,c:C.slate})+tx(290,76,'plane lies on its side',{s:12,w:800,c:C.red})+tx(200,172,'planes the end square (90°) or at 45°',{s:13,w:700,c:C.slate});
 return F('SHOOTING BOARD',o,'Shooting board = a jig that holds wood while you plane the end','It gives an exact 90° or 45° end');});
d(['Stile and rail'],function(){
 var o=rc(110,60,26,116,W2,C.navy,{w:1.8})+rc(264,60,26,116,W2,C.navy,{w:1.8})+rc(136,60,128,26,W1,C.navy,{w:1.8})+rc(136,150,128,26,W1,C.navy,{w:1.8})+ar(84,118,106,118,C.red,2.2)+tx(30,114,'stile',{a:'start',s:14,w:800,c:C.red})+tx(30,130,'upright',{a:'start',s:12,w:700,c:C.slate})+ar(200,190,200,178,C.blue)+tx(200,204,'rail = cross piece',{s:14,w:800,c:C.blue})+tx(200,118,'frame',{s:13,w:700,c:C.slate});
 return F('STILE AND RAIL',o,'Stile = upright side piece. Rail = cross piece','They make a frame, such as a door');});
d(['Tailstock','Tool rest'],function(){
 var o=rc(30,128,340,16,'#94a3b8',C.navy,{w:1.8})+rc(40,92,50,36,'#64748b',C.navy,{w:1.8})+rc(310,100,50,28,'#64748b',C.navy,{w:1.8})+rc(90,106,220,20,W2,C.navy,{w:1.5})+rc(150,98,0,0)+rc(150,124,90,10,'#475569',C.navy,{w:1.2})+tx(65,82,'headstock',{s:12,w:800,c:C.blue})+tx(335,90,'tailstock',{s:12,w:800,c:C.red})+tx(195,154,'tool rest',{s:12,w:800,c:C.slate})+tx(200,96,'wood spins between centres',{s:12,w:700,c:C.slate});
 return F('WOODTURNING LATHE',o,'Tailstock = supports the free end of the wood on a lathe','Tool rest = supports the turning tool');});
d(['Countersink bit'],function(){
 var o=rc(60,90,110,46,W1,C.navy,{w:1.8})+pg('100,90 130,90 120,110 110,110',W3,C.navy,1.4)+ln(115,60,115,90,'#475569',5)+tx(115,160,'countersink hole',{s:12,w:800,c:C.slate})+rc(230,90,110,46,W1,C.navy,{w:1.8})+pg('250,90 320,90 300,92 270,92',W3,'none',0)+pg('268,90 302,90 300,100 270,100',W3,C.navy,1.2)+pg('270,90 300,90 297,100 273,100','#475569',C.navy,1.4)+ln(285,100,285,134,'#475569',5)+tx(285,160,'screw head sits flush',{s:12,w:800,c:C.slate});
 return F('COUNTERSINK',o,'Countersink = a cone-shaped hole so the screw head sits flush','');});
d(['Cutting list'],function(){
 var o=rc(80,60,240,112,'#fff',C.navy,{r:4,w:1.8})+tx(200,82,'CUTTING LIST',{s:13,w:900})+ln(90,90,310,90,C.navy,1.5);['Leg ×4   400 × 40 × 40','Rail ×4   300 × 60 × 20','Top ×1   500 × 400 × 18'].forEach(function(s,i){o+=tx(100,112+i*20,s,{a:'start',s:13,w:700,c:C.slate});});
 return F('CUTTING LIST',o,'Cutting list = every part you need, with sizes and quantities','You read it before you start cutting');});
d(['Danish oil','Varnish','Lacquer','Wood stain','Beeswax finish','Finishing'],function(){
 var o=rc(60,134,280,26,W1,C.navy,{w:1.8})+grain(60,134,280,26,2)+rc(60,118,280,16,'#fbbf24',C.navy,{w:1.2})+rc(60,104,280,14,'#fde68a',C.navy,{w:1.2})+tx(200,96,'finish (coats)',{s:12,w:800,c:C.red})+tx(200,176,'bare wood',{s:12,w:700,c:C.slate})+tx(200,74,'protects the wood and improves how it looks',{s:12,w:700,c:C.slate});
 return F('FINISHING',o,'Finishing = a coating that protects wood and improves its look','Varnish, lacquer, oil, wax and stain are finishes');});
d(['Wasting (waste wood)'],function(){
 var o=rc(60,80,280,60,W1,C.navy,{w:1.8})+rc(130,80,60,40,'#fecaca',C.red,{d:'5 3',w:1.5})+tx(160,108,'× × ×',{s:18,w:900,c:C.red})+tx(200,164,'cross = waste wood to remove',{s:13,w:800,c:C.red});
 return F('WASTING',o,'Wasting = removing the unwanted wood between saw cuts','Not "wasting" time or money');});
d(['Chopping (mortise chopping)','Paring'],function(){
 var o=tx(110,64,'PARING',{s:13,w:800,c:C.blue})+rc(40,112,140,36,W1,C.navy,{w:1.8})+pg('70,98 130,84 140,94 82,110','#cbd5e1',C.navy,1.4)+ar(124,76,116,92,C.red)+tx(110,168,'push by hand: thin slices',{s:12,w:700,c:C.slate})+tx(290,64,'CHOPPING',{s:13,w:800,c:C.blue})+rc(220,112,140,36,W1,C.navy,{w:1.8})+rc(284,92,12,56,'#cbd5e1',C.navy,{w:1.4})+rc(272,76,36,16,'#a8742f',C.navy,{w:1.4})+ar(290,68,290,76,C.red)+tx(290,168,'mallet hits the chisel',{s:12,w:700,c:C.slate});
 return F('PARING AND CHOPPING',o,'Paring = thin slices with hand pressure. Chopping = hit with a mallet','');});
})();
