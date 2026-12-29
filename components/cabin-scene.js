/* 3D cabin window: photographs with real depth behind a modelled frame and blind. The plain photo stays if 3D is unavailable. */
export default async function window3d(){
const box=document.querySelector('.hero .window'),img=box.querySelector('img'),tabs=[...document.querySelectorAll('.views button')];
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const src=s=>document.querySelector(s).getAttribute('src');
const V={
 umrah:{src:img.getAttribute('src'),alt:img.alt,depth:'/window/depth-umrah.webp',fx:.88,mx:.95},
 flights:{src:src('.flights>img'),alt:'A couple with passports and a suitcase walk through a bright departure hall.',depth:'/window/depth-departure.webp',fx:.93,mx:.92},
 pickup:{src:src('.transfer img'),alt:'A driver lifts a suitcase beside an open car boot while a smiling traveller looks on.',depth:'/window/depth-transfer.webp',fx:.62,mx:.5}};
let now='umrah',swap=null;
const mark=k=>tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===k)));
const still=k=>{const v=V[k];img.src=v.src;img.alt=v.alt;const f=(innerWidth>900?v.fx:v.mx)*100;img.style.objectPosition=f+'% '+(innerWidth>900?'40%':'0')};
tabs.forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.view;if(k===now)return;now=k;mark(k);swap?swap(k):still(k)}));
let T;
try{const c=document.createElement('canvas');if(!c.getContext('webgl2'))return;T=await import('three')}catch(e){return}
const pic=async u=>{const i=new Image();i.src=u;await i.decode();const t=new T.Texture(i);t.colorSpace=T.NoColorSpace;t.needsUpdate=true;return t};
const cache={};const get=k=>cache[k]??=Promise.all([pic(V[k].src),pic(V[k].depth)]);
const first=now;let cur;try{cur=await get(first)}catch(e){return}
const M=36,renderer=new T.WebGLRenderer({alpha:true,antialias:true});
const cv=renderer.domElement;cv.className='gl';cv.setAttribute('aria-hidden','true');box.append(cv);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,10,9000);
scene.add(new T.HemisphereLight(0xffffff,0xb4c3d6,2.3));const sun=new T.DirectionalLight(0xfff3df,1.7);sun.position.set(-500,700,900);scene.add(sun);
const clip=`uniform vec2 half_;uniform float r_,zc,s_;varying vec3 vW;
float hole(vec2 p,float g){vec2 q=abs(p)-(half_+g)+r_;return length(max(q,0.))+min(max(q.x,q.y),0.)-r_;}
vec2 seen(){return cameraPosition.xy+(vW.xy-cameraPosition.xy)*((cameraPosition.z-zc)/(cameraPosition.z-vW.z));}`;
const U={half_:{value:new T.Vector2()},r_:{value:1},zc:{value:-70},s_:{value:1},D:{value:1000},map:{value:cur[0]},dep:{value:cur[1]},zn:{value:-85},zf:{value:-330},open:{value:0},look:{value:new T.Vector2()}};
const photo=new T.Mesh(new T.PlaneGeometry(1,1,260,200),new T.ShaderMaterial({uniforms:U,
 vertexShader:`uniform sampler2D dep;uniform float D,zn,zf;varying vec2 vU;varying vec3 vW;
 void main(){vU=uv;float z=mix(zf,zn,texture2D(dep,clamp(uv,.012,.988)).r);vec2 p=(modelMatrix*vec4(position,1.)).xy*(D-z)/D;vW=vec3(p,z);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
 fragmentShader:clip+`uniform sampler2D map;uniform vec2 look;varying vec2 vU;
 void main(){vec2 p=seen();if(hole(p,4.)>0.)discard;vec3 c=texture2D(map,vU).rgb;
 float edge=hole(p+vec2(-16.,20.)*s_,0.);c*=1.-.34*smoothstep(-64.*s_,6.,edge);
 float g=(p.x*.8+p.y*.55)/half_.x+look.x*1.5-.35;c+=.10*smoothstep(.16,.0,abs(g))+.06*smoothstep(.05,.0,abs(g-.34));
 gl_FragColor=vec4(c,1.);}`}));scene.add(photo);
const blind=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({uniforms:{...U},
 vertexShader:`varying vec3 vW;varying vec2 vU;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:clip+`varying vec2 vU;void main(){vec2 p=seen();if(hole(p,4.)>0.)discard;
 float y=vU.y*half_.y*2.;vec3 c=vec3(.925,.94,.955)-.022*smoothstep(.6,1.,abs(fract(y/(34.*s_))*2.-1.));
 float grip=step(y,40.*s_);c=mix(c,vec3(.85,.88,.91),grip);
 vec2 h=vec2(abs(p.x)-52.*s_,abs(y-20.*s_)-4.*s_);if(max(h.x,h.y)<0.)c=vec3(.62,.67,.74);
 c*=1.-.25*smoothstep(-50.*s_,6.,hole(p+vec2(-14.,18.)*s_,0.));gl_FragColor=vec4(c,1.);}`}));blind.visible=false;scene.add(blind);
const shell=new T.MeshStandardMaterial({color:0xf3f6f9,roughness:.5}),seal=new T.MeshStandardMaterial({color:0x9fadbd,roughness:.75});
let frame,rim,W,H,D,S,ox=0,oy=0;
const rr=(P,w,h,r)=>{const x=w/2,y=h/2,p=new P();p.moveTo(-x+r,-y);p.lineTo(x-r,-y);p.absarc(x-r,-y+r,r,-Math.PI/2,0);p.lineTo(x,y-r);p.absarc(x-r,y-r,r,0,Math.PI/2);p.lineTo(-x+r,y);p.absarc(-x+r,y-r,r,Math.PI/2,Math.PI);p.lineTo(-x,-y+r);p.absarc(-x+r,-y+r,r,Math.PI,Math.PI*1.5);return p};
const ring=(out,inn,depth,bev,mat,z)=>{const a=rr(T.Shape,W+2*out,H+2*out,R+out);a.holes.push(rr(T.Path,W+2*inn,H+2*inn,R+inn));const g=new T.ExtrudeGeometry(a,{depth,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev,bevelOffset:-bev,bevelSegments:6,curveSegments:40});const m=new T.Mesh(g,mat);m.position.z=z;return m};
let R=150;
function fit(){const i=cur[0].image,a=i.naturalWidth/i.naturalHeight,z=1.09,w=Math.max(W,H*a)*z,h=w/a;const f=innerWidth>900?V[shown].fx:V[shown].mx,spare=(w-W)/2,pad=26*S;
 const x=Math.max(-spare+pad,Math.min(spare-pad,(.5-f)*(w-W)));photo.scale.set(w,h,1);photo.position.set(spare>pad?x:0,innerWidth>900?0:-(h-H)/2+8*S,0)}
let shown=first;
function size(){W=box.clientWidth;H=box.clientHeight;if(!W||!H)return;R=Math.min(parseFloat(getComputedStyle(box).borderTopLeftRadius)||90,W/2,H/2);S=Math.max(.5,Math.min(1,Math.min(W,H)/560));
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75));renderer.setSize(W+2*M,H+2*M,false);cv.style.width=W+2*M+'px';cv.style.height=H+2*M+'px';
 cam.aspect=(W+2*M)/(H+2*M);D=(H/2+M)/Math.tan(Math.PI/12);cam.updateProjectionMatrix();
 U.half_.value.set(W/2,H/2);U.r_.value=R;U.s_.value=S;U.D.value=D;U.zc.value=-66*S;U.zn.value=-84*S;U.zf.value=-340*S;
 for(const m of [frame,rim])if(m){scene.remove(m);m.geometry.dispose()}
 const b=9*S,d=48*S;frame=ring(20*S+4,0,d,b,shell,-d-b);rim=ring(12*S,-7*S,16*S,3*S,seal,-d-b-19*S);scene.add(frame,rim);
 blind.scale.set(W+30,H+20,1);blind.position.z=-60*S;fit();wake()}
/* Movement: pointer, drag, gentle idle sway */
let tx=0,ty=0,busy=0,vis=true,run=false,t0=performance.now(),held=false,sx=0,sy=0,bx=0,by=0;
const hero=box.closest('.hero'),lim=v=>Math.max(-1,Math.min(1,v));
hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||calm.matches&&!held)return;busy=performance.now();if(held){tx=lim(bx-(e.clientX-sx)/160);ty=lim(by+(e.clientY-sy)/160)}else{const r=box.getBoundingClientRect();tx=lim((e.clientX-r.left-r.width/2)/(innerWidth*.5));ty=lim(-(e.clientY-r.top-r.height/2)/(innerHeight*.5))}wake()});
box.addEventListener('pointerdown',e=>{if(e.target.closest('.views'))return;held=true;sx=e.clientX;sy=e.clientY;bx=tx;by=ty;box.classList.add('held');box.setPointerCapture(e.pointerId)});
box.addEventListener('pointermove',e=>{if(!held||e.pointerType!=='touch')return;busy=performance.now();tx=lim(bx-(e.clientX-sx)/110);wake()});
const drop=()=>{held=false;box.classList.remove('held')};box.addEventListener('pointerup',drop);box.addEventListener('pointercancel',drop);
let b0=null,shut=0,next=null;
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
swap=async k=>{const i=V[k];img.alt=i.alt;if(calm.matches){try{const t=await get(k);if(now!==k)return;put(k,t)}catch(e){}return}
 next=null;if(b0===null)b0={t:performance.now(),from:shut,to:1};else b0={t:performance.now(),from:shut,to:1};wake();
 try{const t=await get(k);if(now===k)next=[k,t]}catch(e){b0={t:performance.now(),from:shut,to:0}}wake()};
const put=(k,t)=>{cur=t;shown=k;U.map.value=t[0];U.dep.value=t[1];fit();wake()};
function draw(t){run=false;
 if(!vis||document.hidden)return;
 if(b0){const q=Math.min(1,(t-b0.t)/520);shut=b0.from+(b0.to-b0.from)*ease(Math.max(0,q));if(q===1){if(b0.to===1){if(next){put(...next);next=null;b0={t:t+90,from:1,to:0}}}else b0=null}}
 blind.visible=shut>.001;blind.position.y=(H+22)*(1-shut);
 let gx=tx,gy=ty;const idle=!calm.matches&&!held&&t-busy>2200;
 if(idle){const s=(t-t0)/1000;gx=Math.sin(s*.55)*.62;gy=Math.sin(s*.38)*.3}
 ox+=(gx-ox)*.06;oy+=(gy-oy)*.06;
 cam.position.set(ox*D*.15,oy*D*.085,D);cam.lookAt(0,0,-20);U.look.value.set(ox,oy);
 renderer.render(scene,cam);box.classList.add('on');
 if(!calm.matches||held||b0||Math.abs(gx-ox)+Math.abs(gy-oy)>.002)wake()}
function wake(){if(!run){run=true;requestAnimationFrame(draw)}}
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)wake()}).observe(box);
document.addEventListener('visibilitychange',wake);calm.addEventListener('change',()=>{tx=ty=0;wake()});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();swap=null;box.classList.remove('on');cv.remove();still(now)});
new ResizeObserver(size).observe(box);size();
if(now!==first)swap(now);
setTimeout(()=>{get('flights').catch(()=>{});get('pickup').catch(()=>{})},2500);
}
