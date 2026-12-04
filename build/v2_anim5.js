(function(){
var X=window.V2,A=window.V2A,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,F=window.FC;
var aT=A.aT,aA=A.aA,lab=A.lab,pth=A.pth,P=A.P;
var TK='0;.5;.85;1',ST='#cbd5e1',ST2='#94a3b8',ST3='#64748b';
function ha(a,x,y,d){return aA(a,[x,y,y,x],d,TK);} function ht(t,x,y,d){return aT(t,[x,y,y,x],d,TK);}
function seg(attr,vals,times,d,disc){return '<animate attributeName="'+attr+'" values="'+vals.join(';')+'" keyTimes="'+times+'" dur="'+d+'s" '+(disc?'calcMode="discrete" ':'')+'repeatCount="indefinite"/>';}
function lin(s){return s.replace('calcMode="spline"','calcMode="linear"').replace(/ keySplines="[^"]*"/,'');}
function flow(path,len,n,col,speed,r){var d=len/(speed||60),o='',k;for(k=0;k<n;k++)o+='<circle r="'+(r||4)+'" fill="'+(col||C.blue)+'"><animateMotion path="'+path+'" dur="'+d.toFixed(2)+'s" begin="'+(-k*d/n).toFixed(2)+'s" calcMode="linear" repeatCount="indefinite"/></circle>';return o;}
function E(n,f){X.sdef('Engineering Science',n,f);} function OVE(n,f){window.OV('Engineering Science',n,f);}

// ---- overlays ----
function sankeyOv(){return flow('M44 80 H138',94,3,C.blue,40,4)+flow('M140 121 H326',186,5,C.green,40,4)+flow('M140 138 H170 Q188 138 188 156 V174',90,2,C.amber,40,3);}
OVE(['Sankey diagram','Energy input','Useful energy output','Energy loss','Efficiency'],sankeyOv);
OVE(['Power'],function(){return '<circle cx="200" cy="96" r="34" fill="#fde047" opacity=".2">'+aA('r',['32','44','32'],1.5,'0;.5;1',true)+aA('opacity',['.35','0','.35'],1.5,'0;.5;1',true)+'</circle>';});
OVE(['Time delay'],function(){
 var o='<line y1="50" y2="156" stroke="'+C.slate+'" stroke-width="1.6" stroke-dasharray="4 3"><animate attributeName="x1" values="60;340" dur="6s" repeatCount="indefinite"/><animate attributeName="x2" values="60;340" dur="6s" repeatCount="indefinite"/></line>';
 o+='<circle r="6" fill="'+C.blue+'"><animate attributeName="cx" values="60;340" dur="6s" repeatCount="indefinite"/><animate attributeName="cy" values="90;90;60;60" keyTimes="0;.214;.2141;1" dur="6s" repeatCount="indefinite"/></circle>';
 o+='<circle r="6" fill="'+C.red+'"><animate attributeName="cx" values="60;340" dur="6s" repeatCount="indefinite"/><animate attributeName="cy" values="150;150;120;120" keyTimes="0;.4286;.4287;1" dur="6s" repeatCount="indefinite"/></circle>';return o;});
function rhythm(bright,dark,glow1,glow2){return '<g>'+seg('opacity',['1','1','0','0','1'],'0;.44;.45;.99;1',8,true)+flow('M84 118 H168',84,4,C.blue,95)+flow('M232 118 H318',86,4,C.blue,95)+glow1+'</g><g>'+seg('opacity',['0','0','1','1','0'],'0;.44;.45;.99;1',8,true)+flow('M84 118 H168',84,1,C.blue,22)+flow('M232 118 H318',86,1,C.blue,22)+glow2+'</g>';}
OVE(['Light-dependent resistor (LDR)'],function(){return rhythm(0,0,'<rect x="170" y="106" width="60" height="24" fill="#fde047" opacity=".5"/>'+lab(200,150,'BRIGHT: big current',C.green,'middle',12),lab(200,150,'DARK: small current',C.blue,'middle',12)+'<rect x="118" y="48" width="92" height="58" fill="#fff" opacity=".88"/>'+lab(160,86,'no light',C.slate,'middle',13));});
OVE(['Thermistor'],function(){return rhythm(0,0,'<rect x="170" y="106" width="60" height="24" fill="#ef4444" opacity=".3"/>'+lab(252,150,'HOT: big current',C.green,'start',12),'<rect x="170" y="106" width="60" height="24" fill="#3b82f6" opacity=".3"/>'+lab(252,150,'COLD: small current',C.blue,'start',12));});
OVE(['Light-emitting diode (LED)'],function(){return flow('M62 120 H92',30,1,C.blue,45)+flow('M132 120 H168',36,1,C.blue,45)+flow('M212 120 H298',86,2,C.blue,45)+'<circle cx="212" cy="80" r="24" fill="#fde047" opacity=".3">'+aA('opacity',['.1','.5','.1'],1.6,'0;.5;1',true)+'</circle>';});
OVE(['Subroutine'],function(){return '<circle r="6" fill="'+C.red+'"><animateMotion path="M142 112 H246 V134 H190 V156 H148" dur="6s" calcMode="linear" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.04;.94;1" dur="6s" repeatCount="indefinite"/></circle>';});
OVE(['Flowchart'],function(){
 return '<g>'+seg('opacity',['1','1','0','0','1'],'0;.48;.5;.99;1',8,true)+'<circle r="6" fill="'+C.green+'"><animateMotion path="M20 120 H250 V76 H310" dur="4s" calcMode="linear" repeatCount="indefinite"/></circle></g>'
  +'<g>'+seg('opacity',['0','0','1','1','0'],'0;.48;.5;.99;1',8,true)+'<circle r="6" fill="'+C.red+'"><animateMotion path="M20 120 H250 V170 H310" dur="4s" calcMode="linear" repeatCount="indefinite"/></circle></g>';});

// ---- replacements ----
E(['Kinetic energy'],function(){
 function wheel(x){return '<g>'+lin(aT('rotate',['0 '+x+' 146','360 '+x+' 146'],1.2,'0;1'))+ci(x,146,14,ST3,C.navy,2)+ln(x,134,x,158,C.navy,2)+ln(x-12,146,x+12,146,C.navy,2)+'</g>';}
 var o='<g>'+[116,130,144].map(function(y,i){return ln(30+i*10,y,100,y,C.mut,2.5);}).join('')+'<animateTransform attributeName="transform" type="translate" values="30 0;-20 0" dur="1.2s" repeatCount="indefinite"/></g>';
 o+='<g>'+ht('translate','-16 0','28 0',6)+rc(112,106,120,36,'#93c5fd',C.navy,{r:8,w:2})+rc(136,84,64,26,'#bfdbfe',C.navy,{r:6,w:2})+wheel(140)+wheel(208)+lab(172,126,'mass m',C.navy,'middle',13)+'</g>';
 o+=ar(250,122,340,122,C.red,3.5)+lab(296,106,'speed v',C.red,'middle',14);
 return F('KINETIC ENERGY',o,'Kinetic energy = the energy something has because it is moving','Ek = ½ × mass × speed² (½ m v²)');});
E(['Gravitational potential energy'],function(){
 var o=rc(40,160,320,10,ST3,C.navy,{w:1})+rc(230,100,110,10,ST,C.navy,{w:2})+dar(190,102,190,160,C.blue,2.4)+lab(178,136,'height h',C.blue,'end',13)+lab(306,140,'gravity',C.slate,'start',13)+ar(285,114,285,150,C.slate,2);
 o+='<g>'+aT('translate',['0 0','0 0','0 60','0 60','0 0'],6,'0;.25;.55;.9;1').replace('calcMode="spline" keySplines="'+(aT('translate',['0 0','0 0'],1).match(/keySplines="([^"]*)"/)||[0,''])[1]+'"','calcMode="spline" keySplines=".4 0 .2 1;.55 0 1 1;.4 0 .2 1;.4 0 .2 1"')+ci(285,86,14,'#fca5a5',C.red,2.5)+'</g>';
 o+=lab(285,64,'mass m',C.red,'middle',13);
 o+='<g>'+seg('opacity',['1','1','0','0','1'],'0;.22;.3;.99;1',6)+lab(200,196,'high up: energy is stored',C.navy,'middle',13)+'</g><g>'+seg('opacity',['0','0','1','1','0'],'0;.5;.58;.88;1',6)+lab(200,196,'falling: stored energy becomes movement',C.red,'middle',13)+'</g>';
 return F('GRAVITATIONAL POTENTIAL ENERGY',o,'Gravitational potential energy = the energy stored because something is high up','GPE = mass × gravity × height (m g h)');});
E(['Work done'],function(){
 var o=rc(40,160,320,8,ST3,C.navy,{w:1})+rc(320,110,50,50,'none',C.mut,{w:1.6,d:'5 4'})+dar(170,188,320,188,C.blue,2.4)+lab(245,180,'distance d',C.blue,'middle',13);
 o+='<g>'+ht('translate','0 0','150 0',6)+rc(170,110,50,50,ST2,C.navy,{r:4,w:2})+ar(80,135,166,135,C.red,3.5)+lab(110,124,'force F',C.red,'middle',14)+'</g>';
 return F('WORK DONE',o,'Work done = the energy transferred when a force moves something','Work done = force × distance (joules)');});
E(['Bending moment'],function(){
 var d=14,N=8,top=[],bot=[],i,x0=70,L=240;
 function poly(dd){top=[];bot=[];for(i=0;i<=N;i++){var x=x0+L*i/N,y=dd*Math.pow(i/N,2);top.push([x,100+y]);bot.unshift([x,114+y]);}return P(top.concat(bot));}
 var o=rc(54,60,16,100,ST3,C.navy,{w:2});
 o+='<polygon points="'+poly(d)+'" fill="'+ST+'" stroke="'+C.navy+'" stroke-width="2" stroke-linejoin="round">'+aA('points',[poly(0),poly(d),poly(d),poly(0)],6,TK)+'</polygon>';
 o+='<g>'+ht('translate','0 0','0 '+d,6)+ar(296,56,296,96,C.red,3.5)+'</g>'+lab(284,70,'force F',C.red,'end',13);
 o+=dar(70,138,296,138,C.blue,2.4)+lab(183,160,'distance d',C.blue,'middle',13)+lab(200,186,'bending moment = F × d',C.navy,'middle',14);
 o+='<circle cx="70" cy="107" r="12" fill="'+C.red+'" opacity="0">'+seg('opacity',['0','.45','.45','0'],'0;.5;.85;1',6)+'</circle>';
 return F('BENDING MOMENT',o,'Bending moment = the turning effect that tries to bend a beam: force × distance','It is biggest at the fixed end (the wall)');});
E(['Resultant force'],function(){
 var o=rc(40,160,320,6,ST3,C.navy,{w:1}).replace(/.*/,'');
 o+='<g>'+aT('translate',['0 0','60 0','0 0'],6,'0;.7;1').replace(/calcMode="spline" keySplines="[^"]*"/,'calcMode="spline" keySplines=".5 0 .9 .6;.4 0 .2 1"')+rc(140,95,48,40,ST2,C.navy,{r:4,w:2})+ar(164,115,128,115,C.blue,3.5)+lab(116,98,'3 N',C.blue,'end',13)+ar(236,115,330,115,C.red,3.5).replace('x1','x1')+lab(284,98,'8 N',C.red,'middle',13)+'</g>';
 o+=ar(120,170,250,170,C.green,4.5)+lab(190,190,'resultant: 5 N →',C.green,'middle',14);
 return F('RESULTANT FORCE',o,'Resultant force = the single force that has the same effect as all the forces together','8 N right and 3 N left gives 5 N right');});
function leverFig(vr){
 var o=pg('270,112 252,142 288,142',ST3,C.navy,1.5)+rc(232,142,76,8,ST3,C.navy,{w:1})+lab(270,166,'pivot',C.slate,'middle',12);
 o+='<g>'+ht('rotate','0 270 105','-7 270 105',6)+rc(60,100,290,10,ST,C.navy,{r:3,w:2})+ar(90,56,90,98,C.blue,3.5)+rc(297,112,36,30,ST3,C.navy,{w:2})+lab(315,132,vr?'':'40 N','#fff','middle',12)+'</g>';
 if(!vr)o+=lab(100,66,'effort 10 N',C.blue,'start',13)+lab(315,160,'load',C.navy,'middle',13);
 else o+=lab(80,70,'moves\n40 cm',C.blue,'end',13)+ar(348,150,348,124,C.green,3.5)+lab(348,166,'moves\n10 cm',C.green,'middle',13);
 return o;}
E(['Mechanical advantage'],function(){return F('MECHANICAL ADVANTAGE',leverFig(false)+lab(200,192,'MA = load ÷ effort = 40 ÷ 10 = 4',C.navy,'middle',14),'Mechanical advantage = load ÷ effort: how many times a machine multiplies your force','MA 4 means a 10 N push lifts 40 N');});
E(['Velocity ratio'],function(){return F('VELOCITY RATIO',leverFig(true)+lab(200,194,'VR = 40 ÷ 10 = 4',C.navy,'middle',15),'Velocity ratio = distance moved by the effort ÷ distance moved by the load','VR 4: effort moves 4 cm, load moves 1 cm');});
E(['Bearing'],function(){
 var cx=200,cy=106,o=ci(cx,cy,52,ST,C.navy,2.5)+ci(cx,cy,30,'#fff',C.navy,2),i;
 o+='<g>'+lin(aT('rotate',['0 '+cx+' '+cy,'360 '+cx+' '+cy],10,'0;1'));
 for(i=0;i<8;i++){var a=i*Math.PI/4,bx=cx+41*Math.cos(a),by=cy+41*Math.sin(a);o+='<g>'+lin(aT('rotate',['0 '+bx+' '+by,'-720 '+bx+' '+by],10,'0;1'))+ci(bx,by,7,ST3,C.navy,1.5)+ln(bx-5,by,bx+5,by,'#fff',1.8)+'</g>';}
 o+='</g><g>'+lin(aT('rotate',['0 '+cx+' '+cy,'720 '+cx+' '+cy],10,'0;1'))+ci(cx,cy,18,'#e2e8f0',C.navy,2)+ln(cx,cy,cx,cy-14,C.red,3)+'</g>'+ci(cx,cy,4,C.navy);
 o+=ln(274,66,238,70,C.navy,1.5)+ln(274,116,249,107,C.blue,1.5)+ln(274,146,216,121,C.red,1.5)+lab(278,70,'outer ring\n(fixed)',C.navy,'start',13)+lab(278,120,'balls roll',C.blue,'start',13)+lab(278,150,'shaft turns\nin here',C.red,'start',13);
 return F('BEARING',o,'Bearing = a part that supports a turning shaft and reduces friction','Balls roll instead of sliding');});
})();
