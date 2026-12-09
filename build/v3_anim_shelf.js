// Animated versions of selected 3D/side-view diagrams. Loaded ONLY in the animated build (index_animated.html); never in index.html.
(function(){
var g=window.getTermVisualSvg;if(!g)return;
function wrap(svg,first,last,anim){var a=svg.indexOf(first);if(a<0)return svg;a=svg.lastIndexOf('<',a);var b=svg.indexOf(last,a);if(b<0)return svg;b=svg.indexOf('>',b)+1;
 return svg.slice(0,a)+'<g>'+anim+svg.slice(a,b)+'</g>'+svg.slice(b);}
function at(type,vals,kt,dur){return '<animateTransform attributeName="transform" type="'+type+'" values="'+vals.join(';')+'" keyTimes="'+kt+'" dur="'+dur+'s" repeatCount="indefinite"/>';}
// the <g> wrapper is inserted so the animation element is its first child
var KT='0;0.1;0.45;0.6;0.95;1';
function cut(svg,first,last){var a=svg.indexOf(first);if(a<0)return null;a=svg.lastIndexOf('<',a);var b=svg.indexOf(last,a);if(b<0)return null;b=svg.indexOf('>',b)+1;return [svg.slice(0,a)+svg.slice(b),svg.slice(a,b)];}
function pillar(s){
 // moving spindle, quill, chuck and bit sit BEHIND the drill head so they slide out of it
 var c=cut(s,'<rect x="208" y="106" width="14" height="10"','<rect x="213" y="130" width="4" height="9"');if(!c)return s;
 s=c[0];var rod='<rect x="210" y="94" width="10" height="28" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>';
 var grp='<g>'+at('translate',['0 -14','0 -14','0 0','0 0','0 -14','0 -14'],KT,4)+rod+c[1]+'</g>';
 var h=s.indexOf('<rect x="120" y="80" width="112" height="26"');if(h<0)return s;
 s=s.slice(0,h)+grp+s.slice(h);
 s=wrap(s,'<line x1="232" y1="94" x2="276"','<circle cx="272" cy="120" r="6"',at('rotate',['-14 232 94','-14 232 94','0 232 94','0 232 94','-14 232 94','-14 232 94'],KT,4));
 return s;}
function hacksaw(s){var t=s.indexOf('</text>');if(t<0)return s;var a=s.indexOf('<rect x="',t);var b=s.lastIndexOf('<circle');var c=s.indexOf('r="3.4"',b);if(a<0||b<0||c<0)return s;b=s.indexOf('>',b)+1;
 var an='<animateTransform attributeName="transform" type="translate" values="-9 0;9 0;-9 0" keyTimes="0;0.55;1" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" dur="2.6s" repeatCount="indefinite"/>';
 return s.slice(0,a)+'<g>'+an+s.slice(a,b)+'</g>'+s.slice(b);}
function anim(svg,snip,xml){var a=svg.indexOf(snip);if(a<0)return svg;var e=svg.indexOf('/>',a);return svg.slice(0,e)+'>'+xml+'</'+svg.slice(a+1,a+5)+'>'+svg.slice(e+2);}
function an(attr,vals,kt,dur){return '<animate attributeName="'+attr+'" values="'+vals.join(';')+'" keyTimes="'+kt.join(';')+'" dur="'+dur+'s" repeatCount="indefinite"/>';}
function sash(s){var D=6,K=[0,0.1,0.4,0.8,0.95,1];
 s=anim(s,'<rect x="282" y="98" width="8" height="32"',an('x',[298,298,286,286,298,298],K,D));
 s=anim(s,'<rect x="286" y="110" width="32" height="8"',an('x',[306,306,294,294,306,306],K,D)+an('width',[12,12,24,24,12,12],K,D));
 // handle knob turns (looks like it spins) while tightening and releasing
 var kt=[0],yy=[100],hh=[40],i,t;
 function pulse(t0,t1,n){for(i=0;i<n*2;i++){t=t0+(t1-t0)*(i+1)/(n*2);kt.push(t);yy.push(i%2===0?108:100);hh.push(i%2===0?24:40);}}
 kt.push(0.1);yy.push(100);hh.push(40);pulse(0.1,0.4,4);kt.push(0.8);yy.push(100);hh.push(40);pulse(0.8,0.95,2);kt.push(1);yy.push(100);hh.push(40);
 s=anim(s,'<rect x="356" y="100" width="8" height="40"',an('y',yy,kt,D)+an('height',hh,kt,D));
 return s;}
function guill(s){
 // lever redrawn on the hinge side of the blade so that pulling it DOWN swings the blade DOWN (animated version only)
 function cutR(sv,first,last){var a=sv.indexOf(first);if(a<0)return null;var b=sv.indexOf(last,a);if(b<0)return null;b=sv.indexOf('>',b)+1;if(last.indexOf('</text>')>=0)b=b;return [a,b];}
 var o=cutR(s,'<line x1="348" y1="83" x2="386" y2="40"','<circle cx="388" cy="38" r="8"');if(!o)return s;
 s=s.slice(0,o[0])+s.slice(o[1]);
 var lever='<line x1="318" y1="78" x2="306" y2="36" stroke="#475569" stroke-width="7" stroke-linecap="round"/><circle cx="305" cy="33" r="8" fill="#dc2626" stroke="#0f172a" stroke-width="2"/>';
 var a=s.indexOf('<rect x="274" y="74" width="76" height="18"');if(a<0)return s;
 s=s.slice(0,a)+lever+s.slice(a);
 a=s.indexOf('<polygon points="254,82 274,82 274,134 254,124"');var e=s.indexOf('<circle cx="348" cy="83" r="3"');e=s.indexOf('>',e)+1;
 var an='<animateTransform attributeName="transform" type="rotate" values="9 348 83;9 348 83;-8 348 83;-8 348 83;9 348 83;9 348 83" keyTimes="0;0.1;0.5;0.62;0.95;1" calcMode="spline" keySplines="0 0 1 1;0.45 0 0.55 1;0 0 1 1;0.45 0 0.55 1;0 0 1 1" dur="3.2s" repeatCount="indefinite"/>';
 s=s.slice(0,a)+'<g>'+an+s.slice(a,e)+'</g>'+s.slice(e);
 // move the "pull the lever down" label and red arrow next to the new lever
 var t=s.indexOf('<text x="360" y="108"');var t2=s.indexOf('>down</text>',t);t2=s.indexOf('</text>',t2)+7;
 s=s.slice(0,t)+'<g transform="translate(-12 0)">'+s.slice(t,t2)+'</g>'+s.slice(t2);
 var r=s.indexOf('<line x1="388" y1="62"');var r2=s.indexOf('<polygon points="388,98',r);r2=s.indexOf('>',r2)+1;
 s=s.slice(0,r)+'<g transform="translate(-52 -42)">'+s.slice(r,r2)+'</g>'+s.slice(r2);
 return s;}
function an2(attr,vals,kt,dur){return '<animate attributeName="'+attr+'" values="'+vals.join(';')+'" keyTimes="0;0.1;0.5;0.75;0.95;1" calcMode="spline" keySplines="0 0 1 1;0.45 0 0.55 1;0 0 1 1;0.45 0 0.55 1;0 0 1 1" dur="'+dur+'s" repeatCount="indefinite"/>';}
function micro(s){var K='0;0.1;0.5;0.75;0.95;1',SP='0 0 1 1;0.45 0 0.55 1;0 0 1 1;0.45 0 0.55 1;0 0 1 1';
 var an='<animateTransform attributeName="transform" type="translate" values="0 0;0 0;-12 0;-12 0;0 0;0 0" keyTimes="'+K+'" calcMode="spline" keySplines="'+SP+'" dur="5s" repeatCount="indefinite"/>';
 function wr(sv,first,last,pre){var a=sv.indexOf(first);if(a<0)return sv;var b=sv.indexOf(last,a);if(b<0)return sv;b=sv.indexOf('>',b)+1;return sv.slice(0,a)+'<g>'+pre+sv.slice(a,b)+'</g>'+sv.slice(b);}
 // work rests against the anvil (6 units to the left) so the spindle face closes onto it
 var w=s.indexOf('<rect x="182" y="109" width="18" height="18"');if(w<0)return s;var w2=s.indexOf('>',w)+1;
 s=s.slice(0,w)+'<g transform="translate(-6 0)">'+s.slice(w,w2)+'</g>'+s.slice(w2);
 s=anim(s,'<rect x="206" y="113" width="52" height="10"',an2('x',[206,206,194,194,206,206],K,5)+an2('width',[52,52,64,64,52,52],K,5));
 s=wr(s,'<rect x="298" y="102" width="52" height="32"','<line x1="368" y1="110" x2="368" y2="126"',an);
 return s;}
function lapdt(s){var t=s.indexOf('</text>');if(t<0)return s;
 // pins/sockets of the pin board stay behind the tail board; the lap box is drawn after it (it sits on top of the tails)
 var a=s.indexOf('<polygon',t),m=s.indexOf('<polygon points="242.0,76.5 177.0,114.0 177.0,106.5 242.0,69.0"');var e=s.indexOf('<polygon points="209.5,50.3 242.0,69.0 177.0,106.5 144.5,87.8"');if(a<0||m<0||e<0)return s;e=s.indexOf('>',e)+1;
 var A=s.slice(a,m),B=s.slice(m,e);
 var an='<animateTransform attributeName="transform" type="translate" values="0 0;0 0;-22 0;-22 0;0 13;0 13;-22 0;0 0;0 0" keyTimes="0;0.08;0.28;0.36;0.6;0.74;0.84;0.95;1" dur="6s" repeatCount="indefinite"/>';
 var l=s.indexOf('<text x="70" y="66"');if(l<0)return s;
 // A stays where it was in the drawing order (before the tail board); B goes after it
 s=s.slice(0,a)+'<g>'+an+A+'</g>'+s.slice(e,l)+'<g>'+an+B+'</g>'+s.slice(l);
 return s;}
function dvh(s){var a=s.indexOf('<polygon points="222.9,170.1 201.1,182.7 201.1,152.1 222.9,139.5"');var e=s.indexOf('<line x1="167.88596"');if(a<0||e<0)return s;e=s.indexOf('>',e)+1;
 var an='<animateTransform attributeName="transform" type="translate" values="0 0;0 0;27 3;27 3;0 -12;0 -12;27 3;0 0;0 0" keyTimes="0;0.08;0.28;0.36;0.6;0.74;0.84;0.95;1" dur="6s" repeatCount="indefinite"/>';
 return s.slice(0,a)+'<g>'+an+s.slice(a,e)+'</g>'+s.slice(e);}
function housing(s){
 // a second board (animated version only) slides down into each groove; same projection as the housing drawing
 function hp(ox,x,y,z){return [ox+0.825*x-0.823*y,128+0.475*x+0.475*y-0.95*z];}
 function pts(a){return a.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' ');}
 function pgn(a,f){return '<polygon points="'+pts(a)+'" fill="'+f+'" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>';}
 function board(ox,y0,y1){var x0=-8,x1=8,z0=9,z1=39;
  var g=pgn([hp(ox,x1,y0,z0),hp(ox,x1,y1,z0),hp(ox,x1,y1,z1),hp(ox,x1,y0,z1)],'rgb(185,130,58)')
   +pgn([hp(ox,x0,y1,z0),hp(ox,x1,y1,z0),hp(ox,x1,y1,z1),hp(ox,x0,y1,z1)],'rgb(217,168,100)')
   +pgn([hp(ox,x0,y0,z1),hp(ox,x1,y0,z1),hp(ox,x1,y1,z1),hp(ox,x0,y1,z1)],'#e8c387');
  var an='<animateTransform attributeName="transform" type="translate" values="0 -13.3;0 -13.3;0 0;0 0;0 -13.3;0 -13.3" keyTimes="0;0.1;0.5;0.75;0.95;1" calcMode="spline" keySplines="0 0 1 1;0.45 0 0.55 1;0 0 1 1;0.45 0 0.55 1;0 0 1 1" dur="5s" repeatCount="indefinite"/>';
  return '<g>'+an+g+'</g>';}
 var a=s.indexOf('<polygon points="159.6,132.8 110.2,161.3');var b=s.indexOf('<polygon points="294.7,137.5 279.9,146.1 279.9,129.0 294.7,120.4"');
 if(a<0||b<0)return s;
 return s.slice(0,a)+board(102,-30,30)+s.slice(a,b)+board(298,-30,12)+s.slice(b);}
function fillet(s){var KT='0;0.12;0.5;0.8;0.95;1',D=5;
 function P(str){return str.trim().split(/\s+/).map(function(q){return q.split(',').map(Number);});}
 function S(a){return a.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' ');}
 function an(a,b){var v=[a,a,b,b,a,a];return '<animate attributeName="points" values="'+v.join(';')+'" keyTimes="'+KT+'" calcMode="spline" keySplines="0 0 1 1;0.4 0 0.2 1;0 0 1 1;0.4 0 0.2 1;0 0 1 1" dur="'+D+'s" repeatCount="indefinite"/>';}
 function put(sv,start,sharpFn){var a=sv.indexOf(start);if(a<0)return sv;var q=sv.indexOf('points="',a)+8,q2=sv.indexOf('"',q),e=sv.indexOf('/>',q2);var full=sv.slice(q,q2),pts=P(full),sharp=S(sharpFn(pts));return sv.slice(0,e)+'>'+an(sharp,full)+'</polygon>'+sv.slice(e+2);}
 // left and right faces: bottom/top corner edge moves from the square corner to the rounded one
 s=put(s,'<polygon points="192.7,143.0 229.9,164.5 213.5,103.0 192.7,91.0"',function(p){return [[192.7,143],[236,168],[236,116],[192.7,91]];});
 s=put(s,'<polygon points="279.3,143.0 242.1,164.5 258.5,103.0 279.3,91.0"',function(p){return [[279.3,143],[236,168],[236,116],[279.3,91]];});
 // curved front face: collapses to the square corner edge
 s=put(s,'<polygon points="229.9,164.5 230.7,164.9',function(p){var i=p.findIndex(function(q){return q[0]===258.5&&q[1]===103;});return p.map(function(q,k){return k<i?[236,168]:[236,116];});});
 // curved top face
 s=put(s,'<polygon points="236.0,66.0 279.3,91.0 258.5,103.0',function(p){var n=p.length;return p.map(function(q,k){return (k>=2&&k<=n-2)?[236,116]:q;});});
 return s;}
// True length (Review fix 9 Dec): third-angle; end-elevation ladder green throughout; pivots upright about its foot, still 4 m
function truelen(){var X=window.V2,C=X.C,ln=X.ln,rc=X.rc,tx=X.tx;
 function lab(x,y,t,c,a,z){return tx(x,y,t,{a:a||'middle',s:z||13,w:800,c:c||C.navy});}
 function pth(d,f,s,w,da){return '<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||2)+'"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';}
 var D=7,KT='0;0.15;0.5;0.56;0.9;1',PV=' 253.0 150.0';
 var o='<g><animate attributeName="opacity" values="1;1;0.35;0.35;0.35;1" keyTimes="'+KT+'" dur="'+D+'s" repeatCount="indefinite"/>'+rc(20,52,100,98,'#eef2f7',C.slate,{w:1.5})+lab(28,66,'wall',C.slate,'start',11)+ln(10,150,130,150,C.mut,2)+ln(50,73,50,150,C.red,4)+ln(90,73,90,150,C.red,4);
 [134.6,119.2,103.7,88.3].forEach(function(y){o+=ln(50,y,90,y,C.red,2.4);});
 o+=ln(126,73,296,73,C.mut,1.3)+ln(130,150,176,150,C.mut,1.3);
 o+=ln(140,73,140,150,C.red,1.6)+ln(134,73,146,73,C.red,1.6)+ln(134,150,146,150,C.red,1.6)+lab(162,108,'about',C.red,'middle',11)+lab(162,123,'3.5 m',C.red,'middle',12)+'</g>';
 o+=ln(176,150,392,150,C.mut,2)+ln(300,52,300,150,C.slate,5)+lab(306,66,'wall',C.slate,'start',11);
 o+='<line x1="253.0" y1="150.0" x2="297.5" y2="72.9" stroke="'+C.green+'" stroke-width="2" stroke-dasharray="4 4" opacity="0"><animate attributeName="opacity" values="0;0;0.6;0.6;0.6;0" keyTimes="'+KT+'" dur="'+D+'s" repeatCount="indefinite"/></line>';
 o+='<g><animate attributeName="opacity" values="1;0;0;0;0;0" calcMode="discrete" keyTimes="'+KT+'" dur="'+D+'s" repeatCount="indefinite"/>'+pth('M271.0 150.0 A18 18 0 0 0 262.0 134.4',null,C.navy,2)+lab(283,145,'60°',C.navy,'middle',10)+'</g>';
 var lad='<line x1="253.0" y1="150.0" x2="253.0" y2="61.0" stroke="'+C.green+'" stroke-width="5" stroke-linecap="round"/>';
 for(var i=1;i<5;i++)lad+='<circle cx="253.0" cy="'+(150.0-89.0*i/5).toFixed(1)+'" r="3.2" fill="#fff" stroke="'+C.green+'" stroke-width="2"/>';
 o+='<g transform="rotate(30'+PV+')"><animateTransform attributeName="transform" type="rotate" values="30'+PV+';30'+PV+';0'+PV+';0'+PV+';0'+PV+';30'+PV+'" keyTimes="'+KT+'" calcMode="spline" keySplines=".4 0 .2 1;.4 0 .2 1;.4 0 .2 1;.4 0 .2 1;.4 0 .2 1" dur="'+D+'s" repeatCount="indefinite"/>'+lad+'</g>';
 o+='<g opacity="0"><animate attributeName="opacity" values="0;0;0;1;1;0" keyTimes="'+KT+'" calcMode="discrete" dur="'+D+'s" repeatCount="indefinite"/>'+lab(244,92,'stood up:',C.green,'end',11)+lab(244,106,'still 4 m',C.green,'end',12)+'</g>';
 o+='<g><animate attributeName="opacity" values="1;1;0.35;0.35;0.35;1" keyTimes="'+KT+'" dur="'+D+'s" repeatCount="indefinite"/>'+lab(70,172,'Elevation (front):',C.red,'middle',12)+lab(70,188,'looks shorter',C.red,'middle',13)+'</g>'
  +lab(276,172,'End elevation (side):',C.green,'middle',12)+lab(276,188,'TRUE LENGTH: 4 m',C.green,'middle',13);
 return X.frame('TRUE LENGTH',o,'True length = the real length of a line. A line not parallel to the view looks shorter.','Foreshortened = looks shorter than it really is');}
var MAP={'Graphic Communication|True length':truelen,'Graphic Communication|Foreshortening':truelen,'Graphic Communication|Irregular fillet':fillet,'Practical Metalworking|Micrometer':micro,'Practical Woodworking|Sash cramp':sash,'Practical Metalworking|Hacksaw':hacksaw,'Practical Metalworking|Pillar drill':pillar,'Practical Woodworking|Pillar drill':pillar};
window.getTermVisualSvg=function(r){var x=g(r),f=MAP[r.subject+'|'+r.term];if(!x||!f)return x;try{return f(x);}catch(e){return x;}};
})();
