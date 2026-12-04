import asyncio,sys
from playwright.async_api import async_playwright
import os
F='file://'+os.environ['STATOZ_FILE']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1200,'height':900})
        errs=[];reqs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.on('request',lambda r: reqs.append(r.url) if r.url.startswith('http') else None)
        await pg.goto(F);await pg.wait_for_timeout(700)
        for term in ['Tint','Section','Registration mark','Orphan']:
            await pg.fill('#searchInput',term);await pg.wait_for_timeout(350)
            n=await pg.locator('#terms article').count();found=False
            for k in range(n):
                c=pg.locator('#terms article').nth(k)
                lines=[x.strip().lower() for x in (await c.inner_text()).split('\n')]
                if term.lower() in lines:
                    txt=await c.inner_text()
                    print(term,'| simple block:', 'in simple words' in txt.lower(), '| also:', 'also:' in txt.lower(), '| flagged:', 'different meaning' in txt.lower())
                    if term in('Section','Tint'): await c.screenshot(path=f'/tmp/shot_{term}.png')
                    found=True;break
            if not found: print(term,'NOT FOUND')
        print('errors',errs,'external requests',reqs)
        await b.close()
asyncio.run(main())
