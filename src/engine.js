/* midnight: the moment the day ends, as a decimal year (2028.45 = early summer 2028) */
const END=2028.45;
const W=1920,H=1080,B=0.5,BAR=2,TAU=Math.PI*2;
const cv=document.getElementById('c');const M=cv.getContext('2d',{alpha:false});
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const eo=x=>1-Math.pow(1-cl(x),3), eo5=x=>1-Math.pow(1-cl(x),5), eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const hs=(n,s=0)=>{let x=Math.sin(n*127.1+s*311.7+17.3)*43758.5453;return x-Math.floor(x)};
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const mix=(h1,h2,t)=>{const a=parseInt(h1.slice(1),16),b=parseInt(h2.slice(1),16);const f=s=>Math.round(lerp(a>>s&255,b>>s&255,t));return '#'+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1)};
/* paper */
const _pap={};
function paper(c,col,dark){const k=col+(dark?1:0);if(!_pap[k]){const o=mk(W,H),g=o.getContext('2d');g.fillStyle=col;g.fillRect(0,0,W,H);
 const n=mk(480,270),ng=n.getContext('2d');const id=ng.createImageData(480,270);let s=7;
 for(let i=0;i<id.data.length;i+=4){s=(s*16807)%2147483647;const v=s%256;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}ng.putImageData(id,0,0);
 g.globalCompositeOperation='overlay';g.globalAlpha=dark?.05:.10;g.imageSmoothingEnabled=false;g.drawImage(n,0,0,960,540);g.drawImage(n,960,0,960,540);g.drawImage(n,0,540,960,540);g.drawImage(n,960,540,960,540);
 g.imageSmoothingEnabled=true;g.globalAlpha=dark?.10:.24;for(const z of[14,34]){g.filter=`blur(${z*2.4}px)`;g.drawImage(n,100,60,480/z,270/z,-90,-60,W+180,H+120)}g.filter='none';
 g.globalAlpha=dark?.05:.13;g.strokeStyle='#000';g.lineWidth=1;for(let i=0;i<420;i++){const x=hs(i,1)*W,y=hs(i,2)*H,a=hs(i,3)*TAU,l=8+hs(i,4)*34;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*.5+6,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
 g.globalAlpha=1;g.globalCompositeOperation=dark?'multiply':'multiply';const v=g.createRadialGradient(W/2,H*.48,380,W/2,H/2,1180);v.addColorStop(0,'rgba(255,255,255,1)');v.addColorStop(1,dark?'#3a3a48':'#a08c74');g.fillStyle=v;g.fillRect(0,0,W,H);_pap[k]=o}
 c.drawImage(_pap[k],0,0)}
/* drawing helpers */
function poly(c,pts,close){c.beginPath();for(let i=0;i<pts.length;i++)i?c.lineTo(pts[i][0],pts[i][1]):c.moveTo(pts[i][0],pts[i][1]);if(close)c.closePath()}
function trace(c,pts,p){ // partial polyline; returns tip
 if(p<=0)return pts[0];let L=0;const d=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);d.push(l);L+=l}
 let r=L*cl(p),tip=pts[0];c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++){if(r>=d[i-1]){c.lineTo(pts[i][0],pts[i][1]);tip=pts[i];r-=d[i-1]}else{const u=d[i-1]?r/d[i-1]:0;tip=[lerp(pts[i-1][0],pts[i][0],u),lerp(pts[i-1][1],pts[i][1],u)];c.lineTo(...tip);break}}c.stroke();return tip}
const arc=(x,y,r,a,b,n=90,ry=r)=>Array.from({length:n+1},(_,i)=>{const q=lerp(a,b,i/n);return[x+r*Math.cos(q),y+ry*Math.sin(q)]});
const bez=(a,b,c,n=50)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]]});
function circ(c,x,y,r,f,s,w){c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||2;c.stroke()}}
function line(c,a,b,x,y){c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()}
function glow(c,x,y,r,col,a=1){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(col,a));g.addColorStop(.25,rgba(col,a*.45));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function dot(c,x,y,r=9,a=1,col='#ffb545'){const o=c.globalCompositeOperation;c.globalAlpha=a;if(c._dark)c.globalCompositeOperation='lighter';glow(c,x,y,r*7,col,.75);c.globalCompositeOperation=o;circ(c,x,y,r,c._dark?'#fff3d6':col);c.globalAlpha=1}
function txt(c,s,x,y,font,col,al='left'){c.font=font;c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';c.fillText(s,x,y)}
const MONO=n=>`700 ${n}px JB`,DISP=n=>`${n}px Gloock`;
/* 3D */
function cam(yaw,pitch,dist,f,cx,cy){const a=Math.cos(yaw),b=Math.sin(yaw),d=Math.cos(pitch),e=Math.sin(pitch);
 return v=>{const x=v[0]*a+v[2]*b,z0=-v[0]*b+v[2]*a,y=v[1]*d+z0*e,z=z0*d-v[1]*e;const q=f/(z+dist);return[cx+x*q,cy-y*q,z]}}
function faces(c,P,F,ink,lw){const L=F.map(f=>{const p=f.p.map(P);return{p,f,z:p.reduce((s,q)=>s+q[2],0)/p.length}}).sort((a,b)=>b.z-a.z);
 for(const o of L){poly(c,o.p,true);c.fillStyle=o.f.c;c.fill();if(ink){c.strokeStyle=ink;c.lineWidth=lw||1.5;c.stroke()}}}
function box(x0,y0,z0,x1,y1,z1,t,l,r){return[{p:[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],c:t},{p:[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],c:l},{p:[[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],c:r},{p:[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],c:r},{p:[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],c:l}]}
/* land */
const RINGS=LAND.features.flatMap(f=>f.geometry.type=='Polygon'?[f.geometry.coordinates[0]]:f.geometry.coordinates.map(p=>p[0])).map(r=>{const o=[];for(let i=0;i<r.length-1;i++){const n=Math.max(1,Math.ceil(Math.hypot(r[i+1][0]-r[i][0],r[i+1][1]-r[i][1])/4));for(let k=0;k<n;k++)o.push([lerp(r[i][0],r[i+1][0],k/n),lerp(r[i][1],r[i+1][1],k/n)])}return o});
function inland(lo,la){let n=false;for(const r of RINGS)for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>la)!=(b[1]>la)&&lo<(b[0]-a[0])*(la-a[1])/(b[1]-a[1])+a[0])n=!n}return n}
const ortho=(x,y,R,lon,lat)=>{const l0=lon*Math.PI/180,p0=lat*Math.PI/180,sp=Math.sin(p0),cp=Math.cos(p0);return(lo,la,h=1)=>{const l=lo*Math.PI/180-l0,p=la*Math.PI/180,cc=Math.cos(p);const X=cc*Math.sin(l),Y=cp*Math.sin(p)-sp*cc*Math.cos(l),Z=sp*Math.sin(p)+cp*cc*Math.cos(l);return[x+R*h*X,y-R*h*Y,Z]}};
function globe(c,x,y,R,lon,lat,o){circ(c,x,y,R,o.sea);const P=ortho(x,y,R,lon,lat);
 c.save();c.beginPath();c.arc(x,y,R,0,TAU);c.clip();
 if(o.grat){c.strokeStyle=o.grat;c.lineWidth=1.2;for(let a=-180;a<180;a+=20){c.beginPath();let on=0;for(let b=-80;b<=80;b+=5){const q=P(a,b);if(q[2]>0){on?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);on=1}else on=0}c.stroke()}for(let b=-60;b<=60;b+=20){c.beginPath();let on=0;for(let a=-180;a<=180;a+=5){const q=P(a,b);if(q[2]>0){on?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);on=1}else on=0}c.stroke()}}
 for(const r of RINGS){let vis=0;const p=r.map(q=>{const s=P(q[0],q[1]);if(s[2]>0){vis=1;return s}const d=Math.hypot(s[0]-x,s[1]-y)||1;return[x+(s[0]-x)/d*R*1.01,y+(s[1]-y)/d*R*1.01]});if(!vis)continue;poly(c,p,true);if(o.land){c.fillStyle=o.land;c.fill()}if(o.coast){c.strokeStyle=o.coast;c.lineWidth=o.cw||2;c.stroke()}}
 c.restore();if(o.rim)circ(c,x,y,R,null,o.rim,o.rw||3);return P}
/* hand silhouette, unit ~ 200px tall at s=1; palm centre at 0,0; fingers up */
function hand(c,x,y,s,rot,mir,col,arm=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(mir?-s:s,s);c.fillStyle=c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';
 c.beginPath();c.moveTo(-34,-28);c.quadraticCurveTo(0,-46,35,-28);c.quadraticCurveTo(44,14,26,52);c.lineTo(-25,52);c.quadraticCurveTo(-44,16,-34,-28);c.fill();
 const f=[[-25,-22,-37,-88,19],[-8,-30,-11,-112,20],[10,-30,15,-106,19.5],[26,-22,39,-82,17]];for(const q of f){c.lineWidth=q[4];line(c,q[0],q[1],q[2],q[3])}
 c.lineWidth=22;c.beginPath();c.moveTo(-22,24);c.quadraticCurveTo(-52,8,-72,-26);c.stroke();
 if(arm){c.beginPath();c.moveTo(-25,44);c.lineTo(26,44);c.lineTo(32,arm);c.lineTo(-32,arm);c.fill()}c.restore()}
function speed(c,x,y,p,col,n=90,seed=0){if(p<=0||p>=1)return;c.save();c.globalAlpha=(1-p)*.75;c.fillStyle=col;for(let i=0;i<n;i++){const a=hs(i,seed)*TAU,w=.004+hs(i,seed+1)*.012,r0=260+hs(i,seed+2)*420+p*700,r1=1500;c.beginPath();c.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);c.lineTo(x+Math.cos(a-w)*r1,y+Math.sin(a-w)*r1);c.lineTo(x+Math.cos(a+w)*r1,y+Math.sin(a+w)*r1);c.fill()}c.restore()}
const _bl=mk(480,270),_bg=_bl.getContext('2d');
function bloom(a=.8,bl=7){_bg.globalCompositeOperation='copy';_bg.filter=`blur(${bl}px)`;_bg.drawImage(cv,0,0,480,270);_bg.filter='none';M.save();M.setTransform(1,0,0,1,0,0);M.globalCompositeOperation='lighter';M.globalAlpha=a;M.imageSmoothingQuality='high';M.drawImage(_bl,0,0,W,H);M.restore()}
/* titles: lines [{s,size,at,step,key}] in beats */
function titles(c,sc,t){const T=sc.txt;if(!T)return;let y=T.y;const al=T.al||'left';
 for(const L of T.lines){const FN=L.f?z=>`700 ${z}px Corm`:DISP;const words=L.s.split(' ');let size=L.size||(L.key?150:92);c.font=FN(size);const mw=T.mw||900;let w=c.measureText(L.s).width;if(w>mw){size*=mw/w;c.font=FN(size)}
  const sp=c.measureText(' ').width,ws=words.map(q=>c.measureText(q).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(words.length-1);
  let x=al=='left'?T.x:al=='center'?T.x-tot/2:T.x-tot;y+=size*.95;const out=L.out?1-ss(L.out*B,L.out*B+.25,t):1;
  words.forEach((q,i)=>{const t0=(L.at+i*(L.step??.5))*B,p=(t-t0)/(L.key?.16:.2);if(p>0&&out>0){const e=eo(p);c.save();c.globalAlpha=cl(p*1.4)*out;const mx=x+ws[i]/2,my=y-size*.35;c.translate(mx,my+(L.key?0:(1-e)*26));if(L.key){const s=lerp(1.45,1,eo5(p));c.scale(s,s)}
    const col=L.col||(L.key?sc.pal.key:sc.pal.ink);c.fillStyle=col;c.font=FN(size);c.textAlign='left';c.textBaseline='alphabetic';if(T.halo){c.strokeStyle=T.halo;c.lineWidth=14;c.lineJoin='round';c.strokeText(q,-ws[i]/2,size*.35)}c.fillText(q,-ws[i]/2,size*.35);c.restore()}x+=ws[i]+sp});y+=size*(L.gap??.16)}
 if(T.cap){const p=ss(T.capAt*B,T.capAt*B+.4,t);y+=56+(T.capDy||0);T.cap.forEach((s,i)=>{c.globalAlpha=p;if(T.halo){c.font=MONO(31);c.textAlign=al;c.strokeStyle=T.halo;c.lineWidth=9;c.strokeText(s,T.x+(al=='left'?4:0),y+i*45)}txt(c,s,T.x+(al=='left'?4:0),y+i*45,MONO(31),sc.pal.ink,al);c.globalAlpha=1})}}
const clk=y=>86400*(1-(END-y)/300000);const clkS=s=>{s=Math.max(0,Math.floor(s+1e-6))%86400;const h=Math.floor(s/3600),m=Math.floor(s/60)%60,q=s%60,z=n=>String(n).padStart(2,'0');return `${h%12||12}:${z(m)}:${z(q)} ${h<12?'AM':'PM'}`};
function bigclock(c,s,x,y,z,col='#fff3d6',a=1){c.globalAlpha=a;const S0=clkS(s);txt(c,S0,x,y,MONO(z),col,'center');c.globalAlpha=1}
const val=y=>y<=1800?50:y<=1950?50+25*Math.pow((y-1800)/150,1.6):75+20.7*Math.pow(cl((y-1950)/70),.8);
