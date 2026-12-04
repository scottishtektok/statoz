(function(){
var X=window.V2,A=window.V2A,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,F=window.FC;
var aT=A.aT,aA=A.aA,lab=A.lab,pth=A.pth,P=A.P;
var TK='0;.5;.85;1';
function ha(a,x,y,d){return aA(a,[x,y,y,x],d,TK);} function ht(t,x,y,d){return aT(t,[x,y,y,x],d,TK);}
function seg(attr,vals,times,d,disc){return '<animate attributeName="'+attr+'" values="'+vals.join(';')+'" keyTimes="'+times+'" dur="'+d+'s" '+(disc?'calcMode="discrete" ':'')+'repeatCount="indefinite"/>';}
function lin(s){return s.replace('calcMode="spline"','calcMode="linear"').replace(/ keySplines="[^"]*"/,'');}
function G(n,f){X.sdef('Graphic Communication',n,f);}
function lbl2(a,b,x,y,ca,cb,s){return '<g>'+seg('opacity',['1','0','1'],'0;.48;.88',6,true)+lab(x,y,a,ca,'middle',s||11)+'</g><g>'+seg('opacity',['0','1','0'],'0;.48;.88',6,true)+lab(x,y,b,cb,'middle',s||11)+'</g>';}

// ===== pixel grids =====
function pixelFig(title,cap,note){return function(){
 var lv=[4,8,16,32],o='',x0=140,y0=56,S=120,cx=200,cy=116,r=52;
 o+=rc(x0-2,y0-2,S+4,S+4,'none',C.line,{w:1.2});
 lv.forEach(function(n,i){var s=S/n,d='',a,b;for(a=0;a<n;a++)for(b=0;b<n;b++){var px=x0+(a+.5)*s,py=y0+(b+.5)*s;if(Math.hypot(px-cx,py-cy)<=r)d+='M'+(x0+a*s).toFixed(1)+' '+(y0+b*s).toFixed(1)+'h'+s.toFixed(2)+'v'+s.toFixed(2)+'h-'+s.toFixed(2)+'z';}
  var op=[0,0,0,0];var t=['0;.25;.5;.75;1'];var v=[0,0,0,0,0];v[i]=1;var vals=['0','0','0','0','0'].map(function(_,k){return k===i?'1':'0';});
  var times=['0','.25','.5','.75','1'];
  var vv=[0,0,0,0].map(function(_,k){return k===i?'1':'0';});vv.push(i===3?'1':'0');
  o+='<g opacity="0">'+'<animate attributeName="opacity" calcMode="discrete" values="'+[0,1,2,3].map(function(k){return k===i?'1':'0';}).join(';')+'" keyTimes="0;.25;.5;.75" dur="8s" repeatCount="indefinite"/>'+'<path d="'+d+'" fill="#2563eb" stroke="#fff" stroke-width="'+(n<=16?0.5:0.15)+'"/></g>';
  o+='<g opacity="0">'+'<animate attributeName="opacity" calcMode="discrete" values="'+[0,1,2,3].map(function(k){return k===i?'1':'0';}).join(';')+'" keyTimes="0;.25;.5;.75" dur="8s" repeatCount="indefinite"/>'+lab(200,190,n+' × '+n+' pixels',i<2?C.red:C.green,'middle',13)+'</g>';
 });
 o+=lab(80,120,'low: blocky',C.red,'middle',12).replace(/^/,'')+lab(320,120,'high: smooth',C.green,'middle',12);
 return F(title,o,cap,note);};}
G(['Image resolution'],pixelFig('IMAGE RESOLUTION','Resolution = how many pixels an image has. More pixels per inch (dpi) means a sharper image','Print needs about 300 dpi'));
G(['Pixel density (PPI)'],pixelFig('PIXEL DENSITY (PPI)','Pixel density (PPI) = how many pixels fit in each inch of a screen or image','More pixels per inch (PPI) = a sharper picture'));

// ===== offset lithography =====
G(['Offset lithography','Off-set lithography'],function(){
 function cyl(cx,cy,r,fill,dir,mark){return ci(cx,cy,r,fill,C.navy,2.4)+'<g>'+lin(aT('rotate',['0 '+cx+' '+cy,(dir*360)+' '+cx+' '+cy],5,'0;1'))+ci(cx+r-6,cy,3.5,mark)+ln(cx-r+8,cy,cx+r-8,cy,C.navy,1,'2 3')+'</g>';}
 var o=lab(200,58,'1. ink sticks to the image on the plate',C.red,'middle',11);
 o+='<line x1="70" y1="134" x2="330" y2="134" stroke="#fff" stroke-width="5"/><line x1="70" y1="134" x2="330" y2="134" stroke="'+C.slate+'" stroke-width="4" stroke-dasharray="14 8"><animate attributeName="stroke-dashoffset" values="0;-22" dur="0.7s" repeatCount="indefinite"/></line>';
 o+=cyl(130,106,28,'#e2e8f0',1,C.red)+cyl(186,106,28,'#fde68a',-1,C.red)+cyl(186,162,28,'#e2e8f0',1,C.slate);
 o+=ar(250,134,310,134,C.red,2.4).replace(/.*/,'');
 o+=lab(130,106,'plate',C.navy,'middle',11)+lab(186,106,'blanket',C.navy,'middle',11)+lab(186,164,'roller',C.navy,'middle',11)+lab(296,126,'paper',C.slate,'middle',12);
 o+=lab(200,198,'2. ink is offset to the blanket, then printed onto the paper',C.red,'middle',11);
 return F('OFFSET LITHOGRAPHY',o,'Offset lithography = ink goes from a plate to a rubber blanket and then onto the paper','Used for books, newspapers and posters');});

// ===== draft angle =====
G(['Draft angle'],function(){
 var o=pg('90,80 130,80 142,170 90,170',ST2(),C.navy,2.2)+pg('270,80 310,80 310,170 258,170',ST2(),C.navy,2.2);
 function ST2(){return '#94a3b8';}
 o+='<g>'+ht('translate','0 0','0 -38',6)+pg('132,86 268,86 256,166 144,166','#bfdbfe',C.navy,2.4)+'</g>';
 o+=lab(90,60,'slight slope\non the sides',C.red,'middle',12)+ln(130,80,142,170,C.red,3)+lab(200,196,'lets the part slide out of the mould',C.slate,'middle',12)+lab(200,66,'moulded part',C.blue,'middle',12).replace(/.*/,'');
 return F('DRAFT ANGLE',o,'Draft angle = a small slope on the sides of a moulded part so it can be removed from the mould easily','Usually 1° to 5°');});

// ===== constraints =====
function consFig(title,cap,note,body,tag){return function(){return F(title,body()+lbl2('BEFORE','AFTER',200,62,C.slate,C.green,12)+tag,cap,note);};}
G(['Mate constraint'],consFig('MATE CONSTRAINT','Mate constraint = makes two faces of different parts touch and stay together in an assembly','Used in 3D assemblies',function(){
 return rc(160,76,80,44,'#bfdbfe',C.navy,{w:2.2})+'<rect x="160" y="120" width="80" height="44" fill="#fde68a" stroke="'+C.navy+'" stroke-width="2.2">'+aA('y',['140','120','120','140'],6,TK)+aA('x',['190','160','160','190'],6,TK)+'</rect>';},lab(200,194,'faces touch',C.blue,'middle',13)));
G(['Concentric constraint'],consFig('CONCENTRIC CONSTRAINT','Concentric constraint = makes two circles share the same centre point','Like the rings of a target',function(){
 return ci(200,114,40,'none',C.navy,2.4)+'<g><circle r="16" fill="none" stroke="'+C.navy+'" stroke-width="2.4">'+aA('cx',['280','200','200','280'],6,TK)+aA('cy',['140','114','114','140'],6,TK)+'</circle><circle r="3.5" fill="'+C.red+'">'+aA('cx',['280','200','200','280'],6,TK)+aA('cy',['140','114','114','140'],6,TK)+'</circle></g>';},lab(200,186,'same centre point',C.blue,'middle',13)));
G(['Perpendicular constraint'],consFig('PERPENDICULAR CONSTRAINT','Perpendicular constraint = locks two lines so they always meet at exactly 90°','A right angle',function(){
 return ln(140,150,260,150,C.navy,3)+'<g>'+ht('rotate','-40 200 150','0 200 150',6)+ln(200,150,200,76,C.navy,3)+'</g>'+'<g>'+seg('opacity',['0','1','1','0'],'0;.5;.85;1',6)+pth('M200 134 H216 V150',null,C.red,2)+'</g>';},lab(200,186,'always at 90°',C.blue,'middle',13)));
G(['Parallel constraint'],consFig('PARALLEL CONSTRAINT','Parallel constraint = locks two lines so they always stay the same distance apart and never meet','If one moves, the other follows',function(){
 return ln(130,90,270,90,C.navy,3)+'<g>'+ht('rotate','14 200 140','0 200 140',6)+ln(130,140,270,140,C.navy,3)+'</g>';},lab(200,186,'lines always parallel',C.blue,'middle',13)));

// ===== hatching =====
G(['Hatching'],function(){
 var o='<clipPath id="ht"><path clip-rule="evenodd" d="M100 66 h200 v100 h-200 z M170 96 v40 h60 v-40 z"/></clipPath><g clip-path="url(#ht)">',k,i=0;
 for(k=-100;k<=300;k+=10){o+='<line x1="'+(100+k)+'" y1="166" x2="'+(100+k+100)+'" y2="66" stroke="'+C.navy+'" stroke-width="1.6" stroke-dasharray="142" stroke-dashoffset="0"><animate attributeName="stroke-dashoffset" values="142;0;0" keyTimes="0;.3;1" dur="6s" begin="'+(i*0.08).toFixed(2)+'s" repeatCount="indefinite"/></line>';i++;}
 o+='</g>'+rc(100,66,200,100,'none',C.navy,{w:2.4})+rc(170,96,60,40,'none',C.navy,{w:2.4})+lab(200,114,'hole:',C.slate,'middle',12)+lab(200,129,'empty',C.slate,'middle',12)+ar(330,76,304,86,C.red,2.4)+lab(334,70,'hatching',C.red,'start',14);
 return F('HATCHING',o,'Hatching = thin lines at 45° on material the cutting plane cut',null);});

// ===== scale =====
G(['Scale'],function(){
 var o='';
 var w=[40,80,160,80],h=[24,48,96,48],x=w.map(function(v){return 200-v/2;}),y=h.map(function(v){return 110-v/2;});
 o+='<rect fill="#bfdbfe" stroke="'+C.navy+'" stroke-width="2.4" x="'+x[1]+'" y="'+y[1]+'" width="80" height="48">'+['x','y','width','height'].map(function(at,j){var arr=[x,y,w,h][j];return '<animate attributeName="'+at+'" values="'+arr[0]+';'+arr[0]+';'+arr[1]+';'+arr[1]+';'+arr[2]+';'+arr[2]+';'+arr[0]+'" keyTimes="0;.12;.3;.45;.62;.85;1" dur="9s" calcMode="linear" repeatCount="indefinite"/>';}).join('')+'</rect>';
 o+=rc(160,86,80,48,'none',C.slate,{w:1.8,d:'5 4'})+lab(200,78,'real size',C.slate,'middle',11);
 var tt=[['1:2  smaller',0,.2],['1:1  full size',.3,.5],['2:1  bigger',.62,.85]];
 o+=tt.map(function(t){return '<text x="200" y="190" text-anchor="middle" font-size="16" font-weight="800" fill="'+C.blue+'" opacity="0">'+t[0]+'<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;'+(t[1]+.02)+';'+t[2]+';'+(t[2]+.04)+'" dur="9s" repeatCount="indefinite" calcMode="discrete"/></text>';}).join('').replace(/keyTimes="0;/g,'keyTimes="0;');
 return F('SCALE',o,'Scale = the ratio between the drawing size and the real size. 1:2 is smaller, 1:1 is full size, 2:1 is bigger','Choose a scale that fits the paper');});

// ===== layer =====
G(['Layer'],function(){
 var o='',L=[['background','#fecaca',C.red],['shapes','#bbf7d0','#166534'],['text','#bfdbfe',C.blue]];
 function lyr(i){var y=150-i*14,dy=[0,-16,-32][i];return '<g>'+aT('translate',['0 0','0 '+(dy*1.0),'0 '+(dy*1.0),'0 0'],6,TK)+pg('90,'+y+' 230,'+y+' 258,'+(y-30)+' 118,'+(y-30),L[i][1],C.navy,1.8)+lab(280,y-8,L[i][0],L[i][2],'start',12)+'</g>';}
 o+=lyr(0)+lyr(1)+lyr(2)+lab(200,186,'layers stack like sheets of clear plastic',C.red,'middle',12);
 return F('LAYER',o,'Layer = a see-through level in a drawing or image. Layers stack so you can edit one without touching others','Hide, lock or move layers');});

// ===== justification =====
G(['Justification','Justified text'],function(){
 var o=ln(60,56,60,160,C.red,2)+ln(300,56,300,160,C.red,2),w0=[150,210,120,190,170,100,200],w1=[240,240,240,240,240,240,240],i;
 for(i=0;i<7;i++)o+='<rect x="60" y="'+(62+i*14)+'" height="7" rx="2" fill="#94a3b8" width="'+w1[i]+'">'+aA('width',[w0[i],w1[i],w1[i],w0[i]],7,TK)+'</rect>';
 o+=lab(200,184,'both the left and right edges line up',C.slate,'middle',12);
 return F('JUSTIFICATION',o,'Justified text lines up on both the left and the right sides','Not "a reason" or "an excuse"');});
})();
