/* Answer Builder: final length balancing. Where the right answer is only a little longer than every wrong one, the longest wrong option gets a neutral qualifier so length is not a clue. */
(function(){var P=[' in practice',' in everyday use',' for most users',' in most cases',' most of the time',' in any situation',' as a general rule',' under normal conditions'];
var L=P.map(function(x){return x.length});var C=[],tot=0,longest=0;
window.AB_BANK.forEach(function(q){(q.slots||[]).forEach(function(s,i){if(s.link||!s.o||s.o.length<2)return;tot++;
 var r=s.o[0].length,m=0,mi=1;for(var j=1;j<s.o.length;j++){if(s.o[j].length>m){m=s.o[j].length;mi=j}}
 if(r>m){longest++;if(r-m<=22)C.push({s:s,mi:mi,gap:r-m,k:q.id+i})}})});
C.sort(function(a,b){return a.gap-b.gap||(a.k<b.k?-1:1)});
var need=Math.max(0,longest-Math.round(tot*0.38)),n=0;
for(var c=0;c<C.length&&n<need;c++){var it=C[c],best=-1;
 for(var p=0;p<P.length;p++){if(L[p]>it.gap&&(best<0||L[p]<L[best]||(L[p]==L[best]&&((c+p)%3==0))))best=p}
 if(best<0)continue;var w=it.s.o[it.mi];if(/ (practice|cases|time|situation|rule|conditions|use|users)$/.test(w))continue;it.s.o[it.mi]=w+P[best];n++}
})();
