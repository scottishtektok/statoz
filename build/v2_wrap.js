(function(){
function nz(s){return String(s).toLowerCase().replace(/[^a-z0-9]/g,'');}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
// Make the diagram heading match the term shown on the card.
function retitle(svg,term){
 var re=/<text x="18" y="30"([^>]*font-size="17"[^>]*)>([^<]*)<\/text>/,m=re.exec(svg);if(!m)return svg;
 var old=m[2].replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>'),t=String(term).trim();
 var a=nz(t),b=nz(old);if(!a||a===b)return svg;
 var head=t.toUpperCase();
 if(head.length>30)head=head.replace(/\s*\([^)]*\)\s*$/,'');
 var related=!(b.indexOf(a)>-1||a.indexOf(b)>-1);
 var attrs=m[1].replace(/\s*textLength="[^"]*"/,'');
 var est=head.length*17*0.72+head.length*0.4;
 var extra=est>360?' textLength="360" lengthAdjust="spacingAndGlyphs"':'';
 var ty=related?27:30;
 var out='<text x="18" y="'+ty+'"'+attrs+extra+'>'+esc(head)+'</text>';
 if(related){var cap='Diagram: '+old;if(cap.length>52)cap=cap.slice(0,51)+'…';
  out+='<text x="18" y="40" text-anchor="start" font-size="10" font-weight="700" fill="#64748b">'+esc(cap)+'</text>';}
 svg=svg.replace(re,function(){return out;});
 svg=svg.replace(/aria-label="[^"]*?\.\s/,'aria-label="'+esc(t)+'. ');
 return svg;}
(function(){var m=window.V2.map;if(m['cad library']){m['library component']=m['cad library'];m['stock component']=m['cad library'];m['graphic communication|library component']=m['cad library'];m['graphic communication|stock component']=m['cad library'];}})();
var HOLD={'graphic communication|orientate':1,'graphic communication|orientate':1,'graphic communication|graphic type':1,'graphic communication|graphic form':1,'graphic communication|graphic media':1,'graphic communication|visual':1,'graphic communication|visual impact':1,'graphic communication|visual enhancement':1,'graphic communication|file format':1,'graphic communication|housekeeping':1,'graphic communication|work environment':1,'graphic communication|workplace':1,'graphic communication|scene':1,'graphic communication|modelling feature':1,'graphic communication|information':1,'graphic communication|illustration':1,'engineering science|nand equivalent':1};
window.getTermVisualSvg=function(row){try{var k=(row.term||'').trim().toLowerCase();if(HOLD[(row.subject||'').toLowerCase()+'|'+k])return '';var f=window.V2.map[(row.subject||'').toLowerCase()+'|'+k]||(row.subject==='Graphic Communication'?window.V2.map[k]:null);if(f){var r=f();if(r){r=retitle(r,row.term);var tc=window.TERMCAP&&window.TERMCAP[(row.subject||'').toLowerCase()+'|'+k];if(tc){var ix=r.lastIndexOf('<rect x="10" y="');if(ix>0&&r.slice(ix,ix+160).indexOf('#f8fafc')>0)r=r.slice(0,ix)+window.V2.capBlock(tc[0],tc[1])+'</svg>';}return r;}}}catch(e){}
return '';};
window.extraVisualCount=Object.keys(window.V2.map).length;})();
