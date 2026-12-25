import * as THREE from './three.module.js';
const options=new URLSearchParams(location.search);
const destinations=['cathedral','bridge','cross','steps','sanctuary','dome','angel','shrine','santiago'];
const ASSETS={"concrete.jpg":"art/concrete.webp","earth.jpg":"art/earth.webp","grass.jpg":"art/grass.webp","iron.jpg":"art/iron.webp","marble.jpg":"art/marble.webp","road.jpg":"art/road.webp","roof.jpg":"art/roof.webp","sky.jpg":"art/sky.webp","stone.jpg":"art/stone.webp","wall.jpg":"art/wall.webp"},MUSIC='art/a-quiet-prayer.mp3';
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
const handheld=typeof lite!=='undefined'&&lite;
const pigments=new Map();
function batch(root) {
 const buckets=new Map();root.updateWorldMatrix(true,true);
 const inv=root.matrixWorld.clone().invert();
 root.traverse(m=>{
  if(m.userData.independent||!m.isMesh||m.isInstancedMesh||Array.isArray(m.material))return;
  const g=m.geometry, {position:p,normal:n,uv,color}=g.attributes;
  // On phones, bake solid paint into vertex colours so adjacent metalwork,
  // statuary and plaster do not each require a separate drawing pass.
  let mat=m.material,flat=null,region='';
  if(handheld&&mat.isMeshStandardMaterial&&!mat.map&&!mat.transparent&&!mat.emissive.getHex()&&!mat.emissiveMap&&!mat.vertexColors&&!mat.normalMap&&!mat.roughnessMap&&!mat.alphaMap&&mat.onBeforeCompile===T.Material.prototype.onBeforeCompile){
   flat=mat.color;
   const type=[mat.side,mat.metalness>.1,mat.roughness<.5].join(':');
   if(!pigments.has(type))pigments.set(type,new T.MeshStandardMaterial({vertexColors:true,side:mat.side,metalness:mat.metalness>.1?.24:0,roughness:mat.roughness<.5?.389:.72}));
   mat=pigments.get(type);
   if(root===ctx.village){
    const e=m.matrixWorld.elements;
    region=e[14]>42?'gate':e[12]<-15?'west':e[12]>15?'east':'court';
   }
  }
  const id=mat.uuid+region+'|'+m.castShadow+'|'+m.receiveShadow+'|'+m.renderOrder;
  if(!buckets.has(id))buckets.set(id,{mat,els:[],vs:0,is:0,cs:m.castShadow,rs:m.receiveShadow,order:m.renderOrder,colors:!!color||!!flat});
  const b=buckets.get(id);
  b.els.push({m,g,p,n,uv,color,flat,matrix:new T.Matrix4().multiplyMatrices(inv,m.matrixWorld)});
  b.vs+=p.count;b.is+=g.index?g.index.count:p.count;
 });
 for(const {mat,els,vs,is,cs,rs,order,colors} of buckets.values()){
  if(els.length<2)continue;
  const g=new T.BufferGeometry(), positions=new T.BufferAttribute(new Float32Array(vs*3),3), normals=new T.BufferAttribute(new Float32Array(vs*3),3), texcoords=new T.BufferAttribute(new Float32Array(vs*2),2), ind=vs>=65535?new Uint32Array(is):new Uint16Array(is), cols=colors?new T.BufferAttribute(new Float32Array(vs*3),3):null;
  let start=0,idx=0; const v=V(),normalM=new T.Matrix3();
  for(const {m,g:a,p,n,uv,color,flat,matrix} of els){
   normalM.getNormalMatrix(matrix);
   for(let k=0;k<p.count;k++){
    v.fromBufferAttribute(p,k).applyMatrix4(matrix);positions.setXYZ(k+start,v.x,v.y,v.z);
    if(n){v.fromBufferAttribute(n,k).applyNormalMatrix(normalM);normals.setXYZ(k+start,v.x,v.y,v.z)}
    if(uv)texcoords.copyAt(k+start,uv,k);
    if(cols&&flat)cols.setXYZ(k+start,flat.r,flat.g,flat.b);
    else if(cols&&color)cols.copyAt(k+start,color,k);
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
// The eleven rectangular gates are the only openings through the opaque walls.
// Keep the first full render for the static shadow map. While walking inside,
// skip outdoor geometry only when no opening touches the camera's view.
function limitHiddenScenery(nave){
 const gates=[];
 for(let i=-5;i<=5;i++){
  const a=i*TAU/16,box=new T.Box3();
  for(const w of [-1.65,1.65])for(const r of [15.54,16.21])for(const y of [.83,4.22])
   box.expandByPoint(V(Math.sin(a)*r+w*Math.cos(a),y,Math.cos(a)*r-w*Math.sin(a)));
  gates.push(box)
 }
 const frustum=new T.Frustum(),view=new T.Matrix4();
 const outside=scene.children.filter(m=>m!==nave&&m!==ctx.church&&!m.isLight&&m.visible);
 const clusters=[];
 for(const layer of [ctx.church,nave,ctx.village,ctx.outskirts,scene]){
  layer.updateWorldMatrix(true,true);
  for(const m of layer.children){
   if(m.isMesh&&m.visible&&!m.userData.independent&&(layer!==scene||m.name.startsWith('Gardens '))){
    m.geometry.computeBoundingBox();clusters.push([m,m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld),layer===scene]);
   }
  }
 }
 const bounds=new T.Box3(V(-16,.84,-16),V(16,7.2,16));
 animate(()=>{
  if(renderer.shadowMap.needsUpdate)return;
  const {x,y,z}=camera.position,r=Math.hypot(x,z);
  camera.updateMatrixWorld();frustum.setFromProjectionMatrix(view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  let open=r>15.26||y>6.92||gates.some(box=>frustum.intersectsBox(box));
  for(const m of outside)m.visible=open;
  for(const [m,box,external] of clusters)m.visible=(!external||open)&&frustum.intersectsBox(box);
  nave.visible=frustum.intersectsBox(bounds)&&!(y>7.2&&r<15.65)&&r<90;
  if(ctx.outskirts)ctx.outskirts.visible=open&&frustum.intersectsBox(approachBounds);
 });
 const approachBounds=new T.Box3().setFromObject(ctx.outskirts);
}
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
// Polychrome figures. Coordinates in each carving run from sole (0) to crown (1).
// One indexed mesh per carving at each distance, independent of wall batching.
// Far views keep the outline and colours without drawing fingers and eyelids.
const carvingPaint=new T.MeshStandardMaterial({vertexColors:true,roughness:.69,side:T.DoubleSide});
function carvingMesh(parent,draw,detail){
 const pts=[],ids=[],colors=[],palette=new Map();
 let pose=null,grain=false;
 const tmp=V(),pigment=new T.Color();
 function point(c,x,y,z,k=1,blush=0){
  if(!palette.has(c))palette.set(c,new T.Color(c));
  pigment.copy(palette.get(c));
  if(blush){pigment.g*=1-blush;pigment.b*=1-.67*blush}
  if(grain){
   const r=.5+.5*Math.sin((x*7231+y*4353+z*1761)*128.4);
   k*=.9+.18*r;
   if(r<.075&&y<.48)pigment.lerp(new T.Color(0xdad7c5),.46);
  }
  tmp.set(x,y,z);if(pose)tmp.applyMatrix4(pose);
  pts.push(tmp.x,tmp.y,tmp.z);
  colors.push(k*pigment.r,k*pigment.g,k*pigment.b);
 }
 function sheet(c,n,m,fn,closed=true){
  const start=pts.length/3,N=closed?n:n+1;
  for(let j=0;j<=m;j++)for(let i=0;i<N;i++){
   const a=start+j*N+i,b=start+j*N+(i+1)%N;
   point(c,...fn(i/n,j/m,i,j));
   if(i<n&&j<m)ids.push(a,b,a+N,b,b+N,a+N);
  }
 }
 function oval(c,x,y,z,w,h,d,tilt=0,n=detail?9:6,m=detail?6:4,pitch=0){
  if(!detail){n=Math.min(n,5);m=Math.min(m,3)}
  const st=Math.sin(tilt),ct=Math.cos(tilt),sp=Math.sin(pitch),cp=Math.cos(pitch);
  sheet(c,n,m,(u,v)=>{
   const a=TAU*u,b=(v-.5)*Math.PI,r=Math.cos(b),X=w*r*Math.sin(a),Y=h*Math.sin(b),Z=d*r*Math.cos(a);
   const yy=Y*cp-Z*sp;
   return [x+X*ct-yy*st,y+X*st+yy*ct,z+Y*sp+Z*cp,.85+.15*v]
  })
 }
 function strand(c,rows,n=6,fold=0,hang=0){
  if(!detail)n=Math.min(4,n);
  const path=rows.map(q=>V(...q)),dirs=path.map((p,i)=>path[Math.min(path.length-1,i+1)].clone().sub(path[Math.max(i-1,0)]).normalize());
  let R=Math.abs(dirs[0].x)>.94?V(0,0,1):V(1,0,0);
  const axes=dirs.map(D=>{const F=V().crossVectors(R,D).normalize();R=V().crossVectors(D,F);return [R,F]});
  sheet(c,n,rows.length-1,(u,t,i,j)=>{
   const a=TAU*u,p=path[j],[r,f]=axes[j],w=rows[j][3],cc=Math.sin(a),ss=Math.cos(a),k=1+fold*Math.sin(a*5+t*2.8);
   const X=w*cc*k,Z=(rows[j][4]||w)*ss*k;
   return [p.x+X*r.x+Z*f.x,p.y+X*r.y+Z*f.y-hang*w*ss*ss,p.z+X*r.z+Z*f.z,(.89+.1*ss)*k]
  })
 }
 draw({sheet,oval,strand,detail,transform:m=>pose=m,patina:v=>grain=v});
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 geo.setIndex(ids);geo.computeVertexNormals();geo.computeBoundingSphere();
 const obj=new T.Mesh(geo,carvingPaint);obj.userData.independent=true;obj.castShadow=true;obj.receiveShadow=true;parent.add(obj);return obj
}
function carved(parent,o,draw){
 const g=new T.Group();parent.add(g);g.position.set(o.x||0,o.y||0,o.z||0);
 g.rotation.set(o.pitch||0,o.yaw||0,o.tilt||0,'YXZ');g.scale.setScalar(o.height||1);
 const near=carvingMesh(g,draw,true),far=carvingMesh(g,draw,false),centre=V();
 far.visible=false;
 let pivot=false,range;
 animate(()=>{
  if(!pivot){
   g.updateWorldMatrix(true,false);centre.copy(near.geometry.boundingSphere.center).applyMatrix4(g.matrixWorld);
   range=o.detailRange??clamp(g.matrixWorld.getMaxScaleOnAxis()*4.75,3.8,13);
   pivot=true;
  }
  const d=camera.position.distanceToSquared(centre);
  const reach=Math.min(22,range*Math.pow(camera.zoom,.8));
  near.visible=d<reach*reach*(near.visible?1.12:.92);
  far.visible=!near.visible;
 });
 return g
}
function portrait(b,o){
 const {sheet,oval,strand,detail}=b;
 const hair=o.hair??0x332320,skin=o.skin??0xe2b18b,style=o.hairStyle||'short',beard=o.beard||'none';
 const soft=o.soft||style==='veil',elder=style==='bald',long=style==='long'||style==='curly'||style==='veil'||elder;
 const shade=(c,k)=>new T.Color(c).multiplyScalar(k).getHex();
 const mid=shade(hair,1.38),brow=shade(hair,.62),iris=o.iris||0x38231b,mouth=o.lips||(soft?0xc56767:shade(skin,.37));
 // Sculpt a vertical section through brow, inset eyes, cheekbones and chin.
 const profile=[[-.071,.009,.013,.028],[-.066,.022,.026,.019],[-.055,soft?.028:.034,.038,.011],[-.041,soft?.037:.041,.045,.006],[-.023,.049,.05,.002],[-.013,.051,.052,0],[-.004,.052,.05,0],[.007,.052,.054,0],[.021,.051,.055,-.001],[.042,.049,.053,-.004],[.056,.039,.045,-.005],[.066,.022,.026,-.006],[.069,.001,.001,-.006]];
 const rows=profile;
 const fw=(soft?1.015:elder?.957:1)*(o.faceWidth||1);
 if(!detail&&!o.keepProfile){
  oval(skin,0,0,.004,.053*fw,.071,.054);
  if(style!=='shaved'){
   if(!elder)oval(hair,0,.036,-.006,.059*fw,.041,.063);
   oval(hair,0,long?-.039:0,-.042,.063*fw,long?.093:.061,.039);
  }
  if(beard!=='none')oval(hair,0,-.06,.033,.04,beard==='short'?.023:.039,.024);
  for(const s of [-1,1])oval(brow,.021*s,-.004,.051,.01,.003,.003);
  return
 }
 const interpolate=(v,n)=>{
  const j=Math.min(Math.floor(v),rows.length-2),t=v-j;
  const a=rows[Math.max(0,j-1)][n],b=rows[j][n],c=rows[j+1][n],d=rows[Math.min(j+2,rows.length-1)][n];
  return b+.5*t*((c-a)+t*((2*a-5*b+4*c-d)+t*(3*(b-c)+d-a)))
 };
 // Concentrate vertices around the bridge of the nose. The cheeks, brow,
 // nose and chin belong to the same continuous painted surface.
 sheet(skin,detail?48:14,detail?32:12,(u,v,i,j)=>{
  const l=v*(rows.length-1),y=interpolate(l,0),w=interpolate(l,1),d=interpolate(l,2),z=interpolate(l,3);
  const theta=2*u-1,a=theta*(1.08+2.06159265*theta*theta);
  const s=Math.sin(a),c=Math.cos(a),f=Math.max(0,c),x=Math.abs(s*w);
  const bell=(a,r)=>Math.exp(-a*a/(r*r));
  const rim=f*bell(x-.019,.015)*bell(y+.005,.009),cheek=f*bell(x-.029,.017)*bell(y+.023,.014);
  const nose=bell(x,.0056)*smooth(-.031,-.022,y)*(1-smooth(-.02,.017,y));
  const tip=bell(x,.0071)*bell(y+.023,.0052),wing=bell(x-.007,.0039)*bell(y+.025,.0036);
  const philtrum=bell(x,.0021)*bell(y+.034,.005),chin=bell(x,.013)*bell(y+.058,.007);
  const relief=f*((soft?.0087:.011)*nose+.004*tip+.006*wing-.0007*philtrum+.0027*chin+.0024*bell(x,.021)*bell(y+.04,.009));
  const tone=1.03-.245*rim-.048*cheek+.09*nose-.15*f*bell(x-.008,.004)*bell(y+.017,.014)-.18*(1-smooth(-.067,-.04,y))-.075*(1-f)-.19*bell(x,.011)*bell(y+.029,.003)+.025*tip-.16*bell(y-.01,.016)*bell(x-.046,.01);
  return [s*w*fw,y,z+d*c+.003*cheek-.0023*rim+relief,tone,soft?cheek*.19:0]
 });
 for(let s of [-1,1])oval(skin,.05*s,-.015,-.001,.008,.016,.009,-s*.15,6,4);
 if(detail){
  const dark=shade(skin,.5);
  for(const s of [-1,1]){
   oval(dark,s*.0057,-.0277,.0569,.0017,.0007,.0014,0,6,4);
   const form=(v,h,z,r)=>[s*(.008+.023*v)*fw,-.0051+h+.0007*v,z-.0093*v,.00025+r];
   if(!o.closed){
    sheet(soft?0xdbcac6:0xbba997,8,3,(u,v)=>{
     const a=Math.sin(Math.PI*u);
     return form(u,(-.0022+.0069*v)*a,.0502+.0026*a+.001*a*Math.sin(Math.PI*v),0).slice(0,3)
    },false);
    const xp=.0193*s*fw+(o.gaze||0);
    oval(iris,xp,-.0046,.0492,.0044,.0041,.0017,0,9,5);
    oval(0x171311,xp,-.0048,.05055,.0027,.0028,.0011,0,7,4);
    oval(0xffffff,xp-.0015,-.0031,.0518,.00083,.00079,.0006,0,4,3)
   }
   const lid=[],arch=[],lower=[];
   for(let i=0;i<=5;i++){
    const t=i/5,k=Math.sin(Math.PI*t);
    lid.push(form(t,(o.closed?-.002:.0037)*k,.0511+.0032*k,.00074*k));
    lower.push(form(t,-.0033*k-.0006,.0508+.0023*k,.00036*k));
    arch.push([s*(.008+.03*t)*fw,.0076+.0044*k-.0014*t,.0544-.0135*t+.0027*k,(soft?.00109:.00208)*Math.pow(1-t,.51)*(.54+.69*Math.sin(Math.min(1,t*2)*1.57))+.00025]);
   }
   strand(soft?0x61423e:brow,lid,5);strand(shade(skin,.72),lower,4);strand(soft?0x643f36:brow,arch,6);
   strand(mouth,[[0,-.041,.054,.00145],[.005*s,-.04,.053,.00196],[.0117*s,-.041,.0499,.00048]],6);
  }
  oval(soft?0xe38d85:shade(skin,.65),0,-.044,.0515,.009,.00245,.0035,0,12,5);
  strand(shade(mouth,.65),[[-.012,-.041,.05,.0003],[0,-.042,.055,.00061],[.012,-.041,.05,.0003]],5);
 }else{
  // A reduced face keeps the altar silhouette from the nave and the gallery.
  for(const s of [-1,1]){
   oval(iris,s*.019,-.004,.05,.007,.0036,.003);
   oval(brow,s*.021,.008,.05,.013,.002,.003,-.15*s);
  }
  oval(mouth,0,-.042,.054,.01,.0028,.002);
 }
 // Hairline recedes at the temples. Individual swept locks overlap the cap.
 if(style!=='shaved'){
  if(!elder)oval(hair,0,.041,-.002,.057,.0355,.059,0,22,9);
  sheet(hair,detail?20:9,detail?8:4,(u,t)=>{
   const a=u*TAU,c=Math.cos(a);
   const p=elder?Math.max(0,1.9*(.69-c)):1.48-.48*c-.14*c*c+.076*Math.cos(5*a);
   const b=(1-t)*Math.min(2.57,p),r=Math.sin(b)*(1+.032*Math.sin(13*a+b*1.6));
   return [.059*fw*r*Math.sin(a),.003+.071*Math.cos(b),(elder?-.014:-.005)+.066*r*c,.77+.2*Math.sin(a*11+b*3)]
  });
  if(long)oval(hair,0,-.035,-.045,elder?.055:.064,elder?.066:.081,.035,0,10,6);
  for(const s of [-1,1]){
   if(!elder&&detail){
    for(let i=0;i<4;i++){
     const y=.032+i*.005;
     if(style==='curly'&&soft){
      const base=.005*i;
      strand(i%2?shade(hair,1.9):hair,[[s*.0001,.044+base,.05-.004*i,.0045],[s*.01,.038+base,.053-.003*i,.007],[s*.025,.039+base,.049-.002*i,.009],[s*.035,.031+base,.044-.002*i,.009],[s*.045,.025+base,.035-.004*i,.011],[s*.052,.019+base,.02-.003*i,.011],[s*.054,.003,.014-.003*i,.005]],9);
      continue
     }
     strand(i%2?hair:mid,[[0,y+.013,.047-i*.004,.003],[.019*s,y+.007,.055-i*.003,.008],[.04*s,y,.04-i*.005,.01],[.052*s,y-.014,.022-i*.006,.009],[.054*s,.004,-.005,.005]],7);
    }
   }
   if(long){
    for(let i=0;i<(detail?5:2);i++){
     const z=(elder?.001:.013)-i*.012,x=(elder?.042:.047)+.003*(i%3),d=style==='curly'?.011:.005;
     if(elder&&beard==='short'){strand(i%2?mid:hair,[[s*x,.031,z-.01,.006],[s*.05,.005,z,.009],[s*.05,-.023,z-.01,.012],[s*.041,-.052,z-.012,.009],[s*.036,-.077,z-.017,.002]],6);continue}
     strand(i%2?mid:hair,[[s*x,.036,z-.015,.009],[s*(x+.003),.005,z,.014],[s*x,-.032,z+.003,.014],[s*(x+d),-.064,z-.002,.016],[s*x,-.088,z+.008,.013],[s*(x+d+(.003*i)),-.116-i*.003,z+.019,.01],[s*(x+.006),-.129,z+.014,.002]],detail?7:4)
    }
   }
  }
 }
 if(beard!=='none'){
  const len=beard==='long'?.122:beard==='forked'?.105:.083;
  for(const s of [-1,1]){
   const num=detail?10:3;
   for(let i=0;i<num;i++){
    const t=i/(num-1),a=t*1.48,x=.045*Math.sin(a),z=.046*Math.cos(a),end=(beard==='forked'?.005:.001)+t*.024;
    strand(i%3===1?mid:hair,[[s*x,-.053+.041*t*t,z,.003],[s*x,-.061+.023*t,z+.003,.009],[s*x*.86,-.071+.013*t,z+.008,.009],[s*end,-len+.024*t,.047-t*.025,.007],[s*end*.91,-len-.004+.031*t+.005*Math.sin(t*25),.044-t*.02,.001]],detail?7:4)
   }
   strand(hair,[[0,-.033,.054,.002],[.008*s,-.034,.055,.0032],[.018*s,-.039,.051,.0037],[.025*s,-.049,.047,.003],[.033*s,-.054,.044,.0006]],6);
  }
 }
}
function sculptHead(parent,o){
 return carved(parent,{...o,yaw:(o.yaw||0)+(o.headYaw||0),pitch:o.headPitch,tilt:o.headTilt},b=>portrait(b,o))
}
function sculpt(parent,o={}){
 const robe=o.robe??0xfff9ee,cloak=o.cloak??robe,drape=o.drape||'none',trim=o.trim??robe,skin=o.skin??0xe2b18b;
 return carved(parent,o,b=>{
  const {detail,sheet,strand,oval}=b,folds=detail?44:8;
  const w=o.skirt||.136,knee=o.hem||.027,sway=o.sway??.011,wide=o.width||1;
  // Flat soles with an instep and crossed straps. One foot stands slightly forward.
  for(const s of [-1,1]){
   const x=s*.049,z=s*.018;
   oval(skin,x,.025,z+.021,.029,.023,.067,0,8,4);
   strand(skin,[[x,.018,z,.025],[x,.102,z-.008,.03],[s*.037,.421,0,.042]],7);
   if(detail){
    for(let j=0;j<5;j++)oval(skin,x+s*(j-2)*.009,.017,z+.076-j*.002,.005,.009,.015,0,5,3);
    if(o.sandals){
     oval(0x5e3c28,x,.007,z+.018,.032,.008,.078,0,7,4);
     for(let d of [-1,1])strand(0x815129,[[x+s*.03,.013,z+.041+d*.019,.005],[x,.047,z+.042,.006],[x-s*.03,.013,z+.041-d*.019,.005]],5)
     for(let i=0;i<3&&knee>.18;i++)strand(0x875832,[[x-.026,.056+.036*i,z,.005],[x,.073+.036*i,z+.024,.006],[x+.026,.089+.036*i,z,.005]],5);
    }
   }
  }
  // Undercut the hem and give the standing leg and bent knee distinct folds.
  b.patina(o.weathered);
  const rows=[[knee+.009,w*.7,.073,.07],[knee,w,w*.82,.093],[knee+.023,w*.99,w*.804,.094],[mix(knee,.49,.39),w*.84+.011,w*.64+.012,.098],[mix(knee,.49,.72),w*.67+.024,.085,.1],[.5,.095,.076,.089],[.56,.087,.068,.062],[.58,.095,.075,.072],[.596,.092,.067,.093],[.663,.098,.072,.052],[.738,.112,.071,.043],[.785,.115,.064,.055],[.805,.093,.056,.063],[.829,.046,.043,.07],[.826,.021,.021,.064]];
  function silhouette(u,j){
   const [y,rx,rz,amp]=rows[j],a=u*TAU,f=Math.sin(8*a+y*4+.9*Math.sin(a*3+y*4))+.52*Math.cos(12*a-y*5.2)+.19*Math.sin(16*a+y*9);
   const r=1+(detail?amp*f:.046*Math.sin(6*a+y)),k=Math.sin(Math.PI*y/.83);
   return [rx*wide*r*Math.sin(a)+k*sway,y+(y<.09?.007*Math.cos(3*a):0),rz*r*Math.cos(a)+.012*k*Math.sin(a*2)+.007*k,.88+(o.gathered&&j>=8?.174:.108)*f]
  }
  const levels=detail?rows.map((_,i)=>i):[1,5,7,11,13];
  sheet(robe,folds,levels.length-1,(_,v,i,j)=>silhouette(i/folds,levels[j]));
  // Sample the actual pleated skirt for laid-on gold wire.
  b.stitch=(angle,y)=>{
   let j=2;while(j<rows.length-1&&rows[j][0]<y)j++;
   const l=angle*folds/TAU,i=Math.floor(l),t=l-i;
   const pos=k=>{const a=silhouette(i/folds,k),c=silhouette((i+1)/folds,k);return a.map((v,n)=>mix(v,c[n],t))};
   const a=pos(j-1),c=pos(j),r=clamp((y-a[1])/(c[1]-a[1]),0,1);
   return [mix(a[0],c[0],r)+.002*Math.sin(angle),y,mix(a[2],c[2],r)+.002*Math.cos(angle)]
  };
  if(o.trim&&detail){
   sheet(trim,folds,1,(u,v)=>{const a=silhouette(u,1);return [a[0]*1.012,a[1]+.005+v*.009,a[2]*1.012,1]});
   sheet(trim,25,1,(u,v)=>[.063*Math.sin(u*TAU),.82-.022*Math.cos(u*TAU)+v*.005,.061*Math.cos(u*TAU),1])
  }
  oval(skin,0,.846,-.003,.032,.055,.033);
  if(o.soft&&detail){
   sheet(robe,32,4,(u,t)=>{
    const a=u*TAU,k=Math.cos(a),r=.066-.031*t+.0017*Math.sin(a*14);
    return [r*Math.sin(a),.804+.025*t-.014*k+.0016*Math.sin(a*14),r*k,.89+.103*Math.cos(a*14)]
   });
  }
  if(drape!=='none'){
   const dir=drape==='left'?-1:1,across=drape==='sash'||drape==='left'||drape==='right';
   // Mantle over the back and down the sides. Rows at the waist gather over one hip.
   const edge=detail?27:8,H=detail?13:3;
   sheet(cloak,edge,H,(u,t)=>{
    const y=.055+.761*t,sz=smooth(.67,.95,t),bottom=(1-t)**3;
    const f=Math.sin(u*36+t*2.7)+.45*Math.cos(u*69+t*5);
    const a=mix(drape==='back'?1.46:1.04,drape==='back'?4.82:5.24,u);
    const r=.122+bottom*(w-.091)+.009*f;
    return [.96*wide*r*Math.sin(a),y+.036*Math.sin(u*4)*bottom+.013*Math.sin(5*u)*sz,r*.85*Math.cos(a)-.013,.84+.11*f]
   },false);
   const front=(u,t,d)=>{
    const y=mix(.035,.791,t),f=Math.sin(19*u+2.5*t)+.45*Math.cos(29*u-3*t);
    const fold=.017*Math.sin(u*3.14)*Math.sin(t*3.14);
    const top=smooth(.87,1,t);
    return [d*mix(.122+.022*(1-t),.052-.032*(1-t)-top*.015,u)*wide,y+top*(.018*u-.016)+.013*Math.sin(u*3.4),.035+.053*Math.sin(u*2.17)+fold+.005*f+(.052+Math.max(0,w-.136)*.87)*(1-t)**2-.04*top,.84+.103*f]
   };
   if(drape==='both')for(const d of [-1,1]){
    sheet(cloak,detail?16:5,H,(u,t)=>front(u,t,d),false);
    if(o.trim&&detail)sheet(trim,1,H,(u,t)=>{const p=front(.91+u*.09,t,d);p[2]+=.003;return p},false)
   }
   if(across){
    // Bias cut under the book arm. The sloping border is not a rigid band.
    const shawl=(u,t)=>{
     const k=Math.sin(Math.PI*t),f=Math.sin(u*17-t*4+.7*Math.sin(6*t))+.5*Math.cos(27*u-t*2);
     const x=dir*(mix(-.103,.084,t)+(u-.5)*(.107+.082*k)-.022*k);
     const z=.097+.019*k-.047*(Math.abs(x)/.15)**3+.007*f;
     const y=mix(.293+.25*u,.818-.024*u,t)-.044*k;
     return [x,y,z,.85+.123*f];
    };
    sheet(cloak,detail?21:7,H,(u,t)=>shawl(u,t),false);
    sheet(cloak,detail?18:5,H,(u,t)=>{
     const a=shawl(u,0),f=Math.sin(u*17+t*1.3);
     return [mix(-dir*(.135-.082*u),a[0],t),mix(.048+.205*u,a[1],t),mix(.061+.052*u+.009*f,a[2],t),.84+.125*f];
    },false);
    if(o.trim&&detail)sheet(trim,1,H,(u,t)=>{const p=shawl(.03+u*.042,t);p[2]+=.0025;return p},false)
   }
  }
  // The sleeves follow the elbow, forearm and wrist rather than a single axis.
  for(let i=0;i<2;i++){
   const d=i*2-1,E=V(...(o.elbows?.[i]||[.135*d,.611,.026])),P=V(...(o.hands?.[i]||[d*.063,.64,.153])),D=P.clone().sub(E).normalize();
   const A=V(.092*d*wide,.77,0),W=P.clone().addScaledVector(D,-.042),C=(o.sleeves?.[i]??((drape==='both'||(drape==='left'&&!i)||(drape==='right'&&i)||o.weathered)?cloak:robe));
   const at=(p,r,z)=>[p.x,p.y,p.z,r,z];
   const short=o.shortSleeves;
   oval(C,A.x,A.y,A.z,.049,.046,.057,d*.14);
   strand(C,[at(A,.049,.054),at(A.clone().lerp(E,.33),.052,.052),at(A.clone().lerp(E,.75),.043,.049),at(E,.046,.05),at(E.clone().addScaledVector(D,.012),.032)],detail?15:7,.092,.27);
   oval(C,E.x,E.y,E.z,.046,.046,.046,0,7,4);
   const mid=E.clone().lerp(W,.55),hem=W.clone().addScaledVector(D,-.009);
   if(!detail){strand(short?skin:C,[at(E,.041),at(W,.04),at(P,.016)],4)}
   else if(short)strand(skin,[at(E,.033),at(mid,.029),at(W,.018)],detail?9:6);
   else{
    strand(C,[at(E,.043,.048),at(mid,.046,.051),at(hem,.046,.052),at(W.clone().addScaledVector(D,-.006),.041,.045)],detail?16:7,.113,.38);
    {
     strand(o.cuff??(o.trim||robe),[at(hem.clone().addScaledVector(D,-.014),.045,.053),at(hem,.051,.06),at(W,.05,.058),at(W.clone().addScaledVector(D,.003),.047,.052),at(W.clone().addScaledVector(D,-.004),.019)],detail?16:7,.074,.38)
    }
   }
   b.patina(false);
   strand(skin,[at(W.clone().addScaledVector(D,-.015),.021),at(W,.017),at(P,.018)],detail?9:5);
   const dir=o.fingers?.[i]?V(...o.fingers[i]).normalize():D.clone();
   const hold=o.grip?.[i];
   if(hold&&!o.fingers?.[i])dir.set(-d*.94,.1,.22).normalize();
   const across=V().crossVectors(V(0,0,1),dir);
   if(across.lengthSq()<.1)across.set(1,0,0);across.normalize();
   if(across.y<0)across.negate();
   const knuckle=(l,a,z,r)=>{const p=P.clone().addScaledVector(dir,l).addScaledVector(across,a);p.z+=z;return at(p,r)};
   oval(skin,P.x,P.y,P.z,.019,.021,.016);
   if(detail){
    for(let k=0;k<4;k++){
     const a=(k-1.5)*.009,l=.04-(k===0?.009:k===3?.004:0);
     strand(skin,[knuckle(.003,a,.004,.0063),knuckle(.021,a,.009,.0059),knuckle(l-.008,a*1.06,hold?0:.009,.0052),knuckle(l,a*1.14,hold?-.013:.005,.003)],6);
    }
    strand(skin,[knuckle(-.014,.007,.006,.009),knuckle(-.003,.021,.012,.0078),knuckle(.015,.024,.011,.006),knuckle(.022,.021,.007,.004)],7);
   }
   b.patina(o.weathered);
  }
  b.patina(false);
  if(o.veil){
   oval(o.veil,0,.968,-.014,.076,.055,.063,0,16,8);
   const cloth=(u,t)=>{
    const a=mix(.786,TAU-.786,u),r=1+.048*Math.sin(u*42+t*3),f=smooth(.939,1,t);
    const w=mix((o.skirt||.17)+.013,.08,t)*r*(1-f*.88),k=smooth(.68,.88,t);
    return [w*Math.sin(a),.068+.96*t-.019*(1-t)*Math.cos(a),w*Math.cos(a)+.01*k,.86+.1*Math.sin(u*42+t*3)]
   };
   sheet(o.veil,detail?34:10,detail?24:12,cloth,false);
   if(detail)for(const d of [0,1])sheet(trim,2,24,(u,t)=>{const v=cloth(d?1-u*.013:u*.013,t);v[2]+=.002;return v},false)
  }
  o.accessories?.(b);
  const head=new T.Matrix4().makeRotationFromEuler(new T.Euler(o.headPitch||0,o.headYaw||0,o.headTilt||0,'YXZ'));
  head.setPosition(0,.924,.004);
  b.transform(head);portrait(b,o)
 })
}

// The upper figure is a wall-mounted half-length carving, not a standing
// figure. Proportions relative to the crossbar in photos 1088-03 and 1088-06.
function sculptFather(altar){
 const robe=0xfffbec,fold=0xeee9dc,edge=0xfff8e8,skin=0xc79776;
 const father=carved(altar,{y:6.158,z:.139,detailRange:9.5},b=>{
  const {sheet,strand,oval,detail}=b;
  const rings=[
   [-.006,.024,.045,-.027],[.008,.095,.101,-.018],[.033,.172,.131,-.014],
   [.077,.213,.153,-.01],[.158,.268,.164,0],[.247,.295,.166,-.002],
   [.311,.312,.161,-.002],[.367,.308,.155,-.004],[.423,.272,.136,-.007],
   [.462,.179,.111,-.003],[.477,.095,.086,.001],[.477,.058,.06,.004]
  ];
  // Curved folds gather at the base. The upper folds tuck under the mantle.
  sheet(robe,detail?72:30,rings.length-1,(u,v,i,j)=>{
   const [y,xr,zr,off]=rings[j],a=u*TAU,c=Math.cos(a),s=Math.sin(a);
   const wave=Math.sin(11*a-7*y+.64*Math.sin(3*a))+.45*Math.cos(18*a+7*y);
   const drape=.018*Math.sin(4*y)*(1-.66*v);
   return [xr*s*(1+.024*wave),y+drape*Math.cos(4*a),off+zr*c*(1+.065*wave),.83+.139*wave]
  });
  // Wide draped sleeves. Each bell has a turned edge and shaded inner lining.
  for(const s of [-1,1]){
   const rise=s*.007;
   // x, y, depth, vertical and front radii, rotation into the lifted forearm
   const sections=[
    [.158,.345,-.018,.095,.101,-.06],[.217,.344,-.005,.115,.125,-.03],
    [.282,.335,.009,.127,.126,.04],[.349,.337,.036,.119,.124,.20],
    [.391,.348,.06,.126,.125,.50],[.421,.369,.092,.136,.126,.73],
    [.452,.405,.132,.133,.127,.93],[.47,.435,.155,.133,.126,1.08],
    [.473,.448,.161,.139,.13,1.13],[.473,.452,.164,.13,.12,1.14],
    [.464,.432,.15,.115,.107,1.13],[.45,.405,.113,.079,.075,1.103],
    [.433,.387,.1,.015,.02,1]
   ];
   const sleeve=(u,j)=>{
    const [x,y,z,r,d,p]=sections[j],a=TAU*u;
    const ripple=Math.cos(7*a-.24*j+s*.34)+.38*Math.sin(11*a+.24*j);
    const rr=(1+.098*ripple)*r,vertical=rr*Math.cos(a);
    return [s*(x-Math.sin(p)*vertical),y+rise+.022*Math.min(1,j/8)+Math.cos(p-.18)*vertical-.051*(1-Math.cos(a))*.5-.027*Math.sin(a+1.1)*Math.min(1,j/7),
      z+d*Math.sin(a)*(1+.094*ripple)-.24*vertical,(j>9?.34:.81)+.161*ripple];
   };
   sheet(robe,detail?42:16,12,(u,v,i,j)=>sleeve(u,j));
   if(detail)sheet(edge,42,2,(u,v,i,j)=>{
    const p=sleeve(u,j+6);p[0]+=.001*s;p[2]+=.002;return p
   });
   // A blessing directed into the nave. The forearms rise diagonally.
   // Palm normals tilt down. Index and middle fingers extend together
   // while the two smaller fingers curve into the open hand.
   const axis=V(s*(.568+.06*s),.593-.054*s,.601).normalize();
   const across=V().crossVectors(axis,V(-.18*s,-.78,.73)).normalize();
   const normal=V().crossVectors(across,axis).normalize();
   const hand=new T.Matrix4().makeBasis(across,axis,normal);
   hand.setPosition(.526*s,.518+rise,.185);b.transform(hand);
   strand(skin,[[-.023*s,-.157,-.01,.051],[-.009*s,-.102,-.012,.043],
    [0,-.065,-.009,.031],[0,-.035,-.004,.03],[0,.001,0,.033]],detail?12:7);
   oval(skin,0,.004,0,.044,.056,.021,0,detail?16:7,detail?10:5);
   oval(skin,-s*.02,-.003,.011,.018,.032,.014,s*.34,9,6);
   for(let k=0;k<2;k++){
    const x=s*(k-1.5)*.0198,l=k?.116:.119,r=k?.0107:.0113;
    strand(skin,[[x,.022,.001,r*1.11],[x,.051,.001,r],[x,.079,.002+k*.003,r*.94],
      [x*.96,l-.017,.004+.009*k,r*.85],[x*.86,l-.004,.009+.015*k,r*.65],[x*.82,l,.012+.016*k,r*.21]],9)
   }
   if(detail){
    for(let k=0;k<2;k++){
     const x=s*(.011+k*.019),l=.078-k*.01,r=.0104-.001*k;
     strand(skin,[[x,.021,0,r*1.13],[x,.048,.005,r],
      [x,l,.02,r*.93],[x*.93,l-.008,.042,r*.82],
      [x*.76,l-.023,.048,r*.72],[x*.61,l-.034,.046,r*.46],[x*.6,l-.037,.044,r*.2]],8);
    }
    strand(skin,[[-s*.021,-.011,.008,.017],[-s*.041,.008,.019,.016],
     [-s*.046,.026,.035,.013],[-s*.029,.043,.047,.011],[-s*.008,.05,.052,.008],[-s*.003,.051,.052,.003]],9);
   }else{
    oval(skin,s*.019,.044,.014,.022,.032,.023,0,6,4);
    oval(skin,-s*.037,.019,.027,.014,.035,.014,.18*s)
   }
   b.transform(null);
  }
  // A single continuous cloth crosses the chest and gathers at either shoulder.
  const shawl=(u,t)=>{
   const x=2*t-1,h=x*x,flute=Math.sin(14.3*u+2.1*h+.5*x)+.35*Math.cos(22*u-2*t);
   return [x*(.299-.112*u),mix(.163+.111*u,.406+.043*u,h)+.004*flute,
     .19+.021*u-.17*h+.014*flute,.78+.148*flute]
  };
  sheet(fold,detail?28:10,detail?40:14,shawl,false);
  if(detail)sheet(edge,2,40,(u,v)=>{
   const p=shawl(.062*u,v);p[2]+=.002;return p
  },false);
  // A cowl surrounds the neck, with folds continuing down from the collar.
  sheet(fold,detail?44:16,detail?18:7,(u,t)=>{
   const a=u*TAU,h=Math.cos(a),f=Math.max(h,0),k=Math.sin(Math.PI*t);
   const fold=Math.sin(17*t+3*h)+.37*Math.sin(6*a+7*t);
   const r=mix(.223,.088,t)+.012*fold;
   const y=mix(.394,.49,t)-f*f*(.148-.092*t)+.0069*fold;
   return [r*Math.sin(a),y,(r*.63+.012*k)*h+.071+.007*fold,.77+.16*fold]
  });
  oval(skin,0,.484,.008,.073,.11,.072);
  // The gaze is inclined towards the nave. Face and beard are interpreted
  // from the indistinct upper silhouette, with no added crown or halo.
  const head=new T.Matrix4().makeRotationX(.308);
  head.scale(V(2.01,2.08,2.04));head.setPosition(0,.628,.054);
  b.transform(head);
  portrait(b,{skin,keepProfile:true,hair:0xbfb8a6,hairStyle:'long',beard:'long',faceWidth:1.028,iris:0x4b392e,lips:0x784334});
  // Waves at the temples and tapered locks follow the two sides of the beard.
  if(detail)for(const s of [-1,1]){
   for(let j=0;j<5;j++){
    const n=j*.007,t=s*(.031+j*.004);
    strand(j%2?0xc6c2b6:0xe4dfcf,[
     [s*.047,.041,.036-n,.002],[s*(.054+n*.24),.022,.033-n,.008],
     [s*(.061+n*.29),-.003,.017-n,.009],[s*(.057+n*.47),-.041,.023-n,.011],
     [s*(.068+n*.37),-.066,.016-n,.008],[s*(.059+n*.41),-.092,.027-n,.006],
     [s*(.075+n*.19),-.108,.029-n,.001]
    ],7);
    strand(j%2?0xe3dece:0xd6d0bc,[
     [t,-.018,.031-n*.54,.0012],[t*.86,-.043,.049-n*.66,.0065],
     [t*.67,-.061,.056-n*.61,.007],[t*.77,-.075,.059-n*.61,.006],
     [t*.55,-.091,.061-n*.5,.0062],[t*.62,-.113+j*.004,.056-n*.45,.0036],
     [t*.34,-.139+j*.006,.047-n*.51,.0008]
    ],7);
   }
  }
  b.transform(null);
 });
 father.scale.set(.963,.9,.878);
 father.name='God the Father';
 // Preserve the upward glow on the lower drapery without an extra real-time
 // light source on phones. The light falls off before the face and hands.
 for(const mesh of father.children){
  const {position:p,color:c}=mesh.geometry.attributes;
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
   const wash=1.41*Math.exp(-9*x*x-14*(y-.015)**2)*smooth(-.07,.1,z);
   const exposure=.95+wash-.095*smooth(.46,.79,y);
   c.setXYZ(i,c.getX(i)*exposure,c.getY(i)*exposure,c.getZ(i)*(exposure+.022));
  }
 }
 return father;
}
function lightValley(){
 const sky=new T.Mesh(new T.SphereGeometry(1470,lite?48:72,lite?28:42),new T.MeshBasicMaterial({map:maps.sky,side:T.BackSide,fog:false,toneMapped:false,depthWrite:false}));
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
  const bands=lite?5:18;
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
   for(let i=a-10;i>=-480;i-=i<a-60?16:10)knots.add(i);knots.add(-480);
   for(let i=a;i<=b;i+=2)knots.add(i);
   for(let i=b+10;i<=480;i+=i>b+60?16:10)knots.add(i);knots.add(480);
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
 const root=new T.Group();ctx.church=root;root.name='Sacrifice Valley Cathedral';scene.add(root);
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
 glass=palette(0x19483f,null,{roughness:.24,metalness:.12}),gateIron=palette(0x1862a4),brown=palette(0x5d4538),sand=palette(0xc8c3b5,texture('concrete'));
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
 ctx.sanctuaryFloor=sanctuary;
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
 // The four sets of diagonal steel bars converge at the cross (1058-15).
 // Mirror a single mipmapped tile, keeping the grilles light on phones.
 const meshMat=(()=>{
  const c=document.createElement('canvas');c.width=c.height=128;const p=c.getContext('2d');
  for(const x of [-128,0,128]){
   p.lineWidth=12;p.strokeStyle='#165185';p.beginPath();p.moveTo(x-10,-10);p.lineTo(x+138,138);p.stroke();
   p.lineWidth=5;p.strokeStyle='#277ac2';p.stroke();
  }
  const m=new T.CanvasTexture(c);m.repeat.set(10,11);m.wrapS=m.wrapT=T.RepeatWrapping;m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;
  return palette(0xffffff,m,{alphaTest:.04,transparent:true,side:T.DoubleSide,depthWrite:false});
 })();
 function gate(p,width=3.01,height=3.18,open=false){
  for(const s of [-1,1]){
   const wing=group(p,s*width/2,.916,.025,open?-s*1.52:0);
   const w=width/2,x=-s*w/2;
   for(const top of [-1,1])render(wing,new T.PlaneGeometry(w,height/2),meshMat,x,height*(.5+top*.25),0,false).scale.set(-s,top,1);
   for(let k=0;k<3;k++)box(wing,gateIron,x,height*k/2,0,w,.055,.047);
   for(let k=0;k<2;k++)box(wing,gateIron,-s*w*k,height/2,0,.052,height,.047);
   for(let k=0;k<3;k++)box(wing,deep,-s*.025,height*(.1+.4*k),.04,.06,.135,.064);
   const at=v=>-s*(w-v);
   box(wing,dark,at(.066),1.405,0,.087,1.754,.057);
   box(wing,dark,at(.379),1.682,0,.55,.182,.058);
   for(const y of [1.59,1.774])box(wing,ivory,at(.38),y,0,.56,.013,.067);
   for(const [y,h] of [[2.028,.511],[1.057,1.073]])box(wing,ivory,at(.106),y,0,.013,h,.067);
   for(const y of [.523,2.284])box(wing,ivory,at(.065),y,0,.091,.013,.067);
   box(wing,ivory,at(.654),1.682,0,.013,.193,.067);
   for(const y of [1.29,1.47])rod(wing,steel,[at(.11),y,.03],[at(.27),y,.075],.009,5);
   rod(wing,steel,[at(.27),1.29,.075],[at(.27),1.47,.075],.01,5);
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
   if(j<0||j>=2)arch(p,4.57,3.02,.201);
   else{
    box(p,dark,0,5.62,.196,1.64,.82,.042);
    for(const y of [5.22,5.645]){
     box(p,dirty,0,y+.11,.33,1.72,.34,.036).rotation.x=-.79;
     for(let k=-3;k<=3;k++)box(p,glass,k*.238,y+.11,.36,.219,.298,.016).rotation.x=-.79;
     box(p,dirty,0,y+.366,.245,1.72,.045,.106);
    }
    for(const x of [-.85,0,.85])box(p,dirty,x,5.62,.252,.041,.88,.152);
    if(!j){box(p,dirty,0,4.728,.218,3.23,.646,.128);render(p,new T.PlaneGeometry(3.19,.602),signMat,0,4.726,.287)}
   }
  }else{
   wall(0,3.99,2*half+.025,6.18);box(p,blue,0,1.034,0,2*half+.025,.268,.419);collider(0,2*half+.06);
  }
  // Piers, water stains, lamps and under-eave support rafters
  box(p,plaster,half-.01,3.986,.205,.18,6.155,.17);
  box(p,blue,half-.01,1.032,.242,.2,.262,.18);
  box(p,dirty,0,6.57,.309,.095,.12,.36);
  box(p,slate,0,6.56,.491,.342,.232,.086).rotation.x=.55;
  box(p,ivory,0,6.537,.532,.298,.178,.024).rotation.x=.55;
  for(const x of [-2.7,-1.35,0,1.35,2.7])box(p,brown,x,7.05,.73,.078,.148,1.7).rotation.x=.235;
  if(j%3===0){rod(p,dirty,[half,1,.44],[half,6.56,.44],.051);rod(p,dirty,[half,6.56,.44],[half,6.87,1.43],.052)}
 }
 // The elder on the pier, from the frontal 1054-01 and profile 1073-01.
 // Painted chalk-white hair, a broad blue mantle, one hand at the breast
 // and the other resting low. The small attributes are partly obscured.
 const pierAngle=.222, pierRadius=16.71, niche=polar(root,pierAngle,pierRadius);
 const rock=palette(0x858684,texture('stone'));
 box(niche,rock,0,1.064,0,.897,.33,.749);
 box(niche,sand,0,1.286,0,.816,.314,.718);
 for(let k=0;k<2;k++){
  for(let i=0;i<5;i++){
   const stone=render(niche,new T.DodecahedronGeometry(.121+rng()*.03),i%3?rock:sand,
     -.36+.176*i+.02*k,.981+.144*k,.329);
   stone.rotation.y=rng()*TAU;stone.scale.set(.97,.73,.53);
  }
 }
 box(niche,dirty,0,1.339,.36,.255,.129,.022);
 box(niche,slate,0,1.343,.374,.214,.089,.011);
 box(niche,beige,0,1.359,.381,.155,.011,.003);
 const elder=sculpt(niche,{height:2.334,y:1.428,z:-.021,yaw:.04,
  skin:0xd7cfbf,hair:0xc4c2ba,hairStyle:'bald',beard:'short',
  headYaw:.182,headPitch:.145,headTilt:-.021,
  robe:0xf4f1e8,cloak:0x374657,drape:'back',sleeves:[0xf4f1e8,0x374657],cuff:0xece5d9,
  fingers:[null,[-.16,-1,.036]],skirt:.117,hem:.013,faceWidth:1.052,iris:0x564944,
  elbows:[[-.115,.611,.031],[.123,.618,.029]],
  hands:[[-.024,.651,.129],[.076,.535,.128]],grip:[true,false],sandals:false,accessories:wrapElder});
 // The mantle passes behind the right elbow and falls over one knee.
 // Keep the pale chest panel visible between the cuff and shoulder.
 function wrapElder({detail,sheet,strand,oval,transform}){
  const ink=0x344860;
  const wrap=(u,t)=>{
   const a=3.51*(u-.5),s=Math.sin(a),c=Math.cos(a);
   const bottom=.028+.16*smooth(.35,.91,u),top=.579+.04*s-.033*c;
   const f=.44*Math.sin(a*5+t*4.7+1.6*Math.sin(t*4))+.32*Math.cos(a*11-t*3)
      +Math.sin(Math.PI*t)*Math.sin(t*17+5*a-2.7*Math.sin(a*1.5+t*1.9));
   const r=.127+(1-t)*.013+.011*f-.012*t;
   return [s*r+.016*t,bottom+(top-bottom)*t-.012*Math.sin(Math.PI*t),
    c*r*.91+.013*t,.835+.221*f];
  };
  sheet(ink,detail?31:9,detail?19:5,wrap,false);
  sheet(ink,detail?31:9,detail?5:2,(u,t)=>{
   const [x,y,z,k]=wrap(u,1);
   return [x*(1+.013*t),y+.045*t,z*(1+.051*Math.sin(t*Math.PI))+.005*t,k*(.87+.12*Math.sin(t*6))];
  },false);
  sheet(ink,detail?12:5,detail?8:4,(u,t)=>{
   const v=Math.sin(u*Math.PI),f=Math.cos(4*Math.PI*u+t*3);
   return [.03+.102*u+.035*(1-t),.58+.246*t-.014*u,.031+.053*v+.029*(1-t)+.006*f,.844+.11*f];
  },false);
  strand(0x62544a,[[-.058,.818,.009,.005],[-.049,.812,.038,.006],[-.036,.804,.057,.006],[-.027,.802,.061,.007],[.016,.799,.061,.007],[.043,.798,.059,.007],[.048,.816,.043,.006]],detail?9:5);
  if(!detail)return;
  // Folded cloth gathered underneath the elbow.
  for(let i=0;i<4;i++){
   const d=.013*i;
   strand(0xeeeae0,[[-.111+d*.32,.657,.021+d,.004],[-.133+d*.51,.609,.022+d,.026],[-.117+d*.68,.579,.031+d,.021],[-.084+d*.62,.58,.073+d,.016],[-.064+d*.53,.622,.095+d,.002]],7);
  }
  // Silver locks at the temples and a receding hairline.
  const pose=new T.Matrix4().makeRotationFromEuler(new T.Euler(.145,.182,-.021,'YXZ'));
  pose.setPosition(0,.924,.004);transform(pose);
  for(const s of [-1,1]){
   for(let i=0;i<5;i++){
    const p=i*.006;
    strand(i%2?0xcac8bf:0xbebcb4,[[0,.062+p*.34,.035-p,.006],[s*.019,.058+p*.25,.041-p,.007],[s*.036,.045+p*.21,.039-p,.009],[s*.047,.029,.03-p,.009],[s*.053,.008,.015-p,.007],[s*.051,-.011,.005-p,.002]],7);
   }
   strand(0xa19e94,[[s*.006,.009,.053,.0016],[s*.015,.011,.052,.0027],[s*.026,.009,.047,.0025],[s*.037,.005,.034,.0005]],6);
   strand(0xc8bfb2,[[s*.009,-.011,.05,.0005],[s*.019,-.013,.047,.001],[s*.026,-.013,.042,.001],[s*.034,-.009,.036,.0003]],5);
   strand(0xc1b6a6,[[s*.011,-.027,.049,.0005],[s*.017,-.033,.048,.001],[s*.022,-.039,.044,.0004]],5);
   oval(0xcac9c0,s*.023,-.055,.037,.016,.018,.009,-s*.21,7,4);
  }
  transform(null);
 }
 // A pair of aged metal shafts with ring handles, the second partly hidden.
 const keys=group(elder,-.008,.651,.129);keys.rotation.z=.285;
 for(const [x,y,z] of [[-.008,.082,.003],[.008,.066,-.008]]){
  render(keys,new T.TorusGeometry(.012,.0046,5,12),slate,x,y,z).scale.y=1.25;
  rod(keys,slate,[x,y-.017,z],[x,y-.137,z],.0049,6);
  box(keys,slate,x+.007,y-.129,z,.02,.013,.007);
  box(keys,slate,x+.014,y-.129,z,.004,.018,.007);
 }
 const book=group(elder,.07,.526,.097,-.22);book.rotation.z=-.21;
 box(book,brown,0,0,0,.072,.124,.029);
 box(book,beige,-.003,0,0,.069,.117,.02);
 box(book,brass,0,-.042,.014,.064,.003,.003);
 blockBox(Math.sin(pierAngle)*pierRadius,Math.cos(pierAngle)*pierRadius,.934,.812,pierAngle);
 // Paired square piers adjoining the two principal openings.
 for(const a of [-.109,.501]){
  const p=polar(root,a,16.245);
  box(p,plaster,0,2.559,0,.376,3.311,.382);
  box(p,blue,0,1.027,0,.388,.254,.402);
  for(const [y,w,h] of [[4.158,.446,.104],[4.247,.546,.074],[4.356,.607,.154]])
   box(p,dirty,0,y,0,w,h,w*.84);
  blockCircle(Math.sin(a)*16.245,Math.cos(a)*16.245,.217);
 }
 // Horn loudspeaker and its bracket above the front grille.
 const horn=group(root,.94,5.907,16.42,.413);
 rod(root,slate,[.94,5.907,16.06],[.94,5.907,16.47],.044);
 horn.rotation.x=.199;
 for(const [m,z,rt,rb,h] of [[slate,.043,.063,.093,.148],[slate,.233,.235,.054,.25],[dark,.353,.211,.211,.012],[slate,.367,.031,.043,.046]])
  cyl(horn,m,0,0,z,rb,h,rt,16).rotation.x=Math.PI/2;
 // The two tall plants near the statue and the shorter rows on the
 // balustrade share one folded blade geometry with a painted midrib.
 const leaves=palette(0xffffff,null,{side:T.DoubleSide,vertexColors:true});
 const blade=new T.BufferGeometry();
 blade.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-1,.66,.32,0,.81,.32,1,.66,.32,-.55,.752,.75,0,.87,.75,.55,.752,.75,0,.52,1],3));
 blade.setAttribute('color',new T.Float32BufferAttribute([0x35542c,0x42652c,0x81a04a,0x495f2b,0x5f8034,0x8ba048,0x677929,0x45602b].flatMap(c=>new T.Color(c).toArray()),3));
 blade.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,3,3,5,6,4,7,5,5,7,6]);blade.computeVertexNormals();
 function pot(parent,x,y,z,tall=false,size=1){
  const p=group(parent,x,y,z);p.scale.setScalar(size);
  const paint=tall?blue:gateIron;
  cyl(p,paint,0,.157,0,.134,.312,.191,10,true);
  cyl(p,paint,0,.277,0,.195,.052,.202,10,true);
  render(p,new T.CircleGeometry(.186,10),brown,0,.313,0,false).rotation.x=-Math.PI/2;
  const stems=tall?4:1;
  for(let i=0;i<stems;i++){
   const t=i*2.37+.34,r=tall?.044+.118*rng():0,h=tall?.631+.621*rng():.309;
   const u=r*Math.sin(t),v=r*Math.cos(t);
   if(tall)rod(p,brown,[u*.42,.29,v*.51],[u,h,v],.007,4);
   for(let k=0;k<(tall?7:10);k++){
    const l=render(p,blade,leaves,u,h,v,false);
    l.rotation.order='YXZ';l.rotation.y=k*2.4+t;l.rotation.x=tall?.19+rng()*.69:-rng()*.91;
    l.scale.set((tall?.017:.044)*(.72+rng()*.62),.093+rng()*.164,.123+rng()*.183);
   }
  }
 }
 for(const a of [-.245,-.147,.141,.168,.543]){
  const p=polar(root,a,16.551,.9);
  pot(p,0,0,0,true,a>0?.984:.906);
  blockCircle(p.position.x,p.position.z,.178)
 }
 // Handrails on the two approaches, the central rail before the pots.
 for(const a of [-.188,.13,.59,1.35]){
  const p=polar(root,a,0);
  for(const [z,y] of [[16.926,.91],[17.356,.897],[18.746,.183]]){
   cyl(p,steel,0,y+.432,z,.022,.878,.022,8);cyl(p,steel,0,y+.019,z,.055,.039,.055,8);
  }
  for(const h of [1.329,1.779]){
   rod(p,steel,[0,h,16.926],[0,h,17.356],.024);
   rod(p,steel,[0,h,17.356],[0,h-.731,18.746],.024);
  }
  blockBox(Math.sin(a)*17.832,Math.cos(a)*17.832,.071,1.86,a)
 }
 // Along the left flank, ceramic balusters and a row of blue pots
 // lead to the small octagonal wing (1058-09 and 1073-08).
 const balusterGeo=new T.LatheGeometry([[.108,0],[.064,.103],[.096,.167],[.103,.302],[.061,.353],[.051,.468],[.106,.568]].map(([r,h])=>new T.Vector2(r,h)),6);
 const balustradeRadius=17.323;
 for(let i=0;i<3;i++){
  const a=-.851-.346*i,R=balustradeRadius;
  const p=polar(root,a,R*Math.cos(.173),.898);
  const len=2*R*Math.sin(.173);
  box(p,sand,0,.056,0,len+.033,.112,.293);
  box(p,sand,0,.731,0,len+.05,.116,.338);
  blockBox(p.position.x,p.position.z,len+.04,.329,a);
  for(let k=0;k<16;k++){
   const x=(k-7.5)*len/16;
   render(p,balusterGeo,porcelain,x,.108,0);
   cyl(p,gateIron,x,.41,0,.107,.022,.1,6,true);
  }
  for(let k=0;k<11;k++)pot(p,(k-5)*len/11,.788,0,false,.73+rng()*.35);
 }
 // The annex is seen obliquely. Its setback and connecting bay are estimated.
 const annexAngle=-2.103, annexRadius=20.707;
 const annex=polar(root,annexAngle,annexRadius);
 blockCircle(annex.position.x,annex.position.z,3.136);
 const neck=polar(root,annexAngle,16.91);
 blockBox(neck.position.x,neck.position.z,3.186,2.358,annexAngle);
 box(neck,plaster,0,2.083,0,3.156,4.16,2.53);
 box(neck,gateIron,0,4.215,0,3.45,.129,2.719);
 for(const s of [-1,1]){
  box(neck,glass,1.584*s,2.428,0,.033,1.352,1.383);
  box(neck,blue,1.609*s,1.751,0,.126,.074,1.467);
 }
 const oct=(m,y,r,h,rt=r)=>{cyl(annex,m,0,y,0,r,h,rt,8).rotation.y=Math.PI/8};
 oct(rock,.403,3.24,.82);
 oct(plaster,2.502,3.134,3.408);
 for(const [m,y,r,h] of [[dirty,3.781,3.168,.079],[ivory,3.862,3.194,.088],[dirty,3.944,3.247,.086],[ivory,4.047,3.301,.129],[blue,4.206,3.41,.142]])oct(m,y,r,h);
 oct(deep,4.811,3.395,1.083,.552);
 oct(slate,5.376,.644,.101);
 oct(deep,6.132,.785,.371,.049);
 oct(slate,5.956,.781,.068);
 for(let k=0;k<8;k++){
  const a=k*Math.PI/4, frame=polar(annex,a,2.9);
  const edge=polar(annex,a+.125*Math.PI,0);
  rod(edge,gateIron,[0,4.27,3.39],[0,5.352,.542],.023,4);
  cyl(edge,brown,0,5.68,.593,.043,.56,.043,5);
  cyl(edge,plaster,0,2.338,3.08,.159,2.996,.159,10,true);
  cyl(edge,dirty,0,3.776,3.08,.17,.242,.268,10);
  cyl(edge,ivory,0,3.906,3.08,.278,.061,.278,10);
  box(edge,slate,0,3.172,3.246,.061,.198,.118);
  cyl(edge,beige,0,3.2,3.366,.051,.17,.085,6);
  cyl(edge,steel,0,3.319,3.366,.114,.08,.017,6);
  if(k===4)continue;
  if(k===1){
   // Screen, gathered curtains, blue casing and stained stone steps.
   box(frame,blue,0,2.323,.009,1.254,2.541,.064);
   box(frame,slate,0,2.323,.057,1.15,2.449,.051);
   for(let i=0;i<13;i++){
    const x=(i-6)*.078;
    box(frame,i%2===0?dirty:beige,x,2.354,.096,.081,2.186,.022).rotation.y=(i%2===0?1:-1)*.34;
    box(frame,i%2===0?blue:deep,x,3.34,.127,.081,.317,.022).rotation.y=(i%2===0?1:-1)*.38;
   }
   for(const x of [-.54,.54])box(frame,steel,x,2.323,.149,.049,2.417,.071);
   for(const y of [1.126,2.274,3.519])box(frame,steel,0,y,.148,1.121,.06,.071);
   for(let j=0;j<4;j++){
    const h=.802-.191*j,d=.813+.36*j;
    box(frame,rock,0,h/2,d/2,2.468,h,d);
    box(frame,sand,0,h-.022,d-.18,2.496,.049,.367);
   }
   // Block access at the foot of the sealed annex.
   const yaw=annexAngle+a;
   blockBox(annex.position.x+3.944*Math.sin(yaw),annex.position.z+3.944*Math.cos(yaw),2.489,1.925,yaw);
  }else{
   box(frame,glass,0,2.387,.016,1.304,1.207,.036);
   box(frame,blue,0,1.77,.072,1.44,.146,.18);
   render(frame,new T.CircleGeometry(.652,16,0,Math.PI),glass,0,2.99,.034);
   render(frame,new T.TorusGeometry(.647,.036,4,16,Math.PI),slate,0,2.99,.055);
   for(const x of [-.643,-.325,0,.325,.643])box(frame,slate,x,2.387,.055,.034,1.207,.04);
   for(const y of [2.171,2.58,2.99])box(frame,slate,0,y,.055,1.307,.035,.04);
   for(const v of [-.789,0,.789])rod(frame,slate,[0,2.99,.061],[.649*Math.sin(v),2.99+.649*Math.cos(v),.061],.019,4);
  }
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
 const cap=render(root,new T.SphereGeometry(3.631,80,23,0,TAU,0,Math.PI/2),domePaint,0,13.553,0);
 cap.scale.y=.865;
 for(let j=0;j<16;j++){
  const p=polar(root,j*TAU/16,0,13.546);
  const seam=render(p,new T.TorusGeometry(3.64,.022,4,26,Math.PI/2),j%4===0?dirty:porcelain);seam.rotation.y=-Math.PI/2;seam.scale.y=.866;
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
  for(const x of [-.629,0,.629])pot(p,x,1.418,1.205,false,.98);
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
     cyl(face,plaster,k*.256,b+.505,0,.052,.862,.053,7,true);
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
    for(const x of [-.216,0,.216])cyl(f,ivory,x,y-h/2+.285,0,.046,.564,.058,7,true);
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
  scene.add(root);ctx.outskirts=root;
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
    if(lite)n=r<.02?3:Math.max(6,Math.round(n*.75));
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
        const wireSegments=lite?7:12;for(let k=1;k<=wireSegments;k++){
          const t=k/wireSegments, b=prev.clone().lerp(pos,t);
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
        const sides=lite?4:6;for(let i=0;i<sides;i++){
          const r=i*tau/sides+turn,c=Math.cos(r),si=Math.sin(r);
          p.push(x+size*c,h+size*(.24+si*.21),z+size*si*.85);
          uv.push(.5+.5*c,.5+.5*si);idx.push(k,k+1+(i+1)%sides,k+1+i);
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
  scene.add(root);ctx.village=root;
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
    if(lite&&n>10)n=Math.max(9,Math.round(n*.7));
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
    const pane=lite?(p,m,x,y,z,w,h,d)=>sheet(p,m,x,y,z+d*.5,w,h):box;
    box(p,trim,x,y,z,w+.19,h+.19,.084);
    pane(p,glass,x,y,z+.047,w,h,.038);
    box(p,concrete,x,y-h/2-.092,z+.038,w+.29,.088,.24);
    pane(p,trim,x,y,z+.081,.047,h,.031);
    pane(p,trim,x,y+h*.29,z+.081,w,.048,.031);
    if(barred){
      for(let i=1;i<7;i++)pane(p,ironbar,x+w*(i/7-.5),y,z+.108,.019,h,.024);
      pane(p,ironbar,x,y-.075,z+.108,w,.028,.022);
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
    box(g,ivory,0,h/2-.16,0,len,h+.32,.239);
    if(!rail)box(g,marine,0,.098,0,len,.2,.249);
    box(g,blue,0,h-(rail?.028:.079),0,len,rail?.056:.161,.271);
    box(g,rail?marine:concrete,0,h+.027,0,len,.055,.28);
    const n=Math.ceil(len/3.65);
    for(let k=0;k<=n;k++) {
      let x=-len/2+len*k/n;
      box(g,blue,x,.754,0,.305,1.946,.351);
      if(!rail){
        box(g,ivory,x,1.737,0,.376,.114,.407);
        box(g,concrete,x,1.815,0,.27,.069,.316);
      }
    }
    if(rail){
      // Cream-painted wirework, a dipping top rail and a four-petal rosette.
      const span=len/n,strokes=[];
      function stroke(x,y,X,Y,w){
        const f=w*.5/Math.hypot(X-x,Y-y),dx=(y-Y)*f,dy=(X-x)*f;
        strokes.push(x+dx,y+dy,.002,x-dx,y-dy,.002,X+dx,Y+dy,.002,
                     X+dx,Y+dy,.002,x-dx,y-dy,.002,X-dx,Y-dy,.002);
      }
      for(let k=0;k<n;k++){
        const left=-len/2+span*k,point=t=>1.34+.34*(2*t-1)**2;
        let prev=V(left,point(0),0);
        for(let j=1;j<=20;j++){
          const x=left+span*j/20,y=point(j/20);
          if(lite)stroke(prev.x,prev.y,x,y,.018);else tube(g,chalk,prev,V(x,y,0),.009,4);prev=V(x,y,0);
          if(j>=19||j<=1)continue;
          if(lite)stroke(x,.57,x,y+.04,.012);else box(g,chalk,x,(y+.61)*.5,0,.012,y-.53,.016);
          for(const s of [-1,1]){
            const path=[[0,0],[.055,.066],[.058,.089],[.041,.108],[.019,.109],[0,.091]];
            for(let i=1;i<path.length;i++){
              const [a,b]=path[i-1],[c,d]=path[i];
              stroke(x+a*s,y+b+.034,x+c*s,y+d+.034,.01);
            }
          }
          if(j%4===2){
            const petals=lite?24:32;for(let i=0;i<petals;i++){
              const pos=t=>{const a=(t/(petals/2))*pi,r=.026+.113*Math.abs(Math.cos(a*2));
                return [x+Math.sin(a)*r,.97+Math.cos(a)*r]};
              stroke(...pos(i),...pos(i+1),.011);
            }
          }
        }
      }
      const filigree=new T.BufferGeometry();
      filigree.setAttribute('position',new T.Float32BufferAttribute(strokes,3));
      filigree.computeVertexNormals();
      const satin=paint(0xf5f3df);satin.side=T.DoubleSide;
      put(g,filigree,satin,0,0,0).castShadow=false;
    }
  }
  for(const s of [-1,1]) {
    wallRun(s*31.8,-18,s*31.8,31.55);
    wallRun(s*31.8,36.45,s*31.8,55.8);
    wallRun(s*31.8,55.8,s*5.31,55.8,true);
    const x=s*5.31,z=55.8;
    box(root,blue,x,1.18,z,.59,2.39,.606);
    box(root,marine,x,2.356,z,.602,.051,.627);
    box(root,blue,x,2.397,z,.603,.044,.632);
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
        put(g,new T.TorusGeometry(.063,.009,3,lite?8:10),chalk,xx+Math.cos(a)*.088,.918+Math.sin(a)*.088,.018);
      }
    }
  }
  gate(-1);gate(1);
  // The front row turns the corner at the far end. The shorter group on
  // the stage side stands diagonally between the gate and the open hall.
  // Keep these positions independent of the gameplay and scenery seeds.
  const wear=ctx.random(978441);
  const tileWidth=384,tileHeight=272;
  const names=document.createElement('canvas');
  names.width=tileWidth*4;names.height=tileHeight*3;
  const pen=names.getContext('2d');
  const letters=new T.CanvasTexture(names);
  letters.colorSpace=T.SRGBColorSpace;letters.anisotropy=4;
  const sign=paint(0xffffff,letters);
  // Only transcribe unambiguous names. On badly worn panels use the
  // remaining marks and spacing without assigning a name from a guess.
  function inscription(p,id,label,strength){
    const u=id%4,v=Math.floor(id/4);
    pen.save();pen.translate(tileWidth*u,tileHeight*v);
    pen.beginPath();pen.rect(0,0,tileWidth,tileHeight);pen.clip();
    const grad=pen.createLinearGradient(0,0,180,268);
    grad.addColorStop(0,'#c2bfb4');grad.addColorStop(.27,'#dddbd2');
    grad.addColorStop(.66,'#d5d3c8');grad.addColorStop(1,'#b4b0a7');
    pen.fillStyle=grad;pen.fillRect(0,0,tileWidth,tileHeight);
    pen.strokeStyle='#797872';pen.lineWidth=3;
    pen.strokeRect(2,2,tileWidth-4,tileHeight-4);
    for(let i=0;i<4;i++){
      pen.save();pen.translate((i%2)*tileWidth,Math.floor(i/2)*tileHeight);
      pen.rotate(i===0?0:i===1?Math.PI/2:i===2?-Math.PI/2:Math.PI);
      const x=30+wear()*135,f=5+wear()*17;
      pen.beginPath();pen.moveTo(x,0);pen.lineTo(x+8,f);
      pen.lineTo(x+f,0);pen.fillStyle='#faf9f1';pen.fill();pen.stroke();
      pen.lineWidth=1;pen.moveTo(x+8,f);pen.lineTo(x+3,1.4*f);
      pen.lineTo(x+8,2.8*f);pen.stroke();pen.restore();
    }
    pen.textAlign='center';pen.textBaseline='middle';
    const write=(txt,y,c)=>{
      pen.fillStyle='#fffcf1';pen.fillText(txt,194,y+3,347);
      pen.fillStyle=c;pen.fillText(txt,192,y,347);
    };
    pen.globalAlpha=.55+.39*strength;
    pen.font='italic bold 60px "Brush Script MT","Segoe Script",serif';
    write('Apostol',55,'#286183');
    pen.font='bold 60px "Arial Narrow",sans-serif';
    pen.globalAlpha=strength;
    if(label)label.split('/').forEach((line,j)=>write(line,119+64*j,'#8c3937'));
    else for(let i=0;i<43;i++){
      pen.fillStyle=wear()>.4?'#68403c':'#fffdfa';
      pen.fillRect(65+wear()*248,105+wear()*12,3+wear()*9,12+wear()*29);
    }
    for(let i=0;i<2660;i++){
      pen.globalAlpha=.09+wear()*.32;
      pen.fillStyle=wear()<.31?'#968f83':'#fffdf8';
      pen.fillRect(wear()*tileWidth,wear()*tileHeight,wear()*4,wear()*5);
    }
    pen.restore();
    const geo=new T.PlaneGeometry(.523,.368),uv=geo.attributes.uv;
    for(let k=0;k<4;k++)uv.setXY(k,(u+uv.getX(k))/4,(2-v+uv.getY(k))/3);
    const plate=put(p,geo,sign,0,.422,.385);
    plate.rotation.x=-.109;
    plate.castShadow=false;
  }
  const tint=paint(0x57b5e5,plaster),marble=paint(0xf2f0ea,plaster);
  function plinth(x,z,yaw,id,label,strength,profile){
    const p=group(root,x,0,z,yaw);
    blockBox(x,z,.874,.874,yaw);
    cyl(p,marble,0,.394,0,.605,.79,4,.797).rotation.y=pi/4;
    for(const a of [half,-half,pi]){
      const side=group(p,0,.394,0,a);
      const surface=sheet(side,tint,0,0,.387,.616,.776);
      surface.geometry=facadeSheet.clone();
      const pos=surface.geometry.attributes.position;
      for(let i=2;i<4;i++)pos.setX(i,pos.getX(i)*1.26);
      surface.rotation.x=-.109;surface.castShadow=false;
    }
    inscription(p,id,label,strength);
    if(profile==='chipped'){
      box(p,marble,0,.747,.342,.672,.093,.058);
      const stone=new T.IcosahedronGeometry(1);
      for(let j=0;j<33;j++){
        const chip=put(p,stone,j%5?marble:concrete,(j-16)*.0199,.748+wear()*.023,.37);
        chip.scale.set(.014+wear()*.033,.009+wear()*.026,.012+wear()*.018);
        chip.rotation.x=wear()*pi;
      }
    } else if(profile!=='plain'){
      box(p,marble,0,.704,.356,.686,.021,.058);
      box(p,marble,0,.748,.364,.682,.056,.065);
      box(p,marble,0,.782,.379,.695,.022,.078);
    }
    return p;
  }
  const codex=paint(0xa9a7a2,plaster),edges=paint(0xbeb9ae,plaster),
    pewter=paint(0xb9b7ae,null,.66,.07),wood=paint(0x554a42,plaster),
    carved=paint(0xa5a39d,cement);
  function book(p,x,y,z,tilt=0,w=.152,h=.112,turn=0){
    const b=group(p,x,y,z,turn);b.rotation.z=tilt;
    box(b,edges,0,0,0,w-.008,h-.008,.028);
    for(const s of [-1,1])box(b,codex,0,0,.016*s,w,h,.005);
    cyl(b,codex,-w/2+.004,0,0,.0187,h,9).scale.x=.011;
    for(const j of [-1,0,1])box(b,carved,w/2-.004,0,j*.006,.001,h-.011,.001);
  }
  function staff(p,start,end,r=.008,mat=wood){
    tube(p,mat,V(...start),V(...end),r,9);
  }
  function spear(p){
    staff(p,[.064,.001,.127],[.064,.971,.127],.0074);
    cyl(p,pewter,.064,.954,.127,.009,.044,10,1.14);
    const head=new T.OctahedronGeometry(1);
    put(p,head,pewter,.064,1.006,.127).scale.set(.031,.059,.008);
    staff(p,[.064,.967,.135],[.064,1.06,.128],.0017,edges);
  }
  function club(p){
    const b=group(p,-.019,.62,.112);
    b.rotation.z=-.32;b.rotation.x=-.09;
    cyl(b,carved,0,-.137,0,.023,.275,10,.59);
    cyl(b,carved,0,-.27,0,.016,.018,10,1.43);
    const tooth=new T.IcosahedronGeometry(.005);
    for(let i=0;i<108;i++){
      const a=i*2.39996,r=.017+.006*(i/108);
      const nub=put(b,tooth,i%3?carved:codex,r*Math.cos(a),-.06-i*.00193,r*Math.sin(a));
      nub.rotation.set(a,0,.13*i);
      nub.scale.set(1+wear(),.91+wear()*.5,.82+wear());
    }
  }
  function quill(p){
    // Juan's feather angles upward, away from the parchment in his other hand.
    const f=group(p,-.056,.702,.138);
    f.rotation.z=.584;
    const feather=new T.OctahedronGeometry(1);
    put(f,feather,pewter,0,.072,0).scale.set(.019,.085,.004);
    staff(f,[0,-.042,.004],[0,.146,0],.0028,edges);
    for(let k=1;k<=11;k++)for(const s of [-1,1]){
      const t=k/12;
      staff(f,[0,t*.124,.003],[s*.017*Math.sin(pi*t),t*.124+.013,.003],.0013,chalk);
    }
    const scroll=group(p,.053,.44,.116);scroll.rotation.z=.214;
    box(scroll,edges,0,0,0,.116,.154,.011);
    cyl(scroll,pewter,0,.079,0,.014,.128,10).rotation.z=half;
    for(let j=0;j<6;j++)box(scroll,carved,0,.034-j*.016,.0058,.081*.9**(j%3),.002,.001);
    cyl(scroll,carved,-.0645,.079,0,.009,.002,10).rotation.z=half;
  }
  // Heights exclude the pedestal. Hand coordinates are relative to the
  // same unit-height frame as the implements, facing the visitor.
  const limestone=0xe4dbc8,white=0xf1efe7,slate=0x676866;
  const cloth=paint(0xffffff);cloth.vertexColors=true;cloth.side=T.DoubleSide;
  // The two vestments meet at the clavicle. Matias's is gathered into
  // a central clasp. Santiago's passes behind the book.
  function neckpiece(p,matias){
    const c=new T.Color(matias?0x367f9e:0x4595ad),colors=[],idx=[],pos=[];
    for(let i=0;i<=22;i++)for(let j=0;j<=7;j++){
      const n=i*8+j,u=(i-11)/11,t=j/7,l=Math.abs(u),f=Math.sin(t*11+u*2);
      const y=.828-.035*l*l-t*(matias?.028+l*.057:.047+.017*l)+.004*f;
      const z=.048+.041*Math.sin(Math.PI*t*.82)+.006*f-.023*l*l;
      const k=.94+.104*f;
      pos.push(u*.117,y,z);
      colors.push(k*c.r,k*c.g,k*c.b);
      if(i&&j)idx.push(n-8,n-1,n-9,n-8,n,n-1);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    g.setIndex(idx);g.computeVertexNormals();
    put(p,g,cloth,0,0,0);
    if(matias)cyl(p,pewter,0,.806,.093,.009,.007,9).rotation.x=half;
  }
  function apostle(id,x,z,a,label,strength,profile,pose,props){
    const base=plinth(x,z,a,id,label,strength,profile);
    const p=sculpt(base,{weathered:true,y:.792,height:1.776,skin:limestone,
      robe:white,hair:slate,beard:'short',sandals:false,...pose});
    if(props)props(p);
  }
  // 1088-10 and 1058-01. Two different blue mantles and a diamond head
  // of metal rising slightly above the hairline at the gate.
  apostle(0,8.1,53.2,pi+.07,'MATIAS',.44,'rim',{
    height:1.79,faceWidth:.944,cloak:0x367f9e,drape:'both',hairStyle:'bald',hair:0x898580,
    headYaw:.17,headPitch:.022,headTilt:.023,
    elbows:[[-.106,.58,.028],[.129,.583,.04]],
    hands:[[.049,.686,.131],[.078,.738,.136]],grip:[true,true]
  },p=>{spear(p);neckpiece(p,true)});
  apostle(1,11.55,53.2,pi+.044,'SANTIAGO-1',.72,'chipped',{
    cloak:0x4595ad,drape:'both',hairStyle:'bald',beard:'forked',
    headPitch:.086,headTilt:-.051,headYaw:-.035,
    elbows:[[-.137,.617,.031],[.146,.627,.034]],
    hands:[[-.04,.606,.127],[.023,.686,.139]],grip:[true,false]
  },p=>{book(p,.044,.724,.109,-.121);club(p);neckpiece(p,false)});
  // 1088-04 and 1048-08, low-slung book and hand against the chest.
  apostle(2,14.975,53.19,pi+.046,null,.16,'rim',{
    cloak:0x82b8ac,drape:'both',hairStyle:'short',headYaw:.12,headPitch:.123,faceWidth:1.031,
    elbows:[[-.1,.561,.038],[.12,.589,.004]],
    hands:[[-.033,.739,.101],[.123,.45,.128]],fingers:[[.96,.34,.08],[-.06,-.98,-.04]]
  },p=>book(p,.083,.457,.099,.663,.114,.147,.178));
  apostle(3,21.89,53.14,pi+.048,'JUAN/EVANGELISTA',.96,'rim',{
    skin:0xd39870,cloak:0x803735,drape:'both',hair:0x332826,
    hairStyle:'long',beard:'none',soft:true,faceWidth:.937,headPitch:.245,headYaw:-.211,headTilt:.035,
    elbows:[[-.115,.582,.039],[.121,.572,.042]],
    hands:[[-.049,.684,.134],[.048,.521,.132]],grip:[true,true]
  },p=>{
    quill(p);
    // Fold slung beneath the quill and over the writing arm.
    const g=new T.BufferGeometry(),c=new T.Color(0x803735),colors=[],pos=[],idx=[];
    for(let i=0;i<=20;i++)for(let j=0;j<=6;j++){
      const u=i*.1-1,t=j/6,n=i*7+j,f=Math.sin(t*12+u),k=.91+.084*f;
      pos.push(.097*u,.685+.076*u*u-.084*t+.052*u,.103-.056*u*u+.007*f);
      colors.push(c.r*k,c.g*k,c.b*k);
      if(i&&j)idx.push(n-7,n-1,n-8,n-7,n,n-1);
    }
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    g.setIndex(idx);g.computeVertexNormals();
    put(p,g,cloth,0,0,0);
  });
  apostle(4,24.66,53.046,pi+.056,null,.138,'rim',{
    cloak:0x8e9191,drape:'right',hairStyle:'long',beard:'long',hair:0x989592,faceWidth:.974,
    headYaw:-.164,headTilt:.017,headPitch:.19,
    elbows:[[-.11,.574,.058],[.126,.576,.014]],
    hands:[[-.04,.745,.104],[.031,.485,.13]]
  },p=>book(p,.033,.552,.098,-.647,.129,.16));
  apostle(5,27.3,53,pi+.042,null,.084,'plain',{
    cloak:0x7bb6ae,drape:'both',hairStyle:'short',hair:0x413d3c,faceWidth:.952,
    headYaw:-.19,headPitch:.13,elbows:[[-.125,.577,.057],[.116,.56,.026]],
    hands:[[-.085,.483,.121],[.008,.722,.099]]
  });
  apostle(6,29.9,52.99,pi+.122,null,.077,'plain',{
    cloak:0x4487a3,drape:'both',hairStyle:'short',hair:0xc2bcb3,beard:'long',faceWidth:1.061,
    headYaw:.025,headPitch:.073,elbows:[[-.128,.567,.034],[.118,.6,.044]],
    hands:[[-.061,.677,.129],[-.012,.593,.13]],grip:[true,true]
  },p=>staff(p,[-.049,.002,.133],[-.059,.97,.131],.0085,carved));
  // The pair along the side fence is visible from the church steps (1088-07).
  apostle(7,29.64,46.94,-half-.056,null,.106,'plain',{
    cloak:0x727782,drape:'back',hairStyle:'curly',headYaw:-.072,headPitch:.063,faceWidth:1.051,
    elbows:[[-.122,.583,.032],[.115,.574,.015]],
    hands:[[.006,.66,.104],[.076,.675,.147]]
  },p=>book(p,.077,.67,.1,.126,.108,.163,.499));
  apostle(8,29.64,41.14,-half-.083,null,.127,'rim',{
    cloak:0x458e99,drape:'sash',sleeves:[white,white],hairStyle:'bald',hair:0xc7c4b9,beard:'long',
    headYaw:.173,headPitch:.117,elbows:[[-.111,.58,.037],[.124,.613,.045]],
    hands:[[.042,.624,.13],[.082,.759,.125]],grip:[true,true]
  },p=>staff(p,[.065,.014,.123],[.09,.923,.132],.01,edges));
  // 1048-02 / 1048-09. One deep sea-green cloak, then a white beard
  // with a dark diagonal mantle and grey volume tucked under the arm.
  apostle(9,-8.12,53.03,pi-.13,null,.112,'rim',{
    cloak:0x357f77,drape:'both',hairStyle:'long',hair:0x535154,beard:'forked',
    headYaw:-.311,headPitch:.192,headTilt:-.02,
    elbows:[[-.105,.58,.05],[.121,.587,.024]],
    hands:[[-.065,.748,.115],[-.031,.642,.137]],grip:[true,true]
  },p=>staff(p,[-.046,.001,.146],[-.054,1.044,.111],.0094,wood));
  apostle(10,-12.2,49.44,pi-.297,null,.172,'rim',{
    height:1.824,cloak:0x2f5673,drape:'right',hairStyle:'bald',
    hair:0xbab8af,beard:'long',faceWidth:.949,headYaw:-.158,headPitch:.16,headTilt:.03,
    elbows:[[-.109,.576,.023],[.137,.555,.022]],
    hands:[[-.068,.497,.125],[.064,.441,.127]],fingers:[[.96,-.24,.008],[-.96,-.21,.014]]
  },p=>book(p,.066,.513,.1,.05,.131,.141,.343));
  // The slim truss with a radiating cross is beyond the front fence,
  // behind the two blue cloaks. The road to the bridge stays open.
  function streetArch(){
    const x=9.88,z=60.65,g=group(root,x,ground(x,z),z);
    const frame=paint(0x98372c,null,.71,.13);
    for(const s of [-1,1]){
      const a=s*2.1;
      blockBox(x+a,z,.24,.14);
      for(const k of [-1,1])box(g,frame,a+.102*k,1.53,0,.032,3.18,.048);
      for(let j=0;j<9;j++)for(const k of [-1,1]){
        tube(g,chalk,V(a+k*.102,j*.34,0),V(a-k*.102,(j+1)*.34,0),.01,4);
      }
      box(g,frame,0,3.22+s*.157,0,4.72,.042,.049);
      box(g,frame,s*2.34,3.22,0,.041,.327,.049);
      tube(g,chalk,V(a,2.675,0),V(a-.39*s,3.067,0),.016,4);
      box(g,concrete,a,.245,0,.37,.57,.31);
    }
    for(let j=0;j<10;j++){
      const a=-2.34+j*.468;
      tube(g,chalk,V(a,j%2?3.069:3.38,0),V(a+.468,j%2?3.38:3.069,0),.012,4);
      box(g,chalk,a,3.22,0,.014,.309,.025);
    }
    for(let j=-3;j<=3;j++){
      const a=j*.388;
      tube(g,chalk,V(0,3.38,0),V(1.414*Math.sin(a),3.38+1.414*Math.cos(a),0),.011,4);
    }
    put(g,new T.TorusGeometry(1.12,.012,4,28,pi),frame,0,3.38,0);
    put(g,new T.TorusGeometry(.344,.012,4,20),frame,0,3.82,0);
    cyl(g,frame,0,3.841,0,.179,.127,4,.038);
    box(g,chalk,0,4.821,0,.041,.784,.045);
    box(g,chalk,0,4.977,0,.502,.039,.045);
  }
  streetArch();
  // Open upper terrace and yellow fascia in the gap between the rows.
  function terrace(){
    const x=18.53,z=63.4;
    const g=group(root,x,ground(x,z),z);
    const lemon=walls[4],lime=paint(0xe5e7b2,plaster);
    box(g,concrete,0,2.383,2.5,6.42,6.41,5.11);
    box(g,lime,0,1.164,-.05,6.7,3.02,4.7);
    blockBox(x,z+1.33,6.7,7.53);
    for(const s of [-1,1]){
      const a=s*3.142;
      box(g,lime,a,3.973,-2.213,.336,2.777,.366);
      box(g,lime,a,3.973,.087,.336,2.777,.366);
      box(g,lime,a,5.379,-1.063,.46,.493,2.83);
      box(g,lime,a,6.285,-2.213,.29,1.603,.296);
      box(g,lime,a,6.045,-1.017,.233,.196,2.45);
      box(g,lemon,a,2.83,-2.27,.396,.127,.413);
      tube(g,lime,V(a,4.752,-2.213),V(a-s*.55,5.287,-2.213),.139,4);
      for(let j=0;j<10;j++)cyl(g,lime,a,5.819,-2.118+.236*j,.055,.53,6);
    }
    box(g,lime,0,2.624,-1.166,6.857,.302,2.646);
    box(g,lime,0,5.391,-1.126,6.861,.435,2.74);
    box(g,lime,0,6.16,-2.193,6.661,.164,.3);
    box(g,lime,0,5.572,-2.182,6.887,.101,.431);
    box(g,lime,0,6.935,-2.213,1.957,.157,.255);
    for(const a of [-.88,.88])box(g,lime,a,6.552,-2.213,.197,.798,.255);
    for(let i=-12;i<=12;i++){
      const a=i*.231;
      cyl(g,lime,a,5.862,-2.193,.058,.544,6);
      cyl(g,lime,a,5.79,-2.193,.091,.182,6,.637);
      box(g,ironbar,a,3.145,-2.293,.018,.785,.018);
    }
    for(const h of [2.843,3.421,3.5])box(g,ironbar,0,h,-2.293,6.222,.033,.034);
    box(g,roofs[3],0,5.827,2.702,7.05,.139,5.753).rotation.x=.084;
    for(let n=-1;n<=1;n++)windowPane(group(g,n*1.989,0,-.066,pi),0,3.942,0,1.431,1.641,shade,false);
    box(g,ironbar,0,1.13,-2.427,4.35,2.354,.07);
    for(let n=-14;n<=14;n++)box(g,steel,n*.146,1.13,-2.474,.041,2.178,.032);
    box(g,steel,0,1.184,-2.484,4.345,.066,.049);
  }
  terrace();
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
        const wireSegments=lite?5:8;for(let i=1;i<=wireSegments;i++) {
          const t=i/wireSegments,P=last.clone().lerp(now,t);
          P.y-=4*t*(1-t)*sag; P.x+=k*.85;
          tube(root,rubber,prev,P,.014,lite?3:4);prev=P;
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
    const tire=new T.TorusGeometry(.265,.052,lite?5:6,lite?15:18);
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
      const bands=lite?4:5;for(let k=0;k<=bands;k++){
        const t=lite?k/bands:k*.2,d=radius*(.14+t*.86),b=a+t*bend;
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
  // Low curb, narrow planting beds, upright variegated leaves and
  // short cycads behind the figures (1088-10, 1048-05).
  const turf=paint(0xd3c59a,texture('grass',5,1)),bark=paint(0x705137,cement);
  for(const [x,w,z] of [[10.91,10.412,54.323],[26.159,10.813,54.288],[-18.759,24.954,54.258]]){
    const strip=put(root,new T.PlaneGeometry(w,2.537),turf,x,.011,z);
    strip.rotation.x=-half;strip.castShadow=false;
    const n=Math.ceil(w/.73);
    for(let i=0;i<n;i++)box(root,i%3?footing:concrete,x-w*.5+(i+.5)*w/n,.023,z-1.28,w/n-.007,.073,.098);
  }
  const plantingStone=new T.IcosahedronGeometry(1);
  function leaves(x,z,s,lean){
    const g=group(root,x,0,z);
    g.scale.setScalar(s);
    const cycad=lean!==null,base=cycad?1.208:.24,spread=cycad?.817:.698;
    if(cycad){
      blockCircle(x,z,.12*s);
      tube(g,bark,V(0,0,0),V(lean,base,0),.104,8);
      for(let j=0;j<9;j++){
        const t=(j+.5)/9;
        cyl(g,bark,t*lean,t*base,0,.119,.084,8,.71).rotation.z=-lean/base;
      }
    }
    const colors=[],pos=[],idx=[];
    // Uneven, hand-laid stones set into the soil around the root ball.
    for(let i=0;i<12;i++){
      const a=i*pi/6,r=.331+wear()*.047;
      const rock=put(g,plantingStone,i%2?concrete:footing,r*Math.sin(a),.042,r*Math.cos(a));
      rock.scale.set(.08+wear()*.046,.048+wear()*.044,.061+wear()*.024);
      rock.rotation.y=a;
    }
    for(let i=0;i<114;i++){
      const a=wear()*pi*2,r=.135+.65*wear(),v=pos.length/3;
      const x=r*Math.sin(a),z=r*Math.cos(a),l=.054+.188*wear(),w=.008+wear()*.015;
      const c=new T.Color(i%4?0x82874c:0xb9ab63);
      pos.push(x+w,.01,z-w,x-w,.01,z+w,x+.064*Math.sin(a),l,z+.075*Math.cos(a));
      colors.push(.58*c.r,.58*c.g,.58*c.b,.54*c.r,.54*c.g,.54*c.b,c.r*1.26,c.g*1.26,c.b*1.26);
      idx.push(v,v+1,v+2);
    }
    for(let j=0;j<17;j++){
      const a=j*2.4+wear()*.43,d=j/17,tx=Math.sin(a),tz=Math.cos(a);
      const h=cycad?.2+.398*d:2.023-d*.658,reach=spread*(.13+d*.94),drop=cycad?.73*d:.142+d*d*1.116;
      const c=new T.Color(cycad?(j%6===0?0xa1732e:0x667334):(j%3?0x85984e:0xd9d364));
      const bands=lite?5:7;for(let i=0;i<=bands;i++){
        const t=i/bands,r=reach*t,y=base+h*Math.sin(t*half)-drop*t*t*t;
        const w=Math.sin((.14+.86*t)*pi)*(cycad?.102:.055);
        const b=pos.length/3;
        for(let edge=-1;edge<=1;edge++){
          const k=(edge===0?1.28:.768)*(.54+t*.65);
          colors.push(c.r*k,c.g*k,c.b*k);
          const tip=edge&&cycad?.044:0;
          pos.push((lean||0)+tx*(r+tip)+w*edge*tz,y+(edge?-.36*w:.015),tz*(r+tip)-w*edge*tx);
        }
        if(i)for(let m=b;m<b+2;m++)idx.push(m-3,m,m-2,m-2,m,m+1);
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    geo.setIndex(idx);geo.computeVertexNormals();
    put(g,geo,greens,0,0,0);
    if(!cycad)cyl(g,bark,0,.205,0,.077,.409,7);
  }
  leaves(10.76,54.44,.935,.042);
  leaves(12.242,54.41,1.015,null);
  leaves(9.45,54.616,.679,null);
  leaves(13.48,54.061,.787,-.11);
  leaves(21.36,54.456,.931,.084);
  leaves(23.667,54.3,1.12,.657);
  leaves(27.712,54.613,.831,-.114);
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
      if(lite&&sections===3&&i===points.length-1&&r<.036){
        const k=b.p.length/3;
        vertex(b,p,p.clone().sub(points[i-1]).normalize(),tint,.5,t*.37+p.distanceTo(points[i-1])*.37);
        for(let j=0;j<sections;j++)b.ix.push(k-4+j,k-3+j,k);
        break;
      }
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
      if(lite)stem([br0,br1,br3],[rad*(.58-.21*t),rad*.32,rad*.065],5,tint);else stem([br0,br1,br2,br3],[rad*(.58-.21*t),rad*.32,rad*.16,rad*.065],5,tint);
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
      const frondBands=lite?5:7;
      for(let i=0;i<=frondBands;i++){
        const s=i/frondBands,pos=base.clone().add(dir(theta,s*r*.86,s*tip+3.72*s*(1-s)));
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
    if(handheld&&near)cell+=(z<0?'back':z>72?'approach':'court');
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
  // The gray marble is laid in long interlocking herringbone courses.
  if(ctx.sanctuaryFloor){
    const mat=ctx.sanctuaryFloor;
    const marble=mat.map.image;
    const field=brush(1024,1024,(g,w,h)=>{
      g.fillStyle='#727a81';g.fillRect(0,0,w,h);
      for(let x=-1;x<12;x++)for(let y=-1;y<12;y++){
        const phase=(x+y+4)%4;
        if(phase===1||phase===3)continue;
        const vertical=phase===2;
        const a=w/12,dx=x*a,dy=y*a;
        g.save();g.translate(dx,dy);
        if(vertical){g.translate(a,0);g.rotate(pi*.5)}
        g.beginPath();g.rect(.51,.51,2*a-1,a-1);g.clip();
        const value=99+rand()*88;
        g.fillStyle='rgb('+value+','+(value+3)+','+(value+8)+')';g.fillRect(0,0,2*a,a);
        g.globalAlpha=.32;g.drawImage(marble,rand()*640,rand()*822,315,153,0,0,2*a,a);
        // Narrow, irregular veins cross the long cuts in the stone.
        for(let i=0;i<27;i++){
          const u=rand()*a*1.5-a*.3,t=rand()*a*.6;
          g.strokeStyle=i%4?'#3c4c57':'#fffefa';g.lineWidth=.35+rand()*1.7;g.globalAlpha=.023+rand()*.09;
          g.beginPath();g.moveTo(u,0);
          for(let k=1;k<=16;k++)g.lineTo(u+t*k/16+Math.sin(k*.85)*1.2+rand()*3,k*a/16);
          g.stroke();
        }
        g.restore();
      }
    });
    field.wrapS=field.wrapT=T.RepeatWrapping;field.anisotropy=8;
    mat.map=field;mat.color.set(0xfffaf2);mat.roughness=.32;
    // Broad, blurred reflections of the eleven openings. Project a single
    // reflected ray onto the polygonal nave without a second render pass.
    mat.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec3 floorPt;\n'+shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n floorPt=(modelMatrix*vec4(position,1.)).xyz;');
      shader.fragmentShader='varying vec3 floorPt;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 look=floorPt-cameraPosition;
        vec2 through=normalize(look.xz+vec2(.00001));
        float along=dot(through,floorPt.xz);
        float rayLength=sqrt(max(0.,along*along+252.-dot(floorPt.xz,floorPt.xz)))-along;
        vec2 hit=floorPt.xz+rayLength*through;
        float sector=atan(hit.x,hit.y)*2.54648;
        float dx=abs(fract(sector+.5)-.5)*6.25;
        float dy=abs(look.y)*rayLength/max(.01,length(look.xz));
        float blur=.06+.062*rayLength;
        float windows=1.-smoothstep(5.25,5.4,abs(sector));
        float beam=(1.-smoothstep(1.5-blur,1.5+blur,dx))*(1.-smoothstep(3.05-blur,3.05+blur,dy));
        float arc=1.-smoothstep(1.0-blur,1.0+blur,length(vec2(dx*.69,(dy-3.94)*1.26)));
        float f=1.-abs(look.y)/max(.01,length(look));
        outgoingLight+=windows*f*f*(.41+diffuseColor.r)*(.32*beam*vec3(.91,1.,1.07)+.14*arc*vec3(.87,1.,.64));
        #include <opaque_fragment>`);
    };
  }
  const masonry=surface(0xffffff,brush(1024,640,(g,w,h)=>{
    g.fillStyle='#aa9b83';g.fillRect(0,0,w,h);
    for(let y=0;y<20;y++)for(let x=0;x<32;x++){
      const v=162+rand()*36,sh=rand()*8;
      g.fillStyle='rgb('+v+','+(v-14-sh)+','+(v-40-sh)+')';g.fillRect(x*32,y*32,31.6,31.6);
      g.globalAlpha=.16;g.drawImage(texture('marble').image,rand()*825,rand()*820,152,146,x*32,y*32,31.6,31.6);g.globalAlpha=1;
    }
    const shadow=g.createRadialGradient(w/2,h*.48,80,w/2,h*.48,w*.58);
    shadow.addColorStop(0,'rgba(255,217,121,.08)');shadow.addColorStop(.86,'rgba(63,35,13,.11)');shadow.addColorStop(1,'rgba(39,23,11,.3)');
    g.fillStyle=shadow;g.fillRect(0,0,w,h);
    for(let i=0;i<21000;i++){
      g.fillStyle=rand()<.5?'rgba(255,250,233,.082)':'rgba(60,52,30,.085)';
      g.fillRect(rand()*w,rand()*h,rand()*4,rand()*3);
    }
  }),.33);
  const cloudMap=brush(512,512,(g,w,h)=>{
    const sky=g.createLinearGradient(0,0,0,h);
    sky.addColorStop(0,'#277ab9');sky.addColorStop(.31,'#4fb7e3');sky.addColorStop(.88,'#1e5b86');sky.addColorStop(1,'#124974');
    g.fillStyle=sky;g.fillRect(0,0,w,h);
    const wisp=document.createElement('canvas');wisp.width=96;wisp.height=96;
    const p=wisp.getContext('2d'),haze=p.createRadialGradient(48,48,0,48,48,48);
    haze.addColorStop(0,'rgba(241,253,255,.133)');haze.addColorStop(.6,'rgba(233,254,255,.057)');haze.addColorStop(1,'rgba(243,255,255,0)');
    p.fillStyle=haze;p.fillRect(0,0,96,96);
    for(let k=0;k<48;k++){
      const x=rand()*w,y=rand()*h;
      for(let j=0;j<42;j++){
        g.drawImage(wisp,x+rand()*120-80,y+rand()*64-48,rand()*48+22,rand()*28+21);
      }
    }
  });
  const sky=surface(0xffffff,cloudMap);
  sky.emissiveMap=cloudMap;sky.emissive=new T.Color(0x6baad2);

  // Circular nave and painted canopy over the central crossing.
  const panels=brush(256,256,(g,w,h)=>{
    g.fillStyle='#c8c4bc';g.fillRect(0,0,w,h);
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){
      const c=229+12*rand();g.fillStyle='rgb('+c+','+c+','+(c-2)+')';g.fillRect(i*64,j*64,63,63);
    }
  });
  panels.wrapS=panels.wrapT=T.RepeatWrapping;panels.repeat.set(13,13);
  const overhead=surface(0xfffefa,panels,.57);
  const ceiling=add(root,new T.RingGeometry(2.27,16.05,96),overhead,0,7.045,0);
  ceiling.rotation.x=pi/2;
  for(const r of [15.65]){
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
  for(let s of [-1,1])for(let a=0;a<2;a++)for(let y of [6.605,6.91])box(root,dark,a?0:s*4.826,y,a?s*4.826:0,a?9.676:.06,.051,a?.06:9.676);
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
    g.scale.setScalar(1.24);
    for(let i=0;i<3;i++)cyl(g,silver,0,-.26-.044*i,-.076,.014,.024,7).rotation.x=pi/2;
    cyl(g,glaze,0,0,.014,.081,.217,16).rotation.x=pi/2;
    for(let i=0;i<3;i++){
      const t=i*tau/3;egg(g,blue,.112*Math.cos(t),.112*Math.sin(t),.121,.123,.052,.019).rotation.z=t+.27;
    }
    for(const r of [.24,.214,.179,.144,.112])add(g,new T.TorusGeometry(r,.006,4,24),silver,0,0,.173);
    for(let k=0;k<16;k++)rod(g,silver,vec(0,0,.191),vec(.24*Math.cos(k*pi/8),.24*Math.sin(k*pi/8),.17),.0034,4);
    egg(g,glaze,0,0,.187,.066,.066,.02);
  }
  function column(x,z,top,r,flared=false){
    const h=top-floor;
    if(!flared)cyl(root,ivory,x,floor+h/2,z,r,h,24);
    cyl(root,blue,x,floor+.085,z,r+.019,.17,24);
    if(flared){
      box(root,blue,x,floor+.065,z,1.24,.13,1.24);
      profile(root,glaze,x,floor,z,[[r+.12,.123],[r+.13,.19],[r+.05,.24],[r,.27],[r+.024,h*.52],[r,h-.68],[r+.05,h-.44],[r+.17,h-.16],[r+.2,h-.11],[r+.18,h-.04],[r+.12,h]],28);
      cyl(root,blue,x,top-.037,z,r+.15,.073,28);
    }
    if(flared){
      profile(root,glaze,x,top-.24,z,[[r+.18,.048],[r+.229,.068],[r+.25,.111],[r+.25,.18],[r+.227,.221]],32);
      cyl(root,blue,x,top-.012,z,r+.211,.067,28);
      for(let h of [.20,.235])cyl(root,blue,x,floor+h,z,r+.129,.033,28);
    }else{
      cyl(root,glaze,x,top-.069,z,r+.017,.137,24);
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
  for(const s of [-1,1]){
    column(s*3.43,10.42,4.94,.465,true);
    fan(3.43*s-s*.41,4.06,10.73,-s*.99);
  }
  box(root,glaze,0,5.12,11.4,14.5,.43,4.9);
  for(const y of [4.92,5.3])box(root,blue,0,y,8.924,14.55,.066,.12);
  for(const y of [5.37,6.47])box(root,blue,0,y,9.04,14.41,.07,.085);
  for(let i=0;i<=64;i++)box(root,blue,i*.224-7.17,5.91,9.04,.024,1.09,.026);
  for(let s of [-1,1]){
    box(root,glaze,0,4.816,11.44+s*1.94,13.88,.197,.155);
    box(root,blue,0,4.722,11.44+s*1.94,13.9,.043,.174);
    box(root,blue,0,4.892,11.44+s*1.837,13.9,.022,.087);
    box(root,glaze,s*6.86,4.816,11.44,.141,.197,3.91);
    box(root,blue,s*6.86,4.722,11.44,.164,.043,3.91);
  }
  for(let i=-3;i<=3;i++)for(let z of [10.07,12.88]){
    cyl(root,silver,i*2,4.889,z,.099,.031,14);
    cyl(root,lamp,i*2,4.872,z,.075,.012,14);
  }
  const label=surface(0xffffff,brush(256,160,(g,w,h)=>{
    g.fillStyle='#f9f8ee';g.fillRect(0,0,w,h);g.fillStyle='#242838';
    g.textAlign='center';g.font='bold 38px serif';g.fillText('DONATION',128,67);g.fillText('BOX',128,111);
  }));
  for(const s of [-1,1]){
    const x=3.43*s,z=11.36;
    for(const dx of [-.29,.29])for(const dz of [-.173,.173])cyl(root,silver,x+dx,1.2,z+dz,.013,.6,5);
    box(root,glaze,x,1.67,z,.626,.407,.399);
    box(root,silver,x,1.88,z,.644,.026,.405);
    box(root,dark,x,1.896,z,.193,.007,.024);
    box(root,silver,x,1.865,z+.208,.047,.104,.021);
    box(root,aged,x,1.828,z+.226,.038,.043,.018);
    for(const dx of [-.29,.29])rod(root,silver,vec(x+dx,1.17,z+.177),vec(x+dx*.61,1.47,z+.177),.01);
    if(s<0)for(let i=0;i<4;i++){
      const coil=add(root,new T.TorusGeometry(.165,.012,5,23),crimson,x,1.907+.017*i,z+.005*i);coil.rotation.x=pi*.5;coil.scale.y=.58;
    }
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
  // A shallow blue-edged vault rises above the tiled sanctuary.
  {
    const face=new T.Shape();face.moveTo(-4.87,6.12);face.lineTo(-3.42,6.12);
    face.bezierCurveTo(-2.85,7.35,2.85,7.35,3.42,6.12);
    face.lineTo(4.87,6.12);face.lineTo(4.87,7.06);face.lineTo(-4.87,7.06);face.closePath();
    add(altar,new T.ExtrudeGeometry(face,{depth:.209,bevelEnabled:false}),ivory,0,0,-.069);
    const arch=new T.CubicBezierCurve3(vec(-3.42,6.12,.14),vec(-2.85,7.35,.14),vec(2.85,7.35,.14),vec(3.42,6.12,.14));
    add(altar,new T.TubeGeometry(arch,24,.034,6,false),blue,0,0,0);
    const recess=brush(512,88,(g,w,h)=>{
      const tint=g.createLinearGradient(0,0,0,h);
      tint.addColorStop(0,'#143344');tint.addColorStop(.6,'#35566a');tint.addColorStop(1,'#537080');
      g.fillStyle=tint;g.fillRect(0,0,w,h);
      g.translate(w/2,h*.58);g.scale(1,.71);
      const shade=g.createRadialGradient(0,0,5,0,0,70);
      shade.addColorStop(0,'#030e19df');shade.addColorStop(.58,'#030e198f');shade.addColorStop(1,'#030e1900');
      g.fillStyle=shade;g.fillRect(-78,-85,156,170);
    });
    box(altar,surface(0xffffff,recess),0,6.571,-.058,6.849,.9,.026);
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
  // Sculpt the carved corpus on the cross and the recumbent figure in
  // the glazed shrine. The latter has folded arms and a shroud.
  const fleshTint=0x9f6248, flesh=surface(fleshTint,null,.48);
  const burgundy=surface(0x831022,null,.45), gilt=surface(0xf6c255,null,.27,.39);
  const oldGold=surface(0xb67a2a,null,.36,.32), paleGold=surface(0xffdea0,null,.28,.21);
  const moor=surface(0x492a20), iron=surface(0x302023,null,.41,.31);
  function carving(g,m,levels,n=18,ripple=0,torso=false){
    const v=[],indices=[];
    for(const [i,[y,rx,rz,x=0,z=0]] of levels.entries())for(let j=0;j<n;j++){
      const a=j*tau/n,d=1+ripple*(Math.sin(10*a+y*5)+.33*Math.sin(17*a-y*6));
      const u=rx*Math.sin(a)*d;
      // Model the pectoral and rib plane continuously, without separate joints.
      let depth=rz*Math.cos(a)*d;
      if(torso&&depth>0){
        const dome=Math.exp(-(((Math.abs(u)-.071)/.062)**2)-(((y-.329)/.063)**2));
        const ribs=Math.exp(-(((Math.abs(u)-.054)/.044)**2)-(((y-.18)/.087)**2));
        depth+=Math.pow(Math.cos(a),.4)*(.019*dome+.0043*Math.cos(115*y-34*Math.abs(u))*ribs);
      }
      v.push(x+u,y,z+depth);
      const k=i*n+j,next=i*n+(j+1)%n;
      if(i)indices.push(k-n,next-n,k,k,next-n,next);
    }
    const geometry=new T.BufferGeometry();geometry.setIndex(indices);
    geometry.setAttribute('position',new T.Float32BufferAttribute(v,3));geometry.computeVertexNormals();
    return add(g,geometry,m,0,0,0);
  }
  function sinew(g,u,v,r,ratios){
    const d=v.clone().sub(u),o=profile(g,flesh,u.x,u.y,u.z,ratios.map(([t,w])=>[r*w,d.length()*t]),10);
    o.quaternion.setFromUnitVectors(vec(0,1,0),d.normalize());
  }
  function corpus(g,lying){
    const lift=lying?.01:0;
    carving(g,flesh,[
      [-.169,.098,.064,.001,.148],[-.135,.119,.083,.006,.143],
      [-.061,.105,.075,.012,.139],[.036,.092,.073,.009,.132],
      [.115,.099,.08,.006,.133],[.144,.106,.084,.006,.132],[.172,.113,.086,.005,.132],
      [.197,.124,.088,.004,.132],[.221,.135,.093,.003,.132],[.248,.142,.098,.003,.132],[.275,.149,.098,.003,.132],[.312,.155,.096,.003,.133],
      [.344,.157,.091,.002,.138],[.394,.163,.086,0,.135],
      [.43,.14,.07,0,.134],[.46,.069,.048,-.004,.144],[.507,.046,.04,-.011,.154]
    ],30,0,true);
    for(const s of [-1,1]){
      const shoulder=vec(s*.133,.398,.13),elbow=lying?vec(s*.183,.115,.154):vec(s*.414,.449,.114);
      const wrist=lying?vec(s*.066,.086+s*.035,.228):vec(s*.635,.55,.073);
      const palm=lying?vec(s*.02,.089+s*.039,.231):vec(s*.678,.559,.071);
      egg(g,flesh,s*.141,.397,.129,.056,.046,.051);
      sinew(g,shoulder,elbow,.049,[[0,.94],[.24,1],[.52,.934],[.85,.669],[1,.71]]);
      egg(g,flesh,...elbow.toArray(),.032,.033,.03);
      sinew(g,elbow,wrist,.04,[[0,.76],[.21,1],[.4,.92],[.71,.704],[1,.545]]);
      egg(g,flesh,...palm.toArray(),.05,.031,.02).rotation.z=s*(lying?-.17:.19);
      for(let i=0;i<4;i++){
        const d=(i-1.5)*.0125;
        const a=vec(palm.x+s*(lying?-.024:.024),palm.y+d,palm.z);
        const b=vec(a.x+s*(lying?-.048:.055)*(1-.11*Math.abs(i-2)),a.y+(lying?.009:.018)+.17*d,palm.z-.006);
        rod(g,flesh,a,b,.0079,6,.83);egg(g,flesh,...b.toArray(),.0065,.0065,.0065);
      }
      rod(g,flesh,palm.clone().add(vec(0,.017,0)),palm.clone().add(vec(s*(lying?-.024:.022),.057,.004)),.012,7,.65);
      if(!lying)cyl(g,iron,palm.x,palm.y,palm.z+.022,.012,.023,8).rotation.x=pi*.5;
      const hip=vec(s*.066,-.173,.143),knee=vec(s*.047+.021,-.463,.156+(lying?0:.061+s*.017));
      const ankle=lying?vec(s*.04,-.781,.127):vec(-.009+s*.014,-.782,.092+s*.024);
      sinew(g,hip,knee,.071,[[0,1.04],[.32,1.01],[.72,.783],[.958,.608],[1,.613]]);
      egg(g,flesh,...knee.toArray(),.045,.048,.047);
      sinew(g,knee,ankle,.055,[[0,.8],[.18,.937],[.35,1],[.71,.627],[.93,.455],[1,.478]]);
      const foot=group(g,...ankle.toArray(),s*(lying?.17:.083));
      foot.rotation.x=lying?.16:.796;
      egg(foot,flesh,0,-.005,.018,.034,.036,.061);
      egg(foot,flesh,0,-.021,.083,.04,.024,.055);
      for(let i=0;i<5;i++)egg(foot,flesh,s*(-.026+.014*i),-.024,.133-i*.004,.0093-i*.00083,.011,.019-i*.001);
      if(!lying&&s>0)cyl(foot,iron,0,-.001,.072,.011,.023,8);
    }
    const head=group(g,lying?-.013:-.038,.536+lift,lying?.141:.198);
    head.rotation.set(lying?.12:.48,lying?-.24:-.21,lying?.034:.34);
    sculptHead(head,{x:0,y:0,z:0,height:1.536,skin:fleshTint,hair:0x301c19,hairStyle:'long',beard:'short',closed:true});
    if(!lying){
      for(let k=0;k<3;k++){
        const crown=add(head,new T.TorusGeometry(.097,.004,5,24),moor,0,.041+k*.006,0);
        crown.rotation.set(pi/2+.073*k,0,.26*k);crown.scale.y=1.12;
      }
      for(let k=0;k<16;k++){
        const a=k*tau/16;
        rod(head,moor,vec(.095*Math.sin(a),.047,.107*Math.cos(a)),vec(.109*Math.sin(a-.1),.047+.016*(k%2?1:-1),.123*Math.cos(a-.1)),.0035,4,.01);
      }
    }
    if(lying){
      // Dark embroidered funeral cover across the lower half of the image.
      carving(g,burgundy,[[-.765,.037,.05,0,.13],[-.742,.119,.084,0,.13],[-.524,.139,.108,0,.138],[-.179,.145,.119,0,.139],[-.036,.129,.105,.005,.147],[-.017,.108,.082,.003,.141]],40,.057);
      for(let y of [-.726,-.701,-.052])carving(g,aged,[[y,.127,y<-.5?.093:.108,0,y<-.5?.13:.145],[y+.011,.126,y<-.5?.093:.108,0,y<-.5?.13:.145]],40,.052);
      for(let j=0;j<5;j++){
        const q=group(g,0,-.127-.119*j,.254-j*.005);
        for(let k=0;k<4;k++)egg(q,gilt,.018*Math.sin(k*pi*.5),.021*Math.cos(k*pi*.5),-.007,.011,.018,.014).rotation.z=-k*pi*.5;
      }
    }else{
      // The short crimson skirt in 01054jf-02 is edged and patterned in gold.
      carving(g,burgundy,[[-.257,.137,.112,0,.15],[-.228,.143,.106,0,.148],[-.153,.135,.115,.003,.142],[-.067,.124,.096,.006,.14],[-.037,.115,.082,.01,.137]],40,.052);
      for(const y of [-.251,-.057,-.036]){
        const lo=y<-.2;
        carving(g,lo?oldGold:gilt,[[y,lo?.145:.124,lo?.114:.099,.005,.15],[y+.012,lo?.146:.123,lo?.114:.099,.005,.15]],40,.044);
      }
      for(let k=-3;k<=3;k++){
        const rot=k*.397;
        const motif=group(g,.143*Math.sin(rot),-.132+.025*(k%2),.15+.112*Math.cos(rot),rot);
        for(let i=0;i<4;i++){
          const a=i*pi*.5;
          egg(motif,oldGold,.014*Math.sin(a),.022*Math.cos(a),0,.008,.017,.005).rotation.z=-a;
        }
        egg(motif,paleGold,0,0,.006,.011,.011,.005);
      }
      egg(g,gilt,.084,-.043,.227,.039,.026,.014).rotation.z=-.29;
      rod(g,oldGold,vec(.098,-.046,.231),vec(.147,-.172,.206),.014,8,.641);
    }
  }
  const cross=group(altar,0,4.54,.208);
  box(cross,rosewood,0,-.149,0,.132,1.67,.082);
  box(cross,rosewood,0,.564,0,1.61,.121,.086);
  carving(cross,moor,[[-1.291,.094,.053,0,-.011],[-1.173,.207,.081,-.011,-.002],[-1.002,.353,.092,0,-.003],[-.943,.326,.101,.014,.013],[-.904,.204,.107,.007,.005],[-.882,.063,.114,-.031,.003],[-.873,.003,.003,-.027,.023]],16,.065);
  corpus(cross,false);
  // White dove facing the nave. Layer the short coverts over the primaries.
  sculptFather(altar);
  const dove=group(altar,0,6.003,.24);
  dove.scale.set(.757,.808,.808);
  const feather=surface(0xfffdf6,null,.35);feather.emissive.set(0x6a6759);
  for(let s of [-1,1]){
    egg(dove,glaze,s*.18,-.009,-.025,.157,.117,.052).rotation.z=s*.322;
    for(let i=0;i<9;i++){
      const d=(8-i)*.024;
      const joint=vec(s*(.144+d),.027-d*.286,-.026),tip=vec(s*(.164+1.89*d),-.15+d*2.06,.004);
      const v=tip.clone().sub(joint),center=tip.clone().lerp(joint,.55);
      egg(dove,i%2?feather:glaze,...center.toArray(),.035,v.length()*.63,.024).quaternion.setFromUnitVectors(vec(0,1,0),v.normalize());
    }
    for(let j=0;j<6;j++)egg(dove,feather,s*(.123+.045*j),-.026+.007*j*j,.031,.046,.098,.023).rotation.z=-s*(.21+.121*j);
  }
  for(let i=-3;i<=3;i++)egg(dove,feather,i*.031,-.225,-.01,.043,.142,.031).rotation.z=i*.168;
  egg(dove,feather,0,-.042,.047,.141,.195,.109);
  egg(dove,feather,0,.086,.125,.091,.092,.097);
  for(let s of [-1,1])egg(dove,moor,s*.054,.101,.202,.009,.009,.008);
  rod(dove,paleGold,vec(0,.066,.201),vec(0,.043,.259),.026,7,.017);
  // Veiled tabernacle with a low arched crown, relief door and gilded jambs.
  const cabinet=group(altar,0,2.777,.303);
  box(cabinet,gilt,0,.182,0,.414,.361,.346);
  box(cabinet,oldGold,0,.179,.174,.281,.274,.015);
  egg(cabinet,gilt,0,.34,0,.203,.149,.17);
  box(cabinet,aged,0,.008,.01,.513,.058,.42);
  box(cabinet,paleGold,0,.032,.01,.478,.025,.371);
  for(let s of [-1,1]){
    profile(cabinet,gilt,s*.151,0,.183,[[.033,.047],[.033,.073],[.021,.092],[.018,.265],[.031,.297],[.027,.321]],9);
    box(cabinet,paleGold,0,.192+s*.119,.188,.251,.012,.013);
  }
  egg(cabinet,paleGold,0,.201,.193,.041,.041,.008);
  for(let k=0;k<12;k++){
    const a=k*pi/6;
    rod(cabinet,gilt,vec(.047*Math.sin(a),.201+.047*Math.cos(a),.194),vec(.091*Math.sin(a),.201+.091*Math.cos(a),.194),.005,4,.18);
  }
  const band=add(cabinet,new T.TorusGeometry(.146,.013,6,18,pi),paleGold,0,.322,.139);band.scale.y=.728;
  // Pleats run round all four corners and flare slightly at the hem.
  function cloth(p,x,z,w,d,y0,y1,hem,pleat){
    const g=group(p,x,0,z);
    box(g,glaze,0,y1-.024,0,w,.048,d);
    for(let i=0;i<4;i++){
      const width=i%2?d:w,depth=i%2?w:d,n=4*Math.ceil(width*8),side=group(g,0,0,0,i*pi*.5);
      const v=[],index=[],colors=[];
      for(let j=0;j<6;j++){
        const t=[0,.003,.49,.83,.832,1][j];
        for(let k=0;k<=n;k++){
          const u=k/n,vary=Math.sin(1.57*k+t)*.69+.31*Math.sin(3.85*k-t*1.92),lift=t*t*pleat;
          const xx=(width+2*lift)*(u-.5);
          const zz=depth*.5+lift+Math.sin(u*pi)*pleat*(.17+.83*t)*vary;
          const yy=y1-(y1-y0)*t+pleat*t*t*(.32*Math.sin(14*u)+.24*Math.sin(28*u+1));
          v.push(xx,yy,zz);
          const a=(1-.075*t)+Math.sin(u*pi)*vary*.075;
          const c=new T.Color(j>3?hem:0xfffcf8);colors.push(a*c.r,a*c.g,a*c.b);
          const q=j*(n+1)+k;
          if(k&&j)index.push(q-1,q,q-1-n,q-1,q-1-n,q-2-n);
        }
      }
      const geo=new T.BufferGeometry();geo.setIndex(index);
      geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      geo.computeVertexNormals();add(side,geo,linen,0,0,0);
    }
  }
  const linen=surface(0xffffff,null,.84);linen.vertexColors=true;linen.side=T.DoubleSide;
  box(altar,ivory,0,1.908,1.596,3.199,1.045,1.17);
  cloth(altar,0,1.596,3.314,1.317,1.415,2.466,0xf1eee4,.025);
  // Candle stands and a low dark vase of red and yellow flowers.
  for(let s of [-1,1]){
    const holder=group(altar,s*1.743,1.38,1.781);
    profile(holder,gilt,0,0,0,[[.113,0],[.115,.025],[.078,.047],[.024,.088],[.013,.259],[.023,.278],[.012,.314],[.012,.98],[.045,1.072],[.069,1.1],[.069,1.123]],10);
    for(let j=0;j<3;j++)add(holder,new T.TorusGeometry(.046,.008,4,14),aged,s*.048,.37+j*.203,0);
    cyl(holder,glaze,0,1.21,0,.045,.214,12);
    cyl(holder,burgundy,0,1.242,0,.046,.053,12);
    egg(holder,lamp,0,1.353,0,.011,.033,.011);
  }
  const bouquet=group(altar,0,1.38,2.435);
  profile(bouquet,moor,0,0,0,[[.076,0],[.08,.017],[.045,.034],[.051,.156],[.092,.24],[.081,.284]],12);
  const leaf=surface(0x384729);
  for(let i=0;i<23;i++){
    const a=i*2.4,x=.206*Math.sin(a)*Math.sqrt(i/23),z=.128*Math.cos(a),y=.592-.147*i/23;
    rod(bouquet,leaf,vec(0,.23,0),vec(x,y,z),.006,4);
    if(i%4===3)egg(bouquet,leaf,x*1.19,y-.019,z,.033,.121,.022).rotation.z=-3*x;
    else{
      egg(bouquet,i%3?crimson:oldGold,x,y,z,.049,.044,.042);
      egg(bouquet,i%3?oldGold:paleGold,x,y+.008,z+.036,.019,.018,.012);
    }
  }
  contact(0,-10.74,.46,.33,1.387);
  // Gilded red ceremonial chair to the left with its raised dais.
  const chair=group(altar,-3.003,1.38,1.1,.19);
  box(chair,gilt,0,.055,0,1.03,.11,.823);
  box(chair,burgundy,0,.123,0,1.042,.063,.836);
  for(const s of [-1,1])for(const dz of [-.31,.31]){
    profile(chair,gilt,.398*s,.149,dz,[[.059,0],[.061,.039],[.036,.072],[.027,.146],[.051,.284],[.034,.346],[.061,.371],[.059,.472],[.042,.488],[.039,.697],[.065,.743]],10);
    egg(chair,gilt,.398*s,.891,dz,.066,.059,.061);
  }
  box(chair,gilt,0,.526,0,.855,.083,.657);
  box(chair,burgundy,0,.615,0,.827,.105,.648);
  box(chair,gilt,0,1.053,-.296,.834,1.042,.13);
  box(chair,burgundy,0,1.037,-.22,.653,.862,.071);
  egg(chair,burgundy,0,1.415,-.221,.325,.195,.06);
  for(let i=0;i<13;i++){
    const t=i*pi/12;
    egg(chair,gilt,.359*Math.cos(t),1.413+.201*Math.sin(t),-.226,.065,.053,.055);
  }
  for(let s of [-1,1]){
    box(chair,gilt,s*.398,.881,0,.08,.066,.72);
    egg(chair,burgundy,s*.398,.921,.011,.047,.043,.239);
    cyl(chair,gilt,s*.409,1.205,-.3,.039,1.042,12);
    for(let j=0;j<9;j++)egg(chair,oldGold,s*.408,.826+j*.108,-.296,.058,.029,.058);
    egg(chair,gilt,s*.41,1.754,-.297,.058,.083,.058);
    for(let i=0;i<4;i++){
      egg(chair,gilt,s*(.061+.082*i),1.709-i*.029,-.302,.039,.13,.038).rotation.z=-s*(.357+i*.286);
    }
  }
  egg(chair,gilt,0,1.734,-.286,.052,.139,.051);

  const lectern=group(altar,-2.211,1.38,.429);
  box(lectern,ivory,0,.637,0,.613,1.256,.55);
  cloth(lectern,0,0,.694,.606,.034,1.317,0xfff9f1,.045);
  contact(-3.003,-12.09,1.92,1.73,1.389);
  contact(0,-11.61,5.29,2.9,1.388);
  // Left and right low blue plinths against the sanctuary columns.
  for(let s of [-1,1])for(let j=0;j<2;j++)
    box(altar,blue,4.37*s,1.305+j*.185,-.299,.927,.185,2.27-j*.386);
  // Side cross, low patterned gate and the white bowl of the baptismal font.
  {
    const shrine=group(root,6.95,floor,-12.28,-.49);
    box(shrine,rosewood,0,1.96,-.75,.209,3.92,.146);
    box(shrine,rosewood,0,3.095,-.75,2.196,.213,.149);
    box(shrine,bronze,0,1.963,-.674,.192,3.896,.011);
    box(shrine,bronze,0,3.092,-.672,2.175,.197,.014);
    for(let s of [-1,1]){
      cyl(shrine,pale,s*1.27,.747,.124,.029,1.492,9);
      egg(shrine,pale,s*1.27,1.509,.124,.042,.062,.042);
      box(shrine,pale,s*1.27,1.474,-.541,.039,.049,1.397);
      for(let i=0;i<7;i++)cyl(shrine,pale,s*1.27,.727,.111-i*.216,.011,1.456,6);
    }
    for(let y of [.181,1.205,1.473])box(shrine,pale,0,y,.124,2.59,.039,.041);
    for(let j=-4;j<=4;j++)cyl(shrine,pale,j*.281,.742,.124,.014,1.456,6);
    for(let j=-4;j<4;j++)for(let s of [-1,1])for(let t of [-1,1]){
      const x=(j+.5)*.281;
      rod(shrine,pale,vec(x,.685+.516*s,.13),vec(x+t*.146,.684,.13),.009,5);
    }
    const font=group(shrine,.556,0,1.005);
    profile(font,oldGold,0,0,0,[[.259,0],[.269,.052],[.227,.093],[.201,.112],[.171,.194],[.183,.21],[.129,.243]],20);
    profile(font,glaze,0,0,0,[[.129,.239],[.142,.305],[.152,.389],[.098,.535],[.119,.587]],24);
    cyl(font,gilt,0,.581,0,.138,.062,24);
    profile(font,glaze,0,0,0,[[.12,.606],[.23,.678],[.363,.799],[.398,.862],[.357,.896],[.317,.8],[.157,.725],[.022,.713]],30);
    const rim=add(font,new T.TorusGeometry(.388,.025,7,32),oldGold,0,.873,0);rim.rotation.x=pi/2;
    cyl(font,cornflower,0,.783,0,.273,.012,30);
    const fx=6.95+.556*Math.cos(.49)-1.005*Math.sin(.49),fz=-12.28+1.005*Math.cos(.49)+.556*Math.sin(.49);
    blockCircle(fx,fz,.391);contact(fx,fz,1.58);
    blockBox(7.19,-12.73,2.62,1.405,-.49);
    // Small chandelier suspended above the wooden cross.
    cyl(shrine,bronze,0,5.478,-.019,.016,1.394,7);
    profile(shrine,oldGold,0,4.507,-.019,[[.019,0],[.091,.079],[.052,.176],[.077,.249],[.03,.367]],12);
    for(let j=0;j<5;j++){
      const arm=group(shrine,0,4.676,-.019,j*tau/5);
      rod(arm,aged,vec(0,0,0),vec(.192,.114,0),.019);
      rod(arm,aged,vec(.192,.114,0),vec(.287,.034,0),.019);
      profile(arm,pale,.287,-.101,0,[[.096,0],[.089,.029],[.059,.128],[.031,.149]],10);
      egg(arm,lamp,.287,-.104,0,.048,.037,.048);
    }
  }
  // 01088jf-02 shows a recumbent figure in a low, glass-fronted shrine
  // placed on white pleated fabric with a deep red skirt.
  {
    const shrine=group(root,11.4,floor,-8.85,-.8);
    const glass=new T.MeshStandardMaterial({color:0xd6edf0,roughness:.174,transparent:true,opacity:.119,depthWrite:false});
    box(shrine,ivory,0,.449,0,2.379,.873,.872);
    cloth(shrine,0,0,2.482,.981,.034,.923,0xb22237,.063);
    for(const y of [.941,1.728])box(shrine,silver,0,y,0,2.427,.057,.938);
    for(const s of [-1,1]){
      for(const t of [-1,1])box(shrine,silver,s*1.192,1.334,t*.451,.041,.75,.039);
      box(shrine,glass,s*1.19,1.334,0,.009,.746,.879);
      box(shrine,glass,0,1.334,s*.447,2.34,.746,.008);
      box(shrine,silver,s*1.197,1.334,-.037,.037,.75,.04);
      box(shrine,silver,s*1.198,1.40,.205,.037,.034,.452);
    }
    box(shrine,burgundy,0,.986,0,2.324,.052,.89);
    egg(shrine,glaze,-.755,1.067,0,.316,.086,.297);
    const body=group(shrine,-.106,.994,0);
    body.scale.setScalar(1.238);
    body.rotation.set(-pi/2,pi/2,0,'YXZ');
    corpus(body,true);
    blockBox(11.4,-8.85,2.601,1.134,-.8);contact(11.4,-8.85,4.12,3.91);
  }

  // Side aisles and the high altar, after the April 2016 photographs.
  const enamel=0xfaf7ed,burnished=0xc89236,gown=0xd4d3d1,ink=0x30242a,
   rose=0xf2c2b0,umber=0x87522d,jet=0x241821,poppy=0xa42227,sea=0x137792;
  const mist=surface(0xd8e7ea,null,.19),jade=surface(0x9ac3b6),garnet=surface(0x7b1c26);
  mist.transparent=true;mist.opacity=.085;mist.depthWrite=false;
  const gem=new T.OctahedronGeometry(1),bead=new T.SphereGeometry(1,6,4);
  function jewel(g,x,y,z,r,m=brass){add(g,bead,m,x,y,z).scale.setScalar(r)}
  function ring(g,y,r,m=aged,z=0,t=.004){
    return add(g,new T.TorusGeometry(r,t,5,28),m,0,y,z)
  }
  function crown(g,simple=false){
   cyl(g,aged,0,1.002,.002,.05,.022,14,1.11);
   for(let j=0;j<8;j++){
    const a=j*tau/8,x=.051*Math.sin(a),z=.051*Math.cos(a);
    const q=add(g,gem,brass,x,1.021,z);q.scale.set(.014,.031,.014);
    jewel(g,x,1.041,z,.005);jewel(g,1.075*x,1.01,1.075*z,.006,j%2?garnet:jade);
    if(!simple)rod(g,aged,vec(x,1.03,z),vec(0,1.068,0),.003,5)
   }
   if(!simple){jewel(g,0,1.065,0,.009);box(g,brass,0,1.085,0,.004,.034,.005);box(g,brass,0,1.089,0,.023,.004,.005)}
  }
  function cloud(g,y,w=.38,m=glaze){
    cyl(g,m,0,y+.048,0,w,.096,13,.91);
    for(let j=0;j<9;j++){
     const a=j*tau/9;
     add(g,bead,m,w*.68*Math.sin(a),y+.103,w*.62*Math.cos(a)).scale.set(w*.403,.092+.03*Math.cos(4*a),w*.39)
    }
  }
  // Metallic embroidery, made of loops, alternating stone colours and diamond motifs.
  function lace(b,r,color,from=.05,to=.55,bold=false){
   if(!b.detail)return;
   const n=bold?5:8;
   for(let j=0;j<n;j++){
    const y=mix(from,to,(j+.5)/n),w=mix(r,.087,y/.56);
    for(let i=-4;i<=4;i++){
     const a=i*.331+(j%2?.161:0),[x,_,z]=b.stitch(a,y);
     const d=bold?.012:.004;
     b.oval(color,x,y,z,d,d*1.45,d*.64,.4,5,3);
     if(Math.abs(i)<4){
      const loop=[];
      for(let h=0;h<=6;h++){
       const t=h*tau/6,s=a+.15*Math.cos(t);
       loop.push([...b.stitch(s,y+.202*w*Math.sin(t)),bold?.0034:.0018])
      }
      b.strand(color,loop,4)
     }
    }
   }
  }
  // Silver gown with puffed sleeves and low hands, alongside the smaller winged figure.
  const queen=sculpt(altar,{x:2.79,y:1.412,z:1.03,height:1.994,yaw:-.13,skin:0xd6a186,hair:ink,hairStyle:'long',soft:true,
   headPitch:.061,headTilt:.024,faceWidth:.97,robe:gown,skirt:.19,trim:0xf6f0df,
   elbows:[[-.141,.632,.01],[.145,.634,.01]],shortSleeves:true,hands:[[-.153,.485,.076],[.134,.487,.089]],
   accessories(b){
    for(let d of [-1,1])b.oval(0xdddad5,.117*d,.733,0,.063,.085,.073,d*.21,12,8);
    lace(b,.19,0xfff5df);
    if(b.detail)for(let i=-5;i<=5;i++)b.oval(0xfef7ef,.009*i,.774+.001*i*i,.069,.004,.006,.003,0,5,3);
   }});
  cyl(altar,aged,2.79,1.398,1.03,.401,.036);
  crown(queen);
  // Wings with a long primary edge, rounded overlapping coverts and incised quills.
  function wings(b,tint=0xf5efe1,small=false){
   const n=b.detail?14:4;
   for(const s of [-1,1]){
    for(let i=0;i<n;i++){
     const t=i/(n-1),X=s*(.186+.092*t+.039*Math.sin(t*pi)),Y=.685+.47*t-.036*t*t,Z=-.092-.065*t;
     const a=[s*(.05+.042*t),.558+.177*t,-.066,.009],mid=[s*(.098+.087*t),.619+.236*t,Z+.035,.031];
     if(b.detail)b.strand(tint,[a,mid,[X*.893,Y-.059,Z+.017,.024],[X,Y,Z,.015],[X+.005*s,Y+.016,Z-.002,.001]],7);
     else b.strand(tint,[a,[s*(.098+.087*t),.619+.236*t,Z+.035,.05],[X,Y,Z,.025],[X+.008*s,Y+.023,Z-.002,.001]],4);
     if(b.detail)b.strand(0xc8baa0,[[mid[0],mid[1],mid[2]+.034,.0025],[X*.893,Y-.059,Z+.041,.002],[X,Y,Z+.018,.0007]],4);
    }
    if(b.detail)for(let j=0;j<3;j++)for(let i=0;i<6;i++){
     const x=.084+.023*i-.01*j;
     b.oval(j===1?0xe2dcca:tint,s*x,.592+.042*i+.047*j,-.049-.011*i+.007*j,.023,.058,.018,-s*.46,6,4)
    }
   }
  }
  const guardian=group(altar,3.72,1.386,.91,-.19);
  cloud(guardian,0,.257,jade);
  const guard=sculpt(guardian,{y:.176,height:1.45,skin:0xe3b690,robe:0xd8d3c5,trim:burnished,hem:.365,skirt:.126,shortSleeves:true,hair:0x6a4526,
   hairStyle:'curly',headPitch:.11,soft:true,sandals:true,hands:[[-.12,.55,.118],[.098,.658,.113]],accessories:b=>wings(b,0xa48551,true)});
  cyl(guard,aged,0,1.014,0,.037,.047,10,.91);
  jewel(guard,0,1.044,0,.015);
  // Cloud pedestals sit on the nave side of the three pairs of slender columns.
  function angel(s,row){
   const x=s*8.49,z=[7.19,.39,-7.11][row],a=-s*[2.07,1.63,1.13][row];
   const g=group(root,x,floor,z,a),prayer=row===1,cloth=row===0,linen=cloth?0xfffaf4:prayer?0xece5d7:0xc8a474;
   cyl(g,slate,0,.043,0,.403,.085,10);cloud(g,.048,.364);
   const f=sculpt(g,{height:cloth?1.772:1.733,y:.218,soft:true,gathered:cloth,gaze:cloth?-.0009:0,skin:cloth?0xffddcc:0xd7b18d,robe:linen,trim:cloth?0xe1dbd3:0x88623e,
    hair:cloth?0x453137:0x382721,hairStyle:'curly',headPitch:cloth?.232:.083,headYaw:s*.046,headTilt:s*.036,
    faceWidth:cloth?1.042:.97,skirt:.148,hem:row===2?.318:.033,sandals:true,shortSleeves:row===2,
    elbows:[[-.137,.596,.019],[.134,.597,.02]],
    hands:cloth?[[-.09,.581,.157],[.069,.557,.171]]:prayer?[[-.021,.704,.138],[.021,.704,.138]]:[[-.14,.759,.13],[.123,.454,.118]],
    fingers:cloth?[[.58,.66,.1],[-.89,.36,.01]]:prayer?[[.02,1,.12],[-.02,1,.13]]:[[0,1,0],[.2,-.97,0]],
    accessories(b){
     wings(b);
     if(cloth){
      b.sheet(0xf6f0e7,b.detail?34:12,7,(u,v)=>{
       const x=(u-.5)*.202,y=.601-.039*Math.sin(u*pi),p=v*2.62-.37;
       return [x,y+.027*Math.cos(p)+.012*Math.cos(u*29),.137+.026*Math.sin(p)+.019*Math.cos(u*25),.81+.19*Math.cos(u*25)]
      },false);
      for(let j=-2;j<=2;j++)b.oval(0xeee8dc,.04*j,.589+.004*j*j,.147,.021,.008,.016,.18*j,8,4);
     }else if(row===2){
      b.sheet(0x89502c,17,1,(u,v)=>[.107*Math.sin(tau*u),.566+.04*v,.08*Math.cos(tau*u)]);
     }
    }});
   contact(x,z,1.9);blockCircle(x,z,.465);
  }
  for(const s of [-1,1])for(let j=0;j<3;j++)angel(s,j);
  // Two distinct Passion figures on the right side of the sanctuary.
  const passion=group(root,9.25,floor,-10.93,-.713);
  blockBox(9.25,-10.93,2.13,1.24,-.713);contact(9.25,-10.93,3.42);
  box(passion,slate,0,.09,0,2.13,.18,1.23);
  box(passion,glaze,-.544,.539,0,.833,.719,.809);
  box(passion,slate,-.544,.542,.41,.403,.403,.026).rotation.z=pi/4;
  cloud(group(passion,-.544,.898,0),0,.326);
  const sacred=sculpt(passion,{x:-.544,y:1.052,height:1.752,skin:0xe2b08c,hair:0x36211a,hairStyle:'long',beard:'short',headPitch:.083,
   robe:0xf3dfb4,cloak:0x981b21,drape:'right',trim:0xc49c51,headTilt:-.022,
   elbows:[[-.133,.592,.039],[.133,.594,.039]],hands:[[-.124,.741,.142],[.045,.679,.126]],
   fingers:[[0,1,.13],[-.71,.61,0]]});
  for(let s of [-1,1])egg(sacred,garnet,.012*s,.729,.124,.018,.029,.009,-s*.435);
  for(let j=0;j<14;j++){
   const a=tau*j/14;rod(sacred,aged,vec(.034*Math.cos(a),.727+.034*Math.sin(a),.119),vec(.047*Math.cos(a),.727+.047*Math.sin(a),.119),.0016,4)
  }
  box(sacred,aged,0,.768,.128,.004,.029,.004);box(sacred,aged,0,.773,.128,.018,.004,.004);
  const nazBase=group(passion,.498,.18,0,.29);
  for(const [r,y,h,m] of [[.532,.06,.12,aged],[.495,.138,.063,rosewood],[.512,.186,.047,brass]])cyl(nazBase,m,0,y,0,r,h,12);
  const naz=sculpt(nazBase,{height:1.674,y:.204,skin:0x845139,hair:0x20181b,hairStyle:'long',beard:'long',headTilt:-.199,headYaw:-.24,headPitch:.226,tilt:.082,
   robe:0x641024,skirt:.246,cloak:0x481422,drape:'back',trim:burnished,elbows:[[-.151,.62,.077],[.145,.556,.042]],
   hands:[[-.119,.783,.157],[-.042,.663,.155]],grip:[true,true],accessories:b=>lace(b,.246,0xe8a63c,.037,.634,true)});
  const timber=group(naz,-.108,.785,.116);timber.rotation.set(.09,.03,.46);
  box(timber,rosewood,0,.045,0,.046,.973,.042);
  box(timber,rosewood,0,.263,0,.526,.047,.043);
  for(const s of [-1,1])box(timber,aged,.257*s,.263,0,.014,.05,.047);
  for(let i=-1;i<=1;i++)rod(naz,brass,vec(i*.034,.975,0),vec(.076*i,1.069-.021*i*i,0),.005,6);
  jewel(passion,.451,.229,.577,.032,lamp);
  // Plinths fitted into the wall spaces between the fanlights.
  function bay(a,r=15.06,width=.93,depth=.78){
   const x=r*Math.sin(a*pi/8),z=r*Math.cos(a*pi/8);
   blockBox(x,z,width,depth,a*pi/8);contact(x,z,width*2);
   return group(root,x,floor,z,a*pi/8+pi)
  }
  function pedestal(index,cap=rosewood){
   const p=bay(index);
   box(p,glaze,0,.437,0,.899,.874,.73);box(p,blue,0,.114,0,.909,.228,.738);
   box(p,cap,0,.897,0,.947,.062,.761);cyl(p,cap,0,.957,0,.283,.071,12,.94);
   return group(p,0,.993,0)
  }
  const amberPilgrim=sculpt(pedestal(4.5,bronze),{height:1.706,skin:0xc2814e,robe:0x175751,cloak:0xd4962b,drape:'right',
   sleeves:[0x154540,0xd4962b],trim:burnished,hair:jet,hairStyle:'long',beard:'short',headPitch:.089,headYaw:-.11,
   hands:[[-.142,.601,.133],[.021,.705,.118]],grip:[true,false],fingers:[null,[-1,.16,0]]});
  ring(amberPilgrim,.933,.081,aged,-.068,.007);
  rod(amberPilgrim,bronze,vec(-.118,.01,.117),vec(-.16,.974,.148),.006);
  for(let i=0;i<19;i++){
   const a=i*pi/18;rod(amberPilgrim,brass,vec(.078*Math.cos(a),.933+.078*Math.sin(a),-.068),vec(.1*Math.cos(a),.933+.1*Math.sin(a),-.068),.0024,4)
  }
  const follower=sculpt(pedestal(3.5),{height:1.666,skin:0xcd8e64,robe:0x482728,cloak:0x882e2f,drape:'both',trim:0xb79564,hair:ink,hairStyle:'long',beard:'forked',
   headPitch:.056,headYaw:-.09,faceWidth:.946,hands:[[-.081,.649,.127],[.041,.679,.134]],grip:[true,false]});
  box(follower,rosewood,-.082,.476,.125,.019,.975,.019);box(follower,aged,-.082,.87,.125,.148,.015,.021);
  ring(follower,.924,.074,aged,-.056,.003);
  const staffBearer=sculpt(pedestal(2.5,glaze),{height:1.798,skin:0xe3af81,robe:0x14463f,cloak:0x705036,drape:'right',hair:jet,hairStyle:'long',beard:'long',
   headPitch:.136,headTilt:.042,hands:[[-.092,.63,.123],[.034,.697,.114]],grip:[true,false]});
  rod(staffBearer,bronze,vec(-.116,0,.139),vec(-.08,1,.115),.007);
  jewel(staffBearer,-.08,.989,.116,.012);
  const darkLady=sculpt(pedestal(-2.5),{height:1.64,soft:true,skin:0xb78263,robe:0x351e28,veil:0x321f26,trim:0x936d34,hairStyle:'veil',skirt:.194,headPitch:.19,headYaw:.174,
   hands:[[-.031,.697,.115],[.072,.714,.128]],accessories:b=>lace(b,.174,0x8d6035)});
  ring(darkLady,.971,.096,aged,-.08);
  for(let j=0;j<5;j++)jewel(darkLady,.145+.023*Math.cos(j*1.43),.114+.02*Math.sin(j*1.43),.113,.014,garnet);
  const prayerHands={hands:[[-.017,.742,.122],[.017,.742,.122]],fingers:[[.062,1,.138],[-.062,1,.138]]};
  const whiteLady={soft:true,skin:0xf1c099,hair:ink,hairStyle:'veil',robe:enamel,skirt:.187,veil:enamel,trim:burnished,headPitch:.115,...prayerHands};
  const gilded=sculpt(pedestal(-3.5,glaze),{...whiteLady,height:1.627,headTilt:.028,accessories:b=>lace(b,.179,0xd7a450)});
  crown(gilded,true);ring(gilded,.987,.107,aged,-.084);
  for(let i=0;i<12;i++)jewel(gilded,.106*Math.cos(i*pi/6),.987+.106*Math.sin(i*pi/6),-.084,.01);
  // Wood-framed cases flank the curtain at the left of the sanctuary.
  function casework(index,arched,h){
   const p=bay(index,14.84,1.68,1.057),w=.748;
   for(const s of [-1,1]){
    for(const v of [-1,1])box(p,arched?rosewood:glaze,w*s,.224,.427*v,.063,.447,.082);
    box(p,rosewood,s*w,1.451,0,.086,2.146,.902);
    box(p,bronze,s*w,1.476,.462,.117,2.21,.048);
    box(p,aged,s*w,1.479,.49,.015,2.18,.014);
   }
   box(p,rosewood,0,1.423,-.47,1.574,2.169,.066);
   box(p,ivory,0,1.446,-.431,1.4,2.078,.022);
   box(p,rosewood,0,.416,0,1.653,.125,1.04);
   box(p,bronze,0,2.54,0,1.682,.127,1.028);
   if(arched){
    const ar=add(p,new T.TorusGeometry(.64,.068,6,28,pi),rosewood,0,2.267,.452);ar.scale.y=.43;
    for(let j=0;j<3;j++)box(p,j===1?bronze:rosewood,0,2.625+j*.065,0,1.71+.044*j,.059,1.047);
   }else{
    for(const s of [-1,1]){
     const r=box(p,rosewood,.422*s,2.791,0,1.002,.101,1.092);r.rotation.z=-s*.518;
    }
    const gable=new T.Shape();gable.moveTo(-.87,0);gable.lineTo(.87,0);gable.lineTo(0,.481);gable.closePath();
    add(p,new T.ExtrudeGeometry(gable,{depth:.958,bevelEnabled:false}),bronze,0,2.539,-.478);
    for(const s of [-1,1])egg(p,glaze,.067*s,2.805,.509,.083,.033,.014).rotation.z=.622*s;
    egg(p,glaze,0,2.736,.513,.038,.077,.018);
   }
   box(p,mist,0,1.482,.436,1.436,2.068,.009);
   return group(p,0,.485,0)
  }
  const speaker=bay(-4.37,14.852,.693,.71);
  box(speaker,ivory,0,.414,0,.73,.828,.742);
  box(speaker,dark,0,1.385,0,.676,1.119,.616);
  for(const y of [1.165,1.633]){
   cyl(speaker,rosewood,0,y,.318,.204,.024,20).rotation.x=pi/2;
   cyl(speaker,dark,0,y,.331,.181,.018,20).rotation.x=pi/2;
  }
  const turquoise=casework(-4.67,false);
  const blueLady=sculpt(turquoise,{...whiteLady,height:1.68,skirt:.203,veil:0x217f89,robe:0x31848a,trim:0xf9ead1,headPitch:.059,accessories:b=>lace(b,.19,0xe4d8bd)});
  crown(blueLady);
  for(let i=0;i<14;i++)jewel(blueLady,.016*Math.sin(i*.67),.715-i*.016,.131,.0048,silver);
  const clear=casework(-5.57,true);
  cloud(clear,0,.312,jade);
  sculpt(clear,{...whiteLady,y:.173,height:1.576,headYaw:.07,robe:0xece8e5,trim:0xc2bec4,accessories:b=>lace(b,.18,0xd4ceca)});
  const aisle=bay(-5.02,13.64,.612,.694);
  box(aisle,glaze,0,.36,0,.612,.72,.618);
  sculpt(aisle,{...whiteLady,y:.72,height:1.053,veil:0x3886c3});
  const door=bay(-6.015,15.19,2.021,.394);
  box(door,ivory,0,1.387,.041,1.715,2.764,.176);
  for(let j=-10;j<=10;j++)cyl(door,j%2?glaze:ivory,.074*j,1.386,.175,.047,2.61,6);
  for(const s of [-1,1]){
   box(door,glaze,s*.917,1.475,.134,.19,2.95,.26);
   box(door,blue,s*.919,.106,.128,.224,.212,.284);
   box(door,glaze,.534*s,3.271,.124,1.225,.112,.323).rotation.z=-s*.454;
   box(door,blue,s*.85,2.648,.286,.293,.224,.049)
  }
  box(door,glaze,0,2.978,.137,2.223,.191,.366);
  box(door,cornflower,0,3.14,.051,1.274,.16,.039);
  const family=bay(-6.51,14.58,1.91,1.01);
  cyl(family,slate,0,.115,0,.991,.23,22);cyl(family,slate,0,.32,0,.803,.187,22);
  const figure=sculpt(family,{...whiteLady,height:1.944,y:.412,robe:0xab4751,veil:null,hairStyle:'long',cloak:0x174e77,drape:'both',headPitch:.143,skin:rose});
  ring(figure,.926,.08,aged,-.066);jewel(figure,0,.719,.144,.023,crimson);
  for(let j=-1;j<=1;j++){
   const child=sculpt(family,{...whiteLady,x:j*.442,y:.424,z:j===0?.482:.279,yaw:-.42*j,height:j===0?.707:.765,veil:null,robe:j===0?0x503426:sea,cloak:0x8f3033,drape:'both',hairStyle:'short',headPitch:-.07*j*j});
   ring(child,.925,.087,aged,-.047,.006);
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
document.getElementById('world').setAttribute('aria-label',matchMedia('(pointer:coarse)').matches?
 'Explore Sacrifice Valley Cathedral. Move with the left pad and swipe to look around.':
 'Explore Sacrifice Valley Cathedral. Move with WASD or arrows. Drag or use IJKL to look around. Press F to walk or fly and ? for controls.');
const views=[
 ['Cathedral',true, 8.2,11.4,47.6, 0,7.05,1],
 ['Bridge',false, 0,0,134, 0,-.33,102],
 ['Hillside cross',false, 1.3,0,86.6, 10,1.12,83],
 ['Courtyard',false, 4,0,38, 6.47,5.35,11],
 ['Sanctuary',false, 1.32,0,11.9, 0,3.26,-12],
 ['Above the dome',true, -12,20,24, 1,12.94,0],
 ['Aisle angel',false, 6.86,0,6.77, 8.49,2.44,7.19],
 ['Side shrine',false, 6.65,0,-8.19, 9.23,2.33,-10.93],
 ['Santiago',false, 11.13,0,51.29, 11.55,1.94,53.2]
];
const route=[
 // Duration markers keep the drone's speed independent of the screen refresh rate.
 [0,0,4,152,0,-1.5,121],[5,0,2.5,128,0,-2,108],[10,.04,1.8,105,1,-1.45,90],[13,.7,2.5,94,8,.65,83],
 [16,3.9,1.64,87.1,10,.78,83],[19,1.13,6.2,80,3.7,1,62],[49,10.54,13.2,49.4,0,7.12,1],
 [52,4.36,11.25,42.32,.72,6.78,5],
 [55,3.18,7.3,33,3,4.3,13],[58.8,7.84,2.03,23.55,6.12,2.85,14.75],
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
const guidedStart=49,guidedWalk=60,guidedEnd=route.at(-1)[0];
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
 $('guide').textContent=s;$('guide').classList.add('show');clearTimeout(tipTimeout);
 tipTimeout=setTimeout(()=>$('guide').classList.remove('show'),3800)
}
function refresh(){
 const f=player.flying;
 $('mode').querySelector('span').textContent=f?'Walk':'Fly';
 $('mode').setAttribute('aria-label',f?'Walk around the valley':'Fly over the valley');
 $('tour').querySelector('use').setAttribute('href',touring?'#stopIcon':'#playIcon');
 $('mode').querySelector('use').setAttribute('href',f?'#walkIcon':'#droneIcon');
 $('tour').querySelector('span').textContent=touring?'Stop':hasPausedTour()?'Resume':'Tour';
 $('tour').title=(touring?'Stop guided tour':hasPausedTour()?'Resume guided tour':'Guided tour')+' (Space)';
 $('tour').setAttribute('aria-label',$('tour').title);$('tour').classList.toggle('on',touring);
 $('air').hidden=$('lift').hidden=!f;
}
function closePanels(){
 $('help').setAttribute('aria-expanded','false');
 $('manual').hidden=true;
}
let pausedView=null,returnToTour=null;
function hasPausedTour(){return !touring && pausedView!==null}
function tourView(){
 return {p:player.p.clone(),yaw:player.yaw,pitch:player.pitch,flying:player.flying,zoom:camera.zoom}
}
function stop(){
 if(!touring)return;
 touring=false;
 // A second interruption during the return still refers to the original
 // route position. Never overwrite it with a point halfway through a blend.
 if(tourTime>=guidedEnd){
  pausedView=null;
  $('scrub').firstElementChild.style.width='0';
 }else if(!returnToTour)pausedView=tourView();
 if(returnToTour?.fade)$('world').style.opacity='';
 returnToTour=null;
 refresh()
}
function resumeTour(){
 const from=tourView(),to=pausedView,distance=from.p.distanceTo(to.p);
 const dy=to.yaw-from.yaw,turn=Math.atan2(Math.sin(dy),Math.cos(dy));
 const angle=Math.hypot(turn,to.pitch-from.pitch);
 const zoom=Math.abs(from.zoom-to.zoom);
 touring=true;
 if(distance<.001&&angle<.001&&zoom<.001&&from.flying===to.flying){
  pausedView=null;
  updateTour(0);
 }else{
  // Only glide through nearby open space. Return across walls, long
  // distances or different modes under a brief fade of the scene alone.
  let fade=reduced||from.flying!==to.flying||distance>1.6||angle>1.8;
  if(!fade&&!from.flying&&distance>.01){
   const steps=Math.ceil(distance/.1);
   for(let i=1;i<steps;i++){
    if(!canWalk(mix(from.p.x,to.p.x,i/steps),mix(from.p.z,to.p.z,i/steps))){fade=true;break}
   }
  }
  const duration=fade?.48:clamp(.24+angle*.34+distance*.13+zoom*.1,.24,.95);
  returnToTour={from,turn,fade,duration,elapsed:0}
 }
 refresh()
}
function returnStep(dt){
 const r=returnToTour,a=r.from,b=pausedView;
 r.elapsed+=dt;
 const t=clamp(r.elapsed/r.duration,0,1);
 const u=r.fade?Number(t>=.5):smooth(0,1,t);
 if(r.fade)$('world').style.opacity=t===1?'':String(smooth(.08,.5,Math.abs(t-.5)));
 player.p.lerpVectors(a.p,b.p,u);
 player.yaw=a.yaw+r.turn*u;
 player.pitch=mix(a.pitch,b.pitch,u);
 if(player.flying!==b.flying&&u===1){player.flying=b.flying;refresh()}
 if(a.zoom!==b.zoom)magnify(mix(a.zoom,b.zoom,u));
 if(t<1)return 0;
 returnToTour=pausedView=null;
 return r.elapsed-r.duration
}
function magnify(zoom){
 lastAction=performance.now();
 const base=visitTools?.baseZoom||1;camera.zoom=clamp(zoom,1,Math.max(3.6,base*2.35));camera.updateProjectionMatrix();
 $('resetZoom').hidden=Math.abs(camera.zoom-base)<.02;
}
function jumpTo(i){
 visitTools?.reset();
 $('statues').hidden=i!==4;
 magnify(1);
 stop();closePanels();$('guide').classList.remove('show');
 const [,fly,x,y,z,tx,ty,tz]=views[i];player.p.set(x,fly?y:ground(x,z)+1.64,z);
 if(i>=6&&camera.aspect<.86){
  const t=[.152,.115,.161][i-6];
  const px=mix(x,tx,t),pz=mix(z,tz,t);
  if(canWalk(px,pz))player.p.set(px,ground(px,pz)+1.64,pz);
 }
 player.flying=fly;player.speed=0;aim(V(tx,ty,tz));refresh();
 if(i===3)note('Open gate on the right →');
}
function switchMode(){
 visitTools?.reset();
 $('statues').hidden=true;
 magnify(1);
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
   note('Open gate on the right →')
  }else note('Drag to look around')
 }else{
  player.flying=true;p.y=Math.max(p.y+6,flightFloor(p.x,p.z)+3);player.pitch=-.23;
  if(Math.hypot(p.x,p.z)<20){jumpTo(5)}
  note('Use Q and E to fly up or down')
 }
 refresh()
}
function flyover(){
 visitTools?.reset();
 $('statues').hidden=true;
 $('guide').classList.remove('show');closePanels();
 if(touring){stop();return}
 if(hasPausedTour()){resumeTour();return}
 magnify(1);
 tourTime=guidedStart;touring=true;player.flying=true;updateTour(0);refresh();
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
 if(!touring)return;
 if(returnToTour){
  dt=returnStep(dt);
  if(returnToTour)return;
 }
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
  stop();$('statues').hidden=false;
 }
}
let wasAtDoor=false;
function move(dt){
 let {p,yaw,pitch,flying:f}=player;
 const hit=(...a)=>+a.some(k=>keys.has(k)), fast=hit('ShiftLeft','ShiftRight');
 player.yaw+=(hit('KeyJ')-hit('KeyL'))*1.26*dt;
 player.pitch=clamp(player.pitch+(hit('KeyI')-hit('KeyK'))*dt,-1.545,1.54);
 const u=hit('KeyD','ArrowRight')-hit('KeyA','ArrowLeft')+stickX,v=hit('KeyW','ArrowUp')-hit('KeyS','ArrowDown')-stickY,up=hit('KeyE')-hit('KeyQ');
 const len=Math.hypot(u,v),pace=(fast?(f?22:6.7):(f?8.4:3.05)),s=pace*dt/(Math.max(1,len)*Math.sqrt(camera.zoom));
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
  if(atDoor&&!wasAtDoor)note('Next gate →');
  wasAtDoor=atDoor;
  if(hasPausedTour()&&!len&&p.equals(pausedView.p))return;
  const g=ground(p.x,p.z);player.walkTime+=Math.hypot(dx,dz)*3.41;
  p.y=mix(p.y,g+1.64+(len&&!reduced?.026*Math.sin(player.walkTime):0),1-Math.exp(-dt*20));
 }
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function display(){
 visitTools?.sync();
 const {p,yaw,pitch,flying}=player;
 camera.position.copy(p);camera.rotation.set(pitch,yaw,0,'YXZ');
 const r=Math.hypot(p.x,p.z);
 let loc=r<16&&p.y<7?'Sanctuary':r<20&&p.y>9?'Cathedral dome':p.z>126?'Approach road':p.z>=98?'Bridge':p.z>=74?'Hillside cross':p.z>56?'Valley road':p.x< -19&&p.x> -33&&p.z>8&&p.z<32?'Side stage':Math.abs(p.x)>34||p.z< -20?'Village':r<20?'Cathedral steps':'Cathedral courtyard';
 const alt=flying?'Drone · '+Math.round(p.y-ground(p.x,p.z))+' m':'On foot';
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
 if(touring||visitTools.active||keys.size||stickX||stickY)lastAction=now;
 // Nothing animates in the still sanctuary or court. Keep the last image
 // while reading, then resume on the first gesture without a large time step.
 if(visitTools.isPraying&&!visitTools.active&&now-lastAction>240){last=0;return}
 if(handheld&&frames>3&&now-lastAction>3000&&!player.flying&&player.p.z<58){
  last=0;return
 }
 if(now-lastAction>3000&&last&&now-last<90)return;
 const dt=last?clamp((now-last)*.001,0,.09):0;last=now;lastDt=dt;clock+=dt;
 if(touring)updateTour(dt);else if(!visitTools.advance(dt))move(dt);
 display();frames++;
 if(frames===2){$('loading').inert=true;$('loading').classList.add('done');document.body.dataset.ready='true'}
}
// Only used on demand. The two detail meshes of a sculpture share one
// parent. The heads on the two separate corpus models represent entire
// carvings, with their target areas extended to cover the rest of the body.
function makePilgrimRoutes(){
 const items=[], figures=new Map(), anchors=new Map(), bodies=new Map();
 const world=$('world'), ray=new T.Raycaster(), touched=new T.Vector2();
 const origin=V(), dir=V();
 scene.updateMatrixWorld(true);
 const groups=new Set();
 scene.traverse(m=>{if(m.isMesh&&m.userData.independent)groups.add(m.parent)});
 function standing(x,z){return V(x,ground(x,z)+1.64,z)}
 function add(id,title,eye,aim,width,height,limit=3.6){
  const item={id,title,eye,aim,get zoom(){
   const half=Math.tan(camera.fov*Math.PI/360), d=eye.distanceTo(aim);
   return clamp(2*half*d*Math.min(.77/height,.78*camera.aspect/width),1,limit)
  }};
  items.push(item);figures.set(id,item);return item
 }
 add('altar','Altar',standing(0,-3.83),V(0,4.24,-12.83),4.74,5.82);
 add('father','God the Father',standing(0,-7.57),V(0,6.31,-12.93),1.34,1.31);
 add('crucifix','Crucifix',standing(0,-6.72),V(0,4.57,-12.83),1.79,2.35);
 add('recumbent','Glass shrine',standing(9.3,-6.36),V(11.36,2.11,-8.83),2.38,1.19);
 // Stable IDs use the model bases, not traversal order or material colours.
 const bases=[
  ['entrance','Entrance figure',3.67,16.28],
  ['crowned','Crowned figure',2.79,-12.16,2.43,-7.87],
  ['guardian','Guardian angel',3.72,-12.28,3.31,-8.48],
  ['sacred-heart','Sacred Heart',8.84,-11.29,7.02,-9.43],
  ['nazarene','Nazarene',9.63,-10.60,8.16,-8.48],
  ['pilgrim','Pilgrim',14.77,-2.94],
  ['follower','Follower',14.77,2.94],
  ['staff','Staff bearer',12.52,8.37],
  ['dark-veil','Veiled figure',-12.52,8.37],
  ['gold-trim','Gilded figure',-14.77,2.94],
  ['blue-veil','Blue mantle',-14.33,-3.86],
  ['white-veil','White mantle',-12.11,-8.58],
  ['aisle','Aisle figure',-12.56,-5.32],
  ['family','Family shrine',-8.05,-12.15],
  ['child-left','Child at the left',-8.27,-11.68,-7.54,-10.49],
  ['child-center','Child at the center',-7.79,-11.75,-6.92,-10.38],
  ['child-right','Child at the right',-7.53,-12.17,-6.36,-10.64],
  ['matias','Matias',8.10,53.20],['santiago','Santiago',11.55,53.20],
  ['apostle-3','Apostle',14.97,53.19],['juan','Juan',21.89,53.14],
  ['apostle-5','Apostle',24.66,53.05],['apostle-6','Apostle',27.30,53],
  ['apostle-7','Apostle',29.90,52.99],['apostle-8','Apostle',29.64,46.94],
  ['apostle-9','Apostle',29.64,41.14],['apostle-10','Apostle',-8.12,53.03],
  ['apostle-11','Apostle',-12.20,49.44]
 ];
 for(const s of [1,-1])for(const [i,z] of [7.19,.39,-7.11].entries()){
  const id=['angel','praying-angel','winged-angel'][i]+(s<0?'-left':'');
  bases.push([id,'Aisle angel',8.49*s,z])
 }
 for(const g of groups){
  g.getWorldPosition(origin);g.getWorldDirection(dir);
  let item;
  if(g.name==='God the Father')item=figures.get('father');
  else if(Math.abs(origin.x)<.12&&origin.y>4.9)item=figures.get('crucifix');
  else if(dir.y>.75)item=figures.get('recumbent');
  else {
   const spec=bases.find(b=>Math.hypot(b[2]-origin.x,b[3]-origin.z)<.10);
   if(!spec)continue;
   const [id,title,,,ex,ez]=spec, h=g.getWorldScale(V()).y;
   const aim=origin.clone().add(V(0,.53*h,0));
   let eye;
   // Most figures face an open aisle. Look for a clear shoulder-height
   // position slightly off-axis when another pedestal takes that spot.
   if(ex!==undefined&&canWalk(ex,ez))eye=standing(ex,ez);
   const a=Math.atan2(dir.x,dir.z), dist=clamp(1.33*h,1.46,3.25);
   search:for(const shift of [0,.24,-.24,.52,-.52,.78,-.78])for(const delta of [0,.28,-.28,.5,-.56,.84]){
    if(eye)break search;
    const x=aim.x+Math.sin(a+shift)*(dist+delta),z=aim.z+Math.cos(a+shift)*(dist+delta);
    if(!canWalk(x,z)||occupied(x,z,.34))continue;
    eye=standing(x,z);break search
   }
   if(!eye)continue;
   const wing=id.includes('angel')||id==='guardian';
   item=add(id,title,eye,aim,h*(wing?.56:.43),h*(wing?1.19:1.09));
   anchors.set(item,[origin.clone().add(V(0,h*.11,0)),origin.clone().add(V(0,h*.91,0)),h*.108])
  }
  bodies.set(g,item);
 }

 // Merged scenery can contain tens of thousands of triangles in one draw.
 // Cache local bounds per short index run on demand, so later taps only
 // check triangles along the view ray. Never change the drawing geometry.
 const cache=new WeakMap(),inverse=new T.Matrix4(),local=new T.Ray();
 const A=V(),B=V(),C=V(),at=V(),end=V(),chunk=96*3;
 function blocks(mesh,hits){
  const g=mesh.geometry,idx=g.index?.array,p=g.attributes.position;
  if(!idx||idx.length<chunk*2||!g.boundingSphere||Array.isArray(mesh.material)){
   hits.length=0;ray.intersectObject(mesh,false,hits);return !!hits.length
  }
  inverse.copy(mesh.matrixWorld).invert();
  local.copy(ray.ray).applyMatrix4(inverse);
  if(!local.intersectsSphere(g.boundingSphere))return false;
  ray.ray.at(ray.far,end).applyMatrix4(inverse);
  const limit=local.origin.distanceToSquared(end);
  if(g.boundingBox&&(!local.intersectsBox(g.boundingBox)||g.boundingBox.distanceToPoint(local.origin)**2>limit))return false;
  let bounds=cache.get(g);
  if(!bounds){
   bounds=[];
   for(let i=0;i<idx.length;i+=chunk){
    const box=new T.Box3(),stop=Math.min(i+chunk,idx.length);
    for(let j=i;j<stop;j++)box.expandByPoint(at.fromBufferAttribute(p,idx[j]));
    bounds.push(box)
   }
   cache.set(g,bounds)
  }
  const side=mesh.material.side;
  for(let i=0;i<bounds.length;i++){
   const box=bounds[i];
   if(!local.intersectsBox(box)||box.distanceToPoint(local.origin)**2>limit)continue;
   const stop=Math.min((i+1)*chunk,idx.length);
   for(let j=i*chunk;j<stop;j+=3){
    A.fromBufferAttribute(p,idx[j]);B.fromBufferAttribute(p,idx[j+1]);C.fromBufferAttribute(p,idx[j+2]);
    const hit=side===T.BackSide?local.intersectTriangle(C,B,A,true,at):local.intersectTriangle(A,B,C,side!==T.DoubleSide,at);
    if(hit&&local.origin.distanceToSquared(hit)<=limit&&at.applyMatrix4(mesh.matrixWorld).distanceToSquared(ray.ray.origin)>=ray.near**2)return true
   }
  }
  return false
 }

 // Test the narrow mesh first. A small touch allowance on the vertical
 // centerline makes a distant head easier to reach without selecting walls.
 function pick(x,y){
  const r=world.getBoundingClientRect();
  if(!r.width||!r.height||x<r.left||x>r.right||y<r.top||y>r.bottom)return null;
  camera.updateMatrixWorld();
  touched.set((x-r.left)*2/r.width-1,1-(y-r.top)*2/r.height);
  ray.setFromCamera(touched,camera);ray.near=.055;ray.far=34;
  const line=ray.ray, o=line.origin,d=line.direction;
  let choice=null, distance=ray.far, allowance=0;
  const accept=(item,t,margin=0)=>{
   if(item&&t>.1&&t<distance){choice=item;distance=t;allowance=margin}
  };
  const hits=[];
  for(const [g,item] of bodies){
   if(item.aim.distanceToSquared(o)>36*36)continue;
   for(const mesh of g.children)if(mesh.visible&&mesh.userData.independent){
    hits.length=0;ray.intersectObject(mesh,false,hits);
    if(hits.length)accept(item,hits[0].distance,.13)
   }
  }
  if(d.z<-.01){
   const t=(-12.955-o.z)/d.z,X=Math.abs(o.x+t*d.x),Y=o.y+t*d.y;
   if(X<.59&&Y>5.74&&Y<6.91)accept(figures.get('father'),t,.26);
   else if((X<.265&&Y>3.29&&Y<5.34)||(X<.86&&Y>4.93&&Y<5.26))accept(figures.get('crucifix'),t,.44);
   else if(Y>2.76&&Y<6.11&&X<Math.min(1.49,(Y-2.64)*.73))accept(figures.get('altar'),t,.26);
   const table=(-11.02-o.z)/d.z;
   if(Math.abs(o.x+table*d.x)<1.65&&o.y+table*d.y>1.38&&o.y+table*d.y<2.51)accept(figures.get('altar'),table,.38)
  }
  const q=V();
  const body=line.distanceSqToSegment(V(10.80,2.13,-9.48),V(12.06,2.07,-8.19),q);
  if(body<.25*.25)accept(figures.get('recumbent'),q.distanceTo(o),.18);
  if(!choice){
   const pxToWorld=2*Math.tan(camera.fov*Math.PI/360)/(r.height*camera.zoom);
   for(const [item,[foot,head,radius]] of anchors){
    const ds=line.distanceSqToSegment(foot,head,q),t=q.distanceTo(o);
    if(ds<(radius+Math.min(.10,t*pxToWorld*5))**2)accept(item,t,radius*.42)
   }
  }
  if(!choice)return null;
  // The same ray must be unobstructed by the actual static architecture.
  // A closed gate, column, case frame or altar wall cancels a hidden target.
  ray.far=distance-allowance-.025;
  let hidden=false;
  scene.traverseVisible(m=>{
   if(hidden||!m.isMesh||m.isInstancedMesh||m.userData.independent||m.material?.transparent)return;
   hidden=blocks(m,hits)
  });
  return hidden?null:choice
 }

 // Exact capsule clearance in the same local axes and radius as canWalk.
 // Checking the continuous chord also rejects narrow corner cuts between
 // samples. The spatial buckets extend two metres beyond each obstacle.
 function clear(a,b){
  const dx=b.x-a.x,dz=b.z-a.z,len2=dx*dx+dz*dz;
  if(!canWalk(b.x,b.z))return false;
  if(len2<1e-10)return true;
  const n=Math.ceil(Math.sqrt(len2)/1.5);
  let previous;
  for(let j=0;j<=n;j++){
   const x=a.x+dx*j/n,z=a.z+dz*j/n;
   if(!canWalk(x,z))return false;
   const set=cells.get(Math.floor(x/8)*65536+Math.floor(z/8));
   if(!set||previous===set)continue;
   previous=set;
   for(const c of set){
    const u=a.x-c.x,v=a.z-c.z;
    if(c.r!==undefined){
     const t=clamp(-(u*dx+v*dz)/len2,0,1);
     if((u+t*dx)**2+(v+t*dz)**2<(c.r+.26)**2)return false;
    }else{
     const U=u*c.co-v*c.si,W=u*c.si+v*c.co;
     const X=dx*c.co-dz*c.si,Z=dx*c.si+dz*c.co;
     const w=c.w+.26,h=c.d+.26;
     if(Math.abs(2*U+X)>=2*w+Math.abs(X)||Math.abs(2*W+Z)>=2*h+Math.abs(Z))continue;
     if(Math.abs(U*Z-W*X)<w*Math.abs(Z)+h*Math.abs(X))return false
    }
   }
  }
  return true
 }
 function pathTo(item){
  if(!item?.eye)return null;
  const start={x:player.p.x,z:player.p.z},end={x:item.eye.x,z:item.eye.z};
  if(!canWalk(start.x,start.z)||!canWalk(end.x,end.z))return null;
  if(clear(start,end))return [end];
  // Sparse weighted A*. No grid is built during loading or free movement.
  const step=.4,seen=new Map(),heap=[];
  function push(p){
   let i=heap.length;
   while(i&&heap[(i-1)>>1].rank>p.rank){heap[i]=heap[(i-1)>>1];i=(i-1)>>1}
   heap[i]=p
  }
  function pop(){
   const a=heap[0],last=heap.pop();
   if(heap.length){
    let i=0;
    while(i*2+1<heap.length){
     let k=i*2+1;
     if(k+1<heap.length&&heap[k+1].rank<heap[k].rank)k++;
     if(heap[k].rank>=last.rank)break;
     heap[i]=heap[k];i=k
    }
    heap[i]=last
   }
   return a
  }
  const first={...start,i:0,j:0,key:0,cost:0,rank:0};
  push(first);seen.set(0,first);
  while(heap.length&&seen.size<27000){
   const p=pop();
   if(seen.get(p.key)!==p)continue;
   if(Math.hypot(end.x-p.x,end.z-p.z)<.85&&clear(p,end)){
    const chain=[end];
    for(let a=p;a;a=a.parent)chain.push(a);
    const result=[];
    for(let i=chain.length-1;i>0;){
     let k=0;
     while(k<i-1&&!clear(chain[i],chain[k]))k++;
     result.push({x:chain[k].x,z:chain[k].z});i=k
    }
    return result
   }
   for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){
    if(!u&&!v)continue;
    const i=p.i+u,j=p.j+v,key=i*2048+j,cost=p.cost+step*(u&&v?Math.SQRT2:1);
    if((seen.get(key)?.cost??Infinity)<=cost+1e-6)continue;
    const x=start.x+i*step,z=start.z+j*step;
    if(!clear(p,{x,z}))continue;
    const node={i,j,x,z,key,cost,parent:p,rank:cost+1.08*Math.hypot(x-end.x,z-end.z)};
    seen.set(key,node);push(node)
   }
  }
  return null
 }
 return {items,pick,pathTo}
}
// The lower edge of the screen crops the wax pillar as a foreground object.
function makeVotive(parent) {
  const canvas = document.createElement('canvas');
  canvas.className = 'sv-votive';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.hidden = true;
  parent.append(canvas);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let ctx, wax, timer, active = false;

  function gradient(g, stops) {
    for (const [at, color] of stops) g.addColorStop(at, color);
    return g;
  }
  function fill(c, color, d) {
    c.fillStyle = color;
    c.fill(new Path2D(d));
  }
  function light(c, x, y, rx, ry, stops) {
    c.save();
    c.translate(x, y);
    c.scale(rx, ry);
    c.fillStyle = gradient(c.createRadialGradient(0, 0, 0, 0, 0, 1), stops);
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }
  function prepare() {
    const size = devicePixelRatio > 1 ? 480 : 300;
    wax = document.createElement('canvas');
    canvas.width = canvas.height = wax.width = wax.height = size;
    ctx = canvas.getContext('2d');
    const c = wax.getContext('2d');
    ctx.scale(size / 200, size / 200);
    c.scale(size / 200, size / 200);

    // Uneven melted rim, translucent beeswax and a shallow pool around the wick.
    const body = new Path2D('M67 135 Q68 129 83 128 Q102 124 123 129 Q134 131 134 136 L135 202 H66 Z');
    c.save();
    c.clip(body);
    c.fillStyle = gradient(c.createLinearGradient(66,0,135,0), [
      [0,'#864b25'],[.06,'#b17b47'],[.24,'#e1ae71'],[.46,'#ffe0a2'],
      [.69,'#ebba79'],[.94,'#ab6e35'],[1,'#774019']
    ]);
    c.fillRect(65,124,71,78);
    light(c,100,128,52,63,[[0,'#ffffee'],[.34,'#ffda77'],[.7,'#ff8b2190'],[1,'#ff7d1800']]);
    c.fillStyle = gradient(c.createLinearGradient(0,150,0,204),[[0,'#41200a00'],[1,'#33150654']]);
    c.fillRect(65,150,71,55);
    fill(c,'#fef3c344','M75 138 Q80 140 79 148 C77 158 82 169 78 169 Q75 169 76 161 Z');
    fill(c,'#fff7c736','M119 140 Q124 135 125 140 Q124 146 124 151 C124 155 121 155 121 150 Z');
    c.restore();
    fill(c,'#ffde83','M67 135 Q67 130 81 128 C92 127 96 124 109 127 Q135 127 134 136 Q130 141 120 141 C99 147 93 141 82 142 Q70 140 67 135Z');
    light(c,99,135,31,8,[[0,'#fff5d0'],[.52,'#ffcf59'],[.76,'#d18c2d'],[1,'#ffdf7800']]);
    fill(c,'#fff6b8','M67 135 Q77 142 95 141 Q123 144 134 135 C128 144 76 148 67 135Z');
    fill(c,'#3e210f','M98.4 135 Q99 127 96.4 122 L100 121 Q103 130 101 135 Z');
  }

  function paint() {
    const t = reduced.matches ? 0 : performance.now() / 1000;
    const flutter = .59*Math.sin(7.1*t) + .25*Math.sin(16.3*t) + .16*Math.sin(23*t);
    const lean = 2.3*Math.sin(4.4*t) + 1.7*Math.sin(8.3*t) + flutter;
    const tip = 77 + 3*flutter + 1.6*Math.cos(11.2*t);
    ctx.clearRect(0,0,200,200);
    ctx.drawImage(wax,0,0,200,200);
    ctx.globalAlpha = .85 + .13*flutter;
    light(ctx,100,109,88,97,[[0,'#fff69ee0'],[.18,'#ffd56187'],[.44,'#ffac3636'],[.73,'#ff9b2212'],[1,'#ff942400']]);
    light(ctx,100,117,29,48,[[0,'#ffeda5ac'],[.44,'#ffbe4890'],[1,'#ff8c1d00']]);
    ctx.globalAlpha = 1;
    const flame = gradient(ctx.createLinearGradient(0,tip,0,130),[
      [0,'#f78a23b0'],[.25,'#ffbc35'],[.69,'#fff098'],[.85,'#ffdb74'],[1,'#847aff66']
    ]);
    const x = 101 + lean;
    fill(ctx,flame,`M99 129 C80 121 ${99+lean} 99 ${x} ${tip} C${104+lean} 98 122 121 99 129Z`);
    fill(ctx,'#fffde3',`M99 125 C86 119 ${99+lean} 99 ${x} ${tip+7} C${103+lean} 100 114 118 99 125Z`);
    light(ctx,100,127,8,10,[[0,'#29213ec4'],[.66,'#6257b573'],[1,'#5356ce00']]);
    fill(ctx,'#462116','M98.7 132 Q99.3 125 96 121 L98.6 120 Q102 125 101 132 Z');
    light(ctx,97.6,120.5,2.6,3.1,[[0,'#ffe597'],[.48,'#ff822d'],[1,'#af1a0000']]);
  }
  function sync() {
    clearInterval(timer);
    if (!active || document.hidden) return;
    paint();
    if (!reduced.matches) timer = setInterval(paint, 50);
  }
  return {
    start() {
      if (active) return;
      if (!wax) prepare();
      active = true;
      canvas.hidden = false;
      document.addEventListener('visibilitychange', sync);
      reduced.addEventListener('change', sync);
      sync();
    },
    stop() {
      active = false;
      canvas.hidden = true;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
    }
  };
}
// Sanctuary controls live in the same world as the free walk and guided visit.
let visitTools;
function makeVisitTools(world){
 const controls=$('sanctuaryActions'),bar=$('statueNav'),enroute=$('approachBar');
 const exit=$('endPrayer'),veil=$('visitVeil'),votive=makeVotive(exit);
 let routes,collection,angel,walk=null,selection=null,origin=null,prayer=null;
 let viewZoom=1,prayerTime=0,firstPrayer=true,tapTimer=0;
 function catalogue(){
  if(!routes){
   routes=makePilgrimRoutes();
   angel=routes.items.find(q=>q.id==='angel');
   collection=[angel,...routes.items.filter(q=>q!==angel&&q.id!=='altar')];
  }
  return routes;
 }
 const wake=()=>{lastAction=performance.now()};
 const remember=()=>({p:player.p.clone(),yaw:player.yaw,pitch:player.pitch,zoom:camera.zoom,flying:player.flying});
 function restore(v){
  player.p.copy(v.p);player.yaw=v.yaw;player.pitch=v.pitch;player.flying=v.flying;
  magnify(v.zoom);refresh();wake()
 }
 function soften(ms=295){
  if(reduced||!veil.animate)return;
  for(const anim of veil.getAnimations())anim.cancel();
  veil.animate([{opacity:.83},{opacity:0}],{duration:ms,easing:'ease-out'})
 }
 function sync(){
  const active=!touring&&!prayer,inside=!player.flying&&Math.hypot(player.p.x,player.p.z)<16.05;
  const normal=active&&inside&&!selection&&!walk;
  if(controls.hidden===normal)controls.hidden=!normal;
  if($('statues').hidden===normal)$('statues').hidden=!normal;
  if(bar.hidden===!!(active&&selection&&!walk))bar.hidden=!(active&&selection&&!walk);
  if(enroute.hidden===!!(active&&walk))enroute.hidden=!(active&&walk)
 }
 function cancelTap(){clearTimeout(tapTimer);tapTimer=0}
 function reset(){
  const reframed=!!selection;
  cancelTap();walk=selection=origin=null;
  if(reframed)magnify(1);
  sync();wake()
 }
 function interrupt(){
  cancelTap();
  if(!walk)return false;
  reset();return true
 }
 function stopInput(){
  keys.clear();stickX=stickY=0;$('pad').firstChild.style.transform='';
  $('guide').classList.remove('show');closePanels()
 }
 function fixedView(item){
  // Preserve the familiar portrait framing of the first aisle angel.
  if(item===angel){
   const [,fly,x,y,z,tx,ty,tz]=views[6],u=camera.aspect<.86?.152:0;
   const px=mix(x,tx,u),pz=mix(z,tz,u);
   player.p.set(px,ground(px,pz)+1.64,pz);aim(V(tx,ty,tz));viewZoom=1;
  }else{
   player.p.copy(item.eye);aim(item.aim);viewZoom=clamp(item.zoom,1,3.6)
  }
  player.flying=false;magnify(viewZoom);refresh();wake()
 }
 function present(item,arrived=false){
  walk=null;selection=item.id==='altar'?null:item;
  if(!arrived){soften();fixedView(item)}
  else{viewZoom=camera.zoom;magnify(viewZoom);wake()}
  if(selection){
   const index=collection.indexOf(selection)+1;
   const counter=$('statuePosition');
   counter.textContent=index+' / '+collection.length;
   counter.setAttribute('aria-label',(item.title||'Statue')+', '+index+' of '+collection.length);
  }else origin=null;
  sync()
 }
 function browse(){
  catalogue();stop();stopInput();cancelTap();origin=remember();
  present(angel);world.focus({preventScroll:true})
 }
 function step(delta){
  if(!selection)return;
  const i=collection.indexOf(selection);
  present(collection[(i+delta+collection.length)%collection.length])
 }
 function back(){
  if(!origin)return;
  const v=origin;reset();soften();restore(v);sync();world.focus({preventScroll:true})
 }
 $('statues').onclick=browse;
 $('prevStatue').onclick=()=>step(-1);
 $('nextStatue').onclick=()=>step(1);
 $('leaveStatues').onclick=back;
 $('stopApproach').onclick=()=>{interrupt();world.focus()};
 function begin(item){
  if(!item||player.flying||prayer||selection||walk)return;
  const path=catalogue().pathTo(item);
  if(!path){note('Move closer for a clear path');return}
  stop();stopInput();origin=remember();
  if(reduced){present(item);return}
  const points=[{x:player.p.x,z:player.p.z,at:0}];
  let length=0;
  for(const q of path){
   const last=points[points.length-1],d=Math.hypot(q.x-last.x,q.z-last.z);
   if(d<.00001)continue;
   length+=d;points.push({x:q.x,z:q.z,at:length})
  }
  // Ramp gently to walking pace. Use the same collision test as the pad.
  const duration=Math.max(1.06,length/3.45+.62);
  walk={points,length,duration,item,elapsed:0,index:1};
  wake();sync()
 }
 function follow(dt){
  const w=walk,p=player.p;w.elapsed+=dt;
  const t=clamp(w.elapsed/w.duration,0,1),edge=Math.min(.31,.61/w.duration);
  const fraction=(t<edge?t*t/(2*edge):t>1-edge?1-edge-(1-t)**2/(2*edge):t-edge/2)/(1-edge);
  const dist=clamp(fraction,0,1)*w.length;
  if(w.points.length>1){
   while(w.index<w.points.length-1&&dist>w.points[w.index].at)w.index++;
   const a=w.points[w.index-1],b=w.points[w.index],u=clamp((dist-a.at)/(b.at-a.at),0,1);
   const x=mix(a.x,b.x,u),z=mix(a.z,b.z,u);
   if(!canWalk(x,z)){interrupt();note('Move closer for a clear path');return}
   p.set(x,mix(p.y,ground(x,z)+1.64,1-Math.exp(-dt*18)),z)
  }
  const item=w.item,start=smooth(0,.73,w.elapsed),finish=smooth(0,Math.min(1.32,w.duration),w.duration-w.elapsed);
  const dx=p.x-item.aim.x,dz=p.z-item.aim.z;
  const angle=Math.atan2(dx,dz)-origin.yaw;
  player.yaw=origin.yaw+Math.atan2(Math.sin(angle),Math.cos(angle))*start;
  player.pitch=mix(origin.pitch,Math.atan2(item.aim.y-p.y,Math.hypot(dx,dz)),start);
  const z=mix(mix(1,origin.zoom,1-start),item.zoom,1-finish);
  if(Math.abs(z-camera.zoom)>.001)magnify(z);
  if(t===1){
   player.p.copy(item.eye);aim(item.aim);magnify(item.zoom);present(item,true)
  }
 }
 function single(x,y){
  if(player.flying||prayer||selection||walk||touring||keys.size)return;
  cancelTap();
  tapTimer=setTimeout(()=>{
   tapTimer=0;
   if(document.hidden||$('send').open||!$('manual').hidden||prayer||selection||walk||touring||player.flying||keys.size||stickX||stickY)return;
   const item=catalogue().pick(x,y);
   if(item)begin(item)
  },390)
 }
 function prayerLens(){
  const half=camera.fov*Math.PI/360;
  const zoom=Math.tan(half)/Math.max(.443,.258/camera.aspect);
  return clamp(zoom,1,3.6)
 }
 function pray(){
  if(prayer)return;
  stop();cancelTap();stopInput();
  prayer=remember();prayerTime=reduced?2:0;
  $('hud').inert=true;world.inert=true;document.body.classList.add('praying');
  soften(650);player.flying=false;player.p.set(0,ground(0,-4.25)+1.64,-4.25);
  aim(V(0,3.67,-13.05));magnify(prayerLens()*(reduced?1:.92));
  exit.hidden=false;exit.classList.toggle('show-tip',firstPrayer);firstPrayer=false;
  votive.start();sync();exit.focus({preventScroll:true});wake()
 }
 function leavePrayer(){
  if(!prayer)return;
  const v=prayer;prayer=null;votive.stop();exit.hidden=true;exit.classList.remove('show-tip');
  document.body.classList.remove('praying');$('hud').inert=false;world.inert=false;
  soften(360);restore(v);sync();world.focus({preventScroll:true})
 }
 $('pray').onclick=pray;exit.onclick=leavePrayer;
 function advance(dt){
  if(prayer){
   if(prayerTime<1.4){
    prayerTime+=dt;magnify(prayerLens()*(.92+.08*smooth(0,1.4,prayerTime)))
   }
   return true
  }
  if(walk){follow(dt);return true}
  return false
 }
 function key(e){
  const code=e.code;
  if(prayer){
   if(code==='Escape'||code==='KeyP'){e.preventDefault();leavePrayer()}
   if(code==='KeyM'&&!e.repeat)$('audio').click();
   return true
  }
  if(code==='Escape'&&$('manual').hidden&&(selection||walk)){if(walk)interrupt();else back();return true}
  if(code==='KeyP'&&$('manual').hidden&&!controls.hidden&&!e.repeat){pray();return true}
  if(selection&&(code==='ArrowLeft'||code==='ArrowRight')&&!e.shiftKey){
   e.preventDefault();if(!e.repeat)step(code==='ArrowLeft'?-1:1);return true
  }
  return false
 }
 function resetDetail(){
  if(selection)fixedView(selection);else magnify(1)
 }
 function resizeVisit(){
  if(prayer)magnify(prayerLens());
  else if(selection)fixedView(selection);
  wake()
 }
 addEventListener('blur',cancelTap);
 return {sync,reset,interrupt,advance,cancelTap,single,step,key,resizeVisit,catalogue,
  canSwipe:()=>!!selection&&camera.zoom<=viewZoom+.04,
  get baseZoom(){return selection?viewZoom:1},
  resetDetail,
  get active(){return !!walk||!!prayer&&prayerTime<1.4},
  get target(){return walk?.item.id||selection?.id||null},
  get isPraying(){return !!prayer}}
}
function setupControls(){
 for(const evt of ['pointerdown','pointermove','keydown','resize','focus','visibilitychange'])addEventListener(evt,()=>{lastAction=performance.now()},{passive:true});
 let host=null;
 if(window!==window.parent){
  try{
   const site=window.parent.cathedralVisit;
   if(site&&site.frame.contentWindow===window)host=site;
  }catch{}
 }
 host?.early?.remove();
 const bed=host?.sound||new Audio();
 bed.loop=true;
 if(!host)bed.volume=.7;
 let muted=host?.mute||false;
 if(!host){try{muted=localStorage.getItem('valley.muted')==='1'}catch{}}
 let enabled=!muted&&!bed.paused,attempt=0;
 const speaker=$('audio');
 function syncAudio(){
  $('soundOn').style.display=enabled?'':'none';$('soundOff').style.display=enabled?'none':'';
  $('audio').setAttribute('aria-pressed',String(enabled));const soundLabel=enabled?'Mute music':'Enable music';
  $('audio').setAttribute('aria-label',soundLabel);$('audio').title=soundLabel+' (M)';
 }
 function pauseBed(){
  ++attempt;bed.pause();enabled=false;syncAudio()
 }
 async function listen(manual=false){
  if(document.hidden||muted)return;
  const id=++attempt;
  if(!bed.src)bed.src=MUSIC;
  try{
   await bed.play();
   if(id!==attempt||muted||document.hidden)return;
   enabled=true;syncAudio()
  }catch{
   if(id!==attempt)return;
   enabled=false;syncAudio();if(manual)note('Sound could not start in this browser.')
  }
 }
 speaker.onclick=()=>{
  muted=enabled||!bed.paused;
  if(host)host.mute=muted;
  try{localStorage.setItem('valley.muted',muted?'1':'0')}catch{}
  if(muted)pauseBed();else listen(true)
 };
 // Direct links may open without a user gesture. Retry on the first
 // interaction, without turning a deliberate mute back on.
 const wake=e=>{
  if(!muted&&!enabled&&bed.paused&&e.code!=='KeyM'&&!speaker.contains(e.target)&&!e.target.closest('a'))listen()
 };
 for(const event of ['pointerdown','touchend','keydown'])addEventListener(event,wake,{passive:true});
 syncAudio();if(!muted&&!enabled)listen();
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseBed();else listen()});
 addEventListener('pagehide',pauseBed);addEventListener('pageshow',e=>{if(e.persisted)listen()});
 const world=$('world');
 visitTools=makeVisitTools(world);
 $('mode').onclick=switchMode;$('tour').onclick=flyover;
 $('help').onclick=()=>{const show=$('manual').hidden;closePanels();$('manual').hidden=!show;$('help').setAttribute('aria-expanded',String(show))};
 $('manual').querySelector('button').onclick=()=>{closePanels();$('help').focus()};
 $('full').onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>note('Full screen is unavailable in this window.'))};
 if(!document.fullscreenEnabled)$('full').hidden=true;
 const moving=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyQ','KeyE','KeyI','KeyJ','KeyK','KeyL'];
 addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  const c=e.code;visitTools.cancelTap();
  if(!$('send').open&&visitTools.key(e))return;
  if($('send').open||(c==='Space'&&e.target.closest('button,a,input')))return;
  if(moving.includes(c)){e.preventDefault();stop();visitTools.reset();closePanels();keys.add(c);return}
  if(c.startsWith('Shift')){keys.add(c);return}
  if(c==='Space')e.preventDefault();
  if(e.repeat)return;
  if(c==='Equal'||c==='NumpadAdd')magnify(camera.zoom*1.35);
  if(c==='Minus'||c==='NumpadSubtract')magnify(camera.zoom/1.35);
  if(/^Digit[1-9]$/.test(c))jumpTo(Number(c.at(-1))-1);
  if(c==='KeyR')jumpTo(0);
  if(c==='KeyM')$('audio').click();
  if(c==='Space')flyover();
  if(c==='KeyF')switchMode();
  if(c==='KeyH'){closePanels();$('hud').classList.toggle('quiet')}
  if(c==='Slash')$('help').click();
  if(c==='Escape'){if(!$('manual').hidden)$('help').focus();stop();closePanels();$('hud').classList.remove('quiet')}
 });
 addEventListener('keyup',e=>keys.delete(e.code));
 let drag=null,span=0,tap=null,prior=null;
 const fingers=new Map();
 const gap=()=>{const [a,b]=fingers.values();return Math.max(8,Math.hypot(b[0]-a[0],b[1]-a[1]))};
 const inspectAt=(x,y)=>{
  if(camera.zoom>visitTools.baseZoom+.04){visitTools.resetDetail();return}
  camera.updateMatrixWorld();
  const r=world.getBoundingClientRect();
  aim(V((x-r.left)*2/r.width-1,1-(y-r.top)*2/r.height,.2).unproject(camera));
  magnify(visitTools.baseZoom*2.35)
 };
 $('resetZoom').onclick=()=>{visitTools.interrupt();visitTools.resetDetail();world.focus()};
 let swipe=null;
 // Some mobile browsers skip a simulated click after a quick swipe. Handle
 // the next deliberate tap on a visit control at touchend, only once.
 for(const button of document.querySelectorAll('.visit-bar button,#tour,#mode,#resetZoom')){
  let start=null;
  button.addEventListener('touchstart',e=>{
   start=e.touches.length===1?e.touches[0]:null
  },{passive:true});
  button.addEventListener('touchcancel',()=>{start=null},{passive:true});
  button.addEventListener('touchend',e=>{
   const a=start,b=e.changedTouches[0];start=null;
   if(!a||!b||e.touches.length||!e.cancelable)return;
   e.preventDefault();
   if(Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)>12||!button.contains(document.elementFromPoint(b.clientX,b.clientY)))return;
   button.click()
  },{passive:false})
 }
 addEventListener('pointerdown',e=>{
  if(e.target!==world){visitTools.cancelTap();prior=null}
 },true);
 world.onpointerdown=e=>{
  closePanels();world.focus({preventScroll:true});world.setPointerCapture(e.pointerId);
  const interrupted=visitTools.interrupt();
  fingers.set(e.pointerId,[e.clientX,e.clientY]);
  if(fingers.size===1){
   drag=[e.clientX,e.clientY,e.pointerId];swipe=null;
   tap=interrupted?null:[e.clientX,e.clientY,e.timeStamp];
   if(interrupted)prior=null;
  }else{
   stop();tap=prior=drag=swipe=null;span=gap();
  }
 };
 world.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return;
  fingers.set(e.pointerId,[e.clientX,e.clientY]);
  if(fingers.size>=2){
   const next=gap();magnify(camera.zoom*next/span);span=next;return
  }
  if(!drag||drag[2]!==e.pointerId||swipe)return;
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1];
  if(tap){
   if(Math.hypot(dx,dy)<8)return;
   tap=prior=null;
   if(visitTools.canSwipe()&&Math.abs(dx)>Math.abs(dy)*1.25){swipe=drag;return}
  }
  stop();
  const s=(e.pointerType==='touch'?.004:.0033)/camera.zoom;
  player.yaw-=dx*s;player.pitch=clamp(player.pitch-dy*s,-1.545,1.54);
  drag=[e.clientX,e.clientY,e.pointerId]
 };
 world.onpointerup=e=>{
  if(swipe&&swipe[2]===e.pointerId){
   const dx=e.clientX-swipe[0];
   if(Math.abs(dx)>40)visitTools.step(dx<0?1:-1)
  }else if(tap&&e.timeStamp-tap[2]<290){
   if(prior&&tap[2]-prior[2]<390&&Math.hypot(tap[0]-prior[0],tap[1]-prior[1])<32){
    stop();inspectAt(tap[0],tap[1]);prior=null
   }else{
    prior=tap;visitTools.single(tap[0],tap[1])
   }
  }
  tap=swipe=null
 };
 world.onlostpointercapture=e=>{
  fingers.delete(e.pointerId);tap=drag=swipe=null;
  if(fingers.size===1){const [id,p]=fingers.entries().next().value;drag=[...p,id]}
 };
 world.oncontextmenu=e=>e.preventDefault();
 const pad=$('pad');
 const steer=e=>{const r=pad.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2,t=Math.max(31,Math.hypot(x,y));stickX=x/t;stickY=y/t;pad.firstChild.style.transform='translate('+stickX*30+'px,'+stickY*30+'px)'};
 pad.onpointerdown=e=>{stop();visitTools.reset();pad.setPointerCapture(e.pointerId);steer(e)};
 pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))steer(e)};
 pad.onlostpointercapture=()=>{stickX=stickY=0;pad.firstChild.style.transform=''};
 for(const b of $('lift').children){
  b.onpointerdown=e=>{stop();visitTools.reset();b.setPointerCapture(e.pointerId);keys.add(b.dataset.key)};
  b.onlostpointercapture=()=>keys.delete(b.dataset.key)
 }
 addEventListener('blur',()=>{fingers.clear();tap=prior=drag=null;keys.clear();pad.onlostpointercapture();last=0});
 addEventListener('resize',()=>{resize();visitTools.resizeVisit()});
}
async function boot(){
 resize();await loadMaps();lightValley();makeChurch(ctx);const nave=makeInterior(ctx);makeVillage(ctx);makeApproach(ctx);makeTrees(ctx);makeTerrain();
 if(handheld)limitHiddenScenery(nave);
 renderer.shadowMap.needsUpdate=true;finish=makeFinish();setupControls();
 const entry=destinations.indexOf(options.get('view'));
 jumpTo(Math.max(0,entry));
 if(options.get('tour')==='1')flyover();
 if(options.has('qa')&&['127.0.0.1','localhost'].includes(location.hostname)){
  window.inspectValley={visitTools,hasPausedTour,player,scene,camera,renderer,ground,canWalk,occupied,move,display,keys,jumpTo,route,updateTour,
    get frames(){return frames},get tourTime(){return tourTime},get touring(){return touring}};
 }
 requestAnimationFrame(frame)
}
boot().catch(e=>{problem(e);console.error(e)})
