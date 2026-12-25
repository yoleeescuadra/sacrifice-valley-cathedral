(()=>{
 const $=id=>document.getElementById(id);
 const current=new URL(location.href);
 if(current.searchParams.has('lang')){
  current.searchParams.delete('lang');
  history.replaceState(history.state,'',current);
 }
 const url='https://yoleeescuadra.github.io/sacrifice-valley-cathedral/';
 const box=$('send'),share=$('share'),link=$('link');
 link.value=url;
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
   $('copied').textContent=ok?'Link copied.':'Copy the selected link.';
 };
 $('native').onclick=async()=>{try{await navigator.share({title:'Sacrifice Valley Cathedral',url})}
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
