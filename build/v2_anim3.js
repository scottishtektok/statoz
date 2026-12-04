(function(){
var X=window.V2,A=window.V2A,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,F=window.FC;
var aT=A.aT,aA=A.aA,lab=A.lab,pth=A.pth,P=A.P,blk=A.blk;
var TK='0;.5;.85;1',W1='#d6b48a',W2='#a98458',MET='#cbd5e1',HOT='#ef4444',MOLT='#f97316';
function ha(attr,a,b,d){return aA(attr,[a,b,b,a],d,TK);}           // hold-and-return attribute animation
function ht(type,a,b,d){return aT(type,[a,b,b,a],d,TK);}           // hold-and-return transform
function seg(attr,vals,times,d){return '<animate attributeName="'+attr+'" values="'+vals.join(';')+'" keyTimes="'+times+'" dur="'+d+'s" repeatCount="indefinite"/>';}
function R(x,y,w,h,f,s,sw,ex){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" stroke="'+(s||'none')+'" stroke-width="'+(sw||2)+'"'+(ex?' '+ex.a:'')+'>'+(ex?ex.c:'')+'</rect>';}
function D(n,f){X.sdef('Design & Manufacture',n,f);} function G(n,f){X.sdef('Graphic Communication',n,f);}
function M(n,f){X.sdef('Practical Metalworking',n,f);} function W(n,f){X.sdef('Practical Woodworking',n,f);}

// ===== GC: THIRD-ANGLE PROJECTION =====
G(['third-angle projection'],function(){
 var fx=130,fy=128,o='';
 o+='<g>'+ha('opacity','0','1',7)+ln(fx,fy-8,fx,fy,C.mut,1,'3 3')+ln(fx+35,fy-8,fx+35,fy,C.mut,1,'3 3')+ln(fx+60,fy+15,fx+68,fy+15,C.mut,1,'3 3')+'</g>';
 o+='<g>'+ht('translate','0 38','0 0',7)+ha('opacity','0','1',7)+rc(fx,fy-38,60,30,C.bl3,C.navy,{w:2.2})+ln(fx+35,fy-38,fx+35,fy-8,C.navy,2.2)+lab(fx-8,fy-20,'PLAN',C.slate,'end',11)+'</g>';
 o+='<g>'+ht('translate','-38 0','0 0',7)+ha('opacity','0','1',7)+rc(fx+68,fy,30,40,C.bl3,C.navy,{w:2.2})+ln(fx+68,fy+15,fx+98,fy+15,C.navy,2.2)+lab(fx+104,fy+24,'END ELEVATION\n(from right)',C.slate,'start',11)+'</g>';
 o+=pg(P([[fx,fy],[fx+35,fy],[fx+35,fy+15],[fx+60,fy+15],[fx+60,fy+40],[fx,fy+40]]),C.bl2,C.navy,2.2)+lab(fx-8,fy+24,'FRONT',C.slate,'end',11);
 return F('THIRD-ANGLE PROJECTION',o,'Third-angle projection = a way of drawing an object as flat views: plan above the front view, end elevation to the right','Each view is drawn as you see it from that side');});

// ===== GC: SURFACE DEVELOPMENT =====
G(['surface development','development'],function(){
 var o='<ellipse cx="82" cy="152" rx="20" ry="7" fill="'+C.bl3+'" stroke="'+C.navy+'" stroke-width="2.2"/>'+rc(62,98,40,54,C.bl3,'none')+ln(62,98,62,152,C.navy,2.2)+ln(102,98,102,152,C.navy,2.2)+'<ellipse cx="82" cy="98" rx="20" ry="7" fill="'+C.bl2+'" stroke="'+C.navy+'" stroke-width="2.2"/>';
 o+=lab(82,176,'cylinder',C.slate,'middle',12);
 o+='<rect x="170" y="98" width="126" height="54" fill="'+C.bl3+'" stroke="'+C.navy+'" stroke-width="2.4">'+aA('width',['0','126','126','0'],7,TK)+'</rect>';
 o+='<g>'+ha('opacity','0','1',7)+lab(233,176,'curved surface laid flat',C.slate,'middle',12)+lab(233,92,'width = π × D',C.red,'middle',12)+lab(310,128,'H',C.red,'start',12)+'</g>';
 o+=ar(112,125,164,125,C.navy,2);
 return F('SURFACE DEVELOPMENT',o,'A development is a 3D surface opened out flat. A cylinder\'s curved surface becomes a rectangle.',null);});

// ===== GC: PERSPECTIVE =====
G(['perspective'],function(){
 var vx=200,vy=104,o=ln(20,vy,380,vy,C.slate,1.4,'6 4')+lab(46,vy-6,'horizon',C.slate,'start',11);
 o+=ln(20,196,vx,vy,C.navy,2.2)+ln(380,196,vx,vy,C.navy,2.2)+ln(20,52,vx,vy,C.mut,1.4)+ln(380,52,vx,vy,C.mut,1.4);
 [0.1,0.4,0.62,0.78].forEach(function(t){var xl=20+180*t,yl=196-92*t,yt=52+52*t,xr=380-180*t;o+=ln(xl,yl,xl,yt,C.slate,3)+ln(xr,yl,xr,yt,C.slate,3);});
 o+=ci(vx,vy,4,C.red)+lab(vx,vy-22,'vanishing point',C.red,'middle',11);
 o+='<g><g>'+rc(-14,-12,28,12,C.blue,C.navy,{w:1.6})+aT('scale',['1','0.12'],6,'0;1')+'</g><animateMotion path="M200 196 L200 108" dur="6s" calcMode="linear" repeatCount="indefinite"/></g>';
 return F('PERSPECTIVE',o,'In perspective, parallel lines meet at a vanishing point and objects look smaller the further away they are.',null);});

// ===== GC: KEYFRAME =====
G(['keyframe'],function(){
 var o=ln(50,170,350,170,C.navy,2.4);
 var i;for(i=0;i<=10;i++)o+=ln(50+i*30,166,50+i*30,174,C.mut,1.2);
 o+=pg('50,160 58,170 50,180 42,170',C.red,C.navy,1.6)+pg('350,160 358,170 350,180 342,170',C.red,C.navy,1.6);
 o+=ci(50,108,12,'none',C.mut,1.6,'3 3')+ci(350,108,12,'none',C.mut,1.6,'3 3');
 o+='<g>'+ci(0,0,12,C.blue,C.navy,2)+'<animateMotion path="M50 108 H350" dur="5s" repeatCount="indefinite"/></g>';
 o+='<line x1="50" y1="150" x2="50" y2="190" stroke="'+C.red+'" stroke-width="2"><animate attributeName="x1" values="50;350" dur="5s" repeatCount="indefinite"/><animate attributeName="x2" values="50;350" dur="5s" repeatCount="indefinite"/></line>';
 o+=lab(50,200,'keyframe 1',C.red,'middle',11)+lab(350,200,'keyframe 2',C.red,'middle',11)+lab(200,72,'in-between frames made by the software',C.slate,'middle',12);
 return F('KEYFRAME',o,'A keyframe marks an important position at a set time. The software creates the frames in between.',null);});

// ===== D&M: MOULDING / CASTING =====
function injFig(metal){
 var o='',mc=metal?'#94a3b8':MOLT,ch=metal?'#e5e7eb':'#fde68a';
 o+=R(40,108,130,34,ch,C.navy,2.2)+ln(60,100,150,100,HOT,2,'4 3')+lab(60,96,'heater',HOT,'start',10);
 o+='<g>'+ha('transform','translate(0 0)','translate(0 0)',6)+'</g>';
 o+='<rect x="44" y="114" width="40" height="22" fill="'+C.blue+'" stroke="'+C.navy+'" stroke-width="1.6">'+aA('width',['40','112','112','40'],6,TK)+'</rect>';
 o+=R(170,121,85,8,mc,'none');
 o+='<rect x="255" y="105" width="50" height="20" fill="'+mc+'" stroke="'+C.navy+'" stroke-width="1.6">'+aA('width',['0','50','50','0'],6,'0;.45;.85;1')+'</rect>';
 o+='<g>'+aT('translate',['0 0','0 0','0 -18','0 -18','0 0'],6,'0;.55;.68;.9;1')+pg('230,80 330,80 330,125 305,125 305,105 255,105 255,125 230,125',C.mut,C.navy,2.2)+'</g>';
 o+=R(230,125,100,40,C.mut,C.navy,2.2);
 return o;}
D(['injection moulding'],function(){var o=injFig(false);o+=lab(40,160,'screw pushes\nmelted plastic',C.navy,'start',11)+lab(280,184,'mould',C.slate,'middle',12);return F('INJECTION MOULDING',o,'Melted plastic is forced into a closed mould. It cools and sets, then the mould opens and the part is removed.',null);});
D(['die casting'],function(){var o=injFig(true);o+=lab(40,160,'plunger forces\nmolten metal',C.navy,'start',11)+lab(280,184,'steel die',C.slate,'middle',12);return F('DIE CASTING',o,'Molten metal is forced into a steel die under high pressure. It sets quickly to give an accurate part.',null);});

D(['blow moulding'],function(){
 var prof=[[70,8],[92,8],[112,28],[180,28],[186,22],[188,0]];
 function poly(f){var r=prof.map(function(p){return [200+p[1]*f(p),p[0]];}),l=prof.slice().reverse().map(function(p){return [200-p[1]*f(p),p[0]];});return P(r.concat(l));}
 var cav=poly(function(){return 1;}),par=poly(function(p){return p[1]===0?0:(p[0]<=92?1:0.45);});
 var o='<path d="M120 62 H280 V198 H120 Z M'+cav.split(' ').join(' L')+' Z" fill="'+C.mut+'" fill-rule="evenodd" stroke="'+C.navy+'" stroke-width="2.2"/>';
 o+='<polygon points="'+cav+'" fill="'+C.bl3+'" fill-opacity=".85" stroke="'+C.blue+'" stroke-width="2.2">'+aA('points',[par,cav,cav,par],6,TK)+'</polygon>';
 o+=ln(200,52,200,78,C.red,2.4)+'<polygon points="194,76 206,76 200,86" fill="'+C.red+'"/>'+lab(212,56,'compressed air',C.red,'start',11)+lab(284,130,'mould',C.slate,'start',12)+lab(284,152,'hot plastic\ntube (parison)',C.blue,'start',11);
 return F('BLOW MOULDING',o,'A hot plastic tube is placed in a mould and air is blown in. The plastic inflates to the shape of the mould.',null);});

D(['vacuum forming'],function(){
 var flat=[[100,120],[140,120],[150,120],[165,120],[235,120],[250,120],[260,120],[300,120]],form=[[100,120],[140,120],[150,178],[165,140],[235,140],[250,178],[260,120],[300,120]];
 var o=R(110,180,180,12,C.mut,C.navy,2)+pg('150,180 165,140 235,140 250,180',C.bl2,C.navy,2.2)+rc(96,114,10,12,C.slate,null)+rc(294,114,10,12,C.slate,null);
 o+='<polyline points="'+P(form)+'" fill="none" stroke="'+C.blue+'" stroke-width="4" stroke-linejoin="round">'+aA('points',[P(flat),P(flat),P(form),P(form),P(flat)],7,'0;.25;.55;.88;1')+'</polyline>';
 o+='<g>'+seg('opacity',['0','1','1','0','0'],'0;.08;.25;.3;1',7)+ln(130,78,270,78,HOT,3,'8 4')+lab(200,68,'heater',HOT,'middle',11)+'</g>';
 o+='<g>'+seg('opacity',['0','0','1','1','0'],'0;.3;.38;.85;1',7)+ar(200,200,200,184,C.red,2.6)+lab(214,200,'air sucked out',C.red,'start',11)+'</g>';
 o+=lab(200,104,'plastic sheet',C.blue,'middle',11)+lab(290,166,'mould\n(former)',C.slate,'start',11);
 return F('VACUUM FORMING',o,'A heated plastic sheet is pulled down over a mould by sucking the air out. It cools in the shape of the mould.',null);});

D(['compression moulding'],function(){
 var o=pth('M130 146 H165 V170 H235 V146 H270 V190 H130 Z',C.mut,C.navy,2.2);
 o+='<rect x="178" y="134" width="44" height="36" rx="4" fill="'+MOLT+'" stroke="'+C.navy+'" stroke-width="1.6">'+aA('x',['178','165','165','178'],6,TK)+aA('y',['134','150','150','134'],6,TK)+aA('width',['44','70','70','44'],6,TK)+aA('height',['36','20','20','36'],6,TK)+'</rect>';
 o+='<g>'+ht('translate','0 -8','0 0',6)+rc(164,88,72,62,C.bl2,C.navy,{w:2.2})+ar(200,72,200,86,C.red,2.6)+lab(212,76,'press',C.red,'start',11)+'</g>';
 o+=lab(122,170,'heated\nmould',C.slate,'end',11)+lab(282,166,'material\nsquashed into\nthe cavity',C.navy,'start',11);
 return F('COMPRESSION MOULDING',o,'Heated material is squashed between two halves of a mould. It fills the shape of the cavity and sets.',null);});

D(['rotational moulding'],function(){
 var o='<g>'+aT('rotate',['0 200 120','360 200 120'],8,'0;1').replace('calcMode="spline"','calcMode="linear"').replace(/keySplines="[^"]*"/,'')+rc(158,92,84,56,'none',C.navy,{w:3,r:10})+'<rect x="164" y="98" width="72" height="44" rx="7" fill="none" stroke="'+MOLT+'" stroke-width="2">'+aA('stroke-width',['1','9','9','1'],8,TK)+'</rect>'+'</g>';
 o+=pg('180,196 200,172 220,196',HOT,null)+pg('190,196 200,182 210,196','#fde047',null)+lab(236,190,'oven heat',HOT,'start',11);
 o+=lab(200,58,'mould turns slowly in the oven',C.slate,'middle',12)+lab(300,106,'powder melts\nand coats\nthe wall',MOLT,'start',11);
 return F('ROTATIONAL MOULDING',o,'A mould filled with plastic powder turns slowly in an oven. The melted plastic coats the inside to make a hollow part.',null);});

D(['sand casting'],function(){
 var o=R(110,90,180,100,'#e7d3a7',C.navy,2.2)+ln(110,140,290,140,C.slate,1.2,'6 4')+lab(296,138,'cope /\ndrag',C.slate,'start',10);
 o+=R(160,150,80,28,'#fff',C.navy,1.6)+R(148,90,12,76,'#fff',C.navy,1.6)+R(230,118,10,32,'#fff',C.navy,1.6);
 o+='<rect x="148" y="166" width="12" height="0" fill="'+MOLT+'">'+seg('height',['0','76','76','76','76','0'],'0;.2;.3;.85;.95;1',7)+seg('y',['166','90','90','90','90','166'],'0;.2;.3;.85;.95;1',7)+'</rect>';
 o+='<rect x="160" y="150" width="0" height="28" fill="'+MOLT+'">'+seg('width',['0','0','80','80','0'],'0;.2;.45;.9;1',7)+'</rect>';
 o+='<rect x="230" y="150" width="10" height="0" fill="'+MOLT+'">'+seg('height',['0','0','0','32','32','0'],'0;.2;.45;.6;.9;1',7)+seg('y',['150','150','150','118','118','150'],'0;.2;.45;.6;.9;1',7)+'</rect>';
 o+=ar(154,64,154,88,C.red,2.4)+lab(166,62,'pour molten metal',C.red,'start',11)+lab(200,200,'sand mould',C.slate,'middle',11)+lab(235,112,'riser',C.slate,'middle',10)+lab(100,126,'sprue',C.slate,'end',10);
 return F('SAND CASTING',o,'Molten metal is poured into a cavity shaped in sand. When it cools, the sand mould is broken away.',null);});

D(['press forming'],function(){
 var flat=[[100,138],[158,138],[170,138],[180,138],[220,138],[230,138],[242,138],[300,138]],form=[[100,138],[160,138],[176,167],[180,167],[220,167],[224,167],[240,138],[300,138]];
 var o=pth('M120 190 H280 V140 H240 L225 170 H175 L160 140 H120 Z',C.mut,C.navy,2.2);
 o+='<g>'+ht('translate','0 -34','0 0',6)+pg('164,90 236,90 236,140 221,164 179,164 164,140',C.bl2,C.navy,2.2)+'</g>';
 o+='<polyline points="'+P(form)+'" fill="none" stroke="'+C.red+'" stroke-width="4" stroke-linejoin="round">'+aA('points',[P(flat),P(form),P(form),P(flat)],6,TK)+'</polyline>';
 o+=lab(244,96,'punch',C.slate,'start',12)+lab(290,176,'die',C.slate,'start',12)+lab(104,130,'sheet',C.red,'start',11);
 return F('PRESS FORMING',o,'A punch presses a flat sheet into a die. The sheet is shaped in one press.',null);});

D(['gantt chart'],function(){
 var rows=[['Research',110,60],['Design',150,80],['Make',230,90],['Test',300,50]],o='',i;
 for(i=0;i<=5;i++)o+=ln(110+i*48,66,110+i*48,186,C.mut,1,'3 3')+lab(110+i*48+24,60,'W'+(i+1),C.slate,'middle',10);
 rows.forEach(function(r,k){var y=74+k*28,s=(r[1]-110)/240;o+=lab(100,y+14,r[0],C.navy,'end',12)+'<rect x="'+r[1]+'" y="'+y+'" width="'+r[2]+'" height="20" rx="3" fill="'+[C.blue,C.green,C.amber,C.red][k]+'" stroke="'+C.navy+'" stroke-width="1.4">'+seg('width',['0','0',r[2],r[2],'0'],'0;'+(s+.001).toFixed(3)+';'+Math.min(s+r[2]/240,.96).toFixed(3)+';.97;1',8)+'</rect>';});
 o+='<line x1="110" y1="70" x2="110" y2="190" stroke="'+C.red+'" stroke-width="2"><animate attributeName="x1" values="110;350" dur="8s" repeatCount="indefinite"/><animate attributeName="x2" values="110;350" dur="8s" repeatCount="indefinite"/></line>'+lab(200,204,'time →',C.slate,'middle',11);
 return F('GANTT CHART',o,'A Gantt chart shows each task as a bar on a timeline: when it starts, how long it lasts, and which tasks overlap.',null);});

D(['design loop','iterative design'],function(){
 var o=pth('M200 84 L282 124 L200 164 L118 124 Z',null,C.mut,2.4);
 o+='<g><circle r="7" fill="'+C.red+'" stroke="#fff" stroke-width="2"/><animateMotion path="M200 75 L286 124 L200 173 L114 124 Z" dur="8s" calcMode="linear" repeatCount="indefinite"/></g>';
 o+=blk(160,62,80,26,'1 Design')+blk(246,111,80,26,'2 Make','#fde68a')+blk(160,160,80,26,'3 Test','#dcfce7')+blk(74,111,80,26,'4 Improve','#fee2e2');
 o+=lab(200,208,'repeat until the design works well',C.slate,'middle',12);
 return F('ITERATIVE DESIGN',o,'Iterative design repeats a cycle: design, make, test, improve. Each trip around the loop makes the design better.',null);});

// ===== PMW =====
M(['drilling'],function(){
 var o=R(110,150,180,32,MET,C.navy,2.2)+'<rect x="194" y="150" width="12" height="0" fill="#1f2937">'+aA('height',['0','32','32','0'],6,TK)+'</rect>';
 o+=R(104,182,192,8,C.mut,C.navy,1.6)+lab(300,186,'scrap\nwood',C.slate,'start',10);
 o+='<g transform="translate(200 0)"><g>'+ht('translate','0 140','0 182',6)+'<clipPath id="dr"><rect x="-6" y="-70" width="12" height="70"/></clipPath>'+rc(-14,-96,28,24,C.slate,C.navy,{w:1.6})+rc(-6,-72,12,72,C.bl3,C.navy,{w:1.8})+'<g clip-path="url(#dr)"><g>'+aT('translate',['0 0','0 12'],0.5,'0;1').replace('calcMode="spline"','calcMode="linear"').replace(/keySplines="[^"]*"/,'')+ln(-8,-76,8,-62,C.navy,1.6)+ln(-8,-64,8,-50,C.navy,1.6)+ln(-8,-52,8,-38,C.navy,1.6)+ln(-8,-40,8,-26,C.navy,1.6)+ln(-8,-28,8,-14,C.navy,1.6)+ln(-8,-16,8,-2,C.navy,1.6)+ln(-8,-88,8,-74,C.navy,1.6)+'</g></g>'+pg('-6,0 6,0 0,8',C.navy,null)+'</g></g>';
 o+=lab(224,100,'drill bit (turns)',C.navy,'start',12)+lab(116,144,'workpiece\n(clamped)',C.slate,'start',11);
 return F('DRILLING',o,'The drill bit turns and is pushed down. Its cutting edges remove metal to make a round hole.',null);});

M(['turning'],function(){
 var X0=300,X1=140,bar=function(x){return P([[90,100],[x,100],[x,106],[300,106],[300,134],[x,134],[x,140],[90,140]]);};
 var o=R(56,86,34,68,C.slate,C.navy,2)+lab(73,172,'chuck',C.slate,'middle',11)+ln(60,120,312,120,C.slate,1.2,'8 3 2 3');
 o+='<polygon points="'+bar(X1)+'" fill="'+MET+'" stroke="'+C.navy+'" stroke-width="2.2">'+aA('points',[bar(X0),bar(X1),bar(X1),bar(X0)],7,TK)+'</polygon>';
 [110,150,190,230,270].forEach(function(x){o+='<line x1="'+x+'" y1="107" x2="'+x+'" y2="133" stroke="'+C.navy+'" stroke-width="1.6" stroke-dasharray="5 7" opacity=".45"><animate attributeName="stroke-dashoffset" values="0;12" dur="0.6s" repeatCount="indefinite"/></line>';});
 o+=ar(100,176,100,154,C.red,2).replace(/.*/,'');
 o+='<g transform="translate('+X1+' 106)">'+ht('translate',X0+' 106',X1+' 106',7)+pg('0,0 34,-4 34,-36 10,-36',C.bl2,C.navy,2)+'</g>';
 o+=lab(150,170,'work turns',C.red,'start',12)+lab(250,60,'cutting tool moves along',C.navy,'middle',11);
 return F('TURNING',o,'On a lathe the workpiece turns while a fixed cutting tool moves along it, making the diameter smaller.',null);});

M(['parting off'],function(){
 var o=R(56,86,34,68,C.slate,C.navy,2)+lab(73,172,'chuck',C.slate,'middle',11)+ln(60,120,312,120,C.slate,1.2,'8 3 2 3');
 o+=R(90,100,137,40,MET,C.navy,2.2)+'<g>'+ht('translate','0 0','10 34',7).replace('values="0 0;10 34;10 34;0 0"','values="0 0;6 30;6 30;0 0"')+R(233,100,67,40,MET,C.navy,2.2)+'</g>';
 o+='<rect x="227" y="140" width="6" height="0" fill="'+MET+'" stroke="'+C.navy+'" stroke-width="1.4"><animate attributeName="y" values="100;120;120;100" keyTimes="'+TK+'" dur="7s" repeatCount="indefinite"/><animate attributeName="height" values="40;0;0;40" keyTimes="'+TK+'" dur="7s" repeatCount="indefinite"/></rect>';
 o+='<g>'+ht('translate','0 0','0 25',7).replace('values="0 0;0 25;0 25;0 0"','values="0 -14;0 14;0 14;0 -14"')+pg('224,74 236,74 236,100 230,108 224,100',C.bl2,C.navy,2)+'</g>';
 o+=lab(214,78,'parting-off tool',C.navy,'end',11)+lab(310,196,'finished piece\nparts off',C.red,'end',11);
 return F('PARTING OFF',o,'A thin parting-off tool is fed to the centre of the turning bar. The finished piece is cut free from the stock.',null);});

M(['quenching'],function(){
 var o=R(100,140,200,50,'#bfdbfe',C.blue,2)+lab(200,206,'water or oil',C.blue,'middle',12);
 o+='<g>'+ht('translate','0 -10','0 62',6)+ln(200,6,200,62,C.slate,3)+'<rect x="185" y="62" width="30" height="62" fill="'+HOT+'" stroke="'+C.navy+'" stroke-width="2">'+aA('fill',[HOT,HOT,'#64748b','#64748b',HOT],6,'0;.2;.55;.85;1',true)+'</rect></g>';
 o+=R(100,140,200,50,'#93c5fd',null).replace('<rect','<rect opacity=".45"');
 o+='<g>'+seg('opacity',['0','0','1','0','0'],'0;.4;.55;.8;1',6)+pth('M165 134 q6 -10 0 -20 q-6 -10 0 -20',null,C.slate,2.4)+pth('M200 134 q6 -10 0 -20 q-6 -10 0 -20',null,C.slate,2.4)+pth('M235 134 q6 -10 0 -20 q-6 -10 0 -20',null,C.slate,2.4)+'</g>';
 o+=lab(236,90,'red-hot steel\nplunged in',HOT,'start',11);
 return F('QUENCHING',o,'Quenching = cooling hot metal very quickly in water or oil','Makes steel harder but more brittle');});

function weld(title,cap,note,tig){
 var o=R(60,152,280,14,MET,C.navy,2)+ln(200,152,200,166,C.slate,1,'3 2');
 o+='<rect x="60" y="146" width="0" height="6" fill="'+MOLT+'" stroke="'+C.navy+'" stroke-width="1">'+aA('width',['0','270','270','0'],7,TK)+'</rect>';
 o+='<g>'+ht('translate','0 0','270 0',7)+'<g transform="translate(66 0)">';
 o+=(tig?pg('-8,60 8,60 4,100 -4,100',C.bl2,C.navy,2):pg('-12,58 12,58 8,100 -8,100',C.bl2,C.navy,2));
 o+='<ellipse cx="0" cy="126" rx="26" ry="18" fill="#bae6fd" fill-opacity=".6" stroke="none">'+aA('opacity',['.4','.9','.4'],0.6,'0;.5;1')+'</ellipse>';
 o+=(tig?ln(0,100,0,138,C.slate,3)+ln(18,92,6,142,C.amber,2.4).replace('<line','<line')+'<g>'+aT('translate',['0 0','-6 4','0 0'],1.4,'0;.5;1')+'</g>':ln(0,100,0,142,C.slate,2.4));
 o+=pg('0,142 -4,148 4,148',C.amber,null)+'</g></g>';
 o+=lab(200,184,tig?'tungsten electrode (does not melt)':'wire electrode fed continuously',C.navy,'middle',11)+lab(200,198,'shielding gas protects the weld pool',C.slate,'middle',11);
 return F(title,o,cap,note);}
M(['mig welding'],function(){return weld('MIG WELDING','MIG welding = welding with a wire electrode that is fed in continuously, with shielding gas','MIG = metal inert gas',false);});
M(['tig welding'],function(){return weld('TIG WELDING','TIG welding = welding with a tungsten electrode that does not melt; the welder adds filler rod by hand','TIG = tungsten inert gas',true);});

M(['folding'],function(){
 var o=R(80,120,130,20,C.slate,C.navy,2)+R(80,148,130,20,C.slate,C.navy,2)+lab(145,184,'clamp',C.slate,'middle',11);
 o+=R(80,140,130,8,C.red,C.navy,1.4);
 o+='<g>'+ht('rotate','0 210 144','-90 210 144',6)+R(210,140,80,8,C.red,C.navy,1.4)+'</g>';
 o+=ln(210,100,210,196,C.slate,1,'4 3')+lab(216,200,'fold line',C.slate,'start',10)+lab(300,150,'flap is\nfolded up',C.red,'start',11);
 return F('FOLDING',o,'Sheet metal is clamped and the flap is folded up along a straight line to make a bend.',null);});

// ===== PWW =====
W(['kerf'],function(){
 var o=R(70,100,210,76,W1,C.navy,2.2);
 o+='<rect x="70" y="134" width="0" height="9" fill="#fff" stroke="'+C.navy+'" stroke-width="1">'+aA('width',['0','140','140','0'],6,TK)+'</rect>';
 o+='<g>'+ht('translate','-190 0','0 0',6).replace('values="-190 0;0 0;0 0;-190 0"','values="0 0;140 0;140 0;0 0"')+R(70,136,70,5,C.slate,C.navy,1.4)+[0,1,2,3,4,5,6].map(function(i){return pg((136-i*0+i*0)+','+(136)+' '+(143-i*0)+','+(136)+' '+(140)+','+(133),C.navy,null).replace(/points="[^"]*"/,'points="'+(138-i*10)+',136 '+(130-i*10)+',136 '+(134-i*10)+',132"');}).join('')+'</g>';
 o+='<g>'+seg('opacity',['0','0','1','1','0'],'0;.25;.35;.85;1',6)+dar(112,128,112,150,C.red,1.6).replace('y2="150"','y2="150"')+'</g>';
 o+=lab(126,124,'kerf = width of the cut',C.red,'start',11)+lab(175,196,'the kerf is wider than the saw blade',C.slate,'middle',12)+lab(175,86,'timber (top view)',C.slate,'middle',11);
 return F('KERF',o,'The kerf is the slot a saw removes. Saw on the waste side of your line, so the part keeps its size.',null);});

W(['dry cramping'],function(){
 var o=R(70,110,120,34,W1,C.navy,2.2)+R(70,152,280,6,C.slate,C.navy,1.6)+R(64,148,10,26,C.slate,C.navy,1.6);
 o+='<g>'+ht('translate','40 0','0 0',6)+R(190,110,120,34,W1,C.navy,2.2)+R(300,148,10,26,C.slate,C.navy,1.6)+ar(342,126,318,126,C.red,2.6)+'</g>';
 o+=lab(200,96,'no glue yet',C.red,'middle',12)+lab(200,196,'check the joint closes tightly, then take it apart to glue',C.slate,'middle',11);
 return F('DRY CRAMPING',o,'Dry cramping means cramping a joint together without glue, to check it fits before the real glue-up.',null);});

W(['seasoning'],function(){
 var o='<rect x="100" y="130" width="200" height="34" fill="'+W2+'" stroke="'+C.navy+'" stroke-width="2.2">'+aA('fill',[W2,W1,W1,W2],8,TK,true)+'</rect>';
 [130,170,210,250].forEach(function(x,i){o+='<g><path d="M'+x+' 0 q-5 8 0 14 q5 -6 0 -14z" transform="scale(1.3)" fill="'+C.blue+'"/>'+seg('opacity',['0','1','0'],'0;.4;1',2.4)+'<animateTransform attributeName="transform" type="translate" values="0 130;0 70" dur="2.4s" begin="'+(-i*0.5)+'s" repeatCount="indefinite"/></g>';});
 o+=lab(200,184,'wet (green) timber',W2,'middle',11).replace('<text','<text')+lab(200,56,'water leaves the timber',C.blue,'middle',12)+lab(200,204,'→ stable, dry timber',C.slate,'middle',11);
 return F('SEASONING',o,'Seasoning dries timber by letting its water escape. Seasoned timber is more stable and warps less.',null);});
})();
