function compactVisit(){
 const connection=navigator.connection;
 return matchMedia('(pointer: coarse), (max-width: 720px)').matches ||
   !!connection?.saveData || /^(slow-2g|2g|3g)$/.test(connection?.effectiveType) ||
   (connection?.downlink>0&&connection.downlink<2.5)
}
// An MP3 prefix gives the music a head start without competing for all of the
// scene's download time. Keep the browser's standard audio element and controls.
let loadedTrack;
function startMusic(host,url){
 const el=host.sound;
 el.dataset.track=url;
 if(loadedTrack){
  const cached=URL.createObjectURL(loadedTrack);
  host.cancelMusic=()=>URL.revokeObjectURL(cached);
  el.src=cached;
  return
 }
 if(!window.MediaSource?.isTypeSupported?.('audio/mpeg')){el.src=url;return}
 const controller=new AbortController(),signal=controller.signal;
 const source=new MediaSource(),objectUrl=URL.createObjectURL(source);
 const cancel=()=>{controller.abort();URL.revokeObjectURL(objectUrl)};
 host.cancelMusic=cancel;
 const fallback=()=>{
  if(signal.aborted)return;
  const time=el.currentTime;
  cancel();
  el.src=url;
  if(time>0)el.currentTime=time;
  if(!host.mute&&!document.hidden)el.play().catch(()=>{})
 };
 el.addEventListener('error',fallback,{once:true,signal});
 source.addEventListener('sourceopen',async()=>{
  try{
   const audio=source.addSourceBuffer('audio/mpeg');
   function append(data){
    return new Promise((resolve,reject)=>{
     audio.onupdateend=resolve;
     audio.onerror=reject;
     audio.appendBuffer(data)
    })
   }
   const get=range=>fetch(url,{headers:{Range:'bytes='+range},signal});
   const r=await get('0-48716');
   if(!r.ok)throw Error('Intro unavailable');
   const head=await r.arrayBuffer();
   const parts=[head];
   await append(head);
   if(r.status===206){
    // At 64 kbps this first part contains six seconds. Leave time to
    // fetch the remainder even if the visitor is on a poor connection.
    await new Promise(resolve=>setTimeout(resolve,Math.min(2250,2200*(navigator.connection?.downlink||1))));
    if(signal.aborted)return;
    const rest=await get(head.byteLength+'-');
    if(!rest.ok)throw Error('Stream interrupted');
    if(rest.status===206&&rest.body?.getReader){
     // Give the player usable frames as they arrive, including below 1 Mbps.
     const reader=rest.body.getReader();
     let count=0;
     while(!signal.aborted){
      const {value,done}=await reader.read();
      if(done)break;
      parts.push(value);count+=value.byteLength;
      await append(value)
     }
     const bytes=Number(rest.headers.get('Content-Length'));
     if(bytes&&count!==bytes)throw Error('Incomplete music')
    }else{
     const tail=await rest.arrayBuffer();
     parts.push(rest.status===206?tail:tail.slice(head.byteLength));
     await append(parts[1])
    }
   }
   if(signal.aborted)return;
   source.endOfStream();
   loadedTrack=new Blob(parts,{type:'audio/mpeg'})
  }catch{fallback()}
 },{once:true,signal});
 el.src=objectUrl
}
(() => {
 const $=id=>document.getElementById(id);
 const views=[
  ['cathedral','Cathedral','White ribs fan out across the circular roof beside a slender bell tower.'],
  ['steps','Entrance','Curved white steps lead to the open blue gate.'],
  ['sanctuary','Sanctuary','God the Father raises both arms above a white dove and a crucifix framed by a red heart.'],
  ['angel','Aisle angel','A winged angel holds gathered cloth beside a column.'],
  ['shrine','Side shrine','The Sacred Heart stands beside a figure in maroon carrying a cross.'],
  ['santiago','Santiago','Santiago wears a blue mantle and holds a book and a staff in the courtyard.'],
  ['dome','Dome','A cross crowns the white dome ringed with blue windows.'],
  ['bridge','Bridge','A narrow bridge with white rails leads into the trees.'],
  ['cross','Hillside cross','Gold figures surround a white cross on a wooded hillside.']
 ];
 const imageUrl=(id,thumb=false)=>'gallery/'+id+(thumb?'-thumb':'')+'.webp'+(id==='sanctuary'||id==='steps'?'?v=3':'');
 let at=0,active=false,observer;
 function openGallery(){
  if(active)return;
  active=true;observer?.disconnect();
  for(const img of $('strip').querySelectorAll('img'))img.src=img.dataset.src;
  show(at)
 }
 function show(i){
  at=(i+views.length)%views.length;
  const [id,name,description]=views[at];
  $('count').textContent='0'+(at+1)+' / 0'+views.length;
  $('viewName').textContent=name;
  if(active)$('photo').src=imageUrl(id);
  $('photo').alt=description;
  $('visit').href='walk.html?view='+id;
  Array.from($('strip').children).forEach((el,index)=>el.setAttribute('aria-current',String(index===at)));
 }
 views.forEach((item,i)=>{
  const b=document.createElement('button'),img=new Image();b.setAttribute('aria-label',item[1]);
  img.alt='';img.loading='lazy';img.width=240;img.height=135;img.dataset.src=imageUrl(item[0],true);
  b.append(img);b.onclick=()=>{openGallery();show(i)};$('strip').append(b);
 });
 $('next').onclick=()=>{openGallery();show(at+1)};$('prev').onclick=()=>{openGallery();show(at-1)};
 $('gallery').addEventListener('focusin',openGallery);
 document.querySelector('.browse').addEventListener('click',openGallery);
 $('gallery').onkeydown=e=>{
   if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
   e.preventDefault();show(at+(e.key==='ArrowRight'?1:-1));
   if($('strip').contains(document.activeElement))$('strip').children[at].focus();
 };
 let touch;
 $('photo').addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
 $('photo').addEventListener('touchend',e=>{
   if(!touch)return;const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
   if(Math.abs(dx)>Math.max(48,Math.abs(dy)*1.5))show(at-Math.sign(dx));touch=null;
 },{passive:true});
 // Keep the original user gesture for sound, including on mobile Safari.
 // Ordinary links still work for open-in-new-tab and direct visits.
 const site=document.querySelector('main');
 let visit=null,returnTarget,showAlbum=false;
 function enter(href,source){
  if(visit)return;
  const address=new URL(href,location);
  if(address.origin!==location.origin||!address.pathname.endsWith('/walk.html'))return;
  returnTarget=source;
  const frame=document.createElement('iframe');
  frame.title='Cathedral visit';
  frame.id='visitFrame';frame.allow='autoplay; fullscreen; web-share';frame.allowFullscreen=true;
  const sound=new Audio();
  let mute=false;try{mute=localStorage.getItem('valley.muted')==='1'}catch{}
  sound.loop=true;sound.volume=.7;
  const early=document.createElement('button');
  early.id='loadingSound';
  const label=()=>{early.textContent=visit.mute?'Unmute':'Mute'};
  const play=()=>{
   if(!sound.src){if(compactVisit())startMusic(visit,'art/quiet-mobile.mp3');else sound.src='art/a-quiet-prayer.mp3'}
   sound.play().catch(()=>{});
  };
  visit=window.cathedralVisit={frame,sound,mute,early,leave:gallery=>{showAlbum=gallery;history.back()}};
  early.onclick=()=>{
   visit.mute=!visit.mute;
   try{localStorage.setItem('valley.muted',visit.mute?'1':'0')}catch{}
   if(visit.mute)sound.pause();else play();
   label()
  };
  label();if(!mute)play();
  frame.src=address.href;site.inert=true;
  document.documentElement.classList.add('visiting');
  document.body.append(frame,early);
  frame.focus();
 }
 function exit(){
  if(!visit)return;
  visit.cancelMusic?.();visit.sound.pause();visit.sound.removeAttribute('src');visit.sound.load();
  visit.early.remove();visit.frame.remove();visit=null;delete window.cathedralVisit;
  site.inert=false;document.documentElement.classList.remove('visiting');
  if(showAlbum){openGallery();showAlbum=false;$('gallery').scrollIntoView({behavior:'instant'});$('next').focus({preventScroll:true})}
  else returnTarget?.focus({preventScroll:true});
 }
 for(const a of document.querySelectorAll('a[data-walk],a#visit')){
  a.addEventListener('click',e=>{
   if(e.button!==0||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||location.protocol==='file:')return;
   if(visit)return;
   e.preventDefault();
   const url=a.href;
   history.pushState({cathedral:true},'',url);enter(url,a)
  });
 }
 addEventListener('popstate',e=>{if(e.state?.cathedral)enter(location.href,returnTarget);else exit()});
 addEventListener('pagehide',()=>visit?.sound.pause());
 addEventListener('pageshow',e=>{if(e.persisted&&visit&&!visit.mute)visit.sound.play().catch(()=>{})});
 show(0);
 // Native lazy loading still downloads the next screen on many phones.
 if(location.hash==='#gallery'||!('IntersectionObserver' in window))openGallery();
 else {
  observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting&&e.intersectionRatio>0))openGallery()
  },{threshold:.01});
  observer.observe($('photo'))
 }
})();
