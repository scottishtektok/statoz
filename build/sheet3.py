import sys
from playwright.sync_api import sync_playwright
subj=sys.argv[1]; tag=sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1300,'height':900})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///mnt/user-data/outputs/index.html')
    names=pg.evaluate("s=>{const seen=new Set(),out=[];for(const k of Object.keys(window.V2.map)){if(!k.startsWith(s.toLowerCase()+'|'))continue;const f=window.V2.map[k];if(!seen.has(f)){seen.add(f);out.push(k.split('|')[1])}}return out}",subj)
    # map back to proper-case term: take from vocab
    terms=pg.evaluate("([s,n])=>n.map(x=>{const r=window.vocabularyData.find(v=>v.subject===s&&v.term.toLowerCase()===x);return r.term})",[subj,names])
    print(len(terms),'diagrams')
    for i in range(0,len(terms),12):
        chunk=terms[i:i+12]
        html=pg.evaluate("([s,n])=>n.map(t=>'<div style=\"width:420px;display:inline-block;margin:6px\">'+window.getTermVisualSvg({subject:s,term:t})+'</div>').join('')",[subj,chunk])
        pg.set_content('<body style="margin:0;background:#e5e7eb">'+html+'</body>')
        pg.screenshot(path=f'/tmp/{tag}_{i//12}.png',full_page=True)
    print(errs)
