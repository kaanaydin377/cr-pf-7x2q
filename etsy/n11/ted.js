const sl=ms=>new Promise(r=>setTimeout(r,ms));
const B='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/6df9501a8f67953e793b2c99b86a31cd33ca4bac/etsy/n11/';
const k=window.__K, F=window.__F||(k+'_baski.jpg');
let inp; for(let i=0;i<20&&!inp;i++){await sl(500); inp=document.querySelector('input[type=file]');}
if(!inp) return 'noinput';
const r=await fetch(B+F); if(!r.ok) return 'fetch '+r.status;
const b=await r.blob();
const f=new File([b],'CR_'+F,{type:b.type||'image/jpeg'}); const dt=new DataTransfer(); dt.items.add(f); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
const lab=window.__FIT||'Fill to placeholder';
let fill; for(let i=0;i<90&&!fill;i++){await sl(1000); if(document.body.innerText.includes('CR_'+F)||i>20) fill=[...document.querySelectorAll('button')].find(x=>(x.getAttribute('aria-label')||x.innerText.trim())===lab);}
if(!fill) return 'nofill';
await sl(1500); fill.click(); await sl(2000);
const n=(document.body.innerText.match(/CR_/g)||[]).length;
[...document.querySelectorAll('button')].find(x=>x.innerText.trim()==='Save product').click();
for(let i=0;i<40&&!location.pathname.includes('product-details');i++) await sl(1000);
return [n,location.pathname];
