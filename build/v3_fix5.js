// Tier 2 redraws (Nov 2026 audit) - overnight batch A: Graphic Communication devices
(function(){
var X=window.V2,H=window.V3H,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,F=window.FC;
if(!H)return;
var iso=H.iso,box=H.box,cyl=H.cyl,P=H.P,NV=C.navy;
function lab(x,y,t,c,a,s){return tx(x,y,t,{a:a||'middle',s:s||12,w:800,c:c||C.red});}
function pth(d,f,s,w,da){return '<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||2)+'" stroke-linejoin="round" stroke-linecap="round"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';}
function rr(x,y,w,h,r,f,sw){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+NV+'" stroke-width="'+(sw||2)+'" stroke-linejoin="round"/>';}
function thick(d,outer,inner,wo,wi){return pth(d,null,outer,wo)+pth(d,null,inner,wi);}
function sd(subjs,names,fn){subjs.forEach(function(s){X.sdef(s,names,fn);});}
var PAPER={top:'#ffffff',lo:'#f1f5f9',hi:'#e2e8f0'},PB={top:'#f1f5f9',lo:'#e2e8f0',hi:'#cbd5e1'},PD={top:'#475569',lo:'#334155',hi:'#1e293b'},PG={top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'},PW={top:'#ffffff',lo:'#e2e8f0',hi:'#cbd5e1'};
function poly(p,pts,f,s,w){return pg(P(pts.map(function(q){return p(q[0],q[1],q[2]);})),f,s||NV,w||2);}
function seg(p,a,b,c,w){var u=p(a[0],a[1],a[2]),v=p(b[0],b[1],b[2]);return '<line x1="'+u[0].toFixed(1)+'" y1="'+u[1].toFixed(1)+'" x2="'+v[0].toFixed(1)+'" y2="'+v[1].toFixed(1)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';}

// ---------- figures (reused by the Device card) ----------
function scannerFig(cx,cy,k){var p=iso(cx,cy,k),o='';
 o+=box(p,-60,60,-42,42,0,14,PB);
 o+=poly(p,[[-52,-34,14],[52,-34,14],[52,34,14],[-52,34,14]],'#bfdbfe',NV,1.8);
 o+=poly(p,[[-30,-22,14.4],[22,-22,14.4],[22,24,14.4],[-30,24,14.4]],'#ffffff',NV,1.4);
 [-14,-6,2,10,18].forEach(function(y){o+=seg(p,[-24,y,14.8],[14,y,14.8],'#94a3b8',1.4);});
 o+=seg(p,[-52,12,14.6],[52,12,14.6],'#ef4444',3);
 // lid raised at the back
 o+=poly(p,[[-60,-42,14],[60,-42,14],[60,-52,58],[-60,-52,58]],'#e2e8f0',NV,2.2);
 o+=poly(p,[[-60,-52,58],[60,-52,58],[60,-50,62],[-60,-50,62]],'#cbd5e1',NV,1.6);
 return o;}
function tabletFig(cx,cy,k){var p=iso(cx,cy,k),o='';
 o+=box(p,-64,64,-44,44,0,7,PD);
 o+=poly(p,[[-54,-36,7],[54,-36,7],[54,36,7],[-54,36,7]],'#64748b',NV,1.6);
 // line being drawn
 var pts=[[-36,10],[-26,-8],[-14,-14],[-4,2],[8,16],[22,6],[34,-12]],d='';
 pts.forEach(function(q,i){var s=p(q[0],q[1],7.4);d+=(i?'L':'M')+s[0].toFixed(1)+' '+s[1].toFixed(1);});
 o+=pth(d,null,'#7dd3fc',3.2);
 // pen
 var tip=p(34,-12,7.4),end=p(58,-30,74);
 o+=thick('M'+tip[0].toFixed(1)+' '+tip[1].toFixed(1)+' L'+end[0].toFixed(1)+' '+end[1].toFixed(1),NV,'#ef4444',8*k+3,6*k+1.6);
 o+=ci(tip[0],tip[1],2.2*k+1,'#0f172a');
 return o;}
function plotterFig(cx,cy,k){var p=iso(cx,cy,k),o='';
 o+=box(p,-58,-50,-18,18,0,34,PG)+box(p,50,58,-18,18,0,34,PG);
 // paper coming out of the front
 o+=poly(p,[[-50,18,34],[50,18,34],[50,58,6],[-50,58,6]],'#ffffff',NV,1.8);
 o+=seg(p,[-34,26,31],[-34,46,13],'#2563eb',2.2)+seg(p,[-34,46,13],[-6,50,9],'#2563eb',2.2)+seg(p,[-6,50,9],[-6,30,28],'#2563eb',2.2)+seg(p,[-6,30,28],[-34,26,31],'#2563eb',2.2);
 o+=seg(p,[12,26,31],[40,30,28],'#ef4444',2.2)+seg(p,[12,34,24],[40,38,20],'#ef4444',2.2);
 // body with a slot and the pen carriage
 o+=box(p,-64,64,-22,18,34,26,PW);
 o+=poly(p,[[-60,18,38],[60,18,38],[60,18,50],[-60,18,50]],'#1e293b',NV,1.4);
 o+=box(p,6,18,14,22,36,12,{top:'#fca5a5',lo:'#f87171',hi:'#dc2626'});
 o+=seg(p,[12,22,36],[12,26,31],'#ef4444',2.4);
 return o;}
function printerFig(cx,cy,k){var p=iso(cx,cy,k),o='';
 o+=box(p,-46,-6,-35,-32,24,36,PAPER);
 o+=box(p,-62,62,-36,36,0,24,PB)+box(p,-56,56,-30,30,24,7,PG);
 o+=box(p,34,52,-16,8,31,1.5,PD);
 o+=pg(P([p(62,-26,8),p(62,26,8),p(62,26,15),p(62,-26,15)]),'#0f172a',NV,1.6);
 o+=box(p,56,94,-22,22,9,1.6,PAPER);
 return o;}

sd(['Graphic Communication'],['Scanner'],function(){var o=scannerFig(200,154,1.0);
 o+=lab(84,112,'lid',C.slate,'middle',12)+ar(104,118,150,126,C.slate,1.6);
 o+=lab(330,112,'glass',C.blue,'middle',12)+ar(310,118,262,144,C.blue,1.8);
 o+=lab(326,184,'light bar moves',C.red,'middle',12)+lab(326,198,'under the page',C.red,'middle',12)+ar(298,176,252,164,C.red,1.8);
 return F('SCANNER',o,'Scanner = an input device that copies a paper picture or document into a digital file','Input device');});

sd(['Graphic Communication'],['Graphics tablet'],function(){var o=tabletFig(150,146,1.0);
 // screen showing the same line
 o+=rr(268,84,100,66,6,'#1e293b',2.4)+rr(274,90,88,54,3,'#e0f2fe',1.6)+rr(308,150,20,10,1,'#94a3b8',1.8)+rr(290,160,56,6,3,'#64748b',1.8);
 o+=pth('M284 128 Q292 104 302 112 Q312 120 320 128 Q330 134 348 102',null,'#2563eb',3);
 o+=ar(226,156,262,132,C.red,2);
 o+=lab(318,76,'appears on screen',C.red,'middle',11.5);
 o+=lab(86,92,'pen',C.slate,'middle',12)+ar(100,98,130,118,C.slate,1.6);
 return F('GRAPHICS TABLET',o,'Graphics tablet = an input device you draw on with a pen, and the lines appear on screen','Input device');});

sd(['Graphic Communication'],['Plotter'],function(){var o=plotterFig(190,128,1.0);
 o+=lab(330,92,'pen carriage',C.red,'middle',12)+ar(312,98,222,116,C.red,1.8);
 o+=lab(60,168,'large paper',C.blue,'middle',12)+ar(84,162,106,150,C.blue,1.8);
 return F('PLOTTER',o,'Plotter = a machine that draws large, accurate drawings by moving a pen across the paper','Output device');});

sd(['Graphic Communication'],['Device'],function(){var o='';
 o+=scannerFig(76,116,0.56)+tabletFig(200,126,0.52)+printerFig(326,114,0.5);
 o+=lab(76,170,'scanner',C.slate,'middle',12)+lab(200,170,'graphics tablet',C.slate,'middle',12)+lab(326,170,'printer',C.slate,'middle',12);
 return F('DEVICE',o,'Device = a piece of hardware, such as a scanner, graphics tablet, plotter or 3D printer, used to make graphics','Hardware is the physical equipment');});


// ================= batch B: Engineering =================
function arcA(cx,cy,r,a0,a1,col,w){ // arrowed arc from angle a0 to a1 (degrees, screen coords)
 var t0=a0*Math.PI/180,t1=a1*Math.PI/180,x0=cx+r*Math.cos(t0),y0=cy+r*Math.sin(t0),x1=cx+r*Math.cos(t1),y1=cy+r*Math.sin(t1),cw=a1>a0;
 var dx=cw?-Math.sin(t1):Math.sin(t1),dy=cw?Math.cos(t1):-Math.cos(t1),nx=Math.cos(t1),ny=Math.sin(t1),L=9,W=5.5;
 var tip=[x1+dx*L,y1+dy*L],b1=[x1+nx*W,y1+ny*W],b2=[x1-nx*W,y1-ny*W];
 return pth('M'+x0.toFixed(1)+' '+y0.toFixed(1)+' A'+r+' '+r+' 0 '+(Math.abs(a1-a0)>180?1:0)+' '+(cw?1:0)+' '+x1.toFixed(1)+' '+y1.toFixed(1),null,col,w||2.6)+pg(tip[0].toFixed(1)+','+tip[1].toFixed(1)+' '+b1[0].toFixed(1)+','+b1[1].toFixed(1)+' '+b2[0].toFixed(1)+','+b2[1].toFixed(1),col,col,1);}

// ---- Belt drive ----
sd(['Engineering Science'],['Belt drive'],function(){var o='',cy=118,x1=110,x2=270,r1=24,r2=50;
 var belt='M106.1 '+(cy-23.7)+' L261.9 '+(cy-49.3)+' A50 50 0 1 1 261.9 '+(cy+49.3)+' L106.1 '+(cy+23.7)+' A24 24 0 0 1 106.1 '+(cy-23.7)+' Z';
 o+=ci(x2,cy,r2,'#dbeafe',2.4)+ci(x1,cy,r1,'#dbeafe',2.4);
 [0,60,120,180,240,300].forEach(function(a){var t=a*Math.PI/180;o+=ln(x2,cy,x2+(r2-8)*Math.cos(t),cy+(r2-8)*Math.sin(t),'#93c5fd',3);});
 o+=ci(x2,cy,r2-10,'none','#93c5fd',2)+ci(x2,cy,9,'#94a3b8',2)+ci(x1,cy,r1-7,'none','#93c5fd',2)+ci(x1,cy,7,'#94a3b8',2);
 o+=pth(belt,null,NV,9)+pth(belt,null,'#475569',5.4);
 o+=arcA(x1,cy,r1+14,200,300,C.blue,2.4)+arcA(x2,cy,r2+14,210,290,C.red,2.4);
 o+=lab(x1,cy+r1+30,'driver (small)',C.blue,'middle',12)+lab(x1,cy+r1+44,'turns faster',C.blue,'middle',11);
 o+=lab(x2,cy+r2+20,'driven (large)',C.red,'middle',12)+lab(x2,cy+r2+34,'turns slower',C.red,'middle',11);
 o+=lab(186,cy-58,'belt',C.slate,'middle',12)+ar(186,cy-50,186,cy-34,C.slate,1.6);
 return F('BELT DRIVE',o,'Belt drive = a belt around two pulleys carries turning motion','Both pulleys turn the same way');});

// ---- Pawl and ratchet ----
sd(['Engineering Science'],['Pawl and ratchet'],function(){var o='',cx=190,cy=134,R=54,r=42,n=12,d='',i;
 for(i=0;i<n;i++){var A=(-117+30*i)*Math.PI/180,T=(-117+30*i+26)*Math.PI/180,V=(-117+30*i+26.6)*Math.PI/180;
  var pv=[cx+r*Math.cos(A),cy+r*Math.sin(A)],pt=[cx+R*Math.cos(T),cy+R*Math.sin(T)],pb=[cx+r*Math.cos(V),cy+r*Math.sin(V)];
  d+=(i?'L':'M')+pv[0].toFixed(1)+' '+pv[1].toFixed(1)+' L'+pt[0].toFixed(1)+' '+pt[1].toFixed(1)+' L'+pb[0].toFixed(1)+' '+pb[1].toFixed(1)+' ';}
 d+='Z';
 o+=pth(d,'#bfdbfe',NV,2.4)+ci(cx,cy,30,'none','#93c5fd',2)+ci(cx,cy,8,'#94a3b8',2);
 [0,90,180,270].forEach(function(a){var t=(a+45)*Math.PI/180;o+=ln(cx+9*Math.cos(t),cy+9*Math.sin(t),cx+28*Math.cos(t),cy+28*Math.sin(t),'#93c5fd',4);});
 // pawl: pivot top right, tip sits in the tooth gap at the top
 var tip=[cx,cy-r-1],pv=[cx+66,cy-r-12];
 o+=thick('M'+pv[0]+' '+pv[1]+' L'+tip[0]+' '+tip[1],NV,'#fca5a5',11,7.2);
 o+=pg((tip[0]-3)+','+(tip[1]-1)+' '+(tip[0]+4)+','+(tip[1]-6)+' '+(tip[0]+4)+','+(tip[1]+6),'#ef4444',NV,1.6);
 o+=ci(pv[0],pv[1],7,'#94a3b8',2.2)+ci(pv[0],pv[1],2.4,NV)+rr(pv[0]-3,pv[1]-24,6,17,1,'#64748b',1.8);
 o+=arcA(cx,cy,R+14,-30,-76,C.green||'#16a34a',2.6).replace(/-76/g,'-76');
 o+=lab(78,128,'ratchet wheel',C.blue,'middle',12)+ar(112,130,cx-R+4,cy,C.blue,1.8);
 o+=lab(pv[0]+34,pv[1]-18,'pawl',C.red,'middle',12)+ar(pv[0]+30,pv[1]-12,pv[0]+10,pv[1]-2,C.red,1.8);
 o+=lab(326,150,'turns this way',C.green||'#16a34a','middle',11)+lab(326,164,'only: the pawl',C.green||'#16a34a','middle',11)+lab(326,178,'blocks the other',C.green||'#16a34a','middle',11);
 return F('PAWL AND RATCHET',o,'Pawl and ratchet = a toothed wheel that can only turn one way','The pawl catches the teeth');});

// ---- Shuttle valve (OR gate) ----
sd(['Engineering Science'],['Shuttle valve (OR gate)'],function(){var o='';
 // body (cross-section) with three ports
 o+=rr(120,108,160,44,6,'#cbd5e1',2.6)+rr(130,116,140,28,4,'#f1f5f9',1.8);
 o+=rr(54,122,66,16,3,'#cbd5e1',2.4)+rr(280,122,66,16,3,'#cbd5e1',2.4)+rr(192,66,16,42,3,'#cbd5e1',2.4);
 o+=rr(54,126,76,8,0,'#f1f5f9',0)+rr(270,126,76,8,0,'#f1f5f9',0)+rr(196,66,8,52,0,'#f1f5f9',0);
 // ball seated against port A
 o+=ci(146,130,14,'#fb923c',2.4)+pth('M138 124 Q142 120 148 121',null,'#fff',2);
 o+=ci(254,130,14,'none','#94a3b8',1.8).replace('/>',' stroke-dasharray="4 3"/>');
 // air in from B, out the top
 o+=ar(360,130,284,130,C.blue,2.6)+ar(200,114,200,72,C.blue,2.6)+ar(236,130,210,118,C.blue,2.2);
 o+=lab(86,108,'input A',C.slate,'middle',12)+lab(86,160,'(no air)',C.slate,'middle',11);
 o+=lab(332,108,'input B',C.blue,'middle',12)+lab(332,160,'air in',C.blue,'middle',11);
 o+=lab(242,66,'output',C.green||'#16a34a','start',12);
 o+=lab(146,176,'ball blocks A',C.red,'middle',11.5)+ar(146,168,146,150,C.red,1.8);
 o+=lab(254,176,'(ball moves here',C.slate,'middle',10.5)+lab(254,189,'if air is at A)',C.slate,'middle',10.5);
 return F('SHUTTLE VALVE (OR GATE)',o,'Shuttle valve = a pneumatic valve that gives an output if either input has air (an OR gate)','The shuttle (ball) seals the unused input');});

// ---- Thrust bearing ----
sd(['Engineering Science'],['Thrust bearing'],function(){var o='';
 // housing and shaft (cross-section)
 o+=rr(110,150,180,18,3,'#94a3b8',2.4)+rr(124,134,152,16,2,'#cbd5e1',2)+rr(124,118,152,16,2,'#cbd5e1',2);
 o+=rr(186,70,28,64,2,'#64748b',2.4)+rr(172,116,56,18,2,'#64748b',2.2);
 [146,170,230,254].forEach(function(x){o+=ci(x,134,7,'#fb923c',2);});
 o+=ar(200,66,200,112,C.red,2.8);
 o+=lab(200,60,'thrust load (along the shaft)',C.red,'middle',12);
 o+=lab(78,100,'shaft',C.slate,'middle',12)+ar(104,104,184,100,C.slate,1.6);
 o+=lab(332,108,'turning plate',C.blue,'middle',12)+ar(298,112,276,124,C.blue,1.8);
 o+=lab(332,150,'steel balls',C.orange||'#c2410c','middle',12)+ar(298,148,258,138,'#c2410c',1.8);
 o+=lab(332,186,'fixed plate',C.slate,'middle',12)+ar(298,182,278,166,C.slate,1.8);
 return F('THRUST BEARING',o,'Thrust bearing = a bearing that supports a load acting along the shaft','Example: a drill press or a screw jack');});


// ================= batch C: moulding =================
sd(['Design & Manufacture'],['Injection moulding'],function(){var o='',O='#c2410c';
 o+='<g transform="translate(-8,0)">';
 o+=rr(40,112,170,26,3,'#fde68a',2.4)+rr(44,120,150,10,2,'#64748b',1.8);
 [58,76,94,112,130,148,166,184].forEach(function(x){o+=ln(x,120,x+8,130,'#e2e8f0',2);});
 o+=pg('52,76 96,76 82,112 66,112','#fef3c7',NV,2.2)+ci(70,92,3,'#f59e0b',1)+ci(82,98,3,'#f59e0b',1);
 [120,146,172].forEach(function(x){o+=rr(x,108,10,34,1,'#ef4444',1.6);});
 o+=rr(210,119,22,12,2,'#fde68a',2)+rr(232,96,30,58,3,'#94a3b8',2.4)+rr(262,96,30,58,3,'#94a3b8',2.4)+rr(240,108,44,34,3,'#fb923c',1.8);
 o+='</g>';
 o+=lab(70,70,'hopper',C.slate,'middle',12);
 o+=lab(142,170,'heated barrel + screw',C.red,'middle',12)+ar(142,160,142,146,C.red,1.8);
 o+=lab(276,84,'two-part mould',C.blue,'middle',12);
 o+=lab(276,176,'cavity filled with',O,'middle',11.5)+lab(276,190,'melted plastic',O,'middle',11.5)+ar(276,164,276,146,O,1.8);
 return F('INJECTION MOULDING',o,'Injection moulding = melted plastic is forced into a mould, cools, and is ejected','Used for toys, bottle tops and phone cases');});

sd(['Design & Manufacture'],['Die casting'],function(){var o='<g transform="translate(30,-8)">',O='#c2410c';
 // fixed + moving die halves with a gap-free parting line; cavity (the part) in the middle
 o+=rr(130,80,70,100,4,'#94a3b8',2.4)+rr(200,80,70,100,4,'#94a3b8',2.4);
 o+=rr(176,112,48,36,6,'#fb923c',2);
 // runner channel through the fixed half
 o+=rr(70,124,112,12,0,'#fb923c',0)+ln(70,124,178,124,NV,2)+ln(70,136,178,136,NV,2);
 // shot sleeve and plunger
 o+=rr(36,116,40,28,2,'#cbd5e1',2.2)+rr(40,121,34,18,2,'#fb923c',1.6)+rr(14,120,28,20,1,'#64748b',2);
 o+=ar(6,98,26,98,C.red,2.8);
 o+=lab(40,92,'plunger',C.red,'start',12);
 o+=lab(165,70,'fixed half',C.slate,'middle',12)+lab(235,70,'moving half',C.slate,'middle',12);
 o+=lab(200,198,'cavity = shape of the part',O,'middle',12)+ar(200,186,200,152,O,1.8);
 o+='</g>';
 return F('DIE CASTING',o,'Die casting = molten metal is forced into a metal mould (die) under high pressure','Used for car parts, door handles, toys and more');});

// ================= batch D =================
function mat(n,fill,txt,type,props,uses,cap,note){sd(['Practical Woodworking'],[n],function(){var fs=n.length>8?15:18;
 var o=rr(40,70,110,100,8,fill,2.4)+lab(95,126,n,txt||NV,'middle',fs)+lab(164,80,'TYPE',C.slate,'start',11)+lab(164,96,type,NV,'start',13)+lab(164,118,'PROPERTIES',C.slate,'start',11)+lab(164,134,props[0],C.blue,'start',13)+lab(164,150,props[1],C.blue,'start',13)+lab(164,172,'USES: '+uses,C.red,'start',12);
 return F(n.toUpperCase(),o,cap,note);});}
mat('Cedar','#e9a87c',null,'softwood',['sweet smell','resists rot'],'sheds, cladding','Cedar = a softwood with a sweet smell that resists rot, so it is used outdoors','Often used for sheds and fences');
mat('Larch','#f2b77a',null,'softwood',['hard for a softwood','durable, resinous'],'boats, fencing','Larch = a tough, durable softwood that copes well with weather','Used for boat building and cladding');
mat('White pine','#fff1c9',null,'softwood',['pale, light','easy to work'],'furniture, joinery','White pine = a pale, light, easy-to-work softwood used for furniture and joinery','Cheap and common');
mat('Meranti','#b45309','#fff','hardwood',['reddish-brown','fairly durable'],'windows, doors','Meranti = a reddish-brown tropical hardwood often used for window frames and doors','Cheaper than other hardwoods');

// CFD: car in an airflow
sd(['Graphic Communication'],['CFD','Computational fluid dynamics (CFD)'],function(){var o='',i;
 var body='M120 150 L120 134 Q122 126 140 124 L170 120 Q186 100 214 98 L246 98 Q268 100 280 122 L300 126 Q308 130 308 150 Z';
 for(i=0;i<5;i++){var y=84+i*11,m=88-(4-i)*5;o+=pth('M20 '+y+' L90 '+y+' C130 '+y+' 150 '+m+' 212 '+m+' C274 '+m+' 294 '+y+' 334 '+y+' L380 '+y,null,i%2?C.blue:C.red,2.2);}
 o+=pth('M20 168 L380 168',null,C.blue,2.2);
 o+=pth(body,'#cbd5e1',NV,2.4)+pth('M178 124 Q190 106 214 104 L240 104 Q256 106 266 124 Z','#e0f2fe',NV,1.8);
 o+=ci(152,152,15,'#475569',NV,2.4)+ci(152,152,5,'#cbd5e1',NV,1.4)+ci(272,152,15,'#475569',NV,2.4)+ci(272,152,5,'#cbd5e1',NV,1.4);
 o+=lab(200,196,'lines show how the air flows over the car',C.slate,'middle',11.5);
 return F('CFD',o,'CFD (computational fluid dynamics) = computer simulation of how air or liquid flows around a design','Tests a shape before it is made');});


// ================= batch E =================
sd(['Practical Metalworking'],['Vernier height gauge'],function(){var o='<g transform="translate(0,-14)">',i;
 o+=rr(60,172,150,16,3,'#94a3b8',2.4);            // heavy base
 o+=rr(104,70,24,102,2,'#cbd5e1',2.2);            // column
 for(i=0;i<9;i++)o+=ln(104,78+i*10,i%2?112:118,78+i*10,NV,1.4);
 o+=rr(128,104,40,36,3,'#e2e8f0',2.2)+rr(166,118,56,10,1,'#94a3b8',2) // slider + scriber arm
   +pg('222,118 250,126 222,128','#64748b',NV,1.8);   // scriber tip
 o+=ln(250,126,330,126,C.red,2,'4 3');
 o+=ln(180,126,180,172,C.blue,1.6,'4 3');
 o+=lab(268,112,'scribes at',C.red,'start',12)+lab(268,148,'a set height',C.red,'start',12);
 o+='</g>'+lab(135,194,'heavy base',C.slate,'middle',12);
 o+='<g transform="translate(0,-14)">'+lab(70,96,'scale',C.blue,'middle',12)+ar(88,100,104,106,C.blue,1.6);
 o+=lab(150,92,'slider',C.blue,'middle',12)+'</g>';
 return F('VERNIER HEIGHT GAUGE',o,'Vernier height gauge = a tool that scribes a line at a very accurate height from a flat surface','Used on a surface plate');});

sd(['Practical Woodworking'],['Strip heater'],function(){var o='';
 o+=rr(70,142,260,16,3,'#64748b',2.2)+rr(100,134,200,8,2,'#f97316',2);
 o+=pth('M100 128 Q106 120 100 112 M200 128 Q206 120 200 112 M300 128 Q306 120 300 112',null,C.red,2);
 o+=pth('M92 104 L308 104 L308 112 L92 112 Z','#bae6fd',NV,2);
 o+=lab(200,92,'acrylic sheet, heated along a line',C.red,'middle',12);
 o+=lab(200,190,'heating element',C.slate,'middle',12)+ar(200,174,200,160,C.slate,1.8);
 return F('STRIP HEATER',o,'Strip heater = a heater with a hot line that softens plastic so you can bend it','When soft, bend it and hold until it cools');});

})();
