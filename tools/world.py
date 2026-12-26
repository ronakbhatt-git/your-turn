# World life expectancy, estimated year by year 1816-1950: Gapminder country series weighted by population, scaled to Our World in Data's world estimates
import csv,json,collections,pathlib,numpy as np
DATA=pathlib.Path(__file__).resolve().parent.parent/'data'
def rd(f,k):
    d=collections.defaultdict(dict)
    for r in csv.DictReader(open(DATA/f)):
        if r[k]: d[r['geo']][int(r['time'])]=float(r[k])
    return d
P=rd('pop.csv','total_population_with_projections'); L=rd('gm.csv','life_expectancy_at_birth')
Y=np.arange(1816,1951); num=0; den=0; n=0
for g in P:
    if g not in L or len(L[g])<100: continue
    py,ly=sorted(P[g]),sorted(L[g])
    p=np.interp(Y,py,[P[g][y] for y in py]); l=np.interp(Y,ly,[L[g][y] for y in ly]); num=num+p*l; den=den+p; n+=1
raw=num/den; A=[(1820,29),(1850,29.3),(1870,29.7),(1900,32),(1913,34.1),(1950,46.3944)]
corr=np.interp(Y,[a for a,_ in A],[v/raw[a-1816] for a,v in A]); est=raw*corr
print(n,(den[-1]/1e9).round(2),corr[[4,34,54,84,97,134]].round(3))
for a in range(0,135,10): print(1816+a,est[a:a+10].round(1))
json.dump(est.round(2).tolist(),open(DATA/'world_est.json','w'))
