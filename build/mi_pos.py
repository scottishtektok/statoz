import re,statistics,pdfplumber
ROM=re.compile(r'^\((?:i{1,3}|iv|v|vi{1,3}|ix|x)\)$')
LET=re.compile(r'^\([a-z]\)$')
def lines_of(page):
    ws=page.extract_words(keep_blank_chars=False,use_text_flow=False)
    rows={}
    for w in ws:
        rows.setdefault(round(w['top']/3),[]).append(w)
    out=[]
    for k in sorted(rows):
        r=sorted(rows[k],key=lambda w:w['x0']);out.append((min(w['top'] for w in r),r))
    return out
def parse_pos(pdf_path):
    idx={}
    with pdfplumber.open(pdf_path) as pdf:
        allL=[]
        for pi,pg in enumerate(pdf.pages,1):
            H=float(pg.height)
            for top,r in lines_of(pg): allL.append((pi,H,top,r))
        # column positions from unambiguous tokens in the left 40% of the page
        xl=[];xr=[]
        for pi,H,top,r in allL:
            for w in r:
                if w['x0']>260: continue
                t=w['text']
                if LET.match(t) and t[1] not in 'ivx': xl.append(w['x0'])
                if re.match(r'^\((?:ii|iii|iv|vi|vii|viii|ix)\)$',t): xr.append(w['x0'])
        if not xl: return idx
        XL=statistics.median(xl); XR=statistics.median(xr) if xr else XL+34
        mid=(XL+XR)/2
        q=a=None
        for pi,H,top,r in allL:
            for w in r:
                if w['x0']>mid+60: break
                t=w['text']
                if re.match(r'^\d{1,2}\.$',t) and w['x0']<XL-8:
                    q=t[:-1];a=None;idx.setdefault(q,(pi,top))
                elif q and (LET.match(t) or ROM.match(t)):
                    tok=t[1:-1]
                    if abs(w['x0']-XL)<abs(w['x0']-XR) and w['x0']<mid:
                        if re.fullmatch('[a-z]',tok): a=tok;idx.setdefault(q+a,(pi,top))
                    elif w['x0']>=mid-4 and a and w['x0']<mid+60:
                        idx.setdefault(q+a+tok,(pi,top))
    return idx
