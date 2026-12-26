import numpy as np,json
g=np.fromfile('/tmp/g.raw',np.uint8).reshape(-1,36*64)/255.; L=np.clip((g-.0627)/.8588,0,1)**2.2
n=len(L); ev=np.zeros(L.shape,np.int8); d=np.zeros(L.shape[1]); hi=L[0].copy(); lo=L[0].copy()
for i in range(1,n):
    x=L[i]; hi=np.maximum(hi,x); lo=np.minimum(lo,x)
    up=(x-lo>=.1)&(lo<.8)&(d<=0); dn=(hi-x>=.1)&(x<.8)&(d>=0)&~up
    ev[i][up]=1; ev[i][dn]=1; m=up|dn; d=np.where(up,1,np.where(dn,-1,d)); hi=np.where(m,x,hi); lo=np.where(m,x,lo)
c=np.cumsum(ev,0,dtype=np.int32); w=c[60:]-c[:-60]; cov=np.sort(w,1)[:,int(.75*w.shape[1])]
S=json.load(open('info.json'))['scenes']
print('max luminance changes/s over 25% area',cov.max()); 
for s in S:
    a=cov[int(s['r0']*60):int((s['r0']+s['rT'])*60)]
    if len(a) and a.max()>=4: print(s['id'],a.max())
