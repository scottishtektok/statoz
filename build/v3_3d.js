// v3: 3D (isometric) versions of diagrams. Static drawings.
(function(){
var X=window.V2,A=window.V2A,C=X.C,ln=X.ln,pg=X.pg,ci=X.ci,ar=X.ar,F=window.FC;
var lab=A.lab,pth=A.pth,P=A.P;
function G(n,f){X.sdef('Graphic Communication',n,f);}
var TOP='#dbeafe',LEFT='#93c5fd',RIGHT='#60a5fa';
function iso(ox,oy,k){k=k||1;return function(x,y,z){return [ox+(x-y)*0.866*k,oy+(x+y)*0.5*k-z*k];};}
var gid=0;
function gradH(a,b,x0,x1){var id='g3d'+(++gid);return ['<defs><linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+x0+'" y1="0" x2="'+x1+'" y2="0"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>',id];}
// block with its front vertical corner (x=w,y=d) rounded (r>0, kind 'fillet') or cut (kind 'chamfer')
function cornerBlock(p,w,d,h,r,kind,hl){
 var pts=[],n=kind==='fillet'?14:1,i,t;
 for(i=0;i<=n;i++){t=(Math.PI/2)*i/n;pts.push(kind==='fillet'?[w-r+r*Math.sin(t),d-r+r*Math.cos(t)]:[i?w:w-r,i?d-r:d]);}
 // pts runs from (w-r,d) [on left face] to (w,d-r) [on right face]
 var a=pts[0],b=pts[pts.length-1],o='';
 // left face (y=d) from x=0 to a.x
 o+=pg(P([p(0,d,0),p(a[0],d,0),p(a[0],d,h),p(0,d,h)]),LEFT,C.navy,2);
 // right face (x=w) from y=0 to b.y
 o+=pg(P([p(w,0,0),p(w,b[1],0),p(w,b[1],h),p(w,0,h)]),RIGHT,C.navy,2);
 // rounded/cut band
 var lo=[],hi=[];pts.forEach(function(q){lo.push(p(q[0],q[1],0));hi.push(p(q[0],q[1],h));});
 var x0=Math.min(lo[0][0],lo[lo.length-1][0]),x1=Math.max(lo[0][0],lo[lo.length-1][0]);
 var band=P(lo.concat(hi.slice().reverse()));
 if(kind==='fillet'){var g=gradH(LEFT,RIGHT,lo[0][0],lo[lo.length-1][0]);o+=g[0]+'<polygon points="'+band+'" fill="url(#'+g[1]+')" stroke="'+C.navy+'" stroke-width="2" stroke-linejoin="round"/>';}
 else o+=pg(band,'#7db4f7',C.navy,2);
 // top face
 var top=[p(0,0,h),p(w,0,h)].concat(pts.slice().reverse().map(function(q){return p(q[0],q[1],h);})).concat([p(0,d,h)]);
 o+=pg(P(top),TOP,C.navy,2);
 if(hl){var hp=pts.map(function(q){return p(q[0],q[1],h);});o+='<polyline points="'+P(hp)+'" fill="none" stroke="'+C.red+'" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>';
  var mid=pts[Math.floor(pts.length/2)],ml=pts.length>2?[p(mid[0],mid[1],h/2)]:[p((pts[0][0]+pts[1][0])/2,(pts[0][1]+pts[1][1])/2,h/2)];
  o+='<polyline points="'+P(lo.map(function(q,i){return q;}))+'" fill="none" stroke="'+C.red+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".0"/>';}
 return o;}
function plainBlock(p,w,d,h){return cornerBlock(p,w,d,h,0.001,'chamfer',false);}
function edgeFig(kind,title,course,not){
 var S=50,r=kind==='fillet'?20:18,o='',p1=iso(92,118,1.0),p2=iso(262,118,1.0);
 o+=lab(92,60,'square corner',C.slate,'middle',13)+lab(262,60,kind==='fillet'?'fillet':'chamfer',C.red,'middle',14);
 o+=plainBlock(p1,S,S,S);
 o+=ar(142,120,186,120,C.slate,2.6);
 o+=cornerBlock(p2,S,S,S,r,kind,true);
 var mx,my;if(kind==='fillet'){mx=S-r+r*Math.sin(0.78);my=S-r+r*Math.cos(0.78);}else{mx=S-r/2;my=S-r/2;}
 var tg=p2(mx,my,S*0.45);
 o+=ar(332,tg[1]+4,tg[0]+10,tg[1]+2,C.red,2)+lab(336,tg[1]+(kind==='fillet'?8:0),kind==='fillet'?'curved':'straight\nslope',C.red,'start',13);
 return F(title,o,course,not);}
G(['Fillet','Regular fillet','3D fillet'],function(){return edgeFig('fillet','FILLET','Fillet = a corner rounded with a curve','Not the same as a chamfer, which is a straight slope');});
G(['Chamfer','Regular chamfer','3D chamfer'],function(){return edgeFig('chamfer','CHAMFER','Chamfer = a corner cut off at a straight angle (often 45°)','Not the same as a fillet, which is curved');});
// 3D constraint: a lid is mated onto a box
G(['3D constraint'],function(){
 var o='',BW=46,BH=24,LW=30,LH=14,OY=128;
 function blk(ox,oy,w,h,off){var p=iso(ox+(off-off)*0.866,oy+off,1.0);return cornerBlock(p,w,w,h,0.001,'chamfer',false);}
 o+=lab(92,54,'before',C.slate,'middle',13)+lab(300,54,'after: mated',C.green,'middle',13);
 o+=blk(92,OY,BW,BH,0);
 var lx=92,seat=OY+(BW-LW)/2-BH,ly=seat-40;
  o+=blk(lx+12,ly,LW,LH,0);
 o+=blk(300,OY,BW,BH,0)+blk(300,seat,LW,LH,0);
 o+=ar(150,110,244,110,C.red,2.6)+lab(196,100,'moves to fit',C.red,'middle',13);
 return F('3D CONSTRAINT',o,'3D constraint = a rule that positions solid parts, like mate or align, so they fit together','Used in assemblies');});

// ===== generic prism engine (convex footprint, vertical extrusion) =====
function hx(c){return [parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)];}
function mix(a,b,t){var A=hx(a),B=hx(b),r=[0,1,2].map(function(i){return Math.round(A[i]+(B[i]-A[i])*t);});return 'rgb('+r.join(',')+')';}
var BLUE={top:'#dbeafe',lo:'#93c5fd',hi:'#60a5fa'},YEL={top:'#fef9c3',lo:'#fde68a',hi:'#f5c542'},GRN={top:'#dcfce7',lo:'#86efac',hi:'#4ade80'},GRY={top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'};
function rectPts(x0,x1,y0,y1){return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];}
function circPts(cx,cy,r,n){var a=[],i;n=n||40;for(i=0;i<n;i++){var t=2*Math.PI*i/n;a.push([cx+r*Math.cos(t),cy+r*Math.sin(t)]);}return a;}
function rotPts(pts,cx,cy,deg){var c=Math.cos(deg*Math.PI/180),s=Math.sin(deg*Math.PI/180);return pts.map(function(q){var dx=q[0]-cx,dy=q[1]-cy;return [cx+dx*c-dy*s,cy+dx*s+dy*c];});}
// top[z] offset: sx shifts top footprint in x (lean)
function prism(p,pts,z0,h,col,o){o=o||{};var n=pts.length,i,out='',area=0,sx=o.sx||0;
 for(i=0;i<n;i++){var a=pts[i],b=pts[(i+1)%n];area+=a[0]*b[1]-b[0]*a[1];}
 var sg=area>0?1:-1,smooth=n>8,vis=[];
 for(i=0;i<n;i++){var a=pts[i],b=pts[(i+1)%n],ex=b[0]-a[0],ey=b[1]-a[1],L=Math.sqrt(ex*ex+ey*ey)||1,nx=sg*ey/L,ny=-sg*ex/L;
  if(nx+ny>0.0001)vis.push({a:a,b:b,t:Math.max(0,Math.min(1,(nx-ny)/(Math.abs(nx)+Math.abs(ny))*0.5+0.5)),i:i});}
 if(vis.length&&vis.length<n){var seen={};vis.forEach(function(v){seen[v.i]=1;});var k=0;while(k<vis.length&&seen[(vis[k].i+n-1)%n])k++;if(k<vis.length&&k>0)vis=vis.slice(k).concat(vis.slice(0,k));}
 vis.forEach(function(v){var c=mix(col.lo,col.hi,v.t);
  out+=pg(P([p(v.a[0],v.a[1],z0),p(v.b[0],v.b[1],z0),p(v.b[0]+sx,v.b[1],z0+h),p(v.a[0]+sx,v.a[1],z0+h)]),c,smooth?c:C.navy,smooth?0.6:(o.sw||2));});
 if(smooth&&vis.length){var f=vis[0],l=vis[vis.length-1];
  out+='<polyline points="'+P(vis.map(function(v){return p(v.a[0],v.a[1],z0);}).concat([p(l.b[0],l.b[1],z0)]))+'" fill="none" stroke="'+C.navy+'" stroke-width="2" stroke-linejoin="round"/>';
  out+=ln.apply(null,p(f.a[0],f.a[1],z0).concat(p(f.a[0]+sx,f.a[1],z0+h),[C.navy,2]))+ln.apply(null,p(l.b[0],l.b[1],z0).concat(p(l.b[0]+sx,l.b[1],z0+h),[C.navy,2]));}
 out+=pg(P(pts.map(function(q){return p(q[0]+sx,q[1],z0+h);})),o.topc||col.top,C.navy,o.sw||2);
 return out;}
function prismC(p,pts,z0,h,col){var n=pts.length,i,out='',area=0,N=[];
 for(i=0;i<n;i++){var a=pts[i],b=pts[(i+1)%n];area+=a[0]*b[1]-b[0]*a[1];}
 var sg=area>0?1:-1;
 for(i=0;i<n;i++){var a=pts[i],b=pts[(i+1)%n],ex=b[0]-a[0],ey=b[1]-a[1],L=Math.sqrt(ex*ex+ey*ey)||1,nx=sg*ey/L,ny=-sg*ex/L;N.push({a:a,b:b,nx:nx,ny:ny,v:nx+ny>0.0001,t:Math.max(0,Math.min(1,(nx-ny)/(Math.abs(nx)+Math.abs(ny))*0.5+0.5))});}
 var low=[],hi=[];
 N.forEach(function(f){if(!f.v)return;var c=mix(col.lo,col.hi,f.t);out+=pg(P([p(f.a[0],f.a[1],z0),p(f.b[0],f.b[1],z0),p(f.b[0],f.b[1],z0+h),p(f.a[0],f.a[1],z0+h)]),c,c,0.6);});
 N.forEach(function(f,i){if(!f.v)return;var q=N[(i+n-1)%n],hard=!q.v||(q.nx*f.nx+q.ny*f.ny)<0.93;
  out+='<polyline points="'+P([p(f.a[0],f.a[1],z0),p(f.b[0],f.b[1],z0)])+'" fill="none" stroke="'+C.navy+'" stroke-width="2" stroke-linecap="round"/>';
  if(hard)out+=ln.apply(null,p(f.a[0],f.a[1],z0).concat(p(f.a[0],f.a[1],z0+h),[C.navy,2]));
  var nx2=N[(i+1)%n];if(!nx2.v)out+=ln.apply(null,p(f.b[0],f.b[1],z0).concat(p(f.b[0],f.b[1],z0+h),[C.navy,2]));});
 out+=pg(P(pts.map(function(q){return p(q[0],q[1],z0+h);})),col.top,C.navy,2);return out;}
function box(p,x0,x1,y0,y1,z0,h,col,o){return prism(p,rectPts(x0,x1,y0,y1),z0,h,col,o);}
function cyl(p,cx,cy,r,z0,h,col,o){return prism(p,circPts(cx,cy,r,36),z0,h,col,o);}
function hole(p,cx,cy,r,z){var pts=circPts(cx,cy,r,36);return pg(P(pts.map(function(q){return p(q[0],q[1],z);})),'#334155',C.navy,2);}
function axisLine(p,x,y,z0,z1,solid){var a=p(x,y,z0),b=p(x,y,z1);return '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.red+'" stroke-width="2.2" stroke-dasharray="7 3 2 3" stroke-linecap="round"/>';}
function seg3(p,a,b,c,w,da){var u=p(a[0],a[1],a[2]),v=p(b[0],b[1],b[2]);return '<line x1="'+u[0]+'" y1="'+u[1]+'" x2="'+v[0]+'" y2="'+v[1]+'" stroke="'+(c||C.red)+'" stroke-width="'+(w||3)+'" stroke-linecap="round"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';}
function ba3(title,cap,note,before,after,l1,l2){var o=lab(100,60,'BEFORE',C.slate,'middle',11)+lab(300,60,'AFTER',C.green,'middle',11)+before+ar(176,112,224,112,C.red,2.6)+after+lab(200,176,l1,C.blue,'middle',12)+(l2?lab(200,190,l2,C.slate,'middle',11):'');return F(title,o,cap,note);}
var PB=iso(100,138,0.9),PA=iso(300,138,0.9);
function plate(p,w){return box(p,-w,w,-w,w,-6,6,GRY);}
// --- Centre axis: pin hovers over a hole; axes line up
function pinHole(shift,seated,axes){return function(p){var o=box(p,-30,30,-30,30,0,22,BLUE)+hole(p,0,0,13,22),px=shift,pz=seated?22:54;
 var pin=cyl(p,px,0,10,pz,26,YEL);
 if(axes==='two'){o+=axisLine(p,0,0,22,84)+pin+axisLine(p,px,0,pz-4,pz+34);}
 else if(axes==='one'){o+=pin+axisLine(p,0,0,22,84);}
 else o+=pin;return o;};}
G(['Centre axis','Centre-axis constraint','Axis'],function(){var a=pinHole(30,false,'two'),b=pinHole(0,false,'one');
 return ba3('CENTRE-AXIS CONSTRAINT','Centre-axis constraint = lines up the centre lines (axes) of round parts, such as a bolt in a hole','Often used with shafts',a(iso(100,142,0.9)),b(iso(300,142,0.9)),'centre lines match');});
G(['Insert constraint'],function(){var a=pinHole(30,false,''),b=pinHole(0,true,'');
 return ba3('INSERT CONSTRAINT','Insert constraint = pushes one round part into a hole and lines up its axis, such as a pin or bolt','Mates face + axis',a(PB),b(PA),'pin goes into hole');});
// --- Concentric: discs share a centre
G(['Concentric constraint','Concentric'],function(){function f(p,sh,ax){var o=cyl(p,0,0,34,0,14,BLUE)+cyl(p,sh,0,16,14,14,YEL);if(ax)o+=axisLine(p,0,0,-4,54);return o;}
 return ba3('CONCENTRIC CONSTRAINT','Concentric constraint = makes two circles share the same centre point','Like the rings of a target',f(PB,22,false),f(PA,0,true),'same centre line');});
// --- Mate: faces touch
G(['Mate','Mate constraint'],function(){function f(p,gap,sh){var o=box(p,-26,26,-26,26,0,26,BLUE)+box(p,-18+sh,18+sh,-18,18,26+gap,22,YEL);return o;}
 var after=f(PA,0,0);var a=PA;var r=[a(-18,18,26),a(18,18,26),a(18,-18,26),a(-18,-18,26)];
 after+='<polygon points="'+P(r)+'" fill="none" stroke="'+C.red+'" stroke-width="3" stroke-linejoin="round"/>';
 var q=iso(100,150,0.9);return ba3('MATE CONSTRAINT','Mate constraint = makes two faces of different parts touch and stay together in an assembly','Used in 3D assemblies',f(q,22,14),after,'faces touch');});
// --- Align: front faces on the same plane
G(['Align','Align constraint'],function(){function f(p,dy,line){var o=box(p,-44,-4,-14,14,0,28,BLUE)+box(p,4,44,-14+dy,14+dy,0,28,YEL);if(line){o+=seg3(p,[-52,14,0],[52,14,0],C.red,2.6,'6 3')+seg3(p,[-52,14,28],[52,14,28],C.red,2.6,'6 3');}return o;}
 return ba3('ALIGN CONSTRAINT','Align constraint = lines up edges or points so they sit on the same line','Neat and level',f(PB,-18,false),f(PA,0,true),'edges line up');});
// --- Fixed: part locked to the ground
G(['Fixed','Fixed constraint'],function(){function f(p,fixed){var o=box(p,-44,44,-30,30,-8,8,GRY)+box(p,-18,18,-14,14,0,32,BLUE);
  if(fixed){o+=seg3(p,[-18,14,0],[18,14,0],C.red,3.5);[[-36,-20],[36,-20],[-36,20],[36,20]].forEach(function(q){o+=cyl(p,q[0],q[1],3.5,0,3,GRY,{sw:1.5});});}
  else{var a=p(34,0,16),b=p(60,0,16);o+=ar(a[0],a[1],b[0],b[1],C.slate,2.4);var c=p(-34,0,16),d=p(-60,0,16);o+=ar(c[0],c[1],d[0],d[1],C.slate,2.4);}return o;}
 return ba3('FIXED CONSTRAINT','Fixed constraint = locks a point or shape in place so it cannot move','Anchors the drawing',f(PB,false),f(PA,true),'cannot move','(held in place)');});
// --- Linear: exact distance
G(['Linear constraint'],function(){function f(p,d,dim){var o=box(p,-50,-30,-16,16,0,30,BLUE)+box(p,-30+d,-10+d,-16,16,0,30,YEL);
  if(dim){var u=p(-30,26,0),v=p(-30+d,26,0);o+=ar(u[0]+10,u[1]-4,v[0]-2,v[1]+0,C.red,2.4)+ar(v[0]-10,v[1]+4,u[0]+2,u[1],C.red,2.4)+seg3(p,[-30,16,0],[-30,32,0],C.red,2)+seg3(p,[-30+d,16,0],[-30+d,32,0],C.red,2);o+=lab((u[0]+v[0])/2,(u[1]+v[1])/2+18,'60',C.red,'middle',13);}return o;}
 return ba3('LINEAR CONSTRAINT','Linear constraint = fixes the exact distance between two points or lines','A set length',f(iso(100,126,0.9),34,false),f(iso(300,120,0.9),60,true),'distance locked');});
// --- Perpendicular: leaning wall becomes upright
G(['Perpendicular','Perpendicular constraint'],function(){function f(p,lean,mark){var o=box(p,-34,34,-22,22,-6,6,GRY)+prism(p,rectPts(-30,30,-4,4),0,46,BLUE,{sx:lean});
  if(mark){o+=pg(P([p(-30,4,0),p(-30,4,12),p(-18,4,12),p(-18,4,0)]),'none',C.red,2.4);}return o;}
 return ba3('PERPENDICULAR CONSTRAINT','Perpendicular constraint = locks two lines so they always meet at exactly 90°','A right angle',f(PB,22,false),f(PA,0,true),'always at 90°');});
// --- Parallel: two bars become parallel
G(['Parallel','Parallel constraint'],function(){function f(p,ang,ln2){var o=plate(p,46)+box(p,-34,34,-26,-14,0,14,BLUE)+prism(p,rotPts(rectPts(-34,34,14,26),0,20,ang),0,14,YEL);
  if(ln2){o+=seg3(p,[-34,-20,14],[34,-20,14],C.red,2.4,'6 3')+seg3(p,[-34,20,14],[34,20,14],C.red,2.4,'6 3');}return o;}
 return ba3('PARALLEL CONSTRAINT','Parallel constraint = locks two lines so they always stay the same distance apart and never meet','If one moves, the other follows',f(iso(100,126,0.85),-14,false),f(iso(300,126,0.85),0,true),'always parallel');});
// --- Tangent: cylinder touched by a flat face along one line
G(['Tangent constraint','Tangency'],function(){function f(p,gap,line){var o=cyl(p,0,0,20,0,34,BLUE)+box(p,20+gap,34+gap,-30,30,0,34,YEL);
  if(line)o+=seg3(p,[20,0,0],[20,0,34],C.red,3.5);return o;}
 return ba3('TANGENT CONSTRAINT','Tangent constraint = makes a line or curve just touch a circle at one point, without crossing it','Smooth join',f(iso(100,116,0.8),44,false),f(iso(300,116,0.8),0,true),'touches along one line');});
// --- Radius / diameter: round part with its size locked
G(['Radius constraint','Diameter constraint'],function(){function f(p,r,dim){var o=cyl(p,0,0,r,0,16,BLUE);if(dim){var a=p(0,0,16),b=p(r,0,16);o+=seg3(p,[0,0,16],[r,0,16],C.red,3)+ci(a[0],a[1],3.5,C.red);var m=p(r*0.5,0,16);o+=lab(b[0]+20,b[1]-2,'R30',C.red,'start',13);}return o;}
 return ba3('RADIUS / DIAMETER CONSTRAINT','Radius or diameter constraint = sets the exact size of a circle or arc, and keeps it','Size is locked',f(PB,20,false),f(PA,34,true),'exact size locked');});
// --- Rotational: plate turns about a pin only
G(['Rotational constraint'],function(){function f(p,ang,arc){var o=box(p,-30,60,-40,40,-8,8,GRY)+prism(p,rotPts(rectPts(-8,44,-9,9),0,0,ang),0,10,BLUE)+cyl(p,0,0,6,0,16,YEL);
  if(arc){var i,pts=[];for(i=0;i<=10;i++){var t=(2+ i*3)*Math.PI/180,q=p(36*Math.cos(t),36*Math.sin(t),20);pts.push(q);}o+='<polyline points="'+P(pts)+'" fill="none" stroke="'+C.red+'" stroke-width="2.6" stroke-linecap="round"/>';var e=pts[pts.length-1],f2=pts[pts.length-2];o+=ar(f2[0],f2[1],e[0]+(e[0]-f2[0])*0.4,e[1]+(e[1]-f2[1])*0.4,C.red,2.6);}return o;}
 return ba3('ROTATIONAL CONSTRAINT','Rotational constraint = lets a part turn around one axis only, such as a hinge or wheel','Controls movement',f(iso(96,120,0.8),0,false),f(iso(296,120,0.8),32,true),'can only turn here');});

// ===== Boolean operations =====
var CY={top:'#fef9c3',lo:'#fde68a',hi:'#f5c542'},PK={top:'#fee2e2',lo:'#fca5a5',hi:'#f87171'},GRNB={top:'#bbf7d0',lo:'#4ade80',hi:'#22c55e'};
function PQ(x){return iso(x,122,0.95);}
function lb(p,x,y,z,t,c){var q=p(x,y,z);return lab(q[0],q[1],t,c||C.navy,'middle',13);}
G(['Boolean union','Union','Add','Add operation'],function(){
 var p=PQ(100),q=PQ(300),o='';
 o+=box(p,-40,0,-22,22,0,34,BLUE)+cyl(p,0,0,22,0,34,YEL);
 o+=lab(70,176,'A',C.navy,'middle',13)+lab(130,176,'B',C.navy,'middle',13);
 o+=ar(176,112,224,112,C.red,2.6);
 var up=[[-40,-22],[-40,22]],k,n=24;for(k=0;k<=n;k++){var t=Math.PI/2-k*Math.PI/n;up.push([22*Math.cos(t),22*Math.sin(t)]);}
 o+=prism(q,up,0,34,BLUE);
 o+=lab(300,176,'A + B',C.red,'middle',13);
 return F('BOOLEAN UNION',o,'Union (add) = join two solids into one','Total = both shapes together');});
G(['Boolean subtraction','Subtract','Subtract operation'],function(){
 var p=PQ(100),q=PQ(300),o='';
 o+=box(p,-34,34,-34,34,0,30,BLUE)+cyl(p,0,0,13,-6,70,PK);
 o+=lab(70,176,'A',C.navy,'middle',13)+lab(140,176,'B (tool)',C.navy,'middle',13);
 o+=ar(176,112,224,112,C.red,2.6);
 o+=box(q,-34,34,-34,34,0,30,BLUE)+hole(q,0,0,13,30);
 o+=lab(300,176,'A − B (hole)',C.red,'middle',13);
 return F('BOOLEAN SUBTRACTION',o,'Subtraction = one solid cuts a shape out of another, like drilling a hole','Result = A with B removed');});
G(['Boolean intersection','Intersect operation'],function(){
 var p=PQ(100),q=PQ(300),o='';
 o+=box(p,-44,44,-12,12,0,24,BLUE)+box(p,-12,12,-44,44,0,24,YEL,{topc:'#fef9c3'});
 o+=box(p,-12,12,-12,12,0,24,GRNB,{sw:2.4});
 o+=lab(100,176,'A and B overlap',C.navy,'middle',13);
 o+=ar(176,112,224,112,C.red,2.6);
 o+=box(q,-12,12,-12,12,0,24,GRNB);
 o+=lab(300,176,'only the overlap stays',C.red,'middle',13);
 return F('BOOLEAN INTERSECTION',o,'Intersect = keep only the part where two solids overlap','Everything else is removed');});
// ===== arrays =====
G(['Linear array','Array'],function(){
 var p=iso(110,106,0.95),o='',i;
 for(i=4;i>=0;i--){o+=box(p,i*46-10,i*46+10,-12,12,0,24,i?{top:'#dbeafe',lo:'#bfdbfe',hi:'#93c5fd'}:{top:'#93c5fd',lo:'#2563eb',hi:'#1d4ed8'});}
 var a=p(0,-34,24),u=p(0,30,0),v=p(46,30,0);
 o+=lab(a[0],a[1]-8,'original',C.slate,'middle',12);
 o+=ar(u[0]+10,u[1]+8,v[0]-2,v[1]+3,C.red,2.2)+ar(v[0]-10,v[1]+12,u[0]+2,u[1]+17,C.red,2.2)+lab((u[0]+v[0])/2,(u[1]+v[1])/2+30,'spacing',C.red,'middle',12);
 return F('LINEAR ARRAY',o,'Array = copies of a feature repeated in a pattern: in a line, in rows and columns, or round a centre','The dark shape is the original');});
G(['Box array','Rectangular array'],function(){
 var p=iso(160,56,0.95),o='',i,j;
 for(i=2;i>=0;i--)for(j=2;j>=0;j--){var d=(i===0&&j===0);o+=box(p,i*38-10,i*38+10,j*38-10,j*38+10,0,20,d?{top:'#93c5fd',lo:'#2563eb',hi:'#1d4ed8'}:BLUE);}
 o+=lab(310,100,'rows and',C.red,'middle',12)+lab(310,114,'columns',C.red,'middle',12);
 return F('BOX ARRAY',o,'A box array repeats a feature in rows and columns, like a grid.','');});
G(['Radial array'],function(){
 var p=iso(170,108,1.05),o,i;
 o=cyl(p,0,0,54,0,12,BLUE);
 var ring='M'+circPts(0,0,36,60).map(function(q){var r=p(q[0],q[1],12);return r[0].toFixed(1)+','+r[1].toFixed(1);}).join('L')+'Z';
 o+='<path d="'+ring+'" fill="none" stroke="'+C.red+'" stroke-width="1.6" stroke-dasharray="5 4"/>';
 var holes='';
 for(i=0;i<8;i++){var a=i*Math.PI/4-Math.PI/2,x=36*Math.cos(a),y=36*Math.sin(a);holes+=pg(P(circPts(x,y,7,24).map(function(q){return p(q[0],q[1],12);})),i===5?'#7f1d1d':'#334155',C.navy,2);}
 o+=holes;
 var d1=p(36*Math.cos(3*Math.PI/4),36*Math.sin(3*Math.PI/4),12),d2=p(36*Math.cos(-Math.PI/4),36*Math.sin(-Math.PI/4),12);
 o+='<line x1="'+d1[0].toFixed(1)+'" y1="'+d1[1].toFixed(1)+'" x2="'+d2[0].toFixed(1)+'" y2="'+d2[1].toFixed(1)+'" stroke="'+C.red+'" stroke-width="1.6" stroke-dasharray="5 4"/>';
 var c=p(0,0,12);o+=ci(c[0],c[1],3.5,C.red);
 var f=p(36*Math.cos(3*Math.PI/4),36*Math.sin(3*Math.PI/4),12);o+=ar(62,70,f[0]-9,f[1]-3,C.slate,1.8)+lab(40,66,'original',C.slate,'middle',12);
 o+=lab(322,78,'features repeated',C.red,'middle',12)+lab(322,92,'equally around',C.red,'middle',12)+lab(322,106,'a centre point',C.red,'middle',12);
 o+=lab(322,130,'PCD = pitch circle',C.red,'middle',12)+lab(322,144,'diameter',C.red,'middle',12);
 return F('RADIAL ARRAY',o,'Radial array = geometry or features repeated equally around a centre point','PCD (pitch circle diameter) = the diameter of the circle through the centres of the features');});
// ===== mirror =====
G(['Mirror','Mirror feature'],function(){
 var p=iso(200,128,0.95),o='',R=0.7071;
 function uv(pts){return pts.map(function(q){return [(q[0]+q[1])*R,(q[1]-q[0])*R];});}
 function U(u,v,z){return p((u+v)*R,(v-u)*R,z);}
 var A=[[-70,-22],[-16,-22],[-16,22],[-50,22],[-70,6]],B=A.map(function(q){return [-q[0],q[1]];}).reverse();
 o+=prism(p,uv(A),0,34,BLUE);
 var pl=[U(0,-34,-4),U(0,34,-4),U(0,34,56),U(0,-34,56)];
 o+='<polygon points="'+P(pl)+'" fill="'+C.red+'" fill-opacity="0.12" stroke="'+C.red+'" stroke-width="2" stroke-dasharray="7 4"/>';
 o+=prism(p,uv(B),0,34,{top:'#eff6ff',lo:'#bfdbfe',hi:'#93c5fd'});
 var t=U(0,-34,56);o+=lab(t[0],t[1]-6,'mirror line',C.red,'middle',12);
 o+=lab(100,176,'original',C.slate,'middle',12)+lab(300,176,'mirrored copy',C.red,'middle',12);
 return F('MIRROR',o,'Mirror = copy a shape to the other side of a line, like a reflection','');});
// ===== boss and blind hole =====
G(['Boss'],function(){
 var p=iso(150,128,0.9),o=box(p,-60,60,-34,34,0,14,BLUE)+cyl(p,0,0,18,14,22,BLUE)+pg(P(circPts(0,0,8,36).map(function(v){return p(v[0],v[1],36);})),'#1e3a8a',C.navy,2);
 var t=p(14,-8,28);o+=ar(296,94,t[0]+14,t[1]+2,C.red,2.2)+lab(300,80,'boss = a round',C.red,'start',12)+lab(300,94,'raised part',C.red,'start',12)+lab(300,108,'with a hole',C.red,'start',12)+lab(300,122,'for a screw',C.red,'start',12);
 return F('BOSS',o,'Boss = a raised round part that sticks out of a surface, often with a hole for a screw or shaft','Not the manager');});
G(['Blind hole'],function(){
 var p=iso(140,124,0.9),o=box(p,-44,44,-44,44,0,50,BLUE)+hole(p,0,0,13,50),i;
 var rim=circPts(0,0,13,36),lowz=18;
 // hidden hole walls and bottom (dashed)
 var back=rim.filter(function(q){return q[0]+q[1]<=0.01;});
 o+='<polyline points="'+P(circPts(0,0,13,36).concat([[13,0]]).map(function(q){return p(q[0],q[1],lowz);}))+'" fill="none" stroke="'+C.navy+'" stroke-width="1.8" stroke-dasharray="4 3"/>';
 [[13,0],[-13,0],[0,13],[0,-13]].forEach(function(q){var a=p(q[0],q[1],50),b=p(q[0],q[1],lowz);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.navy+'" stroke-width="1.8" stroke-dasharray="4 3"/>';});
 var t=p(13,0,34);o+=ar(286,104,t[0]+14,t[1]+2,C.red,2.2)+lab(290,96,'blind hole:',C.red,'start',12)+lab(290,110,'does not go all',C.red,'start',12)+lab(290,124,'the way through',C.red,'start',12);
 var bt=p(0,0,lowz);o+=ci(bt[0],bt[1],3,C.red);
 return F('BLIND HOLE',o,'Blind hole = a hole that does not go all the way through','Through hole goes through both sides');});
// ===== cut-away =====
G(['Cut-away'],function(){
 var p=iso(140,146,1.0),o=box(p,0,50,0,50,0,25,BLUE)+box(p,0,25,0,50,25,25,BLUE)+box(p,25,50,0,25,25,25,BLUE);
 var OR='#fcd34d',OD='#f5b50a';
 o+=pg(P([p(25,25,25),p(50,25,25),p(50,50,25),p(25,50,25)]),OR,C.navy,2);
 o+=pg(P([p(25,25,25),p(25,50,25),p(25,50,50),p(25,25,50)]),OD,C.navy,2);
 o+=pg(P([p(25,25,25),p(50,25,25),p(50,25,50),p(25,25,50)]),'#fde68a',C.navy,2);
 var t=p(40,25,38);o+=ar(284,100,t[0]+14,t[1]+2,C.red,2.2)+lab(288,92,'a corner is',C.red,'start',12)+lab(288,106,'cut away to',C.red,'start',12)+lab(288,120,'show the inside',C.red,'start',12);
 return F('CUT-AWAY',o,'Cut-away = part of the outside is removed in the picture to show what is inside','Used in exploded and technical views');});

// ===== material cards: flat swatch -> 3D block =====
function shade(hexc,f){var c=hx(hexc).map(function(v){return Math.max(0,Math.min(255,Math.round(f>=1?v+(255-v)*(f-1):v*f)));});return '#'+c.map(function(v){return ('0'+v.toString(16)).slice(-2);}).join('');}
function mat3d(svg){var two=/x="95" y="140"/.test(svg);
 return svg.replace(/<rect x="40" y="62" width="110" height="110"[^>]*\/>/,function(m){
  var f=(m.match(/fill="(#[0-9a-fA-F]{6})"/)||[])[1];if(!f)return m;
  var p=iso(95,116,1.0),S=54,col={top:shade(f,1.35),lo:f,hi:shade(f,0.78)};
  return box(p,0,S,0,S,0,S,col)+'<rect x="34" y="'+(two?106:107)+'" width="122" height="'+(two?44:26)+'" rx="7" fill="'+f+'" stroke="'+C.navy+'" stroke-width="1.6"/>';});}
Object.keys(X.map).forEach(function(k){var fn=X.map[k];if(typeof fn!=='function'||fn.__m3)return;var w=function(){var r=fn.apply(this,arguments);return (typeof r==='string'&&r.indexOf('x="40" y="62" width="110" height="110"')>=0)?mat3d(r):r;};w.__m3=1;X.map[k]=w;});
// ===== frustum and wedge helpers =====
function frustum(p,x0,x1,y0,y1,h,ins,col){var o='';
 o+=pg(P([p(x0,y1,0),p(x1,y1,0),p(x1-ins,y1-ins,h),p(x0+ins,y1-ins,h)]),col.lo,C.navy,2);
 o+=pg(P([p(x1,y0,0),p(x1,y1,0),p(x1-ins,y1-ins,h),p(x1-ins,y0+ins,h)]),col.hi,C.navy,2);
 o+=pg(P([p(x0+ins,y0+ins,h),p(x1-ins,y0+ins,h),p(x1-ins,y1-ins,h),p(x0+ins,y1-ins,h)]),col.top,C.navy,2);return o;}
// bar tapering along x
function taperBar(p,x0,x1,a,b,col){var o='',zc=a;
 o+=pg(P([p(x0,a,0),p(x1,b,zc-b),p(x1,b,zc+b),p(x0,a,2*a)]),col.lo,C.navy,2);
 o+=pg(P([p(x0,-a,2*a),p(x1,-b,zc+b),p(x1,b,zc+b),p(x0,a,2*a)]),col.top,C.navy,2);
 o+=pg(P([p(x1,-b,zc-b),p(x1,b,zc-b),p(x1,b,zc+b),p(x1,-b,zc+b)]),col.hi,C.navy,2);return o;}
G(['Taper'],function(){var p0=iso(76,116,1.0);function U(u,v,z){return p0(u*0.866+v*0.5,-u*0.5+v*0.866,z);}
 var o=taperBar(U,0,170,18,7,BLUE);
 o+=lab(200,64,'gets steadily narrower',C.red,'middle',13)+lab(104,172,'wide end',C.slate,'middle',12)+lab(296,172,'narrow end',C.slate,'middle',12);
 return F('TAPER',o,'Taper = a shape that gets steadily thinner along its length','Like a pencil point');});
G(['Draft angle analysis','Draft angle'],function(){var p=iso(130,130,1.0),o=frustum(p,-40,40,-40,40,56,7,BLUE);
 var a=p(40,40,0),b=p(33,33,56);
 o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+a[0]+'" y2="'+(a[1]-56)+'" stroke="'+C.red+'" stroke-width="1.6" stroke-dasharray="5 3"/>';
 o+=ar(292,92,b[0]+8,b[1]+4,C.red,2)+lab(296,84,'slight slope',C.red,'start',12)+lab(296,98,'on the sides',C.red,'start',12);
 return F('DRAFT ANGLE ANALYSIS',o,'Draft angle = a small slope on the sides of a moulded part so it can be removed from the mould easily','Usually 1° to 5°');});
G(['Tongue and groove (T&G)'],function(){var p=iso(196,118,0.9),o='',Y1={top:'#fde68a',lo:'#f5b50a',hi:'#d99a06'},Y2={top:'#fef3c7',lo:'#fcd34d',hi:'#f5b50a'};
 o+=box(p,-96,-34,-30,30,0,6,Y1)+box(p,-96,-42,-30,30,6,6,Y1)+box(p,-96,-34,-30,30,12,6,Y1);
 o+=box(p,-16,50,-30,30,0,18,Y2)+box(p,-30,-16,-30,30,6,6,Y2);
 var t=p(-24,30,9);
 o+=ar(290,72,t[0]+8,t[1]-4,C.red,2.2)+lab(290,64,'tongue fits into',C.red,'start',12)+lab(290,78,'groove',C.red,'start',12);
 o+=lab(86,176,'groove',C.slate,'middle',12)+lab(300,176,'tongue',C.slate,'middle',12);
 return F('TONGUE AND GROOVE (T&G)',o,'Tongue and groove (T&G) = boards with a tongue on one edge that slots into a groove on the next','Used for floors, walls and ceilings');});
G(['Stock model'],function(){var o='',p=iso(100,118,0.95),q=iso(300,118,0.95);
 o+=box(p,-34,34,-26,26,0,40,GRY);
 o+=box(q,-34,34,-26,26,0,12,BLUE)+box(q,-34,-10,-26,26,12,28,BLUE)+box(q,10,34,-26,26,12,28,BLUE);
 o+=ar(176,112,224,112,C.red,2.6)+lab(100,176,'stock (block)',C.slate,'middle',12)+lab(300,176,'machined part',C.slate,'middle',12);
 return F('STOCK MODEL',o,'Stock model = the raw block of material a part is cut from, shown before machining','Used in CAM simulation');});
G(['Constraint fixing point'],function(){var p=iso(150,124,1.0),o='';
 o+=box(p,-44,44,-30,30,0,34,{top:'#eff6ff',lo:'#dbeafe',hi:'#bfdbfe'},{sw:1.6});
 o+=box(p,-30,30,-20,20,0,34,BLUE);
 var c=p(30,20,0);o+=ci(c[0],c[1],7,C.red,C.navy,2);
 o+=ar(300,86,c[0]+10,c[1]-6,C.red,2.2)+lab(304,78,'fixing point',C.red,'start',13);
 return F('CONSTRAINT FIXING POINT',o,'Constraint fixing point = a point locked in place so the rest of the drawing has something to be measured from','Like a nail in a map');});
// ===== assembly family =====
['Assembly','Sub-assembly','Bill of Materials (BOM)','Component','Assembly drawing','Library component'].forEach(function(n){
 G([n],function(){var o='',pa=iso(62,124,0.7),pb=iso(140,124,0.7),pc=iso(218,124,0.7),pd=iso(332,136,0.7);
  o+=box(pa,-28,28,-28,28,0,36,BLUE)+lab(62,168,'part A',C.navy,'middle',12);
  o+=box(pb,-28,28,-28,28,0,36,GRN)+lab(140,168,'part B',C.navy,'middle',12);
  o+=box(pc,-28,28,-28,28,0,36,YEL)+lab(218,168,'part C',C.navy,'middle',12);
  o+=ar(262,112,294,112,C.red,2.4);
  o+=box(pd,-24,24,-24,24,0,24,BLUE)+box(pd,-24,24,-24,24,24,24,GRN)+box(pd,-24,24,-24,24,48,24,YEL);
  o+=lab(332,62,'ASSEMBLY',C.red,'middle',11)+lab(332,172,'A + B + C',C.navy,'middle',12);
  return F(n==='Bill of Materials (BOM)'?'BILL OF MATERIALS (BOM)':n.toUpperCase(),o,'Assembly = several separate parts (components) joined together to make one product','Sub-assembly = a smaller group inside it');});});
// ===== surface development =====
G(['Surface development'],function(){var p=iso(76,126,0.95),o=cyl(p,0,0,24,0,50,BLUE);
 var q=iso(250,116,0.95);
 o+=ar(142,100,176,100,C.red,2.4);
 o+=pg(P([q(-30,-60,0),q(-30,60,0),q(30,60,0),q(30,-60,0)]).replace(/^/,''),'#bfdbfe',C.navy,2);
 o+=lab(76,176,'cylinder',C.slate,'middle',12)+lab(270,176,'curved surface laid flat',C.slate,'middle',12);
 var a=q(-30,-60,0),b=q(-30,60,0);o+=lab(250,64,'width = π × D',C.red,'middle',12);
 var c=q(30,60,0);o+=lab(352,126,'H',C.red,'start',13);
 return F('SURFACE DEVELOPMENT',o,'Development = a 3D shape opened out into a flat pattern','Not "growth" or "a new event"');});

// ===== re-skin helper: keep the old title + caption, replace only the drawing =====
function splice(old,body){var e=old.indexOf('</text>');if(e<0)return old;e+=7;var c=old.lastIndexOf('<rect x="10" y="');if(c<e)return old;return old.slice(0,e)+body+old.slice(c).replace(/<circle[^>]*fill="#fde047"[^>]*>(<\/circle>)?/g,'');}
function redo(subj,names,fn){names.forEach(function(n){var k=subj.toLowerCase()+'|'+n.toLowerCase(),prev=X.map[k]||X.map[n.toLowerCase()];if(!prev)return;
 X.map[k]=function(){var old=prev.apply(this,arguments);if(typeof old!=='string')return old;return splice(old,fn(n)).replace(/<circle[^>]*cy="120" r="[\d.]+"[^>]*fill="#fde047"[^>]*>(<\/circle>)?/g,'');};});}
var PWWs='Practical Woodworking',PMWs='Practical Metalworking',DMs='Design & Manufacture',ESs='Engineering Science',GCs='Graphic Communication';
var WL={top:'#fbeed0',lo:'#f0d9a8',hi:'#d9b06a'},WD={top:'#e8c387',lo:'#d9a864',hi:'#b9823a'},WB={top:'#b98a52',lo:'#9a6a30',hi:'#7a4a1c'},ST={top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'},SD={top:'#94a3b8',lo:'#64748b',hi:'#475569'};
function tx2(x,y,t,c,a,s){return lab(x,y,t,c,a||'middle',s||12);}
function rl(x,y,t,c){return lab(x,y,t,c||C.red,'middle',12);}
function dashEll(p,cx,cy,r,z){return '<polygon points="'+P(circPts(cx,cy,r,24).map(function(q){return p(q[0],q[1],z);}))+'" fill="none" stroke="'+C.navy+'" stroke-width="1.8" stroke-dasharray="4 3"/>';}
function holeW(p,cx,cy,r,z){return pg(P(circPts(cx,cy,r,24).map(function(q){return p(q[0],q[1],z);})),'#5b3a14',C.navy,1.8);}
// ===== boards =====
function slab(p,kind,w){var o='',h=14;w=w||38;
 o+=box(p,-w,w,-w,w,0,h,kind==='mdf'?{top:'#e7d3a8',lo:'#d9bd8a',hi:'#c4a36a'}:kind==='chip'?{top:'#f1d9a6',lo:'#e4bd78',hi:'#c9975a'}:WL);
 var i,rn=[[-20,-10],[-5,18],[12,-20],[22,6],[-26,14],[4,-2],[18,24],[-12,-26],[28,-14],[-30,-4],[8,12],[-4,-18]];
 if(kind==='chip')rn.forEach(function(q,j){var a=p(q[0],q[1],h),b=p(q[0]+7,q[1]+2,h);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+(j%2?'#a8742f':'#7a4a1c')+'" stroke-width="3" stroke-linecap="round"/>';});
 if(kind==='block'){for(i=-30;i<=30;i+=15){o+=seg3(p,[i,-w,h],[i,w,h],'#c89150',1.4);}}
 if(kind==='mdf'){for(i=0;i<14;i++){var q=rn[i%rn.length],a=p(q[0]+i,q[1]-i,h);o+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="0.9" fill="#a8885a"/>';}}
 return o;}
['Blockboard','Chipboard','MDF','Manufactured board'].forEach(function(n){});
redo(PWWs,['Blockboard','Chipboard','MDF','Manufactured board'],function(){var o='',a=iso(70,120,0.62),b=iso(200,120,0.62),c=iso(330,120,0.62);
 o+=tx2(70,60,'BLOCKBOARD',C.blue)+slab(a,'block')+tx2(70,170,'strips inside',C.slate);
 o+=tx2(200,60,'CHIPBOARD',C.blue)+slab(b,'chip')+tx2(200,170,'chips + glue',C.slate);
 o+=tx2(330,60,'MDF',C.blue)+slab(c,'mdf')+tx2(330,170,'fine fibres, smooth',C.slate);return o;});
redo(PWWs,['Plywood'],function(){var p=iso(200,118,0.9),o='',i,z=0,cols=[WD,WL,WD,WL,WD];
 for(i=0;i<5;i++){o+=box(p,-60,60,-30,30,z,7,cols[i],{sw:1.6});z+=7;}
 o+=seg3(p,[-60,30,7],[60,30,7],'#7a4a1c',1.2);
 o+=rl(200,178,'thin layers, grain at 90° to each other');return o;});
redo(PWWs,['Hardboard'],function(){var p=iso(200,124,0.85),o=box(p,-64,64,-34,34,0,6,{top:'#a8742f',lo:'#7a4a1c',hi:'#5a3512'});return o+tx2(200,62,'thin, hard and smooth on one side',C.slate)+rl(200,178,'made from wood fibres pressed together');});
redo(PWWs,['Veneered board'],function(){var p=iso(180,128,0.95),o=box(p,-54,54,-28,28,-4,4,WD)+box(p,-54,54,-28,28,0,22,{top:'#d9a864',lo:'#e8cf9b',hi:'#c9ad74'})+box(p,-54,54,-28,28,22,4,WD);
 var t=p(40,-20,26);o+=ar(312,76,t[0]+6,t[1]-2,C.red,2)+tx2(336,68,'thin layer of',C.red,'middle',12)+tx2(336,82,'real wood',C.red)+tx2(190,178,'cheap board in the middle',C.slate);return o;});

// ===== PWW joints =====
function dark(){return '#5b3a14';}
function slotX(p,x,y0,y1,z0,z1){return pg(P([p(x,y0,z0),p(x,y1,z0),p(x,y1,z1),p(x,y0,z1)]),'#5b3a14',C.navy,1.8);}
redo(PWWs,['Dowel joint'],function(){var p=iso(200,128,0.85),o='';
 o+=box(p,-92,-52,-28,28,0,40,WL)+holeW(p,-52,0,0.01,0);
 // hole on facing face (x=-52 visible)
 o+='<polygon points="'+P(circPts(0,0,8,24).map(function(q){return p(-52,q[0],20+q[1]);}))+'" fill="#5b3a14" stroke="'+C.navy+'" stroke-width="1.8"/>';
 var d=cyl(p,0,0,0.01,0,0,WD);
 o+=prism(p,[[-44,-6],[-44,6],[44,6],[44,-6]],14,12,{top:'#c98b3c',lo:'#a8742f',hi:'#8a5a22'},{sw:1.6});
 o+=box(p,52,92,-28,28,0,40,WD)+'<polygon points="'+P(circPts(0,0,8,24).map(function(q){return p(52,q[0],20+q[1]);}))+'" fill="none" stroke="'+C.navy+'" stroke-width="1.6" stroke-dasharray="4 3"/>';
 var h=p(-52,0,20);o+=tx2(78,172,'hole',C.slate);
 o+=ar(200,166,200,142,C.red,2)+rl(200,180,'dowel (round pin)')+tx2(330,172,'hole',C.slate);return o;});
redo(PWWs,['Dowel rod'],function(){var p=iso(200,124,0.95),o='';
 o+=prism(p,circPts(0,0,1,6).map(function(q){return q;}),0,0,WD);
 var L=[[-78,-9],[-78,9],[78,9],[78,-9]];
 // horizontal rod along x as hexagonal-ish cylinder via rotated view
 o+=prism(p,[[-70,-8],[70,-8],[70,8],[-70,8]],10,16,{top:'#d9a864',lo:'#c98b3c',hi:'#9a6a30'});
 o+=tx2(200,64,'long round wooden rod',C.slate)+rl(200,174,'cut into short dowels to join wood');return o;});
redo(PWWs,['Mortise and tenon joint'],function(){var p=iso(196,132,0.9),o='';
 o+=box(p,-70,-44,-24,24,0,68,WL)+slotX(p,-44,-8,8,18,50);
 o+=box(p,-28,-12,-8,8,24,26,WD,{sw:1.8})+box(p,-12,70,-14,14,18,38,WD);
 var m=p(-44,0,34),t=p(-20,8,36);
 o+=ar(110,76,m[0]-4,m[1]-6,C.blue,2)+tx2(110,68,'mortise = slot',C.blue)+ar(250,162,t[0]+8,t[1]+6,C.red,2)+rl(262,174,'tenon = tongue');return o;});
function mt2(through){return function(){var o='',pa=iso(100,130,0.78),pb=iso(300,130,0.78);
 function post(p,vis){var q=box(p,-26,26,-22,22,0,70,WL);if(vis==='through')q+=slotX(p,26,-9,9,22,48);return q;}
 o+=tx2(100,58,'THROUGH',C.blue,'middle',12)+tx2(300,58,'STOPPED (blind)',C.blue,'middle',12);
 o+=post(pa,'through')+prism(pa,rectPts(-8,8,26,48),22,26,{top:'#d9a864',lo:'#e6c791',hi:'#b9823a'});
 o+=box(pb,-26,26,-22,22,0,70,WL)+'<polygon points="'+P([pb(26,-9,22),pb(26,9,22),pb(26,9,48),pb(26,-9,48)])+'" fill="none" stroke="'+C.navy+'" stroke-width="1.6" stroke-dasharray="4 3"/>';
 o+=tx2(100,176,'slot goes all the way through',C.slate)+tx2(300,176,'slot stops inside: hidden',C.slate);return o;};}
redo(PWWs,['Through mortise and tenon','Stopped mortise','Through mortise','Stopped mortise and tenon'],mt2());
redo(PWWs,['Lap joint'],function(){var p=iso(200,128,1.0),o='';
 o+=box(p,-64,-12,-14,14,0,18,WL)+box(p,-12,12,-14,14,0,9,WL)+box(p,-12,12,-14,14,9,9,WD)+box(p,12,64,-14,14,0,18,WD);
 var t=p(0,10,18);o+=ar(290,88,t[0]+8,t[1]+4,C.red,2)+rl(312,80,'overlapping part')+tx2(110,160,'both pieces cut',C.slate)+tx2(110,174,'half-thickness',C.slate);return o;});
redo(PWWs,['Cross halving joint'],function(){var p=iso(200,134,0.9),o='';
 o+=box(p,-64,-12,-12,12,0,16,WL)+box(p,-12,12,-12,12,0,8,WL)+box(p,12,64,-12,12,0,16,WL);
 var up=iso(200,88,0.9);
 o+=prism(up,rectPts(-12,12,-60,-12),0,16,WD)+prism(up,rectPts(-12,12,12,60),0,16,WD)+prism(up,rectPts(-12,12,-12,12),8,8,WD);
 o+=tx2(110,168,'bottom half removed',C.slate)+tx2(316,64,'top half removed',C.slate);return o;});
redo(PWWs,['Corner rebate joint','Rebate joint'],function(){var p=iso(180,128,0.95),o='';
 o+=box(p,-40,40,-26,26,0,10,WL)+box(p,-40,-12,-26,26,10,12,WL)+box(p,-12,40,-26,26,0,10,WL);
 var t=p(-12,0,16);o+=ar(300,92,t[0]+6,t[1]-4,C.red,2)+rl(334,66,'rebate = a step')+rl(334,80,'cut along an edge');
 o+=box(iso(310,150,0.8),-28,28,-20,20,0,14,WD)+tx2(310,178,'other piece fits',C.slate);return o;});
redo(PWWs,['Mitre joint'],function(){var p=iso(150,96,1.0),o='';
 o+=prism(p,[[-60,-10],[10,-10],[-10,10],[-60,10]],0,14,WD)+prism(p,[[10,-10],[10,60],[-10,60],[-10,10]],0,14,WL);
 var t=p(0,0,14);o+=ar(228,92,t[0]+6,t[1]+2,C.red,2)+'<text x="268" y="94" text-anchor="start" font-size="14" font-weight="800" fill="'+C.red+'">45° + 45°</text><text x="268" y="112" text-anchor="start" font-size="14" font-weight="800" fill="'+C.red+'">= a 90° corner</text>';return o;});
function housing(){var o='',pa=iso(100,128,0.9),pb=iso(300,128,0.9);
 function bd(p,stopped){var q=box(p,-34,34,-34,34,0,8,WL)+box(p,-34,-8,-34,34,8,10,WL)+box(p,8,34,-34,34,8,10,WL);if(stopped)q+=box(p,-8,8,10,34,8,10,WL);return q;}
 o+=tx2(100,58,'THROUGH',C.blue)+tx2(300,58,'STOPPED',C.blue)+bd(pa,0)+bd(pb,1)+tx2(100,172,'groove reaches both edges',C.slate)+tx2(300,172,'groove stops before the edge',C.slate);return o;}

redo(PWWs,['Rubbed joint'],function(){var p=iso(196,108,0.9),o='';
 o+=box(p,-70,-3,-24,24,0,14,WD)+box(p,-3,3,-24,24,0,14,{top:'#fde047',lo:'#facc15',hi:'#eab308'},{sw:1})+box(p,3,70,-24,24,0,14,WD);
 o+=rl(200,56,'glue on the edges, then rub')+tx2(200,176,'two boards slid together until the glue grips',C.slate);return o;});
redo(PWWs,['Biscuit joint'],function(){var p=iso(200,112,0.9),o='';
 o+=box(p,-72,-10,-26,26,0,16,WL)+prism(p,circPts(0,0,1,4),0,0,WL);
 o+=prism(p,[[-12,-14],[-12,14],[12,14],[12,-14]].map(function(q){return q;}),5,6,{top:'#a8742f',lo:'#8a5a22',hi:'#6e4519'},{sw:1.6});
 o+=box(p,10,72,-26,26,0,16,WD);
 o+=tx2(110,60,'board 1',C.slate)+tx2(290,60,'board 2',C.slate)+ar(200,160,200,134,C.red,2)+rl(200,180,'biscuit (oval piece of beech)');return o;});
redo(PWWs,['Haunched mortise and tenon','Haunch'],function(){var p=iso(196,132,0.9),o='';
 o+=box(p,-70,-44,-24,24,0,68,WL)+slotX(p,-44,-8,8,18,50);
 o+=box(p,-28,-12,-8,8,24,26,WD,{sw:1.8})+box(p,-28,-18,-8,8,50,0.01,WD)+box(p,-18,-12,-8,8,24,26,WD)+box(p,-12,70,-14,14,18,38,WD)+box(p,-28,-12,-8,8,24,18,WD);
 var h=p(-20,0,50);o+=ar(300,70,h[0]+8,h[1]-2,C.red,2)+rl(332,62,'haunch (small step)');return o;});
redo(PWWs,['Stile and rail','Flat-frame construction','Frame and panel'],function(){var p=iso(200,126,0.85),o='';
 o+=box(p,-60,-46,-6,6,0,70,WD)+box(p,-60,60,-6,6,0,12,WD)+box(p,-60,60,-6,6,58,12,WD)+box(p,46,60,-6,6,0,70,WD)+box(p,-46,46,-3,3,12,46,{top:'#fbeed0',lo:'#fff7e0',hi:'#f0d9a8'},{sw:1.4});
 var st=p(-53,0,30),rl2=p(30,0,64);o+=rl(80,172,'stile (upright)')+ar(80,162,st[0]-3,st[1]+4,C.red,1.8)+rl(325,60,'rail (cross piece)')+ar(318,66,rl2[0]+4,rl2[1]-3,C.red,1.8)+tx2(200,100,'panel',C.slate);return o;});
redo(PWWs,['Carcase construction'],function(){var p=iso(196,138,0.8),o='';
 o+=box(p,-48,48,-30,30,0,8,WD)+box(p,-48,-40,-30,30,8,60,WD)+box(p,40,48,-30,30,8,60,WD)+box(p,-48,48,-30,30,68,8,WD);
 o+=tx2(200,58,'top',C.slate)+tx2(82,110,'side',C.slate)+tx2(318,110,'side',C.slate)+rl(200,176,'a box made of top, bottom and sides');return o;});

// ===== ES: beams and levers =====
function UX(u,v){return [0.866*u+0.5*v,-0.5*u+0.866*v];}
function ub(p,u0,u1,v0,v1,z0,h,col,o){var pts=rectPts(u0,u1,v0,v1).map(function(q){return UX(q[0],q[1]);});return prism(p,pts,z0,h,col,o);}
function UP(p,u,v,z){var q=UX(u,v);return p(q[0],q[1],z);}
function wedge(p,u,w,h,v0,v1,z0){var o='',a=UP(p,u-w,v1,z0),b=UP(p,u+w,v1,z0),c=UP(p,u,v1,z0+h);
 o+=pg(P([UP(p,u,v0,z0+h),UP(p,u,v1,z0+h),UP(p,u+w,v1,z0),UP(p,u+w,v0,z0)]),'#64748b',C.navy,2);
 o+=pg(P([a,b,c]),'#94a3b8',C.navy,2);return o;}
var BM={top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'},BMB={top:'#bfdbfe',lo:'#93c5fd',hi:'#60a5fa'};
function beamScene(p,loadFn,hl){var o='';
 o+=wedge(p,-72,14,18,-18,18,0)+wedge(p,72,14,18,-18,18,0);
 o+=ub(p,-90,90,-14,14,18,10,BM);
 return o+(loadFn?loadFn(p):'');}
function dn(p,u,z0,len,c,w){var a=UP(p,u,0,z0+len),b=UP(p,u,0,z0);return ar(a[0],a[1],b[0],b[1],c||C.red,w||2.4);}
function upA(p,u,z0,len,c){var a=UP(p,u,0,z0),b=UP(p,u,0,z0+len);return ar(a[0],a[1],b[0],b[1],c||C.green,2.6);}
redo(ESs,['Distributed load','Uniformly distributed load','Uniformly distributed load (UDL)'],function(){var p=iso(196,150,0.95),o=beamScene(p,function(p){var r='',i;for(i=-70;i<=70;i+=14)r+=dn(p,i,32,30);var a=UP(p,-76,0,64),b=UP(p,76,0,64);return r+'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.red+'" stroke-width="2"/>';});
 return o+tx2(200,184,'load spread evenly along the beam',C.slate);});
redo(ESs,['Point load'],function(){var p=iso(196,150,0.95),o=beamScene(p,function(p){var t=UP(p,0,0,32);return dn(p,0,32,34);});
 return o+rl(262,70,'one load at')+rl(262,84,'one point')+tx2(200,184,'all the force acts at a single point',C.slate);});
redo(ESs,['Reaction force'],function(){var p=iso(196,138,0.95),o=beamScene(p,function(p){return dn(p,0,32,34)+upA(p,-72,-34,30)+upA(p,72,-34,30);});
 return o+rl(150,62,'load')+tx2(200,184,'supports push UP',C.green);});
redo(ESs,['Load / force application'],function(){var p=iso(196,150,0.95),o=beamScene(p,function(p){return dn(p,0,32,34);});
 return o+rl(250,70,'load (force)')+tx2(200,184,'supports at the ends, force pushes down in the middle',C.slate);});
function lever(p,ang){var o=wedge(p,0,16,22,-18,18,0),i;
 var th=ang*Math.PI/180,c=Math.cos(th),s=Math.sin(th),pts=[];
 function LP(u,z){return UP(p,u*c,0,22+u*s*-1+z);}
 var q=function(u,v,z){var uu=u*c,zz=22-u*s+z;var xy=UX(uu,v);return p(xy[0],xy[1],zz);};
 o+=pg(P([q(-96,18,0),q(96,18,0),q(96,18,10),q(-96,18,10)]),'#cbd5e1',C.navy,2);
 o+=pg(P([q(96,-18,0),q(96,18,0),q(96,18,10),q(96,-18,10)]),'#94a3b8',C.navy,2);
 o+=pg(P([q(-96,-18,10),q(96,-18,10),q(96,18,10),q(-96,18,10)]),'#e2e8f0',C.navy,2);
 return {o:o,q:q};}
redo(ESs,['Moment','Torque'],function(){var p=iso(190,120,0.95),L=lever(p,-8),o=L.o,t=L.q(80,0,10),a=[t[0],t[1]-46];
 o+=ar(a[0],a[1],t[0],t[1],C.red,2.6)+rl(a[0]+14,a[1]-4,'force F');var pv=L.q(0,0,-22);o+=tx2(pv[0]-36,pv[1]+8,'pivot',C.slate);
 var d1=L.q(0,0,0),d2=L.q(80,0,0);o+=ar(d1[0]+6,176,d2[0],176,C.blue,2)+ar(d2[0],176,d1[0]+6,176,C.blue,2)+tx2((d1[0]+d2[0])/2,170,'distance d',C.navy);return o;});
redo(ESs,['Bending moment'],function(){var p=iso(130,132,0.95),o='';
 o+=ub(p,-30,-16,-22,22,-8,70,SD)+ub(p,-16,100,-8,8,40,10,BM);
 var t=UP(p,100,0,50);o+=ar(t[0],t[1]-50,t[0],t[1],C.red,2.6)+rl(t[0]+14,t[1]-50,'force F');
 var a=UP(p,-16,22,40),b=UP(p,100,22,40);o+=ar(a[0],a[1]+14,b[0],b[1]+14,C.blue,2)+ar(b[0],b[1]+14,a[0],a[1]+14,C.blue,2)+tx2((a[0]+b[0])/2,(a[1]+b[1])/2+32,'distance d',C.blue)+tx2(200,184,'bending moment = F × d',C.navy,'middle',13);return o;});
function mavr(isMA){return function(){var p=iso(190,128,0.95),L=lever(p,-6),o=L.o,e=L.q(-84,0,10),l=L.q(60,0,10);
 o+=ub(p,40,76,-14,14,4,20,{top:'#94a3b8',lo:'#64748b',hi:'#475569'});
 o+=ar(e[0],e[1]-38,e[0],e[1],C.blue,2.4);var pv=L.q(0,0,-22);o+=tx2(pv[0]-30,pv[1]+22,'pivot',C.slate);
 if(isMA){o+=tx2(e[0]+8,e[1]-46,'effort 10 N',C.blue)+tx2(l[0]+58,l[1]+30,'load 40 N',C.navy)+tx2(200,182,'MA = load ÷ effort = 40 ÷ 10 = 4',C.navy,'middle',13);}
 else{o+=tx2(e[0]+8,e[1]-46,'moves 40 cm',C.blue)+tx2(l[0]+58,l[1]+30,'moves 10 cm',C.green)+tx2(200,182,'VR = 40 ÷ 10 = 4',C.navy,'middle',13);}
 return o;};}
redo(ESs,['Mechanical advantage'],mavr(1));redo(ESs,['Velocity ratio'],mavr(0));
redo(ESs,['Equilibrium'],function(){var p=iso(196,142,0.95),L=lever(p,0),o=L.o,a=L.q(-70,0,10),b=L.q(70,0,10);
 o+=ar(a[0],a[1]-44,a[0],a[1],C.red,2.4)+ar(b[0],b[1]-44,b[0],b[1],C.red,2.4)+rl(a[0],a[1]-50,'10 N')+rl(b[0],b[1]-50,'10 N')+tx2(200,184,'equal turning effects: the beam balances',C.slate);return o;});
redo(ESs,['Tension'],function(){var p=iso(196,112,1.0),o=ub(p,-60,60,-14,14,0,28,BMB);var a=UP(p,60,0,14),b=UP(p,-60,0,14);
 return o+ar(a[0]+6,a[1]+2,a[0]+50,a[1]+2,C.red,2.6)+ar(b[0]-6,b[1]+2,b[0]-50,b[1]+2,C.red,2.6);});
redo(ESs,['Compression'],function(){var p=iso(196,112,1.0),o=ub(p,-60,60,-14,14,0,28,BMB);var a=UP(p,60,0,14),b=UP(p,-60,0,14);
 return o+ar(a[0]+50,a[1]+2,a[0]+6,a[1]+2,C.red,2.6)+ar(b[0]-50,b[1]+2,b[0]-6,b[1]+2,C.red,2.6);});

// ===== ES: discs, gears, drives (axis horizontal, seen from the front) =====
function discV(p,uc,zc,rfn,v0,v1,col,o){o=o||{};var n=o.n||72,i,pts=[],out='',th;
 for(i=0;i<=n;i++){th=2*Math.PI*i/n;pts.push([th,rfn(th)]);}
 function Q(th,r,v){return UP(p,uc+r*Math.cos(th),v,zc+r*Math.sin(th));}
 for(i=0;i<n;i++){var a=pts[i],b=pts[i+1],tm=(a[0]+b[0])/2;if(Math.cos(tm)*0.366+Math.sin(tm)*1.0<=0)continue;
  var c=mix(col.lo,col.hi,Math.max(0,Math.min(1,0.5+0.5*Math.cos(tm))));
  out+=pg(P([Q(a[0],a[1],v0),Q(b[0],b[1],v0),Q(b[0],b[1],v1),Q(a[0],a[1],v1)]),c,c,0.5);}
 var front=pts.map(function(q){return Q(q[0],q[1],v1);});
 out+=pg(P(front),o.face||col.top,C.navy,o.sw||2);
 if(o.hub){out+=pg(P(circPts(0,0,1,2).length?pts.map(function(q){return Q(q[0],o.hub,v1);}):[]),o.hubc||'#334155',C.navy,1.8);}
 if(o.axle){var c0=Q(0,0,v1);out+=ci(c0[0],c0[1],o.axle,C.red);}
 return out;}
function gearR(r,N){return function(th){var ph=((th*N/(2*Math.PI))%1+1)%1;return ph<0.5?r:r*0.82;};}
function circR(r){return function(){return r;};}
var GB={top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'},GY={top:'#fef3c7',lo:'#fcd34d',hi:'#d99a06'},GL={top:'#dbeafe',lo:'#bfdbfe',hi:'#93c5fd'},GG={top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'};
function gear(p,uc,zc,r,N,col,v0,v1){return discV(p,uc,zc,gearR(r,N),v0||-8,v1||8,col,{n:N*8,hub:r*0.18,axle:2.5,face:col.top});}
redo(ESs,['Gear ratio'],function(){var p=iso(120,126,1.05),o='';
 o+=gear(p,-24,6,22,10,GB)+gear(p,40,18,44,20,GL);
 o+=tx2(60,164,'driver',C.navy)+tx2(60,176,'10 teeth',C.navy)+tx2(322,70,'driven',C.navy)+tx2(322,84,'20 teeth',C.navy)+tx2(322,112,'half the speed,',C.red)+tx2(322,126,'opposite way',C.red);return o;});
redo(ESs,['Idler gear'],function(){var p=iso(110,138,1.1),o='';
 o+=gear(p,-34,0,28,12,GB)+gear(p,30,0,28,12,GY)+gear(p,94,0,28,12,GL);
 o+=tx2(78,188,'driver',C.navy)+tx2(180,188,'idler','#d97706')+tx2(282,188,'driven',C.navy);return o;});
redo(ESs,['Compound gear train'],function(){var p=iso(150,140,1.0),o='';
 o+=gear(p,-60,0,14,8,GB,-6,4)+gear(p,-20,0,30,16,GL,-6,4)+gear(p,-20,0,14,8,GY,4,14)+gear(p,24,0,30,16,GL,4,14);
 o+=tx2(64,176,'A',C.navy)+tx2(64,188,'driver',C.navy)+tx2(330,100,'D',C.navy)+tx2(330,114,'driven',C.navy)+tx2(330,128,'4 : 1',C.red)+tx2(200,188,'B and C on one shaft','#d97706');return o;});
redo(ESs,['Cam and follower'],function(){var p=iso(170,140,1.15),o='';
 function cam(th){return 28+8*Math.cos(th-Math.PI/2);}
 o+=ub(p,-4,4,-4,4,56,40,GG);
 o+=discV(p,0,26,function(th){return 26+10*Math.sin(th);},-8,8,GL,{n:72,axle:3,face:GL.top});
 o+=rl(318,74,'follower')+rl(318,88,'(moves up and down)')+tx2(318,150,'cam',C.navy)+tx2(318,164,'(turns)',C.navy);return o;});
redo(ESs,['Radial bearing','Bearing','Journal bearing'],function(){var p=iso(150,150,1.5),o='',i;
 o+=discV(p,0,40,circR(40),-8,8,GG,{n:60,face:'#e2e8f0'});
 var c=UP(p,0,8,40);
 o+=pg(P(circPts(0,0,1,2).length?[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23].map(function(k){var t=k*Math.PI/12;return UP(p,30*Math.cos(t),8,40+30*Math.sin(t));}):[]),'#475569',C.navy,1.6);
 for(i=0;i<8;i++){var t=i*Math.PI/4,q=UP(p,24*Math.cos(t),8,40+24*Math.sin(t));o+=ci(q[0],q[1],5.5,'#e2e8f0',C.navy,1.6);}
 o+=discV(p,0,40,circR(18),8,12,GG,{n:40,face:'#cbd5e1'});
 var h=UP(p,0,12,40);o+=ci(h[0],h[1],6,'#334155',C.navy,1.6);
 o+=rl(318,70,'outer ring (fixed)')+tx2(318,110,'balls roll',C.blue)+rl(318,150,'shaft turns in here');return o;});
function pulleyPair(chain){return function(){var p=iso(180,136,1.1),o='',r1=18,r2=36,u1=-50,u2=40,z1=10,z2=26;
 var A=UP(p,u1,0,z1),B=UP(p,u2,0,z2);
 if(chain){o+=gear(p,u1,z1,r1,10,GB)+gear(p,u2,z2,r2,20,GL);}else{o+=discV(p,u1,z1,circR(r1),-8,8,GB,{n:40,axle:2.5,face:GB.top})+discV(p,u2,z2,circR(r2),-8,8,GL,{n:48,axle:2.5,face:GL.top});}
 var top=function(u,z,r,dz){return UP(p,u,8,z+dz);};
 // tangent lines (approx)
 var ang=Math.atan2(z2-z1,u2-u1),d=Math.sqrt((u2-u1)*(u2-u1)+(z2-z1)*(z2-z1)),al=Math.asin((r2-r1)/d),nx=-Math.sin(ang+al),nz=Math.cos(ang+al);
 var t1=UP(p,u1+r1*nx,8,z1+r1*nz),t2=UP(p,u2+r2*nx,8,z2+r2*nz),b1=UP(p,u1-r1*nx,8,z1-r1*nz),b2=UP(p,u2-r2*nx,8,z2-r2*nz);
 var sty=chain?' stroke="'+C.navy+'" stroke-width="4" stroke-dasharray="5 3"':' stroke="'+C.navy+'" stroke-width="3.5"';
 o+='<line x1="'+t1[0]+'" y1="'+t1[1]+'" x2="'+t2[0]+'" y2="'+t2[1]+'"'+sty+'/><line x1="'+b1[0]+'" y1="'+b1[1]+'" x2="'+b2[0]+'" y2="'+b2[1]+'"'+sty+'/>';
 o+=chain?tx2(100,176,'driver',C.navy)+tx2(100,188,'sprocket',C.navy)+rl(290,176,'driven sprocket')+rl(290,188,'(turns slower)'):tx2(100,176,'driver',C.navy)+tx2(100,188,'(small)',C.navy)+rl(290,176,'driven (large)')+rl(290,188,'turns slower');
 return o;};}
redo(ESs,['Chain drive'],pulleyPair(1));redo(ESs,['Belt drive'],pulleyPair(0));

// ===== PWW: hand planes =====
var IRON={top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'},BEECH={top:'#d9a864',lo:'#b9823a',hi:'#8a5a22'};
function planeBody(p,L){var o='';
 o+=ub(p,-L,L,-14,14,0,16,IRON);
 o+=ub(p,-L+6,-L+26,-6,6,16,32,BEECH);
 o+=prism(p,circPts(UX(L-24,0)[0],UX(L-24,0)[1],7,16),16,12,BEECH);
 o+=ub(p,-4,4,-9,9,16,24,{top:'#475569',lo:'#334155',hi:'#1e293b'});
 return o;}
function planeFig(L,labels){return function(){var k=L>60?0.95:L>45?1.15:1.4,p=iso(200,134,k),o=planeBody(p,L);
 var knob=UP(p,L-24,0,28),blade=UP(p,0,0,40),han=UP(p,-L+16,0,48);
 o+=tx2(86,70,'handle',C.blue)+ar(100,76,han[0]-4,han[1]+2,C.blue,1.8)+tx2(200,58,'blade',C.red)+ar(204,64,blade[0]+2,blade[1]-2,C.red,1.8)+tx2(316,70,'knob',C.blue)+ar(310,76,knob[0]+4,knob[1]-2,C.blue,1.8);
 var a=UP(p,-L,18,0),b=UP(p,L,18,0);
 o+='<line x1="'+a[0]+'" y1="'+(a[1]+8)+'" x2="'+b[0]+'" y2="'+(b[1]+8)+'" stroke="'+C.red+'" stroke-width="2"/>'+tx2(200,184,'length of the sole',C.slate);return o;};}
redo(PWWs,['Jack plane','Plough plane','Rebate plane','Combination plane'],planeFig(70));
redo(PWWs,['Smoothing plane','Bull-nose plane'],planeFig(52));
redo(PWWs,['Block plane'],planeFig(40));
function planeParts(){return function(){var p=iso(200,134,0.95),o=planeBody(p,70),blade=UP(p,0,0,40),cap=UP(p,-2,0,34),sole=UP(p,-50,0,0),mouth=UP(p,6,0,8);
 o+=tx2(86,64,'cap iron','#d97706')+ar(112,70,cap[0]-6,cap[1]-6,'#d97706',1.8)+tx2(300,60,'cutting iron (blade)',C.green)+ar(290,66,blade[0]+8,blade[1]-4,C.green,1.8)
  +rl(96,172,'sole = flat bottom')+ar(130,162,sole[0],sole[1]+4,C.red,1.8)+tx2(270,172,'mouth = slot',C.blue)+ar(262,162,mouth[0]+2,mouth[1]+8,C.blue,1.8);return o;};}
redo(PWWs,['Cap iron','Cutting iron','Sole (plane sole)','Mouth (plane mouth)','Sole','Mouth'],planeParts());
// ===== PWW: mallet, hammer-like tools =====
redo(PWWs,['Mallet'],function(){var p=iso(190,140,1.1),o=ub(p,-4,4,-4,4,0,56,BEECH)+ub(p,-22,22,-12,12,56,26,{top:'#b9823a',lo:'#9a6a30',hi:'#7a4a1c'});
 var h=UP(p,-22,0,70),w=UP(p,0,0,26);return o+tx2(285,62,'wooden head',C.red,'start',12)+ar(280,58,h[0]+22,h[1]+2,C.red,1.8)+tx2(265,172,'handle',C.blue,'start',12)+ar(260,168,w[0]+8,w[1]+2,C.blue,1.8);});
// ===== PWW: bench hook, vice, G-cramp simple =====
redo(PWWs,['Bench hook'],function(){var p=iso(190,132,0.95),o=ub(p,-70,70,-30,30,0,8,BEECH)+ub(p,-70,-58,-30,30,8,16,BEECH)+ub(p,58,70,-30,30,-14,14,BEECH)+ub(p,-20,40,-14,14,8,12,WL);
 o+=rl(120,64,'stop hooks on the bench edge')+tx2(200,184,'wood held against the stop',C.blue);return o;});
redo(PWWs,['Shooting board'],function(){var p=iso(190,132,0.95),o=ub(p,-70,70,-34,34,0,8,BEECH)+ub(p,-70,70,-34,-22,8,8,BEECH)+ub(p,50,62,-22,34,8,14,{top:'#b9823a',lo:'#9a6a30',hi:'#7a4a1c'})+ub(p,-40,40,-6,10,8,10,WL);
 o+=tx2(100,66,'workpiece',C.slate)+rl(300,66,'plane lies on its side')+tx2(200,184,'planes the end square (90°) or at 45°',C.slate);return o;});

// ===== PMW: lathe work and marking tools =====
function cylU(p,u0,u1,vc,zc,rf,col,o){o=o||{};var n=o.n||36,i,out='',N=function(t){return t;};
 var us=o.us||[u0,u1];
 function Q(th,u){var r=rf(u);return UP(p,u,vc+r*Math.cos(th),zc+r*Math.sin(th));}
 for(var k=0;k<us.length-1;k++){var a0=us[k],a1=us[k+1];
  for(i=0;i<n;i++){var t0=2*Math.PI*i/n,t1=2*Math.PI*(i+1)/n,tm=(t0+t1)/2;if(Math.cos(tm)*1.366+Math.sin(tm)<=0)continue;
   var c=mix(col.lo,col.hi,0.5-0.5*Math.sin(tm+0.6)>0?Math.max(0,Math.min(1,0.5-0.5*Math.sin(tm))):0.2);
   out+=pg(P([Q(t0,a0),Q(t1,a0),Q(t1,a1),Q(t0,a1)]),c,c,0.5);}}
 var e=[],ee=[];for(i=0;i<n;i++){var t=2*Math.PI*i/n;e.push(Q(t,u1));}
 out+=pg(P(e),col.top,C.navy,o.sw||2);
 var sil=[];for(i=0;i<=n;i++){var t=2*Math.PI*i/n;if(Math.cos(t)*1.366+Math.sin(t)>0)sil.push(Q(t,u0));}
 out+='<polyline points="'+P(sil)+'" fill="none" stroke="'+C.navy+'" stroke-width="'+(o.sw||2)+'" stroke-linejoin="round"/>';
 return out;}
var LB={top:'#e2e8f0',lo:'#cbd5e1',hi:'#7c8ba1'},LD={top:'#64748b',lo:'#475569',hi:'#334155'};
function lathe(barfn,labels,tool){return function(){var p=iso(190,134,0.95),o='';
 o+=cylU(p,-110,-84,0,20,circR(28),LD);
 o+=cylU(p,-84,70,0,20,barfn,LB,{us:[-84,-30,20,70]});
 if(tool)o+=tool(p);
 return o+labels;};}
redo(PMWs,['Parallel turning'],lathe(function(){return 15;},tx2(70,170,'chuck',C.slate)+tx2(250,176,'smaller diameter, same along the whole length',C.slate,'middle',11),function(p){var a=UP(p,50,18,38);return ar(a[0]+30,a[1]-6,a[0]-40,a[1]-6,C.red,2)+prism(p,UX2(),0,0,LB)+'';}));
function UX2(){return [[0,0],[0,0],[0,0]];}
redo(PMWs,['Step turning'],lathe(function(u){return u<10?20:12;},tx2(70,170,'chuck',C.slate)+rl(300,70,'step (shoulder)')+tx2(120,76,'big',C.navy)+tx2(300,150,'small',C.navy)));
redo(PMWs,['Taper turning'],lathe(function(u){return 20-14*(u+84)/154+4;},tx2(70,170,'chuck',C.slate)+rl(260,176,'diameter changes gradually: a cone')));
redo(PMWs,['Facing'],lathe(function(){return 18;},tx2(70,170,'chuck',C.slate)+tx2(150,66,'bar spinning',C.slate)+rl(280,176,'tool moves across the end'),function(p){var a=UP(p,72,0,20);return ar(a[0]+10,a[1]-34,a[0]+10,a[1]+8,C.red,2.2);}));
redo(PMWs,['Parting off'],lathe(function(){return 15;},tx2(70,170,'chuck',C.slate)+tx2(190,64,'parting-off tool',C.slate)+rl(330,150,'finished piece')+rl(330,164,'parts off')));
redo(PMWs,['Knurling'],lathe(function(){return 15;},tx2(70,170,'chuck',C.slate)+rl(200,64,'diamond pattern')+tx2(150,176,'smooth',C.slate),function(p){var o='',i;for(i=0;i<8;i++){var a=UP(p,30+i*5,-12,24+(i%2?4:-4)),b=UP(p,36+i*5,-12,24+(i%2?-4:4));o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.navy+'" stroke-width="1.4"/>';}return o;}));
// marking tools on a plate
function plate3(p){return ub(p,-70,70,-34,34,0,12,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});}
redo(PMWs,['Centre punch'],function(){var p=iso(190,138,0.95),o=plate3(p),t=UP(p,10,0,12);
 o+=cylU(p,-1,1,0,0,circR(1),LB);
 o+=prism(p,circPts(UX(10,0)[0],UX(10,0)[1],6,18),12+26,26,LD)+ar(280,92,t[0]+6,t[1]-2,C.red,2)+rl(300,84,'small dent to')+rl(300,98,'guide the drill');
 var a=p(UX(10,0)[0],UX(10,0)[1],12);o+=ci(a[0],a[1],3,C.red);return o;});
redo(PMWs,['Dot punch'],function(){var p=iso(190,134,0.95),o=plate3(p),i;
 for(i=-5;i<=5;i++){var a=UP(p,i*12,0,12);o+=ci(a[0],a[1],2.6,C.red);}
 var a=UP(p,-62,0,12),b=UP(p,62,0,12);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.red+'" stroke-width="1" stroke-dasharray="3 3"/>';
 return o+rl(200,66,'dots along the scribed line')+tx2(200,182,'so the line stays visible when you cut',C.slate);});
redo(PMWs,['Scriber'],function(){var p=iso(190,138,0.95),o=plate3(p),a=UP(p,-60,0,12),b=UP(p,60,0,12);
 o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.red+'" stroke-width="2.2"/>';
 var t=UP(p,10,0,12);o+='<line x1="'+t[0]+'" y1="'+t[1]+'" x2="'+(t[0]-30)+'" y2="'+(t[1]-56)+'" stroke="'+C.navy+'" stroke-width="5" stroke-linecap="round"/>';
 return o+rl(300,76,'scratches a fine line')+tx2(200,184,'steel tool with a hard, sharp point',C.slate);});
redo(PMWs,['Surface plate'],function(){var p=iso(190,122,0.9),o=ub(p,-80,80,-48,48,0,10,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+ub(p,-14,14,-14,14,10,28,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 return o+tx2(200,60,'workpiece',C.slate)+rl(200,184,'very flat block = the reference for marking out');});
redo(PMWs,['Vee block (V-block)','Vee block','V-block'],function(){var p=iso(190,128,1.0),o='';
 o+=ub(p,-40,-6,-30,30,0,34,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});o+=ub(p,6,40,-30,30,0,34,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});o+=ub(p,-6,6,-30,30,0,12,{top:'#94a3b8',lo:'#64748b',hi:'#475569'});
 o+=cylU(p,-26,26,0,30,circR(0.001),LB);
 var bar=cylV(p);o+=bar;
 return o+tx2(200,64,'round bar',C.slate)+rl(200,176,'V-groove holds round bar still');});
function cylV(p){var o='',c=UP(p,0,0,34);return o+prism(p,circPts(UX(0,0)[0],UX(0,0)[1],11,24),20,30,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});}
redo(PMWs,['Countersink'],function(){var o='',pa=iso(100,128,0.9),pb=iso(300,128,0.9);
 function blk(p){return ub(p,-36,36,-30,30,0,30,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});}
 o+=blk(pa)+pg(P(circPts(0,0,15,28).map(function(q){var t=UX(q[0],q[1]);return pa(t[0],t[1],30);})),'#334155',C.navy,1.8)+pg(P(circPts(0,0,6,24).map(function(q){var t=UX(q[0],q[1]);return pa(t[0],t[1],30);})),'#0f172a',C.navy,1.4);
 o+=blk(pb)+pg(P(circPts(0,0,15,28).map(function(q){var t=UX(q[0],q[1]);return pb(t[0],t[1],30);})),'#64748b',C.navy,1.8)+pg(P(circPts(0,0,11,28).map(function(q){var t=UX(q[0],q[1]);return pb(t[0],t[1],30);})),'#475569',C.navy,1.4);
 return o+rl(100,176,'cone-shaped recess')+tx2(300,176,'screw head sits flush',C.blue);});
redo(PMWs,['Drilling'],function(){var p=iso(190,136,0.95),o=ub(p,-60,60,-30,30,0,12,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 o+=pg(P(circPts(0,0,6,18).map(function(q){var t=UX(q[0],q[1]);return p(t[0],t[1],12);})),'#0f172a',C.navy,1.4);
 o+=prism(p,circPts(UX(0,0)[0],UX(0,0)[1],5,18),12,62,{top:'#94a3b8',lo:'#64748b',hi:'#334155'});
 o+=prism(p,circPts(UX(0,0)[0],UX(0,0)[1],11,18),74,16,LD);
 return o+tx2(290,66,'drill bit (turns)',C.slate)+tx2(110,176,'workpiece (clamped)',C.slate)+tx2(300,176,'scrap wood',C.slate);});

// ===== D&M =====
redo(DMs,['Hardness'],function(){var o='',pa=iso(100,130,0.95),pb=iso(300,130,0.95);
 function blk(p){return ub(p,-36,36,-30,30,0,34,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});}
 function ind(p,d,w,c){var a=UX(0,0);return pg(P(circPts(0,0,w,20).map(function(q){var t=UX(q[0],q[1]);return p(t[0],t[1],34);})),'#334155',C.navy,1.6);}
 function ball(p,z){var t=UX(0,0),a=p(t[0],t[1],z);return '<path d="M'+(a[0]-7)+' '+(a[1]-44)+' L'+(a[0]+7)+' '+(a[1]-44)+' L'+a[0]+' '+(a[1]-2)+' Z" fill="#475569" stroke="'+C.navy+'" stroke-width="2"/>';}
 o+=blk(pa)+ind(pa,0,5)+ball(pa,34)+blk(pb)+ind(pb,0,13)+ball(pb,30);
 return o+tx2(100,176,'HARD: small dent',C.green)+tx2(300,176,'SOFT: deep dent',C.red);});
redo(DMs,['Compressive strength'],function(){var o='',pa=iso(100,150,1.0),pb=iso(300,150,1.0);
 function pl(p,t){return ub(p,-26,26,-20,20,0,6,{top:'#64748b',lo:'#475569',hi:'#334155'})+ub(p,-26,26,-20,20,t+6,6,{top:'#64748b',lo:'#475569',hi:'#334155'});}
 o+=pl(pa,60)+cylU(pa,-1,1,0,0,circR(0.1),LB)+prism(pa,circPts(0,0,14,24),6,60,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 o+=pl(pb,36)+prism(pb,circPts(0,0,14,24),6,18,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'})+prism(pb,circPts(0,0,20,24),24,12,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 var a=pa(0,0,76),b=pb(0,0,56);
 o+=ar(a[0],a[1]-30,a[0],a[1]-4,C.red,2.4)+ar(b[0],b[1]-30,b[0],b[1]-4,C.red,2.4);
 return o+tx2(100,178,'holds: not crushed',C.green)+tx2(300,178,'crushed: too much push',C.red);});
redo(DMs,['Flexi-ply'],function(){var p=iso(190,120,1.0),o='',i,n=18;
 for(i=0;i<n;i++){var u0=-70+i*140/n,u1=-70+(i+1)*140/n,z0=-0.01*(u0*u0)*0+ (1-Math.pow(u0/70,2))*22,z1=(1-Math.pow(u1/70,2))*22;
  o+=pg(P([UP(p,u0,20,z0),UP(p,u1,20,z1),UP(p,u1,20,z1+10),UP(p,u0,20,z0+10)]),'#d9a864',C.navy,0.6)+pg(P([UP(p,u0,-20,z0+10),UP(p,u1,-20,z1+10),UP(p,u1,20,z1+10),UP(p,u0,20,z0+10)]),'#f0d9a8',C.navy,0.6);}
 return o+rl(300,76,'bends easily')+rl(300,90,'in one direction')+tx2(200,178,'thin plywood layers: grain runs the SAME way',C.slate);});
redo(DMs,['Inclusive design'],function(){var p=iso(100,138,0.95),o='',i;
 for(i=0;i<3;i++)o+=ub(p,-40+i*26,40,-22,22,i*14,14,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 var q=iso(290,138,0.95),A=UP;
 o+=pg(P([A(q,-44,22,0),A(q,44,22,0),A(q,44,22,40)]),'#4ade80',C.navy,2);
 o+=pg(P([A(q,44,-22,0),A(q,44,22,0),A(q,44,22,40),A(q,44,-22,40)]),'#22c55e',C.navy,2);
 o+=pg(P([A(q,-44,-22,0),A(q,44,-22,40),A(q,44,22,40),A(q,-44,22,0)]),'#bbf7d0',C.navy,2);
 return o+rl(100,176,'stairs only?')+tx2(290,176,'ramp: more people can use it',C.green);});
redo(DMs,['Batch production'],function(){var o='',i,j,k,cols=[BLUE,GRN,{top:'#fed7aa',lo:'#fdba74',hi:'#fb923c'}];
 for(k=0;k<3;k++){var p=iso(70+k*130,112,0.62);for(i=2;i>=0;i--)for(j=2;j>=0;j--)o+=box(p,i*30-9,i*30+9,j*30-9,j*30+9,0,16,cols[k],{sw:1.4});o+=tx2(70+k*130,170,'batch '+(k+1),C.navy,'middle',12);}
 return o+tx2(200,184,'a set number of the same product, then switch',C.slate,'middle',11);});
redo(DMs,['Design for disassembly'],function(){var o='',pa=iso(80,136,0.9),pb=iso(290,136,0.9);
 o+=ub(pa,-30,30,-24,24,0,14,{top:'#fde68a',lo:'#fcd34d',hi:'#d99a06'})+ub(pa,-30,30,-24,24,14,14,BMB)+rl(80,66,'glued')+rl(80,180,'cannot be separated');
 o+=ub(pb,-30,30,-24,24,0,14,{top:'#fde68a',lo:'#fcd34d',hi:'#d99a06'})+ub(pb,-30,30,-24,24,36,14,BMB)+prism(pb,circPts(-14,0,3,10),14,22,GG)+prism(pb,circPts(14,0,3,10),14,22,GG);
 var a=pb(0,0,56);o+=ar(a[0]+50,a[1]+12,a[0]+50,a[1]-24,C.green,2.4)+tx2(290,66,'screws and clips',C.green)+tx2(290,176,'easy to take apart',C.green)+tx2(290,188,'for repair and recycling',C.green);return o;});
redo(DMs,['Assembly feature'],function(){var p=iso(190,132,1.0),o=ub(p,-44,44,-30,30,0,16,BMB)+pg(P(circPts(0,0,7,18).map(function(q){var t=UX(q[0],q[1]);return p(t[0],t[1],16);})),'#1e293b',C.navy,1.6);
 o+=ub(p,-44,44,-30,30,52,16,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'})+prism(p,circPts(UX(0,0)[0],UX(0,0)[1],7,18),36,16,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 var a=p(0,0,44);return o+rl(300,76,'peg')+ar(296,82,a[0]+10,a[1]-4,C.red,1.8)+tx2(300,150,'hole',C.blue)+ar(294,144,p(0,0,16)[0]+12,p(0,0,16)[1]+4,C.blue,1.8);});
redo(DMs,['Transition fit','Hole basis system'],function(){var p=iso(190,134,1.0),o=ub(p,-50,50,-40,40,0,24,BMB)+pg(P(circPts(0,0,17,28).map(function(q){var t=UX(q[0],q[1]);return p(t[0],t[1],24);})),'#1e293b',C.navy,1.8);
 o+=prism(p,circPts(UX(0,0)[0],UX(0,0)[1],15.5,28),0,36,{top:'#fecaca',lo:'#f87171',hi:'#dc2626'});
 return o+rl(300,64,'shaft')+tx2(300,176,'hole (in the plate)',C.slate)+rl(120,184,'sometimes loose, sometimes tight');});

// ===== PWW: saws, chisels, gauges =====
function sawFig(L,H,teeth,lbls){return function(){var p=iso(180,128,1.0),o='';
 o+=ub(p,-L,L,-1.5,1.5,6,H,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 if(teeth){var i;for(i=-L;i<L;i+=6){o+='<polygon points="'+P([UP(p,i,1.5,6),UP(p,i+3,1.5,0),UP(p,i+6,1.5,6)])+'" fill="#94a3b8" stroke="'+C.navy+'" stroke-width="0.8"/>';}}
 o+=ub(p,L,L+34,-5,5,6,H+4,{top:'#d9a864',lo:'#b9823a',hi:'#8a5a22'});
 return o+lbls(p,L,H);};}
redo(PWWs,['Panel saw'],sawFig(78,26,1,function(p,L,H){var b=UP(p,0,0,6+H);return rl(150,66,'long blade')+tx2(200,184,'',C.slate)+tx2(260,176,'medium teeth',C.red);}));
redo(PWWs,['Tenon saw'],sawFig(56,22,1,function(p,L,H){return rl(110,66,'stiff steel back')+tx2(300,66,'handle',C.blue)+rl(120,178,'fine teeth');}));
function chisel(blL,wide,hand,lb){return function(){var p=iso(180,134,1.0),o=ub(p,-30,blL,-wide,wide,0,3,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'})+cylU(p,-100,-34,0,hand,function(u){return u<-70?hand:hand*0.8;},{top:'#d9a864',lo:'#b9823a',hi:'#8a5a22'})+ub(p,-34,-30,-hand*0.7,hand*0.7,0,hand*1.4,IRON);
 return o+lb;};}
redo(PWWs,['Bevel-edged chisel','Firmer chisel'],chisel(70,8,7,tx2(100,64,'handle',C.slate)+tx2(250,64,'steel blade',C.slate)+tx2(200,180,'bevelled sides reach corners; firmer = strong, square sides',C.slate,'middle',10)));
redo(PWWs,['Mortise chisel'],chisel(70,6,8,tx2(100,64,'handle',C.blue)+rl(300,64,'thick, strong blade')+tx2(200,180,'built to be hit with a mallet to cut deep slots',C.slate,'middle',11)));
redo(PWWs,['Bradawl','Nail punch'],function(n){var p=iso(180,134,1.0),o=cylU(p,-90,-30,0,8,circR(8),{top:'#d9a864',lo:'#b9823a',hi:'#8a5a22'})+cylU(p,-30,60,0,8,function(u){return Math.max(0.6,5-5*(u+30)/90);},IRON);
 return o+tx2(100,64,'handle',C.blue)+rl(300,64,'sharp point')+tx2(200,180,'makes a small starting hole for a screw',C.slate);});
redo(PWWs,['Cross-cut saw','Rip saw'],function(){var o='',pa=iso(100,132,0.8),pb=iso(300,132,0.8),i;
 function bd(p){var q=ub(p,-44,44,-26,26,0,10,WL);for(i=-20;i<=20;i+=10)q+=seg3(p,[-44,i,10],[44,i,10],'#c89150',1);return q;}
 o+=tx2(100,60,'CROSS-CUT',C.blue)+tx2(300,60,'RIP',C.blue)+bd(pa)+bd(pb);
 var a=UP(pa,0,-30,10),b=UP(pa,0,30,10);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.red+'" stroke-width="2.4" stroke-dasharray="5 3"/>';
 var c=UP(pb,-48,0,10),d=UP(pb,48,0,10);o+='<line x1="'+c[0]+'" y1="'+c[1]+'" x2="'+d[0]+'" y2="'+d[1]+'" stroke="'+C.red+'" stroke-width="2.4" stroke-dasharray="5 3"/>';
 return o+tx2(100,176,'cuts ACROSS the grain',C.slate)+tx2(300,176,'cuts ALONG the grain',C.slate);});
redo(PWWs,['Try square'],function(){var p=iso(180,130,0.95),o=ub(p,-70,70,-34,34,0,10,WL)+ub(p,-70,-58,-34,34,10,12,{top:'#8a5a22',lo:'#7a4a1c',hi:'#5a3512'})+ub(p,-58,60,-4,4,10,4,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 var a=UP(p,-14,-34,10),b=UP(p,-14,34,10);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.red+'" stroke-width="2"/>';
 return o+tx2(110,64,'stock (handle) against the edge',C.slate,'middle',11)+tx2(300,64,'blade',C.slate)+rl(300,176,'line at 90°');});
redo(PWWs,['Marking gauge','Mortise gauge'],function(){var p=iso(180,134,0.95),o=ub(p,-70,70,-30,30,0,10,WL);
 var a=UP(p,-70,-8,10),b=UP(p,70,-8,10);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.red+'" stroke-width="2"/>';
 o+=ub(p,-8,8,-22,-12,10,14,{top:'#8a5a22',lo:'#7a4a1c',hi:'#5a3512'})+ub(p,-1,1,-8,-6,10,0.01,IRON)+ub(p,-8,8,-30,0,10,4,{top:'#d9a864',lo:'#b9823a',hi:'#8a5a22'});
 return o+tx2(200,64,'set distance from the edge',C.blue)+rl(200,176,'scribed line (parallel to the edge)');});

// ===== PMW: measuring, hacksaw, tap/die, chuck =====
var STL={top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'};
redo(PMWs,['Steel rule','Engineer\'s square'],function(n){var p=iso(180,130,0.95),o=ub(p,-80,80,-9,9,0,2,STL),i;
 for(i=-76;i<=76;i+=8){var a=UP(p,i,-9,2),b=UP(p,i,-3,2);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.navy+'" stroke-width="0.8"/>';}
 if(/square/i.test(n)){o+=ub(p,-80,-70,-30,30,0,12,{top:'#94a3b8',lo:'#64748b',hi:'#475569'});}
 return o+tx2(200,62,'marked in mm',C.blue)+tx2(200,178,'flat, straight steel edge',C.slate);});
redo(PMWs,['Hacksaw','Junior hacksaw'],function(n){var p=iso(180,130,1.0),j=/junior/i.test(n),L=j?58:76,o='';
 o+=ub(p,-L,L,-1,1,0,2,STL)+ub(p,-L,-L+5,-1,1,2,30,STL)+ub(p,L-5,L,-1,1,2,30,STL)+ub(p,-L,L,-1,1,30,3,{top:'#64748b',lo:'#475569',hi:'#334155'});
 o+=cylU(p,L,L+30,0,16,circR(6),{top:'#d9a864',lo:'#b9823a',hi:'#8a5a22'});
 return o+tx2(130,62,'frame',C.blue)+tx2(280,62,'handle',C.blue)+rl(180,180,'blade teeth point AWAY from the handle');});
redo(PMWs,['Tap','Taper taps','Tap wrench'],function(){var p=iso(180,134,1.0),o=cylU(p,-80,-30,0,10,circR(9),IRON)+cylU(p,-30,40,0,10,function(u){return 6;},STL)+cylU(p,40,60,0,10,function(u){return 6-3*(u-40)/20;},STL);
 var u;for(u=-26;u<36;u+=5){var a=UP(p,u,-6,10),b=UP(p,u+3,-6,16);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.navy+'" stroke-width="0.8"/>';}
 return o+tx2(110,62,'square end for the tap wrench',C.slate)+rl(280,176,'cuts an internal thread');});
redo(PMWs,['Die','Die stock'],function(){var p=iso(180,128,1.0),o=discV(p,0,20,circR(20),-8,8,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 return o+tx2(200,62,'round die cuts an EXTERNAL thread',C.blue)+rl(200,176,'held in the die stock handle');});
redo(PMWs,['Three-jaw chuck','Four-jaw chuck','Chuck'],function(n){var p=iso(180,118,0.9),j=/four/i.test(n)?4:3,o=cylU(p,-30,10,0,0,circR(36),{top:'#94a3b8',lo:'#64748b',hi:'#475569'}),k,t;
 for(k=0;k<j;k++){t=k*2*Math.PI/j;o+=ub(p,10,16,Math.cos(t)*18-5,Math.cos(t)*18+5,Math.sin(t)*18-5,10,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});}
 return o+tx2(200,62,j+' jaws grip the workpiece',C.blue)+rl(200,184,j==4?'each jaw moves on its own':'all jaws move together (self-centring)');});

// ===== PMW batch 7: calipers, micrometer, rivets, welds, files =====
function L2(p,a,b,c,w){var A=UP(p,a[0],a[1],a[2]),B=UP(p,b[0],b[1],b[2]);return '<line x1="'+A[0]+'" y1="'+A[1]+'" x2="'+B[0]+'" y2="'+B[1]+'" stroke="'+(c||C.navy)+'" stroke-width="'+(w||1)+'"/>';}
redo(PMWs,['Vernier caliper','Vernier calipers'],function(){var p=iso(170,130,0.9),o=ub(p,-80,80,-6,6,0,5,STL),i;
 for(i=-76;i<70;i+=8)o+=L2(p,[i,-6,5],[i,-2,5],C.navy,0.8);
 o+=ub(p,-80,-74,-6,6,5,34,STL)+ub(p,-30,10,-8,8,0,3,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+ub(p,-30,10,-8,8,5,0.1,STL)+ub(p,-30,-24,-6,6,5,34,STL);
 return o+tx2(110,62,'fixed jaw',C.blue)+tx2(290,62,'sliding jaw + vernier scale',C.blue)+rl(200,180,'reads to 0.02 mm');});
redo(PMWs,['Micrometer','Outside micrometer'],function(){var p=iso(180,130,1.0),o=ub(p,-50,-44,-26,26,-2,48,{top:'#475569',lo:'#334155',hi:'#1e293b'});
 o+=ub(p,-60,-50,-28,28,-2,3,{top:'#475569',lo:'#334155',hi:'#1e293b'})+cylU(p,-44,-8,0,22,circR(5),STL)+cylU(p,-8,30,0,22,circR(10),{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+ub(p,-62,-44,-4,4,-2,0.1,STL);
 return o+tx2(110,62,'anvil',C.blue)+tx2(290,62,'spindle + thimble',C.blue)+rl(200,182,'measures to 0.01 mm');});
redo(PMWs,['Rivet','Rivets','Blind rivet','Pop rivet','Pop-rivet gun'],function(){var p=iso(180,132,1.0),o=ub(p,-70,70,-30,30,0,5,STL)+ub(p,-70,70,-30,30,5,5,{top:'#d6d3d1',lo:'#a8a29e',hi:'#78716c'});
 o+=cylU(p,0,0.1,0,0,circR(1),IRON);
 var q;o+=ub(p,-6,6,-6,6,10,6,{top:'#fbbf24',lo:'#d97706',hi:'#92400e'});o+=ub(p,-2,2,-2,2,16,18,{top:'#94a3b8',lo:'#64748b',hi:'#475569'});
 return o+tx2(110,62,'two plates',C.slate)+tx2(290,62,'rivet head',C.blue)+rl(200,182,'joins sheet permanently');});
redo(PMWs,['Weld bead','Tack weld','Penetration'],function(n){var p=iso(180,132,1.0),o=ub(p,-70,0,-30,30,0,8,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+ub(p,0,70,-30,30,0,8,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'}),i,tk=/tack/i.test(n);
 if(tk){[-55,0,55].forEach(function(u){o+=ub(p,u-6,u+6,-5,5,8,3,{top:'#f97316',lo:'#c2410c',hi:'#7c2d12'});});}
 else for(i=-66;i<66;i+=8)o+=ub(p,i,i+9,-5,5,8,3,{top:'#f97316',lo:'#c2410c',hi:'#7c2d12'});
 return o+tx2(200,62,tk?'short tack welds hold parts in position':'weld bead joins the two plates',C.blue)+rl(200,182,tk?'full weld is done afterwards':'metal melts and fuses');});
redo(PMWs,['File','Files','Flat file','Filing'],function(){var p=iso(180,130,1.0),o=ub(p,-30,70,-9,9,0,4,{top:'#e2e8f0',lo:'#94a3b8',hi:'#64748b'}),i;
 for(i=-26;i<66;i+=3)o+=L2(p,[i,-9,4],[i,9,4],'#64748b',0.6);
 o+=cylU(p,-80,-30,0,3,function(u){return 6+2*(u+80)/50;},{top:'#d9a864',lo:'#b9823a',hi:'#8a5a22'});
 return o+tx2(110,62,'handle',C.blue)+tx2(280,62,'cutting teeth',C.blue)+rl(200,182,'cuts on the push stroke');});

// ===== ES batch 7 =====
var GA={top:'#fde68a',lo:'#f59e0b',hi:'#b45309'},GB2={top:'#bfdbfe',lo:'#3b82f6',hi:'#1d4ed8'};
redo(ESs,['Rack and pinion'],function(){var p=iso(180,128,0.95),o=ub(p,-80,80,-8,8,-6,12,GB2),i;
 for(i=-76;i<=76;i+=8)o+=ub(p,i,i+4,-8,8,6,4,GB2);
 o+=gear(p,-20,20,22,10,GA,-8,8);
 return o+tx2(90,62,'pinion (round gear)',C.blue)+tx2(300,62,'rack (straight gear)',C.blue)+rl(200,182,'turning → straight-line motion');});
redo(ESs,['Worm and wheel'],function(){var p=iso(180,128,0.95),o=gear(p,0,22,30,16,GA,-6,6)+cylU(p,-50,50,0,-14,circR(9),GB2);
 var u;for(u=-46;u<50;u+=7)o+=L2(p,[u,-9,-14],[u+3,9,-14],C.navy,0.8);
 return o+tx2(100,62,'worm (screw)',C.blue)+tx2(290,62,'worm wheel',C.blue)+rl(200,182,'big speed reduction, turns 90°');});
redo(ESs,['Single-acting cylinder','Double-acting cylinder'],function(n){var p=iso(180,128,1.0),d=/double/i.test(n),o=cylU(p,-70,30,0,16,circR(18),{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'})+cylU(p,30,80,0,16,circR(4),STL)+cylU(p,-70,-66,0,16,circR(18),SD);
 o+=cylU(p,-12,-6,0,16,circR(17),{top:'#475569',lo:'#334155',hi:'#1e293b'});
 return o+tx2(100,62,d?'air in at EITHER end':'air in at ONE end',C.blue)+tx2(280,62,'piston rod',C.blue)+rl(200,182,d?'powered out AND back':'spring returns the rod');});
redo(ESs,['Crank and slider'],function(){var p=iso(180,128,0.95),o=ub(p,-70,70,-14,14,-4,4,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+discV(p,-48,14,circR(16),-4,4,GA)+ub(p,-30,28,-3,3,10,5,GB2)+ub(p,28,54,-8,8,0,10,{top:'#fca5a5',lo:'#ef4444',hi:'#991b1b'});
 return o+tx2(100,62,'crank (turns)',C.blue)+tx2(290,62,'slider',C.blue)+rl(200,182,'turning ↔ back and forth');});
redo(ESs,['Brake'],function(){var p=iso(180,128,0.95),o=discV(p,0,20,circR(30),-6,6,GA)+ub(p,24,36,-8,8,24,26,{top:'#6b7280',lo:'#4b5563',hi:'#1f2937'});
 return o+tx2(100,62,'rotating disc',C.blue)+tx2(300,62,'brake pad',C.blue)+rl(200,182,'friction slows the wheel');});
redo(ESs,['Clutch'],function(){var p=iso(180,128,0.95),o=cylU(p,-70,-36,0,16,circR(5),STL)+discV(p,-36,16,circR(28),-8,-3,GA)+discV(p,-36,16,circR(28),8,13,GB2)+cylU(p,-30,36,0,16,circR(5),STL);
 return o+tx2(100,62,'driving plate',C.blue)+tx2(290,62,'driven plate',C.blue)+rl(200,182,'plates pressed together = drive');});

// ===== PWW batch 8 =====
redo(PWWs,['Dovetail joint','Pin and tail (dovetail joint)','Dovetail halving','Lapped dovetail','Dovetail template'],function(){var p=iso(180,124,0.8),o='',k,y;
 o+=box(p,-90,-30,-36,36,0,12,WD);
 var ys=[-24,0,24];
 ys.forEach(function(c){o+=prism(p,[[-30,c-7],[-8,c-11],[-8,c+11],[-30,c+7]],0,12,WL);});
 o+=box(p,16,30,-36,36,0,12,WB);
 [-24,0,24].forEach(function(c){});
 o+=prism(p,[[16,-36],[30,-36],[30,-26],[16,-26]],0,12,WB);
 o+=box(p,30,90,-36,36,0,12,WB);
 [-12,12].forEach(function(c){o+=prism(p,[[16,c-11],[30,c-7],[30,c+7],[16,c+11]],0,12,WB);});
 o+=prism(p,[[16,26],[30,26],[30,36],[16,36]],0,12,WB);
 return o+tx2(100,64,'tails',C.blue)+tx2(300,64,'pins',C.blue)+rl(200,184,'tails lock into the sockets');});
redo(PWWs,['G-cramp'],function(){var p=iso(180,130,1.0),o=ub(p,-30,30,-20,20,0,16,WL)+ub(p,-36,-30,-6,6,-14,46,{top:'#94a3b8',lo:'#64748b',hi:'#475569'})+ub(p,-36,36,-6,6,-14,6,{top:'#94a3b8',lo:'#64748b',hi:'#475569'})+ub(p,-36,36,-6,6,32,0.1,STL)+ub(p,-36,-30,-6,6,32,0.1,STL);
 o+=cylU(p,-5,-5.1,0,22,circR(0.1),STL);
 o+=ub(p,-4,4,-4,4,16,16,STL)+ub(p,-10,10,-14,14,32,3,{top:'#6b7280',lo:'#4b5563',hi:'#1f2937'});
 return o+tx2(110,62,'G-shaped frame',C.blue)+tx2(290,62,'screw handle',C.blue)+rl(200,182,'screw tightens to clamp the work');});
redo(PWWs,['Bench vice'],function(){var p=iso(180,128,0.95),o=ub(p,-70,70,-30,30,-4,4,WD)+ub(p,-30,30,-8,8,0,34,{top:'#475569',lo:'#334155',hi:'#1e293b'})+ub(p,-30,30,8,16,0,34,{top:'#64748b',lo:'#475569',hi:'#334155'})+ub(p,-18,18,-8,8,34,14,WL);
 return o+tx2(100,62,'fixed jaw',C.blue)+tx2(290,62,'moving jaw',C.blue)+rl(200,182,'holds the work while you cut');});
redo(PWWs,['Sliding bevel'],function(){var p=iso(180,130,1.0),o=ub(p,-60,0,-5,5,0,14,WD)+ub(p,-6,70,-1.5,1.5,14,2,STL);
 var a=UP(p,-6,0,15),b=UP(p,50,0,45);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>';
 return o+tx2(110,62,'stock',C.blue)+tx2(290,62,'adjustable blade',C.blue)+rl(200,182,'sets and copies any angle');});
redo(PWWs,['Winding sticks'],function(){var p=iso(180,132,1.0),o=ub(p,-70,70,-24,24,0,10,WL)+ub(p,-50,-40,-30,30,10,6,{top:'#8a5a22',lo:'#7a4a1c',hi:'#5a3512'})+ub(p,40,50,-30,30,10,6,{top:'#8a5a22',lo:'#7a4a1c',hi:'#5a3512'});
 return o+tx2(200,62,'sight along the two sticks',C.blue)+rl(200,182,'sticks not parallel = board is twisted');});
redo(PWWs,['Marking knife'],function(){var p=iso(180,132,1.0),o=ub(p,-70,70,-30,30,0,10,WL)+L2(p,[-70,0,10],[70,0,10],C.red,2)+cylU(p,-100,-50,-14,22,circR(5),{top:'#d9a864',lo:'#b9823a',hi:'#8a5a22'});
 return o+tx2(200,62,'cuts a fine line for sawing and chiselling',C.blue)+rl(200,182,'knife line is more accurate than pencil');});
redo(PWWs,['Spokeshave'],function(){var p=iso(180,130,1.0),o=ub(p,-14,14,-40,40,0,8,{top:'#d9a864',lo:'#b9823a',hi:'#8a5a22'})+ub(p,-8,8,-52,-40,0,14,{top:'#8a5a22',lo:'#7a4a1c',hi:'#5a3512'})+ub(p,-8,8,40,52,0,14,{top:'#8a5a22',lo:'#7a4a1c',hi:'#5a3512'})+ub(p,10,14,-18,18,8,2,STL);
 return o+tx2(110,62,'two handles',C.blue)+tx2(290,62,'blade',C.blue)+rl(200,182,'shapes curved edges');});
redo(PWWs,['Kerf'],function(){var p=iso(180,132,1.0),o=ub(p,-70,-5,-30,30,0,16,WL)+ub(p,5,70,-30,30,0,16,WL)+ub(p,-5,5,-30,30,0,0.1,{top:'#3f2a12',lo:'#3f2a12',hi:'#3f2a12'});
 return o+tx2(200,62,'kerf = the slot the saw blade removes',C.blue)+rl(200,182,'cut on the waste side of the line');});

// ===== batch 9 =====
redo(ESs,['Pawl and ratchet'],function(){var p=iso(180,128,0.95),o=gear(p,0,22,30,12,GB2,-5,5)+ub(p,10,50,-5,5,44,5,{top:'#fca5a5',lo:'#ef4444',hi:'#991b1b'});
 return o+tx2(100,62,'ratchet wheel',C.blue)+tx2(290,62,'pawl',C.blue)+rl(200,182,'turns one way only');});
redo(ESs,['Rigid coupling','Flexible coupling'],function(n){var p=iso(180,128,1.0),fl=/flex/i.test(n),o=cylU(p,-80,-20,0,16,circR(5),STL)+cylU(p,20,80,0,16,circR(5),STL)+cylU(p,-30,-8,0,16,circR(14),GB2)+cylU(p,8,30,0,16,circR(14),GB2);
 o+=fl?cylU(p,-8,8,0,16,circR(12),{top:'#374151',lo:'#1f2937',hi:'#111827'}):'';
 return o+tx2(100,62,'shaft',C.blue)+tx2(290,62,'shaft',C.blue)+rl(200,182,fl?'rubber centre allows slight misalignment':'joins two shafts that line up exactly');});
redo(PMWs,['Dividers','Odd-leg calipers','Odd-leg calipers (jenny)'],function(n){var p=iso(180,132,1.0),o='',odd=/odd/i.test(n),a=UP(p,0,0,60),i;
 function leg(x,z1,t){var b=UP(p,x,0,z1);return '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+(t||'#64748b')+'" stroke-width="5" stroke-linecap="round"/><line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/>';}
 o+=ub(p,-60,60,-30,30,-4,4,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 o+=leg(-30,0)+leg(odd?10:30,odd?18:0);
 o+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="5" fill="#475569" stroke="'+C.navy+'"/>';
 return o+tx2(200,62,odd?'one bent leg + one straight leg':'two straight legs with sharp points',C.blue)+rl(200,182,odd?'scribes a line parallel to an edge':'scribes circles and arcs, steps off distances');});
redo(PMWs,['Tin snips','Guillotine'],function(n){var p=iso(180,132,1.0),g=/guillotine/i.test(n),o=ub(p,-60,60,-30,30,0,12,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 if(g)o+=ub(p,-60,60,-4,4,22,2,{top:'#e5e7eb',lo:'#9ca3af',hi:'#6b7280'})+ub(p,-60,-52,-8,8,12,40,{top:'#475569',lo:'#334155',hi:'#1e293b'});
 else{var K={top:'#1e293b',lo:'#1e293b',hi:'#1e293b'};o+=ub(p,-60,6,-1,1,12,0.1,K);var q=UP(p,6,0,16);function ln2(a,z,c,w){var b=UP(p,a[0],a[1],z);return '<line x1="'+q[0]+'" y1="'+q[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';}
 o+=ln2([-34,-12],40,'#dc2626',5)+ln2([-34,12],40,'#dc2626',5)+ln2([30,-5],14,'#94a3b8',4)+ln2([30,5],14,'#94a3b8',4);}
 return o+tx2(200,62,g?'blade shears the sheet':'cuts thin sheet metal',C.blue)+rl(200,182,'keep fingers clear');});

// ===== batch 10: energy, material properties, framework, cramps =====
function ball(p,x,y,z,r,col){var c=p(x,y,z+r);return '<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+r*0.9+'" fill="'+col+'" stroke="'+C.navy+'" stroke-width="1.6"/><circle cx="'+(c[0]-r*0.3)+'" cy="'+(c[1]-r*0.3)+'" r="'+r*0.25+'" fill="#fff" opacity="0.5"/>';}
function arr3(p,a,b,c){var A=p(a[0],a[1],a[2]),B=p(b[0],b[1],b[2]),d=Math.atan2(B[1]-A[1],B[0]-A[0]);return '<line x1="'+A[0]+'" y1="'+A[1]+'" x2="'+B[0]+'" y2="'+B[1]+'" stroke="'+c+'" stroke-width="3"/><polygon points="'+B[0]+','+B[1]+' '+(B[0]-9*Math.cos(d-0.4))+','+(B[1]-9*Math.sin(d-0.4))+' '+(B[0]-9*Math.cos(d+0.4))+','+(B[1]-9*Math.sin(d+0.4))+'" fill="'+c+'"/>';}
var SUBS=[ESs,DMs];
SUBS.forEach(function(S){
redo(S,['Kinetic energy'],function(){var p=iso(180,118,0.8),o=box(p,-80,80,-30,30,-4,4,ST)+ball(p,10,0,0,16,'#ef4444')+arr3(p,[30,0,16],[80,0,16],C.red);
 return o+tx2(200,62,'moving object = kinetic energy',C.blue)+rl(200,182,'KE = ½ × mass × speed²');});
redo(S,['Gravitational potential energy','Potential energy','GPE'],function(){var p=iso(180,128,0.75),o=box(p,-80,80,-30,30,-4,4,ST)+box(p,-20,40,-20,20,0,40,WD)+ball(p,10,0,40,14,'#ef4444')+arr3(p,[70,0,0],[70,0,55],C.blue);
 return o+tx2(200,62,'raised object = stored energy',C.blue)+rl(200,182,'GPE = mass × g × height');});
redo(S,['Toughness'],function(){var p=iso(180,132,0.95),o=box(p,-40,40,-30,30,0,14,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+box(p,-6,6,-6,6,34,18,{top:'#475569',lo:'#334155',hi:'#1e293b'})+arr3(p,[0,0,60],[0,0,20],C.red);
 return o+tx2(200,62,'absorbs the blow without breaking',C.blue)+rl(200,182,'tough = resists impact');});
redo(S,['Malleability'],function(){var p=iso(180,132,0.95),o=box(p,-50,50,-26,26,0,6,{top:'#fcd34d',lo:'#f59e0b',hi:'#b45309'})+box(p,-10,10,-10,10,30,18,{top:'#475569',lo:'#334155',hi:'#1e293b'})+arr3(p,[0,0,70],[0,0,12],C.red);
 return o+tx2(200,62,'can be hammered or rolled flat',C.blue)+rl(200,182,'malleable = shapes without cracking');});
redo(S,['Ductility'],function(){var p=iso(180,128,0.95),o=ub(p,-70,-20,-10,10,0,20,{top:'#fcd34d',lo:'#f59e0b',hi:'#b45309'})+cylU(p,-20,70,0,10,function(u){return u<-8?10:3;},{top:'#fcd34d',lo:'#f59e0b',hi:'#b45309'})+arr3(function(x,y,z){return UP(p,x,y,z);},[40,0,12],[84,0,12],C.red);
 return o+tx2(200,62,'can be drawn into a thin wire',C.blue)+rl(200,182,'ductile = stretches without breaking');});
redo(S,['Composite material'],function(){var p=iso(180,132,0.95),o=box(p,-50,50,-30,30,0,8,{top:'#fde68a',lo:'#f59e0b',hi:'#b45309'})+box(p,-50,50,-30,30,8,8,{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'})+box(p,-50,50,-30,30,16,8,{top:'#fde68a',lo:'#f59e0b',hi:'#b45309'})+box(p,-50,50,-30,30,24,8,{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'});
 return o+tx2(200,62,'two or more materials joined together',C.blue)+rl(200,182,'combines the best properties of each');});
});
redo(ESs,['Pin-jointed framework','Pin jointed framework'],function(){var p=iso(180,132,0.9),o='',T=[[[-60,-10,0],[60,-10,0],[0,-10,50]],[[-60,10,0],[60,10,0],[0,10,50]]],E3=[[0,1],[1,2],[2,0]];
 function q(a){return UP(p,a[0],a[1],a[2]);}
 function bar(a,b,c,w){var A=q(a),B=q(b);return '<line x1="'+A[0]+'" y1="'+A[1]+'" x2="'+B[0]+'" y2="'+B[1]+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';}
 E3.forEach(function(e){o+=bar(T[1][e[0]],T[1][e[1]],'#93c5fd',4);});
 E3.forEach(function(e){o+=bar(T[0][e[0]],T[1][e[0]],'#94a3b8',2.5);});
 E3.forEach(function(e){o+=bar(T[0][e[0]],T[0][e[1]],'#1d4ed8',5);});
 T[0].forEach(function(a){var c=q(a);o+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="4.5" fill="#fff" stroke="'+C.navy+'" stroke-width="1.5"/>';});
 return o+tx2(100,62,'members',C.blue)+tx2(290,62,'pin joints',C.blue)+rl(200,182,'triangles keep the frame rigid');});
redo(PWWs,['Sash cramp'],function(){var p=iso(180,130,0.95),o=ub(p,-80,80,-6,6,0,6,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+ub(p,-80,-68,-10,10,0,30,{top:'#dc2626',lo:'#b91c1c',hi:'#7f1d1d'})+ub(p,40,52,-10,10,0,30,{top:'#dc2626',lo:'#b91c1c',hi:'#7f1d1d'})+ub(p,-68,40,-16,16,6,14,WL)+ub(p,52,70,-4,4,10,4,STL);
 return o+tx2(110,62,'fixed head',C.blue)+tx2(290,62,'sliding head',C.blue)+rl(200,182,'long bar holds wide work while glue dries');});
redo(PWWs,['Mitre cramp'],function(){var p=iso(180,130,0.95),o=ub(p,-50,10,-12,12,0,12,WL)+ub(p,-10,10,-50,12,0,12,WL)+ub(p,-60,-54,-18,40,0,18,{top:'#dc2626',lo:'#b91c1c',hi:'#7f1d1d'});
 return o+tx2(200,62,'holds a mitred corner while glue dries',C.blue)+rl(200,182,'two pieces meet at 90°');});
redo(PWWs,['Coping saw'],function(){var p=iso(180,128,1.0),o=ub(p,-50,50,-1,1,0,2,STL)+ub(p,-50,-44,-1,1,2,40,{top:'#475569',lo:'#334155',hi:'#1e293b'})+ub(p,44,50,-1,1,2,40,{top:'#475569',lo:'#334155',hi:'#1e293b'})+ub(p,-50,50,-1,1,40,3,{top:'#475569',lo:'#334155',hi:'#1e293b'})+cylU(p,50,86,0,22,circR(5),{top:'#d9a864',lo:'#b9823a',hi:'#8a5a22'});
 return o+tx2(110,62,'springy frame',C.blue)+tx2(290,62,'handle',C.blue)+rl(200,182,'thin blade cuts curves');});

// ===== batch 11 =====
redo(PWWs,['Skew chisel'],chisel(70,8,7,tx2(100,64,'handle',C.slate)+tx2(250,64,'angled (skew) edge',C.red)+tx2(200,180,'for turning wood on a lathe',C.slate,'middle',11)));
redo(PWWs,['Gouge (woodturning gouge)'],chisel(70,7,7,tx2(100,64,'handle',C.slate)+tx2(250,64,'curved cutting edge',C.red)+tx2(200,180,'scoops out curves on a lathe',C.slate,'middle',11)));
redo(PWWs,['Bridle joint'],function(){var p=iso(180,128,0.9),o='';
 o+=ub(p,-90,-20,-10,10,0,14,WD)+ub(p,-20,6,-3.5,3.5,0,14,WL);
 o+=ub(p,40,90,-10,10,0,14,WB)+ub(p,14,40,-10,-3.5,0,14,WB)+ub(p,14,40,3.5,10,0,14,WB);
 return o+tx2(100,62,'tongue',C.blue)+tx2(290,62,'open slot (fork)',C.blue)+rl(200,182,'strong corner or T-joint for frames');});
redo(PWWs,['Grain','Knot'],function(n){var p=iso(180,128,0.8),o=box(p,-70,70,-30,30,0,26,WL),i;
 for(i=-26;i<=26;i+=8)o+=seg3(p,[-70,i,26],[70,i,26],'#c89150',1.2);
 if(/knot/i.test(n)){var c=p(0,0,26);o+='<ellipse cx="'+c[0]+'" cy="'+c[1]+'" rx="16" ry="8" fill="#8a5a22" stroke="'+C.navy+'" stroke-width="1.5"/><ellipse cx="'+c[0]+'" cy="'+c[1]+'" rx="8" ry="4" fill="#5a3512"/>';}
 return o+tx2(200,62,/knot/i.test(n)?'knot = where a branch grew':'grain = direction of the wood fibres',C.blue)+rl(200,182,/knot/i.test(n)?'hard to cut, weakens the board':'cut with the grain for a smooth finish');});
redo(PMWs,['Quenching','Quench'],function(){var p=iso(180,132,0.85),o=box(p,-50,50,-34,34,0,30,{top:'#93c5fd',lo:'#60a5fa',hi:'#2563eb'})+box(p,-4,4,-4,4,22,40,{top:'#fb923c',lo:'#ea580c',hi:'#9a3412'})+arr3(p,[0,0,68],[0,0,46],C.red);
 return o+tx2(200,62,'red-hot steel plunged into water or oil',C.blue)+rl(200,182,'cools fast = hard but brittle');});
redo(PMWs,['Pickling','Pickling (Acid bath)'],function(){var p=iso(180,128,0.95),o=box(p,-50,50,-34,34,0,30,{top:'#bbf7d0',lo:'#86efac',hi:'#16a34a'})+box(p,-14,14,-8,8,18,6,{top:'#fcd34d',lo:'#f59e0b',hi:'#b45309'});
 return o+tx2(200,62,'part dipped in weak acid',C.blue)+rl(200,182,'removes oxide and flux after brazing');});
redo(PMWs,['Reaming','Reamer'],function(){var p=iso(180,128,1.0),o=ub(p,-60,60,-30,30,0,22,ST)+cylU(p,-30,60,0,28,circR(6),{top:'#e2e8f0',lo:'#94a3b8',hi:'#64748b'}),u;
 for(u=-14;u<56;u+=6)o+=L2(p,[u,-6,28],[u+3,6,28],C.navy,0.7);
 return o+tx2(200,62,'reamer finishes a drilled hole',C.blue)+rl(200,182,'accurate size and smooth surface');});
redo(PMWs,['Silver soldering'],function(){var p=iso(180,130,0.95),o=ub(p,-70,0,-26,26,0,10,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+ub(p,0,70,-26,26,0,10,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+ub(p,-1.5,1.5,-26,26,10,0.5,{top:'#f8fafc',lo:'#f8fafc',hi:'#f8fafc'});
 var f=UP(p,-30,0,50),t=UP(p,-6,0,12);o+='<path d="M'+f[0]+','+f[1]+' L'+(t[0]-6)+','+(t[1]-4)+' L'+(t[0]+6)+','+(t[1]-4)+'Z" fill="#f97316" opacity="0.85"/>';
 return o+tx2(200,62,'silver solder melts into the joint',C.blue)+rl(200,182,'stronger than soft solder');});

// ===== batch 12: machines, hammers, welding =====
var DK={top:'#64748b',lo:'#475569',hi:'#1e293b'},GN={top:'#86efac',lo:'#22c55e',hi:'#15803d'};
[PWWs,PMWs].forEach(function(S){
redo(S,['Pillar drill'],function(){var p=iso(180,158,0.8),o=box(p,-30,30,-24,24,0,8,DK)+cyl(p,-16,0,5,8,96,STL)+box(p,-26,10,-14,14,70,22,GN)+cyl(p,-4,0,4,52,18,STL)+box(p,-6,6,-6,6,32,6,{top:'#fcd34d',lo:'#f59e0b',hi:'#b45309'})+box(p,-24,6,-12,12,14,3,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 return o+tx2(100,62,'motor + chuck',C.blue)+tx2(290,62,'column',C.blue)+rl(250,184,'table adjusts; hand-lever feed');});
});
redo(PWWs,['Band saw'],function(){var p=iso(180,158,0.8),o=box(p,-30,30,-14,14,0,8,DK)+box(p,-30,-14,-8,8,8,84,GN)+box(p,-30,30,-8,8,76,16,GN)+box(p,-16,24,-1,1,8,70,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+box(p,-26,24,-18,18,34,3,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 return o+tx2(100,62,'continuous toothed blade',C.blue)+rl(200,184,'cuts curves and straight lines');});
redo(PWWs,['Belt sander','Disc sander'],function(n){var p=iso(180,132,0.85),o=box(p,-50,50,-30,30,0,14,DK),dsc=/disc/i.test(n);
 if(dsc)o+=cyl(p,0,0,34,14,3,{top:'#fcd34d',lo:'#f59e0b',hi:'#b45309'});else o+=box(p,-40,40,-12,12,14,6,{top:'#78716c',lo:'#57534e',hi:'#292524'})+cyl(p,-40,0,6,14,6,{top:'#78716c',lo:'#57534e',hi:'#292524'})+cyl(p,40,0,6,14,6,{top:'#78716c',lo:'#57534e',hi:'#292524'});
 return o+tx2(200,62,dsc?'round abrasive disc':'moving abrasive belt',C.blue)+rl(200,182,'sands and shapes wood quickly');});
[['Ball-pein hammer','ball (round) end'],['Cross-pein hammer','wedge (cross) end']].forEach(function(h){
redo(PMWs,[h[0]],function(){var p=iso(180,130,1.0),o=ub(p,-80,40,-4.5,4.5,0,9,{top:'#d9a864',lo:'#b9823a',hi:'#8a5a22'})+ub(p,34,56,-10,10,-6,22,{top:'#94a3b8',lo:'#64748b',hi:'#475569'});
 o+=h[0][0]=='B'?cylU(p,52,64,0,3,function(u){return 6*Math.sqrt(Math.max(0,1-((u-52)/12)*((u-52)/12)*0.0))*(1-(u-52)/14);},{top:'#94a3b8',lo:'#64748b',hi:'#475569'}):ub(p,52,64,-1,1,-4,14,{top:'#94a3b8',lo:'#64748b',hi:'#475569'});
 return o+tx2(110,62,'wooden handle',C.blue)+tx2(280,62,'steel head: flat face + '+h[1].split(' ')[0],C.blue,'middle',11)+rl(200,182,'for striking and shaping metal');});});
redo(PMWs,['Cold chisel'],function(){var p=iso(180,130,1.0),o=ub(p,-60,50,-6,6,0,12,{top:'#94a3b8',lo:'#64748b',hi:'#475569'})+ub(p,50,70,-6,6,0,6,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'})+ub(p,-66,-60,-8,8,0,14,{top:'#64748b',lo:'#475569',hi:'#1e293b'});
 return o+tx2(110,62,'struck end (mushroomed head)',C.blue,'middle',11)+tx2(290,62,'sharp cutting edge',C.blue)+rl(200,182,'cuts cold metal, hit with a hammer');});
redo(PMWs,['MIG welding','TIG welding','MMA welding'],function(n){var p=iso(180,132,0.95),o=ub(p,-60,60,-28,0,0,8,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+ub(p,-60,60,0,28,0,8,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+ub(p,-40,40,-3,3,8,3,{top:'#f97316',lo:'#c2410c',hi:'#7c2d12'}),a=UP(p,0,0,12),b=UP(p,-50,-8,60);
 o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#475569" stroke-width="7" stroke-linecap="round"/><circle cx="'+a[0]+'" cy="'+(a[1]-2)+'" r="6" fill="#fde047" opacity="0.9"/>';
 var t=/MIG/.test(n)?'wire is fed through the torch; gas shields the weld':/TIG/.test(n)?'tungsten electrode; filler rod added by hand':'flux-coated rod is the electrode';
 return o+tx2(200,62,t,C.blue,'middle',11)+rl(200,182,/MIG/.test(n)?'fast and easy to learn':/TIG/.test(n)?'neat, precise welds':'simple and portable');});

// ===== batch 13: lathes =====
function latheBase(p){return ub(p,-80,80,-14,14,0,8,DK)+ub(p,-80,-40,-14,14,8,34,GN)+cylU(p,-40,-24,0,32,circR(13),{top:'#94a3b8',lo:'#64748b',hi:'#475569'});}
[PMWs,PWWs].forEach(function(S){
redo(S,['Lathe'],function(){var p=iso(180,132,0.9),o=latheBase(p)+cylU(p,-24,50,0,32,circR(5),{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'})+ub(p,54,80,-12,12,8,34,GN)+ub(p,-4,16,-14,14,8,10,{top:'#fcd34d',lo:'#f59e0b',hi:'#b45309'})+ub(p,-2,10,-24,-14,18,10,{top:'#475569',lo:'#334155',hi:'#1e293b'});
 return o+tx2(100,62,'headstock + chuck',C.blue)+tx2(290,62,'tailstock',C.blue)+rl(200,182,'spins the work against a fixed tool');});
redo(S,['Tool post'],function(){var p=iso(180,130,1.0),o=ub(p,-40,40,-30,30,0,10,DK)+ub(p,-14,14,-14,14,10,18,{top:'#fcd34d',lo:'#f59e0b',hi:'#b45309'})+ub(p,10,50,-5,5,14,6,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 return o+tx2(200,62,'holds the cutting tool',C.blue)+rl(200,182,'tool tip at centre height');});
redo(S,['Tailstock'],function(){var p=iso(180,130,1.0),o=ub(p,-40,40,-24,24,0,10,DK)+ub(p,-30,30,-14,14,10,34,GN)+cylU(p,-80,-30,0,32,function(u){return u<-60?1.5+0.01*(u+80)*1.5:6;},{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 return o+tx2(110,62,'dead centre',C.blue)+tx2(290,62,'slides along the bed',C.blue)+rl(200,182,'supports the free end of long work');});
});
redo(PWWs,['Tool rest'],function(){var p=iso(180,130,1.0),o=ub(p,-14,14,-10,10,0,26,DK)+ub(p,-60,60,-4,4,26,5,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+cylU(p,-60,60,0,45,circR(12),WD);
 return o+tx2(200,62,'chisel rests on the tool rest',C.blue)+rl(200,182,'keep the gap to the wood small');});
redo(PWWs,['Faceplate'],function(){var p=iso(180,128,0.95),o=discV(p,0,24,circR(30),-4,4,{top:'#94a3b8',lo:'#64748b',hi:'#475569'})+discV(p,0,24,circR(24),4,16,WD);
 return o+tx2(200,62,'screwed to the wooden blank',C.blue)+rl(200,182,'holds work for bowls and platters');});

// ===== batch 14: stress and strain =====
function aU(p,u0,u1,v,z,c){var A=UP(p,u0,v,z),B=UP(p,u1,v,z),d=Math.atan2(B[1]-A[1],B[0]-A[0]);return '<line x1="'+A[0]+'" y1="'+A[1]+'" x2="'+B[0]+'" y2="'+B[1]+'" stroke="'+c+'" stroke-width="3.2"/><polygon points="'+B[0]+','+B[1]+' '+(B[0]-9*Math.cos(d-0.4))+','+(B[1]-9*Math.sin(d-0.4))+' '+(B[0]-9*Math.cos(d+0.4))+','+(B[1]-9*Math.sin(d+0.4))+'" fill="'+c+'"/>';}
var MT={top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'};
redo(ESs,['Stress'],function(){var p=iso(180,132,0.95),o=ub(p,-50,50,-12,12,0,24,MT)+aU(p,50,92,0,12,C.red)+aU(p,-50,-92,0,12,C.red);
 return o+tx2(200,62,'force pulling on the bar',C.blue)+rl(200,182,'stress = force ÷ cross-section area');});
redo(ESs,['Strain'],function(){var p=iso(180,132,0.95),o=ub(p,-50,50,-12,12,0,24,{top:'#e5e7eb',lo:'#d1d5db',hi:'#9ca3af'})+ub(p,-50,68,-10,10,2,20,MT)+aU(p,68,100,0,12,C.red)+aU(p,-50,-82,0,12,C.red);
 return o+tx2(200,62,'bar gets longer (extension)',C.blue)+rl(200,182,'strain = extension ÷ original length');});
redo(ESs,[],function(n){var p=iso(180,132,0.95),t=/tensile/i.test(n),o=ub(p,-50,50,-6,6,0,12,MT);
 o+=t?aU(p,50,92,0,6,C.red)+aU(p,-50,-92,0,6,C.red):aU(p,92,50,0,6,C.red)+aU(p,-92,-50,0,6,C.red);
 return o+tx2(200,62,t?'pulled apart = TENSION':'pushed together = COMPRESSION',C.blue)+rl(200,182,t?'member gets longer':'member gets shorter');});
redo(ESs,['Shear force','Shear stress'],function(){var p=iso(180,132,0.95),o=ub(p,-40,0,-20,20,0,22,MT)+ub(p,0,40,-20,20,0,22,MT)+aU(p,0,0.1,-30,0,C.slate);
 o+=L2(p,[0,-20,0],[0,20,0],C.navy,1.4)+L2(p,[0,-20,22],[0,20,22],C.navy,1.4);
 var a=UP(p,-20,-24,44),b=UP(p,-20,-24,24),c=UP(p,20,-24,-24),d=UP(p,20,-24,-4);
 o+='<line x1="'+a[0]+'" y1="'+(a[1]+6)+'" x2="'+b[0]+'" y2="'+(b[1]+4)+'" stroke="'+C.red+'" stroke-width="3.2"/><polygon points="'+b[0]+','+(b[1]+8)+' '+(b[0]-5)+','+(b[1]-2)+' '+(b[0]+5)+','+(b[1]-2)+'" fill="'+C.red+'"/><line x1="'+c[0]+'" y1="'+(c[1]+10)+'" x2="'+d[0]+'" y2="'+(d[1]+10)+'" stroke="'+C.red+'" stroke-width="3.2"/><polygon points="'+d[0]+','+(d[1]+4)+' '+(d[0]-5)+','+(d[1]+14)+' '+(d[0]+5)+','+(d[1]+14)+'" fill="'+C.red+'"/>';
 return o+tx2(200,62,'forces slide one layer past the other',C.blue)+rl(200,182,'like scissors cutting');});
redo(ESs,['Bending stress','Neutral axis'],function(n){var p=iso(180,130,0.95),o=ub(p,-70,70,-14,14,0,12,{top:'#fca5a5',lo:'#f87171',hi:'#dc2626'})+ub(p,-70,70,-14,14,12,12,{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'});
 o+=L2(p,[-70,14,12],[70,14,12],C.navy,2.4);
 o+=aU(p,-50,50,-22,34,C.blue)+aU(p,50,-50,-22,-2,C.red);
 return o+tx2(100,62,'top: compression',C.blue)+tx2(300,62,'bottom: tension',C.red)+rl(200,182,'neutral axis = no stress (black line)');});
redo(ESs,['Thrust bearing'],function(){var p=iso(180,128,0.95),o=discV(p,0,20,circR(30),-10,-4,MT)+discV(p,0,20,circR(30),4,10,MT)+discV(p,0,20,circR(24),-4,4,{top:'#fcd34d',lo:'#f59e0b',hi:'#b45309'});
 return o+tx2(200,62,'supports force ALONG the shaft',C.blue)+rl(200,182,'balls or rollers between two plates');});
redo(ESs,['Work done'],function(){var p=iso(180,126,0.8),o=box(p,-80,80,-24,24,-4,4,ST)+box(p,-30,10,-14,14,0,24,WD)+aU(p,10,60,0,12,C.red);
 var a=UP(p,-30,30,0),b=UP(p,50,30,0);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.blue+'" stroke-width="2" stroke-dasharray="4 3"/>';
 return o+tx2(200,62,'force moves the block a distance',C.blue)+rl(200,182,'work done = force × distance');});

// ===== batch 15: GC recheck =====
function pr(p){return function(x,y,z){return UP(p,x,y,z);};}
redo(GCs,['Bush (bushing)','Bush','Bushing'],function(){var p=iso(180,130,1.0),o=cylU(p,-22,22,0,0,circR(30),{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'})+cylU(p,-28,28,0,0,circR(21),{top:'#fde68a',lo:'#f59e0b',hi:'#b45309'})+cylU(p,-60,60,0,0,circR(13),{top:'#e2e8f0',lo:'#94a3b8',hi:'#64748b'});
 return o+tx2(100,62,'housing',C.blue)+tx2(300,62,'shaft goes here',C.slate)+rl(200,184,'bush (soft lining)');});
redo(GCs,['Branch pipe'],function(){var p=iso(180,136,0.95),q=pr(p),o=cylU(p,-70,70,0,12,circR(12),{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'})+cyl(q,0,0,7,12,40,{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'});
 return o+tx2(100,62,'main pipe',C.slate)+rl(280,62,'branch pipe')+tx2(200,184,'a smaller pipe joins off the main pipe',C.slate,'middle',11);});
redo(GCs,['Cavity wall'],function(){var p=iso(180,140,0.95),H='#f4a3a3',o=box(p,-40,40,-8,0,0,50,{top:'#bfdbfe',lo:'#93c5fd',hi:'#60a5fa'})+box(p,-40,40,-22,-8,0,50,{top:'#fca5a5',lo:'#f87171',hi:'#dc2626'})+box(p,-40,40,0,14,0,50,{top:'#fca5a5',lo:'#f87171',hi:'#dc2626'})+box(p,-40.4,40.4,-22.4,14.4,20,1.6,{top:'#f87171',lo:'#111827',hi:'#111827'});
 return o+tx2(90,62,'outer leaf',C.blue)+tx2(300,62,'inner leaf',C.blue)+rl(200,184,'cavity (gap) + DPC (black layer)');});
redo(GCs,['Cast shadow'],function(){var p=iso(180,124,0.75),o=box(p,-60,60,-40,40,-4,4,{top:'#f1f5f9',lo:'#cbd5e1',hi:'#94a3b8'});
 o+=pg(P([[10,-10],[52,-4],[52,16],[10,10]].map(function(q){return p(q[0],q[1],0.5);})),'#64748b','#475569',1);
 o+=box(p,-10,10,-10,10,0,32,{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'});
 var c=p(-50,0,58);o+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="10" fill="#fde047" stroke="'+C.amber+'" stroke-width="2"/>';
 var a=p(-44,0,52),b=p(-10,0,34);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.amber+'" stroke-width="1.6" stroke-dasharray="4 3"/>';
 return o+tx2(80,62,'light source',C.amber)+tx2(330,160,'cast shadow',C.slate);});
redo(GCs,['3D rendering'],function(){var p=iso(110,130,0.55),q=iso(290,130,0.55),o='',e=[[0,0,0],[40,0,0],[40,40,0],[0,40,0]],i,z;
 [0,40].forEach(function(z){for(i=0;i<4;i++)o+=seg3(p,[e[i][0],e[i][1],z],[e[(i+1)%4][0],e[(i+1)%4][1],z],'#64748b',1.6);});
 for(i=0;i<4;i++)o+=seg3(p,[e[i][0],e[i][1],0],[e[i][0],e[i][1],40],'#64748b',1.6);
 o+=box(q,0,40,0,40,0,40,BLUE);
 return o+'<line x1="170" y1="110" x2="225" y2="110" stroke="'+C.red+'" stroke-width="3"/><polygon points="225,110 215,105 215,115" fill="'+C.red+'"/>'+tx2(110,176,'wireframe',C.slate,'middle',11)+tx2(290,176,'rendered (shaded, lit)',C.green||'#16a34a','middle',11)+tx2(200,62,'the computer adds colour, light and shadow',C.slate,'middle',11);});

// ===== batch 16: fits, contours, thread =====
function fitFig(kind){return function(){var p=iso(180,128,0.9),q=pr(p),o=box(p,-50,50,-34,34,0,22,{top:'#bfdbfe',lo:'#93c5fd',hi:'#60a5fa'});
 var r=kind==='clear'?13:kind==='interf'?17:15;
 o+=pg(P(circPts(0,0,16,28).map(function(t){return p(t[0],t[1],22);})),'#1e293b',C.navy,1.8);
 o+=cyl(p,0,0,r,22,30,{top:'#fca5a5',lo:'#f87171',hi:'#dc2626'});
 var t=kind==='clear'?'shaft is smaller than the hole':kind==='interf'?'shaft is larger than the hole':'shaft and hole almost the same size';
 var u=kind==='clear'?'always a gap: turns or slides freely':kind==='interf'?'pressed in: no movement':'may have a gap or be tight';
 return o+tx2(200,62,t,C.blue)+rl(200,184,u);};}
redo(GCs,['Clearance fit'],fitFig('clear'));redo(GCs,['Interference fit'],fitFig('interf'));redo(GCs,['Transition fit'],fitFig('trans'));
redo(GCs,['Contour line'],function(){var p=iso(180,142,0.7),o='',i,cols=['#bbf7d0','#86efac','#4ade80','#22c55e','#16a34a'];
 for(i=0;i<5;i++){o+=cyl(p,0,0,60-i*11,i*9,9,{top:cols[i],lo:cols[i],hi:'#15803d'},{sw:1.2});}
 return o+tx2(200,62,'each line joins points at the same height',C.slate,'middle',11)+rl(200,184,'close lines = a steep slope');});
redo(GCs,['Cosmetic thread'],function(){var p=iso(180,130,0.95),o=cylU(p,-60,60,0,0,circR(12),{top:'#e2e8f0',lo:'#94a3b8',hi:'#64748b'}),u;
 for(u=-52;u<56;u+=6)o+=L2(p,[u,-13,0],[u,13,0],'#64748b',1);
 o+=cylU(p,-80,-60,0,0,circR(20),{top:'#94a3b8',lo:'#64748b',hi:'#475569'});
 return o+tx2(200,62,'thread shown by thin lines',C.red)+tx2(200,184,'the screw thread is shown by a symbol, not drawn in detail',C.slate,'middle',10);});

// ===== batch 17: GC drawing tools, layers, depth =====
function legs(pencil,labels){return function(){var p=iso(180,124,0.85),o=box(p,-60,60,-34,34,-4,4,{top:'#f1f5f9',lo:'#cbd5e1',hi:'#94a3b8'}),a=UP(p,0,0,64);
 function leg(x,z1,c,w){var b=UP(p,x,0,z1);return '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';}
 o+=leg(-28,0,'#475569',5)+leg(28,0,pencil?'#fbbf24':'#475569',5)+leg(-28,0,'#cbd5e1',2.4)+leg(28,0,pencil?'#fde68a':'#cbd5e1',2.4);
 if(pencil){var c=UP(p,0,0,0);o+='<ellipse cx="'+c[0]+'" cy="'+c[1]+'" rx="30" ry="14" fill="none" stroke="'+C.red+'" stroke-width="1.6" stroke-dasharray="4 3"/>';}
 o+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="5" fill="#475569" stroke="'+C.navy+'"/>';
 return o+labels;};}
redo(GCs,['Divider'],legs(false,tx2(200,62,'two sharp points',C.blue)+rl(200,184,'equal steps')));
redo(GCs,['Compass'],legs(true,tx2(200,62,'point + pencil',C.blue)+rl(200,184,'draws circles')));
redo(GCs,['Drawing board'],function(){var p=iso(180,128,0.85),o=box(p,-70,70,-46,46,0,6,{top:'#fde68a',lo:'#fcd34d',hi:'#f59e0b'})+box(p,-70,-58,-52,52,6,5,{top:'#94a3b8',lo:'#64748b',hi:'#475569'})+box(p,-58,66,-6,6,6,2.5,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 return o+tx2(200,62,'a flat, smooth board',C.slate)+tx2(200,184,'T-square slides along the edge',C.slate,'middle',11);});
redo(GCs,['Drawing instrument'],function(){var p=iso(180,128,1.05),o=prism(p,[[-60,-30],[0,-30],[-60,30]],0,3,{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'})+box(p,-10,70,10,24,0,3,{top:'#fde68a',lo:'#f59e0b',hi:'#b45309'}),i;
 for(i=-4;i<70;i+=8)o+=L2(p,[i,0,3],[i,0,3.1],C.navy,0.1);
 var a=UP(p,56,-22,40),b=UP(p,46,-22,3),c=UP(p,66,-22,3);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#475569" stroke-width="4"/><line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+c[0]+'" y2="'+c[1]+'" stroke="#475569" stroke-width="4"/>';
 return o+tx2(100,62,'set square',C.blue)+tx2(200,62,'ruler',C.blue)+tx2(300,62,'compass',C.blue)+rl(200,184,'tools for drawing accurately by hand');});
redo(GCs,['DPM (damp proof membrane)','DPM (Damp Proof Membrane)'],function(){var p=iso(180,140,0.8),o=box(p,-50,50,-34,34,0,20,{top:'#9ca3af',lo:'#6b7280',hi:'#4b5563'})+box(p,-50,50,-34,34,20,10,{top:'#fde68a',lo:'#fcd34d',hi:'#f59e0b'})+box(p,-50,50,-34,34,30,2,{top:'#111827',lo:'#111827',hi:'#111827'})+box(p,-50,50,-34,34,32,22,{top:'#e5e7eb',lo:'#d1d5db',hi:'#9ca3af'});
 return o+tx2(80,70,'concrete slab',C.slate,'middle',10)+rl(322,100,'DPM (black layer)')+tx2(322,128,'sand blinding',C.slate,'middle',10)+tx2(300,152,'hardcore',C.slate,'middle',10)+tx2(200,184,'stops damp rising from the ground',C.blue,'middle',11);});
redo(GCs,['Depth'],function(){var p=iso(180,128,1.15),o=box(p,-55,5,-45,-5,0,4,{top:'#e5e7eb',lo:'#cbd5e1',hi:'#94a3b8'})+box(p,-30,30,-20,20,10,4,{top:'#bfdbfe',lo:'#93c5fd',hi:'#60a5fa'})+box(p,-5,55,5,45,20,4,{top:'#3b82f6',lo:'#2563eb',hi:'#1d4ed8'});
 return o+tx2(90,66,'further away',C.slate,'middle',11)+rl(320,170,'nearer');});

// ===== batch 18 =====
redo(GCs,['Drop shadow'],function(){var p=iso(180,124,0.75),o=box(p,-60,60,-40,40,-4,4,{top:'#f1f5f9',lo:'#cbd5e1',hi:'#94a3b8'});
 o+=pg(P([[10,-10],[52,-4],[52,16],[10,10]].map(function(q){return p(q[0],q[1],0.5);})),'#64748b','#475569',1);
 o+=box(p,-10,10,-10,10,0,32,{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'});
 var c=p(-50,0,58);o+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="10" fill="#fde047" stroke="'+C.amber+'" stroke-width="2"/>';
 return o+tx2(80,62,'light source',C.amber)+tx2(320,170,'drop shadow',C.slate);});
redo(GCs,['FEA','Finite element analysis (FEA)','Finite Element Analysis (FEA)'],function(){var p=iso(180,128,0.95),o=ub(p,-72,-64,-24,24,-6,40,{top:'#9ca3af',lo:'#6b7280',hi:'#4b5563'}),i,cs=['#ef4444','#f97316','#facc15','#a3e635','#4ade80','#22d3ee','#3b82f6'];
 for(i=0;i<7;i++){var c=cs[i];o+=ub(p,-64+i*18,-64+(i+1)*18,-14,14,0,18,{top:c,lo:c,hi:c});}
 o+=aU(p,60,60.1,-0,40,C.red);
 var a=UP(p,56,0,60),b=UP(p,56,0,24);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.red+'" stroke-width="3"/><polygon points="'+b[0]+','+(b[1]+3)+' '+(b[0]-5)+','+(b[1]-8)+' '+(b[0]+5)+','+(b[1]-8)+'" fill="'+C.red+'"/>';
 return o+tx2(62,82,'fixed',C.slate,'middle',11)+rl(290,70,'load')+tx2(200,184,'red = high stress, blue = low stress',C.slate,'middle',11);});
redo(GCs,['Facia board (fascia)','Facia board (Fascia)'],function(){var p=iso(180,132,0.85),o=box(p,-60,60,-24,24,0,40,{top:'#fca5a5',lo:'#fecaca',hi:'#f87171'})+box(p,-66,66,-30,30,40,6,{top:'#9ca3af',lo:'#6b7280',hi:'#4b5563'})+box(p,-66,66,30,33,34,12,{top:'#fde68a',lo:'#fcd34d',hi:'#f59e0b'});
 return o+tx2(80,62,'roof',C.slate)+rl(300,66,'facia board')+tx2(200,184,'board along the bottom edge of the roof',C.slate,'middle',11);});

// ===================== AUDIT FIXES: GC =====================
function opq(g,o){return '<g opacity="'+o+'">'+g+'</g>';}
// Boolean intersection: two overlapping solids -> only the overlap remains
function interFig(){var p=iso(110,140,0.95),q=iso(300,140,0.95);
 function pair(pp){return box(pp,-40,20,-24,24,0,30,BLUE)+opq(box(pp,-10,50,-24,24,0,30,YEL),0.62);}
 var o=pair(p)+box(p,-10,20,-24,24,0,30,GRNB)+ar(176,112,224,112,C.red,2.6)+box(q,-10,20,-24,24,0,30,GRNB);
 return o+tx2(110,186,'A (blue) + B (yellow) overlap',C.slate,'middle',11)+rl(300,186,'only the overlap stays');}
redo(GCs,['Boolean intersection','Intersect operation','Intersect'],interFig);
// Boolean subtraction: tool B above block A -> hole
function holeWall(p,cx,cy,r,z){var c=p(cx,cy,z);return '<ellipse cx="'+c[0]+'" cy="'+c[1]+'" rx="'+(r*0.866*2*0.9*0.5*1.0*1.04)+'" ry="'+(r*0.5*1.0*0.98)+'" fill="#475569" stroke="'+C.navy+'" stroke-width="1.8"/>';}
function subFig(){var p=iso(110,146,0.95),q=iso(300,146,0.95);
 var o=box(p,-34,34,-34,34,0,30,BLUE)+cyl(p,0,0,13,44,36,PK)+L2c(p,0,0,44,0,0,30);
 o+=box(q,-34,34,-34,34,0,30,BLUE)+hole(q,0,0,13,30);
 return o+ar(176,112,224,112,C.red,2.6)+tx2(40,180,'A (block)',C.slate,'middle',11)+tx2(150,60,'B (tool)',C.slate,'middle',11)+rl(320,70,'A − B (hole)');}
function L2c(p,x,y,z0,z1,a,b){var A=p(x,y,z0),B=p(x,y,b);return '<line x1="'+A[0]+'" y1="'+A[1]+'" x2="'+B[0]+'" y2="'+B[1]+'" stroke="'+C.red+'" stroke-width="1.8" stroke-dasharray="4 3"/>';}
redo(GCs,['Boolean subtraction','Subtract operation','Subtract','Subtraction'],subFig);
// Axis: its own diagram (a line through the centre of a round part)
if(window.CAPS)window.CAPS['AXIS']=['Axis = an imaginary straight line through the centre of a round part. A part can turn, or be revolved, round it','Also called a centre line. Used to revolve, mirror and make circular arrays'];
X.map[GCs.toLowerCase()+'|axis']=function(){var p=iso(180,132,0.95),o=cylU(p,-50,50,0,0,circR(22),{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'});
 var a=UP(p,-76,0,0),b=UP(p,76,0,0);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.red+'" stroke-width="2.4" stroke-dasharray="9 3 2 3" stroke-linecap="round"/>';
 var t=UP(p,0,0,34);o+='<path d="M'+(t[0]-26)+','+(t[1]-6)+' Q'+t[0]+','+(t[1]-26)+' '+(t[0]+26)+','+(t[1]-6)+'" fill="none" stroke="'+C.green+'" stroke-width="2.4"/><polygon points="'+(t[0]+26)+','+(t[1]-6)+' '+(t[0]+17)+','+(t[1]-16)+' '+(t[0]+14)+','+(t[1]-3)+'" fill="'+C.green+'"/>';
 o+=rl(300,176,'axis (centre line)')+tx2(100,70,'round part',C.blue)+tx2(300,66,'turns round the axis',C.green,'middle',11);
 return F('AXIS',o,'Axis = an imaginary straight line through the centre of a round part. A part can turn, or be revolved, round it','Also called a centre line. Used to revolve, mirror and make circular arrays');};
// Bush: concentric rings seen end-on: housing, bush, shaft
redo(GCs,['Bush (bushing)','Bush','Bushing'],function(){var p=iso(180,124,1.0),o=discV(p,0,24,circR(36),-6,6,{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'},{face:'#bfdbfe'})+discV(p,0,24,circR(24),-6,12,{top:'#fde68a',lo:'#f59e0b',hi:'#b45309'},{face:'#fde68a'});
 var c=UP(p,0,12,24),r0=17;o+=discV(p,0,24,circR(18),12,12.2,{top:'#334155',lo:'#334155',hi:'#334155'},{face:'#334155'});
 o+=discV(p,0,24,circR(14),-14,26,{top:'#e2e8f0',lo:'#94a3b8',hi:'#64748b'},{face:'#e2e8f0'});
 return o+tx2(70,100,'housing',C.blue)+tx2(70,150,'bush (soft lining)',C.amber,'middle',11)+tx2(335,100,'shaft turns inside',C.slate,'middle',11)+rl(200,184,'the bush wears instead of the housing');});
// Compass: arc swept about the point leg
redo(GCs,['Compass'],function(){var p=iso(180,130,0.85),o=box(p,-64,64,-40,40,-4,4,{top:'#f1f5f9',lo:'#cbd5e1',hi:'#94a3b8'}),q=function(x,y,z){return UP(p,x,y,z);};
 var cx=-26,r=52,i,pts=[];for(i=-20;i<=40;i+=3){var t=i*Math.PI/180;pts.push(q(cx+r*Math.cos(t),r*Math.sin(t)*0.9,0));}
 o+='<polyline points="'+P(pts)+'" fill="none" stroke="'+C.red+'" stroke-width="2.4"/>';
 var pt=q(cx,0,0),pe=q(cx+r*Math.cos(-20*Math.PI/180),r*Math.sin(-20*Math.PI/180)*0.9,0),top=q((cx+cx+r)/2,0,62);
 o+='<line x1="'+pt[0]+'" y1="'+pt[1]+'" x2="'+top[0]+'" y2="'+top[1]+'" stroke="#64748b" stroke-width="5" stroke-linecap="round"/><line x1="'+pe[0]+'" y1="'+pe[1]+'" x2="'+top[0]+'" y2="'+top[1]+'" stroke="#fbbf24" stroke-width="5" stroke-linecap="round"/><line x1="'+pt[0]+'" y1="'+pt[1]+'" x2="'+pe[0]+'" y2="'+pe[1]+'" stroke="'+C.blue+'" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="'+top[0]+'" cy="'+top[1]+'" r="5" fill="#475569" stroke="'+C.navy+'"/>';
 return o+tx2(110,62,'point stays still (centre)',C.slate,'middle',11)+tx2(290,62,'pencil swings an arc',C.amber,'middle',11)+rl(200,190,'set the radius first, then draw');});
// Revolve: 2D profile -> solid of revolution
function revFig(){var p=iso(110,152,1.0),q=iso(300,152,1.0);
 var pf=[[0,0],[16,0],[16,30],[28,30],[28,46],[0,46]].map(function(a){return [a[0]*1.3,a[1]*1.3];});
 var o=pg(P(pf.map(function(a){return p(a[0],0,a[1]);})),'#bfdbfe',C.navy,2.2)+seg3(p,[0,0,-6],[0,0,66],C.red,2,'7 3 2 3');
 var c=p(44,0,72);o+='<path d="M'+(c[0]-6)+','+(c[1]+2)+' q18,-14 34,2" fill="none" stroke="'+C.green+'" stroke-width="2.4"/><polygon points="'+(c[0]+28)+','+(c[1]+4)+' '+(c[0]+17)+','+(c[1]-6)+' '+(c[0]+14)+','+(c[1]+8)+'" fill="'+C.green+'"/>';
 o+=cyl(q,0,0,16,0,30,BLUE)+cyl(q,0,0,28,30,16,BLUE)+seg3(q,[0,0,-6],[0,0,60],C.red,2,'7 3 2 3');
 return o+ar(160,118,200,118,C.red,2.6)+tx2(110,176,'1  2D profile (half the shape)',C.slate,'middle',11)+tx2(300,176,'2  spin 360° round the axis',C.red,'middle',11)+tx2(88,66,'axis',C.red,'middle',11);}
redo(GCs,['Revolve','Revolution feature','Revolution'],revFig);

// ===================== AUDIT FIXES: ES =====================
var ALU={top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'},DARK={top:'#475569',lo:'#334155',hi:'#1e293b'};
function ballsRing(p,cx,zc,v,R,r,n){var o='',i;for(i=0;i<n;i++){var t=2*Math.PI*i/n,q=UP(p,cx+R*Math.cos(t),v,zc+R*Math.sin(t));o+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="'+r+'" fill="#f8fafc" stroke="'+C.navy+'" stroke-width="1.6"/>';}return o;}
redo(ESs,['Journal bearing'],function(){var p=iso(175,146,1.25),o=discV(p,0,26,circR(38),-8,6,BMB,{face:'#bfdbfe'})+discV(p,0,26,circR(25),6,8,{top:'#fde68a',lo:'#f59e0b',hi:'#b45309'},{face:'#fde68a'});
 o+=discV(p,0,26,circR(20),8,8.5,DARK,{face:'#1e293b',sw:1})+discV(p,0,26,circR(17),-20,30,ALU,{face:'#e2e8f0'});
 return o+tx2(64,70,'housing',C.blue)+tx2(70,170,'plain sleeve',C.amber,'middle',11)+tx2(70,185,'(no balls)',C.amber,'middle',11)+tx2(330,64,'shaft turns inside',C.slate,'middle',11)+rl(330,176,'thin oil film',C.red);});
redo(ESs,['Radial bearing'],function(){var p=iso(160,148,1.2),o=discV(p,0,26,circR(40),-8,8,ALU,{face:'#e2e8f0'});
 o+=discV(p,0,26,circR(31),8,8.3,DARK,{face:'#475569',sw:1})+ballsRing(p,0,26,8.5,27,5.5,9)+discV(p,0,26,circR(21),8.5,14,ALU,{face:'#cbd5e1'});
 o+=discV(p,0,26,circR(11),-20,40,ALU,{face:'#94a3b8'});
 var a=UP(p,0,40,26+66),b=UP(p,0,40,26+16);o+=ar(a[0]+34,a[1],b[0]+34,b[1],C.red,3);
 return o+rl(300,66,'radial load',C.red)+tx2(310,82,'(across the shaft)',C.red,'middle',11)+tx2(320,120,'balls roll between',C.blue,'middle',11)+tx2(320,136,'inner and outer rings',C.blue,'middle',11);});
redo(ESs,['Thrust bearing'],function(){var p=iso(190,160,1.35),o=cyl(p,0,0,32,0,5,ALU),i;
 var bl=[];for(i=0;i<8;i++){var t=2*Math.PI*i/8;bl.push([22*Math.cos(t),22*Math.sin(t)]);}bl.sort(function(a,b){return (a[0]+a[1])-(b[0]+b[1]);});
 bl.forEach(function(b){var c=p(b[0],b[1],9);o+='<circle cx="'+c[0].toFixed(1)+'" cy="'+c[1].toFixed(1)+'" r="4.6" fill="#f8fafc" stroke="'+C.navy+'" stroke-width="1.6"/>';});
 o+=cyl(p,0,0,32,14,5,ALU)+cyl(p,0,0,8,19,40,SD);
 var a=p(0,0,104),b=p(0,0,70);o+=ar(a[0],a[1],b[0],b[1],C.red,3.2);
 return o+rl(300,50,'thrust load',C.red)+tx2(300,66,'(along the shaft)',C.red,'middle',11)+tx2(80,150,'2 plates',C.slate,'middle',11)+tx2(320,150,'balls between',C.blue,'middle',11);});
function bendFig(){return function(){var p=iso(185,140,1.12),o=wedge(p,-62,10,14,-18,18,0)+wedge(p,62,10,14,-18,18,0);
 o+=ub(p,-78,78,-18,18,14,8,{top:'#fecaca',lo:'#fca5a5',hi:'#ef4444'})+ub(p,-78,78,-18,18,22,8,{top:'#bfdbfe',lo:'#93c5fd',hi:'#60a5fa'});
 var n0=UP(p,-78,18,22),n1=UP(p,78,18,22);o+='<polyline points="'+P([n0,n1])+'" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-dasharray="7 3"/>';
 [-34,34].forEach(function(u){var a=UP(p,u-20,18,26.5),b=UP(p,u+20,18,26.5),m=UP(p,u,18,26.5);o+=ar(a[0],a[1],m[0]-(m[0]-a[0])*0.1,m[1]-(m[1]-a[1])*0.1,C.blue,2.4)+ar(b[0],b[1],m[0]+(b[0]-m[0])*0.1,m[1]+(b[1]-m[1])*0.1,C.blue,2.4);
  var c=UP(p,u-4,18,17.5),d=UP(p,u-22,18,17.5),e=UP(p,u+4,18,17.5),f=UP(p,u+22,18,17.5);o+=ar(c[0],c[1],d[0],d[1],C.red,2.4)+ar(e[0],e[1],f[0],f[1],C.red,2.4);});
 o+=dn(p,0,30,36,C.red,3);
 return o+tx2(80,58,'top: compression',C.blue,'middle',11)+tx2(320,58,'load',C.red,'middle',11)+tx2(310,184,'bottom: tension',C.red,'middle',11)+tx2(90,184,'neutral axis (black)',C.navy,'middle',11);};}
redo(ESs,['Bending stress','Neutral axis'],bendFig());
redo(ESs,['Clutch'],function(){var p=iso(175,128,1.1),o=discV(p,0,28,circR(8),-90,-34,ALU,{face:'#94a3b8'});
 o+=discV(p,0,28,circR(34),-34,-26,BMB,{face:'#bfdbfe'})+discV(p,0,28,circR(34),-26,-22,{top:'#fde68a',lo:'#f59e0b',hi:'#b45309'},{face:'#fde68a'});
 o+=discV(p,0,28,circR(34),6,10,{top:'#fde68a',lo:'#f59e0b',hi:'#b45309'},{face:'#fde68a'})+discV(p,0,28,circR(34),10,18,{top:'#fecaca',lo:'#fca5a5',hi:'#ef4444'},{face:'#fecaca'});
 o+=discV(p,0,28,circR(8),18,70,ALU,{face:'#94a3b8'});
 return o+tx2(80,66,'driving plate',C.blue,'middle',11)+tx2(320,66,'driven plate',C.red,'middle',11)+tx2(200,184,'plates pressed together = drive; apart = free',C.slate,'middle',11);});
redo(ESs,['Moment'],function(){var p=iso(185,150,1.2),o=wedge(p,0,16,22,-18,18,0)+ub(p,-70,70,-14,14,22,8,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 o+=dn(p,56,30,40,C.red,3);
 var a=UP(p,0,0,84),b=UP(p,56,0,84),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];o+=ar(m[0],m[1],a[0],a[1],C.blue,2.4)+ar(m[0],m[1],b[0],b[1],C.blue,2.4);
 var a0=UP(p,0,0,30),b0=UP(p,56,0,30);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+a0[0]+'" y2="'+a0[1]+'" stroke="'+C.blue+'" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="'+b[0]+'" y1="'+b[1]+'" x2="'+b0[0]+'" y2="'+b0[1]+'" stroke="'+C.blue+'" stroke-width="1.4" stroke-dasharray="4 3"/>';
 return o+tx2(m[0]-14,m[1]-8,'distance d',C.blue,'middle',11)+tx2(300,60,'force F',C.red,'middle',11)+tx2(130,176,'pivot',C.slate,'middle',11);});
redo(ESs,['Pawl and ratchet'],function(){var p=iso(170,150,1.2),N=12,rr=function(th){var f=((th/(2*Math.PI)*N)%1+1)%1;return 36*(0.78+0.22*f);};
 var o=discV(p,0,26,rr,-5,5,BMB,{n:N*6,face:'#bfdbfe',axle:3});
 var T=[[-2,26+37],[26,26+62],[34,26+54],[6,26+36.5]];o+=pg(P(T.map(function(a){return UP(p,a[0],7,a[1]);})),'#fca5a5',C.navy,2);
 var pv=UP(p,30,7,26+58);o+='<circle cx="'+pv[0].toFixed(1)+'" cy="'+pv[1].toFixed(1)+'" r="4" fill="#334155" stroke="'+C.navy+'" stroke-width="1.5"/>';
 return o+tx2(70,70,'ratchet wheel',C.blue,'middle',11)+tx2(320,52,'pawl (tip locks',C.red,'middle',11)+tx2(320,66,'in a tooth)',C.red,'middle',11)+tx2(200,184,'turns one way only',C.slate,'middle',11);});
function at(p,u,v,z){return UP(p,u,v,z);}
function lbU(p,u,v,z,t,c,s){var q=UP(p,u,v,z);return tx2(q[0],q[1],t,c||C.navy,'middle',s||11);}
// Cam and follower
redo(ESs,['Cam and follower'],function(){var p=iso(190,172,1.05),zc=28,cam=function(th){return 26+12*Math.sin(th);};
 var o=discV(p,0,zc,cam,-8,8,BMB,{n:72,face:'#bfdbfe',axle:3});
 o+=ub(p,-3,3,-3,3,zc+38,34,ALU)+ub(p,-12,12,-8,8,zc+36,3,ALU)+ub(p,-14,14,-4,4,zc+70,4,SD);
 var a=at(p,24,0,zc+52),b=at(p,24,0,zc+74);o+=ar(a[0],a[1]-6,b[0],b[1]-6,C.red,2.4)+ar(b[0],b[1]-6,a[0],a[1]-6,C.red,2.4);
 return o+tx2(320,64,'follower',C.red,'middle',11)+tx2(320,78,'(moves up and down)',C.red,'middle',10)+tx2(90,170,'cam turns round',C.green,'middle',11)+tx2(90,184,'the centre dot',C.green,'middle',10)+tx2(320,170,'off-centre shape',C.blue,'middle',11);});
// Cam and follower (flat side view): off-centre circular cam, pivot below its centre, follower rests on the top of the rim
redo(ESs,['Cam and follower'],function(){var N='#0f172a',o='';
 o+='<circle cx="200" cy="148" r="40" fill="#bfdbfe" stroke="'+N+'" stroke-width="2.4"/>';
 o+='<path d="M170 134 A34 34 0 0 1 196 112" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>';
 o+='<line x1="200" y1="148" x2="200" y2="166" stroke="'+N+'" stroke-width="1.4" stroke-dasharray="3 2"/><path d="M195 148h10M200 143v10" stroke="'+N+'" stroke-width="1.3"/>';
 o+='<circle cx="200" cy="166" r="5.5" fill="'+N+'"/><circle cx="200" cy="166" r="2.2" fill="#fff"/>';
 o+='<rect x="195" y="62" width="10" height="46" fill="#94a3b8" stroke="'+N+'" stroke-width="1.8"/>';
 o+='<rect x="184" y="56" width="32" height="8" rx="1.5" fill="#cbd5e1" stroke="'+N+'" stroke-width="1.8"/>';
 o+='<rect x="184" y="100" width="32" height="8" rx="1.5" fill="#e2e8f0" stroke="'+N+'" stroke-width="2"/>';
 o+='<rect x="176" y="76" width="48" height="14" rx="2" fill="#64748b" stroke="'+N+'" stroke-width="1.8"/><rect x="195" y="76" width="10" height="14" fill="#94a3b8" stroke="none"/><line x1="195" y1="76" x2="195" y2="90" stroke="'+N+'" stroke-width="1.2"/><line x1="205" y1="76" x2="205" y2="90" stroke="'+N+'" stroke-width="1.2"/>';
 o+='<path d="M247 129 A50 50 0 0 1 232 184" fill="none" stroke="'+C.green+'" stroke-width="2.4"/><polygon points="227,189 238,185 230,177" fill="'+C.green+'"/>';
 o+='<line x1="236" y1="76" x2="236" y2="62" stroke="'+C.red+'" stroke-width="2.4"/><polygon points="236,56 231,66 241,66" fill="'+C.red+'"/><line x1="236" y1="84" x2="236" y2="98" stroke="'+C.red+'" stroke-width="2.4"/><polygon points="236,104 231,94 241,94" fill="'+C.red+'"/>';
 o+='<line x1="140" y1="168" x2="192" y2="166" stroke="'+C.green+'" stroke-width="1.3"/><line x1="120" y1="80" x2="174" y2="83" stroke="'+C.slate+'" stroke-width="1.3"/>';
 return o+tx2(312,74,'follower',C.red,'middle',11)+tx2(312,88,'(moves up and down)',C.red,'middle',10)+tx2(100,84,'guide',C.slate,'middle',10)+tx2(92,176,'cam turns round',C.green,'middle',11)+tx2(92,189,'the pivot',C.green,'middle',10)+tx2(312,172,'off-centre circle',C.blue,'middle',11)+tx2(312,186,'(the cam)',C.blue,'middle',10);});

// ---- PPE (redrawn: goggles, apron, gloves, safety boot) ----
(function(){
var NV=C.navy;
function rr(x,y,w,h,r,f,sw){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+NV+'" stroke-width="'+(sw||2)+'" stroke-linejoin="round"/>';}
function gog(){var o='';
 o+=pth('M30 80 L14 84 Q8 86 8 94 L8 104',null,NV,5.2)+pth('M30 80 L14 84 Q8 86 8 94 L8 104',null,'#1e3a8a',3)+ci(8,106,3,'#1e3a8a',NV,1.4);
 o+=pth('M100 80 L116 84 Q122 86 122 94 L122 104',null,NV,5.2)+pth('M100 80 L116 84 Q122 86 122 94 L122 104',null,'#1e3a8a',3)+ci(122,106,3,'#1e3a8a',NV,1.4);
 o+=rr(28,70,36,34,13,'#38bdf8',2.4)+rr(66,70,36,34,13,'#38bdf8',2.4);
 o+=rr(33,75,26,24,9,'#e0f2fe',1.6)+rr(71,75,26,24,9,'#e0f2fe',1.6);
 o+=ln(60,86,68,86,NV,3)+ln(38,80,46,78,'#fff',2.4)+ln(76,80,84,78,'#fff',2.4);
 return o;}
function apr(){var o='';
 o+=pth('M138 62 Q155 36 172 62',null,'#475569',3.2);
 o+=ln(114,98,104,104,'#d6a86a',5)+ln(196,98,206,104,'#d6a86a',5);
 o+=pth('M138 60 L172 60 L174 84 Q186 94 198 94 L202 148 L108 148 L112 94 Q124 94 136 84 Z','#b9803a',NV,2.4);
 o+=ln(140,66,140,80,'#8a5a22',1.4)+ln(170,66,170,80,'#8a5a22',1.4);
 o+=rr(132,112,44,24,3,'#a06a2a',2)+pth('M138 118 H170',null,'#e8c88a',1.4,'3 2');
 o+=ln(124,104,186,104,'#8a5a22',1.4);
 return o;}
function glv(){var o='',Y='#fcd34d';
 o+=pth('M222 134 V74 Q222 66 226.5 66 Q231 66 231 74 V92 H233 V66 Q233 58 238 58 Q243 58 243 66 V92 H245 V68 Q245 60 249.5 60 Q254 60 254 68 V92 H256 V70 Q256 64 260.5 64 Q265 64 265 70 V102 L284 92 Q292 87 297 94 Q300 101 294 107 L270 134 Z',Y,NV,2.4);
 o+=pth('M266 106 Q272 112 274 120',null,'#d9a514',1.6);
 o+=rr(220,132,50,16,3,'#3b82f6',2.2);
 for(var i=0;i<5;i++)o+=ln(228+i*9,134,228+i*9,146,'#bfdbfe',1.6);
 return o;}
function boot(){var o='';
 o+=pth('M312 56 L346 56 Q350 56 350 62 L352 90 Q358 100 368 104 Q390 108 394 126 L394 136 L306 136 L306 112 Q304 84 312 56 Z','#475569',NV,2.4);
 o+=pth('M313 56 L346 56 Q349 56 349 62 L349 68 L311 68 Z','#64748b',NV,1.8);
 o+=pth('M332 62 L347 62 L366 104 L353 104 Z','#94a3b8',NV,1.8);
 o+=ln(336,72,346,69,'#f1f5f9',2.4)+ln(341,82,352,78,'#f1f5f9',2.4)+ln(346,92,358,88,'#f1f5f9',2.4)+ln(351,101,363,97,'#f1f5f9',2.4);
 o+=pth('M366 106 Q390 108 394 126 L394 136 L362 136 Q360 118 366 106 Z','#cbd5e1',NV,2);
 o+=pth('M312 116 Q330 124 358 120',null,'#94a3b8',1.4,'3 2');
 o+=rr(304,134,92,14,4,'#1e293b',2.4)+rr(304,134,28,18,4,'#0f172a',2.2);
 for(var k=0;k<5;k++)o+=ln(342+k*10,141,346+k*10,141,'#64748b',1.8);
 return '<g transform="translate(-12,0)">'+o+'</g>';}
function ppe(){var o='<g transform="translate(0,10)"><g transform="translate(65 90) scale(.85) translate(-65 -90)">'+gog()+'</g>'+apr()+'<g transform="translate(-10,0)">'+glv()+'</g><g transform="translate(382 140) scale(.9) translate(-382 -140)">'+boot()+'</g></g>';
 o+=lab(65,174,'goggles',C.slate,'middle',12)+lab(155,174,'apron',C.slate,'middle',12)+lab(247,174,'gloves',C.slate,'middle',12)+lab(342,174,'safety boots',C.slate,'middle',12);
 return F('PPE',o,'Personal protective equipment (PPE) = clothing and gear that protects you, such as goggles, an apron, gloves and boots','Wear the right PPE for the job');}
['Practical Metalworking','Design & Manufacture','Practical Woodworking','Graphic Communication','Engineering Science'].forEach(function(sb){X.sdef(sb,['Personal protective equipment','PPE'],ppe);});
})();
window.V3H={iso:iso,box:box,prism:prism,cyl:cyl,P:P,rectPts:rectPts,circPts:circPts,shade:shade,WL:WL,WD:WD,ST:ST,SD:SD};
// Compound gear train: A(10) meshes B(20); C(10) on B's shaft meshes D(20)
redo(ESs,['Compound gear train'],function(){var p=iso(236,168,1.0),zc=40,o='';
 o+=gear(p,8,zc,28,20,{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'},-24,-16);
 o+=gear(p,-34,zc,14,10,{top:'#fecaca',lo:'#f87171',hi:'#dc2626'},-24,-16);
 o+=discV(p,-34,zc,circR(3),-24,10,ALU,{face:'#94a3b8'});
 o+=gear(p,-34,zc,28,20,BMB,-2,10)+gear(p,-76,zc,14,10,{top:'#bbf7d0',lo:'#4ade80',hi:'#16a34a'},-2,10);
 return o+tx2(200,52,'overall 4 : 1  (2 × 2)',C.red,'middle',12)+tx2(200,170,'A (10 teeth) drives B (20 teeth)',C.green,'middle',11)+tx2(200,184,'C (10, same shaft as B) drives D (20, driven)',C.amber,'middle',11)});
// Levers: arms 4:1 so 10 N lifts 40 N and effort moves 4x as far
function leverFig(isMA){return function(){var p=iso(190,146,1.0),o=wedge(p,44,16,22,-16,16,0)+ub(p,-80,76,-12,12,22,8,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 o+=ub(p,58,76,-10,10,30,22,SD);
 var e0=at(p,-72,0,96),e1=at(p,-72,0,36);o+=ar(e0[0],e0[1],e1[0],e1[1],C.blue,3);
 var l0=at(p,67,0,96),l1=at(p,67,0,60);o+=ar(l0[0],l0[1],l1[0],l1[1],C.green,3);
 if(isMA)return o+tx2(70,64,'effort 10 N',C.blue,'middle',11)+tx2(330,64,'load 40 N',C.green,'middle',11)+tx2(290,166,'pivot',C.slate,'middle',11)+tx2(130,192,'MA = load ÷ effort = 40 ÷ 10 = 4',C.navy,'middle',11);
 return o+tx2(88,56,'effort moves 40 cm',C.blue,'middle',11)+tx2(330,64,'load moves 10 cm',C.green,'middle',11)+tx2(290,166,'pivot',C.slate,'middle',11)+tx2(110,192,'VR = 40 ÷ 10 = 4',C.navy,'middle',11);};}
redo(ESs,['Mechanical advantage'],leverFig(true));redo(ESs,['Velocity ratio'],leverFig(false));
// Double-acting cylinder: two ports
redo(ESs,['Double-acting cylinder'],function(){var p=iso(180,154,0.95),o=cylU(p,40,110,0,24,circR(5),ALU)+cylU(p,-64,44,0,24,circR(24),{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'});
 o+=ub(p,-60,-48,-6,6,46,14,SD)+ub(p,24,36,-6,6,46,14,SD);
 var a=at(p,-54,0,86),b=at(p,-54,0,66),c=at(p,30,0,86),d=at(p,30,0,66);o+=ar(a[0],a[1],b[0],b[1],C.blue,2.6)+ar(c[0],c[1],d[0],d[1],C.blue,2.6);
 return o+tx2(80,52,'port A: air in',C.blue,'middle',11)+tx2(80,66,'pushes rod out',C.blue,'middle',10)+tx2(320,52,'port B: air in',C.blue,'middle',11)+tx2(320,66,'pulls rod back',C.blue,'middle',10)+tx2(330,150,'piston rod',C.slate,'middle',11)+tx2(200,190,'powered out AND back',C.red,'middle',11);});
// Equilibrium: equal forces at equal distances from the pivot
redo(ESs,['Equilibrium'],function(){var p=iso(190,156,1.0),o=wedge(p,0,16,22,-16,16,0)+ub(p,-76,76,-12,12,22,8,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 [-52,52].forEach(function(u){o+=dn(p,u,30,46,C.red,3);var q=at(p,u,0,96);o+=tx2(q[0],q[1]-4,'10 N',C.red,'middle',11);});
 var a=at(p,-52,0,18),b=at(p,0,0,18),c=at(p,52,0,18);
 return o+tx2(200,190,'equal forces at equal distances: the beam balances',C.slate,'middle',11);});
// Gear ratio: driver 10 teeth, driven 20 teeth
redo(ESs,['Gear ratio'],function(){var p=iso(200,162,1.0),zc=44,o=gear(p,-38,zc,22,10,BMB,-6,6)+gear(p,22,zc,38,20,{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'},-6,6);
 return o+tx2(100,60,'driver: 10 teeth',C.blue,'middle',11)+tx2(310,60,'driven: 20 teeth',C.amber,'middle',11)+tx2(200,184,'20 ÷ 10 = 2 : 1 (driven turns half as fast)',C.red,'middle',11);});

// ===================== AUDIT FIXES: PMW =====================
var STL={top:'#e2e8f0',lo:'#cbd5e1',hi:'#64748b'};
function hammerFig(kind){return function(){var p=iso(180,150,1.3),zc=26,o=ub(p,-10,90,-5,5,zc-5,10,WD);
 o+=discV(p,-14,zc,circR(12),-18,16,STL,{face:'#e2e8f0'});
 if(kind==='ball'){o+=discV(p,-14,zc,circR(9),-30,-18,STL,{face:'#cbd5e1'})+discV(p,-14,zc,circR(5.5),-40,-30,STL,{face:'#cbd5e1'});}
 else{o+=ub(p,-26,-2,-40,-18,zc-8,16,STL);}
 var a=at(p,-14,14,zc);
 return o+tx2(90,60,kind==='ball'?'ball (round) end':'wedge-shaped pein',C.blue,'middle',11)+tx2(320,60,'flat striking face',C.red,'middle',11)+tx2(320,176,'wooden handle',C.amber,'middle',11);};}
redo(PMWs,['Ball-pein hammer'],hammerFig('ball'));redo(PMWs,['Cross-pein hammer'],hammerFig('cross'));
// Centre punch: tip sits in the marked dot; hammer hits the top
redo(PMWs,['Centre punch'],function(){var p=iso(195,150,1.0),o=ub(p,-70,70,-40,40,0,8,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 var tip=p(0,0,8);o+=pg(P([p(-5,0,26),p(5,0,26),p(0,0,8)]),'#475569',C.navy,1.8)+cyl(p,0,0,5,26,50,{top:'#94a3b8',lo:'#64748b',hi:'#334155'});
 o+=cyl(p,0,0,7,74,6,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 var a=p(0,0,130),b=p(0,0,92);o+=ar(a[0],a[1],b[0],b[1],C.red,3);
 o+=ci(tip[0],tip[1],2.6,C.red);
 return o+tx2(310,60,'hammer hits the top',C.red,'middle',11)+tx2(96,64,'tip sits in the marked dot',C.slate,'middle',11)+tx2(80,184,'metal plate',C.slate,'middle',11);});
// Die and die stock
function dieBody(p,withStock){var o='';
 if(withStock){o+=ub(p,-106,-34,-6,6,2,9,STL)+ub(p,34,106,-6,6,2,9,STL);o+=cyl(p,0,0,38,0,14,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});}
 else o+=cyl(p,0,0,30,0,12,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 return o;}
function threadRod(p,z0,z1){var o=cyl(p,0,0,9,z0,z1-z0,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'}),z;for(z=z0+6;z<z1;z+=6){var a=p(-9,0,z),b=p(9,0,z-3);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.navy+'" stroke-width="1.2"/>';}return o;}
function dieFig(stock){return function(){var p=iso(190,148,1.0),o=dieBody(p,stock),top=stock?14:12;
 o+=hole(p,0,0,12,top);o+=cyl(p,0,0,9,top,0.1,{top:'#e2e8f0',lo:'#e2e8f0',hi:'#e2e8f0'});
 o+=threadRod(p,top,top+46);
 var a=p(0,0,top+78),b=p(0,0,top+54);o+=ar(a[0],a[1],b[0],b[1],C.green,2.4);
 return o+tx2(90,62,stock?'die stock (handles)':'round die',C.blue,'middle',11)+tx2(320,62,'rod gets an',C.green,'middle',11)+tx2(320,76,'external thread',C.green,'middle',11)+tx2(200,188,stock?'the die sits in the stock; turn both handles':'the hole in the die is threaded',C.slate,'middle',11);};}
redo(PMWs,['Die'],dieFig(false));redo(PMWs,['Die stock'],dieFig(true));
// Drilling: bit above a plate clamped on scrap wood
redo(PMWs,['Drilling'],function(){var p=iso(190,150,1.0),o=ub(p,-72,72,-44,44,0,8,WL)+ub(p,-48,48,-30,30,8,8,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 o+=hole(p,0,0,5,16)+cyl(p,0,0,4,22,40,{top:'#94a3b8',lo:'#64748b',hi:'#334155'})+cyl(p,0,0,9,62,22,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 var a=p(18,0,100),b=p(18,0,70);o+=ar(a[0],a[1],b[0],b[1],C.red,2.6);
 return o+tx2(320,58,'drill bit turns',C.red,'middle',11)+tx2(320,72,'and moves down',C.red,'middle',11)+tx2(90,92,'metal workpiece',C.slate,'middle',11)+tx2(330,176,'scrap wood below',C.amber,'middle',11);});
// Lathe operations (with a cutting tool)
function lathe2(barfn,us,labels,tool){return function(){var p=iso(190,140,0.95),o='';
 o+=cylU(p,-110,-84,0,20,circR(28),LD);o+=cylU(p,-84,70,0,20,barfn,LB,{us:us});if(tool)o+=tool(p);return o+labels;};}
function toolAt(p,u,r,w){var s=UP(p,u,r,20);return ub(p,u-4,u+4,r,r+46,17,6,SD)+pg(P([UP(p,u-4,r,23),UP(p,u+4,r,23),UP(p,u,r-2,20)]),'#facc15',C.navy,1.4);}
redo(PMWs,['Parallel turning'],lathe2(function(){return 14;},[-84,70],tx2(70,172,'chuck',C.slate)+tx2(250,184,'same smaller diameter along the whole length',C.slate,'middle',11)+tx2(300,66,'tool feeds along the bar',C.red,'middle',11),function(p){var a=UP(p,50,36,34),b=UP(p,0,36,34);return toolAt(p,28,14)+ar(a[0],a[1],b[0],b[1]+4,C.red,2.2);}));
redo(PMWs,['Step turning'],lathe2(function(u){return u<10?20:11;},[-84,9.9,10.1,70],tx2(70,172,'chuck',C.slate)+tx2(120,66,'big diameter',C.navy,'middle',11)+tx2(300,66,'small diameter',C.navy,'middle',11)+rl(250,184,'sharp step (shoulder) where the tool stops'),function(p){return toolAt(p,24,11);}));
redo(PMWs,['Taper turning'],lathe2(function(u){return 20-12*(u+84)/154;},[-84,70],tx2(70,172,'chuck',C.slate)+rl(260,184,'diameter changes gradually: a cone')+tx2(300,66,'tool follows the slope',C.slate,'middle',11),function(p){return toolAt(p,24,13);}));
redo(PMWs,['Facing'],lathe2(function(){return 18;},[-84,70],tx2(70,172,'chuck',C.slate)+tx2(150,66,'bar spinning',C.slate,'middle',11)+rl(292,64,'tool moves across the end face'),function(p){var a=UP(p,76,10,52),b=UP(p,76,10,-6);return ub(p,70,88,12,60,16,7,SD)+ar(a[0],a[1],b[0],b[1],C.red,2.2);}));
redo(PMWs,['Parting off'],lathe2(function(u){return (u>22&&u<38)?5:16;},[-84,21.9,22.1,37.9,38.1,70],tx2(70,172,'chuck',C.slate)+tx2(190,64,'parting-off tool',C.slate,'middle',11)+rl(330,150,'piece')+rl(330,164,'parts off'),function(p){return ub(p,26,34,5,56,16,7,SD);}));
redo(PMWs,['Knurling'],lathe2(function(){return 16;},[-84,70],tx2(70,172,'chuck',C.slate)+rl(320,64,'diamond pattern')+tx2(130,172,'smooth',C.slate,'middle',11),function(p){var o='',i,j;
 for(j=-1;j<=1;j+=2)for(i=-4;i<=10;i++){var pts=[],z;for(z=8;z<=32;z+=2){var v=Math.sqrt(Math.max(0,256-(z-20)*(z-20))),uu=22+i*7+j*(z-20)*0.5;if(uu<14||uu>66)continue;pts.push(UP(p,uu,v,z));}
  if(pts.length>1)o+='<polyline points="'+P(pts)+'" fill="none" stroke="'+C.navy+'" stroke-width="1"/>';}
 return o+ub(p,34,48,16,52,14,10,SD)+tx2(110,64,'knurling wheels',C.slate,'middle',11);}));
// Hacksaw: frame, blade with teeth pointing away from the handle
function hacksaw(small){return function(){var p=iso(190,140,1.0),L=small?-70:-84,o='',i;
 o+=ub(p,L,96,-3,3,40,5,SD)+ub(p,L,L+6,-3,3,0,45,SD)+ub(p,90,96,-3,3,0,45,SD);
 o+=ub(p,L+6,90,-1.5,1.5,3,8,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 for(i=L+10;i<86;i+=5){var a=UP(p,i,-2,11),b=UP(p,i+4,-2,11),c=UP(p,i+4,-2,7);o+='<polygon points="'+P([a,b,c])+'" fill="#475569"/>';}
 o+=ub(p,96,128,-6,6,22,22,WD)+ub(p,96,100,-9,9,10,32,SD);
 var q=UP(p,0,30,10);
 return o+tx2(90,58,'frame',C.blue,'middle',11)+tx2(320,58,'handle',C.amber,'middle',11)+tx2(120,172,'blade',C.slate,'middle',11)+rl(240,190,'teeth point away from the handle',C.red);};}
redo(PMWs,['Hacksaw'],hacksaw(false));redo(PMWs,['Junior hacksaw'],hacksaw(true));

redo(PMWs,['Tap wrench'],function(){var p=iso(190,150,1.0),o=cyl(p,0,0,6,6,52,STL),z;
 for(z=12;z<44;z+=6){var a=p(-6,0,z),b=p(6,0,z-3);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.navy+'" stroke-width="1.2"/>';}
 o+=pg(P([p(-6,0,6),p(6,0,6),p(0,0,-6)]),'#94a3b8',C.navy,1.6);
 o+=ub(p,-84,84,-6,6,58,9,STL)+ub(p,-13,13,-11,11,58,18,SD)+ub(p,-4,4,-4,4,76,6,STL);
 var a=UP(p,-78,0,74),b=UP(p,-96,0,60);
 return o+tx2(90,62,'T-handle (tap wrench)',C.blue,'middle',11)+tx2(310,62,'turn both ends together',C.red,'middle',11)+tx2(300,166,'tap cuts an internal thread',C.slate,'middle',11)+tx2(110,166,'square end fits the wrench',C.slate,'middle',10);});

// ===== general extruded polygon (plane coords a,b + extrusion c) =====
function ext(F3,pts,c0,c1,col){var o='',n=pts.length,i;
 for(i=0;i<n;i++){var a=pts[i],b=pts[(i+1)%n],e=Math.atan2(b[1]-a[1],b[0]-a[0]),t=0.5+0.5*Math.cos(e-0.9),c=mix(col.lo,col.hi,t);
  o+=pg(P([F3(a[0],a[1],c0),F3(b[0],b[1],c0),F3(b[0],b[1],c1),F3(a[0],a[1],c1)]),c,C.navy,1.2);}
 return o+pg(P(pts.map(function(q){return F3(q[0],q[1],c1);})),col.top,C.navy,2);}
function chuckFig(n){return function(){var p=iso(180,150,0.95),zc=36,o=discV(p,0,zc,circR(42),-16,0,{top:'#94a3b8',lo:'#64748b',hi:'#475569'},{face:'#cbd5e1'}),i;
 var F3=function(a,b,c){return UP(p,a,c,zc+b);};
 for(i=0;i<n;i++){var th=Math.PI/2+i*2*Math.PI/n,ca=Math.cos(th),sa=Math.sin(th),pts=[[-6,12],[6,12],[6,38],[-6,38]].map(function(q){return [q[0]*sa+q[1]*ca,-q[0]*ca+q[1]*sa];});
  o+=ext(F3,pts,0,12,{top:'#64748b',lo:'#475569',hi:'#1e293b'});}
 var sq=n===4?[[-10,-10],[10,-10],[10,10],[-10,10]]:null;
 if(sq)o+=ext(F3,sq,12,60,{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'});else o+=ext(F3,circPts(0,0,11,24),12,60,{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'});
 return o+tx2(110,58,n+' jaws grip the bar',C.blue,'middle',11)+tx2(300,178,n===4?'each jaw moves on its own':'all 3 jaws move together',C.red,'middle',11)+tx2(330,70,n===4?'square bar':'round bar',C.amber,'middle',11);};}
redo(PMWs,['Four-jaw chuck'],chuckFig(4));redo(PMWs,['Three-jaw chuck'],chuckFig(3));
// Rivets: 2D sections
function secBase(){var o=pg('70,100 330,100 330,116 70,116','#cbd5e1',C.navy,2)+pg('70,116 330,116 330,132 70,132','#94a3b8',C.navy,2);return o;}
redo(PMWs,['Rivet','Rivets'],function(){var o=secBase();
 o+=pg('200,84 200,100 200,132 200,148 190,148','none','none',0);
 o+='<rect x="192" y="100" width="16" height="32" fill="#fb923c" stroke="'+C.navy+'" stroke-width="2"/><path d="M178,100 Q200,66 222,100 Z" fill="#fb923c" stroke="'+C.navy+'" stroke-width="2"/><path d="M180,132 Q200,152 220,132 Z" fill="#f97316" stroke="'+C.navy+'" stroke-width="2"/>';
 return o+tx2(110,76,'rivet head',C.red,'middle',11)+tx2(300,172,'second head, made by hammering',C.red,'middle',11)+tx2(95,152,'plate 1 (top)',C.slate,'middle',10)+tx2(95,166,'plate 2',C.slate,'middle',10)+tx2(110,88,'(solid rivet, cut section)',C.slate,'middle',10);});
redo(PMWs,['Blind rivet','Pop rivet'],function(){var o=secBase();
 o+='<rect x="200" y="46" width="4" height="56" fill="#64748b" stroke="'+C.navy+'" stroke-width="1.5"/><rect x="194" y="100" width="16" height="32" fill="#fdba74" stroke="'+C.navy+'" stroke-width="2"/><path d="M174,100 H230 V94 H174 Z" fill="#fb923c" stroke="'+C.navy+'" stroke-width="2"/><path d="M186,132 L186,136 Q202,152 218,136 L218,132 Z" fill="#f97316" stroke="'+C.navy+'" stroke-width="2"/><rect x="198" y="100" width="8" height="46" fill="#64748b" stroke="'+C.navy+'" stroke-width="1.5"/>';
 return o+tx2(310,58,'mandrel pulled out',C.red,'middle',11)+tx2(310,72,'(snaps off)',C.red,'middle',10)+tx2(110,84,'flange head',C.red,'middle',11)+tx2(300,172,'blind side bulges and grips',C.red,'middle',11)+tx2(95,166,'one-side fitting',C.slate,'middle',10);});
redo(PMWs,['Pop-rivet gun'],function(){var o='';
 o+=pg('250,92 306,98 306,116 250,122','#94a3b8',C.navy,2)+'<rect x="306" y="102" width="20" height="10" fill="#475569" stroke="'+C.navy+'" stroke-width="1.8"/><rect x="326" y="104" width="18" height="6" fill="#fb923c" stroke="'+C.navy+'" stroke-width="1.5"/>';
 o+=pg('110,84 250,88 250,124 110,128','#ef4444',C.navy,2)+pg('110,128 250,124 232,166 206,166 214,128','#334155',C.navy,2)+pg('150,128 186,128 168,176 142,176','#64748b',C.navy,2);
 o+='<circle cx="206" cy="108" r="5" fill="#e2e8f0" stroke="'+C.navy+'" stroke-width="1.6"/>';
 return o+tx2(110,70,'body',C.red,'middle',11)+tx2(318,86,'nose + rivet',C.amber,'middle',11)+tx2(240,52,'squeeze the handles together',C.slate,'middle',11)+tx2(88,160,'fixed handle',C.slate,'middle',10)+tx2(300,150,'moving handle',C.slate,'middle',10);});
// Reaming: the reamer enters the drilled hole
redo(PMWs,['Reaming','Reamer'],function(){var p=iso(190,146,1.05),o=ub(p,-56,56,-40,40,0,24,ST),z;
 o+=hole(p,0,0,10,24)+cyl(p,0,0,7.5,14,62,STL);
 for(z=26;z<70;z+=7){var a=p(-7.5,0,z),b=p(7.5,0,z+4);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.navy+'" stroke-width="1.2"/>';}
 o+=ub(p,-4,4,-4,4,76,10,STL);
 var a=p(18,0,96),b=p(-18,0,96);
 return o+tx2(90,60,'reamer (many flutes)',C.blue,'middle',11)+tx2(330,60,'turn slowly, push in',C.red,'middle',11)+tx2(200,196,'exact size, smooth hole',C.slate,'middle',11);});
// Odd-leg calipers: hooked leg rides the edge, point scribes parallel line
redo(PMWs,['Odd-leg calipers','Odd-leg calipers (jenny)'],function(){var p=iso(190,136,1.05),o=ub(p,-34,70,-40,40,0,8,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 o+=L2(p,[26,-36,8],[26,12,8],C.red,2);
 o+=L2(p,[0,0,78],[26,0,9],'#475569',5);
 o+=L2(p,[0,0,78],[-44,0,24],'#475569',5)+L2(p,[-44,0,24],[-44,0,7],'#475569',5)+L2(p,[-44,0,7],[-34,0,7],'#475569',5);
 var h=UP(p,0,0,78);o+=ci(h[0],h[1],6,'#94a3b8',C.navy,2);
 return o+tx2(90,56,'bent leg:',C.blue,'middle',11)+tx2(90,70,'hook rides the edge',C.blue,'middle',10)+tx2(320,56,'straight leg scribes',C.red,'middle',11)+tx2(66,160,'scribed line is',C.slate,'middle',10.5)+tx2(66,173,'parallel to the edge',C.slate,'middle',10.5);});
// Welding processes
function weldBase(p){return ub(p,-64,64,-30,30,0,8,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+ub(p,-56,0,-4,4,8,3,{top:'#fb923c',lo:'#f97316',hi:'#c2410c'});}
function weld3(kind){return function(){var p=iso(195,146,1.0),o=weldBase(p),t=UP(p,0,0,10);
 if(kind==='MIG'){o+=L2(p,[70,0,110],[24,0,62],'#475569',13)+L2(p,[24,0,62],[7,0,26],'#1e293b',10)+L2(p,[7,0,26],[1,0,11],'#e2e8f0',2.6);
  o+='<circle cx="'+t[0]+'" cy="'+(t[1]-8)+'" r="15" fill="#bae6fd" opacity="0.55"/>';
  return o+ci(t[0],t[1]-2,4,'#fde047',C.amber,1.5)+tx2(90,56,'MIG gun: wire fed',C.blue,'middle',11)+tx2(90,70,'through the nozzle',C.blue,'middle',11)+tx2(110,178,'blue = shielding gas',C.slate,'middle',11)+rl(320,178,'weld pool');}
 if(kind==='TIG'){o+=L2(p,[70,0,110],[26,0,66],'#1e293b',13)+L2(p,[26,0,66],[10,0,34],'#f1f5f9',12)+L2(p,[10,0,34],[2,0,14],'#475569',2.4);
  o+=L2(p,[-58,0,52],[-4,0,13],'#fbbf24',2.8);
  return o+ci(t[0],t[1]-2,4,'#fde047',C.amber,1.5)+tx2(340,150,'tungsten electrode',C.blue,'middle',11)+tx2(340,164,'(does not melt)',C.blue,'middle',10)+tx2(70,56,'filler rod',C.amber,'middle',11)+tx2(70,70,'added by hand',C.amber,'middle',10)+rl(120,178,'neat, precise welds');}
 o+=L2(p,[74,0,116],[36,0,70],'#dc2626',12)+L2(p,[36,0,70],[2,0,12],'#92400e',6)+L2(p,[34,0,68],[2,0,12],'#94a3b8',1.6);
 return o+ci(t[0],t[1]-2,5,'#fde047',C.amber,1.5)+tx2(350,56,'electrode holder',C.red,'middle',11)+tx2(90,56,'flux-coated stick',C.amber,'middle',11)+tx2(90,70,'(core + coating)',C.amber,'middle',10)+tx2(318,190,'flux makes gas + slag',C.slate,'middle',11);};}
redo(PMWs,['MIG welding'],weld3('MIG'));redo(PMWs,['TIG welding'],weld3('TIG'));redo(PMWs,['MMA welding'],weld3('MMA'));

// ===================== AUDIT FIXES: PWW =====================
var CI={top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'},BLD={top:'#f1f5f9',lo:'#cbd5e1',hi:'#94a3b8'};
function planeNew(type,hl){return function(){
 var cfg={jack:[100,15],smooth:[78,14],block:[58,12],bull:[48,11],plough:[88,11],rebate:[88,17],comb:[92,12]}[type],L=cfg[0],w=cfg[1],k=Math.min(1.45,115/L),p=iso(200,158,k),o='',h=L/2,tote=(type!=='block'&&type!=='bull');
 var F3=function(a,b,c){return UP(p,a,c,b);};
 var ang=type==='block'?0.4:0.9,bx=type==='bull'?h-12:0,low=type==='block';
 // body in two halves leaving the mouth
 var gap=4;
 o+=ub(p,-h,bx-gap,-w,w,0,12,CI)+ub(p,bx+gap+2,h,-w,w,0,12,CI);
 o+=ub(p,bx-gap,bx+gap+2,-w,w,0,3,{top:'#334155',lo:'#1e293b',hi:'#0f172a'});
 if(type==='plough'||type==='comb'){o+=ub(p,-h+10,h-10,w,w+5,2,26,WD)+ub(p,-h+24,-h+30,w+5,w+34,14,3,SD)+ub(p,h-30,h-24,w+5,w+34,14,3,SD);}
 if(type==='rebate'){o+=ub(p,bx-gap,bx+gap+2,w-1,w+1,0,12,BLD);}
 // blade (cutting iron) leaning back from the mouth
 var bl=low?[[bx+1,0],[bx+5,0],[bx-34,13],[bx-38,13]]:[[bx+1,0],[bx+5,0],[bx-26,30],[bx-30,30]];
 var bw=(type==='plough')?3:(w-4);
 o+=ext(F3,bl,-bw,bw,hl==='blade'?{top:'#bbf7d0',lo:'#4ade80',hi:'#16a34a'}:BLD);
 // cap iron (on top of the blade)
 if(!low){var ci2=[[bx-8,15],[bx-3,15],[bx-14,28],[bx-19,28]];o+=ext(F3,ci2,-bw+1,bw-1,hl==='cap'?{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'}:{top:'#94a3b8',lo:'#64748b',hi:'#475569'});}
 // lever cap + knob + tote
 o+=ub(p,bx-34,bx-22,-6,6,low?12:30,6,{top:'#ef4444',lo:'#dc2626',hi:'#b91c1c'});
 if(tote){o+=ext(F3,[[-h,12],[-h+18,12],[-h+16,50],[-h+8,58],[-h-2,52],[-h-1,30]],-5,5,WD)+cyl(pr(p),h-20,0,7,12,16,WD);}
 else if(type==='bull'){o+=cyl(pr(p),h-6,0,5,12,6,WD);}
 else{o+=ub(p,-h+4,-h+14,-6,6,12,4,SD);}
 var mp=UP(p,bx,0,3),sl=UP(p,-h+10,w,0),kb=UP(p,h-20,0,34),to=UP(p,-h+8,0,60),bd=UP(p,bx-20,0,34),cp=UP(p,bx-14,0,30);
 function tag(q,dx,dy,t,c){return ar(q[0]+dx*0.82,q[1]+dy*0.82-(dy<0?-4:4),q[0],q[1],c,1.6)+tx2(q[0]+dx,q[1]+dy,t,c,'middle',11);}
 if(hl==='cap')o+=tag(cp,-80,-34,'cap iron',C.amber)+tag(bd,80,-34,'cutting iron',C.green);
 else if(hl==='blade')o+=tag(bd,80,-34,'cutting iron (blade)',C.green)+tag(cp,-80,-34,'cap iron',C.amber);
 else if(hl==='sole')o+=tag(sl,-60,36,'sole = flat bottom',C.red)+tag(mp,70,34,'mouth',C.blue);
 else if(hl==='mouth')o+=tag(mp,70,34,'mouth = slot the shaving',C.blue)+tag(sl,-70,36,'sole',C.red);
 else{if(tote)o+=tag(to,-72,-4,'tote (handle)',C.blue);o+=tag(kb,70,-34,tote?'knob':'grip',C.blue)+tag(bd,60,-52,'blade',C.red)+tag(sl,-50,22,'sole (flat base)',C.slate);}
 return o;};}
redo(PWWs,['Jack plane'],planeNew('jack'));redo(PWWs,['Smoothing plane'],planeNew('smooth'));redo(PWWs,['Block plane'],planeNew('block'));redo(PWWs,['Bull-nose plane'],planeNew('bull'));
redo(PWWs,['Plough plane'],planeNew('plough'));redo(PWWs,['Rebate plane'],planeNew('rebate'));redo(PWWs,['Combination plane'],planeNew('comb'));
redo(PWWs,['Cap iron'],planeNew('jack','cap'));redo(PWWs,['Cutting iron'],planeNew('jack','blade'));redo(PWWs,['Sole (plane sole)','Sole'],planeNew('jack','sole'));redo(PWWs,['Mouth (plane mouth)','Mouth'],planeNew('jack','mouth'));
// Dovetail corner: tails (light) and pins (dark) alternate down the corner
function dovetailFig(){return function(){var p=iso(210,150,1.0),T=22,H=72,o=box(p,0,T,-64,0,0,H,WD)+box(p,-64,0,0,T,0,H,WL),F3=function(a,b,c){return p(a,c,b);};
 var tails=[24,48],Z=[];
 var pinCol={top:'#e8c387',lo:'#d9a864',hi:'#b9823a'},tailCol={top:'#fff7e3',lo:'#fbeed0',hi:'#e8c98f'};
 var polys=[[[0,0],[T,0],[T,14],[0,19]],[[0,29],[T,34],[T,38],[0,43]],[[0,53],[T,58],[T,H],[0,H]]];
 polys.forEach(function(q){o+=ext(F3,q,0,T,pinCol);});
 tails.forEach(function(zc){o+=ext(F3,[[0,zc-5],[T,zc-10],[T,zc+10],[0,zc+5]],0,T,tailCol);});
 var a=p(T,T,50),b=p(T,T,30);
 return o+tx2(80,62,'tail board (light)',C.slate,'middle',11)+tx2(348,60,'pin board (dark)',C.amber,'middle',11)+tx2(200,184,'wedge-shaped tails lock the corner',C.red,'middle',11);};}
redo(PWWs,['Dovetail joint','Pin and tail','Lapped dovetail'],dovetailFig());
// Sliding bevel
redo(PWWs,['Sliding bevel'],function(){var p=iso(180,140,1.15),o=ub(p,-76,6,-9,9,0,14,WD),F3=function(a,b,c){return UP(p,a,b,c);};
 var ang=40*Math.PI/180,len=84,pts=rotPts([[0,-2.5],[len,-2.5],[len,2.5],[0,2.5]],0,0,-40);
 o+=ext(function(a,b,c){return UP(p,a,b,c);},pts,14,17,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 o+=cyl(pr(p),0,0,5,14,9,SD);
 var arc=[],i;for(i=0;i<=8;i++){var t=-40*i/8*Math.PI/180;arc.push(UP(p,34*Math.cos(t),34*Math.sin(t),18));}
 o+='<polyline points="'+P(arc)+'" fill="none" stroke="'+C.red+'" stroke-width="2.4"/>';
 return o+tx2(90,70,'stock (wooden handle)',C.amber,'middle',11)+tx2(320,70,'blade swings to any angle',C.blue,'middle',11)+rl(260,178,'locks to copy the angle');});
// Marking gauge and mortise gauge
function gaugeFig(two){return function(){var p=iso(190,130,0.9),o=ub(p,-64,64,-36,36,0,10,WL),stock=ub(p,-14,14,-48,-36,0,30,WD);
 o+=L2(p,[-50,12,10],[14,12,10],C.red,2.2);if(two)o+=L2(p,[-50,22,10],[14,22,10],C.red,2.2);
 o+=ub(p,-3,3,-40,24,24,7,STL)+stock;
 o+=cyl(pr(p),0,12,1.8,10,22,{top:'#475569',lo:'#334155',hi:'#1e293b'});if(two)o+=cyl(pr(p),0,22,1.8,10,22,{top:'#475569',lo:'#334155',hi:'#1e293b'});
 return o+tx2(90,60,'stock presses on the edge',C.amber,'middle',11)+tx2(320,60,two?'2 pins':'1 pin',C.blue,'middle',11)+rl(250,184,two?'marks both lines of a mortise':'line parallel to the edge');};}
redo(PWWs,['Marking gauge'],gaugeFig(false));redo(PWWs,['Mortise gauge'],gaugeFig(true));
// Nail punch: sets the nail head below the surface
redo(PWWs,['Nail punch'],function(){var p=iso(190,150,1.0),o=ub(p,-60,60,-36,36,0,16,WL),c=p(0,0,16);
 o+=ci(c[0],c[1],4,'#475569',C.navy,1.5);
 o+=pg(P([p(-3,0,36),p(3,0,36),p(0,0,17)]),'#64748b',C.navy,1.6)+cyl(p,0,0,5,36,44,{top:'#94a3b8',lo:'#64748b',hi:'#334155'})+cyl(p,0,0,7,80,5,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 var a=p(0,0,128),b=p(0,0,94);o+=ar(a[0],a[1],b[0],b[1],C.red,3);
 return o+tx2(320,58,'hammer taps the top',C.red,'middle',11)+tx2(90,62,'tip sits on nail head',C.slate,'middle',11)+tx2(96,82,'nail ends below the surface',C.slate,'middle',10);});
redo(PWWs,['Bench vice'],function(){var p=iso(180,150,1.0),o=ub(p,-84,60,-40,40,0,10,WL)+ub(p,-40,-26,-26,26,10,46,SD)+ub(p,-26,-6,-12,12,10,56,WL)+ub(p,-6,6,-26,26,10,46,SD);
 o+=cylU(p,6,66,0,34,circR(4),{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'})+ub(p,66,70,-24,24,32,4,STL);
 var h=UP(p,68,0,34),a=UP(p,40,0,70),b=UP(p,-14,0,70),c=UP(p,-33,0,60);
 return o+tx2(70,62,'fixed jaw',C.blue,'middle',11)+tx2(200,56,'moving jaw',C.blue,'middle',11)+tx2(332,92,'handle turns',C.red,'middle',11)+tx2(332,106,'the screw',C.red,'middle',11)+tx2(335,150,'wood held',C.amber,'middle',11)+tx2(335,164,'between the jaws',C.amber,'middle',10);});
redo(PWWs,['Stile and rail'],function(){var p=iso(190,150,1.0),o='',st={top:'#fbeed0',lo:'#f0d9a8',hi:'#d9b06a'};
 o+=ub(p,-48,-34,-5,5,0,88,WL)+ub(p,34,48,-5,5,0,88,WL)+ub(p,-34,34,-5,5,0,14,WD)+ub(p,-34,34,-5,5,74,14,WD)+ub(p,-34,34,-2,2,14,60,{top:'#e8c387',lo:'#d9a864',hi:'#b9823a'});
 var s=UP(p,-41,0,60),r=UP(p,0,0,82),pn=UP(p,0,0,40);
 return o+tx2(70,70,'stile',C.red,'middle',12)+tx2(70,84,'(upright side piece)',C.red,'middle',10)+tx2(330,62,'rail (cross piece)',C.blue,'middle',12)+tx2(330,176,'panel',C.amber,'middle',11)+tx2(110,176,'stiles and rails make the frame',C.slate,'middle',10);});

redo(PWWs,['Dovetail template'],function(){var p=iso(190,150,1.0),F3=function(a,b,c){return UP(p,a,b,c);},o=ub(p,-64,64,-36,36,0,12,WL);
 o+=L2(p,[2,-34,12],[22,34,12],C.red,2.4)+L2(p,[-40,-34,12],[-40,34,12],'#cbd5e1',0.1);
 o+=ext(F3,[[-52,-36],[2,-36],[10,36],[-52,36]],12,17,{top:'#94a3b8',lo:'#64748b',hi:'#334155'});
 return o+tx2(90,60,'metal template',C.slate,'middle',11)+rl(310,60,'slope edge guides the saw line')+tx2(110,178,'1:8 hardwood',C.blue,'middle',11)+tx2(290,178,'1:6 softwood',C.blue,'middle',11);});
redo(PWWs,['Dovetail halving'],function(){var p=iso(200,140,1.0),F3=function(a,b,c){return UP(p,a,b,c);},o='';
 var B=[[28,-30],[104,-30],[104,30],[28,30],[28,14],[48,9],[48,-9],[28,-14]],A=[[-74,-30],[-10,-30],[-10,-9],[10,-14],[10,14],[-10,9],[-10,30],[-74,30]];
 o+=ext(F3,B,0,9,{top:'#d9a864',lo:'#c68e44',hi:'#9a6a30'})+ext(F3,A,0,9,{top:'#fbeed0',lo:'#f0d9a8',hi:'#d9b06a'});
 var a=UP(p,16,0,24),b=UP(p,36,0,24);o+=ar(a[0],a[1],b[0],b[1],C.red,2.6);
 return o+tx2(90,62,'tail (wider at the end)',C.slate,'middle',11)+tx2(320,62,'socket cut to match',C.amber,'middle',11)+tx2(200,178,'tail slides in and locks',C.red,'middle',11);});
function hammerDown(p,x,y,z0){var St={top:'#e2e8f0',lo:'#94a3b8',hi:'#64748b'},zh=z0+36,a=p(x,y-8,zh),b=p(x,y-100,zh+22),o='';
 o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#1e293b" stroke-width="11" stroke-linecap="round"/><line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#b9823a" stroke-width="7" stroke-linecap="round"/>';
 o+=cyl(p,x,y,8,z0,14,St)+cyl(p,x,y,14,z0+14,44,St);
 return o;}
redo(DMs,['Malleability'],function(){var p=iso(190,140,0.95),o=ub(p,-70,70,-44,44,0,6,{top:'#fde047',lo:'#facc15',hi:'#ca8a04'});o+=hammerDown(p,0,0,6);var a=p(0,0,100),b=p(0,0,70);
 return o+ar(a[0]-24,a[1],b[0]-24,b[1],C.red,2.6)+tx2(88,60,'hammered or rolled flat',C.blue,'middle',11)+tx2(330,60,'(gold sheet)',C.amber,'middle',11)+rl(200,190,'malleable = shapes without cracking');});
redo(DMs,['Toughness'],function(){var p=iso(190,140,0.95),o=ub(p,-70,70,-44,44,0,10,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});o+=hammerDown(p,0,0,10);var a=p(0,0,104),b=p(0,0,74);
 return o+ar(a[0]-24,a[1],b[0]-24,b[1],C.red,2.6)+tx2(110,60,'hard sudden blow',C.blue,'middle',11)+tx2(320,60,'steel: no crack',C.green,'middle',11)+rl(200,190,'tough = absorbs impact without breaking');});
redo(DMs,['Ductility'],function(){var p=iso(180,150,1.0),o=cylU(p,-84,-52,0,24,circR(15),{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'})+cylU(p,-52,-34,0,24,function(u){return 15-11*(u+52)/18;},{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'});
 o+=ub(p,-34,-26,-28,28,-4,56,SD)+cylU(p,-26,84,0,24,circR(4),{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'});
 var a=UP(p,50,0,38),b=UP(p,84,0,38);o+=ar(a[0],a[1]-4,b[0],b[1]-4,C.red,2.6);
 return o+tx2(80,60,'billet',C.amber,'middle',11)+tx2(200,52,'die plate',C.slate,'middle',11)+tx2(320,60,'thin wire',C.blue,'middle',11)+tx2(320,74,'(same thickness all along)',C.blue,'middle',10)+rl(200,184,'ductile = can be drawn into wire');});

// ===================== AUDIT FIXES: GC assembly family =====================
function bolt(p,x,y){return cyl(p,x,y,4,0,34,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+prism(p,circPts(x,y,10,6).map(function(q){return q;}),34,8,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});}
function nutP(p,x,y){return prism(p,circPts(x,y,11,6),0,12,{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'})+hole(p,x,y,5,12);}
function washP(p,x,y){return cyl(p,x,y,13,0,3,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'})+hole(p,x,y,5.5,3);}
function regGC(name,title,fn,cap,note){X.map[GCs.toLowerCase()+'|'+name.toLowerCase()]=function(){return F(title,fn(),cap,note);};}
regGC('Component','COMPONENT',function(){var o='';
 o+=bolt(iso(80,134,1.0),0,0)+tx2(80,176,'bolt',C.slate,'middle',12)+nutP(iso(200,150,1.0),0,0)+tx2(200,176,'nut',C.slate,'middle',12)+washP(iso(320,152,1.0),0,0)+tx2(320,176,'washer',C.slate,'middle',12);
 return o+tx2(200,56,'each one is a single component',C.blue,'middle',12);},'Component = one single part of a product, such as a bolt, a nut or a washer','Several components make an assembly');
regGC('Library component','LIBRARY COMPONENT',function(){var p=iso(200,150,1.0),o='';
 o+=bolt(iso(200-50,128,0.9),-0,0).replace(/$/,'');o='';
 o+=ub(p,-100,100,-32,32,0,8,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 var q=iso(200,136,0.9);o+=bolt(function(x,y,z){return q(x-70,y,z);},0,0)+nutP(function(x,y,z){return q(x,y,z);},0,0)+washP(function(x,y,z){return q(x+70,y,z);},0,0);
 return o+tx2(200,52,'ready-made parts stored in a library',C.blue,'middle',12)+tx2(120,184,'drag a part into your model',C.slate,'middle',11);},'Library component = a ready-made standard part (such as a bolt) saved in a library so you can add it to your model','No need to draw it again');
if(window.CAPS)window.CAPS['SUB-ASSEMBLY']=['Sub-assembly = a smaller group of parts joined together first, which then goes into the main assembly','Example: a wheel (tyre + rim) fitted to a bike'];
regGC('Sub-assembly','SUB-ASSEMBLY',function(){var pa=iso(110,150,0.9),pc=iso(320,150,0.9),pd=iso(200,150,0.9),o='';
 o+=box(pa,-26,26,-26,26,0,26,BLUE)+box(pa,-26,26,-26,26,26,26,GRN)+'<rect x="68" y="66" width="84" height="88" rx="10" fill="none" stroke="'+C.red+'" stroke-width="2" stroke-dasharray="6 4"/>';
 o+=tx2(110,52,'sub-assembly (A + B)',C.red,'middle',11);
 o+=box(pc,-26,26,-26,26,0,26,YEL)+tx2(340,180,'part C',C.slate,'middle',12);
 return o+ar(158,110,200,110,C.red,2.2)+tx2(200,100,'+',C.navy,'middle',18)+ar(262,110,300,110,C.red,0.1).replace(/.*/,'');},'Sub-assembly = a smaller group of parts joined together first, which then goes into the main assembly','Example: a wheel (tyre + rim) fitted to a bike');
regGC('Bill of Materials (BOM)','BILL OF MATERIALS (BOM)',function(){var o='',rows=[['1','Plate','1'],['2','Bolt M6','4'],['3','Nut M6','4'],['4','Washer M6','4']],i;
 o+='<rect x="70" y="46" width="260" height="24" fill="#bfdbfe" stroke="'+C.navy+'" stroke-width="2"/>'+tx2(95,63,'ITEM',C.navy,'middle',12)+tx2(200,63,'PART',C.navy,'middle',12)+tx2(300,63,'QTY',C.navy,'middle',12);
 rows.forEach(function(r,i){var y=70+i*24;o+='<rect x="70" y="'+y+'" width="260" height="24" fill="'+(i%2?'#f8fafc':'#fff')+'" stroke="'+C.navy+'" stroke-width="1.6"/>'+tx2(95,y+17,r[0],C.slate,'middle',12)+tx2(200,y+17,r[1],C.slate,'middle',12)+tx2(300,y+17,r[2],C.red,'middle',12);});
 return o+'<line x1="140" y1="46" x2="140" y2="166" stroke="'+C.navy+'" stroke-width="1.6"/><line x1="255" y1="46" x2="255" y2="166" stroke="'+C.navy+'" stroke-width="1.6"/>';},'Bill of materials (BOM) = a list of every part in an assembly, with its name and how many are needed','Used to order and buy the parts');

// ===================== AUDIT FIXES: GC batch 2 =====================
function arrayFig(){var p=iso(70,108,0.85),o='',i,cols=[BLUE];
 for(i=0;i<5;i++)o+=box(p,i*46,i*46+26,0,26,0,26,i===0?{top:'#93c5fd',lo:'#2563eb',hi:'#1e40af'}:BLUE);
 var a=p(13,-20,0),b=p(59,-20,0);
 return o+ar(a[0],a[1],b[0],b[1],C.red,2.4)+ar(b[0],b[1],a[0],a[1],C.red,2.4)+tx2((a[0]+b[0])/2-2,(a[1]+b[1])/2-20,'spacing',C.red,'middle',11)+tx2(60,66,'original',C.navy,'middle',11)+tx2(300,60,'5 copies, equal spacing',C.slate,'middle',11);}
redo(GCs,['Array','Linear array'],arrayFig);
redo(GCs,['Linear constraint'],function(){var p=iso(100,128,0.9),q=iso(290,128,0.9),o='';
 o+=box(p,-60,-34,-20,6,0,26,BLUE)+box(p,0,26,10,36,0,26,YEL)+ar(172,120,226,120,C.red,2.4);
 o+=box(q,-60,-34,-20,6,0,26,BLUE)+box(q,-20,6,10,36,0,26,YEL);
 var a=q(-34,-7,26),b=q(-20,23,26);o+=ar(a[0],a[1]-14,b[0],b[1]-14,C.red,1.6)+tx2((a[0]+b[0])/2+50,(a[1]+b[1])/2-4,'60 mm',C.red,'middle',12);
 return o+tx2(100,56,'BEFORE',C.slate,'middle',11)+tx2(290,56,'AFTER',C.green,'middle',11)+tx2(200,184,'distance locked to 60 mm',C.blue,'middle',11);});
redo(GCs,['Blind hole'],function(){var p=iso(200,150,1.15),o=box(p,-34,34,-34,0,0,44,BLUE);
 o+=pg(P([p(-10,0,44),p(10,0,44),p(10,0,16),p(-10,0,16)]),'#1e3a8a',C.navy,1.8);
 var pts=[],i;for(i=0;i<=18;i++){var t=Math.PI+Math.PI*i/18;pts.push(p(10*Math.cos(t),10*Math.sin(t),44));}
 o+=pg(P(pts),'#1e293b',C.navy,1.6);
 o+=ar(310,84,238,108,C.red,1.8);
 var a=p(10,0,16);
 return o+rl(335,64,'hole stops here')+tx2(335,78,'(solid below)',C.red,'middle',10)+tx2(80,60,'half cut away',C.slate,'middle',11)+tx2(200,184,'blind hole = does not go all the way through',C.slate,'middle',11);});
redo(GCs,['Drawing board'],function(){var p=iso(200,128,0.92),o=ub(p,-60,60,-46,46,0,8,{top:'#fde68a',lo:'#fbbf24',hi:'#b45309'})+ub(p,-44,44,-32,32,8,1,{top:'#ffffff',lo:'#f1f5f9',hi:'#e2e8f0'});
 o+=ub(p,-68,-58,-52,52,5,10,{top:'#64748b',lo:'#475569',hi:'#334155'})+ub(p,-58,52,-4,4,9,3,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 o+=L2(p,[-44,-10,9.2],[44,-10,9.2],C.navy,1.8);
 return o+tx2(90,60,'flat, smooth board',C.amber,'middle',11)+tx2(320,60,'paper taped down',C.slate,'middle',11)+tx2(200,190,'T-square slides along the board edge',C.slate,'middle',11);});
redo(GCs,['Transition fit'],function(){var p=iso(200,146,0.95),o=ub(p,-48,48,-36,36,0,24,BLUE)+hole(p,0,0,14,24);
 o+=cyl(p,0,0,13.5,46,40,PK);var a=p(0,0,108),b=p(0,0,94);
 return o+ar(a[0],a[1],b[0],b[1],C.red,2.4)+tx2(90,56,'shaft ≈ hole size',C.blue,'middle',11)+tx2(320,56,'gap OR light squeeze',C.red,'middle',11)+tx2(200,190,'sometimes a gap, sometimes tight',C.slate,'middle',11);});
redo(GCs,['Surface development'],function(){var p=iso(80,128,0.95),q=iso(270,126,0.9),o=cyl(p,0,0,26,0,52,BLUE),F3=function(a,b,c){return q(a,b,c);};
 o+=ar(130,112,176,112,C.red,2.4)+ub(q,-50,50,-26,26,0,2,{top:'#bfdbfe',lo:'#93c5fd',hi:'#60a5fa'}).replace(/ub/,'ub');
 o='';o+=cyl(p,0,0,26,0,52,BLUE)+ar(130,112,176,112,C.red,2.4);
 var f=[q(-50,-26,2),q(50,-26,2),q(50,26,2),q(-50,26,2)];o+=pg(P(f),'#bfdbfe',C.navy,2);
 var a=q(-50,36,2),b=q(50,36,2);o+=ar(a[0],a[1],b[0],b[1],C.red,1.8)+ar(b[0],b[1],a[0],a[1],C.red,1.8);
 var c=q(60,-26,2),d=q(60,26,2);o+=ar(c[0],c[1],d[0],d[1],C.red,1.8)+ar(d[0],d[1],c[0],c[1],C.red,1.8);
 return o+tx2(80,176,'cylinder (height H)',C.slate,'middle',11)+tx2(270,190,'width = π × D',C.red,'middle',12)+tx2(356,128,'H',C.red,'middle',13);});
redo(GCs,['Sphere'],function(){var id='sph3',o='<defs><radialGradient id="'+id+'" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#dbeafe"/><stop offset="1" stop-color="#2563eb"/></radialGradient></defs>';
 o+='<circle cx="200" cy="112" r="56" fill="url(#'+id+')" stroke="'+C.navy+'" stroke-width="2.2"/><ellipse cx="200" cy="112" rx="56" ry="16" fill="none" stroke="'+C.navy+'" stroke-width="1.4" stroke-dasharray="5 4"/>';
 o+='<line x1="200" y1="112" x2="256" y2="112" stroke="'+C.red+'" stroke-width="2.6"/><circle cx="200" cy="112" r="4" fill="'+C.red+'"/>';
 return o+tx2(130,66,'centre',C.red,'middle',12)+'<line x1="146" y1="70" x2="196" y2="108" stroke="'+C.red+'" stroke-width="1.6"/>'+tx2(300,116,'radius r',C.red,'middle',12)+tx2(200,184,'all surface points are r from the centre',C.slate,'middle',10);});
redo(GCs,['Contour line'],function(){var o='',i,cx=[210,206,200,194,188],cy=[112,110,106,102,98],rx=[110,86,64,42,22],ry=[58,46,34,22,12],h=[0,20,40,60,80];
 for(i=0;i<5;i++){o+='<ellipse cx="'+cx[i]+'" cy="'+cy[i]+'" rx="'+rx[i]+'" ry="'+ry[i]+'" fill="'+['#dcfce7','#bbf7d0','#86efac','#4ade80','#22c55e'][i]+'" stroke="'+C.navy+'" stroke-width="1.8"/>';if(i>0)o+=tx2(cx[i],cy[i]+ry[i]-3,h[i]+' m',C.navy,'middle',9);}
 return o+tx2(52,100,'lines close',C.red,'middle',11)+tx2(52,114,'= steep',C.red,'middle',11)+tx2(300,186,'lines far apart = gentle',C.blue,'middle',11);});
redo(GCs,['Cavity wall'],function(){var p=iso(205,146,0.85),o='',BR={top:'#fca5a5',lo:'#ef4444',hi:'#b91c1c'},BL={top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'},DP={top:'#334155',lo:'#1e293b',hi:'#0f172a'};
 o+=ub(p,-50,50,-40,-26,0,24,BL)+ub(p,-50,50,22,36,0,24,BR);
 o+=ub(p,-50,50,-42,38,24,4,DP);
 o+=ub(p,-50,50,-40,-26,28,52,BL)+ub(p,-50,50,-26,-18,28,52,{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'})+ub(p,-50,50,22,36,28,52,BR);
 o+=ub(p,-8,-4,-26,22,56,3,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 return o+tx2(70,60,'outer leaf (brick)',C.red,'middle',11)+tx2(330,60,'inner leaf (block)',C.slate,'middle',11)+tx2(200,186,'air gap (cavity) + yellow insulation',C.slate,'middle',10)+tx2(330,122,'black DPC',C.navy,'middle',11)+tx2(100,112,'wall tie',C.slate,'middle',10);});
redo(GCs,['DPM (Damp Proof Membrane)'],function(){var p=iso(205,150,0.9),o=ub(p,-60,60,-40,40,0,22,{top:'#d6d3d1',lo:'#a8a29e',hi:'#78716c'})+ub(p,-60,60,-40,40,22,5,{top:'#1e293b',lo:'#0f172a',hi:'#020617'})+ub(p,-60,60,-40,40,27,30,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 return o+tx2(90,56,'concrete slab (above)',C.slate,'middle',11)+tx2(330,56,'black sheet (DPM)',C.navy,'middle',11)+tx2(70,170,'ground below',C.amber,'middle',11)+rl(340,150,'stops damp')+rl(340,164,'rising');});
redo(GCs,['Tongue and groove (T&G)'],function(){var p=iso(205,146,1.0),o=ub(p,-60,60,-44,-4,0,12,WL)+ub(p,-60,60,-4,0,3,6,WL);
 o+=ub(p,-60,60,0,2,0,12,{top:'#fbeed0',lo:'#f0d9a8',hi:'#d9b06a'});
 o+=ub(p,-60,60,4,44,0,12,WD)+ub(p,-60,60,0,4,0,3,WD)+ub(p,-60,60,0,4,9,3,WD);
 return o+tx2(90,60,'tongue (sticks out)',C.blue,'middle',11)+tx2(320,60,'groove (slot)',C.red,'middle',11)+tx2(200,184,'boards slot together: tongue fits in groove',C.slate,'middle',11);});
redo(GCs,['3D rendering'],function(){var p=iso(110,140,1.0),q=iso(290,140,1.0),o='',F=function(pp){return box(pp,-30,30,-30,30,0,60,BLUE);};
 var cube=[[-30,-30],[30,-30],[30,30],[-30,30]];
 o+=box(p,-30,30,-30,30,0,60,{top:'#ffffff',lo:'#ffffff',hi:'#ffffff'});
 o=o.replace(/stroke-width="[\d.]+"/g,'stroke-width="2"');
 o+=box(q,-30,30,-30,30,0,60,{top:'#fef3c7',lo:'#fbbf24',hi:'#b45309'});
 var hl=q(-12,-12,60);o+='<ellipse cx="'+hl[0]+'" cy="'+hl[1]+'" rx="14" ry="6" fill="#ffffff" opacity="0.7"/>';
 return o+ar(172,112,226,112,C.red,2.4)+tx2(100,50,'wireframe model',C.slate,'middle',11)+tx2(300,50,'rendered: colour, light, shadow',C.slate,'middle',10);});
redo(GCs,['Tongue and groove (T&G)'],function(){var p=iso(215,138,1.3),F3=function(a,b,c){return UP(p,c,a,b);},o='';
 var Z=function(q){return q.map(function(a){return [a[0],a[1]*2.4];});},B=Z([[12,0],[60,0],[60,12],[12,12],[12,8],[22,8],[22,4],[12,4]]),A=Z([[-48,0],[0,0],[0,4],[8,4],[8,8],[0,8],[0,12],[-48,12]]);
 o+=ext(F3,B,-16,16,{top:'#d9a864',lo:'#c68e44',hi:'#9a6a30'})+ext(F3,A,-16,16,{top:'#fbeed0',lo:'#f0d9a8',hi:'#d9b06a'});
 var a=UP(p,40,-4,20),b=UP(p,40,10,20);
 return o+tx2(80,60,'tongue (sticks out)',C.blue,'middle',11)+tx2(330,60,'groove (slot)',C.red,'middle',11)+tx2(200,184,'tongue slides into the groove',C.slate,'middle',11);});
redo(GCs,['Drawing instrument'],function(){var p1=iso(90,140,0.9),p2=iso(210,150,0.9),p3=iso(320,150,0.9),o='';
 o+=ext(function(a,b,c){return UP(p1,a,b,c);},[[-34,-26],[36,-26],[-34,34]],0,4,{top:'#bfdbfe',lo:'#93c5fd',hi:'#60a5fa'});
 o+=ub(p2,-60,60,-8,8,0,3,{top:'#fde68a',lo:'#fbbf24',hi:'#b45309'});for(var i=-50;i<=50;i+=10)o+=L2(p2,[i,-8,3],[i,-2,3],C.navy,1);
 o+=L2(p3,[0,0,70],[-18,0,2],'#475569',5)+L2(p3,[0,0,70],[18,0,2],'#fbbf24',5);var h=UP(p3,0,0,70);o+=ci(h[0],h[1],6,'#94a3b8',C.navy,2);
 return o+tx2(90,60,'set square',C.blue,'middle',11)+tx2(210,60,'ruler',C.blue,'middle',11)+tx2(320,60,'compass',C.blue,'middle',11);});
redo(GCs,['Tongue and groove (T&G)'],function(){var o='';
 o+=pg('40,80 190,80 190,100 218,100 218,116 190,116 190,136 40,136','#fbeed0',C.navy,2.2)+pg('232,80 362,80 362,136 232,136 232,116 260,116 260,100 232,100','#d9a864',C.navy,2.2);
 o+=ar(190,160,224,160,C.red,2.4).replace(/$/,'');
 return o+tx2(110,70,'board 1',C.slate,'middle',11)+tx2(300,70,'board 2',C.slate,'middle',11)+tx2(205,70,'tongue',C.blue,'middle',11)+tx2(300,158,'groove',C.red,'middle',11)+tx2(110,158,'end view of two boards',C.slate,'middle',10)+tx2(200,180,'the tongue slides into the groove',C.slate,'middle',11);});
// ===================== AUDIT FIXES: ES batch 3 =====================
redo(ESs,['Torque'],function(){var p=iso(165,150,1.15),o=cyl(p,0,0,5,-14,16,STL)+prism(p,circPts(0,0,11,6),2,12,{top:'#94a3b8',lo:'#64748b',hi:'#475569'});
 o+=ub(p,-10,86,-6,6,6,6,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'})+prism(p,circPts(0,0,15,18),6,6,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 o+=dn(p,80,16,40,C.red,3);
 var a=UP(p,0,0,70),b=UP(p,80,0,70),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],a0=UP(p,0,0,20),b0=UP(p,80,0,56);
 o+=ar(m[0],m[1],a[0],a[1],C.blue,2.2)+ar(m[0],m[1],b[0],b[1],C.blue,2.2)+'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+a0[0]+'" y2="'+a0[1]+'" stroke="'+C.blue+'" stroke-width="1.4" stroke-dasharray="4 3"/>';
 return o+tx2(m[0],m[1]-8,'distance d',C.blue,'middle',11)+tx2(330,64,'force F',C.red,'middle',11)+tx2(90,170,'bolt (the turning centre)',C.slate,'middle',11)+tx2(300,184,'torque = F × d',C.navy,'middle',12);});
redo(ESs,['Single-acting cylinder'],function(){var p=iso(180,150,0.95),o=cylU(p,40,110,0,24,circR(5),ALU)+cylU(p,-64,44,0,24,circR(24),{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'});
 o+=ub(p,-60,-48,-6,6,46,14,SD);var a=UP(p,-54,0,92),b=UP(p,-54,0,66);o+=ar(a[0],a[1],b[0],b[1],C.blue,2.6);
 var i,sp=[];for(i=0;i<=14;i++){sp.push(UP(p,50+i*3.2,(i%2?5:-5),24+(i%2?6:-6)+0));}
 o+='<polyline points="'+P(sp)+'" fill="none" stroke="#b45309" stroke-width="2.4"/>';
 return o+tx2(80,52,'one port: air in',C.blue,'middle',11)+tx2(80,66,'pushes the rod out',C.blue,'middle',10)+tx2(320,52,'spring pushes',C.amber,'middle',11)+tx2(320,66,'the rod back',C.amber,'middle',10)+tx2(330,150,'piston rod',C.slate,'middle',11);});
redo(ESs,['Idler gear'],function(){var p=iso(200,150,1.0),zc=44,o=gear(p,-60,zc,24,12,BMB,-6,6)+gear(p,-14,zc,20,10,{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'},-6,6)+gear(p,32,zc,24,12,{top:'#bbf7d0',lo:'#4ade80',hi:'#16a34a'},-6,6);
 return o+tx2(70,60,'driver',C.blue,'middle',11)+tx2(200,56,'idler',C.amber,'middle',11)+tx2(330,60,'driven',C.green,'middle',11)+tx2(200,184,'idler: driver and driven turn the SAME way',C.slate,'middle',11);});
redo(ESs,['Bearing'],function(){var p=iso(165,152,1.1),o=discV(p,0,26,circR(40),-8,8,ALU,{face:'#e2e8f0'});
 o+=discV(p,0,26,circR(31),8,8.3,DARK,{face:'#475569',sw:1})+ballsRing(p,0,26,8.5,27,5.5,9)+discV(p,0,26,circR(21),8.5,14,ALU,{face:'#cbd5e1'})+discV(p,0,26,circR(11),-20,40,ALU,{face:'#94a3b8'});
 return o+tx2(90,60,'outer ring (fixed)',C.red,'middle',11)+tx2(320,60,'balls roll',C.blue,'middle',11)+tx2(320,176,'inner ring + shaft turn',C.red,'middle',11);});
redo(ESs,['Moment'],function(){var p=iso(185,162,1.1),o=wedge(p,0,16,22,-18,18,0)+ub(p,-70,70,-14,14,22,8,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 o+=dn(p,56,30,36,C.red,3);
 var a=UP(p,0,0,76),b=UP(p,56,0,76),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];o+=ar(m[0],m[1],a[0],a[1],C.blue,2.4)+ar(m[0],m[1],b[0],b[1],C.blue,2.4);
 var a0=UP(p,0,0,30),b0=UP(p,56,0,66);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+a0[0]+'" y2="'+a0[1]+'" stroke="'+C.blue+'" stroke-width="1.4" stroke-dasharray="4 3"/>';
 return o+tx2(m[0]-16,m[1]-8,'distance d',C.blue,'middle',11)+tx2(310,58,'force F',C.red,'middle',11)+tx2(130,184,'pivot',C.slate,'middle',11)+tx2(300,184,'moment = F × d',C.navy,'middle',12);});
redo(PMWs,['Micrometer','Outside micrometer'],function(){var p=iso(180,150,1.05),o='',i;
 o+=ub(p,-56,-46,-6,6,0,68,SD)+ub(p,-56,56,-6,6,62,8,SD)+ub(p,46,56,-6,6,30,40,SD);
 o+=cylU(p,-46,-38,0,34,circR(6),STL)+ub(p,-38,-31,-5,5,28,12,{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'})+cylU(p,-31,12,0,34,circR(5),STL)+cylU(p,12,52,0,34,circR(9),{top:'#f8fafc',lo:'#e2e8f0',hi:'#cbd5e1'})+cylU(p,40,80,0,34,circR(14),{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 for(i=0;i<8;i++){var a=UP(p,16+i*4,9,34+0),b=UP(p,16+i*4,9,44);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.navy+'" stroke-width="1"/>';}
 return o+tx2(70,56,'anvil',C.blue,'middle',11)+tx2(200,52,'spindle',C.blue,'middle',11)+tx2(330,56,'thimble + scale',C.blue,'middle',11)+tx2(110,160,'work (tiny gap)',C.amber,'middle',10)+rl(300,176,'measures to 0.01 mm');});
redo(PMWs,['Vee block (V-block)','Vee block','V-block'],function(){var o=pg('120,104 170,104 200,134 230,104 280,104 280,172 120,172','#94a3b8',C.navy,2.4);
 o+='<circle cx="200" cy="105" r="21" fill="#e2e8f0" stroke="'+C.navy+'" stroke-width="2.4"/><circle cx="200" cy="105" r="3" fill="'+C.red+'"/>';
 o+='<line x1="170" y1="104" x2="200" y2="134" stroke="'+C.red+'" stroke-width="2.6"/><line x1="230" y1="104" x2="200" y2="134" stroke="'+C.red+'" stroke-width="2.6"/>';
 return o+tx2(200,64,'round bar',C.navy,'middle',12)+'<line x1="200" y1="70" x2="200" y2="82" stroke="'+C.navy+'" stroke-width="1.6"/>'+tx2(330,128,'90° V-groove',C.red,'middle',11)+tx2(90,128,'steel block',C.slate,'middle',11)+tx2(200,190,'end view: the bar touches both sides of the V',C.slate,'middle',10);});
redo(PWWs,['Band saw'],function(){var p=iso(190,170,0.85),o=ub(p,-40,40,-30,30,0,8,SD)+ub(p,30,42,-8,8,8,118,SD);
 o+=discV(p,0,112,circR(22),-4,6,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'},{face:'#e2e8f0',axle:2.5})+discV(p,0,26,circR(22),-4,6,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'},{face:'#e2e8f0',axle:2.5});
 o+=L2(p,[-22,3,112],[-22,3,26],C.navy,2)+L2(p,[22,3,112],[22,3,26],C.navy,2);
 o+=ub(p,-30,30,-26,26,56,5,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 return o+tx2(100,60,'blade: a loop of steel',C.blue,'middle',11)+tx2(330,60,'2 wheels carry it',C.blue,'middle',11)+tx2(330,130,'wood table',C.slate,'middle',11)+tx2(330,154,'cuts curves +',C.red,'middle',12)+tx2(330,168,'straight lines',C.red,'middle',12);});
redo(PWWs,['Corner rebate joint'],function(){var p=iso(200,160,1.0),o=ub(p,-56,56,-30,30,0,10,WL)+ub(p,-56,56,-30,8,10,10,WL);
 o+=ub(p,-56,56,8,30,44,10,WD);var a=p(0,19,100),b=p(0,19,72);
 return o+ar(a[0],a[1],b[0],b[1],C.red,2.6)+rl(300,60,'rebate = a step cut on the edge')+tx2(90,184,'board 1 (with rebate)',C.slate,'middle',11)+tx2(320,184,'board 2 fits the step',C.amber,'middle',11);});
redo(PWWs,['Carcase construction'],function(){var p=iso(200,150,1.0),o=ub(p,-60,-48,-34,34,0,70,WD)+ub(p,48,60,-34,34,0,70,WD)+ub(p,-48,48,-34,34,0,10,WL)+ub(p,-60,60,-34,34,70,10,WL);
 return o+tx2(90,60,'top',C.slate,'middle',12)+tx2(70,160,'side',C.amber,'middle',12)+tx2(340,160,'side',C.amber,'middle',12)+tx2(330,134,'bottom',C.slate,'middle',12);});
redo(ESs,['Pin-jointed framework'],function(){var p=iso(200,170,0.95),A=[-64,0,8],B=[64,0,8],Cc=[0,0,92],o=wedge(p,-64,12,8,-16,16,-8)+wedge(p,64,12,8,-16,16,-8);
 o+=L2(p,A,B,'#2563eb',8)+L2(p,A,Cc,'#2563eb',8)+L2(p,B,Cc,'#2563eb',8);
 [A,B,Cc].forEach(function(j){var q=UP(p,j[0],j[1],j[2]);o+=ci(q[0],q[1],6,'#fff',C.navy,2.4);});
 var a=UP(p,0,0,134),b=UP(p,0,0,102);o+=ar(a[0],a[1],b[0],b[1],C.red,3);
 return o+tx2(80,60,'members (bars)',C.blue,'middle',11)+tx2(320,60,'pin joints (white)',C.slate,'middle',11)+tx2(250,80,'load',C.red,'middle',11)+tx2(330,120,'triangles keep',C.red,'middle',11)+tx2(330,134,'the frame rigid',C.red,'middle',11);});
redo(PWWs,['Dowel rod'],function(){var p=iso(190,150,1.0),o=cylU(p,-80,80,0,20,circR(9),{top:'#e8c387',lo:'#d9a864',hi:'#b9823a'});
 return o+tx2(100,60,'round',C.blue,'middle',12)+tx2(300,60,'long, straight',C.blue,'middle',12)+tx2(200,184,'cut into short dowels to join wood',C.red,'middle',11);});
redo(PWWs,['Dowel joint'],function(){var p=iso(190,146,0.95),o=ub(p,-84,-26,-24,24,0,44,WL)+cylU(p,-26,26,0,22,circR(6),{top:'#e8c387',lo:'#b9823a',hi:'#7a4a1c'})+ub(p,26,84,-24,24,0,44,WD);
 return o+tx2(80,60,'piece 1 (hole drilled)',C.slate,'middle',11)+tx2(320,60,'piece 2 (hole drilled)',C.slate,'middle',11)+tx2(200,184,'dowel (round pin) fits both holes',C.red,'middle',11);});
redo(PWWs,['Gouge (woodturning gouge)'],function(){var p=iso(180,140,1.0),o=cylU(p,-90,-30,0,20,circR(7),{top:'#e8c387',lo:'#b9823a',hi:'#7a4a1c'})+cylU(p,-30,-22,0,20,circR(5),SD)+cylU(p,-22,70,0,20,circR(5.5),{top:'#e2e8f0',lo:'#cbd5e1',hi:'#64748b'});
 var e=UP(p,70,0,20);o+='<ellipse cx="'+e[0]+'" cy="'+e[1]+'" rx="3.5" ry="5.5" fill="#1e293b" stroke="'+C.navy+'" stroke-width="1.5"/>';
 return o+tx2(90,60,'handle',C.amber,'middle',11)+tx2(320,60,'U-shaped (curved) blade',C.red,'middle',11)+tx2(200,184,'scoops out curves on a lathe',C.slate,'middle',11);});

redo(PWWs,['Lapped dovetail'],function(){var f=dovetailFig();var p=iso(210,150,1.0),T=22,H=72;var o=f();
 o=o.replace(/<text[^>]*>(wedge-shaped tails lock the corner)<\/text>/,'');
 o+=box(p,0,T,T,T+7,0,H,{top:'#fff7e3',lo:'#fbeed0',hi:'#e8c98f'})+tx2(200,184,'a lap covers the front: tails do not show',C.red,'middle',11);return o;});
redo(PWWs,['Pin and tail (dovetail joint)','Dovetail joint (pin and tail)'],dovetailFig());
redo(PWWs,['Rebate joint'],function(){var p=iso(200,160,1.0),o=ub(p,-56,56,-30,30,0,10,WL)+ub(p,-56,56,-30,8,10,10,WL);
 o+=ub(p,-56,56,8,30,44,10,WD);var a=p(0,19,100),b=p(0,19,72);
 return o+ar(a[0],a[1],b[0],b[1],C.red,2.6)+rl(300,60,'rebate = a step cut on the edge')+tx2(90,184,'board 1 (with rebate)',C.slate,'middle',11)+tx2(320,184,'board 2 fits the step',C.amber,'middle',11);});
redo(PWWs,['Veneered board'],function(){var p=iso(200,140,1.0),o=ub(p,-60,60,-40,40,-3,3,{top:'#b9823a',lo:'#9a6a30',hi:'#7a4a1c'})+ub(p,-60,60,-40,40,0,22,{top:'#d6d3d1',lo:'#c9b79c',hi:'#a8946f'})+ub(p,-60,60,-40,40,22,3,{top:'#e8c387',lo:'#c68e44',hi:'#9a6a30'});
 var q=p(60,10,24);
 return o+ar(330,70,q[0]+2,q[1]-2,C.red,2)+rl(320,56,'thin veneer (real wood)')+tx2(110,176,'cheap board core',C.slate,'middle',11)+tx2(330,174,'veneer on both faces',C.amber,'middle',10);});
redo(ESs,['Stress'],function(){var p=iso(180,150,1.0),o=ub(p,-60,60,-14,14,10,28,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 o+=pg(P([UP(p,60,-14,10),UP(p,60,14,10),UP(p,60,14,38),UP(p,60,-14,38)]),'#fca5a5',C.navy,2);
 var a=UP(p,62,0,24),b=UP(p,96,0,24),c=UP(p,-62,0,24),d=UP(p,-96,0,24);o+=ar(a[0],a[1],b[0],b[1],C.red,3)+ar(c[0],c[1],d[0],d[1],C.red,3);
 return o+tx2(90,56,'force F pulls',C.blue,'middle',11)+tx2(320,56,'force F pulls',C.blue,'middle',11)+tx2(300,172,'red face = area A',C.red,'middle',11)+tx2(200,184,'stress = F ÷ A',C.navy,'middle',12);});

// ===================== AUDIT FIXES: user list 2 =====================
function ringsFace(cx,cy,spec){var o='';spec.forEach(function(r){o+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r[0]+'" fill="'+r[1]+'" stroke="'+C.navy+'" stroke-width="'+(r[2]||2)+'"/>';});return o;}
function ballsFlat(cx,cy,R,r,n){var o='',i;for(i=0;i<n;i++){var t=2*Math.PI*i/n;o+='<circle cx="'+(cx+R*Math.cos(t)).toFixed(1)+'" cy="'+(cy+R*Math.sin(t)).toFixed(1)+'" r="'+r+'" fill="#f8fafc" stroke="'+C.navy+'" stroke-width="1.8"/>';}return o;}
redo(ESs,['Bearing'],function(){var o=ringsFace(200,112,[[58,'#cbd5e1',2.4],[44,'#475569'],[32,'#e2e8f0'],[18,'#94a3b8']])+ballsFlat(200,112,38,6.5,10)+'<circle cx="200" cy="112" r="3" fill="'+C.red+'"/>';
 return o+tx2(80,60,'outer ring (fixed)',C.red,'middle',11)+'<line x1="108" y1="64" x2="160" y2="84" stroke="'+C.red+'" stroke-width="1.5"/>'+tx2(320,60,'balls roll',C.blue,'middle',11)+'<line x1="300" y1="64" x2="236" y2="96" stroke="'+C.blue+'" stroke-width="1.5"/>'+tx2(320,176,'inner ring + shaft turn',C.red,'middle',11)+'<line x1="290" y1="168" x2="206" y2="116" stroke="'+C.red+'" stroke-width="1.5"/>'+tx2(90,184,'end view',C.slate,'middle',10);});
redo(ESs,['Radial bearing'],function(){var o=ringsFace(200,118,[[54,'#cbd5e1',2.4],[41,'#475569'],[30,'#e2e8f0'],[17,'#94a3b8']])+ballsFlat(200,118,35.5,6,10);
 o+=ar(200,46,200,98,C.red,3.4)+ar(200,196,200,146,C.green,3);
 return o+rl(300,56,'radial load F')+tx2(300,70,'(across the shaft)',C.red,'middle',10)+tx2(300,184,'support pushes back',C.green,'middle',10)+tx2(90,100,'balls roll',C.blue,'middle',11)+tx2(90,114,'between rings',C.blue,'middle',10);});
redo(ESs,['Journal bearing'],function(){var o=ringsFace(200,112,[[56,'#bfdbfe',2.4],[42,'#fde68a'],[38,'#bae6fd',1.2],[34,'#e2e8f0']])+'<circle cx="200" cy="112" r="3" fill="'+C.red+'"/>';
 return o+tx2(80,60,'housing',C.blue,'middle',11)+'<line x1="104" y1="64" x2="160" y2="90" stroke="'+C.blue+'" stroke-width="1.5"/>'+tx2(320,60,'plain sleeve',C.amber,'middle',11)+tx2(320,74,'(no balls)',C.amber,'middle',10)+'<line x1="290" y1="76" x2="236" y2="92" stroke="'+C.amber+'" stroke-width="1.5"/>'+tx2(330,176,'thin oil film',C.slate,'middle',11)+'<line x1="300" y1="168" x2="232" y2="132" stroke="'+C.slate+'" stroke-width="1.5"/>'+tx2(80,176,'shaft turns inside',C.slate,'middle',11);});
redo(ESs,['Worm and wheel'],function(){var p=iso(200,150,0.8),zc=52,o=gear(p,0,zc,38,22,{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'},-6,6);
 var z0=zc-38+2;o+=cylU(p,-56,56,10,z0-0,circR(9),{top:'#93c5fd',lo:'#3b82f6',hi:'#1d4ed8'});
 var i;for(i=-48;i<=48;i+=8){var a=UP(p,i,10-9,z0+4),b=UP(p,i+4,10+9,z0-4);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.navy+'" stroke-width="1.1"/>';}
 var w0=UP(p,0,-20,zc),w1=UP(p,0,30,zc),k0=UP(p,-70,10,z0),k1=UP(p,70,10,z0);
 o+='<line x1="'+w0[0]+'" y1="'+w0[1]+'" x2="'+w1[0]+'" y2="'+w1[1]+'" stroke="'+C.red+'" stroke-width="1.6" stroke-dasharray="6 3"/><line x1="'+k0[0]+'" y1="'+k0[1]+'" x2="'+k1[0]+'" y2="'+k1[1]+'" stroke="'+C.red+'" stroke-width="1.6" stroke-dasharray="6 3"/>';
 return o+tx2(80,56,'worm (screw)',C.blue,'middle',11)+tx2(320,56,'worm wheel (gear)',C.amber,'middle',11)+tx2(320,172,'the two axes are at 90°',C.red,'middle',11)+tx2(110,184,'big speed reduction',C.slate,'middle',11);});
// D&M
redo(DMs,['Assembly feature'],function(){var p=iso(200,150,1.0),o=ub(p,-52,52,-36,36,0,16,BLUE)+cyl(p,0,0,8,16,18,PK);
 o+=ub(p,-52,52,-36,36,60,16,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'})+hole(p,0,0,9,76);
 var a=p(0,0,34),b=p(0,0,76);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.red+'" stroke-width="1.8" stroke-dasharray="5 4"/>';
 return o+tx2(70,60,'part B: hole',C.slate,'middle',11)+tx2(330,100,'B lowers onto',C.red,'middle',11)+tx2(330,114,'the peg',C.red,'middle',11)+tx2(320,176,'part A: peg',C.red,'middle',11);});
redo(DMs,['Compressive strength'],function(){var p=iso(110,150,1.0),q=iso(290,150,1.0),PL={top:'#64748b',lo:'#475569',hi:'#334155'},CO={top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'},o='';
 o+=ub(p,-34,34,-34,34,0,8,PL).replace(/$/,'')+cyl(p,0,0,18,8,60,CO)+ub(p,-34,34,-34,34,68,8,PL);
 var a=p(0,0,130),b=p(0,0,92);o+=ar(a[0],a[1],b[0],b[1],C.red,2.6);
 o+=ub(q,-34,34,-34,34,0,8,PL)+cyl(q,0,0,22,8,34,CO)+ub(q,-34,34,-34,34,42,8,PL);
 var i;for(i=0;i<3;i++){var c1=q(-22+i*4,0,12+i*10),c2=q(-10+i*5,0,22+i*8);o+='<line x1="'+c1[0]+'" y1="'+c1[1]+'" x2="'+c2[0]+'" y2="'+c2[1]+'" stroke="'+C.red+'" stroke-width="2"/>';}
 var a2=q(0,0,100),b2=q(0,0,62);o+=ar(a2[0],a2[1],b2[0],b2[1],C.red,2.6);
 return o+tx2(110,186,'holds: same length',C.green,'middle',10)+tx2(290,186,'fails: crushed, cracks',C.red,'middle',10);});
redo(DMs,['Computer-generated model'],function(){var o='<rect x="90" y="46" width="220" height="130" rx="8" fill="#0f172a" stroke="'+C.navy+'" stroke-width="3"/><rect x="170" y="176" width="60" height="10" fill="#94a3b8" stroke="'+C.navy+'" stroke-width="2"/>';
 var p=iso(200,128,1.0);o+=box(p,-30,30,-30,30,0,44,{top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'})+cyl(p,0,0,14,44,22,{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'});
 o+='<line x1="104" y1="162" x2="104" y2="120" stroke="#22c55e" stroke-width="2"/><line x1="104" y1="162" x2="146" y2="162" stroke="#ef4444" stroke-width="2"/><line x1="104" y1="162" x2="124" y2="148" stroke="#3b82f6" stroke-width="2"/>';
 return o+tx2(200,196,'3D model on screen',C.slate,'middle',10);});
redo(DMs,['Design for disassembly'],function(){var p=iso(100,140,0.9),q=iso(290,150,0.9),o=ub(p,-40,40,-30,30,0,16,{top:'#fbbf24',lo:'#f59e0b',hi:'#b45309'})+ub(p,-40,40,-30,30,16,16,BLUE);
 o+=ub(q,-40,40,-30,30,0,16,{top:'#fbbf24',lo:'#f59e0b',hi:'#b45309'})+ub(q,-40,40,-30,30,60,16,BLUE)+hole(q,-18,0,4,76)+hole(q,18,0,4,76);
 [-18,18].forEach(function(x){o+=cyl(q,x,0,3.5,16,22,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'})+cyl(q,x,0,6,38,4,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});var a=q(x,0,56),b=q(x,0,80);});
 var a=q(48,0,40),b=q(48,0,76);o+=ar(a[0],a[1],b[0],b[1],C.green,2.4);
 return o+tx2(100,60,'glued together',C.red,'middle',11)+tx2(100,176,'cannot be separated',C.red,'middle',10)+tx2(300,56,'screws: top lifts off',C.green,'middle',11)+tx2(300,184,'easy to repair and recycle',C.green,'middle',10);});
// GC
function nearBox(p,x0,x1,y0,y1,z0,h){return box(p,x0,x1,y0,y1,z0,h,{top:'#bfdbfe',lo:'#93c5fd',hi:'#60a5fa'});}
redo(GCs,['Blind hole'],function(){var p=iso(200,150,1.2),o=box(p,-34,34,-34,0,0,44,BLUE);
 o+=pg(P([p(-34,0,44),p(34,0,44),p(34,0,0),p(-34,0,0)]),'#e0f2fe',C.navy,2);
 o+=pg(P([p(-10,0,44),p(10,0,44),p(10,0,18),p(-10,0,18)]),'#1e293b',C.navy,1.8);
 var pts=[],i;for(i=0;i<=18;i++){var t=Math.PI+Math.PI*i/18;pts.push(p(10*Math.cos(t),10*Math.sin(t),44));}
 o+=pg(P(pts),'#334155',C.navy,1.6);
 var a=p(-24,0,44),b=p(-24,0,18);o+=ar(a[0],a[1],b[0],b[1],C.blue,1.8)+ar(b[0],b[1],a[0],a[1],C.blue,1.8);
 var c=p(0,0,9);
 return o+tx2(150,112,'depth',C.blue,'middle',11)+tx2(340,64,'flat bottom',C.red,'middle',11)+tx2(330,150,'solid metal below',C.slate,'middle',11)+tx2(90,60,'cut in half to show inside',C.slate,'middle',10)+ar(300,70,222,118,C.red,1.6);});
redo(GCs,['Branch pipe'],function(){var p=iso(190,150,1.0),T={top:'#bfdbfe',lo:'#60a5fa',hi:'#2563eb'},o=cylU(p,-70,70,0,20,circR(16),T);
 var c1=UP(p,-70,0,20),c2=UP(p,70,0,20);
 o+=cyl(pr(p),0,0,9,34,44,T);
 var t=UP(p,0,0,78);o+='<ellipse cx="'+t[0]+'" cy="'+t[1]+'" rx="7" ry="4" fill="#0f172a" stroke="'+C.navy+'" stroke-width="1.5"/>';
 o+='<ellipse cx="'+c2[0]+'" cy="'+c2[1]+'" rx="8" ry="15" fill="#0f172a" opacity="0.55"/>';
 return o+tx2(80,60,'main pipe (hollow)',C.blue,'middle',11)+tx2(320,60,'branch pipe joins at 90°',C.red,'middle',11)+tx2(200,184,'a smaller pipe joins off the main pipe',C.slate,'middle',11);});
redo(GCs,['Bush (Bushing)'],function(){var o=ringsFace(120,112,[[52,'#bfdbfe',2.4],[40,'#fde68a'],[27,'#e2e8f0'],[27,'#e2e8f0']]);
 o+='<circle cx="120" cy="112" r="27" fill="#cbd5e1" stroke="'+C.navy+'" stroke-width="2"/><circle cx="120" cy="112" r="3" fill="'+C.red+'"/>';
 var p=iso(300,140,1.0);o+=discV(p,0,36,circR(26),-30,10,{top:'#fde68a',lo:'#f59e0b',hi:'#b45309'},{face:'#fde68a'})+discV(p,0,36,circR(16),10,10.3,{top:'#1e293b',lo:'#1e293b',hi:'#1e293b'},{face:'#1e293b',sw:1});
 return o+tx2(120,184,'end view',C.slate,'middle',11)+tx2(300,56,'the bush on its own',C.amber,'middle',11)+tx2(40,100,'housing',C.blue,'middle',10)+tx2(40,114,'bush',C.amber,'middle',10)+tx2(40,128,'shaft',C.slate,'middle',10)+tx2(300,184,'a thin sleeve (tube)',C.amber,'middle',10);});
redo(GCs,['Cavity wall'],function(){var o='',x0=110;
 o+='<rect x="110" y="40" width="42" height="136" fill="#fca5a5" stroke="'+C.navy+'" stroke-width="2"/>';
 for(var y=52;y<176;y+=14)o+='<line x1="110" y1="'+y+'" x2="152" y2="'+y+'" stroke="'+C.navy+'" stroke-width="1"/>';
 o+='<rect x="152" y="40" width="46" height="136" fill="#fff" stroke="'+C.navy+'" stroke-width="1.5" stroke-dasharray="4 3"/>';
 o+='<rect x="198" y="40" width="22" height="136" fill="#fde68a" stroke="'+C.navy+'" stroke-width="2"/><rect x="220" y="40" width="42" height="136" fill="#cbd5e1" stroke="'+C.navy+'" stroke-width="2"/>';
 o+='<rect x="100" y="120" width="170" height="8" fill="#0f172a"/><line x1="152" y1="70" x2="220" y2="78" stroke="#475569" stroke-width="3"/><line x1="152" y1="150" x2="220" y2="158" stroke="#475569" stroke-width="3"/>';
 return o+tx2(56,62,'outer leaf',C.red,'middle',11)+tx2(56,75,'(brick)',C.red,'middle',10)+tx2(175,188,'cavity',C.slate,'middle',11)+tx2(340,62,'inner leaf',C.slate,'middle',11)+tx2(340,75,'(block)',C.slate,'middle',10)+tx2(320,100,'insulation',C.amber,'middle',11)+tx2(60,124,'DPC',C.navy,'middle',12)+tx2(320,160,'wall tie',C.slate,'middle',10);});
redo(GCs,['Constraint fixing point'],function(){var p=iso(180,118,0.9),o=box(p,0,40,0,40,0,40,BLUE);
 var edges=[[[0,0,0],[70,0,0]],[[0,0,0],[0,70,0]],[[0,0,0],[0,0,70]],[[70,0,0],[70,70,0]],[[0,70,0],[70,70,0]],[[0,0,70],[70,0,70]],[[0,0,70],[0,70,70]],[[70,0,0],[70,0,70]],[[0,70,0],[0,70,70]],[[70,70,0],[70,70,70]],[[0,70,70],[70,70,70]],[[70,0,70],[70,70,70]]];
 edges.forEach(function(e){var a=p(e[0][0],e[0][1],e[0][2]),b=p(e[1][0],e[1][1],e[1][2]);o+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+C.slate+'" stroke-width="1.6" stroke-dasharray="5 4"/>';});
 var f=p(0,0,0);o+='<circle cx="'+f[0]+'" cy="'+f[1]+'" r="7" fill="'+C.red+'" stroke="'+C.navy+'" stroke-width="2"/>';
 return o+tx2(80,60,'solid shape now',C.blue,'middle',11)+tx2(310,60,'dashed = it can grow',C.slate,'middle',11)+rl(310,184,'fixed: cannot move')+ar(300,176,f[0]+10,f[1]+6,C.red,1.6)+tx2(80,184,'size grows from the point',C.slate,'middle',10);});
redo(GCs,['Detail view'],function(){var p=iso(110,140,0.85),q=iso(300,150,1.9),o=box(p,-50,50,-34,34,0,24,BLUE)+cyl(p,14,0,9,24,12,{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'});
 var c=p(14,0,30);o+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="24" fill="none" stroke="'+C.red+'" stroke-width="2.4"/>';
 o+='<circle cx="300" cy="112" r="56" fill="#fff" stroke="'+C.red+'" stroke-width="2.4"/>';
 var qq=iso(300,134,1.9);o+=cyl(qq,0,0,9,0,12,{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'});
 return o+ar(c[0]+24,c[1],236,112,C.red,2)+tx2(110,60,'main view',C.slate,'middle',11)+tx2(300,60,'DETAIL A (2:1)',C.red,'middle',12)+tx2(300,184,'enlarged: small feature shown clearly',C.slate,'middle',10)+tx2(c[0],c[1]-30,'A',C.red,'middle',13);});
redo(GCs,['Intersection'],function(){var p=iso(200,150,1.05),o=box(p,-50,50,-30,30,0,50,BLUE)+cyl(p,0,0,18,50,40,{top:'#fde68a',lo:'#fbbf24',hi:'#d97706'});
 var pts=circPts(0,0,18,36).map(function(q){return p(q[0],q[1],50);});o+='<polygon points="'+P(pts)+'" fill="none" stroke="'+C.red+'" stroke-width="3"/>';
 return o+tx2(80,60,'cylinder passes through',C.amber,'middle',11)+tx2(80,74,'the block',C.blue,'middle',11)+rl(320,60,'red line = intersection')+tx2(320,74,'(where the surfaces meet)',C.red,'middle',10);});
redo(GCs,['FEA'],function(){var p=iso(120,135,1.0),o=ub(p,-14,-4,-24,24,0,56,SD),i,j,cols=['#ef4444','#f97316','#f59e0b','#eab308','#84cc16','#22c55e','#06b6d4','#3b82f6'];
 for(i=0;i<8;i++)for(j=0;j<2;j++)o+=ub(p,-4+i*14,-4+i*14+14,-24+j*24,j*24,20,16,{top:cols[i],lo:cols[i],hi:cols[i]});
 o+=ub(p,-4,108,-24,24,20,16,{top:'rgba(0,0,0,0)',lo:'rgba(0,0,0,0)',hi:'rgba(0,0,0,0)'}).replace(/fill="rgba\(0,0,0,0\)"/g,'fill="none"');
 var a=UP(p,104,0,76),b=UP(p,104,0,40);o+=ar(a[0],a[1],b[0],b[1],C.red,3);
 return o+tx2(70,60,'fixed wall',C.slate,'middle',11)+tx2(330,60,'load',C.red,'middle',11)+tx2(200,166,'mesh of small pieces (elements)',C.slate,'middle',11)+tx2(200,182,'red = high stress, blue = low',C.navy,'middle',10);});
X.map[GCs.toLowerCase()+'|development']=X.map[GCs.toLowerCase()+'|surface development'];

// ===================== AUX VIEWS =====================
function auxFig(kind){var dx=40,o='',E1=[140+dx,60],E2=[110+dx,140],n=[0.936,0.351],st='stroke="'+C.navy+'" stroke-width="2.2"';
 o+='<polygon points="'+(30+dx)+',60 '+E1.join(',')+' '+E2.join(',')+' '+(110+dx)+',170 '+(30+dx)+',170" fill="#bfdbfe" '+st+'/>';
 o+='<line x1="'+E1[0]+'" y1="'+E1[1]+'" x2="'+E2[0]+'" y2="'+E2[1]+'" stroke="'+C.red+'" stroke-width="3.4"/>';
 var a=[E1[0]+30*n[0],E1[1]+30*n[1]],b=[E2[0]+30*n[0],E2[1]+30*n[1]],c=[E2[0]+75*n[0],E2[1]+75*n[1]],d=[E1[0]+75*n[0],E1[1]+75*n[1]];
 var f=function(q){return q[0].toFixed(1)+','+q[1].toFixed(1);};
 o+='<line x1="'+E1[0]+'" y1="'+E1[1]+'" x2="'+d[0].toFixed(1)+'" y2="'+d[1].toFixed(1)+'" stroke="'+C.slate+'" stroke-width="1.3" stroke-dasharray="5 3"/><line x1="'+E2[0]+'" y1="'+E2[1]+'" x2="'+c[0].toFixed(1)+'" y2="'+c[1].toFixed(1)+'" stroke="'+C.slate+'" stroke-width="1.3" stroke-dasharray="5 3"/>';
 var m=[(E1[0]+E2[0])/2,(E1[1]+E2[1])/2],m2=[m[0]+75*n[0],m[1]+75*n[1]];
 o+='<line x1="'+m[0]+'" y1="'+m[1]+'" x2="'+m2[0].toFixed(1)+'" y2="'+m2[1].toFixed(1)+'" stroke="'+C.slate+'" stroke-width="1.3" stroke-dasharray="5 3"/>';
 o+='<polygon points="'+f(a)+' '+f(b)+' '+f(c)+' '+f(d)+'" fill="#fde68a" '+st+'/>';
 var r=[(a[0]+c[0])/2,(a[1]+c[1])/2];
 o+=tx2(r[0],r[1]+4,'TRUE',C.navy,'middle',10).replace('<text','<text transform="rotate(-20.6 '+r[0].toFixed(1)+' '+(r[1]+4).toFixed(1)+')"');
 o+='<rect x="'+(E1[0]+6)+'" y="'+(E1[1]+86)+'" width="0" height="0"/>';
 if(kind=='plan'){o+=tx2(110,52,'ELEVATION (given view)',C.slate,'middle',10)+tx2(330,70,'AUXILIARY PLAN',C.amber,'middle',12)+tx2(330,86,'true shape of the',C.slate,'middle',10)+tx2(330,99,'sloping face',C.slate,'middle',10);}
 else{o+=tx2(110,52,'PLAN (given view)',C.slate,'middle',10)+tx2(330,70,'AUXILIARY ELEVATION',C.amber,'middle',12)+tx2(330,86,'true shape of the',C.slate,'middle',10)+tx2(330,99,'angled face',C.slate,'middle',10);}
 return o+tx2(330,130,'lines drawn at 90°',C.red,'middle',10)+tx2(330,143,'to the red edge',C.red,'middle',10)+tx2(330,160,'(not square to the page)',C.slate,'middle',10)+tx2(120,186,'red edge = sloping edge',C.red,'middle',10);}
redo(GCs,['Auxiliary elevation'],function(){return auxFig('elev');});
redo(GCs,['Auxiliary plan'],function(){return auxFig('plan');});
if(window.CAPS)window.CAPS['SURFACE DEVELOPMENT']=['Surface development = a 3D shape opened out into a flat pattern','Not "growth" or "a new event"'];

// ===================== rebates + skew chisel (2D) =====================
function polyS(pts,fill){return '<polygon points="'+pts.map(function(q){return q[0]+','+q[1];}).join(' ')+'" fill="'+fill+'" stroke="'+C.navy+'" stroke-width="2.2" stroke-linejoin="round"/>';}
function rebFig(corner){var o='',W1='#f0d9a8',W2='#e8c387';
 if(!corner){
  o+=polyS([[40,110],[80,110],[80,130],[110,130],[110,170],[40,170]],W1);
  o+=polyS([[80,60],[110,60],[110,80],[80,80]],W2);
  o+=ar(95,88,95,106,C.red,2.4);
  o+=polyS([[250,110],[320,110],[320,170],[250,170]],W1)+'<rect x="290" y="110" width="30" height="20" fill="'+W2+'" stroke="'+C.navy+'" stroke-width="2.2"/>';
  o+=tx2(75,186,'board 1 with rebate',C.slate,'middle',10)+tx2(285,186,'fitted together',C.slate,'middle',10);
 }else{
  o+=polyS([[30,130],[95,130],[95,150],[120,150],[120,170],[30,170]],W1);
  o+=polyS([[95,64],[120,64],[120,144],[95,144]],W2);
  o+=ar(107,90,107,124,C.red,2.4);
  o+=polyS([[240,130],[330,130],[330,170],[240,170]],W1)+'<rect x="305" y="70" width="25" height="80" fill="'+W2+'" stroke="'+C.navy+'" stroke-width="2.2"/>';
  o+=tx2(75,186,'flat board with rebate',C.slate,'middle',10)+tx2(285,186,'corner: step hides the end grain',C.slate,'middle',10);
 }
 return o+tx2(200,52,'end view (cut across the boards)',C.slate,'middle',10)+(corner?tx2(60,90,'board 2',C.amber,'middle',11)+tx2(180,110,'rebate = a step',C.red,'middle',11)+tx2(180,124,'cut in the corner',C.red,'middle',11):tx2(200,90,'rebate = a step',C.red,'middle',11)+tx2(200,104,'cut along the edge',C.red,'middle',11)+tx2(140,70,'board 2',C.amber,'middle',11));}
redo(PWWs,['Rebate joint'],function(){return rebFig(false);});
redo(PWWs,['Corner rebate joint'],function(){return rebFig(true);});
redo(PWWs,['Skew chisel'],function(){var o='';
 o+='<polygon points="40,108 150,102 150,124 40,120" fill="#c68e44" stroke="'+C.navy+'" stroke-width="2.2"/><polygon points="40,108 150,102 150,108 40,113" fill="#e8c387" opacity=".7"/>';
 o+='<rect x="150" y="100" width="14" height="26" fill="#94a3b8" stroke="'+C.navy+'" stroke-width="2"/>';
 o+='<polygon points="164,102 318,102 300,124 164,124" fill="#e2e8f0" stroke="'+C.navy+'" stroke-width="2.2"/><line x1="164" y1="113" x2="308" y2="113" stroke="#94a3b8" stroke-width="1.2"/>';
 o+='<line x1="318" y1="102" x2="300" y2="124" stroke="'+C.red+'" stroke-width="4"/><line x1="318" y1="102" x2="318" y2="124" stroke="'+C.slate+'" stroke-width="1.4" stroke-dasharray="4 3"/>';
 return o+tx2(95,90,'handle',C.slate,'middle',11)+tx2(235,90,'flat steel blade',C.slate,'middle',11)+tx2(330,150,'cutting edge at an angle',C.red,'middle',11)+tx2(330,164,'(not square across)',C.red,'middle',10)+ar(310,140,309,124,C.red,1.6)+tx2(110,176,'top view: used on the lathe',C.slate,'middle',10);});

// ===================== combination plane, vernier, tap (2D) =====================
function rc(x,y,w,h,fill,sw){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="'+C.navy+'" stroke-width="'+(sw||2.2)+'"/>';}
redo(PMWs,['Vernier calipers'],function(){var o=rc(30,108,330,22,'#e2e8f0'),i;
 for(i=0;i<=40;i++)o+='<line x1="'+(40+i*8)+'" y1="108" x2="'+(40+i*8)+'" y2="'+(i%5?115:121)+'" stroke="'+C.navy+'" stroke-width="1"/>';
 o+=rc(30,70,16,100,'#94a3b8')+rc(124,92,50,36,'#bfdbfe')+rc(124,128,14,42,'#94a3b8')+rc(124,70,14,24,'#94a3b8');
 for(i=0;i<=10;i++)o+='<line x1="'+(128+i*4.4)+'" y1="'+(i%5?118:112)+'" x2="'+(128+i*4.4)+'" y2="128" stroke="'+C.navy+'" stroke-width="1"/>';
 o+=rc(46,142,78,28,'#fde68a');
 return o+tx2(40,60,'fixed jaw',C.blue,'start',11)+tx2(150,58,'sliding jaw',C.blue,'start',11)+tx2(280,98,'main scale',C.slate,'middle',11)+tx2(190,186,'vernier scale on slider',C.slate,'start',10)+tx2(85,158,'work',C.amber,'middle',10)+tx2(300,150,'reads to 0.02 mm',C.red,'middle',11)+tx2(300,166,'(main + vernier)',C.red,'middle',10)+tx2(40,186,'jaws grip the work',C.slate,'start',10);});
redo(PMWs,['Tap'],function(){var o=rc(30,100,36,26,'#94a3b8')+rc(40,108,16,10,'#475569',1.5)+rc(66,104,70,18,'#cbd5e1'),i;
 o+='<polygon points="136,104 300,104 340,113 300,122 136,122" fill="#e2e8f0" stroke="'+C.navy+'" stroke-width="2.2"/>';
 for(i=0;i<13;i++){var x=150+i*12;o+='<line x1="'+x+'" y1="122" x2="'+(x+8)+'" y2="104" stroke="'+C.navy+'" stroke-width="1.4"/>';}
 o+='<line x1="140" y1="113" x2="330" y2="113" stroke="#475569" stroke-width="2.4" stroke-dasharray="14 6"/>';
 return o+tx2(30,86,'square end',C.slate,'start',11)+tx2(30,142,'(fits the tap wrench)',C.slate,'start',10)+tx2(110,86,'shank',C.slate,'start',11)+tx2(230,86,'cutting threads',C.blue,'middle',11)+tx2(230,142,'flutes (grooves) take away the swarf',C.slate,'middle',10)+tx2(320,86,'tapered lead',C.red,'middle',11)+tx2(200,170,'cuts an internal thread',C.red,'middle',11);});
redo(PWWs,['Combination plane'],function(){var o=rc(70,150,260,14,'#94a3b8')+rc(70,126,260,24,'#e8c387')+'<polygon points="74,126 96,70 122,70 130,126" fill="#c68e44" stroke="'+C.navy+'" stroke-width="2.2"/>';
 o+='<circle cx="296" cy="112" r="14" fill="#c68e44" stroke="'+C.navy+'" stroke-width="2.2"/>'+rc(292,124,8,4,'#c68e44',1.5);
 o+='<polygon points="196,150 226,92 238,98 208,156" fill="#cbd5e1" stroke="'+C.navy+'" stroke-width="2"/><line x1="196" y1="150" x2="208" y2="156" stroke="'+C.red+'" stroke-width="4"/>'+rc(150,164,130,10,'#64748b');
 return o+tx2(96,60,'tote (handle)',C.blue,'middle',11)+tx2(296,88,'knob',C.blue,'middle',11)+tx2(228,78,'blade (cutter)',C.red,'middle',11)+tx2(110,184,'sole (flat base)',C.slate,'middle',10)+tx2(270,184,'fence guides the width',C.slate,'middle',10)+tx2(200,52,'side view',C.slate,'middle',10);});

redo(PWWs,['Cross halving joint'],function(){var p=iso(105,150,0.85),q=iso(290,150,0.85),o='';
 function A(pp){return ub(pp,-50,-10,-10,10,0,16,WL)+ub(pp,-10,10,-10,10,0,8,WL)+ub(pp,10,50,-10,10,0,16,WL);}
 function Bz(pp,z){return ub(pp,-10,10,-50,-10,z,16,WD)+ub(pp,-10,10,10,50,z,16,WD)+ub(pp,-10,10,-10,10,z+8,8,WD);}
 o+=A(p)+Bz(p,50);var a=p(0,0,64),b=p(0,0,26);o+=ar(a[0],a[1]-22,b[0],b[1]-6,C.red,2.4);
 o+=ub(q,-10,10,-50,-10,0,16,WD)+ub(q,-50,-10,-10,10,0,16,WL)+ub(q,-10,10,-10,10,0,8,WL)+ub(q,-10,10,-10,10,8,8,WD)+ub(q,10,50,-10,10,0,16,WL)+ub(q,-10,10,10,50,0,16,WD);
 return o+tx2(20,60,'each bar has',C.slate,'start',10)+tx2(20,72,'half cut away',C.slate,'start',10)+tx2(300,60,'halves meet: surfaces flush',C.red,'middle',11)+tx2(300,186,'two bars crossing',C.slate,'middle',10)+tx2(105,186,'before',C.slate,'middle',10);});

redo(PWWs,['Dovetail template'],function(){var o='',i;
 function tpl(x,run,col){var rise=80,dx=run*rise;var pts=[[x,70],[x+50,70],[x+50+dx,70+rise],[x,70+rise]];
  return '<polygon points="'+pts.map(function(q){return q[0]+','+q[1];}).join(' ')+'" fill="#cbd5e1" stroke="'+C.navy+'" stroke-width="2.2"/><line x1="'+(x+50)+'" y1="70" x2="'+(x+50+dx)+'" y2="'+(70+rise)+'" stroke="'+C.red+'" stroke-width="3.4"/>'
  +'<line x1="'+(x+50)+'" y1="'+(70+rise+8)+'" x2="'+(x+50+dx)+'" y2="'+(70+rise+8)+'" stroke="'+C.navy+'" stroke-width="1.6"/>'+tx2(x+50+dx/2,70+rise+22,'1',C.navy,'middle',11)+'<line x1="'+(x+50+dx+10)+'" y1="70" x2="'+(x+50+dx+10)+'" y2="'+(70+rise)+'" stroke="'+C.navy+'" stroke-width="1.6"/>'+tx2(x+50+dx+22,114,run==0.125?'8':'6',C.navy,'middle',11);}
 o+=tpl(30,0.125)+tpl(220,1/6);
 return o+tx2(100,56,'1:8 for hardwood',C.blue,'middle',11)+tx2(290,56,'1:6 for softwood',C.blue,'middle',11)+'';});
redo(PWWs,['G-cramp'],function(){var o='<g transform="translate(0,8)">'+rc(150,70,20,100,'#94a3b8')+rc(150,150,130,20,'#94a3b8')+rc(150,70,130,20,'#94a3b8'),i;
 o+=rc(235,48,12,64,'#e2e8f0')+rc(224,40,34,8,'#64748b')+rc(228,112,26,8,'#64748b')+rc(180,120,110,30,'#e8c387');
 for(i=0;i<6;i++)o+='<line x1="235" y1="'+(62+i*8)+'" x2="247" y2="'+(66+i*8)+'" stroke="'+C.navy+'" stroke-width="1"/>';
 o+='</g>';return o+tx2(110,100,'G-shaped',C.blue,'middle',11)+tx2(110,114,'frame',C.blue,'middle',11)+tx2(335,64,'screw handle',C.blue,'middle',11)+tx2(340,135,'workpiece',C.amber,'middle',11)+tx2(335,172,'screw tightens',C.red,'middle',11)+tx2(335,186,'to clamp the work',C.red,'middle',11);});

redo(PWWs,['Bevel-edged chisel','Firmer chisel'],function(){var o='',st='fill="#e2e8f0" stroke="'+C.navy+'" stroke-width="2.4" stroke-linejoin="round"';
 o+='<polygon points="62,100 138,100 150,130 50,130" '+st+'/><polygon points="262,100 350,100 350,130 262,130" '+st+'/>';
 o+='<polygon points="62,100 138,100 150,130 50,130" fill="none" stroke="'+C.red+'" stroke-width="3.4" stroke-dasharray="0"/>'.replace('stroke-width="3.4"','stroke-width="0"');
 o+='<line x1="50" y1="130" x2="62" y2="100" stroke="'+C.red+'" stroke-width="4"/><line x1="150" y1="130" x2="138" y2="100" stroke="'+C.red+'" stroke-width="4"/>';
 return o+tx2(100,68,'BEVEL-EDGED',C.blue,'middle',12)+tx2(100,84,'end view of blade',C.slate,'middle',10)+tx2(100,152,'sloping edges (red)',C.red,'middle',11)+tx2(100,168,'reach into corners',C.slate,'middle',11)+tx2(306,68,'FIRMER',C.amber,'middle',12)+tx2(306,84,'end view of blade',C.slate,'middle',10)+tx2(306,152,'square edges',C.amber,'middle',11)+tx2(306,168,'thicker = stronger',C.slate,'middle',11);});

// ===================== Elasticity / Plasticity (3-stage static) =====================
function spring(x,y0,len,col){var pts=[[x,y0]],n=8,i;for(i=0;i<n;i++){pts.push([x+(i%2?-10:10),y0+len*(i+0.5)/n]);}pts.push([x,y0+len]);
 return '<polyline points="'+pts.map(function(q){return q[0]+','+q[1];}).join(' ')+'" fill="none" stroke="'+col+'" stroke-width="2.6" stroke-linejoin="round"/>';}
redo(DMs,['Elasticity'],function(){var o='',xs=[70,200,330],i;
 for(i=0;i<3;i++){o+='<rect x="'+(xs[i]-24)+'" y="48" width="48" height="6" fill="#64748b" stroke="'+C.navy+'" stroke-width="1.6"/>';}
 o+=spring(70,54,50,C.slate)+spring(200,54,90,C.slate)+spring(330,54,50,C.slate);
 o+='<rect x="186" y="144" width="28" height="22" fill="#475569" stroke="'+C.navy+'" stroke-width="2"/>';
 o+='<line x1="40" y1="104" x2="360" y2="104" stroke="'+C.red+'" stroke-width="1.4" stroke-dasharray="5 4"/>';
 return o+tx2(70,134,'1 start',C.slate,'middle',11)+tx2(200,182,'2 weight added: stretches',C.blue,'middle',11)+tx2(330,134,'3 weight removed:',C.green,'middle',11)+tx2(330,148,'back to the same',C.green,'middle',11)+tx2(330,162,'length',C.green,'middle',11)+tx2(355,98,'',C.red);});
redo(DMs,['Plasticity'],function(){var o='',pl=function(x){return '<rect x="'+(x-40)+'" y="150" width="80" height="6" fill="#64748b" stroke="'+C.navy+'" stroke-width="1.6"/>';};
 o+=pl(70)+pl(200)+pl(330);
 o+='<ellipse cx="70" cy="134" rx="20" ry="16" fill="#fdba74" stroke="'+C.navy+'" stroke-width="2.2"/>';
 o+='<ellipse cx="200" cy="144" rx="34" ry="6" fill="#fdba74" stroke="'+C.navy+'" stroke-width="2.2"/><rect x="170" y="86" width="60" height="52" fill="#94a3b8" stroke="'+C.navy+'" stroke-width="2"/>'+ar(200,60,200,82,C.red,2.4);
 o+='<ellipse cx="330" cy="144" rx="34" ry="6" fill="#fdba74" stroke="'+C.navy+'" stroke-width="2.2"/>';
 return o+tx2(70,178,'1 start',C.slate,'middle',11)+tx2(200,178,'2 pressed',C.blue,'middle',11)+tx2(330,166,'3 press removed:',C.red,'middle',11)+tx2(330,182,'stays flat',C.red,'middle',11);});

redo(GCs,['Image resolution','Pixel density (PPI)'],function(){var o='',xs=[30,160,290],Ns=[4,8,16],labs=['4 × 4 pixels','8 × 8 pixels','16 × 16 pixels'],sub=['blocky','better','smooth'],k;
 for(k=0;k<3;k++){var N=Ns[k],cs=84/N,x0=xs[k],y0=60,i,j;
  for(i=0;i<N;i++)for(j=0;j<N;j++){var cx=(i+0.5)-N/2,cy=(j+0.5)-N/2;if(Math.sqrt(cx*cx+cy*cy)<=N*0.42)o+='<rect x="'+(x0+i*cs).toFixed(1)+'" y="'+(y0+j*cs).toFixed(1)+'" width="'+cs.toFixed(1)+'" height="'+cs.toFixed(1)+'" fill="#2563eb" stroke="#fff" stroke-width="'+(N>8?0.3:0.8)+'"/>';}
  o+='<rect x="'+x0+'" y="'+y0+'" width="84" height="84" fill="none" stroke="'+C.slate+'" stroke-width="1"/>'+tx2(x0+42,166,labs[k],C.slate,'middle',11)+tx2(x0+42,182,sub[k],k==2?C.green:C.red,'middle',11);}
 return o+tx2(200,52,'same circle, more pixels = sharper',C.navy,'middle',11);});

redo(GCs,['Kerning'],function(){var o='',T=function(x,y,t,c){return '<text x="'+x+'" y="'+y+'" font-size="56" font-weight="800" fill="'+c+'" font-family="Georgia,serif">'+t+'</text>';};
 o+=T(36,120,'A',C.slate)+T(98,120,'V',C.slate)+T(244,120,'A',C.slate)+T(276,120,'V',C.slate);
 o+='<line x1="78" y1="132" x2="98" y2="132" stroke="'+C.red+'" stroke-width="3"/><line x1="78" y1="126" x2="78" y2="138" stroke="'+C.red+'" stroke-width="3"/><line x1="98" y1="126" x2="98" y2="138" stroke="'+C.red+'" stroke-width="3"/>';
 o+='<line x1="276" y1="132" x2="280" y2="132" stroke="'+C.green+'" stroke-width="3"/><line x1="200" y1="46" x2="200" y2="180" stroke="'+C.mut+'" stroke-width="1" stroke-dasharray="4 4"/>';
 return o+tx2(70,62,'before:',C.slate,'middle',11)+tx2(70,76,'gap too big',C.red,'middle',11)+tx2(300,62,'after kerning:',C.blue,'middle',11)+tx2(300,76,'even spacing',C.blue,'middle',11)+tx2(110,160,'the gap',C.red,'middle',12)+tx2(300,150,'adjusts ONE pair',C.slate,'middle',11)+tx2(300,163,'of letters',C.slate,'middle',11);});
redo(GCs,['Keyframe'],function(){var o=ln(50,150,350,150,C.navy,2.4),i;
 for(i=0;i<=10;i++)o+=ln(50+i*30,146,50+i*30,154,C.mut,1.2);
 o+=pg('50,140 58,150 50,160 42,150',C.red,C.navy,1.6)+pg('350,140 358,150 350,160 342,150',C.red,C.navy,1.6);
 var xs=[50,125,200,275,350];
 xs.forEach(function(x,k){var key=(k==0||k==4);o+='<circle cx="'+x+'" cy="'+(100-(k<3?k*0:0))+'" r="'+(key?16:13)+'" fill="'+(key?C.red:'#fecaca')+'" stroke="'+(key?C.navy:C.slate)+'" stroke-width="'+(key?2.4:1.4)+'"'+(key?'':' stroke-dasharray="3 3"')+'/>';});
 o+=ar(70,100,104,100,C.slate,1.6)+ar(146,100,180,100,C.slate,1.6)+ar(221,100,254,100,C.slate,1.6)+ar(296,100,328,100,C.slate,1.6);
 return o+tx2(50,176,'keyframe 1',C.red,'middle',11)+tx2(350,176,'keyframe 2',C.red,'middle',11)+tx2(200,64,'in-between frames made by the software',C.slate,'middle',11)+tx2(200,176,'faint = in-between',C.slate,'middle',10);});

redo(GCs,['Colour picker'],function(){var o='';
 o+='<rect x="40" y="70" width="150" height="90" rx="6" fill="#dbeafe" stroke="'+C.navy+'" stroke-width="2.2"/><circle cx="110" cy="115" r="26" fill="#f97316" stroke="'+C.navy+'" stroke-width="2"/>';
 o+='<g transform="translate(-62,18) rotate(40 190 100)"><rect x="176" y="46" width="14" height="40" rx="4" fill="#94a3b8" stroke="'+C.navy+'" stroke-width="2"/><rect x="172" y="40" width="22" height="9" rx="3" fill="#475569" stroke="'+C.navy+'" stroke-width="2"/><polygon points="176,86 190,86 185,106 181,106" fill="#e2e8f0" stroke="'+C.navy+'" stroke-width="2"/></g>';
 o+=ar(150,112,232,112,C.red,2.4)+'<rect x="240" y="76" width="110" height="72" rx="6" fill="#f97316" stroke="'+C.navy+'" stroke-width="2.2"/>';
 return o+tx2(115,58,'click a colour on the screen',C.slate,'middle',11)+tx2(295,66,'new fill = same colour',C.red,'middle',11)+tx2(200,184,'colour picker (eyedropper) copies a colour',C.blue,'middle',11);});

window.TERMCAP=window.TERMCAP||{};
window.TERMCAP['graphic communication|ascender']=['Ascender = the part of a letter that rises above the x-height (b, d, h, k, l)','Descender = the part that drops below the baseline (g, p, q, y)'];
window.TERMCAP['graphic communication|descender']=['Descender = the part of a letter that drops below the baseline (g, p, q, y)','Ascender = the part that rises above the x-height (b, d, h)'];
window.TERMCAP['graphic communication|typography metrics']=['Typography metrics = the measurements of a typeface: baseline, x-height, cap height, ascender and descender','Cap height = the height of a capital letter'];
window.TERMCAP['practical woodworking|tool rest']=['Tool rest = a support that holds the turning tool steady on a lathe','Tailstock = supports the free end of the wood'];

window.TERMCAP['graphic communication|grid']=['Grid = an invisible set of columns and rows that lines up text and pictures on a page','A column rule is a thin line between columns'];
window.TERMCAP['graphic communication|grid structure']=['Grid structure = the columns and rows that a page layout is built on','A column rule is a thin line between columns'];
window.TERMCAP['graphic communication|horizon line']=['Horizon line = the eye-level line in a perspective drawing, where parallel lines appear to meet','The vanishing point sits on the horizon line'];

window.TERMCAP['graphic communication|leader line']=['Leader line = a thin line with an arrow that joins a note or label to a feature','Dimension line = shows the size between two extension lines'];
window.TERMCAP['graphic communication|extension line']=['Extension line = a thin line from an edge so a dimension can sit outside the shape','Dimension line = shows the size'];
window.TERMCAP['graphic communication|keyframe']=['Keyframe = a main frame that marks an important position at a set time. The software makes the frames in between','Red = keyframes'];

window.TERMCAP['graphic communication|vanishing point']=['Vanishing point = the spot on the horizon line where parallel lines appear to meet','One-point perspective has one vanishing point'];

window.TERMCAP['graphic communication|wall tie']=['Wall tie = a metal strap that joins the two leaves of a cavity wall together','It stops the leaves leaning apart'];

window.TERMCAP['practical metalworking|bending bars']=['Bending bars = two bars that grip sheet metal in a vice so it can be bent along a straight line','Hammer the sheet over the bars to make a sharp fold'];
window.TERMCAP['practical metalworking|filler metal']=['Filler metal = extra metal melted into a joint to join the parts (solder, brazing rod, welding rod)','It melts and fills the gap between the parent metals'];
window.TERMCAP['practical metalworking|cross filing']=['Cross filing = filing with diagonal strokes across the work to remove metal quickly','Then finish with draw filing'];
window.TERMCAP['practical metalworking|draw filing']=['Draw filing = file held across the work and pulled along it to give a smooth finish','Use after cross filing'];

window.TERMCAP['practical metalworking|heat-affected zone']=['Heat-affected zone = the metal beside a weld that was changed by the heat but did not melt','It can become harder or more brittle'];
window.TERMCAP['practical metalworking|mandrel']=['Mandrel = the pin in a blind rivet that is pulled to form the head, then snaps off','The rivet gun pulls it'];
window.TERMCAP['practical metalworking|parent metal']=['Parent metal = the metal being joined (the workpieces), not the filler','In welding it melts; in soldering and brazing it does not'];

window.TERMCAP['practical metalworking|weld penetration']=['Weld penetration = how deep the weld metal goes into the joint','Poor penetration makes a weak weld'];
window.TERMCAP['practical metalworking|tapping drill size']=['Tapping drill size = the drill size used before tapping; a little smaller than the thread size','Look it up in a tapping size chart'];

window.TERMCAP['practical woodworking|hidden detail']=['Hidden detail = a thin dashed line showing edges you cannot see from this view','Compare it with the other line types in the key'];

window.TERMCAP['practical metalworking|compound slide (top slide)']=['Compound slide (top slide) = sits on top of the cross slide and can be set at an angle to cut tapers','Turn the handle to move the tool along the angle'];
window.TERMCAP['practical metalworking|cross slide']=['Cross slide = moves the tool towards or away from the work, at right angles to the lathe bed','It sets the depth of cut when turning'];

window.TERMCAP['graphic communication|scale rule']=['Scale rule = a ruler with special scales (1:2, 1:5, 1:10 ...) so you can read real sizes directly from a scaled drawing','Check which scale you are reading'];
window.TERMCAP['graphic communication|line quality']=['Line quality = lines that are dark, clean and the correct thickness for their type','Thick for outlines, thin for projection and dimension lines'];
window.TERMCAP['graphic communication|line tool']=['Line tool = the CAD tool you use to draw straight lines between points','Set the line type and thickness first'];

redo(PWWs,['Mitre cramp'],function(){
 var N=C.navy,W='#f1d9a8',o='<polygon points="90,100 230,100 206,124 90,124" fill="'+W+'" stroke="'+N+'" stroke-width="2"/>'
 +'<polygon points="230,100 230,166 206,166 206,124" fill="#e8c88a" stroke="'+N+'" stroke-width="2"/>'
 +'<path d="M82 92 H238 V160" fill="none" stroke="'+C.red+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
 +'<line x1="256" y1="76" x2="232" y2="98" stroke="#64748b" stroke-width="5" stroke-linecap="round"/><circle cx="260" cy="72" r="6" fill="#64748b" stroke="'+N+'" stroke-width="1.6"/>';
 return o+tx2(200,56,'holds a mitred corner while glue dries',C.blue)+tx2(120,150,'each piece is cut at 45°',C.blue,'middle',11)+ar(152,142,208,116,C.blue,1.6)+tx2(256,132,'cramp pulls',C.red,'start',11)+tx2(256,146,'the corner shut',C.red,'start',11)+rl(200,182,'two 45° cuts make a 90° corner');});
redo(PWWs,['Spokeshave'],function(){
 var N=C.navy,H='#8a5a22',o='<rect x="110" y="98" width="180" height="16" rx="3" fill="#d9a864" stroke="'+N+'" stroke-width="2"/>'
 +'<rect x="92" y="84" width="24" height="44" rx="6" fill="'+H+'" stroke="'+N+'" stroke-width="2"/><rect x="284" y="84" width="24" height="44" rx="6" fill="'+H+'" stroke="'+N+'" stroke-width="2"/>'
 +'<rect x="190" y="114" width="20" height="8" fill="#94a3b8" stroke="'+N+'" stroke-width="1.8"/>';
 return o+tx2(104,70,'handle',C.blue,'middle',12)+tx2(296,70,'handle',C.blue,'middle',12)+tx2(200,150,'short blade (cutting edge)',C.blue,'middle',12)+ar(200,142,200,124,C.blue,1.6)+rl(200,182,'push or pull to shape curved edges');});

// Contours: irregular closed lines on a map, with a hill profile beside them
function blob(cx,cy,rx,ry,k,rot){var pts=[],n=10,i,a,r;for(i=0;i<n;i++){a=i/n*Math.PI*2;r=1+0.13*Math.sin(a*2+k)+0.09*Math.sin(a*3+k*1.7);pts.push([cx+Math.cos(a)*rx*r*Math.cos(rot||0)-Math.sin(a)*ry*r*Math.sin(rot||0),cy+Math.sin(a)*ry*r*Math.cos(rot||0)+Math.cos(a)*rx*r*Math.sin(rot||0)]);}
 var d='M'+((pts[0][0]+pts[n-1][0])/2).toFixed(1)+' '+((pts[0][1]+pts[n-1][1])/2).toFixed(1),m;for(i=0;i<n;i++){var nx=pts[(i+1)%n];m=[(pts[i][0]+nx[0])/2,(pts[i][1]+nx[1])/2];d+=' Q'+pts[i][0].toFixed(1)+' '+pts[i][1].toFixed(1)+' '+m[0].toFixed(1)+' '+m[1].toFixed(1);}return d+'Z';}
function contoursFig(){var o='',k,N=C.navy,fills=['#ecfccb','#d9f99d','#bef264','#a3e635','#84cc16'],
 cx=[150,143,134,124,114],cy=[122,120,117,114,111],rx=[92,76,58,40,21],ry=[43,36,28,20,11];
 for(k=0;k<5;k++){o+='<path d="'+blob(cx[k],cy[k],rx[k],ry[k],k*0.9+0.5,-0.1)+'" fill="'+fills[k]+'" stroke="#78350f" stroke-width="'+(k%2?1.2:1.9)+'"/>';}
 o+=tx2(cx[0]+rx[0]*0.7,cy[0]+ry[0]*0.45,'50 m',N,'middle',9)+tx2(cx[1]+rx[1]*0.55,cy[1]+ry[1]*0.62,'60 m',N,'middle',9)+tx2(cx[2]+rx[2]*0.45,cy[2]+ry[2]*0.55,'70 m',N,'middle',9)+tx2(cx[3]+rx[3]*0.4,cy[3]+ry[3]*0.5,'80 m',N,'middle',8)+tx2(cx[4],cy[4]+3,'90',N,'middle',8);
 o+='<path d="M268 160 Q276 100 300 88 Q330 92 350 130 Q372 158 396 160 Z" fill="#d9f99d" stroke="#78350f" stroke-width="2"/>';
 o+='<line x1="258" y1="160" x2="398" y2="160" stroke="'+N+'" stroke-width="2"/>'+tx2(330,176,'side view of the same hill',C.slate,'middle',10)+tx2(100,176,'map view',C.slate,'middle',10);
 return o+tx2(60,62,'lines close = steep',C.red,'start',11)+tx2(210,62,'lines far apart = gentle',C.blue,'start',11);}
regGC('Contours','CONTOURS',contoursFig,'Contours = lines on a map joining points of equal height','Lines close together = a steep slope; far apart = a gentle slope');
regGC('Contour line','CONTOURS',contoursFig,'Contours = lines on a map joining points of equal height','Lines close together = a steep slope; far apart = a gentle slope');

// Ball-pein / cross-pein hammers: clear side view (head horizontal, handle below)
function hammer2(kind){return function(){var N=C.navy,S='#cbd5e1',S2='#e2e8f0',o='';
 o+='<path d="M191 106 H209 L212 178 Q200 182 188 178 Z" fill="#d9a864" stroke="'+N+'" stroke-width="2"/>';
 o+='<rect x="92" y="82" width="30" height="22" rx="3" fill="'+S2+'" stroke="'+N+'" stroke-width="2"/><line x1="98" y1="84" x2="98" y2="102" stroke="#94a3b8" stroke-width="1.6"/>';
 o+='<rect x="122" y="76" width="128" height="34" rx="3" fill="'+S+'" stroke="'+N+'" stroke-width="2"/>';
 if(kind==='ball')o+='<path d="M250 82 H268 V104 H250 Z" fill="'+S+'" stroke="'+N+'" stroke-width="2"/><circle cx="284" cy="93" r="15" fill="'+S+'" stroke="'+N+'" stroke-width="2"/><path d="M276 86 Q280 82 286 82" fill="none" stroke="#f8fafc" stroke-width="2" stroke-linecap="round"/>';
 else o+='<path d="M250 76 H262 L322 91 V95 L262 110 H250 Z" fill="'+S+'" stroke="'+N+'" stroke-width="2"/>';
 o+='<rect x="188" y="76" width="24" height="34" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3"/>';
 o+=tx2(107,58,'flat striking face',C.red,'middle',11)+ar(107,64,107,80,C.red,1.8);
 if(kind==='ball')o+=tx2(290,58,'ball (round) end',C.blue,'middle',11)+ar(290,64,290,78,C.blue,1.8);
 else o+=tx2(292,50,'wedge-shaped pein',C.blue,'middle',11)+tx2(292,63,'(edge across the handle)',C.blue,'middle',10)+ar(292,68,292,86,C.blue,1.8);
 return o+tx2(268,150,'wooden handle',C.amber,'start',11)+ar(266,148,214,140,C.amber,1.6)+tx2(110,150,'side view',C.slate,'middle',10);};}
redo(PMWs,['Ball-pein hammer'],hammer2('ball'));redo(PMWs,['Cross-pein hammer'],hammer2('cross'));

// Boolean intersection (clearer): two bars crossing -> only the shared centre block remains
redo(GCs,['Boolean intersection','Intersect operation','Intersect'],function(){var p=iso(110,140,1.05),q=iso(300,140,1.05);
 var o=box(p,-50,50,-14,14,0,26,BLUE)+opq(box(p,-14,14,-50,50,0,26,YEL),0.7)+box(p,-14,14,-14,14,0,26,GRNB)+ar(176,112,224,112,C.red,2.6)+box(q,-14,14,-14,14,0,26,GRNB);
 return o+tx2(110,60,'A (blue) crosses B (yellow)',C.slate,'middle',11)+tx2(110,76,'the green part is shared',C.green,'middle',11)+rl(300,176,'only the shared part stays');});

// ---- Round 2 fixes (20:35): hammers, Boolean intersection, Contours ----
function hammer3(kind){return function(){var N=C.navy,S='#cbd5e1',o='';
 o+='<path d="M189 108 H211 L214 178 Q200 184 186 178 Z" fill="#d9a864" stroke="'+N+'" stroke-width="2"/>';
 var top='M94 85 Q94 83 97 83 H118 Q132 83 148 77 Q200 69 252 77 ',bot=' Q200 121 148 113 Q132 107 118 107 H97 Q94 107 94 105 Z';
 if(kind==='ball')o+='<path d="'+top+'Q264 82 270 86 L270 104 Q264 108 252 113'+bot+'" fill="'+S+'" stroke="'+N+'" stroke-width="2"/><circle cx="287" cy="95" r="15" fill="'+S+'" stroke="'+N+'" stroke-width="2"/><path d="M279 87 Q283 82 290 82" fill="none" stroke="#f8fafc" stroke-width="2" stroke-linecap="round"/>';
 else o+='<path d="'+top+'L318 91 Q321 95 318 99 L252 113'+bot+'" fill="'+S+'" stroke="'+N+'" stroke-width="2"/>';
 o+='<line x1="118" y1="83" x2="118" y2="107" stroke="#94a3b8" stroke-width="1.6"/><circle cx="200" cy="95" r="14" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.6"/>';
 o+=tx2(107,58,'flat striking face',C.red,'middle',11)+ar(107,64,107,80,C.red,1.8);
 if(kind==='ball')o+=tx2(290,58,'ball (round) end',C.blue,'middle',11)+ar(290,64,290,78,C.blue,1.8);
 else o+=tx2(292,50,'wedge-shaped pein',C.blue,'middle',11)+tx2(292,63,'(edge across the handle)',C.blue,'middle',10)+ar(292,68,292,86,C.blue,1.8);
 return o+tx2(268,150,'wooden handle',C.amber,'start',11)+ar(266,148,216,140,C.amber,1.6)+tx2(110,150,'side view',C.slate,'middle',10);};}
redo(PMWs,['Ball-pein hammer'],hammer3('ball'));redo(PMWs,['Cross-pein hammer'],hammer3('cross'));

redo(GCs,['Boolean intersection','Intersect operation','Intersect'],function(){var p=iso(110,142,1.05),q=iso(300,142,1.05),H=26;
 function plus(pp){return box(pp,-50,-14,-14,14,0,H,BLUE)+box(pp,-14,14,-50,-14,0,H,YEL)+box(pp,-14,14,-14,14,0,H,GRNB)+box(pp,-14,14,14,50,0,H,YEL)+box(pp,14,50,-14,14,0,H,BLUE);}
 var o=plus(p)+ar(176,112,224,112,C.red,2.6)+box(q,-14,14,-14,14,0,H,GRNB);
 return o+tx2(110,60,'A (blue) crosses B (yellow)',C.slate,'middle',11)+tx2(110,76,'the green part is shared',C.green,'middle',11)+rl(300,176,'only the shared part stays');});

function ctrBlob(cx,cy,rx,ry,k){return blob(cx,cy,rx,ry,k,0);}
function contoursFig2(){var o='',O='#ea7b2c',G='#e5e7eb',N='#64748b',lbl=function(x,y,t){return '<rect x="'+(x-10)+'" y="'+(y-6)+'" width="20" height="9" fill="#fff"/>'+tx2(x,y+2,t,O,'middle',8);};
 o+='<polygon points="8,150 118,128 196,152 86,176" fill="'+G+'" stroke="'+N+'" stroke-width="1.4"/>';
 o+='<path d="M34 150 Q50 140 62 124 Q78 106 92 88 Q100 72 112 66 Q124 74 130 92 Q140 112 156 126 Q170 140 182 150 Q120 164 34 150Z" fill="#fff" stroke="'+N+'" stroke-width="1.8"/>';
 [[84,96,128,40],[102,82,136,30],[120,66,150,20],[138,52,168,10]].forEach(function(r){o+='<path d="M'+r[1]+' '+r[0]+' Q'+((r[1]+r[2])/2)+' '+(r[0]+7)+' '+r[2]+' '+r[0]+'" fill="none" stroke="'+O+'" stroke-width="1.6"/>'+lbl((r[1]+r[2])/2,r[0]+4,r[3]+' m');});
 o+='<polygon points="206,150 316,128 394,152 284,176" fill="'+G+'" stroke="'+N+'" stroke-width="1.4"/>';
 var cx=[302,298,293,288],cy=[151,150,149,148],rx=[78,58,38,17],ry=[18,14,10,5],h=[10,20,30,40],k;
 for(k=0;k<4;k++){o+='<path d="'+ctrBlob(cx[k],cy[k],rx[k],ry[k],k*1.1+0.4)+'" fill="#fff" fill-opacity="0.55" stroke="'+O+'" stroke-width="1.6"/>';}
 o+=lbl(cx[0]-rx[0]*0.45,cy[0]+ry[0]*0.78,'10 m')+lbl(cx[1]-rx[1]*0.2,cy[1]+ry[1]*0.9,'20 m')+lbl(cx[2]+rx[2]*0.1,cy[2]+ry[2]*0.95,'30 m');
 o+=tx2(288,cy[3]+2,'40',O,'middle',8);
 o+=tx2(100,58,'hill (side view)',C.slate,'middle',10)+tx2(300,58,'contours (view from above)',C.slate,'middle',10);
 o+='<line x1="112" y1="66" x2="288" y2="146" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>';
 return o+tx2(200,182,'lines close together = steep slope',C.red,'middle',10);}
regGC('Contours','CONTOURS',contoursFig2,'Contours = lines on a map joining points of equal height','Lines close together = a steep slope; far apart = a gentle slope');
regGC('Contour line','CONTOURS',contoursFig2,'Contours = lines on a map joining points of equal height','Lines close together = a steep slope; far apart = a gentle slope');

// ---- Round 3 (20:45): Boolean intersection as overlapping plates; larger plan-view contours ----
redo(GCs,['Boolean intersection','Intersect operation','Intersect'],function(){var p=iso(110,138,1.1),q=iso(300,138,1.5),H=20;
 var o=box(p,-44,10,-26,14,0,H,BLUE)+box(p,-10,44,-14,26,0,H,YEL)+box(p,-10,10,-14,14,0,H,GRNB)+ar(176,110,224,110,C.red,2.6)+box(q,-10,10,-14,14,0,H,GRNB);
 return o+tx2(110,60,'A (blue) overlaps B (yellow)',C.slate,'middle',11)+tx2(110,76,'the green part is shared',C.green,'middle',11)+rl(300,176,'only the shared part stays');});
function contoursFig3(){var o='',O='#ea7b2c',G='#eef0f3',N='#64748b',lbl=function(x,y,t){return '<rect x="'+(x-11)+'" y="'+(y-5)+'" width="22" height="10" fill="#fff"/>'+tx2(x,y+3,t,O,'middle',8);};
 o+='<polygon points="8,150 118,128 196,152 86,176" fill="'+G+'" stroke="'+N+'" stroke-width="1.4"/>';
 o+='<path d="M34 150 Q50 140 62 124 Q78 106 92 88 Q100 72 112 66 Q124 74 130 92 Q140 112 156 126 Q170 140 182 150 Q120 164 34 150Z" fill="#fff" stroke="'+N+'" stroke-width="1.8"/>';
 [[84,96,128,40],[102,82,136,30],[120,66,150,20],[138,52,168,10]].forEach(function(r){o+='<path d="M'+r[1]+' '+r[0]+' Q'+((r[1]+r[2])/2)+' '+(r[0]+7)+' '+r[2]+' '+r[0]+'" fill="none" stroke="'+O+'" stroke-width="1.6"/>'+lbl((r[1]+r[2])/2,r[0]+4,r[3]+' m');});
 o+='<rect x="212" y="92" width="182" height="82" fill="'+G+'" stroke="'+N+'" stroke-width="1.4"/>';
 var cx=[300,294,288,282],cy=140,rx=[76,58,40,21],ry=[34,26,18,10],h=[10,20,30,40],k,ends=[];
 for(k=0;k<4;k++){o+='<path d="'+blob(cx[k],cy,rx[k],ry[k],k*1.1+0.4,0)+'" fill="#fff" fill-opacity="0.6" stroke="'+O+'" stroke-width="1.6"/>';var r=1+0.13*Math.sin(k*1.1+0.4)+0.09*Math.sin((k*1.1+0.4)*1.7);ends.push(cx[k]+rx[k]*r);}
 for(k=0;k<3;k++)o+=lbl(ends[k],cy,h[k]+' m');o+=tx2(ends[3]-2,cy+3,'40 m',O,'middle',8);
 o+=tx2(100,58,'hill (side view)',C.slate,'middle',10)+tx2(303,86,'contours (view from above)',C.slate,'middle',10);
 return o+tx2(200,184,'lines close together = steep slope',C.red,'middle',10);}
regGC('Contours','CONTOURS',contoursFig3,'Contours = lines on a map joining points of equal height','Lines close together = a steep slope; far apart = a gentle slope');
regGC('Contour line','CONTOURS',contoursFig3,'Contours = lines on a map joining points of equal height','Lines close together = a steep slope; far apart = a gentle slope');

// ---- Round 3b: thinner plates; staggered contour labels ----
redo(GCs,['Boolean intersection','Intersect operation','Intersect'],function(){var p=iso(110,140,1.1),q=iso(300,140,1.5),H=14;
 var o=box(p,-44,10,-26,14,0,H,BLUE)+box(p,-10,44,-14,26,0,H,YEL)+box(p,-10,10,-14,14,0,H,GRNB)+ar(176,110,224,110,C.red,2.6)+box(q,-10,10,-14,14,0,H,GRNB);
 return o+tx2(110,60,'A (blue) overlaps B (yellow)',C.slate,'middle',11)+tx2(110,76,'the green part is shared',C.green,'middle',11)+rl(300,176,'only the shared part stays');});
function contoursFig4(){var o='',O='#ea7b2c',G='#eef0f3',N='#64748b',lbl=function(x,y,t){return '<rect x="'+(x-11)+'" y="'+(y-5)+'" width="22" height="10" fill="#fff"/>'+tx2(x,y+3,t,O,'middle',8);};
 o+='<polygon points="8,150 118,128 196,152 86,176" fill="'+G+'" stroke="'+N+'" stroke-width="1.4"/>';
 o+='<path d="M34 150 Q50 140 62 124 Q78 106 92 88 Q100 72 112 66 Q124 74 130 92 Q140 112 156 126 Q170 140 182 150 Q120 164 34 150Z" fill="#fff" stroke="'+N+'" stroke-width="1.8"/>';
 [[84,96,128,40],[102,82,136,30],[120,66,150,20],[138,52,168,10]].forEach(function(r){o+='<path d="M'+r[1]+' '+r[0]+' Q'+((r[1]+r[2])/2)+' '+(r[0]+7)+' '+r[2]+' '+r[0]+'" fill="none" stroke="'+O+'" stroke-width="1.6"/>'+lbl((r[1]+r[2])/2,r[0]+4,r[3]+' m');});
 o+='<rect x="212" y="92" width="182" height="82" fill="'+G+'" stroke="'+N+'" stroke-width="1.4"/>';
 var cx=[300,294,288,282],cy=140,rx=[76,58,40,21],ry=[34,26,18,10],k,th=[0.65,-0.5,0.5,0],txt=['10 m','20 m','30 m','40 m'];
 for(k=0;k<4;k++)o+='<path d="'+blob(cx[k],cy,rx[k],ry[k],k*1.1+0.4,0)+'" fill="#fff" fill-opacity="0.6" stroke="'+O+'" stroke-width="1.6"/>';
 for(k=0;k<4;k++){var a=k*1.1+0.4,t=th[k],r=1+0.13*Math.sin(t*2+a)+0.09*Math.sin(t*3+a*1.7);
  // blob() uses angle parameter t in its own formula; approximate point on curve
  var x=cx[k]+Math.cos(t)*rx[k]*r,y=cy+Math.sin(t)*ry[k]*r;o+=lbl(x,y,txt[k]);}
 o+=tx2(100,58,'hill (side view)',C.slate,'middle',10)+tx2(303,86,'contours (view from above)',C.slate,'middle',10);
 return o+tx2(200,184,'lines close together = steep slope',C.red,'middle',10);}
regGC('Contours','CONTOURS',contoursFig4,'Contours = lines on a map joining points of equal height','Lines close together = a steep slope; far apart = a gentle slope');
regGC('Contour line','CONTOURS',contoursFig4,'Contours = lines on a map joining points of equal height','Lines close together = a steep slope; far apart = a gentle slope');

// ---- Round 3c: overlap shown as the shared TOP only (side faces of the shared block are interior, so not drawn) ----
redo(GCs,['Boolean intersection','Intersect operation','Intersect'],function(){var p=iso(110,140,1.1),q=iso(300,140,1.5),H=14;
 var o=box(p,-44,10,-26,14,0,H,BLUE)+box(p,-10,44,-14,26,0,H,YEL)+box(p,-10,10,-14,14,H-0.4,0.4,GRNB)+ar(176,110,224,110,C.red,2.6)+box(q,-10,10,-14,14,0,H,GRNB);
 return o+tx2(110,60,'A (blue) overlaps B (yellow)',C.slate,'middle',11)+tx2(110,76,'the green part is shared',C.green,'middle',11)+rl(300,176,'only the shared part stays');});

// ---- Hammers round 3: realistic proportions (long handle, compact head), drawn at 45 degrees ----
function hammer4(kind){return function(){var N=C.navy,S='#c3ccd8',o='',cx=150,cy=90,g='<g transform="translate('+cx+' '+cy+') rotate(-45)">';
 g+='<path d="M-6 8 H6 L7 60 Q6.5 92 8 120 Q0 127 -8 120 Q-6.5 92 -7 60 Z" fill="#d9a864" stroke="'+N+'" stroke-width="2"/><path d="M2 12 Q3 70 4 118" fill="none" stroke="#b9823a" stroke-width="2.4"/>';
 var hd='M-38 -6 L-36.5 -8 H-27 Q-20 -8 -12 -11.5 H12 ',tl=' H-12 Q-20 8 -27 8 H-36.5 L-38 6 Z';
 if(kind==='ball')g+='<path d="'+hd+'Q20 -9 26 -6 L29 -5 V5 L26 6 Q20 9 12 11.5'+tl+'" fill="'+S+'" stroke="'+N+'" stroke-width="2"/><circle cx="37" cy="0" r="9.5" fill="'+S+'" stroke="'+N+'" stroke-width="2"/><path d="M31 -4 Q34 -8 39 -8" fill="none" stroke="#f8fafc" stroke-width="1.8" stroke-linecap="round"/>';
 else g+='<path d="'+hd+'L45 -2.5 Q48 0 45 2.5 L12 11.5'+tl+'" fill="'+S+'" stroke="'+N+'" stroke-width="2"/>';
 g+='<line x1="-27" y1="-8" x2="-27" y2="8" stroke="#94a3b8" stroke-width="1.6"/><circle cx="0" cy="0" r="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.6"/><path d="M-26 -6.5 Q-19 -6.5 -12 -10 H10" fill="none" stroke="#f8fafc" stroke-width="1.6" stroke-linecap="round"/></g>';
 o=g+tx2(70,152,'flat striking face',C.red,'middle',11)+ar(78,144,120,118,C.red,1.8);
 if(kind==='ball')o+=tx2(262,52,'ball (round) end',C.blue,'start',11)+ar(258,56,190,66,C.blue,1.8);
 else o+=tx2(262,46,'wedge-shaped pein',C.blue,'start',11)+tx2(262,59,'(edge across the handle)',C.blue,'start',10)+ar(258,63,188,64,C.blue,1.8);
 return o+tx2(262,142,'wooden handle',C.amber,'start',11)+ar(258,140,214,148,C.amber,1.8);};}
redo(PMWs,['Ball-pein hammer'],hammer4('ball'));redo(PMWs,['Cross-pein hammer'],hammer4('cross'));
// ===== Round 6: tools and joints redrawn from real tool geometry (flat plan / side views, clean iso for joints) =====
var qN=C.navy,qS1='#c3ccd8',qS2='#94a3b8',qS3='#64748b',qSD='#475569',qW1='#fbeed0',qW2='#e8c387',qW3='#d9a864',qW4='#b9823a',qW5='#8a5a24';
function qR(x,y,w,h,f,rx,sw){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||0)+'" fill="'+f+'" stroke="'+qN+'" stroke-width="'+(sw||2)+'" stroke-linejoin="round"/>';}
function qP(pts,f,sw,dash){return '<polygon points="'+pts.map(function(q){return q[0]+','+q[1];}).join(' ')+'" fill="'+f+'" stroke="'+qN+'" stroke-width="'+(sw||2)+'" stroke-linejoin="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';}
function qD(d,f,sw,dash){return '<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+qN+'" stroke-width="'+(sw||2)+'" stroke-linejoin="round" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';}
function qC(x,y,r,f,sw){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+qN+'" stroke-width="'+(sw||2)+'"/>';}
function qL(x1,y1,x2,y2,c,w,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||qN)+'" stroke-width="'+(w||2)+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';}
function qT(x,y,t,c,a,s){return tx2(x,y,t,c,a||'middle',s||11);}
function qGrain(x,y,w,h,n,c){var o='',i;for(i=1;i<=n;i++)o+=qL(x+3,y+h*i/(n+1),x+w-3,y+h*i/(n+1),c||'#d9b06a',1);return o;}

// ---------- Hacksaw and junior hacksaw (side view, teeth point away from the handle) ----------
function hacksawQ(small){return function(){var o='',y=small?136:138,x0=small?100:92,x1=small?316:322,fy=small?88:84,i,h;
 // blade
 o+=qR(x0,y-3,x1-x0,6,'#e2e8f0',1,1.6);
 for(i=x0+8;i<x1-8;i+=6)o+=qP([[i,y+3],[i+6,y+3],[i+6,y+8]],qS2,1);
 if(small){
  // spring-steel bow frame, handle in line with the blade
  o+=qD('M'+(x0-6)+' '+y+' L'+(x0+8)+' '+fy+' L'+(x1-10)+' '+fy+' L'+(x1+4)+' '+y,null,5)+qD('M'+(x0-6)+' '+y+' L'+(x0+8)+' '+fy+' L'+(x1-10)+' '+fy+' L'+(x1+4)+' '+y,null,2.4).replace(qN,'#cbd5e1');
  o+=qR(x0-56,y-9,52,18,qW3,9,2)+qL(x0-50,y-3,x0-12,y-3,qW4,1.6)+qL(x0-50,y+3,x0-12,y+3,qW4,1.6);
 }else{
  // tubular frame, pistol-grip handle
  var d='M'+(x1)+' '+y+' L'+x1+' '+fy+' L'+(x0+22)+' '+fy;
  o+=qD(d,null,9)+qD(d,null,5.4).replace(qN,'#cbd5e1');
  h=[[x0+30,fy-8],[x0-14,fy-8],[x0-36,fy+8],[x0-40,y+10],[x0-22,y+16],[x0-4,y+8],[x0+6,fy+18],[x0+30,fy+10]];
  o+=qP(h,qW3,2)+qL(x0-30,fy+22,x0-26,y+8,qW4,1.6)+qL(x0-18,fy+14,x0-12,y+4,qW4,1.6);
  o+=qR(x1-5,(fy+y)/2-6,10,12,'#94a3b8',2);
 }
 o+=qC(x0,y,3.4,'#94a3b8',1.6)+qC(x1,y,3.4,'#94a3b8',1.6);
 return o+qT(196,60,'frame',C.blue)+ar(196,65,196,fy-8,C.blue,1.6)+(small?qT(60,98,'handle',C.amber)+ar(66,104,x0-24,y-10,C.amber,1.6):qT(46,62,'handle',C.amber)+ar(52,68,x0-30,fy+22,C.amber,1.6))
  +qT(196,180,'blade',C.slate)+ar(196,172,196,y+13,C.slate,1.6)+rl(200,198,'teeth point away from the handle');};}
redo(PMWs,['Hacksaw'],hacksawQ(false));redo(PMWs,['Junior hacksaw'],hacksawQ(true));

// ---------- Coping saw ----------
redo(PWWs,['Coping saw'],function(){var o='',y=134,x0=150,x1=326,fy=72,i;
 o+=qR(x0,y-2,x1-x0,4,'#e2e8f0',1,1.4);
 for(i=x0+6;i<x1-6;i+=5)o+=qP([[i,y+2],[i+5,y+2],[i,y+6]],qS2,0.8);
 var d='M'+x0+' '+y+' L'+x0+' '+(fy+14)+' Q'+x0+' '+fy+' '+(x0+14)+' '+fy+' L'+(x1-14)+' '+fy+' Q'+x1+' '+fy+' '+x1+' '+(fy+14)+' L'+x1+' '+y;
 o+=qD(d,null,7)+qD(d,null,3.6).replace(qN,'#94a3b8');
 o+=qR(x0-84,y-11,70,22,qW3,10,2)+qR(x0-16,y-5,16,10,qS2,2,1.8)+qL(x0-76,y-4,x0-24,y-4,qW4,1.4)+qL(x0-76,y+4,x0-24,y+4,qW4,1.4);
 o+=qC(x0,y,5,'#e2e8f0',1.8)+qC(x1,y,5,'#e2e8f0',1.8);
 return o+qT(236,52,'springy frame',C.blue)+ar(236,57,236,fy-6,C.blue,1.6)+qT(86,100,'handle',C.amber)+ar(86,106,96,y-14,C.amber,1.6)
  +qT(236,166,'thin blade cuts curves',C.red,'middle',12)+ar(236,158,236,y+10,C.red,1.6);});

// ---------- Die (button die) and die stock, plan views ----------
function dieStar(cx,cy,r1,r2,n){var pts=[],i;for(i=0;i<n*2;i++){var a=Math.PI*i/n,r=i%2?r1:r2;pts.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}return pts;}
redo(PMWs,['Die'],function(){var o='',cx=110,cy=112;
 o+=qC(cx,cy,42,qS1,2.2)+qC(cx,cy,34,'#d5dce6',1.4);
 o+=qR(cx+8,cy-3,36,6,'#475569',0,1.4);
 [200,320,80].forEach(function(a){var r=a*Math.PI/180;o+=qC(cx+38*Math.cos(r),cy+38*Math.sin(r),4,'#64748b',1.6);});
 o+=qP(dieStar(cx,cy,12,17,10),'#475569',1.6)+qC(cx,cy,10,'#f8fafc',1.4);
 // threaded rod (side view)
 var rx=232,ry=112;
 o+=qR(rx,ry-14,132,28,'#e2e8f0',3,2);
 for(var i=0;i<10;i++)o+=qL(rx+10+i*8,ry-14,rx+16+i*8,ry+14,qSD,1.5);
 o+=qL(rx+98,ry-14,rx+98,ry+14,qN,1.6)+qP([[rx+98,ry-14],[rx+132,ry-14],[rx+132,ry+14],[rx+98,ry+14]],'#f1f5f9',1.6);
 o+=ar(rx-18,ry,rx-2,ry,C.green,2.4)+ar(cx+54,cy,rx-22,ry,C.slate,1.6);
 return o+qT(110,58,'round die (top view)',C.blue,'middle',11)+qT(300,58,'rod gets an',C.green)+qT(300,72,'external thread',C.green)+qT(110,176,'the hole in the die is threaded',C.slate,'middle',11)+qT(300,150,'threaded rod',C.slate,'middle',10);});
redo(PMWs,['Die stock'],function(){var o='',cx=200,cy=112;
 // handles
 o+=qR(38,cy-7,128,14,'#8795a8',7,2)+qR(234,cy-7,128,14,'#8795a8',7,2);
 for(var i=0;i<6;i++){o+=qL(50+i*8,cy-5,50+i*8,cy+5,qSD,1.2)+qL(300+i*8,cy-5,300+i*8,cy+5,qSD,1.2);}
 // body, die, rod
 o+=qC(cx,cy,40,'#a3afc0',2.2)+qC(cx,cy,28,qS1,1.6)+qP(dieStar(cx,cy,10,14,10),'#475569',1.5)+qC(cx,cy,7.5,'#f1f5f9',1.5);
 [[cx,cy-46],[cx,cy+46],[cx-43,cy-16]].forEach(function(s){o+=qC(s[0],s[1],4,'#64748b',1.6);});
 return o+qT(100,70,'die stock (handles)',C.blue,'middle',11)+qT(318,70,'rod passes through',C.green)+qT(318,84,'and gets a thread',C.green)+ar(cx+10,cy-14,cx+34,cy-40,C.green,1.4)+qT(200,176,'the die sits in the stock: turn both handles',C.slate,'middle',11);});

// ---------- Micrometer (side view) ----------
redo(PMWs,['Micrometer'],function(){var o='',ay=118,i;
 // frame (arc at the top)
 var d='M150 '+ay+' L150 86 Q150 66 170 66 L238 66 Q258 66 258 86 L258 '+ay;
 o+=qD(d,null,14)+qD(d,null,9).replace(qN,'#8795a8');
 // anvil and spindle with the work between
 o+=qR(150,ay-6,26,12,qS1,1,1.8)+qR(206,ay-5,52,10,'#e2e8f0',1,1.8)+qR(182,ay-9,18,18,qW3,2,1.8);
 // sleeve (barrel) with scale, thimble, ratchet
 o+=qR(258,ay-12,62,24,'#d5dce6',2,2)+qL(258,ay,320,ay,qN,1.4);
 for(i=0;i<9;i++)o+=qL(264+i*6,ay,264+i*6,ay+(i%2?5:9),qN,1.2);
 o+=qR(298,ay-16,52,32,qS1,4,2);for(i=0;i<8;i++)o+=qL(304+i*6,ay-16,304+i*6,ay-9,qN,1.2);
 o+=qR(350,ay-11,26,22,'#8795a8',4,2)+qL(356,ay-8,356,ay+8,qSD,1.2)+qL(362,ay-8,362,ay+8,qSD,1.2)+qL(368,ay-8,368,ay+8,qSD,1.2);
 return o+qT(166,52,'anvil',C.blue)+ar(166,57,166,ay-8,C.blue,1.6)+qT(228,92,'spindle',C.blue)+ar(228,97,228,ay-7,C.blue,1.6)+qT(330,64,'thimble + scale',C.blue)+ar(326,69,326,ay-18,C.blue,1.6)
  +qT(120,160,'work (tiny gap)',C.amber)+ar(130,152,184,ay+10,C.amber,1.6)+rl(290,166,'measures to 0.01 mm');});

// ---------- Pillar drill (side view) shared by metalwork and woodwork ----------
function pillarQ(){var o='',i;
 o+=qR(96,168,168,12,'#64748b',3,2);                       // base
 o+=qR(138,92,18,78,'#cbd5e1',2,2)+qL(146,94,146,168,'#f1f5f9',2);   // column
 o+=qR(120,148,150,8,'#94a3b8',2,2)+qR(134,142,30,20,'#64748b',3,2)+qC(166,152,5,C.red,1.6);        // table + collar + lock
 o+=qR(188,138,56,10,qW3,1,1.8);                              // workpiece
 o+=qR(120,80,112,26,'#64748b',5,2);                          // head
 o+=qR(124,50,66,32,'#22c55e',6,2)+qR(130,56,54,6,'#86efac',2,1);   // motor
 o+=qR(208,106,14,10,'#94a3b8',1,1.8)+qP([[204,116],[226,116],[222,130],[208,130]],'#475569',1.8)+qR(213,130,4,9,qS1,0,1.4); // quill, chuck, bit
 o+=qL(232,94,276,68,qSD,5)+qL(232,94,270,118,qSD,5)+qC(278,66,6,C.red,1.8)+qC(272,120,6,C.red,1.8);   // feed lever
 return o+qT(72,60,'motor',C.blue)+ar(86,60,120,62,C.blue,1.6)+qT(66,126,'column',C.blue)+ar(84,126,136,126,C.blue,1.6)
  +qT(332,150,'chuck + drill bit',C.blue,'middle',11)+ar(290,146,232,124,C.blue,1.6)+rl(336,60,'hand-lever feed')+ar(340,66,296,70,C.red,1.6)+qT(62,160,'table (moves',C.amber,'middle',10)+qT(62,172,'up and down)',C.amber,'middle',10)+ar(94,158,124,152,C.amber,1.6);}
redo(PMWs,['Pillar drill'],pillarQ);redo(PWWs,['Pillar drill'],pillarQ);

// ---------- Guillotine (side view) ----------
redo(PMWs,['Guillotine'],function(){var o='';
 o+='<g transform="translate(0 -14)">';
 o+=qR(60,140,210,24,'#94a3b8',2,2)+qR(60,164,210,8,'#64748b',1,2);              // bed
 o+=qR(50,134,222,6,'#e2e8f0',0,1.6);                                             // sheet
 o+=qR(266,128,14,40,'#475569',1,2);                                              // fixed lower blade
 o+=qP([[254,82],[274,82],[274,134],[254,124]],'#cbd5e1',2);                       // moving upper blade
 o+=qR(274,74,76,18,'#64748b',2,2)+qC(348,83,8,'#cbd5e1',2)+qC(348,83,3,qN,1);     // arm + pivot
 o+=qL(348,83,386,40,qSD,7)+qC(388,38,8,C.red,2);                                  // lever
 o+=qR(282,150,46,22,'#475569',2,2);
 o+='</g>';
 return o+qT(236,52,'blade shears the sheet',C.blue)+ar(236,57,262,82,C.blue,1.6)+qT(360,108,'pull the lever',C.slate,'middle',10)+qT(360,120,'down',C.slate,'middle',10)+ar(388,62,388,98,C.red,2.2)
  +qT(120,108,'sheet metal',C.slate,'middle',11)+ar(120,113,120,122,C.slate,1.4)+rl(150,182,'keep fingers clear')+qT(300,176,'danger zone',C.red,'middle',10)+ar(300,168,270,146,C.red,1.4);});

// ---------- Belt sander and disc sander ----------
redo(PWWs,['Belt sander'],function(){var o='',i,cx0=146,cx1=272,cy=134,r=16;
 o+='<g transform="translate(-36 -44) scale(1.15)">';
 o+=qR(118,158,180,20,'#475569',3,2)+qR(130,150,12,10,'#64748b',1,1.8)+qR(276,150,12,10,'#64748b',1,1.8);
 var belt='M'+cx0+' '+(cy-r)+' L'+cx1+' '+(cy-r)+' A'+r+' '+r+' 0 0 1 '+cx1+' '+(cy+r)+' L'+cx0+' '+(cy+r)+' A'+r+' '+r+' 0 0 1 '+cx0+' '+(cy-r)+' Z';
 o+=qD(belt,'#f1f5f9',2)+qD(belt,null,7).replace(qN,'#c9a368')+qD(belt,null,1.4);
 for(i=0;i<22;i++)o+='<circle cx="'+(cx0+i*6)+'" cy="'+(cy-r-3.5)+'" r="0.9" fill="'+qN+'"/>';
 o+=qC(cx0,cy,10,'#94a3b8',2)+qC(cx1,cy,10,'#94a3b8',2)+qC(cx0,cy,2.5,qN,1)+qC(cx1,cy,2.5,qN,1);
 o+=qR(196,96,52,20,qW2,2,2)+qGrain(196,96,52,20,2,'#b9823a');
 o+='</g>';
 o+=ar(236,44,236,62,C.red,2.4)+ar(142,88,176,88,C.blue,2.2);
 return o+qT(104,58,'moving abrasive belt',C.blue)+ar(118,64,136,88,C.blue,1.6)+qT(330,64,'press the wood',C.slate,'middle',10)+qT(330,76,'on the moving belt',C.slate,'middle',10)+rl(200,184,'sands and shapes wood quickly');});
redo(PWWs,['Disc sander'],function(){var o='',cx=190,cy=108;
 o+=qR(150,146,80,28,'#475569',3,2);
 o+=qC(cx,cy,48,'#94a3b8',2)+qC(cx,cy,43,'#facc15',2)+qC(cx,cy,30,'#fbbf24',0.8)+qC(cx,cy,16,'#f59e0b',0.8)+qC(cx,cy,5,'#64748b',1.6);
 o+=qP([[122,130],[258,130],[280,150],[100,150]],'#cbd5e1',2)+qR(100,150,180,7,'#64748b',1,2);
 o+=qR(164,114,40,16,qW2,2,2)+qGrain(164,114,40,16,1,'#b9823a');
 o+='<path d="M223.4 66.2 A52 52 0 0 1 235 132" fill="none" stroke="'+C.red+'" stroke-width="2.8"/>'+qP([[240,132.2],[233,128.2],[232,139]],C.red,0);
 return o+qT(96,60,'round abrasive disc',C.blue)+ar(120,66,152,84,C.blue,1.6)+rl(200,184,'sands and shapes wood quickly')+qT(330,96,'disc spins:',C.red,'middle',10)+qT(330,108,'work goes on the',C.red,'middle',10)+qT(330,120,'side moving down',C.red,'middle',10)+ar(290,112,244,112,C.red,1.4)+qT(62,142,'table',C.slate,'middle',10);});

// ---------- Bench vice (plan view) ----------
redo(PWWs,['Bench vice'],function(){var o='',i;
 o+=qR(30,62,100,100,qW3,0,2)+qGrain(30,62,100,100,4,'#b9823a')+qT(76,176,'bench top',C.slate,'middle',10);
 o+=qR(130,62,20,100,'#64748b',2,2)+qC(140,78,3,'#cbd5e1',1.4)+qC(140,146,3,'#cbd5e1',1.4);
 o+=qR(150,84,46,56,qW2,0,2)+qL(160,92,186,92,'#b9823a',1)+qL(160,112,186,112,'#b9823a',1)+qL(160,132,186,132,'#b9823a',1);
 o+=qR(196,62,20,100,'#475569',2,2);
 o+=qR(150,70,66,5,'#94a3b8',1,1.6)+qR(150,146,66,5,'#94a3b8',1,1.6);
 o+=qR(216,108,86,8,'#cbd5e1',1,2);for(i=0;i<9;i++)o+=qL(222+i*9,108,226+i*9,116,qSD,1.2);
 o+=qR(298,84,10,56,'#475569',3,2);
 o+=ar(336,124,312,124,C.red,2.2);
 return o+qT(140,54,'fixed jaw',C.blue)+qT(210,54,'moving jaw',C.blue)+qT(320,90,'handle turns',C.red,'start',11)+qT(320,104,'the screw',C.red,'start',11)+qT(262,176,'wood held between the jaws',C.amber,'middle',11)+ar(230,166,176,142,C.amber,1.5);});

// ---------- Block plane (side view) ----------
redo(PWWs,['Block plane'],function(){var o='';
 o+=qP([[84,150],[84,138],[96,124],[238,124],[262,114],[298,114],[320,128],[320,150]],'#94a3b8',2.2);
 o+=qR(84,148,234,4,'#475569',0,1.8);
 o+=qP([[121,150],[131,150],[131,143],[121,143]],'#f8fafc',1.6);
 o+=qP([[252,112],[260,112],[130,147],[125,146]],'#e2e8f0',1.8)+qP([[125,146],[130,147],[128,153],[123,150]],qS3,1.4);
 o+=qD('M196 126 Q220 104 262 110 L268 118 L212 126 Z','#cbd5e1',1.8);
 o+=qC(302,116,8,'#64748b',1.8)+qC(302,116,3,'#cbd5e1',1);
 o+=qD('M96 124 Q96 102 112 102 Q128 102 128 124 Z',C.red,2).replace('fill="'+C.red+'"','fill="#ef4444"');
 return o+qT(190,64,'blade',C.red,'middle',12)+ar(186,70,180,128,C.red,1.8)+qT(332,92,'grip',C.blue,'middle',12)+ar(322,98,278,120,C.blue,1.8)
  +qT(190,176,'sole (flat base)',C.slate,'middle',11)+ar(190,166,190,154,C.slate,1.6)+qT(66,88,'toe (front)',C.slate,'middle',10)+ar(76,94,94,118,C.slate,1.4);});

// ---------- Marking gauge and mortise gauge (plan views) ----------
function gaugePlan(two){return function(){var o='',ex=188;
 o+=qR(60,66,280,66,qW1,0,2)+qGrain(60,66,280,66,3,'#e2c68e');
 o+=qR(150,132,76,28,qW4,3,2)+qL(150,134,226,134,'#fde68a',3)+qC(ex,148,5,'#cbd5e1',1.6);   // stock with brass face and thumbscrew
 o+=qR(ex-3,86,6,48,'#94a3b8',1,1.6);                                          // stem
 if(two){o+=qR(ex-5,84,10,16,'#475569',1,1.4)+qC(ex,92,2.6,'#fde047',1.2)+qC(ex,106,2.6,'#fde047',1.2);o+=qL(80,92,ex-4,92,C.red,2.6)+qL(80,106,ex-4,106,C.red,2.6)+qC(ex+12,100,4.5,'#cbd5e1',1.6);}
 else{o+=qC(ex,92,2.8,'#fde047',1.2);o+=qL(80,92,ex-4,92,C.red,2.8);}
 o+=ar(300,150,262,134,C.amber,0);
 return o+qT(120,56,'stock presses on the edge',C.amber,'middle',11)+ar(130,60,172,128,C.amber,1.6)+qT(300,56,two?'2 pins':'1 pin',C.blue,'middle',11)+ar(290,62,ex+8,two?98:90,C.blue,1.6)
  +rl(130,176,two?'marks both lines of a mortise':'line parallel to the edge')+qT(300,176,'board edge',C.slate,'middle',10)+ar(296,166,270,133,C.slate,1.4);};}
redo(PWWs,['Marking gauge'],gaugePlan(false));redo(PWWs,['Mortise gauge'],gaugePlan(true));

// ---------- Marking knife ----------
redo(PWWs,['Marking knife'],function(){var o='',g;
 o+=qR(70,148,250,22,qW2,2,2)+qL(250,148,250,156,qN,2.4)+qL(250,148,244,142,qN,0);
 g='<g transform="translate(250 148) rotate(28)">'
  +qP([[-96,-6],[-6,-2],[0,0],[-96,6]],'#e2e8f0',1.8)+qP([[-96,-6],[-6,-2],[0,0],[-60,0]],'#cbd5e1',1)
  +qR(-110,-9,16,18,qS2,2,1.8)+qP([[-160,-10],[-112,-8],[-112,8],[-160,10]],qW3,2)+qL(-156,-4,-118,-4,qW4,1.4)+qL(-156,4,-118,4,qW4,1.4)+'</g>';
 o+=g+qC(340,102,28,'#fff',2)+qP([[318,102],[338,102],[340,114],[342,102],[362,102],[362,120],[318,120]],qW2,1.6)+qL(318,102,336,102,qN,1.6)+qL(344,102,362,102,qN,1.6);
 return o+qT(250,56,'cuts a fine line for sawing and chiselling',C.blue,'middle',11)+qT(340,142,'enlarged:',C.slate,'middle',9)+qT(340,153,'thin V-cut',C.slate,'middle',9)+rl(190,184,'knife line is more accurate than pencil');});

// ---------- Mortise chisel ----------
redo(PWWs,['Mortise chisel'],function(){var o='';
 o+='<g transform="translate(-30 18)">';
 o+=qP([[78,104],[158,100],[158,128],[78,124]],qW3,2)+qR(70,102,10,24,qS3,2,2)+qL(90,108,150,106,qW4,1.4)+qL(90,118,150,118,qW4,1.4);
 o+=qR(158,102,10,24,qS3,2,2);
 o+=qP([[168,105],[290,106],[318,118],[290,124],[168,126]],'#e2e8f0',2)+qP([[290,106],[318,118],[290,124]],qS2,1.6);
 o+='</g>';
 o+=qR(334,66,34,34,'#e2e8f0',2,2)+qT(351,114,'blade section:',C.slate,'middle',9)+qT(351,125,'nearly square',C.slate,'middle',9);
 return o+qT(84,86,'handle',C.blue)+ar(84,92,90,118,C.blue,1.6)+rl(218,86,'thick, strong blade')+ar(218,92,218,120,C.red,1.6)+qT(200,176,'built to be hit with a mallet to cut deep slots',C.slate,'middle',11);});

// ---------- Try square (plan view) ----------
redo(PWWs,['Try square'],function(){var o='';
 o+=qR(60,70,280,70,qW1,0,2)+qGrain(60,70,280,70,3,'#e2c68e');
 o+=qR(118,140,100,22,qW5,2,2)+qR(124,76,10,66,'#cbd5e1',1,2)+qL(134,68,134,140,C.red,2.8);
 o+=qP([[134,140],[148,140],[148,127],[141,127],[141,133],[134,133]],'#fee2e2',1.4);
 return o+qT(86,58,'blade',C.blue)+ar(98,64,122,84,C.blue,1.6)+rl(262,104,'line at 90°')+ar(236,102,140,102,C.red,1.6)+qT(292,176,'stock (handle) against the edge',C.amber,'middle',11)+ar(232,168,214,156,C.amber,1.6)+qT(66,176,'board',C.slate,'middle',10);});

// ---------- Sliding bevel (plan view) ----------
redo(PWWs,['Sliding bevel'],function(){var o='',pv=[212,130];
 o+=qR(60,134,300,34,qW1,0,2)+qGrain(60,134,300,34,2,'#e2c68e');
 o+=qR(100,112,112,22,qW4,2,2)+qL(108,120,206,120,'#8a5a24',1.2);
 o+='<g transform="translate('+pv[0]+' '+pv[1]+') rotate(-34)">'+qR(-4,-4,110,8,'#cbd5e1',1,1.8)+'</g>';
 o+='<g transform="translate('+pv[0]+' '+pv[1]+') rotate(-70)">'+qR(-4,-4,110,8,'rgba(203,213,225,0.35)',1,1.2).replace('stroke-width="1.2"','stroke-width="1.2" stroke-dasharray="4 4"')+'</g>';
 o+=qC(pv[0],pv[1],8,'#64748b',2)+qC(pv[0],pv[1],3,'#cbd5e1',1.2);
 o+='<path d="M262 122 A52 52 0 0 0 253 98" fill="none" stroke="'+C.red+'" stroke-width="2.2"/>';
 return o+qT(120,62,'stock (wooden handle)',C.amber,'middle',11)+ar(130,68,148,110,C.amber,1.6)+qT(344,84,'blade swings',C.blue,'middle',11)+qT(344,97,'to any angle',C.blue,'middle',11)+ar(322,100,280,106,C.blue,1.6)
  +rl(250,186,'locks to copy the angle')+ar(236,176,216,140,C.red,1.6);});

// ---------- Spokeshave (front view, looking at the cutting edge) ----------
redo(PWWs,['Spokeshave'],function(){var o='';
 o+=qR(52,106,78,24,qW3,11,2)+qR(270,106,78,24,qW3,11,2)+qL(62,114,122,114,qW4,1.2)+qL(62,122,122,122,qW4,1.2)+qL(278,114,338,114,qW4,1.2)+qL(278,122,338,122,qW4,1.2);
 o+=qR(128,100,144,34,'#94a3b8',5,2)+qR(176,82,48,20,'#64748b',6,2)+qC(200,92,4,'#cbd5e1',1.4)+qC(148,117,5,qS3,1.6)+qC(252,117,5,qS3,1.6);
 o+=qR(168,134,64,7,'#e2e8f0',0,1.8)+qL(168,141,232,141,qS3,2);
 return o+qT(92,92,'handle',C.blue)+qT(308,92,'handle',C.blue)+qT(200,166,'short blade (cutting edge)',C.blue)+ar(200,158,200,146,C.blue,1.8)+rl(200,184,'push or pull to shape curved edges')+qT(200,62,'seen from the front',C.slate,'middle',10);});

// ---------- Sash cramp (side view) ----------
redo(PWWs,['Sash cramp'],function(){var o='';
 o+=qR(50,138,310,12,'#94a3b8',1,2)+qL(50,140,360,140,'#e2e8f0',2);
 o+=qR(104,126,8,12,'#475569',1,1.6);                                          // locking pin
 o+=qR(120,104,166,34,qW2,0,2)+qL(120,121,286,121,'#b9823a',2.2)+qT(204,92,'glued boards',C.slate,'middle',10);
 o+=qR(96,90,24,60,'#dc2626',2,2);                                              // sliding head
 o+=qR(318,90,24,60,'#dc2626',2,2)+qR(286,110,32,8,'#cbd5e1',1,1.8)+qR(282,98,8,32,'#94a3b8',1,1.8)+qR(342,116,20,8,'#cbd5e1',1,1.8)+qR(356,100,8,40,'#475569',3,2);
 return o+qT(108,70,'sliding head',C.blue)+ar(108,76,108,88,C.blue,1.6)+qT(330,70,'fixed head',C.blue)+ar(330,76,330,88,C.blue,1.6)+rl(204,176,'long bar holds wide work while glue dries')+qT(60,126,'bar',C.slate,'middle',10);});

// ---------- Rubbed joint ----------
redo(PWWs,['Rubbed joint'],function(){var p=iso(178,118,1.0),o='';
 o+=box(p,-52,52,-34,-1.5,0,12,WL)+box(p,-52,52,-1.5,1.5,0,12,CY)+box(p,-42,62,1.5,34,0,12,WD);
 var a=p(-30,0,18),b=p(50,0,18);
 o+=ar(a[0],a[1],b[0],b[1],C.red,2.6)+ar(b[0]-8,b[1]+4.6,a[0]-8,a[1]+4.6,C.red,2.6);
 return o+rl(190,60,'glue on the edges, then rub')+qT(190,182,'two boards slid together until the glue grips',C.slate,'middle',11)+qT(330,84,'glue line',C.amber,'middle',11)+ar(310,96,p(30,0,10)[0]+10,p(30,0,10)[1],C.amber,1.5);});

// ---------- Kerf (plan view) ----------
redo(PWWs,['Kerf'],function(){var o='';
 o+=qR(70,76,134,70,qW1,0,2)+qR(214,76,116,70,qW1,0,2)+qR(204,76,10,70,'#5b3a14',0,1.6);
 o+=qL(204,70,204,152,C.red,1.8,'4 3');
 o+=qL(204,160,214,160,C.blue,2)+qL(204,154,204,166,C.blue,1.6)+qL(214,154,214,166,C.blue,1.6);
 return o+qT(200,58,'kerf = the slot the saw blade removes',C.blue)+qT(138,114,'keep',C.green,'middle',12)+qT(272,114,'waste',C.slate,'middle',12)+qT(80,160,'pencil line',C.red,'middle',10)+ar(110,152,200,140,C.red,1.4)+qT(268,164,'width of the slot',C.blue,'middle',10)+rl(200,184,'cut on the waste side of the line');});

// ---------- Dovetail joints (flat layout of the two boards) ----------
function dtTail(x,y,len,w){return qP([[x,y],[x+len*0.6,y],[x+len*0.6,y+w*0.34],[x+len,y+w*0.18],[x+len,y+w*0.82],[x+len*0.6,y+w*0.66],[x+len*0.6,y+w],[x,y+w]],qW1,2);}
function dtLayout(lapped){var o='',x=60,y=72,i;
 // tail board (light): three tails wider at the tip, pointing right
 o+=qR(60,70,52,100,qW1,0,2);
 for(i=0;i<3;i++){var ty=70+i*34;o+=qP([[112,ty+4],[148,ty-2],[148,ty+30],[112,ty+24]],qW1,2);}
 // pin board (dark): sockets matching the tails
 var px=lapped?248:238;
 o+=qR(px,70,lapped?100:86,100,qW3,0,2);
 for(i=0;i<3;i++){var sy=70+i*34;o+=qP([[px,sy+4],[px+36,sy-2],[px+36,sy+30],[px,sy+24]],'#8a5a24',1.6);}
 if(lapped)o+=qR(px+60,70,40,100,'#b9823a',0,2)+qT(374,126,'lap',C.red,'middle',11)+qT(374,140,'(covers',C.red,'middle',10)+qT(374,152,'the tails)',C.red,'middle',10)+ar(366,118,px+104,112,C.red,1.6);
 o+=ar(190,122,226,122,C.red,2.6);
 return o;}
redo(PWWs,['Pin and tail (dovetail joint)'],function(){return dtLayout(false)+qT(86,58,'tail board (light)',C.slate)+qT(300,58,'pin board (dark)',C.amber)+rl(200,180,'wedge-shaped tails lock the corner');});
redo(PWWs,['Lapped dovetail'],function(){return dtLayout(true)+qT(86,58,'tail board (light)',C.slate)+qT(300,58,'pin board (dark)',C.amber)+rl(200,180,'a lap covers the front: tails do not show');});
redo(PWWs,['Dovetail halving'],function(){var o='';
 o+=qP([[50,84],[150,84],[150,108],[206,92],[206,148],[150,132],[150,156],[50,156]],qW1,2);
 o+=qR(244,84,106,72,qW3,0,2)+qP([[244,108],[306,92],[306,148],[244,132]],'#8a5a24',1.8);
 o+=ar(210,120,236,120,C.red,2.4);
 return o+qT(120,66,'tail (wider at the end)',C.slate)+qT(300,66,'socket cut to match',C.amber)+rl(200,184,'tail slides in and locks')+qT(200,166,'(each piece is cut half-depth)',C.slate,'middle',10);});

// ---------- Cross halving joint ----------
redo(PWWs,['Cross halving joint'],function(){var o='',p1=iso(100,152,1.0),p2=iso(300,140,1.05);
 o+=box(p1,-52,-9,-9,9,0,16,WL)+box(p1,-9,9,-9,9,0,8,WL)+box(p1,9,52,-9,9,0,16,WL);
 o+=box(p1,-9,9,-52,-9,42,16,WD)+box(p1,-9,9,-9,9,50,8,WD)+box(p1,-9,9,9,52,42,16,WD);
 o+=box(p2,-52,-9,-9,9,0,16,WL)+box(p2,-9,9,-52,-9,0,16,WD)+box(p2,-9,9,-9,9,0,8,WL)+box(p2,-9,9,-9,9,8,8,WD)+box(p2,9,52,-9,9,0,16,WL)+box(p2,-9,9,9,52,0,16,WD);
 o+=ar(178,116,226,116,C.red,2.4);
 return o+qT(100,58,'each bar has half cut away',C.slate)+qT(100,184,'before',C.slate)+qT(300,58,'after: top is flush',C.green)+qT(300,184,'after',C.slate);});

// ---------- Haunch / haunched mortise and tenon ----------
redo(PWWs,['Haunch','Haunched mortise and tenon'],function(){var p=iso(124,142,1.0),o='';
 o+=box(p,-14,14,-14,14,0,84,WL);
 o+=pg(P([p(14,-6,30),p(14,6,30),p(14,6,62),p(14,-6,62)]),'#5b3a14',C.navy,1.8);
 o+=box(p,40,76,-6,6,36,26,WD)+box(p,60,76,-6,6,62,9,WD)+box(p,76,124,-14,14,30,44,WD);
 var mo=p(14,0,48),te=p(44,6,50),hp=p(68,0,67),rb=p(110,14,46);
 return o+qT(250,56,'mortise (slot)',C.blue)+ar(226,60,mo[0]+4,mo[1]-6,C.blue,1.6)+rl(330,84,'haunch (small step)')+ar(300,88,hp[0]+4,hp[1]-2,C.red,1.8)
  +qT(336,128,'tenon',C.blue,'middle',12)+ar(318,128,te[0]+14,te[1],C.blue,1.6)+qT(300,172,'rail',C.slate,'middle',12)+ar(288,166,rb[0]+10,rb[1]+14,C.slate,1.4)+qT(56,150,'stile',C.slate,'middle',12)+ar(72,146,p(-14,4,40)[0]-2,p(-14,4,40)[1],C.slate,1.4);});

// ---------- Housing joint / stopped housing ----------
function housing(stopped,ox){var p=iso(ox,128,0.95),o='';
 o+=box(p,-40,-8,-30,30,0,18,WL);
 if(stopped)o+=box(p,-8,8,-30,12,0,9,WD)+box(p,-8,8,12,30,0,18,WL);else o+=box(p,-8,8,-30,30,0,9,WD);
 o+=box(p,8,40,-30,30,0,18,WL);return o;}
function housingFig(){return housing(false,102)+housing(true,298)+qT(102,58,'THROUGH',C.blue,'middle',12)+qT(298,58,'STOPPED',C.blue,'middle',12)+qT(102,176,'groove reaches both edges',C.slate,'middle',11)+qT(298,176,'groove stops before the edge',C.slate,'middle',11);}
redo(PWWs,['Housing joint','Through housing','Stopped housing'],housingFig);

// ---------- Carcase construction ----------
redo(PWWs,['Carcase construction'],function(){var p=iso(196,146,0.82),o='',W=62,D=34,H=58,T=8;
 o+=box(p,-W,W,-D,-D+6,0,H,{top:'#c79a5a',lo:'#b9823a',hi:'#9a6a30'});
 o+=box(p,-W,-W+T,-D+6,D,0,H,WD);
 o+=box(p,-W+T,W-T,-D+6,D,14,T,WL);
 o+=box(p,W-T,W,-D+6,D,0,H,WD);
 o+=box(p,-W-4,W+4,-D-2,D+4,H,T,WL);
 var tp=p(-34,10,H+T),bt=p(0,D,14+T/2),ls=p(-W,12,34),rs=p(W,-4,34);
 return o+qT(70,84,'top',C.slate,'middle',12)+ar(86,86,tp[0]-6,tp[1]+2,C.slate,1.4)
  +qT(150,178,'bottom',C.slate,'middle',12)+ar(160,170,bt[0]-6,bt[1]+4,C.slate,1.4)
  +qT(62,150,'side',C.amber,'middle',12)+ar(78,146,ls[0]-1,ls[1]+4,C.amber,1.4)+qT(340,96,'side',C.amber,'middle',12)+ar(326,100,rs[0]+2,rs[1],C.amber,1.4)
  +qT(330,176,'back closes the rear;',C.slate,'middle',10)+qT(330,188,'front is open',C.slate,'middle',10);});

// ---------- Flat-frame construction (front elevation) ----------
redo(PWWs,['Flat-frame construction'],function(){var o='',DS='fill="none"';
 function dash(x,y,w,h){return qR(x,y,w,h,'none',0,1.4).replace('stroke-linejoin','stroke-dasharray="3 2" stroke-linejoin');}
 o+=qR(112,70,28,106,qW3,0,2)+qR(260,70,28,106,qW3,0,2)+qR(140,70,120,28,qW3,0,2)+qR(140,148,120,28,qW3,0,2);
 o+=qR(140,98,120,50,qW1,0,2)+qR(150,106,100,34,'#f5e3bd',0,1.4)+qT(200,127,'panel',C.slate,'middle',12);
 o+=dash(122,78,18,12)+dash(260,78,18,12)+dash(122,156,18,12)+dash(260,156,18,12);
 return o+rl(334,58,'rail (cross piece)')+ar(316,64,236,80,C.red,1.8)+rl(62,126,'stile')+rl(62,140,'(upright)')+ar(88,130,108,130,C.red,1.8)+qT(336,126,'dashed = tenon',C.slate,'middle',10)+qT(336,138,'hidden inside',C.slate,'middle',10)+qT(336,150,'the stile',C.slate,'middle',10)+qT(200,60,'front view',C.slate,'middle',10);});

// ---------- Shooting board ----------
redo(PWWs,['Shooting board'],function(){var p=iso(186,118,0.84),o='';
 o+=box(p,-80,80,-26,40,0,8,{top:'#d9a864',lo:'#c79a5a',hi:'#b9823a'});
 o+=box(p,-80,80,-26,8,8,10,{top:'#e8c387',lo:'#d9a864',hi:'#b9823a'});
 o+=box(p,66,80,-26,12,18,12,WB);
 o+=box(p,30,60,-22,16,18,9,WL);
 o+=box(p,-24,52,18,40,8,14,{top:'#94a3b8',lo:'#64748b',hi:'#475569'})+box(p,-24,-6,26,38,22,14,{top:'#ef4444',lo:'#dc2626',hi:'#b91c1c'});
 var wp=p(45,-6,27),pl=p(20,38,14),st=p(74,-10,30);
 return o+qT(64,70,'workpiece',C.slate,'middle',12)+ar(94,72,wp[0]-10,wp[1]-6,C.slate,1.4)+rl(330,70,'plane lies on its side')+ar(306,76,pl[0]+10,pl[1]-4,C.red,1.4)
  +qT(336,112,'hook (stop)',C.amber,'middle',11)+ar(318,114,st[0]+8,st[1]+2,C.amber,1.4)+qT(200,184,'planes the end square (90°) or at 45°',C.slate,'middle',11);});

// ---------- Step turning: keep the picture, lift it clear of the caption ----------
function lathe3(barfn,us,labels,tool){return function(){var p=iso(190,124,0.9),o='';
 o+=cylU(p,-110,-84,0,20,circR(28),LD);o+=cylU(p,-84,70,0,20,barfn,LB,{us:us});if(tool)o+=tool(p);return o+labels;};}
redo(PMWs,['Step turning'],lathe3(function(u){return u<10?20:11;},[-84,9.9,10.1,70],tx2(66,152,'chuck',C.slate)+tx2(190,60,'big diameter',C.navy,'middle',11)+tx2(320,60,'small diameter',C.navy,'middle',11)+rl(250,182,'sharp step (shoulder) where the tool stops'),function(p){return toolAt(p,24,11);}));


window.TERMCAP['practical woodworking|rubbed joint']=['Rubbed joint = a butt joint: two boards glued edge to edge and rubbed together, without cramps','Also called a butt joint. Squeeze out the air, hold until it grips'];

// ===== Round 7: dovetails drawn in 3D from the reference photos =====
// extrude a convex (x,z) outline along y (y0 back .. y1 front); the front face is the +y face
function extY(p,pts,y0,y1,col){var n=pts.length,o='',i,a=0;
 for(i=0;i<n;i++){var q=pts[i],r=pts[(i+1)%n];a+=q[0]*r[1]-r[0]*q[1];}
 var sg=a>0?1:-1;
 for(i=0;i<n;i++){var A1=pts[i],B1=pts[(i+1)%n],ex=B1[0]-A1[0],ez=B1[1]-A1[1],L=Math.sqrt(ex*ex+ez*ez)||1,nx=sg*ez/L,nz=-sg*ex/L;
  if(nx+nz>0.0001){var c=Math.abs(nz)>Math.abs(nx)?col.top:mix(col.lo,col.hi,0.6);
   o+=pg(P([p(A1[0],y0,A1[1]),p(B1[0],y0,B1[1]),p(B1[0],y1,B1[1]),p(A1[0],y1,A1[1])]),c,C.navy,2);}}
 return o+pg(P(pts.map(function(q){return p(q[0],y1,q[1]);})),col.lo,C.navy,2);}
function trap(xc,zb,zt,hb,ht){return [[xc-hb,zb],[xc+hb,zb],[xc+ht,zt],[xc-ht,zt]];}   // centre, bottom z, top z, half-width at bottom, at top
var DKW={top:'#7a4a1c',lo:'#5b3a14',hi:'#4a2f10'};

// tail board: body below, tails wide at the tip
function tailBoard(p,xs,z0,zb,zt,y0,y1,hb,ht){var o=box(p,-50,50,y0,y1,z0,zb-z0,WL);xs.forEach(function(x){o+=extY(p,trap(x,zb,zt,hb,ht),y0,y1,WL);});return o;}

// ---------- Pin and tail (through dovetail): tail board front-left, pin board behind-right ----------
redo(PWWs,['Pin and tail (dovetail joint)'],function(){var pA=iso(110,140,1.05),pB=iso(262,158,1.05),o='',zb=30,zt=52;
 o+=box(pB,-50,50,-44,-8,zb,zt-zb,WD);
 var pins=[[-50,-37,-50,-41],[-23,-7,-19,-11],[7,23,11,19],[37,50,41,50]];
 pins.forEach(function(q){o+=extY(pB,[[q[0],zb],[q[1],zb],[q[3],zt],[q[2],zt]],-8,6,WD);});
 o+=tailBoard(pA,[-30,0,30],0,zb,zt,-7,7,7,11);
 var tt=pA(-30,7,zt),pt=pB(-15,6,zt),sk=pB(15,3,zt-4);
 return o+qT(84,52,'tail board (light)',C.slate)+qT(300,50,'pin board (dark)',C.amber)
  +qT(30,108,'tail',C.slate,'middle',11)+ar(44,108,tt[0]-8,tt[1]+8,C.slate,1.4)
  +qT(372,124,'pin',C.amber,'middle',11)+ar(362,124,pt[0]+14,pt[1]+4,C.amber,1.4)
  +qT(350,168,'socket',C.slate,'middle',11)+ar(336,164,sk[0]+8,sk[1]+4,C.slate,1.4)
  +rl(200,184,'wedge-shaped tails lock the corner');});

// ---------- Lapped dovetail: the sockets stop short of the front, a lap covers the tails ----------
redo(PWWs,['Lapped dovetail'],function(){var p=iso(180,170,0.9),o='';
 o+=tailBoard(p,[-20,20],14,38,50,-8,6,7,12);
 o+=box(p,-50,50,-38,-8,64,12,WD);
 [-20,20].forEach(function(x){o+=pg(P([p(x-7,-8,64),p(x+7,-8,64),p(x+12,-8,76),p(x-12,-8,76)]),'#5b3a14',C.navy,1.6);});
 [[-50,-27,-50,-32],[-13,13,-8,8],[27,50,32,50]].forEach(function(q){o+=extY(p,[[q[0],64],[q[1],64],[q[3],76],[q[2],76]],-8,6,WD);});
 o+=box(p,-50,50,-38,6,76,10,{top:'#c98f4a',lo:'#b9823a',hi:'#9a6a30'});
 var lp=p(30,6,81),sk=p(20,6,70),tl=p(20,6,46);
 return o+qT(64,72,'tail board (light)',C.slate)+qT(318,58,'pin board (dark)',C.amber)
  +rl(344,98,'lap')+qT(344,111,'(covers the tails)',C.red,'middle',10)+ar(330,90,lp[0]+6,lp[1]-2,C.red,1.6)
  +qT(348,140,'socket',C.slate,'middle',11)+ar(334,138,sk[0]+8,sk[1]+4,C.slate,1.4)
  +qT(64,150,'tail',C.slate,'middle',11)+ar(78,148,tl[0]-14,tl[1]+6,C.slate,1.4)
  +rl(322,164,'a lap covers the front:')+rl(322,177,'tails do not show');});

// ---------- Dovetail halving: dovetail socket across the face of one board, half-thickness tail on the other ----------
redo(PWWs,['Dovetail halving'],function(){var p=iso(200,166,0.95),o='';
 o+=box(p,-55,55,-14,0,50,22,WD);
 o+=pg(P([p(-12,0,50),p(12,0,50),p(22,0,72),p(-22,0,72)]),'#5b3a14',C.navy,1.6);
 o+=extY(p,[[-55,50],[-12,50],[-22,72],[-55,72]],0,14,WD)+extY(p,[[12,50],[55,50],[55,72],[22,72]],0,14,WD);
 o+=box(p,-30,30,-14,14,4,22,WL)+extY(p,[[-12,26],[12,26],[22,48],[-22,48]],0,14,WL);
 var sk=p(0,0,62),tl=p(-16,14,40);
 return o+qT(80,70,'tail (wider at the end)',C.slate)+ar(86,76,tl[0]-6,tl[1]-2,C.slate,1.5)+qT(322,60,'socket cut to match',C.amber)+ar(310,66,sk[0]+10,sk[1]-4,C.amber,1.5)
  +rl(200,184,'the tail fits the socket and locks')+qT(344,134,'(each piece is cut',C.slate,'middle',10)+qT(344,146,'half-depth)',C.slate,'middle',10);});


window.TERMCAP['practical woodworking|lapped dovetail']=['Lapped dovetail = the sockets stop short of the front, so a lap hides the end grain','Exploded view of a drawer corner'];

// ===== Round 8: dovetails redrawn without internal seam lines =====
var DKS='#5b3a14',WALL='#c79a5a';
// a dovetail slot cut into a solid box: opening on the front face (y1), optional opening on top (z=zt), lit left wall
function cutSlot(p,xc,zb,zt,hb,ht,y0,y1,openTop,thru){var o='',a,b;
 if(thru){var Fq=[p(xc-hb,y1,zb),p(xc+hb,y1,zb),p(xc+ht,y1,zt),p(xc-ht,y1,zt)],Tq=[p(xc-ht,y0,zt),p(xc+ht,y0,zt),p(xc+ht,y1,zt),p(xc-ht,y1,zt)],id='cst'+(++gid);
  var bw=pg(P([p(xc-hb,y0,zb),p(xc+hb,y0,zb),p(xc+ht,y0,zt),p(xc-ht,y0,zt)]),'#7a4a1c','none',0),
      wl=pg(P([p(xc-hb,y1,zb),p(xc-ht,y1,zt),p(xc-ht,y0,zt),p(xc-hb,y0,zb)]),WALL,C.navy,2);
  o+=pg(P(Fq),WALL,'none',0)+pg(P(Tq),WALL,'none',0)+'<clipPath id="'+id+'"><polygon points="'+P(Fq)+'"/><polygon points="'+P(Tq)+'"/></clipPath><clipPath id="'+id+'t"><polygon points="'+P(Tq)+'"/></clipPath><g clip-path="url(#'+id+'t)">'+bw+'</g><g clip-path="url(#'+id+')">'+wl+'</g>';
  o+='<polyline points="'+P([Fq[3],Fq[0],Fq[1],Fq[2]])+'" fill="none" stroke="'+C.navy+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
  o+='<polyline points="'+P([Tq[2],Tq[1],Tq[0],Tq[3]])+'" fill="none" stroke="'+C.navy+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
  return o;}
 o+=pg(P([p(xc-hb,y1,zb),p(xc+hb,y1,zb),p(xc+ht,y1,zt),p(xc-ht,y1,zt)]),DKS,C.navy,2);
 if(openTop){o+=pg(P([p(xc-ht,y0,zt),p(xc+ht,y0,zt),p(xc+ht,y1,zt),p(xc-ht,y1,zt)]),DKS,C.navy,2);
  a=p(xc-ht+1.4,y1,zt);b=p(xc+ht-1.4,y1,zt);o+=ln(a[0],a[1],b[0],b[1],DKS,3.2);}
 var wall=pg(P([p(xc-hb,y1,zb),p(xc-ht,y1,zt),p(xc-ht,y0,zt),p(xc-hb,y0,zb)]),WALL,C.navy,2);
 if(openTop){o+=wall;}
 else{var Fp=P([p(xc-hb,y1,zb),p(xc+hb,y1,zb),p(xc+ht,y1,zt),p(xc-ht,y1,zt)]),id='csl'+(++gid);   // wall is only seen through the opening
  o+='<clipPath id="'+id+'"><polygon points="'+Fp+'"/></clipPath><g clip-path="url(#'+id+')">'+wall+'</g>'+pg(Fp,'none',C.navy,2);}
 return o;}
// tail board: body, then tails; the seam where each tail joins the flat front face is hidden
function tailBoard2(p,xs,z0,zb,zt,y0,y1,hb,ht,xw){xw=xw||50;var o=box(p,-xw,xw,y0,y1,z0,zb-z0,WL),a,b;
 xs.forEach(function(x){o+=extY(p,trap(x,zb,zt,hb,ht),y0,y1,WL);a=p(x-hb+1.4,y1,zb);b=p(x+hb-1.4,y1,zb);o+=ln(a[0],a[1],b[0],b[1],WL.lo,3.2);});return o;}

// ---------- Pin and tail ----------
redo(PWWs,['Pin and tail (dovetail joint)'],function(){var pA=iso(110,140,1.05),pB=iso(262,158,1.05),o='',zb=30,zt=52;
 o+=box(pB,-50,50,-44,6,zb,zt-zb,WD);
 [-30,0,30].forEach(function(x){o+=cutSlot(pB,x,zb,zt,7,11,-8,6,true,true);});
 o+=tailBoard2(pA,[-30,0,30],0,zb,zt,-7,7,7,11);
 var tt=pA(-30,7,zt),pt=pB(-15,6,zt),sk=pB(15,3,zt-4);
 return o+qT(84,52,'tail board (light)',C.slate)+qT(300,50,'pin board (dark)',C.amber)
  +qT(30,108,'tail',C.slate,'middle',11)+ar(44,108,tt[0]-8,tt[1]+8,C.slate,1.4)
  +qT(372,124,'pin',C.amber,'middle',11)+ar(362,124,pt[0]+14,pt[1]+4,C.amber,1.4)
  +qT(350,168,'socket',C.slate,'middle',11)+ar(336,164,sk[0]+8,sk[1]+4,C.slate,1.4)
  +rl(200,184,'wedge-shaped tails lock the corner');});

// ---------- Lapped dovetail ----------
redo(PWWs,['Lapped dovetail'],function(){var p=iso(180,170,0.9),o='';
 o+=tailBoard2(p,[-20,20],14,38,50,-8,6,7,12);
 o+=box(p,-50,50,-38,6,64,22,WD);
 [-20,20].forEach(function(x){o+=cutSlot(p,x,64,76,7,12,-8,6,false);});
 var lp=p(30,6,81),sk=p(20,6,70),tl=p(20,6,46);
 return o+qT(64,72,'tail board (light)',C.slate)+qT(318,58,'pin board (dark)',C.amber)
  +rl(344,98,'lap')+qT(344,111,'(covers the tails)',C.red,'middle',10)+ar(330,90,lp[0]+6,lp[1]-2,C.red,1.6)
  +qT(348,140,'socket',C.slate,'middle',11)+ar(334,138,sk[0]+8,sk[1]+4,C.slate,1.4)
  +qT(64,150,'tail',C.slate,'middle',11)+ar(78,148,tl[0]-14,tl[1]+6,C.slate,1.4)
  +rl(322,164,'a lap covers the front:')+rl(322,177,'tails do not show');});

// ---------- Dovetail halving: slide the half-thickness tail in from the front ----------
redo(PWWs,['Dovetail halving'],function(){var p=iso(212,162,0.9),o='',a,b;
 o+=box(p,-55,55,-14,14,50,34,WD);
 o+=cutSlot(p,0,50,84,12,26,0,14,true);
 o+=box(p,-32,32,18,46,16,34,WL);
 o+=extY(p,trap(0,50,84,12,26),32,46,WL);
 a=p(-12+1.4,46,50);b=p(12-1.4,46,50);o+=ln(a[0],a[1],b[0],b[1],WL.lo,3.2);
 var sk=p(0,7,84),tl=p(16,46,70),g0=p(52,48,60),g1=p(52,22,60);
 return o+qT(86,70,'tail (wider at the end)',C.slate)+ar(92,76,tl[0]-8,tl[1]-2,C.slate,1.5)+qT(322,60,'socket cut to match',C.amber)+ar(310,66,sk[0]+8,sk[1]-2,C.amber,1.5)
  +ar(g0[0],g0[1],g1[0],g1[1],C.red,2.4)+qT(344,112,'press the tail in',C.red,'middle',10)+qT(344,124,'from the front',C.red,'middle',10)
  +rl(86,158,'the tail fits')+rl(86,172,'the socket and locks')+qT(344,148,'(each piece is cut',C.slate,'middle',10)+qT(344,160,'half-depth)',C.slate,'middle',10);});

// ---------- Lapped dovetail (round 9): bigger dovetail sockets, thin lap, matching tails ----------
redo(PWWs,['Lapped dovetail'],function(){var p=iso(180,172,0.85),o='';
 o+=tailBoard2(p,[-22,22],14,40,58,-8,6,9,17);
 o+=box(p,-50,50,-38,6,66,26,WD);
 [-22,22].forEach(function(x){o+=cutSlot(p,x,66,84,9,17,-8,6,false);});
 var lp=p(34,6,89),sk=p(22,6,75),tl=p(22,6,52);
 return o+qT(64,72,'tail board (light)',C.slate)+qT(318,58,'pin board (dark)',C.amber)
  +rl(346,98,'lap')+qT(346,111,'(covers the tails)',C.red,'middle',10)+ar(332,90,lp[0]+6,lp[1]-2,C.red,1.6)
  +qT(350,142,'socket',C.slate,'middle',11)+ar(336,140,sk[0]+8,sk[1]+4,C.slate,1.4)
  +qT(64,150,'tail',C.slate,'middle',11)+ar(78,148,tl[0]-16,tl[1]+6,C.slate,1.4)
  +rl(322,164,'a lap covers the front:')+rl(322,177,'tails do not show');});


// ---------- Lapped dovetail (round 10): built like the reference photo, an E-profile board with dovetail channels and a thin lap ----------
// extrude a convex (y,z) outline along x (x0 back .. x1 front); the +x end face is the front
function extX(p,pts,x0,x1,col){var n=pts.length,o='',i,a=0;
 for(i=0;i<n;i++){var q=pts[i],r=pts[(i+1)%n];a+=q[0]*r[1]-r[0]*q[1];}
 var sg=a>0?1:-1;
 for(i=0;i<n;i++){var A1=pts[i],B1=pts[(i+1)%n],ey=B1[0]-A1[0],ez=B1[1]-A1[1],L=Math.sqrt(ey*ey+ez*ez)||1,ny=sg*ez/L,nz=-sg*ey/L;
  if(ny+nz>0.0001){var c=Math.abs(nz)>Math.abs(ny)?col.top:mix(col.lo,col.hi,0.25);
   o+=pg(P([p(x0,A1[0],A1[1]),p(x1,A1[0],A1[1]),p(x1,B1[0],B1[1]),p(x0,B1[0],B1[1])]),c,C.navy,2);}}
 return o+pg(P(pts.map(function(q){return p(x1,q[0],q[1]);})),col.hi,C.navy,2);}
redo(PWWs,['Lapped dovetail'],function(){var p=iso(190,150,0.75),o='',a,b,ZB=64,ZT=88;
 o+=extX(p,[[-50,ZB],[-34,ZB],[-42,ZT],[-50,ZT]],-20,30,WD);
 o+=extX(p,[[-14,ZB],[14,ZB],[6,ZT],[-6,ZT]],-20,30,WD);
 o+=extX(p,[[34,ZB],[50,ZB],[50,ZT],[42,ZT]],-20,30,WD);
 o+=box(p,-20,30,-50,50,ZT,10,WD);
 o+=box(p,40,64,-50,50,22,16,WL);
 [-24,24].forEach(function(yc){o+=extX(p,trap(yc,38,60,10,18),40,64,WL);a=p(64,yc-10+1.4,38);b=p(64,yc+10-1.4,38);o+=ln(a[0],a[1],b[0],b[1],WL.hi,3.2);});
 var lp=p(30,-34,93),sk=p(30,-24,67),tl=p(64,24,52);
 return o+qT(70,66,'tail board (light)',C.slate)+qT(318,54,'pin board (dark)',C.amber)
  +rl(342,90,'lap')+qT(342,103,'(covers the tails)',C.red,'middle',10)+ar(328,84,lp[0]+8,lp[1]-4,C.red,1.6)
  +qT(64,130,'socket',C.slate,'middle',11)+ar(82,128,sk[0]-2,sk[1]+6,C.slate,1.4)
  +qT(338,152,'tail',C.slate,'middle',11)+ar(326,150,tl[0]+8,tl[1]+2,C.slate,1.4)
  +rl(92,160,'a lap covers the front:')+rl(92,173,'tails do not show');});

// ===== Round 11/12: Pin and tail, pin board with sockets open to the bottom (matches the approved version) =====
redo(PWWs,['Pin and tail (dovetail joint)'],function(){var pA=iso(110,140,1.05),pB=iso(262,158,1.05),o='',zb=30,zt=52,xs=[-30,0,30],hb=7,ht=11,i,a,b,c;
 o+=pg(P([p3(pB,-50,-44,zt),p3(pB,50,-44,zt),p3(pB,50,-8,zt),p3(pB,-50,-8,zt)]),WD.top,C.navy,2);
 xs.forEach(function(x){o+=pg(P([p3(pB,x-ht,-8,zt),p3(pB,x+ht,-8,zt),p3(pB,x+ht,6,zt),p3(pB,x-ht,6,zt)]),DKS,C.navy,2);});
 var seg=[[-50,-30-hb,-50,-30-ht],[-30+hb,-hb,-30+ht,-ht],[hb,30-hb,ht,30-ht],[30+hb,50,30+ht,50]];
 seg.forEach(function(q){o+=extY(pB,[[q[0],zb],[q[1],zb],[q[3],zt],[q[2],zt]],-8,6,WD);});
 // thin dark slivers: the back wall seen beside the top-left corner of pins 2, 3 and 4
 seg.slice(1).forEach(function(q){var xt=q[2],xb=q[0],zz=zt-20,xe=xb+(xt-xb)*(zz-zb)/(zt-zb);o+=pg(P([p3(pB,xt-6,6,zt),p3(pB,xt,6,zt),p3(pB,xe,6,zz)]),DKS,'none',0);});
 // one continuous end face: the last pin and the board end are the same plane, so no seam between them
 var ec=mix(WD.lo,WD.hi,0.6);
 o+=pg(P([p3(pB,50,-44,zb),p3(pB,50,6,zb),p3(pB,50,6,zt),p3(pB,50,-44,zt)]),ec,'none',0);
 o+='<polyline points="'+P([p3(pB,50,-44,zt),p3(pB,50,-44,zb),p3(pB,50,6,zb),p3(pB,50,6,zt)])+'" fill="none" stroke="'+C.navy+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
 o+=tailBoard2(pA,xs,0,zb,zt,-7,7,hb,ht);
 var tt=pA(-30,7,zt),pt=pB(-15,6,zt),sk=pB(15,3,zt-4);
 return o+qT(84,52,'tail board (light)',C.slate)+qT(300,50,'pin board (dark)',C.amber)
  +qT(30,108,'tail',C.slate,'middle',11)+ar(44,108,tt[0]-8,tt[1]+8,C.slate,1.4)
  +qT(372,124,'pin',C.amber,'middle',11)+ar(362,124,pt[0]+14,pt[1]+4,C.amber,1.4)
  +qT(350,168,'socket',C.slate,'middle',11)+ar(336,164,sk[0]+8,sk[1]+4,C.slate,1.4)
  +rl(200,184,'wedge-shaped tails lock the corner');});
function p3(p,x,y,z){return p(x,y,z);}

// ===== Round 14: Ellipse without the moving dot, red lines and red dots =====
redo(GCs,['Ellipse'],function(){var cx=200,cy=104,a=84,b=48,c=Math.sqrt(a*a-b*b);
 var o='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+a+'" ry="'+b+'" fill="#dbeafe" stroke="'+C.navy+'" stroke-width="2.4"/>'+ln(cx-a-10,cy,cx+a+10,cy,C.blue,1.4,'6 4')+ln(cx,cy-b-8,cx,cy+b+8,C.blue,1.4,'6 4');
 o+=qT(cx+a+14,cy+4,'major axis',C.blue,'start',12)+qT(cx,cy-b-14,'minor axis',C.blue,'middle',12);
 return o;});

// ===== Round 15: Irregular fillet = variable-radius fillet, drawn in 3D =====
function varFilletBlock(p,w,d,h,rb,rt){
 var n=14,k,t,lo=[],hi=[],tp=[],o='';
 for(k=0;k<=n;k++){t=(Math.PI/2)*k/n;var qb=[w-rb+rb*Math.sin(t),d-rb+rb*Math.cos(t)],qt=[w-rt+rt*Math.sin(t),d-rt+rt*Math.cos(t)];lo.push(p(qb[0],qb[1],0));hi.push(p(qt[0],qt[1],h));tp.push(qt);}
 o+=pg(P([p(0,d,0),p(w-rb,d,0),p(w-rt,d,h),p(0,d,h)]),LEFT,C.navy,2);
 o+=pg(P([p(w,0,0),p(w,d-rb,0),p(w,d-rt,h),p(w,0,h)]),RIGHT,C.navy,2);
 var g=gradH(LEFT,RIGHT,lo[0][0],lo[lo.length-1][0]);
 o+=g[0]+'<polygon points="'+P(lo.concat(hi.slice().reverse()))+'" fill="url(#'+g[1]+')" stroke="'+C.navy+'" stroke-width="2" stroke-linejoin="round"/>';
 var top=[p(0,0,h),p(w,0,h)].concat(tp.slice().reverse().map(function(q){return p(q[0],q[1],h);})).concat([p(0,d,h)]);
 o+=pg(P(top),TOP,C.navy,2);
 return o;}
G(['Irregular fillet'],function(){
 var S=50,H=52,o='',p1=iso(84,118,1.0),p2=iso(236,118,1.0),rb=7,rt=26;
 o+=lab(84,60,'square corner',C.slate,'middle',13)+lab(236,60,'irregular fillet',C.red,'middle',14);
 o+=plainBlock(p1,S,S,H);
 o+=ar(136,120,176,120,C.slate,2.6);
 o+=varFilletBlock(p2,S,S,H,rb,rt);
 var mt=Math.PI/4,tt=p2(S-rt+rt*Math.sin(mt),S-rt+rt*Math.cos(mt),H),tb=p2(S-rb+rb*Math.sin(mt),S-rb+rb*Math.cos(mt),0);
 o+='<polyline points="'+P([tt])+'"/>';
 o+=ar(312,tt[1]-6,tt[0]+8,tt[1]-1,C.red,2)+lab(316,tt[1]-2,'large',C.red,'start',13)
  +ar(312,tb[1]-2,tb[0]+6,tb[1]-1,C.red,2)+lab(316,tb[1]+4,'small',C.red,'start',13);
 return F('IRREGULAR FILLET',o,'Irregular fillet = a rounded edge whose radius changes along its length','A regular fillet keeps the same radius all the way along');});

window.TERMCAP['graphic communication|irregular fillet']=['Irregular fillet = a rounded edge whose radius changes along its length','A regular fillet keeps the same radius all the way along'];
window.TERMCAP['graphic communication|irregular chamfer']=['Irregular chamfer = a cut-off edge whose width changes along its length','A regular chamfer keeps the same width all the way along'];
function varChamferBlock(p,w,d,h,cb,ct){var o='';
 o+=pg(P([p(0,d,0),p(w-cb,d,0),p(w-ct,d,h),p(0,d,h)]),LEFT,C.navy,2);
 o+=pg(P([p(w,0,0),p(w,d-cb,0),p(w,d-ct,h),p(w,0,h)]),RIGHT,C.navy,2);
 o+=pg(P([p(w-cb,d,0),p(w,d-cb,0),p(w,d-ct,h),p(w-ct,d,h)]),'#7db4f7',C.navy,2);
 o+=pg(P([p(0,0,h),p(w,0,h),p(w,d-ct,h),p(w-ct,d,h),p(0,d,h)]),TOP,C.navy,2);
 return o;}
G(['Irregular chamfer'],function(){
 var S=50,H=52,o='',p1=iso(84,118,1.0),p2=iso(236,118,1.0),cb=6,ct=26;
 o+=lab(84,60,'square corner',C.slate,'middle',13)+lab(236,60,'irregular chamfer',C.red,'middle',14);
 o+=plainBlock(p1,S,S,H);
 o+=ar(136,120,176,120,C.slate,2.6);
 o+=varChamferBlock(p2,S,S,H,cb,ct);
 var tt=p2(S-ct/2,S-ct/2,H),tb=p2(S-cb/2,S-cb/2,0);
 o+=ar(312,tt[1]-6,tt[0]+8,tt[1]-1,C.red,2)+lab(316,tt[1]-2,'wide',C.red,'start',13)
  +ar(312,tb[1]-2,tb[0]+6,tb[1]-1,C.red,2)+lab(316,tb[1]+4,'narrow',C.red,'start',13);
 return F('IRREGULAR CHAMFER',o,'Irregular chamfer = a cut-off edge whose width changes along its length','A regular chamfer keeps the same width all the way along');});
})();
