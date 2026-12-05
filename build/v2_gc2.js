(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,tl=X.tl,F=X.frame,def=X.def,box=X.box;
function pts(a){return a.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' ');}
function hatch(id,x,y,w,h){return X.pat(id)+rc(x,y,w,h,'url(#'+id+')',C.navy,{w:1.8});}
// ---------- SECTION (two meanings) ----------
def(['section'],function(){var h=X.nid('h'),o=ln(205,58,205,176,C.line,1.5,'4 4');
 o+=tx(105,66,'1  In a drawing',{s:13,w:800,c:C.blue})+tx(300,66,'2  In printing',{s:13,w:800,c:C.blue});
 o+=rc(22,88,60,56,'#e2e8f0',C.navy,{w:2})+rc(40,104,24,24,null,C.navy,{w:1.5,d:'4 3'})+ln(12,116,92,116,C.red,1.8,'14 4 3 4')+ln(12,116,20,116,C.red,5.5)+ln(84,116,92,116,C.red,5.5)+ar(16,116,16,98,C.red,2)+ar(88,116,88,98,C.red,2)+tx(16,90,'A',{s:13,w:800,c:C.navy})+tx(88,90,'A',{s:13,w:800,c:C.navy})+ar(102,116,122,116,C.slate,2)
 +X.pat(h)+rc(130,88,60,56,'url(#'+h+')',C.navy,{w:2})+rc(148,104,24,24,'#fff',C.navy,{w:2})+tx(160,160,'cut open',{s:12,w:700,c:C.slate})+tx(52,160,'cutting plane',{s:12,w:700,c:C.red});
 // printing section: sheet of 8 pages -> folded
 var n=1;for(var r=0;r<2;r++)for(var c=0;c<4;c++){o+=rc(222+c*22,88+r*30,22,30,'#fff',C.navy,{w:1.2})+tx(233+c*22,108+r*30,String(n++),{s:11,w:700,c:C.slate});}
 o+=ar(314,104,336,104,C.slate,2)+rc(344,92,30,40,'#fff',C.navy,{w:1.5})+rc(347,95,30,40,'#e2e8f0',C.navy,{w:1.5})+rc(350,98,30,40,'#bfdbfe',C.navy,{w:1.5})+tx(266,160,'printed sheet',{s:12,w:700,c:C.slate})+tx(362,160,'folded',{s:12,w:700,c:C.slate});
 return F('SECTION',o,'Section has 2 meanings here: (1) a view cut open in a\ndrawing  (2) a printed sheet folded to page size','Not a part of a book, or a piece of an orange');});
def(['sectional view','section view'],function(){var h=X.nid('h');var o=rc(30,70,90,70,'#e2e8f0',C.navy,{w:2})+rc(62,88,26,34,null,C.navy,{w:1.5,d:'4 3'})+ln(18,105,132,105,C.red,1.8,'14 4 3 4')+ln(18,105,28,105,C.red,5.5)+ln(122,105,132,105,C.red,5.5)+ar(22,105,22,82,C.red,2.2)+ar(128,105,128,82,C.red,2.2)+tx(22,74,'A',{s:14,w:800,c:C.navy})+tx(128,74,'A',{s:14,w:800,c:C.navy})+ar(142,105,176,105,C.slate,2.2)
 +X.pat(h)+rc(188,70,90,70,'url(#'+h+')',C.navy,{w:2})+rc(220,88,26,34,'#fff',C.navy,{w:2})+tx(75,162,'cutting plane A-A',{s:12,w:700,c:C.red})+tx(233,162,'SECTION A-A',{s:13,w:800,c:C.blue})+tx(340,92,'lines =',{s:12,w:700,c:C.slate})+tx(340,107,'material',{s:12,w:700,c:C.slate})+tx(340,122,'that was cut',{s:12,w:700,c:C.slate});
 return F('SECTIONAL VIEW',o,'Sectional view = the inside of an object, shown as if cut open','Lines (hatching) show the material the plane has cut');});
def(['plane','work plane','workplane','sketch plane'],function(){var o=pg('60,150 250,150 330,92 140,92','#dbeafe',C.blue,2.5)+'<ellipse cx="196" cy="121" rx="40" ry="14" fill="#fff" stroke="'+C.red+'" stroke-width="2.5"/>'+tx(196,126,'sketch',{s:13,w:800,c:C.red})+ar(60,150,60,150,C.blue)+ar(100,150,176,150,C.blue,0.1)+tx(300,164,'X',{s:14,w:800,c:C.blue})+tx(338,92,'Y',{a:'start',s:14,w:800,c:C.blue})+tx(70,86,'flat surface',{a:'start',s:13,w:700,c:C.slate})+ar(110,90,150,106,C.slate,1.5);
 return F('PLANE (CAD)',o,'Plane = a flat surface on which you draw a sketch','Not an aeroplane or a carpenter\'s plane');});
def(['render','rendering'],function(){var o=box(110,114,52,'none','none','none','#475569')+ar(180,112,226,112,C.red,3)+box(290,114,52,'#dbeafe','#60a5fa','#1e3a8a')+tx(110,186,'',{})+tx(110,56+0,'',{})+tx(110,176,'3D model (lines)',{s:12,w:700,c:C.slate})+tx(290,176,'rendered image',{s:12,w:800,c:C.blue});
 return F('RENDER',o,'Render = software adds light, colour and material to a 3D model','Not "to give" or "to cover a wall with cement"');});
// ---------- 3D VIEWS ----------
function iso(cx,cy,a){var dx=a*0.866,dy=a*0.5;return {F:[cx,cy-a+2*dy],A:[-dx,-dy],B:[dx,-dy],D:[0,a],dx:dx,dy:dy};}
function P3(g,s,t,u){return [g.F[0]+s*g.A[0]+t*g.B[0]+u*g.D[0],g.F[1]+s*g.A[1]+t*g.B[1]+u*g.D[1]];}
def(['cutting plane'],function(){var cx=150,cy=108,a=60,g=iso(cx,cy,a);
 var o=box(cx,cy,a,'#dbeafe','#93c5fd','#3b82f6')+pg(pts([P3(g,0.5,-0.25,-0.2),P3(g,0.5,1.25,-0.2),P3(g,0.5,1.25,1.2),P3(g,0.5,-0.25,1.2)]),'rgba(220,38,38,0.22)',C.red,2.2);
 o+=ar(300,86,236,100,C.red)+tx(304,84,'cutting plane',{a:'start',s:14,w:800,c:C.red})+tx(304,100,'(imaginary,',{a:'start',s:12,w:600,c:C.slate})+tx(304,114,'flat cut)',{a:'start',s:12,w:600,c:C.slate});
 return F('CUTTING PLANE',o,'Cutting plane = an imaginary flat cut through an object','Not an aeroplane');});
function thirdAngle(hi){var Pc='#fde68a',Ec='#93c5fd',Nc='#86efac';
 function st(k){return k==hi?{s:C.red,w:3}:{s:C.navy,w:1.5};}
 var o='',g=iso(88,104,48);
 o+=pg(pts([P3(g,0,0,0),P3(g,1,0,0),P3(g,1,1,0),P3(g,0,1,0)]),Pc,st('plan').s,st('plan').w);
 o+=pg(pts([P3(g,1,0,0),P3(g,0,0,0),P3(g,0,0,1),P3(g,1,0,1)]),Ec,st('elevation').s,st('elevation').w);
 o+=pg(pts([P3(g,0,0,0),P3(g,0,1,0),P3(g,0,1,1),P3(g,0,0,1)]),Nc,st('end').s,st('end').w);
 // views
 o+=rc(206,60,84,36,Pc,st('plan').s,{w:st('plan').w})+tx(248,83,'PLAN',{s:13,w:800})+rc(206,104,84,56,Ec,st('elevation').s,{w:st('elevation').w})+tx(248,136,'ELEVATION',{s:12,w:800})+rc(298,104,76,56,Nc,st('end').s,{w:st('end').w})+tx(336,128,'END',{s:12,w:800})+tx(336,142,'ELEVATION',{s:10,w:800})
 +ln(248,96,248,104,C.slate,1.5,'2 2')+ln(290,132,298,132,C.slate,1.5,'2 2');
 return o;}
function tdef(names,hi,title,course){def(names,function(){return F(title,thirdAngle(hi),course,'Third-angle projection (BS 8888): the plan is above the elevation');});}
tdef(['elevation','front elevation','front view'],'elevation','ELEVATION','Elevation = the view of the FRONT of an object');
tdef(['plan','plan view'],'plan','PLAN','Plan = the view looking straight DOWN from above');
tdef(['end elevation','side view'],'end','END ELEVATION','End elevation = the view of the SIDE (end) of an object');
tdef(['third-angle projection','orthographic projection','orthographic view','related orthographic views'],'','ORTHOGRAPHIC VIEWS','Orthographic = flat views: plan, elevation and end elevation');
def(['isometric view','isometric drawing','isometric projection'],function(){var o=box(130,116,66,'#dbeafe','#93c5fd','#3b82f6')+ln(262,118,262,70,C.blue,2.5)+ln(262,118,306,142,C.blue,2.5)+ln(262,118,218,142,C.blue,2.5)+tx(262,62,'upright',{s:12,w:700,c:C.slate})+tx(320,158,'30°',{s:14,w:800,c:C.red})+tx(204,158,'30°',{s:14,w:800,c:C.red});
 return F('ISOMETRIC',o,'Isometric = a 3D drawing: upright lines + two axes at 30°','All three faces are shown');});
def(['isometric axis'],function(){return V2.map['isometric view']();});
def(['oblique view','oblique drawing','oblique projection'],function(){var o=rc(60,100,100,64,'#bfdbfe',C.navy,{w:2.2})+pg('160,100 196,64 196,128 160,164','#3b82f6',C.navy,2)+pg('60,100 96,64 196,64 160,100','#dbeafe',C.navy,2)+tx(110,126,'front face\nin true shape',{s:12,w:800,c:C.navy})+ln(160,164,236,164,C.red,1.5,'4 3')+ln(160,164,196,128,C.red,2.5)+'<path d="M188 164 A28 28 0 0 0 179.8 144.2" fill="none" stroke="'+C.red+'" stroke-width="2"/>'+tx(194,158,'45°',{a:'start',s:12,w:800,c:C.red})+tx(262,112,'depth lines',{a:'start',s:13,w:800,c:C.red})+tx(262,128,'go back at 45°',{a:'start',s:13,w:800,c:C.red});
 return F('OBLIQUE',o,'Oblique = the front face is drawn in true shape','The depth lines go back at an angle (45°)');});
def(['one-point perspective','single-point perspective','vanishing point','horizon line'],function(){var vx=250,vy=108;
 var o=ln(20,vy,380,vy,C.mut,1.5,'5 4')+rc(110,76,90,64,'#dbeafe',C.navy,{w:2})+ln(110,76,vx,vy,C.blue,1.5,'4 3')+ln(200,76,vx,vy,C.blue,1.5,'4 3')+ln(110,140,vx,vy,C.blue,1.5,'4 3')+ln(200,140,vx,vy,C.blue,1.5,'4 3')+ci(vx,vy,5,C.red)+ar(300,152,256,116,C.red)+tx(262,170,'vanishing point',{a:'start',s:13,w:800,c:C.red})+tx(22,102,'horizon line',{a:'start',s:12,w:700,c:C.slate});
 return F('ONE-POINT PERSPECTIVE',o,'One-point perspective = lines going away meet at ONE vanishing point','The front face is drawn in true shape');});
def(['two-point perspective'],function(){var y=104,o=ln(14,y,386,y,C.mut,1.5,'5 4')+pg('170,67.5 200,60 200,148 170,140.5','#bfdbfe',C.navy,2)+pg('200,60 232,68 232,140 200,148','#3b82f6',C.navy,2)+ci(24,y,5,C.red)+ci(376,y,5,C.red)+ln(170,67.5,24,y,C.red,1,'4 3')+ln(170,140.5,24,y,C.red,1,'4 3')+ln(232,68,376,y,C.red,1,'4 3')+ln(232,140,376,y,C.red,1,'4 3')+tx(24,92,'VP1',{a:'start',s:13,w:800,c:C.red})+tx(376,92,'VP2',{a:'end',s:13,w:800,c:C.red});
 return F('TWO-POINT PERSPECTIVE',o,'Two-point perspective = two vanishing points on the horizon line','A corner of the object faces the viewer');});
// ---------- CAD FEATURES ----------
def(['chamfer','regular chamfer','2d chamfer','3d chamfer','irregular chamfer'],function(){var o=pg('50,160 50,66 140,66 140,160','#dbeafe',C.navy,2)+tx(95,178,'',{})+tx(95,56,'square corner',{s:13,w:700,c:C.slate})+ar(160,114,196,114,C.slate,2.5)+pg('220,160 220,66 290,66 340,100 340,160','#dbeafe',C.navy,2)+ln(290,66,340,100,C.red,4)+tx(300,56,'chamfer',{s:14,w:800,c:C.red})+tx(345,84,'straight',{a:'start',s:12,w:700,c:C.red})+tx(345,98,'slope',{a:'start',s:12,w:700,c:C.red});
 return F('CHAMFER',o,'Chamfer = a corner cut off at a straight angle (often 45°)','Not the same as a fillet, which is curved');});
def(['fillet','regular fillet','2d fillet','3d fillet','irregular fillet'],function(){var o=pg('50,160 50,66 140,66 140,160','#dbeafe',C.navy,2)+tx(95,56,'square corner',{s:13,w:700,c:C.slate})+ar(160,114,196,114,C.slate,2.5)+'<path d="M220 160 V66 H292 Q340 66 340 114 V160 Z" fill="#dbeafe" stroke="'+C.navy+'" stroke-width="2"/><path d="M292 66 Q340 66 340 114" fill="none" stroke="'+C.red+'" stroke-width="4.5"/>'+tx(300,56,'fillet',{s:14,w:800,c:C.red})+tx(346,86,'curved',{a:'start',s:12,w:700,c:C.red});
 return F('FILLET',o,'Fillet = a corner rounded with a curve','Not the same as a chamfer, which is a straight slope');});
def(['extrude','extrude along a path'],function(){var o=ci(80,114,34,C.bl3,C.blue,3)+tx(80,162,'2D sketch',{s:13,w:700,c:C.slate})+ar(128,114,180,114,C.red,3)+'<ellipse cx="280" cy="146" rx="34" ry="12" fill="#60a5fa" stroke="'+C.navy+'" stroke-width="1.8"/><rect x="246" y="86" width="68" height="60" fill="#60a5fa"/><line x1="246" y1="86" x2="246" y2="146" stroke="'+C.navy+'" stroke-width="1.8"/><line x1="314" y1="86" x2="314" y2="146" stroke="'+C.navy+'" stroke-width="1.8"/><ellipse cx="280" cy="86" rx="34" ry="12" fill="#dbeafe" stroke="'+C.navy+'" stroke-width="1.8"/>'+dar(334,86,334,146,C.red,2)+tx(342,120,'depth',{a:'start',s:13,w:800,c:C.red})+tx(280,172,'3D solid',{s:13,w:700,c:C.slate});
 return F('EXTRUDE',o,'Extrude = pull a flat 2D sketch out into a 3D shape','Not "to push out" a liquid');});
def(['revolve','revolved surface'],function(){var o=ln(90,56,90,170,C.red,2,'10 3 3 3')+pg('90,72 134,72 134,102 114,114 134,126 134,158 90,158','#bfdbfe',C.blue,2.5)+tx(80,118,'axis',{a:'end',s:13,w:800,c:C.red})+tx(112,180,'2D profile',{s:12,w:700,c:C.slate})
 +'<path d="M230 76 L230 104 L250 116 L230 128 L230 156 A40 11 0 0 0 310 156 L310 128 L290 116 L310 104 L310 76 Z" fill="#93c5fd" stroke="'+C.navy+'" stroke-width="2"/><ellipse cx="270" cy="76" rx="40" ry="11" fill="#dbeafe" stroke="'+C.navy+'" stroke-width="2"/>'+'<path d="M222 62 A52 18 0 0 1 318 62" fill="none" stroke="'+C.red+'" stroke-width="2.5"/>'+tx(322,60,'360°',{a:'start',s:13,w:800,c:C.red})+ar(146,116,206,116,C.red,2.5)+tx(270,180,'3D round shape',{s:12,w:700,c:C.slate});
 return F('REVOLVE',o,'Revolve = spin a 2D profile round an axis to make a round 3D shape','');});
def(['loft','multi-section lofting'],function(){var o=rc(40,70,56,40,C.bl3,C.blue,{w:2.5})+tx(68,126,'sketch 1',{s:12,w:700,c:C.slate})+ci(68,152,18,C.bl3,C.blue,2.5)+tx(68,184,'sketch 2',{s:12,w:700,c:C.slate})+ar(120,118,196,118,C.red,3)
 +'<path d="M236 154 L262 90 L318 90 L344 154 Z" fill="#93c5fd" stroke="'+C.navy+'" stroke-width="2"/><polygon points="236,154 344,154 360,138 252,138" fill="#bfdbfe" stroke="'+C.navy+'" stroke-width="2"/><ellipse cx="290" cy="90" rx="28" ry="9" fill="#dbeafe" stroke="'+C.navy+'" stroke-width="2"/>'+tx(300,176,'one smooth 3D shape',{s:12,w:800,c:C.blue});
 return F('LOFT',o,'Loft = join two or more different sketches into one smooth 3D shape','');});
def(['sweep','sweep along a path','spatial path sweeping'],function(){var o='<path d="M70 156 C130 156 130 82 210 82 S300 96 334 70" fill="none" stroke="'+C.red+'" stroke-width="3" stroke-dasharray="7 5"/>'+'<path d="M70 150 C130 150 130 76 210 76 S300 90 334 64 L334 78 C300 104 250 96 210 94 S150 164 70 164 Z" fill="#93c5fd" stroke="'+C.blue+'" stroke-width="1.6"/>'+ci(70,157,12,C.bl3,C.blue,3)+tx(70,186,'profile',{s:13,w:700,c:C.slate})+tx(246,60,'path',{s:14,w:800,c:C.red});
 return F('SWEEP',o,'Sweep = move a profile along a path to make a 3D shape','Not "to clean with a brush"');});
def(['mirror','mirror feature'],function(){var o=pg('60,150 60,86 100,70 140,86 140,150','#bfdbfe',C.blue,2.5)+ln(200,66,200,170,C.red,2.5,'10 3 3 3')+pg('340,150 340,86 300,70 260,86 260,150','#dbeafe',C.blue,2.5)+tx(200,60,'mirror line',{s:13,w:800,c:C.red})+tx(100,172,'original',{s:12,w:700,c:C.slate})+tx(300,172,'copy',{s:12,w:700,c:C.slate});
 return F('MIRROR',o,'Mirror = copy a shape to the other side of a line, like a reflection','');});
def(['shell','shell feature'],function(){var o=box(110,114,52,'#dbeafe','#93c5fd','#3b82f6')+tx(110,176,'solid',{s:12,w:700,c:C.slate})+ar(168,112,214,112,C.red,3);
 var g=iso(290,114,52);o+=pg(pts([P3(g,0,0,0),P3(g,1,0,0),P3(g,1,1,0),P3(g,0,1,0)]),'#475569',C.navy,2)+pg(pts([P3(g,0.2,0.2,0),P3(g,0.8,0.2,0),P3(g,0.8,0.8,0),P3(g,0.2,0.8,0)]),'#1e293b',C.navy,1.5)+pg(pts([P3(g,1,0,0),P3(g,0,0,0),P3(g,0,0,1),P3(g,1,0,1)]),'#93c5fd',C.navy,2)+pg(pts([P3(g,0,0,0),P3(g,0,1,0),P3(g,0,1,1),P3(g,0,0,1)]),'#3b82f6',C.navy,2)+tx(290,176,'hollow, open top',{s:12,w:800,c:C.blue});
 return F('SHELL',o,'Shell = hollow out a solid and leave thin walls','Not a sea shell or a bullet shell');});
def(['linear array','array','box array'],function(){var o='';for(var i=0;i<5;i++)o+=ci(50+i*75,104,22,i?C.bl3:'#60a5fa',C.blue,2.5);o+=dar(50,146,125,146,C.red,2)+tx(88,166,'equal spacing',{s:13,w:800,c:C.red})+tx(50,64,'original',{s:12,w:700,c:C.slate})+tx(275,64,'copies',{s:12,w:700,c:C.slate});
 return F('LINEAR ARRAY',o,'Array = copies of a feature repeated in a pattern','');});
def(['radial array'],function(){var o='';for(var i=0;i<6;i++){var a=i*Math.PI/3-Math.PI/2;o+=ci((200+52*Math.cos(a)).toFixed(1),(112+52*Math.sin(a)).toFixed(1),15,i?C.bl3:'#60a5fa',C.blue,2.5);}o+=ci(200,112,5,C.red)+tx(262,112,'centre point',{a:'start',s:13,w:800,c:C.red})+ar(258,112,210,112,C.red);
 return F('RADIAL ARRAY',o,'Radial array = geometry or features repeated equally around a centre point','PCD (pitch circle diameter) = the diameter of the circle through the centres of the features');});
def(['radius'],function(){var o=ci(160,112,60,C.bl3,C.blue,3)+ci(160,112,4,C.navy)+ar(160,112,220,112,C.red,3)+tx(190,102,'R',{s:18,w:900,c:C.red})+tx(250,112,'radius',{a:'start',s:15,w:800,c:C.red})+tx(250,130,'centre to edge',{a:'start',s:12,w:600,c:C.slate});
 return F('RADIUS',o,'Radius = the distance from the centre to the edge','It is half of the diameter');});
def(['diameter'],function(){var o=ci(160,112,60,C.bl3,C.blue,3)+dar(100,112,220,112,C.red,3)+tx(160,100,'Ø',{s:20,w:900,c:C.red})+tx(250,112,'diameter',{a:'start',s:15,w:800,c:C.red})+tx(250,130,'edge to edge',{a:'start',s:12,w:600,c:C.slate})+tx(250,145,'through the centre',{a:'start',s:12,w:600,c:C.slate});
 return F('DIAMETER',o,'Diameter = the distance across a circle, through the centre','It is twice the radius');});
def(['tangent'],function(){var o=ci(200,126,48,C.bl3,C.blue,3)+ln(60,78,340,78,C.red,3)+ci(200,78,6,C.red)+tx(200,64,'touches at ONE point',{s:14,w:800,c:C.red});
 return F('TANGENT',o,'Tangent = a line that just touches a curve at one point','Not "going off the subject"');});
def(['hatching','section hatching'],function(){var h=X.nid('h'),o=hatch(h,40,64,240,108)+rc(120,90,80,56,'#fff',C.navy,{w:2})+ar(310,88,276,100,C.red)+tx(296,80,'hatching',{a:'start',s:14,w:800,c:C.red})+tx(160,123,'hole: empty',{s:12,w:700,c:C.slate});
 return F('HATCHING',o,'Hatching = thin lines at 45° on material the cutting plane cut','');});
def(['centre line'],function(){var o=ci(150,116,48,C.bl3,C.navy,2.5)+ln(80,116,220,116,C.red,2,'16 4 3 4')+ln(150,56,150,176,C.red,2,'16 4 3 4')+ar(262,100,214,116,C.red,2)+tx(268,98,'centre line',{a:'start',s:14,w:800,c:C.red})+tx(268,116,'long - short - long',{a:'start',s:12,w:600,c:C.slate});
 return F('CENTRE LINE',o,'Centre line = a chain line that marks the centre of a circle or part','');});
def(['hidden detail line','hidden detail'],function(){var o=rc(90,66,220,90,'#e2e8f0',C.navy,{w:2.5})+ln(166,66,166,116,C.red,2.5,'7 4')+ln(234,66,234,116,C.red,2.5,'7 4')+ln(166,116,200,134,C.red,2.5,'7 4')+ln(234,116,200,134,C.red,2.5,'7 4')+tx(200,176,'dashed = a drilled hole you cannot see',{s:13,w:800,c:C.red})+tx(52,112,'front',{a:'end',s:12,w:700,c:C.slate})+tx(52,127,'view',{a:'end',s:12,w:700,c:C.slate});
 return F('HIDDEN DETAIL',o,'Hidden detail = dashed lines for edges you cannot see in that view','');});
def(['dimension line','extension line','leader line','dimensioning'],function(){var o=rc(90,96,200,62,'#e2e8f0',C.navy,{w:2.5})+ln(90,92,90,64,C.navy,1.4)+ln(290,92,290,64,C.navy,1.4)+dar(90,72,290,72,C.red,2)+tx(190,66,'120',{s:15,w:900,c:C.red})+ln(240,142,330,170,C.blue,1.6)+tx(330,184,'leader line + note',{a:'end',s:12,w:800,c:C.blue})+tx(314,80,'extension',{a:'start',s:12,w:700,c:C.slate})+tx(314,94,'lines',{a:'start',s:12,w:700,c:C.slate})+tx(190,92,'dimension line',{s:12,w:700,c:C.red});
 return F('DIMENSIONS',o,'Dimension line (arrows) shows the size; extension lines mark its ends','A leader line joins a note to a feature');});
def(['exploded view','full exploded view','sectioned exploded view'],function(){var o='',ys=[86,132,178],cl=[['#dbeafe','#93c5fd','#3b82f6'],['#bfdbfe','#60a5fa','#2563eb'],['#dbeafe','#93c5fd','#3b82f6']];
 o+=ln(150,56,150,184,C.red,1.8,'5 4');ys.forEach(function(y,i){o+=box(150,y-17,17,cl[i][0],cl[i][1],cl[i][2]);});
 o+=ar(244,122,184,122,C.red)+tx(250,118,'parts pulled apart',{a:'start',s:13,w:800,c:C.red})+tx(250,134,'along a line',{a:'start',s:13,w:800,c:C.red});
 return F('EXPLODED VIEW',o,'Exploded view = parts pulled apart to show how they fit together','Not blown up by a bomb');});
def(['thumbnail'],function(){var o='';for(var i=0;i<4;i++){var x=24+i*92;o+=rc(x,62,76,100,'#fff',C.navy,{r:3,w:1.8})+rc(x+6,68,64-(i%2)*18,30,C.bl2,null,{r:2})+tl(x+6,108,64,4,10);}o+=tx(200,182,'4 quick ideas',{s:12,w:700,c:C.slate});
 return F('THUMBNAIL',o,'Thumbnail = a small, quick, rough sketch of a layout idea','Not the nail on your thumb');});
def(['development','surface development'],function(){var o=rc(40,82,130,62,'#dbeafe',C.navy,{w:2})+ln(40,82,40,82)+ln(105,82,105,144,C.slate,1.2,'4 3')+tx(105,166,'flat pattern (the net)',{s:13,w:800,c:C.blue})+'<path d="M270 90 V138 A44 12 0 0 0 358 138 V90" fill="#93c5fd" stroke="'+C.navy+'" stroke-width="2"/><ellipse cx="314" cy="90" rx="44" ry="12" fill="#dbeafe" stroke="'+C.navy+'" stroke-width="2"/>'+tx(314,166,'3D cylinder',{s:13,w:700,c:C.slate})+ar(184,112,254,112,C.red,2.5)+tx(220,102,'fold',{s:12,w:700,c:C.red});
 return F('DEVELOPMENT',o,'Development = a 3D shape opened out into a flat pattern','Not "growth" or "a new event"');});
})();
