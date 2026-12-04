// Metalwork diagram corrections (29 Nov 2026 review). Flat drawings; each keeps its caption.
(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,F=X.frame;
var M1='#cbd5e1',M2='#94a3b8',M3='#64748b',M0='#e2e8f0',NV=C.navy;
var MW='Practical Metalworking',WW='Practical Woodworking';
function lab(x,y,t,c,a,s){return tx(x,y,t,{a:a||'middle',s:s||13,w:800,c:c||C.red});}
function pth(d,f,s,w,da){return '<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||2)+'" stroke-linejoin="round" stroke-linecap="round"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';}
function pts(a){return a.map(function(p){return p[0]+','+p[1];}).join(' ');}
function def(subs,names,fn){subs.forEach(function(s){names.forEach(function(n){var k=s.toLowerCase()+'|'+n.toLowerCase();if(X.map[k])X.map[k]=fn;});});}
function rot(a,cx,cy,inner){return '<g transform="rotate('+a+' '+cx+' '+cy+')">'+inner+'</g>';}

// ---------- Engineer's square ----------
def([MW],["Engineer's square"],function(){
 var o=rc(60,134,210,28,M2,NV,{w:2.2,r:2})                       // stock (thick)
  +rc(222,46,38,88,M0,NV,{w:2.2,r:2})                              // blade (thin, flat)
  +ci(222,134,3.2,'#fff',NV,1.6)                                   // relief notch
  +pth('M206,134 L206,118 L222,118',null,C.red,2.4)                // 90 mark
  +lab(190,108,'90°',C.red,'middle',14)
  +rc(70,140,190,4,M1,'none')                                       // edge highlight
  +ar(320,60,262,70,C.blue)+lab(326,56,'blade:',C.blue,'start',13)+lab(326,72,'thin and flat',C.blue,'start',13)
  +ar(120,188,120,166,C.red)+lab(120,200,'stock: thick, held against the edge',C.red,'middle',12)
  +lab(240,40,'',C.slate);
 return F("ENGINEER'S SQUARE",o,"Engineer's square = checks and marks an accurate 90° on metal",'Plain steel, with no scale on it');});

// ---------- Chuck key ----------
def([MW],['Chuck key'],function(){
 var o=rc(190,40,20,24,M3,NV,{w:2})                               // shank
  +rc(164,64,72,50,M2,NV,{w:2.2,r:3})                              // chuck body
  +ln(176,70,176,108,M3,1.4)+ln(188,70,188,108,M3,1.4)+ln(200,70,200,108,M3,1.4)+ln(212,70,212,108,M3,1.4)+ln(224,70,224,108,M3,1.4)
  +rc(170,114,60,12,M3,NV,{w:2,r:2})                               // collar with the gear teeth
  +pg(pts([[188,126],[212,126],[207,142],[193,142]]),M2,NV,2)       // jaws
  +rc(196,142,8,26,M1,NV,{w:1.8})                                   // drill bit
  +rc(230,116,12,8,'#fbbf24',NV,{w:1.8})                            // key pinion in the side hole
  +rc(242,118,56,4,M3,NV,{w:1.6})                                   // key shaft
  +rc(296,98,8,44,M3,NV,{w:2,r:2})                                  // key handle
  +ar(130,92,166,92,C.blue)+lab(126,88,'chuck',C.blue,'end',13)
  +ar(130,134,190,136,C.blue)+lab(126,132,'jaws',C.blue,'end',13)
  +lab(126,146,'grip the bit',C.blue,'end',12)
  +ar(322,80,306,98,C.red)+lab(322,74,'key handle',C.red,'middle',13)
  +ar(262,152,238,128,C.red)+lab(300,162,'key fits a hole in',C.red,'middle',12)+lab(300,176,'the side of the chuck',C.red,'middle',12);
 return F('CHUCK KEY',o,'Chuck key = a small tool that tightens or loosens the jaws holding a drill bit or workpiece','Always take it out before starting the machine');});

// ---------- Lathe slides (plan view) ----------
function slidesFig(hi){
 var o=rc(24,114,352,36,M0,NV,{w:2})+lab(34,136,'lathe bed',C.slate,'start',12)
  +rc(138,106,124,50,M2,NV,{w:2.2})+lab(150,152,'saddle',NV,'start',11)
  +rc(160,66,80,76,hi==='cross'?'#fecaca':'#bfdbfe',hi==='cross'?C.red:NV,{w:hi==='cross'?3:2.2})
  +rot(-35,200,94,rc(176,82,48,24,hi==='comp'?'#fecaca':'#fde68a',hi==='comp'?C.red:NV,{w:hi==='comp'?3:2.2})+rc(212,76,14,14,M3,NV,{w:1.6}))
  +dar(276,66,276,142,C.red)
  +lab(286,70,'cross slide',C.red,'start',12)+lab(286,84,'moves in and out',C.red,'start',12)+lab(286,98,'(at 90° to the bed)',C.red,'start',11)
  +dar(262,166,362,166,C.blue)+lab(312,178,'saddle moves along the bed',C.blue,'middle',11)
  +lab(150,64,'cross slide',C.blue,'end',13)+ar(152,68,176,78,C.blue)
  +lab(104,86,'compound',C.blue,'end',13)+lab(104,100,'(top) slide',C.blue,'end',13)+ar(108,94,176,94,C.blue)
  +lab(40,170,'view from above',C.slate,'start',11);
 return o;}
def([MW],['Cross slide'],function(){return F('CROSS SLIDE',slidesFig('cross'),'Cross slide = moves the tool towards or away from the work, at right angles to the lathe bed','It sets the depth of cut when turning');});
def([MW],['Compound slide (top slide)'],function(){return F('COMPOUND SLIDE (TOP SLIDE)',slidesFig('comp'),'Compound slide (top slide) = sits on top of the cross slide and can be set at an angle to cut tapers','Turn the handle to move the tool along the angle');});

// ---------- Filing (plan view) ----------
function fileIcon(cx,cy,ang,col){return rot(ang,cx,cy,rc(cx-36,cy-8,72,16,col,NV,{w:2,r:2})+rc(cx+36,cy-5,30,10,'#475569',NV,{w:1.8,r:4}));}
function filingFig(which){
 var cross=which==='cross',act=C.red,idle=M3;
 var o=rc(24,104,160,52,M1,NV,{w:2})+rc(216,104,160,52,M1,NV,{w:2})
  +fileIcon(100,130,-35,cross?'#fecaca':M0)
  +ar(70,146,128,112,cross?act:idle,3)+ar(128,112,70,146,cross?act:idle,3)
  +rot(90,296,130,rc(260,122,72,16,cross?M0:'#fecaca',NV,{w:2,r:2})+rc(332,125,30,10,'#475569',NV,{w:1.8,r:4}))
  +dar(236,172,356,172,cross?idle:act,3)
  +lab(104,56,'CROSS FILING',cross?C.red:C.blue,'middle',14)+lab(104,71,'diagonal strokes',C.slate,'middle',12)
  +lab(296,56,'DRAW FILING',cross?C.blue:C.red,'middle',14)+lab(296,71,'file across, pulled sideways',C.slate,'middle',12)
  +lab(104,180,'view from above',C.slate,'middle',11);
 return o;}
def([MW],['Cross filing'],function(){return F('CROSS FILING',filingFig('cross'),'Cross filing = filing with diagonal strokes across the work to remove metal quickly','Then finish with draw filing');});
def([MW],['Draw filing'],function(){return F('DRAW FILING',filingFig('draw'),'Draw filing = file held across the work and pulled along it to give a smooth finish','Use after cross filing');});

// ---------- Tap wrench (plan view) ----------
def([MW],['Tap wrench'],function(){
 var o=rc(50,96,300,14,M3,NV,{w:2,r:6})
  +rc(172,80,56,46,M2,NV,{w:2.2,r:5})
  +rc(191,92,18,22,'#1e293b',NV,{w:1.6})
  +ar(70,150,70,114,C.red,3)+ar(330,56,330,92,C.red,3)
  +lab(200,148,'turn with both hands,',C.red,'middle',13)+lab(200,162,'pressing evenly',C.red,'middle',13)
  +lab(112,60,'tap wrench',C.blue,'middle',14)+lab(112,74,'(double-ended bar type)',C.blue,'middle',12)+ar(130,80,176,96,C.blue)
  +lab(268,46,'square hole',C.slate,'middle',12)+lab(268,60,'holds the tap',C.slate,'middle',12)+ar(254,66,214,90,C.slate)
  +lab(60,188,'view from above',C.slate,'start',11);
 return F('TAP WRENCH',o,'Tap wrench = a handle that grips the square end of a tap so you can turn it by hand','Keep the tap straight and turn it back a little now and then');});

// ---------- Tap (side view and end view) ----------
def([MW],['Tap'],function(){
 var o=rc(36,80,26,26,M3,NV,{w:2})+rc(46,89,6,8,'#1e293b','none')
  +rc(62,86,54,14,M1,NV,{w:2})
  +rc(116,82,134,22,M0,NV,{w:2})
  +pg(pts([[250,82],[298,93],[250,104]]),M0,NV,2)
  +ln(120,90,246,90,M3,1.6,'0')+ln(120,97,246,97,M3,1.6)
  +ln(126,84,138,102,M3,1.4)+ln(142,84,154,102,M3,1.4)+ln(158,84,170,102,M3,1.4)+ln(174,84,186,102,M3,1.4)+ln(190,84,202,102,M3,1.4)+ln(206,84,218,102,M3,1.4)+ln(222,84,234,102,M3,1.4)
  +lab(44,70,'square end',C.slate,'middle',12)
  +lab(100,70,'shank',C.slate,'middle',12)+lab(190,66,'cutting threads',C.blue,'middle',13)+lab(300,72,'tapered lead',C.red,'middle',13)
  +ci(82,154,22,M0,NV,2.2)+ci(82,154,6,'#fff',NV,1.6)
  +pg(pts([[82,154],[70,131],[94,131]]),'#fff','none',0)+pg(pts([[82,154],[104,162],[104,142]]),'#fff','none',0)+pg(pts([[82,154],[60,162],[60,142]]),'#fff','none',0)
  +ln(82,154,82,132,NV,1.8)+ln(82,154,101,165,NV,1.8)+ln(82,154,63,165,NV,1.8)
  +lab(118,150,'end view: the grooves',C.blue,'start',12)+lab(118,164,'(flutes) carry away',C.blue,'start',12)+lab(118,178,'the swarf',C.blue,'start',12)
  +lab(320,154,'cuts an',C.red,'middle',13)+lab(320,169,'internal thread',C.red,'middle',13);
 return F('TAP',o,'Tap = a tool that cuts a screw thread INSIDE a hole','First drill the hole (tapping drill size), then tap it');});

// ---------- Working drawing ----------
def([MW,WW],['Working drawing'],function(){
 var R=C.red,o=rc(46,46,308,128,'#fff',NV,{w:2.2})
  +rc(86,64,130,52,'#dbeafe',NV,{w:2.2})+ci(151,90,11,'#fff',NV,2)
  +ln(130,90,172,90,NV,1,'8 3 2 3')+ln(151,70,151,110,NV,1,'8 3 2 3')
  +ln(86,118,86,138,R,1.3)+ln(216,118,216,138,R,1.3)+dar(86,134,216,134,R,2)+lab(151,130,'100',R,'middle',14)
  +ln(218,64,238,64,R,1.3)+ln(218,116,238,116,R,1.3)+dar(234,64,234,116,R,2)+lab(246,95,'50',R,'start',14)
  +ln(160,82,184,70,R,1.5)+lab(186,68,'Ø22',R,'start',13)
  +rc(244,134,110,40,'#f1f5f9',NV,{w:2})+ln(244,148,354,148,NV,1.4)+ln(300,148,300,174,NV,1.4)
  +lab(299,144,'title block',NV,'middle',10)+lab(272,165,'part',M3,'middle',9)+lab(327,165,'scale',M3,'middle',9)
  +lab(300,76,'all the sizes and',C.blue,'start',12)+lab(300,90,'notes needed to',C.blue,'start',12)+lab(300,104,'make the part',C.blue,'start',12);
 return F('WORKING DRAWING',o,'Working drawing = a detailed drawing with all the sizes and information needed to make something','Not a quick sketch');});

// ---------- Tin snips (plan view) ----------
def([MW],['Tin snips'],function(){
 var P=[258,108],o=rc(40,64,310,92,M1,NV,{w:2})
  +lab(100,90,'thin sheet metal',C.slate,'middle',12)
  +ln(40,108,190,108,'#1e293b',4)
  +pth('M190,104 L258,108 L334,148',null,M3,9)+pth('M190,112 L258,108 L334,68',null,M2,9)
  +pth('M300,127 L334,148',null,C.red,11)+pth('M300,89 L334,68',null,C.red,11)
  +ci(258,108,5,'#fff',NV,1.8)
  +lab(122,140,'cuts thin sheet metal',C.blue,'middle',13)+ar(140,128,164,112,C.blue)
  +lab(300,166,'squeeze the handles',C.red,'middle',13)+lab(300,180,'keep fingers clear',C.red,'middle',12)
  +lab(60,172,'view from above',C.slate,'start',11);
 return F('TIN SNIPS',o,'Tin snips = hand shears for cutting thin sheet metal','Squeeze the handles to shear the metal');});

// ---------- Tool post (front view) ----------
def([MW],['Tool post'],function(){
 var o=rc(150,140,200,14,M3,NV,{w:2.2})
  +ci(66,106,34,M1,NV,2.2)+ln(26,106,200,106,C.red,1.8,'6 4')
  +rc(150,84,100,56,'#f59e0b',NV,{w:2.2})
  +rc(100,100,150,12,M0,NV,{w:2})+pg(pts([[100,100],[100,112],[88,106]]),M0,NV,2)
  +rc(168,74,12,10,M2,NV,{w:1.8})+rc(218,74,12,10,M2,NV,{w:1.8})
  +lab(66,62,'work turning',C.slate,'middle',12)
  +lab(270,70,'tool post holds',C.blue,'start',13)+lab(270,84,'the cutting tool',C.blue,'start',13)+ar(268,86,240,96,C.blue)
  +lab(205,64,'clamp screws',C.slate,'middle',12)
  +lab(40,176,'tool tip level with the centre of the work',C.red,'start',13);
 return F('TOOL POST',o,'Tool post = the part of a lathe that holds the cutting tool','You clamp the tool in with a screw');});

// ---------- Depth stop (side view) ----------
def([MW],['Depth stop'],function(){
 var o=rc(140,44,80,22,'#3b82f6',NV,{w:2.2,r:3})
  +rc(172,66,16,48,M2,NV,{w:2})
  +rc(160,84,40,8,C.red,NV,{w:1.8})
  +rc(168,114,24,14,M3,NV,{w:2})
  +rc(176,128,8,28,M1,NV,{w:1.8})+pg(pts([[176,156],[184,156],[180,164]]),M1,NV,1.6)
  +rc(110,148,140,26,M2,NV,{w:2.2})+rc(176,148,8,16,'#1e293b','none')
  +ln(160,66,144,66,NV,1.2,'4 3')+ln(160,84,144,84,NV,1.2,'4 3')+dar(148,66,148,84,C.red,2)+lab(142,79,'gap',C.red,'end',12)
  +ln(250,148,276,148,NV,1.2,'4 3')+ln(188,164,276,164,NV,1.2,'4 3')+dar(272,148,272,164,C.red,2)+lab(280,160,'depth',C.red,'start',12)
  +lab(300,44,'depth stop',C.red,'start',13)+ar(298,50,204,86,C.red)
  +lab(130,108,'stop collar sets',C.slate,'end',12)+lab(130,122,'how far it goes',C.slate,'end',12)
  +lab(304,100,'the drill stops',C.red,'start',12)+lab(304,114,'when the collar',C.red,'start',12)+lab(304,128,'meets the head',C.red,'start',12);
 return F('DEPTH STOP',o,'Depth stop = a setting on the drill that stops the bit going deeper than you chose','Useful for blind holes');});

// ---------- Mandrel (blind rivet, in section) ----------
def([MW],['Mandrel'],function(){
 var o=rc(40,100,120,14,M0,NV,{w:2})+rc(40,114,120,14,M1,NV,{w:2})
  +rc(86,92,42,8,M3,NV,{w:2,r:2})+rc(95,100,24,36,M2,NV,{w:2})
  +rc(105,52,4,84,C.red,NV,{w:1.2})+rc(98,134,18,8,C.red,NV,{w:1.6})
  +rc(240,100,120,14,M0,NV,{w:2})+rc(240,114,120,14,M1,NV,{w:2})
  +rc(266,92,42,8,M3,NV,{w:2,r:2})+rc(274,100,26,28,M2,NV,{w:2})
  +pth('M262,128 Q262,142 286,142 Q310,142 310,128 Z',M2,NV,2)
  +rc(284,90,6,12,C.red,NV,{w:1.2})+rc(276,130,22,6,C.red,NV,{w:1.4})
  +lab(150,68,'mandrel',C.red,'start',14)+ar(148,70,112,82,C.red)
  +lab(40,156,'mandrel head',C.red,'start',12)+ar(70,150,96,140,C.red)
  +lab(100,176,'1  pulled by the gun',C.blue,'middle',13)
  +lab(330,76,'new head',C.slate,'start',12)+lab(330,90,'forms',C.slate,'start',12)+ar(328,88,312,134,C.slate)
  +lab(300,176,'2  mandrel snaps off',C.blue,'middle',13)+lab(200,120,'→',C.slate,'middle',24);
 return F('MANDREL',o,'Mandrel = the pin in a blind rivet that is pulled to form the head, then snaps off','The rivet gun pulls it');});

// ---------- Drilling (side view, work clamped) ----------
def([MW],['Drilling'],function(){
 var o=rc(110,170,190,10,M3,NV,{w:2})
  +rc(130,158,150,12,'#fde7c2',NV,{w:2})
  +rc(150,146,110,12,M0,NV,{w:2.2})
  +rc(186,50,28,24,M2,NV,{w:2.2,r:3})+rc(196,74,8,50,M1,NV,{w:1.8})+pg(pts([[196,124],[204,124],[200,134]]),M1,NV,1.6)
  +rc(236,134,34,8,'#475569',NV,{w:1.8})+rc(260,142,6,28,'#475569',NV,{w:1.6})
  +ar(238,60,238,112,C.red)+lab(246,76,'drill bit turns',C.red,'start',13)+lab(246,92,'and moves down',C.red,'start',13)
  +lab(124,138,'metal workpiece',C.slate,'end',12)+ar(126,140,152,150,C.slate)
  +lab(112,164,'scrap wood below','#d97706','end',12)
  +lab(306,126,'clamp holds',C.blue,'start',12)+lab(306,140,'the work down',C.blue,'start',12)+ar(304,132,272,138,C.blue);
 return F('DRILLING',o,'Drilling = making a round hole by pressing a spinning drill bit into the metal','Use a centre punch to start the hole');});
})();
