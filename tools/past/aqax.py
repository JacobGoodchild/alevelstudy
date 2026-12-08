"""Extract question list from an AQA A-level paper (numbers like '0 2 . 1').
Usage: python3 aqax.py QP.pdf MS.pdf|-   -> JSON lines {q, marks, qp_page, ms_page}"""
import re, subprocess, sys, json
def pages(p): return subprocess.run(['pdftotext','-layout',p,'-'],capture_output=True,text=True).stdout.split('\f')
qp=pages(sys.argv[1]); ms=pages(sys.argv[2]) if sys.argv[2]!='-' else []
SUB=re.compile(r'^\s{0,4}(\d) ?(\d)(?: ?\. ?(\d{1,2}))?(?:\s|$)')
MK=re.compile(r'\[(\d{1,2}) marks?\]')
qs={}; cur=None
for i,pg in enumerate(qp):
    for line in pg.split('\n'):
        m=SUB.match(line)
        if m:
            n=int(m.group(1)+m.group(2))
            if (cur is None and n==1) or (cur is not None and n in (cur, cur+1)):
                cur=n; qs.setdefault(n,{'q':n,'marks':0,'qp_page':i+1})
        if cur:
            for mk in MK.findall(line): qs[cur]['marks']+=int(mk)
MSR=re.compile(r'^\s{0,6}(\d)\s?(\d)(?:\s{1,6}\d{1,2})?\s{2,}\S.*(AO\d|[Mm]arks?)')
first={}
for i,pg in enumerate(ms):
    if i<3: continue
    for line in pg.split('\n'):
        m=MSR.match(line)
        if m: first.setdefault(int(m.group(1)+m.group(2)),i+1)
prev=None
for n,d in sorted(qs.items()):
    d['ms_page']=first.get(n) or prev; prev=d['ms_page']
    print(json.dumps(d))
