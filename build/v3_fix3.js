// Tier 1 diagram redraws (Nov 2026 audit), batch 1
(function(){
var X=window.V2,H=window.V3H,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,F=window.FC;
if(!H)return;
var iso=H.iso,box=H.box,P=H.P,NV=C.navy;
function lab(x,y,t,c,a,s){return tx(x,y,t,{a:a||'middle',s:s||12,w:800,c:c||C.red});}
function pth(d,f,s,w,da){return '<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||2)+'" stroke-linejoin="round" stroke-linecap="round"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';}
function rr(x,y,w,h,r,f,sw){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+NV+'" stroke-width="'+(sw||2)+'" stroke-linejoin="round"/>';}
function el(cx,cy,rx,ry,f,sw,rot){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+NV+'" stroke-width="'+(sw||2)+'"'+(rot?' transform="rotate('+rot+' '+cx+' '+cy+')"':'')+'/>';}
function thick(d,outer,inner,wo,wi){return pth(d,null,outer,wo)+pth(d,null,inner,wi);}
function sd(subjs,names,fn){subjs.forEach(function(s){X.sdef(s,names,fn);});}
var ALL=['Practical Metalworking','Design & Manufacture','Practical Woodworking','Graphic Communication','Engineering Science'];
var PAPER={top:'#ffffff',lo:'#f1f5f9',hi:'#e2e8f0'},PB={top:'#f1f5f9',lo:'#e2e8f0',hi:'#cbd5e1'},PD={top:'#475569',lo:'#334155',hi:'#1e293b'},PG={top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'};

// ---- Squareness (kept inside the frame) ----
sd(['Practical Woodworking'],['Squareness'],function(){var o='',G='#16a34a',W='#d9a864';
 o+=lab(200,66,'try square held against the end of the board',C.slate,'middle',11);
 // true
 o+=rr(40,98,16,86,2,'#a8742f',2)+pg('56,106 172,106 172,176 56,176',W,NV,2)+rr(40,98,134,10,2,'#cbd5e1',1.8);
 o+=lab(108,200,'true 90° - no gap',G,'middle',12);
 // gap
 o+=rr(228,98,16,86,2,'#a8742f',2)+pg('244,106 360,106 360,176 268,176',W,NV,2)+pg('244,110 268,176 244,176','#fff7ed',C.red,1.6)+rr(228,98,134,10,2,'#cbd5e1',1.8);
 o+=ar(236,190,250,172,C.red,2)+lab(312,200,'gap = not square',C.red,'middle',12);
 return F('SQUARENESS',o,'Squareness = how exactly two edges meet at a right angle (90°)','Checked with a try square');});

// ---- SCAMPER (list layout, nothing overlaps) ----
sd(['Design & Manufacture'],['SCAMPER'],function(){var o='',cs=['#fca5a5','#fdba74','#fde047','#86efac','#7dd3fc','#c4b5fd','#f9a8d4'],
 L=['S','C','A','M','P','E','R'],W=['Substitute','Combine','Adapt','Modify','Put to other use','Eliminate','Reverse'],
 T=['swap in something else','join two ideas or parts','copy an idea from elsewhere','change its size or shape','find a new job for it','take away what is not needed','turn it round or flip it'],i;
 for(i=0;i<7;i++){var y=52+i*20;o+=rr(36,y,18,17,3,cs[i],1.8)+tx(45,y+13.5,L[i],{a:'middle',s:13,w:900,c:NV})+tx(64,y+13,W[i],{a:'start',s:12,w:800,c:NV})+tx(168,y+13,T[i],{a:'start',s:11,w:600,c:C.slate});}
 return F('SCAMPER',o,'SCAMPER = a checklist of seven prompts to improve a product or find new ideas','Substitute, Combine, Adapt, Modify, Put to other use, Eliminate, Reverse');});

// ---- Printer ----
sd(['Graphic Communication'],['printer'],function(){var p=iso(190,128,0.86),o='';
 o+=box(p,-46,-6,-35,-32,24,36,PAPER);
 o+=box(p,-62,62,-36,36,0,24,PB)+box(p,-56,56,-30,30,24,7,PG);
 o+=box(p,34,52,-16,8,31,1.5,PD);
 o+=pg(P([p(62,-26,8),p(62,26,8),p(62,26,15),p(62,-26,15)]),'#0f172a',NV,1.6);
 o+=box(p,56,94,-22,22,9,1.6,PAPER);
 o+=ar(96,84,160,78,C.blue,2)+lab(96,72,'paper in',C.blue,'middle',12);
 o+=ar(338,158,290,166,C.red,2)+lab(342,150,'paper out',C.red,'middle',12);
 o+=lab(200,200,'file in, paper out',C.slate,'middle',12);
 return F('PRINTER',o,'Printer = an output device that puts a digital file onto paper','Output device');
});

// ---- Vehicle wrap / decal ----
sd(['Graphic Communication'],['vehicle wrap','decal'],function(){var o='';
 var body='M56 134 L56 118 Q56 106 72 104 L108 98 Q124 68 152 64 L240 64 Q268 66 286 94 L326 101 Q344 105 344 120 L344 134 Z';
 o+=pth(body,'#e2e8f0',NV,2.4);
 o+=pth('M118 96 Q130 74 154 71 L196 71 L196 96 Z','#bfdbfe',NV,2)+pth('M204 71 L238 71 Q254 73 268 96 L204 96 Z','#bfdbfe',NV,2);
 o+=ln(200,71,200,130,NV,1.6)+rr(208,104,16,4,2,'#94a3b8',1.4);
 o+=pth('M56 108 L344 108 L344 126 L56 126 Z','#ef4444','#b91c1c',1.2);
 o+=pth('M326 108 L344 108 L344 122 Z','#fca5a5',NV,1.4);
 o+=ci(112,134,22,'#cbd5e1',NV,2)+ci(112,134,17,'#1e293b',NV,2)+ci(112,134,8,'#cbd5e1',NV,1.6)+ci(112,134,3,'#64748b');
 o+=ci(288,134,22,'#cbd5e1',NV,2)+ci(288,134,17,'#1e293b',NV,2)+ci(288,134,8,'#cbd5e1',NV,1.6)+ci(288,134,3,'#64748b');
 o+=lab(200,122,'YOUR LOGO','#fff','middle',13);
 o+=ar(200,170,200,130,C.red,2)+lab(200,184,'printed vinyl stuck over the vehicle',C.slate,'middle',12);
 return F('VEHICLE WRAP / DECAL',o,'Vehicle wrap / decal = a printed vinyl sticker or skin stuck onto a surface to advertise or decorate','Wrap covers a large area');});

// ---- Pincers (carpenter's end-cutting pincers, drawn along the tool axis then tilted) ----
sd(['Practical Woodworking'],['Pincers'],function(){var o='',K='#1f2937',B='#2563eb',M='#d5dde7';
 // one forged half (upper jaw -> lower handle); the other half is its mirror, so the two cross at the pivot
 var half=function(){var h='';
  h+=pth('M-2 -2 Q-12 -20 0 -40 Q14 -58 42 -56 Q68 -52 76 -30 L90 -2 Q112 14 170 14 L170 28 Q112 32 84 14 L70 -2 L56 -2 Q55 -28 38 -28 Q21 -28 20 -2 Z',K,NV,2.6);
  h+=pth('M-2 -2 Q-12 -20 0 -40 Q6 -48 16 -52 Q6 -36 10 -20 Q12 -8 20 -2 Z',M,NV,2.2);
  h+=pth('M-6 -22 Q-4 -34 4 -43',null,'#ffffff',2);
  h+=pth('M34 -52 Q60 -48 72 -34',null,'#475569',2);
  h+=thick('M166 22 L290 24',NV,K,22,17)+thick('M276 24 L400 26',NV,B,21,16);
  return h;};
 o+='<g transform="translate(50,166) rotate(-22) scale(.68)">'+half()+'<g transform="scale(1,-1)">'+half()+'</g>'+ci(78,0,13,'#334155',NV,2.6)+ci(78,0,4.5,'#cbd5e1')+'</g>';
 o+=lab(20,122,'jaws',C.red,'middle',12)+ar(26,128,38,144,C.red,2);
 o+=lab(72,104,'pivot',C.slate,'middle',12)+ar(86,110,100,130,C.slate,1.8);
 o+=lab(342,156,'long handles',C.blue,'middle',12)+ar(300,144,240,114,C.blue,2);
 return F('PINCERS',o,'Pincers = a tool with two long handles and strong jaws, used to pull out nails','Pull with a rocking movement');});

// ---- Scroll saw (side view) ----
sd(['Practical Woodworking'],['Scroll saw'],function(){var o='';
 o+=rr(108,170,196,16,3,'#475569',2)+rr(118,146,176,24,3,'#64748b',2);
 o+=rr(106,138,150,9,2,'#cbd5e1',1.8);
 o+=pth('M262 170 L262 80 Q262 56 238 56 L150 56 Q132 56 132 72 L132 84 L150 84 L238 84 Q246 84 246 92 L246 170 Z','#64748b',NV,2.2);
 o+=rr(128,84,16,12,2,'#94a3b8',1.6)+rr(128,150,16,10,2,'#94a3b8',1.6);
 o+=rr(150,128,62,10,2,'#d9a864',1.8);
 o+=ln(136,96,136,150,C.red,2.4);
 o+=ar(110,100,110,126,C.red,1.8)+ar(110,126,110,100,C.red,1.8);
 o+=lab(92,92,'thin blade',C.red,'end',11)+lab(92,106,'moves up',C.red,'end',11)+lab(92,120,'and down',C.red,'end',11);
 o+=ar(70,142,104,142,C.blue,1.8)+lab(58,146,'table',C.blue,'end',11);
 return F('SCROLL SAW','<g transform="translate(0,8)">'+o+'</g>','Scroll saw = a machine with a thin blade that moves up and down to cut tight curves','For fretwork and fine detail');});

// ---- Brake (disc brake, cross-section) ----
sd(['Engineering Science'],['Brake'],function(){var o='';
 o+=rr(96,64,208,16,3,'#f97316',2)+rr(96,64,28,104,3,'#f97316',2)+rr(276,64,28,104,3,'#f97316',2);
 o+=rr(100,96,20,50,2,'#93c5fd',1.6)+rr(280,96,20,50,2,'#93c5fd',1.6);
 o+=rr(124,98,18,46,2,'#cbd5e1',1.8)+rr(258,98,18,46,2,'#cbd5e1',1.8);
 o+=rr(142,92,22,58,2,'#334155',2)+rr(236,92,22,58,2,'#334155',2);
 o+=rr(182,52,36,128,3,'#94a3b8',2.2)+ln(190,60,190,172,'#e2e8f0',2)+ln(210,60,210,172,'#64748b',1.6);
 o+=ar(150,122,178,122,C.red,2.4)+ar(250,122,222,122,C.red,2.4);
 o='<g transform="translate(0,6)">'+o+'</g>';
 o+=lab(200,53,'disc (spins with the wheel)',C.slate,'middle',11);
 o+=lab(46,104,'caliper',C.orange||'#c2410c','middle',12)+ar(66,110,92,128,'#c2410c',1.8);
 o+=lab(356,100,'fluid',C.blue,'middle',12)+lab(356,114,'pressure',C.blue,'middle',12)+ar(336,120,304,134,C.blue,1.8);
 o+=lab(200,203,'pads squeeze the disc: friction slows it',C.red,'middle',12);
 return F('BRAKE',o,'Brake = a device that slows or stops something by using friction','Brakes turn movement energy into heat');});

// ================= Tier 1, batch 2 =================
// ---- Planned obsolescence ----
sd(['Design & Manufacture'],['Planned obsolescence'],function(){var o='';
 function phone(x,y,st){var r='',scr=st==='new'?'#bfdbfe':(st==='old'?'#e2e8f0':'#bfdbfe');
  r+=rr(x,y,52,84,9,'#475569',2.2)+rr(x+5,y+9,42,60,3,scr,1.6)+ci(x+26,y+76,3,'#94a3b8',1.2);
  if(st==='old'){r+=pth('M'+(x+14)+' '+(y+12)+' L'+(x+26)+' '+(y+36)+' L'+(x+20)+' '+(y+44)+' L'+(x+38)+' '+(y+66),null,C.red,2.2);
   r+=rr(x+16,y+20,20,10,2,'#fff',1.4)+rr(x+17.5,y+22,4,6,1,C.red,0.6);}
  if(st==='new'||st==='new2'){r+=pth('M'+(x+15)+' '+(y+38)+' L'+(x+23)+' '+(y+47)+' L'+(x+38)+' '+(y+28),null,'#16a34a',3.4);}
  return r;}
 o+=phone(46,58,'new')+phone(174,58,'old')+phone(302,58,'new2');
 o+=ar(106,100,166,100,C.slate,2.2)+ar(234,100,294,100,C.slate,2.2);
 o+=lab(72,154,'brand new',C.green||'#16a34a','middle',12);
 o+=lab(200,154,'2 years later: worn out',C.red,'middle',12);
 o+=lab(328,154,'buy a new one',C.blue,'middle',12);
 o+=rr(40,178,70,18,4,'#fecaca',1.8)+tx(75,191,'2 years',{a:'middle',s:11,w:800,c:C.red});
 o+=pth('M112 187 L350 187',null,'#64748b',2,'6 5')+tx(232,176,'could have lasted 10 years',{a:'middle',s:10.5,w:700,c:C.slate});
 return F('PLANNED OBSOLESCENCE',o,'Planned obsolescence = designing a product to wear out or go out of date quickly','So people have to buy a replacement');});

// ---- Offset lithography ----
sd(['Graphic Communication'],['Offset lithography'],function(){var o='',I='#dc2626';
 function arc(cx,cy,r,a0,a1,c,w){var p0=[cx+r*Math.cos(a0*Math.PI/180),cy+r*Math.sin(a0*Math.PI/180)],p1=[cx+r*Math.cos(a1*Math.PI/180),cy+r*Math.sin(a1*Math.PI/180)];return pth('M'+p0[0].toFixed(1)+' '+p0[1].toFixed(1)+' A'+r+' '+r+' 0 0 1 '+p1[0].toFixed(1)+' '+p1[1].toFixed(1),null,c,w);}
 // cylinders
 o+=ci(58,98,13,'#fde68a',2)+ci(100,98,28,'#dbeafe',2.2)+ci(156,98,28,'#fde68a',2.2)+ci(156,154,28,'#e2e8f0',2.2);
 o+=ci(58,98,3,NV)+ci(100,98,3,NV)+ci(156,98,3,NV)+ci(156,154,3,NV);
 o+=arc(100,98,28,-28,28,I,4);       // ink image on plate
 o+=arc(156,98,28,152,208,I,4);      // image offset to blanket
 o+=arc(156,98,28,68,112,I,4);       // blanket carries it to the paper
 // paper
 o+=rr(110,123,230,6,1,'#ffffff',1.8)+rr(216,121.5,26,3,1,I,0.6);
 o+=lab(320,146,'paper',C.slate,'middle',10.5);
 // labels
 o+=lab(58,136,'ink roller',C.slate,'middle',10.5);
 o+=lab(100,66,'plate',C.blue,'middle',11);
 o+=lab(156,66,'blanket',C.orange||'#b45309','middle',11);
 o+=lab(190,160,'impression cylinder',C.slate,'start',10.5);
 function bd(x,y,n){return ci(x,y,8.5,I,1.6)+tx(x,y+3.8,n,{a:'middle',s:11,w:900,c:'#ffffff'});}
 o+=bd(100,98,'1')+bd(156,98,'2')+bd(156,154,'3');
 var L=lab(236,80,'1  ink on the plate',I,'start',11.5)+lab(236,98,'2  plate → blanket',I,'start',11.5)+lab(236,116,'3  blanket → paper',I,'start',11.5);
 return F('OFFSET LITHOGRAPHY','<g transform="translate(-10,-6) scale(1.12)">'+o+'</g>'+L,'Offset lithography = ink goes from a plate to a rubber blanket and then onto the paper','Used for books, newspapers and posters');});

// ---- Aesthetics ----
sd(['Design & Manufacture'],['Aesthetics'],function(){var o='',T='#14b8a6';
 o+=rr(184,54,32,14,3,'#334155',2)+pth('M190 68 Q184 84 176 96 L176 184 Q176 192 186 192 L214 192 Q224 192 224 184 L224 96 Q216 84 210 68 Z',T,NV,2.4);
 o+=pth('M182 100 L182 182',null,'#99f6e4',3);
 for(var i=0;i<5;i++)o+=ln(177,150+i*8,223,150+i*8,'#0f766e',1.8);
 o+=ci(200,118,9,'#ffffff',1.8)+pth('M196 118 L200 112 L204 118 L200 124 Z','#f97316',NV,1.2);
 o+=lab(86,92,'colour',C.blue,'middle',13)+ar(120,92,176,102,C.blue,2);
 o+=lab(86,132,'shape',C.red,'middle',13)+ar(120,130,170,126,C.red,2);
 o+=lab(318,100,'style',C.purple||'#7c3aed','middle',13)+ar(284,102,214,116,C.purple||'#7c3aed',2);
 o+=lab(318,164,'texture',C.green||'#15803d','middle',13)+ar(284,162,228,158,C.green||'#15803d',2);
 return F('AESTHETICS',o,'Aesthetics = how a product looks, feels and sounds: its shape, colour, texture and style','The appearance of a design');});

// ---- Form ----
sd(['Design & Manufacture'],['Form'],function(){var o='',W='#d9a864',D='#a8742f';
 o+=lab(200,70,'same job (to sit on), different form',C.slate,'middle',12);
 // stool (front view)
 o+=pth('M52 142 L44 186',null,NV,8)+pth('M52 142 L44 186',null,W,5)+pth('M92 142 L100 186',null,NV,8)+pth('M92 142 L100 186',null,W,5);
 o+=rr(36,128,72,14,4,'#93c5fd',2)+ln(48,168,96,168,NV,2.4);
 // dining chair (front view): slatted back, seat, four legs
 o+=rr(164,80,56,50,4,W,2)+rr(172,86,8,38,2,'#fff7ed',1.4)+rr(188,86,8,38,2,'#fff7ed',1.4)+rr(204,86,8,38,2,'#fff7ed',1.4);
 o+=rr(160,128,64,12,3,'#fca5a5',2)+rr(163,140,9,44,2,W,2)+rr(212,140,9,44,2,W,2);
 // armchair (front view): tall padded back, two arms, seat cushion, short legs
 o+=rr(272,98,92,46,14,'#a5b4fc',2.2)+rr(262,124,22,42,9,'#818cf8',2.2)+rr(352,124,22,42,9,'#818cf8',2.2);
 o+=rr(282,138,72,26,6,'#c7d2fe',2.2)+rr(262,162,112,12,4,'#818cf8',2.2)+rr(270,174,10,10,2,D,1.8)+rr(356,174,10,10,2,D,1.8);
 o+=lab(72,198,'stool',NV,'middle',12)+lab(192,198,'dining chair',NV,'middle',12)+lab(318,198,'armchair',NV,'middle',12);
 return F('FORM',o,'Form = the shape and structure of a product','Form is what you see; function is what it does');});

// ---- Clutch ----
sd(['Engineering Science'],['Clutch'],function(){var o='',BL='#93c5fd',RD='#fca5a5',OR='#f97316',SH='#cbd5e1';
 o+=lab(200,66,'engaged: both shafts turn',C.green||'#15803d','middle',11.5);
 o+=rr(40,85,136,12,2,SH,1.8)+rr(176,74,14,34,2,BL,2)+rr(190,74,6,34,1,OR,1.6)+rr(196,74,14,34,2,RD,2)+rr(210,85,150,12,2,SH,1.8);
 o+=lab(80,122,'driving shaft',C.blue,'middle',11)+lab(330,122,'driven shaft',C.red,'middle',11);
 o+=lab(200,142,'disengaged: driven shaft is free',C.red,'middle',11.5);
 o+=rr(40,165,112,12,2,SH,1.8)+rr(152,154,14,34,2,BL,2)+rr(224,154,6,34,1,OR,1.6)+rr(230,154,14,34,2,RD,2)+rr(244,165,116,12,2,SH,1.8);
 o+=ar(170,176,220,176,C.red,2)+ar(220,176,170,176,C.red,2)+lab(195,166,'gap',C.red,'middle',11);
 o+=lab(80,200,'engine side',C.slate,'middle',10.5)+lab(330,200,'wheel side',C.slate,'middle',10.5);
 return F('CLUTCH',o,'Clutch = a device that connects or disconnects two turning shafts','Used in a car to change gear');});

// ---- Crank and slider ----
sd(['Engineering Science'],['Crank and slider'],function(){var o='',cx=90,cy=128;
 o+=rr(186,108,196,42,5,'#e2e8f0',2)+ln(186,128,382,128,'#94a3b8',1.4);
 o+=ci(cx,cy,34,'#fde68a',2.4)+ci(cx,cy,5,NV);
 var px=cx+34*Math.cos(50*Math.PI/180),py=cy-34*Math.sin(50*Math.PI/180),sx=px+Math.sqrt(120*120-(cy-py)*(cy-py));
 o+=thick('M'+px.toFixed(1)+' '+py.toFixed(1)+' L'+sx.toFixed(1)+' 128',NV,'#60a5fa',9,5);
 o+=rr(sx-20,112,40,32,3,'#f87171',2.2)+ci(sx,128,5,'#ffffff',1.8)+ci(px,py,6,'#ffffff',2);
 o+=pth('M54 103 A44 44 0 0 1 94 84',null,C.slate,2.4)+pg('88,77 104,85 90,92',C.slate,C.slate,1);
 o+=lab(cx,70,'crank (turns)',C.blue,'middle',12);
 o+=lab(168,92,'connecting rod',C.slate,'middle',11);
 o+=lab(sx+50,102,'slider',C.red,'middle',12);
 o+=ar(sx-26,164,sx+66,164,C.red,2)+ar(sx+66,164,sx-26,164,C.red,2);
 o+=lab(200,194,'turning becomes back and forth',C.red,'middle',12);
 return F('CRANK AND SLIDER',o,'Crank and slider = a turning crank pushes and pulls a slider back and forth','Turning motion becomes straight-line motion');});

// ---- CAM bolt (plan view: round hole seen from above, bolt hidden inside the shelf) ----
sd(['Graphic Communication','Practical Woodworking','Design & Manufacture'],['CAM bolt'],function(){var o='',W='#d9a864',St='#94a3b8';
 o+=rr(60,78,36,112,3,W,2)+rr(96,102,204,66,3,W,2);
 o+=pth('M96 131 L224 131 M96 139 L224 139',null,'#7c5a2b',1.8,'4 3');
 o+=rr(70,131,144,8,2,St,1.8);
 for(var k=0;k<5;k++)o+=ln(72+k*5,131,77+k*5,139,'#475569',1.4);
 o+=ci(236,135,28,'#e2e8f0',2.4)+ci(236,135,23,'#fb923c',2.2)+pth('M236 113 L236 157',null,NV,2.6)+pth('M222 135 L236 135',null,'#ffffff',2.4);
 o+=ci(214,135,6.5,St,1.8);
 o+=pth('M271 143 A36 36 0 0 1 250 168',null,C.red,2.8)+pg('240,172 252.5,173.4 247.5,162.6',C.red,C.red,1);
 o+=lab(150,92,'bolt',C.blue,'middle',12)+ar(150,98,150,128,C.blue,1.8);
 o+=lab(28,126,'upright',C.slate,'middle',11.5)+lab(28,140,'panel',C.slate,'middle',11.5);
 o+=lab(190,188,'shelf panel',C.slate,'middle',12);
 o+=lab(350,104,'round cam hole',C.slate,'middle',12)+ar(326,110,266,120,C.slate,1.8);
 o+=lab(348,190,'turn the cam',C.red,'middle',12)+ar(330,180,272,162,C.red,1.8);
 return F('CAM BOLT',o,'Cam bolt = a bolt pulled tight by turning a round cam in the other part, used in flat-pack furniture','Tighten with a screwdriver');});

})();
