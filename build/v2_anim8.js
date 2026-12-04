(function(){
var X=window.V2,A=window.V2A,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,F=window.FC;
var aT=A.aT,aA=A.aA,lab=A.lab,pth=A.pth,P=A.P;
var TK='0;.5;.85;1',ST='#cbd5e1',ST2='#94a3b8',ST3='#64748b';
function ha(a,x,y,d){return aA(a,[x,y,y,x],d,TK);} function ht(t,x,y,d){return aT(t,[x,y,y,x],d,TK);}
function seg(attr,vals,times,d,disc){return '<animate attributeName="'+attr+'" values="'+vals.join(';')+'" keyTimes="'+times+'" dur="'+d+'s" '+(disc?'calcMode="discrete" ':'')+'repeatCount="indefinite"/>';}
function lin(s){return s.replace('calcMode="spline"','calcMode="linear"').replace(/ keySplines="[^"]*"/,'');}
function D(n,f){X.sdef('Design & Manufacture',n,f);} function M(n,f){X.sdef('Practical Metalworking',n,f);}
function OVD(n,f){window.OV('Design & Manufacture',n,f);} function OVM(n,f){window.OV('Practical Metalworking',n,f);}
function tri(){return '';}
function lbls(items,d){return items.map(function(it){var a=it[1],b=it[2];return '<g opacity="0"><animate attributeName="opacity" calcMode="discrete" values="'+it[3].join(';')+'" keyTimes="'+it[4]+'" dur="'+d+'s" repeatCount="indefinite"/>'+lab(it[0][0],it[0][1],it[1],it[2],'middle',it[5]||12)+'</g>';}).join('');}

// ===== D&M material properties =====
D(['Toughness'],function(){
 function bent(k){return 'M40 '+(118)+' Q100 '+(118+k)+' 160 118';}
 var o=pg('40,126 30,140 50,140',ST3,C.navy,1.5)+pg('160,126 150,140 170,140',ST3,C.navy,1.5)+pg('210,126 200,140 220,140',ST3,C.navy,1.5)+pg('310,126 300,140 320,140',ST3,C.navy,1.5);
 o+='<path d="'+bent(30)+'" fill="none" stroke="'+C.blue+'" stroke-width="9" stroke-linecap="round">'+aA('d',[bent(0),bent(30),bent(0),bent(0)],6,'0;.3;.55;1')+'</path>';
 o+='<rect x="210" y="112" width="45" height="12" fill="#bfdbfe" stroke="'+C.blue+'" stroke-width="2" transform="rotate(0 210 118)">'+'</rect>';
 o=o.replace(/<rect x="210" y="112"[^]*?<\/rect>/,'');
 o+='<g>'+aT('rotate',['0 210 118','0 210 118','9 210 118','9 210 118','0 210 118'],6,'0;.2;.3;.85;1').replace('calcMode="spline"','calcMode="spline"')+rc(210,112,45,12,'#bfdbfe',C.blue,{w:2})+'</g><g>'+aT('rotate',['0 310 118','0 310 118','-9 310 118','-9 310 118','0 310 118'],6,'0;.2;.3;.85;1')+rc(255,112,55,12,'#bfdbfe',C.blue,{w:2})+'</g>';
 o+='<g>'+ht('translate','0 -10','0 0',6)+ar(100,60,100,92,C.red,3.2)+ar(260,60,260,100,C.red,3.2)+'</g>'+lab(100,58,'impact',C.red,'middle',12)+lab(260,58,'impact',C.red,'middle',12);
 o+=lab(100,168,'TOUGH: bends,\nabsorbs the hit',C.green,'middle',12)+lab(260,168,'BRITTLE (not tough):\nsnaps in two',C.red,'middle',12);
 return F('TOUGHNESS',o,'Toughness = how well a material absorbs a sudden hit without breaking','Example: steel is tough; glass is brittle');});
D(['Hardness'],function(){
 function blk(x,d,col){var hw=0.65*d,cx=x+60,pts=d>0.5?[[x,110],[cx-hw,110],[cx,110+d],[cx+hw,110],[x+120,110],[x+120,160],[x,160]]:[[x,110],[x+120,110],[x+120,160],[x,160]];return P(pts);}
 function dentVals(x,dmax){var v=[0,dmax,dmax,dmax,0].map(function(d){return P([[x,110],[x+60-0.65*Math.max(d,.01),110],[x+60,110+Math.max(d,.01)],[x+60+0.65*Math.max(d,.01),110],[x+120,110],[x+120,160],[x,160]]);});return v;}
 var o='',cfg=[[50,9,'HARD: small dent',C.green],[230,28,'SOFT: deep dent',C.red]];
 cfg.forEach(function(c){var x=c[0],d=c[1],dv=dentVals(x,d);
  o+='<polygon fill="'+ST+'" stroke="'+C.navy+'" stroke-width="2" points="'+dv[1]+'">'+seg('points',[dv[0],dv[1],dv[2],dv[3],dv[4]],'0;.3;.5;.7;1',6).replace('keyTimes="0;.3;.5;.7;1"','keyTimes="0;.3;.5;.7;1"')+'</polygon>';
  var tip=[0,d,d,0,0].map(function(v,i){return v;});
  o+='<g>'+aT('translate',['0 -6','0 '+(d),'0 '+(d),'0 -6','0 -6'],6,'0;.3;.5;.7;1').replace(/keySplines="[^"]*"/,'keySplines=".4 0 .2 1;.4 0 .2 1;.4 0 .2 1;.4 0 .2 1"')+ar(x+60,56,x+60,70,C.red,2.6)+pg((x+52)+',76 '+(x+68)+',76 '+(x+60)+',110',ST3,C.navy,1.8)+rc(x+50,70,20,8,ST3,C.navy,{w:1.5})+'</g>';
  o+=lab(x+60,184,c[2],c[3],'middle',12);});
 return F('HARDNESS',o,'Hardness = how well a material resists scratching, denting and wearing away','Example: steel is harder than aluminium');});
D(['Malleability'],function(){
 o='';var o=rc(40,160,320,6,ST3,C.navy,{w:1});
 o+='<rect fill="'+ST2+'" stroke="'+C.navy+'" stroke-width="2" x="170" y="100" width="60" height="60">'+aA('x',['170','120','120','170'],6,TK)+aA('y',['100','138','138','100'],6,TK)+aA('width',['60','160','160','60'],6,TK)+aA('height',['60','22','22','60'],6,TK)+'</rect>';
 o+='<g>'+aT('translate',['0 0','0 38','0 38','0 0'],6,'0;.3;.55;1')+rc(184,66,32,22,ST3,C.navy,{w:1.8})+rc(197,40,6,28,'#a16207',null)+'</g>';
 o+=lab(200,184,'hammered into shape without cracking',C.slate,'middle',12);
 o+=lbls([[[120,86],'before',C.slate,['1','0','0','1'],'0;.3;.9;1',12],[[310,122],'flattened, no cracks',C.green,['0','1','0','0'],'0;.3;.6;1',12]],6);
 return F('MALLEABILITY',o,'Malleability = how easily a material can be hammered into shape without cracking','Example: gold and copper are malleable');});
D(['Elasticity'],function(){
 function S(len){var p='M200 56 L200 64',n=8,y=64,st=(len-16)/n,k;for(k=0;k<n;k++){y+=st;p+=' L'+(k%2?188:212)+' '+(y-st/2).toFixed(1);}return p+' L200 '+(64+len-16+8)+' L200 '+(56+len);}
 var o=rc(150,48,100,8,ST3,C.navy,{w:1.5});
 o+='<path fill="none" stroke="'+C.navy+'" stroke-width="2.4" stroke-linejoin="round" d="'+S(40)+'">'+aA('d',[S(40),S(40),S(110),S(110),S(40),S(40)],8,'0;.1;.3;.55;.7;1')+'</path>';
 o+='<rect x="184" width="32" height="26" fill="'+ST3+'" stroke="'+C.navy+'" stroke-width="2" opacity="0">'+seg('y',['96','96','166','166','96'],'0;.1;.3;.55;1',8)+'<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.1;.11;.55;.56;1" dur="8s" calcMode="discrete" repeatCount="indefinite"/></rect>';
 o+=lbls([[[300,110],'1 start',C.slate,['1','0','0','0'],'0;.1;.3;.7',13],[[300,110],'2 load added:\nstretches',C.blue,['0','1','0','0'],'0;.1;.55;.7',13],[[300,110],'3 load removed:\nsprings back',C.green,['0','0','1','1'],'0;.1;.55;.56',13]],8).replace(/keyTimes="0;.1;.3;.7"/,'keyTimes="0;.1;.3;.7"');
 return F('ELASTICITY',o,'Elasticity = a material returns to its original shape after being stretched','Example: a rubber band or a spring');});
D(['Plasticity'],function(){
 var o=rc(60,160,280,6,ST3,C.navy,{w:1});
 o+='<ellipse cx="200" cy="132" rx="28" ry="28" fill="#fdba74" stroke="#c2410c" stroke-width="2.4">'+seg('cy',['132','132','145','145','145'],'0;.15;.4;.7;1',8)+seg('rx',['28','28','52','52','52'],'0;.15;.4;.7;1',8)+seg('ry',['28','28','15','15','15'],'0;.15;.4;.7;1',8)+'<animate attributeName="opacity" values="1;1;1;1;0;1" keyTimes="0;.15;.4;.9;.95;1" dur="8s" repeatCount="indefinite"/></ellipse>';
 o+='<g>'+seg('opacity',['1','1','1','1'],'0;.3;.7;1',8)+aT('translate',['0 -8','0 -8','0 20','0 -8','0 -8'],8,'0;.15;.4;.7;1')+rc(150,72,100,32,ST2,C.navy,{w:2})+ar(200,58,200,70,C.red,2.6)+'</g>';
 o+=lbls([[[200,196],'1 start',C.slate,['1','0','0'],'0;.15;.4',13],[[200,196],'2 pressed',C.blue,['0','1','0'],'0;.15;.4',13],[[200,196],'3 press removed: stays flat',C.green,['0','0','1'],'0;.15;.4',13]],8).replace(/values="1;0;0" keyTimes="0;.15;.4"/g,'values="1;0;0" keyTimes="0;.15;.4"');
 return F('PLASTICITY',o,'Plasticity = a material changes shape and stays in the new shape','Example: modelling clay');});
D(['Mass production'],function(){
 var o='<clipPath id="mpc"><rect x="50" y="80" width="300" height="60"/></clipPath>'+rc(50,128,300,10,ST3,C.navy,{w:1.5})+'<g clip-path="url(#mpc)"><g>'+lin(aT('translate',['0 0','40 0'],2,'0;1')),i;
 for(i=-1;i<9;i++)o+=rc(60+i*40,106,22,22,'#93c5fd',C.navy,{w:1.5});
 o+='</g></g>'+ar(60,154,340,154,C.blue,2.6)+lab(200,176,'assembly line: many identical products',C.navy,'middle',13)+lab(200,192,'each worker or robot does one step',C.slate,'middle',12);
 return F('MASS PRODUCTION',o,'Mass production = making very large numbers of identical products on an assembly line','Examples: cars, phones');});
D(['Ductility'],function(){
 var o='<clipPath id="dcr"><rect x="50" y="90" width="130" height="40"/></clipPath><polygon points="50,90 180,90 206,112 206,118 180,130 50,130" fill="'+ST2+'" stroke="'+C.navy+'" stroke-width="2"/>';
 o+='<g clip-path="url(#dcr)"><g>'+lin(aT('translate',['0 0','16 0'],0.8,'0;1'));for(var k=0;k<12;k++)o+=ln(40+k*16,90,48+k*16,130,C.navy,1.2);o+='</g></g>';
 o+=rc(196,72,20,26,ST3,C.navy,{w:1.8})+rc(196,130,20,26,ST3,C.navy,{w:1.8});
 o+='<line x1="206" y1="115" x2="360" y2="115" stroke="'+ST2+'" stroke-width="4"/><line x1="206" y1="115" x2="360" y2="115" stroke="'+C.navy+'" stroke-width="3" stroke-dasharray="10 12"><animate attributeName="stroke-dashoffset" values="22;0" dur="0.8s" repeatCount="indefinite"/></line>';
 o+=ar(250,150,330,150,C.red,3)+lab(290,168,'pulled',C.red,'middle',13)+lab(110,150,'thick rod',C.slate,'middle',13)+lab(290,100,'thin wire',C.green,'middle',13)+lab(206,66,'die',C.navy,'middle',13);
 return F('DUCTILITY',o,'Ductility = how easily a material can be stretched into a thin wire without breaking','Example: copper is drawn into electric wire');});
OVD(['Investment casting'],function(){return '<rect x="13" y="57" width="86" height="90" rx="8" fill="none" stroke="'+C.amber+'" stroke-width="3"><animate attributeName="x" calcMode="discrete" values="13;109;205;301" keyTimes="0;.25;.5;.75" dur="8s" repeatCount="indefinite"/></rect>';});

// ===== PMW =====
function parse(d){var t=d.match(/[MLC]|-?[\d.]+/g),pts=[],i=0,cur=[0,0];while(i<t.length){var c=t[i++];if(c==='M'||c==='L'){var n=[+t[i++],+t[i++]];if(c==='L'){for(var k=1;k<=12;k++)pts.push([cur[0]+(n[0]-cur[0])*k/12,cur[1]+(n[1]-cur[1])*k/12]);}else pts.push(n);cur=n;}else if(c==='C'){var a=[+t[i++],+t[i++]],b=[+t[i++],+t[i++]],e=[+t[i++],+t[i++]];for(var k2=1;k2<=24;k2++){var u=k2/24,v=1-u;pts.push([v*v*v*cur[0]+3*v*v*u*a[0]+3*v*u*u*b[0]+u*u*u*e[0],v*v*v*cur[1]+3*v*v*u*a[1]+3*v*u*u*b[1]+u*u*u*e[1]]);}cur=e;}}return pts;}
function graphDot(d){return function(){var pts=parse(d),N=60,ys=[],xs=[],cols=[],i,j=0;
 for(i=0;i<=N;i++){var x=50+(360-50)*i/N;while(j<pts.length-2&&pts[j+1][0]<x)j++;var p=pts[j],q=pts[Math.min(j+1,pts.length-1)],f=q[0]===p[0]?0:(x-p[0])/(q[0]-p[0]);f=Math.max(0,Math.min(1,f));var y=p[1]+(q[1]-p[1])*f;xs.push(x.toFixed(1));ys.push(y.toFixed(1));var h=Math.max(0,Math.min(1,(168-y)/88));cols.push(h>0.5?'#ef4444':h>0.15?'#f97316':'#64748b');}
 return '<circle r="7" fill="#64748b" stroke="#fff" stroke-width="2"><animate attributeName="cx" values="'+xs.join(';')+'" dur="7s" repeatCount="indefinite"/><animate attributeName="cy" values="'+ys.join(';')+'" dur="7s" repeatCount="indefinite"/><animate attributeName="fill" values="'+cols.join(';')+'" dur="7s" calcMode="discrete" repeatCount="indefinite"/></circle>';};}
OVM(['Annealing'],graphDot('M50 168 L110 80 L170 80 C240 90 300 140 360 166'));
OVM(['Hardening'],graphDot('M50 168 L110 80 L190 80 L206 166 L360 166'));
OVM(['Tempering'],graphDot('M50 168 L110 80 L190 80 L206 166 L240 166 L270 118 L320 118 L350 166'));
OVM(['Normalising'],graphDot('M50 168 L110 80 L170 80 C220 84 250 120 280 166 L360 166'));
OVM([],function(){return [90,200,310].map(function(x,i){return '<circle cx="'+x+'" cy="120" r="12" fill="#fde047" opacity="0"><animate attributeName="opacity" values="0;.9;0;0" keyTimes="0;.1;.3;1" dur="6s" begin="'+(i*1.6).toFixed(1)+'s" repeatCount="indefinite"/><animate attributeName="r" values="6;16;6;6" keyTimes="0;.1;.3;1" dur="6s" begin="'+(i*1.6).toFixed(1)+'s" repeatCount="indefinite"/></circle>';}).join('');});
OVM(['Pickling (Acid bath)'],function(){var o='',i;for(i=0;i<9;i++){var x=128+i*17;o+='<circle cx="'+x+'" r="3" fill="#fff" stroke="#16a34a" stroke-width="1.2" opacity="0"><animate attributeName="cy" values="158;108" dur="'+(2+(i%3)*0.5)+'s" begin="'+(-i*0.37).toFixed(2)+'s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="'+(2+(i%3)*0.5)+'s" begin="'+(-i*0.37).toFixed(2)+'s" repeatCount="indefinite"/></circle>';}return o;});
M(['Capillary action (brazing & soldering)','Capillary action'],function(){
 var o=rc(100,80,200,44,ST,C.navy,{w:2})+rc(100,132,200,44,ST,C.navy,{w:2});
 o+='<rect x="300" y="125" width="0" height="7" fill="#f59e0b">'+seg('x',['300','300','112','112','300'],'0;.1;.7;.9;1',8)+seg('width',['0','0','188','188','0'],'0;.1;.7;.9;1',8)+'</rect>';
 o+='<circle cx="312" cy="128" r="8" fill="#f59e0b"/>'+ar(350,128,324,128,C.red,2.6)+lab(300,70,'melted filler',C.amber,'middle',12).replace(/.*/,'');
 o+=lab(200,66,'melted filler is drawn into the narrow gap',C.red,'middle',12)+lab(200,196,'a thin, clean gap is needed',C.slate,'middle',12);
 return F('CAPILLARY ACTION',o,'Capillary action = melted filler is drawn into a narrow joint gap','It works even against gravity');});
M(['Blind rivet'],function(){
 var o=rc(90,116,80,16,ST,C.navy,{w:1.8})+rc(190,116,80,16,ST,C.navy,{w:1.8})+rc(90,132,80,16,ST2,C.navy,{w:1.8})+rc(190,132,80,16,ST2,C.navy,{w:1.8});
 o+=rc(172,114,16,36,'#fde68a',C.navy,{w:1.8})+rc(164,104,32,10,'#fde68a',C.navy,{w:1.8});
 o+='<ellipse cx="180" cy="152" rx="8" ry="5" fill="#fde68a" stroke="'+C.navy+'" stroke-width="1.8">'+seg('rx',['8','8','20','20','8'],'0;.2;.5;.9;1',7)+'</ellipse>';
 o+='<g>'+aT('translate',['0 0','0 0','0 -8','0 -8','0 -30','0 -30','0 0'],7,'0;.2;.5;.52;.62;.99;1').replace(/keySplines="[^"]*"/,'keySplines=".4 0 .2 1;.4 0 .2 1;.4 0 .2 1;.4 0 .2 1;.4 0 .2 1;.4 0 .2 1"')+'<animate attributeName="opacity" values="1;1;1;0;0;1" keyTimes="0;.5;.6;.62;.99;1" dur="7s" repeatCount="indefinite"/>'+rc(179,78,2,76,C.red,null)+ci(180,152,4.5,C.red)+'</g>';
 o+=lab(80,80,'mandrel',C.red,'end',13)+ar(86,84,172,100,C.red,2).replace(/.*/,'')+lab(200,190,'the gun pulls the mandrel until it snaps off',C.slate,'middle',12);
 o+=lbls([[[280,100],'1 pulled by the gun',C.red,['1','1','0','0'],'0;.5;.6;1',12],[[280,100],'2 mandrel snaps off',C.green,['0','0','1','1'],'0;.5;.6;1',12]],7);
 return F('BLIND RIVET',o,'Blind rivet = fitted from one side only, using a pull-through mandrel','It is also called a pop rivet');});
})();
