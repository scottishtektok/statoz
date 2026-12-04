var BANK=[];
var SUB={GC:'Graphic Communication',DM:'Design & Manufacture',ES:'Engineering Science',PM:'Practical Metalworking',PW:'Practical Woodworking'};
function _q(f,id,s,lv,cw,c,t,x){x.f=f;x.id=id;x.s=SUB[s];x.lv=lv;x.cw=cw;x.c=c;x.t=t;BANK.push(x);}
/* mc(id,sub,level,commandWord,concept,term,stem,[right,wrong,wrong,wrong],why)  - right answer FIRST */
function mc(id,s,lv,cw,c,t,q,o,w){_q('mc',id,s,lv,cw,c,t,{q:q,o:o,w:w});}
function sp(id,s,lv,cw,c,t,q,o,w){_q('spot',id,s,lv,cw,c,t,{q:q,o:o,w:w});}
function tf(id,s,lv,cw,c,t,q,a,w){_q('tf',id,s,lv,cw,c,t,{q:q,a:a,w:w});}
function od(id,s,lv,cw,c,t,q,set,odd,w){_q('odd',id,s,lv,cw,c,t,{q:q,set:set,odd:odd,w:w});}
function ord(id,s,lv,cw,c,t,q,steps,w){_q('order',id,s,lv,cw,c,t,{q:q,steps:steps,w:w});}
function bd(id,s,lv,cw,c,t,q,chunks,w){_q('build',id,s,lv,cw,c,t,{q:q,chunks:chunks,w:w});}
function mt(id,s,lv,cw,c,t,q,pairs,w){_q('match',id,s,lv,cw,c,t,{q:q,pairs:pairs,w:w});}
function nm(id,s,lv,cw,c,t,g){_q('num',id,s,lv,cw,c,t,{g:g});}
/* number helper: n(x) formats; dedupe is done by the engine */
function fx(x){return String(Math.round(x*1000)/1000);}
