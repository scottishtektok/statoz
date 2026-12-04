import json,asyncio
from playwright.sync_api import sync_playwright
names="hue saturation tint shade margin widow orphan hierarchy;crop marks;registration mark;folio;reverse text;alignment;contrast;proximity;white space;pixel;raster graphic;vector graphic;cutting plane;elevation;plan;end elevation;isometric view;oblique view;one-point perspective;two-point perspective;chamfer;fillet;extrude;revolve;loft;sweep;mirror;shell;linear array;radial array;radius;tangent;hatching;centre line;hidden detail line;dimension line;exploded view;thumbnail;serif;sans serif;baseline;drop cap;pull quote;line weight;justification;line spacing;complementary colours;analogous colours;development;bleed".replace(' ;',';')
L=[x for x in names.replace('hue saturation tint shade margin widow orphan hierarchy','hue;saturation;tint;shade;margin;widow;orphan;hierarchy').split(';')]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1500,'height':900})
    pg.goto('file:///mnt/user-data/outputs/index.html')
    html=pg.evaluate("n=>n.map(t=>'<div style=\"width:360px;display:inline-block\">'+(window.getTermVisualSvg({subject:'Graphic Communication',term:t})||'<p>MISSING '+t+'</p>')+'</div>').join('')",L)
    pg.set_content('<body style="margin:0;background:#fff">'+html+'</body>')
    pg.screenshot(path='/tmp/sheet.png',full_page=True)
    print(len(L),'rendered')
