
const groups={
chemistry:['water','methane','carbon dioxide','atom','benzene'],
biology:['animal cell','plant cell','dna','heart','brain'],
physics:['series circuit','parallel circuit','wave','magnetic field','pendulum'],
astronomy:['earth','saturn','solar system','black hole','moon'],
'earth science':['earth layers','volcano','tectonic plates','crystal'],
engineering:['gear','engine','robot arm','satellite']
};

const descriptions={
water:'Water has one oxygen and two hydrogen atoms in a bent arrangement.',
methane:'Methane has four hydrogen atoms arranged around carbon in a tetrahedron.',
'carbon dioxide':'Carbon dioxide has a linear oxygen–carbon–oxygen structure.',
atom:'A simplified shell model of an atom; electrons are not actually on fixed circular paths.',
benzene:'Benzene has six carbon atoms in a ring with one hydrogen attached to each.',
'animal cell':'A simplified cell showing a nucleus and organelles.',
'plant cell':'A simplified plant cell with a wall, nucleus and chloroplasts.',
dna:'Two strands form a double helix, joined by base pairs.',
heart:'A schematic heart model showing major chambers and vessels.',
brain:'A simplified representation of the two cerebral hemispheres.',
'series circuit':'A battery and two lamps share one path. Opening the switch breaks the whole circuit.',
'parallel circuit':'Two lamp branches connect across a battery. Each branch has its own path.',
wave:'A transverse wave shows displacement along a direction of travel.',
'magnetic field':'Field lines around a bar magnet show the direction of its field.',
pendulum:'A pendulum exchanges gravitational potential and kinetic energy.',
earth:'Earth is a rocky planet with oceans and a protective atmosphere.',
saturn:'Saturn is a gas giant surrounded by rings of ice and rock.',
'solar system':'A schematic, not-to-scale arrangement of the Sun and planets.',
'black hole':'A schematic black hole with an accretion disk, not a relativistic simulation.',
moon:'The Moon is Earth’s natural satellite.',
'earth layers':'A cutaway schematic of the crust, mantle, outer core and inner core.',
volcano:'Magma can rise through a vent and reach the surface.',
'tectonic plates':'Earth’s rigid outer shell is divided into moving plates.',
crystal:'A crystal has an ordered repeating arrangement of particles.',
gear:'A toothed wheel transfers rotational motion.',
engine:'A schematic piston and crank mechanism converts reciprocating motion into rotation.',
'robot arm':'A simplified articulated arm with rotating joints.',
satellite:'A satellite uses instruments and power systems to operate in orbit.'
};

const colors=['#7bbaff','#ff777c','#ffd06c','#82e4b3','#b09aff'];
let group='all',current='',fav=JSON.parse(localStorage.getItem('nexus-fav')||'[]'),angle=.4,tilt=-.2,zoom=1,phase=0,level=1,show=true,frame=0,active=false;
const $=id=>document.getElementById(id);
const all=Object.entries(groups).flatMap(([g,ns])=>ns.map(n=>({g,n})));
const scene=$('scene'),ctx=scene.getContext('2d');

function model(n,t=0){
let a=[];
const ball=(x,y,z,r,c,label='')=>a.push({type:'ball',x,y,z,r,c,label});
const line=(p,q,c='#a4b9d3',r=.045)=>a.push({type:'line',p,q,c,r});
const ring=(r,y,c='#b8c8dd',count=48)=>{
for(let i=0;i<count;i++){
let u=i*2*Math.PI/count,v=(i+1)*2*Math.PI/count;
line([r*Math.cos(u),y,r*Math.sin(u)],[r*Math.cos(v),y,r*Math.sin(v)],c,.025)
}};
const atom=(x,y,z,r,c)=>ball(x,y,z,r,c);
const bond=(p,q)=>line(p,q,'#b8c6dc',.09);

if(['water','methane','carbon dioxide','benzene'].includes(n)){
let p=[[0,0,0]];
if(n==='water'){
atom(0,0,0,.47,'#f65e69');
p=[[-.85,.55,0],[.85,.55,0]];
p.forEach(v=>{bond([0,0,0],v);atom(...v,.29,'#e8f1ff')})
}else if(n==='methane'){
atom(0,0,0,.46,'#53677f');
[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]].forEach(v=>{
v=v.map(x=>x*.55);
bond([0,0,0],v);
atom(...v,.26,'#e8f1ff')
})
}else if(n==='carbon dioxide'){
atom(0,0,0,.4,'#53677f');
[-1,1].forEach(s=>{
bond([0,0,0],[s*1.1,0,0]);
atom(s*1.1,0,0,.4,'#f65e69')
})
}else{
for(let i=0;i<6;i++){
let u=i*Math.PI/3,v=(i+1)*Math.PI/3;
let p=[Math.cos(u),0,Math.sin(u)],q=[Math.cos(v),0,Math.sin(v)],h=[1.55*p[0],0,1.55*p[2]];
bond(p,q);bond(p,h);
atom(...p,.28,'#53677f');
atom(...h,.17,'#e8f1ff')
}}
}
else if(n==='atom'){
ball(0,0,0,.36,'#f27a72');
for(let j=1;j<=3;j++){
ring(j*.45,0,'#6385aa');
for(let i=0;i<j*2;i++){
let u=i*2*Math.PI/(j*2)+t*.3;
ball(j*.45*Math.cos(u),0,j*.45*Math.sin(u),.11,'#74d7ff')
}}
}
else if(n==='dna'){
for(let i=0;i<28;i++){
let y=(i-13.5)*.12,u=i*.42;
let p=[Math.cos(u)*.65,y,Math.sin(u)*.65],q=[-p[0],y,-p[2]];
ball(...p,.13,'#62baff');ball(...q,.13,'#ed82ac');
line(p,q,colors[i%5],.045)
}}
else if(n.includes('circuit')){
let p=[[-1.3,0,-.8],[1.3,0,-.8],[1.3,0,.8],[-1.3,0,.8]];
for(let i=0;i<4;i++)line(p[i],p[(i+1)%4],'#6ebaff',.055);
ball(-1.3,0,0,.25,'#e7a752');
ball(.3,0,-.8,.3,'#ffe080');
if(n==='parallel circuit'){
line([0,0,-.8],[0,0,.8]);
ball(0,0,0,.3,'#ffe080')
}else ball(.3,0,.8,.3,'#ffe080')
}
else if(n==='wave'){
for(let i=0;i<100;i++){
let x=-1.6+i*.032,y=.65*level*Math.sin(x*4-t);
line([x,y,0],[x+.032,.65*level*Math.sin((x+.032)*4-t),0],'#66d8ff',.035)
}}
else if(n==='pendulum'){
let u=.8*Math.sin(t)*level,p=[Math.sin(u)*1.5,1.1-Math.cos(u)*1.5,0];
line([0,1.1,0],p);
ball(...p,.3,'#f4bc69');
ball(0,1.1,0,.12,'#9ab8da')
}
else if(n==='solar system'){
ball(0,0,0,.48,'#ffbf58');
for(let i=1;i<=8;i++){
let r=.55+i*.17,u=t*.15/i+i;
ring(r,0,'#34445d');
ball(r*Math.cos(u),0,r*Math.sin(u),.09+(i===5?.12:0),colors[i%5])
}}
else if(['earth','saturn','moon','black hole','earth layers','volcano','tectonic plates'].includes(n)){
let c=n==='earth'?'#398bc7':n==='saturn'?'#d7b57e':n==='black hole'?'#171222':n==='moon'?'#a6aebd':'#d4774e';
ball(0,0,0,.95,c);
if(n==='saturn'||n==='black hole'){
for(let i=0;i<8;i++)ring(1.12+i*.07,0,n==='saturn'?'#c3a77f':'#ffac54')
}else if(n==='earth'){
for(let i=0;i<25;i++){
let u=i*2.4,v=Math.acos(1-2*(i+.5)/25);
ball(.91*Math.sin(v)*Math.cos(u),.91*Math.cos(v),.91*Math.sin(v)*Math.sin(u),.19,'#69aa78')
}}
else if(n==='earth layers'){
for(let i=0;i<4;i++)ball(0,0,.7+i*.12,.65-i*.13,['#f37c43','#f5b443','#ffdd79','#fff0ab'][i])
}}
else if(n==='animal cell'||n==='plant cell'){
ball(0,0,0,1,n==='plant cell'?'#5c9b70':'#538fb0');
ball(0,.2,.75,.36,'#a58be8');
for(let i=0;i<10;i++){
let u=i*2.4;
ball(.75*Math.cos(u),.65*Math.sin(u),.5,.13,colors[i%5])
}}
else if(n==='heart'||n==='brain'){
for(let i=0;i<18;i++){
let u=i*2.4,v=Math.acos(1-2*(i+.5)/18);
ball(.65*Math.sin(v)*Math.cos(u),.75*Math.cos(v),.55*Math.sin(v)*Math.sin(u),.35,n==='heart'?'#d65b69':'#d998a4')
}}
else if(n==='magnetic field'){
ball(-.45,0,0,.45,'#e75c65');
ball(.45,0,0,.45,'#568de7');
for(let j=0;j<4;j++){
let r=.7+j*.22;
for(let i=0;i<40;i++){
let u=i*2*Math.PI/40,v=(i+1)*2*Math.PI/40;
line([r*Math.cos(u),r*.65*Math.sin(u),0],[r*Math.cos(v),r*.65*Math.sin(v),0],'#7ab8ec',.025)
}}}
else if(n==='crystal'){
for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)
ball(x*.55,y*.55,z*.55,.19,colors[(x+y+z+3)%5])
}
else{
let count=n==='gear'?16:8;
for(let i=0;i<count;i++){
let u=i*2*Math.PI/count;
ball(.85*Math.cos(u),0,.85*Math.sin(u),n==='gear'?.19:.25,colors[i%5])
}
ring(.65,0,'#a4bbd6');
ball(0,0,0,.28,'#b9cbe1');
if(n!=='gear'){
line([0,0,0],[0,1,0],'#a4bbd6',.15);
ball(0,1,0,.24,'#e6b564')
}}
return a
}

function project(p,ang,el,s,w,h){
let [x,y,z]=p;
let X=x*Math.cos(ang)+z*Math.sin(ang),Z=-x*Math.sin(ang)+z*Math.cos(ang),Y=y*Math.cos(el)-Z*Math.sin(el),D=y*Math.sin(el)+Z*Math.cos(el);
let k=4.8/(4.8-D);
return [w/2+X*s*k,h/2-Y*s*k,D,k]
}

function draw(c,n,ang,el,z,t){
let r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5),w=r.width,h=r.height;
if(!w||!h)return;
if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){
c.width=Math.round(w*d);c.height=Math.round(h*d)
}
let g=c.getContext('2d');
g.setTransform(d,0,0,d,0,0);
g.clearRect(0,0,w,h);
let s=Math.min(w,h)*.27*z;
let objs=model(n,t).map(o=>{
if(o.type==='ball'){
let p=project([o.x,o.y,o.z],ang,el,s,w,h);
return {...o,P:p,depth:p[2]}
}
let p=project(o.p,ang,el,s,w,h),q=project(o.q,ang,el,s,w,h);
return {...o,P:p,Q:q,depth:(p[2]+q[2])/2}
}).sort((a,b)=>a.depth-b.depth);

for(let o of objs){
if(o.type==='ball'){
let [x,y,,k]=o.P,r=o.r*s*k;
let grad=g.createRadialGradient(x-r*.35,y-r*.4,r*.05,x,y,r);
grad.addColorStop(0,'#ffffff');
grad.addColorStop(.22,o.c);
grad.addColorStop(1,'#18243a');
g.fillStyle=grad;
g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
}else{
g.strokeStyle=o.c;
g.lineWidth=Math.max(1,o.r*s*2*o.P[3]);
g.lineCap='round';
g.beginPath();
g.moveTo(...o.P.slice(0,2));
g.lineTo(...o.Q.slice(0,2));
g.stroke()
}}
}

function render(){
let q=$('search').value.toLowerCase();
$('intro').hidden=false;
$('viewer').hidden=true;
$('cats').hidden=false;
$('library').hidden=false;
active=false;
$('cats').innerHTML='';
for(let g of ['all',...Object.keys(groups),'favorites']){
let b=document.createElement('button');
b.textContent=g;
b.className=g===group?'active':'';
b.onclick=()=>{group=g;render()};
$('cats').append(b)
}
$('library').innerHTML='';
for(let {g,n} of all.filter(x=>(group==='all'||group===x.g||group==='favorites'&&fav.includes(x.n))&&(x.n+' '+x.g).includes(q))){
let b=document.createElement('button');
b.className='tile';
b.innerHTML='<canvas></canvas><div><span>'+g+'</span><b>'+n+'</b></div>';
b.onclick=()=>openModel(n,g);
$('library').append(b);
draw(b.querySelector('canvas'),n,.6,-.3,.9,0)
}
if(!$('library').children.length)$('library').textContent='no matching models'
}

function openModel(n,g){
current=n;angle=.4;tilt=-.2;zoom=1;level=1;show=true;active=true;
$('intro').hidden=true;
$('cats').hidden=true;
$('library').hidden=true;
$('viewer').hidden=false;
$('category').textContent=g;
$('name').textContent=n;
$('desc').textContent=descriptions[n]||'A simplified educational model.';
$('controls').innerHTML='';
if(['wave','pendulum'].includes(n)){
let l=document.createElement('label');
l.textContent='amplitude';
let r=document.createElement('input');
r.type='range';r.min=.2;r.max=1.5;r.step=.1;r.value=1;
r.oninput=()=>level=+r.value;
l.append(r);$('controls').append(l)
}
updateFav()
}

function updateFav(){
$('fav').textContent=fav.includes(current)?'★ favorite':'☆ favorite'
}

$('fav').onclick=()=>{
fav=fav.includes(current)?fav.filter(x=>x!==current):[...fav,current];
localStorage.setItem('nexus-fav',JSON.stringify(fav));
updateFav()
};

$('reset').onclick=()=>{
angle=.4;tilt=-.2;zoom=1;level=1;
let r=$('controls').querySelector('input');
if(r)r.value=1
};

$('back').onclick=render;

$('home').onclick=e=>{
e.preventDefault();
group='all';
$('search').value='';
render()
};

$('search').oninput=render;

let pts=new Map(),lastDist=0;

scene.onpointerdown=e=>{
scene.setPointerCapture(e.pointerId);
pts.set(e.pointerId,[e.clientX,e.clientY]);
lastDist=0
};

scene.onpointermove=e=>{
if(!pts.has(e.pointerId))return;
let old=pts.get(e.pointerId);
pts.set(e.pointerId,[e.clientX,e.clientY]);
if(pts.size===1){
angle+=(e.clientX-old[0])*.012;
tilt+=(e.clientY-old[1])*.012
}else{
let [a,b]=[...pts.values()],dist=Math.hypot(a[0]-b[0],a[1]-b[1]);
if(lastDist&&dist)zoom=Math.max(.4,Math.min(2.5,zoom*dist/lastDist));
lastDist=dist
}
};

scene.onpointerup=scene.onpointercancel=e=>{
pts.delete(e.pointerId);
lastDist=0
};

scene.onwheel=e=>{
e.preventDefault();
zoom=Math.max(.4,Math.min(2.5,zoom*Math.exp(-e.deltaY*.001)))
};

function loop(ms){
if(active)draw(scene,current,angle,tilt,zoom,ms*.001);
requestAnimationFrame(loop)
}

render();
requestAnimationFrame(loop);
