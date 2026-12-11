const sl=ms=>new Promise(r=>setTimeout(r,ms));
for(let i=0;i<40&&!document.querySelector('input[name=listing-media-upload]');i++) await sl(500);
await sl(2000);
const b=await (await fetch(window.__V)).blob();
const f=new File([b],window.__V.split('/').pop(),{type:'video/mp4'});
const inp=document.querySelector('input[name=listing-media-upload]'); const dt=new DataTransfer(); dt.items.add(f); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
let ok=false; for(let i=0;i<90;i++){await sl(1000); if(/unsaved change/i.test(document.body.innerText) && !/Uploading|Processing video/i.test(document.body.innerText)){ok=true;break;}}
await sl(3000);
const pub=[...document.querySelectorAll('button')].find(x=>x.innerText.trim()==='Publish changes');
const before=document.body.innerText.match(/There (is|are) \d+ unsaved change[^\n]*/)?.[0];
if(ok&&pub&&window.__GO){pub.click(); await sl(7000);}
return JSON.stringify({size:b.size, ok, before, pub:!!pub, after:document.body.innerText.match(/unsaved change[^\n]*/)?.[0]||'none', url:location.pathname});
