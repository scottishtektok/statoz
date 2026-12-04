import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1300,'height':900},device_scale_factor=1)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///mnt/user-data/outputs/index.html')
    names=pg.evaluate("()=>{const seen=new Set(),out=[];for(const k of Object.keys(window.V2.map)){const f=window.V2.map[k];if(!seen.has(f)){seen.add(f);out.push(k)}}return out}")
    print(len(names),'diagrams');open('/tmp/names.txt','w').write('\n'.join(names))
    for i in range(0,len(names),12):
        chunk=names[i:i+12]
        html=pg.evaluate("n=>n.map(t=>'<div style=\"width:420px;display:inline-block;margin:6px\">'+window.getTermVisualSvg({subject:'Graphic Communication',term:t})+'</div>').join('')",chunk)
        pg.set_content('<body style="margin:0;background:#e5e7eb">'+html+'</body>')
        pg.screenshot(path=f'/tmp/v2_{i//12}.png',full_page=True)
    print(errs)
