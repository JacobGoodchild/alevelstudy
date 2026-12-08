import json,subprocess,re,sys,os
subj,cfgf,D=sys.argv[1],sys.argv[2],sys.argv[3]
os.chdir('/home/user/alevelstudy/tools/past')
P=json.load(open(cfgf))['papers']
for pid in sys.argv[4:]:
    pages=subprocess.run(['pdftotext','-layout',D+P[pid]['qp'].split('/')[-1],'-'],capture_output=True,text=True).stdout.split('\f')
    Q={json.loads(x)['q']:json.loads(x) for x in open(f'{subj}/extracted/{pid}.jsonl')}
    full='\n'.join(pages)
    starts={}
    for n in Q:
        off=sum(len(p)+1 for p in pages[:Q[n]['page']-1])
        m=re.compile(r'^ {0,3}%d\.?(\s+.*|)$'%n,re.M).search(full,off)
        starts[n]=m.start() if m else off
    for l in open(f'{subj}/topics/{pid}.txt'):
        if not l.strip() or l.startswith('#'): continue
        n=int(l.split('|')[0]); a=starts[n]; b=starts.get(n+1, a+2500)
        seg=re.sub(r'\s+',' ',full[a:b]); seg=re.sub(r'© OCR.{0,40}?(Turn over|$)',' ',seg)
        print(f'== {pid} {l.strip()[:130]}\n   {seg[:420]}')
