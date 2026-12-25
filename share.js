(()=>{
 const $=id=>document.getElementById(id),fil=new URLSearchParams(location.search).get('lang')==='fil';
 const url='https://yoleeescuadra.github.io/sacrifice-valley-cathedral/'+(fil?'?lang=fil':'');
 const box=$('send'),share=$('share'),link=$('link');
 link.value=url;
 if(fil){
  document.documentElement.lang='fil';
  $('cta').textContent='Ibahagi ang pagbisita';$('copy').textContent='Kopyahin ang link';
  $('native').textContent='Ibahagi sa app';$('qr').textContent='I-download ang QR code';
  $('dismiss').setAttribute('aria-label','Isara');link.setAttribute('aria-label','Link sa katedral');
  share.setAttribute('aria-label','Ibahagi');
 }
 $('native').hidden=!navigator.share;
 share.onclick=()=>{document.activeElement.blur();box.showModal();$('copy').focus()};
 $('dismiss').onclick=()=>box.close();
 box.onclose=()=>share.focus();
 box.addEventListener('click',e=>{if(e.target===box)box.close()});
 link.onclick=()=>link.select();
 $('copy').onclick=async()=>{
   let ok=false;
   try{await navigator.clipboard.writeText(url);ok=true}catch{
    link.focus();link.select();try{ok=document.execCommand('copy')}catch{}
   }
   $('copied').textContent=ok?(fil?'Nakopya na ang link.':'Link copied.'):(fil?'Kopyahin ang napiling link.':'Copy the selected link.');
 };
 $('native').onclick=async()=>{try{await navigator.share({title:'Sacrifice Valley Cathedral',url})}
   catch(e){if(e.name!=='AbortError')$('copied').textContent=fil?'Kopyahin ang link sa itaas.':'Use Copy link instead.'}};
 if($('back')){
  const back=fil?'./?lang=fil':'./';$('back').href=back;$('leave').href=back+'#gallery';
  if(parent!==window)try{
   const host=parent.cathedralVisit;
   if(host?.frame.contentWindow===window){
    for(const name of ['back','leave'])$(name).onclick=e=>{e.preventDefault();host.leave(name==='leave')};
   }
  }catch{}
  if(fil){$('back').setAttribute('aria-label','Bumalik sa simula');$('leave').textContent='Tingnan ang mga larawan';}
 }
})();
