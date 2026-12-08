import sys
f,new=sys.argv[1],{}
for l in sys.stdin.read().strip().split('\n'):
    new[l.split('|')[0]]=l
out=[]
for l in open(f,encoding='utf8'):
    k=l.split('|')[0]
    if k in new:
        old=l.rstrip('\n').split('|'); nl=new.pop(k).split('|')
        if len(old)>3 and len(nl)==3: nl.append(old[3])   # keep marks override
        l='|'.join(nl)+'\n'
    out.append(l)
assert not new, new
open(f,'w',encoding='utf8').write(''.join(out))
