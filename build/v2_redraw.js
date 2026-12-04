(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,dar=X.dar,F=X.frame,sd=X.sdef;
var M1='#cbd5e1',M2='#94a3b8',M3='#64748b',W1='#f3e0b0',BR='#a8742f';
var MW='Practical Metalworking',WW='Practical Woodworking';
function lab(x,y,t,c,a,s){return tx(x,y,t,{a:a||'start',s:s||13,w:800,c:c||C.red});}
function pth(dd,f,s,w,da){return '<path d="'+dd+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||2)+'" stroke-linejoin="round" stroke-linecap="round"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';}
function d(subj,n,f){sd(subj,n,f);}
// ---- Tap wrench ----
d(MW,['Tap wrench'],function(){var o=rc(96,58,208,12,M3,C.navy,{w:2})+rc(186,52,28,26,M2,C.navy,{r:3,w:2})+rc(193,78,14,16,M2,C.navy,{w:1.6})+rc(196,94,8,34,M1,C.navy,{w:1.6})+pg('192,128 208,128 208,162 203,170 197,170 192,162',M1,C.navy,1.8);
 for(var i=0;i<5;i++)o+=ln(192,134+i*7,208,138+i*7,C.navy,1.4);
 o+=lab(312,68,'T-handle',C.blue,'start',12)+lab(222,98,'chuck grips the',C.red,'start',12)+lab(222,112,'square end',C.red,'start',12)+lab(222,152,'tap (cuts the thread)',C.red,'start',12)+lab(200,186,'turn forward, then back a little to snap the swarf',C.slate,'middle',12);
 return F('TAP WRENCH',o,'Tap wrench = a handle that grips the square end of a tap so you can turn it by hand','Keep the tap straight and upright');});
// ---- Three taps ----
d(MW,['Taper tap, second tap, and plug tap'],function(){var o='';
 [[90,44,'taper (1st)'],[200,22,'second'],[310,9,'plug (finish)']].forEach(function(t){var cx=t[0],ch=t[1];
  o+=rc(cx-10,52,20,14,M3,C.navy,{r:2,w:1.6})+rc(cx-4,66,8,26,M1,C.navy,{w:1.4})+pg((cx-9)+',92 '+(cx+9)+',92 '+(cx+9)+','+(150-ch)+' '+(cx+3)+',152 '+(cx-3)+',152 '+(cx-9)+','+(150-ch),M2,C.navy,1.8);
  for(var y=98;y<150-ch+2;y+=7)o+=ln(cx-9,y,cx+9,y+4,C.navy,1.3);
  o+=lab(cx,168,t[2],C.red,'middle',12);});
 o+=lab(90,184,'',C.red)+lab(200,60,'',C.red);
 return F('TAP SET',o,'Taper, second and plug taps = a set of three: the taper tap starts the thread, the second tap goes deeper, the plug tap finishes it','The taper lead gets shorter on each tap');});
// ---- Pop-rivet gun ----
d(MW,['Pop-rivet gun'],function(){var o=rc(130,148,140,8,M1,C.navy,{w:2})+rc(130,156,140,8,M2,C.navy,{w:2})+rc(190,138,20,10,M3,C.navy,{w:1.6})+ln(200,100,200,140,C.red,3)
 +rc(176,60,48,40,'#3b82f6',C.navy,{r:4,w:2.2})+rc(190,100,20,14,M3,C.navy,{w:1.8})+pg('176,64 150,64 140,112 164,112',M2,C.navy,2)+pg('224,64 262,64 272,112 248,112',M2,C.navy,2)
 +lab(280,76,'squeeze the handles',C.blue,'start',12)+lab(214,130,'mandrel',C.red,'start',12)+lab(92,146,'plates',C.slate,'end',12)+lab(280,142,'rivet',C.slate,'start',12)
 +lab(200,184,'the gun pulls the mandrel until it snaps off',C.slate,'middle',12);
 return F('POP-RIVET GUN',o,'Pop-rivet gun = a hand tool with two handles that pulls the mandrel of a blind rivet until the rivet is set','Used when you can only reach one side');});
// ---- File card ----
d(MW,['File card'],function(){var o=rc(60,112,280,18,M3,C.navy,{w:1.6});for(var i=0;i<14;i++)o+=pg((62+i*20)+',112 '+(70+i*20)+',102 '+(76+i*20)+',112',M2,C.navy,1);
 o+=rc(110,52,130,14,BR,C.navy,{w:1.6});for(var j=0;j<27;j++)o+=ln(112+j*4.7,66,112+j*4.7,100,'#475569',1.4);
 o+=ar(260,70,300,70,C.red)+lab(300,64,'brush along',C.red,'start',12).replace('x="300"','x="268"').replace('y="64"','y="92"')+lab(200,160,'file card = a wire brush that cleans the file teeth',C.blue,'middle',12);
 return F('FILE CARD',o,'File card = a wire brush used to clean metal bits out of the teeth of a file','Brush along the teeth, in the direction of the rows');});
// ---- PPE ----
d(MW,['Personal protective equipment','PPE'],function(){var o=rc(40,70,70,26,'#bae6fd',C.navy,{w:2.2})+ci(60,83,8,'#fff',C.navy,1.6)+ci(90,83,8,'#fff',C.navy,1.6)+lab(75,114,'goggles',C.slate,'middle',12)+pg('130,70 190,70 200,130 120,130','#a8742f',C.navy,2.2)+lab(160,148,'apron',C.slate,'middle',12)
 +rc(236,92,40,34,'#fde68a',C.navy,{w:2})+rc(236,70,8,24,'#fde68a',C.navy,{w:1.6})+rc(246,66,8,28,'#fde68a',C.navy,{w:1.6})+rc(256,70,8,24,'#fde68a',C.navy,{w:1.6})+rc(266,76,8,18,'#fde68a',C.navy,{w:1.6})+rc(276,100,16,10,'#fde68a',C.navy,{w:1.6})+rc(234,124,44,6,M3,C.navy,{w:1.6})+lab(262,146,'gloves',C.slate,'middle',12)
 +rc(318,66,22,50,'#475569',C.navy,{w:2.2})+rc(318,106,54,18,'#475569',C.navy,{w:2.2})+rc(352,106,20,18,M2,C.navy,{w:1.6})+lab(345,142,'safety boots',C.slate,'middle',12);
 return F('PPE',o,'Personal protective equipment (PPE) = clothing and gear that protects you, such as goggles, an apron, gloves and boots','Wear the right PPE for the job');});
// ---- Odd-leg calipers ----
d(MW,['Odd-leg calipers'],function(){var o=rc(100,96,260,60,M1,C.navy,{w:2})+pth('M190 50 L190 92 L96 92 L96 126',null,M3,6)+ln(190,50,232,96,M3,6)+ci(190,50,6,M2,C.navy,1.6)+pth('M232 96 L232 156',null,C.red,2.6,'5 3')
 +lab(56,70,'bent leg rides the edge',C.blue,'start',12)+lab(246,62,'scribing leg',C.red,'start',12)+lab(246,134,'scribed line',C.red,'start',12)+lab(246,148,'(parallel to edge)',C.red,'start',12)+lab(200,176,'the bent foot hooks over the edge of the plate',C.slate,'middle',12);
 return F('ODD-LEG CALIPERS',o,'Odd-leg calipers = one bent leg rides along an edge while the other leg scribes a line parallel to it','Set the distance before scribing');});
// ---- Mitre cramp ----
d(WW,['Mitre cramp'],function(){var o=pth('M84 72 H262 V172',null,M3,6)+pg('90,80 250,80 226,104 90,104',W1,C.navy,2.2)+pg('250,80 250,170 226,170 226,104',W1,C.navy,2.2)+ln(250,80,226,104,C.red,3.5)
 +ln(150,104,150,128,M3,6)+ln(136,128,164,128,C.navy,5)+ln(226,140,200,140,M3,6)+ln(200,126,200,154,C.navy,5)
 +lab(110,62,'mitre joint (45° cut)',C.red,'start',12)+ar(180,66,236,90,C.red)+lab(290,120,'cramp pulls',C.blue,'start',12)+lab(290,135,'the corner',C.blue,'start',12)+lab(290,150,'together',C.blue,'start',12)+ar(288,128,266,120,C.blue);
 return F('MITRE CRAMP',o,'Mitre cramp = a cramp that holds two pieces together at a 45° corner while glue dries','Used for picture frames');});
// ---- Adjusting lever ----
d(WW,['Adjusting lever'],function(){var o=rc(60,130,260,16,M2,C.navy,{w:1.8})+pg('120,130 150,76 170,76 170,130','#cbd5e1',C.navy,1.4)+pg('150,130 196,82 204,88 170,130','#475569',C.navy,1.4)+rc(224,100,60,30,BR,C.navy,{w:1.5})+ci(110,104,12,BR,C.navy,1.5)
 +ln(176,112,196,96,C.red,4)+ci(196,96,5,C.red,C.navy,1.2)+ar(120,60,176,106,C.red)+lab(30,58,'adjusting lever',C.red,'start',13)+lab(200,176,'moves the blade sideways to keep the edge level',C.slate,'middle',12)+lab(244,92,'blade (cutting iron)',C.slate,'start',11).replace('x="244"','x="300"').replace('start','end').replace('y="92"','y="84"');
 return F('ADJUSTING LEVER',o,'Adjusting lever = a small lever behind the plane blade that you move sideways to keep the edge level','A separate wheel sets how deep the blade cuts');});
})();
