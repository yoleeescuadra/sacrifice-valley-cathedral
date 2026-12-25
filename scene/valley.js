import * as THREE from './three.module.js';
const options=new URLSearchParams(location.search),fil=options.get('lang')==='fil';
const ASSETS={"concrete.jpg":"art/concrete.webp","earth.jpg":"art/earth.webp","grass.jpg":"art/grass.webp","iron.jpg":"art/iron.webp","marble.jpg":"art/marble.webp","road.jpg":"art/road.webp","roof.jpg":"art/roof.webp","sky.jpg":"art/sky.webp","stone.jpg":"art/stone.webp","wall.jpg":"art/wall.webp"},AMBIENCE='art/courtyard.wav';
const lite=matchMedia('(pointer:coarse)').matches || innerWidth<=720 || (navigator.deviceMemory||8)<=4;
const T=THREE, V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), TAU=Math.PI*2;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n)), smooth=(a,b,v)=>{const u=clamp((v-a)/(b-a),0,1);return u*u*(3-2*u)};
const mix=(a,b,t)=>a+(b-a)*t;
function random(s){return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)}
const $=id=>document.getElementById(id), scene=new T.Scene(), camera=new T.PerspectiveCamera(58,1,.065,1800);
const renderer=new T.WebGLRenderer({canvas:$('world'),antialias:!lite,alpha:false,powerPreference:'high-performance'});
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;
renderer.toneMapping=T.NeutralToneMapping;
renderer.toneMappingExposure=1.045;
const anim=[],animate=fn=>anim.push(fn);
const asset=k=>ASSETS[k]||null;
const maps={}, texCache=new Map();
async function loadMaps(){
 await Promise.all(Object.keys(ASSETS).map(async name=>{
  const img=new Image();img.src=ASSETS[name];await img.decode();
  const key=name.split('.')[0]; let src=img;
  // Balance the shades of the real materials under one illumination.
  const cfg={wall:[.38,1.74],concrete:[.54,1.47],road:[.9,1.63],roof:[.9,2.0],iron:[.98,1.55],stone:[.86,1],earth:[.93,1.74],grass:[.85,1.06],marble:[.68,1.05]}[key];
  if(cfg||(lite&&key==='sky')){
   const c=document.createElement('canvas');const scale=lite?Math.min(1,(key==='sky'?2048:1024)/Math.max(img.width,img.height)):1;
   c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);
   const p=c.getContext('2d');if(cfg)p.filter='contrast('+cfg[0]+') brightness('+cfg[1]+') saturate('+(key==='iron'?.44:key==='earth'?.51:.34)+')';p.drawImage(img,0,0,c.width,c.height);
   src=c;
  }
  let tex=new T.Texture(src); tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true;
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(lite?2:8,renderer.capabilities.getMaxAnisotropy());maps[key]=tex;
 }));
}
function texture(key,rx=1,ry=1){
 const tag=key+'_'+rx+'_'+ry;
 if(!texCache.has(tag)){const t=maps[key].clone();t.repeat.set(rx,ry);texCache.set(tag,t)}
 return texCache.get(tag)
}
// Merge compatible static shapes without losing local rotations, texture coordinates or normals.
function batch(root) {
 const buckets=new Map();root.updateWorldMatrix(true,true);
 const inv=root.matrixWorld.clone().invert();
 root.traverse(m=>{
  if(!m.isMesh||m.isInstancedMesh||Array.isArray(m.material))return;
  const g=m.geometry, {position:p,normal:n,uv,color}=g.attributes;
  const id=m.material.uuid+'|'+m.castShadow+'|'+m.receiveShadow+'|'+m.renderOrder;
  if(!buckets.has(id))buckets.set(id,{mat:m.material,els:[],vs:0,is:0,cs:m.castShadow,rs:m.receiveShadow,order:m.renderOrder,colors:!!color});
  const b=buckets.get(id);
  b.els.push({m,g,p,n,uv,color,matrix:new T.Matrix4().multiplyMatrices(inv,m.matrixWorld)});
  b.vs+=p.count;b.is+=g.index?g.index.count:p.count;
 });
 for(const {mat,els,vs,is,cs,rs,order,colors} of buckets.values()){
  if(els.length<2)continue;
  const g=new T.BufferGeometry(), positions=new T.BufferAttribute(new Float32Array(vs*3),3), normals=new T.BufferAttribute(new Float32Array(vs*3),3), texcoords=new T.BufferAttribute(new Float32Array(vs*2),2), ind=vs>=65535?new Uint32Array(is):new Uint16Array(is), cols=colors?new T.BufferAttribute(new Float32Array(vs*3),3):null;
  let start=0,idx=0; const v=V(),normalM=new T.Matrix3();
  for(const {m,g:a,p,n,uv,color,matrix} of els){
   normalM.getNormalMatrix(matrix);
   for(let k=0;k<p.count;k++){
    v.fromBufferAttribute(p,k).applyMatrix4(matrix);positions.setXYZ(k+start,v.x,v.y,v.z);
    if(n){v.fromBufferAttribute(n,k).applyNormalMatrix(normalM);normals.setXYZ(k+start,v.x,v.y,v.z)}
    if(uv)texcoords.copyAt(k+start,uv,k);
    if(cols&&color)cols.copyAt(k+start,color,k);
   }
   let count=a.index?a.index.count:p.count,rev=matrix.determinant()<0;
   for(let q=0;q<count;q++){
    let l=rev?q+(q%3===1?1:q%3===2?-1:0):q; ind[idx++]=start+(a.index?a.index.getX(l):l)
   }
   start+=p.count;m.removeFromParent();
  }
  g.setAttribute('position',positions);g.setAttribute('normal',normals);g.setAttribute('uv',texcoords);g.setIndex(new T.BufferAttribute(ind,1));
  if(cols)g.setAttribute('color',cols);
  const m=new T.Mesh(g,mat);m.castShadow=cs;m.receiveShadow=rs;m.renderOrder=order;root.add(m);
 }
}
const obstacles=[], cells=new Map();
function register(o,size){
 obstacles.push(o);
 for(let x=Math.floor((o.x-size)/8);x<=Math.floor((o.x+size)/8);x++)
 for(let z=Math.floor((o.z-size)/8);z<=Math.floor((o.z+size)/8);z++){
  const key=x*65536+z;
  if(!cells.has(key))cells.set(key,[]);
  cells.get(key).push(o)
 }
}
function blockCircle(x,z,r){register({x,z,r},r+2)}
function blockBox(x,z,w,d,a=0){register({x,z,w:w*.5,d:d*.5,co:Math.cos(a),si:Math.sin(a)},Math.hypot(w,d)*.5+2)}
function occupied(x,z,r=.28){
 let set=cells.get(Math.floor(x/8)*65536+Math.floor(z/8));if(!set)return false;
 for(const o of set){
  const dx=x-o.x,dz=z-o.z;
  if(o.r!==undefined){if(dx*dx+dz*dz<(o.r+r)**2)return true}
  else if(Math.abs(dx*o.co-dz*o.si)<o.w+r&&Math.abs(dx*o.si+dz*o.co)<o.d+r)return true
 }
 return false
}
function blocked(x,z,r=.3){
 return (Math.abs(x)<32+r&&z>-19-r&&z<57+r)||(Math.abs(x)<4.8+r&&z>55&&z<169)||(z>96&&z<128)||(x>3&&x<18&&z>76&&z<90)||occupied(x,z,r);
}
function groundRaw(x,z){
 const r=Math.hypot(x,z),a=Math.abs(x);
 const side=smooth(34,76,a), rise=smooth(60,94,z);
 let h=-3*rise;
 h+=4.8*smooth(12.5,27,x)*(1-smooth(10,19,Math.abs(z-83)));
 h+=Math.max(side,smooth(24,87,-z),smooth(167,210,z))*(1.77*Math.sin(x*.062-z*.015)+.8*Math.sin(z*.14+x*.054)+1.6);
 h+=Math.max(smooth(5,30,a),smooth(167,210,z),smooth(0,20,-z))*smooth(90,340,r)*(14+9*Math.sin(x*.032+z*.004)+8*Math.cos(z*.034)+4*Math.cos(x*.074-z*.067));
 return mix(h,-6.6,smooth(97,101,z)*(1-smooth(123,127,z)));
}
function ground(x,z){
 if(Math.abs(x)<3.4&&z>=95&&z<=129)return -3;
 const r=Math.hypot(x,z);
 if(r<18.95)return Math.min(5,Math.ceil((18.95-r)/.36))*.18;
 return Math.max(groundRaw(x,z),ctx.villageFloor?.(x,z)??-Infinity);
}
function canWalk(x,z){
 if(Math.abs(x)>83||z< -87||z>165)return false;
 if(z>97.5&&z<126.5&&Math.abs(x)>2.68)return false;
 return !occupied(x,z,.26)
}
const ctx={THREE,scene,ground,groundRaw,blocked,blockCircle,blockBox,asset,texture,animate,random,batch};
function lightValley(){
 const sky=new T.Mesh(new T.SphereGeometry(1470,72,42),new T.MeshBasicMaterial({map:maps.sky,side:T.BackSide,fog:false,toneMapped:false,depthWrite:false}));
 sky.rotation.y=2.25;sky.renderOrder=-100;scene.add(sky);
 animate(()=>sky.position.copy(camera.position));
 scene.background=new T.Color(0xe4ecf0);
 scene.fog=new T.FogExp2(0xe3e5df,.00258);
 const hemi=new T.HemisphereLight(0xd4e3ff,0xcebfac,1.71);scene.add(hemi);
 const sun=new T.DirectionalLight(0xfff1da,2.95);
 sun.target.position.set(0,0,39);sun.position.set(69,96,95);sun.castShadow=true;
 const sh=sun.shadow,range=103;
 sh.mapSize.setScalar(lite?2048:4096);Object.assign(sh.camera,{left:-range,right:range,top:range,bottom:-range,near:2,far:295});
 sh.camera.updateProjectionMatrix();sh.normalBias=.036;sh.bias=-.00016;sh.radius=2.3;
 scene.add(sun,sun.target);
 const bounce=new T.PointLight(0xfff6e2,20,18,1.56);bounce.position.set(0,5.86,-2);scene.add(bounce);
 const wash=new T.PointLight(0xffe5bd,8,9,1.35);wash.position.set(0,5,-9.4);scene.add(wash);
 // Two staggered ridgelines with nested spurs and hazy foothills, beyond the buildings.
 const ridgeShape=(a,k)=>.5*Math.sin(3*a+1.1+k)+.34*Math.cos(7*a-.9+2*k)+.17*Math.sin(12*a+5.9+k)+.098*Math.sin(29*a+.7*k)+.041*Math.cos(63*a+3*k)+.025*Math.sin(125*a+5*k)+.014*Math.sin(256*a+8*k)+.011*Math.sin(349*a+3.1*k);
 for(let k=0;k<2;k++){
  const rng=random(593+k);let pos=[],colors=[],idx=[],n=768;
  const face=new T.Color(k?0x718186:0x4a614e),crest=new T.Color(k?0x809098:0x677968);
  const bands=lite?8:18;
  for(let b=0;b<=bands;b++){
   const t=b/bands;
   for(let i=0;i<=n;i++){
    let a=i/n*TAU,h=ridgeShape(a,k),offset=ridgeShape(a+.12,k+4),r=(k?440:235)+t*(k?440:326)+t*65*offset;
    const height=-11+t*((k?112:65)+(k?62:38)*h)+Math.sin(t*3.14159)*(10*offset+8*Math.sin(33*a+offset*1.4)+13*Math.sin(8*a+.02*t)+4*rng());
    pos.push(r*Math.sin(a),height,r*Math.cos(a));
    let tint=face.clone().lerp(crest,t*t).multiplyScalar(.69+.18*offset+.21*Math.sin(33*a+offset*1.4)+.18*rng());
    colors.push(tint.r,tint.g,tint.b);
    if(i&&b){const x=b*(n+1)+i;idx.push(x-n-2,x-n-1,x,x-n-2,x,x-1)}
   }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(idx);
  const m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false,toneMapped:false});
  m.onBeforeCompile=s=>{
   s.uniforms.slope={value:texture('grass')};
   s.vertexShader='varying vec3 hillside;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhillside=position;');
   s.fragmentShader='varying vec3 hillside; uniform sampler2D slope;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`vec2 fuv=vec2(hillside.x+hillside.z,hillside.y+.41*hillside.z);
   vec3 shrub=texture2D(slope,fuv*.023).rgb;
   outgoingLight*=.63+shrub*1.79+texture2D(slope,fuv*.006).r;
   float distant=smoothstep(0.,1200.,length(hillside-cameraPosition));
   outgoingLight=mix(outgoingLight,vec3(.63,.71,.79),.043+.77*distant);
   #include <opaque_fragment>`)
  };
  scene.add(new T.Mesh(g,m))
 }
}
function makeTerrain(){
 function geometry(xs,zs,fn,freq,colors){
  const pos=[],uv=[],idx=[],col=[],nx=xs.length;
  for(let j=0;j<zs.length;j++)for(let i=0;i<nx;i++){
   const x=xs[i],z=zs[j],h=fn(x,z);
   pos.push(x,h,z);uv.push(x/freq,-z/freq);
   if(colors){const c=colors(x,z,h);col.push(c.r,c.g,c.b)}
   if(j&&i){const q=j*nx+i;idx.push(q-nx-1,q-1,q,q-nx-1,q,q-nx)}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(colors)g.setAttribute('color',new T.Float32BufferAttribute(col,3));
  g.setIndex(idx);g.computeVertexNormals();return g;
 }
 const axis=(a,b)=>{
  if(lite){
   const knots=new Set();
   for(let i=-480;i<a;i+=10)knots.add(i);
   for(let i=a;i<=b;i+=2)knots.add(i);
   for(let i=b+10;i<=480;i+=10)knots.add(i);
   if(b===178){
    for(let z=63;z<=101;z+=2)knots.add(z);
    for(let z=123;z<=129;z+=2)knots.add(z);
   }else{
    for(let x=11;x<=29;x+=2)knots.add(x);
   }
   return Array.from(knots).sort((u,v)=>u-v);
  }
  let ar=[];for(let i=-480;i<a;i+=5)ar.push(i);for(let i=a;i<=b;i++)ar.push(i);for(let i=b+5;i<=480;i+=5)ar.push(i);return ar};
 const land=geometry(axis(-90,90),axis(-90,178),(x,z)=>groundRaw(x,z)-.038,12,(x,z,h)=>{
  const lawn=new T.Color(0x82a95e), soil=new T.Color(0xe9dbb9);
  const f=Math.sin(x*.12-z*.05)+Math.sin(z*.146+x*.026)+Math.cos(x*.33-z*.15)+Math.cos(z*.54+x*.28)*.41;
  return lawn.lerp(soil,clamp(.29+.18*f+(1-smooth(0,9,Math.abs(x)))*.57,.08,1)).multiplyScalar(.78+.099*f)
 });
 const landmat=new T.MeshStandardMaterial({map:texture('earth'),roughness:1,vertexColors:true});
 landmat.onBeforeCompile=s=>{s.uniforms.broken={value:texture('grass')};s.fragmentShader='uniform sampler2D broken;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=0.64+1.72*texture2D(broken,mat2(0.37,-.29,.29,.37)*vMapUv).rgb;')};
 const terrain=new T.Mesh(land,landmat);terrain.receiveShadow=true;scene.add(terrain);
 const rng=random(261),tilesPerMetre=lite?1:2,axisN=(a,b)=>Array.from({length:(b-a)*tilesPerMetre+1},(_,i)=>a+i/tilesPerMetre);
 let plaza=geometry(axisN(-32,32),axisN(-20,56),()=>0,7,(x,z)=>{
  let rim=Math.min(32-Math.abs(x),56-z,z+20,Math.max(0,Math.hypot(x,z)-18.95));
  const factor=.62+.34*smooth(0,1.95,rim)+.025*Math.cos(x*3.53)+.039*rng()+.043*Math.sin(x*.457-z*.145);
  return new T.Color(0xfdf8ee).multiplyScalar(factor)
 });
 const pavement=new T.MeshStandardMaterial({map:texture('road'),vertexColors:true,roughness:.87,bumpMap:texture('concrete'),bumpScale:.035});
 pavement.onBeforeCompile=s=>{
  s.uniforms.stain={value:texture('concrete')};
  s.fragmentShader='uniform sampler2D stain;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  vec2 slabs=vMapUv*1.75;vec2 f=abs(fract(slabs-.5)-.5);
  vec2 line=smoothstep(vec2(0.),fwidth(slabs)+.002, f);
  vec3 mask=texture2D(stain,mat2(0.49,-.46,.46,.49)*vMapUv).rgb;
  float randP=fract(sin(dot(floor(slabs),vec2(13.17,71.91)))*4391.82);
  diffuseColor.rgb*=(.94+.09*randP)*(.61+vec3(.81)*mask)*(.86+.14*min(line.x,line.y));`);
 };
 const court=new T.Mesh(plaza,pavement);court.receiveShadow=true;scene.add(court);
 // Cast soft contact shadows at the bases of the larger objects.
 const c=document.createElement('canvas');c.width=c.height=1024;const p=c.getContext('2d');p.scale(16,1024/76);p.translate(32,20);
 p.fillStyle='rgba(43,35,26,.7)';p.filter='blur(8px)';
 for(const o of obstacles){
  if(Math.abs(o.x)>33||o.z< -21||o.z>57||Math.hypot(o.x,o.z)<17.8)continue;
  p.save();p.translate(o.x,o.z);
  if(o.r){p.beginPath();p.arc(0,0,o.r+.31,0,TAU);p.fill()}
  else{p.rotate(-Math.atan2(o.si,o.co));p.fillRect(-o.w-.21,-o.d-.24,2*o.w+.42,2*o.d+.48)}p.restore()
 }
 const ao=new T.Mesh(new T.PlaneGeometry(64,76),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,opacity:.81}));
 ao.rotation.x=-Math.PI/2;ao.position.set(0,.004,18);scene.add(ao);
}
// Dimensions estimated from the facade, courtyard, roof orbit and historical stills.
function makeChurch(ctx){
 const root=new T.Group();root.name='Sacrifice Valley Cathedral';scene.add(root);
 const rng=random(1725),step=TAU/16,ap=15.86,half=Math.tan(step/2)*ap;
 const palette=(color,map=null,opts={})=>new T.MeshStandardMaterial({color,map,roughness:.83,...opts});
 const render=(p,g,m,x=0,y=0,z=0,casts=true)=>{
  const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=casts;o.receiveShadow=true;p.add(o);return o
 };
 const group=(p,x=0,y=0,z=0,a=0)=>{const g=new T.Group();g.rotation.y=a;g.position.set(x,y,z);p.add(g);return g};
 const polar=(p,a,r,y=0)=>group(p,Math.sin(a)*r,y,Math.cos(a)*r,a);
 function box(p,m,x,y,z,w,h,d){
  const g=new T.BoxGeometry(w,h,d);
  if(m.map&&m!==signMat){let uv=g.attributes.uv;
   for(let i=0;i<24;i++){const f=i>>3;uv.setXY(i,uv.getX(i)*(f===0?d:w)/3,uv.getY(i)*(f===1?d:h)/3)}
  }
  return render(p,g,m,x,y,z);
 }
 function cyl(p,m,x,y,z,r,h,rt=r,n=24,open=false){
  return render(p,new T.CylinderGeometry(rt,r,h,n,1,open),m,x,y,z)
 }
 function rod(p,m,A,B,r,n=7){
  let a=V(...A),b=V(...B),center=a.clone().lerp(b,.5),d=b.sub(a);
  const o=cyl(p,m,...center.toArray(),r,d.length(),r,n,true);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o;
 }
 const plaster=palette(0xfffcf5,texture('wall')), dirty=palette(0xc6c6be,texture('wall')),blue=palette(0x329ff7,texture('wall')),deep=palette(0x125687),
 porcelain=palette(0xf1f3f2),ivory=palette(0xfffdf4),slate=palette(0x353b42),beige=palette(0xd9d6c7),
 steel=palette(0xc4c9ca,null,{metalness:.38,roughness:.33}),brass=palette(0xcb9648,null,{metalness:.43,roughness:.42}),dark=palette(0x19292d),
 glass=palette(0x224659,null,{roughness:.24,metalness:.12}),gateIron=palette(0x263f53),brown=palette(0x5d4538),sand=palette(0xc8c3b5,texture('concrete'));
 const signMat=(()=>{
  const c=document.createElement('canvas');c.width=1024;c.height=192;const p=c.getContext('2d');
  p.fillStyle='#ecebe0';p.fillRect(0,0,1024,192);p.strokeStyle='#546b70';p.lineWidth=9;p.strokeRect(8,8,1008,176);
  p.textAlign='center';p.fillStyle='#223338';p.font='bold 50px Georgia';p.fillText('CHURCH OF THE',512,77);
  p.font='bold 76px Georgia';p.fillText('MOST HOLY TRINITY',512,157);
  let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return palette(0xffffff,t)
 })();
 // Tile joints follow the curve of the concentric risers.
 function tiles(steps){
  const c=document.createElement('canvas');c.width=c.height=1024;const a=c.getContext('2d');a.fillStyle=steps?'#858786':'#5d6466';a.fillRect(0,0,1024,1024);
  const N=steps?8:6,l=1024/N;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){
   const x=i*l,y=j*l,g=rng();a.save();a.beginPath();a.rect(x+1,y+1,l-2,l-2);a.clip();
   a.translate(x+l*.5,y+l*.5);a.rotate(Math.floor(rng()*4)*Math.PI/2);
   a.filter='saturate(0.2) brightness('+(steps?1.38+g*.10:.77+g*.39)+')';
   a.drawImage(maps.marble.image,Math.floor(rng()*710),Math.floor(rng()*710),202,202,-l*.5,-l*.5,l,l);
   a.filter='none';a.fillStyle=steps?'#cad4dd36':'#7491a132';a.fillRect(-l*.5,-l*.5,l,l);
   a.restore()
  }
  const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8;map.colorSpace=T.SRGBColorSpace;return map;
 }
 const riser=tiles(true),tread=palette(0xffffff,riser,{roughness:.56}),stairSide=palette(0xdbdfe3,riser);
 const sanctuary=palette(0xe3edea,tiles(false),{roughness:.23});
 function disk(r1,r2,y,material,scale) {
  const g=new T.RingGeometry(r1,r2,256,1);g.rotateX(-Math.PI/2);
  let a=g.attributes.position,uv=g.attributes.uv;
  for(let i=0;i<a.count;i++)uv.setXY(i,a.getX(i)/scale,a.getZ(i)/scale);
  render(root,g,material,0,y,0,false);
 }
 disk(0,15.97,.9,sanctuary,4.1);
 for(let i=0;i<5;i++){
  let r=18.95-i*.36,y=(i+1)*.18;
  const geo=new T.CylinderGeometry(r,r,.182,256,1,true),u=geo.attributes.uv;
  for(let j=0;j<u.count;j++)u.setXY(j,Math.round(r*TAU/3)*u.getX(j),u.getY(j)*.125);
  render(root,geo,stairSide,0,y-.091,0);
  disk(i===4?15.967:r-.361,r+.014,y,tread,3);
  cyl(root,beige,0,y-.025,0,r+.014,.035,r+.014,256,true);
 }
 // Blue steel frames with open lattice and inset white crosses.
 const meshMat=(()=>{
  const c=document.createElement('canvas');c.width=c.height=128;const p=c.getContext('2d');p.lineWidth=11;p.strokeStyle='#173448';
  p.beginPath();p.moveTo(0,0);p.lineTo(128,128);p.moveTo(0,128);p.lineTo(128,0);p.stroke();
  const m=new T.CanvasTexture(c);m.repeat.set(12,26);m.wrapS=m.wrapT=T.RepeatWrapping;m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;
  return palette(0xffffff,m,{alphaTest:.075,transparent:true,opacity:.98,side:T.DoubleSide,depthWrite:false});
 })();
 function gate(p,width=3.01,height=3.18,open=false){
  for(const s of [-1,1]){
   const wing=group(p,s*width/2,.916,.025,open?-s*1.52:0);
   const w=width/2,x=-s*w/2;
   render(wing,new T.PlaneGeometry(w,height),meshMat,x,height/2,0,false);
   for(let k=0;k<3;k++)box(wing,gateIron,x,height*k/2,0,w,.055,.047);
   for(let k=0;k<2;k++)box(wing,gateIron,-s*w*k,height/2,0,.052,height,.047);
   for(let k=0;k<3;k++)box(wing,deep,-s*.025,height*(.1+.4*k),.04,.06,.135,.064);
   for(const side of [-1,1]){
    for(let k=0;k<2;k++)box(wing,ivory,-s*(w-.37),1.776+.118*k,side*.055,.69,.036,.021);
    for(let k=0;k<2;k++){
     box(wing,ivory,-s*(w-.092),k?2.22:1.152,side*.055,.037,k?.65:1.249,.021);
     box(wing,ivory,-s*(w-.05),k?2.545:.528,side*.055,.103,.039,.021);
    }
    box(wing,ivory,-s*(w-.709),1.835,side*.055,.036,.142,.021)
   }
   rod(wing,brass,[-s*(w-.196),1.07,.085],[-s*(w-.196),1.34,.085],.021);
  }
 }
 function arch(p,y,w,z){
  const r=w*.5;
  const disc=render(p,new T.CircleGeometry(r,32,0,Math.PI),glass,0,y,z);
  disc.scale.y=.74;
  const inside=render(p,new T.CircleGeometry(r,32,0,Math.PI),paletteGlass,0,y,-.2);inside.rotation.y=Math.PI;inside.scale.y=.74;
  for(const s of [-1,1]){
   const a=render(p,new T.TorusGeometry(r,.055,6,36,Math.PI),s===1?blue:ivory,0,y,s===1?z+.024:-.227);a.scale.y=.74;
   for(const v of [-.76,.76,0])rod(p,s===1?blue:ivory,[0,y,s*.23],[Math.sin(v)*r,y+.74*r*Math.cos(v),s*.23],.036);
  }
  box(p,blue,0,y,z,w+.08,.085,.13);
 }
 const paletteGlass=palette(0xcddd97,null,{emissive:0x74854e,emissiveIntensity:.6});
 for(let j=-7;j<=8;j++){
  const a=step*j, p=polar(root,a,ap), wide=Math.abs(j)<=5,open=j===1;
  const collider=(u,w,th=.39)=>blockBox(Math.sin(a)*ap+Math.cos(a)*u,Math.cos(a)*ap-Math.sin(a)*u,w,th,a);
  const wall=(x,y,w,h)=>box(p,plaster,x,y,0,w,h,.38);
  if(wide){
   const w=half-1.53;
   for(const s of [-1,1]){
    wall(s*(1.53+w/2),3.99,w+.009,6.18);
    box(p,blue,s*(1.53+w/2),1.034,0,w+.014,.268,.419);
    box(p,blue,s*1.556,2.526,0,.112,3.28,.47);
   }
   wall(0,5.616,3.078,2.932);box(p,blue,0,4.121,0,3.22,.112,.47);
   gate(p,3.01,3.17,open);
   if(open){for(const s of [-1,1]){collider(s*(1.53+w/2),w);blockBox(Math.sin(a)*(ap-.69)+s*1.5*Math.cos(a),Math.cos(a)*(ap-.69)-s*1.5*Math.sin(a),.1,1.52,a)}}
   else collider(0,2*half+.06);
   if(Math.abs(j)>=2)arch(p,4.68,3.02,.201);
   else{
    box(p,dark,0,5.62,.196,1.64,.82,.042);
    for(let k=0;k<=4;k++)box(p,dirty,0,5.2+k*.207,.266,1.72,.055,.147).rotation.x=.25;
    for(const x of [-.85,0,.85])box(p,dirty,x,5.62,.252,.069,.88,.152);
    if(!j){box(p,dirty,0,4.728,.218,3.23,.646,.128);render(p,new T.PlaneGeometry(3.19,.602),signMat,0,4.726,.287)}
   }
  }else{
   wall(0,3.99,2*half+.025,6.18);box(p,blue,0,1.034,0,2*half+.025,.268,.419);collider(0,2*half+.06);
  }
  // Piers, water stains, lamps and under-eave support rafters
  box(p,plaster,half-.01,3.986,.205,.18,6.155,.17);
  box(p,blue,half-.01,1.032,.242,.2,.262,.18);
  box(p,dirty,half-.01,6.45,.309,.095,.12,.42);
  box(p,slate,half-.01,6.42,.53,.32,.159,.18).rotation.x=-.39;
  box(p,ivory,half-.01,6.366,.608,.27,.074,.03).rotation.x=-.39;
  for(const x of [-2.7,-1.35,0,1.35,2.7])box(p,brown,x,7.05,.73,.078,.148,1.7).rotation.x=.235;
  if(j%3===0){rod(p,dirty,[half,1,.44],[half,6.56,.44],.051);rod(p,dirty,[half,6.56,.44],[half,6.87,1.43],.052)}
 }
 // Devotional niche and flower pots between the two central grilles.
 const niche=polar(root,step*.5,16.301);
 const statue=group(niche,0,1.364,.113);
 cyl(niche,blue,0,1.122,.049,.294,.445,.273,10);
 cyl(niche,ivory,0,1.35,.049,.318,.078,.318,10);
 const mantle=palette(0xd1e1ea);
 render(statue,new T.LatheGeometry([[.21,0],[.191,.237],[.129,.632],[.165,.883],[.149,.954],[.048,1.004]].map(([x,y])=>new T.Vector2(x,y)),24),ivory);
 for(const side of [-1,1]){
  rod(statue,mantle,[side*.209,.05,0],[side*.111,.931,0],.063,9);
  rod(statue,porcelain,[side*.15,.859,.05],[side*.194,.645,.121],.06);
  rod(statue,porcelain,[side*.194,.645,.121],[side*.027,.786,.176],.053);
 }
 render(statue,new T.SphereGeometry(.118,12,9),beige,0,1.059,.034).scale.y=1.229;
 render(statue,new T.SphereGeometry(.145,16,12),mantle,0,1.068,-.02).scale.y=1.27;
 render(statue,new T.TorusGeometry(.21,.011,4,24),brass,0,1.095,-.077);
 blockCircle(Math.sin(step*.5)*16.35,Math.cos(step*.5)*16.35,.29);
 const leaves=[palette(0x587135),palette(0x426332),palette(0x738536)];
 for(const a of [-.14,.14,-.535,.535]){
  const plant=polar(root,a,16.47,.9);
  cyl(plant,porcelain,0,.154,0,.116,.303,.191,12);
  cyl(plant,blue,0,.28,0,.198,.036,.198,12);
  cyl(plant,brown,0,.305,0,.178,.01,.178,12);
  for(let k=0;k<22;k++){
   const t=k*2.4,h=.51+rng()*.32,r=.1+rng()*.15;
   const branch=polar(plant,t,0);rod(branch,leaves[k%3],[0,.286,0],[0,h,r],.009,4);
   const l=render(branch,new T.SphereGeometry(1,6,4),leaves[k%3],0,h,r);
   l.scale.set(.039,.021,.126);l.rotation.x=(rng()-.7)*1.1;
  }
  blockCircle(Math.sin(a)*16.47,Math.cos(a)*16.47,.193)
 }
 // Handrails flanking both principal approaches
 for(const a of [-.188,.192,.59,1.35,-1.32]){
  const p=polar(root,a,0);
  for(const [z,y] of [[16.63,.91],[17.42,.88],[18.74,.2]]){
   cyl(p,steel,0,y+.436,z,.03,.9);cyl(p,steel,0,y+.024,z,.077,.05);
  }
  rod(p,steel,[0,1.80,16.55],[0,1.8,17.39],.036);
  rod(p,steel,[0,1.8,17.39],[0,1.046,18.9],.036);
  blockBox(Math.sin(a)*17.68,Math.cos(a)*17.68,.09,2.45,a)
 }
 // Each sloping sheet has parallel corrugations and one radial raised flashing.
 const weathered=[0xe7cccc,0xe2d0ca,0xe2d4cd,0xf9c9bf].map(c=>palette(c,texture('iron'),{roughness:.74,side:T.DoubleSide}));
 // Corrugations stay parallel to each section. Scuffed lengths of worn galvanizing follow each sheet.
 for(const m of weathered){
  m.bumpMap=texture('roof',1.24,1);m.bumpScale=.024;
  m.onBeforeCompile=s=>{
   s.uniforms.patina={value:texture('concrete')};
   s.fragmentShader='uniform sampler2D patina;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    vec3 scuff=texture2D(patina,vMapUv*.68).rgb;
    float sheet=fract(sin(floor(vMapUv.x*4.0)*12.141+floor(vMapUv.y*1.44)*32.1)*2564.);
    float worn=smoothstep(.33,.78,scuff.r+.13*sheet);
    diffuseColor.rgb=mix(diffuseColor.rgb,scuff*vec3(.54,.58,.61),.34*worn);
    diffuseColor.rgb*=.89+.18*sheet;
    vec2 folds=fract(vMapUv*vec2(4.,1.44));diffuseColor.rgb*=1.-.23*(1.-smoothstep(.0,.017,min(folds.x,folds.y)));`)
  }
 }
 const fascia=palette(0x573a34),rib=palette(0xe3dfd0,texture('wall'));
 const sheetCount=20, roofBottom=7.01,roofTop=10.54;
 const roofY=r=>mix(roofTop,roofBottom,(r-3.42)/(17.46-3.42));
 for(let j=0;j<sheetCount;j++){
  const a=TAU*j/sheetCount, p=polar(root,a,0),theta=Math.PI/sheetCount;
  const verts=[],uv=[],idx=[];
  for(let i=0;i<=12;i++){
   const b=(i/6-1)*theta;
   for(const r of [3.42,17.46]){
    verts.push(Math.sin(b)*r,roofY(r),Math.cos(b)*r);uv.push(.46+Math.sin(b)*r/2.8,r*.241+j*.171);
   }
   let k=i*2;if(i)idx.push(k-2,k-1,k,k,k-1,k+1);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  render(p,g,weathered[j%4]);
  const joint=polar(root,a+theta,0);box(joint,rib,0,8.82,10.44,.19,.072,14.51).rotation.x=.246;
  for(const r of [4.2,7.8,11.4,15,17.2])cyl(joint,steel,0,roofY(r)+.101,r,.039,.027,.031,6);
 }
 cyl(root,fascia,0,6.914,0,17.455,.216,17.464,200,true);
 cyl(root,brown,0,6.80,0,17.44,.036,17.44,200,true);
 cyl(root,brown,0,7.186,0,16.39,.037,16.39,128);
 // Glazed lantern, cornices and seamed shell seen in close-up from the drone.
 const drum=palette(0x319df6,texture('wall',7,1)),domePaint=palette(0xfefdf6,texture('wall',4,1));
 cyl(root,drum,0,11.953,0,3.58,3.035,3.58,96);
 for(let [y,r,h,m] of [[10.48,3.8,.155,dirty],[10.67,3.715,.176,blue],[11.08,3.618,.103,deep],[13.26,3.676,.14,blue],[13.405,3.766,.146,ivory],[13.52,3.76,.084,dirty]])cyl(root,m,0,y,0,r,h,r,96);
 for(let j=0;j<10;j++){
  const p=polar(root,j*TAU/10,3.588,12.116);
  box(p,deep,0,0,0,1.745,1.584,.132);
  box(p,glass,0,0,.074,1.574,1.376,.064);
  for(let k=0;k<=4;k++)box(p,ivory,(k-2)*.409,0,.127,k%2===0?.068:.031,1.49,.079);
  for(let y of [-.712,.287,.712])box(p,ivory,0,y,.127,1.726,.067,.08);
  box(p,dirty,0,-.777,.093,1.86,.085,.243);
  box(p,blue,0,.811,.026,1.86,.109,.261);
 }
 const cap=render(root,new T.SphereGeometry(3.631,96,30,0,TAU,0,Math.PI/2),domePaint,0,13.553,0);
 cap.scale.y=.865;
 for(let j=0;j<16;j++){
  const p=polar(root,j*TAU/16,0,13.546);
  const seam=render(p,new T.TorusGeometry(3.64,.022,5,36,Math.PI/2),j%4===0?dirty:porcelain);seam.rotation.y=-Math.PI/2;seam.scale.y=.866;
 }
 function cross(p,y,h,m){
  const w=h*.059;box(p,m,0,y+h*.5,0,w,h,w*.85);box(p,m,0,y+h*.69,0,h*.584,w,w*.85);
  cyl(p,dirty,0,y+.07,0,w*1.49,.225,w*.96,10)
 }
 cross(root,16.61,3.47,ivory);

 const ladder=polar(root,-2.36,0,13.59);
 for(let i=0;i<14;i++){
  const b=i*.103;
  rod(ladder,steel,[-.227,3.27*Math.sin(b),3.76*Math.cos(b)],[.227,3.27*Math.sin(b),3.76*Math.cos(b)],.019);
  for(const s of [-.227,.227])rod(ladder,steel,[s,3.27*Math.sin(b),3.76*Math.cos(b)],[s,3.27*Math.sin(b+.103),3.76*Math.cos(b+.103)],.022);
 }
 belfry();
 function belfry(){
  const a=-.59, p=polar(root,a,17.605);
  blockBox(Math.sin(a)*17.605,Math.cos(a)*17.605,2.94,2.93,a);
  box(p,blue,0,.66,0,2.99,1.32,2.89);
  for(let j=0;j<4;j++){
   let face=polar(p,j*Math.PI/2,1.237);
   box(face,plaster,1.215,4.21,0,.462,6.02,.455);
   if(j===0)render(face,new T.PlaneGeometry(1.92,3.25),meshMat,0,2.91,.055,false)
   box(face,dirty,1.015,4.24,.168,.08,5.928,.13);
   box(face,plaster,0,7.121,0,2.51,.75,.389);
   for(let b of [1.29,4.57]){
    box(face,dirty,0,b,0,2.6,.122,.58);
    box(face,porcelain,0,b+.94,.02,2.16,.106,.238);
    for(let k=-3;k<=3;k++){
     cyl(face,plaster,k*.256,b+.505,0,.052,.862,.053,8);
     cyl(face,plaster,k*.256,b+.467,0,.085,.332,.058,8);
    }
   }
   const arc=render(face,new T.TorusGeometry(.972,.096,6,20,Math.PI),ivory,0,6.26,.17);arc.scale.y=.618;
   for(const dx of [-.634,.634])box(face,plaster,dx,6.683,0,.694,.378,.361);
   box(face,dirty,0,7.515,0,3.054,.147,.639);
  }
  for(const dx of [-.31,.31])rod(p,slate,[dx,1.35,.9],[dx,8.673,-.32],.041);
  for(let j=0;j<23;j++)rod(p,slate,[-.31,1.48+j*.31,.87-j*.052],[.31,1.48+j*.31,.87-j*.052],.029);
  cyl(p,ivory,0,7.673,0,1.819,.225,1.819,8);
  for(let j=0;j<8;j++){
   const f=polar(p,(j+.5)*Math.PI/4,1.361);
   for(let [y,h] of [[9.11,2.81],[11.66,2.19]]){
    box(f,plaster,.555,y,0,.33,h,.29);
    box(f,plaster,0,y+h*.5-.2,0,1.202,.41,.267);
    const a=render(f,new T.TorusGeometry(.419,.065,7,12,Math.PI),porcelain,0,y+h*.5-.72,.08);
    box(f,dirty,0,y-h/2+.578,0,.968,.073,.193);
    for(const x of [-.216,0,.216])cyl(f,ivory,x,y-h/2+.285,0,.046,.564,.058,7);
   }
  }
  for(let [y,r,h,m] of [[10.436,1.598,.22,dirty],[10.59,1.657,.147,ivory],[12.732,1.658,.162,porcelain],[12.878,1.748,.135,blue],[12.966,1.82,.104,ivory]])cyl(p,m,0,y,0,r,h,r,8);
  cyl(p,brass,0,11.661,0,.451,.57,.264,24);cyl(p,brass,0,11.328,0,.519,.116,.457,24);cyl(p,slate,0,12.146,0,.054,.555);
  cyl(p,dirty,0,13.59,0,1.861,1.16,.137,8);cross(p,14.1,1.453,porcelain)
 }
 batch(root);
}
// The level crossing, concrete road and devotional terrace in the opening flight.
// All dimensions are visual estimates in metres. Local +Z is the face of the shrine.
function makeApproach(ctx) {
  const {THREE:T, scene, ground, groundRaw, blockBox, blockCircle, texture, batch} = ctx;
  const root = new T.Group(), rand = ctx.random(87304), V = (x,y,z)=>new T.Vector3(x,y,z);
  const tau = Math.PI*2, up = V(0,1,0);
  root.name = 'Crossing and devotional terrace';
  scene.add(root);
  const paint = (color,map,roughness=.88,metalness=0) => new T.MeshStandardMaterial({
    color, map:map ? texture(map) : null, roughness, metalness, side:T.DoubleSide
  });
  const raw = paint(0xc7c4bc,'concrete'), cap = paint(0xe5e0d7,'concrete'),
    pale = paint(0xfcfbf0,'wall'), plaster = paint(0xdedacf,'wall'), damp = paint(0x807f6c,'concrete'),
    basalt = paint(0xcac0aa,'stone'), edge = paint(0x777265,'stone'), asphalt = paint(0xf9efde,'road'),
    roadJoint = paint(0x746d62), iron = paint(0x433f3c,null,.72,.3), wire = paint(0x222322),
    zinc = paint(0x93918c,null,.58,.25), power = paint(0x657472,null,.28,.16),
    amber = paint(0xfbb426), black = paint(0x2b2924);
  function add(geo,mat,pos,parent=root,shadow=true){
    const m=new T.Mesh(geo,mat);
    m.position.copy(pos);
    m.castShadow=shadow;
    m.receiveShadow=true;
    parent.add(m);
    return m;
  }
  function box(mat,x,y,z,w,h,d,parent=root,scale=2.7){
    const g=new T.BoxGeometry(w,h,d);
    if(mat.map){
      const uv=g.attributes.uv;
      for(let i=0;i<24;i++){
        const face=i>>3;
        uv.setXY(i,uv.getX(i)*(face===0?d:w)/scale,uv.getY(i)*(face===1?d:h)/scale);
      }
    }
    return add(g,mat,V(x,y,z),parent);
  }
  function rod(mat,a,b,r,r2=r,parent=root,n=8,shadow=true){
    const d=b.clone().sub(a);
    const m=add(new T.CylinderGeometry(r2,r,d.length(),n,1,!shadow),mat,a.clone().lerp(b,.5),parent,shadow);
    m.quaternion.setFromUnitVectors(up,d.normalize());
    return m;
  }
  function geom(positions,uv,index){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(index);
    g.computeVertexNormals();
    return g;
  }
  function patch(mat,x0,x1,z0,z1,cols,rows,yFn,repeat=3,rise=0){
    const p=[], uv=[], idx=[];
    for(let j=0;j<=rows;j++) for(let i=0;i<=cols;i++){
      const x=x0+(x1-x0)*i/cols,z=z0+(z1-z0)*j/rows,k=j*(cols+1)+i;
      p.push(x,yFn(x,z)+rise,z);
      uv.push(x/repeat,-z/repeat);
      if(i<cols&&j<rows)idx.push(k,k+cols+1,k+1,k+1,k+cols+1,k+cols+2);
    }
    return add(geom(p,uv,idx),mat,V(0,0,0),root,false);
  }
  // Slab joints, broken edges and small transverse cracks. The road follows
  // the same grade as the camera, including the flat deck across the channel.
  const grade=(_,z)=>ground(0,z);
  asphalt.bumpMap=texture('concrete');
  asphalt.bumpScale=.025;
  const paving=patch(asphalt,-3,3,56,167,18,111,grade,4.6,.035);
  const pavingColors=[];
  for(let j=0;j<=111;j++)for(let i=0;i<=18;i++){
    const x=Math.abs(i/3-3),z=j+56;
    const lane=Math.exp(-(((x-1.02+.08*Math.cos(z*.34))/.29)**2));
    const rim=Math.min(1,Math.max(0,(x-2.28)*1.52));
    const tone=1-.073*lane-.27*rim+.04*Math.cos(.53*z+i*.25)+.047*Math.sin(.21*z-i*.62);
    pavingColors.push(tone,tone,tone-.057*rim);
  }
  paving.geometry.setAttribute('color',new T.Float32BufferAttribute(pavingColors,3));
  asphalt.vertexColors=true;
  patch(roadJoint,-.009,.009,56,167,1,222,grade,1,.041);
  for(let j=0;j<25;j++){
    const z=56+j*4.4;
    patch(roadJoint,-3,3,z-.011,z+.011,2,1,grade,1,.042);
    if(j%3!==1) continue;
    let x=(rand()>.5?1:-1)*2.985,zz=z+.35+rand()*3;
    const dir=-Math.sign(x);
    for(let i=0;i<7;i++){
      const nx=x+dir*(.035+.28*rand()),nz=zz+(rand()-.46)*.38;
      rod(roadJoint,V(x,grade(x,zz)+.036,zz),V(nx,grade(nx,nz)+.036,nz),.009,.007,root,4,false);
      x=nx;zz=nz;
    }
  }
  for(const s of [-1,1]){
    for(const [z1,z2] of [[56,100],[124,167]]){
      const a=s===-1?-3.22:2.965;
      patch(raw,a,a+.255,z1,z2,1,2*(z2-z1),grade,2.8,.045);
      patch(raw,s===-1?-3.26:3.22,s===-1?-3.22:3.26,z1,z2,1,2*(z2-z1),
        (x,z)=>grade(x,z)+.045-4.3*(Math.abs(x)-3.22));
    }
  }
  // Bridge. Cast balustrades, piers, expansion bearings and flared abutments.
  const deck=grade(0,112);
  box(raw,0,deck-.175,112,6.55,.39,24.5);
  for(const s of [-1,1]){
    box(damp,s*2.48,deck-.61,112,.55,.55,24.45);
    box(plaster,s*3.06,deck+.145,112,.40,.245,24.3);
    box(pale,s*3.06,deck+.827,112,.21,.205,24.35);
    box(cap,s*3.06,deck+.93,112,.245,.04,24.38);
    blockBox(s*3.04,112,.45,24.9);
    for(let i=0;i<=12;i++){
      const z=100+i*2;
      box(plaster,s*3.06,deck+.47,z,.275,.75,.32);
      box(raw,s*3.06,deck+.29,z,.30,.12,.39);
      if(i%3===0)box(amber,s*2.913,deck+.66,z,.014,.083,.10);
    }
    for(const e of [-1,1]){
      const z=112+12*e;
      box(black,s*3.05,deck+.536,z+e*.093,.50,1.025,.61);
      // Painted diagonal stripes on each approach face.
      for(let i=0;i<3;i++){
        const m=box(amber,s*3.05,deck+.207+i*.313,z+e*.406,.538,.132,.015);
        m.rotation.z=s*.455;
        box(amber,s*3.05-s*.254,deck+.092+i*.313,z+e*.093,.014,.126,.60);
      }
      box(cap,s*3.05,deck+1.065,z+e*.095,.547,.073,.644);
      box(raw,s*4.05,deck-1.63,z+e*.55,.43,3.27,2.95).rotation.y=s*e*.82;
      box(damp,s*4.05,-5.58,z+e*.55,.455,.48,2.95).rotation.y=s*e*.82;
      if(s===1)box(raw,0,deck-1.81,z+e*1.76,6.42,3.65,3.53);
    }
  }
  for(const z of [100,108,116,124]){
    box(raw,0,deck-.91,z,6.17,.41,.82);
    if(z===100||z===124) {
      box(raw,0,deck-2.03,z,6.55,3.03,.76);
      box(damp,0,-5.56,z,6.57,.62,.80);
    } else for(const s of [-1,1]){
      rod(raw,V(s*2.05,-6.75,z),V(s*2.05,deck-1.08,z),.47,.37,root,16);
      rod(damp,V(s*2.05,-6.03,z),V(s*2.05,-5.39,z),.50,.45,root,16);
    }
  }
  for(const z of [100,124]) box(iron,0,deck+.038,z,5.61,.008,.065);
  // A concrete apron like the pale, sloping bank to the left of the bridge.
  for(let k=0;k<7;k++){
    const left=-17+k*1.67;
    patch(k%4===2?raw:cap,left,left+1.655,97.6,102,3,16,groundRaw,2.7,.072);
  }
  // Poles and three slightly sagging cables tie into the poles at the gate.
  const poles=[[-7.2,57.5],[-3.54,71],[-3.54,97.6],[-3.54,126.4],[-3.54,147],[-3.54,165]];
  let prev=null;
  for(const [i,[x,z]] of poles.entries()){
    const y=ground(x,z), pos=V(x,y+8.55,z);
    if(i){
      rod(raw,V(x,y-.35,z),V(x,y+8.64,z),.16,.084,root,11);
      blockCircle(x,z,.165);
      box(iron,x,y+8.35,z,2.02,.083,.11);
      for(const s of [-1,1]) rod(iron,V(x,y+7.69,z),V(x+s*.77,y+8.346,z),.025);
      for(const h of [2.7,6.9,7.66,8.25]) rod(zinc,V(x,y+h,z),V(x,y+h+.055,z),.164-h*.008);
      for(const d of [-.85,0,.85]){
        rod(power,V(x+d,y+8.36,z),V(x+d,y+8.56,z),.04);
        for(let k=0;k<3;k++) rod(power,V(x+d,y+8.41+k*.047,z),V(x+d,y+8.44+k*.047,z),.061);
        let a=prev.clone(); a.x+=d;
        for(let k=1;k<=12;k++){
          const t=k/12, b=prev.clone().lerp(pos,t);
          b.x+=d; b.y-=.082*(pos.z-prev.z)*t*(1-t);
          rod(wire,a,b,.013,.013,root,5,false);
          a=b;
        }
      }
      if(i===2||i===3){
        rod(zinc,V(x,y+6.89,z),V(x+1.05,y+7.44,z),.037);
        rod(zinc,V(x+1.05,y+7.44,z),V(x+1.62,y+7.44,z),.036);
        box(zinc,x+1.72,y+7.43,z,.62,.105,.237);
        box(pale,x+1.74,y+7.371,z,.53,.033,.185);
      }
    }
    prev=pos;
  }
  // Walkway from the road. Stone revetments follow three bands of hillside.
  patch(cap,2.98,11.82,81.77,84.24,18,8,ground,2.7,.054);
  patch(raw,7.6,12.28,80.85,85.18,10,10,ground,2.65,.059);
  for(const x of [4.25,5.52,6.79]) patch(roadJoint,x,x+.015,81.77,84.24,1,5,ground,1,.059);
  for(const [n,x] of [14.5,18.7,22.55].entries()) {
    const step=1.43;
    for(let i=0;i<15;i++){
      const z=71.9+(i+.5)*step, h=ground(x,z)+.92;
      if(i===0||i===14||n===2 && (i===1||i>11))continue;
      box(basalt,x,h-1.06,z,.49,2.12,step+.003,root,1.96);
      box(edge,x,h+.008,z,.555,.096,step+.003,root,2.04);
      blockBox(x,z,.5,step+.001);
      if(i%4===0)box(basalt,x-.055,h-.51,z,.535,1.25,.39,root,1.96);
    }
  }
  const shrine=new T.Group();
  shrine.name='Wayside cross';
  shrine.position.set(10,ground(10,83),83);
  shrine.rotation.y=-1.03;
  root.add(shrine);
  function atShrine(mat,x,y,z,w,h,d){return box(mat,x,y,z,w,h,d,shrine,2.36);}
  const pedestal=shrine.localToWorld(V(0,0,.415));
  blockBox(pedestal.x,pedestal.z,2.65,2.19,shrine.rotation.y);
  atShrine(basalt,0,.012,.415,2.64,.4,2.18);
  atShrine(cap,0,.233,.415,2.69,.105,2.24);
  atShrine(plaster,0,.349,.426,2.49,.155,2.042);
  atShrine(pale,0,3.43,0,.487,6.34,.374);
  atShrine(pale,0,4.766,0,3.882,.49,.369);
  atShrine(cap,0,6.608,0,.496,.027,.39);
  atShrine(cap,0,5.016,0,3.904,.022,.386);
  devotional();
  createRiver();
  plantVerges();
  batch(root);

  function plantVerges(){
    // Pale, late-season leaves beside the paving. Groups of arching foliage
    // trace the lower courses of the stone terraces but leave the path open.
    const p=[],uv=[],idx=[],rgb=[];
    const tones=[0x809746,0x616d26,0x34551f,0x829339,0x7e9f43,0x909d43,0xb4a052,0xb79c6d,0x816035].map(h=>new T.Color(h));
    const choose=(a,b)=>tones[a+Math.floor(rand()*(b-a))];
    function blade(x,y,z,a,length,rise,w,c){
      const k=p.length/3,s=Math.sin(a),d=Math.cos(a);
      const bend=.09*length, h=rise*(.44+rand()*.56);
      p.push(x,y,z,
        x+s*length*.54+d*w,y+h*.84+bend,z+d*length*.54-s*w,
        x+s*length,y+h*.62+rise*.14,z+d*length,
        x+s*length*.54-d*w,y+h+bend,z+d*length*.54+s*w);
      for(const f of [.33,.78,1,.94])rgb.push(c.r*f,c.g*f,c.b*f);
      uv.push(.5,0,1,.5,.5,1,0,.5);
      idx.push(k,k+2,k+1,k,k+3,k+2);
    }
    for(const x of [13.91,18.06,21.92]){
      for(let i=0;i<48;i++){
        const z=74.5+rand()*16.25,bx=x+(rand()-.5)*.45, y=ground(bx,z)-.061, size=.48+rand();
        for(let j=0;j<11;j++)blade(bx,y,z,j*2.4+i,.27*size*rand()+.1,(.12+rand()*.39)*size,
          .023*size+.027*rand(),choose(0,6));
      }
    }
    for(let i=0;i<287;i++){
      const z=56.5+rand()*109.4, x=(rand()>.5?1:-1)*(3.34+rand()**2*1.31);
      if(z>96&&z<128||x>0&&z>81.43&&z<84.53)continue;
      for(let j=0;j<7;j++){
        const bx=x+rand()*.14-.07,bz=z+rand()*.22-.11;
        blade(bx,ground(bx,bz)-.053,bz,j*2.4+i,.074+rand()*.188,.081+rand()*.31,
          .011+rand()*.018,choose(0,7));
      }
    }
    for(let i=0;i<251;i++){
      const z=57.5+rand()*106,x=(rand()>.5?1:-1)*(2.93-rand()**3*1.13);
      if(z>99&&z<125)continue;
      blade(x,grade(x,z)+.043,z,tau*rand(),.07+rand()*.186,.004,.013+rand()*.031,choose(6,9));
    }
    const g=geom(p,uv,idx);
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    const mat=paint(0xffffff);
    mat.vertexColors=true;
    add(g,mat,V(0,0,0),root,false);
  }

  function devotional() {
    // Gilded, seated devotional group. Its detail is an interpretation of the
    // silhouette in the flyby rather than a scan or an identified likeness.
    const gold=paint(0xf7ae39,null,.39,.26), cloth=paint(0xd88824,null,.46,.27),
      deep=paint(0xa65816,null,.46,.22), light=paint(0xffcc67,null,.37,.26);
    const ball=(mat,x,y,z,w,h,d,g=shrine)=>{
      const m=add(new T.SphereGeometry(1,w<.06?7:13,w<.06?5:9),mat,V(x,y,z),g);
      m.scale.set(w,h,d);
      return m;
    };
    // Swept sections with elliptical radii. A slowly changing second
    // harmonic keeps the drapery's ridges continuous across curved seams.
    function fold(mat,nodes,ridges=0,amp=.0,n=12,g=shrine,sub=3){
      const path=new T.CatmullRomCurve3(nodes.map(([x,y,z])=>V(x,y,z)));
      const total=(nodes.length-1)*sub, p=[],uv=[],idx=[];
      let side=V(0,0,1);
      for(let i=0;i<=total;i++){
        const u=i/total, v=Math.min(nodes.length-2,Math.floor(i/sub));
        const a=nodes[v], b=nodes[v+1], t=i/sub-v;
        const point=path.getPoint(u), tangent=path.getTangent(u);
        side.addScaledVector(tangent,-side.dot(tangent));
        if(side.lengthSq()<1e-7)side=V(0,1,0).cross(tangent);
        side.normalize();
        const normal=V(0,0,0).crossVectors(tangent,side).normalize();
        const width=T.MathUtils.lerp(a[3],b[3],t), depth=T.MathUtils.lerp(a[4]??a[3],b[4]??b[3],t);
        for(let j=0;j<n;j++){
          const ang=tau*j/n, v=ang*ridges+u*1.34;
          const w=1+amp*(Math.sin(v)+.35*Math.cos(2*v+u*3.1));
          const pos=point.clone().addScaledVector(normal,Math.cos(ang)*width*w)
            .addScaledVector(side,Math.sin(ang)*depth*w);
          p.push(...pos.toArray());uv.push(j/n,u);
          const k=i*n+j,q=i*n+(j+1)%n;
          if(i<total)idx.push(k,k+n,q,q,k+n,q+n);
        }
      }
      for(let j=1;j<n-1;j++){
        const k=n*total;
        idx.push(0,j,j+1,k,k+j+1,k+j);
      }
      add(geom(p,uv,idx),mat,V(0,0,0),g);
    }
    function carvedHead(x,y,z,pitch,yaw,roll,beard){
      const face=new T.Group();
      shrine.add(face);face.position.set(x,y,z);face.rotation.set(pitch,yaw,roll,'ZYX');
      const nx=48,ny=32,p=[],uv=[],idx=[];
      // Continuous shallow relief for the cheeks, brows, nose and closed eyes.
      function bump(x,y,w,h){return Math.exp(-x*x/(w*w)-y*y/(h*h));}
      for(let j=0;j<=ny;j++)for(let i=0;i<nx;i++){
        const a=i*tau/nx, b=Math.PI*(j/ny-.5), y=Math.sin(b), x=Math.sin(a)*Math.cos(b);
        const u=Math.abs(x);
        let z=Math.cos(a)*Math.cos(b);
        if(z>0){
          z+=.20*bump(x,y+.11,.122,.32)+.148*bump(x,y+.202,.16,.087)
            +.078*bump(u-.407,y+.203,.213,.166)-.117*bump(u-.385,y-.025,.205,.131)
            +.096*bump(u-.343,y-.149,.26,.081)+.069*bump(x,y+.394,.312,.084)
            +.078*bump(x,y+.728,.31,.206);
        }
        p.push(.143*x*(1+Math.min(y,0)*.257),.197*y,.154*z);
        uv.push(i/nx,j/ny);
        const v=j*nx+i,w=j*nx+(i+1)%nx;
        if(j<ny)idx.push(v,w,v+nx,w,w+nx,v+nx);
      }
      add(geom(p,uv,idx),gold,V(0,0,0),face);
      for(const s of [-1,1]){
        fold(deep,[[s*.023,.004,.15,.001],[s*.057,-.004,.132,.004],[s*.086,.013,.118,.001]],0,0,6,face);
        fold(cloth,[[s*.016,.036,.156,.002],[s*.056,.042,.152,.009],[s*.095,.024,.115,.001]],0,0,6,face);
        ball(gold,s*.126,-.018,-.016,.027,.043,.029,face);
      }
      fold(deep,[[-.036,-.084,.141,.001],[0,-.082,.156,.0035],[.036,-.084,.141,.001]],0,0,6,face);
      ball(beard?deep:cloth,0,.037,-.041,.166,.186,.166,face);
      if(beard){
        fold(cloth,[[0,-.102,.072,.105,.051],[0,-.146,.082,.092,.076],[.013,-.218,.076,.031,.043]],7,.067,29,face);
        for(const s of [-1,1]){
          fold(cloth,[[0,-.065,.163,.009],[s*.054,-.077,.143,.019],[s*.083,-.142,.111,.019]],0,0,8,face);
          for(let i=0;i<4;i++)fold(i===1?deep:cloth,[
            [0,.17,.017+.026*i,.03],[s*.13,.107,-.035+.036*i,.043],
            [s*.155,-.013,-.073+.033*i,.037],[s*.142,-.131,-.102+.035*i,.044],
            [s*.174,-.217,-.147+.035*i,.008]],0,0,7,face,2);
        }
      }else{
        // Crown of the hood and the deep edges framing the downturned face.
        ball(cloth,0,.027,-.069,.203,.219,.195,face);
        const hood=[[-.20,-.228,.072,.057],[-.173,.002,.083,.043],[-.134,.143,.103,.054],
          [0,.192,.117,.052],[.134,.143,.103,.054],[.173,.002,.083,.043],[.20,-.228,.072,.057]];
        fold(gold,hood,0,0,12,face);
        fold(light,hood.map(([a,b,c])=>[a,b,c+.047,.009]),0,0,7,face);
      }
    }
    function hand(x,y,z,d,dir) {
      ball(gold,x,y,z,.067,.074,.038).rotation.z=d;
      for(let j=0;j<4;j++){
        const dx=(j-1.5)*.028,dy=.118+(j===0?-.025:j===2?.013:0);
        const p=(u,v,w,r)=>[x+Math.cos(d)*u+Math.sin(d)*v,y+Math.sin(d)*u-Math.cos(d)*v,z+w,r];
        fold(gold,[p(dx,.032,0,.019),p(dx,.094,.015,.016),p(dx*.87,dy+.031,.037,.008)],0,0,6,shrine,2);
      }
      fold(gold,[[x,y,z,.03],[x+.055*dir,y-.019,z+.034,.023],[x+.072*dir,y-.048,z+.045,.011]],0,0,7);
    }
    // Gathered skirt over the stone seat and knees, mantle and hood.
    fold(cloth,[[0,.412,.654,.82,.62],[.01,.51,.68,.778,.567],[0,.836,.654,.645,.472],
      [-.03,1.19,.672,.603,.457],[-.021,1.432,.59,.484,.364],[-.051,1.69,.54,.32,.238],
      [-.025,1.968,.546,.365,.227],[-.06,2.094,.525,.304,.19],[-.064,2.229,.509,.161,.142]],14,.067,60);
    for(const s of [-1,1]){
      fold(gold,[[.46*s,.42,1.052,.249,.125],[.374*s,.641,1.014,.177,.139],
        [.322*s,1.063,.967,.203,.183],[.26*s,1.255,.907,.184,.17]],6,.078,24);
      fold(cloth,[[-.085+.138*s,2.444,.606,.081,.105],[-.065+.245*s,2.177,.526,.111,.186],
        [-.058+.312*s,2.041,.483,.167,.234],[.412*s,1.823,.417,.167,.224],[.579*s,1.195,.443,.162,.226],
        [.724*s,.413,.49,.181,.329]],5,.094,22);
      fold(gold,[[-.082+s*.171,2.264,.703,.033],[-.065+s*.248,2.042,.727,.062],
        [-.02+s*.188,1.87,.758,.057],[s*.068,1.767,.797,.039],[.018*s,1.687,.786,.028]],3,.09,14);
      fold(light,[[-.082+s*.166,2.237,.739,.009],[-.065+s*.216,2.042,.765,.008],
        [-.02+s*.146,1.87,.786,.008],[s*.056,1.767,.823,.008],[.015*s,1.687,.808,.007]],0,0,6);
      fold(gold,[[s*.693,.418,.959,.053],[s*.607,.707,.843,.049],[s*.561,1.134,.817,.068],
        [s*.455,1.412,.721,.037],[s*.433,1.65,.549,.008]],0,0,8);
    }
    fold(gold,[[-.052,2.038,.585,.134],[-.065,2.241,.635,.108],[-.089,2.333,.686,.112]]);
    carvedHead(-.091,2.372,.684,.308,-.341,.157,false);
    // Gathers follow the fall of the material over both upper arms.
    fold(gold,[[-.006,1.812,.782,.017],[.094,1.848,.786,.021],[.192,1.928,.754,.019],[.263,2.046,.693,.009]]);
    fold(gold,[[-.022,1.722,.784,.013],[-.192,1.697,.752,.045],[-.316,1.72,.696,.03],[-.457,1.848,.662,.009]]);
    fold(cloth,[[-.319,2.063,.506,.124],[-.474,1.924,.629,.152],
      [-.571,1.659,.71,.174],[-.687,1.513,.857,.129]],6,.08,25);
    fold(gold,[[-.636,1.54,.855,.091],[-.748,1.486,.918,.071],[-.809,1.469,.975,.065]]);
    hand(-.829,1.475,1.018,-1.775,-1);
    fold(cloth,[[.21,2.069,.528,.133],[.389,1.974,.572,.158],[.548,1.732,.68,.166],
      [.604,1.538,.837,.17],[.535,1.512,1.006,.133]],5,.081,23);
    fold(gold,[[.537,1.51,.988,.077],[.472,1.474,1.11,.068],[.408,1.491,1.224,.046]]);
    hand(.381,1.443,1.235,-.724,1);
    // Reclining figure, carved in the same finish. The broad shroud spans
    // the supporting arms, knees and foot of the seated figure.
    fold(gold,[[-.745,1.54,.98,.102,.135],[-.601,1.513,.977,.143,.213],
      [-.421,1.467,.984,.169,.206],[-.169,1.353,.965,.13,.165],
      [.049,1.287,.987,.144,.203],[.175,1.257,.99,.141,.204]],4,.025,21);
    fold(light,[[-.62,1.434,.957,.085,.216],[-.37,1.388,.989,.133,.235],
      [-.166,1.348,.992,.134,.209],[.037,1.273,1.005,.18,.244],
      [.318,1.296,.99,.164,.213],[.48,1.285,.98,.136,.196]],6,.066,26);
    fold(light,[[-.16,1.381,1.168,.066,.066],[-.062,1.25,1.2,.143,.077],
      [.013,.99,1.188,.109,.086],[.119,.83,1.202,.132,.064],[.132,.749,1.224,.055,.043]],5,.161,24);
    fold(light,[[-.436,1.44,1.154,.009],[-.224,1.431,1.178,.024],[.015,1.335,1.239,.031],
      [.127,1.151,1.215,.023],[.136,.975,1.227,.006]],0,0,9);
    fold(gold,[[-.141,1.369,1.187,.012],[-.029,1.203,1.274,.016],[.018,1.02,1.277,.014],
      [.127,.867,1.267,.011],[.132,.766,1.261,.006]],0,0,7);
    carvedHead(-.807,1.624,1.017,-.497,-.215,1.196,true);
    fold(gold,[[-.552,1.519,1.103,.087],[-.527,1.44,1.203,.089],[-.52,1.157,1.283,.061],
      [-.596,1.007,1.299,.062],[-.702,.838,1.31,.039]]);
    hand(-.725,.797,1.306,-.225,1);
    for(const k of [-1,1]){
      const x=k*.05,z=.978+k*.116;
      fold(gold,[[.263,1.273,z,.109],[.529+x,1.306,z,.104],[.619+x,1.251,z,.081],
        [.715+x,1.103,z,.084],[.879+x,.816,z,.052],[.916+x,.76,z,.05]]);
      ball(gold,.978+x,.714,z+.017,.125,.053,.06).rotation.z=-.487;
      for(let i=0;i<5;i++){
        const u=(i-2)*.021;
        ball(gold,1.077+x-i*.005,.665+i*.001,z+.014+u,.031-i*.0018,.019-i*.0012,.013).rotation.z=-.305;
      }
    }
  }
  function createRiver() {
    // Tileable wave slopes from integer frequencies. The normal map is made
    // once, then two crossing ripples flow downstream at different velocities.
    const n=128, slopes=new Float32Array(n*n*2), data=new Uint8Array(n*n*4);
    for(let k=0;k<17;k++){
      const fx=Math.floor(rand()*14)-7, fy=2+Math.floor(rand()*16);
      const phase=tau*rand(), q=1/(fx*fx+fy*fy)**.5;
      for(let j=0;j<n;j++) for(let i=0;i<n;i++){
        const a=(j*n+i)*2, h=Math.cos(tau*(fx*i+fy*j)/n+phase)*q;
        slopes[a]+=h*fx;slopes[a+1]+=h*fy;
      }
    }
    for(let i=0;i<n*n;i++){
      data[i*4]=Math.max(0,Math.min(255,128+slopes[i*2]*26));
      data[i*4+1]=Math.max(0,Math.min(255,128+slopes[i*2+1]*19));
      data[i*4+3]=255;
    }
    const waves=new T.DataTexture(data,n,n);
    waves.wrapS=waves.wrapT=T.RepeatWrapping;
    waves.magFilter=T.LinearFilter; waves.minFilter=T.LinearMipmapLinearFilter;
    waves.generateMipmaps=true; waves.needsUpdate=true;
    const sun=scene.children.find(obj=>obj.isDirectionalLight);
    const light=sun?sun.position.clone().sub(sun.target.position).normalize():V(.44,.86,.26).normalize();
    const params={
      waveMap:{value:waves}, time:{value:0}, sunDir:{value:light},
      haze:{value:scene.fog?.color || new T.Color(0xcad6db)}
    };
    const water=new T.ShaderMaterial({
      uniforms:params,
      vertexShader:`
        varying vec3 vPos;
        void main(){
          vec4 p=modelMatrix*vec4(position,1.);
          vPos=p.xyz;
          gl_Position=projectionMatrix*viewMatrix*p;
        }`,
      fragmentShader:`
        uniform float time;
        uniform sampler2D waveMap;
        uniform vec3 sunDir, haze;
        varying vec3 vPos;
        void main(){
          vec2 p=vPos.xz;
          vec3 eye=normalize(cameraPosition-vPos);
          vec2 st=texture2D(waveMap,p*.157+time*vec2(-.018,.011)).rg-.5;
          st+=.57*(texture2D(waveMap,mat2(.39,.21,-.21,.39)*p+time*vec2(-.026,-.037)).rg-.5);
          vec3 normal=normalize(vec3(st.x*.14,1.,st.y*.16));
          vec3 ray=reflect(-eye,normal);
          float depth=clamp(dot(normal,eye),0.,1.);
          float fresnel=.12+.62*pow(1.-depth,3.);
          float nearEdge=smoothstep(4.,11.4,abs(p.y-112.)+st.x*2.);
          vec2 at=p+st*1.81+ray.xz*1.76;
          float broken=texture2D(waveMap,at*.016).r-.44;
          broken+=.61*(texture2D(waveMap,at*.045).g-.5);
          float sky=smoothstep(.29,.78,ray.y+broken*.162+st.x*.34);
          vec3 refl=mix(vec3(.049,.09,.038),haze*.81+vec3(.0,.048,.11),sky);
          vec3 pool=mix(vec3(.035,.072,.048),vec3(.072,.083,.037),nearEdge);
          vec3 color=mix(pool,refl,fresnel);
          float shine=pow(max(0.,dot(sunDir,ray)),408.)*1.35;
          float bridge=1.-smoothstep(3.1,3.65,abs(p.x+2.3*sunDir.x/max(.2,sunDir.y)));
          float bank=1.-smoothstep(.0,2.5,11.5-abs(p.y-112.)+st.y*.7);
          color=(color+shine*vec3(.97,.91,.76))*(1.-.58*max(bridge,bank));
          color=mix(color,haze,smoothstep(58.,340.,distance(vPos,cameraPosition)));
          gl_FragColor=vec4(color,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    const surface=new T.Mesh(new T.PlaneGeometry(1000,32),water);
    surface.name='Channel water';
    surface.rotation.x=-Math.PI/2;
    surface.position.set(0,-5.6,112);
    scene.add(surface);
    ctx.animate(t=>{params.time.value=t;});
    // Clumps of floating leaves at the waterline, thickest at the bends.
    const greens=[0x60782b,0x475f21,0x344a19].map(c=>paint(c));
    const p=[],uv=[],idx=[];
    for(let n=0;n<47;n++){
      const s=rand()>.5?1:-1;
      const cx=s*(4.9+rand()**1.55*38),cz=112+(rand()>.5?1:-1)*(6+rand()*4.5);
      for(let j=0;j<32;j++){
        const a=rand()*tau,len=rand()**.64;
        const x=cx+Math.sin(a)*len*2.15,z=cz+Math.cos(a)*len*1.23;
        if(groundRaw(x,z)>-5.53)continue;
        const size=.064+rand()*.139,h=-5.595+rand()*.027,turn=tau*rand();
        const k=p.length/3;
        p.push(x,h,z);uv.push(.5,.5);
        for(let i=0;i<6;i++){
          const r=i*tau/6+turn,c=Math.cos(r),si=Math.sin(r);
          p.push(x+size*c,h+size*(.24+si*.21),z+size*si*.85);
          uv.push(.5+.5*c,.5+.5*si);idx.push(k,k+1+(i+1)%6,k+1+i);
        }
      }
      if(n%16===15||n===46){
        if(p.length)add(geom(p,uv,idx),greens[Math.floor(n/16)],V(0,0,0),root,false);
        p.length=uv.length=idx.length=0;
      }
    }
  }
}
/* All dimensions in metres. The cluster orientation and the blue courtyard
   boundary follow the two views inward and outward over the dome. */
function makeVillage(ctx) {
  const {THREE:T,scene,ground,blockBox,blockCircle,texture,batch}=ctx;
  const rand=ctx.random(799116), pick=a=>a[Math.floor(rand()*a.length)];
  const root = new T.Group(), pi=Math.PI, half=pi/2;
  root.name='Church compound and hillside neighborhood';
  scene.add(root);
  const group=(p,x,y,z,a=0)=>{
    const g=new T.Group(); g.position.set(x,y,z); g.rotation.y=a; p.add(g); return g;
  };
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  function put(p,geo,m,x,y,z) {
    let obj=new T.Mesh(geo,m); obj.position.set(x,y,z);
    obj.castShadow=obj.receiveShadow=true;
    p.add(obj); return obj;
  }
  const cube=new T.BoxGeometry(), texturedBoxes=new Map();
  const facadeSheet=new T.PlaneGeometry();
  function sheet(p,m,x,y,z,w,h){
    const obj=put(p,facadeSheet,m,x,y,z);
    obj.scale.set(w,h,1);
    return obj;
  }
  function box(p,m,x,y,z,w,h,d) {
    let geo=cube;
    // One continuous grain scale along long walls and low coping stones.
    if (m.map && Math.max(w,h,d)>2.5) {
      const size=m.map===iron ? 5 : 3.7;
      const id=[size,w,h,d].join('/');
      if(!texturedBoxes.has(id)){
        const b=cube.clone(),uv=b.attributes.uv;
        for(let i=0;i<24;i++){
          const axis=i>>3;
          uv.setXY(i,uv.getX(i)*(axis===0?d:w)/(2*size),uv.getY(i)*(axis===1?d:h)/size);
        }
        texturedBoxes.set(id,b);
      }
      geo=texturedBoxes.get(id);
    }
    const obj=put(p,geo,m,x,y,z); obj.scale.set(w,h,d);return obj;
  }
  const tubeGeo=new Map();
  function cyl(p,m,x,y,z,r,h,n=8,top=1){
    const key=n+':'+top;
    if(!tubeGeo.has(key))tubeGeo.set(key,new T.CylinderGeometry(top,1,1,n));
    const a=put(p,tubeGeo.get(key),m,x,y,z);a.scale.set(r,h,r);return a;
  }
  function tube(p,m,A,B,r,n=6){
    const v=B.clone().sub(A);
    const key='open:'+n;
    if(!tubeGeo.has(key))tubeGeo.set(key,new T.CylinderGeometry(1,1,1,n,1,true));
    const e=put(p,tubeGeo.get(key),m,(A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);
    e.scale.set(r,v.length(),r);
    e.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return e;
  }
  function paint(color,map=null,roughness=.87,metalness=0){
    return new T.MeshStandardMaterial({color,roughness,metalness,map});
  }
  const plaster=texture('wall',2,1), iron=texture('roof',2,1), cement=texture('concrete',2,1);
  const ivory=paint(0xf4f1df,plaster), blue=paint(0x3688bd,plaster), marine=paint(0x17587d),
    chalk=paint(0xe9e7d8), concrete=paint(0xb4b1a6,cement), footing=paint(0x8d8a7f,cement),
    aged=paint(0x7299ac,cement), ironbar=paint(0x344045,null,.64,.2),
    steel=paint(0x9cabae,null,.42,.38), rubber=paint(0x242325),
    deep=paint(0x191f1e), glass=paint(0x34484c,null,.26,.14), shade=paint(0x726152),
    patched=paint(0xb5a89b,iron);
  const walls=[ivory,concrete,paint(0xa3bbc1,plaster),paint(0xc4dac4,plaster),paint(0xe5c593,plaster),
    paint(0xedddd2,plaster),paint(0xc8dce2,plaster),paint(0xaaa992,plaster)];
  const roofs=[0x9a5641,0x8c4639,0xae7c65,0x437986,0x477196,0x939489,0x447562,0xb8b8b4].map(c=>paint(c,iron));
  const trim=[marine,shade,aged,ironbar,chalk];
  const lintelGlass=paint(0x737772,cement,.48);
  // Gable sheets have actual thickness at the edges. Fine standing seams
  // are modelled on the close buildings and read in grazing light.
  function gable(p,w,d,eave,rise,mat,wall,detail=0) {
    const slope=Math.atan2(rise,d/2),run=Math.hypot(rise,d/2),over=detail?.56:.36;
    for(const dir of [-1,1]) {
      const sheet=group(p,0,eave+rise,0);
      sheet.rotation.x=dir*slope;
      box(sheet,mat,0,0,dir*(run+over)/2,w+over*1.8,.104,run+over);
      if(detail){
        box(sheet,shade,0,-.084,dir*(run+over-.06),w+over*1.81,.19,.11);
        box(sheet,steel,0,-.057,dir*(run+over+.024),w+over*1.82,.09,.068);
        for(const side of [-1,1])box(sheet,mat,side*(w/2+.87*over),-.048,dir*(run+over)/2,.069,.163,run+over+.05);
        if(detail>1){
          for(let x=-w/2-.32;x<w/2+.45;x+=.77)box(sheet,mat,x,.055,dir*(run+over)/2,.037,.034,run+over);
          for(let i=0;i<w/2;i++){
            const x=rand()*(w-.8)-w/2,z=rand()*(run+over-.7)+.33;
            box(sheet,footing,x,.056,z*dir,.43,.007,.44+rand()*.4);
          }
        }
      }
    }
    if(detail)cyl(p,mat,0,eave+rise+.053,0,.113,w+over*1.83,8).rotation.z=half;
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute([0,0,-d/2,0,rise,0,0,0,d/2],3));
    g.setAttribute('uv',new T.Float32BufferAttribute([0,0,.5,.55,1,0],2));
    g.computeVertexNormals();
    put(p,g,wall,w/2,eave,0);
    put(p,g,wall,-w/2,eave,0).rotation.y=pi;
    if(detail){
      for(const s of [-1,1]) {
        box(p,deep,s*(w/2+.012),eave+rise*.355,0,.04,rise*.44,d*.28);
        for(let k=0;k<4;k++) box(p,shade,s*(w/2+.045),eave+rise*(.187+.11*k),0,.055,.052,d*.297);
      }
    }
  }
  function windowPane(p,x,y,z,w,h,trim,barred=true){
    box(p,trim,x,y,z,w+.19,h+.19,.084);
    box(p,glass,x,y,z+.047,w,h,.038);
    box(p,concrete,x,y-h/2-.092,z+.038,w+.29,.088,.24);
    box(p,trim,x,y,z+.081,.047,h,.031);
    box(p,trim,x,y+h*.29,z+.081,w,.048,.031);
    if(barred){
      for(let i=1;i<7;i++)box(p,ironbar,x+w*(i/7-.5),y,z+.108,.019,h,.024);
      box(p,ironbar,x,y-.075,z+.108,w,.028,.022);
    }
  }
  // Raised stage, rounded striped fascia and open arches at each end.
  // The photos show a sheltered platform set back from the courtyard.
  function hall() {
    const cx=-24.58, cz=18.7;
    const g=group(root,cx,0,cz,half);
    function slab(mat,x,z,y,h,w,d,r){
      const shape=new T.Shape();
      const b=w/2,e=d/2;
      shape.moveTo(-b,e);shape.lineTo(b,e);shape.lineTo(b,-e+r);
      shape.quadraticCurveTo(b,-e,b-r,-e);shape.lineTo(-b+r,-e);
      shape.quadraticCurveTo(-b,-e,-b,-e+r);shape.lineTo(-b,e);
      const geo=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false,curveSegments:7});
      let uv=geo.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/7,uv.getY(i)/3.5);
      put(g,geo,mat,x,y,z).rotation.x=-half;
    }
    // Stage and attached shallow backstage room.
    slab(marine,0,.32,-.13,.297,12.64,11.78,1.19);
    slab(ivory,0,.32,.167,.486,12.64,11.78,1.19);
    slab(ivory,0,.32,.653,.091,12.76,11.89,1.18);
    slab(blue,0,.32,.744,.155,12.78,11.93,1.18);
    slab(concrete,0,.32,.899,.011,12.59,11.77,1.13);
    box(g,ivory,0,2.797,-3.883,12.41,3.833,3.41);
    box(g,blue,0,1.04,-3.874,12.454,.298,3.464);
    box(g,shade,-4.58,2.088,-2.145,1.149,2.388,.044);
    box(g,aged,-4.58,2.04,-2.106,1.021,2.297,.048);
    cyl(g,steel,-4.204,1.877,-2.059,.057,.09,10).rotation.x=half;
    blockBox(cx-3.883,cz,3.45,12.43);
    // Corrugated metal roof slopes away from the stepped parapet.
    box(g,shade,0,4.765,-1.319,12.21,.125,9.89).rotation.x=-.095;
    box(g,roofs[0],0,4.893,-1.319,12.27,.151,9.92).rotation.x=-.095;
    const patch=group(g,0,4.893,-1.319);
    patch.rotation.x=-.095;
    for(const [x,z,w,d] of [[3.4,-2.4,1.44,1.21],[2.55,-.15,1.4,1.9],[-.417,-2.52,1.52,.93],[-4.3,1.17,.75,1.25]]){
      box(patch,patched,x,.083,z,w,.017,d);
    }
    for(let i=-7;i<=7;i++)box(g,roofs[2],i*.85,4.97,-1.319,.067,.028,9.91).rotation.x=-.095;
    for(let j=0;j<3;j++)box(g,ivory,0,4.433,-1.433+j*2.43,12.606,.233, .227);
    for(let j=0;j<4;j++)box(g,ivory,-5.85+j*3.9,4.394,.976,.224,.274,6.112);
    slab(ivory,0,.743,4.504,.409,12.893,6.48,.768);
    const fascia=[[4.84,.186,blue,0],[5.026,.084,marine,.037],[5.107,.182,blue,.031],[5.289,.537,ivory,0],[5.826,.703,blue,.026]];
    for(let i=0;i<fascia.length;i++){
      const [y,h,mat,lip]=fascia[i];
      // C-shaped perimeter leaves the red iron roof visible from above.
      const path=new T.Shape();
      const l=6.467+lip,f=4.011+lip,r=.997;
      path.moveTo(-l,-2.63);path.lineTo(-l,f-r);path.quadraticCurveTo(-l,f,-l+r,f);
      path.lineTo(l-r,f);path.quadraticCurveTo(l,f,l,f-r);path.lineTo(l,-2.63);
      path.lineTo(l-.222,-2.63);path.lineTo(l-.222,f-r);
      path.quadraticCurveTo(l-.222,f-.222,l-r,f-.222);path.lineTo(-l+r,f-.222);
      path.quadraticCurveTo(-l+.222,f-.222,-l+.222,f-r);path.lineTo(-l+.222,-2.63);
      const geo=new T.ExtrudeGeometry(path,{depth:h,bevelEnabled:false,curveSegments:7});
      const uv=geo.attributes.uv;
      for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)/8,uv.getY(k)/4.5);
      put(g,geo,mat,0,y+h,0).rotation.x=half;
    }
    for(const s of [-1,1]){
      const u=s*5.84,v=3.206;
      box(g,ivory,u,2.812,v,.495,3.826,.524);
      box(g,blue,u,1.072,v,.521,.344,.548);
      box(g,blue,u,3.687,v,.548,.084,.569);
      box(g,blue,u,3.798,v,.573,.084,.601);
      box(g,blue,u,3.939,v,.673,.189,.707);
      cyl(g,ivory,u,4.265,v,.396,.506,4,2.21).rotation.y=pi/4;
      blockBox(cx+v,cz-u,.529,.51);
      // Spandrels above the open side.
      let a=new T.Shape();
      a.moveTo(-2.87,0);a.lineTo(-2.58,0);a.quadraticCurveTo(-2.51,1.75,-1.22,1.75);
      a.lineTo(1.22,1.75);a.quadraticCurveTo(2.51,1.75,2.58,0);a.lineTo(2.87,0);
      a.lineTo(2.87,2.088);a.lineTo(-2.87,2.088);a.closePath();
      const arch=new T.ExtrudeGeometry(a,{depth:.236,bevelEnabled:false,curveSegments:8});
      put(g,arch,ivory,u-.118,2.582,.547).rotation.y=half;
      const side=group(g,s*6.205,0,-3.883,s*half);
      windowPane(side,0,2.455,.021,1.473,1.658,shade,true);
      for(let i=0;i<4;i++)box(g,concrete,s*(6.483+i*.355),.091*(4-i),.444,.359,.182*(4-i),4.54);
      for(const t of [-1,1]){
        const z=.444+t*2.228;
        tube(g,marine,V(s*6.308,1.784,z),V(s*7.746,1.08,z),.033);
        for(let i=0;i<=4;i++)box(g,marine,s*(6.308+i*.3595),1.306-i*.176,z,.033,.954,.034);
        blockBox(cx+z,cz-s*7.027,.085,1.44);
      }
      blockBox(cx+4.514,cz-s*6.325,3.445,.062);
    }
    blockBox(cx+6.228,cz,.071,12.506);
    ctx.villageFloor=(x,z)=>{
      const u=Math.abs(z-cz),v=x-cx;
      if(u<=6.358&&v>=-5.558&&v<=6.243)return .91;
      if(Math.abs(v-.444)<2.231&&u>6.358&&u<7.727)return Math.max(0,Math.ceil((7.727-u)/.355))*.182;
      return -Infinity;
    };
  }
  hall();
  // Low painted boundary, solid at the sides. Open metalwork at the front.
  function wallRun(x1,z1,x2,z2,rail=false) {
    const len=Math.hypot(x2-x1,z2-z1),a=-Math.atan2(z2-z1,x2-x1);
    const g=group(root,(x1+x2)/2,0,(z1+z2)/2,a);
    blockBox((x1+x2)/2,(z1+z2)/2,len+.25,.32,a);
    const h=rail?.57:1.48;
    box(g,aged,0,h/2-.16,0,len,h+.32,.239);
    box(g,marine,0,.098,0,len,.2,.249);
    box(g,blue,0,h-.079,0,len,.161,.271);
    box(g,concrete,0,h+.027,0,len,.055,.28);
    const n=Math.ceil(len/3.65);
    for(let k=0;k<=n;k++) {
      let x=-len/2+len*k/n;
      box(g,blue,x,.754,0,.305,1.946,.351);
      box(g,ivory,x,1.737,0,.376,.114,.407);
      box(g,concrete,x,1.815,0,.27,.069,.316);
    }
    if(rail){
      for(let k=0;k<2;k++)box(g,marine,0,.728+.79*k,0,len,.063,.065);
      for(let k=0;k<n;k++)for(let j=1;j<15;j++){
        let x=-len/2+len*(k+j/15)/n;
        box(g,marine,x,1.129,0,.029,1.032,.029);
      }
    }
  }
  for(const s of [-1,1]) {
    wallRun(s*31.8,-18,s*31.8,31.55);
    wallRun(s*31.8,36.45,s*31.8,55.8);
    wallRun(s*31.8,55.8,s*5.31,55.8,true);
    const x=s*5.31,z=55.8;
    box(root,blue,x,1.18,z,.59,2.39,.606);
    box(root,ivory,x,2.31,z,.746,.187,.746);
    box(root,concrete,x,2.458,z,.608,.116,.609);
    cyl(root,ivory,x,2.671,z,.168,.344,10,.8);
    cyl(root,marine,x,2.895,z,.281,.167,8,.12);
    blockBox(x,z,.605,.64);
  }
  // Paired open iron gates with the pale heart-shaped scrolls visible
  // in the older street-level images of the courtyard.
  function gate(s){
    const x=5.13*s,z=53.073;
    const g=group(root,x,0,z,half);
    blockBox(x,z,.087,4.964);
    for(const y of [.108,.919,1.91])box(g,marine,0,y,0,4.967,.052,.049);
    for(let j=0;j<=28;j++){
      const xx=(j-14)*.176;
      const h=2.138-.21*(j/28);
      box(g,marine,xx,.5*h+.026,0,.022,h-.073,.023);
      for(const k of [-1,1]){
        const p=V(xx,h-.047,0),q=V(xx+k*.07,h+.054,0),r=V(xx+k*.056,h+.096,0);
        tube(g,chalk,p,q,.008,4);tube(g,chalk,q,r,.008,4);
        tube(g,chalk,r,V(xx+k*.023,h+.1,0),.008,4);
        tube(g,chalk,V(xx+k*.023,h+.1,0),V(xx,h+.076,0),.008,4);
      }
    }
    for(let j=-2;j<=2;j++){
      const xx=j*.879;
      for(let k=0;k<4;k++){
        const a=k*half+pi/4;
        put(g,new T.TorusGeometry(.063,.009,3,10),chalk,xx+Math.cos(a)*.088,.918+Math.sin(a)*.088,.018);
      }
    }
  }
  gate(-1);gate(1);
  // Painted devotional figures facing inward, each sculpted from tapered
  // drapery profiles with a separate folded cloak, veil and sleeves.
  const cloak=paint(0x44809a,plaster), aquamarine=paint(0x78afaa,plaster),stone=paint(0xdedcce,plaster);
  function figure(x,z,a,cloth,pose){
    const g=group(root,x,0,z,a);
    const ball=(m,X,Y,Z,A,B,C)=>{
      const e=put(g,new T.SphereGeometry(1,10,7),m,X,Y,Z);e.scale.set(A,B,C);return e;
    };
    blockBox(x,z,.883,.847,a);
    const base=cyl(g,ivory,0,.371,0,.605,.746,4,.811);base.rotation.y=pi/4;
    box(g,chalk,0,.764,0,.725,.069,.723);
    for(const k of [-1,1])box(g,blue,.387*k,.371,0,.017,.68,.619).rotation.z=k*.104;
    box(g,aged,0,.416,.391,.504,.33,.026).rotation.x=-.105;
    for(let j=0;j<3;j++)box(g,shade,0,.486-.052*j,.414,.246+.087*(j%2),.012,.008);
    cyl(g,stone,0,.822,0,.301,.078,12);
    function folds(rows,m,cut=0){
      const pos=[],uv=[],index=[],n=26;
      for(let j=0;j<rows.length;j++){
        const [y,w,d,cy]=rows[j];
        for(let k=0;k<=n;k++){
          const t=(k/n-.5)*(2*pi-cut*2)+pi;
          const pleat=1+.055*Math.cos(11*t+j*.18);
          pos.push(w*Math.sin(t)*pleat,y,d*Math.cos(t)*pleat+cy);
          uv.push(k/n,j/(rows.length-1));
          const id=(n+1)*j+k;
          if(j&&k)index.push(id-1,id-n-2,id,id,id-n-2,id-n-1);
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(index);
      geo.computeVertexNormals(); put(g,geo,m,0,0,0);
    }
    for(const side of [-1,1])ball(stone,.093*side,.891,.116,.089,.077,.156);
    folds([[.885,.244,.204,0],[1.038,.233,.196,0],[1.52,.185,.151,.01],[1.804,.152,.139,0],
      [2.086,.206,.14,.013],[2.197,.182,.145,.009],[2.244,.092,.114,.009]],stone);
    folds([[.912,.267,.227,-.038],[1.366,.235,.211,-.04],[1.755,.221,.175,-.054],[2.039,.268,.169,-.036],
      [2.182,.259,.171,-.027],[2.269,.113,.146,-.021]],cloth,.59);
    for(const s of [-1,1]){
      const shoulder=V(s*.212,2.112,-.002),elbow=V(s*.254,1.858,.109);
      const hand=pose&&s===1?V(.217,2.077,.289):V(s*.038,1.967+.051*s,.251);
      tube(g,cloth,shoulder,elbow,.104,9);tube(g,cloth,elbow,hand,.079,9);
      ball(cloth,shoulder.x,shoulder.y,shoulder.z,.108,.123,.11);
      ball(cloth,elbow.x,elbow.y,elbow.z,.112,.118,.105);
      ball(stone,hand.x,hand.y,hand.z,.046,.077,.048).rotation.z=s*.158;
      if(pose&&s===1)tube(g,shade,V(.245,.885,.309),V(.213,2.369,.298),.019);
    }
    cyl(g,stone,0,2.245,.061,.076,.224,9);
    const tilt=(pose?1:-1)*.116;
    ball(cloth,0,2.407,.027,.146,.184,.149).rotation.z=tilt;
    ball(stone,.006,2.369,.096,.117,.147,.119).rotation.z=tilt;
    ball(stone,.004,2.346,.203,.022,.041,.029);
    ball(stone,.001,2.283,.134,.084,.091,.074);
    for(const k of [-1,1]){
      ball(footing,k*.045,2.378-k*.003,.203,.024,.008,.01);
      ball(stone,k*.044,2.389-k*.003,.207,.032,.009,.012);
    }
  }
  for(const s of [-1,1])for(let i=0;i<5;i++){
    figure(s*(8.69+4.906*i),53.05,pi+s*.116,[cloak,aquamarine,stone,cloak,stone][i],(i+(s>0?1:0))%2);
  }
  // Low-contrast worn court lines. Keep a clear offset over the concrete.
  const line=paint(0xfffdec,plaster);
  line.polygonOffset=true; line.polygonOffsetFactor=-2; line.polygonOffsetUnits=-2;
  function stripe(x,z,w,d,rot=0) {
    const p=put(root,new T.PlaneGeometry(w,d),line,x,.018,z);
    p.rotation.order='YXZ'; p.rotation.set(-half,rot,0);
    p.castShadow=false;
  }
  const centre=36.4;
  for(let k=-1;k<=1;k++)stripe(0,centre+6.7*k,25.15,.077);
  for(const x of [-12.5,-8.2,0,8.2,12.5])stripe(x,centre,.076,13.4);
  for(const x of [-10.33,10.33])for(let k=0;k<2;k++)stripe(x,centre-3.34+6.68*k,4.31,.071);
  for(let k=0;k<48;k++){
    const a=k*pi/24;
    stripe(Math.cos(a)*1.87,centre+Math.sin(a)*1.87,.25,.064,half-a);
  }
  // Broad street-front windows, iron grilles, low eaves and lean-to shops.
  function house(x,z,w,d,a,n,wi,ri,detail) {
    const ca=Math.cos(a),sa=Math.sin(a);
    const corner=(u,v)=>ground(x+u*ca+v*sa,z-u*sa+v*ca);
    const levels=[ground(x,z),corner(-w/2,-d/2),corner(-w/2,d/2),corner(w/2,-d/2),corner(w/2,d/2)];
    const high=Math.max(...levels),low=Math.min(...levels),base=low-.56;
    // Seat the dwelling partway into the hill. Avoid building tall blank
    // plinths under houses on the steepest, wooded parts of the slope.
    if(high-low>(detail?1.65:2.38))return;
    const y=.35*high+.65*levels[0]-.12;
    const g=group(root,x,y,z,a),h=n*3.05+.19;
    const wall=walls[wi], roof=roofs[ri], accent=pick(trim);
    box(g,concrete,0,(base-y+.19)/2,0,w+.14,y-base+.19,d+.14);
    box(g,footing,0,.194,0,w+.205,.112,d+.21);
    box(g,wall,0,h/2+.09,0,w,h-.17,d);
    blockBox(x,z,w+.16,d+.16,a);
    gable(g,w,d,h,Math.min(2,d*(.128+rand()*.123)),roof,wall,detail);
    const front=group(g,0,0,d/2);
    if(!detail){
      // Even far rooftops can be approached in flight. All four walls have
      // shaded casements, shutters, a deep eave and visible sills.
      for(const s of [-1,1]){
        const face=s>0?front:group(g,0,0,-d/2,pi);
        const end=group(g,s*w/2,0,0,half*s);
        const edge=accent===ironbar?concrete:accent;
        box(face,edge,0,h-.137,.324,w+.77,.178,.096);
        box(face,roof,0,2.631,.529,w*.64,.104,1.13).rotation.x=.154;
        box(face,shade,0,2.489,1.031,w*.654,.164,.126);
        for(let j=0;j<n;j++){
          const center=1.611+3.058*j;
          const pane=pick([glass,ironbar,lintelGlass]);
          for(const p of [face,end]){
            const W=p===face?w:d;
            const strip=W*.614;
            sheet(p,edge,0,center,.041,strip+.16,1.249);
            sheet(p,pane,0,center,.078,strip,1.061);
            box(p,concrete,0,center-.655,.078,strip+.327,.132,.318);
            sheet(p,wall,0,center,.131,strip*.21,1.261);
            for(const q of [-1,1])sheet(p,edge,q*strip*.3,center,.112,.089,1.134);
          }
        }
        sheet(face,shade,0,1.255,.192,1.105,2.151);
      }
      return;
    }
    const bays=Math.max(3,Math.round(w/2.45)),pitch=w/bays;
    const lintel=pick([marine,concrete,shade]);
    for(let floor=0;floor<n;floor++){
      const off=floor*3.05;
      box(g,accent,0,off+3.07,0,w+.14,.235,d+.15);
      for(let k=0;k<bays;k++){
        const x0=(k-(bays-1)*.5)*pitch;
        if(floor!==0||k!==1){
          windowPane(front,x0,off+1.745,0,pitch*.634,1.265,accent,detail>1&&floor===0);
        } else {
          box(front,lintel,x0,1.34,.034,pitch*.75,2.35,.105);
          box(front,deep,x0,1.297,.097,pitch*.68,2.23,.046);
          for(let j=0;j<12;j++)box(front,ironbar,x0,.32+.173*j,.125,pitch*.682,.133,.022);
        }
      }
      for(const s of [-1,1]){
        const side=group(g,w*.5*s,0,0,half*s);
        for(const k of [-1,1])windowPane(side,d*.231*k,off+1.69,.01,1.34,1.24,accent,false);
        box(g,accent,s*(w/2-.11),off+1.55,d*.5,.262,3.04,.161);
      }
      const rear=group(g,0,0,-d/2,pi);
      for(let k=0;k<bays;k++){
        const u=(k-(bays-1)*.5)*pitch;
        const ledge=k===0&&n===2;
        windowPane(rear,u,off+1.7,.01,pitch*(ledge?.46:.618),ledge?.811:1.185,accent===ironbar?concrete:accent,k%3===0);
        if(k===bays-1||k===1){
          box(rear,roof,u,off+2.526,.308,pitch*.874,.083,.752).rotation.x=.23;
          box(rear,shade,u,off+2.396,.669,pitch*.887,.134,.088);
        }
      }
      for(const s of [-1,1]){
        box(rear,accent,(w/2-.121)*s,off+1.55,.037,.25,3.036,.111);
        cyl(rear,aged,(w/2-.163)*s,off+1.55,.156,.068,3.052);
      }
    }
    if(detail===2&&n>1) {
      box(front,concrete,0,3.063,.717,w+.35,.16,1.49);
      box(front,accent,0,3.167,1.438,w+.39,.177,.152);
      for(let j=0;j<=bays;j++)box(front,wall,j*pitch-w/2,2.115,1.29,.198,4.32,.222);
      for(let j=0;j<w/.221;j++)box(front,ironbar,j*.221-w/2,3.729,1.361,.035,1.02,.035);
      box(front,ironbar,0,4.24,1.355,w,.076,.086);
      for(const s of [-1,1])box(front,ironbar,s*w*.5,4.24,.68,.08,.076,1.362);
    }
    box(front,roof,0,2.858,.866,w+.331,.102,1.965).rotation.x=.16;
    box(front,accent,0,2.653,1.827,w+.35,.223,.085);
    if(detail>1) {
      box(front,concrete,0,.055,1,w+.1,.12,2.062);
      const padH=Math.max(.149,y-corner(0,d/2+1.96)+.061);
      box(front,footing,0,-padH/2,.968,w+.105,padH,2.034);
      box(front,concrete,0,-padH*.67,2.153,2.366,padH*.74,.338);
      for(const s of [-1,1]){
        cyl(front,shade,s*(w/2-.125),1.344,1.656,.053,2.755);
        blockCircle(x+s*(w/2-.125)*ca+(d/2+1.656)*sa,z-s*(w/2-.125)*sa+(d/2+1.656)*ca,.105);
      }
    }
  }
  // Street orientation is approximate where the trees hide the pavement.
  const row=[
    [-45.3,64.4,10.2,7.7,half+.133,1,1,4],
    [-43.4,-21.1,10,8.8,half-.05,2,4,1],
    [43.4,-19.8,10.22,7.9,-half+.05,2,5,1],
    [45.1,57.1,10.61,8.06,-half-.057,1,6,7],
    [-43.6,51.2,10,8.2,half+.05,2,5,3],
    [-43,37.8,9.83,8.3,half-.11,1,6,5],
    [-42.6,23,10.36,8.35,half,1,1,0],
    [-43,9.6,9.66,9.88,half+.084,2,0,4],
    [-44,-6,12.19,7.94,half-.055,1,5,5],
    [44,44.2,10.3,8.52,-half,2,6,1],
    [44,26,9.74,7.92,-half+.05,1,7,6],
    [45,10,9.6,7.89,-half+.125,1,1,1],
    [44,-4.5,10,7.7,-half,1,5,0]
  ];
  for(let i=0;i<row.length;i++)house(...row[i],i<6?2:1);
  for(let ux=-10;ux<=10;ux++)for(let uz=-10;uz<=10;uz++){
    let x=ux*15.5+(rand()-.5)*2.4,z=uz*15.5+(rand()-.5)*2.4;
    if(Math.abs(x)<55&&z>-34&&z<90 || Math.abs(x)<55&&z<-30&&z>-54 ||
       Math.abs(x)<25&&z>56 || z>87&&z<135 || Math.hypot(x,z)>166)continue;
    if(rand()<(z<0?.79:.62))continue;
    house(x,z,6.5+3.84*rand(),6.2+rand()*3.22,half*Math.round(rand()*3)+(rand()-.5)*.318,
          rand()<.37?2:1,Math.floor(rand()*walls.length),Math.floor(rand()*roofs.length),0);
  }
  // Side spans only. Wires do not cut through the front view of the cathedral.
  function wires(pts){
    let last;
    for(const [x,z] of pts){
      const base=ground(x,z),g=group(root,x,base,z);
      cyl(g,footing,0,4.15,0,.163,8.57,10,.68);
      box(g,shade,0,8.24,0,2.19,.125,.145);
      blockCircle(x,z,.184);
      const now=V(x,base+8.55,z);
      for(let k=-1;k<=1;k++){
        cyl(g,ivory,k*.85,8.422,0,.084,.238);
        cyl(g,ironbar,k*.85,8.552,0,.068,.051);
        if(!last)continue;
        let prev=last.clone();prev.x+=k*.85;
        const sag=.034*now.distanceTo(last);
        for(let i=1;i<=8;i++) {
          const t=i/8,P=last.clone().lerp(now,t);
          P.y-=4*t*(1-t)*sag; P.x+=k*.85;
          tube(root,rubber,prev,P,.014,4);prev=P;
        }
      }
      last=now;
    }
  }
  wires([[-7.2,57.5],[-34.3,57.68],[-34.7,34.44],[-34.3,10.05],[-35.13,-16.3],[-42,-38]]);
  wires([[18,58.16],[35.21,58.16],[35.35,34.82],[35.1,10.88],[35,-12.51]]);
  // Compact utility vehicles. Section profiles define the chamfered body
  // and inset glass rather than adding flat windows to a box.
  const pearl=paint(0xf4f3e9,null,.4,.09),red=paint(0x921e16,null,.42,.08);
  const silver=paint(0xa1a3a3,null,.47,.17);
  function panel(p,m,slices){
    const pos=[],uv=[];
    const ring=slices.map(([y,w,t,b,c])=>[
      [w-c,y,t],[-w+c,y,t],[-w,y,t-c],[-w,y,b+c],
      [-w+c,y,b],[w-c,y,b],[w,y,b+c],[w,y,t-c]
    ]);
    for(let i=0;i<8;i++){
      const j=(i+1)%8;
      for(let k=1;k<ring.length;k++){
        const a=ring[k-1],b=ring[k];
        pos.push(...a[i],...b[i],...a[j],...a[j],...b[i],...b[j]);
        uv.push(0,0,0,1,1,0,1,0,0,1,1,1);
      }
      const top=ring.at(-1);
      pos.push(0,top[0][1],0,...top[j],...top[i]);uv.push(.5,.5,1,1,0,1);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    put(p,g,m,0,0,0);
  }
  function car(x,z,a,finish) {
    const p=group(root,x,0,z,a);
    blockBox(x,z,1.86,4.53,a);
    panel(p,finish,[[.255,.788,2.207,-2.16,.13],[.425,.879,2.29,-2.22,.162],
      [.78,.889,2.209,-2.238,.149],[.95,.845,2.061,-2.22,.155],[1.082,.841,1.39,-2.19,.16]]);
    panel(p,glass,[[1.05,.836,1.397,-2.179,.15],[1.662,.733,.677,-2.021,.117]]);
    panel(p,finish,[[1.627,.75,.721,-2.061,.139],[1.74,.717,.601,-1.99,.143],[1.774,.591,.44,-1.88,.12]]);
    box(p,deep,0,.755,2.218,1.033,.303,.053);
    box(p,deep,0,.44,2.292,1.225,.133,.051);
    box(p,pearl,0,.536,2.319,.41,.149,.025);
    box(p,rubber,0,.361,-2.182,1.593,.176,.135);
    box(p,rubber,0,.768,-2.232,.57,.211,.027);
    box(p,pearl,0,.778,-2.25,.419,.142,.026);
    for(let i=0;i<3;i++)box(p,steel,0,.666+.072*i,2.252,1.038,.024,.022);
    cyl(p,steel,0,.749,2.27,.08,.042,12).rotation.x=half;
    for(const s of [-1,1]){
      box(p,pearl,s*.674,.759,2.193,.329,.174,.064).rotation.y=s*.35;
      box(p,red,s*.716,.948,-2.179,.247,.471,.139).rotation.y=-s*.36;
      box(p,steel,s*.684,.914,-2.27,.173,.09,.055);
      box(p,ironbar,s*.598,1.787,-.692,.044,.057,2.019);
      for(const k of [-1,1])box(p,rubber,s*.602,1.737,-.692+.954*k,.077,.116,.116);
      box(p,ironbar,s*.875,.314,-.059,.141,.121,2.104);
      box(p,rubber,s*.895,.975,-.43,.014,.033,3.291);
      for(const door of [-.275,-1.216]){
        box(p,steel,s*.877,.944,door,.049,.064,.192);
        box(p,ironbar,s*.892,.653,door-.151,.012,.571,.011);
        box(p,rubber,s*.792,1.354,door-.152,.061,.617,.117).rotation.z=s*.161;
      }
      tube(p,finish,V(s*.786,1.079,1.313),V(s*.678,1.65,.638),.052);
      tube(p,finish,V(s*.786,1.079,-2.123),V(s*.685,1.652,-1.976),.106);
      tube(p,rubber,V(s*.771,1.102,.911),V(s*.978,1.192,.834),.041);
      box(p,finish,s*.987,1.21,.83,.245,.131,.157);
      box(p,glass,s*.987,1.212,.746,.216,.108,.017);
      for(const q of [-1,1]) {
        const wheel=group(p,s*.812,.356,q*1.448);
        cyl(wheel,rubber,0,0,0,.358,.259,22).rotation.z=half;
        cyl(wheel,steel,s*.131,0,0,.232,.031,18).rotation.z=half;
        cyl(wheel,ironbar,s*.152,0,0,.189,.026,16).rotation.z=half;
        for(let j=0;j<4;j++)box(wheel,silver,s*.166,0,0,.035,.041,.413).rotation.x=pi*j/4;
        cyl(wheel,silver,s*.173,0,0,.071,.044,10).rotation.z=half;
      }
    }
  }
  car(-15.75,23.93,pi-.099,pearl);
  car(26.25,19.27,-half+.155,silver);
  car(22.5,47.63,pi+.053,pearl);
  function motorbike(x,z,a,body) {
    const g=group(root,x,0,z,a);
    blockBox(x,z,.69,2.01,a);
    const tire=new T.TorusGeometry(.265,.052,6,18);
    for(const s of [-1,1]){
      const z0=s*.644;
      put(g,tire,rubber,0,.316,z0).rotation.y=half;
      for(let j=0;j<8;j++)box(g,steel,0,.316,z0,.023,.016,.505).rotation.x=j*pi/8;
      cyl(g,steel,0,.316,z0,.089,.136,12).rotation.z=half;
      tube(g,steel,V(.058*s,.316,.644),V(.058*s,.971,.349),.032);
      tube(g,ironbar,V(.061*s,.316,-.644),V(.061*s,.34,.021),.043);
      tube(g,ironbar,V(.058*s,.316,.644),V(.058*s,.531,.546),.043);
      tube(g,ironbar,V(.257*s,1.02,.363),V(.303*s,1.243,.374),.011);
      cyl(g,rubber,.32*s,1.25,.382,.071,.038,10).rotation.x=half;
      box(g,rubber,.274*s,1.012,.32,.192,.051,.059);
    }
    cyl(g,ironbar,0,.426,-.056,.153,.279,12).rotation.z=half;
    box(g,body,0,.611,-.35,.309,.195,.94).rotation.x=.204;
    box(g,body,0,.729,.304,.314,.532,.2).rotation.x=.277;
    box(g,deep,0,.763,-.384,.361,.123,.859).rotation.x=.148;
    box(g,red,0,.688,-.843,.215,.089,.071);
    box(g,pearl,0,.536,-.898,.167,.135,.028).rotation.x=-.2;
    box(g,body,0,.98,.401,.351,.198,.191);
    box(g,pearl,0,.998,.503,.198,.104,.044);
    box(g,ironbar,0,1.015,.337,.618,.052,.04);
    cyl(g,steel,.175,.297,-.461,.056,.697).rotation.x=half+.083;
    box(g,rubber,0,.332,.169,.191,.079,.411);
    tube(g,rubber,V(-.11,.341,-.296),V(-.195,.013,-.164),.022);
  }
  motorbike(-16.44,17.05,1.106,red);
  motorbike(-16.47,18.25,1.223,ironbar);
  motorbike(18.2,11.3,-.584,marine);
  // Clusters of worn garden pots frame the footpaths and the open stage.
  // Each leaf has a raised, lighter midrib and bends down with age.
  const clay=paint(0xc3815e,cement), earth=paint(0x563b28,cement);
  const greens=paint(0xe5ebda,plaster,.65);
  greens.vertexColors=true; greens.side=T.DoubleSide;
  const foliageRandom=ctx.random(17368);
  function planter(x,z,scale,pot=clay,hosta=false){
    const flowerpot=group(root,x,0,z);
    flowerpot.scale.setScalar(scale);
    blockCircle(x,z,.347*scale);
    cyl(flowerpot,pot,0,.231,0,.222,.434,18,1.425);
    cyl(flowerpot,pot,0,.433,0,.345,.107,18,1.015);
    cyl(flowerpot,earth,0,.489,0,.298,.014,18);
    cyl(flowerpot,pot,0,.052,0,.253,.103,18,.92);
    cyl(flowerpot,pot===clay?shade:aged,0,.361,0,.305,.022,18,1.023);
    const pos=[],uv=[],colors=[],idx=[],r=foliageRandom;
    const leafCount=hosta?18:22;
    for(let j=0;j<leafCount;j++){
      const age=(j+r()*.55)/leafCount, a=j*2.39996+r()*.38;
      const radius=.088+age*(hosta?.613:.532);
      const rise=(hosta?1.04:1.23)*(.9+r()*.27)-age*.45;
      const drop=age*age*(hosta?.714:.697);
      const w=(hosta?.127:.054)*(.75+r()*.57),bend=(r()-.5)*.735;
      const baseColor=new T.Color(hosta?0x648e48:0x73934a);
      baseColor.lerp(new T.Color(hosta?0x32471f:0x30462b),age*.86+r()*.091);
      if(!hosta&&j%7===0)baseColor.lerp(new T.Color(0xb8ac5e),.53);
      for(let k=0;k<=5;k++){
        const t=k*.2,d=radius*(.14+t*.86),b=a+t*bend;
        const width=w*(hosta?Math.sin(Math.pow(t,1.23)*pi):Math.sin((t*.74+.26)*pi));
        const height=.448+rise*Math.sin(1.405*t)-drop*t*t*t;
        const start=pos.length/3;
        for(let edge=-1;edge<=1;edge++){
          pos.push(Math.sin(b)*d+edge*Math.cos(b)*width,
            height+(edge===0?width*.264:edge*width*Math.sin(t*2+a)*.39),
            Math.cos(b)*d-edge*Math.sin(b)*width);
          uv.push(edge*.5+.5,t);
          const f=(.43+t*.71)*(edge===0?1.44:1);
          colors.push(baseColor.r*f,baseColor.g*f,baseColor.b*f);
        }
        if(k)for(let q=start;q<start+2;q++)idx.push(q-3,q-2,q,q-2,q+1,q);
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setIndex(idx);geo.computeVertexNormals();
    put(flowerpot,geo,greens,0,0,0);
  }
  for(const s of [-1,1]){
    planter(s*6.136,50.483,1.214,concrete);
    planter(s*7.06,50.82,.802,clay,true);
    planter(s*6.324,54.439,.892,clay,true);
    planter(s*15.824,53.632,1.035,concrete,true);
  }
  planter(-17.77,12.78,1.059,concrete);
  planter(-18.35,12.037,.686,clay,true);
  planter(-17.692,24.86,1.101,clay,true);
  planter(-18.587,25.576,.756,concrete);
  planter(24.921,4.976,.926,clay);
  planter(25.697,4.619,.614,concrete,true);
  batch(root);
}
// Original foliage generated once per load. No network assets or per-frame CPU updates.
function makeTrees(ctx) {
  const { THREE:T, scene, ground, blocked, blockCircle }=ctx;
  const V=T.Vector3, TAU=Math.PI*2;
  let state=9181615;
  function rnd() { state=(Math.imul(state,1664525)+1013904223)>>>0; return state/4294967296; }
  const range=(a,b)=>a+(b-a)*rnd(), choose=a=>a[(a.length*rnd())|0];
  const dir=(a,r,y)=>new V(r*Math.cos(a),y,r*Math.sin(a));
  const up=new V(0,1,0);
  const rgb=(r,g,b)=>'rgb('+[r,g,b].map(x=>Math.round(x)).join(',')+')';
  function paper(w,h=w){
    const d=document.createElement('canvas');d.width=w;d.height=h;
    return d.getContext('2d');
  }
  function texture(g,wrap=false) {
    const map=new T.CanvasTexture(g.canvas);
    map.colorSpace=T.SRGBColorSpace;
    map.anisotropy=2;
    if(wrap) map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }
  function line(g,x,y,X,Y,w,color) {
    g.strokeStyle=color; g.lineWidth=w; g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();
  }
  function leaves() {
    // Paint a bough as a set of uneven twigs and leaflets. Leave real skylight
    // holes between sprays and use warm glints on the sun-facing upper tips.
    const g=paper(512);
    g.lineCap='round';
    for(let j=0;j<19;j++) {
      const a=j*2.4+range(-.18,.18),r=range(85,189);
      const x=256+r*Math.cos(a),y=243+r*Math.sin(a);
      const bx=254+(x-254)*.55+range(-24,24),by=323+(y-323)*.42;
      line(g,253,334,bx,by,range(1.6,3.4),'#564d40');
      line(g,bx,by,x,y,1.8,'#685f4d');
      for(let k=0;k<9;k++){
        const b=a+k*2.43, rr=range(21,62), t=k<6?1:.52;
        const px=x*t+bx*(1-t)+Math.cos(b)*rr,py=y*t+by*(1-t)+Math.sin(b)*rr*.85;
        const l=range(.63,1.19)*(1.35-py/782);
        line(g,x*t+bx*(1-t),y*t+by*(1-t),px,py,1.14,'#64533a');
        const radius=range(13,44);
        for(let f=0;f<38;f++){
          const phi=rnd()*TAU,rad=Math.sqrt(rnd())*radius;
          const lx=px+Math.sin(phi)*rad,ly=py+Math.cos(phi)*rad*.76;
          const length=range(2.7,8.3),tilt=b*.28+range(-1.43,1.43);
          const shade=l*range(.39,1.38),warm=range(-7,12);
          g.beginPath();g.ellipse(lx,ly,length,length*range(.22,.53),tilt,0,TAU);
          g.fillStyle=rgb((106+warm)*shade,119*shade,(79-warm*.5)*shade);g.fill();
          if(rnd()<.24)line(g,lx,ly,lx+.83*length*Math.cos(tilt),ly+.83*length*Math.sin(tilt),.93,rgb(163*shade,172*shade,108*shade));
        }
      }
    }
    return g;
  }
  const spray=leaves();
  // Distant trees use a trunk and shaded overlapping branch clusters baked on three planes.
  function crown() {
    const g=paper(512);
    g.lineCap='round';
    const tip=range(245,268);
    line(g,256,522,tip,245,14,'#3e3b2e');
    line(g,260,510,tip+3,269,4,'#655d50');
    for(let i=0;i<15;i++){
      const x=range(85,432),y=range(162,331);
      line(g,256,range(305,425),x,y,range(4,9),'#453f2b');
    }
    for(let i=0;i<88;i++){
      const t=(i+.25)/88;
      const d=Math.sin(Math.PI*t)*.57+.47;
      const x=256+range(-1,1)*171*d,y=317-218*t+range(-29,29),r=range(44,107);
      g.drawImage(spray.canvas,x-r,y-r*.82,2*r,r*1.64);
      if (i===41){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(9,17,13,0.38)';g.fillRect(0,0,512,512);g.globalCompositeOperation='source-over';}
    }
    return g;
  }
  function grass() {
    const g=paper(384,256);
    for(let i=0;i<41;i++){
      const x=range(47,337),y=range(248,275),s=range(78,202);
      for(let j=0;j<14;j++){
        const l=range(-1,1),f=range(.5,1.25),h=(1-.52*Math.abs(l))*s*range(.56,1);
        const width=range(1.1,4.2),a=x+range(-13,13);
        const gradient=g.createLinearGradient(0,y-h,0,y);
        gradient.addColorStop(0,rgb(f*169,f*173,f*108));gradient.addColorStop(1,rgb(f*48,f*51,f*32));
        g.fillStyle=gradient;g.beginPath();g.moveTo(a,y);
        g.quadraticCurveTo(a+8*l,y-h,a+49*l,y-h*.91);
        g.quadraticCurveTo(a+14*l,y-h*.94,a+width,y);g.fill();
        if(rnd()<.028)line(g,a,y,a+l*44,y-1.18*h,1.16,rgb(f*193,f*174,f*113));
      }
    }
    return g;
  }
  function frond() {
    const g=paper(256,1024);
    for(const d of [-1,1]) for(let i=0;i<92;i++){
      const t=(i+rnd())/93,x=127,y=1014-986*t,f=range(.54,1.16);
      const b=range(96,122)*Math.pow(Math.sin(.1+t*3),.57),w=range(7,18);
      const tip=Math.max(1,y-range(83,174)*(.4+t*.62)*(1-t*t*t));
      g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+d*b*.8,y-50,x+d*b,tip);
      g.quadraticCurveTo(x+d*b*.72,y-26,x,y+w);g.fillStyle=rgb(f*116,f*133,f*81);g.fill();
      line(g,x,y,x+d*b*.6,y-31,1,rgb(f*178,f*186,f*95));
    }
    g.fillStyle='#a99e5d';g.beginPath();g.moveTo(121,1024);g.lineTo(127,1);g.lineTo(135,1024);g.fill();
    return g;
  }
  function bark() {
    const g=paper(256,512);g.fillStyle='#766555';g.fillRect(0,0,256,512);
    for(let i=0;i<5700;i++){
      const x=range(-5,260),y=range(-55,515),l=range(1,72),w=range(.25,3.5);
      const k=range(.38,1.47),dx=range(-3,3);
      g.globalAlpha=range(.13,.57);
      line(g,x,y,x+dx,y+l,w,rgb(k*121,k*106,k*92));
    }
    for(let i=0;i<2500;i++){
      const x=rnd()*256,y=rnd()*512;
      g.fillStyle=rnd()<.4?'#abac90':'#393423';g.fillRect(x,y,range(.5,2.3),range(.5,4));
    }
    return g;
  }
  // Geometry is merged by material and region to keep shadows and frustum culling cheap.
  const batches=new Map();
  const wood=new T.MeshLambertMaterial({map:texture(bark(),true),vertexColors:true});
  function leafMat(g,threshold) {
    const material=new T.MeshLambertMaterial({map:texture(g),vertexColors:true,side:T.DoubleSide,alphaTest:threshold});
    // Card normals describe the canopy surface, not the individual leaf faces.
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;', ''));
    };
    return material;
  }
  const canopy=leafMat(spray,.25),meadow=leafMat(grass(),.255),coconut=leafMat(frond(),.36);
  const horizon=leafMat(crown(),.38);
  const mats={wood,canopy,meadow,coconut,horizon};
  let cell;
  function batch(type) {
    const key=cell+'-'+type;
    if(!batches.has(key))batches.set(key,{type,p:[],n:[],c:[],uv:[],ix:[]});
    return batches.get(key);
  }
  function vertex(b,p,n,c,u,v,shade=1) {
    b.p.push(p.x,p.y,p.z);b.n.push(n.x,n.y,n.z);b.uv.push(u,v);b.c.push(c.r*shade,c.g*shade,c.b*shade);
  }
  function stem(points,radii,sections,tint) {
    if(lite)sections=sections>=7?6:3;
    const b=batch('wood'),baseIndex=b.p.length/3;
    let t=0, right=new V(1,0,0);
    for(let i=0;i<points.length;i++){
      const p=points[i],r=radii[i];
      if(i)t+=p.distanceTo(points[i-1]);
      const axis=points[Math.min(points.length-1,i+1)].clone().sub(points[Math.max(0,i-1)]).normalize();
      const forward=new V().crossVectors(axis,right).normalize();
      right.crossVectors(forward,axis).normalize();
      for(let j=0;j<=sections;j++){
        const a=j*TAU/sections,n=right.clone().multiplyScalar(Math.cos(a)).addScaledVector(forward,Math.sin(a));
        vertex(b,p.clone().addScaledVector(n,r),n,tint,j/sections,t*.37,i===0?.59:1);
        if(i && j){
          const k=baseIndex+i*(sections+1)+j;
          b.ix.push(k-sections-2,k-sections-1,k,k-sections-2,k,k-1);
        }
      }
    }
  }
  // A central fold gives each spray volume both from below and from a bird's-eye view.
  function plane(type,p,angle,w,h,slope,color,normal,fold=0) {
    if(lite)fold=0;
    const b=batch(type),offset=b.p.length/3;
    const r=dir(angle,w*.5,0),u=dir(angle+Math.PI*.5,Math.cos(slope)*h*.5,Math.sin(slope)*h*.5);
    for(let i=0;i<4;i++){
      const s=(i===0||i===3)?-1:1,t=i<2?-1:1;
      const n=normal.clone().addScaledVector(r,.42*s/w).addScaledVector(u,.56*t/h).normalize();
      vertex(b,p.clone().addScaledVector(r,s).addScaledVector(u,t),n,color,(s+1)/2,(t+1)/2,t===1?1:.74);
    }
    const k=offset;
    if(fold){
      vertex(b,p.clone().addScaledVector(normal,fold),normal,color,.5,.5);
      for(let i=0;i<4;i++) b.ix.push(k+i,k+(i+1)%4,k+4);
    }else b.ix.push(k,k+1,k+2,k,k+2,k+3);
  }
  const tones=[0xfef8f2,0xeadeca,0xb9d2da,0xcdd8d1,0xf3ded7,0xc1b9aa,0xf0d9d8,0xd7e5d9,0xe9eddb];
  const foliage=()=>new T.Color(choose(tones));
  function broadleaf(p,h) {
    const tint=new T.Color(choose([0xe2e1cd,0xd8c8b4,0xbfb8b6,0xfefdeb]));
    const width=h*range(.34,.57),rad=h*range(.017,.029),axis=rnd()*TAU;
    const knee=p.clone().add(dir(axis,rad*.47,h*.14));
    const fork=p.clone().add(dir(axis,rad*1.65,h*.33));
    const centre=p.clone().add(dir(axis,h*.095,h*.64));
    const treetop=centre.clone().add(dir(axis+.72,h*.04,h*.21));
    stem([p,knee,fork,centre,treetop],[rad*1.55,rad*1.05,rad*.93,rad*.46,rad*.15],8,tint);
    for(let k=0;k<4;k++){
      const a=k*1.57+rnd();
      stem([p.clone().add(dir(a,rad*3.4,.04)),p.clone().add(dir(a,rad*1.4,.5)),knee],
           [rad*.37,rad*.78,rad*.6],4,tint);
    }
    const green=foliage(), spread=range(.67,1.14);
    for(let j=0;j<8;j++) {
      const a=j*2.39996+axis+range(-.3,.3),t=j/8,br0=fork.clone().lerp(centre,t);
      const br1=br0.clone().add(dir(a,width*(.25-.095*t),h*range(.085,.18)));
      const br2=br1.clone().add(dir(a+.38,width*(.39-.29*t),h*range(.055,.14)*spread));
      const br3=br2.clone().add(dir(a-.22,width*.16,h*range(.074,.179)*spread));
      stem([br0,br1,br2,br3],[rad*(.58-.21*t),rad*.32,rad*.16,rad*.065],5,tint);
      const alt=br1.clone().add(dir(a-.77,width*.48,h*.17));
      stem([br1,alt],[rad*.19,rad*.042],4,tint);
      for(let k=0;k<11;k++){
        const turn=a+k*2.39996;
        const n=dir(turn,range(.42,.91),range(.48,1.35)).normalize();
        const q=(k<4?alt:k<8?br3:br2).clone().add(dir(turn,width*.114,range(-.061,.081)*h));
        const span=width*range(.42,.98),c=green.clone().multiplyScalar((.74+.5*t)*range(.77,1.29));
        plane('canopy',q,turn+Math.PI*.5,span,span*range(.64,1.14),range(.23,1.65),c,n,span*.158);
      }
    }
    return rad;
  }
  function palm(p,h) {
    const a=rnd()*TAU,w=h*range(.08,.21);
    const trunk=[],radii=[];
    for(let i=0;i<=10;i++){
      const t=i*.1;
      trunk.push(p.clone().add(dir(a,w*t*t,h*t)));
      radii.push(.122+.089*(1-t)+.12*Math.exp(-22*t));
    }
    stem(trunk,radii,7,new T.Color(0xe2d8bb));
    const base=trunk[10],b=batch('coconut');
    for(let j=0;j<18;j++) {
      const theta=j*2.4+a,t=j/18,r=range(2.8,4.7)*(.65+.38*Math.sin(Math.PI*t));
      const tip=(t-.5)*4.9,c=new T.Color(j<3?0xb4905a:choose(tones));
      const start=b.p.length/3;
      for(let i=0;i<=7;i++){
        const s=i/7,pos=base.clone().add(dir(theta,s*r*.86,s*tip+3.72*s*(1-s)));
        for(let k=0;k<3;k++){
          const q=pos.clone().add(dir(theta+Math.PI*.5,(k-1)*.79,k===1?0:-.51));
          const n=dir(theta,1.45*s-.78,.86).add(dir(theta+Math.PI*.5,(k-1)*.78,0)).normalize();
          vertex(b,q,n,c,k*.5,s,.78+.2*s);
          if(i&&k){const m=start+i*3+k; b.ix.push(m-4,m-3,m,m-4,m,m-1);}
        }
      }
    }
    return .23;
  }
  function distant(p,h){
    const a=rnd()*TAU,w=h*range(.74,1.48),c=foliage().multiplyScalar(range(.64,1.11));
    const q=p.clone().addScaledVector(up,h*.5);
    for(let i=0;i<2;i++)
      plane('horizon',q,a+Math.PI*.5*i,w,h,Math.PI*.5,c,up);
    // A tilted, deeply folded cap below the silhouette closes the high-angle view.
    plane('canopy',q.clone().addScaledVector(up,.12*h),a,w*.74,w*.71,.23,c,up,h*.16);
  }
  const grid=new Map();
  let count=0;
  function clear(x,z,r){
    if(x*x+z*z<(21+r)*(21+r) || (Math.abs(x)<31+r && z>11-r && z<56+r))return false;
    if(z>=55 && z<=165 && Math.abs(x)<4.5+r)return false;
    if(z>99-r && z<125+r)return false;
    if(z>77-r && z<91+r && x>0 && x<13+r)return false;
    if(z>55 && z<61+r && Math.abs(x)<37+r)return false;
    if(Math.abs(x)>32 && Math.abs(x)<38 && z>30-r && z<38+r)return false;
    if(Math.abs(x)<190 && Math.abs(z)<205 && blocked(x,z,r))return false;
    return Number.isFinite(ground(x,z));
  }
  function addTree(x,z,h,palmy=false,spacing=4.2){
    if(z>70 && z<94 && x>12.7 && x<24.5)return false;
    if(!clear(x,z,.78))return false;
    const gx=Math.floor(x/10),gz=Math.floor(z/10);
    for(let i=gx-1;i<=gx+1;i++)for(let j=gz-1;j<=gz+1;j++){
      const list=grid.get(i*256+j);
      if(list && list.some(p=>(p.x-x)**2+(p.z-z)**2<spacing**2))return false;
    }
    const root=new V(x,ground(x,z)-.27,z);
    const near=Math.abs(x)<88 && z>-94 && z<175;
    cell=(near?'local':'belt')+(x<0?'W':'E')+(z<36?'N':'S');
    const id=gx*256+gz;
    if(!grid.has(id))grid.set(id,[]);
    grid.get(id).push(root);count++;
    if(near){
      const r=palmy?palm(root,h):broadleaf(root,h);
      blockCircle(x,z,r+.04);
    }else distant(root,h);
    return true;
  }
  // Taller rain trees behind and beside the facade frame the view from the forecourt.
  for(const [x,z,h,p] of [[-27,-3,16],[26,2,14],[21,-17,18],[-17,-19,16],[12,-24,13],[-7,-27,15],[5,-33,17],[-33,13,12], [33,14,14],[34,28,11,1],[-34,42,13],[-8,92,15],[9,93,12],[-11,74,14],[11,71,13],[-6,65,10],[10,130,13],[13,136,12,1],[-10,147,15]])addTree(x,z,h,p);
  for(const s of [-1,1]){
    for(const [x,z,h,p] of [[9,64,14],[15,67,16],[22,65,12,1],[29,69,15],[25,74,10],[16,73,9,1],[31,80,11],[28,84,14],[36,92,15],[17,96,10,1],[22,95,13]])
      addTree(x*s,z,h,p,3.85);
    // Shelter trees and lower second-growth groups along the dry banks.
    for(let j=0;j<15;j++)addTree(s*range(8,57),range(128,151),range(5.1,13),j%6===2,3.2);
  }
  for(let i=0;i<610;i++){
    const x=range(-84,84),z=range(-88,170);
    if(z>55 && z<88 && Math.abs(x)<30 && rnd()<.72)continue;
    if(addTree(x,z,range(5,16),rnd()<.092,range(3.9,7.8))&&count>=194)break;
  }
  for(let i=0;i<(lite?7000:11300);i++){
    const x=range(-345,345),z=range(-342,353);
    if(Math.abs(x)<88 && z>-94 && z<175)continue;
    if(x*x+z*z>348*348)continue;
    const forest=Math.sin(x*.046+z*.013)+Math.cos(z*.077-x*.047);
    if(forest+rnd() < -1.18)continue;
    addTree(x,z,range(5,17)+forest*1.4,false,3.25);
  }
  const blades=()=>new T.Color(choose([0xe9dbba,0xd2dec8,0xefe8b1,0xd9c79f,0xe4e9b0]));
  for(let i=0;i<(lite?1025:2050);i++) {
    const x=range(-79,79),z=range(-79,164);
    if(!clear(x,z,.72))continue;
    cell='herbs'+(x<0?'W':'E')+(z<36?'N':'S');
    const shrub=rnd()<.18;
    const scale=shrub?range(.83,2.73):range(.28,.89),c=shrub?foliage():blades();
    const n=shrub?8:5;
    for(let j=0;j<n;j++){
      const theta=range(0,TAU),scatter=shrub?scale*.63:2.9;
      const wx=x+Math.cos(theta)*rnd()*scatter,wz=z+Math.sin(theta)*rnd()*scatter;
      if(!clear(wx,wz,.32))continue;
      const h=scale*range(.46,1.12),p=new V(wx,ground(wx,wz)+h*.338-.02,wz);
      const tone=c.clone().multiplyScalar(range(.66,1.15));
      plane(shrub?'canopy':'meadow',p,theta,h*(shrub?1.21:1.82),h,range(.92,1.89),tone,up,shrub?h*.19:0);
      plane(shrub?'canopy':'meadow',p,theta+1.57,h*(shrub?.93:1.49),h,range(.93,1.71),tone,up);
    }
  }
  let triangles=0;
  for(const [name,b] of batches){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));
    g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));
    g.setIndex(b.ix);g.computeBoundingSphere();
    const mesh=new T.Mesh(g,mats[b.type]);
    mesh.name='Gardens '+name;
    mesh.castShadow=name.startsWith('local');
    mesh.receiveShadow=!name.startsWith('belt');
    scene.add(mesh);
    triangles+=b.ix.length/3;
  }
  return {trees:count,triangles,draws:batches.size};
}
// Based on the 01073jf / 01088jf public photos of the nave, not a measured survey.
// The open nave, circular blue well, blue-and-white trim, tiled reredos and
// heart surrounding the central crucifix are the main visual landmarks.
function makeInterior(ctx){
  const {THREE:T,scene,blockCircle,blockBox,texture,batch}=ctx;
  const pi=Math.PI, tau=2*pi, floor=.9, bottom=7.10;
  const root=new T.Group(); root.name='Cathedral sanctuary';scene.add(root);
  const rand=ctx.random(830731), vec=(x,y,z)=>new T.Vector3(x,y,z);
  function surface(tint,map=null,roughness=.65,metalness=0){
    return new T.MeshStandardMaterial({color:tint,map,roughness,metalness});
  }
  const ivory=surface(0xfffdfa,texture('wall',1,1),.54);
  const glaze=surface(0xf6f4ed,null,.28), blue=surface(0x52b4e2,null,.39);
  const slate=surface(0xc7d7dd,texture('marble',6,2),.39);
  const silver=surface(0xbec5c9,null,.35,.25);
  const aged=surface(0xb4945c,null,.6,.26), brass=surface(0xf2b849,null,.31,.29);
  const bronze=surface(0x77432b,null,.58,.17), rosewood=surface(0x4d2a1c);
  const dark=surface(0x272527), crimson=surface(0x94212e,null,.41);
  const cornflower=surface(0x698bad), pale=surface(0xe9d9b9,null,.56);
  const lamp=new T.MeshBasicMaterial({color:0xfff9e1});
  const cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,10,7);
  const rods=new Map();
  function add(p,geom,mat,x,y,z){
    const o=new T.Mesh(geom,mat);o.position.set(x,y,z);p.add(o);
    o.receiveShadow=true;
    return o;
  }
  function group(p,x,y,z,rot=0){
    const g=new T.Group();g.position.set(x,y,z);g.rotation.y=rot;p.add(g);return g;
  }
  function box(p,m,x,y,z,w,h,d){
    const o=add(p,cube,m,x,y,z);o.scale.set(w,h,d);return o;
  }
  function egg(p,m,x,y,z,w,h,d){
    const o=add(p,orb,m,x,y,z);o.scale.set(w,h,d);return o;
  }
  function cyl(p,m,x,y,z,r,h,n=20,ratio=1){
    const k=n+':'+ratio;
    if(!rods.has(k))rods.set(k,new T.CylinderGeometry(ratio,1,1,n));
    const o=add(p,rods.get(k),m,x,y,z);o.scale.set(r,h,r);return o;
  }
  function rod(p,m,a,b,r,n=6,ratio=1){
    const v=b.clone().sub(a),q=a.clone().lerp(b,.5);
    const o=cyl(p,m,q.x,q.y,q.z,r,v.length(),n,ratio);
    o.quaternion.setFromUnitVectors(vec(0,1,0),v.normalize());return o;
  }
  function profile(p,m,x,y,z,points,n=20){
    return add(p,new T.LatheGeometry(points.map(([r,h])=>new T.Vector2(r,h)),n),m,x,y,z);
  }
  function brush(w,h,paint){
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    paint(canvas.getContext('2d'),w,h);
    const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
    return t;
  }
  const shadeMap=brush(128,128,(g)=>{
    const grad=g.createRadialGradient(64,64,0,64,64,64);
    grad.addColorStop(0,'rgba(0,0,0,.68)');grad.addColorStop(.27,'rgba(0,0,0,.54)');
    grad.addColorStop(.48,'rgba(0,0,0,.17)');grad.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=grad;g.fillRect(0,0,128,128);
  });
  const shadow=new T.MeshBasicMaterial({transparent:true,map:shadeMap,depthWrite:false});
  const patch=new T.PlaneGeometry();
  function contact(x,z,d,w=d,y=floor+.009) {
    const o=add(root,patch,shadow,x,y,z);o.scale.set(d,w,1);o.rotation.x=-pi/2;o.renderOrder=1;
  }
  const masonry=surface(0xffffff,brush(768,512,(g,w,h)=>{
    g.fillStyle='#aea390';g.fillRect(0,0,w,h);
    for(let y=0;y<16;y++)for(let x=0;x<24;x++){
      const hue=rand()*25;
      g.fillStyle='rgb('+(171+hue)+','+(154+hue)+','+(127+hue)+')';
      g.fillRect(x*32,y*32,31,31);
    }
    for(let i=0;i<20000;i++){
      g.fillStyle=rand()<.5?'rgba(255,250,233,.09)':'rgba(60,52,30,.075)';
      g.fillRect(rand()*w,rand()*h,rand()*4,rand()*3);
    }
  }));
  const cloudMap=brush(512,512,(g,w,h)=>{
    const sky=g.createLinearGradient(0,0,0,h);
    sky.addColorStop(0,'#2973ae');sky.addColorStop(.54,'#82d2f0');sky.addColorStop(1,'#245a8d');
    g.fillStyle=sky;g.fillRect(0,0,w,h);
    for(let k=0;k<30;k++){
      const x=rand()*w,y=rand()*h;
      for(let j=0;j<42;j++){
        g.fillStyle='rgba(241,253,255,.038)';
        g.beginPath();g.ellipse(x+rand()*110-55,y+rand()*38-18,rand()*23,rand()*16,0,0,tau);g.fill();
      }
    }
  });
  const sky=surface(0xffffff,cloudMap);
  sky.emissiveMap=cloudMap;sky.emissive=new T.Color(0xa3dbfb);

  // Circular nave and painted canopy over the central crossing.
  const ceiling=add(root,new T.RingGeometry(2.27,16.05,96),ivory,0,7.045,0);
  ceiling.rotation.x=pi/2;
  for(const r of [15.65,10.24]){
    const rim=add(root,new T.TorusGeometry(r,.063,6,96),r>12?blue:glaze,0,7.01,0);
    rim.rotation.x=pi/2;
  }
  function wellPlate(y,w,m,thick){
    const s=new T.Shape();
    s.moveTo(-w,-w);s.lineTo(w,-w);s.lineTo(w,w);s.lineTo(-w,w);s.closePath();
    const hole=new T.Path();hole.absarc(0,0,2.29,0,tau,true);s.holes.push(hole);
    const cast=new T.ExtrudeGeometry(s,{depth:thick,curveSegments:36,bevelEnabled:false});
    add(root,cast,m,0,y,0).rotation.x=-pi/2;
  }
  wellPlate(5.79,4.85,glaze,.68);
  wellPlate(6.47,4.91,blue,.115);
  wellPlate(6.585,4.82,glaze,.33);
  wellPlate(6.915,4.91,blue,.128);
  add(root,new T.CylinderGeometry(2.276,2.276,1.29,72,1,true),sky,0,6.44,0);
  sky.side=T.DoubleSide;
  add(root,new T.CircleGeometry(2.289,72),sky,0,7.065,0).rotation.x=pi/2;
  // The narrow raised beams over either aisle support the hanging fluorescent tubes.
  for(const s of [-1,1]){
    for(const y of [6.48,6.97])box(root,glaze,9.24*s,y,0,.067,.055,16.05);
    for(let k=0;k<20;k++){
      const z=.8*k-8;
      rod(root,glaze,vec(9.24*s,k%2?6.97:6.48,z),vec(9.24*s,k%2?6.48:6.97,z+.8),.027);
    }
    for(const z of [-5.6,-1.8,2,5.8]){
      for(const dz of [-.66,.66])cyl(root,silver,9.24*s,6.29,z+dz,.011,.4,5);
      box(root,silver,9.24*s,6.075,z,.102,.065,1.65);
      box(root,lamp,9.24*s,6.037,z,.069,.028,1.59);
    }
  }
  function fan(x,y,z,angle){
    const g=group(root,x,y,z,angle);
    box(g,glaze,0,-.21,-.135,.09,.41,.115);
    cyl(g,blue,0,0,.055,.123,.21,16).rotation.x=pi/2;
    for(let i=0;i<3;i++){
      const t=i*tau/3;egg(g,blue,.112*Math.cos(t),.112*Math.sin(t),.121,.123,.052,.019).rotation.z=t+.27;
    }
    for(const r of [.24,.197,.144])add(g,new T.TorusGeometry(r,.006,4,24),silver,0,0,.173);
    for(let k=0;k<8;k++)rod(g,silver,vec(0,0,.191),vec(.24*Math.cos(k*pi/4),.24*Math.sin(k*pi/4),.17),.004,4);
    egg(g,glaze,0,0,.187,.066,.066,.02);
  }
  function column(x,z,top,r,flared=false){
    const h=top-floor;
    cyl(root,ivory,x,floor+h/2,z,r,h,24);
    cyl(root,blue,x,floor+.085,z,r+.019,.17,24);
    if(flared){
      box(root,blue,x,floor+.065,z,1.24,.13,1.24);
      profile(root,glaze,x,floor,z,[[r+.12,.15],[r+.13,.19],[r+.05,.24],[r,.27],[r,h-.68],[r+.05,h-.44],[r+.17,h-.16],[r+.2,h-.11],[r+.18,h-.04],[r+.12,h]],28);
      cyl(root,blue,x,top-.037,z,r+.15,.073,28);
    }
    contact(x,z,r*7.5);
    blockCircle(x,z,r+(flared?.16:.01));
  }
  for(const s of [-1,1]){
    for(const z of [-4.08,4.08]){
      const x=s*4.25;
      column(x,z,5.8,.26);
      fan(x-s*.379,3.96,z,-s*pi/2);
    }
    for(const z of [-7.55,.4,7.52]){
      column(9.24*s,z,7.12,.24);
      fan(8.891*s,3.97,z,-s*pi/2);
    }
  }
  // Entrance gallery, overhanging the pair of flared ceramic columns.
  for(const s of [-1,1])column(s*3.43,10.42,4.94,.465,true);
  box(root,glaze,0,5.12,11.4,14.5,.43,4.9);
  for(const y of [4.92,5.3])box(root,blue,0,y,8.924,14.55,.066,.12);
  for(const y of [5.37,6.47])box(root,blue,0,y,9.04,14.41,.07,.085);
  for(let i=0;i<=64;i++)box(root,blue,i*.224-7.17,5.91,9.04,.024,1.09,.026);
  for(let i=-3;i<=3;i++)cyl(root,lamp,i*2,4.895,10.07,.08,.022,10);
  const label=surface(0xffffff,brush(256,160,(g,w,h)=>{
    g.fillStyle='#eee9db';g.fillRect(0,0,w,h);g.fillStyle='#34302b';
    g.textAlign='center';g.font='bold 38px serif';g.fillText('DONATION',128,67);g.fillText('BOX',128,111);
  }));
  for(const s of [-1,1]){
    const x=3.43*s,z=11.36;
    for(const dx of [-.29,.29])for(const dz of [-.173,.173])cyl(root,silver,x+dx,1.2,z+dz,.013,.6,5);
    box(root,glaze,x,1.67,z,.626,.407,.399);
    box(root,silver,x,1.88,z,.644,.026,.405);
    box(root,dark,x,1.896,z,.193,.007,.024);
    add(root,new T.PlaneGeometry(.585,.353),label,x,1.678,z+.201);
    contact(x,z,1.33,.96);blockBox(x,z,.66,.42);
  }

  // The three curved marble steps lead to a stone-backed sanctuary.
  const altar=group(root,0,0,-13.19);
  for(let k=0;k<3;k++){
    const r=4.97-k*.33;
    add(altar,new T.CylinderGeometry(r,r,.16,54,1,false,-pi/2,pi),slate,0,.98+.16*k,0);
  }
  blockCircle(0,-13.19,4.97);
  blockBox(0,-13.48,9.87,.57);
  box(altar,masonry,0,4,-.26,9.88,6.17,.37);
  for(const s of [-1,1]){
    column(s*4.88,-13.2,7.10,.405);
    for(const y of [6.62,7])cyl(altar,blue,s*4.88,y,0,.459,.094,24);
  }
  // Heart-shaped mandorla with a painted sky, bordered in oxblood lacquer.
  function heart(radius,z,m){
    const path=new T.Shape();
    path.moveTo(0,-1.15);
    path.bezierCurveTo(-.28,-.8,-1.03,-.07,-1.03,.48);
    path.bezierCurveTo(-1.03,1.11,-.35,1.23,0,.78);
    path.bezierCurveTo(.35,1.23,1.03,1.11,1.03,.48);
    path.bezierCurveTo(1.03,-.07,.28,-.8,0,-1.15);
    const geo=new T.ExtrudeGeometry(path,{depth:.055,curveSegments:15,bevelEnabled:true,bevelSize:.022,bevelThickness:.016,bevelSegments:1});
    const uv=geo.getAttribute('uv');
    for(let i=0;i<uv.count;i++)uv.setXY(i,.5+uv.getX(i)*.46,.5+uv.getY(i)*.427);
    const o=add(altar,geo,m,0,4.53,z);o.scale.set(radius,radius,1);
  }
  heart(1.469,-.017,crimson);heart(1.184,.068,sky);
  const cross=group(altar,0,4.54,.208);
  box(cross,rosewood,0,.018,0,.132,2.08,.082);
  box(cross,rosewood,0,.564,0,1.61,.121,.086);
  // Small carved crucifix, with a separate sash, arms, bent knees and head.
  profile(cross,bronze,0,0,.15,[[.09,-.239],[.115,-.163],[.082,.096],[.145,.314],[.16,.432],[.062,.491],[.05,.531]],12);
  egg(cross,rosewood,-.041,.56,.159,.103,.146,.09).rotation.z=.36;
  egg(cross,bronze,-.033,.547,.203,.08,.102,.073).rotation.z=.33;
  egg(cross,rosewood,-.019,.464,.226,.063,.053,.046);
  for(const s of [-1,1]){
    rod(cross,bronze,vec(.101*s,.395,.141),vec(.407*s,.438,.122),.066,9,.63);
    rod(cross,bronze,vec(.391*s,.438,.122),vec(.712*s,.557,.08),.045,9,.55);
    egg(cross,bronze,.713*s,.551,.08,.061,.028,.021);
    rod(cross,bronze,vec(.067*s,-.141,.143),vec(.06*s+.035,-.499,.244),.071,9,.66);
    rod(cross,bronze,vec(.06*s+.035,-.488,.244),vec(.011*s,-.841,.114),.057,9,.5);
    egg(cross,bronze,.011*s,-.86,.161,.031,.036,.07);
  }
  profile(cross,pale,0,0,.143,[[.148,-.282],[.134,-.199],[.103,-.118]],13);
  // White dove above the cross.
  egg(altar,glaze,0,6.32,.23,.142,.245,.137);
  egg(altar,glaze,0,6.53,.245,.107,.107,.122);
  for(let s of [-1,1])for(let j=0;j<6;j++)
    egg(altar,glaze,s*(.12+j*.053),6.32+.031*j,.202,.067,.26-j*.016,.042).rotation.z=-s*(.22+j*.147);
  // Gold tabernacle and white altar cloth.
  box(altar,brass,0,2.97,.28,.42,.34,.37);
  egg(altar,brass,0,3.138,.272,.212,.144,.19);
  box(altar,aged,0,2.773,.29,.62,.058,.504);
  box(altar,ivory,0,1.915,1.596,3.27,1.07,1.26);
  box(altar,glaze,0,2.454,1.596,3.322,.052,1.317);
  box(altar,pale,0,1.53,2.229,3.269,.052,.019);
  for(let j=-10;j<=10;j++){
    box(altar,glaze,j*.152,1.461,2.228,.036,.119,.012);
  }
  for(let s of [-1,1])for(let i=0;i<2;i++){
    const x=s*(1.25+.21*i);
    cyl(altar,brass,x,2.525,1.32,.072,.075,10,.43);
    cyl(altar,glaze,x,2.708,1.32,.031,.34,10);
    egg(altar,lamp,x,2.91,1.32,.018,.052,.018);
  }
  // Raised ceremonial chair with a carved surround to the left.
  const chair=group(altar,-3.003,1.38,1.1,.19);
  for(const s of [-1,1])for(const dz of [-.31,.31]){
    cyl(chair,brass,.407*s,.344,dz,.046,.689,9);
    egg(chair,brass,.407*s,.719,dz,.057,.064,.057);
  }
  box(chair,crimson,0,.475,0,.827,.139,.648);
  box(chair,brass,0,1.05,-.296,.874,1.294,.127);
  box(chair,crimson,0,1.078,-.222,.677,1.023,.067);
  for(let i=0;i<11;i++)egg(chair,brass,(i-5)*.079,1.699,-.29,.057,.094+.16*Math.cos((i-5)*.285),.055);
  for(const s of [-1,1])box(chair,brass,s*.409,.712,0,.071,.081,.72);

  // Devotional figures set between the side gates.
  function figure(parent,x,y,z,yaw,height,robe,trim,halo) {
    const g=group(parent,x,y,z,yaw);
    g.scale.setScalar(height);
    cyl(g,aged,0,.041,0,.184,.082,14,.86);
    profile(g,robe,0,0,0,[[.174,.077],[.135,.349],[.097,.592],[.13,.745],[.087,.813],[.048,.831]],14);
    for(let k=-3;k<=3;k++){
      const a=k*.398;rod(g,robe,vec(.166*Math.sin(a),.094,.166*Math.cos(a)),vec(.091*Math.sin(a),.6,.091*Math.cos(a)),.013,5,.36);
    }
    egg(g,trim,0,.877,-.022,.08,.109,.074);
    egg(g,pale,0,.867,.018,.057,.078,.055);
    egg(g,pale,0,.856,.072,.011,.017,.011);
    for(let s of [-1,1]){
      rod(g,trim,vec(.062*s,.789,-.029),vec(.161*s,.193,-.048),.092,9,.69);
      rod(g,robe,vec(.105*s,.753,.016),vec(.148*s,.592,.073),.061,8,.82);
      rod(g,robe,vec(.148*s,.589,.073),vec(.029*s,.669,.154),.052,8,.66);
      egg(g,pale,.019*s,.694,.148,.017,.047,.021);
    }
    if(halo)add(g,new T.TorusGeometry(.104,.008,5,24),brass,0,.911,-.062);
    cyl(g,brass,0,.104,0,.174,.016,16);
  }
  figure(altar,2.861,1.38,1.09,-.12,2.29,glaze,aged,true);
  for(const s of [-1,1]){
    for(let i=0;i<4;i++){
      const a=s*(i+2.5)*pi/8, x=14.87*Math.sin(a),z=14.87*Math.cos(a);
      const side=group(root,x,0,z,a+pi);
      box(side,glaze,0,1.285,0,.948,.77,.709);
      box(side,blue,0,.987,0,.96,.169,.727);
      box(side,slate,0,1.685,0,1.016,.082,.784);
      figure(side,0,1.731,0,0,1.652,i===2?ivory:i%2?bronze:rosewood,i===2?cornflower:aged,true);
      blockCircle(x,z,.571);contact(x,z,1.97);
    }
  }
  // Side cross and smaller altar on the right of the sanctuary.
  const side=group(root,8.25,0,-12.27,-.587);
  box(side,ivory,0,3.406,-.429,2.695,5.02,.82);
  box(side,glaze,0,5.936,-.402,2.831,.106,.854);
  box(side,rosewood,0,3.6,0,.173,3.75,.106);
  box(side,rosewood,0,4.37,0,2.28,.172,.111);
  box(side,ivory,0,1.403,.48,2.42,1.006,.81);
  box(side,crimson,0,1.01,.48,2.428,.17,.823);
  blockBox(8.011,-11.87,2.45,.936,-.587);
  blockBox(8.493,-12.616,2.81,.91,-.587);
  // Freestanding carved angels beside the lateral aisles, with overlapping feather relief.
  for(const s of [-1,1]){
    const x=8.59*s,z=3.82,g=group(root,x,floor,z,-s*1.78);
    figure(g,0,0,0,0,1.91,glaze,ivory,false);
    for(const d of [-1,1]){
      egg(g,glaze,d*.31,1.435,-.17,.205,.373,.066).rotation.z=-d*.417;
      for(let k=0;k<8;k++){
        const t=k/7,angle=.22+.3*t;
        const shape=egg(g,glaze,d*(.278+t*.263),1.392+t*.301,-.136-.048*t,.058,.446-.121*t,.041);
        shape.rotation.z=-d*angle;
      }
      for(let k=0;k<6;k++)egg(g,ivory,d*(.235+.041*k),1.41+.034*k,-.087,.043,.132,.028).rotation.z=-d*.45;
    }
    cyl(g,brass,0,1.442,.312,.034,.36,10);
    cyl(g,aged,0,1.637,.312,.073,.034,10);
    cyl(g,glaze,0,1.734,.312,.035,.172,12);
    contact(x,z,1.779);blockCircle(x,z,.485);
  }
  batch(root);
  return root;
}
// A depth-aware shading pass for contact around steps, door reveals and the interior.
function makeFinish(){
 if(lite)return null;
 const gl=renderer.getContext();
 if(!renderer.extensions.has('EXT_color_buffer_float')||!gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES).length||matchMedia('(pointer:coarse)').matches||location.search.includes('basic'))return null;
 const depth=new T.DepthTexture(4,4,T.UnsignedIntType);
 const rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthTexture:depth,samples:Math.min(4,renderer.capabilities.maxSamples)});
 const camera2=new T.OrthographicCamera(-1,1,1,-1,0,1),layer=new T.Scene();
 const uniforms={colorTex:{value:rt.texture},depthTex:{value:depth},px:{value:new T.Vector2()},slope:{value:new T.Vector2()},limits:{value:new T.Vector2(camera.near,camera.far)}};
 const screen=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
  vertexShader:`varying vec2 coord;
   void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
  varying vec2 coord;
  uniform sampler2D colorTex,depthTex;
  uniform vec2 px,slope,limits;
  vec3 atPoint(vec2 q){
   float s=textureLod(depthTex,q,0.).r;
   float z=limits.x*limits.y/(limits.y-s*(limits.y-limits.x));
   return vec3((q*2.-1.)*slope,-1.)*z;
  }
  float occlude(vec3 p){
   vec3 vx=dFdx(p),vy=dFdy(p);
   vec3 n=normalize(cross(vx,vy));
   if(-p.z>105.||-p.z<.05||abs(vx.z)+abs(vy.z)>-p.z*.2)return 0.;
   float r=clamp(-.039*p.z,.31,1.2);
   float radiusPx=clamp(r/(-2.*p.z*slope.y*px.y),3.,62.);
   float f=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   float ao=0.;
   vec2 rot=vec2(cos(f*6.283),sin(f*6.283));
   for(int j=0;j<14;j++){
    float mag=(float(j)+.8)/14.;
    vec2 q=coord+px*rot*(1.55+mag*mag*radiusPx);
    vec3 d=atPoint(q)-p;
    float l=max(.0005,length(d));
    ao+=max(0.,dot(n,d/l)-.092)*(1.-smoothstep(r*.45,r*1.43,l));
    rot=mat2(-.737369,.675490,-.675490,-.737369)*rot;
   }
   return clamp(ao*.124,0.,.61)*(1.-smoothstep(56.,105.,-p.z));
  }
  void main(){
   vec3 p=atPoint(coord);
   vec3 c=texture2D(colorTex,coord).rgb;
   float ao=occlude(p);
   c*=1.-ao;
   float v=dot(coord-.5,coord-.5);
   float lum=dot(c,vec3(.2126,.7152,.0722));
   c=mix(vec3(lum),c,.93);
   c*=vec3(1.022,1.008,.999)*(1.04-.28*v);
   c+=vec3(.006,.009,.013)*exp(-4.*lum);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 });
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),screen);quad.frustumCulled=false;layer.add(quad);
 return {
  paint(){
   const {width:w,height:h}=renderer.domElement;
   if(w!==rt.width||h!==rt.height)rt.setSize(w,h);
   uniforms.px.value.set(1/w,1/h);
   uniforms.slope.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5]);
   renderer.setRenderTarget(rt);renderer.render(scene,camera);
   renderer.setRenderTarget(null);renderer.render(layer,camera2)
  },
  dispose(){rt.dispose();quad.geometry.dispose();screen.dispose()}
 }
}
let finish=null;
const hudWords={"Cathedral":"Katedral","Bridge":"Tulay","Hillside cross":"Krus sa burol","Courtyard":"Patyo","Sanctuary":"Santuwaryo","Above the dome":"Ibabaw ng simboryo","Cathedral dome":"Simboryo ng katedral","Approach road":"Daan papasok","Valley road":"Daan sa lambak","Side stage":"Entablado sa gilid","Village":"Nayon","Cathedral steps":"Hagdan ng katedral","Cathedral courtyard":"Patyo ng katedral","Walk":"Lakad","Fly":"Lipad","Tour":"Libot","Stop":"Itigil","On foot":"Naglalakad","Enable outdoor ambience":"Buksan ang tunog ng paligid","Mute outdoor ambience":"Patayin ang tunog ng paligid","Enter through the open gate to the right of the sign.":"Pumasok sa bukas na tarangkahan sa kanan ng karatula.","Walk through the open gate to the right of the sign.":"Dumaan sa bukas na tarangkahan sa kanan ng karatula.","The next gate to the right is open.":"Bukas ang kasunod na tarangkahan sa kanan.","Walking · Drag to look around":"Naglalakad · Mag-drag para lumingon","Walking · Swipe to look around":"Naglalakad · Mag-swipe para lumingon","Drone · Use Q and E to change altitude":"Drone · Q para bumaba, E para umangat","Drone · Use + and − to change altitude":"Drone · + para umangat, − para bumaba","Guided tour · Move or drag to take control":"Paglilibot · Gumalaw o mag-drag para ikaw ang kumontrol.","You can now explore the sanctuary on foot.":"Maaari ka nang maglakad sa loob ng santuwaryo.","Sound could not start in this browser.":"Hindi gumana ang tunog sa browser na ito.","Full screen is unavailable in this window.":"Hindi magamit ang buong screen sa window na ito."};
function hudText(text){return fil?(hudWords[text]??text):text}
function setupVisitorHud(){
    const byId=id=>document.getElementById(id);
    const label=(node,en,ph)=>node.setAttribute('aria-label',fil?ph:en);
    const tool=(id,en,ph,key)=>{
      const e=byId(id);
      if(!e)return;
      label(e,en,ph);
      e.title=(fil?ph:en)+(key?' ('+key+')':'');
    };
    document.documentElement.lang=fil?'fil':'en';
    const touch=matchMedia('(pointer:coarse)').matches;
    label(byId('world'),
      touch?'Explore Sacrifice Valley Cathedral. Move with the left pad and swipe to look around.':
      'Explore Sacrifice Valley Cathedral. Move with WASD or arrows. Drag or use IJKL to look around. F switches between walking and flying. Press ? for controls.',
      touch?'Tuklasin ang Sacrifice Valley Cathedral. Gamitin ang bilog sa kaliwa para gumalaw. Mag-swipe para lumingon.':
      'Tuklasin ang Sacrifice Valley Cathedral. Gumalaw gamit ang WASD o mga arrow key. Mag-drag o gamitin ang IJKL para lumingon. Pindutin ang F para maglakad o lumipad at ? para sa mga kontrol.');
    tool('audio','Enable outdoor ambience','Buksan ang tunog ng paligid','M');
    tool('help','Show controls','Ipakita ang mga kontrol','?');
    tool('full','Full screen','Buong screen');
    tool('places','Views · Choose a viewpoint','Tanawin · Pumili ng lugar','V');
    label(byId('viewList'),'Choose a viewpoint','Pumili ng tanawin');
    label(byId('manual').querySelector('.close'),'Close controls','Isara ang mga kontrol');
    label(byId('pad'),'Drag to move','I-drag para gumalaw');
    label(byId('lift').querySelector('[data-key="KeyE"]'),'Climb','Umangat');
    label(byId('lift').querySelector('[data-key="KeyQ"]'),'Descend','Bumaba');
    if(!fil)return;
    document.querySelector('#identity .eyebrow').textContent='Hermosa  ·  Bataan, Pilipinas';
    byId('places').lastChild.textContent='Tanawin';
    byId('loc').textContent='Katedral';
    const hints=byId('hint').querySelectorAll('span');
    hints[0].lastChild.textContent=' Galaw';
    hints[1].firstChild.textContent='Lumingon · I-drag o ';
    hints[2].lastChild.textContent=' Taas';
    hints[3].lastChild.textContent=' Bilisan';
    const manual=byId('manual');
    manual.querySelector('h2').textContent='Tuklasin ang lambak';
    manual.querySelector('p').textContent='Umakyat sa kurbadong hagdan. Dumaan sa bukas na asul na tarangkahan sa kanan ng pangunahing karatula.';
    const keys=[
      ['Gumalaw','WASD o mga arrow'],['Lumingon','Mag-drag o IJKL'],
      ['Bilisan','Shift'],['Lumipad o maglakad','F'],['Bumaba o umangat','Q / E'],
      ['Pumili ng tanawin','1 – 6'],['Paglilibot','Space'],['Itago ang mga kontrol','H'],
      ['Tunog ng paligid','M'],['Unang tanawin','R']
    ];
    manual.querySelector('dl').innerHTML=keys.map(([action,key])=>'<dt>'+action+'</dt><dd>'+key+'</dd>').join('');
    manual.querySelector('.mobilehelp').textContent='Gamitin ang bilog sa kaliwa para gumalaw. Mag-swipe para lumingon. Habang lumilipad, pindutin ang + para umangat o − para bumaba.';
    manual.querySelector('.note').textContent='Batay ang modelong ito sa reel ng katedral at mga lumang larawan. Tantiya ang mga distansiya, ang daang nag-uugnay sa mga lugar at ang mga detalye sa loob. Ang hilaga ay ayon sa modelo.';
  }
setupVisitorHud();
const views=[
 ['Cathedral',true, 8.2,11.4,47.6, 0,7.05,1],
 ['Bridge',false, 0,0,134, 0,-.33,102],
 ['Hillside cross',false, 1.3,0,86.6, 10,1.12,83],
 ['Courtyard',false, 4,0,38, 6.47,5.35,11],
 ['Sanctuary',false, 1.32,0,11.9, 0,3.26,-12],
 ['Above the dome',true, -12,20,24, 1,12.94,0]
];
const route=[
 // Duration markers keep the drone's speed independent of the screen refresh rate.
 [0,0,4,152,0,-1.5,121],[5,0,2.5,128,0,-2,108],[10,.04,1.8,105,1,-1.45,90],[13,.7,2.5,94,8,.65,83],
 [16,3.9,1.64,87.1,10,.78,83],[19,1.13,6.2,80,3.7,1,62],[23,1.2,17,64,0,6,5],
 [27,6,16.9,42,0,7.8,1],[31,10,17.8,22,0,11.5,0],[35,12,18,8,0,13.9,0],
 [39,10.4,17.6,-7.5,0,14.6,1],[43,-4,17.5,-12,0,14.7,1],[47,-13.6,20.1,6,-1.73,12.3,7],
 [51,-6,13.8,29,0,7.75,10],[55,3,7.3,33,3,4.3,13],[58.8,7.84,2.03,23.55,6.12,2.85,14.75],
 [60,7.94,1.64,20.65,6.02,2.62,14.46],
 [61.4,7.26,1.66,17.49,5.38,2.73,13.24],
 [62.4,6.45,2.54,15.58,4.29,2.78,12.73],
 [63.2,5.81,2.54,14.04,1.46,2.69,10.6],
 [64.1,4.66,2.54,12.91,-.52,2.71,8.74],
 [65.4,2.04,2.54,12.57,-.46,2.84,6.82],
 [66.6,.39,2.54,10.78,-.05,3.02,2.29],
 [68.5,.02,2.54,6.11,0,3.65,-8.56],
 [70,0,2.54,2.1,0,4.04,-12.23],
 [71,0,2.54,.43,0,4.18,-12.79]
];
const splines=[1,4].map(i=>new T.CatmullRomCurve3(route.map(a=>V(...a.slice(i,i+3))),false,'centripetal'));
const guidedStart=23,guidedWalk=60,guidedEnd=route.at(-1)[0];
// Match incoming and outgoing speeds at the timing markers of both
// centripetal splines. Ease the start and the final view of the altar.
const guidedCurves=splines.map(curve=>{
 const speed=route.slice(1).map((pt,i)=>Math.sqrt(curve.points[i].distanceTo(curve.points[i+1]))/(pt[0]-route[i][0]));
 return (i,u)=>{
  const rate=speed[i],b=1-u;
  const a=route[i][0]===guidedStart?0:2*speed[i-1]/(speed[i-1]+rate);
  const c=i===speed.length-1?0:2*speed[i+1]/(speed[i+1]+rate);
  const t=u*u*(3-2*u)+u*b*(a*b-c*u);
  return curve.getPoint((i+t)/(route.length-1));
 };
});
const player={p:V(),yaw:0,pitch:0,flying:true,speed:0,walkTime:0},keys=new Set();
let touring=false,clock=0,tourTime=0,tipTimeout,stickX=0,stickY=0;
function aim(v){let d=v.clone().sub(player.p);player.yaw=Math.atan2(-d.x,-d.z);player.pitch=Math.atan2(d.y,Math.hypot(d.x,d.z))}
function note(s){
 if(matchMedia('(pointer:coarse)').matches)s=s.replace('Use Q and E','Use + and −').replace('Drag to look around','Swipe to look around');
 $('guide').textContent=hudText(s);$('guide').classList.add('show');clearTimeout(tipTimeout);
 tipTimeout=setTimeout(()=>$('guide').classList.remove('show'),3800)
}
function refresh(){
 const f=player.flying;
 $('mode').querySelector('span').textContent=hudText(f?'Walk':'Fly');
 $('mode').title=fil?'Maglakad o lumipad (F)':'Walk or fly (F)';
 $('mode').setAttribute('aria-label',fil?(f?'Lakad sa paligid':'Lipad sa ibabaw ng lambak'):(f?'Walk around the valley':'Fly over the valley'));
 $('mode').querySelector('use').setAttribute('href',f?'#walkIcon':'#droneIcon');
 $('tour').querySelector('span').textContent=hudText(touring?'Stop':'Tour');
 $('tour').title=(fil?(touring?'Itigil ang paglilibot':'Libot na may gabay'):(touring?'Stop guided tour':'Guided tour'))+' (Space)';
 $('tour').setAttribute('aria-label',$('tour').title);$('tour').classList.toggle('on',touring);
 $('air').hidden=$('lift').hidden=!f;
}
function closePanels(){
 $('help').setAttribute('aria-expanded','false');
 $('manual').hidden=$('viewList').hidden=true;$('places').setAttribute('aria-expanded','false');$('places').classList.remove('on')
}
function stop(){if(!touring)return;touring=false;$('scrub').firstElementChild.style.width='0';refresh()}
function jumpTo(i){
 stop();closePanels();$('guide').classList.remove('show');
 const [,fly,x,y,z,tx,ty,tz]=views[i];player.p.set(x,fly?y:ground(x,z)+1.64,z);player.flying=fly;player.speed=0;aim(V(tx,ty,tz));refresh();
 if(i===3)note('Enter through the open gate to the right of the sign.');
}
function switchMode(){
 stop();closePanels();
 const p=player.p;
 if(player.flying){
  let ok=canWalk(p.x,p.z)&&Math.hypot(p.x,p.z)>18.95;
  if(!ok){
   outer:for(let r=.4;r<45;r+=.4)for(let j=0;j<36;j++){
    const x=p.x+Math.sin(j*TAU/36)*r,z=p.z+Math.cos(j*TAU/36)*r;
    if(canWalk(x,z)&&Math.hypot(x,z)>19.3){p.x=x;p.z=z;ok=true;break outer}
   }
  }
  if(!ok){jumpTo(3);return}
  player.flying=false;p.y=ground(p.x,p.z)+1.64;
  player.pitch=.022;
  if(Math.abs(p.x)<25&&p.z>18&&p.z<56){
   aim(V(6.14,1.64+Math.min(3.22,(p.z-14.8)*.106),14.8));
   note('Walk through the open gate to the right of the sign.')
  }else note('Walking · Drag to look around')
 }else{
  player.flying=true;p.y=Math.max(p.y+6,flightFloor(p.x,p.z)+3);player.pitch=-.23;
  if(Math.hypot(p.x,p.z)<20){jumpTo(5)}
  note('Drone · Use Q and E to change altitude')
 }
 refresh()
}
function flyover(){
 $('guide').classList.remove('show');closePanels();if(touring){stop();return}
 tourTime=guidedStart;touring=true;player.flying=true;updateTour(0);refresh();note('Guided tour · Move or drag to take control')
}
function flightFloor(x,z){
 const r=Math.hypot(x,z);
 let h=ground(x,z)+1.24;
 if(r<18.32)h=Math.max(h,8.05+Math.max(0,17.65-r)*.246);
 if(r<4.75)h=Math.max(h,14.6+3.4*Math.sqrt(Math.max(0,1-r*r/21)));
 if(r<1)h=21.1;
 if(Math.hypot(x+9.79,z-14.65)<2.39)h=16.3;
 if(x< -19&&x> -33&&z>7&&z<32)h=Math.max(h,8.4);
 if(occupied(x,z,.45)&&r>19)h=Math.max(h,ground(x,z)+7.3);
 return h
}
function updateTour(dt){
 tourTime=clamp(tourTime+dt,guidedStart,guidedEnd);
 let i=0;while(i<route.length-2&&route[i+1][0]<=tourTime)i++;
 const u=(tourTime-route[i][0])/(route[i+1][0]-route[i][0]);
 player.p.copy(guidedCurves[0](i,u));
 if(tourTime>=guidedWalk){
  // Drop drone controls before the stairs, so an interruption inside the
  // doorway never applies the drone's minimum altitude above the roof.
  if(player.flying){player.flying=false;refresh()}
  // Follow the centre line of the five 18 cm risers. Round the two
  // ends over half a tread to ease into and out of the climb.
  const radius=Math.hypot(player.p.x,player.p.z);
  const radiusOnStairs=clamp(radius,17.24,19.22);
  let rise=(19.13-radiusOnStairs)*.5;
  if(radiusOnStairs>19.04)rise=(19.22-radiusOnStairs)**2/.72;
  if(radiusOnStairs<17.42)rise=.9-(radiusOnStairs-17.24)**2/.72;
  player.p.y=1.64+rise;
 }
 aim(guidedCurves[1](i,u));
 $('scrub').firstElementChild.style.width=((tourTime-guidedStart)/(guidedEnd-guidedStart)*100)+'%';
 if(tourTime>=guidedEnd){
  stop();note('You can now explore the sanctuary on foot.')
 }
}
let wasAtDoor=false;
function move(dt){
 let {p,yaw,pitch,flying:f}=player;
 const hit=(...a)=>+a.some(k=>keys.has(k)), fast=hit('ShiftLeft','ShiftRight');
 player.yaw+=(hit('KeyJ')-hit('KeyL'))*1.26*dt;
 player.pitch=clamp(player.pitch+(hit('KeyI')-hit('KeyK'))*dt,-1.545,1.54);
 const u=hit('KeyD','ArrowRight')-hit('KeyA','ArrowLeft')+stickX,v=hit('KeyW','ArrowUp')-hit('KeyS','ArrowDown')-stickY,up=hit('KeyE')-hit('KeyQ');
 const len=Math.hypot(u,v),pace=(fast?(f?22:6.7):(f?8.4:3.05)),s=pace*dt/Math.max(1,len);
 const forward=v*s*(f?Math.cos(pitch):1),dx=u*s*Math.cos(yaw)-forward*Math.sin(yaw),dz=-forward*Math.cos(yaw)-u*s*Math.sin(yaw);
 if(f){
  if(len||up){
   p.x=clamp(p.x+dx,-110,110);p.z=clamp(p.z+dz,-115,182);
   p.y=clamp(p.y+s*v*Math.sin(pitch)+dt*up*pace*.78,flightFloor(p.x,p.z),105)
  }
 }else{
  let n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.1));
  for(let j=0;j<n;j++){
   if(canWalk(p.x+dx/n,p.z))p.x+=dx/n;
   if(canWalk(p.x,p.z+dz/n))p.z+=dz/n
  }
  const atDoor=p.z>=15.96&&p.z<=19.3&&Math.abs(p.x)<1.75;
  if(atDoor&&!wasAtDoor)note('The next gate to the right is open.');
  wasAtDoor=atDoor;
  const g=ground(p.x,p.z);player.walkTime+=Math.hypot(dx,dz)*3.41;
  p.y=mix(p.y,g+1.64+(len&&!reduced?.026*Math.sin(player.walkTime):0),1-Math.exp(-dt*20));
 }
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function display(){
 const {p,yaw,pitch,flying}=player;
 camera.position.copy(p);camera.rotation.set(pitch,yaw,0,'YXZ');
 const r=Math.hypot(p.x,p.z);
 let loc=r<16&&p.y<7?'Sanctuary':r<20&&p.y>9?'Cathedral dome':p.z>126?'Approach road':p.z>=98?'Bridge':p.z>=74?'Hillside cross':p.z>56?'Valley road':p.x< -19&&p.x> -33&&p.z>8&&p.z<32?'Side stage':Math.abs(p.x)>34||p.z< -20?'Village':r<20?'Cathedral steps':'Cathedral courtyard';
 loc=hudText(loc);
 const alt=flying?'Drone · '+Math.round(p.y-ground(p.x,p.z))+' m':hudText('On foot');
 if($('loc').textContent!==loc)$('loc').textContent=loc;
 if($('alt').textContent!==alt)$('alt').textContent=alt;
 $('needle').style.transform='rotate('+yaw+'rad)';
 for(const fn of anim)fn(clock,lastDt);
 if(finish)finish.paint();else renderer.render(scene,camera)
}
let lastAction=performance.now(),last=0,lastDt=0,pixelRatio=Math.min(devicePixelRatio,1.5,Math.max(.73,Math.sqrt(2350000/(innerWidth*innerHeight)))),frames=0;
function resize(){
 const w=innerWidth,h=innerHeight;
 if(lite)pixelRatio=Math.min(devicePixelRatio,1.15,Math.sqrt(900000/Math.max(1,w*h)));
 renderer.setPixelRatio(pixelRatio);renderer.setSize(w,h,false);camera.aspect=w/h;
 camera.fov=clamp(2*Math.atan(Math.tan(51*Math.PI/360)*1.085/camera.aspect)*180/Math.PI,51,93);
 camera.updateProjectionMatrix();
}
function frame(now){
 requestAnimationFrame(frame);
 if(document.hidden||$('send').open){last=0;return}
 if(touring||keys.size||stickX||stickY)lastAction=now;
 if(now-lastAction>3000&&last&&now-last<90)return;
 const dt=last?clamp((now-last)*.001,0,.09):0;last=now;lastDt=dt;clock+=dt;
 if(touring)updateTour(dt);else move(dt);
 display();frames++;
 if(frames===2){$('loading').inert=true;$('loading').classList.add('done');document.body.dataset.ready='true'}
}
function setupControls(){
 for(const evt of ['pointerdown','pointermove','keydown','resize','focus','visibilitychange'])addEventListener(evt,()=>{lastAction=performance.now()},{passive:true});
 const bed=new Audio();bed.loop=true;bed.volume=0;
 let enabled=false;
 $('audio').onclick=async()=>{
  if(enabled){bed.pause();enabled=false}
  else try{if(!bed.src)bed.src=AMBIENCE;await bed.play();enabled=true}catch{note('Sound could not start in this browser.');return}
  $('soundOn').style.display=enabled?'':'none';$('soundOff').style.display=enabled?'none':'';
  $('audio').setAttribute('aria-pressed',String(enabled));const soundLabel=hudText(enabled?'Mute outdoor ambience':'Enable outdoor ambience');
  $('audio').setAttribute('aria-label',soundLabel);$('audio').title=soundLabel+' (M)';
 };
 animate((time,dt)=>{
  if(!enabled)return;
  const {x,y,z}=player.p;const openness=Math.max(smooth(12,18,Math.hypot(x,z)),smooth(6,10,y));
  bed.volume=mix(bed.volume,(.12+.48*openness)*(1-smooth(5,70,y)*.83),1-Math.exp(-dt*3));
 });
 document.addEventListener('visibilitychange',()=>{if(enabled){if(document.hidden)bed.pause();else bed.play().catch(()=>{})}});
 const world=$('world');
 for(let i=0;i<views.length;i++){
  const el=document.createElement('button');el.innerHTML='<b>0'+(i+1)+'</b>'+hudText(views[i][0])+'<small>'+hudText(views[i][1]?'Drone':'Walk')+'</small>';
  el.onclick=()=>{jumpTo(i);world.focus()};$('viewList').appendChild(el)
 }
 $('mode').onclick=switchMode;$('tour').onclick=flyover;
 $('places').onclick=()=>{const show=$('viewList').hidden;closePanels();$('viewList').hidden=!show;$('places').classList.toggle('on',show);$('places').setAttribute('aria-expanded',String(show));if(show)$('viewList').firstElementChild.focus()};
 $('help').onclick=()=>{const show=$('manual').hidden;closePanels();$('manual').hidden=!show;$('help').setAttribute('aria-expanded',String(show))};
 $('manual').querySelector('button').onclick=()=>{closePanels();$('help').focus()};
 $('full').onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>note('Full screen is unavailable in this window.'))};
 if(!document.fullscreenEnabled)$('full').hidden=true;
 const moving=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyQ','KeyE','KeyI','KeyJ','KeyK','KeyL'];
 addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  const c=e.code;
  if($('send').open||(c==='Space'&&e.target.closest('button,a,input')))return;
  if(moving.includes(c)){e.preventDefault();stop();closePanels();keys.add(c);return}
  if(c.startsWith('Shift')){keys.add(c);return}
  if(c==='Space')e.preventDefault();
  if(e.repeat)return;
  if(/^Digit[1-6]$/.test(c))jumpTo(Number(c.at(-1))-1);
  if(c==='KeyR')jumpTo(0);
  if(c==='KeyM')$('audio').click();
  if(c==='Space')flyover();
  if(c==='KeyF')switchMode();
  if(c==='KeyH'){closePanels();$('hud').classList.toggle('quiet')}
  if(c==='KeyV')$('places').click();
  if(c==='Slash')$('help').click();
  if(c==='Escape'){if(!$('viewList').hidden)$('places').focus();else if(!$('manual').hidden)$('help').focus();stop();closePanels();$('hud').classList.remove('quiet')}
 });
 addEventListener('keyup',e=>keys.delete(e.code));
 let drag=null;
 world.onpointerdown=e=>{closePanels();stop();world.focus();world.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,e.pointerId]};
 world.onpointermove=e=>{
  if(!drag||drag[2]!==e.pointerId)return;
  const s=e.pointerType==='touch'?.005:.0033;
  player.yaw-=(e.clientX-drag[0])*s;player.pitch=clamp(player.pitch-(e.clientY-drag[1])*s,-1.545,1.54);
  drag=[e.clientX,e.clientY,e.pointerId]
 };
 world.onlostpointercapture=()=>{drag=null};world.oncontextmenu=e=>e.preventDefault();
 const pad=$('pad');
 const steer=e=>{const r=pad.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2,t=Math.max(31,Math.hypot(x,y));stickX=x/t;stickY=y/t;pad.firstChild.style.transform='translate('+stickX*30+'px,'+stickY*30+'px)'};
 pad.onpointerdown=e=>{stop();pad.setPointerCapture(e.pointerId);steer(e)};
 pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))steer(e)};
 pad.onlostpointercapture=()=>{stickX=stickY=0;pad.firstChild.style.transform=''};
 for(const b of $('lift').children){
  b.onpointerdown=e=>{stop();b.setPointerCapture(e.pointerId);keys.add(b.dataset.key)};
  b.onlostpointercapture=()=>keys.delete(b.dataset.key)
 }
 addEventListener('blur',()=>{drag=null;keys.clear();pad.onlostpointercapture();last=0});
 addEventListener('resize',resize);
}
async function boot(){
 resize();await loadMaps();lightValley();makeChurch(ctx);makeInterior(ctx);makeVillage(ctx);makeApproach(ctx);makeTrees(ctx);makeTerrain();
 renderer.shadowMap.needsUpdate=true;finish=makeFinish();setupControls();
 const entry=['cathedral','bridge','cross','steps','sanctuary','dome'].indexOf(options.get('view'));
 jumpTo(Math.max(0,entry));
 if(options.get('tour')==='1')flyover();
 if(options.has('qa')&&['127.0.0.1','localhost'].includes(location.hostname)){
  window.inspectValley={player,scene,camera,renderer,ground,canWalk,occupied,move,display,keys,jumpTo,route,updateTour,
    get frames(){return frames},get tourTime(){return tourTime},get touring(){return touring}};
 }
 requestAnimationFrame(frame)
}
boot().catch(e=>{problem(e);console.error(e)})
