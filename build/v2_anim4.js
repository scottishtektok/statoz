(function(){
var X=window.V2,A=window.V2A,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,F=window.FC;
var aT=A.aT,aA=A.aA,lab=A.lab,pth=A.pth,P=A.P,gear=A.gear,blk=A.blk;
var TK='0;.5;.85;1',ST='#cbd5e1',ST2='#94a3b8',ST3='#64748b';
function ha(a,x,y,d){return aA(a,[x,y,y,x],d,TK);} function ht(t,x,y,d){return aT(t,[x,y,y,x],d,TK);}
function seg(attr,vals,times,d,disc){return '<animate attributeName="'+attr+'" values="'+vals.join(';')+'" keyTimes="'+times+'" dur="'+d+'s" '+(disc?'calcMode="discrete" ':'')+'repeatCount="indefinite"/>';}
function lin(s){return s.replace('calcMode="spline"','calcMode="linear"').replace(/ keySplines="[^"]*"/,'');}
// n dots along a path at constant speed (px/s)
function flow(path,len,n,col,speed,r){var d=len/(speed||60),o='',k;for(k=0;k<n;k++)o+='<circle r="'+(r||4)+'" fill="'+(col||C.blue)+'"><animateMotion path="'+path+'" dur="'+d.toFixed(2)+'s" begin="'+(-k*d/n).toFixed(2)+'s" calcMode="linear" repeatCount="indefinite"/></circle>';return o;}
function E(n,f){X.sdef('Engineering Science',n,f);}
function OVE(n,f){window.OV('Engineering Science',n,f);}

// ---- overlays on existing diagrams ----
OVE(['Current'],function(){
 return flow('M80 104 V70 H178',132,3,C.blue)+flow('M222 70 H320 V99',127,3,C.blue)+flow('M320 131 V160 H80 V118',311,6,C.blue)
  +'<circle cx="320" cy="115" r="14" fill="#fde047" opacity=".5">'+aA('opacity',['.2','.7','.2'],1.6,'0;.5;1',true)+'</circle>';});
OVE(['Capacitor'],function(){
 var o='<rect x="184" y="80" width="6" height="60" fill="'+C.red+'" opacity="0">'+seg('opacity',['0','.85','.85','0'],'0;.6;.95;1',7)+'</rect><rect x="210" y="80" width="6" height="60" fill="'+C.blue+'" opacity="0">'+seg('opacity',['0','.85','.85','0'],'0;.6;.95;1',7)+'</rect>';
 return o+'<g>'+seg('opacity',['1','1','0','0','1'],'0;.5;.62;.99;1',7)+flow('M84 110 H186',102,3,C.blue,40)+flow('M214 110 H316',102,3,C.blue,40)+'</g>';});
OVE(['Voltage divider'],function(){return flow('M120 60 V170',110,4,C.blue,40,3.5);});
function gateOv(kind){return function(){
 var ys=[[0,0],[0,1],[1,0],[1,1]],f={and:function(a,b){return a&b;},nand:function(a,b){return +!(a&b);},xor:function(a,b){return a^b;},or:function(a,b){return a|b;}}[kind];
 var tm='0;.25;.5;.75',G='#16a34a',N='#94a3b8';
 var sa=ys.map(function(r){return r[0]?G:N;}),sb=ys.map(function(r){return r[1]?G:N;}),sq=ys.map(function(r){return f(r[0],r[1])?G:N;});
 var ex={and:[108,226,166],nand:[108,226,176],xor:[100,226,172],or:[116,226,172]}[kind];
 var o='<g stroke-width="3.6" stroke-linecap="round" fill="none">';
 o+='<line x1="74" y1="92" x2="'+ex[0]+'" y2="92" stroke="'+N+'">'+seg('stroke',sa,tm,6,true)+'</line>';
 o+='<line x1="74" y1="124" x2="'+ex[0]+'" y2="124" stroke="'+N+'">'+seg('stroke',sb,tm,6,true)+'</line>';
 o+='<line x1="'+ex[2]+'" y1="108" x2="226" y2="108" stroke="'+N+'">'+seg('stroke',sq,tm,6,true)+'</line></g>';
 o+='<rect x="264" width="126" height="17" fill="#fde047" opacity=".4" rx="3">'+seg('y',[91,109,127,145],tm,6,true)+'</rect>';
 return o;};}
OVE(['Logic gate'],gateOv('and'));OVE(['NAND gate','NAND equivalent'],gateOv('nand'));OVE(['EOR gate','Exclusive OR (XOR)'],gateOv('xor'));
OVE(['Truth table'],function(){return '<rect x="82" width="126" height="17" fill="#fde047" opacity=".4" rx="3">'+seg('y',[87,105,123,141],'0;.25;.5;.75',6,true)+'</rect>';});
function chainOv(){return flow('M20 96 H372',352,5,C.blue,50,3.5);}
OVE(['Hydraulic system'],function(){return flow('M20 96 H372',352,5,'#ea580c',50,3.5);});OVE(['Pneumatic system'],chainOv);
OVE(['Unidirectional restrictor'],function(){return flow('M150 70 H250',100,3,C.green,70,4)+flow('M250 158 H150',100,2,C.red,18,4);});

// ---- replacements ----
E(['Shuttle valve (OR gate)'],function(){
 var o=pg('150,70 250,70 250,122 150,122','#fff',C.navy,2.4)+ln(110,96,150,96,C.navy,2.4)+ln(290,96,250,96,C.navy,2.4)+ln(200,70,200,44,C.navy,2.4)
 +lab(100,92,'input A',C.blue,'end',12)+lab(296,92,'input B',C.blue,'start',12)+lab(212,60,'output',C.green,'start',13)
 +'<circle cy="96" r="12" fill="#93c5fd" stroke="'+C.navy+'" stroke-width="2" cx="200">'+seg('cx',['238','238','162','162','238'],'0;.45;.5;.95;1',8)+'</circle>';
 o+='<g>'+seg('opacity',['1','1','0','0','1'],'0;.44;.5;.99;1',8)+flow('M112 96 H200 V50',138,3,C.red,50)+lab(200,150,'air at A: the ball blocks B',C.red,'middle',12)+'</g>';
 o+='<g>'+seg('opacity',['0','0','1','1','0'],'0;.45;.5;.95;1',8)+flow('M288 96 H200 V50',138,3,C.red,50)+lab(200,150,'air at B: the ball blocks A',C.red,'middle',12)+'</g>';
 o+=lab(200,172,'air from EITHER input reaches the output',C.slate,'middle',12);
 return F('SHUTTLE VALVE',o,'Shuttle valve = a pneumatic valve that gives an output if either input has air (an OR gate)','The shuttle (ball) seals the unused input');});

function valveFig(five,sol,title){
 var bw=70,top=76,bot=140,wx=200,o='',R0=wx-bw,i;
 var pc=five?{t:[[20,'4'],[50,'2']],b:[[14,'5'],[35,'1'],[56,'3']]}:{t:[[35,'2']],b:[[17,'1'],[53,'3']]};
 function T(x,y){return ln(x-7,y,x+7,y,C.navy,3);}
 function box(x0,pushed){var s=rc(x0,top,bw,bot-top,pushed?'#f1f5f9':'#fff',C.navy,{w:2.2});
  if(!five){if(pushed)s+=ar(x0+17,bot-4,x0+35,top+4,C.green,2.4)+T(x0+53,bot-10);else s+=T(x0+17,bot-10)+ar(x0+35,top+4,x0+53,bot-4,C.red,2.4);}
  else{if(pushed)s+=ar(x0+35,bot-4,x0+20,top+4,C.green,2.2)+ar(x0+50,top+4,x0+56,bot-4,C.red,2.2);else s+=ar(x0+35,bot-4,x0+50,top+4,C.green,2.2)+ar(x0+20,top+4,x0+14,bot-4,C.red,2.2);}
  return s;}
 var wall=360;
 o+='<g>'+ht('translate','0 0',bw+' 0',7)+box(R0,true)+box(wx,false)
  +(sol?rc(R0-44,top+4,40,bot-top-8,'#fde68a',C.navy,{w:2.2})+pth('M'+(R0-40)+' '+(top+20)+' q6 -8 12 0 t12 0 t12 0',null,C.navy,2)+lab(R0-24,top+44,'coil',C.navy,'middle',13)
   :rc(R0-24,top+20,20,24,ST,C.navy,{w:1.5})+lab(R0-28,top+60,'push',C.slate,'middle',13))
  +'</g>';
 // spring (fixed wall at right, compresses as strip moves)
 var sx0=wx+bw,n=6,zig=function(a,len){var p='M'+a+' 108',k,st=len/(n*2);for(k=0;k<n*2;k++)p+=' L'+(a+st*(k+1))+' '+(k%2?118:98);return p;};
 var z0=zig(sx0,wall-sx0),z1=zig(sx0+bw,wall-sx0-bw);
 o+=ln(wall,84,wall,132,C.navy,3.5)+'<path d="'+z0+'" fill="none" stroke="'+C.amber+'" stroke-width="2.2" stroke-linejoin="round">'+aA('d',[z0,z1,z1,z0],7,TK)+'</path>'+lab(wall-30,150,'spring',C.amber,'middle',13)+lab(wall,72,'fixed',C.slate,'middle',13);
 // ports over window
 o+='<rect x="'+wx+'" y="'+(top-2)+'" width="'+bw+'" height="'+(bot-top+4)+'" fill="none" stroke="'+C.red+'" stroke-width="2.2" stroke-dasharray="5 3"/>';
 pc.t.forEach(function(p){o+=ln(wx+p[0],top-20,wx+p[0],top-2,C.navy,2.2)+lab(wx+p[0],top-26,p[1],C.blue,'middle',14);});
 pc.b.forEach(function(p){o+=ln(wx+p[0],bot+2,wx+p[0],bot+20,C.navy,2.2)+lab(wx+p[0],bot+36,p[1],C.blue,'middle',14);});
 o+=lab(wx+bw/2,bot+54,five?'5 ports, 2 positions':'3 ports, 2 positions',C.navy,'middle',13);
 o+=lab(R0-34,top-12,sol?'coil ON: strip shifts':'pushed: strip shifts',C.slate,'middle',13).replace(/<text/,'<text opacity="0"').replace('</text>','<animate attributeName="opacity" values="0;1;1;0" keyTimes="'+TK+'" dur="7s" repeatCount="indefinite"/></text>');
 return o;}
E(['3/2 valve'],function(){return F('3/2 VALVE',valveFig(false,false),'3/2 valve = 3 ports, 2 positions. It switches air to a cylinder on and off','Ports: 1 supply, 2 to cylinder, 3 exhaust');});
E(['5/2 valve'],function(){return F('5/2 VALVE',valveFig(true,false),'5/2 valve = 5 ports, 2 positions. It controls a double-acting cylinder','1 supply, 2 and 4 to cylinder, 3 and 5 exhaust');});
E(['Solenoid valve'],function(){return F('SOLENOID VALVE',valveFig(false,true),'Solenoid valve = a valve that is opened or closed by an electromagnet (coil) when current flows','Lets a circuit control air or liquid');});

E(['Pawl and ratchet'],function(){
 var cx=170,cy=122,Ri=36,Ro=48,o='',pts=[],k,deg=Math.PI/180;
 function pt(r,a){return [cx+r*Math.sin(a*deg),cy-r*Math.cos(a*deg)];}
 for(k=0;k<12;k++){pts.push(pt(Ri,k*30),pt(Ro,k*30));}
 var steps=[],tms=[],t=[];
 var wv=['0 '+cx+' '+cy],wt=[0];for(k=1;k<=4;k++){wv.push((30*k)+' '+cx+' '+cy,(30*k)+' '+cx+' '+cy);wt.push(((k-1)/4+.08).toFixed(3),(k/4).toFixed(3));}
 wt[wt.length-1]='1';wv.pop();wt.pop();wv.push('120 '+cx+' '+cy);wt.push('1');
 o+='<g>'+'<animateTransform attributeName="transform" type="rotate" values="'+wv.join(';')+'" keyTimes="'+wt.join(';')+'" dur="5s" calcMode="linear" repeatCount="indefinite"/>'
  +'<polygon points="'+P(pts)+'" fill="'+ST+'" stroke="'+C.navy+'" stroke-width="2" stroke-linejoin="round"/>'+ci(cx,cy,8,ST3,C.navy,1.5)+'</g>';
 var tip=pt(Ri+3,-4),pv=[cx+60,cy-Ro-8],pk=[0,0],pvv=[],ptt=[];
 pvv.push('0 '+pv[0]+' '+pv[1]);ptt.push(0);for(k=0;k<4;k++){var b=k/4;pvv.push('0 '+pv[0]+' '+pv[1],'12 '+pv[0]+' '+pv[1],'0 '+pv[0]+' '+pv[1]);ptt.push((b+.08).toFixed(3),(b+.235).toFixed(3),((k+1)/4).toFixed(3));}
 ptt[ptt.length-1]='1';
 o+='<g><animateTransform attributeName="transform" type="rotate" values="'+pvv.join(';')+'" keyTimes="'+ptt.join(';')+'" dur="5s" calcMode="linear" repeatCount="indefinite"/>'+ln(pv[0],pv[1],tip[0],tip[1],C.navy,6)+ci(pv[0],pv[1],6,'#fff',C.navy,2)+'</g>';
 o+=lab(pv[0]+10,pv[1]+4,'pawl',C.navy,'start',13)+lab(84,150,'ratchet\nwheel',C.slate,'middle',13)+lab(250,150,'turns freely this way ↻',C.green,'start',12)+lab(250,168,'blocked the other way ↺',C.red,'start',12);
 return F('PAWL AND RATCHET',o,'Pawl and ratchet = a toothed wheel that can only turn one way','The pawl catches the teeth');});

E(['Worm and nut'],function(){
 var o=rc(74,100,250,20,ST2,C.navy,{r:4,w:2}),th='',x;
 o+='<clipPath id="wn"><rect x="76" y="101" width="246" height="18"/></clipPath><g clip-path="url(#wn)"><g>'+lin(aT('translate',['0 0','12 0'],0.9,'0;1'));
 for(x=72;x<330;x+=12)th+=ln(x,100,x+6,120,C.navy,1.6);o+=th+'</g></g>';
 o+='<g>'+ht('translate','0 0','110 0',7)+rc(150,90,54,40,ST3,C.navy,{r:4,w:2})+lab(177,115,'nut',null,'middle',13).replace(/fill="[^"]*"/,'fill="#fff"')+'</g>';
 o+=ci(56,110,16,ST,C.navy,2)+'<g>'+lin(aT('rotate',['0 56 110','360 56 110'],0.9*2,'0;1'))+ln(56,110,56,98,C.red,3)+'</g>'+lab(56,146,'screw\nturns',C.red,'middle',12);
 o+='<g>'+ha('opacity','0','1',7)+dar(150,160,320,160,C.blue,2.4)+'</g>'+lab(210,180,'nut moves along the screw',C.blue,'middle',13);
 return F('WORM AND NUT',o,'Worm and nut = a turning screw (worm) moves a nut along its length','Turning motion becomes straight-line motion');});

E(['Brake'],function(){
 var o=ci(170,112,50,ST,C.navy,2.5)+'<g>'+'<animateTransform attributeName="transform" type="rotate" values="0 170 112;300 170 112;450 170 112;510 170 112;510 170 112" keyTimes="0;.35;.6;.8;1" dur="6s" calcMode="linear" repeatCount="indefinite"/>'+ln(170,66,170,158,C.slate,4)+ln(124,112,216,112,C.slate,4)+ci(170,66,5,C.red)+'</g>'+ci(170,112,6,C.navy);
 o+='<rect x="222" y="92" width="22" height="40" fill="#fca5a5" stroke="'+C.red+'" stroke-width="2">'+aA('fill',['#fca5a5','#fca5a5','#ef4444','#ef4444','#fca5a5'],6,'0;.35;.6;.95;1',true)+aA('x',['222','222','222','222','222'],6,'0;.25;.5;.75;1',true)+'</rect>';
 o='<g>'+o+'</g>';
 o=o.replace('<rect x="222" y="92"','<rect x="222" y="92"');
 o+='<g>'+seg('opacity',['0','0','1','1','0'],'0;.4;.65;.95;1',6)+ci(233,112,16,'#fdba74',null,0).replace('<circle','<circle opacity=".6"')+lab(262,100,'heat',C.red,'start',12)+'</g>';
 o+='<g>'+seg('opacity',['0','1','1','0'],'0;.2;.9;1',6)+ar(300,112,248,112,C.red,3.5)+'</g>'+lab(258,150,'pad presses',C.red,'start',13)+lab(100,184,'friction slows the wheel',C.navy,'start',13);
 return F('BRAKE',o,'Brake = a device that slows or stops something by using friction','Brakes turn movement energy into heat');});

E(['Clutch'],function(){
 var o=ln(20,106,126,106,ST3,6)+'<g>'+ln(0,0,0,0,'none')+'</g>';
 function disc(x,c,mov,show){var s=rc(x,76,14,60,c,C.navy,{w:2});return s;}
 function stripes(x,on){var s='<clipPath id="cl'+x+'"><rect x="'+(x+1)+'" y="77" width="12" height="58"/></clipPath><g clip-path="url(#cl'+x+')"><g>'+(on?lin(aT('translate',['0 0','0 12'],0.7,'0;1')):'');for(var y=70;y<140;y+=12)s+=ln(x,y,x+14,y+4,C.navy,1.6);return s+'</g></g>';}
 o+=disc(126,'#bfdbfe')+stripes(126,true)+ln(20,106,126,106,ST3,6);
 // output side: disc + shaft slide together
 o+='<g>'+aT('translate',['0 0','0 0','46 0','46 0','0 0','0 0'],7,'0;.25;.35;.85;.95;1')+disc(142,'#fde68a')+ln(156,106,260,106,ST3,6)
   +'<g>'+seg('opacity',['1','1','0','0','1'],'0;.3;.31;.95;1',7)+stripes(142,true)+'</g>'+'<g>'+seg('opacity',['0','0','1','1','0'],'0;.3;.31;.95;1',7)+stripes(142,false)+'</g></g>';
 o+='<g>'+seg('opacity',['1','1','0','0','1'],'0;.3;.31;.95;1',7)+lab(150,60,'ENGAGED',C.green,'middle',13)+lab(150,166,'both discs\nturn together',C.green,'middle',12)+'</g>';
 o+='<g>'+seg('opacity',['0','0','1','1','0'],'0;.3;.31;.95;1',7)+lab(160,60,'RELEASED',C.red,'middle',13)+lab(180,166,'gap: only the\ninput disc turns',C.red,'middle',12)+'</g>';
 return F('CLUTCH',o,'Clutch = a device that connects or disconnects two turning shafts','Used in a car to change gear');});

E(['Strain'],function(){
 var o=rc(100,64,160,20,ST,C.navy,{w:2})+dar(100,96,260,96,C.blue,2)+lab(180,114,'original length L',C.blue,'middle',13)+rc(100,134,160,20,ST,C.navy,{w:2});
 o+='<rect x="260" y="134" width="32" height="20" fill="#fecaca" stroke="'+C.red+'" stroke-width="2">'+aA('width',['0.01','32','32','0.01'],6,TK)+'</rect>';
 o+='<g transform="translate(260 0)"><g>'+ht('scale','0.01 1','1 1',6)+'<g transform="translate(-260 0)">'+dar(260,168,292,168,C.red,2)+'</g></g></g>';
 o+=lab(276,186,'extension e',C.red,'middle',13)+lab(316,78,'before',C.slate,'middle',13)+lab(332,148,'after\n(pulled)',C.slate,'middle',13);
 o+='<g>'+seg('opacity',['0','1','1','0'],'0;.4;.85;1',6)+ar(300,144,340,144,C.red,3).replace(/.*/,'')+'</g>';
 return F('STRAIN',o,'Strain = how much a material stretches: extension ÷ original length','Strain is a ratio, so it has no units');});

E(['Stress'],function(){
 var o=rc(150,152,100,10,ST3,C.navy,{w:1.5});
 o+='<rect x="180" y="80" width="40" height="72" fill="'+ST+'" stroke="'+C.navy+'" stroke-width="2">'+ha('y','80','84',5)+ha('height','72','68',5)+'</rect>';
 o+='<g>'+ht('translate','0 -6','0 4',5)+ar(200,52,200,78,C.red,3.5)+'</g>'+lab(212,62,'force F (N)',C.red,'start',13);
 o+=ln(166,116,234,116,C.blue,2.5,'5 3')+tx(160,112,'area A\n(mm²)',{a:'end',s:13,w:800,c:C.blue})+lab(200,184,'stress = force ÷ area',C.navy,'middle',15);
 return F('STRESS',o,'Stress = how much force acts on each square millimetre of a material','Unit: newtons per square mm (N/mm²)');});
})();
