/* bursts: inventions arriving faster and faster */
const PI2=s=>new Path2D(s);
const IC={
jar:['M35 14h30M40 14v16q-18 8-18 25v24q0 9 9 9h38q9 0 9-9V55q0-17-18-25V14M50 50v26M37 63h26'],
train:['M12 68V38h40v30M52 48h30v20M66 48V28h10v20M18 38V22h28v16M8 68h80',[26,78,9],[50,78,9],[74,78,9]],
key:['M8 76h84v11H8zM30 76V60h12v16M18 60l64-14M78 47V36M66 36h24M66 30h24v6M70 49v13M62 76V66h16v10M10 14h8M26 14h20M54 14h8M70 14h20'],
table:c=>{for(let r=0;r<5;r++)for(let k=0;k<9;k++)if(!(r==0&&k>0&&k<8)&&!(r==1&&k>1&&k<4)){c.strokeRect(6+k*10,22+r*12,8,10)}},
car:['M10 66h9M38 66h24M82 66h10V50l-18-4-9-20H32l-6 22H10zM47 26v22M26 48h46',[28,68,9],[72,68,9]],
petri:['M40 40m-4-2h1M36 46h1M44 44h1M42 36h1',[50,50,41],[50,50,36],[40,42,13],[70,60,3],[62,74,3],[74,42,3],[46,76,3],[28,66,3]],
eniac:['M10 14h80v72H10zM10 38h80M10 62h80M58 20v12M66 20v12M74 20v12M82 20v12M18 74h30M58 44v12M66 44v12',[20,26,6],[36,26,6],[50,26,4],[20,50,6],[36,50,6],[66,74,5],[80,74,5]],
trans:['M22 50h22M44 30v40M44 42l22-16V10M44 58l22 16v16M58 74l8 0-2-8',[52,50,38]],
dna:c=>{for(const s of[1,-1]){c.beginPath();for(let i=0;i<=40;i++)c.lineTo(50+s*20*Math.sin(i*.25),6+i*2.2);c.stroke()}for(let i=1;i<40;i+=3){const x=20*Math.sin(i*.25);if(Math.abs(x)>5)line(c,50-x,6+i*2.2,50+x,6+i*2.2)}},
sput:['M40 52L12 88M46 55L32 94M56 55l10 39M62 51l28 34',[50,38,18]],
laser:['M6 50h22M28 34h34v32H28zM36 34v32M54 34v32M62 50h32M82 38l10-10M84 62l10 10M88 50h4'],
bullet:['M6 66V38q44-14 66 4q14 11 22 24zM6 54h66M6 76h88M18 42h8M32 40h8M46 41h8M62 42q10 6 14 12'],
shuttle:['M50 6q12 14 12 36v18l22 18v8H16v-8l22-18V42Q38 20 50 6zM43 86v8M57 86v8M41 34h18'],
net:['M20 30L50 16 80 34 58 58 26 74 20 30M58 58l26 20M50 16l8 42M80 34l4 44M20 30l38 28',[20,30,5],[50,16,5],[80,34,5],[26,74,5],[58,58,5],[84,78,5]],
web:['M9 50h82M50 9v82M50 9q-34 41 0 82M50 9q34 41 0 82M17 28h66M17 72h66',[50,50,41]],
hubble:['M34 24h32v52H34zM34 24l6-14h20l6 14M6 34h22v32H6zM72 34h22v32H72zM28 50h6M66 50h6M17 34v32M83 34v32M34 60h32'],
batt:['M10 30h68v40H10zM78 42h10v16H78zM48 34L34 52h12l-4 14 16-20H46z'],
led:['M34 60V38a16 16 0 0 1 32 0v22zM27 60h46M42 60v32M58 60v24M50 13V4M27 22l-6-6M73 22l6-6M20 42h-9M80 42h9'],
sheep:c=>{for(const [x,y] of[[0,-12],[26,14]]){c.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU,r=1+.12*Math.abs(Math.sin(a*4));c.lineTo(38+x+20*r*Math.cos(a),48+y+13*r*Math.sin(a))}c.stroke();c.beginPath();c.ellipse(14+x,42+y,6,8,.3,0,TAU);c.stroke();line(c,28+x,61+y,28+x,74+y);line(c,48+x,61+y,48+x,74+y)}},
iss:['M50 26v48M26 50h48M6 20h20v60H6zM74 20h20v60H74zM16 20v60M84 20v60M40 40h20v20H40zM44 26h12M44 74h12'],
gene:c=>{const s='ATGCCGTATTGACGCA';for(let i=0;i<16;i++)txt(c,s[i],17+(i%4)*22,28+Math.floor(i/4)*21,'700 20px JB',['#ffcf70','#8fd0ff','#ff8a4a','#9be8b0'][' ATGC'.indexOf(s[i])-1],'center')},
phone:['M32 6h36q6 0 6 6v76q0 6-6 6H32q-6 0-6-6V12q0-6 6-6zM43 14h14M36 28h8v8h-8zM56 28h8v8h-8zM36 46h8v8h-8zM56 46h8v8h-8zM36 64h28v14H36z'],
higgs:c=>{circ(c,50,50,42,null,c.strokeStyle,c.lineWidth);for(let i=0;i<14;i++){const a=i/14*TAU+.2,k=(hs(i,2)-.5)*40,r=26+hs(i,3)*16;c.beginPath();c.moveTo(50,50);c.quadraticCurveTo(50+Math.cos(a)*r*.6-Math.sin(a)*k*.5,50+Math.sin(a)*r*.6+Math.cos(a)*k*.5,50+Math.cos(a)*r,50+Math.sin(a)*r);c.stroke()}},
crispr:['M24 78L68 14M76 78L32 14M4 46h30M66 46h30M10 40v12M20 40v12M80 40v12M90 40v12',[19,85,8],[81,85,8]],
mars:c=>{circ(c,52,54,27,'rgba(255,110,60,.45)','#ff8a4a',c.lineWidth);circ(c,44,46,5,null,'#ff8a4a',c.lineWidth*.7);circ(c,60,62,7,null,'#ff8a4a',c.lineWidth*.7);c.beginPath();c.ellipse(52,54,46,16,-.5,0,TAU);c.stroke();c.fillStyle=c.strokeStyle;c.fillRect(82,20,9,9);line(c,74,24,99,24)},
land:['M42 18q8-16 16 0v52H42zM42 70L28 88M58 70l14 18M16 91h68M46 76v9M54 76v9M42 30h16'],
hole:c=>{const w=c.lineWidth;circ(c,50,50,27,null,'rgba(255,120,40,.5)',w*6);c.strokeStyle='#ffcf70';c.lineWidth=w*4;c.beginPath();c.arc(50,50,26,.3,2.9);c.stroke()},
vax:['M14 86l16-16M26 56l30-30 18 18-30 30zM65 35l14-14M70 12l18 18M36 46l8 8M46 36l8 8'],
webb:c=>{for(const [q,r] of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1],[2,-1],[1,1],[-1,2],[-2,1],[-1,-1],[1,-2]]){const x=50+17*(q+r/2)*1.0,y=50+r*14.7;c.beginPath();for(let k=0;k<6;k++)c.lineTo(x+8.6*Math.sin(k*Math.PI/3),y+8.6*Math.cos(k*Math.PI/3));c.closePath();c.fillStyle='rgba(255,190,80,.4)';c.fill();c.stroke()}},
sprout:['M50 92V40M50 58q-28 2-32-26 28-2 32 26zM50 46q24 2 30-28-28 0-30 28zM22 92h56'],
exo:c=>{circ(c,50,50,15,'rgba(255,190,80,.5)',c.strokeStyle,c.lineWidth);c.beginPath();c.ellipse(50,50,44,17,-.35,0,TAU);c.stroke();circ(c,82,30,7,'#8fd0ff','#8fd0ff',c.lineWidth)},
comet:['M50 40q22-6 32 8 8 16-6 28-16 12-34 6-18-8-12-24 6-14 20-18zM40 46L8 18M54 38L28 6M34 60L6 44M62 34h14M69 34v-10M62 40l-4 6M76 40l4 6',[56,60,4],[70,66,5]],
tv:['M10 26h80v54H10zM18 34h48v38H18zM76 40v.1M76 50v.1M36 26L24 8M44 26L60 8M26 80v10M74 80v10',[76,62,5]],
atom:c=>{for(let i=0;i<3;i++){c.beginPath();c.ellipse(50,50,42,15,i*Math.PI/3,0,TAU);c.stroke()}circ(c,50,50,6,c.strokeStyle)},
heart:['M50 86C14 60 8 42 14 28 22 12 42 14 50 32 58 14 78 12 86 28 92 42 86 60 50 86zM22 50h16l6-14 10 28 7-14h17'],
vial:['M36 10h28v12H36zM40 22v10q-8 4-8 12v38q0 8 8 8h20q8 0 8-8V44q0-8-8-12V22M32 52h36M50 60v18M41 69h18'],
cpu:['M26 26h48v48H26zM38 38h24v24H38zM36 26V12M50 26V12M64 26V12M36 88V74M50 88V74M64 88V74M26 36H12M26 50H12M26 64H12M88 36H74M88 50H74M88 64H74'],
leaf:['M50 92V20M50 80L26 66M50 80l24-14M50 62L22 46M50 62l28-16M50 44L28 28M50 44l22-16M50 28L40 12M50 28l10-16'],
brick:['M34 26h32v66H34zM60 26V6M40 34h20v10H40zM42 54v.1M50 54v.1M58 54v.1M42 64v.1M50 64v.1M58 64v.1M42 74v.1M50 74v.1M58 74v.1M42 84h16'],
camera:['M8 30h20l8-12h28l8 12h20v52H8zM80 40v.1',[50,55,18],[50,55,9]],
ivf:['M92 50H74M60 50h6',[40,50,32],[33,42,9],[48,43,9],[40,58,9]],
gps:['M50 92C28 62 22 52 22 38a28 28 0 0 1 56 0c0 14-6 24-28 54z',[50,38,11]],
king:['M30 90h40M34 82h32M38 82q2-18-8-36 10-8 20-4 10-4 20 4-10 18-8 36M50 42V12M42 22h16'],
wiki:['M50 26Q34 14 8 18v62q26-4 42 8 16-12 42-8V18Q66 14 50 26zM50 26v62M18 34q14-2 22 4M18 48q14-2 22 4M60 38q8-6 22-4M60 52q8-6 22-4'],
play:['M20 18h60q12 0 12 12v40q0 12-12 12H20Q8 82 8 70V30q0-12 12-12zM42 36v28l24-14z'],
go:c=>{for(let i=0;i<6;i++){line(c,15,15+i*14,85,15+i*14);line(c,15+i*14,15,15+i*14,85)}for(const [x,y,b] of[[2,1,1],[3,2,0],[2,3,1],[4,3,0],[1,2,0],[3,4,1],[3,3,1]])circ(c,15+x*14,15+y*14,5.8,b?c.strokeStyle:'#1c1410',c.strokeStyle,c.lineWidth)},
fold:['M10 70q6-22 14 0t14 0 14 0M52 70q12 10 14-8T48 40 30 24t26-14q24 0 18 20t14 30-6 30',[52,70,3],[82,90,3]],
fusion:c=>{circ(c,50,50,13,'rgba(255,190,80,.5)',c.strokeStyle,c.lineWidth);for(let i=0;i<12;i++){const a=i/12*TAU;line(c,50+Math.cos(a)*20,50+Math.sin(a)*20,50+Math.cos(a)*44,50+Math.sin(a)*44)}},
cow:['M34 40Q30 20 14 18q2 18 20 26M66 40Q70 20 86 18q-2 18-20 26M34 40q16-8 32 0l-4 34q-4 14-12 14t-12-14zM33 47L10 46q6 12 24 10M67 47l23-1q-6 12-24 10',[45,77,2.2],[55,77,2.2],[43,55,2.6],[57,55,2.6]],
pump:['M40 88V34q0-10 10-10t10 10v54M30 88h40M60 42h14q9 0 9 11v4M40 40L14 26M45 24V13h10v11M83 64q-6 9 0 13 6-4 0-13'],
glass:['M26 24h48l-8 66H34zM29 46q10-6 21 0t21 0M58 40L72 8M50 58q-9 13 0 18 9-5 0-18'],
panel:['M8 90l14-40h56l14 40zM15 70h70M41 50l-5 40M59 50l5 40M50 4v5M30 12l4 4M70 12l-4 4M24 27h6M70 27h6',[50,27,11]],
chat:['M10 16h80v50H46L28 84V66H10zM50 24l4 13 13 4-13 4-4 13-4-13-13-4 13-4z']};
function icon(c,k,x,y,s,col,p=1){c.save();c.translate(x,y);const z=s/100;c.scale(z,z);c.translate(-50,-50);c.strokeStyle=col;c.lineWidth=s>400?1.5:2.1;c.lineCap='round';c.lineJoin='round';const d=IC[k];if(typeof d=='function')d(c);else{c.save();if(p<1){c.setLineDash([400]);c.lineDashOffset=400*(1-p)}c.stroke(PI2(d[0]));c.restore();for(let i=1;i<d.length;i++)circ(c,d[i][0],d[i][1],d[i][2]*back(p*1.5),null,col,c.lineWidth)}c.restore()}
const NN=(()=>{const L=[4,7,9,7,4],o=[];L.forEach((n,i)=>{for(let j=0;j<n;j++)o.push([i,1010+i*180,480+(j-(n-1)/2)*88])});return o})();
add({id:'ai',nm:'Hinton, LeCun and Bengio help machines learn',bars:3,pal:PAL.dark,year:2025,yl:'Now',pl:'EVERYWHERE',imp:[5],bloom:.8,art(c,t){c.lineCap='round';for(const [i,x,y] of NN)for(const [k,X,Y] of NN){if(k!=i+1)continue;const s=hs(y+k*3,X+Y),p=ss(i*.22,i*.22+.5,t);if(p<=0)continue;c.strokeStyle=rgba('#8f97e0',.13+.2*s);c.lineWidth=1.5+2*s;line(c,x,y,lerp(x,X,p),lerp(y,Y,p));
  if(s>.45){const sp=.9+t*.35;const u=(t*sp+s*7)%1.6;if(t>1.1&&u<1){circ(c,lerp(x,X,u),lerp(y,Y,u),4.5,s>.75?'#8fd0ff':'#ffcf70')}}}
  NN.forEach(([i,x,y],n)=>{const p=back((t-i*.22)/.3);if(p<=0)return;const f=.5+.5*Math.sin(t*(4+i)+hs(n,3)*9);const hot=t>1.1?f:.2;c.globalCompositeOperation='lighter';glow(c,x,y,60,i%2?'#6fb4ff':'#ffb545',.7*hot);c.globalCompositeOperation='source-over';circ(c,x,y,19*p,mix('#1a1730',i%2?'#9fd4ff':'#ffdc92',hot),'#ffe9c2',3)})},
 txt:{x:130,y:230,mw:800,lines:[{s:'Then we taught machines',size:74,at:.5,step:.4},{s:'to learn.',key:1,size:190,at:5,step:.6}],cap:['AI writes, codes and helps','design new medicines'],capAt:6.5}});
/* every invention full screen: [year, icon, [name lines], person] */
const CA=[[1796,'cow',['Vaccines'],'Edward Jenner'],[1804,'jar',['Surgery','without pain'],'Hanaoka Seishu'],[1825,'train',['Railways'],'George Stephenson'],[1837,'key',['Instant','messages'],'Cooke and Wheatstone'],[1854,'pump',['Cholera traced','to water'],'John Snow'],[1869,'table',['The periodic','table'],'Dmitri Mendeleev']];
const CB=[[1909,'sprout',['Synthetic','fertilizer'],'Fritz Haber'],[1927,'tv',['Television'],'Philo Farnsworth'],[1928,'petri',['Penicillin'],'Alexander Fleming'],[1942,'atom',['Nuclear','energy'],'Enrico Fermi'],[1945,'eniac',['Computers'],'Eckert and Mauchly'],[1947,'trans',['The transistor'],'Bardeen, Brattain, Shockley'],[1953,'dna',['DNA’s','double helix'],'Franklin, Watson, Crick'],[1954,'panel',['Solar cells'],'Chapin, Fuller, Pearson'],[1954,'heart',['Organ','transplants'],'Joseph Murray'],[1955,'vial',['Polio vaccine'],'Jonas Salk'],[1957,'sput',['Satellites'],'Sergei Korolev'],[1960,'laser',['The laser'],'Theodore Maiman'],[1964,'bullet',['High-speed','rail'],'Hideo Shima']];
const CD=[[1971,'cpu',['A computer','on a chip'],'Faggin, Hoff, Mazor, Shima'],[1971,'glass',['Salts and sugar','water save lives'],'Dilip Mahalanabis'],[1972,'leaf',['New malaria','cure'],'Tu Youyou'],[1973,'brick',['Cell phones'],'Martin Cooper'],[1975,'camera',['Digital','cameras'],'Steven Sasson'],[1978,'ivf',['IVF babies'],'Edwards, Steptoe, Purdy'],[1978,'gps',['GPS','satellites'],'Bradford Parkinson']];
const CC=[[1981,'shuttle',['Reusable','spaceships'],'Young and Crippen'],[1983,'net',['The internet'],'Cerf and Kahn'],[1989,'web',['The Web'],'Tim Berners-Lee'],[1990,'hubble',['Hubble'],'Nancy Grace Roman'],[1991,'batt',['Lithium-ion','batteries'],'Akira Yoshino'],[1993,'led',['Bright','blue LEDs'],'Shuji Nakamura'],[1995,'exo',['Planets of','other suns'],'Mayor and Queloz'],[1996,'sheep',['Cloning'],'Wilmut and Campbell'],[1997,'king',['AI wins','at chess'],'Deep Blue'],[2001,'wiki',['Wikipedia'],'Wales and Sanger'],[2003,'gene',['The human','genome'],'Six countries'],[2005,'play',['YouTube'],'Hurley, Chen, Karim'],[2007,'phone',['The iPhone'],'Steve Jobs'],[2012,'higgs',['The Higgs','boson'],'Peter Higgs'],[2012,'crispr',['Gene editing'],'Charpentier and Doudna'],[2014,'comet',['Comet','landing'],'Rosetta and Philae'],[2015,'land',['Rockets','that land'],'SpaceX'],[2016,'go',['AI wins','at Go'],'AlphaGo'],[2019,'hole',['A black hole,','seen'],'Event Horizon Telescope'],[2020,'vax',['mRNA','vaccines'],'Karikó and Weissman'],[2020,'fold',['AI folds','proteins'],'Hassabis and Jumper'],[2021,'webb',['Webb','telescope'],'John Mather'],[2022,'fusion',['Fusion','ignition'],'National Ignition Facility'],[2022,'chat',['AI that talks'],'ChatGPT']];
const pp=d=>{let t=0;return d.map(x=>{const r=t;t+=x;return r})},rp=(n,x)=>Array(n).fill(x);
const PA=pp([1,1,...rp(4,.5)]),PB=pp([...rp(11,.5),.25,.25]),PD=pp([...rp(5,.5),.25,.25]),PC=pp([...rp(12,.5),...rp(12,.25)]);
const idx=(P,t)=>{let i=0;while(i<P.length-1&&t>=P[i+1])i++;return i};
const fit=(c,s,z,w)=>{c.font=DISP(z);const m=c.measureText(s).width;return m>w?z*w/m:z};
const HUE=['#ffcf70','#8fd0ff','#ff9a5a','#9be8b0'];
function card(c,t,C,P,T,o){const i=idx(P,t),u=t-P[i],d=(P[i+1]??T)-P[i],[y,k,n,w]=C[i],q=Math.min(.22,d*.35),e=eo5(u/q),h=k=='led'?'#6fb4ff':HUE[(i+o)%4],x=1420,yy=560;
 c.globalCompositeOperation='lighter';glow(c,x,yy,620,h,.20);c.globalCompositeOperation='source-over';
 for(let r=0;r<3;r++){const R=330+((r/3+u*.45)%1)*330;c.globalAlpha=.16*(1-(R-330)/330);circ(c,x,yy,R,null,h,4)}
 c.globalAlpha=cl(u/(q*.5));const m=i%4,dx=[1,0,-1,0][m]*(1-e)*170,dy=[0,1,0,-1][m]*(1-e)*170;icon(c,k,x+dx,yy+dy,690*(lerp(.86,1,e)+u*.05),h,eo(u/(q*1.4)));
 txt(c,''+y,124-(1-e)*90,350,DISP(250),'#ffb545');
 const z=Math.min(...n.map(s=>fit(c,s,150,850)));n.forEach((s,j)=>txt(c,s,130,350+z*1.02*(j+1)+26,DISP(z),'#f6efe0'));
 const Y=350+z*1.02*n.length+26+z*.24;c.globalAlpha=cl((u-q*.3)/(q*.5));c.fillStyle=h;c.fillRect(134,Y+14,150*e,7);const ws=fit(c,w,82,850);txt(c,w,131,Y+38+ws,DISP(ws),h);c.globalAlpha=1}
[['burstA',2,CA,PA,'FASTER',0],['burstB',3,CB,PB,'FASTER',0],['burstD',1.5,CD,PD,'FASTER',1],['burstC',4.5,CC,PC,'AND FASTER',0]].forEach(([id,bars,C,P,pl,o])=>add({id,bars,cards:1,pal:PAL.dark,year:C[C.length-1][0],yr:t=>C[idx(P,t)][0],pl,bloom:.55,zoom:0,pops:P,txt:{lines:[]},art(c,t){card(c,t,C,P,bars*2,o)}}));
/* the 100 people */
const rank=(()=>{const o=kids.map((_,i)=>i).sort((a,b)=>hs(a,5)-hs(b,5)),r=[];o.forEach((k,j)=>r[k]=j);return r})();
function hundred(c,t,ST,y0=190){ // ST: [time, number lit]
 let i=0;while(i<ST.length-1&&t>=ST[i+1][0])i++;const u=t-ST[i][0],p=i?ST[i-1][1]:ST[i][1],n=ST[i][1];kids.forEach(([a,b],k)=>{const f=ss(0,.22,u-rank[k]*.004),on=lerp(rank[k]<p?1:0,rank[k]<n?1:0,f);kid(c,1140+a*66,y0+b*70,ss(0,.3,t-.02*(a+b)*.6),on,k,t)})}
function big(c,s,x,y,z,w,u,col='#ffb545'){if(u<0)return;const k=lerp(1.22,1,eo5(u/.2));z=fit(c,s,z,w);c.save();c.globalAlpha=cl(u/.06);c.translate(x,y);c.scale(k,k);txt(c,s,0,0,DISP(z),col);c.restore()}
const HF=[[1,'9 in 10',['adults could','not read.'],12],[3.3,'3 in 4',['people were in','extreme poverty.'],24],[5.6,'1 in 2',['children never','grew up.'],50]];
add({id:'half',bars:4,pal:PAL.dark,nohud:1,pops:HF.map(q=>q[0]),art(c,t){hundred(c,t,[[0,100],...HF.map(q=>[q[0],q[3]])],230);let i=-1;HF.forEach((q,j)=>{if(t>=q[0])i=j});if(i>=0){const[a,b,L]=HF[i],u=t-a;big(c,b,126,560,270,880,u);L.forEach((s,j)=>{c.globalAlpha=ss(.15,.35,u);txt(c,s,130,690+j*104,DISP(96),'#f6efe0');c.globalAlpha=1})}
  c.globalAlpha=ss(1.4,1.8,t);txt(c,'World estimates for around 1820. Our World in Data',134,960,MONO(27),'#a9a2b8');c.globalAlpha=1},
 txt:{x:130,y:120,mw:900,lines:[{s:'Even at 11:59 PM,',size:96,at:.2,step:.35}]}});
/* measures of progress */
/* d scene seconds, run seconds of drawing, est: dotted before this year, up: line rises, g: gridlines */
const pc=v=>Math.round(v)+'%',usd=v=>v>=1e6?'$'+Math.round(v/1e6)+' million':v>=1?'$'+Math.round(v).toLocaleString('en-US'):'$'+v.toFixed(2),dur=v=>{const f=(n,u)=>n+' '+u+(n==1?'':'s');return v>=5400?f(Math.round(v/3600),'hour'):v>=60?f(Math.round(v/60),'minute'):v>=.95?f(Math.round(v),'second'):'½ second'},cnt=v=>v>=1e9?Math.round(v/1e9)+' billion':v>=1e6?Math.round(v/1e6)+' million':Math.round(v).toLocaleString('en-US');
const MS=[
{k:'life',d:4,run:3.3,l:'How long we live',s:'years, world average',f:v=>''+Math.round(v),lo:20,hi:80,g:[20,40,60,80],est:1950,up:1,y0:1816,y1:2023,ty:[1850,1900,1950,2000],n:'Dotted: estimates for each year before 1950',src:'Our World in Data, Gapminder'},
{k:'child',d:2,run:1.2,l:'Children who die before age 5',s:'of the world’s children',f:pc,lo:0,hi:60,g:[0,20,40,60],est:1950,ty:[1850,1900,1950,2000],n:'Dotted: estimates before 1950',src:'Our World in Data'},
{k:'poor',d:2,run:1.2,l:'People in extreme poverty',s:'of the world’s people',f:pc,lo:0,hi:100,g:[0,50,100],est:1981,ty:[1850,1900,1950,2000],n:'Dotted: estimates before 1981',src:'Our World in Data'},
{k:'read',d:2,run:1.2,l:'Adults who can read',s:'of the world’s adults',f:pc,lo:0,hi:100,g:[0,50,100],est:1975,up:1,ty:[1850,1900,1950,2000],n:'Dotted: estimates before 1975',src:'Our World in Data'},
{k:'light',d:2,run:1.2,l:'Work it takes to buy an hour of light',s:'at an average wage',f:dur,lo:.3,hi:3e5,log:1,g:[[60,'1 minute'],[3600,'1 hour']],est:2011,ty:[1850,1900,1950,2000],n:'Dotted: estimated from four dates. Each gridline is 60 times less work',src:'Nordhaus and Ridley'},
{k:'solar',d:1.5,run:.85,l:'What solar panels cost',s:'per watt',f:usd,lo:.08,hi:200,log:1,g:[[1,'$1'],[10,'$10'],[100,'$100']],est:0,ty:[1980,1990,2000,2010,2020],n:'Each gridline is 10 times cheaper',src:'Our World in Data'},
{k:'dna',d:1.5,run:.85,l:'What reading one human genome costs',s:'per person',f:usd,lo:200,hi:2e8,log:1,g:[[1e4,'$10,000'],[1e6,'$1 million'],[1e8,'$100 million']],est:0,ty:[2005,2010,2015,2020],n:'Each gridline is 100 times cheaper',src:'NHGRI'},
{k:'chip',d:3,run:2.4,l:'Transistors on one chip',s:'average per microprocessor',f:cnt,lo:0,hi:6e10,g:[[0,'0'],[2e10,'20 billion'],[4e10,'40 billion'],[6e10,'60 billion']],est:0,up:1,ty:[1980,1990,2000,2010,2020],n:'',src:'Our World in Data'}];
{let q=0;for(const m of MS){m.t=q;q+=m.d;m.D=m.k=='life'?Array.from({length:208},(_,i)=>[1816+i,wol(1816+i)]):GD[m.k];m.y0=m.D[0][0];m.y1=m.D[m.D.length-1][0];
 m.v=y=>{let i=0;while(i<m.D.length-2&&y>m.D[i+1][0])i++;const[a,p]=m.D[i],[b,q]=m.D[i+1],u=cl((y-a)/(b-a));return m.log?Math.exp(lerp(Math.log(p),Math.log(q),u)):lerp(p,q,u)}}}
const GX0=134,GX1=1790,GY0=890,GY1=290,EV=[[1877,'Famines in India and China',-70,-95],[1918,'1918 flu',0,-215],[1943,'World War II',70,112],[1960,'Famine in China',120,100],[2021,'Covid',-70,115]];
const yat=(m,u)=>lerp(m.y0,m.y1,cl((u-.1)/m.run)),LT=y=>.1+(y-1816)/207*3.3;
function graph(c,m,u){const X=y=>lerp(GX0,GX1,(y-m.y0)/(m.y1-m.y0)),q=m.log?Math.log:v=>v,Y=v=>lerp(GY0,GY1,(q(v)-q(m.lo))/(q(m.hi)-q(m.lo))),yr=yat(m,u),done=u>=.1+m.run,A=ss(0,.12,u);
 c.globalAlpha=A;c.lineCap='butt';for(const h of m.g){const v=Array.isArray(h)?h[0]:h,s=Array.isArray(h)?h[1]:h+(m.k=='life'?' years':'%'),base=!m.log&&v==m.g[0]||!m.log&&Array.isArray(h)&&v==0;c.strokeStyle=base?'#6d6688':'rgba(169,162,184,.22)';c.lineWidth=base?3:2;line(c,GX0,Y(v),GX1,Y(v));if(!base)txt(c,s,m.up?GX0:GX1,Y(v)-12,MONO(26),'#a9a2b8',m.up?'left':'right')}
 if(m.log){c.strokeStyle='#6d6688';c.lineWidth=3;line(c,GX0,GY0,GX1,GY0)}
 const yx=cl(X(yr),GX0+70,GX1-70);for(const y of m.ty)if(Math.abs(X(y)-yx)>150)txt(c,''+y,X(y),GY0+44,MONO(30),'#c9c2da','center');
 const P=(a,b)=>{const o=[[X(a),Y(m.v(a))]];for(const[y]of m.D)if(y>a&&y<b)o.push([X(y),Y(m.v(y))]);o.push([X(b),Y(m.v(b))]);return o};
 const all=P(m.y0,yr);{const g=c.createLinearGradient(0,GY1,0,GY0);g.addColorStop(0,'rgba(255,181,69,.26)');g.addColorStop(1,'rgba(255,181,69,.02)');c.fillStyle=g;poly(c,[...all,[X(yr),GY0],[GX0,GY0]],1);c.fill()}
 c.strokeStyle='#ffb545';c.lineCap=c.lineJoin='round';const e=Math.min(yr,m.est);if(m.est>m.y0){c.lineWidth=7;c.setLineDash([1,14]);poly(c,P(m.y0,e));c.stroke();c.setLineDash([])}if(yr>m.est){c.lineWidth=10;poly(c,P(Math.max(m.y0,m.est),yr));c.stroke()}
 if(m.k=='life')for(const[y,n,dx,dy]of EV){const a=ss(y,y+(y>2000?1.5:4),yr);if(!a)continue;c.globalAlpha=a;const yy=Y(m.v(y)),x=X(y);c.strokeStyle='#ff9a5a';c.lineWidth=3;line(c,x,yy+(dy>0?16:-16),x+dx*.55,yy+dy-(dy>0?40:-14));txt(c,n,x+dx,yy+dy,DISP(42),'#ff9a5a','center');c.globalAlpha=1}
 c.globalAlpha=A;dot(c,X(yr),Y(m.v(yr)),14);
 const e1=eo5(u/.2);txt(c,m.l,GX0-4-(1-e1)*80,140,DISP(fit(c,m.l,100,1650)),'#f6efe0');
 txt(c,''+Math.floor(yr+1e-6),yx,GY0+92,DISP(92),'#ffcf70','center');
 const al=m.up?'left':'right',bx=m.up?GX0+(m.k=='life'?170:m.k=='chip'?200:120):GX1-(m.log?230:110),k=done?1+.16*(1-eo5((u-.1-m.run)/.25)):1;c.save();c.translate(bx,m.up?470:430);c.scale(k,k);const T=m.f(m.v(yr));txt(c,T,0,0,DISP(fit(c,T,m.k=='light'?170:230,1000)),'#ffb545',al);c.restore();txt(c,m.s,bx+(m.up?6:0),m.up?548:505,DISP(54),'#f6efe0',al);
 txt(c,m.n,GX0,1050,MONO(26),'#a9a2b8');txt(c,'Source: '+m.src,GX1,1050,MONO(26),'#a9a2b8','right');c.globalAlpha=1}
const RE=MS[7].t+.1+MS[7].run;
add({id:'rise',bars:9,pal:PAL.dark,nohud:1,tr:'none',imp:[2*RE],ix:1790,iy:300,bloom:.6,zoom:0,pops:[0,LT(1877),LT(1918),LT(1943),LT(1960),LT(2023),...MS.slice(1).flatMap(m=>[m.t,m.t+.1+m.run])],art(c,t){let i=0;while(i<MS.length-1&&t>=MS[i+1].t)i++;graph(c,MS[i],t-MS[i].t)},txt:{lines:[]}});
const LF=[[1.0,'10 in 100',['people still live in','extreme poverty.'],90],[2.75,'12 in 100',['adults still','can’t read.'],88],[4.5,'4 in 100',['children still','die before 15.'],96]];
add({id:'kids',bars:4,pal:PAL.dark,nohud:1,tr:'none',bloom:.8,pops:LF.map(q=>q[0]),art(c,t){hundred(c,t+9,[[0,96],...LF.map(q=>[q[0]+9,q[3]])],210);let i=-1;LF.forEach((q,j)=>{if(t>=q[0])i=j});if(i>=0&&t<6.4){const[a,b,L]=LF[i],u=t-a;big(c,b,126,540,250,900,u);L.forEach((s,j)=>{c.globalAlpha=ss(.12,.3,u);txt(c,s,130,670+j*100,DISP(92),'#f6efe0');c.globalAlpha=1})}
  if(t>=6.4){big(c,'There is work',126,520,150,900,t-6.4);big(c,'left to do.',126,690,150,900,t-6.6)}},
 txt:{x:130,y:120,mw:900,lines:[{s:'It isn’t finished.',size:96,at:.1,step:.3}]}});
