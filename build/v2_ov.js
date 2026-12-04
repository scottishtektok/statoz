(function(){
var g=window.getTermVisualSvg,reg={};
window.OV=function(subj,names,fn){names.forEach(function(n){reg[subj+'|'+n.toLowerCase()]=fn;});};
window.getTermVisualSvg=function(row){var s=g.apply(this,arguments);
 try{var f=reg[row.subject+'|'+String(row.term).toLowerCase()];if(window.OV_OFF&&window.OV_OFF[row.subject+'|'+String(row.term).toLowerCase()])f=null;
  if(f&&typeof s==='string'&&/<\/svg>\s*$/.test(s)){var x=f(row);if(x)s=s.replace(/<\/svg>\s*$/,x+'</svg>');}}catch(e){}
 return s;};
})();
