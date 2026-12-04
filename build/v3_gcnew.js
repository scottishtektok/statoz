// New Graphic Communication terms (19 Nov 2026): staged until approved.
(function(){
var X=window.V2,A=window.V2A,C=X.C,ln=X.ln,pg=X.pg,ci=X.ci,ar=X.ar,rc=X.rc,tx=X.tx,F=window.FC;
var lab=A.lab,P=A.P;
function G(n,f){X.sdef('Graphic Communication',n,f);}
var TOP='#dbeafe',LEFT='#93c5fd',RIGHT='#60a5fa';
function iso(ox,oy,k){k=k||1;return function(x,y,z){return [ox+(x-y)*0.866*k,oy+(x+y)*0.5*k-z*k];};}
var gid=100;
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
function box(p,x0,x1,y0,y1,z0,h,col,o){return prism(p,rectPts(x0,x1,y0,y1),z0,h,col,o);}
function cyl(p,cx,cy,r,z0,h,col,o){return prism(p,circPts(cx,cy,r,36),z0,h,col,o);}
function hole(p,cx,cy,r,z){var pts=circPts(cx,cy,r,36);return pg(P(pts.map(function(q){return p(q[0],q[1],z);})),'#334155',C.navy,2);}

var WL={top:'#fbeed0',lo:'#f0d9a8',hi:'#d9b06a'},WD={top:'#e8c387',lo:'#d9a864',hi:'#b9823a'},WB={top:'#b98a52',lo:'#9a6a30',hi:'#7a4a1c'},ST={top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'},SD={top:'#94a3b8',lo:'#64748b',hi:'#475569'};
var WLx=0;
var ST3='#64748b',AM='#fde68a';
function sm(x,y,t,c,a,s){return lab(x,y,t,c||C.navy,a||'middle',s||12);}
function sh(o,dy){return '<g transform="translate(0,'+dy+')">'+o+'</g>';}
function polyl(pts,c,w,da){return '<polyline points="'+P(pts)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';}
function cube(p,s,col,wire){var pts=[[0,0,0],[s,0,0],[s,s,0],[0,s,0],[0,0,s],[s,0,s],[s,s,s],[0,s,s]],q=pts.map(function(v){return p(v[0],v[1],v[2]);}),o='';
 var E=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
 return {q:q,E:E};}
// ---- Rendered model
G(['Rendered model'],function(){var p=iso(180,138,1.1),o='',t1=p(-14,-8,34),t2=p(44,32,22),t3=p(66,40,0);
 o+=pg(P([p(-40,-30,0),p(56,-30,0),p(86,8,0),p(86,54,0),p(10,54,0),p(-40,0,0)]),'#cbd5e1','none',0).replace('stroke-width="0"','stroke-width="0" opacity=".7"');
 o+=box(p,-38,10,-30,16,0,34,WD)+cyl(p,36,22,17,0,50,ST);
 var h0=p(30,6,48),h1=p(30,6,12);o+=ln(h0[0],h0[1],h1[0],h1[1],'#ffffff',4);
 var e0=p(-30,-20,34),e1=p(-6,-20,34);o+=ln(e0[0],e0[1],e1[0],e1[1],'#fff7e0',3);
 o+=sm(392,72,'colour',C.red,'end',13)+ar(330,72,t1[0]+6,t1[1]-2,C.red,1.8)
  +sm(392,116,'material',C.red,'end',13)+ar(330,116,t2[0]+8,t2[1],C.red,1.8)
  +sm(392,162,'light and shadow',C.red,'end',13)+ar(330,164,t3[0]+6,t3[1]-2,C.red,1.8)
  +sm(62,84,'looks like the\nreal product',C.blue,'middle',13);
 return F('RENDERED MODEL',o,'Rendered model = a 3D model shown with realistic colour, material, light and shadow','A wireframe or plain model has none of these');});
// ---- Wireframe
G(['Wireframe'],function(){var p1=iso(100,126,1.0),p2=iso(300,126,1.0),s=48,o='',c=cube(p1,s),i,e;
 o+=sm(100,62,'WIREFRAME',C.red,'middle',13)+sm(300,62,'solid model',C.slate,'middle',13);
 for(i=0;i<c.E.length;i++){e=c.E[i];var isb=e[0]===0||e[1]===0;
  o+=(isb?polyl([c.q[e[0]],c.q[e[1]]],'#94a3b8',1.8,'5 4'):ln(c.q[e[0]][0],c.q[e[0]][1],c.q[e[1]][0],c.q[e[1]][1],C.navy,2.6));}
 o+=box(p2,0,s,0,s,0,s,BLUE);
 o+=ar(150,126,238,126,C.slate,2.4)
  +sm(100,190,'lines only: see through',C.red,'middle',12)+sm(300,190,'solid surfaces',C.slate,'middle',12);
 return F('WIREFRAME',o,'Wireframe = a 3D model shown only as lines along its edges','No solid surfaces, so the back edges show through');});
// ---- Intersecting features
G(['Intersecting features'],function(){var p=iso(190,146,1.0),o='',i,pts=[];
 o+=box(p,-56,56,-44,44,0,16,BLUE)+cyl(p,0,0,16,16,44,YEL);
 for(i=0;i<=20;i++){var t=-Math.PI/4+Math.PI*i/20;pts.push(p(16*Math.cos(t),16*Math.sin(t),16));}
 o+=polyl(pts,C.red,4.5);
 o+=sm(60,100,'plate',C.slate,'middle',13)+sm(392,76,'cylinder goes\nthrough the plate',C.slate,'end',12)+ar(300,80,214,92,C.slate,1.8)
  +sm(392,154,'intersection line',C.red,'end',12)+ar(290,150,218,148,C.red,2);
 return F('INTERSECTING FEATURES',o,'Intersecting features = shapes that cross through each other and meet along a line','Shown here where the cylinder meets the plate');});
// ---- CAD animation
G(['CAD animation'],function(){var o='',i,xs=[76,200,324],ang=[0,35,70],lb=['frame 1','frame 2','frame 3'];
 for(i=0;i<3;i++){o+=rc(xs[i]-54,62,108,100,'#f8fafc',C.navy,{w:2});
  var p=iso(xs[i],128,0.8);o+=prism(p,rotPts(rectPts(-30,30,-20,20),0,0,ang[i]),0,30,BLUE)+sm(xs[i],176,lb[i],C.slate,'middle',12);}
 o+=ar(132,112,144,112,C.red,2.4)+ar(256,112,268,112,C.red,2.4)
  +sm(200,196,'a short film made from the 3D model',C.red,'middle',12);
 return F('CAD ANIMATION',o,'CAD animation = a moving sequence made from a 3D CAD model','Here the model turns, frame by frame');});
// ---- CAD simulation
G(['CAD simulation'],function(){var o='',i,n=16,L=170,x0=76,y0=112,cols=['#60a5fa','#38bdf8','#4ade80','#a3e635','#facc15','#fb923c','#ef4444'],top=[],bot=[];
 o+=rc(40,62,260,122,'#f8fafc',C.navy,{w:2});
 function yy(t){return y0+t*t*36;}
 for(i=0;i<n;i++){var t0=i/n,t1=(i+1)/n,xa=x0+t0*L,xb=x0+t1*L,ya=yy(t0),yb=yy(t1),c=cols[Math.min(6,Math.floor((1-t0)*6.99))];
  o+=pg(P([[xa,ya-8],[xb,yb-8],[xb,yb+8],[xa,ya+8]]),c,c,0.6);}
 for(i=0;i<=n;i++){top.push([x0+i/n*L,yy(i/n)-8]);bot.push([x0+i/n*L,yy(i/n)+8]);}
 o+=polyl(top,C.navy,2)+polyl(bot,C.navy,2)+ln(x0+L,yy(1)-8,x0+L,yy(1)+8,C.navy,2);
 o+=rc(60,76,16,68,'#94a3b8',C.navy,{w:2});
 o+=polyl([[x0,y0],[x0+L,y0]],C.slate,1.4,'5 4')+sm(x0+8,y0-24,'before',C.slate,'start',11);
 o+=ar(x0+L-6,yy(1)-44,x0+L-6,yy(1)-12,C.red,3)+sm(x0+L-14,yy(1)-38,'load',C.red,'end',13);
 o+=sm(150,176,'red = most stress',C.red,'middle',11)
  +sm(310,108,'on screen:\nnothing is\nmade yet',C.blue,'start',12);
 return F('CAD SIMULATION',o,'CAD simulation = testing a 3D CAD model on screen to see how the real product would behave','Here the beam bends under the load');});
// ---- CAD illustration
G(['CAD illustration'],function(){var o='',p=iso(94,126,0.78),q=iso(290,138,0.62);
 o+=rc(34,60,120,108,'#f1f5f9',C.navy,{w:2})+rc(34,60,120,14,ST3,C.navy,{w:2})+sm(94,71,'CAD model',AM,'middle',10);
 for(var i=1;i<4;i++)o+=ln(40,70+i*24,148,70+i*24,'#e2e8f0',1);
 o+=box(p,-26,26,-18,18,0,30,BLUE)+cyl(p,0,0,12,30,22,YEL);
 o+=ar(160,114,206,114,C.red,2.6)+sm(183,102,'render',C.red,'middle',12);
 o+=rc(212,58,160,118,'#ffffff',C.navy,{w:2.4})+rc(212,58,160,22,C.navy,C.navy,{w:2})+sm(292,73,'NEW PRODUCT',AM,'middle',12);
 o+=box(q,-26,26,-18,18,0,30,BLUE)+cyl(q,0,0,12,30,22,YEL);
 var h=q(8,-4,60),h2=q(8,-4,34);o+=ln(h[0],h[1],h2[0],h2[1],'#fff',3);
 o+=ln(226,160,250,160,'#cbd5e1',3)+ln(226,168,262,168,'#e2e8f0',3);
 return F('CAD ILLUSTRATION',o,'CAD illustration = a presentation picture made from a 3D CAD model','Used on posters, packaging and presentations');});
// ---- hatch helper
function hatch(x0,y0,x1,y1,gap,c,w){var o='',k,a,b;for(k=x0+y0-(y1-y0);k<=x1+y1;k+=gap){var xa=Math.max(x0,k-y1),xb=Math.min(x1,k-y0);if(xb>xa)o+=ln(xa,k-xa,xb,k-xb,c||C.navy,w||1.3);}return o;}
// ---- Half section
G(['Half section'],function(){var o='',x0=118,x1=282,cx=200,y0=70,y1=170,b0=168,b1=232;
 o+=rc(cx,y0,x1-cx,y1-y0,'#dbeafe',C.navy,{w:2.2});
 o+=rc(x0,y0,cx-x0,y1-y0,'#ffffff',C.navy,{w:2.2});
 o+=hatch(x0,y0,b0,y1,7,C.navy,1.3)+ln(b0,y0,b0,y1,C.navy,2.2);
 o+=ln(b0,y0,cx,y0,C.navy,2.2)+ln(b0,y1,cx,y1,C.navy,2.2);
 o+=rc(b0,y0,cx-b0,y1-y0,'#ffffff',C.navy,{w:0});o+=ln(b0,y0,b0,y1,C.navy,2.2)+ln(b0,y0,cx,y0,C.navy,2.2)+ln(b0,y1,cx,y1,C.navy,2.2);
 o+=ln(b1,y0,b1,y1,'#64748b',1.8).replace('<line','<line stroke-dasharray="6 4"');
 o+=ln(cx,y0-12,cx,y1+12,C.red,2).replace('<line','<line stroke-dasharray="9 3 2 3"');
 o+=sm(150,y1+22,'cut open\n(section)',C.red,'middle',12)+sm(250,y1+22,'outside\nview',C.slate,'middle',12);
 return F('HALF SECTION',o,'Half section = one half is cut open to show the inside, the other half shows the outside','Only used on symmetrical objects');});
// ---- Removed section
G(['Removed section'],function(){var o='',id='rs'+(++gid),cx=322,cy=124,r=30;
 o+=rc(36,98,210,52,'#dbeafe',C.navy,{w:2.2})+polyl([[30,124],[252,124]],C.red,1.6,'9 3 2 3');
 o+=ln(130,74,130,172,C.navy,4)+ar(130,172,152,172,C.navy,2.4)+ar(130,76,152,76,C.navy,2.4)+sm(118,76,'A',C.navy,'end',14)+sm(118,180,'A',C.navy,'end',14);
 o+='<defs><clipPath id="'+id+'"><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'"/></clipPath></defs><g clip-path="url(#'+id+')">'+hatch(cx-r,cy-r,cx+r,cy+r,7,C.navy,1.3)+'</g>'+ci(cx,cy,r,'none',C.navy,2.4);
 o+=sm(cx,cy+r+20,'SECTION A-A',C.navy,'middle',13)
  +sm(cx,cy-r-24,'drawn beside the\nmain view',C.red,'middle',12)
  +sm(196,186,'cutting line',C.navy,'start',11);
 return F('REMOVED SECTION',o,'Removed section = a section drawn away from the main view to show the shape at one cut','Often enlarged so the detail is clear');});
// ---- Screw threads
G(['Screw threads'],function(){var o='',p=iso(110,150,0.8),q=iso(290,142,0.85),i,r=14,pitch=8,turns=5,t,N=turns*24,h=[];
 o+=cyl(p,0,0,r,0,64,{top:'#e2e8f0',lo:'#cbd5e1',hi:'#94a3b8'});
 for(i=0;i<=N;i++){t=2*Math.PI*i/24;h.push([r*Math.cos(t),r*Math.sin(t),2+pitch*t/(2*Math.PI)]);}
 for(i=0;i<N;i++){var m=(i+0.5)*2*Math.PI/24;if(Math.cos(m)+Math.sin(m)>0){var a=p(h[i][0],h[i][1],h[i][2]),b=p(h[i+1][0],h[i+1][1],h[i+1][2]);o+=ln(a[0],a[1],b[0],b[1],C.navy,2.4);}}
 o+=prism(p,circPts(0,0,22,6),64,12,{top:'#cbd5e1',lo:'#94a3b8',hi:'#64748b'});
 o+=sm(110,172,'external thread\n(on a bolt)',C.red,'middle',12);
 (function(){var L=248,Rr=338,hl=277,hr=309,y0=70,y1=150,k,pl=[[hl,y0-3],[hl,y0]],pr=[[hr,y0]],a=[[hl,y0-3],[hl,y0]],b=[[hr,y0-3],[hr,y0]];
  o+=rc(L,y0,Rr-L,y1-y0,'#e2e8f0',C.navy,{w:2.4});
  for(k=0;k<6;k++){a.push([hl-7,y0+k*13+3],[hl,y0+k*13+13]);b.push([hr+7,y0+k*13+9],[hr,y0+k*13+13]);}
  a.push([hl,y1+3]);b.push([hr,y1+3]);
  o+=pg(P(a.concat(b.slice().reverse())),'#fff','none',0);
  o+='<path d="M'+a.map(function(q){return q[0]+' '+q[1];}).join(' L')+'" fill="none" stroke="'+C.navy+'" stroke-width="2.4" stroke-linejoin="round"/>';
  o+='<path d="M'+b.map(function(q){return q[0]+' '+q[1];}).join(' L')+'" fill="none" stroke="'+C.navy+'" stroke-width="2.4" stroke-linejoin="round"/>';
  for(k=0;k<6;k++){o+=ln(hl+2,y0+k*13+12,hr-2,y0+k*13+2,C.slate,1.5);}
 })();
 o+=sm(293,172,'internal thread\n(inside a nut, cut open)',C.red,'middle',12)+sm(200,60,'a spiral ridge lets parts screw together',C.blue,'middle',12);
 return F('SCREW THREADS',o,'Screw threads = a spiral ridge on a bolt or inside a hole so parts can be screwed together','Drawn with standard conventions on drawings');});
// ---- Construction drawings
G(['Construction drawings'],function(){var o='',x0=96,y0=70,w=208,h=104,t=6;
 o+=rc(x0,y0,w,h,'#f8fafc',C.navy,{w:t});
 o+=ln(x0+w*0.55,y0,x0+w*0.55,y0+h,C.navy,t-1);
 o+=ln(x0+w*0.55,y0+h*0.5,x0+w,y0+h*0.5,C.navy,t-2);
 // door gaps
 o+=ln(x0+w*0.2,y0+h,x0+w*0.2+28,y0+h,'#f8fafc',t+2)+'<path d="M'+(x0+w*0.2+28)+' '+(y0+h)+' A28 28 0 0 0 '+(x0+w*0.2)+' '+(y0+h-28)+'" fill="none" stroke="'+C.red+'" stroke-width="1.8"/>'+ln(x0+w*0.2,y0+h,x0+w*0.2,y0+h-28,C.red,2);
 // window gaps (triple line)
 o+=ln(x0+30,y0,x0+80,y0,'#f8fafc',t+2)+ln(x0+30,y0-2,x0+80,y0-2,C.blue,1.6)+ln(x0+30,y0,x0+80,y0,C.blue,1.6)+ln(x0+30,y0+2,x0+80,y0+2,C.blue,1.6);
 o+=ln(x0+w,y0+h*0.12,x0+w,y0+h*0.38,'#f8fafc',t+2)+ln(x0+w-2,y0+h*0.12,x0+w-2,y0+h*0.38,C.blue,1.6)+ln(x0+w,y0+h*0.12,x0+w,y0+h*0.38,C.blue,1.6)+ln(x0+w+2,y0+h*0.12,x0+w+2,y0+h*0.38,C.blue,1.6);
 o+=sm(x0+54,y0+h*0.55,'LIVING\nROOM',C.slate,'middle',11)+sm(x0+w*0.78,y0+h*0.27,'BED',C.slate,'middle',11)+sm(x0+w*0.78,y0+h*0.77,'KITCHEN',C.slate,'middle',11)
  +sm(x0+54,y0+h+22,'door',C.red,'middle',12)+sm(x0+55,y0-12,'window',C.blue,'middle',12)+sm(x0+w-6,y0-12,'wall',C.navy,'middle',12).replace('x="'+(x0+w-6)+'"','x="'+(x0+w*0.55)+'"')
  +sm(x0+w+14,y0+h+22,'floor plan, scale 1:50',C.slate,'end',11);
 return F('CONSTRUCTION DRAWINGS',o,'Construction drawings = plans used to design and build a building','Floor plans, site plans, location plans and sections');});
// ---- Drawing scales
G(['Drawing scales'],function(){var o='',xs=[70,170,300],sz=[24,48,96],lb=['1:2','1:1','2:1'],tt=['half size','same size','double size'],i,y=150;
 for(i=0;i<3;i++){var s=sz[i],x=xs[i]-s/2;o+=rc(x,y-s*0.7,s,s*0.7,i===1?'#dbeafe':'#e0f2fe',C.navy,{w:2})+ci(xs[i],y-s*0.35,s*0.16,'#fff',C.navy,1.8)
  +sm(xs[i],y+18,lb[i],C.red,'middle',16)+sm(xs[i],y+34,tt[i],C.slate,'middle',12);}
 o+=sm(200,66,'same object, drawn at three scales',C.blue,'middle',13);
 return F('DRAWING SCALES','<g>'+o+'</g>','Drawing scales = standard ratios that make a drawing smaller or larger than the real object','Examples: 1:2, 1:50, 2:1');});
// ---- Pictorial sketching
G(['Pictorial sketching'],function(){var o='',p=iso(176,126,1.0),s=54,c=cube(p,s),i,e;
 function wob(a,b){var m=[(a[0]+b[0])/2+Math.sin(a[0]*0.7+b[1])*1.8,(a[1]+b[1])/2+Math.cos(b[0]*0.5+a[1])*1.8];return '<path d="M'+a[0]+' '+a[1]+' Q'+m[0]+' '+m[1]+' '+b[0]+' '+b[1]+'" fill="none" stroke="'+C.navy+'" stroke-width="2.2" stroke-linecap="round"/>';}
 for(i=0;i<c.E.length;i++){e=c.E[i];if(e[0]===0||e[1]===0)continue;var a=c.q[e[0]],b=c.q[e[1]],dx=(b[0]-a[0])*0.28,dy=(b[1]-a[1])*0.28;o+=ln(a[0]-dx,a[1]-dy,b[0]+dx,b[1]+dy,'#cbd5e1',1.4);}
 for(i=0;i<c.E.length;i++){e=c.E[i];if(e[0]===0||e[1]===0)continue;o+=wob(c.q[e[0]],c.q[e[1]]);}
 o+='<g transform="translate(330,158) rotate(-40)"><rect x="-6" y="-48" width="12" height="44" fill="#fde68a" stroke="'+C.navy+'" stroke-width="1.6"/><polygon points="-6,-4 6,-4 0,12" fill="#fcd9b0" stroke="'+C.navy+'" stroke-width="1.6"/><polygon points="-2,6 2,6 0,12" fill="'+C.navy+'"/><rect x="-6" y="-56" width="12" height="8" fill="#fca5a5" stroke="'+C.navy+'" stroke-width="1.6"/></g>';
 o+=sm(70,84,'light guide\nlines first',C.slate,'middle',12)+ar(100,92,128,104,C.slate,1.8)
  +sm(70,160,'freehand:\nno instruments',C.red,'middle',12);
 return F('PICTORIAL SKETCHING',o,'Pictorial sketching = quick freehand drawings that show an object in 3D','Isometric and perspective sketches are common');});
// ---- Cut and paste
G(['Cut and paste'],function(){var o='';
 o+=sm(96,60,'PAGE 1',C.slate,'middle',12)+sm(304,60,'PAGE 2',C.slate,'middle',12);
 o+=rc(46,68,100,108,'#fff',C.navy,{w:2})+ln(56,152,136,152,'#cbd5e1',3)+ln(56,162,120,162,'#cbd5e1',3)+ln(56,142,100,142,'#cbd5e1',3);
 o+='<rect x="64" y="80" width="64" height="48" fill="none" stroke="'+C.red+'" stroke-width="2" stroke-dasharray="6 4"/>'+tx(96,114,'★',{s:30,c:C.amber});
 o+=sm(96,190,'CUT: taken away',C.red,'middle',12);
 o+=ar(156,104,244,104,C.blue,2.6)+sm(200,92,'✂ cut',C.red,'middle',13)+sm(200,124,'paste',C.green,'middle',13);
 o+=rc(254,68,100,108,'#fff',C.navy,{w:2})+ln(264,152,344,152,'#cbd5e1',3)+ln(264,162,328,162,'#cbd5e1',3)+ln(264,142,308,142,'#cbd5e1',3);
 o+=tx(304,114,'★',{s:30,c:C.amber});
 o+=sm(304,190,'PASTE: put here',C.green,'middle',12);
 return F('CUT AND PASTE',o,'Cut and paste = take something out of one place and put it in another','Copy keeps the original; cut removes it');});
// ---- GIF
G(['GIF'],function(){var o='',xs=[74,200,326],bx=[-14,0,14],i;
 for(i=0;i<3;i++){o+=rc(xs[i]-48,74,96,64,'#f8fafc',C.navy,{w:2})+ci(xs[i]+bx[i],104+(i===1?-12:6),11,i===1?C.amber:C.blue,C.navy,2)+sm(xs[i],154,'frame '+(i+1),C.slate,'middle',12);}
 o+='<path d="M326 162 Q326 194 200 194 Q74 194 74 168" fill="none" stroke="'+C.red+'" stroke-width="2.4" marker-end="url(#gifA)"/><defs><marker id="gifA" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6z" fill="'+C.red+'"/></marker></defs>';
 o+=sm(200,182,'loops again and again',C.red,'middle',12);
 o+=rc(330,52,48,16,C.navy,C.navy,{w:1})+sm(354,64,'.gif',AM,'middle',12)+sm(22,64,'up to 256 colours',C.blue,'start',11);
 return F('GIF',o,'GIF = a small image file, up to 256 colours, that can hold a short looping animation','Used on web pages and in messages');});

})();
