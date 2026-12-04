(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,F=X.frame,def=X.def,sd=X.sdef;
function lab(x,y,t,c,a,s){return tx(x,y,t,{a:a||'middle',s:s||11,w:800,c:c||C.navy});}
function pth(dd,f,s,w,da){return '<path d="'+dd+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||2)+'" stroke-linejoin="round" stroke-linecap="round"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';}
var W='Practical Woodworking',G='Graphic Communication';
/* wood cross-section: x 90..310, top y 100..160 */
function wood(layer,pen){var o=rc(90,100,220,60,'#e8c98f',C.navy,{w:2});
 for(var y=112;y<160;y+=12)o+=ln(94,y,306,y,'#c9a45f',1);
 if(pen)o+=rc(91,101,218,pen,pen>20?'#b45309':'#f59e0b',null).replace('fill-opacity','').replace('/>',' fill-opacity="0.45"/>');
 if(layer)o+=rc(90,100-layer.h,220,layer.h,layer.c,C.navy,{w:1.5});
 return o;}
function fin(title,layer,pen,lbl,lbl2,course,not){sd(W,[title],function(){var o=wood(layer,pen)+lbl;return F(title.toUpperCase(),o,course,not);});}
fin('Wood stain',null,16,ar(330,108,312,108,C.red,1.6).replace(/.*/,'')+lab(200,86,'colour soaks into the grain',C.red,'middle',11)+lab(200,176,'grain still visible: no surface film',C.slate,'middle',10),'','Wood stain = a coloured liquid that soaks into the wood to change its colour and keep the grain visible','Needs a clear finish on top for protection');
fin('Varnish',{h:10,c:'#fde68a'},0,lab(200,80,'hard clear film on the surface',C.red,'middle',11)+ar(330,90,312,95,C.slate,1.4).replace(/.*/,'')+lab(200,176,'brushed on in coats',C.slate,'middle',10),'','Varnish = a hard, clear protective film brushed onto the surface of wood','Sand lightly between coats');
fin('Lacquer',{h:5,c:'#fef9c3'},0,lab(200,80,'very thin, fast-drying film',C.red,'middle',11)+lab(200,176,'usually sprayed on',C.slate,'middle',10)+pth('M150 62 L170 78 M175 60 L185 76 M200 58 L200 76 M225 60 L215 76 M250 62 L230 78',null,C.mut,1.5).replace(/.*/,''),'','Lacquer = a thin, quick-drying film, usually sprayed, that gives a smooth hard surface','Needs good ventilation');
fin('Danish oil',null,26,lab(200,86,'oil soaks in and hardens inside the wood',C.red,'middle',11)+lab(200,176,'natural look: no film on the surface',C.slate,'middle',10),'','Danish oil = a penetrating oil that soaks into the wood and hardens, leaving a natural, low-sheen finish','Rags used with oil can self-heat: lay them flat to dry');
fin('Beeswax finish',{h:6,c:'#fcd34d'},4,lab(200,80,'thin wax layer, buffed to a soft shine',C.red,'middle',11)+lab(200,176,'applied with a cloth, then polished',C.slate,'middle',10),'','Beeswax finish = a wax rubbed on and buffed to give a soft shine and light protection','Needs topping up regularly');

/* GC 3D terms */
sd(G,['Mesh'],function(){var o='',i,j;
 var pts=[];for(j=0;j<4;j++){pts.push([]);for(i=0;i<5;i++)pts[j].push([100+i*50+j*8,70+j*28+(i%2?-3:3)]);}
 for(j=0;j<3;j++)for(i=0;i<4;i++){var a=pts[j][i],b=pts[j][i+1],c=pts[j+1][i+1],d=pts[j+1][i];o+=pg(a+' '+b+' '+c,'#dbeafe',C.navy,1.4)+pg(a+' '+c+' '+d,'#bfdbfe',C.navy,1.4);}
 o+=lab(200,170,'surface made of flat triangles',C.slate,'middle',10);
 return F('MESH',o,'Mesh = a 3D surface built from many small flat faces (usually triangles) joined edge to edge','Fine meshes look smooth; coarse meshes look faceted');});
sd(G,['Primitive'],function(){
 var o=pg('60,130 60,90 110,90 110,130','#bfdbfe',C.navy,2)+pg('60,90 80,72 130,72 110,90','#eff6ff',C.navy,2)+pg('110,90 130,72 130,112 110,130','#93c5fd',C.navy,2)
  +'<ellipse cx="200" cy="82" rx="26" ry="9" fill="#eff6ff" stroke="'+C.navy+'" stroke-width="2"/><path d="M174 82 V128 A26 9 0 0 0 226 128 V82" fill="#bfdbfe" stroke="'+C.navy+'" stroke-width="2"/>'
  +ci(310,106,32,'#bfdbfe',C.navy,2)+'<ellipse cx="310" cy="106" rx="32" ry="10" fill="none" stroke="'+C.navy+'" stroke-width="1.2" stroke-dasharray="4 3"/>'
  +lab(95,152,'box',C.slate)+lab(200,152,'cylinder',C.slate)+lab(310,152,'sphere',C.slate)+lab(200,172,'also: cone, wedge, torus',C.slate,'middle',10);
 return F('PRIMITIVE',o,'Primitive = a basic ready-made solid shape (box, cylinder, sphere, cone) used as the starting point of a model','Combine primitives with add and subtract');});
sd(G,['Bump map'],function(){
 var o=rc(70,90,120,50,'#cbd5e1',C.navy,{w:2});
 for(var i=0;i<5;i++)for(var j=0;j<2;j++)o+=ci(92+i*22,108+j*22,6,'#94a3b8',null);
 o+=rc(220,100,120,40,'#cbd5e1',C.navy,{w:2})+ln(220,100,340,100,C.navy,3)
  +lab(130,78,'looks bumpy',C.red,'middle',11)+lab(280,88,'surface is still flat',C.green,'middle',11)
  +ar(195,115,215,115,C.slate,1.6).replace(/.*/,'')+lab(130,160,'what you see',C.slate,'middle',10)+lab(280,160,'real shape (side view)',C.slate,'middle',10);
 return F('BUMP MAP',o,'Bump map = an image that fakes bumps and dents on a surface when rendering, without changing the real shape','Cheaper than modelling every bump');});
sd(G,['Ruled surface'],function(){
 var o=pth('M80 90 C140 60 220 60 320 90',null,C.blue,3)+pth('M80 150 C140 130 220 130 320 150',null,C.blue,3),i;
 for(i=0;i<=10;i++){var t=i/10,x1=80+240*t,y1=90-(30*Math.sin(Math.PI*t)),x2=80+240*t,y2=150-(20*Math.sin(Math.PI*t));o+=ln(x1,y1,x2,y2,'#93c5fd',1.5);}
 o+=lab(340,92,'curve 1',C.slate,'start',10)+lab(340,152,'curve 2',C.slate,'start',10);
 return F('RULED SURFACE',o,'Ruled surface = a surface made by joining two curves with straight lines','The lines are called rulings');});
})();
