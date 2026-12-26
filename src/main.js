const ORD='day half flat pass cunei pyr indus athens proof paper dome arya zero baghdad algebra optics song travel press galileo newton steam equal burstA bulb flight burstB moon wheat burstD pox burstC binary ai remember rise kids recap globe tip end'.split(' ');S.sort((a,b)=>ORD.indexOf(a.id)-ORD.indexOf(b.id));for(let i=S.length-1;i>=0;i--)if(!ORD.includes(S[i].id))S.splice(i,1);
/* Timed to two music tracks. Part 1, Queen of Arenas: 100 BPM, first beat at 0.05 s, bars of 2.4 s. Part 2, Line Continues: 84 BPM, laid in at J, downbeat at 6.20 s of the track. */
const J=168.25,B1=k=>.05+2.4*k,B2=n=>J+6.2+n*60/84;
const LEN={day:3,half:4,flat:3,pass:2,cunei:2,pyr:2,indus:2,athens:2,proof:2,paper:2,dome:2,arya:2,zero:2,baghdad:2,algebra:2,optics:2,song:2,travel:2,press:1.5,galileo:1.5,newton:1.5,steam:1.5,equal:2,burstA:2,bulb:1,flight:1,burstB:3,moon:2,wheat:1.5,burstD:1.5,pox:1.5,burstC:4.5,binary:2,ai:2}; // bars of part 1
const PT2={remember:null,rise:0,kids:36,recap:50,globe:54,tip:62,end:76},FIN=J+72.2; // beats after the first downbeat of part 2
let T0=0,k0=0;for(const s of S){s.t0=T0;s.T=s.bars*BAR;T0+=s.T;if(s.id in LEN){s.r0=k0?B1(k0):0;k0+=LEN[s.id]}else s.r0=s.id=='remember'?B1(k0):B2(PT2[s.id])}
S.forEach((s,i)=>{s.rT=(S[i+1]?S[i+1].r0:FIN)-s.r0});const DUR=FIN;
/* each hit inside a scene is moved to the nearest beat */
const FIX={tip:[[2,2.143],[4,4.286],[6.5,7.143]],end:[[4.5,5.714]],kids:[[1,1.429],[2.75,3.571],[4.5,5.714],[6.4,7.857]]};
for(const s of S){const g=s.id in LEN?.6:60/84,o=s.id in LEN?B1(0):B2(0);let K=[];if(FIX[s.id])K=FIX[s.id].map(([u,r])=>[u,r]);else if(!s.cards&&!['rise','recap'].includes(s.id)){const U=[...new Set([...(s.imp||[]).map(b=>b*B),...(s.pops||[]),...(s.txt?.lines||[]).filter(l=>l.key).map(l=>l.at*B)])].filter(u=>u>.3).sort((a,b)=>a-b);let last=0;for(const u of U){let r=o+Math.round((s.r0+u*s.rT/s.T-o)/g)*g-s.r0;if(r<=last+.2)r=last+g;if(r<s.rT-.25){K.push([u,r]);last=r}}}
 s.W=[[0,0],...K,[s.T,s.rT]]}
const tau=(s,r)=>{let i=0;while(i<s.W.length-2&&r>=s.W[i+1][1])i++;const[a,p]=s.W[i],[b,q]=s.W[i+1];return a+(b-a)*(r-p)/(q-p)},real=(s,u)=>{let i=0;while(i<s.W.length-2&&u>=s.W[i+1][0])i++;const[a,p]=s.W[i],[b,q]=s.W[i+1];return p+(q-p)*(u-a)/(b-a)};
const hist=S.filter(s=>!s.nohud);
function hud(c,sc,t){const i=hist.indexOf(sc);if(i<0)return;const dark=sc.pal.dark,p=sc.pal,k=dark?'#ffb545':p.key=='#fff1d6'?'#17100d':p.key;c._dark=dark;
 const a=ss(0,.25,t);const wr=(s,x,y,f,al)=>{if(sc.txt.halo){c.font=f;c.textAlign=al;c.strokeStyle=sc.txt.halo;c.lineWidth=9;c.strokeText(s,x,y)}txt(c,s,x,y,f,p.ink,al)};c.globalAlpha=a;if(sc.id=='athens'){c.fillStyle=rgba(p.bg,.9);c.fillRect(0,922,W,158);c.strokeStyle='#17100d';c.lineWidth=1.6;line(c,0,922,W,922);line(c,0,928,W,928);}
 if(!sc.cards){const Y=sc.yr?''+sc.yr(t):sc.yl,tp=sc.yr?(t-sc.pops.filter(q=>q<=t).pop()):t-.12,z=tp<0?1.5:lerp(1.5,1,eo5(tp/.35));c.globalAlpha=sc.yr?1:cl(tp/.12);c.save();c.translate(128,1034);c.scale(z,z);let fs=116;c.font=DISP(fs);const w=c.measureText(Y).width;if(w>620){fs*=620/w}c.font=DISP(fs);c.textAlign='left';c.textBaseline='alphabetic';c.lineJoin='round';c.strokeStyle=rgba(p.bg,sc.id=='athens'?0:.8);c.lineWidth=16;c.strokeText(Y,0,0);c.fillStyle=p.key;c.fillText(Y,0,0);const yw=c.measureText(Y).width;c.restore();c.globalAlpha=a;
  if(sc.nm){const f=typeof sc.nm=='function',N=f?sc.nm(t):sc.nm;let t1=.3;if(f){t1=t;while(t1>0&&sc.nm(t1)==N)t1-=1/60;t1=Math.max(t1,.1)}const q=(t-t1)/.3;c.globalAlpha=cl(q*2);let ns=96;c.font=DISP(ns);const mx=1626-yw,nw=c.measureText(N).width;if(nw>mx)ns*=mx/nw;c.font=DISP(ns);c.textAlign='right';c.lineJoin='round';c.strokeStyle=rgba(p.bg,sc.id=='athens'?0:.85);c.lineWidth=16;const X=1806+(1-eo(q))*90;c.strokeText(N,X,1034);c.fillStyle=p.ink;c.fillText(N,X,1034);c.globalAlpha=a}}wr(sc.pl,130,78,MONO(30),'left');
 const c1=clk(sc.year),c0=i?clk(hist[i-1].year):86400*(1-40000/300000),cs=sc.id=='ai'?Math.min(86399,lerp(86398,86399.5,eo(t/.7))):sc.id=='binary'?Math.min(86398,lerp(c0,86398,eo((t-.1)/.7))):lerp(sc.yr?clk(sc.yr(Math.max(0,t-.5))):c0,sc.yr?clk(sc.yr(t)):c1,eo((t-.1)/.7));c.fillStyle=rgba(p.bg,.82);c.beginPath();c.roundRect(1452,32,362,66,14);c.fill();txt(c,clkS(cs),1794,82,MONO(46),p.ink,'right');c.globalAlpha=1}
function drawScene(c,sc,t,opt={}){c._dark=sc.pal.dark;c.save();if(sc.bgf)sc.bgf(c,t);else paper(c,sc.pal.bg,sc.pal.dark);
 const z=1+.018*t/sc.T*(sc.zoom??1);c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-W/2,-H/2);sc.art(c,t,sc.T);c.restore();if(!opt.notext){titles(c,sc,t)}c.restore()}
const at=t=>{for(const s of S)if(t<s.r0+s.rT-1e-6)return s;return S[S.length-1]};
const TR=['whip','iris','flash','push'];const _o=mk(W,H),_oc=_o.getContext('2d');
function frame(n){const t=n/60,sc=at(t),u=Math.min(sc.T-1e-4,tau(sc,t-sc.r0)),c=M,i=S.indexOf(sc);c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.shadowColor='transparent';c.filter='none';
 let sh=0;for(const b of sc.imp||[]){const d=u-b*B;if(d>=0&&d<.35)sh=Math.max(sh,(1-d/.35)**2)}
 const kt=(sc.txt?.lines||[]).filter(l=>l.key).map(l=>l.at);for(const b of kt){const d=u-b*B;if(d>=0&&d<.2)sh=Math.max(sh,.35*(1-d/.2))}
 c.save();if(sh)c.translate(Math.sin(n*2.3)*sh*16,Math.cos(n*3.1)*sh*12),c.translate(W/2,H/2),c.scale(1+sh*.025,1+sh*.025),c.translate(-W/2,-H/2);
 drawScene(c,sc,u);c.restore();
 for(const b of sc.imp||[]){speed(c,sc.ix||960,sc.iy||540,(u-b*B)/.4,sc.pal.dark?'#ffe2ad':sc.pal.ink,80,i)}
 hud(c,sc,u);
 if(sc.pal.dark)bloom(sc.bloom??.55);
 const tr=sc.tr??(i?TR[i%4]:'none'),D=.27;if(u<D&&i&&!(window.PREV&&PREV[sc.id]===0)){const p=u/D,PV=(window.PREV||{})[sc.id],prev=PV?S.find(s=>s.id==PV[0]):S[i-1],pt=PV&&PV[1]||prev.T-.001;const pv=()=>{_oc.setTransform(1,0,0,1,0,0);_oc.globalAlpha=1;drawScene(_oc,prev,pt);hud(_oc,prev,pt)};
  if(tr=='whip'||tr=='push'){const e=eio(p*.5+.5)*2-1,cur=_cur();pv();const dx=tr=='whip';const o=e;c.drawImage(cur,0,0);c.fillStyle='#000';for(let k=0;k<5;k++){const q=cl(o-(k*.03)*(1-o));c.globalAlpha=k?.35:1;if(dx){c.drawImage(_o,-q*W,0);c.drawImage(cur,W-q*W,0)}else{c.drawImage(_o,0,-q*H);c.drawImage(cur,0,H-q*H)}}c.globalAlpha=1}
  else if(tr=='iris'){const cur=_cur();pv();c.drawImage(_o,0,0);c.save();c.beginPath();c.arc(W/2,H/2,eo(p)*1150,0,TAU);c.clip();c.drawImage(cur,0,0);c.restore();c.globalAlpha=1-p;circ(c,W/2,H/2,eo(p)*1150,null,sc.pal.key,18);c.globalAlpha=1}
  else if(tr=='flash'){c.globalAlpha=(1-p)**1.5;c.fillStyle=sc.pal.dark?'#ffedc8':'#fffaf0';c.fillRect(0,0,W,H);c.globalAlpha=1}}
 if(sc.post)sc.post(c,u)}
const _c2=mk(W,H),_c2c=_c2.getContext('2d');function _cur(){_c2c.drawImage(cv,0,0);return _c2}
window.shot=(n,q=.94)=>{frame(n);return cv.toDataURL('image/jpeg',q)};
window.info=()=>({dur:DUR,scenes:S.map(s=>({id:s.id,r0:s.r0,rT:s.rT,W:s.W,hits:[...new Set([...(s.pops||[]),...(s.imp||[]).map(b=>b*B)])].map(u=>s.r0+real(s,u)),pops:s.pops||[],t0:s.t0,T:s.T,imp:(s.imp||[]).map(b=>b*B),keys:(s.txt?.lines||[]).filter(l=>l.key).map(l=>l.at*B)}))});
window.ready=(async()=>{for(const f of['20px Gloock','20px Amiri','20px Deva','20px Cunei','20px Mashan','20px Corm','600 20px Corm','700 20px Corm','20px Gfs','20px Maya','700 20px JB'])await document.fonts.load(f,f.includes('Cunei')?'𒀭':f.includes('Deva')?'०':f.includes('Amiri')?'ب':f.includes('Mashan')?'文':f.includes('Gfs')?'ε':'a');await document.fonts.ready;return true})();
