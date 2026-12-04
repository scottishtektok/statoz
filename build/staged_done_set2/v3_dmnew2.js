// New Design & Manufacture terms (19 Nov 2026): spec + textbook check. Staged until approved.
(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,F=X.frame,sd=X.sdef,S='Design & Manufacture';
var W=X.dm.W,lab=X.dm.lab,dar=X.dar;
function sh(o,dy){return '<g transform="translate(0,'+dy+')">'+o+'</g>';}
var ST='#cbd5e1',ST2='#94a3b8',ST3='#64748b',PL='#bfdbfe',HOT='#fdba74',AM='#fde68a',GR='#bbf7d0';
function d(n,f){sd(S,n,f);}
function sm(x,y,s,c,a){return tx(x,y,s,{a:a||'middle',s:12,w:800,c:c||C.navy});}
function stick(x,y,c){c=c||C.navy;return ci(x,y-26,8,'#fff',c,2)+ln(x,y-18,x,y+10,c,2.4)+ln(x,y-12,x-12,y,c,2.2)+ln(x,y-12,x+12,y-2,c,2.2)+ln(x,y+10,x-9,y+30,c,2.4)+ln(x,y+10,x+9,y+30,c,2.4);}

function polyl_(pts,c,w){return '<polyline points="'+pts.map(function(q){return q[0]+','+q[1];}).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';}
function bub(x,y,w,h,t,c){return rc(x,y,w,h,'#fff',c||C.navy,{w:2})+sm(x+w/2,y+h/2+4,t,c||C.navy,'middle',11);}
// ---- Mind map
d(['Mind map'],function(){var o='',cx=200,cy=122,i,b=[['cost',-120,-34],['safety',0,-56],['materials',120,-34],['style',-110,48],['size',108,48]];
 b.forEach(function(q){var x=cx+q[1],y=cy+q[2]+0;o+=ln(cx,cy,x,y,C.blue,3);});
 b.forEach(function(q){var x=cx+q[1],y=cy+q[2];o+=pg('',0,0,0).replace(/.*/,'')+'<ellipse cx="'+x+'" cy="'+y+'" rx="34" ry="14" fill="#dbeafe" stroke="'+C.navy+'" stroke-width="2"/>'+sm(x,y+4,q[0],C.navy,'middle',11);});
 o+=ci(cx,cy,32,AM,C.navy,2.6)+sm(cx,cy-2,'bike',C.navy,'middle',12)+sm(cx,cy+12,'light',C.navy,'middle',12);
 o+=sm(200,196,'one idea in the centre, branches of related ideas',C.slate,'middle',11);
 return F('MIND MAP',o,'Mind map = a diagram with one idea in the centre and branches of related ideas','Used to explore a design problem');});
// ---- Lateral thinking
d(['Lateral thinking'],function(){var o='';
 o+=rc(180,70,22,100,'#94a3b8',C.navy,{w:2.2});
 o+=ln(40,150,170,150,C.slate,3)+ar(120,150,170,150,C.slate,3)+sm(100,176,'the obvious way\n(blocked)',C.slate,'middle',12)+tx(176,156,'✕',{s:22,c:C.red});
 o+='<path d="M40 150 C60 60 140 40 200 56 C280 76 300 110 320 142" fill="none" stroke="'+C.blue+'" stroke-width="3.4" stroke-dasharray="8 5" stroke-linecap="round"/>'+ar(312,126,322,148,C.blue,3);
 o+=ci(346,118,16,AM,C.amber,2.4)+ln(346,134,346,144,C.amber,3)+ln(340,146,352,146,C.navy,2);
 o+=sm(200,44,'',C.slate)+sm(268,122,'a different,\nunusual way',C.blue,'middle',12);
 return F('LATERAL THINKING',o,'Lateral thinking = solving a problem by trying unusual, creative ideas','Looks at the problem from the side');});
// ---- SCAMPER
d(['SCAMPER'],function(){var o='',L='SCAMPER'.split(''),W=['Substitute','Combine','Adapt','Modify','Put to\nother use','Eliminate','Reverse'],i,cs=['#fca5a5','#fdba74','#fde047','#86efac','#7dd3fc','#c4b5fd','#f9a8d4'];
 for(i=0;i<7;i++){var x=40+i*46;o+=rc(x,76,40,46,cs[i],C.navy,{w:2})+sm(x+20,108,L[i],C.navy,'middle',24)+sm(x+20,138+(i%2)*26,W[i],C.navy,'middle',9);}
 o+=sm(200,62,'a checklist of seven prompts',C.blue,'middle',12)+sm(200,184,'ask each question about your product',C.slate,'middle',12);
 return F('SCAMPER',o,'SCAMPER = a checklist of seven prompts to improve a product or find new ideas','Substitute, Combine, Adapt, Modify, Put to other use, Eliminate, Reverse');});
// ---- Celebrity endorsement
d(['Celebrity endorsement'],function(){var o='';
 o+=stick(78,126)+'<polygon points="78,64 82,74 93,74 84,81 88,92 78,85 68,92 72,81 63,74 74,74" fill="#fde047" stroke="'+C.amber+'" stroke-width="1.6"/>';
 o+=rc(98,126,34,24,'#bfdbfe',C.navy,{w:2});
 o+=bub(104,58,76,24,'I love it!',C.red)+sm(78,170,'famous person',C.slate,'middle',11);
 o+=ar(150,118,236,118,C.blue,2.6)+sm(193,106,'paid to promote',C.blue,'middle',11);
 o+=stick(270,126,C.slate)+stick(320,126,C.slate)+stick(368,126,C.slate);
 o+=sm(320,176,'more people want to buy',C.red,'middle',12);
 return F('CELEBRITY ENDORSEMENT',o,'Celebrity endorsement = a famous person is paid to promote a product so more people buy it','Common in adverts for sport and fashion');});
// ---- Focus group
d(['Focus group'],function(){var o='',cx=200,cy=116;
 o+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="58" ry="26" fill="#e2e8f0" stroke="'+C.navy+'" stroke-width="2.2"/>'+rc(cx-14,cy-10,28,20,'#bfdbfe',C.navy,{w:2});
 [[-62,-40],[0,-52],[62,-40],[-62,42],[0,52],[62,42]].forEach(function(q){var x=cx+q[0],y=cy+q[1];o+=ci(x,y,11,'#fff',C.navy,2)+ln(x-7,y+14,x+7,y+14,C.navy,2.4);});
 o+=bub(22,106,70,22,'I like it',C.green)+bub(310,106,72,22,'Too heavy',C.red);
 o+=sm(200,196,'target users give their opinions',C.slate,'middle',12);
 return F('FOCUS GROUP',o,'Focus group = a small group of target users who discuss a product and give opinions','Designers use the comments to improve the design');});
// ---- Lean manufacturing
d(['Lean manufacturing'],function(){var o='',i;
 o+=sm(54,72,'WASTE',C.red,'middle',12)+polyl_([[90,96],[140,128],[110,112],[170,92],[130,82],[220,124],[250,90],[290,126]],C.red,2.6);
 for(i=0;i<4;i++)o+=rc(300+i*8,132+(i%2)*3,18,14,'#fca5a5',C.navy,{w:1.4});
 o+=sm(335,100,'extra stock,\nwasted time',C.red,'middle',11);
 o+=ln(36,150,364,150,'#cbd5e1',1.4);
 o+=sm(54,172,'LEAN',C.green,'middle',12)+ar(90,172,350,172,C.green,3.4)+rc(150,164,16,16,'#bbf7d0',C.navy,{w:1.4})+rc(220,164,16,16,'#bbf7d0',C.navy,{w:1.4})+rc(290,164,16,16,'#bbf7d0',C.navy,{w:1.4})+sm(200,194,'straight flow, little waste',C.green,'middle',11);
 return F('LEAN MANUFACTURING','<g>'+o+'</g>','Lean manufacturing = making products with as little waste of time, materials and stock as possible','Straight flow, no extra stock');});
// ---- Metal spinning
d(['Metal spinning'],function(){var o='';
 o+=rc(34,98,36,58,ST3,C.navy,{w:2.2})+sm(52,174,'lathe chuck',C.slate,'middle',11);
 o+=pg('70,102 150,112 150,142 70,152',PL,C.navy,2.2)+sm(112,126,'former',C.navy,'middle',11);
 o+='<path d="M158 58 L158 98 Q156 108 142 111 L86 104" fill="none" stroke="#475569" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M158 196 L158 156 Q156 146 142 143 L86 150" fill="none" stroke="#475569" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><line x1="158" y1="98" x2="158" y2="156" stroke="#475569" stroke-width="5" stroke-dasharray="3 5"/>';
 o+=ln(176,80,250,64,ST3,5)+ci(168,84,8,AM,C.navy,2.2)+sm(296,66,'tool roller\npushes the metal',C.red,'middle',11);
 o+=ln(30,127,160,127,C.red,1.6).replace('<line','<line stroke-dasharray="9 3 2 3"');
 o+=sm(84,74,'metal is pressed\nonto the former',C.blue,'middle',11)+sm(300,150,'the disc and\nformer spin\ntogether',C.slate,'middle',11);
 return F('METAL SPINNING',o,'Metal spinning = a flat metal disc is turned on a lathe and pressed over a shape to make a hollow round part','Used for bowls, lamp shades and pans');});
// ---- Stamping
d(['Stamping'],function(){var o='';
 o+=rc(140,56,120,18,ST3,C.navy,{w:2.2})+pg('160,74 240,74 240,96 220,96 220,104 180,104 180,96 160,96',ST2,C.navy,2.2);
 o+=ar(300,70,300,106,C.red,3)+sm(344,84,'press\nforce',C.red,'middle',12);
 o+=pg('150,150 150,124 180,124 180,114 220,114 220,124 250,124 250,150','#cbd5e1',C.navy,2.2)+rc(140,150,120,22,ST3,C.navy,{w:2.2});
 o+=polyl_([[130,112],[178,112],[190,122],[210,122],[222,112],[270,112]],C.blue,5);
 o+=sm(70,100,'sheet\nmetal',C.blue,'middle',12)+ar(100,106,128,112,C.blue,2)+sm(200,190,'a shaped tool (die) presses the sheet',C.slate,'middle',12)+sm(90,160,'die',C.slate,'middle',12);
 return F('STAMPING',o,'Stamping = a press forces a shaped tool onto sheet metal to cut or shape it','Used to make many identical parts, such as car panels');});
// ---- Fair trade
d(['Fair trade'],function(){var o='';
 o+=ln(200,70,200,150,C.navy,4)+rc(176,150,48,10,ST3,C.navy,{w:2})+ln(86,84,314,84,C.navy,4.4);
 o+=ln(100,84,84,130,C.navy,1.8)+ln(100,84,116,130,C.navy,1.8)+ln(84,130,116,130,C.navy,3)+ln(300,84,284,130,C.navy,1.8)+ln(300,84,316,130,C.navy,1.8)+ln(284,130,316,130,C.navy,3);
 o+=stick(100,126).replace(/.*/,'')+rc(86,106,28,22,'#fed7aa',C.navy,{w:2})+sm(100,150,'work',C.slate,'middle',11)
  +ci(300,118,14,'#fde047',C.amber,2.4)+sm(300,123,'£',C.navy,'middle',14)+sm(300,150,'fair price',C.green,'middle',11);
 o+=rc(150,168,100,20,'#bbf7d0',C.green,{w:2})+sm(200,182,'FAIR TRADE',C.green,'middle',12);
 o+=sm(200,62,'level = fair',C.blue,'middle',12);
 return F('FAIR TRADE',o,'Fair trade = people who make a product are paid a fair price and work in safe conditions','Shoppers can choose products with a Fair trade label');});
// ---- 6Rs
d(['6Rs'],function(){var o='',cx=200,cy=124,R=50,i,nm=['Rethink','Refuse','Reduce','Reuse','Repair','Recycle'],cs=['#fde68a','#fecaca','#fed7aa','#bbf7d0','#bfdbfe','#ddd6fe'];
 for(i=0;i<6;i++){var a=(-90+i*60)*Math.PI/180;o+=ln(cx,cy,cx+R*1.9*Math.cos(a),cy+R*Math.sin(a),'#cbd5e1',1.6);}
 for(i=0;i<6;i++){var a=(-90+i*60)*Math.PI/180,x=cx+R*1.9*Math.cos(a),y=cy+R*Math.sin(a);o+='<ellipse cx="'+x+'" cy="'+y+'" rx="38" ry="17" fill="'+cs[i]+'" stroke="'+C.navy+'" stroke-width="2"/>'+sm(x,y+4,nm[i],C.navy,'middle',12);}
 o+=ci(cx,cy,22,'#86efac',C.navy,2.4)+sm(cx,cy+5,'6Rs',C.navy,'middle',14);
 return F('THE 6RS',o,'6Rs = six action words starting with R that help designers cut waste','Rethink, Refuse, Reduce, Reuse, Repair, Recycle');});

})();
