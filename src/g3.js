/* 3D line-drawing engine: solid faces with real hidden-line removal, fine ink edges, view-dependent outlines, a moving camera.
   Units are metres unless a model says otherwise. y is up. */
const V3={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(a[0],a[1],a[2]),nor:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},mix:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
const rgb=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]};
const DEG=Math.PI/180;
class Geo{ // collects polygons and lines, primitive by primitive
 constructor(){this.f=[];this.fg=[];this.E=[];this.xf=null;this.col='#ffffff';this.b=0;this.hatch=0;this.glass=0;this.lw=1;this.la=1;this.crease=Math.cos(28*DEG)}
 set(o){Object.assign(this,o);return this}
 at(fn,cb){const o=this.xf;this.xf=o?p=>o(fn(p)):fn;cb();this.xf=o;return this}
 P(p){return this.xf?this.xf(p):p}
 /* a primitive: list of polygons (arrays of points) sharing corners; edges are found from the corners */
 prim(polys,opt={}){const key=p=>Math.round(p[0]*2000)+','+Math.round(p[1]*2000)+','+Math.round(p[2]*2000),ed=new Map(),C=rgb(opt.col||this.col),gl=opt.glass??this.glass,bf=gl?this.fg:this.f,al=gl||1,ht=opt.hatch??this.hatch,B0=this.b,bf0=typeof B0=='function',bb=p=>bf0?B0(p):B0;
  for(const q0 of polys){const q=q0.map(p=>this.P(p));let n=[0,0,0];for(let i=0;i<q.length;i++){const a=q[i],d=q[(i+1)%q.length];n[0]+=(a[1]-d[1])*(a[2]+d[2]);n[1]+=(a[2]-d[2])*(a[0]+d[0]);n[2]+=(a[0]-d[0])*(a[1]+d[1])}n=V3.nor(n);if(!(V3.len(n)>.5))continue;
   const T=q.length<=4&&!q0.concave?q.slice(2).map((_,i)=>[0,i+1,i+2]):ear(q,n);for(const tr of T)for(const i of tr)bf.push(q[i][0],q[i][1],q[i][2],n[0],n[1],n[2],C[0],C[1],C[2],bb(q[i]),ht,al);
   if(opt.noedge)continue;for(let i=0;i<q.length;i++){const a=q[i],d=q[(i+1)%q.length],ka=key(a),kd=key(d);if(ka==kd)continue;const k=ka<kd?ka+'|'+kd:kd+'|'+ka;let e=ed.get(k);if(!e)ed.set(k,e={a,d,n:[]});e.n.push(n)}}
  const lw=opt.lw??this.lw,la=opt.la??this.la;for(const e of ed.values()){const cr=e.n.length!=2||V3.dot(e.n[0],e.n[1])<this.crease;this.E.push(cr?{a:e.a,d:e.d,w:lw,al:la,b:bb(e.a)}:{a:e.a,d:e.d,w:lw,al:la,b:bb(e.a),n0:e.n[0],n1:e.n[1]})}return this}
 line(p,q,w=.8,al=1){const a=this.P(p);this.E.push({a,d:this.P(q),w,al,b:typeof this.b=='function'?this.b(a):this.b});return this}
 path(P,w=.8,al=1,close){for(let i=1;i<P.length;i++)this.line(P[i-1],P[i],w,al);if(close)this.line(P[P.length-1],P[0],w,al);return this}
 poly(p,opt){return this.prim([p],opt)}
 box(x0,y0,z0,x1,y1,z1,opt){const a=[x0,y0,z0],b=[x1,y0,z0],c=[x1,y0,z1],d=[x0,y0,z1],e=[x0,y1,z0],f=[x1,y1,z0],g=[x1,y1,z1],h=[x0,y1,z1];return this.prim([[a,b,c,d],[h,g,f,e],[b,a,e,f],[d,c,g,h],[a,d,h,e],[c,b,f,g]],opt)}
 /* extrude a flat outline (list of [u,v]) along depth; m(u,v,w) places it */
 extr(o,w0,w1,m,opt){const A=o.map(p=>m(p[0],p[1],w0)),B=o.map(p=>m(p[0],p[1],w1)),L=[];for(let i=0;i<o.length;i++){const j=(i+1)%o.length;L.push([A[i],A[j],B[j],B[i]])}const a=A.slice().reverse(),b=B.slice();a.concave=b.concave=1;return this.prim([...L,a,b],opt)}
 /* turn a profile [[r,y],..] around the y axis from angle a0 to a1 */
 rev(pr,n=32,a0=0,a1=TAU,opt={}){const full=Math.abs(a1-a0-TAU)<1e-6,st=(TAU)/n,A=[a0];for(let k=Math.ceil(a0/st+1e-4);k*st<a1-1e-4;k++)A.push(k*st);A.push(full?a0:a1);const pt=(r,y,a)=>[r*Math.sin(a),y,r*Math.cos(a)],L=[];
  for(let i=0;i<A.length-1;i++)for(let j=0;j<pr.length-1;j++){const[r0,y0]=pr[j],[r1,y1]=pr[j+1],a=A[i],b=A[i+1],q=[pt(r0,y0,a),pt(r0,y0,b),pt(r1,y1,b),pt(r1,y1,a)];if(r0<1e-6)q.splice(1,1);if(r1<1e-6)q.splice(q.length-1,1);L.push(q)}return this.prim(L,opt)}
 tube(p,q,r,n=8,opt={}){const r1=opt.r1??r,d=V3.nor(V3.sub(q,p)),u=V3.nor(V3.cross(d,Math.abs(d[1])<.9?[0,1,0]:[1,0,0])),v=V3.cross(d,u),R=(c,a,s)=>[c[0]+(u[0]*Math.cos(a)+v[0]*Math.sin(a))*s,c[1]+(u[1]*Math.cos(a)+v[1]*Math.sin(a))*s,c[2]+(u[2]*Math.cos(a)+v[2]*Math.sin(a))*s],A=[],B=[],L=[];
  for(let i=0;i<n;i++){A.push(R(p,i*TAU/n,r));B.push(R(q,i*TAU/n,r1))}for(let i=0;i<n;i++){const j=(i+1)%n;L.push([A[i],A[j],B[j],B[i]])}if(!opt.open){L.push(A.slice().reverse(),B.slice())}const cr=this.crease;if(n<=8)this.crease=Math.cos(50*DEG);this.prim(L,opt);this.crease=cr;return this}
 ball(c,r,n=14,m=8,opt={},sy=1){const L=[],pt=(i,j)=>{const a=i*TAU/n,b=-Math.PI/2+j*Math.PI/m;return[c[0]+r*Math.cos(b)*Math.sin(a),c[1]+r*sy*Math.sin(b),c[2]+r*Math.cos(b)*Math.cos(a)]};for(let i=0;i<n;i++)for(let j=0;j<m;j++){const q=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)];if(j==0)q.splice(1,1);if(j==m-1)q.splice(2,1);L.push(q)}const cr=this.crease;this.crease=-1;this.prim(L,opt);this.crease=cr;return this}
}
function ear(q,n){ // triangulate a flat outline that may be concave
 const ax=Math.abs(n[0])>Math.abs(n[1])?(Math.abs(n[0])>Math.abs(n[2])?0:2):(Math.abs(n[1])>Math.abs(n[2])?1:2),I=[[1,2],[2,0],[0,1]][ax],P=q.map(p=>[p[I[0]],p[I[1]]]);let idx=P.map((_,i)=>i),ar=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];ar+=a[0]*b[1]-b[0]*a[1]}if(ar<0)idx.reverse();
 const cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),O=[];let g=0;while(idx.length>3&&g++<4000){let ok=0;for(let i=0;i<idx.length;i++){const a=idx[(i+idx.length-1)%idx.length],b=idx[i],c=idx[(i+1)%idx.length];if(cr(P[a],P[b],P[c])<=1e-12){if(Math.abs(cr(P[a],P[b],P[c]))<1e-12){idx.splice(i,1);ok=1;break}continue}let hit=0;for(const k of idx)if(k!=a&&k!=b&&k!=c&&cr(P[a],P[b],P[k])>1e-12&&cr(P[b],P[c],P[k])>1e-12&&cr(P[c],P[a],P[k])>1e-12){hit=1;break}if(hit)continue;O.push([a,b,c]);idx.splice(i,1);ok=1;break}if(!ok)break}if(idx.length==3)O.push(idx);return O}
/* camera: az 0 looks from +z, turning toward +x; f in pixels; cx,cy = where the target lands on screen */
let OFF3=null;
function cam3(o){if(OFF3)o={...o,cx:(o.cx??960)+OFF3[0],cy:(o.cy??540)+OFF3[1]};const a=o.az*DEG,e=o.el*DEG,ca=Math.cos(a),sa=Math.sin(a),ce=Math.cos(e),se=Math.sin(e),R=[ca,0,-sa],U=[-sa*se,ce,-ca*se],F=[-sa*ce,-se,-ca*ce],t=o.t||[0,0,0],D=o.dist,eye=[t[0]-F[0]*D,t[1]-F[1]*D,t[2]-F[2]*D];
 const pr=p=>{const d=V3.sub(p,t),z=V3.dot(d,F)+D,q=o.f/z;return[o.cx+V3.dot(d,R)*q,o.cy-V3.dot(d,U)*q,z]};return{R,U,F,t,D,eye,f:o.f,cx:o.cx,cy:o.cy,nr:o.nr||D*.25,fr:o.fr||D*2.2,p:pr,hz:o.cy-o.f*Math.tan(e)}}
const GL3=(()=>{const cv3=mk(W,H),g=cv3.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!g)return null;
 const COM=`#version 300 es
precision highp float;uniform vec3 R,U,F,T;uniform vec4 C;uniform vec2 N;uniform float uT,uD,uClip;
vec4 view(vec3 p){vec3 d=p-T;float z=dot(d,F)+C.w;return vec4(dot(d,R),dot(d,U),z,1.);}
vec4 clipOf(vec3 v){float x=C.y+C.x*v.x/v.z,y=C.z-C.x*v.y/v.z;float nd=(N.y+N.x)/(N.y-N.x)-2.*N.y*N.x/((N.y-N.x)*v.z);return vec4((x/960.-1.)*v.z,(1.-y/540.)*v.z,nd*v.z,v.z);}
`;
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.log('SHADER',g.getShaderInfoLog(o));return o};
 const prog=(v,f)=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,COM+v));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))console.log('LINK',g.getProgramInfoLog(p));const u={};const n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i);u[a.name]=g.getUniformLocation(p,a.name)}return{p,u}};
 const FP=prog(`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 c;layout(location=3)in vec3 k;out vec3 vn,vc,vw;out vec3 vk;out float vz;
void main(){vec4 v=view(p);gl_Position=clipOf(v.xyz);vn=n;vc=c;vk=k;vw=p;vz=v.z;}`,`#version 300 es
precision highp float;in vec3 vn,vc,vw;in vec3 vk;in float vz;out vec4 o;uniform vec3 L,E,LO,HI,INK;uniform float uT,uD,uClip,uA,uH;uniform vec2 ZR;
void main(){if(vw.y>uClip)discard;float a=clamp((uT-vk.x)/uD,0.,1.);if(a<=0.)discard;vec3 n=normalize(vn),e=normalize(E-vw);if(dot(n,e)<0.)n=-n;float l=clamp(dot(n,L)*.55+.45,0.,1.);l=l*.8+.2*(n.y*.5+.5);
 vec3 c=vc*mix(LO,HI,l);vec2 q=gl_FragCoord.xy;
 if(vk.y>1.5)c=vc;else if(vk.y>.5){float s=mod(q.x+q.y,9.);c=mix(c,INK,.55*smoothstep(1.6,.4,abs(s-1.6)));}
 else{float s=mod(q.x-q.y,7.);float h=smoothstep(.40,.22,l)*uH;c=mix(c,INK,h*smoothstep(1.3,.3,abs(s-1.3)));}
 float d=clamp((vz-ZR.x)/(ZR.y-ZR.x),0.,1.);float A=a*uA*vk.z;c=mix(c,HI*vc,d*.18);o=vec4(c*A,A);}`);
 const LP=prog(`layout(location=0)in vec2 q;layout(location=1)in vec3 a;layout(location=2)in vec3 b;layout(location=3)in vec3 k;uniform float uW,uBias;out float vs,va,vd,vz,vy;out float vh;
void main(){float t=clamp((uT-k.z)/uD,0.,1.);vec3 A=a,Bb=mix(a,b,t);vec4 p=view(A),r=view(Bb);float nz=N.x*1.01;if(p.z<nz&&r.z<nz){gl_Position=vec4(2,2,2,1);return;}if(p.z<nz)p=mix(p,r,(nz-p.z)/(r.z-p.z));if(r.z<nz)r=mix(r,p,(nz-r.z)/(p.z-r.z));
 vec2 s0=C.x*p.xy/p.z,s1=C.x*r.xy/r.z;vec2 d=s1-s0;float len=length(d);d=len>1e-4?d/len:vec2(1,0);vec2 m=vec2(-d.y,d.x);float w=k.x*uW;float hw=w*.5+1.;vec4 v=q.x<.5?p:r;vec2 off=(d*(q.x<.5?-1.:1.)*w*.35+m*q.y*hw)/C.x*v.z;v.xy+=off;v.z*=(1.-uBias);v.xy*=(1.-uBias);
 gl_Position=clipOf(v.xyz);vs=q.x<.5?0.:len;vd=q.y*hw;vh=w*.5;va=t<=0.?0.:k.y;vz=v.z;vy=mix(A.y,Bb.y,q.x);}`,`#version 300 es
precision highp float;in float vs,va,vd,vz,vy;in float vh;out vec4 o;uniform vec3 INK;uniform float uAl,uDash,uFar,uClip;uniform vec2 ZR;
void main(){if(vy>uClip+.01)discard;float a=va*uAl*clamp(vh+.5-abs(vd),0.,1.);if(uDash>.5&&mod(vs,11.)>6.)a*=.12;float d=clamp((vz-ZR.x)/(ZR.y-ZR.x),0.,1.);a*=mix(1.,uFar,d);if(a<.004)discard;o=vec4(INK*a,a);}`);
 const fb=g.createBuffer(),lb=g.createBuffer(),qb=g.createBuffer(),fva=g.createVertexArray(),lva=g.createVertexArray();
 g.bindVertexArray(fva);g.bindBuffer(g.ARRAY_BUFFER,fb);for(let i=0;i<4;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,3,g.FLOAT,false,48,i*12)}
 g.bindVertexArray(lva);g.bindBuffer(g.ARRAY_BUFFER,qb);g.bufferData(g.ARRAY_BUFFER,new Float32Array([0,-1,1,-1,0,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.bindBuffer(g.ARRAY_BUFFER,lb);for(let i=1;i<4;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,3,g.FLOAT,false,36,(i-1)*12);g.vertexAttribDivisor(i,1)}
 const common=(P,K,o)=>{g.useProgram(P.p);const u=P.u;g.uniform3fv(u.R,K.R);g.uniform3fv(u.U,K.U);g.uniform3fv(u.F,K.F);g.uniform3fv(u.T,K.t);g.uniform4f(u.C,K.f,K.cx,K.cy,K.D);g.uniform2f(u.N,K.nr,K.fr);g.uniform1f(u.uT,o.T??99);g.uniform1f(u.uD,o.dur??.18);g.uniform1f(u.uClip,o.clip??1e9);g.uniform2f(u.ZR,o.z0??K.D*.75,o.z1??K.D*1.35);g.uniform3fv(u.INK,rgb(o.ink))};
 /* draw a list of Geos with one camera and style, then copy to the 2D canvas */
 return{cv:cv3,draw(c,K,geos,o){g.viewport(0,0,W,H);g.clearColor(0,0,0,0);g.depthMask(true);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.enable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
  let n=0,m=0;for(const G of geos){if(!G._F||G._n!=G.f.length+G.fg.length){G._F=Float32Array.from(G.f);G._G=Float32Array.from(G.fg);G._n=G.f.length+G.fg.length}n+=G._F.length;m+=G._G.length}const A=new Float32Array(n+m);let i=0;for(const G of geos){A.set(G._F,i);i+=G._F.length}for(const G of geos){A.set(G._G,i);i+=G._G.length}
  common(FP,K,o);const u=FP.u;g.uniform3fv(u.L,V3.nor(o.light||[-.5,.75,.45]));g.uniform3fv(u.E,K.eye);g.uniform3fv(u.LO,rgb(o.lo));g.uniform3fv(u.HI,rgb(o.hi));g.uniform1f(u.uH,o.hat??.4);g.bindVertexArray(fva);g.bindBuffer(g.ARRAY_BUFFER,fb);g.bufferData(g.ARRAY_BUFFER,A,g.DYNAMIC_DRAW);
  g.enable(g.POLYGON_OFFSET_FILL);g.polygonOffset(1,1);g.colorMask(false,false,false,false);g.depthFunc(g.LESS);g.uniform1f(u.uA,1);g.drawArrays(g.TRIANGLES,0,n/12);g.colorMask(true,true,true,true);g.depthFunc(g.LEQUAL);g.uniform1f(u.uA,o.fa??.93);g.drawArrays(g.TRIANGLES,0,n/12);
  if(m){g.depthMask(false);g.uniform1f(u.uA,1);g.drawArrays(g.TRIANGLES,n/12,m/12)}g.disable(g.POLYGON_OFFSET_FILL);g.depthMask(false);
  const Lv=[],ey=K.eye;for(const G of geos)for(const e of G.E){let w=e.w;if(e.n0){const v=[ey[0]-e.a[0],ey[1]-e.a[1],ey[2]-e.a[2]];if((V3.dot(v,e.n0)>0)==(V3.dot(v,e.n1)>0))continue;w*=1.35}Lv.push(e.a[0],e.a[1],e.a[2],e.d[0],e.d[1],e.d[2],w,e.al,e.b)}
  common(LP,K,o);const l=LP.u;g.bindVertexArray(lva);g.bindBuffer(g.ARRAY_BUFFER,lb);g.bufferData(g.ARRAY_BUFFER,new Float32Array(Lv),g.DYNAMIC_DRAW);g.uniform1f(l.uW,o.lw??1.9);g.uniform1f(l.uBias,o.bias??.0015);g.uniform1f(l.uFar,o.far??.55);const cnt=Lv.length/9;
  if(o.hid!==0){g.depthFunc(g.GREATER);g.uniform1f(l.uAl,o.hid??.16);g.uniform1f(l.uDash,1);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,cnt)}
  g.depthFunc(g.LEQUAL);g.uniform1f(l.uAl,1);g.uniform1f(l.uDash,0);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,cnt);g.depthMask(true);if(c)c.drawImage(cv3,0,0)}}})();
/* turntable: rings and degree ticks on the ground, so the camera move reads */
function turntable(G,R,y=0,al=.5){const pt=(r,a)=>[r*Math.sin(a),y,r*Math.cos(a)];for(const[r,n]of[[R,96],[R*1.045,96]])for(let i=0;i<n;i++)G.line(pt(r,i*TAU/n),pt(r,(i+1)*TAU/n),.7,al);for(let i=0;i<72;i++){const a=i*TAU/72;G.line(pt(R*(i%6?1.01:.96),a),pt(R*(i%6?1.035:1.085),a),i%6?.6:1,al)}G.line(pt(R*1.12,0),pt(R*1.12,Math.PI),.6,al*.7);G.line(pt(R*1.12,Math.PI/2),pt(R*1.12,-Math.PI/2),.6,al*.7)}
/* drawing-office lettering */
const HALO={};function lab3(c,s,x,y,z,col,al='left',halo){c.font=MONO(z);c.textAlign=al;c.textBaseline='alphabetic';if(halo){c.strokeStyle=halo;c.lineWidth=z*.36;c.lineJoin='round';c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)}
/* dimension line between two 3D points, pushed out by off; p = 0..1 draws it on */
function dim3(c,K,a,b,off,s,p,o){if(p<=0||OFF3)return;const A=K.p(a),Bq=K.p(b),a1=K.p(V3.add(a,off)),b1=K.p(V3.add(b,off)),q=eo(p),m=[(a1[0]+b1[0])/2,(a1[1]+b1[1])/2],e=[[lerp(m[0],a1[0],q),lerp(m[1],a1[1],q)],[lerp(m[0],b1[0],q),lerp(m[1],b1[1],q)]];c.save();c.strokeStyle=c.fillStyle=o.col;c.lineWidth=o.lw||2.4;c.lineCap='butt';c.globalAlpha=cl(p*2)*.55;line(c,A[0],A[1],lerp(A[0],a1[0],1.05),lerp(A[1],a1[1],1.05));line(c,Bq[0],Bq[1],lerp(Bq[0],b1[0],1.05),lerp(Bq[1],b1[1],1.05));c.globalAlpha=1;line(c,...e[0],...e[1]);
 const an=Math.atan2(e[1][1]-e[0][1],e[1][0]-e[0][0]);for(const[k,d]of[[0,0],[1,Math.PI]]){const[x,y]=e[k];c.beginPath();c.moveTo(x,y);for(const s2 of[-1,1])c.lineTo(x+Math.cos(an+d+s2*.2)*22,y+Math.sin(an+d+s2*.2)*22);c.fill()}
 c.globalAlpha=ss(.45,.9,p);const tx=m[0]+(o.dx||0),ty=m[1]+(o.dy||0);lab3(c,s,tx,ty,o.z||34,o.col,o.al||'center',o.halo);c.restore()}
/* leader: a dot on the part, a thin line, a name */
function lead3(c,K,p3,dx,dy,s,p,o){if(p<=0||OFF3)return;const P=K.p(p3),q=eo(p),x=P[0]+dx*q,y=P[1]+dy*q,r=dx>=0?1:-1;c.save();c.strokeStyle=c.fillStyle=o.col;c.lineWidth=o.lw||2.2;circ(c,P[0],P[1],5,o.col);line(c,P[0],P[1],x,y);const h=(o.tail??26)*q;line(c,x,y,x+r*h,y);c.globalAlpha=ss(.4,.8,p);const L=Array.isArray(s)?s:[s];L.forEach((t,i)=>lab3(c,t,x+r*(h+10),y+10+i*(o.z||30)*1.2,o.z||30,i?o.sub||o.col:o.col,r>0?'left':'right',o.halo));c.restore()}

/* helpers for scenes */
const shift=(G,d)=>{const q=[d[0],d[1],d[2]];return{f:G.f.map((v,i)=>i%12<3?v+q[i%12]:v),fg:G.fg.map((v,i)=>i%12<3?v+q[i%12]:v),E:G.E.map(e=>({...e,a:V3.add(e.a,q),d:V3.add(e.d,q)}))}};
/* any rigid move: fn moves points, rn turns directions */
const moved=(G,fn,rn)=>{const mv=F=>{const o=F.slice();for(let i=0;i<F.length;i+=12){const p=fn([F[i],F[i+1],F[i+2]]),n=rn([F[i+3],F[i+4],F[i+5]]);o[i]=p[0];o[i+1]=p[1];o[i+2]=p[2];o[i+3]=n[0];o[i+4]=n[1];o[i+5]=n[2]}return o};return{f:mv(G.f),fg:mv(G.fg),E:G.E.map(e=>({...e,a:fn(e.a),d:fn(e.d),...(e.n0?{n0:rn(e.n0),n1:rn(e.n1)}:{})}))}};
const RY=a=>{const c=Math.cos(a),s=Math.sin(a);return p=>[p[0]*c+p[2]*s,p[1],-p[0]*s+p[2]*c]},RX=a=>{const c=Math.cos(a),s=Math.sin(a);return p=>[p[0],p[1]*c-p[2]*s,p[1]*s+p[2]*c]},RZ=a=>{const c=Math.cos(a),s=Math.sin(a);return p=>[p[0]*c-p[1]*s,p[0]*s+p[1]*c,p[2]]};
const spin=(G,...R)=>{const f=p=>R.reduce((q,r)=>r(q),p);return moved(G,f,f)};
/* draw flat 2D things (letters, marks) on a 3D plane: o = centre, u and v = directions of one local unit (v points down) */
function decal(c,K,o,u,v,fn,n){if(n&&V3.dot(V3.sub(K.eye,o),n)<=0)return;const a=K.p(o),h=1,b=K.p(V3.add(o,V3.mul(u,h))),d=K.p(V3.add(o,V3.mul(v,h)));c.save();c.transform(b[0]-a[0],b[1]-a[1],d[0]-a[0],d[1]-a[1],a[0],a[1]);fn(c);c.restore()}
const ringPts=(r,y,n=72)=>Array.from({length:n+1},(_,i)=>[r*Math.sin(i*TAU/n),y,r*Math.cos(i*TAU/n)]);
const shaft=(a,b,r)=>G=>G.tube(a,b,r,8);
/* globe as geometry: sphere, graticule, coasts; radius 1 unless told */
function globe3(R=1,o={}){const G=new Geo();G.b=o.b||0;const pt=(lo,la,h=1)=>{const a=lo*DEG,b=la*DEG;return[R*h*Math.cos(b)*Math.sin(a),R*h*Math.sin(b),R*h*Math.cos(b)*Math.cos(a)]};G.ball([0,0,0],R*.995,48,24,{col:o.col||'#ffffff',lw:o.rim||1.2});for(let la=-60;la<=60;la+=30)for(let lo=0;lo<360;lo+=6)G.line(pt(lo,la,1.002),pt(lo+6,la,1.002),.5,o.ga??.45);for(let lo=0;lo<360;lo+=30)for(let la=-84;la<84;la+=6)G.line(pt(lo,la,1.002),pt(lo,la+6,1.002),.5,o.ga??.45);for(const r of RINGS){for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];if(Math.abs(a[0]-b[0])>40)continue;G.line(pt(a[0],a[1],1.004),pt(b[0],b[1],1.004),o.cw||1.1,1)}}G.pt=pt;return G}
function pole(G,a,b,r,col){return G.tube(a,b,r,8,col?{col}:{})}
