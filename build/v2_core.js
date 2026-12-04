// ST_EAL diagram system v2: 400x270 canvas, 13px+ text, one clear idea per diagram.
(function(){
var C={blue:'#2563eb',bl2:'#93c5fd',bl3:'#dbeafe',navy:'#0f172a',slate:'#475569',mut:'#94a3b8',line:'#cbd5e1',red:'#dc2626',green:'#16a34a',amber:'#d97706',pam:'#fef3c7',pred:'#fee2e2',pgr:'#dcfce7',pale:'#eef4ff',paper:'#ffffff'};
var FF="system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif";
var uid=0;
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function tx(x,y,s,o){o=o||{};var sz=o.s||13,out='';String(s).split('\n').forEach(function(ln,i){out+='<text x="'+x+'" y="'+(y+i*(sz+3))+'" text-anchor="'+(o.a||'middle')+'" font-size="'+sz+'" font-weight="'+(o.w||700)+'" fill="'+(o.c||C.navy)+'"'+(o.f?' font-family="'+String(o.f).replace(/"/g,"'")+'"':'')+(o.ls?' letter-spacing="'+o.ls+'"':'')+'>'+esc(ln)+'</text>';});return out;}
function ln(x1,y1,x2,y2,c,w,d){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||C.navy)+'" stroke-width="'+(w||2)+'" stroke-linecap="round"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';}
function rc(x,y,w,h,f,s,o){o=o||{};return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(o.r||0)+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(o.w||1.5)+'"'+(o.d?' stroke-dasharray="'+o.d+'"':'')+'/>';}
function pg(pts,f,s,w){return '<polygon points="'+pts+'" fill="'+(f||'none')+'" stroke="'+(s||C.navy)+'" stroke-width="'+(w||1.5)+'" stroke-linejoin="round"/>';}
function ci(x,y,r,f,s,w){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(w||1.5)+'"/>';}
function ar(x1,y1,x2,y2,c,w){c=c||C.red;w=w||2.2;var a=Math.atan2(y2-y1,x2-x1),h=9,hx=x2-h*Math.cos(a),hy=y2-h*Math.sin(a),px=-Math.sin(a)*4.5,py=Math.cos(a)*4.5;return ln(x1,y1,hx,hy,c,w)+'<polygon points="'+x2+','+y2+' '+(hx+px)+','+(hy+py)+' '+(hx-px)+','+(hy-py)+'" fill="'+c+'"/>';}
function dar(x1,y1,x2,y2,c,w){return ar(x1,y1,x2,y2,c,w)+ar(x2,y2,x1,y1,c,w);}
function tl(x,y,w,n,gap,c,last){var o='';for(var i=0;i<n;i++)o+=rc(x,y+i*gap,(i==n-1&&last!==false)?w*(last||0.55):w,5,c||C.mut,null,{r:2.5});return o;}
function box(cx,cy,a,fT,fL,fR,sk){ // isometric cube, a = edge length; cx,cy = centre of top-face apex-bottom
 var dx=a*0.866,dy=a*0.5;sk=sk||C.navy;
 var T=pg(cx+','+(cy-a)+' '+(cx+dx)+','+(cy-a+dy)+' '+cx+','+(cy-a+2*dy)+' '+(cx-dx)+','+(cy-a+dy),fT||'#dbeafe',sk);
 var L=pg((cx-dx)+','+(cy-a+dy)+' '+cx+','+(cy-a+2*dy)+' '+cx+','+(cy+2*dy)+' '+(cx-dx)+','+(cy+dy),fL||'#93c5fd',sk);
 var R=pg(cx+','+(cy-a+2*dy)+' '+(cx+dx)+','+(cy-a+dy)+' '+(cx+dx)+','+(cy+dy)+' '+cx+','+(cy+2*dy),fR||'#3b82f6',sk);
 return T+L+R;}
function key(course,not){var h=not?74:52,y=262-h;var o=rc(10,y,380,h-8,'#f8fafc',C.line,{r:10,w:1});
 var cy=y+22;o+=ci(30,cy-4,9,C.green)+'<path d="M25.5 '+(cy-4)+' l3.2 3.4 l6 -7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
 var cl=String(course).split('\n');o+=tx(46,cy,cl.join('\n'),{a:'start',s:13,w:800,c:C.navy});
 if(not){var ny=cy+cl.length*16+ (cl.length>1?2:4);o+=ci(30,ny-4,9,C.red)+'<path d="M26 '+(ny-8)+' l8 8 M34 '+(ny-8)+' l-8 8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'+tx(46,ny,not,{a:'start',s:13,w:600,c:C.slate});}
 return o;}
function wrapTxt(s,max){var out=[],cur='';String(s).replace(/\n/g,' ').split(' ').forEach(function(w){if((cur+' '+w).trim().length>max&&cur){out.push(cur);cur=w;}else cur=(cur+' '+w).trim();});if(cur)out.push(cur);return out;}
function frame(title,body,course,not){var cl=wrapTxt(course,46),nl=not?wrapTxt(not,48):[],isInfo=nl.length&&!/^(Not|Never)\b/.test(not);
 var kh=14+cl.length*17+(nl.length?nl.length*17+6:0)+10;var y=284-kh,o=rc(10,y,380,kh-4,'#f8fafc',C.line,{r:10,w:1});var cy=y+24;
 (function(){var mb=-1,mt=999,re=/<text x="[^"]*" y="([\d.]+)" text-anchor="[^"]*" font-size="([\d.]+)"/g,m;
  while((m=re.exec(body))){var ty=+m[1],sz=+m[2];mb=Math.max(mb,ty+sz*0.28);mt=Math.min(mt,ty-sz*0.85);}
  var lim=y-4;if(mb>lim){var s=mb-lim,room=Math.max(0,mt-50),t=Math.min(s,room);var inner=t>0?'<g transform="translate(0 '+(-t)+')">'+body+'</g>':body;
   var mb2=mb-t;if(mb2>lim){var k=Math.max(0.7,(lim-50)/(mb2-50));inner='<g transform="translate(200 50) scale('+k.toFixed(3)+') translate(-200 -50)">'+inner+'</g>';}
   body=inner;}})();
 o+=ci(30,cy-4,9,C.green)+'<path d="M25.5 '+(cy-4)+' l3.2 3.4 l6 -7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+tx(46,cy,cl.join('\n'),{a:'start',s:13,w:800});
 if(nl.length){var ny=cy+cl.length*16+8+(cl.length-1);
  if(isInfo)o+=ci(30,ny-4,9,C.blue)+tx(30,ny,'i',{s:13,w:900,c:'#fff'});
  else o+=ci(30,ny-4,9,C.red)+'<path d="M26 '+(ny-8)+' l8 8 M34 '+(ny-8)+' l-8 8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>';
  o+=tx(46,ny,nl.join('\n'),{a:'start',s:13,w:600,c:C.slate});}
 return '<svg viewBox="0 0 400 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+esc(title+'. '+course.replace(/\n/g,' ')+(not?' '+not:''))+'" font-family="'+FF+'">'+rc(1,1,398,288,'#fff',C.line,{r:14,w:1.5})+'<path d="M1 15 a14 14 0 0 1 14 -14 h370 a14 14 0 0 1 14 14 v28 h-398 z" fill="'+C.pale+'"/>'+tx(18,30,title,{a:'start',s:17,w:800,c:C.navy,ls:0.4})+body+o+'</svg>';}
function capBlock(course,not){var cl=wrapTxt(course,46),nl=not?wrapTxt(not,48):[],isInfo=nl.length&&!/^(Not|Never)\b/.test(not);
 var kh=14+cl.length*17+(nl.length?nl.length*17+6:0)+10;var y=284-kh,o=rc(10,y,380,kh-4,'#f8fafc',C.line,{r:10,w:1});var cy=y+24;
 o+=ci(30,cy-4,9,C.green)+'<path d="M25.5 '+(cy-4)+' l3.2 3.4 l6 -7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+tx(46,cy,cl.join('\n'),{a:'start',s:13,w:800});
 if(nl.length){var ny=cy+cl.length*16+8+(cl.length-1);
  if(isInfo)o+=ci(30,ny-4,9,C.blue)+tx(30,ny,'i',{s:13,w:900,c:'#fff'});
  else o+=ci(30,ny-4,9,C.red)+'<path d="M26 '+(ny-8)+' l8 8 M34 '+(ny-8)+' l-8 8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>';
  o+=tx(46,ny,nl.join('\n'),{a:'start',s:13,w:600,c:C.slate});}
 return o;}
function grad(id,a,b,horiz){return '<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="'+(horiz===false?0:1)+'" y2="'+(horiz===false?1:0)+'"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>';}
function pat(id,c){return '<defs><pattern id="'+id+'" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="'+(c||C.navy)+'" stroke-width="1.3"/></pattern></defs>';}
function cub(ox,oy,a,b,h,fT,fL,fR,sk){var u=[0.866,-0.5],v=[-0.866,-0.5];function p(i,j,k){return [ox+i*a*u[0]+j*b*v[0],oy+i*a*u[1]+j*b*v[1]-k*h];}
 function S(P){return P.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' ');}sk=sk||C.navy;
 return pg(S([p(0,0,1),p(1,0,1),p(1,1,1),p(0,1,1)]),fT||'#e9d5b0',sk,1.4)+pg(S([p(0,1,0),p(0,0,0),p(0,0,1),p(0,1,1)]),fL||'#c9a66b',sk,1.4)+pg(S([p(0,0,0),p(1,0,0),p(1,0,1),p(0,0,1)]),fR||'#b08850',sk,1.4);}
function sdef(subj,names,fn){names.forEach(function(n){window.V2.map[subj.toLowerCase()+'|'+n.toLowerCase()]=fn;});}
window.V2={capBlock:capBlock,cub:cub,sdef:sdef,C:C,FF:FF,esc:esc,tx:tx,ln:ln,rc:rc,pg:pg,ci:ci,ar:ar,dar:dar,tl:tl,box:box,frame:frame,grad:grad,pat:pat,map:{},nid:function(p){return p+(++uid);},def:function(names,fn){names.forEach(function(n){window.V2.map[n.toLowerCase()]=fn;});}};
})();
