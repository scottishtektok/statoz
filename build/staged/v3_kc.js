// Terms added from the teacher's video list (19 Nov 2026). Staged until approved.
(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,F=X.frame,sd=X.sdef;
var W1='#f3dfb5',W2='#d9a864',W3='#a8742f',W4='#7a4a1c',ST='#cbd5e1',ST2='#94a3b8',ST3='#64748b',STD='#475569';
function lab(x,y,t,c,a,s){return tx(x,y,t,{a:a||'middle',s:s||12,w:800,c:c||C.red});}
function pth(dd,f,s,w,da){return '<path d="'+dd+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||2)+'" stroke-linejoin="round" stroke-linecap="round"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';}
function vt(x,y,t,c,sz){return '<text x="'+x+'" y="'+y+'" transform="rotate(-90 '+x+' '+y+')" text-anchor="middle" font-size="'+(sz||13)+'" font-weight="800" fill="'+c+'">'+t+'</text>';}
function PW(n,f){sd('Practical Woodworking',n,f);}
function PM(n,f){sd('Practical Metalworking',n,f);}
function ES(n,f){sd('Engineering Science',n,f);}
function GC(n,f){sd('Graphic Communication',n,f);}

// ---------- G clamp ----------
PW(['G clamp'],function(){var o='';
 o+=rc(160,108,110,22,W2,C.navy,{w:2})+rc(160,130,110,22,W3,C.navy,{w:2});
 o+=pth('M262 168 H128 V68 H262',null,STD,13)+pth('M262 168 H128 V68 H262',null,ST,8);
 o+=rc(222,40,8,66,ST2,C.navy,{w:1.5})+rc(200,34,52,8,STD,C.navy,{w:1.5})+rc(212,100,28,8,ST3,C.navy,{w:1.5});
 o+=ar(300,62,300,98,C.red,2.2)+lab(300,56,'tighten the screw',C.red);
 o+=lab(80,114,'G-shaped\nframe',C.blue,'middle',12);
 o+=ar(330,142,274,134,C.blue,2)+lab(332,162,'glued joint\nheld tight',C.blue,'middle',11);
 return F('G CLAMP',o,'G clamp = a clamp shaped like a G that holds wood tight with a screw','Used to hold a glued joint while it dries');});

// ---------- Band clamp ----------
PW(['Band clamp'],function(){var o='';
 o+=rc(150,68,100,100,'none',null)+rc(150,68,100,20,W3,C.navy,{w:2})+rc(150,148,100,20,W3,C.navy,{w:2})+rc(150,88,20,60,W2,C.navy,{w:2})+rc(230,88,20,60,W2,C.navy,{w:2});
 o+=rc(138,56,124,124,'none','#334155',{w:4,r:6})+rc(262,106,22,24,ST,C.navy,{w:2})+ci(273,118,4,ST3,C.navy,1.4);
 o+=ar(110,118,148,118,C.red,2.4)+ar(302,160,262,160,C.red,2.4)+ar(200,38,200,66,C.red,2.4)+ar(200,196,200,170,C.red,2.4);
 o+=lab(70,112,'strap pulls\nevery side in',C.red,'middle',11)+lab(334,104,'buckle\ntightens it',C.blue,'middle',11)+lab(200,124,'frame',C.slate,'middle',12);
 return F('BAND CLAMP',o,'Band clamp = a strap round a frame, tightened to hold all the sides together','Used while glue dries on frames and odd shapes');});

// ---------- Knifing and notching ----------
PW(['Knifing and notching'],function(){var o='';
 o+=rc(60,100,280,56,W1,C.navy,{w:2})+rc(200,100,140,56,W2,null);
 o+=ln(200,92,200,164,C.red,2.2);
 o+=pg('200,100 214,100 200,114',STD,C.navy,1.4)+pg('186,100 200,100 200,112',W4,null,0);
 o+=pg('196,58 204,58 204,88 200,94 196,88',ST,C.navy,1.6)+rc(194,44,12,14,W3,C.navy,{w:1.5});
 o+=lab(130,126,'keep',C.blue,'middle',12)+lab(270,126,'waste',C.slate,'middle',12);
 o+=ar(110,76,196,92,C.red,2)+lab(88,68,'knife line',C.red,'middle',12);
 o+=ar(290,84,212,108,C.red,2)+lab(300,76,'small V notch',C.red,'middle',12);
 o+=lab(200,182,'the saw starts in the notch, exactly on the line',C.slate,'middle',11);
 return F('KNIFING AND NOTCHING',o,'Knifing and notching = mark with a knife, then cut a small V notch to start the saw','The notch sits on the waste side of the line');});

// ---------- Squareness ----------
PW(['Squareness'],function(){var o='',G='#16a34a';
 o+=rc(48,112,130,54,W2,C.navy,{w:2})+rc(34,100,144,10,ST,C.navy,{w:1.8})+rc(34,100,12,68,ST,C.navy,{w:1.8});
 o+=lab(106,184,'true 90° - no gap',G,'middle',12);
 o+=pg('270,112 394,112 394,166 258,166',W2,C.navy,2)+rc(244,100,150,10,ST,C.navy,{w:1.8})+rc(244,100,12,68,ST,C.navy,{w:1.8});
 o+=lab(320,184,'gap = not square',C.red,'middle',12);
 o+=lab(200,72,'try square held against the end',C.slate,'middle',11);
 return F('SQUARENESS',o,'Squareness = how exactly two edges meet at a right angle (90°)','Checked with a try square');});

// ---------- Granny's tooth ----------
PW(["Granny's tooth"],function(){var o='',K='#1e293b',k=1.1,cx=185,cy=120,i,pz=6;
 function Pn(x,y,z){return [+(cx+(x-0.45*y)*k).toFixed(1),+(cy+(0.6*y-z)*k).toFixed(1)];}
 function P(x,y,z){return Pn(x,y,z).join(',');}
 function poly(arr,f,st,w){return pg(arr.map(function(q){return P(q[0],q[1],q[2]);}).join(' '),f,st||C.navy,w||1.4);}
 function box(x0,x1,y0,y1,z0,z1,ct,cl,cr){
  o+=poly([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],cl);
  o+=poly([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],cr);
  o+=poly([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],ct);}
 // work with a narrow groove running front to back
 box(-75,-10,-46,46,-14,0,W2,W3,W4);
 box(-10,10,-46,46,-14,-10,W3,W3,W4);
 box(10,75,-46,46,-14,0,W2,W3,W4);
 // cutter blade: a steel wedge on the groove floor, thin edge at the front
 o+=poly([[7,-8,-10],[7,4,-10],[7,4,-9],[7,-8,-3]],ST2)+poly([[-7,-8,-3],[7,-8,-3],[7,4,-9],[-7,4,-9]],ST)+poly([[-7,4,-9],[7,4,-9],[7,4,-10],[-7,4,-10]],'#ffffff');
 // octagonal sole plate with an opening over the groove
 var oct=[[-62,-18],[-44,-40],[44,-40],[62,-18],[62,18],[44,40],[-44,40],[-62,18]];
 var op=[[-26,-2],[-18,-8],[18,-8],[26,-2],[26,10],[18,28],[-18,28],[-26,10]];
 var edges=[];for(i=0;i<oct.length;i++)edges.push([oct[i],oct[(i+1)%oct.length]]);
 edges.sort(function(u,v){return (u[0][0]+u[1][0]+u[0][1]+u[1][1])-(v[0][0]+v[1][0]+v[0][1]+v[1][1]);});
 edges.forEach(function(e){var m=(e[0][0]+e[1][0]+e[0][1]+e[1][1]);o+=poly([[e[0][0],e[0][1],0],[e[1][0],e[1][1],0],[e[1][0],e[1][1],pz],[e[0][0],e[0][1],pz]],m>0?ST3:ST2);});
 function pathOf(a){return 'M'+a.map(function(q){return P(q[0],q[1],pz);}).join(' L')+' Z';}
 o+='<path fill-rule="evenodd" fill="'+ST+'" stroke="'+C.navy+'" stroke-width="1.4" d="'+pathOf(oct)+' '+pathOf(op)+'"/>';
 // tapered knob handles, angled up and outward
 [-1,1].forEach(function(d){var b=Pn(d*46,0,pz),t=Pn(d*62,0,24),m=Pn(d*72,0,32);
  o+=ln(b[0],b[1],t[0],t[1],K,10)+'<circle cx="'+(m[0])+'" cy="'+(m[1]-2)+'" r="14" fill="'+K+'" stroke="'+C.navy+'" stroke-width="1.6"/>'+ci(m[0]-4,m[1]-8,3,'#64748b',null);});
 // tapered tower frame with a window and threaded rod
 function T(t){return {h:16-6*t,y0:-8+3*t,y1:4-3*t,z:pz+t*44};}
 var A=T(0),B=T(1);
 o+=poly([[-A.h,A.y1,A.z],[A.h,A.y1,A.z],[B.h,B.y1,B.z],[-B.h,B.y1,B.z]],ST2);
 o+=poly([[A.h,A.y0,A.z],[A.h,A.y1,A.z],[B.h,B.y1,B.z],[B.h,B.y0,B.z]],ST3);
 o+=poly([[-B.h,B.y0,B.z],[B.h,B.y0,B.z],[B.h,B.y1,B.z],[-B.h,B.y1,B.z]],ST);
 var w1=T(0.12),w2=T(0.8);
 o+=poly([[-w1.h*0.75,w1.y1,w1.z],[w1.h*0.75,w1.y1,w1.z],[w2.h*0.75,w2.y1,w2.z],[-w2.h*0.75,w2.y1,w2.z]],'#1e293b','#0f172a',1.2);
 // shaft: threaded inside the window, smooth below, ending on the blade
 var a0=Pn(0,-2,w2.z),a1=Pn(0,-2,-3);
 o+=ln(a0[0],a0[1],a1[0],a1[1],ST,8);
 for(i=0;i<9;i++){var yy=a0[1]+2+i*4;if(yy<Pn(0,-2,pz+6)[1])o+=ln(a0[0]-4,yy,a0[0]+4,yy,STD,1.1);}
 var q0=P(0,-2,50).split(','),q1=P(0,-2,58).split(',');
 o+=ln(q0[0],q0[1],q1[0],q1[1],ST,12);
 for(i=0;i<3;i++){var yy2=+q0[1]-2-i*3;o+=ln(+q0[0]-6,yy2,+q0[0]+6,yy2,STD,1.2);}
 o+=ar(300,62,196,58,C.blue,2)+lab(340,58,'thread: turn to\nset the depth',C.blue,'middle',11);
 o+=ar(336,104,292,94,C.blue,2)+lab(352,116,'handle',C.blue,'middle',12);
 o+=lab(200,186,'wedge blade at 90° to the shaft levels the groove floor',C.red,'middle',10);
 return F("GRANNY'S TOOTH",o,"Granny's tooth = a hand router that makes the floor of a groove flat",'The cutter blade is set to the depth you want');});

// ---------- Turning blank ----------
PW(['Turning blank'],function(){var o='',cx=[78,200,322],cy=112,i;
 o+=rc(cx[0]-34,cy-34,68,68,W2,C.navy,{w:2.2});
 o+=pg((cx[1]-14)+','+(cy-34)+' '+(cx[1]+14)+','+(cy-34)+' '+(cx[1]+34)+','+(cy-14)+' '+(cx[1]+34)+','+(cy+14)+' '+(cx[1]+14)+','+(cy+34)+' '+(cx[1]-14)+','+(cy+34)+' '+(cx[1]-34)+','+(cy+14)+' '+(cx[1]-34)+','+(cy-14),W2,C.navy,2.2);
 o+=ci(cx[2],cy,34,W2,C.navy,2.2);
 for(i=0;i<3;i++)o+=ln(cx[i]-8,cy,cx[i]+8,cy,C.red,1.8)+ln(cx[i],cy-8,cx[i],cy+8,C.red,1.8);
 o+=ar(118,cy,160,cy,C.blue,2.4)+ar(242,cy,284,cy,C.blue,2.4);
 o+=lab(78,172,'square blank',C.slate,'middle',12)+lab(200,172,'corners planed off',C.slate,'middle',12)+lab(322,172,'turned round\non the lathe',C.slate,'middle',12);
 o+=lab(78,64,'mark the centre',C.red,'middle',11);
 return F('TURNING BLANK',o,'Turning blank = a piece of wood prepared to be turned on a lathe','Shown from the end');});

// ---------- Twist drill bit (woodwork and metalwork) ----------
function twist(){var o='',i;
 o+=rc(40,108,92,20,ST3,C.navy,{w:2})+rc(132,100,170,36,ST2,C.navy,{w:2})+pg('302,100 330,118 302,136',ST,C.navy,2);
 for(i=0;i<5;i++){var x=146+i*30;o+=pth('M'+x+' 100 C'+(x+16)+' 108 '+(x+8)+' 128 '+(x+26)+' 136',null,STD,5);}
 o+=ln(330,118,302,100,C.red,1.6)+ln(330,118,302,136,C.red,1.6);
 o+=ar(86,84,86,106,C.blue,2)+lab(86,58,'shank\n(held in the chuck)',C.blue,'middle',11);
 o+=ar(220,162,220,140,C.red,2)+lab(220,178,'spiral flutes carry waste out',C.red,'middle',11);
 o+=ar(350,84,326,112,C.red,2)+lab(350,64,'two cutting\nlips at the tip',C.red,'middle',11);
 return F('TWIST DRILL BIT',o,'Twist drill bit = a drill bit with spiral grooves that cuts round holes','Used in wood, metal and plastic');}
PW(['Twist drill bit'],twist);
PM(['Twist drill bit'],twist);

// ---------- Tee halving joint ----------
function inset(){return rc(292,96,76,16,W3,C.navy,{w:1.6})+rc(292,112,76,16,W2,C.navy,{w:1.6})+lab(330,86,'side view',C.slate,'middle',11)+lab(330,148,'half + half =\nfull thickness',C.blue,'middle',11);}
PW(['Tee halving joint'],function(){var o='';
 o+=rc(40,64,220,40,W3,C.navy,{w:2.2})+rc(120,104,40,76,W2,C.navy,{w:2.2})+rc(120,64,40,40,'none',C.red,{w:2,d:'5 4'});
 o+=ar(206,176,160,150,C.red,2)+lab(230,190,'stem meets the middle',C.red,'middle',11);
 o+=ar(70,146,122,102,C.red,2)+lab(66,166,'half the thickness\ncut from each',C.red,'middle',11);
 o+=inset();
 return F('TEE HALVING JOINT',o,'Tee halving joint = one piece meets the middle of another; half is cut from each','The two pieces fit together flush');});

// ---------- Corner halving joint ----------
PW(['Corner halving joint'],function(){var o='';
 o+=rc(40,64,190,40,W3,C.navy,{w:2.2})+rc(190,64,40,116,W2,C.navy,{w:2.2})+rc(190,64,40,40,'none',C.red,{w:2,d:'5 4'});
 o+=ar(110,160,188,100,C.red,2)+lab(100,176,'half the thickness\ncut from each end',C.red,'middle',11);
 o+=inset();
 return F('CORNER HALVING JOINT',o,'Corner halving joint = two pieces meet at a corner; half is cut from each','The ends fit together flush to make an L');});

// ---------- Machine vice ----------
PM(['Machine vice'],function(){var o='';
 o+=rc(40,160,320,16,ST3,C.navy,{w:2})+rc(100,148,180,14,ST2,C.navy,{w:2});
 o+=rc(108,86,26,62,ST,C.navy,{w:2})+rc(236,86,26,62,ST,C.navy,{w:2})+rc(134,100,102,48,'#94a3b8',C.navy,{w:2});
 o+=rc(262,114,58,12,ST2,C.navy,{w:1.8})+ln(320,98,320,142,STD,6)+ci(320,98,5,ST,C.navy,1.4)+ci(320,142,5,ST,C.navy,1.4);
 o+=ar(346,76,326,94,C.blue,2)+lab(352,52,'handle turns\nthe screw',C.blue,'middle',11);
 o+=lab(121,78,'fixed jaw',C.slate,'middle',11)+lab(255,78,'moving jaw',C.slate,'middle',11)+lab(185,128,'work',C.navy,'middle',12);
 o+=ar(66,150,100,158,C.red,2)+lab(60,124,'bolted to the\nmachine table',C.red,'middle',11);
 return F('MACHINE VICE',o,'Machine vice = a strong vice bolted to a machine table that holds the work still','Used on milling machines and pillar drills');});

// ---------- Through hole ----------
PM(['Through hole'],function(){var o='';
 o+=rc(50,108,140,44,ST,C.navy,{w:2})+rc(106,108,28,44,'#ffffff',null)+ln(106,108,106,152,C.navy,2)+ln(134,108,134,152,C.navy,2);
 o+=ar(120,74,120,104,C.red,2.4)+ar(120,186,120,156,C.red,2.4);
 o+=lab(120,66,'in',C.red,'middle',12)+lab(120,196,'out',C.red,'middle',12);
 o+=rc(236,92,110,76,ST,C.navy,{w:2})+ci(291,130,22,'#ffffff',C.navy,2.2)+ln(280,122,302,138,ST3,2);
 o+=lab(291,186,'top view: you can see through',C.slate,'middle',11)+lab(120,176+30-6,'',C.slate);
 o+=lab(291,74,'open on both sides',C.blue,'middle',12);
 return F('THROUGH HOLE',o,'Through hole = a hole that goes all the way through the material','The opposite of a blind hole');});

// ---------- Pitch circle diameter ----------
ES(['Pitch circle diameter'],function(){var o='',cx=130,cy=120,n=16,rT=62,rR=48,rP=55,k,pts=[];
 var d=2*Math.PI/n,dr=d*0.30,dt=d*0.17;
 function P(r,a){return (cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1);}
 for(k=0;k<n;k++){var a=k*d;pts.push(P(rR,a-dr),P(rT,a-dt),P(rT,a+dt),P(rR,a+dr));}
 o+=pg(pts.join(' '),ST,C.navy,2)+ci(cx,cy,8,ST3,C.navy,1.6);
 o+='<circle cx="'+cx+'" cy="'+cy+'" r="'+rP+'" fill="none" stroke="'+C.red+'" stroke-width="2" stroke-dasharray="6 4"/>';
 o+=dar(cx-rP,cy,cx+rP,cy,C.red,2.2);
 o+=lab(cx,cy+84,'pitch circle diameter',C.red,'middle',12);
 o+=ar(278,92,cx+rP*0.72,cy-rP*0.69,C.red,2)+lab(318,80,'pitch circle\n(dashed): runs\nthrough the\nmiddle of the teeth',C.red,'middle',11);
 return F('PITCH CIRCLE DIAMETER',o,'Pitch circle diameter = the size of the imaginary circle that runs through the middle of the gear teeth','Used to work out gear sizes and spacing');});

// ---------- Blueprint ----------
GC(['Blueprint'],function(){var o='',i;
 o+=rc(60,56,280,126,'#1d4ed8',C.navy,{w:2.4});
 for(i=0;i<13;i++)o+=ln(60+i*22,56,60+i*22,182,'#ffffff',0.5).replace('/>',' opacity="0.25"/>');
 for(i=0;i<6;i++)o+=ln(60,56+i*22,340,56+i*22,'#ffffff',0.5).replace('/>',' opacity="0.25"/>');
 o+=rc(96,86,110,62,'none','#ffffff',{w:2.2})+ci(151,117,16,'none','#ffffff',2.2)+ln(96,100,206,100,'#ffffff',1.2,'4 3')
 +ln(222,86,300,86,'#ffffff',1.6)+ln(222,100,300,100,'#ffffff',1.6)+ln(222,114,280,114,'#ffffff',1.6)+rc(250,150,80,24,'none','#ffffff',{w:1.6});
 o+=dar(96,160,206,160,'#ffffff',1.6)+tx(151,172,'80',{s:11,w:800,c:'#ffffff'});
 return F('BLUEPRINT',o,'Blueprint = a technical drawing, traditionally white lines on blue paper','Today the word is used for any set of working drawings');});

// ---------- Ray tracing ----------
GC(['Ray tracing'],function(){var o='',E=[50,122],px=118,T=[[236,100],[246,124],[240,148],[330,170]],i;
 o+=rc(px-4,84,8,76,'#e0f2fe',C.navy,{w:1.6});
 o+=ci(262,128,40,'#bfdbfe',C.navy,2.2)+ci(250,114,8,'#ffffff',null).replace('/>',' opacity="0.7"/>');
 for(i=0;i<T.length;i++){var y=E[1]+(T[i][1]-E[1])*(px-E[0])/(T[i][0]-E[0]);o+=ln(E[0],E[1],T[i][0],T[i][1],C.blue,1.8,i==3?'5 4':null)+ci(px,y,3,C.navy,null);}
 o+=rc(28,112,24,20,ST3,C.navy,{w:2})+ci(54,122,7,'#334155',C.navy,1.4);
 o+=ci(352,62,12,'#fde047',C.amber,2)+ar(240,98,340,68,C.amber,2.2).replace('<path','<path stroke-dasharray="6 4"');
 o+=lab(42,150,'camera',C.slate,'middle',12)+lab(px,176,'screen\n(pixels)',C.slate,'middle',11)+lab(352,44,'light',C.amber,'middle',12)
  +lab(190,66,'one ray for each pixel',C.blue,'middle',12)+lab(352,118,'ray to the light:\nis anything in\nthe way?',C.amber,'middle',11);
 return F('RAY TRACING',o,'Ray tracing = the computer follows the path of light to make realistic images','It sends a ray through each pixel to find what colour to show');});

// ---------- Projection line ----------
GC(['Projection line'],function(){var o='';
 o+=rc(56,102,110,64,'#dbeafe',C.navy,{w:2.2})+ci(86,134,10,'#ffffff',C.navy,1.6);
 o+=rc(262,102,52,64,'#bfdbfe',C.navy,{w:2.2});
 o+=ln(166,102,262,102,C.blue,1.4,'6 4')+ln(166,166,262,166,C.blue,1.4,'6 4')+ln(166,134,262,134,C.blue,1.1,'2 3');
 o+=lab(212,92,'projection lines',C.blue,'middle',12);
 o+=lab(111,184,'front view',C.slate,'middle',12)+lab(288,184,'end view',C.slate,'middle',12);
 return F('PROJECTION LINE',o,'Projection line = a thin line that joins the same point in two views','It keeps the views lined up');});

// ---------- Engineering drawing ----------
GC(['Engineering drawing'],function(){var o='';
 o+=rc(48,54,304,134,'#ffffff',C.navy,{w:2.2})+rc(54,60,292,122,'none',C.navy,{w:1});
 o+=rc(90,84,110,56,'#dbeafe',C.navy,{w:2})+ci(145,112,14,'#ffffff',C.navy,1.8)+ln(137,112,153,112,C.red,1)+ln(145,104,145,120,C.red,1);
 o+=dar(90,156,200,156,C.navy,1.6)+tx(145,170,'80',{s:11,w:800,c:C.navy})+dar(216,84,216,140,C.navy,1.6)+vt(209,112,'40',C.navy,11);
 o+=tx(268,84,'Ø20 ±0.1',{s:11,w:800,c:C.red,a:'start'})+ln(262,88,160,106,C.red,1.2);
 o+=rc(256,146,90,36,'#ffffff',C.navy,{w:1.6})+ln(256,164,346,164,C.navy,1)+tx(301,158,'TITLE',{s:9,w:800,c:C.slate})+tx(301,177,'Scale 1:1',{s:9,w:800,c:C.slate});
 return F('ENGINEERING DRAWING',o,'Engineering drawing = a drawing with everything needed to make a part','It follows agreed drawing standards');});

// ---------- Dimension ----------
GC(['Dimension'],function(){var o='';
 o+=rc(100,92,200,50,'#dbeafe',C.navy,{w:2.2})+ci(150,117,12,'#ffffff',C.navy,1.8);
 o+=ln(100,146,100,172,C.slate,1.2)+ln(300,146,300,172,C.slate,1.2)+dar(100,166,300,166,C.red,2)+tx(200,160,'80',{s:13,w:800,c:C.red});
 o+=ln(304,92,334,92,C.slate,1.2)+ln(304,142,334,142,C.slate,1.2)+dar(328,92,328,142,C.red,2)+vt(321,117,'20',C.red,13);
 o+=lab(200,76,'a dimension = a size on a drawing',C.blue,'middle',12)+lab(100,188,'',C.slate)+lab(60,192,'',C.slate);
 o+=ar(150,66,150,98,C.blue,1.8).replace(/.*/,'');
 return F('DIMENSION',o,'Dimension = a size on a drawing, such as length, width or diameter','Shown with a dimension line and a number');});

// ---------- BSI ----------
GC(['BSI (British Standards Institute)'],function(){var o='',i;
 o+=rc(150,56,100,128,'#ffffff',C.navy,{w:2.2})+rc(150,56,100,26,C.navy,null)+tx(200,74,'BS 8888',{s:13,w:800,c:'#ffffff'});
 for(i=0;i<5;i++)o+=ln(164,96+i*16,236,96+i*16,ST2,2);
 o+=lab(200,198,'the agreed rules',C.blue,'middle',12);
 for(i=0;i<3;i++){var y=70+i*44;o+=ar(140,100+i*14,98,y+10,C.blue,1.8)+rc(46,y,52,34,'#dbeafe',C.navy,{w:1.8})+ln(54,y+12,90,y+12,C.navy,1.4)+ln(54,y+22,80,y+22,C.navy,1.4);}
 o+=lab(72,56,'drawings',C.slate,'middle',11);
 o+=lab(330,104,'everyone draws\nand makes things\nin the same way',C.slate,'middle',12);
 return F('BSI',o,'BSI = the UK organisation that publishes standards for drawings and products','For example BS 8888 for technical drawings');});

// ---------- Architecture ----------
GC(['Architecture'],function(){var o='';
 o+=rc(50,104,130,76,'#dbeafe',C.navy,{w:2.2})+pg('44,104 115,64 186,104','#bfdbfe',C.navy,2.2)+rc(104,138,24,42,W3,C.navy,{w:1.6})+rc(64,118,26,22,'#ffffff',C.navy,{w:1.6})+rc(140,118,26,22,'#ffffff',C.navy,{w:1.6});
 o+=lab(115,196,'elevation (front)',C.slate,'middle',11);
 o+=rc(230,80,120,96,'#ffffff',C.navy,{w:2.4})+ln(290,80,290,176,C.navy,2)+ln(230,128,290,128,C.navy,2)+ln(290,138,350,138,C.navy,2)+rc(280,170,20,6,'#ffffff',null)+tx(260,108,'room',{s:10,w:800,c:C.slate})+tx(320,114,'room',{s:10,w:800,c:C.slate})+tx(260,156,'hall',{s:10,w:800,c:C.slate})+tx(320,162,'room',{s:10,w:800,c:C.slate});
 o+=lab(290,198,'floor plan',C.slate,'middle',11);
 o+=lab(200,60,'designing buildings and drawing the plans',C.blue,'middle',12);
 return F('ARCHITECTURE',o,'Architecture = designing buildings and the spaces around them','Architects draw plans, elevations and models');});

// ---------- CAD modelling ----------
GC(['CAD modelling'],function(){var o='';
 o+=rc(56,108,70,60,'#dbeafe',C.navy,{w:2.2})+lab(91,184,'2D sketch',C.slate,'middle',12);
 o+=ar(142,138,226,138,C.blue,2.6)+lab(184,126,'extrude',C.blue,'middle',12);
 o+=rc(246,108,70,60,'#93c5fd',C.navy,{w:2.2})+pg('246,108 276,86 346,86 316,108','#dbeafe',C.navy,2.2)+pg('316,108 346,86 346,146 316,168','#60a5fa',C.navy,2.2);
 o+=lab(296,188,'3D model',C.slate,'middle',12);
 o+=lab(200,60,'a sketch becomes a 3D model',C.blue,'middle',12);
 return F('CAD MODELLING',o,'CAD modelling = building a 3D model on a computer, usually from a 2D sketch','The sketch is extruded to add depth');});

// ---------- Auxiliary view (corrected) and True shape (the old auxiliary diagram) ----------
(function(){
 var poly=[[44,178],[150,178],[150,150],[104,126],[44,126]],a0=[104,126],a1=[150,150];
 var dx=a1[0]-a0[0],dy=a1[1]-a0[1],L=Math.sqrt(dx*dx+dy*dy),nv=[dy/L,-dx/L];
 function at(q,t){return [q[0]+nv[0]*t,q[1]+nv[1]*t];}
 function pp(a){return a.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' ');}
 function dist(q){return nv[0]*q[0]+nv[1]*q[1];}
 var base=pg(pp(poly),'#dbeafe',C.navy,2.2)+ln(a0[0],a0[1],a1[0],a1[1],C.red,3.2);
 GC(['True shape'],function(){
  var q=[at(a0,20),at(a1,20),at(a1,54),at(a0,54)],o=base+ln(a0[0],a0[1],q[0][0],q[0][1],C.slate,1.3,'5 3')+ln(a1[0],a1[1],q[1][0],q[1][1],C.slate,1.3,'5 3')+pg(pp(q),'#93c5fd',C.navy,2.4),rm=[(q[1][0]+q[2][0])/2,(q[1][1]+q[2][1])/2];
  o+=lab(96,196,'given view',C.slate,'middle',12)+lab(216,64,'TRUE SHAPE',C.blue,'start',13)+lab(216,80,'(real size)',C.blue,'start',13)
   +lab(216,112,'projection lines at',C.slate,'start',12)+lab(216,127,'90° to the slope',C.slate,'start',12)
   +lab(216,156,'new view looks',C.red,'start',12)+lab(216,171,'straight at the slope',C.red,'start',12)+ar(262,146,rm[0]+6,rm[1]+4,C.red,2);
  return F('TRUE SHAPE',o,'True shape = the real size and shape of a face, seen by looking straight at it','A sloping face looks smaller from the front');});
 GC(['Auxiliary view'],function(){
  var UL=poly[4],BR=poly[1],near=dist(a0)+20,far=near+30;
  var c0=at(UL,near-dist(UL)),c1=at(BR,near-dist(BR)),c2=at(BR,far-dist(BR)),c3=at(UL,far-dist(UL));
  var o=base+ln(UL[0],UL[1],c0[0],c0[1],C.slate,1.3,'5 3')+ln(BR[0],BR[1],c1[0],c1[1],C.slate,1.3,'5 3')+pg(pp([c0,c1,c2,c3]),'#93c5fd',C.navy,2.4);
  [a0,a1].forEach(function(e){var n1=at(e,near-dist(e)),f1=at(e,far-dist(e));o+=ln(e[0],e[1],n1[0],n1[1],C.slate,1.3,'5 3')+ln(n1[0],n1[1],f1[0],f1[1],C.navy,1.6);});
  o+=lab(96,196,'given view',C.slate,'middle',12)+lab(216,64,'AUXILIARY',C.blue,'start',13)+lab(216,80,'VIEW',C.blue,'start',13)
   +lab(216,112,'projection lines at',C.slate,'start',12)+lab(216,127,'90° to the slope',C.slate,'start',12)
   +lab(216,156,'the whole shape is',C.red,'start',12)+lab(216,171,'projected, corner to corner',C.red,'start',12);
  return F('AUXILIARY VIEW',o,'Auxiliary view = an extra view looking at the object at right angles from the sloping face','The whole shape is projected, not just the slope');});
})();
})();
