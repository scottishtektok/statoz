(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,tl=X.tl,F=X.frame,def=X.def;
var TF='Georgia,"Times New Roman",serif';
// ---------- BLEED ----------
def(['bleed'],function(){
 var o=rc(74,74,112,94,'#60a5fa')+ci(130,121,26,'#fde68a','#f59e0b',2)+rc(84,84,92,74,null,C.red,{d:'6 4',w:2.2});
 [[84,84,-1,-1],[176,84,1,-1],[84,158,-1,1],[176,158,1,1]].forEach(function(p){var x=p[0],y=p[1],sx=p[2],sy=p[3];o+=ln(x+sx*24,y,x+sx*12,y,'#000',1.6)+ln(x,y+sy*24,x,y+sy*12,'#000',1.6);});
 o+=ar(210,96,182,118,C.blue)+tx(214,98,'Bleed',{a:'start',s:14,w:800,c:C.blue})+tx(214,113,'extra picture',{a:'start',s:12,w:600,c:C.slate});
 o+=ar(210,136,178,142,C.red)+tx(214,139,'Trimmed edge',{a:'start',s:13,w:800,c:C.red});
 o+=ar(210,170,198,160,'#000')+tx(214,174,'Crop marks',{a:'start',s:13,w:800});
 o+=tx(346,66,'After trimming',{s:12,w:700,c:C.slate})+rc(318,80,56,46,'#60a5fa',C.navy,{w:1.5})+ci(346,103,13,'#fde68a','#f59e0b',1.5)+tx(346,146,'no white',{s:12,w:800,c:C.green})+tx(346,160,'edge',{s:12,w:800,c:C.green});
 return F('BLEED',o,'Bleed = picture that goes past the trimmed edge,\nso no white edge shows after trimming','Not a nose bleed or losing blood');});
// ---------- VALUE ----------
def(['value'],function(){var g=X.nid('g');
 var o=X.grad(g,'#eff6ff','#0b1f4d')+rc(30,62,340,40,'url(#'+g+')',C.navy,{r:6,w:1.5})+tx(30,120,'LIGHT',{a:'start',s:13,w:800,c:C.slate})+tx(370,120,'DARK',{a:'end',s:13,w:800,c:C.slate})+ar(110,119,290,119,C.slate,1.6);
 o+=rc(60,134,70,34,'#bfdbfe',C.navy,{r:5})+rc(165,134,70,34,'#3b82f6',C.navy,{r:5})+rc(270,134,70,34,'#1e3a8a',C.navy,{r:5});
 o+=tx(95,152,'high',{s:13,w:800,c:C.navy})+tx(200,152,'middle',{s:13,w:800,c:'#fff'})+tx(305,152,'low',{s:13,w:800,c:'#fff'});
 return F('VALUE',o,'Value = how light or dark a colour is','Not "value for money" and not a number');});
// ---------- TINT / TONE / SHADE ----------
function mix(hi,title){var rows=[['tint','#ffffff','#a9c4fb','white','TINT'],['tone','#9ca3af','#6f87bd','grey','TONE'],['shade','#000000','#16307a','black','SHADE']],o='';
 rows.forEach(function(r,i){var y=58+i*42,on=r[0]==hi,op=on?1:0.4;
  o+='<g opacity="'+op+'">'+(on?rc(14,y-6,372,40,C.pam,C.amber,{r:8,w:1.5}):'')+rc(28,y,28,28,'#2563eb',C.navy,{r:4})+tx(72,y+21,'+',{s:20,w:800})+rc(88,y,28,28,r[1],C.navy,{r:4})+tx(132,y+21,'=',{s:20,w:800})+rc(148,y,28,28,r[2],C.navy,{r:4})+tx(196,y+19,'colour + '+r[3],{a:'start',s:14,w:600,c:C.slate})+tx(358,y+20,r[4],{a:'end',s:15,w:800,c:on?C.blue:C.slate})+'</g>';});
 return o;}
def(['tint'],function(){return F('TINT',mix('tint'),'Tint = a colour with white added (lighter)','Not a "tinted window" or a hair dye');});
def(['tone'],function(){return F('TONE',mix('tone'),'Tone = a colour with grey added (duller)','Not "tone of voice"');});
def(['shade'],function(){return F('SHADE',mix('shade'),'Shade = a colour with black added (darker)','Not a "lampshade" or a place with shade');});
// ---------- HUE ----------
def(['hue'],function(){var cols=['#ef4444','#f97316','#eab308','#84cc16','#22c55e','#06b6d4','#3b82f6','#8b5cf6','#d946ef','#ec4899'],o='',cx=130,cy=116,r=56,n=cols.length;
 for(var i=0;i<n;i++){var a0=i*2*Math.PI/n-Math.PI/2,a1=(i+1)*2*Math.PI/n-Math.PI/2;o+='<path d="M'+cx+','+cy+' L'+(cx+r*Math.cos(a0)).toFixed(1)+','+(cy+r*Math.sin(a0)).toFixed(1)+' A'+r+','+r+' 0 0 1 '+(cx+r*Math.cos(a1)).toFixed(1)+','+(cy+r*Math.sin(a1)).toFixed(1)+' Z" fill="'+cols[i]+'" stroke="#fff" stroke-width="1.5"/>';}
 o+=ci(cx,cy,14,'#fff','#fff')+ar(228,100,196,132,C.navy,1.8)+tx(234,92,'Hue = which colour:',{a:'start',s:13,w:800})+tx(234,108,'red, blue, green...',{a:'start',s:13,w:600,c:C.slate});
 return F('HUE',o,'Hue = the colour family (its place on the colour wheel)','Not "hue and cry"');});
// ---------- SATURATION ----------
def(['saturation'],function(){var g=X.nid('g');
 var o=X.grad(g,'#8d939e','#1d4ed8')+rc(30,60,340,40,'url(#'+g+')',C.navy,{r:6})+tx(30,118,'dull',{a:'start',s:13,w:800,c:C.slate})+tx(370,118,'vivid',{a:'end',s:13,w:800,c:C.slate})+ar(70,117,330,117,C.slate,1.6);
 o+=rc(50,132,64,34,'#8d939e',C.navy,{r:5})+rc(168,132,64,34,'#5878d0',C.navy,{r:5})+rc(286,132,64,34,'#1d4ed8',C.navy,{r:5})+tx(82,153,'low',{s:13,w:800,c:'#fff'})+tx(200,153,'medium',{s:13,w:800,c:'#fff'})+tx(318,153,'high',{s:13,w:800,c:'#fff'});
 return F('SATURATION',o,'Saturation = how strong or pure a colour is','Not "saturated" with water');});
// ---------- TYPE ----------
def(['leading','line spacing'],function(){var o=rc(40,58,170,8,C.navy,null,{r:3})+rc(40,92,150,8,C.navy,null,{r:3})+rc(40,126,160,8,C.navy,null,{r:3})+ln(30,66,240,66,C.mut,1,'4 4')+ln(30,100,240,100,C.mut,1,'4 4')+ln(30,134,240,134,C.mut,1,'4 4')+dar(232,68,232,98,C.red,2.2)+tx(246,88,'Leading',{a:'start',s:15,w:800,c:C.red})+tx(246,104,'(said "ledding")',{a:'start',s:12,w:600,c:C.slate});
 return F('LEADING',o,'Leading = space between one line of text and the next','Not leading a team or a dog');});
def(['kerning'],function(){var o=tx(36,92,'AV',{a:'start',s:54,w:800,c:C.slate,ls:14})+tx(36,166,'AV',{a:'start',s:54,w:800,c:C.blue,ls:-6})+tx(210,76,'before: gap too big',{a:'start',s:13,w:700,c:C.slate})+tx(210,150,'after kerning',{a:'start',s:13,w:800,c:C.blue})+ar(205,102,160,102,'#fff',0.1)+'<path d="M40 100 v6 h54 v-6" fill="none" stroke="'+C.red+'" stroke-width="2"/>'+tx(210,112,'one pair of letters',{a:'start',s:13,w:800,c:C.red});
 return F('KERNING',o,'Kerning = adjusting space between ONE pair of letters','Not "tracking" (that changes ALL the letters)');});
def(['tracking'],function(){var o=tx(36,80,'TYPE',{a:'start',s:30,w:800,ls:-1.5})+tx(36,122,'TYPE',{a:'start',s:30,w:800,ls:4})+tx(36,164,'TYPE',{a:'start',s:30,w:800,c:C.blue,ls:15})+tx(250,76,'tight',{a:'start',s:13,c:C.slate})+tx(250,118,'normal',{a:'start',s:13,c:C.slate})+tx(250,160,'loose',{a:'start',s:13,w:800,c:C.blue});
 return F('TRACKING',o,'Tracking = space adjusted across ALL letters in a block','Not "kerning" (that changes ONE pair)');});
def(['gutter'],function(){var o=rc(18,58,56,104,'#fff',C.navy)+rc(74,58,56,104,'#fff',C.navy)+tl(24,66,44,8,11)+tl(80,66,44,8,11)+rc(174,58,36,104,'#fff',C.navy)+rc(246,58,36,104,'#fff',C.navy)+rc(210,58,36,104,C.pam)+tl(180,66,24,8,11)+tl(252,66,24,8,11)+rc(300,58,0,0)+ln(54,170,54,170);
 o=rc(14,66,88,92,'#fff',C.navy,{r:3})+rc(14,66,40,92,'#e5e7eb')+tl(18,74,32,7,11)+rc(60,66,38,92,'#e5e7eb')+tl(64,74,30,7,11)+rc(54,66,6,92,C.amber)+tx(57,178,'columns',{s:12,w:700,c:C.slate})+tx(57,58,'gutter',{s:13,w:800,c:C.amber});
 o+=rc(214,66,56,92,'#fff',C.navy)+rc(270,66,56,92,'#fff',C.navy)+rc(256,66,28,92,C.pam)+tl(220,76,36,7,11)+tl(276,76,36,7,11)+tx(270,178,'a book (two pages)',{s:12,w:700,c:C.slate})+tx(270,58,'gutter',{s:13,w:800,c:C.amber});
 // second panel centre fix
 return F('GUTTER',o,'Gutter = the gap between columns, or the inner margin\nwhere pages join in a book','Not a roof gutter or a drain');});
def(['margin'],function(){var o=rc(120,66,140,112,'#fff',C.navy,{r:3,w:2})+rc(138,82,104,80,C.bl3,C.blue,{d:'5 4',w:1.8})+tx(190,126,'image area',{s:14,w:800,c:C.blue})+dar(120,122,138,122,C.red,2)+dar(190,66,190,82,C.red,2)+tx(112,127,'margin',{a:'end',s:14,w:800,c:C.red})+tx(190,60,'margin',{s:14,w:800,c:C.red});
 return F('MARGIN',o,'Margins = the white space around the edge of the page','Not "a small difference" (a margin of error)');});
def(['widow'],function(){var o=rc(40,70,130,108,'#fff',C.navy,{r:3})+rc(220,70,130,108,'#fff',C.navy,{r:3})+tl(50,84,110,8,11,null,0.7)+tl(230,80,110,1,11,C.red,0.4)+tl(230,104,110,6,11,null,0.9)+tx(105,194,'page 1',{s:13,w:700,c:C.slate})+tx(285,194,'page 2',{s:13,w:700,c:C.slate})+ar(190,56,248,76,C.red)+tx(186,58,'Widow',{a:'end',s:15,w:800,c:C.red});
 return F('WIDOW',o,'Widow = the LAST line of a paragraph, alone at the TOP of a page','Not a woman whose husband has died');});
def(['orphan'],function(){var o=rc(40,70,130,108,'#fff',C.navy,{r:3})+rc(220,70,130,108,'#fff',C.navy,{r:3})+tl(50,80,110,7,11,null,0.9)+tl(50,160,110,1,11,C.red,0.9)+tl(230,80,110,8,11,null,0.6)+tx(105,194,'page 1',{s:13,w:700,c:C.slate})+tx(285,194,'page 2',{s:13,w:700,c:C.slate})+tx(195,118,'Orphan',{s:12,w:800,c:C.red})+ar(193,126,176,156,C.red);
 return F('ORPHAN',o,'Orphan = the FIRST line of a paragraph, alone at the BOTTOM of a page','Not a child without parents');});
def(['hierarchy','visual hierarchy','type hierarchy'],function(){var o=tx(34,88,'HEADING',{a:'start',s:34,w:900})+tx(34,118,'Subheading',{a:'start',s:20,w:800,c:C.slate})+tl(34,132,230,3,11,null,0.8)+ar(296,84,296,84,C.red)+rc(300,64,70,28,C.pam,C.amber,{r:14})+tx(335,83,'1st',{s:14,w:800,c:C.amber})+rc(300,98,70,24,C.pam,C.amber,{r:12})+tx(335,115,'2nd',{s:14,w:800,c:C.amber})+rc(300,138,70,24,C.pam,C.amber,{r:12})+tx(335,155,'3rd',{s:14,w:800,c:C.amber});
 return F('HIERARCHY',o,'Hierarchy = the order you read things, shown by size and weight','Not a ranking of bosses');});
def(['folio'],function(){var o=rc(130,54,140,120,'#fff',C.navy,{r:4})+tl(144,68,112,6,11)+tx(200,160,'27',{s:20,w:900,c:C.red})+ar(310,148,222,158,C.red)+tx(316,146,'Folio',{a:'start',s:15,w:800,c:C.red});
 return F('FOLIO',o,'Folio = the page number printed on a page','Not a folder or a file');});
def(['reverse text','reversed type','reverse'],function(){var o=rc(30,62,150,86,'#fff',C.navy,{r:6,w:2})+tx(105,115,'TEXT',{s:34,w:900})+rc(220,62,150,86,'#000',C.navy,{r:6,w:2})+tx(295,115,'TEXT',{s:34,w:900,c:'#fff'})+tx(105,168,'normal',{s:13,c:C.slate})+tx(295,168,'REVERSED',{s:14,w:800,c:C.blue});
 return F('REVERSE',o,'Reverse = white type on a dark background','Not going backwards');});
def(['alignment'],function(){function col(x,al){var o='',w=[100,72,92,60],i;for(i=0;i<4;i++){var xx=al=='l'?x:al=='c'?x+(100-w[i])/2:x+100-w[i];o+=rc(xx,66+i*17,w[i],7,C.mut,null,{r:3});}return o;}
 var o=col(24,'l')+col(150,'c')+col(276,'r')+ln(24,60,24,126,C.red,2)+ln(200,60,200,126,C.red,2,'4 3')+ln(376,60,376,126,C.red,2)+tx(74,150,'left',{s:14,w:800})+tx(200,150,'centre',{s:14,w:800})+tx(326,150,'right',{s:14,w:800});
 return F('ALIGNMENT',o,'Alignment = how lines of text line up on the page','Not "being in a political alliance"');});
def(['contrast'],function(){var o=rc(30,62,150,80,'#fde047',C.navy,{r:6})+tx(105,114,'Aa',{s:40,w:900,c:'#facc15'})+rc(220,62,150,80,'#1e293b',C.navy,{r:6})+tx(295,114,'Aa',{s:40,w:900,c:'#facc15'})+tx(105,162,'low contrast: hard to read',{s:13,w:700,c:C.slate})+tx(295,162,'high contrast: easy to read',{s:13,w:800,c:C.blue});
 return F('CONTRAST',o,'Contrast = how different two things look (light and dark, big and small)','Not "in contrast to" (a comparison)');});
def(['colour contrast'],function(){return V2.map['contrast']();});
def(['proximity'],function(){var o=rc(36,70,44,44,C.bl2,C.navy,{r:5})+rc(88,70,44,44,C.bl2,C.navy,{r:5})+rc(244,70,44,44,'#fda4af',C.navy,{r:5})+rc(332,70,44,44,'#fda4af',C.navy,{r:5})+'<path d="M32 126 h104" stroke="'+C.blue+'" stroke-width="3"/>'+tx(84,148,'close = one group',{s:13,w:800,c:C.blue})+tx(310,148,'far apart = separate',{s:13,w:700,c:C.slate})+ln(190,60,190,160,C.line,1.5,'4 4');
 return F('PROXIMITY',o,'Proximity = things close together look as if they belong together','Not "being near" in general');});
def(['white space','trapped white space'],function(){var o=rc(60,56,280,112,'#fff',C.navy,{r:4})+rc(76,70,96,46,C.bl2,null,{r:3})+tl(76,128,150,3,10)+rc(240,70,84,0,null)+'<g opacity="1">'+rc(186,70,138,98,'#fff7ed',C.amber,{r:4,d:'5 4',w:1.8})+'</g>'+tx(255,124,'white space',{s:14,w:800,c:C.amber})+tx(255,140,'(empty area)',{s:12,w:600,c:C.slate});
 return F('WHITE SPACE',o,'White space = empty area with no text or pictures','It can be any colour, not only white');});
def(['complementary colours'],function(){var o=rc(40,62,130,70,'#2563eb',C.navy,{r:8})+rc(230,62,130,70,'#f59e0b',C.navy,{r:8})+tx(105,103,'BLUE',{s:18,w:900,c:'#fff'})+tx(295,103,'ORANGE',{s:18,w:900,c:C.navy})+tx(200,103,'↔',{s:26,w:800,c:C.slate})+tx(200,156,'opposite sides of the colour wheel',{s:13,w:700,c:C.slate});
 return F('COMPLEMENTARY COLOURS',o,'Complementary = colours opposite each other on the wheel','Not "complimentary" (a free gift or praise)');});
def(['analogous colours'],function(){var cs=['#16a34a','#65a30d','#eab308','#f59e0b'],o='';cs.forEach(function(c,i){o+=rc(40+i*83,62,83,70,c,C.navy,{w:1});});o+=tx(200,156,'next to each other on the colour wheel',{s:13,w:700,c:C.slate});
 return F('ANALOGOUS COLOURS',o,'Analogous = colours that sit side by side on the wheel','They look calm and go well together');});
// ---------- PRINT MARKS ----------
def(['crop mark','crop marks'],function(){var o=rc(120,80,160,70,'#dbeafe',C.blue,{w:1.5});[[120,80,-1,-1],[280,80,1,-1],[120,150,-1,1],[280,150,1,1]].forEach(function(p){var x=p[0],y=p[1],sx=p[2],sy=p[3];o+=ln(x+sx*26,y,x+sx*10,y,'#000',2.2)+ln(x,y+sy*20,x,y+sy*8,'#000',2.2);});
 o+=tx(200,120,'page',{s:15,w:800,c:C.blue})+ar(346,96,296,82,'#000')+tx(352,104,'crop\nmarks',{a:'start',s:14,w:800});
 return F('CROP MARKS',o,'Crop marks = corner lines that show where to trim the paper','They are outside the page, so they are trimmed off');});
def(['registration mark','registration marks'],function(){var o=rc(140,88,120,60,'#fff',C.navy,{w:2}),m=function(x,y){return ci(x,y,9,'none','#000',1.6)+ln(x-14,y,x+14,y,'#000',1.6)+ln(x,y-14,x,y+14,'#000',1.6);};
 o+=m(200,66)+m(200,170)+m(112,118)+m(288,118)+tx(200,123,'page',{s:15,w:800,c:C.slate})+ar(318,98,298,110,'#000')+tx(332,74,'registration\nmark',{a:'middle',s:13,w:800});
 return F('REGISTRATION MARKS',o,'Registration marks = targets that line up the colour plates','They are trimmed off after printing');});
def(['trim size','trimmed size'],function(){var o=rc(100,56,200,100,'#fff',C.navy,{w:1.5})+rc(124,70,152,72,'#dbeafe',C.red,{d:'6 4',w:2.2})+dar(124,150,276,150,C.red,2)+tx(200,104,'trimmed size',{s:15,w:800,c:C.red})+tx(200,172,'bigger paper (before trimming)',{s:12,w:600,c:C.slate});
 return F('TRIM SIZE',o,'Trim size = the size of the page after it is trimmed','The paper starts bigger, to allow for trimming');});
// ---------- IMAGES ----------
def(['pixel','pixel density (ppi)'],function(){var o='';for(var y=0;y<6;y++)for(var x=0;x<6;x++)o+=rc(40+x*20,56+y*20,20,20,['#1d4ed8','#60a5fa','#bfdbfe'][(x*2+y)%3],'#fff',{w:0.8});
 o+=ar(210,100,176,96,C.red)+tx(218,96,'1 pixel',{a:'start',s:15,w:800,c:C.red})+tx(218,112,'one tiny square',{a:'start',s:13,w:600,c:C.slate})+tx(218,128,'of colour',{a:'start',s:13,w:600,c:C.slate});
 return F('PIXEL',o,'Pixel = the smallest square of colour in a digital picture','More pixels per inch (PPI) = a sharper picture');});
def(['raster graphic','raster image','bitmap'],function(){var o='',cs=function(x,y){return (x*3+y*2)%4<2?'#1d4ed8':'#93c5fd';};for(var y=0;y<8;y++)for(var x=0;x<8;x++)o+=rc(30+x*14,60+y*14,14,14,cs(x,y),'#fff',{w:0.5});
 o+=rc(30,60,42,42,'none',C.red,{w:2.5})+ar(150,81,208,81,C.red,2.5)+tx(180,70,'zoom in',{s:13,w:800,c:C.red});
 for(var yy=0;yy<3;yy++)for(var xx=0;xx<3;xx++)o+=rc(224+xx*46,52+yy*46,46,46,cs(xx,yy),'#fff',{w:0.8});o+=tx(293,206,'',{});o+=tx(293,50,'',{})+tx(293,198-8,'',{});
 return F('RASTER (BITMAP)',o,'Raster = a grid of pixels. It gets blocky when enlarged','Raster formats: JPEG, GIF, PNG, TIFF, BMP');});
def(['vector graphic','vector image'],function(){var o=pg('60,150 100,70 140,150','#93c5fd',C.blue,2.5)+ci(280,110,42,'#93c5fd',C.blue,2.5)+ci(60,150,4,C.red)+ci(100,70,4,C.red)+ci(140,150,4,C.red)+tx(100,174,'points + lines',{s:13,w:700,c:C.slate})+tx(280,174,'curves (maths)',{s:13,w:700,c:C.slate});
 return F('VECTOR',o,'Vector = shapes made from points and paths (maths)','It stays sharp at any size');});
// ---------- TYPE PARTS ----------
def(['serif','serif font','serif type'],function(){var o=tx(150,140,'R',{s:110,w:700,f:TF})+ci(124,138,12,'none',C.red,2.5)+ci(180,138,12,'none',C.red,2.5)+ci(110,58,0,'none')+ar(290,96,196,134,C.red)+tx(298,92,'small "feet"',{a:'start',s:14,w:800,c:C.red})+tx(298,108,'= serifs',{a:'start',s:13,w:600,c:C.slate});
 return F('SERIF',o,'Serif = small feet at the ends of the letter strokes','Times New Roman and Georgia are serif fonts');});
def(['sans serif','sans serif font','sans serif type'],function(){var o=tx(150,140,'R',{s:110,w:700,f:'Arial,Helvetica,sans-serif'})+ar(290,96,200,124,C.red)+tx(298,92,'no feet',{a:'start',s:14,w:800,c:C.red})+tx(298,108,'plain strokes',{a:'start',s:13,w:600,c:C.slate});
 return F('SANS SERIF',o,'Sans serif = letters with no feet ("sans" means without)','Arial and Helvetica are sans serif fonts');});
def(['baseline','ascender','descender','x-height'],function(){var o=tx(40,116,'hdpg',{a:'start',s:74,w:700,c:C.navy,f:'Arial,sans-serif'})+ln(24,116,296,116,C.red,2)+ln(24,70,296,70,C.blue,1.5,'4 4')+ln(24,142,296,142,C.blue,1.5,'4 4')+tx(376,120,'baseline',{a:'end',s:14,w:800,c:C.red})+tx(376,72,'ascender line',{a:'end',s:13,w:700,c:C.blue})+tx(376,152,'descender line',{a:'end',s:13,w:700,c:C.blue});
 return F('PARTS OF A LETTER',o,'Baseline = the line that the letters sit on','Ascenders go up (h, d). Descenders go down (p, g)');});
def(['drop cap'],function(){var o=tx(38,118,'T',{a:'start',s:78,w:900,c:C.blue,f:TF})+tl(96,66,270,3,13)+tl(96,106,270,1,13)+tl(40,134,326,2,13,null,0.7)+ar(296,160,100,120,C.red)+tx(302,164,'Drop cap',{a:'start',s:14,w:800,c:C.red});
 return F('DROP CAP',o,'Drop cap = a large first letter that drops down into the text','');});
def(['pull quote'],function(){var o=tl(30,58,340,3,12,null,0.95)+rc(70,98,260,40,C.pam,C.amber,{r:8})+tx(200,124,'"A key sentence from the story"',{s:14,w:800,c:'#92400e',f:TF})+tl(30,150,340,2,12,null,0.8);
 return F('PULL QUOTE',o,'Pull quote = a short quote from the text, shown in large type','It grabs attention and breaks up the text');});
def(['justification','justified'],function(){var o='';for(var i=0;i<6;i++)o+=rc(50,58+i*17,300,7,C.mut,null,{r:3});o+=ln(50,52,50,166,C.red,2)+ln(350,52,350,166,C.red,2);
 return F('JUSTIFICATION',o,'Justified text lines up on both the left and the right sides','Not "a reason" or "an excuse"');});
def(['line weight','weight'],function(){var o=ln(40,70,360,70,C.navy,1)+ln(40,106,360,106,C.navy,3)+ln(40,146,360,146,C.navy,6)+tx(40,62,'thin',{a:'start',s:13,w:700,c:C.slate})+tx(40,98,'medium',{a:'start',s:13,w:700,c:C.slate})+tx(40,136,'thick',{a:'start',s:13,w:700,c:C.slate});
 return F('LINE WEIGHT',o,'Line weight = how thick or thin a line is','Not how heavy something is');});
})();
