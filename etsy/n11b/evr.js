const sl=ms=>new Promise(r=>setTimeout(r,ms));
for(let i=0;i<40&&!document.querySelector('button[aria-label="Primary video"]');i++) await sl(500);
await sl(1500);
const pv=document.querySelector('button[aria-label="Primary video"]'); let del=false;
if(pv){ pv.click(); await sl(2000); const d=document.querySelector('[data-delete-selected-media]'); if(d){d.click(); del=true; await sl(1500);} const done=[...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Done'&&b.offsetParent); done&&done.click(); await sl(1500); }
const still=!!document.querySelector('button[aria-label="Primary video"]');
if(still) return JSON.stringify({del, still});
const b=await (await fetch(window.__V)).blob();
const f=new File([b],window.__V.split('/').pop(),{type:'video/mp4'});
const inp=document.querySelector('input[name=listing-media-upload]'); const dt=new DataTransfer(); dt.items.add(f); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
let ok=false; for(let i=0;i<90;i++){await sl(1000); if(document.querySelector('button[aria-label="Primary video"]') && !/Uploading|Processing video/i.test(document.body.innerText)){ok=true;break;}}
await sl(3000);
const pub=[...document.querySelectorAll('button')].find(x=>x.innerText.trim()==='Publish changes');
if(ok&&pub&&window.__GO){pub.click(); await sl(8000);}
return JSON.stringify({del, size:b.size, ok, pub:!!pub, err:/problem saving/i.test(document.body.innerText), url:location.pathname});
