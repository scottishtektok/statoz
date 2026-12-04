(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,F=X.frame,sd=X.sdef,S='Engineering Science';
var ST='#cbd5e1',ST2='#94a3b8',ST3='#64748b';
function d(n,f){sd(S,n,f);}
function lab(x,y,s,c,a,sz){return tx(x,y,s,{a:a||'middle',s:sz||13,w:800,c:c||C.red});}
function rot(cx,cy,r,cw,col){col=col||C.red;var a0=-200*Math.PI/180,a1=40*Math.PI/180;function P(a){return [cx+r*Math.cos(a),cy+r*Math.sin(a)];}
 var s=cw?P(a0):P(a1),e=cw?P(a1):P(a0),ea=cw?a1:a0,t=cw?[-Math.sin(ea),Math.cos(ea)]:[Math.sin(ea),-Math.cos(ea)];
 var h=8,bx=e[0]-t[0]*h,by=e[1]-t[1]*h,nx=-t[1]*5,ny=t[0]*5;
 return '<path d="M'+s[0].toFixed(1)+' '+s[1].toFixed(1)+' A'+r+' '+r+' 0 1 '+(cw?1:0)+' '+bx.toFixed(1)+' '+by.toFixed(1)+'" fill="none" stroke="'+col+'" stroke-width="2.4" stroke-linecap="round"/>'+pg(e[0].toFixed(1)+','+e[1].toFixed(1)+' '+(bx+nx).toFixed(1)+','+(by+ny).toFixed(1)+' '+(bx-nx).toFixed(1)+','+(by-ny).toFixed(1),col,col,1);}
function gear(cx,cy,r,n,fill,off){var c=2*Math.PI*r,s=(c/(2*n)).toFixed(2);return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="#475569" stroke-width="8" stroke-dasharray="'+s+' '+s+'" stroke-dashoffset="'+(off||0)+'"/>'+ci(cx,cy,r-4,fill||ST,C.navy,1.5)+ci(cx,cy,4,C.navy);}
function vtx(x,y,s,c){return '<text transform="rotate(-90 '+x+' '+y+')" x="'+x+'" y="'+y+'" text-anchor="middle" font-size="13" font-weight="700" fill="'+(c||C.slate)+'">'+s+'</text>';}
window.V2.es={rot:rot,gear:gear,lab:lab,vtx:vtx};
// ---- moment / torque ----
d(['Moment'],function(){var o=ci(80,110,26,ST,C.navy,2)+pg('80,95 93,102 93,118 80,125 67,118 67,102',ST3,C.navy,1.5)+rc(100,102,228,16,ST,C.navy,{r:6,w:2})+ar(318,58,318,98,C.red,3)+tx(326,72,'force\n(N)',{a:'start',s:13,w:800,c:C.red})+dar(80,140,318,140,C.blue,2)+lab(200,162,'distance from the pivot (m)',C.blue)+tx(80,80,'pivot',{s:13,w:700,c:C.slate})+lab(200,188,'moment = force × distance',C.navy,'middle',15);
 return F('MOMENT',o,'Moment = the turning effect of a force: force × distance from the pivot','The unit is the newton-metre (N m)');});
d(['Torque'],function(){var o=ci(190,112,48,ST,C.navy,2.5)+ci(190,112,8,ST3,C.navy,1.5)+rot(190,112,28,true,C.slate)+ar(238,56,238,108,C.red,3)+tx(250,72,'force\n(N)',{a:'start',s:13,w:800,c:C.red})+ln(190,112,238,112,C.blue,3)+tx(222,106,'r',{s:15,w:900,c:C.blue})+tx(110,112,'shaft turns',{a:'middle',s:12,w:700,c:C.slate})+lab(190,188,'torque = force × radius (r)',C.navy,'middle',15);
 return F('TORQUE',o,'Torque = the twisting effect that makes a shaft or wheel turn','r = radius (distance from the centre)');});
// ---- tension / compression ----
d(['Tension'],function(){var o=rc(104,98,192,28,'none',C.slate,{d:'5 4',w:1.5})+rc(120,102,160,20,ST,C.navy,{w:2})+ar(118,112,52,112,C.red,3.5)+ar(282,112,348,112,C.red,3.5)+lab(200,78,'pulled apart',C.red,'middle',14)+lab(200,156,'the bar gets LONGER',C.navy,'middle',14)+tx(200,176,'(dashed line = its longer shape)',{s:12,w:600,c:C.slate});
 return F('TENSION',o,'Tension = a pulling force that tries to stretch (lengthen) something','Example: a rope or a cable holding a weight');});
d(['Compression'],function(){var o=rc(104,98,192,28,'none',C.slate,{d:'5 4',w:1.5})+rc(130,94,140,36,ST,C.navy,{w:2})+ar(50,112,128,112,C.blue,3.5)+ar(350,112,272,112,C.blue,3.5)+lab(200,78,'pushed together',C.blue,'middle',14)+lab(200,156,'the bar gets SHORTER',C.navy,'middle',14)+tx(200,176,'(dashed line = its longer shape before)',{s:12,w:600,c:C.slate});
 return F('COMPRESSION',o,'Compression = a pushing force that tries to squash (shorten) something','Example: a table leg or a column holding a weight');});
function truss(title,course,not){return function(){var o=ar(200,52,200,82,C.navy,3)+tx(212,66,'load',{a:'start',s:13,w:800})+ln(200,88,112,162,C.blue,6)+ln(200,88,288,162,C.blue,6)+ln(112,162,288,162,C.red,6)+ci(200,88,6,'#fff',C.navy,2)+ci(112,162,6,'#fff',C.navy,2)+ci(288,162,6,'#fff',C.navy,2)+pg('112,168 100,184 124,184',ST3,C.navy,1.5)+pg('288,168 276,184 300,184',ST3,C.navy,1.5)+tx(138,104,'compression\n(pushed)',{a:'end',s:13,w:800,c:C.blue})+tx(262,104,'compression\n(pushed)',{a:'start',s:13,w:800,c:C.blue})+tx(200,150,'tension (pulled)',{s:13,w:800,c:C.red});
 return F(title,o,course,not);};}
d(['Tensile member'],truss('TENSILE MEMBER','Tensile member = a part of a frame that is pulled (in tension)','The bottom bar is the tensile member'));
d(['Compressive member'],truss('COMPRESSIVE MEMBER','Compressive member = a part of a frame that is pushed (in compression)','The two sloping bars are compressive'));
d(['Pin-jointed framework'],truss('PIN-JOINTED FRAMEWORK','Pin-jointed framework = bars joined by pins at their ends','Each bar is only pushed or pulled'));
// ---- shear ----
function shearFn(title,course,not){return function(){var o=rc(90,88,160,20,ST,C.navy,{w:2})+rc(150,108,160,20,ST2,C.navy,{w:2})+rc(190,76,22,64,ST3,C.navy,{w:2})+ln(176,108,226,108,C.red,2.5,'5 3')+ar(88,98,36,98,C.red,3.5)+ar(312,118,364,118,C.red,3.5)+ar(282,154,216,112,C.red,2)+tx(262,170,'shear plane:\nbolt is cut here',{a:'start',s:13,w:800,c:C.red});
 return F(title,o,course,not);};}
d(['Shear force'],shearFn('SHEAR FORCE','Shear force = opposite forces that try to slice through a material','Like the blades of scissors'));
d(['Shear stress'],shearFn('SHEAR STRESS','Shear stress = shear force ÷ the area being sliced (N/mm²)','Like the blades of scissors'));
// ---- stress / strain ----
d(['Stress'],function(){var o=rc(150,152,100,10,ST3,C.navy,{w:1.5})+rc(180,80,40,72,ST,C.navy,{w:2})+ar(200,52,200,78,C.red,3.5)+tx(212,62,'force F (N)',{a:'start',s:13,w:800,c:C.red})+ln(166,116,234,116,C.blue,2.5,'5 3')+tx(160,112,'area A\n(mm²)',{a:'end',s:13,w:800,c:C.blue})+lab(200,184,'stress = force ÷ area',C.navy,'middle',15);
 return F('STRESS',o,'Stress = how much force acts on each square millimetre of a material','Unit: newtons per square mm (N/mm²)');});
d(['Strain'],function(){var o=rc(100,64,160,20,ST,C.navy,{w:2})+dar(100,96,260,96,C.blue,2)+tx(180,114,'original length L',{s:13,w:800,c:C.blue})+rc(100,134,160,20,ST,C.navy,{w:2})+rc(260,134,32,20,'#fecaca',C.red,{w:2})+dar(260,168,292,168,C.red,2)+tx(276,186,'extension e',{s:13,w:800,c:C.red})+tx(316,78,'before',{s:13,w:700,c:C.slate})+tx(332,148,'after\n(pulled)',{s:13,w:700,c:C.slate});
 return F('STRAIN',o,'Strain = how much a material stretches: extension ÷ original length','Strain is a ratio, so it has no units');});
function ss(hl){return function(){var o=ar(70,172,70,52,C.slate,2)+ar(70,172,362,172,C.slate,2)+vtx(54,112,'stress')+tx(220,190,'strain (stretch)',{s:13,w:700,c:C.slate})+'<path d="M70 172 L132 98 L150 101 Q176 102 210 84 Q250 62 275 62 Q305 66 325 98" fill="none" stroke="'+C.navy+'" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'+tx(335,112,'breaks',{a:'start',s:12,w:700,c:C.slate});
 var b=325,by=98;o+='<path d="M319 92 l12 12 M331 92 l-12 12" stroke="'+C.slate+'" stroke-width="2.4" stroke-linecap="round"/>';
 if(hl==='y')o+=ci(132,98,7,C.red,'#fff',2)+tx(170,130,'yield point:\nit stays stretched\nafter this',{a:'start',s:13,w:800,c:C.red})+ar(168,122,138,104,C.red,2)+tx(128,86,'',{});else o+=ci(132,98,4,ST3);
 if(hl==='u')o+=ci(275,62,7,C.red,'#fff',2)+tx(255,92,'highest point:\nUTS',{s:13,w:800,c:C.red});
 if(hl==='e')o=o.replace('M70 172 L132 98','M70 172 L132 98')+ln(70,172,132,98,C.red,5)+tx(150,150,'steepness (slope)\n= Young\'s modulus',{a:'start',s:13,w:800,c:C.red})+ar(148,140,108,124,C.red,2);
 return o;};}
d(['Yield stress'],function(){return F('YIELD STRESS',ss('y')(),'Yield stress = the stress where a material starts to stretch permanently','Below this point it springs back to its shape');});
d(['Ultimate tensile strength (UTS)'],function(){return F('UTS',ss('u')(),'Ultimate tensile strength (UTS) = the highest stress a material can take when pulled','After this point the material starts to fail');});
d(["Young's modulus"],function(){return F("YOUNG'S MODULUS",ss('e')(),"Young's modulus = how stiff a material is: stress ÷ strain","A high value = stiff. A low value = flexible");});
// ---- lever: MA / VR ----
function lever(vr){var o=rc(60,100,290,10,ST,C.navy,{r:3,w:2})+pg('250,112 232,142 268,142',ST3,C.navy,1.5)+rc(212,142,76,8,ST3,C.navy,{w:1})+tx(250,166,'pivot',{s:12,w:700,c:C.slate});
 if(!vr){o+=ar(90,56,90,98,C.blue,3.5)+tx(100,66,'effort 10 N',{a:'start',s:13,w:800,c:C.blue})+rc(292,112,36,30,ST3,C.navy,{w:2})+tx(310,132,'40 N',{s:12,w:800,c:'#fff'})+tx(310,160,'load',{s:13,w:800,c:C.navy})}
 else{o+=ar(90,56,90,98,C.blue,3.5)+tx(80,70,'moves\n40 cm',{a:'end',s:13,w:800,c:C.blue})+rc(292,112,36,30,ST3,C.navy,{w:2})+ar(342,150,342,124,C.green,3.5)+tx(342,166,'moves\n10 cm',{s:13,w:800,c:C.green});}
 return o;}
d(['Mechanical advantage'],function(){return F('MECHANICAL ADVANTAGE',lever(false)+lab(200,196,'MA = load ÷ effort = 40 ÷ 10 = 4',C.navy,'middle',14).replace('y="196"','y="192"'),'Mechanical advantage = load ÷ effort: how many times a machine multiplies your force','MA 4 means a 10 N push lifts 40 N');});
d(['Velocity ratio'],function(){return F('VELOCITY RATIO',lever(true)+lab(200,194,'VR = 40 ÷ 10 = 4',C.navy,'middle',15),'Velocity ratio = distance moved by the effort ÷ distance moved by the load','VR 4 means you move 4 cm to move the load 1 cm');});
// ---- gears ----
d(['Gear ratio'],function(){var o=gear(112,100,25,20,'#bfdbfe',0)+gear(187,100,50,40,'#fde68a',2)+rot(112,100,12,true,C.blue)+rot(187,100,28,false,C.amber)+tx(50,96,'DRIVER\n20 teeth',{s:13,w:800,c:C.blue})+tx(300,96,'DRIVEN\n40 teeth',{s:13,w:800,c:C.amber})+lab(200,178,'gear ratio = 40 ÷ 20 = 2 : 1',C.navy,'middle',15);
 return F('GEAR RATIO',o,'Gear ratio = teeth on the driven gear ÷ teeth on the driver gear','2 : 1 means the driver turns twice for one turn of the driven gear');});
d(['Idler gear'],function(){var o=gear(122,100,25,20,'#bfdbfe',0)+gear(177,100,20,16,'#e2e8f0',3)+gear(232,100,25,20,'#fde68a',0)+rot(122,100,12,true,C.blue)+rot(177,100,9,false,C.slate)+rot(232,100,12,true,C.amber)+tx(122,148,'driver',{s:13,w:800,c:C.blue})+tx(177,148,'idler',{s:13,w:800,c:C.slate})+tx(232,148,'driven',{s:13,w:800,c:C.amber})+lab(200,178,'driver and driven turn the SAME way',C.navy,'middle',14);
 return F('IDLER GEAR',o,'Idler gear = a gear placed between two gears so they turn the same way','It does not change the gear ratio');});
d(['Compound gear train'],function(){var dy=22;function g(x,cy,r,f,l){return rc(x-9,cy-r,18,2*r,f,C.navy,{w:1.8})+tx(x,cy+5,l,{s:13,w:900});}
 var b=ln(52,70,122,70,ST3,5)+ln(100,120,190,120,ST3,5)+ln(150,70,248,70,ST3,5)+g(100,70,14,'#bfdbfe','A')+g(100,120,36,'#fde68a','B')+g(150,120,14,'#fde68a','C')+g(150,70,36,'#bbf7d0','D')
 +ar(26,70,50,70,C.blue,2.5)+tx(36,56,'in',{s:13,w:800,c:C.blue})+ar(250,70,292,70,C.green,2.5)+tx(272,56,'out',{s:13,w:800,c:C.green})+tx(206,112,'B and C are\nfixed on the\nsame shaft',{a:'start',s:13,w:800,c:C.amber});
 var o='<g transform="translate(0,'+dy+')">'+b+'</g>'+lab(200,196,'ratio = (B ÷ A) × (D ÷ C)',C.navy,'middle',14);
 return F('COMPOUND GEAR TRAIN',o,'Compound gear train = gears on shared shafts: a big change of speed','Overall ratio = ratio 1 × ratio 2');});
// ---- belt / chain ----
function belt(chain){var c1=[110,108,24],c2=[268,108,42],o='',nx=-0.1125,ny=0.9937;
 var t1=[c1[0]+c1[2]*nx,c1[1]-c1[2]*ny],t2=[c2[0]+c2[2]*nx,c2[1]-c2[2]*ny],b1=[c1[0]+c1[2]*nx,c1[1]+c1[2]*ny],b2=[c2[0]+c2[2]*nx,c2[1]+c2[2]*ny];
 function f(p){return p[0].toFixed(1)+' '+p[1].toFixed(1);}
 var path='M'+f(t1)+' L'+f(t2)+' A'+c2[2]+' '+c2[2]+' 0 1 1 '+f(b2)+' L'+f(b1)+' A'+c1[2]+' '+c1[2]+' 0 0 1 '+f(t1)+' Z';
 if(chain){o+='<path d="'+path+'" fill="none" stroke="'+C.navy+'" stroke-width="7" stroke-dasharray="6 3" stroke-linejoin="round"/>'+gear(c1[0],c1[1],c1[2]-4,12,'#bfdbfe')+gear(c2[0],c2[1],c2[2]-4,22,'#fde68a');}
 else{o+='<path d="'+path+'" fill="none" stroke="'+C.navy+'" stroke-width="6" stroke-linejoin="round"/>'+ci(c1[0],c1[1],c1[2]-3,'#bfdbfe',C.navy,2)+ci(c2[0],c2[1],c2[2]-3,'#fde68a',C.navy,2)+ci(c1[0],c1[1],4,C.navy)+ci(c2[0],c2[1],4,C.navy);}
 o+=rot(c1[0],c1[1],12,true,C.blue)+rot(c2[0],c2[1],24,true,C.amber)+tx(110,162,'driver\n(small)',{s:13,w:800,c:C.blue})+tx(268,168,'driven (big)\nturns slower',{s:13,w:800,c:C.amber});return o;}
d(['Belt drive'],function(){return F('BELT DRIVE',belt(false),'Belt drive = a belt around two pulleys carries turning motion','Both pulleys turn the same way');});
d(['Chain drive'],function(){return F('CHAIN DRIVE',belt(true),'Chain drive = a chain around two toothed wheels (sprockets)','Both wheels turn the same way');});
// ---- mechanisms ----
d(['Rack and pinion'],function(){var o=rc(70,118,280,22,ST,C.navy,{w:2});for(var x=74;x<340;x+=16)o+=rc(x,110,8,8,ST,C.navy,{w:1.2});o+=gear(200,84,26,16,'#bfdbfe',0)+rot(200,84,12,true,C.blue)+tx(262,78,'pinion\n(gear)',{a:'start',s:13,w:800,c:C.blue})+tx(110,134,'rack',{s:13,w:800,c:C.navy})+ar(310,160,120,160,C.red,3)+lab(215,182,'moves in a straight line',C.red);
 return F('RACK AND PINION',o,'Rack and pinion = a gear and a toothed bar that change turning into straight-line motion','It can also work the other way round');});
d(['Cam and follower'],function(){var o=rc(178,50,44,24,'none',C.slate,{w:1.5,d:'4 3'})+rc(192,56,16,32,ST2,C.navy,{w:1.8})+rc(176,88,48,7,ST3,C.navy,{w:1.5})+ci(200,132,36,ST,C.navy,2.5)+ci(200,143,4,C.navy)+rot(200,143,16,true,C.red)+dar(250,58,250,92,C.blue,2.4)+tx(262,70,'up and\ndown',{a:'start',s:13,w:800,c:C.blue})+tx(172,66,'follower',{a:'end',s:13,w:800,c:C.navy})+tx(200,188,'cam: turns on an off-centre pivot',{s:13,w:800,c:C.red});
 return F('CAM AND FOLLOWER',o,'Cam and follower = a turning off-centre shape pushes a follower up and down','Turning motion becomes up-and-down motion');});
d(['Crank and slider'],function(){var o=ln(190,98,350,98,ST3,3)+ln(190,142,350,142,ST3,3)+ci(110,120,36,ST,C.navy,2.5)+ln(110,120,136,98,C.navy,5)+ci(136,98,5,C.red)+ln(136,98,270,120,C.slate,6)+rc(252,104,46,32,'#fde68a',C.navy,{w:2})+ci(110,120,4,C.navy)+rot(110,120,16,true,C.red)+dar(210,166,340,166,C.blue,2.4)+tx(110,172,'crank',{s:13,w:800,c:C.navy})+tx(275,186,'slider moves back and forth',{s:13,w:800,c:C.blue})+tx(322,92,'',{});
 return F('CRANK AND SLIDER',o,'Crank and slider = a turning crank pushes and pulls a slider back and forth','Turning motion becomes straight-line motion');});
d(['Pawl and ratchet'],function(){var cx=160,cy=118,P=function(r,a){a=a*Math.PI/180;return (cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1);},p='M'+P(40,0);
 for(var i=0;i<12;i++){p+=' L'+P(50,i*30)+' L'+P(40,(i+1)*30);}
 var o='<path d="'+p+' Z" fill="'+ST+'" stroke="'+C.navy+'" stroke-width="2" stroke-linejoin="round"/>'+ci(cx,cy,8,ST3,C.navy,1.5)+ln(250,66,166,72,C.navy,7)+ci(250,66,6,'#fff',C.navy,2)+rot(cx,cy,18,true,C.green)+rot(cx,cy,30,false,C.red)+tx(264,100,'green: turns freely',{a:'start',s:13,w:800,c:C.green}).replace('x="264"','x="252"')+tx(252,126,'red: BLOCKED',{a:'start',s:13,w:800,c:C.red})+tx(262,74,'pawl',{a:'start',s:13,w:800,c:C.navy})+tx(62,130,'ratchet\nwheel',{s:13,w:800,c:C.slate});
 o='<g transform="translate(0,16)">'+o+'</g>';return F('PAWL AND RATCHET',o,'Pawl and ratchet = a toothed wheel that can only turn one way','The pawl catches the teeth');});
d(['Worm and wheel'],function(){var o=rc(104,64,132,26,ST2,C.navy,{r:6,w:2});for(var x=116;x<232;x+=14)o+=ln(x,64,x+8,90,C.navy,1.8);o+=gear(170,134,42,34,'#fde68a',0)+rot(170,134,20,true,C.amber)+tx(252,78,'worm\n(a screw)',{a:'start',s:13,w:800,c:C.navy})+tx(236,152,'wheel',{a:'start',s:13,w:800,c:C.amber})+ar(78,77,104,77,C.blue,2.4)+tx(56,60,'turns',{s:13,w:800,c:C.blue}).replace('x="56"','x="76"');
 return F('WORM AND WHEEL',o,'Worm and wheel = a screw (worm) turns a toothed wheel at 90° to it','One turn of the worm moves the wheel one tooth');});
d(['Worm and nut'],function(){var o=rc(74,100,250,20,ST2,C.navy,{r:4,w:2});for(var x=84;x<316;x+=12)o+=ln(x,100,x+6,120,C.navy,1.6);o+=rc(150,90,54,40,ST3,C.navy,{r:4,w:2})+tx(177,115,'nut',{s:13,w:800,c:'#fff'})+ci(56,110,16,ST,C.navy,2)+rot(56,110,9,true,C.red)+tx(56,146,'screw\nturns',{s:12,w:800,c:C.red})+dar(150,160,270,160,C.blue,2.4)+tx(210,180,'nut moves along the screw',{s:13,w:800,c:C.blue});
 return F('WORM AND NUT',o,'Worm and nut = a turning screw (worm) moves a nut along its length','Turning motion becomes straight-line motion');});
// ---- pneumatics ----
function cyl(double){var o=rc(80,90,170,50,'#e2e8f0',C.navy,{w:2.2})+rc(140,92,10,46,ST3,C.navy,{w:1.5})+rc(150,110,152,10,ST2,C.navy,{w:1.5})+tx(302,98,'piston rod',{s:13,w:800,c:C.navy}).replace('x="302"','x="296"');
 if(!double){var p='M150 115';for(var i=0;i<12;i++)p+=' L'+(158+i*8)+' '+(i%2?100:130);p+=' L250 115';o+='<path d="'+p+'" fill="none" stroke="'+C.amber+'" stroke-width="2.2" stroke-linejoin="round"/>'+rc(60,110,20,10,ST,C.navy,{w:1.5})+ar(30,115,62,115,C.blue,3)+tx(22,98,'air in',{a:'start',s:13,w:800,c:C.blue})+tx(200,160,'spring: pushes the piston back',{s:13,w:800,c:C.amber});}
 else{o+=rc(100,72,16,18,ST,C.navy,{w:1.5})+rc(214,72,16,18,ST,C.navy,{w:1.5})+tx(108,66,'A',{s:15,w:900,c:C.blue})+tx(222,66,'B',{s:15,w:900,c:C.blue})+tx(190,160,'no spring: air pushes both ways',{s:13,w:800,c:C.blue});}
 return o;}
d(['Single-acting cylinder'],function(){return F('SINGLE-ACTING CYLINDER',cyl(false),'Single-acting cylinder = air pushes the piston out; a spring pushes it back','It has only one air port');});
d(['Double-acting cylinder'],function(){return F('DOUBLE-ACTING CYLINDER',cyl(true),'Double-acting cylinder = air pushes the piston out and also back','Air into A pushes out; air into B pulls back');});
function valve(five){var o='',L=100,M=200,R=300;o+=rc(L,76,100,64,'#f1f5f9',C.navy,{w:2.2})+rc(M,76,100,64,'#fff',C.navy,{w:2.2});
 function stub(x,top,n){return ln(x,top?60:140,x,top?76:156,C.navy,2.2)+tx(x,top?54:172,n,{s:14,w:900,c:C.blue});}
 if(!five){o+=ar(150,136,150,82,C.green,2.4)+ar(250,82,278,138,C.red,2.4)+ln(222,140,222,130,C.navy,2.4)+ln(212,130,232,130,C.navy,3.2)+stub(250,true,'2')+stub(222,false,'1')+stub(278,false,'3');}
 else{o+=ar(150,136,132,82,C.green,2.2)+ar(168,82,184,136,C.green,2.2)+ar(250,136,268,82,C.red,2.2)+ar(232,82,216,136,C.red,2.2)+stub(232,true,'4')+stub(268,true,'2')+stub(216,false,'5')+stub(250,false,'1')+stub(284,false,'3');}
 o+=rc(80,96,20,24,ST,C.navy,{w:1.5})+tx(90,132,'',{})+tx(60,112,'push',{s:12,w:700,c:C.slate});var sp='M300 108';for(var i=0;i<6;i++)sp+=' L'+(306+i*3.4)+' '+(i%2?98:118);o+='<path d="M300 108 l4 -8 l8 16 l8 -16 l8 16 l4 -8" fill="none" stroke="'+C.amber+'" stroke-width="2.2" stroke-linejoin="round"/>'+tx(320,136,'spring',{s:12,w:700,c:C.amber});
 return o;}
d(['3/2 valve'],function(){return F('3/2 VALVE',valve(false)+tx(200,190,'3 ports, 2 positions',{s:14,w:900,c:C.navy})+'','3/2 valve = 3 ports, 2 positions. It switches air to a cylinder on and off','Ports: 1 supply, 2 to cylinder, 3 exhaust');});
d(['5/2 valve'],function(){return F('5/2 VALVE',valve(true)+tx(200,192,'5 ports, 2 positions',{s:14,w:900,c:C.navy}),'5/2 valve = 5 ports, 2 positions. It controls a double-acting cylinder','1 supply, 2 and 4 to cylinder, 3 and 5 exhaust');});
function sysChain(names,cols,note,oil){var o='',w=76,x0=14,gap=14;names.forEach(function(n,i){var x=x0+i*(w+gap);o+=rc(x,86,w,56,cols[i],C.navy,{r:8,w:2})+tx(x+w/2,110,n[0],{s:(n[0].length>8?11.5:13),w:800})+tx(x+w/2,126,n[1]||'',{s:(n[0].length>8?11:12),w:700,c:C.slate});if(i<names.length-1)o+=ar(x+w+1,114,x+w+gap-1,114,C.blue,2.2);});return o;}
d(['Pneumatic system'],function(){var o=sysChain([['compressor','makes air'],['air tank','stores air'],['valve','controls it'],['cylinder','does work']],['#bfdbfe','#e0f2fe','#fde68a','#bbf7d0']);o+=lab(200,172,'works using compressed AIR',C.blue,'middle',14);
 return F('PNEUMATIC SYSTEM',o,'Pneumatic system = a system that uses compressed air to make things move','Air can be squashed, so it is a bit springy');});
d(['Hydraulic system'],function(){var o=sysChain([['pump','pushes oil'],['oil tank','stores oil'],['valve','controls it'],['cylinder','does work']],['#fed7aa','#ffedd5','#fde68a','#bbf7d0']);o+=lab(200,172,'works using liquid OIL',C.amber,'middle',14);
 return F('HYDRAULIC SYSTEM',o,'Hydraulic system = a system that uses pressurised oil to make things move','Oil cannot be squashed: very strong force');});
})();
