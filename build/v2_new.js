(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,F=X.frame,tl=X.tl;
function lab(x,y,t,c,a,s){return tx(x,y,t,{a:a||'middle',s:s||13,w:800,c:c||C.navy});}
function pth(dd,f,s,w,da){return '<path d="'+dd+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||2)+'" stroke-linejoin="round" stroke-linecap="round"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';}
function G(names,fn){X.sdef('Graphic Communication',names,fn);}

// SURFACE GENERATOR: straight lines on a cone from apex to base
G(['surface generator'],function(){
 var ax=200,ay=64,cx=200,cy=166,rx=84,ry=20,o='';
 o+=pth('M'+(cx-rx)+' '+cy+' A'+rx+' '+ry+' 0 0 1 '+(cx+rx)+' '+cy,null,C.slate,1.6,'5 4'); // back half dashed
 [-50,-130].forEach(function(d){var t=d*Math.PI/180;o+=ln(ax,ay,cx+rx*Math.cos(t),cy+ry*Math.sin(t),C.mut,1.3,'4 4');});
 o+=pth('M'+ax+' '+ay+' L'+(cx-rx)+' '+cy+' A'+rx+' '+ry+' 0 0 0 '+(cx+rx)+' '+cy+' Z','#dbeafe',C.navy,2.4);
 [150,110,30].forEach(function(d){var t=d*Math.PI/180;o+=ln(ax,ay,cx+rx*Math.cos(t),cy+ry*Math.sin(t),C.slate,1.5);});
 var t=70*Math.PI/180,gx=cx+rx*Math.cos(t),gy=cy+ry*Math.sin(t);
 o+=ln(ax,ay,gx,gy,C.red,3.4)+ci(ax,ay,3.5,C.navy)+ci(gx,gy,3.5,C.red);
 o+=lab(ax+10,ay-2,'apex',C.navy,'start',12)+lab(cx-rx-8,cy+5,'base',C.navy,'end',12);
 o+=ar(300,102,236,118,C.red,2)+lab(304,100,'surface\ngenerator',C.red,'start',13);
 return F('SURFACE GENERATOR',o,'A surface generator is a straight line on a curved surface, such as a cone, drawn from the apex to the base.',null);});

// TRAPPED WHITE SPACE
G(['trapped white space'],function(){
 var o='',ox=10;
 o+=rc(100+ox,50,180,112,'#fff',C.slate,{w:1.6});
 o+=rc(112+ox,57,156,13,C.navy,null,{r:2});
 o+=tl(112+ox,78,30,6,9,C.mut,0.8);
 o+=rc(228+ox,78,40,50,C.bl2,C.navy,{w:1.3});
 o+=pg((232+ox)+',124 '+(244+ox)+',100 '+(254+ox)+',114 '+(260+ox)+',106 '+(264+ox)+',124',C.bl3,C.navy,1.2);
 o+=tl(112+ox,136,156,3,8,C.mut,0.5);
 o+=rc(148+ox,78,72,50,'#fee2e2',C.red,{w:2,d:'5 3'});
 o+=lab(184+ox,98,'trapped',C.red,'middle',11)+lab(184+ox,111,'white space',C.red,'middle',11);
 return F('TRAPPED WHITE SPACE',o,'Trapped white space is an island of empty space boxed in by text and images. It looks like a hole in the layout.','Not the empty space around the edge (margins)');});

// PROFILE: closed 2D outline that is extruded
G(['profile'],function(){
 var s=[[0,0],[78,0],[78,26],[26,26],[26,78],[0,78]],o='';
 function T(ox,oy){return s.map(function(p){return [p[0]+ox,p[1]+oy];});}
 function P(a){return a.map(function(p){return p[0]+','+p[1];}).join(' ');}
 var L=T(48,76);o+=pg(P(L),C.bl3,C.navy,2.6)+lab(87,184,'closed 2D profile',C.navy,'middle',12);
 var d=[34,-24],F0=T(222,96),n=F0.length,i;
 for(i=0;i<n;i++){var a=F0[i],b=F0[(i+1)%n],ex=b[0]-a[0],ey=b[1]-a[1],nx=ey,ny=-ex;
  if(nx*d[0]+ny*d[1]>0)o+=pg(P([a,b,[b[0]+d[0],b[1]+d[1]],[a[0]+d[0],a[1]+d[1]]]),'#93c5fd',C.navy,1.8);}
 o+=pg(P(F0),C.bl3,C.navy,2.6)+lab(278,194,'extruded 3D solid',C.navy,'middle',12);
 o+=ar(150,115,200,115,C.red,2.4)+lab(175,105,'extrude',C.red,'middle',12);
 return F('PROFILE',o,'A profile is the closed 2D outline you sketch in CAD, then extrude, revolve or sweep into a 3D form.',null);});

// HEADING
G(['heading'],function(){
 var o=rc(40,54,190,140,'#fff',C.slate,{w:1.6});
 o+=tx(54,90,'Heading',{a:'start',s:26,w:900,c:C.navy});
 o+=rc(54,100,90,8,C.slate,null,{r:3})+tl(54,118,160,5,11,C.mut,0.6);
 o+=ar(246,86,196,86,C.red,2)+lab(252,82,'heading:',C.red,'start',13)+lab(252,98,'the biggest,\nboldest text',C.red,'start',13);
 return F('HEADING',o,'A heading is large, bold text at the top of a page or section. It tells the reader what comes next.',null);});

// SHAPE
G(['shape'],function(){
 var o='';
 o+=ci(80,112,32,C.bl3,C.navy,2.6)+rc(132,80,64,64,C.bl3,C.navy,{w:2.6})+pg('262,80 300,144 224,144',C.bl3,C.navy,2.6);
 o+=pth('M318 128 Q312 94 338 86 Q366 84 366 112 Q368 144 340 142 Q322 142 318 128Z',C.bl3,C.navy,2.6);
 o+=lab(80,168,'circle',C.slate,'middle',12)+lab(164,168,'square',C.slate,'middle',12)+lab(262,168,'triangle',C.slate,'middle',12)+lab(342,168,'free-form',C.slate,'middle',12);
 return F('SHAPE',o,'A shape is a flat 2D area enclosed by lines or curves. It has length and width but no depth.',null);});

// DPM
G(['dpm (damp proof membrane)'],function(){
 var o='',x0=40,x1=250,i;
 o+=rc(x0,64,x1-x0,40,'#e5e7eb',C.slate,{w:1.4});
 [[60,76],[90,92],[120,72],[150,94],[180,78],[210,96],[235,74]].forEach(function(p){o+=ci(p[0],p[1],1.6,C.mut);});
 o+=rc(x0,104,x1-x0,22,'#fde9b8',C.slate,{w:1.2});
 [[56,114],[100,118],[140,112],[190,118],[230,113]].forEach(function(p){o+=ci(p[0],p[1],1.4,C.amber);});
 o+=rc(x0,126,x1-x0,46,'#cbd5e1',C.slate,{w:1.2});
 [[52,136],[78,150],[104,134],[132,152],[160,138],[188,154],[214,136],[236,152],[64,162],[118,164],[172,166],[224,164]].forEach(function(p){o+=pg((p[0]-8)+','+(p[1]+5)+' '+(p[0]-3)+','+(p[1]-6)+' '+(p[0]+8)+','+(p[1]-3)+' '+(p[0]+6)+','+(p[1]+6),'#94a3b8',C.slate,1);});
 o+=rc(x0,102,x1-x0,4,C.navy,null);
 [70,140,210].forEach(function(x){o+=ar(x,194,x,112,C.blue,2);});
 o+=lab(x1+10,88,'concrete slab',C.navy,'start',12)+lab(x1+10,108,'DPM',C.red,'start',13)+lab(x1+10,124,'sand blinding',C.navy,'start',12)+lab(x1+10,152,'hardcore',C.navy,'start',12);
 o+=lab(160,200,'damp from the ground is stopped',C.blue,'middle',11);
 return F('DPM (DAMP PROOF MEMBRANE)',o,'A DPM is a waterproof sheet laid under the concrete floor slab. It stops damp rising from the ground.',null);});

// VOLUMETRIC LIGHTING
G(['volumetric lighting'],function(){
 var o=rc(30,56,340,138,'#1e293b',C.line,{r:8,w:1}),i;
 o+=rc(36,66,10,52,'#fde047',null,{r:2});
 [['M46 70 L350 120 L350 156 Z',0.22],['M46 80 L350 150 L350 186 Z',0.16],['M46 92 L300 190 L350 190 Z',0.12]].forEach(function(b){o+='<path d="'+b[0]+'" fill="#fef9c3" fill-opacity="'+b[1]+'"/>';});
 [[110,92],[150,110],[190,126],[230,138],[270,150],[130,128],[210,160],[250,172],[300,150],[170,150],[90,112]].forEach(function(p){o+=ci(p[0],p[1],1.6,'#fff');});
 o+=rc(262,150,12,44,'#0f172a',null)+rc(256,142,24,10,'#0f172a',null,{r:2});
 o+=lab(200,208,'',C.navy,'middle',12);
 o+=lab(210,80,'visible beams of light',C.bl3,'middle',13)+lab(120,184,'dust / mist in the air',C.bl3,'middle',12);
 return F('VOLUMETRIC LIGHTING',o,'Volumetric lighting makes light beams visible by scattering light through dust, mist or smoke in a 3D scene.',null);});

// IMAGE BASED LIGHTING
G(['image based lighting (ibl)'],function(){
 var o='',cx=200,cy=124,R=62,i;
 o+=ci(cx,cy,R,'#eff6ff',C.blue,2.4);
 o+=ci(cx+34,cy-36,9,'#fde047',C.amber,1.5);
 o+=pth('M'+(cx-60)+' '+(cy+16)+' q18 -14 34 0 t34 0 t34 0',null,C.green,2.4);
 for(i=0;i<8;i++){var a=i*Math.PI/4+0.4,x1=cx+(R-2)*Math.cos(a),y1=cy+(R-2)*Math.sin(a),x2=cx+(R-26)*Math.cos(a),y2=cy+(R-26)*Math.sin(a);o+=ar(x1,y1,x2,y2,C.amber,2);}
 o+=ci(cx,cy,18,'#93c5fd',C.navy,2.2);
 o+=lab(cx-R-8,cy-6,'360° HDRI\nimage',C.blue,'end',12)+lab(cx+R+8,cy+4,'lights the\n3D model',C.navy,'start',12);
 return F('IMAGE BASED LIGHTING (IBL)',o,'IBL lights a 3D scene using a 360° photo (HDRI). The photo gives the scene its real-world light and colour.',null);});


// TANGENT ARCS FIGURE: circles R15 and R25 (centres 60 apart) joined by an external R40 arc and an internal R75 arc
function tanFig(mode){
 var K=2.4;function S(x,y){return [200+(x-35)*K,112-y*K];}
 function P(p){return p[0].toFixed(1)+' '+p[1].toFixed(1);}
 var c1=S(0,0),c2=S(60,0),T1=S(5.45,13.97),T2=S(44.6,19.70),B1=S(-9.79,-11.36),B2=S(70.4,-22.7);
 var r1=15*K,r2=25*K,Re=40*K,Ri=75*K,o='';
 var fillp='M'+P(T1)+' A'+r1+' '+r1+' 0 0 0 '+P(B1)+' A'+Ri+' '+Ri+' 0 0 0 '+P(B2)+' A'+r2+' '+r2+' 0 1 0 '+P(T2)+' A'+Re+' '+Re+' 0 0 1 '+P(T1)+' Z';
 o+=pth(fillp,'#dbeafe',C.navy,2.4);
 o+=ci(c1[0],c1[1],r1,'none',C.mut,1.2)+ci(c2[0],c2[1],r2,'none',C.mut,1.2)+ci(c1[0],c1[1],2.5,C.slate)+ci(c2[0],c2[1],2.5,C.slate);
 o+=lab(c1[0]+4,c1[1]-6,'R15',C.slate,'middle',11)+lab(c2[0],c2[1]-6,'R25',C.slate,'middle',11);
 var ext='M'+P(T2)+' A'+Re+' '+Re+' 0 0 1 '+P(T1),int='M'+P(B1)+' A'+Ri+' '+Ri+' 0 0 0 '+P(B2);
 var ce=(mode==='ext')?C.red:(mode==='conn'?C.blue:C.navy),ci2=(mode==='int')?C.red:(mode==='conn'?C.blue:C.navy);
 if(mode!=='both'){o+=pth(ext,null,ce,4.2)+pth(int,null,ci2,4.2);}
 if(mode==='ext'||mode==='conn'){o+=ci(T1[0],T1[1],4,C.red)+ci(T2[0],T2[1],4,C.red);}
 if(mode==='int'||mode==='conn'){o+=ci(B1[0],B1[1],4,C.red)+ci(B2[0],B2[1],4,C.red);}
 o+=lab(164,64,'R40 external arc',(mode==='ext')?C.red:(mode==='conn'?C.blue:C.slate),'middle',12);
 o+=lab(210,202,'R75 internal arc',(mode==='int')?C.red:(mode==='conn'?C.blue:C.slate),'middle',12);
 return o;}
G(['external tangency'],function(){return F('EXTERNAL TANGENCY',tanFig('ext'),'External arc (R40): it touches each circle on the outside. Its centre is found by adding radii: 15 + 40 and 25 + 40.',null);});
G(['internal tangency'],function(){return F('INTERNAL TANGENCY',tanFig('int'),'Internal arc (R75): both circles sit inside it and it touches each from the inside. Subtract radii: 75 \u2212 15 and 75 \u2212 25.',null);});
G(['connecting arc'],function(){return F('CONNECTING ARC',tanFig('conn'),'A connecting arc joins two circles smoothly, touching each at one point. The R40 arc is external and the R75 arc is internal.',null);});

// INTERNAL / EXTERNAL RADIUS on a component corner
function plate(){return pth('M132 70 H290 V110 H204 A14 14 0 0 0 190 124 V180 H110 V92 A22 22 0 0 1 132 70 Z',C.bl3,C.navy,2.6);}
G(['external radius'],function(){
 var o=plate()+ar(70,62,118,82,C.red,2)+lab(14,56,'external radius',C.red,'start',13)+pth('M110 92 A22 22 0 0 1 132 70',null,C.red,4.2);
 return F('EXTERNAL RADIUS',o,'An external radius is a rounded outside (convex) corner or edge of a component.',null);});
G(['internal radius'],function(){
 var o=plate()+pth('M204 110 A14 14 0 0 0 190 124',null,C.red,4.2)+ar(290,150,206,120,C.red,2)+lab(292,156,'internal radius',C.red,'start',13);
 o+=lab(292,171,'rounded inside',C.slate,'start',12)+lab(292,186,'(concave) corner',C.slate,'start',12);
 return F('INTERNAL RADIUS',o,'An internal radius is a rounded inside (concave) corner where two surfaces meet.',null);});

// CROP family
function img(){return rc(60,58,230,124,'#bae6fd',C.navy,{w:2.2})+ci(176,120,28,'#fde047',C.amber,1.6);}
G(['crop'],function(){
 var o=img()+rc(110,70,130,100,'none',C.red,{w:2.4,d:'6 4'})+lab(300,100,'crop box:',C.red,'start',12)+lab(300,115,'keep this',C.red,'start',12)+lab(175,196,'edges outside the box are cut away',C.slate,'middle',12);
 return F('CROP',o,'To crop is to cut away unwanted outer edges of an image, so the picture is better framed and the subject stands out.',null);});
G(['full crop'],function(){
 var o=img()+rc(144,90,64,60,'none',C.red,{w:2.4,d:'6 4'})+lab(300,100,'tight crop:',C.red,'start',12)+lab(300,115,'right up to',C.red,'start',12)+lab(300,130,'the subject',C.red,'start',12)+lab(175,196,'no spare border left around the subject',C.slate,'middle',12);
 return F('FULL CROP',o,'A full crop trims the image right up to the main subject, with no spare border around it.',null);});
G(['square crop'],function(){
 var o=img()+rc(118,64,112,112,'none',C.red,{w:2.4,d:'6 4'})+lab(300,100,'crop box:',C.red,'start',12)+lab(300,115,'same width',C.red,'start',12)+lab(300,130,'and height',C.red,'start',12)+lab(175,196,'1 : 1 square frame',C.slate,'middle',12);
 return F('SQUARE CROP',o,'A square crop cuts the image to a frame with equal sides (1:1).',null);});

// BOUNDARY REPRESENTATION
G(['boundary representation (b-rep)'],function(){
 var o=X.box(200,112,58)+ar(318,66,222,84,C.red,2)+lab(322,64,'face',C.red,'start',13)+ar(318,112,232,96,C.red,2)+lab(322,116,'edge',C.red,'start',13);
 o+=ci(200,112,5,C.red)+lab(30,162,'vertex (corner)',C.red,'start',12)+ar(70,150,196,114,C.red,2);
 return F('BOUNDARY REPRESENTATION (B-REP)',o,'B-rep describes a solid by its boundary: the faces, edges and vertices (corners) that enclose it.',null);});

// EDGE-DEFINED SURFACE
G(['edge-defined surface'],function(){
 var o=pth('M110 90 Q200 60 290 90 Q306 130 290 170 Q200 200 110 170 Q94 130 110 90 Z','#dbeafe',null,0),i;
 [0.25,0.5,0.75].forEach(function(t){var y=90+80*t,yc=60+140*t,d=8*4*t*(1-t);o+=pth('M'+(110-d)+' '+y+' Q200 '+yc+' '+(290+d)+' '+y,null,C.mut,1.4);
  var x=110+180*t,xc=-40+0;});
 [0.25,0.5,0.75].forEach(function(u){var x=110+180*u;o+=ln(x,90-60*u*(1-u),x,170+60*u*(1-u),C.mut,1.4);});
 o+=pth('M110 90 Q200 60 290 90',null,C.blue,3)+pth('M290 90 Q306 130 290 170',null,C.blue,3)+pth('M290 170 Q200 200 110 170',null,C.blue,3)+pth('M110 170 Q94 130 110 90',null,C.blue,3);
 o+=lab(200,55,'edge curve',C.blue,'middle',12)+lab(200,196,'surface fills the space between the edges',C.slate,'middle',12);
 return F('EDGE-DEFINED SURFACE',o,'An edge-defined surface is a CAD surface whose shape is controlled by the edge curves around it.',null);});

// remove from HOLD lists is done in v2_wrap.js
})();
