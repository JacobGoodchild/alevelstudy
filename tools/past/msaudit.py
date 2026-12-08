"""Check that each question's mark-scheme page actually shows that question number.
python3 -I msaudit.py <subject> <papers.json> <pdf dir>"""
import json,subprocess,re,sys,os,glob
subj,cfg,D=sys.argv[1:4]
P=json.load(open(cfg))['papers']
bad=tot=0
FIX={}
for pid in sorted(P):
    f=os.path.join(subj,'extracted',pid+'.jsonl')
    if not os.path.exists(f) or P[pid].get('msLabel'): continue
    msf=D+P[pid]['ms'].split('/')[-1]
    if not os.path.exists(msf): msf=D+P[pid]['ms'].split('/')[-1].lower()
    if not os.path.exists(msf): print('no ms pdf',pid); continue
    pages=subprocess.run(['pdftotext','-layout',msf,'-'],capture_output=True,text=True).stdout.split('\f')
    topics={int(l.split('|')[0]) for l in open(f'{subj}/topics/{pid}.txt') if l.strip() and not l.startswith('#')}
    prev=None
    for q in map(json.loads,open(f)):
        ms=q.get('ms') or prev; prev=ms
        if q['q'] not in topics: continue
        tot+=1
        if not ms or ms<P[pid].get('msFrom',0): ms=0
        if not ms: pg=''
        else: pg=None
        if pg is None: pg=pages[ms-1] if ms<=len(pages) else ''
        if not re.search(r'(?m)^\s{0,8}%d\s*(\.|\(|\s{2,}|$)'%q['q'],pg):
            # find first page that does
            lo=P[pid].get('msFrom',2)-1
            cand=[i+1 for i,p in enumerate(pages) if i>=max(lo,2) and re.search(r'(?m)^\s{0,8}%d\s*(\(|\s{2,})\S'%q['q'],p)]
            print(pid,q['q'],'page',ms,'-> candidates',cand[:4]); bad+=1
            if cand: FIX.setdefault(pid,{})[q['q']]=cand[0]
print(subj,'checked',tot,'suspect',bad)
if '--fix' in sys.argv and FIX:
    for pid,fx in FIX.items():
        f=os.path.join(subj,'extracted',pid+'.jsonl'); L=[json.loads(l) for l in open(f)]
        for q in L:
            if q['q'] in fx: q['ms']=fx[q['q']]
        open(f,'w').write(''.join(json.dumps(q)+'\n' for q in L))
    print('fixed',sum(len(v) for v in FIX.values()))
