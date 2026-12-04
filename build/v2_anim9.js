(function(){
var X=window.V2,A=window.V2A,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,F=window.FC;
var aT=A.aT,aA=A.aA,lab=A.lab,P=A.P;
var TK='0;.5;.85;1',ST='#cbd5e1',ST2='#94a3b8',ST3='#64748b',WD='#d4a259',WD2='#a16d2f';
function seg(attr,vals,times,d){return '<animate attributeName="'+attr+'" values="'+vals.join(';')+'" keyTimes="'+times+'" dur="'+d+'s" repeatCount="indefinite"/>';}
function W(n,f){X.sdef('Practical Woodworking',n,f);}
function spin(cx,cy,d,from){return '<animateTransform attributeName="transform" type="rotate" values="0 '+cx+' '+cy+';360 '+cx+' '+cy+'" dur="'+d+'s" repeatCount="indefinite"/>';}
W(['Cupping / Warping'],function(){
 function b(k){return 'M70 100 Q200 '+(100+k)+' 330 100 L330 118 Q200 '+(118+k)+' 70 118 Z';}
 var o='<path fill="'+WD+'" stroke="'+WD2+'" stroke-width="2.4" d="'+b(0)+'">'+seg('d',[b(0),b(0),b(-26),b(-26),b(0)],'0;.15;.6;.9;1',8)+'</path>';
 o+=lab(200,150,'1 flat when cut',C.slate,'middle',12).replace('<text','<text opacity="0"')+'';
 o='<path fill="'+WD+'" stroke="'+WD2+'" stroke-width="2.4" d="'+b(0)+'">'+seg('d',[b(0),b(0),b(30),b(30),b(0)],'0;.15;.6;.9;1',8)+'</path>';
 o+='<g opacity="0"><animate attributeName="opacity" calcMode="discrete" values="1;0;0" keyTimes="0;.15;.9" dur="8s" repeatCount="indefinite"/>'+lab(200,66,'flat when cut',C.slate,'middle',13)+'</g><g opacity="0"><animate attributeName="opacity" calcMode="discrete" values="0;1;0" keyTimes="0;.15;.9" dur="8s" repeatCount="indefinite"/>'+lab(200,66,'dries unevenly: edges curl up',C.red,'middle',13)+'</g>';
 o+=ar(130,170,130,146,C.blue,2.4)+ar(270,170,270,146,C.blue,2.4)+lab(200,184,'moisture leaves faster from one face',C.blue,'middle',12);
 return F('CUPPING / WARPING',o,'Cupping / warping = when a board bends or twists out of shape as it dries or gets damp','Store wood flat and dry');});
W(['Grain raising'],function(){
 var o=rc(70,118,260,26,WD,WD2,{w:2}),i;
 for(i=0;i<22;i++){var x=80+i*11.5;o+='<line x1="'+x+'" y1="118" x2="'+(x+3)+'" y2="118" stroke="'+WD2+'" stroke-width="1.6" stroke-linecap="round">'+seg('y2',['118','118','104','104','118'],'0;.2;.5;.85;1',8)+seg('x2',[x,x,x+3,x+3,x],'0;.2;.5;.85;1',8)+'</line>';}
 for(i=0;i<8;i++)o+='<circle cx="'+(90+i*30)+'" r="3" fill="#60a5fa" opacity="0">'+seg('cy',['66','66','110'],'0;.01;1',2)+'<animate attributeName="opacity" values="0;.9;0" dur="2s" begin="'+(-i*.25)+'s" repeatCount="indefinite"/><animate attributeName="cy" values="64;112" dur="2s" begin="'+(-i*.25)+'s" repeatCount="indefinite"/></circle>';
 o+=lab(200,168,'water or finish makes the fibres stand up (rough)',C.slate,'middle',12)+lab(200,184,'denib lightly when dry',C.green,'middle',12);
 return F('GRAIN RAISING',o,'Grain raising = when water or a finish makes the wood fibres stand up and feel rough','Sand lightly when dry');});
W(['Tear-out (spelching)'],function(){
 var o=rc(100,110,200,30,WD,WD2,{w:2});
 var torn='300,110 284,110 289,116 286,121 294,126 291,131 300,134';
 // jagged hole left behind when the fibres tear away
 o+='<polygon points="'+torn+'" fill="#fff" stroke="'+C.red+'" stroke-width="2" stroke-dasharray="3 2" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.68;.72;.92;1" dur="6s" calcMode="discrete" repeatCount="indefinite"/></polygon>';
 // the chip of wood that gets pulled off the end corner
 o+='<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;10 -14;22 -30;22 -30" keyTimes="0;.68;.8;.92;1" dur="6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;1;0;0" keyTimes="0;.68;.8;.92;1" dur="6s" repeatCount="indefinite"/><polygon points="'+torn+'" fill="'+WD+'" stroke="'+WD2+'" stroke-width="2" stroke-opacity="0"><animate attributeName="stroke-opacity" values="0;0;1;1" keyTimes="0;.66;.7;1" dur="6s" repeatCount="indefinite"/></polygon></g>';
 // the cutter travelling along the top surface, cutting with the grain
 o+='<g><animateTransform attributeName="transform" type="translate" values="96 110;292 110;292 110;96 110" keyTimes="0;.68;.9;1" dur="6s" calcMode="linear" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.7;.74;1" dur="6s" repeatCount="indefinite"/><polygon points="0,0 22,-18 34,-18 34,-8 14,0" fill="'+ST3+'" stroke="'+C.navy+'" stroke-width="2" stroke-linejoin="round"/></g>';
 o+=ar(110,70,150,70,C.slate,2.2)+lab(160,74,'cutting direction',C.slate,'start',11);
 o+='<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.7;.74;.92;1" dur="6s" calcMode="discrete" repeatCount="indefinite"/>'+lab(316,104,'torn out',C.red,'start',12)+'</g>';
 o+=lab(200,168,'fibres split off at the end of the cut',C.slate,'middle',12)+lab(200,184,'cut from both sides or use a backing board',C.green,'middle',12);
 return F('TEAR-OUT (SPELCHING)',o,'Tear-out (spelching) = a ragged break where wood fibres are torn away instead of cut','Often at the end of a cut');});
W(['Pillar drill'],function(){
 var o=rc(150,196,100,10,ST3,C.navy,{w:1.5})+rc(192,92,16,104,ST2,C.navy,{w:1.5})+rc(130,160,140,8,ST,C.navy,{w:1.8})+rc(160,50,80,24,'#3b82f6',C.navy,{w:1.8})+rc(236,44,26,18,'#1d4ed8',C.navy,{w:1.5});
 o+=rc(150,150,100,10,WD,WD2,{w:1.5});
 o+='<g>'+aT('translate',['0 0','0 0','0 36','0 0','0 0'],6,'0;.15;.5;.8;1')+rc(190,74,20,16,ST2,C.navy,{w:1.5})+'<g>'+'<rect x="197" y="90" width="6" height="44" fill="'+ST3+'" stroke="'+C.navy+'" stroke-width="1.2"/>'+[0,1,2,3].map(function(i){return '<line x1="196" y1="'+(96+i*10)+'" x2="204" y2="'+(101+i*10)+'" stroke="'+C.navy+'" stroke-width="1.4"><animate attributeName="x1" values="196;204;196" dur=".25s" repeatCount="indefinite"/><animate attributeName="x2" values="204;196;204" dur=".25s" repeatCount="indefinite"/></line>';}).join('')+'</g></g>';
 o+=ar(80,100,80,130,C.red,2.4)+lab(80,92,'handle lowers drill',C.red,'middle',12).replace(/.*/,'')+lab(76,90,'feed lever',C.red,'middle',12)+lab(250,128,'chuck',C.blue,'start',12)+lab(284,163,'table',C.blue,'start',12)+lab(200,220,'column',C.slate,'middle',12);
 o='<g transform="translate(28 36) scale(.82)">'+o+'</g>';return F('PILLAR DRILL',o,'Pillar drill = a floor or bench drilling machine with a column, a motor and a table','Always clamp the work to the table');});
W(['Mortise machine'],function(){
 var o='<g transform="translate(40 0)">'+rc(110,176,180,12,ST3,C.navy,{w:1.5})+rc(130,150,140,26,WD,WD2,{w:2});
 o+='<g><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.3;.4;1" dur="6s" repeatCount="indefinite"/><rect x="190" y="150" width="20" height="26" fill="#78350f"/></g>';
 o+='<g>'+aT('translate',['0 0','0 0','0 36','0 0','0 0'],6,'0;.1;.45;.7;1')+rc(184,50,32,26,'#3b82f6',C.navy,{w:1.8})+rc(190,76,20,36,'#e2e8f0',C.navy,{w:1.6})+rc(193,112,14,22,ST3,C.navy,{w:1.4})+'</g></g>';
 o+=lab(16,110,'hollow chisel',C.red,'start',12)+lab(16,124,'cuts a square hole',C.red,'start',12)+lab(200,214,'chisel plunges down, swarf is cleared up the side',C.slate,'middle',12);
 o='<g transform="translate(28 36) scale(.82)">'+o+'</g>';return F('MORTISE MACHINE',o,'Mortise machine = a machine with a square hollow chisel that cuts mortises (square holes) in wood','Faster than chopping by hand');});
W(['Disc sander'],function(){
 var o='<g>'+spin(150,130,2.5)+ci(150,130,56,'#a16207',C.navy,2)+[0,60,120,180,240,300].map(function(a){return ln(150,130,150+50*Math.cos(a*Math.PI/180),130+50*Math.sin(a*Math.PI/180),'#fde68a',2);}).join('')+ci(150,130,6,ST3,C.navy,1.5)+'</g>';
 o+=rc(188,138,120,10,ST3,C.navy,{w:1.5})+'<g>'+aT('translate',['0 0','-24 0','-24 0','0 0'],6,'0;.4;.7;1')+rc(222,118,56,20,WD,WD2,{w:1.8})+'</g>';
 o+=ar(150,56,175,62,C.red,2.4).replace(/.*/,'')+lab(50,128,'disc\nturns',C.red,'middle',12)+lab(250,164,'table',C.blue,'middle',12)+lab(200,206,'press the wood on the side moving DOWN',C.slate,'middle',12);
 return F('DISC SANDER',o,'Disc sander = a machine with a spinning sanding disc for shaping and smoothing wood','Press against the side moving down');});
W(['Sash cramp'],function(){
 var o=rc(60,150,280,8,ST,C.navy,{w:1.8})+rc(60,134,14,34,ST3,C.navy,{w:1.8});
 o+='<g>'+aT('translate',['0 0','-28 0','-28 0','0 0'],6,'0;.6;.85;1')+rc(298,134,14,34,ST3,C.navy,{w:1.8})+'</g>';
 o+=rc(80,110,230,24,WD,WD2,{w:2}).replace(/.*/,'');
 o+='<g>'+aT('translate',['0 0','-28 0','-28 0','0 0'],6,'0;.6;.85;1')+rc(190,108,120,24,WD,WD2,{w:2})+'</g>'+rc(76,108,114,24,WD,WD2,{w:2});
 o+='<rect x="190" y="108" width="3" height="24" fill="#fde047" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.6;.65;.85;1" dur="6s" repeatCount="indefinite"/></rect>';
 o+=lab(70,186,'fixed jaw',C.slate,'middle',12)+lab(300,186,'sliding jaw',C.slate,'middle',12)+lab(190,92,'glue',C.amber,'middle',12).replace('<text','<text opacity="1"');
 o+=lab(200,210,'screw tightens: jaws squeeze the glued work',C.slate,'middle',12);
 return F('SASH CRAMP',o,'Sash cramp = a long cramp with a bar, used to hold wide frames and boards together while glue dries','Bar + fixed jaw + sliding jaw with a screw');});
})();
