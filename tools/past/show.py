import sys,json,re
for f in sys.argv[1:]:
    print('##',f.split('/')[-1][:-6])
    for l in open(f):
        q=json.loads(l); t=re.sub(r'(© OCR|© WJEC CBAC Ltd)[^A-Za-z]*(Turn over)?','',q['text']); t=re.sub(r'^\d+\s*','',t)
        print(q['q'],q['marks'],t[:175])
