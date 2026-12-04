(function(){
var X=window.V2,C=X.C,tx=X.tx,ln=X.ln,rc=X.rc,pg=X.pg,ci=X.ci,ar=X.ar,F=window.FC;
function lab(x,y,t,c,a,s){return tx(x,y,t,{a:a||'middle',s:s||13,w:800,c:c||C.navy});}
function pth(dd,f,s,w,da,ex){return '<path d="'+dd+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||2)+'" stroke-linejoin="round" stroke-linecap="round"'+(da?' stroke-dasharray="'+da+'"':'')+(ex||'')+'/>';}
function P(a){return a.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' ');}
var SP='.4 0 .2 1';
function kt(n){var a=[];for(var i=0;i<n;i++)a.push(i/(n-1));return a.join(';');}
// generic animate helpers (SMIL); static attributes elsewhere hold the final/explanatory state
function aT(type,values,dur,times,extra){var n=values.length,spl=[];for(var i=0;i<n-1;i++)spl.push(SP);
 return '<animateTransform attributeName="transform" type="'+type+'" values="'+values.join(';')+'" keyTimes="'+(times||kt(n))+'" calcMode="spline" keySplines="'+spl.join(';')+'" dur="'+dur+'s" repeatCount="indefinite"'+(extra||'')+'/>';}
function aA(attr,values,dur,times,lin){var n=values.length,spl=[];for(var i=0;i<n-1;i++)spl.push(SP);
 return '<animate attributeName="'+attr+'" values="'+values.join(';')+'" keyTimes="'+(times||kt(n))+'"'+(lin?'':' calcMode="spline" keySplines="'+spl.join(';')+'"')+' dur="'+dur+'s" repeatCount="indefinite"/>';}
function G(names,fn){X.sdef('Graphic Communication',names,fn);}
function E(names,fn){X.sdef('Engineering Science',names,fn);}

// ---------- EXTRUDE ----------
function extrudeFig(){
 var s=[[0,0],[78,0],[78,26],[26,26],[26,78],[0,78]],o='',n=s.length,i,ox=118,oy=104,d=[56,-40];
 var Fp=s.map(function(p){return [p[0]+ox,p[1]+oy];});
 for(i=0;i<n;i++){var a=Fp[i],b=Fp[(i+1)%n],ex=b[0]-a[0],ey=b[1]-a[1];
  if(ey*d[0]-ex*d[1]>0){var deg=[a,b,b,a],full=[a,b,[b[0]+d[0],b[1]+d[1]],[a[0]+d[0],a[1]+d[1]]];
   o+='<polygon points="'+P(full)+'" fill="#93c5fd" stroke="'+C.navy+'" stroke-width="1.8" stroke-linejoin="round">'+aA('points',[P(deg),P(full),P(full),P(deg)],5,'0;.4;.8;1')+'</polygon>';}}
 o+=pg(P(Fp),C.bl3,C.navy,2.6);
 o+=lab(ox+30,oy+96,'2D profile',C.slate,'middle',12);
 o+='<g>'+ar(ox+84,oy+4,ox+84+d[0]*0.9,oy+4+d[1]*0.9,C.red,2.4)+lab(ox+150,oy-4,'depth',C.red,'start',12)+'<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.4;.8;1" dur="5s" repeatCount="indefinite"/></g>';
 return o;}
G(['extrude','extrusion'],function(){return F('EXTRUDE',extrudeFig(),'Extrude pulls a 2D profile straight out to give it depth. The profile becomes a 3D solid.',null);});

// ---------- REVOLVE ----------
G(['revolve','revolution feature'],function(){
 var ax=200,o='';
 var half=[[0,0],[34,0],[34,44],[20,44],[20,86],[0,86]];
 var outl=pth('M'+(ax-34)+' 66 L'+(ax+34)+' 66 L'+(ax+34)+' 110 L'+(ax+20)+' 110 L'+(ax+20)+' 152 L'+(ax-20)+' 152 L'+(ax-20)+' 110 L'+(ax-34)+' 110 Z',null,C.mut,1.4,'4 3');
 o+='<path d="M'+(ax-34)+' 66 L'+(ax+34)+' 66 L'+(ax+34)+' 110 L'+(ax+20)+' 110 L'+(ax+20)+' 152 L'+(ax-20)+' 152 L'+(ax-20)+' 110 L'+(ax-34)+' 110 Z" fill="'+C.bl3+'" stroke="none" opacity="0"><animate attributeName="opacity" values="0;.7;.7;0" keyTimes="0;.5;.95;1" dur="5s" repeatCount="indefinite"/></path>'+outl+ln(ax,56,ax,176,C.slate,1.6,'8 3 2 3')+lab(ax+8,60,'axis',C.slate,'start',12);
 o+='<g transform="translate('+ax+' 66)"><g>'+aT('scale',['1 1','0 1','-1 1','0 1','1 1'],5,'0;.25;.5;.75;1')+pg(P(half),C.bl3,C.navy,2.6)+'</g></g>';
 o+=lab(300,100,'profile\nturns 360°\naround the axis',C.red,'start',12);
 return F('REVOLVE',o,'Revolve spins a 2D profile around an axis. The path it sweeps makes a round 3D solid.',null);});

// ---------- SWEEP ----------
G(['sweep','sweep along a path','extrude along a path','spatial path sweeping'],function(){
 var d='M62 160 C120 66 190 66 226 124 S306 176 346 88',o='';
 o+='<path d="'+d+'" fill="none" stroke="'+C.bl2+'" stroke-width="16" stroke-linecap="butt" pathLength="100" stroke-dasharray="100 0" opacity=".85">'+aA('stroke-dasharray',['0 100','100 0','100 0'],5,'0;.6;1')+'</path>';
 o+=pth(d,null,C.navy,1.6,'5 4');
 o+='<g>'+ci(0,0,10,'#fff',C.red,3)+'<animateMotion path="'+d+'" dur="5s" keyPoints="0;1;1" keyTimes="0;.6;1" calcMode="linear" repeatCount="indefinite"/></g>';
 o+=lab(62,184,'profile',C.red,'middle',12)+lab(206,62,'path',C.slate,'middle',12);
 return F('SWEEP',o,'Sweep moves a 2D profile along a path. The shape it leaves behind makes the 3D form.',null);});

// ---------- MIRROR ----------
G(['mirror','mirror feature'],function(){
 var mx=200,sh=[[-30,70],[-116,70],[-116,-6],[-84,-34],[-30,-34]],o='';
 o+=ln(mx,64,mx,190,C.slate,1.6,'8 3 2 3')+lab(mx,60,'mirror line',C.slate,'middle',12);
 o+='<g transform="translate('+mx+' 96)">'+pg(P(sh),C.bl3,C.navy,2.6)+'<g transform="scale(-1 1)">'+aT('scale',['1 1','-1 1','-1 1','1 1'],5,'0;.4;.8;1')+pg(P(sh),'#bfdbfe',C.navy,2.6)+'</g></g>';
 o+=lab(114,196,'original',C.slate,'middle',12)+lab(286,196,'mirrored copy',C.red,'middle',12);
 return F('MIRROR',o,'Mirror makes a reversed copy of a shape on the other side of a mirror line.',null);});

// ---------- ROTATE ----------
G(['rotate'],function(){
 var px=140,py=130,o='';
 var rct='<rect x="'+px+'" y="'+(py-16)+'" width="130" height="32" rx="3" fill="'+C.bl3+'" stroke="'+C.navy+'" stroke-width="2.6"/>';
 o+='<g opacity=".5" stroke-dasharray="5 4">'+rct.replace('stroke-width="2.6"','stroke-width="1.6"')+'</g>';
 o+='<g transform="rotate(-50 '+px+' '+py+')">'+aT('rotate',['0 '+px+' '+py,'-50 '+px+' '+py,'-50 '+px+' '+py,'0 '+px+' '+py],5,'0;.4;.8;1')+rct+'</g>';
 o+=pth('M'+(px+70)+' '+py+' A70 70 0 0 0 '+(px+70*Math.cos(50*Math.PI/180))+' '+(py-70*Math.sin(50*Math.PI/180)),null,C.red,2.2)+lab(px+84,py-26,'angle',C.red,'start',12);
 o+=ci(px,py,5,C.red)+lab(px-8,py+20,'pivot point',C.red,'end',12);
 return F('ROTATE',o,'Rotate turns an object about a point (the pivot) by an angle, in degrees.',null);});

// ---------- ARRAY ----------
function appear(i,n,body){var t0=0.08+i*0.5/n,t1=t0+0.08;return '<g>'+body+'<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;'+t0.toFixed(3)+';'+t1.toFixed(3)+';.9;1" dur="6s" repeatCount="indefinite"/></g>';}
G(['array','linear array'],function(){
 var o='',i;for(i=0;i<5;i++)o+=appear(i,5,rc(56+i*64,96,44,44,i?C.bl3:C.bl2,C.navy,{w:2.4}));
 o+=ar(100,160,156,160,C.red,2)+ar(156,160,100,160,C.red,2)+lab(128,178,'spacing',C.red,'middle',12)+lab(78,86,'original',C.slate,'middle',12);
 return F('ARRAY',o,'An array makes several copies of a feature in a regular pattern, with equal spacing.',null);});
G(['radial array'],function(){
 var o=ci(200,132,4,C.slate)+ci(200,132,52,'none',C.mut,1.2),i;
 for(i=0;i<6;i++){var a=-Math.PI/2+i*Math.PI/3;o+=appear(i,6,ci(200+52*Math.cos(a),132+52*Math.sin(a),14,i?C.bl3:C.bl2,C.navy,2.4));}
 o+=lab(238,70,'original',C.slate,'start',12)+lab(318,130,'copies go round\na centre point',C.red,'start',12);
 return F('RADIAL ARRAY',o,'A radial array repeats a feature in a circle around a centre point, with equal angles between copies.',null);});
G(['box array'],function(){
 var o='',i,j,k=0;for(i=0;i<3;i++)for(j=0;j<3;j++){o+=appear(k++,9,rc(108+j*60,62+i*46,38,34,k>1?C.bl3:C.bl2,C.navy,{w:2.2}));}
 o+=lab(330,110,'rows and\ncolumns',C.red,'start',12);
 return F('BOX ARRAY',o,'A box array repeats a feature in rows and columns, like a grid.',null);});

// ---------- EXPLODED VIEW ----------
G(['exploded view','full exploded view'],function(){
 var o='',cx=200;
 o+=ln(cx,60,cx,180,C.slate,1.4,'5 4');
 function part(w,h,y,fill,dy){return '<g transform="translate(0 '+(-dy)+')">'+aT('translate',['0 0','0 '+(-dy),'0 '+(-dy),'0 0'],5,'0;.4;.75;1').replace('values="0 0;','values="0 0;')+rc(cx-w/2,y,w,h,fill,C.navy,{w:2.4,r:3})+'</g>';}
 o+=part(120,28,160,C.bl2,0);
 o+=part(92,22,138,C.bl3,24);
 o+=part(64,24,114,'#bfdbfe',52);
 o+=lab(268,100,'parts move apart\nalong centre lines',C.red,'start',12)+lab(268,178,'base',C.slate,'start',12);
 return F('EXPLODED VIEW',o,'An exploded view pulls an assembly apart so every part can be seen, in the order they fit together.',null);});

// ---------- GEARS (engineering science) ----------
function gear(cx,cy,n,R,phase,fill,spin,dur,mark,aa){
 var a=aa||1.2*R/n,Rr=R-a,Rt=R+a,p=2*Math.PI/n,pts=[],k;
 for(k=0;k<n;k++){var t=phase*Math.PI/180+k*p;[[-0.30,Rr],[-0.16,Rt],[0.16,Rt],[0.30,Rr]].forEach(function(q){pts.push([cx+q[1]*Math.cos(t+q[0]*p),cy+q[1]*Math.sin(t+q[0]*p)]);});}
 var g='<g>'+(spin?aT('rotate',['0 '+cx+' '+cy,spin+' '+cx+' '+cy],dur,'0;1','').replace('calcMode="spline" keySplines="'+SP+'"','calcMode="linear"'):'')+pg(P(pts),fill,C.navy,2.2)+ci(cx,cy,R*0.18,'#fff',C.navy,2)+ln(cx,cy,cx+R*0.62*Math.cos(phase*Math.PI/180),cy+R*0.62*Math.sin(phase*Math.PI/180),C.red,3)+'</g>';
 return g;}
E(['gear ratio','simple gear train'],function(){
 var o=gear(92,128,10,30,0,C.bl2,360,8)+gear(182,128,20,60,189,C.bl3,-180,8);
 o+=lab(92,180,'driver\n10 teeth',C.navy,'middle',12)+lab(262,112,'driven\n20 teeth',C.navy,'start',12)+lab(262,150,'half the speed,\nopposite way',C.red,'start',12);
 return F('GEAR RATIO',o,'Gear ratio = driven teeth \÷ driver teeth. Here 20 \÷ 10 = 2:1, so the driven gear turns once for every two turns of the driver.',null);});
E(['idler gear'],function(){
 var o=gear(100,124,12,45,0,C.bl2,360,9)+gear(190,124,12,45,15,'#fde68a',-360,9)+gear(280,124,12,45,0,C.bl3,360,9);
 o+=lab(100,196,'driver',C.navy,'middle',12)+lab(190,196,'idler',C.amber,'middle',12)+lab(280,196,'driven',C.navy,'middle',12);
 return F('IDLER GEAR',o,'An idler gear sits between the driver and driven gears. It changes the direction of turn, but not the speed ratio.',null);});

// ---------- BELT DRIVE ----------
E(['belt drive'],function(){
 var x1=130,x2=250,y=128,r1=24,r2=48,d=x2-x1,ph=Math.asin((r2-r1)/d),s=Math.sin(ph),c=Math.cos(ph);
 var At=[x1+r1*s,y-r1*c],Bt=[x2+r2*s,y-r2*c],Bb=[x2+r2*s,y+r2*c],Ab=[x1+r1*s,y+r1*c];
 var bd='M'+P([At])+' L'+P([Bt])+' A'+r2+' '+r2+' 0 1 1 '+P([Bb])+' L'+P([Ab])+' A'+r1+' '+r1+' 0 0 1 '+P([At])+' Z';
 var o=pth(bd,null,C.bl2,7)+'<path d="'+bd+'" fill="none" stroke="'+C.navy+'" stroke-width="3.4" stroke-dasharray="10 8.85"><animate attributeName="stroke-dashoffset" values="0;-150.8" dur="8s" repeatCount="indefinite"/></path>';
 function pul(cx,cy,r,spin,fill){return '<g>'+aT('rotate',['0 '+cx+' '+cy,spin+' '+cx+' '+cy],8,'0;1').replace('calcMode="spline" keySplines="'+SP+'"','calcMode="linear"')+ci(cx,cy,r-5,fill,C.navy,2.4)+ln(cx-r+9,cy,cx+r-9,cy,C.red,3)+ln(cx,cy-r+9,cx,cy+r-9,C.red,3)+'</g>'+ci(cx,cy,4,C.navy);}
 o+=pul(x1,y,r1,360,C.bl3)+pul(x2,y,r2,180,C.bl3);
 o+=lab(x1,y+r1+22,'driver\n(small)',C.navy,'middle',12)+lab(x2,y+r2+14,'driven (large)\nturns slower',C.red,'middle',12);
 return F('BELT DRIVE',o,'A belt drive passes rotation from one pulley to another. The larger driven pulley turns more slowly.',null);});

// ---------- PNEUMATIC CYLINDERS ----------
function cyl(double){
 var o='',L=50,Rr=230,Y=112,H=44,dx=60,KT='0;.25;.55;.8;1';
 // left chamber fill (air behind the piston)
 o+='<rect x="'+(L+2)+'" y="'+(Y+2)+'" width="'+(20+dx)+'" height="'+(H-4)+'" fill="#bfdbfe">'+aA('width',['20','80','80','20','20'],6,KT)+'</rect>';
 // right chamber fill (double-acting only: air in port B pushes the piston back)
 if(double)o+='<rect y="'+(Y+2)+'" height="'+(H-4)+'" fill="#bfdbfe"><animate attributeName="x" values="'+(L+32+dx)+';'+(L+32+dx)+';'+(L+32+dx)+';'+(L+32)+';'+(L+32)+'" keyTimes="'+KT+'" dur="6s" repeatCount="indefinite"/><animate attributeName="width" values="'+(Rr-2-(L+32+dx))+';'+(Rr-2-(L+32+dx))+';'+(Rr-2-(L+32+dx))+';'+(Rr-2-(L+32))+';'+(Rr-2-(L+32))+'" keyTimes="'+KT+'" dur="6s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" keyTimes="0;.5;.8" dur="6s" calcMode="discrete" repeatCount="indefinite"/></rect>';
 o+=rc(L,Y,Rr-L,H,'none',C.navy,{w:2.8});
 if(!double){var spr='M-148 0 L-133 -12 L-118 12 L-103 -12 L-88 12 L-73 -12 L-58 12 L-43 -12 L-28 12 L-13 -12 L0 0';
  o+='<g transform="translate('+(Rr-2)+' '+(Y+H/2)+')"><g>'+aT('scale',['1 1','0.595 1','0.595 1','1 1','1 1'],6,KT)+pth(spr,null,C.slate,2.2)+'</g></g>';}
 o+='<g>'+aT('translate',['0 0','60 0','60 0','0 0','0 0'],6,KT)+rc(L+20,Y+3,10,H-6,C.navy,C.navy,{w:1})+rc(L+30,Y+H/2-4,170,8,C.slate,C.navy,{w:1.4})+'</g>';
 o+=rc(L+8,Y-22,12,22,'#fff',C.navy,{w:2.2});
 if(double)o+=rc(Rr-20,Y-22,12,22,'#fff',C.navy,{w:2.2}); else o+=rc(Rr-20,Y-22,12,22,'#fff',C.mut,{w:1.4,d:'3 3'})+lab(Rr-14,Y-28,'vent',C.mut,'middle',11);
 var inA=ar(L+14,Y-54,L+14,Y-26,C.blue,3)+lab(L+14,Y-58,double?'air in (A)':'air in',C.blue,'middle',12);
 o+='<g><animate attributeName="opacity" calcMode="discrete" values="1;0;0" keyTimes="0;.5;.8" dur="6s" repeatCount="indefinite"/>'+inA+'</g>';
 if(double){var inB=ar(Rr-14,Y-54,Rr-14,Y-26,C.blue,3)+lab(Rr-14,Y-58,'air in (B)',C.blue,'middle',12);o+='<g opacity="0"><animate attributeName="opacity" calcMode="discrete" values="0;1;0" keyTimes="0;.55;.8" dur="6s" repeatCount="indefinite"/>'+inB+'</g>';}
 return o;}
E(['single-acting cylinder'],function(){return F('SINGLE-ACTING CYLINDER',cyl(false),'Single-acting cylinder: air pushes the piston out. A spring pushes it back when the air is released.',null);});
E(['double-acting cylinder'],function(){return F('DOUBLE-ACTING CYLINDER',cyl(true),'Double-acting cylinder: air pushes the piston out, then air at the other end pushes it back.',null);});

// ---------- CONTROL LOOPS ----------
function blk(x,y,w,h,t,f){return rc(x,y,w,h,f||C.bl3,C.navy,{w:2.4,r:6})+lab(x+w/2,y+h/2+4,t,C.navy,'middle',12);}
E(['closed-loop control','feedback'],function(){
 var fw='M20 98 L340 98',fb='M340 98 V162 H88 V108',o='';
 o+='<g>'+ci(0,0,6,C.red)+'<animateMotion path="'+fw+'" dur="6s" keyPoints="0;1;1" keyTimes="0;.5;1" calcMode="linear" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.49;.5;1" dur="6s" repeatCount="indefinite"/></g>';
 o+='<g>'+ci(0,0,6,C.green)+'<animateMotion path="'+fb+'" dur="6s" keyPoints="0;0;1;1" keyTimes="0;.5;.98;1" calcMode="linear" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.5;.51;.98;1" dur="6s" repeatCount="indefinite"/></g>';
 o+=blk(120,78,76,40,'Controller')+blk(236,78,76,40,'Process')+ci(88,98,10,'#fff',C.navy,2.4)+lab(88,102,'\u2212',C.navy,'middle',14);
 o+=ar(20,98,76,98,C.navy,2.2)+ar(98,98,118,98,C.navy,2.2)+ar(196,98,234,98,C.navy,2.2)+ar(312,98,372,98,C.navy,2.2);
 o+=pth('M340 98 V162 H88 V110',null,C.navy,2.2)+'<polygon points="88,108 83,119 93,119" fill="'+C.navy+'"/>'+blk(180,146,76,32,'Sensor','#fde68a');
 o+=lab(30,86,'set value',C.slate,'middle',11)+lab(364,86,'output',C.slate,'middle',11);
 return F('CLOSED-LOOP CONTROL',o,'Closed-loop control: a sensor feeds the output back so the controller can correct any error.',null);});
E(['open-loop control'],function(){
 var o='<g>'+ci(0,0,6,C.red)+'<animateMotion path="M20 118 L372 118" dur="5s" calcMode="linear" repeatCount="indefinite"/></g>';
 o+=blk(120,98,76,40,'Controller')+blk(236,98,76,40,'Process');
 o+=ar(20,118,118,118,C.navy,2.2)+ar(196,118,234,118,C.navy,2.2)+ar(312,118,372,118,C.navy,2.2);
 o+=lab(30,104,'set value',C.slate,'middle',11)+lab(364,104,'output',C.slate,'middle',11)+lab(200,170,'no sensor, no feedback',C.red,'middle',13);
 return F('OPEN-LOOP CONTROL',o,'Open-loop control: there is no feedback, so the output is never checked against the set value.',null);});

window.V2A={aT:aT,aA:aA,lab:lab,pth:pth,P:P,gear:gear,blk:blk,appear:appear,E:E,G:G,kt:kt,SP:SP};
var _g=window.getTermVisualSvg;
window.getTermVisualSvg=function(row){var r=_g(row);try{if(r&&window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){r=r.replace(/<animate(Transform|Motion)?\b[^>]*\/>/g,'');}}catch(e){}return r;};
})();
