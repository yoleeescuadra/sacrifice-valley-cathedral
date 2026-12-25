(()=>{
 const $=id=>document.getElementById(id);
 const current=new URL(location.href);
 if(current.searchParams.has('lang')){
  current.searchParams.delete('lang');
  history.replaceState(history.state,'',current);
 }
 const base='https://yoleeescuadra.github.io/sacrifice-valley-cathedral/';
 const box=$('send'),share=$('share'),link=$('link');
 let url=base,title;
 function destination(){
  const page=document.documentElement.dataset, id=page.here??page.place;
  const place=id==='basilica'?'natures-basilica':id==='calvary'?'calvary':'cathedral';
  title=id==='basilica'?'Nature’s Basilica · Sacrifice Valley':id==='calvary'?'Calvary · Sacrifice Valley':'Sacrifice Valley Cathedral';
  link.value=url=base+(place==='cathedral'?'':place+'.html');
  link.setAttribute('aria-label',title+' link');
  const png=place+'-qr.png';
  if(box.querySelector('img').getAttribute('src')!==png)box.querySelector('img').src=png;
  $('qr').href=png;$('qr').download='Sacrifice-Valley-'+place+'-QR.png';
  $('copied').textContent='';
 }
 destination();
 $('native').hidden=!navigator.share;
 share.onclick=()=>{destination();document.activeElement.blur();box.showModal();$('copy').focus()};
 $('dismiss').onclick=()=>box.close();
 box.onclose=()=>share.focus();
 box.addEventListener('click',e=>{if(e.target===box)box.close()});
 link.onclick=()=>link.select();
 $('copy').onclick=async()=>{
   let ok=false;
   try{await navigator.clipboard.writeText(url);ok=true}catch{
    link.focus();link.select();try{ok=document.execCommand('copy')}catch{}
   }
   $('copied').textContent=ok?'Link copied.':'Copy the selected link.';
 };
 $('native').onclick=async()=>{try{await navigator.share({title,url})}
   catch(e){if(e.name!=='AbortError')$('copied').textContent='Use Copy link instead.'}};
 if($('back')){
  if(parent!==window)try{
   const host=parent.cathedralVisit;
   if(host?.frame.contentWindow===window){
    for(const name of ['back','leave'])$(name).onclick=e=>{e.preventDefault();host.leave(name==='leave')};
   }
  }catch{}
 }
})();
