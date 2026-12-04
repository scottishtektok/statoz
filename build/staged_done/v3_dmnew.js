// New Design & Manufacture terms (19 Nov 2026): spec + textbook check. Staged until approved.
(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,F=X.frame,sd=X.sdef,S='Design & Manufacture';
var W=X.dm.W,lab=X.dm.lab,dar=X.dar;
function sh(o,dy){return '<g transform="translate(0,'+dy+')">'+o+'</g>';}
var ST='#cbd5e1',ST2='#94a3b8',ST3='#64748b',PL='#bfdbfe',HOT='#fdba74',AM='#fde68a',GR='#bbf7d0';
function d(n,f){sd(S,n,f);}
function sm(x,y,s,c,a){return tx(x,y,s,{a:a||'middle',s:12,w:800,c:c||C.navy});}
function stick(x,y,c){c=c||C.navy;return ci(x,y-26,8,'#fff',c,2)+ln(x,y-18,x,y+10,c,2.4)+ln(x,y-12,x-12,y,c,2.2)+ln(x,y-12,x+12,y-2,c,2.2)+ln(x,y+10,x-9,y+30,c,2.4)+ln(x,y+10,x+9,y+30,c,2.4);}

// 3D printing
d(['3D printing'],function(){var o=rc(110,152,180,10,ST3,C.navy,{w:2}),i,w,y;
 for(i=0;i<5;i++){w=100-i*4;y=143-i*9;o+=rc(200-w/2,y,w,9,i%2?PL:'#93c5fd',C.navy,{w:1.5});}
 o+=rc(160,98,44,9,AM,C.amber,{w:1.5});
 o+=rc(186,64,28,24,ST3,C.navy,{w:2})+pg('190,88 210,88 200,98',ST2,C.navy,1.5)+ln(200,52,200,64,C.amber,4)
 +sm(220,60,'filament',C.amber,'start')+sm(224,84,'hot nozzle',C.red,'start')+sm(64,118,'object built\nlayer by layer',C.blue)+ar(108,124,150,124,C.blue,2)+sm(200,178,'print bed',C.slate)+sm(200,194,'from a 3D computer model',C.slate);
 return F('3D PRINTING',o,'3D printing = a machine builds an object layer by layer from a 3D computer model','Good for prototypes and one-off parts');});

// Trademark
d(['Trademark'],function(){var o=rc(150,66,90,96,PL,C.navy,{w:2.2})+ci(195,104,24,AM,C.amber,2.5)+tx(195,112,'★',{s:26,c:C.amber})+tx(224,86,'™',{a:'middle',s:16,c:C.red})
 +sm(195,150,'BRAND NAME',C.navy)
 +sm(76,96,'name + logo\nprotected',C.blue)+ar(112,100,168,104,C.blue,2)
 +rc(292,86,54,54,'#f1f5f9',C.mut,{w:1.5,d:'5 4'})+ci(319,113,12,'none',C.mut,1.5)+ln(292,86,346,140,C.red,3.5)+ln(346,86,292,140,C.red,3.5)
 +sm(319,160,'copying is\nnot allowed',C.red)+sm(200,194,'a legally protected name, logo or symbol',C.slate);
 return F('TRADEMARK',o,'Trademark = a name, logo or symbol that is legally protected so others cannot use it','Different from a patent, which protects an invention');});

// Design right
d(['Design right'],function(){var o=rc(104,60,112,118,'none',C.blue,{w:2.2,r:12,d:'7 5'})
 +pg('130,80 190,80 204,118 116,118',PL,C.navy,2.4)+rc(155,118,10,38,ST3,C.navy,{w:1.5})+rc(132,156,56,10,ST3,C.navy,{w:2})
 +sm(160,190,'shape and look protected',C.blue)
 +pg('300,100 336,100 344,124 292,124',ST,C.mut,1.5)+rc(314,124,6,22,ST2,C.mut,{w:1})+rc(300,146,34,6,ST2,C.mut,{w:1})
 +ln(286,96,350,156,C.red,3.5)+ln(350,96,286,156,C.red,3.5)+sm(318,84,'copy',C.red)+sm(318,176,'not allowed',C.red);
 return F('DESIGN RIGHT',o,'Design right = a legal right that stops others copying the shape and look of a product','The shape is protected, not the idea');});

// Mood board
d(['Mood board'],function(){var o=rc(60,46,280,138,'#fff',C.navy,{w:2.4,r:8});
 o+=rc(72,58,40,40,'#2563eb',C.navy,{w:1.2})+rc(116,58,40,40,'#16a34a',C.navy,{w:1.2})+rc(160,58,40,40,'#f59e0b',C.navy,{w:1.2});
 o+=rc(212,58,56,40,'#d6b98a',C.navy,{w:1.2});for(var i=0;i<4;i++)o+=W('M214 '+(66+i*9)+' Q240 '+(60+i*9)+' 266 '+(66+i*9),'#a16207',1.5);
 o+=rc(274,58,56,40,'#dbeafe',C.navy,{w:1.2})+pg('280,94 298,70 308,84 316,76 326,94','#16a34a',C.navy,1.2)+ci(316,68,5,AM,C.amber,1);
 o+=rc(72,106,92,28,'#fef3c7',C.navy,{w:1.2})+tx(118,125,'calm · natural',{s:13,w:800,c:C.navy});
 o+=rc(170,106,74,28,'#f1f5f9',C.navy,{w:1.2})+tx(207,125,'warm',{s:13,w:800,c:C.red});
 o+=rc(250,106,80,72,'#e0f2fe',C.navy,{w:1.2})+pg('262,170 290,126 318,170','#93c5fd',C.navy,1.2)+ci(312,136,6,'#fff',C.navy,1.2);
 o+=rc(72,142,172,36,'#fff7ed',C.navy,{w:1.2})+tx(158,165,'colours · textures · words',{s:11,w:800,c:C.slate});
 return F('MOOD BOARD',o,'Mood board = a collage of pictures, colours and materials that shows the style of a design','Used early in idea generation');});

// Branding
d(['Branding'],function(){function logo(x,y){return ci(x,y,13,AM,C.amber,2)+tx(x,y+6,'★',{s:16,c:C.amber});}
 var o=rc(66,70,40,14,PL,C.navy,{w:2})+pg('62,84 110,84 114,100 58,100',PL,C.navy,2)+rc(58,100,56,66,PL,C.navy,{w:2.2,r:8})+logo(86,134)
 +rc(164,92,72,70,PL,C.navy,{w:2.2})+logo(200,127)
 +pg('290,86 334,86 346,164 278,164',PL,C.navy,2.2)+W('M298 86 Q312 62 326 86',C.navy,2.5)+logo(312,130)
 +sm(86,182,'bottle',C.slate)+sm(200,182,'box',C.slate)+sm(312,182,'bag',C.slate)+sm(200,58,'same name, logo and colours on everything',C.blue);
 o=sh(o,8);
 return F('BRANDING',o,'Branding = giving a product or company a name, logo and style that people recognise','Helps customers choose your product again');});

// Test rig
d(['Test rig'],function(){var o=rc(50,166,260,10,ST3,C.navy,{w:2})+rc(60,70,14,96,ST3,C.navy,{w:2})
 +W('M74 98 Q150 98 220 124',C.amber,10)+W('M74 98 H228',C.mut,2,'5 4')
 +ln(220,124,220,146,C.navy,2.2)+rc(204,146,32,22,ST3,C.navy,{w:2})+tx(220,162,'kg',{s:11,w:800,c:'#fff'})
 +rc(262,98,10,70,'#fff',C.navy,{w:1.5});for(var i=0;i<7;i++)o+=ln(262,100+i*10,i%2?268:272,100+i*10,C.navy,1.4);
 
 o+=dar(248,100,248,124,C.red,2)+sm(338,114,'bend is\nmeasured',C.red)+sm(120,62,'product being tested',C.amber)+ar(120,68,130,92,C.amber,2)+sm(160,188,'known weight (load)',C.slate);
 return F('TEST RIG',o,'Test rig = a set-up built to test a product in the same way every time','Used to compare designs fairly');});

// Just-in-time
d(['Just-in-time production'],function(){var o=rc(40,118,62,32,PL,C.navy,{w:2})+rc(102,128,26,22,PL,C.navy,{w:2})+ci(58,152,8,ST3,C.navy,2)+ci(112,152,8,ST3,C.navy,2)
 +ar(134,134,206,134,C.blue,3)
 +rc(214,94,130,72,'#fff',C.navy,{w:2.2})+pg('214,94 244,72 244,94',ST,C.navy,2)+pg('244,94 274,72 274,94',ST,C.navy,2)+pg('274,94 304,72 304,94',ST,C.navy,2)
 +rc(226,128,30,24,AM,C.amber,{w:1.5})+sm(241,146,'1',C.amber)+rc(268,116,60,36,PL,C.navy,{w:1.5})+sm(298,138,'assembly',C.navy)
 +ci(150,76,18,'#fff',C.navy,2.4)+ln(150,76,150,64,C.navy,2.4)+ln(150,76,160,80,C.navy,2.4)
 +sm(150,52,'arrives when needed',C.red)+sm(241,184,'very little stock',C.slate)+sm(70,172,'delivery',C.slate);
 o=sh(o,10);
 return F('JUST-IN-TIME PRODUCTION',o,'Just-in-time = parts arrive just when they are needed, so very little stock is stored','Saves storage space and money');});

// Drop forging
d(['Drop forging'],function(){var o=rc(150,50,100,24,ST3,C.navy,{w:2})+tx(200,67,'hammer',{s:12,w:800,c:'#fff'})+ar(200,34,200,48,C.red,2.4)
 +rc(154,74,92,16,ST2,C.navy,{w:2})+rc(154,126,92,16,ST2,C.navy,{w:2})
 +rc(166,90,68,36,HOT,C.red,{w:2.2})+pg('166,102 154,108 166,114','#fb923c',C.red,1.5)+pg('234,102 246,108 234,114','#fb923c',C.red,1.5)
 +rc(132,142,136,24,ST3,C.navy,{w:2})
 +sm(290,86,'top die',C.navy,'start')+ar(286,84,250,82,C.navy,1.8)+sm(290,112,'hot metal',C.red,'start')+ar(286,110,238,108,C.red,1.8)+sm(290,140,'bottom die',C.navy,'start')+ar(286,138,250,134,C.navy,1.8)+sm(84,106,'flash\n(extra metal)',C.amber)+ar(116,112,150,108,C.amber,1.8)
 +sm(200,188,'hot metal is squeezed into the die shape',C.slate);
 return F('DROP FORGING',o,'Drop forging = hot metal is hammered between two dies to make a strong shaped part','Used for spanners and engine parts');});

// Piercing
d(['Piercing'],function(){var o=rc(190,62,20,46,ST3,C.navy,{w:2})+ar(200,46,200,60,C.red,2.4)
 +rc(110,108,78,8,ST,C.navy,{w:1.8})+rc(212,108,78,8,ST,C.navy,{w:1.8})
 +rc(100,116,88,38,ST3,C.navy,{w:2})+rc(212,116,88,38,ST3,C.navy,{w:2})
 +rc(190,120,20,8,ST,C.mut,{w:1.5,d:'3 2'})+ar(200,132,200,164,C.red,2)+sm(200,178,'slug (waste)',C.red)
 +sm(224,86,'punch',C.navy,'start')+sm(60,102,'sheet\nmetal',C.blue)+sm(340,138,'die',C.navy)+sm(340,92,'hole',C.blue)+ar(332,98,296,110,C.blue,1.8)
 +sm(200,196,'the punch pushes through and leaves a hole',C.slate);
 return F('PIERCING',o,'Piercing = a punch pushes through sheet metal to make a hole','The piece that falls out is waste');});

// Thermoforming
d(['Thermoforming'],function(){var o=rc(110,54,180,12,'#fca5a5',C.red,{w:2})+sm(330,66,'heater',C.red)
 +rc(94,96,14,22,ST3,C.navy,{w:1.5})+rc(292,96,14,22,ST3,C.navy,{w:1.5})
 +W('M108 102 H162 L176 130 H224 L238 102 H292',C.blue,5)
 +pg('166,172 178,132 222,132 234,172',ST,C.navy,2)+rc(140,172,120,10,ST3,C.navy,{w:2})
 +ar(200,196,200,185,C.red,2.4)
 +sm(60,86,'soft plastic\nsheet',C.blue)+ar(86,98,104,104,C.blue,1.8)+sm(272,150,'mould',C.navy,'start')+sm(76,152,'mould is\nraised',C.red)+ar(112,156,150,160,C.red,1.8)
 +sm(334,182,'vacuum forming\nis one type',C.slate);
 return F('THERMOFORMING',o,'Thermoforming = a plastic sheet is heated until soft, then shaped on a mould','Used for food trays and packaging');});

// Injection blow moulding
d(['Injection blow moulding'],function(){
 var o=ln(200,60,200,172,C.line,2,'5 5')+sm(100,58,'1  Inject a preform',C.blue)+sm(300,58,'2  Blow it up',C.blue);
 o+=rc(46,76,28,88,ST3,C.navy,{w:2})+rc(126,76,28,88,ST3,C.navy,{w:2})+rc(92,68,16,84,ST2,C.navy,{w:2})
 +rc(80,92,40,58,PL,C.blue,{w:2.2,r:4})+rc(92,92,16,42,ST2,C.navy,{w:1.5})
 +sm(100,178,'core rod and small tube',C.slate);
 o+=rc(246,76,28,90,ST3,C.navy,{w:2})+rc(326,76,28,90,ST3,C.navy,{w:2})
 +'<path d="M288 74 V96 Q276 104 276 118 V150 Q276 160 286 160 H314 Q324 160 324 150 V118 Q324 104 312 96 V74 Z" fill="'+PL+'" stroke="'+C.blue+'" stroke-width="2.4"/>'
 +ar(300,60,300,92,C.blue,2.4)+sm(300,132,'air',C.blue)+sm(300,178,'bottle shape',C.slate);
 return F('INJECTION BLOW MOULDING',o,'Injection blow moulding = a small injection-moulded tube is blown up into a bottle shape','Used for small bottles, for example medicine bottles');});

// Extrusion blow moulding
d(['Extrusion blow moulding'],function(){
 var o=ln(200,60,200,172,C.line,2,'5 5')+sm(100,58,'1  Extrude a tube',C.blue)+sm(300,58,'2  Close mould, blow',C.blue);
 o+=rc(66,66,68,22,ST3,C.navy,{w:2})+tx(100,81,'extruder',{s:12,w:800,c:'#fff'})+rc(90,88,20,50,PL,C.blue,{w:2.2})
 +rc(40,98,34,66,ST2,C.navy,{w:2})+rc(126,98,34,66,ST2,C.navy,{w:2})+sm(100,178,'hot tube (parison)',C.blue)
 +rc(246,76,28,90,ST3,C.navy,{w:2})+rc(326,76,28,90,ST3,C.navy,{w:2})
 +'<path d="M288 74 V96 Q276 104 276 118 V150 Q276 160 286 160 H314 Q324 160 324 150 V118 Q324 104 312 96 V74 Z" fill="'+PL+'" stroke="'+C.blue+'" stroke-width="2.4"/>'
 +ar(300,60,300,92,C.blue,2.4)+sm(300,132,'air',C.blue)+sm(300,178,'hollow bottle',C.blue);
 return F('EXTRUSION BLOW MOULDING',o,'Extrusion blow moulding = a hot plastic tube is trapped in a mould and blown up with air','Used for milk and detergent bottles');});

// Biomimicry
d(['Biomimicry'],function(){var o=rc(30,100,120,40,'#e0f2fe',C.navy,{w:2}),i;
 for(i=0;i<8;i++)o+=W('M'+(40+i*14)+' 100 q6 -10 12 0','#a16207',1.8);
 o+=ci(90,86,22,'#a16207',C.navy,2);
 for(i=0;i<12;i++){var a=i*Math.PI*2/12,x1=90+22*Math.cos(a),y1=86+22*Math.sin(a),x2=90+31*Math.cos(a),y2=86+31*Math.sin(a);o+=ln(x1,y1,x2,y2,'#a16207',2.2)+ci(x2+4*Math.cos(a+1.4),y2+4*Math.sin(a+1.4),2.6,'#a16207','none');}
 o+=sm(90,164,'burr sticks to cloth',C.green)+sm(90,180,'(nature)',C.green)
 +ar(160,108,214,108,C.slate,2.6)+sm(187,96,'inspires',C.slate)
 +rc(232,76,130,22,'#e0f2fe',C.navy,{w:2});for(i=0;i<9;i++)o+=W('M'+(242+i*13)+' 98 v8 q0 5 5 3','#15803d',2);
 o+=rc(232,114,130,22,'#fef3c7',C.navy,{w:2});for(i=0;i<9;i++)o+=W('M'+(240+i*13)+' 114 q6 -12 12 0','#a16207',2);
 o+=sm(297,158,'hooks stick to loops',C.red)+sm(297,176,'hook-and-loop fastener',C.slate);
 return F('BIOMIMICRY',o,'Biomimicry = copying ideas from nature to solve design problems','Nature has had millions of years to test its designs');});

// Technology transfer
d(['Technology transfer'],function(){var o=rc(26,60,120,110,'#f8fafc',C.line,{r:10,w:1.5})+rc(254,60,120,110,'#f8fafc',C.line,{r:10,w:1.5})
 +'<ellipse cx="86" cy="116" rx="36" ry="7" fill="'+PL+'" stroke="'+C.navy+'" stroke-width="2"/>'+pg('78,114 96,114 70,138',PL,C.navy,2)+pg('78,118 96,118 70,94',PL,C.navy,2)+pg('52,114 56,114 54,104',PL,C.navy,1.5)
 +sm(86,80,'AIRCRAFT',C.navy)+sm(86,158,'carbon fibre',C.blue)
 +sm(200,92,'technology\nused again',C.red)+ar(152,126,246,126,C.red,3)
 +ci(292,134,15,'none',C.navy,2.4)+ci(354,134,15,'none',C.navy,2.4)+W('M292 134 L314 108 L342 108 L354 134 M314 108 L322 134 L292 134 M322 134 L342 108',C.blue,3)
 +sm(314,80,'BICYCLE',C.navy)+sm(314,158,'carbon frame',C.blue);
 return F('TECHNOLOGY TRANSFER',o,'Technology transfer = using technology from one industry or product in a different one','Saves time because the technology is already proven');});

// Biodegradable polymer
d(['Biodegradable polymer'],function(){var o=pg('50,86 100,86 108,138 42,138',PL,C.navy,2.2)+W('M58 86 Q75 64 92 86',C.navy,2.4)+sm(75,158,'plastic bag',C.slate)
 +ar(118,100,160,100,C.slate,2.4)+sm(205,78,'microbes break it down',C.green)
 +rc(160,134,110,34,'#d6b98a',C.navy,{w:2})+pg('170,128 182,118 190,130',PL,C.navy,1.5)+pg('206,130 218,120 226,132',PL,C.navy,1.5)+pg('238,128 248,120 256,130',PL,C.navy,1.5)
 +ci(186,148,4,'#16a34a','none')+ci(216,152,4,'#16a34a','none')+ci(248,146,4,'#16a34a','none')+ci(232,158,4,'#16a34a','none')
 +sm(215,184,'in soil or compost',C.slate)
 +ar(282,100,322,100,C.slate,2.4)+sm(352,78,'water, CO₂\nand soil',C.green)+W('M352 150 V122 M352 134 Q338 128 336 116 M352 140 Q366 134 368 122',C.green,3);
 return F('BIODEGRADABLE POLYMER',o,'Biodegradable polymer = a plastic that microbes can break down into natural substances','Most plastics do not break down this way');});

// Interview
d(['Interview'],function(){var o=stick(70,110,C.blue)+stick(330,110,C.amber)
 +rc(90,52,120,40,'#fff',C.blue,{w:2,r:8})+pg('96,92 112,92 90,106','#fff',C.blue,2)+tx(150,70,'What would you\nchange?',{s:12,w:800,c:C.blue})
 +rc(196,112,120,40,'#fff',C.amber,{w:2,r:8})+pg('304,152 320,152 330,134','#fff',C.amber,2)+tx(256,130,'The handle is\ntoo small.',{s:12,w:800,c:C.amber})
 +rc(40,152,34,24,'#fffbeb',C.navy,{w:1.5})+ln(46,160,68,160,C.navy,1.2)+ln(46,166,64,166,C.navy,1.2)+sm(100,174,'notes',C.slate)
 +sm(70,196,'designer',C.blue)+sm(330,196,'user',C.amber);
 return F('INTERVIEW',o,'Interview = asking a person questions in a conversation to find out what they think','Gives detailed answers, but takes time');});

// Observation
d(['Observation'],function(){var o=stick(90,128,C.blue)+rc(54,148,40,24,'#fffbeb',C.navy,{w:1.5})+ln(60,156,88,156,C.navy,1.2)+ln(60,162,84,162,C.navy,1.2)
 +'<ellipse cx="90" cy="70" rx="22" ry="12" fill="#fff" stroke="'+C.navy+'" stroke-width="2.2"/>'+ci(90,70,6,C.blue,C.navy,1.5)
 +ln(108,78,278,112,C.mut,2,'6 4')
 +stick(306,128,C.amber)+rc(274,112,22,26,PL,C.navy,{w:2})+W('M296 118 q10 0 10 10',C.navy,2)
 +sm(90,190,'observer takes notes',C.blue)+sm(306,190,'user',C.amber);
 return F('OBSERVATION',o,'Observation = watching people use a product and writing down what they do','Shows problems people may not mention');});

// Deep drawing
d(['Deep drawing'],function(){
 var o=ln(200,60,200,176,C.line,2,'5 5')+sm(100,58,'1  Flat sheet',C.blue)+sm(300,58,'2  Drawn into a cup',C.blue);
 o+=rc(40,120,36,44,ST3,C.navy,{w:2})+rc(124,120,36,44,ST3,C.navy,{w:2})+rc(40,112,120,8,PL,C.blue,{w:1.8})
 +rc(40,98,36,14,ST2,C.navy,{w:1.5})+rc(124,98,36,14,ST2,C.navy,{w:1.5})+rc(88,64,24,46,ST,C.navy,{w:2})
 +sm(100,182,'punch pushes down',C.slate);
 o+=rc(240,120,36,44,ST3,C.navy,{w:2})+rc(324,120,36,44,ST3,C.navy,{w:2})+rc(240,98,36,14,ST2,C.navy,{w:1.5})+rc(324,98,36,14,ST2,C.navy,{w:1.5})
 +W('M240 116 H280 V156 H320 V116 H360',C.blue,5)+rc(286,64,28,90,ST,C.navy,{w:2})+sm(300,182,'metal pulled into a cup',C.slate)
 +tx(4,108,'holder',{a:'start',s:11,w:800,c:C.navy})+tx(14,148,'die',{a:'start',s:11,w:800,c:C.navy});
 return F('DEEP DRAWING',o,'Deep drawing = a punch pulls flat sheet metal into a hollow shape','Used for sinks, cans and saucepans');});

// Sequence of operations
d(['Sequence of operations'],function(){var o=rc(60,50,280,26,C.navy,C.navy,{w:1.5,r:4})+tx(84,68,'Step',{s:12,w:800,c:'#fff'})+tx(170,68,'Operation',{s:12,w:800,c:'#fff'})+tx(284,68,'Tool / check',{s:12,w:800,c:'#fff'});
 var rows=[['1','Mark out','scriber'],['2','Cut','hacksaw'],['3','File','file'],['4','Drill','pillar drill'],['5','Check','rule']];
 rows.forEach(function(r,i){var y=76+i*20;o+=rc(60,y,280,20,i%2?'#f8fafc':'#fff',C.line,{w:1})+tx(84,y+14,r[0],{s:12,w:800,c:C.blue})+tx(170,y+14,r[1],{s:12,w:700,c:C.navy})+tx(284,y+14,r[2],{s:12,w:700,c:C.slate});});
 o+=ar(44,84,44,160,C.red,2.2)+sm(200,194,'steps in the right order',C.slate);
 return F('SEQUENCE OF OPERATIONS',o,'Sequence of operations = a list of the steps to make a product, in the right order','Planned before making starts');});

// Flexible manufacturing system
d(['Flexible manufacturing system'],function(){var o=rc(30,128,340,14,ST3,C.navy,{w:2})+ci(50,150,6,ST2,C.navy,1.5)+ci(130,150,6,ST2,C.navy,1.5)+ci(210,150,6,ST2,C.navy,1.5)+ci(290,150,6,ST2,C.navy,1.5)+ci(350,150,6,ST2,C.navy,1.5)
 +rc(54,106,22,22,'#fca5a5',C.red,{w:2})+ci(130,117,11,PL,C.blue,2)+pg('190,128 214,128 202,106',AM,C.amber,2)+rc(262,106,22,22,GR,C.green,{w:2})+ci(330,117,11,PL,C.blue,2)
 +rc(150,58,100,36,'#fff',C.navy,{w:2.2,r:4})+rc(158,64,84,24,'#e0f2fe',C.navy,{w:1})+sm(200,80,'program',C.blue)+rc(188,94,24,6,ST2,C.navy,{w:1.2})
 
 +sm(76,182,'different products, same line',C.slate,'start').replace('x="76"','x="200"').replace('text-anchor="start"','text-anchor="middle"')
 +sm(330,64,'computer\ncontrolled',C.red);
 return F('FLEXIBLE MANUFACTURING SYSTEM',o,'Flexible manufacturing system = a computer-controlled line that can switch quickly between different products','Used when many product versions are needed');});

// Standardisation
d(['Standardisation'],function(){var o=rc(250,84,60,64,ST3,C.navy,{w:2.2})+rc(256,102,48,28,'#0f172a',C.navy,{w:1.5})+rc(266,110,28,12,ST,C.mut,{w:1})
 +rc(130,76,100,16,'#fca5a5',C.red,{w:2})+rc(130,102,100,16,PL,C.blue,{w:2})+rc(130,128,100,16,GR,C.green,{w:2})
 +rc(214,78,26,12,ST2,C.navy,{w:1.2})+rc(214,104,26,12,ST2,C.navy,{w:1.2})+rc(214,130,26,12,ST2,C.navy,{w:1.2})
 
 +sm(80,88,'Maker A',C.red)+sm(80,114,'Maker B',C.blue)+sm(80,140,'Maker C',C.green)
 +sm(280,170,'one standard\nsocket size',C.navy)+sm(140,170,'all plugs are the\nsame size, so all fit',C.slate);
 return F('STANDARDISATION',o,'Standardisation = agreeing common sizes and rules so parts from different makers fit together','Makes products cheaper and easier to repair');});

// Sub-contracting
d(['Sub-contracting'],function(){var o=rc(30,86,100,70,'#fff',C.navy,{w:2.2,r:6})+sm(80,110,'MAIN\nCOMPANY',C.navy)+rc(270,86,100,70,'#f8fafc',C.navy,{w:2.2,r:6})+pg('270,86 296,66 296,86',ST,C.navy,2)+pg('296,86 322,66 322,86',ST,C.navy,2)+sm(320,114,'OTHER\nCOMPANY',C.navy)
 +ar(134,102,264,102,C.blue,2.6)+sm(200,92,'orders tyres',C.blue)
 +ar(264,138,136,138,C.green,2.6)+sm(200,160,'delivers tyres',C.green)
 +ci(200,184,8,'none',C.navy,2.4)+ci(222,184,8,'none',C.navy,2.4)
 +sm(320,184,'sub-contractor',C.slate);
 return F('SUB-CONTRACTING',o,'Sub-contracting = paying another company to make a part or do part of the job','The main company can focus on what it does best');});

// Lifestyle board
d(['Lifestyle board'],function(){var o=rc(50,48,300,138,'#fff',C.navy,{w:2.4,r:8})
 +rc(62,60,86,56,'#e0f2fe',C.navy,{w:1.2})+ci(96,76,6,'#fff',C.navy,1.6)+ln(96,82,108,98,C.navy,2)+ln(104,90,90,92,C.navy,2)+ln(106,96,96,106,C.navy,2)+ln(108,98,118,106,C.navy,2)+tx(105,112,'',{})
 +rc(156,60,86,56,'#fef3c7',C.navy,{w:1.2})+ci(176,98,12,'none',C.navy,2)+ci(222,98,12,'none',C.navy,2)+W('M176 98 L194 78 L212 78 L222 98 M194 78 L200 98 L176 98',C.blue,2)
 +rc(250,60,88,56,'#dcfce7',C.navy,{w:1.2})+rc(264,98,60,5,ST3,C.navy,{w:1})+rc(264,90,5,18,ST3,C.navy,{w:1})+rc(319,90,5,18,ST3,C.navy,{w:1})
 +rc(62,124,86,50,'#fff7ed',C.navy,{w:1.2})+tx(105,146,'active',{s:13,w:800,c:C.red})+tx(105,162,'outdoors',{s:12,w:700,c:C.slate})
 +rc(156,124,86,50,'#f1f5f9',C.navy,{w:1.2})+rc(184,132,30,38,PL,C.blue,{w:2,r:6})+rc(192,128,14,6,ST3,C.navy,{w:1})
 +rc(250,124,88,50,'#fff',C.navy,{w:1.2})+tx(294,146,'16 to 25',{s:13,w:800,c:C.navy})+tx(294,162,'gym and sport',{s:11,w:700,c:C.slate});
 return F('LIFESTYLE BOARD',o,'Lifestyle board = a collage of pictures showing the people who will use a product and how they live','Helps designers understand the target user');});

// Gas-assisted injection moulding
d(['Gas-assisted injection moulding'],function(){var o=rc(40,70,320,100,ST3,C.navy,{w:2.2,r:6})
 +rc(56,92,288,56,AM,C.amber,{w:2,r:20})+rc(78,110,244,20,'#fff',C.mut,{w:1.5,r:10})
 +rc(14,104,26,32,ST2,C.navy,{w:2})+ar(10,120,56,120,C.blue,2.4)
 +sm(62,64,'gas in',C.blue,'start')+sm(200,86,'molten plastic',C.amber)+sm(200,124,'gas makes it hollow',C.blue)
 +sm(200,184,'less plastic is used and the part is lighter',C.slate);
 return F('GAS-ASSISTED INJECTION MOULDING',o,'Gas-assisted injection moulding = gas is blown into the molten plastic so thick parts become hollow','Used for chair handles and thick plastic parts');});

// Flow chart
d(['Flow chart'],function(){var o=rc(150,52,100,24,PL,C.blue,{w:2,r:12})+sm(200,69,'START',C.blue)
 +ar(200,76,200,88,C.slate,2)+rc(150,88,100,26,'#fff',C.navy,{w:2,r:2})+sm(200,106,'Cut the fabric',C.navy)
 +ar(200,114,200,124,C.slate,2)+pg('200,124 252,148 200,172 148,148','#fef3c7',C.amber,2)+sm(200,152,'Size OK?',C.navy)
 +ar(252,148,300,148,C.green,2)+sm(278,140,'yes',C.green)+rc(302,134,70,28,'#dcfce7',C.green,{w:2,r:14})+sm(337,152,'END',C.green)
 +W('M148 148 H110 V101 H146',C.red,2)+ar(130,101,148,101,C.red,2)+sm(122,166,'no',C.red);
 return F('FLOW CHART',o,'Flow chart = a diagram of shapes and arrows that shows the steps of a process in order','A diamond shows a decision (yes or no)');});

// Automation
d(['Automation'],function(){var o=rc(30,154,340,12,ST3,C.navy,{w:2})+rc(136,124,110,30,PL,C.blue,{w:2,r:6})+rc(158,106,66,20,PL,C.blue,{w:2,r:4})
 +rc(292,138,38,16,ST3,C.navy,{w:2})+W('M311 138 V104 L262 84',C.navy,10)+W('M311 138 V104 L262 84',ST,6)+ci(311,104,8,ST2,C.navy,2)+ci(262,84,6,ST2,C.navy,2)+pg('256,88 268,88 262,104',ST3,C.navy,1.5)
 +ln(254,108,246,116,C.amber,2.4)+ln(262,110,262,120,C.amber,2.4)+ln(270,108,278,116,C.amber,2.4)
 +stick(62,124,C.blue)+rc(90,84,40,28,'#e0f2fe',C.navy,{w:1.8})+ln(98,94,122,94,C.blue,1.6)+ln(98,102,116,102,C.blue,1.6)
 +sm(311,72,'robot arm',C.navy)+sm(190,98,'car body',C.red)+sm(62,186,'operator',C.blue)+sm(110,76,'screen',C.slate)
 +sm(240,186,'machines do the work',C.slate);
 return F('AUTOMATION',o,'Automation = machines and robots do the work with little help from people','Gives fast, repeatable and accurate production');});
})();
