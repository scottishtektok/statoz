(function(){
var X=window.V2,A=window.V2A,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,F=window.FC;
var aT=A.aT,aA=A.aA,lab=A.lab,pth=A.pth,P=A.P;
function G(n,f){X.sdef('Graphic Communication',n,f);}
function seg(attr,vals,times,d,disc){return '<animate attributeName="'+attr+'" values="'+vals.join(';')+'" keyTimes="'+times+'" dur="'+d+'s"'+(disc?' calcMode="discrete"':'')+' repeatCount="indefinite"/>';}
function iso(ox,oy,k){k=k||1;return function(x,y,z){return [ox+(x-y)*0.866*k,oy+(x+y)*0.5*k-z*k];};}
function mix(a,b,t){function h(s){return [1,3,5].map(function(i){return parseInt(s.substr(i,2),16);});}var p=h(a),q=h(b);return '#'+p.map(function(v,i){var x=Math.round(v+(q[i]-v)*t).toString(16);return x.length<2?'0'+x:x;}).join('');}
var TOP='#dbeafe',LEFT='#93c5fd',RIGHT='#60a5fa';
// iso box faces: [top, +y face (left), +x face (right)]
function box3(p,x0,y0,z0,w,d,h,fT,fL,fR,sw,ex){var x1=x0+w,y1=y0+d,z1=z0+h;sw=sw||2;ex=ex||'';
 return pg(P([p(x0,y0,z1),p(x1,y0,z1),p(x1,y1,z1),p(x0,y1,z1)]),fT||TOP,C.navy,sw)
  +pg(P([p(x0,y1,z0),p(x1,y1,z0),p(x1,y1,z1),p(x0,y1,z1)]),fL||LEFT,C.navy,sw)
  +pg(P([p(x1,y0,z0),p(x1,y1,z0),p(x1,y1,z1),p(x1,y0,z1)]),fR||RIGHT,C.navy,sw);}
function box3s(p,x0,y0,z0,w,d,h,fT,fL,fR,sw){var x1=x0+w,y1=y0+d,z1=z0+h;sw=sw||2;
 return pg(P([p(x0,y1,z0),p(x1,y1,z0),p(x1,y1,z1),p(x0,y1,z1)]),fL||LEFT,C.navy,sw)
  +pg(P([p(x1,y0,z0),p(x1,y1,z0),p(x1,y1,z1),p(x1,y0,z1)]),fR||RIGHT,C.navy,sw)
  +pg(P([p(x0,y0,z1),p(x1,y0,z1),p(x1,y1,z1),p(x0,y1,z1)]),fT||TOP,C.navy,sw);}

// ---------- EXTRUDE: L-shaped profile (true shape, front) pulled back into a solid ----------
function inPoly(q,poly){var c=false,i,j;for(i=0,j=poly.length-1;i<poly.length;j=i++){var a=poly[i],b=poly[j];if(((a[1]>q[1])!=(b[1]>q[1]))&&(q[0]<(b[0]-a[0])*(q[1]-a[1])/(b[1]-a[1])+a[0]))c=!c;}return c;}
G(['extrude','extrusion'],function(){
 var fx=128,fy=176,dv=[54,-38],Lm=[[0,0],[72,0],[72,24],[26,24],[26,72],[0,72]],n=Lm.length,i,o='';
 function sc(q,s){return [fx+q[0]+dv[0]*s,fy-q[1]+dv[1]*s];}
 var Fs=Lm.map(function(q){return sc(q,0);}),sides=[];
 for(i=0;i<n;i++){var a=Fs[i],b=Fs[(i+1)%n],ex=b[0]-a[0],ey=b[1]-a[1],nn=[ey,-ex],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],l=Math.sqrt(nn[0]*nn[0]+nn[1]*nn[1]);nn=[nn[0]/l,nn[1]/l];
  if(inPoly([m[0]+nn[0]*0.8,m[1]+nn[1]*0.8],Fs))nn=[-nn[0],-nn[1]];
  if(nn[0]*dv[0]+nn[1]*dv[1]>0.01)sides.push({i:i,up:Math.abs(nn[1])>Math.abs(nn[0])});}
 sides.sort(function(u,v){return (v.up?1:0)-(u.up?1:0);});
 sides.forEach(function(sd){var a=Lm[sd.i],b=Lm[(sd.i+1)%n],deg=P([sc(a,0),sc(b,0),sc(b,0),sc(a,0)]),full=P([sc(a,0),sc(b,0),sc(b,1),sc(a,1)]);
  o+='<polygon points="'+full+'" fill="'+(sd.up?'#bfdbfe':RIGHT)+'" stroke="'+C.navy+'" stroke-width="2" stroke-linejoin="round">'+aA('points',[deg,full,full,deg],6,'0;.4;.8;1')+'</polygon>';});
 o+=pg(P(Fs),TOP,C.navy,2.4);
 o+=lab(fx+30,fy+18,'2D profile',C.slate,'middle',12);
 var ax=fx+72+14,ay=fy+10;
 o+='<g>'+seg('opacity',['0','0','1','1','0'],'0;.35;.5;.85;1',6)+ar(ax,ay,ax+dv[0]*0.95,ay+dv[1]*0.95,C.red,2.6)+lab(ax+dv[0]*0.95+8,ay+dv[1]*0.95+14,'depth',C.red,'start',13)+'</g>';
 return F('EXTRUDE',o,'Extrude = pull a flat 2D sketch out into a 3D shape','Not "to push out" a liquid');});

// ---------- LOFT: rectangle sketch + circle sketch joined by a smooth surface ----------
G(['loft','multi-section lofting'],function(){
 var p=iso(200,152,1),a=48,b=30,r=22,z1=70,N=36,i,o='',strips=[];
 function rectPt(t){var c=Math.cos(t),s=Math.sin(t),k=Math.min(a/Math.max(Math.abs(c),1e-6),b/Math.max(Math.abs(s),1e-6));return [k*c,k*s];}
 for(i=0;i<N;i++){var t0=i/N*2*Math.PI,t1=(i+1)/N*2*Math.PI,tm=(t0+t1)/2;
  var r0=rectPt(t0),r1=rectPt(t1);
  strips.push({d:Math.cos(tm)+Math.sin(tm),sh:(Math.cos(tm)-Math.sin(tm)+1.414)/2.828,
   pts:P([p(r0[0],r0[1],0),p(r1[0],r1[1],0),p(r1[0]*0+r*Math.cos(t1),r*Math.sin(t1),z1),p(r*Math.cos(t0),r*Math.sin(t0),z1)])});}
 strips.sort(function(u,v){return u.d-v.d;});
 // sketch 1 on the bottom plane
 o+=pg(P([p(-a,-b,0),p(a,-b,0),p(a,b,0),p(-a,b,0)]),'#eff6ff',C.blue,2.8);
 var s='';strips.forEach(function(q){var f=mix('#bfdbfe','#3b82f6',q.sh);s+='<polygon points="'+q.pts+'" fill="'+f+'" stroke="'+f+'" stroke-width=".8" stroke-linejoin="round"/>';});
 // corner lines of the loft
 [[a,b],[a,-b],[-a,b]].forEach(function(c){var th=Math.atan2(c[1],c[0]),q0=p(c[0],c[1],0),q1=p(r*Math.cos(th),r*Math.sin(th),z1);s+=ln(q0[0].toFixed(1),q0[1].toFixed(1),q1[0].toFixed(1),q1[1].toFixed(1),C.navy,1.4);});
 o+='<g>'+seg('opacity',['0','0','1','1','0'],'0;.2;.55;.92;1',6)+s+'</g>';
 // front edges of sketch 1 stay visible on top
 o+='<polyline points="'+P([p(a,-b,0),p(a,b,0),p(-a,b,0)])+'" fill="none" stroke="'+C.blue+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
 // sketch 2 on the top plane
 var c0=p(0,0,z1);
 o+='<ellipse cx="'+c0[0]+'" cy="'+c0[1]+'" rx="'+(r*1.2247).toFixed(1)+'" ry="'+(r*0.7071).toFixed(1)+'" fill="#eff6ff" stroke="'+C.blue+'" stroke-width="3"/>';
 o+=lab(262,64,'sketch 2\n(circle)',C.blue,'start',12)+ln(258,72,c0[0]+30,c0[1]-2,C.blue,1.4)
  +lab(300,172,'sketch 1\n(rectangle)',C.blue,'start',12)+ln(296,170,p(a,-b,0)[0]+4,p(a,-b,0)[1]+2,C.blue,1.4);
 return F('LOFT',o,'Loft = join two or more different sketches into one smooth 3D shape','');});

// ---------- EXTRUDE ALONG A PATH (SWEEP): a profile travels along a path and leaves a solid ----------
function sweepFig(title,course,not){
 var d='M70 166 C130 166 120 100 195 100 C270 100 280 150 336 102',o='';
 var ang=Math.atan2(102-150,336-280)*180/Math.PI;
 var dash=function(w,col,op){return '<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="butt" pathLength="100" stroke-dasharray="100 100"'+(op?' opacity="'+op+'"':'')+'>'+aA('stroke-dasharray',['0 100','100 100','100 100','0 100'],6,'0;.6;.9;1',true)+'</path>';};
 o+=dash(26,C.navy)+dash(22,'#60a5fa')+dash(14,'#93c5fd')+dash(5,'#dbeafe','.9');
 o+='<path d="'+d+'" fill="none" stroke="'+C.navy+'" stroke-width="1.4" stroke-dasharray="6 4"/>';
 // profile ring at the start (fixed) and a copy that travels with the leading end
 o+='<ellipse cx="70" cy="166" rx="6" ry="13" fill="#fff" stroke="'+C.red+'" stroke-width="2.6"/>';
 o+='<g><animateMotion path="'+d+'" dur="6s" keyPoints="0;1;1;0" keyTimes="0;.6;.9;1" calcMode="linear" repeatCount="indefinite"/><ellipse rx="6" ry="13" fill="#dbeafe" stroke="'+C.red+'" stroke-width="2.6"/></g>';
 o+=lab(70,198,'profile\n(circle)',C.red,'middle',12).replace(/y="198"/,'y="196"')+lab(205,78,'path',C.slate,'middle',13);
 return F(title,o,course,not);}
G(['extrude along a path (sweep)','extrude along a path'],function(){return sweepFig('EXTRUDE ALONG A PATH (SWEEP)','Extrude along a path (Sweep) = move a 2D profile along a path to make a 3D shape','Commonly called Sweep or Sweep along a path');});
G(['sweep','sweep along a path','spatial path sweeping'],function(){return sweepFig('SWEEP','Sweep = move a 2D profile along a path to make a 3D shape','Same command as "Extrude along a path"');});

// ---------- MATE / MATE CONSTRAINT: a lid comes down onto a box ----------
function mateFig(title,course,not){
 var p=iso(200,128,1),w=52,h1=26,h2=10,gap=30,o='';
 o+=box3s(p,0,0,0,w,w,h1,'#bfdbfe',LEFT,RIGHT);
 var topFace=P([p(0,0,h1),p(w,0,h1),p(w,w,h1),p(0,w,h1)]);
 o+='<polygon points="'+topFace+'" fill="'+C.red+'" fill-opacity=".38" stroke="'+C.red+'" stroke-width="2.4"/>';
 var lid=box3s(p,0,0,h1,w,w,h2,'#fde68a','#fcd34d','#f59e0b')
  +'<polygon points="'+P([p(0,0,h1),p(w,0,h1),p(w,w,h1),p(0,w,h1)])+'" fill="none" stroke="'+C.red+'" stroke-width="2.4" stroke-dasharray="5 3"/>';
 o+='<g>'+aT('translate',['0 '+(-gap),'0 '+(-gap),'0 0','0 0','0 '+(-gap)],6,'0;.15;.55;.85;1')+lid+'</g>';
 var yb=p(w,w,h1)[1];
 o+='<g>'+seg('opacity',['1','0','0','1'],'0;.5;.9;1',6,false)+lab(40,60,'face 1: underside\nof the lid',C.red,'start',12)+ln(128,70,156,98,C.red,1.6)+lab(318,150,'face 2: top\nof the box',C.red,'middle',12)+ln(298,144,250,130,C.red,1.6)+'</g>';
 o+='<g opacity="0">'+seg('opacity',['0','0','1','1','0'],'0;.5;.6;.88;1',6)+lab(200,196,'face 1 and face 2 touch = mated',C.green,'middle',13)+'</g>';
 return F(title,o,course,not);}
G(['mate'],function(){return mateFig('MATE','Mate constraint = makes two faces of different parts touch and stay together in an assembly','Used in 3D assemblies');});
G(['mate constraint'],function(){return mateFig('MATE CONSTRAINT','Mate constraint = makes two faces of different parts touch and stay together in an assembly','Used in 3D assemblies');});

// ---------- REVOLVE: a 2D profile spins round an axis to make a solid of revolution ----------
G(['revolve','revolution feature'],function(){
 var ax=190,o='',g=X.nid('rg');
 o+='<defs><linearGradient id="'+g+'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#60a5fa"/><stop offset=".35" stop-color="#dbeafe"/><stop offset=".7" stop-color="#93c5fd"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs>';
 var R1=44,R2=24,y0=76,y1=124,y2=184;
 var solid='<path d="M'+(ax-R2)+' '+y1+' V'+y2+' A'+R2+' '+(R2*.28).toFixed(1)+' 0 0 0 '+(ax+R2)+' '+y2+' V'+y1+' Z" fill="url(#'+g+')" stroke="'+C.navy+'" stroke-width="2.2" stroke-linejoin="round"/>'
  +'<path d="M'+(ax-R1)+' '+y0+' V'+y1+' A'+R1+' '+(R1*.28).toFixed(1)+' 0 0 0 '+(ax+R1)+' '+y1+' V'+y0+' Z" fill="url(#'+g+')" stroke="'+C.navy+'" stroke-width="2.2" stroke-linejoin="round"/>'
  +'<ellipse cx="'+ax+'" cy="'+y0+'" rx="'+R1+'" ry="'+(R1*.28).toFixed(1)+'" fill="#eff6ff" stroke="'+C.navy+'" stroke-width="2.2"/>';
 o+='<g>'+seg('opacity',['0','0','1','1','0'],'0;.45;.62;.93;1',6)+solid+'</g>'.replace('</g>','</g>');
 o+=ln(ax,52,ax,200,C.slate,1.6,'10 3 3 3')+lab(ax+8,58,'axis',C.slate,'start',12);
 var half=[[0,0],[R1,0],[R1,y1-y0],[R2,y1-y0],[R2,y2-y0],[0,y2-y0]];
 o+='<g opacity="0">'+seg('opacity',['1','1','0','0','1'],'0;.45;.6;.95;1',6)+'<g transform="translate('+ax+' '+y0+')"><g>'+aT('scale',['1 1','0 1','-1 1','0 1','1 1'],2.7,'0;.25;.5;.75;1').replace('dur="2.7s"','dur="2.7s"')+pg(P(half),'#bfdbfe',C.navy,2.4)+'</g></g></g>';
 o+=lab(262,118,'profile turns\n360° around\nthe axis',C.red,'start',12);
 return F('REVOLVE',o,'Revolve = spin a 2D profile round an axis to make a round 3D shape','');});

// ---------- RADIAL ARRAY ----------
G(['radial array'],function(){
 var cx=150,cy=120,R=50,o=ci(cx,cy,4,C.slate)+ci(cx,cy,R,'none',C.mut,1.2),i;
 for(i=0;i<6;i++){var a=-Math.PI/2+i*Math.PI/3;o+=A.appear(i,6,ci((cx+R*Math.cos(a)).toFixed(1),(cy+R*Math.sin(a)).toFixed(1),14,i?C.bl3:C.bl2,C.navy,2.4));}
 o+=lab(184,66,'original',C.slate,'start',12)+lab(232,116,'copies go round\na centre point',C.red,'start',12);
 return F('RADIAL ARRAY',o,'Radial array = geometry or features repeated equally around a centre point','PCD (pitch circle diameter) = the diameter of the circle through the centres of the features');});

// ---------- PCD: the pitch circle is a centre line (chain line) ----------
G(['pcd'],function(){
 var cx=200,cy=102,o=ci(cx,cy,54,'#e2e8f0',C.navy,2.4)+ci(cx,cy,14,'#fff',C.navy,2),i;
 o+=ci(cx,cy,38,'none',C.red,1.8).replace('/>',' stroke-dasharray="14 4 3 4"/>');
 for(i=0;i<5;i++){var a=i*2*Math.PI/5-Math.PI/2,hx=cx+38*Math.cos(a),hy=cy+38*Math.sin(a);o+=ci(hx.toFixed(1),hy.toFixed(1),6,'#fff',C.navy,1.8)+ln((hx-9).toFixed(1),hy.toFixed(1),(hx+9).toFixed(1),hy.toFixed(1),C.red,1.2)+ln(hx.toFixed(1),(hy-9).toFixed(1),hx.toFixed(1),(hy+9).toFixed(1),C.red,1.2);}
 o+=ln(cx-6,cy,cx+6,cy,C.red,1.2)+ln(cx,cy-6,cx,cy+6,C.red,1.2);
 o+=dar(cx-38,cy,cx+38,cy,C.red,2)+lab(290,92,'PCD',C.red,'start',14)+ar(286,96,cx+36,cy-4,C.red,1.6)+lab(200,176,'pitch circle diameter: through the centres of the bolt holes',C.slate,'middle',12);
 return F('PCD',o,'PCD (pitch circle diameter) = the diameter of the circle that passes through the centres of a ring of bolt holes','Used for wheels and flanges');});

// ---------- REVOLVED SECTION: turned section is the same width as the bar ----------
G(['revolved section'],function(){
 var h=X.nid('h'),o=rc(60,86,280,52,'#dbeafe',C.navy,{w:2.2})+ci(200,112,26,'#fff',C.navy,2.2)+X.pat(h)+ci(200,112,26,'url(#'+h+')',C.navy,2.2);
 o+=ln(200,70,200,154,C.red,1.4,'12 3 3 3')+lab(200,176,'section turned 90° and drawn on the view',C.red,'middle',12);
 return F('REVOLVED SECTION',o,'Revolved section = the cut shape is turned through 90° and drawn on the view itself','No extra view is needed');});

// ---------- VERTEX / VERTICES ----------
G(['vertex','vertices'],function(){
 var p=iso(262,114,1),a=58,o=box3s(p,0,0,0,a,a,a,'#dbeafe','#93c5fd','#60a5fa'),i;
 var V=[[a,0,0],[0,a,0],[a,a,0],[0,0,a],[a,0,a],[0,a,a],[a,a,a]];
 V.forEach(function(v){var q=p(v[0],v[1],v[2]);o+=ci(q[0].toFixed(1),q[1].toFixed(1),5.5,C.red,C.paper,1.5);});
 var tgt=p(0,a,a);
 o+=lab(22,86,'vertex = a corner',C.red,'start',13)+lab(22,103,'(plural: vertices)',C.red,'start',12)+ar(150,96,tgt[0]-9,tgt[1],C.red,2);
 return F('VERTEX',o,'Vertex = a corner point where edges meet. More than one = vertices','A cube has 8 vertices');});

// ---------- OPACITY: blue shape steps 100 / 75 / 50 / 25 % and the label follows ----------
G(['opacity'],function(){
 var vals=['1','.75','.5','.25'],txt=['100%','75%','50%','25%'],tm=['0','.25','.5','.75'],o='';
 o+=rc(70,70,86,52,'#ef4444',C.navy,{w:2});
 o+='<g opacity=".5">'+seg('opacity',vals,tm.join(';'),8,true)+rc(116,94,86,52,'#3b82f6',C.navy,{w:2})+'</g>';
 txt.forEach(function(t,j){var k=[0,0,1,0][j];o+='<text x="300" y="122" text-anchor="middle" font-size="26" font-weight="800" fill="'+C.blue+'" opacity="'+(j==2?1:0)+'">'+t+seg('opacity',[0,1,2,3].map(function(q){return q==j?'1':'0';}),tm.join(';'),8,true)+'</text>';});
 o+=lab(113,168,'back shape',C.slate,'middle',12)+lab(308,146,'blue shape opacity',C.blue,'middle',12);
 o+=ln(232,76,232,146,C.mut,1.4);
 return F('OPACITY',o,'Opacity = how solid something is (100% = solid). Transparency = how much you can see through it','Lower opacity = more see-through');});

// ---------- COLOUR WHEEL: labels clear of the wheel ----------
G(['colour harmony','colour theory'],function(){
 var o='',n=12,i,cx=200,cy=112,r=46;
 for(i=0;i<n;i++){var a1=i/n*2*Math.PI-Math.PI/2,a2=(i+1)/n*2*Math.PI-Math.PI/2;o+=pth('M'+cx+' '+cy+' L'+(cx+r*Math.cos(a1)).toFixed(1)+' '+(cy+r*Math.sin(a1)).toFixed(1)+' A'+r+' '+r+' 0 0 1 '+(cx+r*Math.cos(a2)).toFixed(1)+' '+(cy+r*Math.sin(a2)).toFixed(1)+' Z','hsl('+(i*30)+',80%,55%)',C.paper,1);}
 o+=ci(cx,cy,11,C.paper,C.paper,1)+lab(254,100,'colour wheel',C.slate,'start',12)+lab(254,116,'opposite colours',C.red,'start',12)+lab(254,131,'= complementary',C.red,'start',12)+lab(146,106,'neighbouring',C.blue,'end',12)+lab(146,121,'colours =',C.blue,'end',12)+lab(146,136,'analogous',C.blue,'end',12);
 return F('COLOUR WHEEL',o,'Colour theory = rules for how colours work together. The colour wheel shows the relationships','Harmony = colours that look good together');});

// ---------- SERIF: real serif letterform (outline from a serif font, so it never falls back to sans) ----------
var R_PATH='M523 568V100L695 73V0H48V73L207 100V1242L35 1268V1341H676Q972 1341 1118 1250Q1264 1159 1264 966Q1264 678 994 596L1352 100L1497 73V0H1063L689 568ZM952 964Q952 1114 890 1172.5Q828 1231 663 1231H523V678H668Q822 678 887 742Q952 806 952 964Z';
function serifFig(title,course,not){
 var k=0.072,x0=118,yb=158,o='<path d="'+R_PATH+'" transform="translate('+x0+' '+yb+') scale('+k+' '+(-k)+')" fill="'+C.navy+'"/>';
 var cl=function(cx){return ci((x0+cx*k).toFixed(1),(yb-52*k).toFixed(1),21,'none',C.red,2.6);};
 o+=cl(370)+cl(1280)+ar(300,118,x0+1280*k+24,yb-40*k-8,C.red,2.4).replace(/x1/,'x1')+lab(306,104,'small "feet"',C.red,'start',14)+lab(306,120,'= serifs',C.slate,'start',12);
 return F(title,o,course,not);}
G(['serif','serif font','serif type'],function(){return serifFig('SERIF','Serif = small feet at the ends of the letter strokes','Times New Roman and Georgia are serif fonts');});

// ---------- SCRIPT FONT: joined-up handwriting drawn as a path so it never falls back to sans ----------
G(['script font'],function(){
 var d='M16 8 C14 28 14 48 16 62 M44 6 C42 26 42 46 44 62 M16 36 C26 30 34 40 44 34 M44 62 C50 62 54 50 58 46 '+
  'M56 48 C66 48 74 46 72 40 C70 34 60 38 58 48 C56 58 64 64 74 58 C78 56 80 52 82 48 '+
  'M82 48 C88 36 92 16 94 8 C96 0 88 0 86 12 C84 26 84 48 88 58 C90 64 98 62 104 54 '+
  'M104 54 C110 38 114 16 116 8 C118 0 110 0 108 12 C106 26 106 48 110 58 C112 64 120 62 126 54 '+
  'M126 54 C130 46 138 42 144 46 C150 52 146 64 138 62 C130 60 132 48 140 42 C146 38 154 40 158 38';
 var o='<g transform="translate(92 62) scale(1.7)"><g transform="skewX(-12) translate(14 0)"><path d="'+d+'" fill="none" stroke="'+C.navy+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g></g>';
 o+=lab(200,186,'looks like joined-up handwriting',C.red,'middle',13);
 return F('SCRIPT FONT',o,'Script font = a font that looks like joined-up handwriting','Good for invitations. Hard to read in long text');});

// ---------- cutting plane line: thin chain line with thick ends (terminators) and arrows ----------
function cutLine(x1,x2,y,dir,letter){
 var o=ln(x1,y,x2,y,C.red,1.8,'14 4 3 4')+ln(x1,y,x1+16,y,C.red,5.5)+ln(x2-16,y,x2,y,C.red,5.5);
 o+=ar(x1+2,y,x1+2,y+dir*26,C.red,2.4)+ar(x2-2,y,x2-2,y+dir*26,C.red,2.4);
 o+=lab(x1+2,y+dir*40+(dir>0?6:0),letter,C.navy,'middle',15)+lab(x2-2,y+dir*40+(dir>0?6:0),letter,C.navy,'middle',15);
 return o;}
G(['cutting plane'],function(){
 var o=rc(130,92,140,64,'#dbeafe',C.navy,{w:2.4})+ci(200,124,15,'#fff',C.navy,2)+cutLine(96,304,124,-1,'A');
 o+=lab(200,176,'cutting plane line',C.red,'middle',13)+lab(200,192,'thin chain line with thick ends',C.slate,'middle',12);
 return F('CUTTING PLANE',o,'Cutting plane = an imaginary flat cut through an object','Not an aeroplane');});
G(['section symbol','stepped section','linear section'],function(){
 var y1=108,y2=88;
 var o=rc(120,70,160,64,'#dbeafe',C.navy,{w:2.2});
 var ch=pth('M96 '+y1+' L170 '+y1+' L170 '+y2+' L230 '+y2+' L230 '+y1+' L304 '+y1,null,C.red,1.8,'14 4 3 4');
 o+=ch+ln(96,y1,112,y1,C.red,5.5)+ln(288,y1,304,y1,C.red,5.5)+ln(170,y1,170,y2,C.red,5.5)+ln(230,y1,230,y2,C.red,5.5);
 o+=ar(98,y1,98,y1-28,C.red,2.4)+ar(302,y1,302,y1-28,C.red,2.4)+lab(98,y1-36,'A',C.navy,'middle',15)+lab(302,y1-36,'A',C.navy,'middle',15);
 o+=lab(200,176,'the cutting plane line steps to pass through different features',C.slate,'middle',12);
 return F('STEPPED SECTION',o,'Stepped section = a section where the cutting plane changes level (steps) to show several features at once','Arrows show the viewing direction');});

// ---------- PARTIAL SECTION: a small broken-out area shows the inside; the rest stays as an outside view ----------
G(['partial section','part section','partial cut'],function(){
 var h=X.nid('h'),cid=X.nid('c'),bx=110,by=70,bw=180,bh=80;
 var brk='M156 '+by+' C160 84 150 92 158 100 C166 108 160 116 170 120 C182 126 196 112 210 118 C224 124 232 112 240 108 C250 102 246 86 252 '+by;
 var o='<defs><clipPath id="'+cid+'"><path d="'+brk+' Z"/></clipPath></defs>';
 o+=rc(bx,by,bw,bh,'#dbeafe',C.navy,{w:2.4})+rc(186,by,28,bh,null,C.navy,{w:1.5,d:'4 3'});
 o+=X.pat(h)+'<rect x="'+bx+'" y="'+by+'" width="'+bw+'" height="'+bh+'" fill="url(#'+h+')" clip-path="url(#'+cid+')"/>';
 o+='<g clip-path="url(#'+cid+')">'+rc(186,by-2,28,90,'#fff',null)+'</g>'+ln(186,by,186,123,C.navy,2.4)+ln(214,by,214,123,C.navy,2.4);
 o+=pth(brk,null,C.navy,1.6)+rc(bx,by,bw,bh,null,C.navy,{w:2.4});
 o+=ar(150,176,166,128,C.red,2.2)+lab(100,192,'cut part (hatched)',C.red,'start',12)+ar(262,176,262,154,C.slate,2.2)+lab(262,192,'not cut',C.slate,'middle',12)+lab(306,116,'thin freehand\nbreak line',C.slate,'start',11)+ar(304,112,252,104,C.slate,1.4);
 return F('PARTIAL SECTION',o,'Partial section = only a small part is cut away to show the inside','A thin wavy line shows where the cut stops');});

// ---------- AUXILIARY VIEWS ----------
function auxFig(poly,a0,a1,W,labBase,labNew,title,course,not){
 var dx=a1[0]-a0[0],dy=a1[1]-a0[1],L=Math.sqrt(dx*dx+dy*dy),nv=[dy/L,-dx/L];
 function at(q,t){return [q[0]+nv[0]*t,q[1]+nv[1]*t];}
 var q=[at(a0,20),at(a1,20),at(a1,20+W),at(a0,20+W)],o=pg(P(poly),'#dbeafe',C.navy,2.2)+ln(a0[0],a0[1],a1[0],a1[1],C.red,3.2)+ln(a0[0],a0[1],q[0][0],q[0][1],C.mut,1.3,'5 3')+ln(a1[0],a1[1],q[1][0],q[1][1],C.mut,1.3,'5 3');
 o+=pg(P(q),'#93c5fd',C.navy,2.4);
 var rm=[(q[1][0]+q[2][0])/2,(q[1][1]+q[2][1])/2];
 o+=lab(labBase.x,labBase.y,labBase.t,C.slate,'middle',12);
 o+=lab(216,64,labNew[0],C.blue,'start',13)+(labNew[1]?lab(216,80,labNew[1],C.blue,'start',13):'');
 o+=lab(216,112,'projection lines at',C.slate,'start',12)+lab(216,127,'90° to the slope',C.slate,'start',12);
 o+=lab(216,156,'new view looks',C.red,'start',12)+lab(216,171,'straight at the slope',C.red,'start',12)+ar(262,146,rm[0]+6,rm[1]+4,C.red,2);
 return F(title,o,course,not);}
G(['auxiliary elevation'],function(){
 return auxFig([[44,176],[148,176],[148,150],[112,124],[44,124]],[112,124],[148,150],36,{x:96,y:194,t:'PLAN (given view)'},['AUXILIARY','ELEVATION'],'AUXILIARY ELEVATION','Auxiliary elevation = a new view projected from the plan onto a sloping face','Heights are taken from the elevation');});
G(['auxiliary plan'],function(){
 return auxFig([[44,184],[150,184],[150,150],[98,128],[44,128]],[98,128],[150,150],34,{x:96,y:198,t:'ELEVATION (given view)'},['AUXILIARY','PLAN'],'AUXILIARY PLAN','Auxiliary plan = a new view projected from the elevation onto a sloping face','Widths are taken from the plan');});
G(['auxiliary view'],function(){
 return auxFig([[44,178],[150,178],[150,150],[104,126],[44,126]],[104,126],[150,150],34,{x:96,y:196,t:'given view'},['AUXILIARY','VIEW'],'AUXILIARY VIEW','Auxiliary view = what the whole object looks like when projected at right angles from the sloping face','The projection lines are at 90° to the slope');});

// ---------- TRUE SHAPE: foreshortened on the front, full size when you look straight at it ----------
G(['true shape'],function(){
 var a0=[90,114],a1=[150,148],poly=[[44,184],[150,184],[150,148],[90,114],[44,114]];
 var dx=a1[0]-a0[0],dy=a1[1]-a0[1],L=Math.sqrt(dx*dx+dy*dy),nv=[dy/L,-dx/L];
 function at(q,t){return [q[0]+nv[0]*t,q[1]+nv[1]*t];}
 var q=[at(a0,20),at(a1,20),at(a1,66),at(a0,66)];
 var o=pg(P(poly),'#dbeafe',C.navy,2.2)+ln(a0[0],a0[1],a1[0],a1[1],C.red,3.4)+ln(a0[0],a0[1],q[0][0],q[0][1],C.mut,1.3,'5 3')+ln(a1[0],a1[1],q[1][0],q[1][1],C.mut,1.3,'5 3')+pg(P(q),'#93c5fd',C.navy,2.4);
 o+=lab(24,88,'sloping face',C.red,'start',12)+lab(24,103,'looks shorter',C.red,'start',12)
  +lab(216,66,'TRUE SHAPE',C.blue,'start',14)+lab(216,82,'(real size)',C.blue,'start',12)+ar(212,70,q[2][0]+4,q[2][1]+2,C.blue,1.6)
  +lab(216,122,'projection lines',C.slate,'start',12)+lab(216,137,'at 90° to the slope',C.slate,'start',12)
  +lab(96,200,'given view',C.slate,'middle',12);
 return F('TRUE SHAPE',o,'True shape = the real size and shape of a face, seen by looking straight at it','A sloping face looks smaller from the front');});

// ---------- WEB (RIB): thin triangular ribs join a plate to a wall ----------
G(['web (rib)'],function(){
 var p=iso(150,106,1),W=96,D=56,t=7,H=44,wt=7,o='';
 o+=box3(p,0,0,0,W,D,t,'#dbeafe','#93c5fd','#60a5fa',2);
 o+=box3(p,0,0,t,W,wt,H,'#dbeafe','#93c5fd','#60a5fa',2);
 [10,44,78].forEach(function(x0){var rt=6,y0=wt,L=34,hh=34,z0=t;
  var side=P([p(x0+rt,y0,z0),p(x0+rt,y0+L,z0),p(x0+rt,y0,z0+hh)]),slope=P([p(x0,y0,z0+hh),p(x0+rt,y0,z0+hh),p(x0+rt,y0+L,z0),p(x0,y0+L,z0)]);
  o+=pg(slope,'#dbeafe',C.navy,1.8)+pg(side,'#2563eb',C.navy,1.8);});
 var tp=p(84,24,26);
 o+=lab(262,78,'web (rib)',C.red,'start',14)+ar(258,82,tp[0]+6,tp[1]-2,C.red,2)+lab(262,128,'wall',C.slate,'start',12)+lab(262,160,'plate',C.slate,'start',12);
 return F('WEB (RIB)',o,'Web (rib) = a thin wall added to a part to make it stiffer without using much extra material','Common in moulded plastic parts');});

// ---------- PRODUCTION GRAPHIC(S): a drawing sheet with views, dimensions and a title block ----------
function prodFig(title,course,not){
 var o=rc(28,52,344,142,'#fff',C.navy,{w:2.2})+rc(34,58,332,130,null,C.mut,{w:1});
 var fx=64,fy=110;
 o+=pg(P([[fx,fy],[fx+80,fy],[fx+80,fy+22],[fx+36,fy+22],[fx+36,fy+50],[fx,fy+50]]),'#dbeafe',C.navy,2)
  +pg(P([[fx,fy-44],[fx+80,fy-44],[fx+80,fy-8],[fx,fy-8]]),'#dbeafe',C.navy,2)+ln(fx+36,fy-44,fx+36,fy-8,C.navy,1.8,'5 4')
  +pg(P([[fx+112,fy],[fx+146,fy],[fx+146,fy+50],[fx+112,fy+50]]),'#dbeafe',C.navy,2)+ln(fx+112,fy+22,fx+146,fy+22,C.navy,2)
  +ln(fx,fy-8,fx,fy,C.mut,1,'3 3')+ln(fx+80,fy-8,fx+80,fy,C.mut,1,'3 3')+ln(fx+80,fy+11,fx+112,fy+11,C.mut,1,'3 3');
 o+=dar(fx,fy+66,fx+80,fy+66,C.red,1.4)+ln(fx,fy+52,fx,fy+70,C.red,1)+ln(fx+80,fy+24,fx+80,fy+70,C.red,1)+lab(fx+40,fy+62,'80',C.red,'middle',11)
  +dar(fx-14,fy,fx-14,fy+50,C.red,1.4)+ln(fx-17,fy,fx-2,fy,C.red,1)+ln(fx-17,fy+50,fx-2,fy+50,C.red,1)+'<text x="'+(fx-19)+'" y="'+(fy+25)+'" transform="rotate(-90 '+(fx-19)+' '+(fy+25)+')" text-anchor="middle" font-size="11" font-weight="800" fill="'+C.red+'">50</text>';
 o+=rc(236,152,130,36,'#f8fafc',C.navy,{w:1.6})+ln(236,164,366,164,C.navy,1)+ln(300,164,300,188,C.navy,1)+lab(242,161,'TITLE: BRACKET',C.navy,'start',9)+lab(242,178,'SCALE 1:1',C.slate,'start',9)+lab(306,178,'DATE / A3',C.slate,'start',9);
 o+=lab(300,96,'views +\ndimensions +\ntitle block',C.blue,'middle',12);
 return F(title,o,course,not);}
G(['production graphic'],function(){return prodFig('PRODUCTION GRAPHIC','Production graphic = a technical drawing with everything needed to make a product','Views, dimensions and a title block');});
G(['production graphics'],function(){return prodFig('PRODUCTION GRAPHICS','Production graphics = drawings that give the information needed to make a product','Views, dimensions and a title block');});

// ---------- PUBLICATION: a multi-page document such as a magazine ----------
G(['publication'],function(){
 var o='',i;
 o+=rc(76,68,116,118,'#e2e8f0',C.navy,{w:1.6})+rc(70,62,116,118,'#cbd5e1',C.navy,{w:1.6});
 o+=rc(60,56,138,122,'#fff',C.navy,{w:2.2})+rc(198,56,138,122,'#fff',C.navy,{w:2.2});
 o+=rc(60,56,138,20,C.blue,C.navy,{w:2.2})+lab(129,71,'MAGAZINE',C.paper,'middle',12);
 o+=rc(68,84,122,50,'#bfdbfe',C.navy,{w:1.4})+pg(P([[68,134],[100,104],[124,124],[146,96],[190,134]]),'#60a5fa',C.navy,1.4)+ci(166,98,7,'#fde047',C.navy,1.4);
 for(i=0;i<3;i++)o+=rc(68,142+i*10,122-(i==2?40:0),4,C.mut,null,{r:2});
 o+=lab(129,174,'page 2',C.slate,'middle',10);
 o+=rc(208,64,56,8,C.navy,null,{r:2});
 for(i=0;i<5;i++){o+=rc(208,80+i*10,56,4,C.mut,null,{r:2})+rc(272,80+i*10,56,4,C.mut,null,{r:2});}
 o+=rc(208,132,120,30,'#fde68a',C.navy,{w:1.4})+lab(268,152,'pull quote',C.navy,'middle',11);
 o+=lab(267,174,'page 3',C.slate,'middle',10);
 o+=lab(200,196,'many pages in one document',C.blue,'middle',12);
 return F('PUBLICATION',o,'Publication = a multi-page DTP document such as a magazine, brochure or book','Made in desktop publishing (DTP) software');});
})();
