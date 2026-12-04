// Freeze an animated diagram at one moment: evaluates every SMIL animation at time T and writes the
// result as ordinary attributes, then removes the animation elements. Used for the static build.
(function(){
var NUM=/-?\d*\.?\d+(?:e[-+]?\d+)?/gi;
function secs(v,def){if(v==null||v==='')return def;v=String(v).trim();var m=/^(-?[\d.]+)(ms|s)?$/.exec(v);if(!m)return def;return parseFloat(m[1])*(m[2]==='ms'?0.001:1);}
function bez(x1,y1,x2,y2,x){ // cubic-bezier easing for keySplines
 var t=x,i,cx=3*x1,bx=3*(x2-x1)-cx,ax=1-cx-bx,cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
 for(i=0;i<12;i++){var xt=((ax*t+bx)*t+cx)*t-x,dx=(3*ax*t+2*bx)*t+cx;if(Math.abs(xt)<1e-6)break;if(Math.abs(dx)<1e-6)break;t-=xt/dx;}
 t=Math.max(0,Math.min(1,t));return ((ay*t+by)*t+cy)*t;}
function hex(s){var m=/^#([0-9a-f]{6})$/i.exec(String(s).trim());return m?[0,2,4].map(function(i){return parseInt(m[1].substr(i,2),16);}):null;}
function lerp(a,b,u){
 var ha=hex(a),hb=hex(b);if(ha&&hb)return '#'+ha.map(function(v,i){var x=Math.round(v+(hb[i]-v)*u).toString(16);return x.length<2?'0'+x:x;}).join('');
 var na=String(a).match(NUM),nb=String(b).match(NUM);
 if(na&&nb&&na.length===nb.length&&String(a).replace(NUM,'#')===String(b).replace(NUM,'#')){var k=0;return String(a).replace(NUM,function(){var v=parseFloat(na[k])+(parseFloat(nb[k])-parseFloat(na[k]))*u;k++;return String(Math.round(v*1000)/1000);});}
 return u<1?a:b;}
function parseList(s){return String(s||'').split(';').map(function(x){return x.trim();}).filter(function(x){return x!=='';});}
function evalAnim(el,T){
 var dur=secs(el.getAttribute('dur'),0);if(!(dur>0))return null;
 var begin=secs((el.getAttribute('begin')||'0').split(';')[0],0),t=T-begin;if(t<0)return null;
 var rc=el.getAttribute('repeatCount'),fill=el.getAttribute('fill');
 var reps=rc==='indefinite'?Infinity:(rc?parseFloat(rc):1);
 if(t>=dur*reps){if(fill==='freeze')t=dur*reps-1e-9;else return null;}
 var p=(t%dur)/dur;if(t>0&&t%dur===0&&t<dur*reps)p=0;
 var vals=parseList(el.getAttribute('values'));
 if(!vals.length){var f=el.getAttribute('from'),to=el.getAttribute('to');if(f!=null&&to!=null)vals=[f,to];else if(to!=null)vals=[to];}
 return {p:p,vals:vals,mode:el.getAttribute('calcMode')||'linear',kt:parseList(el.getAttribute('keyTimes')).map(parseFloat),ks:parseList(el.getAttribute('keySplines'))};}
function sample(a){var v=a.vals,n=v.length,p=a.p;if(!n)return null;if(n===1)return v[0];
 var kt=a.kt.length===n?a.kt:v.map(function(_,i){return a.mode==='discrete'?i/n:i/(n-1);});
 var i=0;for(var j=0;j<n;j++){if(kt[j]<=p+1e-12)i=j;}
 if(a.mode==='discrete')return v[i];
 if(i>=n-1)return v[n-1];
 var u=(p-kt[i])/((kt[i+1]-kt[i])||1);
 if(a.mode==='spline'&&a.ks[i]){var q=a.ks[i].split(/[\s,]+/).map(parseFloat);u=bez(q[0],q[1],q[2],q[3],u);}
 return lerp(v[i],v[i+1],u);}
function freeze(svgStr,T,doc){
 var d=new DOMParser().parseFromString(svgStr,'image/svg+xml');
 if(d.getElementsByTagName('parsererror').length)return svgStr.replace(/<animate(Transform|Motion)?\b[^>]*\/>/g,'');
 var root=d.documentElement,list=Array.prototype.slice.call(root.querySelectorAll('animate,animateTransform,animateMotion,set'));
 var host=null;
 list.forEach(function(el){
  var par=el.parentNode,name=el.localName,a;
  if(name==='set'){var tb=secs(el.getAttribute('begin'),0);if(T>=tb&&el.getAttribute('to')!=null)par.setAttribute(el.getAttribute('attributeName'),el.getAttribute('to'));return;}
  a=evalAnim(el,T);if(!a)return;
  if(name==='animate'){var v=sample(a);if(v!=null)par.setAttribute(el.getAttribute('attributeName'),v);}
  else if(name==='animateTransform'){var v2=sample(a);if(v2!=null){var ty=el.getAttribute('type'),s=v2.replace(/,/g,' ');
    var tr=ty+'('+s+')',base=el.getAttribute('additive')==='sum'?(par.getAttribute('transform')||''):'';par.setAttribute('transform',(base+' '+tr).trim());}}
  else if(name==='animateMotion'){
   var pd=el.getAttribute('path');if(!pd)return;
   var kp=parseList(el.getAttribute('keyPoints')).map(parseFloat),kt=parseList(el.getAttribute('keyTimes')).map(parseFloat),f=a.p;
   if(kp.length&&kp.length===kt.length){var i=0;for(var j=0;j<kt.length;j++)if(kt[j]<=a.p+1e-12)i=j;if(i>=kt.length-1)f=kp[kp.length-1];else{var u=(a.p-kt[i])/((kt[i+1]-kt[i])||1);if(a.mode==='spline'&&a.ks[i]){var q=a.ks[i].split(/[\s,]+/).map(parseFloat);u=bez(q[0],q[1],q[2],q[3],u);}f=kp[i]+(kp[i+1]-kp[i])*u;}}
   if(!host){host=document.createElementNS('http://www.w3.org/2000/svg','svg');host.setAttribute('width','0');host.setAttribute('height','0');host.style.cssText='position:absolute;left:-9999px;top:-9999px';document.body.appendChild(host);}
   var pe=document.createElementNS('http://www.w3.org/2000/svg','path');pe.setAttribute('d',pd);host.appendChild(pe);
   var L=pe.getTotalLength(),at=Math.max(0,Math.min(1,f))*L,pt=pe.getPointAtLength(at),rot='';
   if(el.getAttribute('rotate')==='auto'){var q=pe.getPointAtLength(Math.min(L,at+0.5)),q0=pe.getPointAtLength(Math.max(0,at-0.5));rot=' rotate('+(Math.atan2(q.y-q0.y,q.x-q0.x)*180/Math.PI).toFixed(2)+')';}
   host.removeChild(pe);
   par.setAttribute('transform',((par.getAttribute('transform')||'')+' translate('+pt.x.toFixed(2)+' '+pt.y.toFixed(2)+')'+rot).trim());}
 });
 if(host)document.body.removeChild(host);
 list.forEach(function(el){if(el.parentNode)el.parentNode.removeChild(el);});
 return new XMLSerializer().serializeToString(root);}
window.V2_freeze=freeze;
// longest animation cycle in a diagram (seconds)
window.V2_cycle=function(svgStr){var m,re=/<animate(?:Transform|Motion)?\b[^>]*?\bdur="([\d.]+)s"/g,mx=0;while((m=re.exec(svgStr)))mx=Math.max(mx,parseFloat(m[1]));return mx;};
})();
