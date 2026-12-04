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
function polyl(pts,c,w,da){return '<polyline points="'+P(pts)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';}
function pth(d,fill,stroke,w){return '<path d="'+d+'" fill="'+(fill||'none')+'" stroke="'+(stroke||'none')+'" stroke-width="'+(w||0)+'" stroke-linejoin="round" stroke-linecap="round"/>';}
function disc(x,y,r,f,o){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+C.navy+'" stroke-width="2"'+(o?' fill-opacity="'+o+'"':'')+'/>';}
function hatch(x0,y0,x1,y1,gap,c,w){var o='',k;for(k=x0+y0-(y1-y0);k<=x1+y1;k+=gap){var xa=Math.max(x0,k-y1),xb=Math.min(x1,k-y0);if(xb>xa)o+=ln(xa,k-xa,xb,k-xb,c||C.navy,w||1.3);}return o;}
var G2=G;
// ---- Colour wheel
G2(['Colour wheel'],function(){var o='',cx=130,cy=126,R=60,i,cols=['#fde047','#fbbf24','#f97316','#ef5a35','#dc2626','#be185d','#7c3aed','#4f46e5','#2563eb','#0d9488','#16a34a','#84cc16'];
 for(i=0;i<12;i++){var a0=(-90+i*30-15)*Math.PI/180,a1=(-90+i*30+15)*Math.PI/180;
  o+=pth('M'+cx+' '+cy+' L'+(cx+R*Math.cos(a0))+' '+(cy+R*Math.sin(a0))+' A'+R+' '+R+' 0 0 1 '+(cx+R*Math.cos(a1))+' '+(cy+R*Math.sin(a1))+' Z',cols[i],'#fff',2);}
 o+=ci(cx,cy,60,'none',C.navy,2.2);
 var r=[cx+R*Math.cos(-90*Math.PI/180+4*30*Math.PI/180),cy+R*Math.sin(-90*Math.PI/180+4*30*Math.PI/180)],g=[2*cx-r[0],2*cy-r[1]];
 o+=ln(r[0],r[1],g[0],g[1],'#fff',2.4).replace('<line','<line stroke-dasharray="5 4"');
 o+=sm(392,76,'primary: red, yellow, blue',C.navy,'end',12)+sm(392,98,'secondary: orange, green, purple',C.navy,'end',12)+sm(392,120,'tertiary: the colours in between',C.navy,'end',12)
  +sm(392,156,'opposite colours\ncontrast strongly',C.red,'end',12);
 return F('COLOUR WHEEL',o,'Colour wheel = a circle of colours in order, showing how colours relate','Opposite colours contrast; neighbours harmonise');});
// ---- Primary colour
G2(['Primary colour'],function(){var o='',xs=[90,200,310],cs=['#dc2626','#fde047','#2563eb'],nm=['red','yellow','blue'],i;
 for(i=0;i<3;i++){o+=disc(xs[i],110,34,cs[i])+sm(xs[i],168,nm[i],C.navy,'middle',13);}
 o+=sm(200,66,'basic colours',C.blue,'middle',13)+sm(200,192,'cannot be made by mixing other colours',C.red,'middle',12);
 return F('PRIMARY COLOUR',o,'Primary colour = a basic colour that cannot be made by mixing other colours','In paint: red, yellow and blue');});
// ---- Secondary colour
G2(['Secondary colour'],function(){var o='',cx=150,cy=132,r=38,A=[cx-24,cy+10],B=[cx+24,cy+10],K=[cx,cy-30],id='sc'+(++gid);
 function ccl(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'"/>';}
 o+='<defs><clipPath id="'+id+'a">'+ccl(A)+'</clipPath><clipPath id="'+id+'b">'+ccl(B)+'</clipPath><clipPath id="'+id+'k">'+ccl(K)+'</clipPath></defs>';
 o+=disc(A[0],A[1],r,'#f87171')+disc(B[0],B[1],r,'#fde047')+disc(K[0],K[1],r,'#60a5fa');
 o+='<g clip-path="url(#'+id+'a)"><circle cx="'+B[0]+'" cy="'+B[1]+'" r="'+r+'" fill="#f97316"/></g><g clip-path="url(#'+id+'b)"><circle cx="'+K[0]+'" cy="'+K[1]+'" r="'+r+'" fill="#16a34a"/></g><g clip-path="url(#'+id+'k)"><circle cx="'+A[0]+'" cy="'+A[1]+'" r="'+r+'" fill="#7c3aed"/></g>';
 o+=ci(A[0],A[1],r,'none',C.navy,2)+ci(B[0],B[1],r,'none',C.navy,2)+ci(K[0],K[1],r,'none',C.navy,2);
 o+=sm(cx-66,cy+58,'red',C.navy,'middle',12)+sm(cx+66,cy+58,'yellow',C.navy,'middle',12)+sm(cx+62,cy-52,'blue',C.navy,'middle',12);
 o+=sm(392,78,'two primaries mixed\nmake a secondary:',C.blue,'end',12)+sm(392,122,'red + yellow = orange',C.navy,'end',12)+sm(392,142,'yellow + blue = green',C.navy,'end',12)+sm(392,162,'blue + red = purple',C.navy,'end',12);
 return F('SECONDARY COLOUR',o,'Secondary colour = a colour made by mixing two primary colours','Orange, green and purple');});
// ---- Tertiary colour
G2(['Tertiary colour'],function(){var o='',xs=[70,180,310];
 o+=disc(70,116,32,'#2563eb')+sm(70,166,'blue\n(primary)',C.navy,'middle',12)+sm(125,120,'+',C.navy,'middle',24)
  +disc(180,116,32,'#16a34a')+sm(180,166,'green\n(secondary)',C.navy,'middle',12)+sm(245,120,'=',C.navy,'middle',24)
  +disc(310,116,32,'#0d9488')+sm(310,166,'blue-green\n(tertiary)',C.red,'middle',12);
 o+=sm(200,66,'a primary + the secondary next to it',C.blue,'middle',13);
 return F('TERTIARY COLOUR',o,'Tertiary colour = a primary colour mixed with the secondary colour next to it','For example blue-green or red-orange');});
// ---- Colour mood
G2(['Colour mood'],function(){var o='',i;
 o+=rc(34,66,150,100,'#e0f2fe',C.navy,{w:2});o+=polyl([[44,110],[70,98],[96,110],[122,98],[148,110],[174,98]],'#0d9488',4)+polyl([[44,132],[70,120],[96,132],[122,120],[148,132],[174,120]],'#2563eb',4)+polyl([[44,154],[70,142],[96,154],[122,142],[148,154],[174,142]],'#60a5fa',4);
 o+=rc(216,66,150,100,'#fee2e2',C.navy,{w:2});o+=polyl([[226,150],[246,86],[266,150],[286,86],[306,150],[326,86],[346,150]],'#dc2626',4)+polyl([[226,150],[246,108],[266,150],[286,108],[306,150],[326,108],[346,150]],'#f97316',3);
 o+=sm(109,184,'calm',C.blue,'middle',14)+sm(291,184,'excited',C.red,'middle',14)+sm(200,60,'',C.slate);
 return F('COLOUR MOOD',o,'Colour mood = the feeling that colours give to the person looking at them','Cool colours often feel calm; warm colours often feel energetic');});
// ---- Focal point
G2(['Focal point'],function(){var o='',i,xs=[60,100,140,260,300,340];
 o+=rc(40,60,320,126,'#f8fafc',C.navy,{w:2});
 [[54,72],[92,72],[54,150],[92,150],[296,72],[326,72],[296,150],[326,150]].forEach(function(q){o+=rc(q[0],q[1],34,26,'#cbd5e1','#94a3b8',{w:1});});
 o+=rc(150,86,100,54,'#dc2626',C.navy,{w:2.4})+sm(200,119,'BUY',AM,'middle',18);
 o+=sm(200,166,'the eye goes here first',C.red,'middle',12);
 return F('FOCAL POINT',o,'Focal point = the part of a design the eye sees first','Made to stand out by size, colour, contrast or position');});
// ---- Silhouette
G2(['Silhouette'],function(){var o='',m='M44 168 L90 92 L116 128 L146 78 L190 168 Z';
 o+=pth(m,'#bfdbfe',C.navy,2.2)+pth('M146 78 L130 104 L146 98 L158 106 Z','#fff',C.navy,1.4)+pth('M90 92 L80 108 L92 104 L102 110 Z','#fff',C.navy,1.4)+ci(70,152,5,'#16a34a',C.navy,1.2)+ci(168,154,5,'#16a34a',C.navy,1.2)+ln(110,168,130,134,'#94a3b8',1.4);
 o+=ar(198,122,232,122,C.slate,2.4);
 o+=pth('M244 168 L290 92 L316 128 L346 78 L390 168 Z',C.navy,C.navy,2);
 o+=sm(117,186,'with detail',C.slate,'middle',12)+sm(317,186,'silhouette: no detail',C.red,'middle',12);
 return F('SILHOUETTE','<g transform="translate(-12,0)">'+o+'</g>','Silhouette = the solid dark shape of an object, with no detail inside','Easy to recognise from the outline alone');});
// ---- Golden ratio
G2(['Golden ratio'],function(){var o='',x0=118,y0=70,W=162,H=100;
 o+=rc(x0,y0,W,H,'#eff6ff',C.navy,{w:2.4})+ln(x0+100,y0,x0+100,y0+H,C.navy,1.6)+ln(x0+100,y0+62,x0+W,y0+62,C.navy,1.6)+ln(x0+138,y0+62,x0+138,y0+H,C.navy,1.6);
 o+=pth('M'+x0+' '+(y0+H)+' A100 100 0 0 1 '+(x0+100)+' '+y0+' A62 62 0 0 1 '+(x0+W)+' '+(y0+62)+' A38 38 0 0 1 '+(x0+138)+' '+(y0+H),'none',C.red,3.4);
 o+=sm(x0+50,y0+H+18,'1',C.navy,'middle',13)+sm(x0+100+31,y0+H+18,'0.6',C.navy,'middle',13)
  +sm(392,98,'about 1 : 1.6',C.red,'end',14)+sm(392,120,'looks balanced\nand pleasing',C.blue,'end',12)+sm(70,100,'',C.slate);
 return F('GOLDEN RATIO',o,'Golden ratio = a proportion of about 1 to 1.6 that looks balanced and pleasing','Each square cut off leaves a smaller rectangle of the same shape');});
// ---- Dynamic effects
G2(['Dynamic effects'],function(){var o='',i;
 o+=rc(34,64,150,108,'#f8fafc',C.navy,{w:2})+rc(216,64,150,108,'#f8fafc',C.navy,{w:2});
 for(i=0;i<4;i++)o+=rc(48,76+i*24,122,16,i%2?'#bfdbfe':'#93c5fd',C.navy,{w:1.4});
 o+='<g clip-path="url(#dyc)"><defs><clipPath id="dyc"><rect x="216" y="64" width="150" height="108"/></clipPath></defs>';
 for(i=0;i<5;i++)o+='<polygon points="'+(214+i*34)+',172 '+(240+i*34)+',172 '+(300+i*34)+',64 '+(274+i*34)+',64" fill="'+(i%2?'#fca5a5':'#dc2626')+'" stroke="'+C.navy+'" stroke-width="1.4"/>';
 o+='</g>';
 o+=sm(109,188,'static: flat, still',C.slate,'middle',12)+sm(291,188,'dynamic: diagonals, movement',C.red,'middle',12);
 return F('DYNAMIC EFFECTS',o,'Dynamic effects = design techniques that make a layout feel as if it is moving','Diagonal lines and tilted shapes are common');});
// ---- Radial balance
G2(['Radial balance'],function(){var o='',cx=150,cy=120,i;
 o+=ci(cx,cy,64,'none','#94a3b8',1.6).replace('<circle','<circle stroke-dasharray="5 4"');
 for(i=0;i<8;i++){var a=i*45;o+='<ellipse cx="'+cx+'" cy="'+(cy-36)+'" rx="12" ry="26" fill="'+(i%2?'#fca5a5':'#f87171')+'" stroke="'+C.navy+'" stroke-width="1.8" transform="rotate('+a+' '+cx+' '+cy+')"/>';}
 o+=ci(cx,cy,14,'#fde047',C.navy,2);
 o+=sm(392,98,'parts spread out\nin a circle from',C.blue,'end',12)+sm(392,136,'one centre point',C.blue,'end',12);
 return F('RADIAL BALANCE',o,'Radial balance = parts arranged in a circle around one centre point','Like petals, spokes or ripples');});
// ---- Negative space
G2(['Negative space'],function(){var o='',cx=200;
 o+=rc(120,66,160,108,C.navy,C.navy,{w:2});
 o+=pth('M184 66 C184 90 172 96 172 120 C172 148 186 152 184 174 L216 174 C214 152 228 148 228 120 C228 96 216 90 216 66 Z','#fff',C.navy,2);
 o+=sm(60,100,'main shape',C.navy,'middle',12)+ar(94,104,126,112,C.navy,1.8)
  +sm(392,82,'negative space',C.red,'end',12)+ar(330,90,214,112,C.red,2.2)+sm(392,98,'(the empty area\nforms a vase)',C.slate,'end',11);
 return F('NEGATIVE SPACE','<g transform="translate(-14,0)">'+o+'</g>','Negative space = the empty area around and between the main shapes','It can form a shape of its own');});
// ---- Manual illustration
G2(['Manual illustration'],function(){var o='',cx=150,cy=130,i;
 o+=rc(60,60,180,128,'#fffef5',C.navy,{w:2});
 o+='<ellipse cx="'+cx+'" cy="96" rx="34" ry="10" fill="#fff" stroke="'+C.navy+'" stroke-width="2"/><path d="M116 96 L120 160 Q150 176 180 160 L184 96" fill="#fca5a5" stroke="'+C.navy+'" stroke-width="2"/><path d="M184 108 Q214 108 210 134 Q206 152 182 148" fill="none" stroke="'+C.navy+'" stroke-width="3"/>';
 o+=hatch(124,100,176,160,8,'#dc2626',1.1);
 o+='<ellipse cx="'+cx+'" cy="96" rx="34" ry="10" fill="#fff" stroke="'+C.navy+'" stroke-width="2"/>';
 var cols=['#dc2626','#2563eb','#16a34a'];for(i=0;i<3;i++)o+='<g transform="translate('+(280+i*30)+',150) rotate(-60)"><rect x="-5" y="-40" width="10" height="44" fill="'+cols[i]+'" stroke="'+C.navy+'" stroke-width="1.4"/><polygon points="-5,4 5,4 0,14" fill="#fcd9b0" stroke="'+C.navy+'" stroke-width="1.4"/></g>';
 o+=sm(314,82,'pens and markers',C.slate,'middle',12)+sm(314,98,'by hand',C.red,'middle',12);
 return F('MANUAL ILLUSTRATION',o,'Manual illustration = a drawing made by hand with pencils, markers or pens','Made by hand, not on a computer');});
// ---- Drawing sets
G2(['Drawing sets'],function(){var o='',xs=[76,200,324],t=['ASSEMBLY','PART 1','PART 2'],i;
 for(i=0;i<3;i++){o+=rc(xs[i]-54,64,108,92,'#fff',C.navy,{w:2})+rc(xs[i]-54,64,108,14,C.navy,C.navy,{w:1})+sm(xs[i],75,t[i],AM,'middle',10);}
 o+=rc(48,96,56,34,'#93c5fd',C.navy,{w:1.6})+ci(76,113,8,'#fff',C.navy,1.6);
 o+=rc(176,96,48,34,'#93c5fd',C.navy,{w:1.6});
 o+=ci(324,113,16,'#fde68a',C.navy,1.8)+ci(324,113,6,'#fff',C.navy,1.4);
 o+=sm(76,146,'',C.slate)+sm(200,184,'together they describe one product',C.red,'middle',12);
 return F('DRAWING SETS','<g>'+o+'</g>','Drawing sets = a group of drawings that together describe one product or building','For example an assembly drawing and a drawing of each part');});
// ---- Showing flat surfaces
G2(['Showing flat surfaces'],function(){var o='';
 o+=rc(50,96,300,44,'#dbeafe',C.navy,{w:2.2});
 o+=rc(180,96,70,44,'#fff',C.navy,{w:2.2})+ln(180,96,250,140,C.navy,1.2)+ln(180,140,250,96,C.navy,1.2);
 o+=ln(50,118,350,118,C.red,1.6).replace('<line','<line stroke-dasharray="9 3 2 3"');
 o+=sm(215,78,'thin crossed lines = flat surface',C.red,'middle',12)+ar(215,82,215,94,C.red,1.8)
  +sm(110,172,'round shaft',C.slate,'middle',12)+sm(215,172,'flat for a spanner',C.slate,'middle',12);
 return F('SHOWING FLAT SURFACES','<g>'+o+'</g>','Showing flat surfaces = thin crossed lines on a round part show that a face is flat','A drawing convention');});
// ---- Showing a web
G2(['Showing a web'],function(){var o='',id='sw'+(++gid);
 o+=rc(100,150,200,22,'#fff',C.navy,{w:2.2})+hatch(100,150,300,172,7,C.navy,1.2)+rc(100,66,22,84,'#fff',C.navy,{w:2.2})+hatch(100,66,122,150,7,C.navy,1.2);
 o+=rc(100,150,200,22,'none',C.navy,{w:2.2})+rc(100,66,22,84,'none',C.navy,{w:2.2});
 o+=pg('122,92 122,150 200,150',BLUE.top,C.navy,2.4);
 o+=sm(300,88,'web (rib):\nnot hatched',C.red,'middle',12)+ar(262,92,192,134,C.red,2)
  +sm(276,140,'hatched',C.slate,'start',11).replace(/.*/,'')
  +sm(210,190,'section cut lengthways through the web',C.slate,'middle',11);
 return F('SHOWING A WEB',o,'Showing a web = a thin supporting wall cut lengthways in a section is not hatched','So it does not look like a solid block');});
// ---- Partial views
G2(['Partial views'],function(){function T(p){return [p[0]*1.25-6,p[1]*1.25-34];}var o='',dx=-6,dy=6,n=[0.7071,-0.7071],pts=function(a){return a.map(function(q){return [q[0]+dx,q[1]+dy];});};
 var S0=[110,120],S1=[154,164],d0=26,dd=48;
 function off(p,k){return [p[0]+dx+n[0]*k,p[1]+dy+n[1]*k];}
 var A=off(S0,d0),B=off(S1,d0),Bb=off(S1,d0+dd),Aa=off(S0,d0+dd);
 // main view (front elevation of a block with a sloping end)
 o+=pg(P(pts([[46,164],[46,120],[110,120],[154,164]])),'#dbeafe',C.navy,2.4)+ln(S0[0]+dx,S0[1]+dy,S1[0]+dx,S1[1]+dy,C.red,3.6);
 // projection lines
 o+=polyl([[S0[0]+dx,S0[1]+dy],A],C.slate,1.4,'5 4')+polyl([[S1[0]+dx,S1[1]+dy],B],C.slate,1.4,'5 4');
 // partial view: true shape of the sloping face only, with a break line at the far end
 var wav=[],k;for(k=0;k<=8;k++){var t=k/8,bx=Aa[0]+(Bb[0]-Aa[0])*t,by=Aa[1]+(Bb[1]-Aa[1])*t,jit=(k%2?3:-3);wav.push([bx+n[0]*jit,by+n[1]*jit]);}
 o+=pg(P([A,B,Bb,Aa]),'#fff','none',0)+'<polygon points="'+P([A,B,Bb,Aa])+'" fill="#dbeafe" stroke="none"/>';
 o+=polyl([Aa,A,B,Bb],C.navy,2.4)+polyl(wav,C.red,2.6);
 var cx=(A[0]+B[0]+Bb[0]+Aa[0])/4,cy=(A[1]+B[1]+Bb[1]+Aa[1])/4;o+=ci(cx,cy+2,9,'#fff',C.navy,2);
 var mid=[(Aa[0]+Bb[0])/2,(Aa[1]+Bb[1])/2],Tm=T(mid),Ts=T([S0[0]+dx,S0[1]+dy]);
 o='<g transform="translate(-6,-34) scale(1.25)">'+o+'</g>';
 o+=sm(60,194,'main view',C.slate,'middle',12)+sm(70,86,'sloping face\n(edge-on)',C.red,'middle',11)+ar(98,102,Ts[0]-2,Ts[1]-2,C.red,1.8)
  +sm(330,92,'partial view:\ntrue shape of the\nsloping face only',C.blue,'middle',12)+sm(330,166,'break line',C.red,'middle',11)+ar(300,160,Tm[0]+8,Tm[1]-4,C.red,1.8);
 return F('PARTIAL VIEWS',o,'Partial views = a view that shows only the useful part of an object','The rest is left out to save time and space');});
// ---- Digital advertising
G2(['Digital advertising'],function(){var o='';
 o+=rc(46,70,170,104,'#f8fafc',C.navy,{w:2.4})+rc(120,174,22,12,ST3,C.navy,{w:1.4})+rc(52,76,158,92,'#fff',C.slate,{w:1});
 o+=ln(60,88,150,88,'#cbd5e1',4)+ln(60,98,130,98,'#cbd5e1',4)+rc(60,110,86,44,'#fde68a',C.red,{w:2})+sm(103,136,'AD',C.red,'middle',16)+ln(156,110,200,110,'#cbd5e1',4)+ln(156,120,196,120,'#cbd5e1',4);
 o+=rc(262,66,66,118,'#f8fafc',C.navy,{w:2.4})+rc(268,80,54,70,'#fff',C.slate,{w:1})+rc(272,86,46,28,'#fde68a',C.red,{w:2})+sm(295,106,'AD',C.red,'middle',13)+ln(272,122,316,122,'#cbd5e1',3)+ci(295,168,6,'#cbd5e1',C.navy,1.4);
 o+=sm(130,196,'website',C.slate,'middle',12)+sm(295,198,'app / social media',C.slate,'middle',11);
 return F('DIGITAL ADVERTISING',o,'Digital advertising = adverts shown on screens, such as websites, apps and social media','Shown on a screen, not on paper');});
// ---- Internet advertising
G2(['Internet advertising'],function(){var o='';
 o+=rc(40,62,320,124,'#fff',C.navy,{w:2.4})+rc(40,62,320,16,ST3,C.navy,{w:2})+rc(70,66,200,8,'#fff',C.navy,{w:1})+sm(78,74,'www',C.slate,'start',8);
 o+=rc(60,86,280,22,'#fde68a',C.red,{w:2})+sm(200,102,'BANNER ADVERT',C.red,'middle',12);
 o+=rc(60,118,120,58,'#0f172a',C.navy,{w:2})+'<polygon points="106,134 106,160 130,147" fill="#fff"/>'+sm(120,186,'',C.slate)
  +rc(206,120,110,56,'#fff',C.red,{w:2.4})+sm(261,140,'POP-UP',C.red,'middle',12)+sm(261,160,'x',C.slate,'middle',12);
 o+=sm(120,196,'video advert',C.slate,'middle',11)+sm(261,196,'pop-up advert',C.slate,'middle',11);
 return F('INTERNET ADVERTISING',o,'Internet advertising = adverts shown online, such as banners, pop-ups and video adverts','Part of digital advertising');});
// ---- Graphics in society
G2(['Graphics in society'],function(){var o='';
 o+=ci(200,118,10,'#fff',C.navy,2)+ln(200,128,200,158,C.navy,2.4)+ln(200,138,184,150,C.navy,2.2)+ln(200,138,216,150,C.navy,2.2)+ln(200,158,188,180,C.navy,2.4)+ln(200,158,212,180,C.navy,2.4);
 o+=pg('64,128 94,128 79,98','#fde047',C.red,3)+sm(79,124,'!',C.navy,'middle',14)+sm(79,146,'road sign:\nsafety',C.slate,'middle',11)+ar(98,114,176,124,C.slate,1.8);
 o+=rc(300,92,64,44,'#fde68a',C.red,{w:2.4})+sm(332,120,'SALE',C.red,'middle',14)+sm(332,150,'advert:\nbuying',C.slate,'middle',11)+ar(296,114,226,124,C.slate,1.8);
 o+=sm(200,76,'graphics affect what people think, buy and do',C.blue,'middle',12);
 return F('GRAPHICS IN SOCIETY',o,'Graphics in society = how graphics, such as adverts and signs, affect people and the world','Signs, adverts, media and information');});

})();
