export default function c(e,a,n,r){const s=a?"Safari":"Chrome",p='<svg width="20" height="22" style="vertical-align:-5px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8H4v14h16V8h-4m-4 6V2m-4 4 4-4 4 4"/></svg>',t=[];if(n&&t.push("Tap <b>•••</b> at the top. Open in <b>"+s+"</b> or paste the link there."),a?t.push("In Safari, tap <b>"+p+" Share</b>. Look under <b>•••</b> if it’s hidden.","Choose <b>Add to Home Screen</b>, then <b>Add</b>."):t.push('In Chrome, tap <b style="font-size:22px;line-height:1">⋮</b> by the address bar.',"Choose <b>Add to Home screen</b> or <b>Install and create shortcut</b>.","Tap <b>Install</b> or <b>Create shortcut</b> and confirm."),e.querySelector("p").remove(),e.insertAdjacentHTML("beforeend",`<style>
 #saveTitle{font-size:clamp(21px,6.4vw,26px);margin-top:8px}
 #saveSteps{padding:0;max-width:310px;margin:14px auto;text-align:left;list-style:none;counter-reset:step}
 #saveSteps li{counter-increment:step;position:relative;padding:7px 4px 7px 36px}
 #saveSteps li:before{content:counter(step);position:absolute;left:2px;top:6px;background:#ffe3a9;color:#17322e;border-radius:50%;text-align:center;width:24px;line-height:24px;font-weight:700;font-size:13px}
 #saveSteps b{color:#ffe3a9}
 #send .saveIcon{width:56px;border-radius:13px;box-shadow:0 0 0 1px #ffebba50}
 #send .copyHome{background:#ffe3a9;color:#132725;margin:12px auto 6px}
 #send .net{font-size:13px;color:#c5d4cf;margin:14px 0 12px}
 @media(max-height:510px){#send .saveIcon{display:none}#saveSteps{margin:6px auto;max-width:355px}#saveSteps li{padding-block:5px}#send .net{margin:6px 0}}
 </style><ol id="saveSteps">${t.map(l=>"<li>"+l+"</li>").join("")}</ol>
 ${n?'<button class="copyHome">Copy link</button><input hidden readonly aria-label="Sacrifice Valley link">':""}
 <p class="net">Sacrifice Valley · Internet required</p>`),e.querySelector("h2").insertAdjacentHTML("beforebegin",'<img class="saveIcon" alt="" width="56" height="56" src="app-192.png">'),!n)return;const i=e.querySelector(".copyHome"),o=e.querySelector("input");o.value=r,i.onclick=async()=>{try{await navigator.clipboard.writeText(r),i.textContent="Link copied"}catch{o.hidden=!1,o.focus(),o.select(),i.textContent="Copy the selected link"}}}
