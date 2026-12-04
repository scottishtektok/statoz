(function(){
var X=window.V2,A=window.V2A,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,F=window.FC;
var aT=A.aT,aA=A.aA,lab=A.lab,pth=A.pth,P=A.P;
var TK='0;.5;.85;1';
function ha(a,x,y,d){return aA(a,[x,y,y,x],d,TK);} function ht(t,x,y,d){return aT(t,[x,y,y,x],d,TK);}
function seg(attr,vals,times,d,disc){return '<animate attributeName="'+attr+'" values="'+vals.join(';')+'" keyTimes="'+times+'" dur="'+d+'s" '+(disc?'calcMode="discrete" ':'')+'repeatCount="indefinite"/>';}
function lin(s){return s.replace('calcMode="spline"','calcMode="linear"').replace(/ keySplines="[^"]*"/,'');}
function G(n,f){X.sdef('Graphic Communication',n,f);}
function an(attr,vals,d,times){return '<animate attributeName="'+attr+'" values="'+vals.join(';')+'" keyTimes="'+(times||'0;.4;.8;1')+'" dur="'+d+'s" calcMode="spline" keySplines=".4 0 .2 1;.4 0 .2 1;.4 0 .2 1" repeatCount="indefinite"/>';}
function fadeIn(d){return '<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.4;.55;.9;1" dur="'+d+'s" repeatCount="indefinite"/>';}

// ===== BOOLEAN =====
G(['Boolean union','Union'],function(){
 var o=rc(40,72,64,64,'#93c5fd',C.navy,{w:2.4})+lab(72,156,'A',C.navy,'middle',13)
  +'<circle cx="90" cy="104" r="30" fill="#bfdbfe" fill-opacity=".85" stroke="'+C.navy+'" stroke-width="2.4">'+an('cx',['150','90','90','150'],6)+'</circle>'
  +'<g>'+an('transform',[],1).replace(/.*/,'')+'</g>'
  +'<text x="150" y="156" text-anchor="middle" font-size="13" font-weight="800" fill="'+C.navy+'">B<animate attributeName="x" values="150;90;90;150" keyTimes="0;.4;.8;1" dur="6s" repeatCount="indefinite"/></text>'.replace('B<','B<');
 o+=ar(150,110,190,110,C.red,2.4).replace(/.*/,'')+ar(170,60,220,60,C.red,2.4).replace(/.*/,'');
 o+=ar(188,104,226,104,C.red,2.6);
 o+='<g>'+fadeIn(6)+'<path d="M255 72 H319 V77.5 A30 30 0 0 1 319 130.5 V136 H255 Z" fill="#93c5fd" stroke="'+C.navy+'" stroke-width="2.4" stroke-linejoin="round"/>'+lab(290,156,'A + B',C.red,'middle',13)+'</g>';
 return F('ADD',o,'Union (add) = join two solids into one','Total = both shapes together');});
G(['Boolean subtraction','Subtraction','Subtract'],function(){
 var o=rc(40,72,64,64,'#93c5fd',C.navy,{w:2.4})+lab(72,156,'A',C.navy,'middle',13)
  +'<circle cx="72" cy="104" r="18" fill="#fecaca" stroke="'+C.red+'" stroke-width="2.4">'+an('cx',['150','72','72','150'],6)+'</circle>'
  +'<text x="150" y="176" text-anchor="middle" font-size="13" font-weight="800" fill="'+C.navy+'">B (tool)<animate attributeName="x" values="150;72;72;150" keyTimes="0;.4;.8;1" dur="6s" repeatCount="indefinite"/></text>'
  +ar(188,104,226,104,C.red,2.6)
  +'<g>'+fadeIn(6)+'<path d="M255 72 h64 v64 h-64 z M269 104 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0" fill="#93c5fd" fill-rule="evenodd" stroke="'+C.navy+'" stroke-width="2.4"/>'+lab(287,156,'A − B (hole)',C.red,'middle',13)+'</g>';
 return F('BOOLEAN SUBTRACTION',o,'Subtraction = one solid cuts a shape out of another, like drilling a hole','Result = A with B removed');});
G(['Boolean intersection','Intersect'],function(){
 var o='<defs><clipPath id="ia"><circle cx="70" cy="104" r="32"/></clipPath><clipPath id="ia2"><circle cx="285" cy="104" r="32"/></clipPath></defs>'
  +ci(70,104,32,'#bfdbfe',C.navy,2.4)+lab(70,156,'A',C.navy,'middle',13)
  +'<circle cx="95" cy="104" r="32" fill="#bfdbfe" fill-opacity=".8" stroke="'+C.navy+'" stroke-width="2.4">'+an('cx',['160','95','95','160'],6)+'</circle>'
  +'<g clip-path="url(#ia)"><circle cx="95" cy="104" r="32" fill="#2563eb">'+an('cx',['160','95','95','160'],6)+'</circle></g>'
  +lab(130,156,'A and B overlap',C.slate,'middle',12)+ar(200,104,236,104,C.red,2.6)
  +'<g>'+fadeIn(6)+'<g clip-path="url(#ia2)"><circle cx="310" cy="104" r="32" fill="#2563eb"/></g>'+lab(298,156,'only the overlap stays',C.red,'middle',12)+'</g>';
 return F('BOOLEAN INTERSECTION',o,'Intersect = keep only the part where two solids overlap','Everything else is removed');});

// ===== FILLET / CHAMFER =====
G(['Fillet','2D fillet','3D fillet'],function(){
 function d(r){r=Math.max(r,0.01);return 'M200 70 H'+(280-r)+' Q280 70 280 '+(70+r)+' V150 H200 Z';}
 function cv(r){r=Math.max(r,0.01);return 'M'+(280-r)+' 70 Q280 70 280 '+(70+r);}
 var o=rc(40,70,80,80,'#dbeafe',C.navy,{w:2.2})+ar(136,110,176,110,C.slate,2.6)+lab(80,60,'square corner',C.slate,'middle',12);
 o+='<path d="'+d(28)+'" fill="#dbeafe" stroke="'+C.navy+'" stroke-width="2.2">'+aA('d',[d(0),d(28),d(28),d(0)],6,TK)+'</path>';
 o+='<path d="'+cv(28)+'" fill="none" stroke="'+C.red+'" stroke-width="3.6">'+aA('d',[cv(0),cv(28),cv(28),cv(0)],6,TK)+'</path>';
 o+=lab(262,58,'fillet',C.red,'middle',14)+lab(296,86,'curved',C.red,'start',12);
 return F('FILLET',o,'Fillet = a corner rounded with a curve','Not the same as a chamfer, which is a straight slope');});
G(['Chamfer','2D chamfer','3D chamfer'],function(){
 function d(c){c=Math.max(c,0.01);return 'M200 70 H'+(280-c)+' L280 '+(70+c)+' V150 H200 Z';}
 function cv(c){c=Math.max(c,0.01);return 'M'+(280-c)+' 70 L280 '+(70+c);}
 var o=rc(40,70,80,80,'#dbeafe',C.navy,{w:2.2})+ar(136,110,176,110,C.slate,2.6)+lab(80,60,'square corner',C.slate,'middle',12);
 o+='<path d="'+d(26)+'" fill="#dbeafe" stroke="'+C.navy+'" stroke-width="2.2">'+aA('d',[d(0),d(26),d(26),d(0)],6,TK)+'</path>';
 o+='<path d="'+cv(26)+'" fill="none" stroke="'+C.red+'" stroke-width="3.6">'+aA('d',[cv(0),cv(26),cv(26),cv(0)],6,TK)+'</path>';
 o+=lab(262,58,'chamfer',C.red,'middle',14)+lab(296,86,'straight\nslope',C.red,'start',12);
 return F('CHAMFER',o,'Chamfer = a corner cut off at a straight angle (often 45°)','Not the same as a fillet, which is curved');});

// ===== CURVES =====
G(['Helix'],function(){
 var cx=170,R=34,pitch=36,turns=3,N=96,i,pts=[],base=176,k=0.28;
 for(i=0;i<=N*turns/3*1;i++){}
 var T=turns*N/ (turns),steps=turns*32;
 for(i=0;i<=steps;i++){var t=i/32*2*Math.PI;pts.push([cx+R*Math.cos(t),base-pitch*t/(2*Math.PI)+k*R*Math.sin(t),Math.sin(t)>=0]);}
 var back='',front='',s;
 for(i=0;i<steps;i++){var a=pts[i],b=pts[i+1],seg='M'+a[0].toFixed(1)+' '+a[1].toFixed(1)+' L'+b[0].toFixed(1)+' '+b[1].toFixed(1)+' ';if(a[2]&&b[2])front+=seg;else back+=seg;}
 var o=ln(cx,52,cx,184,C.mut,1.2,'5 4')+'<path d="'+back+'" fill="none" stroke="'+C.slate+'" stroke-width="2" stroke-dasharray="4 3"/><path d="'+front+'" fill="none" stroke="'+C.navy+'" stroke-width="3" stroke-linecap="round"/>';
 var full='M'+pts.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1);}).join(' L');
 o+='<circle r="6" fill="'+C.red+'"><animateMotion path="'+full+'" dur="8s" calcMode="linear" repeatCount="indefinite"/></circle>';
 var y1=base-pitch/4+k*R,y2=y1-pitch;o+=dar(cx+R+36,y2,cx+R+36,y1,C.red,2)+lab(cx+R+46,(y1+y2)/2+4,'pitch',C.red,'start',13)+lab(40,80,'solid line = front\ndashed = back',C.slate,'start',12);
 return F('HELIX',o,'Helix = a curve that winds around a cylinder, such as a spring or screw thread','Pitch = height of one turn. Not a flat spiral');});
G(['Involute'],function(){
 var cx=190,cy=100,r=22,tm=4.6,N=60,i,pts=[],str=[];
 for(i=0;i<=N;i++){var t=tm*i/N;pts.push([cx+r*(Math.cos(t)+t*Math.sin(t)),cy+r*(Math.sin(t)-t*Math.cos(t))]);str.push([cx+r*Math.cos(t),cy+r*Math.sin(t)]);}
 var cvp='M'+pts.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1);}).join(' L');
 var o=pth(cvp,null,C.mut,2,'4 3')+ci(cx,cy,r,'#dbeafe',C.blue,2.4)+lab(cx-40,cy-30,'base circle',C.blue,'end',12);
 o+='<line stroke="'+C.red+'" stroke-width="2.6">'+['x1','y1','x2','y2'].map(function(a,j){var v=pts.map(function(p,q){return (j<2?str[q][j%2]:pts[q][j%2]).toFixed(1);});return '<animate attributeName="'+a+'" values="'+v.join(';')+'" dur="7s" repeatCount="indefinite"/>';}).join('')+'</line>';
 o+='<circle r="5.5" fill="'+C.red+'"><animateMotion path="'+cvp+'" dur="7s" calcMode="linear" repeatCount="indefinite"/></circle>';
 o+=lab(300,176,'taut string',C.red,'end',13);
 return F('INVOLUTE',o,'Involute = the curve traced by the end of a string as it unwinds from a circle','Used for the tooth shape of gears');});
G(['Ellipse'],function(){
 var cx=200,cy=104,a=84,b=48,c=Math.sqrt(a*a-b*b),N=72,i,pts=[];
 for(i=0;i<=N;i++){var t=i/N*2*Math.PI;pts.push([cx+a*Math.cos(t),cy+b*Math.sin(t)]);}
 var pp='M'+pts.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1);}).join(' L')+' Z';
 var o='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+a+'" ry="'+b+'" fill="#dbeafe" stroke="'+C.navy+'" stroke-width="2.4"/>'+ln(cx-a-10,cy,cx+a+10,cy,C.blue,1.4,'6 4')+ln(cx,cy-b-8,cx,cy+b+8,C.blue,1.4,'6 4');
 o+=ci(cx-c,cy,5,C.red)+ci(cx+c,cy,5,C.red)+lab(cx-c,cy+22,'focus',C.red,'middle',12)+lab(cx+c,cy+22,'focus',C.red,'middle',12)+lab(cx+a+14,cy+4,'major axis',C.blue,'start',12)+lab(cx,cy-b-14,'minor axis',C.blue,'middle',12);
 [[cx-c,0],[cx+c,1]].forEach(function(f){o+='<line x1="'+f[0]+'" y1="'+cy+'" stroke="'+C.red+'" stroke-width="2">'+['x2','y2'].map(function(at,j){return '<animate attributeName="'+at+'" values="'+pts.map(function(p){return p[j].toFixed(1);}).join(';')+'" dur="9s" repeatCount="indefinite"/>';}).join('')+'</line>';});
 o+='<circle r="6" fill="'+C.navy+'"><animateMotion path="'+pp+'" dur="9s" calcMode="linear" repeatCount="indefinite"/></circle>';
 o+=lab(200,178,'the two distances always add up to the same total',C.slate,'middle',12);
 return F('ELLIPSE',o,'Ellipse = a stretched circle (an oval) with two foci','Foci (plural of focus) = the two special points inside');});
G(['Conic section'],function(){
 var ax=190,ay=64,bx=130,by=168,cx=250,o='';
 o+=pg(P([[ax,ay],[bx,by],[cx,by]]),'#dbeafe',C.navy,2.2)+'<ellipse cx="'+ax+'" cy="'+by+'" rx="60" ry="10" fill="none" stroke="'+C.navy+'" stroke-width="1.6" stroke-dasharray="4 3"/>';
 var px=190,py=122,ang=[0,32,60,80],names=['circle','ellipse','parabola','hyperbola'],cols=[C.slate,C.blue,C.green,C.amber];
 var rv=[];ang.forEach(function(a){rv.push((-a)+' '+px+' '+py);});
 o+='<g>'+aT('rotate',[rv[0],rv[0],rv[1],rv[1],rv[2],rv[2],rv[3],rv[3],rv[0]],10,'0;.1;.2;.35;.45;.6;.7;.9;1').replace('calcMode="spline" keySplines="','calcMode="spline" keySplines="')+ln(px-90,py,px+90,py,C.red,3)+'</g>';
 names.forEach(function(n,i){var t0=[0,.2,.45,.7][i],t1=[.2,.45,.7,.9][i];o+=lab(300,100+i*20,n,cols[i],'start',13);o+='<rect x="292" y="'+(87+i*20)+'" width="80" height="18" fill="'+cols[i]+'" opacity="0" rx="3">'+seg('opacity',['0','.2','0','0'],'0;'+(t0+.05)+';'+(t1)+';1',10).replace('values="0;.2;0;0"','values="0;.2;0;0"')+'</rect>';});
 o+=lab(190,196,'the angle of the cut decides the curve',C.slate,'middle',12);
 return F('CONIC SECTION',o,'Conic section = the shape you get when a plane cuts a cone: circle, ellipse, parabola or hyperbola','The angle of the cut decides the curve');});
G(['Locus'],function(){
 var cx=200,cy=106,r=44,N=60,i,pts=[];for(i=0;i<=N;i++){var t=i/N*2*Math.PI;pts.push([cx+r*Math.cos(t),cy+r*Math.sin(t)]);}
 var pp='M'+pts.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1);}).join(' L');
 var KT=pts.map(function(p,k){return (k/N*0.9).toFixed(4);}).concat(['1']).join(';');
 var o='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+C.blue+'" stroke-width="2.6" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0">'+seg('stroke-dashoffset',['100','0','0','100'],'0;.9;.95;1',8)+'</circle>';
 o+='<line x1="'+cx+'" y1="'+cy+'" stroke="'+C.red+'" stroke-width="2.4">'+['x2','y2'].map(function(at,j){return '<animate attributeName="'+at+'" values="'+pts.map(function(p){return p[j].toFixed(1);}).join(';')+';'+pts[N][j].toFixed(1)+'" keyTimes="'+KT+'" dur="8s" repeatCount="indefinite"/>';}).join('')+'</line>';
 o+=ci(cx,cy,5.5,C.red)+'<circle r="6" fill="'+C.navy+'"><animateMotion path="'+pp+'" dur="8s" calcMode="linear" keyPoints="0;1;1" keyTimes="0;.9;1" repeatCount="indefinite"/></circle>';
 o+=ar(cx-66,cy+52,cx-9,cy+9,C.red,1.8)+lab(cx-68,cy+66,'fixed point',C.red,'end',13)+lab(cx+60,cy-10,'moving point\nalways the same\ndistance away',C.slate,'start',12);
 return F('LOCUS',o,'Locus = the path a point makes when it follows a rule','Here the rule is: stay the same distance from one point. The path is a circle');});
G(['Offset'],function(){
 var o=lab(80,62,'BEFORE',C.slate,'middle',11)+rc(40,76,80,56,'none',C.navy,{w:2.4})+ar(138,104,178,104,C.red,2.6)+lab(280,62,'AFTER',C.green,'middle',11)+rc(240,76,80,56,'none',C.navy,{w:2.4});
 o+='<rect x="254" y="90" width="52" height="28" fill="none" stroke="'+C.red+'" stroke-width="2.4">'+aA('x',['240','254','254','240'],6,TK)+aA('y',['76','90','90','76'],6,TK)+aA('width',['80','52','52','80'],6,TK)+aA('height',['56','28','28','56'],6,TK)+'</rect>';
 o+=lab(200,172,'copy at a set distance',C.blue,'middle',14);
 return F('OFFSET',o,'Offset = makes a parallel copy of a line or shape at a set distance','Used for walls and borders');});

// ===== COLOUR / TYPE / PICTURE =====
G(['Additive colour','RGB'],function(){
 var o=rc(40,56,320,126,'#000',null)
 +'<g style="isolation:isolate"><circle cx="178" cy="98" r="40" fill="#ff0000" style="mix-blend-mode:screen">'+an('cx',['95','178','178','95'],6)+'</circle>'
 +'<circle cx="222" cy="98" r="40" fill="#00ff00" style="mix-blend-mode:screen">'+an('cx',['305','222','222','305'],6)+'</circle>'
 +'<circle cx="200" cy="134" r="40" fill="#0000ff" style="mix-blend-mode:screen">'+an('cy',['142','134','134','142'],6)+'</circle></g>'
 +lab(56,76,'R','#fff','middle',14)+lab(344,76,'G','#fff','middle',14)+lab(344,172,'B','#fff','middle',14)+lab(70,172,'overlap = white','#fff','start',12);
 return F('RGB',o,'RGB / additive colour = red, green and blue light added together. Used on screens','All three together make white');});
G(['CMYK'],function(){
 var o=rc(40,56,320,126,'#fff',C.line,{w:1.5,r:6})
 +'<g style="isolation:isolate"><circle cx="178" cy="96" r="38" fill="#00b7eb" style="mix-blend-mode:multiply">'+an('cx',['100','178','178','100'],6)+'</circle>'
 +'<circle cx="222" cy="96" r="38" fill="#ec008c" style="mix-blend-mode:multiply">'+an('cx',['300','222','222','300'],6)+'</circle>'
 +'<circle cx="200" cy="132" r="38" fill="#fff200" style="mix-blend-mode:multiply">'+an('cy',['144','132','132','144'],6)+'</circle></g>'
 +lab(56,70,'C',C.navy,'middle',14)+lab(344,70,'M',C.navy,'middle',14)+lab(344,172,'Y',C.navy,'middle',14)+lab(76,172,'+ K (black)',C.navy,'start',12);
 return F('CMYK',o,'CMYK / subtractive colour = cyan, magenta, yellow (and black) inks. Used in printing','Inks soak up light, so mixing makes darker');});
G(['Kerning'],function(){
 var o='<text x="60" y="110" font-size="54" font-weight="800" fill="'+C.slate+'" font-family="Georgia,serif">A</text>'
  +'<text x="104" y="110" font-size="54" font-weight="800" fill="'+C.blue+'" font-family="Georgia,serif">V<animate attributeName="x" values="112;96;96;112" keyTimes="'+TK+'" dur="6s" repeatCount="indefinite"/></text>';
 o+='<line y1="124" y2="124" stroke="'+C.red+'" stroke-width="3"><animate attributeName="x1" values="94;94;94;94" dur="6s" repeatCount="indefinite"/><animate attributeName="x2" values="112;98;98;112" keyTimes="'+TK+'" dur="6s" repeatCount="indefinite"/></line>'
  +'<line x1="94" x2="94" y1="117" y2="131" stroke="'+C.red+'" stroke-width="3"/><line y1="117" y2="131" stroke="'+C.red+'" stroke-width="3"><animate attributeName="x1" values="112;98;98;112" keyTimes="'+TK+'" dur="6s" repeatCount="indefinite"/><animate attributeName="x2" values="112;98;98;112" keyTimes="'+TK+'" dur="6s" repeatCount="indefinite"/></line>'
  +lab(96,150,'the gap',C.red,'middle',13);
 o+='<g>'+seg('opacity',['1','0','0','1'],'0;.4;.9;1',6,true)+lab(180,98,'before: gap too big',C.slate,'start',13)+'</g><g>'+seg('opacity',['0','1','1','0'],'0;.4;.9;1',6,true)+lab(180,98,'after kerning',C.blue,'start',13)+'</g>';
 o+=lab(180,130,'one pair of letters',C.red,'start',13);
 return F('KERNING',o,'Kerning = adjusting space between ONE pair of letters','Not "tracking" (that changes ALL the letters)');});
G(['Leading'],function(){
 var o='',base=[62,62+27,62+54],mk=function(y,i){return '<rect x="90" y="'+y+'" width="'+[130,100,120][i]+'" height="9" rx="3" fill="'+C.navy+'">'+aA('y',[62+i*16,62+i*27,62+i*27,62+i*16],6,TK)+'</rect>';};
 o+=mk(62,0)+mk(89,1)+mk(116,2);
 o+='<line x1="240" y1="66" x2="240" y2="93" stroke="'+C.red+'" stroke-width="3" stroke-linecap="round">'+aA('y2',[82,93,93,82],6,TK)+'</line>';
 o+=lab(256,82,'Leading',C.red,'start',14)+lab(256,98,'(said "ledding")',C.slate,'start',11)+lab(190,180,'leading = space from one line to the next',C.slate,'middle',12);
 return F('LEADING',o,'Leading = space between one line of text and the next','Not leading a team or a dog');});
G(['Depth of field (DoF)','Depth of field'],function(){
 var o='<defs><filter id="dfb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.5"/></filter></defs>';
 var sh=[function(f){return '<rect x="60" y="76" width="56" height="56" fill="#dbeafe" stroke="'+C.navy+'" stroke-width="2" '+f+'/>';},function(f){return '<circle cx="200" cy="104" r="28" fill="#ef4444" stroke="'+C.navy+'" stroke-width="2" '+f+'/>';},function(f){return '<circle cx="296" cy="104" r="26" fill="#cbd5e1" stroke="'+C.navy+'" stroke-width="2" '+f+'/>';}];
 var sharp=[[1,0,0,0,1],[0,0,1,0,0],[0,0,0,1,0]];
 var vs=[['1','.0','0','0','1'],['0','1','0','1','0'],['0','0','1','0','0']];
 var sv=[[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0]],tm='0;.25;.5;.75;1';
 sh.forEach(function(f,i){o+='<g>'+seg('opacity',sv[i].map(String),tm,9)+f('')+'</g><g>'+seg('opacity',sv[i].map(function(v){return String(1-v);}),tm,9)+'<g filter="url(#dfb)">'+f('')+'</g></g>';});
 o+=lab(88,152,'near',C.slate,'middle',12)+lab(200,152,'middle',C.slate,'middle',12)+lab(296,152,'far',C.slate,'middle',12)+lab(200,184,'only the part in focus is sharp',C.slate,'middle',13);
 return F('DEPTH OF FIELD (DOF)',o,'Depth of field = how much of a picture, front to back, is in sharp focus','Blur draws the eye to the subject');});
G(['Light source','Cast shadow'],function(){
 var lx=60,g=170,bx=194,by=128,N=24,i,ly=[],tip=[],vals=[];
 for(i=0;i<=N;i++){var l=54+42*(0.5-0.5*Math.cos(i/N*2*Math.PI));ly.push(l);tip.push(lx+(bx-lx)*(g-l)/(by-l));}
 var o=ln(40,g,380,g,C.slate,2)+rc(150,by,44,g-by,'#93c5fd',C.navy,{w:2.2})+rc(150,by,8,g-by,'#e0f2fe',null)+lab(172,g+16,'',C.navy);
 o+='<polygon fill="'+C.slate+'" fill-opacity=".55" points="'+P([[bx,by],[bx,g],[tip[0],g]])+'"><animate attributeName="points" values="'+tip.map(function(t){return P([[bx,by],[bx,g],[t,g]]);}).join(';')+'" dur="9s" repeatCount="indefinite"/></polygon>';
 o+='<line stroke="'+C.amber+'" stroke-width="1.6" stroke-dasharray="5 3" x2="'+bx+'" y2="'+by+'"><animate attributeName="x1" values="'+lx+'" dur="9s" repeatCount="indefinite"/><animate attributeName="y1" values="'+ly.join(';')+'" dur="9s" repeatCount="indefinite"/></line>';
 o+='<circle cx="'+lx+'" r="14" fill="#fde047" stroke="'+C.amber+'" stroke-width="2.4"><animate attributeName="cy" values="'+ly.join(';')+'" dur="9s" repeatCount="indefinite"/></circle>';
 o+=lab(lx,22+0,'',C.amber)+lab(34,196,'light source',C.amber,'start',13)+lab(130,114,'highlight',C.blue,'end',12)+lab(300,196,'cast shadow',C.slate,'middle',13);
 return F('SHADOW',o,'Light source = where light comes from. Cast shadow = the dark shape on the ground behind an object','Highlight = the brightest spot facing the light');});
G(['Opacity'],function(){
 var o=rc(70,70,86,52,'#ef4444',C.navy,{w:2})+'<rect x="116" y="94" width="86" height="52" fill="#3b82f6" stroke="'+C.navy+'" stroke-width="2" fill-opacity=".5" stroke-opacity="1">'+aA('fill-opacity',['1','.25','.25','1'],8,'0;.45;.8;1')+'</rect>';
 var ts=['100%','75%','50%','25%'],k;
 o+=ln(250,70,250,146,C.mut,1.4)+'<g>'+[0,1,2,3].map(function(j){var t0=[0,.2,.4,.6][j],t1=t0+.2;return '<text x="300" y="116" text-anchor="middle" font-size="22" font-weight="800" fill="'+C.blue+'" opacity="0">'+ts[j]+'<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;'+t0.toFixed(2)+';'+(t0+0.01).toFixed(2)+';'+(t1-0.01).toFixed(2)+';'+t1.toFixed(2)+';1" dur="8s" calcMode="discrete" repeatCount="indefinite"/></text>';}).join('')+'</g>';
 o+=lab(113,170,'back shape',C.slate,'middle',12)+lab(300,140,'blue shape opacity',C.blue,'middle',12);
 return F('OPACITY',o,'Opacity = how solid something is (100% = solid). Transparency = how much you can see through it','Lower opacity = more see-through');});
})();
