(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,F=X.frame,def=X.def,sd=X.sdef;
function lab(x,y,t,c,a,s){return tx(x,y,t,{a:a||'middle',s:s||12,w:800,c:c||C.navy});}
function pth(dd,f,s,w,da){return '<path d="'+dd+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||2)+'" stroke-linejoin="round" stroke-linecap="round"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';}
var BL='#dbeafe',GR='#e2e8f0';
function bx(x,y,w,h,t,f,c){return rc(x,y,w,h,f||'#fff',C.navy,{w:2,r:4})+lab(x+w/2,y+h/2+4,t,c||C.navy,'middle',11);}
def(['Bounce line'],function(){
 var o=rc(60,58,70,32,BL,C.navy,{w:2})+rc(60,106,70,44,BL,C.navy,{w:2})+rc(220,106,32,44,'#fef3c7',C.navy,{w:2})
  +ln(130,58,252,58,C.slate,1.2,'4 3')+ln(130,90,220,90,C.slate,1.2,'4 3')
  +ln(252,58,252,106,C.slate,1.2,'4 3')+ln(220,90,220,106,C.slate,1.2,'4 3')
  +ln(130,106,220,106,C.slate,1.2,'4 3')+ln(130,150,220,150,C.slate,1.2,'4 3')
  +ln(268,42,206,104,C.red,2.8)
  +lab(95,78,'plan',C.navy,'middle',11)+lab(95,132,'elevation',C.navy,'middle',11)+lab(236,164,'end elevation',C.navy,'middle',11)
  +lab(280,68,'45° bounce line',C.red,'start',12).replace('x="280"','x="276"')+ar(290,74,262,54,C.red).replace(/.*/,'');
 return F('BOUNCE LINE',o,'Bounce line = a 45° construction line that turns plan measurements across into the end elevation (third-angle)','Draw it from the corner of the plan');});
def(['Parametric surface patching'],function(){
 var o=pth('M90 134 Q96 96 112 74',null,C.red,3)+pth('M112 74 Q200 54 300 80',null,C.blue,3)+pth('M300 80 Q320 106 304 138',null,C.red,3)+pth('M90 134 Q200 160 304 138',null,C.blue,3)
  +pth('M104 100 Q204 80 310 108',null,'#93c5fd',1.4)+pth('M97 118 Q204 118 307 124',null,'#93c5fd',1.4)
  +pth('M150 66 Q146 112 156 150',null,'#93c5fd',1.4)+pth('M210 60 Q208 108 214 156',null,'#93c5fd',1.4)+pth('M262 68 Q266 112 260 150',null,'#93c5fd',1.4)
  +ci(90,134,4,C.navy)+ci(112,74,4,C.navy)+ci(300,80,4,C.navy)+ci(304,138,4,C.navy)
  +lab(60,100,'guide',C.red,'middle',11).replace('x="60"','x="52"')+lab(52,114,'curve',C.red,'middle',11);
 return F('SURFACE PATCH',o,'Parametric surface patching = building a smooth freeform surface across four guide curves','Edit a curve and the surface follows');});
def(['Stitch / knit surfaces'],function(){
 var o=pg('50,90 100,80 100,130 50,140',BL,C.navy,2)+pg('108,80 158,90 158,140 108,130','#bfdbfe',C.navy,2)+lab(100,66,'separate surfaces',C.slate,'middle',11).replace('x="100"','x="104"')
  +ar(172,110,214,110,C.red)+lab(193,102,'stitch',C.red,'middle',12)
  +pg('300,76 340,90 300,104 260,90','#eff6ff',C.navy,2)+pg('260,90 300,104 300,146 260,132','#bfdbfe',C.navy,2)+pg('300,104 340,90 340,132 300,146','#93c5fd',C.navy,2)
  +lab(300,66,'one closed solid',C.slate,'middle',11);
 return F('STITCH / KNIT SURFACES',o,'Stitch or knit = joining touching surfaces along shared edges so they become one closed solid','Edges must meet within the tolerance');});
def(['Assembly constraint hierarchy'],function(){
 var o=bx(150,58,100,24,'Assembly')+ln(200,82,200,94,C.navy,1.8)+bx(150,94,100,24,'Base part (fixed)',GR)+ln(200,118,120,134,C.navy,1.8)+ln(200,118,280,134,C.navy,1.8)+bx(70,134,100,24,'Shaft: mate','#dbeafe')+bx(230,134,100,24,'Bracket: align','#dbeafe')
  +lab(200,172,'parents control children, so no conflicts',C.slate,'middle',11).replace(/.*/,'');
 return F('CONSTRAINT HIERARCHY',o,'Assembly constraint hierarchy = the parent-to-child order of mates and aligns that controls how parts can move','Fix the base part first');});
def(['Assembly feature'],function(){
 var o=rc(110,60,130,24,GR,C.navy,{w:2})+rc(154,84,22,14,'#cbd5e1',C.navy,{w:2})+rc(110,120,130,30,'#bfdbfe',C.navy,{w:2})+rc(154,120,22,14,'#fff',C.navy,{w:2})
  +ln(165,98,165,120,C.red,1.4,'4 3')+lab(254,92,'peg',C.red,'start',12)+lab(254,134,'hole',C.blue,'start',12)+ar(252,90,178,92,C.red)+ar(252,132,178,130,C.blue)+lab(80,110,'',C.navy);
 return F('ASSEMBLY FEATURE',o,'Assembly feature = a shape built into a part, such as a peg and hole, that locates or holds it to another part','Helps parts line up and fit');});
def(['Design factor'],function(){
 var o=bx(160,96,80,32,'Product','#dbeafe')+bx(60,60,90,24,'Function')+bx(250,60,90,24,'Aesthetics')+bx(60,142,90,24,'Materials')+bx(250,142,90,24,'Ergonomics')+ln(150,84,176,96,C.slate,1.6)+ln(250,84,224,96,C.slate,1.6)+ln(150,148,176,128,C.slate,1.6)+ln(250,148,224,128,C.slate,1.6);
 return F('DESIGN FACTOR',o,'Design factor = something that affects how a product is designed, like function, looks, materials or comfort','Designers balance them all');});
def(['User trip'],function(){
 var o='',i,xs=[60,140,220,300],t=['find','pick up','use','put away'];for(i=0;i<4;i++){o+=ci(xs[i],100,16,i%2?'#bfdbfe':'#dbeafe',C.navy,2)+lab(xs[i],105,String(i+1),C.navy,'middle',13)+lab(xs[i],136,t[i],C.slate,'middle',11);if(i<3)o+=ar(xs[i]+18,100,xs[i+1]-18,100,C.red);}
 return F('USER TRIP',o,'User trip = you use a product yourself, step by step, and record what works and what does not','Shows where the product helps or annoys');});
def(['Design element'],function(){
 var o=rc(40,70,52,42,'#fff',C.navy,{w:1.8})+ln(48,104,84,78,C.navy,3)+lab(66,128,'line',C.slate,'middle',11)
  +rc(100,70,52,42,'#fff',C.navy,{w:1.8})+ci(126,91,15,'#bfdbfe',C.navy,2)+lab(126,128,'shape',C.slate,'middle',11)
  +rc(160,70,52,42,'#fff',C.navy,{w:1.8})+rc(166,82,12,18,'#ef4444',null,{})+rc(180,82,12,18,'#facc15',null,{})+rc(194,82,12,18,'#3b82f6',null,{})+lab(186,128,'colour',C.slate,'middle',11)
  +rc(220,70,52,42,'#fff',C.navy,{w:1.8})+pth('M226 78 L266 78 M226 88 L266 88 M226 98 L266 98 M226 108 L266 108',null,C.slate,1.2,'2 3')+lab(246,128,'texture',C.slate,'middle',11)
  +rc(280,70,52,42,'#fff',C.navy,{w:1.8})+rc(284,76,14,30,'#e2e8f0',null,{})+rc(298,76,14,30,'#94a3b8',null,{})+rc(312,76,14,30,'#334155',null,{})+lab(306,128,'tone',C.slate,'middle',11);
 return F('DESIGN ELEMENTS',o,'Design elements = the basic visual building blocks of a graphic: line, shape, form, colour, texture, tone and mass','Combine them to make a design');});
def(['Design principle'],function(){
 var o=rc(46,84,26,26,'#bfdbfe',C.navy,{w:2})+rc(88,84,26,26,'#bfdbfe',C.navy,{w:2})+ln(80,116,80,76,C.slate,1.4)+lab(80,132,'balance',C.slate,'middle',11)
  +rc(150,76,10,40,C.navy,null,{})+rc(168,76,10,40,C.navy,null,{})+rc(186,76,10,40,C.navy,null,{})+lab(173,132,'rhythm',C.slate,'middle',11)
  +rc(236,80,30,32,'#0f172a',null,{})+rc(266,80,30,32,'#fff',C.navy,{w:2})+lab(266,132,'contrast',C.slate,'middle',11)
  +ln(322,78,322,116,C.red,1.4,'4 3')+rc(322,82,34,6,C.navy,null,{})+rc(322,94,24,6,C.navy,null,{})+rc(322,106,30,6,C.navy,null,{})+lab(338,132,'alignment',C.slate,'middle',11);
 return F('DESIGN PRINCIPLES',o,'Design principles = guidelines for arranging elements well: balance, rhythm, contrast, alignment, proportion and more','Use them to make layouts clear');});
def(['Mass'],function(){
 var o=rc(60,66,150,90,'#fff',C.navy,{w:2})+rc(76,82,70,60,'#1e293b',null,{})+rc(166,82,28,28,'#e2e8f0',C.navy,{w:1.6})+lab(111,116,'heavy',C.paper,'middle',12)+lab(180,128,'light',C.slate,'middle',11)
  +lab(250,100,'mass = how much',C.slate,'start',12).replace('x="250"','x="226"')+lab(226,116,'visual weight an',C.slate,'start',12)+lab(226,132,'element has',C.slate,'start',12);
 return F('MASS',o,'Mass = the visual weight or bulk of an element on a layout: big, dark shapes feel heavier','Balance heavy and light areas');});
def(['Depth'],function(){
 var o=rc(110,70,100,70,'#e2e8f0',C.navy,{w:2})+rc(140,90,100,70,'#bfdbfe',C.navy,{w:2})+rc(170,110,100,50,'#3b82f6',C.navy,{w:2})+rc(276,120,12,40,'#0f172a',null,{}).replace(/.*/,'')
  +ar(310,70,290,86,C.red).replace(/.*/,'')+lab(300,100,'nearer',C.red,'start',12).replace('x="300"','x="284"').replace('y="100"','y="150"')+lab(120,64,'further away',C.slate,'start',12);
 return F('DEPTH',o,'Depth = making a flat graphic look like it has distance by overlapping, changing size, shading and shadow','Nearer objects overlap further ones');});
def(['Drawing space'],function(){
 var o=rc(100,56,200,110,'#fff',C.navy,{w:2.4})+rc(112,66,70,40,BL,C.navy,{w:1.6})+rc(112,112,70,40,BL,C.navy,{w:1.6})+rc(190,112,40,40,BL,C.navy,{w:1.6})+rc(238,138,56,22,'#fff',C.navy,{w:1.6})+lab(266,153,'title',C.slate,'middle',10)+lab(220,86,'views are arranged here',C.slate,'middle',11).replace('x="220"','x="238"').replace(/.*/,'');
 return F('DRAWING SPACE',o,'Drawing space = the CAD sheet area where you arrange views and a title block before printing','Set up the sheet size first');});
def(['Device'],function(){
 var o=rc(46,100,76,26,GR,C.navy,{w:2})+rc(54,94,60,6,'#94a3b8',C.navy,{w:1.4})+lab(84,142,'scanner',C.slate,'middle',11)
  +rc(160,84,80,54,'#334155',C.navy,{w:2})+rc(168,92,64,38,'#e0f2fe',null,{})+lab(200,156,'graphics tablet',C.slate,'middle',11)
  +rc(280,98,76,32,GR,C.navy,{w:2})+rc(294,78,48,20,'#fff',C.navy,{w:1.6})+rc(294,130,48,12,'#fff',C.navy,{w:1.6})+lab(318,158,'printer',C.slate,'middle',11);
 return F('DEVICES',o,'Device = a piece of hardware, such as a scanner, graphics tablet, plotter or 3D printer, used to make graphics','Hardware is the physical equipment');});
def(['Client group'],function(){
 var o='',i,xs=[110,160,210,260];for(i=0;i<4;i++){o+=ci(xs[i],88,9,'#bfdbfe',C.navy,2)+pth('M'+(xs[i]-14)+' 118 Q'+xs[i]+' 96 '+(xs[i]+14)+' 118',null,C.navy,2.4);}
 o+=lab(185,144,'the people the graphic is made for',C.slate,'middle',12);
 return F('CLIENT GROUP',o,'Client group = the people or customers a graphic presentation is designed for','Find out what they need first');});
def(['Building standards'],function(){
 var o=pg('90,110 140,76 190,110',GR,C.navy,2.2)+rc(100,110,80,44,'#fff',C.navy,{w:2.2}),i,t=['fire safety','insulation','access','strength'];for(i=0;i<4;i++){o+=rc(228,66+i*24,14,14,'#fff',C.navy,{w:1.8})+pth('M230 '+(74+i*24)+' L235 '+(80+i*24)+' L243 '+(66+i*24),null,C.green,2.4)+lab(250,78+i*24,t[i],C.navy,'start',12);}
 return F('BUILDING STANDARDS',o,'Building standards = legal rules every building plan must meet, such as fire safety, insulation and access','Plans are checked before building');});
(function(){var m=X.map;if(m['detail view']&&!m['detail'])m['detail']=m['detail view'];})();
})();
