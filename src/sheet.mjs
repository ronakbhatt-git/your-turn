import {createRequire} from 'module';const r=createRequire('/opt/node-tools/node_modules/');import fs from 'fs';
const pw=r(process.env.PW);const [,,mode,out]=process.argv;
const b=await pw.chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('console',m=>console.log('LOG',m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///root/w/src/index.html');await p.evaluate(()=>window.ready);const I=await p.evaluate(()=>info());fs.writeFileSync('/root/w/info.json',JSON.stringify(I));console.log(I.dur,I.scenes.length);
const shots=mode=='all'?I.scenes.flatMap(s=>[.3,.62,.97].map(f=>[s.id+' '+(s.rT*f).toFixed(1),s.r0+s.rT*f])):mode.split(',').map(z=>{const[i,t]=z.split(':');const s=I.scenes.find(q=>q.id==i);const x=+t;let k=0;while(k<s.W.length-2&&x>=s.W[k+1][0])k++;const[a,p]=s.W[k],[b,q]=s.W[k+1];return[z,s.r0+p+(q-p)*(x-a)/(b-a)]});
await p.evaluate(()=>{window.sm=document.createElement('canvas');sm.width=960;sm.height=540;window.sg=sm.getContext('2d');sg.imageSmoothingQuality='high'});
let k=0;for(const[l,t]of shots){const t1=Date.now();const d=await p.evaluate(([n])=>{frame(n);sg.drawImage(document.getElementById('c'),0,0,960,540);return sm.toDataURL('image/jpeg',.9)},[Math.round(t*60)]);fs.writeFileSync(`${out}/${String(k++).padStart(3,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'));if(Date.now()-t1>400)console.log(l,Date.now()-t1)}
await b.close()
