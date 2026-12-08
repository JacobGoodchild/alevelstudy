# usage: python3 -I qx.py QP.pdf MS.pdf  -> JSON lines: q, marks, page, mspage, snippet
import sys,re,subprocess,json,os
def pages(pdf):
    t=subprocess.run(['pdftotext','-layout',pdf,'-'],capture_output=True,text=True).stdout
    return t.split('\f')
qp,ms=sys.argv[1],sys.argv[2]
P=pages(qp); M=pages(ms) if ms!='-' else []
qs=[]; cur=None; started=False
for i,pg in enumerate(P,1):
    for line in pg.split('\n'):
        if not started and (re.match(r'^\s{0,3}1\.?\s+\S' if not os.environ.get('BARE1') else r'^\s{0,3}1\.?(\s+\S.*)?$',line) or re.search(r'Section A\b',line,re.I)): started=True
        if not started: continue
        if re.search(r'END OF (QUESTION )?PAPER',line): started=False; break
        m=re.match(r'^ {0,3}(\d{1,2})\.?(\s+.*|)$',line)
        if m and int(m.group(1))==(len(qs)+1):
            cur={'q':int(m.group(1)),'marks':0,'page':i,'text':''}; qs.append(cur)
        if cur:
            for mk in re.findall(r'\[(\d{1,2})(?: ?QER)?\]',line): cur['marks']+=int(mk)
            if len(cur['text'])<400: cur['text']+=' '+re.sub(r'\[\d+\]|\s+',' ',line).strip()
# mark scheme pages: rows like "  9       (a)   ...  M1" ; take first page where q starts a row
def rowpage(qn,start):
    for j in range(start,len(M)+1):
        for line in M[j-1].split('\n'):
            m=re.match(r'^\s{0,5}(\d{1,2})\s{2,}(\S.*)$',line)
            if m and int(m.group(1))==qn and (re.search(r'\b[MBAE]\d\b|^\((a|i)\)|DR|\(a\)',m.group(2))):
                return j
    return None
last=3
for q in qs:
    f=rowpage(q['q'],last)
    q['ms']=f
    if f: last=f
for q in qs:
    q['text']=re.sub(r'\s+',' ',q['text']).strip()
    print(json.dumps(q))
