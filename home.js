(() => {
 const $=id=>document.getElementById(id);
 const fil=new URLSearchParams(location.search).get('lang')==='fil';
 const walkUrl=href=>{const url=new URL(href,location); if(fil)url.searchParams.set('lang','fil'); return url.href};
 if(fil){
  document.documentElement.lang='fil';
  document.querySelectorAll('[data-fil]').forEach(el=>el.textContent=el.dataset.fil);
  document.querySelectorAll('[data-alt]').forEach(el=>el.alt=el.dataset.alt);
  document.querySelectorAll('[data-walk]').forEach(el=>el.href=walkUrl(el.href));
  $('lang').lang='en';$('lang').textContent='English';$('lang').setAttribute('aria-label','Switch to English');
  $('prev').setAttribute('aria-label','Naunang tanawin');$('next').setAttribute('aria-label','Susunod na tanawin');
  $('strip').setAttribute('aria-label','Pumili ng tanawin');
 }
 $('lang').onclick=()=>{const url=new URL(location);if(fil)url.searchParams.delete('lang');else url.searchParams.set('lang','fil');location.href=url.href};
 const views=[
  ['cathedral','The cathedral','Ang katedral','White ribs fan out from the blue cupola across the circular roof. A slender bell tower stands beside the curved steps.','Mula sa asul na tambol ng simboryo, nakalatag ang mga puting guhit sa bilog na bubong. Katabi ng kurbadong hagdan ang kampanaryo.'],
  ['steps','The entrance','Ang pasukan','The blue gates follow the curve of the forecourt. Climb the white steps and go through the opening to the right of the sign.','Nakahilera ang mga asul na tarangkahan sa harap. Akyatin ang puting hagdan at pumasok sa kanan ng karatula.'],
  ['sanctuary','Inside the church','Sa loob ng simbahan','White columns rise from the tiled floor. A shaft of light falls across the altar. This view is an interpretation of historical photographs.','Mula sa sahig na may baldosa, patayo ang mga puting haligi. Tumatama ang sinag ng liwanag sa altar. Batay sa mga lumang larawan ang tanawing ito.'],
  ['angel','The aisle angel','Anghel sa pasilyo','An angel holds gathered cloth beside a column. In 3D, pinch or double-tap to see the painted face and carved wings up close.','Hawak ng anghel ang nakatiklop na tela sa tabi ng haligi. Sa 3D, mag-tap nang dalawang beses para makita nang malapitan ang mukha at mga pakpak.'],
  ['shrine','Beside the altar','Sa tabi ng altar','Look to the right of the sanctuary for the Sacred Heart and a figure carrying a cross in a maroon robe with gold embroidery.','Sa kanan ng altar, makikita ang Kamahal-mahalang Puso ni Hesus at ang Nazarenong may pasang krus at suot na damit na may burdang ginto.'],
  ['santiago','Santiago in the courtyard','Si Santiago sa patyo','A blue mantle falls over a white tunic. Look for the closed book and rough staff, then walk along the fence to see the other apostles.','Nakapatong sa puting damit ang asul na balabal. Tingnan ang aklat at tungkod, saka maglakad sa tabi ng bakod para makita ang iba pang apostol.'],
  ['dome','Above the roof','Sa ibabaw ng bubong','A slender cross rises from the white dome, with blue-framed windows all around its base.','Sa tuktok ng puting simboryo nakatayo ang krus. Napapalibutan ng mga bintanang may asul na kuwadro ang ibaba nito.'],
  ['bridge','The approach','Ang tulay','A narrow bridge with white railings leads into the trees. Follow the road toward the hillside cross.','Patungo sa mga puno ang makitid na tulay na may puting barandilya. Sundan ang daan papunta sa krus sa burol.'],
  ['cross','The hillside cross','Ang krus sa burol','A white cross stands among the trees on a stone terrace. Gold-colored figures gather at its foot.','Nakatayo ang puting krus sa gitna ng mga puno sa batong terasa. Nasa paanan nito ang mga rebultong kulay ginto.']
 ];
 let at=0;
 function show(i){
  at=(i+views.length)%views.length;
  const item=views[at],caption=item[fil?4:3];
  $('count').textContent='0'+(at+1)+' / 0'+views.length;
  $('viewName').textContent=item[fil?2:1];$('caption').textContent=caption;
  $('photo').src='gallery/'+item[0]+'.webp';$('photo').alt=item[fil?2:1]+'. '+caption;
  $('visit').href=walkUrl('walk.html?view='+item[0]);
  Array.from($('strip').children).forEach((el,index)=>el.setAttribute('aria-current',String(index===at)));
 }
 views.forEach((item,i)=>{
  const b=document.createElement('button'),img=new Image();b.setAttribute('aria-label',item[fil?2:1]);
  img.alt='';img.loading='lazy';img.width=240;img.height=135;img.src='gallery/'+item[0]+'-thumb.webp';
  b.append(img);b.onclick=()=>show(i);$('strip').append(b);
 });
 $('next').onclick=()=>show(at+1);$('prev').onclick=()=>show(at-1);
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
 show(0);
})();
