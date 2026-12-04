// Clarity redraws (Nov 2026): 28 Engineering Science diagrams. Flat, large shapes; labels beside what they name; few words.
(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,F=window.FC;
if(!F)return;
var NV=C.navy,ES='Engineering Science';window.OV_OFF=window.OV_OFF||{};['hydraulic system','pneumatic system','unidirectional restrictor','light-dependent resistor (ldr)'].forEach(function(n){window.OV_OFF[ES+'|'+n]=1;});
function sd(names,fn){X.sdef(ES,names,fn);}
function T(x,y,s,c,a,z){return tx(x,y,s,{a:a||'middle',s:z||13,w:800,c:c||NV});}
function pth(d,f,s,w,da){return '<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||2.4)+'" stroke-linejoin="round" stroke-linecap="round"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';}
function R(x,y,w,h,f,r,sw){return rc(x,y,w,h,f,NV,{r:r||0,w:sw||2.4});}
function dash(x1,y1,x2,y2,c){return ln(x1,y1,x2,y2,c||C.slate,1.6,'4 4');}
function dim(x1,y,x2,c){return ar(x1,y,x2,y,c||C.blue,2.2)+ar(x2,y,x1,y,c||C.blue,2.2);}
function P2(a,r,cx,cy){return [cx+r*Math.cos(a),cy+r*Math.sin(a)];}
// round arrow around a centre; a0->a1 degrees (svg angles: increasing = clockwise on screen)
function turn(cx,cy,r,a0,a1,c,w){var s=P2(a0*Math.PI/180,r,cx,cy),e=P2(a1*Math.PI/180,r,cx,cy),big=Math.abs(a1-a0)>180?1:0,sw=a1>a0?1:0;
 var o=pth('M'+s[0].toFixed(1)+' '+s[1].toFixed(1)+' A'+r+' '+r+' 0 '+big+' '+sw+' '+e[0].toFixed(1)+' '+e[1].toFixed(1),null,c,w||2.6);
 var t=(a1+(a1>a0?90:-90))*Math.PI/180,h=8,b=[e[0]-h*Math.cos(t)+h*0.55*Math.cos(t+Math.PI/2),e[1]-h*Math.sin(t)+h*0.55*Math.sin(t+Math.PI/2)],b2=[e[0]-h*Math.cos(t)-h*0.55*Math.cos(t+Math.PI/2),e[1]-h*Math.sin(t)-h*0.55*Math.sin(t+Math.PI/2)];
 return o+'<polygon points="'+e[0].toFixed(1)+','+e[1].toFixed(1)+' '+b[0].toFixed(1)+','+b[1].toFixed(1)+' '+b2[0].toFixed(1)+','+b2[1].toFixed(1)+'" fill="'+c+'"/>';}
// flat gear with n teeth; Rt tip radius, Rr root radius, ph = angle (deg) of a tooth centre
function gear(cx,cy,Rt,Rr,n,fill,ph,hub){var d='',i,p=2*Math.PI/n,t;
 for(i=0;i<n;i++){t=(ph||0)*Math.PI/180+i*p;
  var q=[[Rr,t-0.42*p],[Rt,t-0.2*p],[Rt,t+0.2*p],[Rr,t+0.42*p]];
  q.forEach(function(z,j){var s=P2(z[1],z[0],cx,cy);d+=((i||j)?'L':'M')+s[0].toFixed(1)+' '+s[1].toFixed(1)+' ';});}
 var o=pth(d+'Z',fill,NV,2.4)+ci(cx,cy,Rr*0.55,'none',NV,1.4);
 o+=ci(cx,cy,hub||5,'#94a3b8',NV,2)+ci(cx,cy,2,C.red);return o;}
function flow(boxes,col,fills){var o='',w=80,g=22,x0=7,y=70,h=58,i;
 boxes.forEach(function(b,i){var x=x0+i*(w+g);o+=R(x,y,w,h,fills[i],10,2.6)+T(x+w/2,y+25,b[0],NV,'middle',b[0].length>9?12.5:16)+T(x+w/2,y+44,b[1],C.slate,'middle',13);
  if(i<3)o+=ar(x+w+2,y+h/2,x+w+g-2,y+h/2,col,3);});return o;}

// ---- Hydraulic / pneumatic systems ----
sd(['Hydraulic system'],function(){var o=flow([['oil tank','stores oil'],['pump','pushes oil'],['valve','controls it'],['cylinder','does work']],C.amber,['#fde8cc','#fcd9a8','#fde68a','#bbf7d0'])+T(200,170,'works using liquid OIL',C.amber,'middle',17);
 return F('HYDRAULIC SYSTEM',o,'Hydraulic system = a system that uses pressurised oil to make things move','Oil cannot be squashed: very strong force');});
sd(['Pneumatic system'],function(){var o=flow([['compressor','makes air'],['air tank','stores air'],['valve','controls it'],['cylinder','does work']],C.blue,['#bfdbfe','#dbeafe','#fde68a','#bbf7d0'])+T(200,170,'works using compressed AIR',C.blue,'middle',17);
 return F('PNEUMATIC SYSTEM',o,'Pneumatic system = a system that uses compressed air to make things move','Air can be squashed, so it is a bit springy');});

// ---- Tension / compression ----
sd(['Tension'],function(){var o=R(125,92,150,44,'#93c5fd',4,2.6)+rc(113,92,174,44,'none',C.slate,{r:4,w:1.6,d:'5 4'});
 o+=ar(124,114,40,114,C.red,4)+ar(276,114,360,114,C.red,4)+T(82,96,'pull',C.red,'middle',15)+T(318,96,'pull',C.red,'middle',15)+T(200,170,'the bar gets longer',C.slate,'middle',14);
 return F('TENSION',o,'Tension = a pulling force that tries to stretch (lengthen) something','Example: a rope or a cable holding a weight');});
sd(['Compression'],function(){var o=rc(125,92,150,44,'none',C.slate,{r:4,w:1.6,d:'5 4'})+R(137,92,126,44,'#93c5fd',4,2.6);
 o+=ar(40,114,136,114,C.red,4)+ar(360,114,264,114,C.red,4)+T(82,96,'push',C.red,'middle',15)+T(318,96,'push',C.red,'middle',15)+T(200,170,'the bar gets shorter',C.slate,'middle',14);
 return F('COMPRESSION',o,'Compression = a pushing force that tries to squash (shorten) something','Example: a table leg or a column holding a weight');});

// ---- Lever diagrams ----
function beam(x1,x2,y){return R(x1,y,x2-x1,14,'#e2e8f0',3,2.6);}
function pivot(x,y){return pg((x-20)+','+(y+30)+' '+x+','+y+' '+(x+20)+','+(y+30),'#94a3b8',NV,2.6)+ln(x-34,y+30,x+34,y+30,NV,3);}
sd(['Moment'],function(){var o=beam(50,350,92)+pivot(140,106)+ar(310,52,310,90,C.red,4)+T(322,70,'force F',C.red,'start',14);
 o+=dash(140,138,140,158)+dash(310,108,310,158)+dim(142,152,308,C.blue)+T(225,174,'distance d',C.blue,'middle',14)+T(140,150,'pivot',C.slate,'middle',13).replace(/.*/,'')+T(96,138,'pivot',C.slate,'end',13).replace('y="138"','y="130"');
 return F('MOMENT',o,'Moment = the turning effect of a force: force × distance from the pivot','The unit is the newton-metre (N m)');});
sd(['Torque'],function(){var o=R(88,98,250,18,'#e2e8f0',4,2.6)+ci(96,107,22,'#cbd5e1',NV,2.6)+ci(96,107,6,'#64748b',NV,2)+T(96,72,'bolt',C.slate,'middle',14)+ar(96,78,96,82,C.slate,0.1).replace(/.*/,'')+ar(310,52,310,96,C.red,4)+T(322,70,'force F',C.red,'start',14);
 o+=dash(96,132,96,160)+dash(310,118,310,160)+dim(98,154,308,C.blue)+T(203,176,'distance d',C.blue,'middle',14);
 return F('TORQUE',o,'Torque = the turning effect of a force: force × distance from the pivot','The unit is the newton-metre (N m)');});
sd(['Equilibrium'],function(){var o=beam(50,350,94)+pivot(200,108)+ar(110,54,110,92,C.red,4)+ar(290,54,290,92,C.red,4)+T(122,72,'10 N',C.red,'start',15)+T(302,72,'10 N',C.red,'start',15);
 o+=dash(110,110,110,158)+dash(290,110,290,158)+dash(200,140,200,158)+dim(112,152,198,C.blue)+dim(202,152,288,C.blue)+T(155,172,'d',C.blue,'middle',15)+T(245,172,'d',C.blue,'middle',15);
 return F('EQUILIBRIUM',o,'Equilibrium = all forces are balanced, so nothing speeds up, slows down or turns','Opposite forces are equal in size');});
sd(['Velocity ratio'],function(){var o=R(50,96,300,14,'#e2e8f0',3,2.6)+pivot(276,110)+ar(60,56,60,94,C.blue,4)+ar(330,94,330,56,C.green,4)+T(74,62,'effort\nmoves 40 cm',C.blue,'start',13)+T(316,62,'load\nmoves 10 cm',C.green,'end',13);
 o+=T(276,160,'pivot',C.slate,'middle',13)+T(140,150,'VR = 40 ÷ 10 = 4',NV,'middle',17);
 return F('VELOCITY RATIO',o,'Velocity ratio = distance moved by the effort ÷ distance moved by the load','VR 4: effort moves 4 cm, load moves 1 cm');});

// ---- Control ----
sd(['Open-loop control'],function(){var o=ar(14,100,98,100,NV,3)+R(100,72,96,56,'#dbeafe',10,2.6)+T(148,106,'Controller',NV,'middle',15)+ar(198,100,238,100,NV,3)+R(240,72,86,56,'#dbeafe',10,2.6)+T(283,106,'Process',NV,'middle',15)+ar(328,100,392,100,NV,3);
 o+=T(46,88,'set value',C.slate,'middle',13)+T(360,88,'output',C.slate,'middle',13);
 o+=pth('M346 100 L346 152 L148 152 L148 130',null,C.mut,2.4,'6 5')+T(247,146,'✕',C.red,'middle',24).replace('y="146"','y="161"')+T(247,181,'no feedback',C.red,'middle',15);
 return F('OPEN-LOOP CONTROL',o,'Open-loop control = a system with no feedback: it does not check its output','Example: a toaster that runs for a set time');});

// ---- Cylinders ----
function cylBody(withB){var o='';
 o+=R(70,100,210,50,'#dbeafe',3,2.6);
 o+=R(166,100,12,50,'#94a3b8',0,2.4);
 o+=R(178,115,168,20,'#cbd5e1',3,2.4);
 o+=R(270,96,10,58,'#64748b',2,2.4);
 o+=R(96,88,26,12,'#64748b',2,2.4);
 if(withB)o+=R(236,88,26,12,'#64748b',2,2.4);
 return o;}
sd(['Double-acting cylinder'],function(){var o=cylBody(1)+ar(109,64,109,86,C.blue,3.5)+ar(249,64,249,86,C.blue,3.5)+T(109,58,'port A',C.blue,'middle',14)+T(249,58,'port B',C.blue,'middle',14);
 o+=T(172,176,'piston',C.slate,'middle',13)+ar(172,164,172,152,C.slate,1.8)+T(318,158,'piston rod',C.slate,'middle',13)+ar(318,146,318,132,C.slate,1.8);
 return F('DOUBLE-ACTING CYLINDER',o,'Double-acting cylinder = air pushes the piston out and also back','Air into A pushes out; air into B pulls back');});
sd(['Single-acting cylinder'],function(){var o=cylBody(0),i,d='M182 125';
 for(i=0;i<7;i++)d+=' L'+(188+i*11)+' '+(i%2?138:112)+'';
 // spring drawn inside the right-hand chamber (replaces the rod line there)
 o=R(70,100,210,50,'#dbeafe',3,2.6)+R(166,100,12,50,'#94a3b8',0,2.4)+R(178,115,168,20,'#cbd5e1',3,2.4)+rc(180,102,88,46,'#f8fafc',null,{})+pth('M180 125 L190 110 L202 140 L214 110 L226 140 L238 110 L250 140 L262 125',null,C.amber,3.4)+R(270,96,10,58,'#64748b',2,2.4)+R(96,88,26,12,'#64748b',2,2.4)+R(70,100,2,50,'#dbeafe',0,0.1).replace(/.*/,'');
 o+=R(178,119,168,12,'#cbd5e1',3,2.4).replace(/.*/,'');
 o+=pth('M280 125 L346 125',null,'#94a3b8',12)+pth('M280 125 L346 125',null,'#cbd5e1',8);
 o+=ar(109,64,109,86,C.blue,3.5)+T(109,58,'one air port',C.blue,'middle',14);
 o+=T(224,176,'spring',C.amber,'middle',14)+ar(224,164,224,148,C.amber,1.8)+T(172,176,'',NV)+T(318,164,'piston rod',C.slate,'middle',13)+ar(318,152,318,134,C.slate,1.8)+T(130,176,'piston',C.slate,'middle',13).replace('x="130"','x="130"')+ar(150,164,170,150,C.slate,1.8);
 return F('SINGLE-ACTING CYLINDER',o,'Single-acting cylinder = air pushes the piston out; a spring pushes it back','It has only one air port');});

// ---- Unidirectional restrictor ----
sd(['Unidirectional restrictor'],function(){var o='',y1=94,y2=134,ym=114;
 o+=ln(30,ym,100,ym,NV,3)+ln(300,ym,370,ym,NV,3)+ln(100,y1,100,y2,NV,3)+ln(300,y1,300,y2,NV,3);
 o+=ln(100,y1,184,y1,NV,3)+ln(214,y1,300,y1,NV,3)+pg('184,'+y1+' 198,'+(y1-8)+' 198,'+(y1+8),'#fff',NV,2.4)+ci(206,y1,7,'#bbf7d0',NV,2.4);
 o+=ln(100,y2,190,y2,NV,3)+ln(210,y2,300,y2,NV,3)+pth('M190 '+(y2-13)+' Q201 '+y2+' 190 '+(y2+13),null,NV,3)+pth('M210 '+(y2-13)+' Q199 '+y2+' 210 '+(y2+13),null,NV,3).replace(/.*/,'')+pth('M210 '+(y2-13)+' Q199 '+y2+' 210 '+(y2+13),null,NV,3);
 o+=ar(112,y1,170,y1,C.green,4.5).replace(/.*/,'')+ar(112,y1-1,166,y1-1,C.green,3.5)+T(140,y1-12,'free flow',C.green,'middle',14)+T(250,y1-12,'check valve',C.slate,'middle',13);
 o+=ar(288,y2+1,232,y2+1,C.red,3.5)+T(262,y2+22,'slow flow',C.red,'middle',14)+T(150,y2+22,'restrictor',C.slate,'middle',13);
 return F('UNIDIRECTIONAL RESTRICTOR',o,'Unidirectional restrictor = a pneumatic part that slows the air in one direction and lets it flow freely the other way','Used to control cylinder speed');});

// ---- Pawl and ratchet ----
sd(['Pawl and ratchet'],function(){var o='',cx=170,cy=124,Rt=54,Rr=42,n=12,d='',i;
 for(i=0;i<n;i++){var A=(-117+30*i)*Math.PI/180,Tt=(-117+30*i+26)*Math.PI/180,V=(-117+30*i+26.6)*Math.PI/180;
  var a=P2(A,Rr,cx,cy),b=P2(Tt,Rt,cx,cy),e=P2(V,Rr,cx,cy);d+=(i?'L':'M')+a[0].toFixed(1)+' '+a[1].toFixed(1)+' L'+b[0].toFixed(1)+' '+b[1].toFixed(1)+' L'+e[0].toFixed(1)+' '+e[1].toFixed(1)+' ';}
 o+=pth(d+'Z','#bfdbfe',NV,2.4)+ci(cx,cy,30,'none','#93c5fd',2)+ci(cx,cy,8,'#94a3b8',NV,2);
 var tip=[cx,cy-Rr-1],pv=[cx+66,cy-Rr-12];
 o+=pth('M'+pv[0]+' '+pv[1]+' L'+tip[0]+' '+tip[1],null,NV,11)+pth('M'+pv[0]+' '+pv[1]+' L'+tip[0]+' '+tip[1],null,'#fca5a5',7);
 o+=pg((tip[0]-3)+','+(tip[1]-1)+' '+(tip[0]+4)+','+(tip[1]-6)+' '+(tip[0]+4)+','+(tip[1]+6),'#ef4444',NV,1.6)+ci(pv[0],pv[1],7,'#94a3b8',NV,2.2)+ci(pv[0],pv[1],2.4,NV);
 o+=turn(cx,cy,Rt+16,235,180,C.green,3.4);
 o+=T(52,86,'wheel turns\nthis way',C.green,'middle',14).replace(/.*/,'');
 o+=T(66,168,'ratchet wheel',C.blue,'middle',14)+ar(104,158,cx-Rt+8,cy+14,C.blue,1.8);
 o+=T(pv[0]+30,pv[1]-14,'pawl',C.red,'middle',14)+ar(pv[0]+24,pv[1]-8,pv[0]+9,pv[1]-1,C.red,1.8);
 o+=T(322,126,'wheel turns\nthis way',C.green,'middle',14)+T(322,170,'pawl blocks\nthe other way',C.red,'middle',14);
 return F('PAWL AND RATCHET',o,'Pawl and ratchet = a toothed wheel that can only turn one way','The pawl catches the teeth');});

// ---- Gears ----
sd(['Compound gear train'],function(){var o='';
 // side view: vertical shafts, gears as flat discs seen edge-on
 function sh(x,y1,y2){return R(x-4,y1,8,y2-y1,'#94a3b8',2,2.2);}
 o+=sh(50,70,122)+sh(110,70,166)+sh(170,126,166);
 function g(x1,x2,y,f,t){return R(x1,y,x2-x1,24,f,4,2.6)+T((x1+x2)/2,y+17,t,NV,'middle',14);}
 o+=g(30,70,78,'#bbf7d0','A 10')+g(70,150,78,'#bfdbfe','B 20')+g(90,130,132,'#fed7aa','C 10')+g(130,210,132,'#fde68a','D 20');
 o+=ar(50,56,50,72,C.slate,2.2).replace(/.*/,'')+T(50,66,'input',C.slate,'middle',13)+T(170,184,'output',C.slate,'middle',13)+T(110,66,'one shaft',C.slate,'middle',13).replace(/.*/,'');
 o+=T(236,90,'A drives B:',C.green,'start',14)+T(236,107,'20 ÷ 10 = 2 : 1',C.green,'start',14)+T(236,138,'C drives D:',C.amber,'start',14)+T(236,155,'20 ÷ 10 = 2 : 1',C.amber,'start',14)+T(236,184,'overall 2 × 2 = 4 : 1',C.red,'start',15);
 o+=T(122,184,'',NV);
 return F('COMPOUND GEAR TRAIN',o,'Compound gear train = gears on shared shafts: a big change of speed','Overall ratio = ratio 1 × ratio 2');});
sd(['Gear ratio'],function(){var o='';
 o+=gear(140,122,31,24,10,'#bfdbfe',0)+gear(228,122,55,48,20,'#fde68a',189,6);
 o+=T(140,66,'driver',C.blue,'middle',15)+T(140,82,'10 teeth',C.blue,'middle',14)+T(332,96,'driven',C.amber,'middle',15)+T(332,112,'20 teeth',C.amber,'middle',14);
 o+=T(200,191,'20 ÷ 10 = 2 : 1',C.red,'middle',15);
 return F('GEAR RATIO',o,'Gear ratio = teeth on the driven gear ÷ teeth on the driver gear','2 : 1 means the driver turns twice for one turn of the driven gear');});
sd(['Idler gear'],function(){var o='',c=[136,200,264],f=['#bfdbfe','#fde68a','#bbf7d0'],ph=[0,18,0],cl=[C.blue,C.amber,C.green],nm=['driver','idler','driven'],i;
 for(i=0;i<3;i++){o+=gear(c[i],124,35,29,12,f[i],ph[i]+(i?15:0),4);}
 o+=turn(c[0],124,16,200,330,C.blue,3)+turn(c[1],124,16,-20,-150,C.amber,3)+turn(c[2],124,16,200,330,C.green,3);
 for(i=0;i<3;i++)o+=T(c[i],68,nm[i],cl[i],'middle',15);
 o+=T(200,188,'driver and driven turn the SAME way',C.slate,'middle',14);
 return F('IDLER GEAR',o,'Idler gear = a gear placed between two gears so they turn the same way','It does not change the gear ratio');});
sd(['Rack and pinion'],function(){var o='',p=18.85,x,i,d;
 d='';for(i=-8;i<=8;i++){x=200+p/2+i*p;d+=(d?'L':'M')+(x-0.3*p).toFixed(1)+' 143 L'+(x-0.15*p).toFixed(1)+' 132 L'+(x+0.15*p).toFixed(1)+' 132 L'+(x+0.3*p).toFixed(1)+' 143 ';}
 o+=R(48,143,304,22,'#2563eb',3,2.6).replace('fill="#2563eb"','fill="#60a5fa"');
 o+=pth('M48 143 '+d.replace(/^M[^L]*/,'').replace(/^L/,'L')+'L352 143',null,NV,2.4).replace(/.*/,'');
 // draw rack teeth as separate small polygons for a clean outline
 for(i=-7;i<=7;i++){x=200+p/2+i*p;o+=pg((x-0.3*p).toFixed(1)+',143 '+(x-0.15*p).toFixed(1)+',132 '+(x+0.15*p).toFixed(1)+',132 '+(x+0.3*p).toFixed(1)+',143','#60a5fa',NV,2.2);}
 o+=gear(200,98,40,32,12,'#fde68a',90,6)+turn(200,98,17,-60,40,C.red,3);
 o+=T(90,84,'pinion',C.amber,'middle',15)+ar(116,86,156,96,C.amber,2)+T(310,188,'rack',C.blue,'middle',15)+ar(310,174,310,168,C.blue,0.1).replace(/.*/,'');
 o+=ar(250,186,170,186,C.green,3.5)+T(140,191,'rack slides',C.green,'end',14);
 return F('RACK AND PINION',o,'Rack and pinion = a gear and a toothed bar that change turning into straight-line motion','It can also work the other way round');});
sd(['Worm and wheel'],function(){var o='',i;
 // worm first (behind), thread slashes, then the wheel in front so its teeth dip into the thread gaps
 o+=R(90,141,220,28,'#93c5fd',14,2.6);
 for(i=0;i<13;i++)o+=ln(104+i*16,142,112+i*16,168,NV,1.8);
 o+=gear(200,98,50,43,24,'#fde68a',90,7);
 o+=T(110,189,'worm (screw)',C.blue,'middle',14)+ar(126,177,140,166,C.blue,1.8)+T(306,68,'worm wheel',C.amber,'start',14)+ar(304,72,250,86,C.amber,1.8);
 return F('WORM AND WHEEL',o,'Worm and wheel = a screw (worm) turns a toothed wheel at 90° to it','One turn of the worm moves the wheel one tooth');});
sd(['Worm and nut'],function(){var o='',i;
 o+=R(70,106,262,22,'#94a3b8',4,2.6);
 for(i=0;i<16;i++)o+=ln(82+i*16,107,90+i*16,127,NV,1.6);
 o+=R(236,90,52,54,'#475569',6,2.8)+T(262,122,'nut',C.paper||'#fff','middle',16);
 o+=turn(50,117,24,-150,150,C.red,3.4).replace(/.*/,'')+turn(40,117,24,-120,120,C.red,3.4)+T(40,172,'screw\nturns',C.red,'middle',14);
 o+=ar(222,168,330,168,C.blue,3.5)+ar(330,168,222,168,C.blue,3.5).replace(/.*/,'')+T(276,190,'nut moves along',C.blue,'middle',14);
 return F('WORM AND NUT',o,'Worm and nut = a turning screw (worm) moves a nut along its length','Turning motion becomes straight-line motion');});

// ---- Couplings ----
sd(['Rigid coupling'],function(){var o=R(30,106,140,16,'#cbd5e1',3,2.4)+R(230,106,140,16,'#cbd5e1',3,2.4)+R(150,84,50,60,'#3b82f6',4,2.6)+R(200,84,50,60,'#3b82f6',4,2.6)
 +R(185,90,30,8,'#1e293b',2,2)+R(185,130,30,8,'#1e293b',2,2);
 o+=T(100,98,'shaft',C.slate,'middle',14)+T(300,98,'shaft',C.slate,'middle',14)+T(200,166,'two halves bolted together',C.red,'middle',14);
 return F('RIGID COUPLING',o,'Rigid coupling = joins two shafts firmly so they turn as one','It gives no flexibility');});
sd(['Flexible coupling'],function(){var o=R(30,106,140,16,'#cbd5e1',3,2.4)+R(230,112,140,16,'#cbd5e1',3,2.4)+R(150,84,44,60,'#3b82f6',4,2.6)+R(206,90,44,60,'#3b82f6',4,2.6)+pg('194,88 206,94 206,144 194,140','#1e293b',NV,2.4);
 o+=T(100,98,'shaft',C.slate,'middle',14)+T(300,104,'shaft',C.slate,'middle',14)+T(200,168,'rubber centre',C.red,'middle',14)+ar(200,156,200,142,C.red,1.8)+T(200,186,'allows a little misalignment',C.slate,'middle',13);
 return F('FLEXIBLE COUPLING',o,'Flexible coupling = joins two shafts but allows a little movement between them','It also absorbs shocks and vibration');});

// ---- Electronics / structures / shear ----
sd(['Light-dependent resistor (LDR)'],function(){var o='';
 function sym(cx,bright){var s=R(cx-30,112,60,24,'#fff',2,2.6)+ln(cx-72,124,cx-30,124,NV,3)+ln(cx+30,124,cx+72,124,NV,3);
  if(bright)s+=ar(cx-46,70,cx-14,106,C.amber,3.4)+ar(cx-24,66,cx+8,102,C.amber,3.4);return s;}
 o+=sym(100,1)+sym(300,0)+T(100,60,'BRIGHT light',C.amber,'middle',15).replace('y="60"','y="58"')+T(300,58,'DARK',C.slate,'middle',15)+T(100,162,'resistance LOW',C.green,'middle',15)+T(300,162,'resistance HIGH',C.red,'middle',15)+T(100,181,'more current',C.green,'middle',13)+T(300,181,'less current',C.red,'middle',13);
 return F('LIGHT-DEPENDENT RESISTOR (LDR)',o,'Light-dependent resistor (LDR) = a resistor whose resistance changes with light','More light = less resistance');});
sd(['Pin-jointed framework'],function(){var o='',A=[200,90],B=[110,156],Cc=[290,156];
 o+=pg('110,162 94,184 126,184','#94a3b8',NV,2.4)+ln(86,184,134,184,NV,3)+ci(290,171,10,'#94a3b8',NV,2.4)+ln(268,183,312,183,NV,3);
 o+=ln(B[0],B[1],A[0],A[1],'#1d4ed8',10)+ln(A[0],A[1],Cc[0],Cc[1],'#1d4ed8',10)+ln(B[0],B[1],Cc[0],Cc[1],'#1d4ed8',10);
 [A,B,Cc].forEach(function(p){o+=ci(p[0],p[1],8,'#fff',NV,2.6);});
 o+=ar(A[0],58,A[0],80,C.red,4)+T(A[0]+14,68,'load',C.red,'start',14)+T(300,112,'member (bar)',C.blue,'start',14)+ar(298,116,252,124,C.blue,1.8)+T(60,126,'pin joint',C.slate,'middle',14)+ar(80,132,100,150,C.slate,1.8);
 return F('PIN-JOINTED FRAMEWORK',o,'Pin-jointed framework = bars joined by pins at their ends','Each bar is only pushed or pulled');});
sd(['Resultant force'],function(){var u=16,o=R(165,92,50,40,'#94a3b8',4,2.6);
 o+=ar(164,112,164-3*u,112,C.blue,4)+T(164-1.5*u,100,'3 N',C.blue,'middle',16)+ar(216,112,216+8*u,112,C.red,4)+T(216+4*u,100,'8 N',C.red,'middle',16);
 o+=ar(190,162,190+5*u,162,C.green,5)+T(190+5*u+10,158,'resultant\n5 N',C.green,'start',15);
 return F('RESULTANT FORCE',o,'Resultant force = the single force that has the same effect as all the forces together','8 N right and 3 N left gives 5 N right');});
sd(['Second moment of area'],function(){var o=R(40,132,64,20,'#93c5fd',2,2.6)+R(300,86,20,66,'#93c5fd',2,2.6);
 o+=ar(72,98,72,130,C.slate,3.4)+T(72,90,'load',C.slate,'middle',14)+ar(310,62,310,84,C.slate,3.4)+T(310,56,'load',C.slate,'middle',14);
 o+=T(72,172,'flat: weak',C.red,'middle',15)+T(72,188,'bends easily',C.red,'middle',13)+T(310,172,'on edge: strong',C.green,'middle',15)+T(310,188,'bends less',C.green,'middle',13);
 o+=T(200,104,'I = b × d³ ÷ 12',C.blue,'middle',15)+T(200,124,'depth d is cubed!',C.blue,'middle',14);
 return F('SECOND MOMENT OF AREA',o,'Second moment of area = a number for how well a cross-section resists bending. Deeper shapes resist bending much better','Same material, different shape');});
function shear(stress){return function(){var o=R(100,88,150,22,'#93c5fd',2,2.6)+R(150,110,150,22,'#fdba74',2,2.6)+R(189,82,22,56,'#64748b',3,2.6);
 o+=ar(98,99,44,99,C.red,4)+T(70,86,'force',C.red,'middle',14)+ar(302,121,356,121,C.red,4)+T(330,146,'force',C.red,'middle',14);
 o+=ln(176,110,224,110,C.red,2.4,'5 4')+T(200,166,'sliced here',C.red,'middle',14)+ar(200,154,200,114,C.red,1.8);
 if(stress){o+=ci(330,176,0.1)+ci(320,170,12,'#fecaca',C.red,2.4).replace(/.*/,'');}
 return o;};}
sd(['Shear force'],function(){return F('SHEAR FORCE',shear(0)(),'Shear force = opposite forces that try to slice through a material','Like the blades of scissors');});
sd(['Shear stress'],function(){var o=shear(1)()+ci(332,176,12,'#fecaca',C.red,2.4)+T(306,181,'area sliced',C.red,'end',14);
 return F('SHEAR STRESS',o,'Shear stress = shear force ÷ the area being sliced (N/mm²)','Like the blades of scissors');});

// ---- Work done ----
sd(['Work done'],function(){var o=ln(30,140,370,140,NV,3)+R(88,100,56,40,'#e6b66b',3,2.6)+rc(248,100,56,40,'none',C.slate,{r:3,w:1.8,d:'5 4'});
 o+=ar(30,120,86,120,C.red,4.5)+T(58,106,'force F',C.red,'middle',14)+dash(88,146,88,166)+dash(248,146,248,166)+dim(90,160,246,C.blue)+T(168,182,'distance d',C.blue,'middle',14);
 return F('WORK DONE',o,'Work done = the energy transferred when a force moves something','Work done = force × distance (joules)');});

// Drop shadow (GC): a soft shadow placed behind a flat shape or text, moved down and to the right.
X.sdef('Graphic Communication',['Drop shadow'],function(){
 var o='',i;
 // left: no shadow
 o+=rc(30,84,110,70,'#2563eb',NV,{r:10,w:2.4})+T(85,128,'Aa',"#fff",'middle',30)+T(85,182,'no drop shadow',C.slate,'middle',13);
 // right: shadow layers behind, offset down-right, softer outwards
 var ox=176,oy=84;
 for(i=3;i>=0;i--){var g=i*2.2;o+='<rect x="'+(ox+9-g)+'" y="'+(oy+9-g)+'" width="'+(110+2*g)+'" height="'+(70+2*g)+'" rx="'+(10+g)+'" fill="#0f172a" fill-opacity="'+(0.07+0.05*(3-i)).toFixed(2)+'"/>';}
 o+=rc(ox,oy,110,70,'#2563eb',NV,{r:10,w:2.4})+T(ox+55,oy+44,'Aa',"#fff",'middle',30)+T(ox+55,182,'drop shadow',NV,'middle',13);
 // offset marker: small arrow from the shape corner to the shadow corner
 o+=ar(ox+116,oy+76,ox+131,oy+91,C.red,2.2)+T(ox+140,oy+80,'moved down',C.red,'start',11)+T(ox+140,oy+94,'and right',C.red,'start',11);
 return F('DROP SHADOW',o,'Drop shadow = a soft shadow behind a shape or text, moved a little down and to the right','It makes the object look lifted off the page');});

// Balance (GC): the design principle, shown on two page layouts (symmetrical and asymmetrical).
X.sdef('Graphic Communication',['Balance'],function(){
 var B='#3b82f6',o='',pgf='#f8fafc';
 o+=rc(30,74,150,76,pgf,C.slate,{w:2})+rc(220,74,150,76,pgf,C.slate,{w:2});
 o+=rc(48,92,32,32,B,NV,{w:2.2})+rc(130,92,32,32,B,NV,{w:2.2})+rc(87,80,36,9,'#93c5fd',NV,{w:2})+rc(87,134,36,9,'#93c5fd',NV,{w:2});
 o+=ln(105,68,105,156,C.red,1.8,'5 4');
 o+=rc(240,92,44,44,B,NV,{w:2.2})+rc(308,82,24,24,B,NV,{w:2})+rc(336,82,24,24,B,NV,{w:2})+rc(308,110,24,24,B,NV,{w:2})+rc(336,110,24,24,B,NV,{w:2})+rc(308,138,52,8,'#93c5fd',NV,{w:2});
 o+=ln(295,68,295,156,C.red,1.8,'5 4');
 o+=T(105,172,'symmetrical',NV,'middle',14)+T(295,172,'asymmetrical',NV,'middle',14);
 return F('BALANCE',o,'Balance = making both sides of a design feel equally heavy, so it looks steady','Symmetrical = a mirror image. Asymmetrical = different shapes with the same visual weight');});

// Cross-section (GC): the hatched cut face of a pipe. No cutting-plane line here: that belongs on the view the cut is taken from.
X.sdef('Graphic Communication',['Cross-section'],function(){
 var h=X.nid('h'),o=X.pat(h)+ci(200,112,50,'url(#'+h+')',NV,2.6)+ci(200,112,26,'#fff',NV,2.6);
 o+=T(200,184,'cross-section of a pipe',NV,'middle',14)+ln(262,112,236,112,C.red,1.8)+T(268,117,'cut face',C.red,'start',13);
 return F('CROSS-SECTION',o,'Cross-section = the shape you see when an object is cut straight across','The cut face is drawn with diagonal hatching lines');});

// ---- Cutting plane lines: third angle projection (BS 8888 / ISO 128-40) ----
// The cutting plane line is a chain line, thick at its ends and bends, with the thick ends OUTSIDE the object.
// Reference arrows are at the ends and show the direction of VIEWING. In third angle the section is drawn on the side
// OPPOSITE the arrows, in line with the view it was cut from. So arrows point left, and the section is drawn to the RIGHT.
function cutV(x,y1,y2,A){
 var o=ln(x,y1,x,y2,C.red,1.8,'14 4 3 4')+ln(x,y1,x,y1+11,C.red,5.5)+ln(x,y2-11,x,y2,C.red,5.5);
 o+=ar(x,y1+4,x-26,y1+4,C.red,2.4)+ar(x,y2-4,x-26,y2-4,C.red,2.4);
 if(A)o+=T(x-39,y1+9,A,NV,'middle',15)+T(x-39,y2-1,A,NV,'middle',15);
 return o;}
function tube(x,y,w,f){return rc(x,y,w,36,f||'#e2e8f0',NV,{w:2.2})+ln(x,y+10,x+w,y+10,NV,1.5,'5 4')+ln(x,y+26,x+w,y+26,NV,1.5,'5 4');}
function endSec(h,x,y){return X.pat(h)+rc(x,y,72,36,'url(#'+h+')',NV,{w:2.2})+rc(x+18,y+10,36,16,'#fff',NV,{w:2.2});}
function secView(title,l1,l2,extra){
 var h=X.nid('h'),o=tube(40,98,130)+cutV(105,80,152,'A')+ar(182,116,212,116,C.slate,2.2)+endSec(h,222,98);
 o+=T(105,172,'cutting plane A-A',C.red,'middle',12)+T(258,172,'SECTION A-A',C.blue,'middle',13)+(extra||'');
 return F(title,o,l1,l2);}
X.sdef('Graphic Communication',['Sectional view','Section view'],function(){
 return secView('SECTIONAL VIEW','Sectional view = the inside of an object, shown as if cut open','Lines (hatching) show the material the plane has cut',
  T(350,104,'lines =',C.slate,'middle',12)+T(350,119,'material',C.slate,'middle',12)+T(350,134,'that was cut',C.slate,'middle',12));});
X.sdef('Graphic Communication',['Full section'],function(){
 return secView('FULL SECTION','Full section = the cutting plane goes all the way through the object','The cut face is hatched',
  T(350,112,'cut all the',C.slate,'middle',12)+T(350,127,'way through',C.slate,'middle',12));});
X.sdef('Graphic Communication',['Section symbol'],function(){
 var h=X.nid('h'),o=tube(40,98,130)+cutV(105,80,152,'A')+ar(182,116,212,116,C.slate,2.2)+endSec(h,222,98);
 o+=T(105,172,'arrows + letters',C.red,'middle',12.5)+T(258,172,'SECTION A-A',C.blue,'middle',13)+T(258,190,'arrows show the way we look',C.slate,'middle',11.5);
 return F('SECTION SYMBOL',o,'Section symbol = arrows and the same letter at both ends of a cutting plane line','The arrows show the direction you look at the cut');});
X.sdef('Graphic Communication',['Cutting plane'],function(){
 var o=tube(70,98,170,'#dbeafe')+cutV(155,80,152,'A');
 o+=T(256,112,'arrows show',C.slate,'start',12)+T(256,127,'the way we look',C.slate,'start',12);
 o+=T(155,174,'cutting plane line',C.red,'middle',13)+T(155,190,'thin chain line, thick ends outside the object',C.slate,'middle',11.5);
 return F('CUTTING PLANE',o,'Cutting plane = an imaginary flat cut through an object','Not an aeroplane');});
X.sdef('Graphic Communication',['Stepped section'],function(){
 // FRONT view of a block with two blind holes bored from opposite ends, at different heights and lengths (hidden detail, dashed).
 // The cutting plane steps: it cuts hole 1 at x=62, jogs across at mid height, then cuts hole 2 at x=138.
 // Third angle: arrows point left, so the section is the END view drawn to the RIGHT, in line with the front view. The step is NOT shown in the section.
 var h=X.nid('h'),o=rc(30,94,140,50,'#dbeafe',NV,{w:2.2})
  +rc(30,99,65,14,'none',NV,{w:1.5,d:'5 4'})+rc(105,125,65,14,'none',NV,{w:1.5,d:'5 4'});
 o+=pth('M62 78 L62 119 L138 119 L138 160',null,C.red,1.8,'14 4 3 4');
 o+=ln(62,76,62,87,C.red,5.5)+ln(62,110,62,119,C.red,5.5)+ln(62,119,73,119,C.red,5.5)+ln(127,119,138,119,C.red,5.5)+ln(138,119,138,128,C.red,5.5)+ln(138,151,138,162,C.red,5.5);
 o+=ar(62,80,36,80,C.red,2.4)+ar(138,158,112,158,C.red,2.4)+T(24,86,'A',NV,'middle',15)+T(100,164,'A',NV,'middle',15);
 o+=ar(184,119,214,119,C.slate,2.2)+X.pat(h)
  +'<path fill-rule="evenodd" d="M225 94 H281 V144 H225 Z M253 106 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M253 132 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0" fill="url(#'+h+')" stroke="'+NV+'" stroke-width="2.2"/>';
 o+=T(100,182,'elevation',NV,'middle',13)+T(253,168,'stepped sectional',C.blue,'middle',12.5)+T(253,183,'end elevation A-A',C.blue,'middle',12.5)+T(340,112,'one section',C.slate,'middle',12)+T(340,127,'shows both holes',C.slate,'middle',12);
 return F('STEPPED SECTION',o,'Stepped section = a section whose cutting plane steps sideways to pass through several features','The step is not shown in the section view');});
X.sdef('Graphic Communication',['Section'],function(){
 var h=X.nid('h'),o=tube(40,98,130)+cutV(105,80,152,'A')+ar(182,116,212,116,C.slate,2.2)+endSec(h,222,98);
 o+=T(105,172,'cutting plane',C.red,'middle',12.5)+T(258,172,'cut open',C.blue,'middle',13)+T(350,104,'a view of',C.slate,'middle',12)+T(350,119,'the inside',C.slate,'middle',12);
 return F('SECTION',o,'Section = a view that shows the inside of an object, as if it was cut open','Not a part of a book, or a piece of an orange');});

X.sdef('Graphic Communication',['Section (Printing)'],function(){
 var o='',n=1;
 for(var r=0;r<2;r++)for(var c=0;c<4;c++){o+=rc(34+c*50,82+r*64,50,64,'#fff',NV,{w:1.6})+T(59+c*50,120+r*64,String(n++),C.slate,'middle',16);}
 o+=T(134,226,'printed sheet',C.slate,'middle',13);
 o+=ar(250,114,292,114,C.slate,2.4)+rc(310,86,50,64,'#fff',NV,{w:1.6})+rc(316,92,50,64,'#e2e8f0',NV,{w:1.6})+rc(322,98,50,64,'#bfdbfe',NV,{w:1.6})+T(342,186,'folded',C.slate,'middle',13)+T(342,202,'= 1 section',C.blue,'middle',13);
 return F('SECTION (PRINTING)',o,'Section (printing) = a printed sheet folded to make a group of pages','Sections are joined to make a book');});

// Removed section (GC): third angle. Thick ends outside the shaft, arrows point left, the section is drawn to the right, away from the view.
X.sdef('Graphic Communication',['Removed section'],function(){
 var h=X.nid('h'),cx=322,cy=124,r=30,o=rc(36,98,210,52,'#dbeafe',NV,{w:2.2})+ln(30,124,252,124,C.slate,1.4,'9 3 2 3')+cutV(140,80,168,'A');
 o+=X.pat(h)+ci(cx,cy,r,'url(#'+h+')',NV,2.4)+T(cx,cy+r+20,'SECTION A-A',C.blue,'middle',13)+T(cx,cy-r-24,'drawn beside the',C.red,'middle',12)+T(cx,cy-r-10,'main view',C.red,'middle',12);
 return F('REMOVED SECTION',o,'Removed section = a section drawn outside the main view, not on it','It may be drawn larger so the detail is clear');});

// Viewing direction (GC): oblique block. Each arrow points the way we LOOK, at right angles to the face, to get one view.
X.sdef('Graphic Communication',['Viewing direction'],function(){
 var o=rc(110,100,100,50,'#dbeafe',NV,{w:2.2})+pg([[110,100],[145,78],[245,78],[210,100]],'#eff6ff',NV,2.2)+pg([[210,100],[245,78],[245,128],[210,150]],'#bfdbfe',NV,2.2);
 o+=ar(98,172,157,129,C.red,2.8)+T(98,192,'elevation = front view',C.red,'middle',12.5);
 o+=ar(292,114,250,114,C.red,2.8)+T(298,108,'end elevation',C.red,'start',12.5)+T(298,122,'= side view',C.red,'start',12.5)+T(298,136,'(LHS or RHS)',C.red,'start',12.5);
 o+=ar(178,60,178,86,C.red,2.8)+T(192,70,'plan = top view',C.red,'start',12.5);
 return F('VIEWING DIRECTION',o,'Viewing direction = the way you look at an object to draw one view','Each arrow gives a different view');});

// Projection (GC, orthographic): thin projection lines carry points from one view to the next. Third angle: plan above the elevation, end elevation to the right.
X.sdef('Graphic Communication',['Projection'],function(){
 var P=C.red,o='';
 // projection lines (thin, dashed) first, so the views sit on top
 o+=ln(60,100,60,128,P,1.4,'4 3')+ln(120,100,120,128,P,1.4,'4 3')+ln(160,100,160,148,P,1.4,'4 3');
 o+=ln(120,128,210,128,P,1.4,'4 3')+ln(160,148,210,148,P,1.4,'4 3')+ln(160,168,210,168,P,1.4,'4 3');
 // plan (top view)
 o+=rc(60,68,100,32,'#dbeafe',NV,{w:2.2})+ln(120,68,120,100,NV,2);
 // elevation (front view): tall left part, lower right part
 o+=pg([[60,128],[120,128],[120,148],[160,148],[160,168],[60,168]],'#dbeafe',NV,2.2); 
 // end elevation (side view)
 o+=rc(210,128,32,40,'#bfdbfe',NV,{w:2.2})+ln(210,148,242,148,NV,2);
 o+=T(110,184,'elevation',NV,'middle',12.5)+T(226,184,'end elevation',NV,'middle',12.5)+T(90,115,'plan',NV,'middle',12.5)+T(330,92,'thin projection',P,'middle',12)+T(330,106,'lines join',P,'middle',12)+T(330,120,'matching points',P,'middle',12);
 return F('PROJECTION',o,'Projection = transferring points and edges from a 3D object onto a flat drawing','In orthographic views, thin projection lines join matching points');});


// ===== Graphic Communication clarity batch (22 Nov) =====
var GCn='Graphic Communication',dar=X.dar;
function g(names,fn){X.sdef(GCn,names,fn);}
function vt(x,y,s,c,z){return '<text x="'+x+'" y="'+y+'" transform="rotate(-90 '+x+' '+y+')" text-anchor="middle" font-size="'+(z||13)+'" font-weight="800" fill="'+(c||C.red)+'">'+s+'</text>';}
if(window.CAPS){
 window.CAPS['RADIAL DIMENSION']=['Radial dimension = the radius of an arc (part of a circle). It starts with R','A whole circle uses the diameter sign Ø instead'];
 window.CAPS['FULL CROP']=['A full crop removes all of the background, so only the main subject is left.',''];
 if(window.TERMCAP)window.TERMCAP['graphic communication|grid structure']=['Grid structure = the columns and rows that a page layout is built on','Text and pictures sit inside the grid so the page stays lined up'];
 window.CAPS['GRID STRUCTURE']=['Grid structure = the columns and rows that a page layout is built on','Text and pictures sit inside the grid so the page stays lined up'];
}
// Radial dimension: only for an arc (here a rounded corner), never a whole circle
g(['Radial dimension'],function(){var cx=258,cy=118,r=42,k=0.7071,px=cx+r*k,py=cy-r*k;
 var o=pth('M100 76 L258 76 A42 42 0 0 1 300 118 L300 172 L100 172 Z','#dbeafe',NV,2.4)
  +ci(cx,cy,3,NV)+ln(cx-9,cy,cx+9,cy,NV,1.2)+ln(cx,cy-9,cx,cy+9,NV,1.2)
  +ln(cx,cy,cx+16,cy-16,C.red,2.2)+ar(cx+16,cy-16,px,py,C.red,2.2)+ln(px,py,px+34,py,C.red,2.2)+T(px+38,py+5,'R30',C.red,'start',16);
 return F('RADIAL DIMENSION',o,'Radial dimension = the radius of an arc (part of a circle). It starts with R','A whole circle uses the diameter sign Ø instead');});
// Symbol: door (wall gap, leaf, swing) and light (circle with a cross)
g(['Symbol'],function(){var hx=172,wy=134,o=rc(40,wy-4,72,8,'#94a3b8',NV,{w:1.6})+rc(hx,wy-4,60,8,'#94a3b8',NV,{w:1.6})
  +ln(hx,wy,hx,wy-60,NV,2.6)+pth('M112 '+wy+' A60 60 0 0 1 '+hx+' '+(wy-60),null,NV,2)+T(142,170,'door symbol',C.slate,'middle',12.5)
  +ci(312,112,20,'#fff',NV,2.6)+ln(298,98,326,126,NV,2.6)+ln(326,98,298,126,NV,2.6)+T(312,170,'light symbol',C.slate,'middle',12.5);
 return F('SYMBOL',o,'Symbol = a simple agreed picture that stands for a real thing, such as a door or a light, on a plan','Everyone reads it the same way');});
// Engineering drawing: one view with centre lines, sizes, a toleranced hole and a title block
g(['Engineering drawing'],function(){var px=100,py=86,pw=100,ph=50,cx=px+pw/2,cy=py+ph/2,o=rc(28,52,344,142,'#fff',NV,{w:2.2})+rc(34,58,332,130,null,C.mut,{w:1});
 o+=rc(px,py,pw,ph,'#dbeafe',NV,{w:2.4})+ci(cx,cy,14,'#fff',NV,2.2)
  +ln(px-10,cy,px+pw+10,cy,NV,1.2,'10 3 2 3')+ln(cx,py-8,cx,py+ph+8,NV,1.2,'10 3 2 3');
 o+=ln(px,py+ph+3,px,py+ph+24,C.red,1)+ln(px+pw,py+ph+3,px+pw,py+ph+24,C.red,1)+dar(px,py+ph+20,px+pw,py+ph+20,C.red,1.4)+T(cx,py+ph+16,'80',C.red,'middle',12);
 o+=ln(px-3,py,px-30,py,C.red,1)+ln(px-3,py+ph,px-30,py+ph,C.red,1)+dar(px-26,py,px-26,py+ph,C.red,1.4)+vt(px-32,cy,'40',C.red,12);
 o+=ar(222,72,cx+10,cy-10,C.red,1.6)+T(225,72,'Ø20 ±0.1',C.red,'start',12);
 o+=rc(236,152,130,36,'#f8fafc',NV,{w:1.6})+ln(236,164,366,164,NV,1)+ln(300,164,300,188,NV,1)+T(242,161,'TITLE: PLATE',NV,'start',9)+T(242,178,'SCALE 1:1',C.slate,'start',9)+T(306,178,'DATE / A3',C.slate,'start',9);
 return F('ENGINEERING DRAWING',o,'Engineering drawing = a drawing with everything needed to make a part','It follows agreed drawing standards');});
// Running dimensioning: one dimension line from an origin circle, with an arrow at each size
g(['Running dimensioning'],function(){var y=160,o=pth('M60 74 L316 74 L316 110 L228 110 L228 124 L120 124 L120 140 L60 140 Z','#dbeafe',NV,2.6);
 [[60,142],[120,142],[228,126],[316,112]].forEach(function(e){o+=ln(e[0],e[1],e[0],y+8,C.red,1.2);});
 o+=ln(64.5,y,316,y,C.red,1.8)+ci(60,y,4.5,'#fff',C.red,1.6)+ln(55.5,y,64.5,y,C.red,1.2)+ln(60,y-4.5,60,y+4.5,C.red,1.2);
 [[120,'150'],[228,'420'],[316,'640']].forEach(function(d){o+=ar(d[0]-14,y,d[0],y,C.red,1.8)+T(d[0]-6,y-6,d[1],C.red,'end',12);});
 o+=T(60,186,'origin (datum)',C.slate,'start',12);
 return F('RUNNING DIMENSIONING',o,'Running dimensioning = every size is measured from one origin (a starting edge), so errors do not add up','A circle marks the start. One line has an arrow at each size');});
// Conic section: four cuts through a cone give four curves
g(['Conic section'],function(){var o='',xs=[58,153,248,343],names=[['circle',C.slate],['ellipse',C.blue],['parabola',C.green],['hyperbola',C.amber]],i,cx;
 xs.forEach(function(cx,i){
  o+=pg(cx+',66 '+(cx-32)+',134 '+(cx+32)+',134','#dbeafe',NV,2.2)+pth('M'+(cx-32)+' 134 A32 7 0 0 0 '+(cx+32)+' 134',null,NV,2.2)+pth('M'+(cx-32)+' 134 A32 7 0 0 1 '+(cx+32)+' 134',null,NV,1.4,'4 3');
  o+=T(cx,160,names[i][0],names[i][1],'middle',13);});
 o+=ln(18,104,98,104,C.red,2.8)+ln(119,126,187,92,C.red,2.8)+ln(214,75,246,143,C.red,2.8)+ln(335,62,335,146,C.red,2.8);
 o+=T(200,186,'red line = the cut. The angle of the cut decides the curve',C.red,'middle',12);
 return F('CONIC SECTION',o,'Conic section = the shape you get when a plane cuts a cone: circle, ellipse, parabola or hyperbola','The angle of the cut decides the curve');});
// Intersection: two cylinders; the red curve is where their surfaces meet
g(['Intersection'],function(){var o=rc(60,112,200,56,'#bfdbfe',NV,{w:2.4})+rc(61,114,198,10,'rgba(255,255,255,.55)','none',{w:0})+rc(61,158,198,8,'rgba(30,64,175,.18)','none',{w:0})
  +pth('M144 62 L144 112 Q160 122 176 112 L176 62 Z','#fde68a',NV,2.4)+rc(145,64,6,46,'rgba(255,255,255,.55)','none',{w:0})+pth('M144 62 A16 5 0 0 0 176 62',null,NV,2)+pth('M144 62 A16 5 0 0 1 176 62','#fef3c7',NV,2)
  +pth('M144 112 Q160 122 176 112',null,C.red,4);
 o+=ar(286,104,181,116,C.red,2)+T(290,92,'red curve =',C.red,'start',13)+T(290,108,'intersection',C.red,'start',13)+T(290,128,'(where the two',C.red,'start',11)+T(290,142,'surfaces meet)',C.red,'start',11);
 return F('INTERSECTION',o,'Intersection = the line where two solids or surfaces meet and pass through each other','Also called interpenetration');});
// Full crop: background removed, only the subject is left
g(['Full crop'],function(){var o=rc(36,78,150,92,'#bae6fd',NV,{w:2.4})+ci(111,124,26,'#fde047','#d97706',2)+rc(85,98,52,52,'none',C.red,{w:2.4,d:'5 4'})
  +ar(198,124,246,124,NV,3)+ci(312,124,26,'#fde047','#d97706',2.2)+T(111,188,'before',C.slate,'middle',12.5)+T(312,188,'after: no background',C.slate,'middle',12.5);
 return F('FULL CROP',o,'A full crop removes all of the background, so only the main subject is left.','');});
// Grid structure: columns AND rows
g(['Grid structure'],function(){var o=rc(110,58,180,136,'#fff',NV,{w:2.4}),i,j;
 for(i=0;i<3;i++)for(j=0;j<3;j++)o+=rc(122+i*54.7,70+j*40,46.7,32,'#dbeafe','none',{w:0});
 o+=T(302,92,'column',C.blue,'start',14)+ar(300,88,276,88,C.blue,2.4)+T(96,130,'row',C.red,'end',14)+ar(98,126,120,126,C.red,2.4);
 return F('GRID STRUCTURE',o,'Grid structure = the columns and rows that a page layout is built on','Text and pictures sit inside the grid so the page stays lined up');});
// Text wrap: every line near the picture breaks around it
g(['Text wrap'],function(){var o=rc(80,58,240,118,'#fff',NV,{w:2.4}),cx=200,cy=116,r=32,ys=[72,88,104,120,136,152,166],i;
 ys.forEach(function(y){var dy=Math.abs(y-cy),pad=10;if(dy<r+4){var hw=Math.sqrt(Math.max(r*r-dy*dy,0))+pad;o+=ln(92,y,cx-hw,y,'#94a3b8',4)+ln(cx+hw,y,308,y,'#94a3b8',4);}else o+=ln(92,y,308,y,'#94a3b8',4);});
 o+=ci(cx,cy,r,'#bae6fd',NV,2.4)+T(cx,cy+4,'image',NV,'middle',12)+T(200,192,'text flows around the picture',C.red,'middle',12);
 return F('TEXT WRAP',o,'Text wrap = text flowing round a picture or shape instead of going behind or over it','Keeps text readable');});
// Detail view: the circled part of the main view, drawn larger
g(['Detail','Detail view'],function(){var id=X.nid('dt'),D='M50 80 L190 80 L202 92 L202 172 L50 172 Z',s=2,tx0=312-190*s,ty0=128-92*s,
 sh='<path d="'+D+'" fill="#dbeafe" stroke="'+NV+'" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/><circle cx="184" cy="101" r="4" fill="#fff" stroke="'+NV+'" stroke-width="2" vector-effect="non-scaling-stroke"/>';
 var o='<path d="'+D+'" fill="#dbeafe" stroke="'+NV+'" stroke-width="2.2" stroke-linejoin="round"/>'+ci(184,101,4,'#fff',NV,1.6)
  +ci(190,92,24,'none',C.red,2.4)+T(190,62,'A',C.red,'middle',15)+ar(216,100,262,116,C.red,2.2)
  +'<defs><clipPath id="'+id+'"><circle cx="312" cy="128" r="48"/></clipPath></defs><circle cx="312" cy="128" r="48" fill="#fff"/>'
  +'<g clip-path="url(#'+id+')"><g transform="translate('+tx0+' '+ty0+') scale('+s+')">'+sh+'</g></g>'+ci(312,128,48,'none',NV,2.4)
  +T(120,190,'main view',C.slate,'middle',12.5)+T(312,192,'DETAIL A (2:1)',C.red,'middle',12.5);
 return F('DETAIL VIEW',o,'Detail view = an enlarged drawing of a small part that is too small to see clearly on the main view','Circled and labelled A, B, C');});


// ===== More clarity redraws (22 Nov, 2nd batch) =====
function dev(k,cx,y,mark){var o='';
 if(k==='laptop'){o+=rc(cx-26,y,52,32,'#cbd5e1',NV,{r:3,w:2.2})+pg(P2s([[cx-34,y+40],[cx+34,y+40],[cx+28,y+33],[cx-28,y+33]]),'#94a3b8',NV,2);if(mark)o+=rc(cx-7,y+9,14,14,'#fde68a',NV,{r:1,w:1.4});}
 else if(k==='phone'){o+=rc(cx-11,y-2,22,42,'#cbd5e1',NV,{r:5,w:2.2});if(mark)o+=rc(cx-6,y+10,12,14,'#fde68a',NV,{r:1,w:1.4});}
 else{o+=rc(cx-21,y,42,34,'#cbd5e1',NV,{r:4,w:2.2});if(mark)o+=rc(cx-7,y+9,14,14,'#fde68a',NV,{r:1,w:1.4});}
 return o;}
function P2s(a){return a.map(function(p){return p[0]+','+p[1];}).join(' ');}
var CLOUD='M146 120 C122 120 120 94 144 92 C144 70 176 62 190 80 C202 64 240 68 242 90 C266 90 270 120 246 120 Z';
g(['Cloud storage'],function(){var o=pth(CLOUD,'#e0f2fe',NV,2.6)+rc(182,90,34,22,'#fde68a',NV,{r:2,w:2})+pth('M182 90 L190 84 L204 84 L208 90',null,NV,2)
 +T(198,102,'files',NV,'middle',10);
 [[90,'laptop'],[200,'tablet'],[310,'phone']].forEach(function(d,i){var x=d[0];o+=dar(Math.min(Math.max(x,160),240)+(i-1)*8,124,x,150,C.blue,2)+dev(d[1],x,152,1);});
 o+=T(280,80,'files kept on',C.slate,'start',12)+T(280,95,'internet servers',C.slate,'start',12);
 return F('CLOUD STORAGE',o,'Cloud storage = keeping files on internet servers so you can reach them from any device','Needs an internet connection');});
g(['Cloud computing'],function(){var o=pth(CLOUD,'#e0f2fe',NV,2.6)+gear(200,98,17,12,8,'#94a3b8',0,4);
 [[90,'laptop'],[200,'tablet'],[310,'phone']].forEach(function(d,i){var x=d[0],cx0=170+i*30;o+=ar(x-6,150,cx0-6,124,C.blue,2.2)+ar(cx0+8,124,x+8,150,C.green,2.2)+dev(d[1],x,152,0);});
 o+=T(280,80,'internet servers',C.slate,'start',12)+T(280,95,'do the work',C.slate,'start',12)+T(48,134,'task',C.blue,'start',12)+T(352,134,'result',C.green,'end',12);
 return F('CLOUD COMPUTING',o,'Cloud computing = using internet computers to run programs and process data','Needs an internet connection');});
// Location plan: a map of the area with the site outlined in red
g(['Location plan'],function(){var o=rc(60,60,280,112,'#f1f5f9',NV,{w:2.2})+rc(60,104,280,14,'#cbd5e1','none',{w:0})+rc(190,60,14,112,'#cbd5e1','none',{w:0}),k;
 [[72,68,30,26],[110,68,30,26],[148,68,32,26],[214,68,26,26],[250,68,26,26],[284,68,22,26],[72,126,30,30],[110,126,30,30],[148,126,32,30],[214,126,26,30],[250,126,26,30]].forEach(function(b){o+=rc(b[0],b[1],b[2],b[3],'#e2e8f0','#94a3b8',{w:1.4});});
 o+=rc(284,126,34,30,'#fecaca',NV,{w:1.6})+rc(278,121,46,40,'none',C.red,{w:3})+ar(328,100,328,80,NV,2.4)+T(328,75,'N',NV,'middle',13)
  +T(200,188,'the site is outlined in red',C.red,'middle',12.5);
 return F('LOCATION PLAN',o,'Location plan = a map of the area that shows where a site is, with the site outlined in red','A site plan shows the plot in more detail');});
// Rotational constraint: a bar pinned at one end can only turn round the pin
g(['Rotational constraint'],function(){var cx=96,cy=146,bar=function(f,s,d){return '<g transform="rotate('+d+' '+cx+' '+cy+')">'+rc(cx-14,cy-12,140,24,f,s,{r:4,w:2.4,d:f==='none'?'6 4':null})+'</g>';};
 var o=bar('none',C.slate,-32)+bar('#dbeafe',NV,0)+ci(cx,cy,8,'#fde68a',NV,2.4)+turn(cx,cy,126,-3,-30,C.red,3.2)
  +T(cx,cy+34,'pin = the axis',C.slate,'middle',12.5)+T(262,128,'the bar can only',C.blue,'start',13)+T(262,144,'turn round the pin',C.blue,'start',13);
 return F('ROTATIONAL CONSTRAINT',o,'Rotational constraint = lets a part turn around one axis only, such as a hinge or wheel','Controls movement');});
// Depth of field: only the zone at the focus distance is sharp
g(['Depth of field (DoF)'],function(){var b=X.nid('bl'),o='<defs><filter id="'+b+'" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.4"/></filter></defs>';
 o+=rc(36,106,40,30,'#cbd5e1',NV,{r:4,w:2.2})+ci(76,121,10,'#e2e8f0',NV,2.2)+rc(46,100,14,6,'#94a3b8',NV,{w:1.6})
  +rc(178,76,70,90,'rgba(34,197,94,.14)',C.green,{w:1.8,d:'6 4'})+T(213,70,'sharp zone',C.green,'middle',12)
  +'<g filter="url(#'+b+')">'+ci(128,121,15,'#bfdbfe',NV,2.4)+ci(320,121,15,'#bfdbfe',NV,2.4)+'</g>'
  +ci(213,121,15,'#fca5a5',NV,2.6)
  +T(128,160,'too near',C.slate,'middle',12)+T(213,186,'in focus',C.green,'middle',12.5)+T(320,160,'too far',C.slate,'middle',12);
 return F('DEPTH OF FIELD (DOF)',o,'Depth of field = how much of a picture, front to back, is in sharp focus','Blur draws the eye to the subject');});
// Unity: the same colours, shapes and fonts on different pieces
g(['Unity'],function(){var o='';
 [[40,66,80,104],[140,76,130,84],[290,80,80,76]].forEach(function(c){var x=c[0],y=c[1],w=c[2],h=c[3];
  o+=rc(x,y,w,h,'#fff',NV,{r:6,w:2.4})+'<path d="M'+(x+1.2)+' '+(y+16)+' L'+(x+1.2)+' '+(y+6)+' Q'+(x+1.2)+' '+(y+1.2)+' '+(x+6)+' '+(y+1.2)+' L'+(x+w-6)+' '+(y+1.2)+' Q'+(x+w-1.2)+' '+(y+1.2)+' '+(x+w-1.2)+' '+(y+6)+' L'+(x+w-1.2)+' '+(y+16)+' Z" fill="#2563eb"/>'
   +ci(x+16,y+32,7,'#ef4444',NV,1.6)+T(x+w-24,y+38,'Aa',NV,'middle',18)+ln(x+10,y+h-22,x+w-10,y+h-22,'#94a3b8',3)+ln(x+10,y+h-12,x+w-26,y+h-12,'#94a3b8',3);});
 o+=T(200,186,'same colours, shapes and fonts = one design',C.blue,'middle',12.5);
 return F('UNITY',o,'Unity / consistency = using the same colours, shapes and fonts so all parts look like they belong together','Helps people recognise your brand');});

})();
