(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,F=X.frame,def=X.def,box=X.box;
function el(cx,cy,rx,ry,f,s,w,d){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||1.8)+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';}
function pth(d,f,s,w,dash){return '<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||1.8)+'" stroke-linejoin="round" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';}
function lab(x,y,t,c,a,s){return tx(x,y,t,{a:a||'middle',s:s||13,w:800,c:c||C.navy});}
function pts(a){return a.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' ');}
function rt(x,y,s,dx,dy){dx=dx||1;dy=dy||1;return pth('M'+(x+dx*s)+' '+y+' L'+(x+dx*s)+' '+(y+dy*s)+' L'+x+' '+(y+dy*s),null,C.red,1.8);}
function iso(cx,cy,a){var dx=a*0.866,dy=a*0.5;return {F:[cx,cy-a+2*dy],A:[-dx,-dy],B:[dx,-dy],D:[0,a],dx:dx,dy:dy};}
function P3(g,s,t,u){return [g.F[0]+s*g.A[0]+t*g.B[0]+u*g.D[0],g.F[1]+s*g.A[1]+t*g.B[1]+u*g.D[1]];}
// ---------- SOLIDS ----------
def(['cylinder'],function(){var cx=200,rx=54,ry=17,y0=62,h=68;
 var o=pth('M'+(cx-rx)+' '+y0+' L'+(cx-rx)+' '+(y0+h)+' A'+rx+' '+ry+' 0 0 0 '+(cx+rx)+' '+(y0+h)+' L'+(cx+rx)+' '+y0,'#bfdbfe',C.navy,2)+el(cx,y0,rx,ry,'#dbeafe',C.navy,2)+pth('M'+(cx-rx)+' '+(y0+h)+' A'+rx+' '+ry+' 0 0 1 '+(cx+rx)+' '+(y0+h),null,C.mut,1.5,'4 3');
 o+=ar(300,70,cx+22,y0-2,C.red)+lab(304,68,'flat circular end',C.red,'start',12)+ar(312,112,cx+rx,112,C.red)+lab(316,116,'curved side',C.red,'start',12)+ar(300,y0+h+14,cx+30,y0+h+ry-2,C.red)+lab(304,y0+h+18,'flat circular end',C.red,'start',12);
 return F('CYLINDER',o,'Cylinder = a solid with two equal circular ends and one curved side','Think of a tin can');});
def(['cone'],function(){var cx=200,rx=56,ry=17,by=140;
 var o=pth('M'+cx+' 56 L'+(cx-rx)+' '+by+' A'+rx+' '+ry+' 0 0 0 '+(cx+rx)+' '+by+' Z','#bfdbfe',C.navy,2)+pth('M'+(cx-rx)+' '+by+' A'+rx+' '+ry+' 0 0 1 '+(cx+rx)+' '+by,null,C.mut,1.5,'4 3')+ci(cx,56,4,C.red);
 o+=ar(270,60,cx+8,56,C.red)+lab(274,64,'apex (point)',C.red,'start',12)+ar(312,150,cx+rx-4,146,C.red)+lab(316,150,'circular base',C.red,'start',12)+ar(112,112,cx-30,102,C.red)+lab(108,118,'slant side',C.red,'end',12);
 return F('CONE',o,'Cone = a solid with a circular base that narrows to a point (apex)','Like a party hat');});
def(['pyramid'],function(){var A=[130,142],B=[200,164],Cc=[270,142],D=[200,120],T=[200,56];
 var o=pg(pts([A,B,T]),'#dbeafe',C.navy,2)+pg(pts([B,Cc,T]),'#93c5fd',C.navy,2)+ln(A[0],A[1],D[0],D[1],C.mut,1.5,'4 3')+ln(D[0],D[1],Cc[0],Cc[1],C.mut,1.5,'4 3')+ln(D[0],D[1],T[0],T[1],C.mut,1.5,'4 3')+ci(T[0],T[1],4,C.red);
 o+=ar(296,62,T[0]+8,T[1]+4,C.red)+lab(300,66,'apex',C.red,'start',12)+ar(304,160,Cc[0]-4,148,C.red)+lab(308,168,'square base',C.red,'start',12)+ar(104,104,T[0]-26,98,C.red)+lab(96,108,'triangular faces',C.red,'end',11);
 return F('PYRAMID',o,'Pyramid = a solid with a flat base and triangular sides that meet at an apex','This one has a square base');});
function prismShape(){var f=[[110,152],[190,152],[150,100]],dx=70,dy=-26;
 var b=f.map(function(p){return [p[0]+dx,p[1]+dy];});
 return pg(pts([f[0],f[2],b[2],b[0]]),'#bfdbfe',C.navy,2)+pg(pts([f[1],b[1],b[2],f[2]]),'#93c5fd',C.navy,2)+pg(pts(f),'#dbeafe',C.navy,2.4);}
def(['prism','right prism'],function(){var o=prismShape();
 o+=ar(76,100,126,128,C.red)+lab(72,96,'end shape',C.red,'end',12)+ar(298,76,236,88,C.red)+lab(302,76,'same shape',C.red,'start',12)+lab(302,91,'at other end',C.red,'start',12)+ar(298,140,252,132,C.red)+lab(302,144,'flat sides',C.red,'start',12);
 return F('PRISM',o,'Prism = a solid with two identical ends joined by flat sides','Right prism: the sides are at 90° to the ends');});
def(['sphere'],function(){var id=X.nid('sp'),cx=220,cy=116,r=54;
 var o='<defs><radialGradient id="'+id+'" cx="36%" cy="32%" r="70%"><stop offset="0" stop-color="#eff6ff"/><stop offset="1" stop-color="#60a5fa"/></radialGradient></defs>'+ci(cx,cy,r,'url(#'+id+')',C.navy,2)+pth('M'+(cx-r)+' '+cy+' A'+r+' 16 0 0 0 '+(cx+r)+' '+cy,null,C.slate,1.4,'4 3')+ln(cx,cy,cx+r,cy,C.red,2.5)+ci(cx,cy,4,C.red);
 o+=lab(cx+r/2+4,cy-8,'radius',C.red,'middle',12)+ar(130,92,cx-6,cy-4,C.red)+lab(126,92,'centre',C.red,'end',12);
 return F('SPHERE',o,'Sphere = a perfectly round solid. Every point on the surface is the same distance from the centre','Like a ball');});

// ---------- CURVES ----------
def(['ellipse'],function(){var cx=190,cy=118,a=80,b=40,c=Math.sqrt(a*a-b*b);
 var o=el(cx,cy,a,b,'#dbeafe',C.navy,2.2)+ln(cx-a-10,cy,cx+a+10,cy,C.blue,1.3,'6 3')+ln(cx,cy-b-10,cx,cy+b+10,C.blue,1.3,'6 3')+ci(cx-c,cy,4.5,C.red)+ci(cx+c,cy,4.5,C.red);
 o+=lab(cx+a+16,cy+4,'major axis',C.blue,'start',12)+lab(cx+8,cy-b-14,'minor axis',C.blue,'start',12)+lab(cx-c,cy+b+18,'focus',C.red,'middle',12)+lab(cx+c,cy+b+18,'focus',C.red,'middle',12)+ln(cx-c,cy+6,cx-c,cy+b+4,C.red,1.2)+ln(cx+c,cy+6,cx+c,cy+b+4,C.red,1.2);
 return F('ELLIPSE',o,'Ellipse = a stretched circle (an oval) with two foci','Foci (plural of focus) = the two special points inside');});
def(['parabola'],function(){var pt=[],i;for(i=-6;i<=6;i++){var x=i*14,y=x*x/90;pt.push([200+x,60+y]);}
 var d='M'+pt.map(function(p){return p[0]+' '+p[1];}).join(' L');
 var o=pth(d,null,C.navy,2.4)+ln(200,52,200,172,C.mut,1.3,'6 3')+ci(200,60,4,C.red)+ci(200,60+22.5,4,C.green)+lab(214,56,'vertex',C.red,'start',12)+lab(208,87,'focus',C.green,'start',11)+lab(190,172,'axis',C.blue,'end',12);
 return F('PARABOLA',o,'Parabola = a U-shaped curve with a vertex, an axis and a focus','Like the path of a thrown ball');});
def(['hyperbola'],function(){var L=[],R=[],i;for(i=-5;i<=5;i++){var y=i*11,x=26*Math.sqrt(1+y*y/1400)*1+22;L.push([200-x,112+y]);R.push([200+x,112+y]);}
 var f=function(p){return 'M'+p.map(function(q){return q[0].toFixed(1)+' '+q[1].toFixed(1);}).join(' L');};
 var o=ln(110,50,290,176,C.mut,1.3,'6 3')+ln(110,176,290,50,C.mut,1.3,'6 3')+pth(f(L),null,C.navy,2.4)+pth(f(R),null,C.navy,2.4)+ci(200,113,3,C.navy)+lab(200,92,'centre',C.slate,'middle',11)+lab(318,62,'asymptote',C.blue,'start',12)+lab(70,120,'branch',C.red,'middle',12)+lab(330,120,'branch',C.red,'middle',12);
 return F('HYPERBOLA',o,'Hyperbola = a curve with two separate open branches','The dashed lines (asymptotes) are never quite reached');});
def(['helix'],function(){var cx=190,rx=42,ry=11,y0=146,pitch=22,n=3,i,segs=[],cur=[];
 for(i=0;i<=n*48;i++){var t=i/48*2*Math.PI,x=cx+rx*Math.cos(t),y=y0-pitch*(t/(2*Math.PI))+ry*Math.sin(t),bb=Math.sin(t)<0;
  if(cur.length&&cur[cur.length-1].b!==bb){segs.push(cur);cur=[cur[cur.length-1]];}cur.push({x:x,y:y,b:bb});}
 segs.push(cur);var o='';
 segs.forEach(function(sg){var b=sg[sg.length-1].b,dd='M'+sg.map(function(q){return q.x.toFixed(1)+' '+q.y.toFixed(1);}).join(' L');o+=pth(dd,null,b?C.mut:C.navy,b?1.6:2.8,b?'4 3':null);});
 o+=ln(cx+rx+20,y0,cx+rx+20,y0-pitch,C.red,2)+ln(cx+rx+14,y0,cx+rx+26,y0,C.red,2)+ln(cx+rx+14,y0-pitch,cx+rx+26,y0-pitch,C.red,2)+lab(cx+rx+32,y0-pitch/2+4,'pitch',C.red,'start',12)+lab(cx-rx-14,y0-50,'solid line = front',C.navy,'end',12)+lab(cx-rx-14,y0-34,'dashed = back',C.slate,'end',12);
 return F('HELIX',o,'Helix = a curve that winds around a cylinder, such as a spring or screw thread','Pitch = height of one turn. Not a flat spiral');});
def(['locus'],function(){var cx=170,cy=116,r=46,o=ci(cx,cy,r,'#eff6ff',C.blue,2.2)+ci(cx,cy,4.5,C.red);
 [30,120,215,300].forEach(function(a){var t=a*Math.PI/180;o+=ci(cx+r*Math.cos(t),cy+r*Math.sin(t),4.5,C.navy);});
 o+=ln(cx,cy,cx+r*Math.cos(-0.5236),cy+r*Math.sin(-0.5236),C.red,2)+ar(100,150,cx-8,cy+6,C.red)+lab(96,154,'fixed point',C.red,'end',12)+lab(cx+r+16,cy-14,'moving point',C.navy,'start',12)+lab(cx+r+16,cy+1,'always the same',C.slate,'start',12)+lab(cx+r+16,cy+16,'distance away',C.slate,'start',12);
 return F('LOCUS',o,'Locus = the path a point makes when it follows a rule','Here the rule is: stay the same distance from one point. The path is a circle');});
def(['involute'],function(){var r=14,i,P=[],T=4.2;for(i=0;i<=70;i++){var t=i/70*T;P.push([r*(Math.cos(t)+t*Math.sin(t)),r*(Math.sin(t)-t*Math.cos(t))]);}
 var xs=P.map(function(p){return p[0];}),ys=P.map(function(p){return p[1];}),mnx=Math.min.apply(0,xs.concat([-r])),mxx=Math.max.apply(0,xs),mny=Math.min.apply(0,ys.concat([-r])),mxy=Math.max.apply(0,ys.concat([r]));
 var k=Math.min(220/(mxx-mnx),112/(mxy-mny)),ox=100-mnx*k,oy=62-mny*k;function X2(p){return [ox+p[0]*k,oy+p[1]*k];}
 var d='M'+P.map(function(p){var q=X2(p);return q[0].toFixed(1)+' '+q[1].toFixed(1);}).join(' L');
 var c0=X2([0,0]),t0=3.1,ex=X2([r*(Math.cos(t0)+t0*Math.sin(t0)),r*(Math.sin(t0)-t0*Math.cos(t0))]),tp=X2([r*Math.cos(t0),r*Math.sin(t0)]);
 var o=pth(d,null,C.navy,2.4)+ci(c0[0],c0[1],r*k,'#dbeafe',C.blue,2)+ln(tp[0],tp[1],ex[0],ex[1],C.red,2,'5 3')+ci(ex[0],ex[1],4.5,C.red)+lab(c0[0]-r*k-6,c0[1]+4,'base circle',C.blue,'end',11)+ar(ex[0]+60,ex[1]+8,ex[0]+6,ex[1]+2,C.red)+lab(ex[0]+64,ex[1]+14,'taut string',C.red,'start',12);
 return F('INVOLUTE',o,'Involute = the curve traced by the end of a string as it unwinds from a circle','Used for the tooth shape of gears');});
def(['tangent'],function(){var cx=180,cy=120,r=36,a=-0.9,px=cx+r*Math.cos(a),py=cy+r*Math.sin(a),nx=-Math.sin(a),ny=Math.cos(a);
 var o=ci(cx,cy,r,'#eff6ff',C.navy,2.2)+ln(px-nx*62,py-ny*62,px+nx*62,py+ny*62,C.blue,2.6)+ln(cx,cy,px,py,C.slate,1.8)+ci(cx,cy,3.5,C.navy)+ci(px,py,4.5,C.red)
 +lab(px+nx*62+8,py+ny*62+4,'tangent line',C.blue,'start',12)+ar(cx-50,cy+34,cx-4,cy-4,C.slate,1.6)+lab(cx-54,cy+38,'radius',C.slate,'end',12)+ar(px+60,py-14,px+7,py-2,C.red)+lab(px+64,py-12,'touches at',C.red,'start',12)+lab(px+64,py+3,'one point only',C.red,'start',12);
 return F('TANGENT',o,'Tangent = a straight line that touches a curve at one point only','It meets the radius at 90°');});

// ---------- DIMENSIONS ----------
function dimH(x1,x2,y,t,c){c=c||C.red;return ln(x1,y-6,x1,y+6,c,1.6)+ln(x2,y-6,x2,y+6,c,1.6)+dar(x1,y,x2,y,c)+lab((x1+x2)/2,y-6,t,c,'middle',13);}
def(['linear dimension'],function(){var o=rc(120,70,160,60,'#dbeafe',C.navy,{w:2.2})+ln(120,132,120,160,C.slate,1.2)+ln(280,132,280,160,C.slate,1.2)+dar(120,152,280,152,C.red)+lab(200,146,'120',C.red,'middle',14)+ln(282,70,324,70,C.slate,1.2)+ln(282,130,324,130,C.slate,1.2)+dar(316,70,316,130,C.red)+'<text x="306" y="100" transform="rotate(-90 306 100)" text-anchor="middle" font-size="14" font-weight="800" fill="'+C.red+'">60</text>';
 return F('LINEAR DIMENSION',o,'Linear dimension = the length of a straight edge, in mm','Extension lines + dimension line with arrows + number');});
def(['radial dimension'],function(){var cx=190,cy=112,r=48,o=ci(cx,cy,r,'#dbeafe',C.navy,2.2)+ci(cx,cy,3,C.navy)+ln(cx,cy,cx+r*0.707,cy-r*0.707,C.red,2)+ar(cx+r*0.35,cy-r*0.35,cx+r*0.707,cy-r*0.707,C.red,2)+ln(cx+r*0.707,cy-r*0.707,cx+r*0.707+36,cy-r*0.707,C.red,2)+lab(cx+r*0.707+40,cy-r*0.707+5,'R30',C.red,'start',15);
 return F('RADIAL DIMENSION',o,'Radial dimension = the radius of an arc or circle. It starts with R','Radius = centre to edge');});
def(['diametric dimension'],function(){var cx=190,cy=112,r=48,o=ci(cx,cy,r,'#dbeafe',C.navy,2.2)+ln(cx-r-14,cy,cx+r+14,cy,C.red,2)+ar(cx-8,cy,cx-r,cy,C.red,2)+ar(cx+8,cy,cx+r,cy,C.red,2)+lab(cx,cy-8,'Ø60',C.red,'middle',15);
 return F('DIAMETRIC DIMENSION',o,'Diametric dimension = the diameter of a circle. It starts with Ø','Diameter = all the way across, through the centre');});
def(['angular dimension'],function(){var ox=120,oy=156,L=150,a=40*Math.PI/180,o=ln(ox,oy,ox+L,oy,C.navy,2.6)+ln(ox,oy,ox+L*Math.cos(a),oy-L*Math.sin(a),C.navy,2.6)+pth('M'+(ox+90)+' '+oy+' A90 90 0 0 0 '+(ox+90*Math.cos(a))+' '+(oy-90*Math.sin(a)),null,C.red,2)+lab(ox+104,oy-26,'40°',C.red,'start',15);
 return F('ANGULAR DIMENSION',o,'Angular dimension = the size of an angle, in degrees (°)','The arc goes between the two lines');});
// ---------- SCALE ----------
function scaleDiag(t,l,k,note,cap){var w=70*k,h=36*k;return F(t,rc(50,112-18,70,36,'#dbeafe',C.navy,{w:2})+lab(85,172,'real object',C.slate,'middle',12)+ar(140,112,196,112,C.red)+lab(168,100,l,C.red,'middle',14)+rc(215+(120-w)/2,112-h/2,w,h,'#93c5fd',C.navy,{w:2})+lab(275,172,'drawing',C.slate,'middle',12),cap,note);}
def(['full-size scale'],function(){return scaleDiag('FULL-SIZE SCALE','1:1',1,'1 mm on the drawing = 1 mm real','Full-size = same size as the real object');});
def(['reduction scale'],function(){return scaleDiag('REDUCTION SCALE','1:2',0.5,'1 mm on the drawing = 2 mm real','Reduction = the drawing is smaller than the real object');});
def(['enlargement scale'],function(){return scaleDiag('ENLARGEMENT SCALE','2:1',2,'2 mm on the drawing = 1 mm real','Enlargement = the drawing is bigger than the real object');});
// ---------- SECTIONS ----------
function cylBlock(x,y,w,h,fill){return rc(x,y,w,h,fill||'#dbeafe',C.navy,{w:2.2});}
def(['break line'],function(){var L='M196 86 L206 104 L194 122 L206 140 L196 150',R='M214 86 L224 104 L212 122 L224 140 L214 150';
 var o='<rect x="60" y="92" width="136" height="44" fill="#dbeafe"/><rect x="214" y="92" width="126" height="44" fill="#dbeafe"/>'+ln(60,92,198,92,C.navy,2.2)+ln(60,136,198,136,C.navy,2.2)+ln(60,92,60,136,C.navy,2.2)+ln(214,92,340,92,C.navy,2.2)+ln(214,136,340,136,C.navy,2.2)+ln(340,92,340,136,C.navy,2.2)
 +pth('M199 92 L206 104 L194 122 L202 136',null,C.navy,2.4)+pth('M213 92 L220 104 L208 122 L216 136',null,C.navy,2.4)
 +ar(270,66,226,100,C.red)+lab(276,64,'break line',C.red,'start',13)+lab(200,168,'the middle of a long object is not drawn',C.slate,'middle',12);
 return F('BREAK LINE',o,'Break line = a zig-zag line showing part of a long object is left out','The real length is written in the dimension');});
function hatchRect(id,x,y,w,h){return X.pat(id)+rc(x,y,w,h,'url(#'+id+')',C.navy,{w:2});}
def(['full section','cross-section'],function(){var h=X.nid('h'),o=X.pat(h)+rc(110,76,180,70,'url(#'+h+')',C.navy,{w:2.2})+rc(170,96,60,30,'#fff',C.navy,{w:2.2})+ln(90,111,310,111,C.red,2,'12 3 3 3')+lab(86,115,'A',C.red,'end',14)+lab(314,115,'A',C.red,'start',14);
 return F('FULL SECTION',o,'Full section = the object is cut all the way through and the cut face is hatched','Cut face = diagonal hatching lines');});
def(['partial section','part section','partial cut'],function(){var h=X.nid('h'),o=rc(110,76,180,70,'#dbeafe',C.navy,{w:2.2})+X.pat(h)+rc(110,76,80,70,'url(#'+h+')',C.navy,{w:2.2})+rc(138,96,24,30,'#fff',C.navy,{w:2.2})+pth('M190 76 Q198 92 188 106 Q198 122 190 146',null,C.navy,2.2)+rc(240,96,24,30,null,C.navy,{w:1.5,d:'4 3'})
 +ar(150,170,150,148,C.red)+lab(156,176,'cut part (hatched)',C.red,'start',12)+ar(262,170,262,148,C.slate)+lab(268,176,'not cut',C.slate,'start',12);
 return F('PARTIAL SECTION',o,'Partial section = only a small part is cut away to show the inside','A wavy line shows where the cut stops');});
def(['revolved section'],function(){var h=X.nid('h'),o=pg('70,100 330,100 330,130 70,130','#dbeafe',C.navy,2.2)+ci(200,115,26,'#fff',C.navy,2)+X.pat(h)+ci(200,115,26,'url(#'+h+')',C.navy,2.2)+lab(200,162,'section turned 90° and drawn on the view',C.red,'middle',12);
 return F('REVOLVED SECTION',o,'Revolved section = the cut shape is turned through 90° and drawn on the view itself','No extra view is needed');});
def(['cut-away'],function(){var g=iso(170,126,54),o=box(170,126,54,'#dbeafe','#93c5fd','#3b82f6')+pg(pts([P3(g,0.45,0.45,-0.02),P3(g,1.02,0.45,-0.02),P3(g,1.02,1.02,-0.02),P3(g,0.45,1.02,-0.02)]),'#1e3a8a',C.navy,1.8)+ar(290,100,236,106,C.red)+lab(294,98,'a corner is',C.red,'start',12)+lab(294,113,'cut away to',C.red,'start',12)+lab(294,128,'show the inside',C.red,'start',12);
 return F('CUT-AWAY',o,'Cut-away = part of the outside is removed in the picture to show what is inside','Used in exploded and technical views');});
// ---------- PROJECTION ----------
function view(x,y,w,h,t,c){return rc(x,y,w,h,c||'#dbeafe',C.navy,{w:2})+lab(x+w/2,y+h/2+5,t,C.navy,'middle',13);}
def(['first-angle projection'],function(){
 var o=view(70,60,90,52,'Elevation')+view(70,120,90,40,'Plan')+view(176,60,52,52,'End')+lab(250,92,'END elevation',C.red,'start',12)+lab(250,107,'is on the',C.red,'start',12)+lab(250,122,'OPPOSITE side',C.red,'start',12)+ar(246,90,230,86,C.red)
 +lab(70,176,'Plan goes BELOW the elevation',C.blue,'start',12);
 return F('FIRST-ANGLE PROJECTION',o,'First-angle projection = plan below the elevation, end elevation on the opposite side','Scottish courses use third-angle (BS 8888), not this');});
def(['projection symbol'],function(){var d='10 3 3 3',o=ci(100,112,52,'#fff',C.navy,2.2)+ci(100,112,29,'#fff',C.navy,2.2)
 +pg('184,82 284,60 284,164 184,142','#fff',C.navy,2.2)
 +ln(36,112,300,112,C.navy,1.3,d)+ln(100,54,100,170,C.navy,1.3,d)
 +lab(346,96,'Third Angle',C.slate,'middle',11)+lab(346,110,'Projection',C.slate,'middle',11)+lab(346,124,'Symbol',C.slate,'middle',11);
 return F('THIRD-ANGLE PROJECTION SYMBOL',o,'Third-angle symbol = the end view (two circles) on the left of the side view of a cone whose narrow end faces the circles','Put it in the title block of a third-angle drawing');});
// ---------- TITLE BLOCK ----------
def(['title block'],function(){var o=rc(40,64,320,106,'#fff',C.navy,{w:2.2})+rc(200,110,160,60,'#eff6ff',C.navy,{w:2.2})+ln(200,138,360,138,C.navy,1.4)+ln(280,138,280,170,C.navy,1.4)
 +lab(110,122,'drawing area',C.slate,'middle',13)+lab(280,129,'Pencil case',C.navy,'middle',12)+lab(240,152,'Scale',C.red,'middle',11)+lab(240,165,'1:2',C.navy,'middle',11)+lab(320,152,'Date',C.red,'middle',11)+lab(320,165,'15/11/26',C.navy,'middle',11)+ar(310,60,300,108,C.red)+lab(316,62,'title block',C.red,'start',13);
 return F('TITLE BLOCK',o,'Title block = a box in the corner of a drawing with its name, scale and date','Usually bottom right');});

// ---------- PICTORIAL / VIEWS ----------
function prism2(base,h,top,sideA,sideB,edge){ // base = pts array (visible corners order: left,bottom,right,back)
 return '';}
def(['perspective','perspective drawing','perspective convergence','measured perspective'],function(){var vp=[200,92],o=ln(40,92,360,92,C.blue,1.6,'6 3')+lab(352,86,'horizon',C.blue,'end',12)
 +ln(60,170,vp[0],vp[1],C.mut,1.6)+ln(340,170,vp[0],vp[1],C.mut,1.6)+ln(130,170,vp[0],vp[1],C.mut,1.2)+ln(270,170,vp[0],vp[1],C.mut,1.2)+ci(vp[0],vp[1],5,C.red)+lab(vp[0]+10,vp[1]-8,'vanishing point',C.red,'start',12);
 [[0.22,34],[0.5,22],[0.72,14]].forEach(function(p){var t=p[0],x1=60+(vp[0]-60)*t,y1=170+(vp[1]-170)*t,x2=340+(vp[0]-340)*t,y2=y1;o+=ln(x1,y1,x1,y1-p[1],C.navy,3)+ln(x2,y2,x2,y2-p[1],C.navy,3);});
 o+=lab(56,64,'same size posts:',C.slate,'start',12)+lab(56,78,'far ones look smaller',C.slate,'start',12);
 return F('PERSPECTIVE',o,'Perspective = a 3D drawing where parallel lines meet at a vanishing point','Far things look smaller, like the real view');});
function sq(x,y,s,f){return rc(x,y,s,s,f,C.navy,{w:2.2});}
def(['cabinet projection'],function(){var x=120,y=90,s=70,dx=25,dy=-25,o=pg(pts([[x,y],[x+dx,y+dy],[x+s+dx,y+dy],[x+s+dx,y+s+dy],[x+s,y+s],[x+s,y]]),'#93c5fd',C.navy,2.2)+pg(pts([[x,y],[x+dx,y+dy],[x+s+dx,y+dy],[x+s,y]]),'#bfdbfe',C.navy,2.2)+sq(x,y,s,'#dbeafe')
 +ar(262,76,x+s+dx*0.6,y+dy*0.6+8,C.red)+lab(266,64,'depth lines at 45°',C.red,'start',12)+lab(266,80,'drawn HALF length',C.red,'start',12)+lab(x+s/2,y+s+22,'front = true shape',C.slate,'middle',12);
 return F('CABINET PROJECTION',o,'Cabinet projection = a front view with the depth drawn at 45° and half-size','Looks more natural than cavalier');});
def(['cavalier projection'],function(){var x=110,y=104,s=62,dx=44,dy=-44,o=pg(pts([[x,y],[x+dx,y+dy],[x+s+dx,y+dy],[x+s+dx,y+s+dy],[x+s,y+s],[x+s,y]]),'#93c5fd',C.navy,2.2)+pg(pts([[x,y],[x+dx,y+dy],[x+s+dx,y+dy],[x+s,y]]),'#bfdbfe',C.navy,2.2)+sq(x,y,s,'#dbeafe')
 +ar(262,100,x+s+dx*0.6,y+dy*0.6+4,C.red)+lab(266,92,'depth lines at 45°',C.red,'start',12)+lab(266,108,'drawn FULL length',C.red,'start',12)+lab(x+s/2,y+s+22,'front = true shape',C.slate,'middle',12);
 return F('CAVALIER PROJECTION',o,'Cavalier projection = a front view with the depth drawn at 45° and full-size','Depth can look too long');});
def(['planometric drawing','planometric projection','planometric view'],function(){var A=[150,170],e1=[43.3,-25],e2=[-25,-43.3],h=30;
 function a(p,q){return [p[0]+q[0],p[1]+q[1]];}var B=a(A,e1),Cc=a(A,e2),D=a(B,e2);function up(p){return [p[0],p[1]-h];}
 var o=pg(pts([A,Cc,up(Cc),up(A)]),'#bfdbfe',C.navy,2.2)+pg(pts([A,B,up(B),up(A)]),'#93c5fd',C.navy,2.2)+pg(pts([up(A),up(B),up(D),up(Cc)]),'#dbeafe',C.navy,2.4)
 +ar(236,92,up(D)[0]+4,up(D)[1]+8,C.red)+lab(240,84,'top = the plan,',C.red,'start',12)+lab(240,99,'true shape kept',C.red,'start',12)+lab(240,114,'(turned 30° / 60°)',C.red,'start',12)+ar(88,138,A[0]-12,A[1]-14,C.slate)+lab(96,132,'upright edges',C.slate,'end',11)+lab(96,146,'stay vertical',C.slate,'end',12);
 return F('PLANOMETRIC',o,'Planometric = a 3D view made by tilting the plan and drawing the height straight up','The plan keeps its true shape');});
def(['auxiliary view','auxiliary elevation','auxiliary plan'],function(){var P=[[50,162],[140,162],[140,134],[96,112],[50,112]],d=[0.447,-0.894],a0=[96,112],a1=[140,134];
 function at(p,t){return [p[0]+d[0]*t,p[1]+d[1]*t];}
 var o=pg(pts(P),'#dbeafe',C.navy,2.2)+ln(a0[0],a0[1],a1[0],a1[1],C.red,3.2)+ln(a0[0],a0[1],at(a0,22)[0],at(a0,22)[1],C.mut,1.3,'5 3')+ln(a1[0],a1[1],at(a1,22)[0],at(a1,22)[1],C.mut,1.3,'5 3')+pg(pts([at(a0,22),at(a1,22),at(a1,56),at(a0,56)]),'#93c5fd',C.navy,2.4)
 +ar(214,148,at(a1,40)[0]+4,at(a1,40)[1]+8,C.red)+lab(218,144,'new view looks',C.red,'start',12)+lab(218,159,'straight at the slope',C.red,'start',12)+lab(210,90,'projection lines at',C.slate,'start',12)+lab(210,104,'90° to the slope',C.slate,'start',12);
 return F('AUXILIARY VIEW',o,'Auxiliary view = what the whole object looks like when projected at right angles from the sloping face','The projection lines are at 90° to the slope');});
def(['true shape'],function(){var o=pg('60,150 150,150 150,100 100,70 60,70','#dbeafe',C.navy,2.2)+ln(100,70,150,100,C.red,3)+lab(106,64,'sloping face',C.red,'start',12)
 +pg('230,60 330,60 330,120 230,120','#93c5fd',C.navy,2.4)+lab(280,94,'TRUE SHAPE',C.navy,'middle',13)+lab(280,142,'(looks straight at the face)',C.slate,'middle',12);
 return F('TRUE SHAPE',o,'True shape = the real size and shape of a face, seen by looking straight at it','A sloping face looks smaller from the front');});
def(['true length','foreshortening'],function(){
 function dots(x0,y0,x1,y1,c){var r='';for(var i=1;i<5;i++){var t=i/5;r+='<circle cx="'+(x0+(x1-x0)*t).toFixed(1)+'" cy="'+(y0+(y1-y0)*t).toFixed(1)+'" r="3.2" fill="#fff" stroke="'+c+'" stroke-width="2"/>';}return r;}
 var o=rc(20,52,100,98,'#eef2f7',C.slate,{w:1.5})+lab(28,66,'wall',C.slate,'start',11)+ln(10,150,130,150,C.mut,2)+ln(50,73,50,150,C.red,4)+ln(90,73,90,150,C.red,4);
 [134.6,119.2,103.7,88.3].forEach(function(y){o+=ln(50,y,90,y,C.red,2.4);});
 o+=ln(126,73,296,73,C.mut,1.3)+ln(130,150,176,150,C.mut,1.3);
 o+=ln(140,73,140,150,C.red,1.6)+ln(134,73,146,73,C.red,1.6)+ln(134,150,146,150,C.red,1.6)+lab(162,108,'about',C.red,'middle',11)+lab(162,123,'3.5 m',C.red,'middle',12);
 o+=ln(176,150,392,150,C.mut,2)+ln(300,52,300,150,C.slate,5)+lab(306,66,'wall',C.slate,'start',11);
 o+=ln(253.0,150.0,253.0,61.0,C.green,2.4,'5 4')+lab(246,100,'stood up:',C.green,'end',11)+lab(246,114,'still 4 m',C.green,'end',12);
 o+=ln(253.0,150.0,297.5,72.9,C.green,5)+dots(253.0,150.0,297.5,72.9,C.green)+pth('M271.0 150.0 A18 18 0 0 0 262.0 134.4',null,C.navy,2)+lab(283,145,'60°',C.navy,'middle',10);
 o+=pth('M295.5 62.8 A97 97 0 0 0 263.1 53.5',null,C.slate,2.2)+'<polygon points="254.2,52.6 263.6,49.1 262.7,58.0" fill="'+C.slate+'"/>';
 o+=lab(70,172,'Elevation (front):',C.red,'middle',12)+lab(70,188,'looks shorter',C.red,'middle',13)
  +lab(276,172,'End elevation (side):',C.green,'middle',12)+lab(276,188,'TRUE LENGTH: 4 m',C.green,'middle',13);
 return F('TRUE LENGTH',o,'True length = the real length of a line. A line not parallel to the view looks shorter.','Foreshortened = looks shorter than it really is');});

function cyl2(x,y,w,h,f){return rc(x,y,w,h,f||'#dbeafe',C.navy,{w:2.2});}
def(['intersection','interpenetration','line of intersection','intersecting surfaces','intersect'],function(){
 var o=cyl2(70,96,230,40,'#bfdbfe')+cyl2(160,64,40,112,'#dbeafe')+rc(160,96,40,40,'#bfdbfe',null,{});
 o=rc(70,98,230,36,'#bfdbfe',C.navy,{w:2.2})+rc(160,62,40,112,'#dbeafe',C.navy,{w:2.2})+rc(161,99,38,34,'#bfdbfe',null,{})+ln(70,98,160,98,C.navy,2.2)+ln(200,98,300,98,C.navy,2.2)+pth('M160 98 Q180 110 200 98',null,C.red,3.2)+pth('M160 134 Q180 122 200 134',null,C.red,3.2)
 +ar(262,152,206,120,C.red)+lab(266,156,'line of intersection',C.red,'start',12)+lab(266,171,'(where they meet)',C.slate,'start',12);
 return F('INTERSECTION',o,'Intersection = the line where two solids or surfaces meet and pass through each other','Also called interpenetration');});
function boolBase(n){var o='';return o;}
def(['boolean union','union','add','add operation'],function(){var o=rc(70,80,70,70,'#93c5fd',C.navy,{w:2.2})+ci(205,115,34,'#bfdbfe',C.navy,2.2)+lab(105,166,'A',C.navy,'middle',13)+lab(205,166,'B',C.navy,'middle',13)+ar(250,115,292,115,C.red)+'<g>'+rc(300,80,70,70,'#93c5fd',null,{})+ci(335,115,34,'#93c5fd')+'</g>'+pth('M300 80 H370 V150 H300 Z',null,C.navy,2.2)+ci(335,115,34,'#93c5fd',C.navy,2.2)+lab(335,170,'A + B',C.red,'middle',13);
 return F('UNION (ADD)',o,'Union (add) = join two solids into one','Total = both shapes together');});
def(['boolean subtraction','subtract','subtract operation'],function(){var o=rc(60,80,70,70,'#93c5fd',C.navy,{w:2.2})+ci(185,115,30,'#fecaca',C.navy,2.2)+lab(95,166,'A',C.navy,'middle',13)+lab(185,166,'B (tool)',C.navy,'middle',13)+ar(225,115,262,115,C.red)+rc(275,80,70,70,'#93c5fd',C.navy,{w:2.2})+ci(310,115,28,'#fff',C.navy,2.2)+lab(310,170,'A - B (hole)',C.red,'middle',13);
 return F('SUBTRACTION',o,'Subtraction = one solid cuts a shape out of another, like drilling a hole','Result = A with B removed');});
def(['boolean intersection','intersect operation'],function(){var id=X.nid('cl'),o='<defs><clipPath id="'+id+'"><circle cx="150" cy="112" r="38"/></clipPath></defs>'+ci(110,112,38,'#bfdbfe',C.navy,2.2)+ci(150,112,38,'#bfdbfe',C.navy,2.2)+'<g clip-path="url(#'+id+')">'+ci(110,112,38,'#2563eb',C.navy,2.2)+'</g>'+ar(205,112,250,112,C.red)+'<defs><clipPath id="'+id+'b"><circle cx="318" cy="112" r="38"/></clipPath></defs><g clip-path="url(#'+id+'b)">'+ci(298,112,38,'#2563eb',C.navy,2.2)+'</g>'+lab(130,170,'A and B overlap',C.slate,'middle',12)+lab(308,170,'only the overlap stays',C.red,'middle',12);
 return F('BOOLEAN INTERSECTION',o,'Intersect = keep only the part where two solids overlap','Everything else is removed');});

// ---------- TOLERANCE & FITS ----------
function tolDiag(title,cap,note,hl){var o=ci(200,200,0,'none')+rc(70,64,100,56,'#dbeafe',C.navy,{w:2.2})+lab(120,98,'Ø20 ±0.1',C.navy,'middle',15)
 +ln(215,124,215,64,C.mut,1.3)+ln(215,94,370,94,C.mut,1.4)
 +ln(250,86,250,102,hl==='lo'?C.red:C.navy,hl==='lo'?3:2)+ln(300,86,300,102,hl==='nom'?C.red:C.navy,hl==='nom'?3:2)+ln(350,86,350,102,hl==='hi'?C.red:C.navy,hl==='hi'?3:2)
 +lab(250,78,'19.9',hl==='lo'?C.red:C.navy,'middle',14)+lab(300,78,'20.0',hl==='nom'?C.red:C.navy,'middle',14)+lab(350,78,'20.1',hl==='hi'?C.red:C.navy,'middle',14)
 +lab(250,120,'lower limit',hl==='lo'?C.red:C.slate,'middle',12)+lab(300,140,'nominal size',hl==='nom'?C.red:C.slate,'middle',12)+lab(350,120,'upper limit',hl==='hi'?C.red:C.slate,'middle',12)
 +dar(250,156,350,156,C.green)+lab(300,172,'tolerance = 0.2 total',C.green,'middle',13);
 return F(title,o,cap,note);}
X.tolDiag=tolDiag;
def(['tolerance','tolerance dimension','general tolerance'],function(){return tolDiag('TOLERANCE','Tolerance = the amount a size is allowed to vary and still be accepted','Size can be anywhere between the two limits');});
def(['nominal size'],function(){return tolDiag('NOMINAL SIZE','Nominal size = the main size written on the drawing (here 20 mm)','The "target" size before the tolerance','nom');});
def(['limit of size'],function(){return tolDiag('LIMIT OF SIZE','Limits of size = the biggest and smallest sizes allowed','Here 20.1 mm (upper) and 19.9 mm (lower)','hi');});
function fitDiag(title,cap,note,hole,shaft,l1,l2){var cx=140,cy=112,o=rc(50,62,180,100,'#bfdbfe',C.navy,{w:2.2})+ci(cx,cy,hole,'#fff',C.navy,2.2)+ci(cx,cy,shaft,'#fca5a5',C.navy,2.2)
 +(shaft>hole?ci(cx,cy,hole,'none',C.navy,2,'')+'' :'')
 +ar(262,92,cx+shaft*0.7+2,cy-shaft*0.7,C.red)+lab(266,88,'shaft',C.red,'start',13)+ar(262,142,cx+hole*0.7,cy+hole*0.7+2,C.slate)+lab(266,150,'hole (in the plate)',C.slate,'start',12)
 +lab(140,180,l1+' '+l2,C.red,'middle',12);return F(title,o,cap,note);}
def(['clearance fit'],function(){return fitDiag('CLEARANCE FIT','Clearance fit = the shaft is always smaller than the hole, so it turns or slides freely','Always a gap',34,24,'always a gap:','shaft is smaller');});
def(['interference fit'],function(){return fitDiag('INTERFERENCE FIT','Interference fit = the shaft is always bigger than the hole, so it must be pressed in','Tight, no gap',24,32,'shaft is bigger:','pressed in');});
def(['transition fit'],function(){return fitDiag('TRANSITION FIT','Transition fit = the shaft may be slightly smaller OR slightly bigger than the hole','Sometimes a gap, sometimes tight',28,28,'sometimes loose,','sometimes tight');});
def(['hole basis system'],function(){var o=rc(60,66,90,44,'#dbeafe',C.navy,{w:2.2})+lab(105,94,'HOLE: fixed',C.navy,'middle',13)+lab(105,124,'size never changes',C.slate,'middle',12)+ar(160,88,214,88,C.red)
 +rc(224,72,80,16,'#fca5a5',C.navy,{w:2})+rc(224,98,80,22,'#fca5a5',C.navy,{w:2})+rc(224,130,80,28,'#fca5a5',C.navy,{w:2})+lab(310,84,'small',C.red,'start',12)+lab(310,113,'medium',C.red,'start',12)+lab(310,148,'large',C.red,'start',12)+lab(264,176,'shaft size changes to get the fit',C.red,'middle',12);
 return F('HOLE BASIS SYSTEM',o,'Hole basis system = the hole size stays the same; the shaft size is changed to get the fit','The easier way, because drills are fixed sizes');});
// ---------- TYPOGRAPHY ----------
def(['cap height','typography metrics'],function(){var o='<g transform="translate(-22 0)">'+tx(80,140,'HxgE',{a:'start',s:78,w:700,c:C.navy,f:'Georgia,serif'})
 +ln(60,140,340,140,C.blue,1.6)+ln(60,88,340,88,C.red,1.6,'6 3')+ln(60,105,340,105,C.green,1.4,'6 3')+ln(60,158,340,158,C.slate,1.4,'6 3')+ln(60,80,340,80,C.mut,1.2,'3 3')
 +lab(344,144,'baseline',C.blue,'start',11)+lab(344,92,'cap height',C.red,'start',11)+lab(344,109,'x-height',C.green,'start',11)+lab(344,162,'descender',C.slate,'start',11)+lab(344,76,'ascender',C.slate,'start',11)+'</g>';
 return F('CAP HEIGHT',o,'Cap height = the height of a capital letter, from the baseline to the top','Metrics = the measurements of a typeface');});
def(['typeface'],function(){var o=tx(40,84,'Aa  Georgia',{a:'start',s:24,w:700,c:C.navy,f:'Georgia,serif'})+tx(40,118,'Aa  Arial',{a:'start',s:24,w:700,c:C.navy,f:'Arial,sans-serif'})+tx(40,152,'Aa  Courier',{a:'start',s:24,w:700,c:C.navy,f:'Courier New,monospace'})+ar(262,118,222,118,C.red)+lab(270,114,'three different',C.red,'start',12)+lab(270,129,'typefaces (designs)',C.red,'start',12);
 return F('TYPEFACE',o,'Typeface = the design of a set of letters, such as Arial or Georgia','Each typeface has its own look');});
def(['font','font style'],function(){var o=tx(60,92,'Arial Regular',{a:'start',s:22,w:400,c:C.navy,f:'Arial,sans-serif'})+tx(60,124,'Arial Bold',{a:'start',s:22,w:800,c:C.navy,f:'Arial,sans-serif'})+tx(60,156,'Arial Italic',{a:'start',s:22,w:400,c:C.navy,f:'Arial,sans-serif'}).replace('<text','<text font-style="italic"')
 +ar(262,124,236,124,C.red)+lab(268,120,'same typeface,',C.red,'start',12)+lab(268,135,'different styles',C.red,'start',12);
 return F('FONT STYLE',o,'Font style = a version of a typeface, such as regular, bold or italic','Font = typeface + style + size');});
def(['glyph'],function(){var o=tx(130,130,'a',{s:80,w:400,c:C.navy,f:'Georgia,serif'})+tx(270,130,'g',{s:80,w:400,c:C.navy,f:'Georgia,serif'})+rc(100,68,60,80,null,C.red,{w:1.6,d:'4 3'})+rc(240,68,60,80,null,C.red,{w:1.6,d:'4 3'})+lab(130,166,'one glyph',C.red,'middle',12)+lab(270,166,'another glyph',C.red,'middle',12);
 return F('GLYPH',o,'Glyph = the shape of one single character in a typeface','Each letter, number or symbol is a glyph');});
def(['script font'],function(){var o=tx(200,110,'Hello there',{s:44,w:400,c:C.navy,f:'"Brush Script MT","Segoe Script","Lucida Handwriting","Apple Chancery","Z003",cursive'}).replace('<text','<text font-style="italic"')+lab(200,150,'looks like joined-up handwriting',C.red,'middle',12);
 return F('SCRIPT FONT',o,'Script font = a font that looks like joined-up handwriting','Good for invitations. Hard to read in long text');});
function page(x,y,w,h,f){return rc(x,y,w,h,f||'#fff',C.navy,{w:2.2});}
def(['portrait','page orientation'],function(){var o=page(90,58,80,106)+lab(130,118,'portrait',C.red,'middle',13)+page(220,76,120,80)+lab(280,120,'landscape',C.red,'middle',13);
 return F('PAGE ORIENTATION',o,'Orientation = which way the page is turned: portrait (tall) or landscape (wide)','Portrait = taller than wide');});
def(['landscape'],function(){var o=page(90,58,80,106)+lab(130,118,'portrait',C.slate,'middle',13)+page(220,76,120,80,'#dbeafe')+lab(280,120,'landscape',C.red,'middle',13);
 return F('LANDSCAPE',o,'Landscape = a page turned so it is wider than it is tall','Like a landscape painting');});
def(['aspect ratio'],function(){var o=rc(60,70,96,54,'#dbeafe',C.navy,{w:2.2})+lab(108,102,'16 : 9',C.navy,'middle',15)+rc(220,64,80,60,'#93c5fd',C.navy,{w:2.2})+lab(260,100,'4 : 3',C.navy,'middle',15)+lab(108,146,'wide screen',C.slate,'middle',12)+lab(260,146,'older TV',C.slate,'middle',12);
 return F('ASPECT RATIO',o,'Aspect ratio = the width compared with the height, written as width : height','16:9 is wider than 4:3');});
def(['column','column rule','grid','grid structure'],function(){var o=page(50,58,170,100)+rc(62,70,44,76,'#dbeafe',null,{})+rc(116,70,44,76,'#dbeafe',null,{})+rc(170,70,44,76,'#dbeafe',null,{})+ln(111,70,111,146,C.red,2.4)+ln(165,70,165,146,C.red,2.4)
 +ar(250,106,168,108,C.red)+lab(254,92,'column rule',C.red,'start',12)+lab(254,107,'(thin line',C.red,'start',12)+lab(254,121,'between columns)',C.red,'start',12)+ar(84,176,84,148,C.blue)+lab(92,182,'a column of text',C.blue,'start',12);
 return F('COLUMNS',o,'Columns = vertical strips of text on a page. A column rule is a thin line between them','The page grid keeps everything lined up');});
def(['header','footer','running headline'],function(){var o=page(180,54,130,116)+rc(180,54,130,20,'#93c5fd',C.navy,{w:2})+rc(180,150,130,20,'#93c5fd',C.navy,{w:2})+ln(194,96,296,96,C.mut,3)+ln(194,108,296,108,C.mut,3)+ln(194,120,296,120,C.mut,3)+ln(194,132,270,132,C.mut,3)
 +lab(245,68,'Chapter 3',C.navy,'middle',11)+lab(245,164,'Page 12',C.navy,'middle',11)+ar(150,64,176,64,C.red)+lab(146,60,'header /',C.red,'end',12)+lab(146,75,'running headline',C.red,'end',12)+ar(344,160,314,160,C.red)+lab(348,164,'footer',C.red,'start',12);
 return F('HEADER AND FOOTER',o,'Header = repeated text at the top of every page. Footer = repeated text at the bottom','A running headline repeats the title in the header');});
def(['indent','hanging indent'],function(){var o=page(150,56,150,110)+lab(176,76,'first line moved in',C.navy,'start',10)+ln(166,96,288,96,C.mut,3)+ln(166,108,288,108,C.mut,3)
 +ln(166,128,288,128,C.mut,3)+ln(184,140,288,140,C.mut,3)+ln(184,152,288,152,C.mut,3)+ar(100,76,168,78,C.red)+lab(96,80,'indent',C.red,'end',12)+ar(126,132,164,130,C.red)+lab(122,128,'hanging indent',C.red,'end',12)+lab(122,143,'(1st line sticks out)',C.red,'end',11);
 return F('INDENT',o,'Indent = text moved in from the margin. In a hanging indent the first line sticks out','Used in lists and references');});
def(['rule of thirds'],function(){var x=50,y=62,w=180,h=108,o=rc(x,y,w,h,'#dbeafe',C.navy,{w:2.2})+ln(x+w/3,y,x+w/3,y+h,C.slate,1.4)+ln(x+2*w/3,y,x+2*w/3,y+h,C.slate,1.4)+ln(x,y+h/3,x+w,y+h/3,C.slate,1.4)+ln(x,y+2*h/3,x+w,y+2*h/3,C.slate,1.4)+ci(x+2*w/3,y+h/3,9,C.red,'#fff',2)+ar(262,100,x+2*w/3+11,y+h/3+2,C.red)+lab(266,96,'put the main',C.red,'start',12)+lab(266,111,'subject on a',C.red,'start',12)+lab(266,126,'crossing point',C.red,'start',12);
 return F('RULE OF THIRDS',o,'Rule of thirds = split the picture into a 3 × 3 grid and place the subject where lines cross','Looks balanced and interesting');});

// ---------- COLOUR ----------
function bl(c,x,y,r,m){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" style="mix-blend-mode:'+m+'"/>';}
def(['rgb','additive colour'],function(){var o=rc(80,56,240,118,'#000',null,{r:8})+bl('#ff0000',170,100,34,'screen')+bl('#00ff00',230,100,34,'screen')+bl('#0000ff',200,134,34,'screen')+lab(125,84,'R',C.paper,'middle',14)+lab(275,84,'G',C.paper,'middle',14)+lab(200,176,'',C.navy)+lab(200,168,'overlap = white',C.paper,'middle',12)+lab(200,128,'B',C.paper,'middle',14)+lab(200,103,'',C.navy);
 o=o.replace(/<text[^>]*>\s*<\/text>/g,'');return F('RGB',o,'RGB / additive colour = red, green and blue light added together. Used on screens','All three together make white');});
def(['cmyk','subtractive colour'],function(){var o=rc(80,56,240,118,'#fff',C.line,{r:8})+bl('#00b7eb',170,100,34,'multiply')+bl('#ec008c',230,100,34,'multiply')+bl('#ffee00',200,134,34,'multiply')+lab(120,84,'C',C.navy,'middle',14)+lab(280,84,'M',C.navy,'middle',14)+lab(280,150,'Y',C.navy,'middle',14)+lab(120,160,'+ K (black)',C.slate,'middle',12);
 return F('CMYK',o,'CMYK / subtractive colour = cyan, magenta, yellow (and black) inks. Used in printing','Inks soak up light, so mixing makes darker');});
def(['warm colour','cool colour','colour temperature'],function(){var w=['#ef4444','#f97316','#facc15'],c=['#3b82f6','#14b8a6','#8b5cf6'],o='';
 w.forEach(function(k,i){o+=rc(40+i*50,70,44,44,k,C.navy,{w:1.6});});c.forEach(function(k,i){o+=rc(214+i*50,70,44,44,k,C.navy,{w:1.6});});
 o+=lab(115,138,'WARM',C.red,'middle',14)+lab(115,154,'red, orange, yellow',C.slate,'middle',12)+lab(289,138,'COOL',C.blue,'middle',14)+lab(289,154,'blue, green, purple',C.slate,'middle',12);
 return F('WARM AND COOL COLOURS',o,'Warm colours (red, orange, yellow) feel hot. Cool colours (blue, green, purple) feel calm','Colour changes the mood of a design');});
def(['advancing colour','receding colour'],function(){var o=rc(50,60,300,92,'#cbd5e1',C.navy,{w:1.5})+rc(86,78,60,60,'#ef4444',C.navy,{w:1.6})+rc(254,78,60,60,'#3b82f6',C.navy,{w:1.6})+lab(116,170,'warm = advances',C.red,'middle',12)+lab(284,170,'cool = recedes',C.blue,'middle',12);
 return F('ADVANCING AND RECEDING',o,'Advancing colours (warm) seem to come forward. Receding colours (cool) seem to move back','Same size, but the red looks closer');});
def(['accent colour'],function(){var o=rc(60,66,60,60,'#cbd5e1',C.navy,{w:1.4})+rc(126,66,60,60,'#94a3b8',C.navy,{w:1.4})+rc(192,66,60,60,'#e2e8f0',C.navy,{w:1.4})+rc(258,66,60,60,'#f97316',C.navy,{w:1.4})+ar(288,150,288,130,C.red)+lab(288,166,'accent colour',C.red,'middle',13)+lab(126,150,'main (neutral) colours',C.slate,'middle',12);
 return F('ACCENT COLOUR',o,'Accent colour = a bright colour used in small amounts to make something stand out','The rest of the design stays calm');});
def(['colour harmony','colour theory'],function(){var o='',n=12,i;for(i=0;i<n;i++){var a1=i/n*2*Math.PI-Math.PI/2,a2=(i+1)/n*2*Math.PI-Math.PI/2,cx=200,cy=112,r=52;o+=pth('M'+cx+' '+cy+' L'+(cx+r*Math.cos(a1))+' '+(cy+r*Math.sin(a1))+' A'+r+' '+r+' 0 0 1 '+(cx+r*Math.cos(a2))+' '+(cy+r*Math.sin(a2))+' Z','hsl('+(i*30)+',80%,55%)',C.paper,1);}
 o+=ci(200,112,14,C.paper,C.paper,1)+lab(290,100,'colour wheel',C.slate,'start',12)+lab(290,115,'opposite colours',C.red,'start',12)+lab(290,130,'= complementary',C.red,'start',12)+lab(40,100,'neighbouring',C.blue,'start',12)+lab(40,115,'colours = analogous',C.blue,'start',12);
 return F('COLOUR WHEEL',o,'Colour theory = rules for how colours work together. The colour wheel shows the relationships','Harmony = colours that look good together');});
// ---------- LIGHT / SHADOW ----------
def(['cast shadow','drop shadow','shadow','highlight','light source','light'],function(){var o=ln(40,150,360,150,C.slate,2)+pg('160,150 220,150 220,100 160,100','#93c5fd',C.navy,2.2)+pg('220,150 220,150 300,150 280,150','#000',null,0)+pg('220,150 220,100 300,150','rgba(15,23,42,0.35)',null,0)+rc(160,100,10,50,'rgba(255,255,255,0.45)',null,{})+ci(80,70,14,'#facc15',C.amber,2)+ar(100,78,150,98,C.amber,1.8)+lab(80,100,'light source',C.amber,'middle',12)+lab(266,168,'cast shadow',C.slate,'middle',12)+lab(165,92,'highlight',C.blue,'start',12);
 return F('LIGHT AND SHADOW',o,'Light source = where light comes from. Cast shadow = the dark shape on the ground behind an object','Highlight = the brightest spot facing the light');});
// ---------- SHAPES ----------
def(['hexagon across flats (a/f)','hexagon across corners (a/c)'],function(){var cx=170,cy=112,r=48,p=[],i;for(i=0;i<6;i++){var a=i*Math.PI/3;p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}
 var o=pg(pts(p),'#dbeafe',C.navy,2.4)+ci(cx,cy,14,'#fff',C.navy,1.8)+ln(cx-r,cy+r*0.87+12,cx-r,cy+r*0.87+2,C.mut,0)+dar(cx-r,cy+66,cx+r,cy+66,C.blue)+ln(cx-r,cy+10,cx-r,cy+72,C.mut,1.2)+ln(cx+r,cy+10,cx+r,cy+72,C.mut,1.2)+lab(cx,cy+84,'A/C = across corners',C.blue,'middle',12)
 +dar(cx+66,cy-r*0.866,cx+66,cy+r*0.866,C.red)+ln(cx+r*0.5+8,cy-r*0.866,cx+72,cy-r*0.866,C.mut,1.2)+ln(cx+r*0.5+8,cy+r*0.866,cx+72,cy+r*0.866,C.mut,1.2)+lab(cx+78,cy-6,'A/F',C.red,'start',13)+lab(cx+78,cy+10,'across',C.red,'start',12)+lab(cx+78,cy+24,'flats',C.red,'start',12);
 return F('HEXAGON A/F AND A/C',o,'A/F = across flats (flat side to flat side). A/C = across corners (corner to corner)','A/F is the spanner size');});
def(['spiral'],function(){var P=[],i;for(i=0;i<=120;i++){var t=i/120*3.5*2*Math.PI,r=3+t*2.2;P.push([200+r*Math.cos(t),112+r*Math.sin(t)]);}
 var o=pth('M'+P.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1);}).join(' L'),null,C.navy,2.6)+lab(276,100,'flat curve',C.red,'start',13)+lab(276,116,'winding outwards',C.red,'start',12)+lab(276,132,'(one plane)',C.red,'start',12);
 return F('SPIRAL',o,'Spiral = a flat curve that winds round a point, getting further away each turn','A helix goes up in 3D. A spiral stays flat');});
def(['frustum'],function(){var cx=190,o=pth('M'+(cx-60)+' 150 L'+(cx-28)+' 78 L'+(cx+28)+' 78 L'+(cx+60)+' 150 A60 16 0 0 1 '+(cx-60)+' 150','#bfdbfe',C.navy,2.2)+el(cx,78,28,8,'#dbeafe',C.navy,2.2)+pth('M'+(cx-60)+' 150 A60 16 0 0 0 '+(cx+60)+' 150',null,C.mut,1.4,'4 3')
 +ln(cx-28,78,cx,40,C.mut,1.3,'5 3')+ln(cx+28,78,cx,40,C.mut,1.3,'5 3')+ar(290,70,cx+30,78,C.red)+lab(294,68,'top cut off',C.red,'start',12)+lab(294,83,'flat & parallel',C.red,'start',12)+ar(290,130,cx+52,128,C.red)+lab(294,128,'wide base',C.red,'start',12);
 return F('FRUSTUM',o,'Frustum = a cone or pyramid with its top cut off by a plane parallel to the base','Dashed lines = the part removed');});
function cube3(hl){var g=iso(170,116,56),o=box(170,116,56,'#dbeafe','#bfdbfe','#93c5fd');
 var V=[P3(g,0,0,0),P3(g,1,0,0),P3(g,0,1,0),P3(g,1,1,0),P3(g,0,0,1),P3(g,1,0,1),P3(g,0,1,1),P3(g,1,1,1)];
 return {o:o,g:g};}
def(['vertex','vertices'],function(){var c=cube3(),g=c.g,o=c.o,S=[P3(g,0,0,0),P3(g,1,0,0),P3(g,0,1,0),P3(g,1,1,0),P3(g,0,0,1),P3(g,1,0,1),P3(g,0,1,1)];
 S.forEach(function(p){o+=ci(p[0],p[1],5,C.red,C.paper,1.5);});o+=ar(290,96,P3(g,1,0,0)[0]+6,P3(g,1,0,0)[1],C.red)+lab(294,94,'vertex = a corner',C.red,'start',12)+lab(294,109,'(plural: vertices)',C.red,'start',12);
 return F('VERTEX',o,'Vertex = a corner point where edges meet. More than one = vertices','A cube has 8 vertices');});
def(['edge'],function(){var c=cube3(),g=c.g,o=c.o+ln(P3(g,0,0,1)[0],P3(g,0,0,1)[1],P3(g,1,0,1)[0],P3(g,1,0,1)[1],C.red,4)+ar(262,92,(P3(g,0,0,1)[0]+P3(g,1,0,1)[0])/2+6,(P3(g,0,0,1)[1]+P3(g,1,0,1)[1])/2,C.red)+lab(266,88,'edge = a line where',C.red,'start',12)+lab(266,103,'two faces meet',C.red,'start',12);
 return F('EDGE',o,'Edge = the line where two faces of a solid meet','A cube has 12 edges');});
def(['face'],function(){var c=cube3(),g=c.g,o=c.o+pg(pts([P3(g,0,0,0),P3(g,0,1,0),P3(g,0,1,1),P3(g,0,0,1)]),'rgba(220,38,38,0.35)',C.red,2.4)+ar(296,96,P3(g,0,0.5,0.5)[0]-4,P3(g,0,0.5,0.5)[1],C.red)+lab(300,94,'face = one flat',C.red,'start',12)+lab(300,109,'surface (red)',C.red,'start',12);
 return F('FACE',o,'Face = one flat surface of a solid','A cube has 6 faces');});
// ---------- 3D MODELLING FEATURES ----------
def(['extrusion'],function(){var o=rc(46,90,64,44,'#93c5fd',C.navy,{w:2.2})+lab(78,152,'2D shape',C.slate,'middle',12)+ar(124,112,172,112,C.red)+lab(148,102,'extrude',C.red,'middle',12)+pg('214,128 278,128 278,84 214,84','#dbeafe',C.navy,2.2)+pg('214,84 244,62 308,62 278,84','#bfdbfe',C.navy,2.2)+pg('278,84 308,62 308,106 278,128','#93c5fd',C.navy,2.2)+lab(262,152,'3D solid',C.slate,'middle',12)+ar(340,120,312,96,C.red,1.8)+lab(350,138,'height',C.red,'middle',12);
 return F('EXTRUSION',o,'Extrusion = pushing a 2D shape out in a straight line to make a 3D solid','Like squeezing play-dough through a shape');});
def(['revolution feature'],function(){var o=pg('120,70 120,150 150,150 150,110 170,110 170,70','#93c5fd',C.navy,2.2)+ln(110,60,110,160,C.navy,1.4,'10 3 3 3')+lab(110,56,'axis',C.navy,'middle',12)+ar(186,112,228,112,C.red)+lab(206,102,'spin',C.red,'middle',12)+pth('M290 70 L290 150 L330 150 L330 110 L356 110 L356 70 Z','#bfdbfe',C.navy,2.2)+ln(290,70,356,70,C.navy,2.2)+ln(280,60,280,160,C.navy,1.4,'10 3 3 3')+lab(300,172,'solid of revolution',C.slate,'middle',12);
 return F('REVOLUTION FEATURE',o,'Revolution = spinning a 2D profile round an axis to make a round 3D shape','Used for bottles, wheels and shafts');});
def(['blind hole'],function(){var o=pg('60,70 250,70 250,150 60,150','#bfdbfe',C.navy,2.2)+pg('135,70 175,70 175,128 155,140 135,128','#fff',C.navy,2.2)+ln(155,60,155,160,C.navy,1.4,'10 3 3 3')+ar(262,104,178,100,C.red)+lab(266,98,'blind hole:',C.red,'start',13)+lab(266,114,'does not go all',C.red,'start',12)+lab(266,128,'the way through',C.red,'start',12)+lab(155,174,'(side view, cut in half)',C.slate,'middle',12);
 return F('BLIND HOLE',o,'Blind hole = a hole that does not go all the way through','Through hole goes through both sides');});
def(['boss'],function(){var o=pg('70,128 330,128 330,152 70,152','#bfdbfe',C.navy,2.2)+pg('170,128 170,92 230,92 230,128','#93c5fd',C.navy,2.2)+ar(290,92,236,100,C.red)+lab(294,90,'boss = a round',C.red,'start',12)+lab(294,105,'raised lump',C.red,'start',12)+lab(294,120,'on a plate',C.red,'start',12)+lab(200,172,'(side view)',C.slate,'middle',12);
 return F('BOSS',o,'Boss = a raised round part that sticks out of a surface, often with a hole for a screw or shaft','Not the manager');});
def(['knurling'],function(){var o=rc(100,76,200,60,'#dbeafe',C.navy,{w:2.2}),i;for(i=0;i<14;i++){o+=ln(180+i*8,76,168+i*8,136,C.slate,1.4)+ln(168+i*8,76,180+i*8,136,C.slate,1.4);}o=o.replace(/./,function(c){return c;});
 o+=ar(330,100,298,106,C.red)+lab(334,98,'diamond',C.red,'start',12)+lab(334,113,'pattern',C.red,'start',12)+lab(150,160,'plain',C.slate,'middle',12)+lab(240,160,'knurled (grip)',C.red,'middle',12);
 return F('KNURLING',o,'Knurling = a rough criss-cross pattern pressed onto a round part to give a better grip','Seen on screwdriver and tool handles');});
def(['taper'],function(){var o=pg('80,70 320,92 320,128 80,150','#bfdbfe',C.navy,2.2)+ln(70,110,330,110,C.navy,1.4,'10 3 3 3')+lab(80,166,'wide end',C.slate,'middle',12)+lab(320,166,'narrow end',C.slate,'middle',12)+lab(200,62,'gets steadily narrower',C.red,'middle',13);
 return F('TAPER',o,'Taper = a shape that gets steadily thinner along its length','Like a pencil point');});
def(['bush (bushing)'],function(){var o=pg('90,70 310,70 310,150 90,150','#bfdbfe',C.navy,2.2)+rc(90,98,220,12,'#fde68a',C.navy,{w:2})+rc(90,110,220,0.1,null,null,{})+rc(90,110,220,0.1,null,null,{})+rc(90,110,220,14,'#fde68a',C.navy,{w:2}).replace('y="110"','y="124"')+rc(90,110,220,14,'#fff',null,{})+lab(200,121,'shaft goes here',C.slate,'middle',11)+ar(330,104,300,104,C.red)+lab(334,102,'bush',C.red,'start',13)+lab(334,117,'(soft lining)',C.red,'start',12);o='<g transform="translate(-42,0)">'+o+'</g>';
 return F('BUSH',o,'Bush = a thin sleeve fitted in a hole so a shaft can turn smoothly','It wears instead of the housing');});
// ---------- BUILDING ----------
def(['cavity wall','wall tie','dpc (damp proof course)','dpm (damp proof membrane)'],function(){var o='<g transform="translate(-70,0)">'+rc(120,54,50,118,'#fecaca',C.navy,{w:2})+rc(170,54,40,118,'#e0f2fe',C.navy,{w:1.4})+rc(210,54,50,118,'#fecaca',C.navy,{w:2})+ln(110,150,270,150,C.slate,1.4)+rc(116,112,148,5,'#0f172a',null,{})+ln(160,84,220,84,C.green,3)+'</g>';
 o+=lab(180,60,'outer',C.slate,'end',11).replace(/.*/,'')+ar(262,80,152,84,C.green)+lab(266,76,'wall tie',C.green,'start',12)+lab(266,91,'(joins the walls)',C.green,'start',12)+ar(262,118,196,114,C.navy)+lab(266,114,'DPC: stops damp',C.navy,'start',12)+lab(266,129,'rising up the wall',C.navy,'start',12)+lab(120,184,'gap = cavity (insulation)',C.blue,'middle',12)+lab(266,150,'ground level',C.slate,'start',11);
 return F('CAVITY WALL',o,'Cavity wall = two walls with a gap between, joined by ties. A DPC stops damp rising','DPC = damp proof course');});
def(['lintel','window sill'],function(){var o='<g transform="translate(-60,0)">'+rc(80,56,220,114,'#fecaca',C.navy,{w:2})+rc(130,90,120,60,'#bae6fd',C.navy,{w:2.2})+rc(120,82,140,8,'#64748b',C.navy,{w:1.6})+rc(120,150,140,8,'#cbd5e1',C.navy,{w:1.6})+ln(190,90,190,150,C.navy,1.4)+'</g>'+ar(262,78,208,84,C.red)+lab(266,76,'lintel',C.red,'start',13)+lab(266,91,'(beam over the',C.red,'start',12)+lab(266,105,'opening)',C.red,'start',12)+ar(262,154,208,154,C.blue)+lab(266,158,'window sill',C.blue,'start',13);
 return F('LINTEL AND SILL',o,'Lintel = a beam above a door or window that carries the weight. Sill = ledge below a window','Sill also sheds rain water');});
})();
