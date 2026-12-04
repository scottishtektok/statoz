(function(){
var X=window.V2,A=window.V2A,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,F=window.FC;
var aT=A.aT,aA=A.aA,lab=A.lab,pth=A.pth,P=A.P,gear=A.gear,blk=A.blk,E=A.E,SP=A.SP;
function lin(s){return s.replace('calcMode="spline" keySplines="'+(s.match(/keySplines="([^"]*)"/)||[0,''])[1]+'"','calcMode="linear"');}
function samples(n,fn){var a=[],i;for(i=0;i<=n;i++)a.push(fn(i/n));return a;}
function animL(attr,vals,dur){return '<animate attributeName="'+attr+'" values="'+vals.join(';')+'" dur="'+dur+'s" repeatCount="indefinite"/>';}
function dot(path,dur,col,kp,kt){return '<g>'+ci(0,0,6,col||C.red)+'<animateMotion path="'+path+'" dur="'+dur+'s" calcMode="linear" repeatCount="indefinite"'+(kp?' keyPoints="'+kp+'" keyTimes="'+kt+'"':'')+'/></g>';}

// RACK AND PINION
E(['rack and pinion'],function(){
 var cx=170,cy=100,R=30,n=12,p=2*Math.PI*R/n,a=R*0.18,o='',k;
 var pts=[];for(k=-8;k<=14;k++){var xk=cx+p/2+k*p;pts.push([[xk-0.30*p,cy+R+a],[xk-0.16*p,cy+R-a],[xk+0.16*p,cy+R-a],[xk+0.30*p,cy+R+a]]);}
 var poly=[[cx-8*p-10,cy+R+a+24]];pts.forEach(function(q){q.forEach(function(v){poly.push(v);});});poly.push([cx+15*p,cy+R+a+24]);
 o+='<clipPath id="rkc"><rect x="20" y="60" width="360" height="130"/></clipPath><g clip-path="url(#rkc)"><g>'+aT('translate',['0 0',(-4*p)+' 0','0 0'],6,'0;.5;1')+pg(P(poly),C.bl3,C.navy,2.2)+'</g></g>';
 o+=gear(cx,cy,n,R,90,C.bl2,0,6,0,a).replace('<g>','<g>'+aT('rotate',['0 '+cx+' '+cy,'120 '+cx+' '+cy,'0 '+cx+' '+cy],6,'0;.5;1'));
 o+=lab(cx+60,cy-14,'pinion\n(gear wheel)',C.navy,'start',12)+lab(cx+66,cy+82,'rack\n(straight gear)',C.navy,'start',12);
 o+=ar(cx-90,cy+R+40,cx-130,cy+R+40,C.red,2);
 return F('RACK AND PINION',o,'A rack and pinion changes turning into straight-line movement. As the pinion turns, the rack slides along.',null);});

// WORM AND WHEEL
E(['worm and wheel'],function(){
 var cx=200,cy=140,R=40,n=20,o='',i;
 o+=gear(cx,cy,n,R,270,C.bl3,54,6,0,R*0.18);
 var wy=cy-R-4,pitch=12.566,th='';for(i=-2;i<=14;i++){var x=120+i*pitch;th+=ln(x,wy-12,x+7,wy+12,C.navy,2.2);}
 o+='<clipPath id="wc"><rect x="120" y="'+(wy-12)+'" width="160" height="24"/></clipPath><rect x="120" y="'+(wy-12)+'" width="160" height="24" rx="4" fill="'+C.bl2+'" stroke="'+C.navy+'" stroke-width="2.4"/><g clip-path="url(#wc)"><g>'+lin(aT('translate',['0 0',pitch+' 0'],2,'0;1'))+th+'</g></g>';
 o+=ln(108,wy,292,wy,C.slate,1.6,'8 3 2 3')+lab(300,wy+4,'worm\n(screw)',C.navy,'start',12)+lab(cx+60,cy+30,'wheel',C.navy,'start',12);
 return F('WORM AND WHEEL',o,'A worm is a screw that turns a gear wheel. Many turns of the worm give one slow turn of the wheel.',null);});

// CHAIN DRIVE
E(['chain drive'],function(){
 var x1=130,x2=250,y=128,r1=24,r2=48,d=x2-x1,ph=Math.asin((r2-r1)/d),s=Math.sin(ph),c=Math.cos(ph);
 var At=[x1+r1*s,y-r1*c],Bt=[x2+r2*s,y-r2*c],Bb=[x2+r2*s,y+r2*c],Ab=[x1+r1*s,y+r1*c];
 var bd='M'+P([At])+' L'+P([Bt])+' A'+r2+' '+r2+' 0 1 1 '+P([Bb])+' L'+P([Ab])+' A'+r1+' '+r1+' 0 0 1 '+P([At])+' Z';
 var o='<path d="'+bd+'" fill="none" stroke="'+C.slate+'" stroke-width="7" stroke-dasharray="9 6.08"><animate attributeName="stroke-dashoffset" values="0;-150.8" dur="8s" repeatCount="indefinite"/></path>';
 o+=gear(x1,y,10,r1,0,C.bl2,360,8)+gear(x2,y,20,r2,0,C.bl3,180,8);
 o+=lab(x1,y+r1+26,'driver\nsprocket',C.navy,'middle',12)+lab(x2,y+r2+14,'driven sprocket\n(turns slower)',C.red,'middle',12);
 return F('CHAIN DRIVE',o,'A chain drive uses a chain and toothed sprockets. The chain cannot slip, so the sprockets stay in step.',null);});

// COMPOUND GEAR TRAIN
E(['compound gear train'],function(){
 var y=128,o=gear(70,y,10,22,0,C.bl2,360,8)+gear(136,y,20,44,189,C.bl3,-180,8)+gear(136,y,10,22,0,'#fde68a',-180,8)+gear(202,y,20,44,189,C.bl2,90,8);
 o+=lab(70,y+44,'A\ndriver',C.navy,'middle',12)+lab(136,y+64,'B and C on\none shaft',C.amber,'middle',12)+lab(280,y-6,'D\ndriven',C.navy,'start',12)+lab(280,y+30,'4 : 1',C.red,'start',14);
 return F('COMPOUND GEAR TRAIN',o,'In a compound gear train, two gears share one shaft. Ratio = (20 ÷ 10) × (20 ÷ 10) = 4 : 1.',null);});

// CRANK AND SLIDER
E(['crank and slider'],function(){
 var cx=90,cy=130,r=30,L=110,N=36,pin=[],rod=[],sl=[],i;
 for(i=0;i<=N;i++){var t=i/N*2*Math.PI,px=cx+r*Math.cos(t),py=cy+r*Math.sin(t),sx=px+Math.sqrt(L*L-(py-cy)*(py-cy));pin.push([px,py]);sl.push(sx);}
 var o=rc(150,cy+14,170,5,C.mut,null)+rc(150,cy-19,170,5,C.mut,null);
 o+=ci(cx,cy,r,'none',C.mut,1.4,'')+ln(cx,cy,cx+r,cy,C.slate,1.5,'');
 o+='<line stroke="'+C.slate+'" stroke-width="6" stroke-linecap="round">'+animL('x1',pin.map(function(p){return p[0].toFixed(1);}),6)+animL('y1',pin.map(function(p){return p[1].toFixed(1);}),6)+animL('x2',sl.map(function(v){return v.toFixed(1);}),6)+animL('y2',pin.map(function(){return cy;}),6)+'</line>';
 o+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+r)+'" y2="'+cy+'" stroke="'+C.navy+'" stroke-width="8" stroke-linecap="round">'+animL('x2',pin.map(function(p){return p[0].toFixed(1);}),6)+animL('y2',pin.map(function(p){return p[1].toFixed(1);}),6)+'</line>';
 o+='<rect y="'+(cy-14)+'" width="40" height="28" rx="4" fill="'+C.bl2+'" stroke="'+C.navy+'" stroke-width="2.4">'+animL('x',sl.map(function(v){return (v-20).toFixed(1);}),6)+'</rect>';
 o+=ci(cx,cy,5,C.navy)+lab(cx,cy+54,'crank\n(turns)',C.navy,'middle',12)+lab(300,cy+44,'slider\n(moves to and fro)',C.red,'middle',12);
 return F('CRANK AND SLIDER',o,'A crank and slider changes turning into to-and-fro straight-line movement, or the other way round.',null);});

// CAM AND FOLLOWER
E(['cam and follower'],function(){
 var cx=170,cy=150,R=34,e=14,N=36,ys=[],i;
 for(i=0;i<=N;i++){var t=i/N*2*Math.PI,ccx=cx+e*Math.cos(t),ccy=cy+e*Math.sin(t);ys.push(ccy-Math.sqrt(R*R-(cx-ccx)*(cx-ccx)));}
 var o=ci(cx,cy,3,C.slate);
 o+='<g>'+lin(aT('rotate',['0 '+cx+' '+cy,'360 '+cx+' '+cy],6,'0;1'))+ci(cx+e,cy,R,C.bl3,C.navy,2.6)+ci(cx+e,cy,3,C.red)+'</g>'+ci(cx,cy,5,C.navy);
 o+='<g><rect x="'+(cx-5)+'" y="'+(ys[0]-60)+'" width="10" height="60" fill="'+C.slate+'" stroke="'+C.navy+'" stroke-width="1.6">'+animL('y',ys.map(function(v){return (v-60).toFixed(1);}),6)+'</rect><rect x="'+(cx-16)+'" y="'+(ys[0]-66)+'" width="32" height="8" rx="3" fill="'+C.bl2+'" stroke="'+C.navy+'" stroke-width="1.6">'+animL('y',ys.map(function(v){return (v-66).toFixed(1);}),6)+'</rect></g>';
 o+=lab(cx+66,cy-6,'cam\n(turns)',C.navy,'start',12)+lab(cx+66,ys[0]-40,'follower\n(moves up and down)',C.red,'start',12);
 return F('CAM AND FOLLOWER',o,'A cam is a turning shape. A follower rides on its edge and moves up and down as the cam turns.',null);});

// RELAY
E(['relay'],function(){
 var N=C.navy,o='',D='indefinite';
 function on(a,b,body){return '<g opacity="0"><animate attributeName="opacity" values="0;1;0" keyTimes="0;'+a+';'+b+'" dur="6s" calcMode="discrete" repeatCount="indefinite"/>'+body+'</g>';}
 function dots(path,col){var k,r='';for(k=0;k<3;k++)r+='<circle r="3.6" fill="'+col+'"><animateMotion path="'+path+'" dur="4s" begin="-'+(k*1.333).toFixed(2)+'s" repeatCount="indefinite"/></circle>';return r;}
 // control circuit (small current): battery + coil
 o+=ln(30,70,60,70,N,2.4)+ln(100,70,130,70,N,2.4)+ln(130,70,130,160,N,2.4)+ln(130,160,30,160,N,2.4)+ln(30,70,30,108,N,2.4)+ln(30,114,30,160,N,2.4)+ln(21,108,39,108,N,3)+ln(25,114,35,114,N,5);
 o+=rc(60,62,40,16,'#fff',N,{w:2.2})+on(0.12,0.82,rc(60,62,40,16,'#fde68a',N,{w:2.2}))+lab(80,74,'coil',N,'middle',11)+lab(80,54,'control circuit',C.blue,'middle',11);
 o+=lab(44,134,'+',N,'start',12);
 o+=on(0.12,0.82,dots('M30 70 H130 V160 H30 V70',C.blue));
 // load circuit (big current): switch, lamp, battery
 o+=ln(250,70,345,70,N,2.4)+ln(345,70,345,101,N,2.4)+ln(345,129,345,160,N,2.4)+ln(345,160,304,160,N,2.4)+ln(296,160,250,160,N,2.4)+ln(250,160,250,128,N,2.4)+ln(250,100,250,70,N,2.4);
 o+=ln(296,151,296,169,N,3)+ln(304,155,304,165,N,5);
 o+=ci(345,115,14,'#e5e7eb',N,2.4)+ln(335,105,355,125,N,1.6)+ln(355,105,335,125,N,1.6)+on(0.38,0.86,ci(345,115,14,'#fde047',N,2.4)+ln(335,105,355,125,N,1.6)+ln(355,105,335,125,N,1.6));
 o+=lab(363,119,'lamp',N,'start',11)+lab(300,54,'load circuit',C.red,'middle',11);
 o+=on(0.38,0.86,dots('M250 160 H345 V70 H250 V160'.replace('M250 160 H345 V70 H250 V160','M345 160 H250 V70 H345 V160'),C.red));
 // switch: blade swings shut when the coil pulls it
 o+=ci(250,100,3.2,N,N,1)+'<g>'+aT('rotate',['-28 250 128','-28 250 128','0 250 128','0 250 128','-28 250 128','-28 250 128'],6,'0;.28;.36;.82;.9;1')+ln(250,128,250,101,'#64748b',4.5)+'</g>'+ci(250,128,3.2,N,N,1)+lab(236,146,'switch',C.slate,'end',11);
 // magnetic pull
 o+=on(0.28,0.82,'<line x1="104" y1="82" x2="234" y2="112" stroke="'+C.amber+'" stroke-width="2.4" stroke-dasharray="5 4"/>')+on(0.28,0.82,lab(200,182,'the coil becomes an electromagnet and pulls the switch shut',C.amber,'middle',11));
 return F('RELAY',o,'A relay is a switch worked by an electromagnet. A small current in the coil switches a bigger current on in the load circuit.',null);});

// PULSE-WIDTH MODULATION
E(['pulse-width modulation','pulse-width modulation (pwm)'],function(){
 var x0=40,w=270,y0=150,y1=80,per=67.5;
 function wave(duty){var pts=[],k;for(k=0;k<4;k++){var a=x0+k*per;pts.push([a,y0],[a,y1],[a+per*duty,y1],[a+per*duty,y0],[a+per,y0]);}return pts;}
 var w25=P(wave(0.25)),w75=P(wave(0.75));
 var o=ln(x0,y0+8,x0,60,C.mut,1.4)+ln(x0,y0+8,x0+w+10,y0+8,C.mut,1.4);
 o+='<polyline points="'+w75+'" fill="none" stroke="'+C.blue+'" stroke-width="3" stroke-linejoin="round">'+aA('points',[w25,w75,w75,w25],7,'0;.4;.7;1')+'</polyline>';
 o+='<line x1="'+x0+'" x2="'+(x0+w)+'" stroke="'+C.red+'" stroke-width="2" stroke-dasharray="6 4"><animate attributeName="y1" values="'+(y0-(y0-y1)*0.25)+';'+(y0-(y0-y1)*0.75)+';'+(y0-(y0-y1)*0.75)+';'+(y0-(y0-y1)*0.25)+'" keyTimes="0;.4;.7;1" dur="7s" repeatCount="indefinite"/><animate attributeName="y2" values="'+(y0-(y0-y1)*0.25)+';'+(y0-(y0-y1)*0.75)+';'+(y0-(y0-y1)*0.75)+';'+(y0-(y0-y1)*0.25)+'" keyTimes="0;.4;.7;1" dur="7s" repeatCount="indefinite"/></line>';
 o+=lab(x0+w+14,y1+4,'ON',C.blue,'start',12)+lab(x0+w+14,y0+4,'OFF',C.slate,'start',12)+lab(x0+w+14,115,'average\npower',C.red,'start',12);
 return F('PULSE-WIDTH MODULATION',o,'PWM switches power on and off very fast. A longer ON time (wider pulses) gives more average power.',null);});

// ANALOGUE AND DIGITAL SIGNALS
E(['analogue signal'],function(){
 var d='M30 130',i;for(i=1;i<=36;i++){var x=30+i*10,y=130-40*Math.sin(i*Math.PI/9);d+=' L'+x+' '+y.toFixed(1);}
 var o=ln(30,130,392,130,C.mut,1.2)+pth(d,null,C.blue,3)+dot(d,6,C.red)+lab(200,196,'any value in between',C.slate,'middle',12);
 return F('ANALOGUE SIGNAL',o,'An analogue signal changes smoothly and can take any value between its lowest and highest.',null);});
E(['digital signal'],function(){
 var d='M30 160 H70 V90 H130 V160 H190 V90 H220 V160 H300 V90 H350 V160 H392',o=ln(30,160,392,160,C.mut,1.2)+pth(d,null,C.blue,3)+dot(d,6,C.red);
 o+=lab(396,94,'1 (high)',C.slate,'end',12)+lab(396,176,'0 (low)',C.slate,'end',12);
 return F('DIGITAL SIGNAL',o,'A digital signal has only two values: on (1) and off (0). It jumps between them.',null);});

// TORQUE / MOMENT
function lever(title,body){return F(title,'',body,null);}
function momFig(T){
 var px=120,py=130,o='';
 o+=pg((px)+','+(py+4)+' '+(px-16)+','+(py+34)+' '+(px+16)+','+(py+34),C.slate,C.navy,2);
 o+='<g>'+aT('rotate',['0 '+px+' '+py,'9 '+px+' '+py,'9 '+px+' '+py,'0 '+px+' '+py],6,'0;.3;.7;1')+rc(px-20,py-6,250,12,C.bl2,C.navy,{w:2.4,r:3})+'</g>';
 o+='<g>'+aT('translate',['0 0','-4 33','-4 33','0 0'],6,'0;.3;.7;1')+ar(px+210,py-52,px+210,py-8,C.red,3.4)+lab(px+222,py-40,'force F',C.red,'start',13)+'</g>';
 o+=dar(px,py+70,px+210,py+70,C.navy,2)+lab(px+105,py+88,'distance d',C.navy,'middle',13)+lab(px-30,py-14,'pivot',C.slate,'end',12);
 return T?F('TORQUE',o,'Torque = the turning effect of a force. Torque = force × distance from the pivot.',null):F('MOMENT',o,'A moment is a turning effect. Moment = force × distance from the pivot.',null);}
E(['moment'],function(){return momFig(false);});E(['torque'],function(){return momFig(true);});

// TENSION / COMPRESSION / STRAIN
function barFig(mode){
 var o='',y=112,h=34,x0=110,w0=180;
 if(mode==='t'){o+=rc(x0,y,w0,h,'none',C.mut,{w:1.4,d:'5 4'})+'<rect x="'+x0+'" y="'+y+'" width="'+w0+'" height="'+h+'" fill="'+C.bl2+'" stroke="'+C.navy+'" stroke-width="2.4">'+animL('width',[w0,w0+30,w0+30,w0],6).replace('values="'+w0+';'+(w0+30)+';'+(w0+30)+';'+w0+'"','values="'+w0+';'+(w0+30)+';'+(w0+30)+';'+w0+'" keyTimes="0;.4;.7;1"')+'</rect>';
  o+='<g>'+ar(x0-4,y+h/2,x0-50,y+h/2,C.red,3.6)+'</g><g>'+ar(x0+w0+4,y+h/2,x0+w0+50,y+h/2,C.red,3.6)+aT('translate',['0 0','30 0','30 0','0 0'],6,'0;.4;.7;1')+'</g>';}
 else{o+=rc(x0,y,w0,h,'none',C.mut,{w:1.4,d:'5 4'})+'<rect x="'+x0+'" y="'+y+'" width="'+w0+'" height="'+h+'" fill="'+C.bl2+'" stroke="'+C.navy+'" stroke-width="2.4">'+animL('width',[w0,w0-26,w0-26,w0],6).replace('values=','keyTimes="0;.4;.7;1" values=')+'</rect>';
  o+=ar(x0-50,y+h/2,x0-4,y+h/2,C.red,3.6)+'<g>'+ar(x0+w0+50,y+h/2,x0+w0+4,y+h/2,C.red,3.6)+aT('translate',['0 0','-26 0','-26 0','0 0'],6,'0;.4;.7;1')+'</g>';}
 return o;}
E(['tension'],function(){return F('TENSION',barFig('t'),'Tension is a pulling force. It tries to stretch a material and make it longer.',null);});
E(['compression'],function(){return F('COMPRESSION',barFig('c'),'Compression is a pushing force. It tries to squash a material and make it shorter.',null);});

// EQUILIBRIUM (balanced beam)
E(['equilibrium'],function(){
 var px=200,py=128,o=pg(px+','+(py+4)+' '+(px-18)+','+(py+40)+' '+(px+18)+','+(py+40),C.slate,C.navy,2);
 o+='<g>'+aT('rotate',['0 '+px+' '+py,'-12 '+px+' '+py,'8 '+px+' '+py,'-4 '+px+' '+py,'0 '+px+' '+py,'0 '+px+' '+py],7,'0;.15;.35;.55;.7;1')+rc(px-120,py-5,240,10,C.bl2,C.navy,{w:2.4,r:3})+ar(px-80,py-56,px-80,py-8,C.red,3.2)+ar(px+80,py-56,px+80,py-8,C.red,3.2)+lab(px-80,py-62,'10 N',C.red,'middle',12)+lab(px+80,py-62,'10 N',C.red,'middle',12)+'</g>';
 o+=lab(px,py+62,'equal turning effects: the beam balances',C.slate,'middle',12);
 return F('EQUILIBRIUM',o,'A system is in equilibrium when all the forces and moments balance. Nothing moves.',null);});

// FLOWCHART LOOPS
E(['infinite loop'],function(){
 var o=blk(150,70,100,34,'do the task')+ci(200,138,0,'none')+blk(150,130,100,34,'repeat?','#fde68a');
 o+=ar(200,104,200,128,C.navy,2.2)+pth('M250 147 H300 V87 H252',null,C.navy,2.2)+'<polygon points="250,87 262,81 262,93" fill="'+C.navy+'"/>'+lab(318,120,'always yes',C.red,'start',12);
 var d='M200 105 V129 M250 147 H300 V87 H252';
 o+=dot(d,3.2,C.red)+lab(200,196,'never reaches the end',C.slate,'middle',12);
 return F('INFINITE LOOP',o,'An infinite loop repeats forever because the loop never meets a condition to stop.',null);});
E(['finite loop'],function(){
 var o=blk(150,66,100,32,'do the task')+blk(150,118,100,32,'count < 3 ?','#fde68a')+blk(150,166,100,28,'end',C.pgr);
 o+=ar(200,98,200,116,C.navy,2.2)+ar(200,150,200,164,C.navy,2.2)+lab(212,160,'no',C.slate,'start',11)+pth('M250 134 H300 V82 H252',null,C.navy,2.2)+'<polygon points="250,82 262,76 262,88" fill="'+C.navy+'"/>'+lab(306,112,'yes: add 1\nto count',C.red,'start',11);
 var lap='M200 98 V134 H300 V82 H200 V98',path='M200 82 V134 H300 V82 H200 V134 H300 V82 H200 V134 H300 V82 H200 V134 V180';
 o+=dot(path,7,C.red);
 return F('FINITE LOOP',o,'A finite loop repeats a set number of times, then stops when its condition is met.',null);});

// DIODE
E(['diode'],function(){
 function row(y,fwd){var o='',i;o+=ln(40,y,130,y,C.navy,2.4)+ln(180,y,260,y,C.navy,2.4)+pg('130,'+(y-18)+' 130,'+(y+18)+' 175,'+y,C.bl2,C.navy,2.4)+ln(176,y-18,176,y+18,C.navy,3);
  o+=lab(310,y+4,fwd?'current flows':'blocked',fwd?C.green:C.red,'start',13);
  if(fwd)for(i=0;i<3;i++)o+='<g>'+ci(0,0,5,C.green)+'<animateMotion path="M40 '+y+' H260" dur="3s" begin="'+(i)+'s" repeatCount="indefinite" calcMode="linear"/></g>';
  else o+='<g>'+ci(0,0,5,C.red)+'<animateMotion path="M260 '+y+' H182" dur="3s" calcMode="linear" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.6;1"/></g>'+lab(176,y-24,'✕',C.red,'middle',16);
  return o;}
 var o=row(86,true)+row(160,false)+lab(60,64,'forward',C.slate,'start',12)+lab(60,138,'reverse',C.slate,'start',12);
 return F('DIODE',o,'A diode lets current flow in one direction only. Forward: current flows. Reverse: it is blocked.',null);});

// TRANSISTOR AS A SWITCH (npn)
E(['npn transistor','bipolar junction transistor (bjt)'],function(){
 var o=ci(200,120,30,'none',C.navy,2.4)+ln(190,100,190,140,C.navy,3.4)+ln(190,112,222,92,C.navy,2.4)+ln(190,128,222,148,C.navy,2.4)+pg('222,148 210,146 218,138',C.navy,C.navy,1);
 o+=ln(222,92,222,66,C.navy,2.4)+ln(222,148,222,176,C.navy,2.4)+ln(140,120,190,120,C.navy,2.4);
 o+=lab(130,124,'base',C.slate,'end',12)+lab(232,70,'collector',C.slate,'start',12)+lab(232,184,'emitter',C.slate,'start',12);
 o+='<g>'+ci(0,0,4,C.blue)+'<animateMotion path="M60 120 H140" dur="4s" calcMode="linear" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.1;.5;.55;1" dur="4s" repeatCount="indefinite"/></g>';
 o+='<g>'+ci(0,0,5,C.green)+'<animateMotion path="M222 40 V176" dur="4s" calcMode="linear" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.2;.3;.5;.55;1" dur="4s" repeatCount="indefinite"/></g>';
 o+=lab(40,70,'small current\nin = ON',C.blue,'start',11)+lab(310,120,'big current\nflows through',C.green,'start',11);
 return F('NPN TRANSISTOR',o,'An npn transistor can work as a switch. A small base current lets a much bigger current flow from collector to emitter.',null);});

// TWO-STATE FEEDBACK (thermostat)
E(['two-state feedback'],function(){
 var o=ln(40,80,380,80,C.red,1.6,'6 4')+ln(40,140,380,140,C.blue,1.6,'6 4')+lab(380,74,'switch OFF here',C.red,'end',11)+lab(380,156,'switch ON here',C.blue,'end',11);
 var d='M50 140 L110 80 L170 140 L230 80 L290 140 L350 80',st='M50 150 L110 70 L170 150 L230 70 L290 150 L350 70';
 o+=pth(d,null,C.navy,3)+dot(d,6,C.red);
 o+=lab(200,196,'temperature keeps swinging between two limits',C.slate,'middle',12);
 return F('TWO-STATE FEEDBACK',o,'Two-state feedback has only two outputs, ON or OFF, as in a thermostat. The value swings between two limits.',null);});
E(['proportional control'],function(){
 var d='M50 160 C110 70 150 64 200 82 S300 86 360 80',o=ln(40,80,380,80,C.red,1.6,'6 4')+lab(380,72,'set value',C.red,'end',11)+pth(d,null,C.navy,3)+dot(d,6,C.red);
 o+=lab(200,196,'output settles smoothly at the set value',C.slate,'middle',12);
 return F('PROPORTIONAL CONTROL',o,'Proportional control gives more correction when the error is big and less as it gets small, so it settles smoothly.',null);});
})();
