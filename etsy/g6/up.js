const sl=ms=>new Promise(r=>setTimeout(r,ms));
let inp; for(let i=0;i<20&&!inp;i++){await sl(500); inp=document.querySelector('input[type=file]');}
const b=await (await fetch('https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/9f1cf132f28c968042a7f6b102edaf160cc65b5e/etsy/g6/'+window.__F)).blob();
const f=new File([b],window.__F,{type:'image/png'}); const dt=new DataTransfer(); dt.items.add(f); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
let fit; for(let i=0;i<60&&!fit;i++){await sl(1000); if(document.body.innerText.includes(window.__F)) fit=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='Fit to placeholder');}
if(!fit) return 'nofit';
await sl(1500); fit.click(); await sl(1500);
const layers=(document.body.innerText.match(/\.png\n/g)||[]).length;
[...document.querySelectorAll('button')].find(x=>x.innerText.trim()==='Save product').click();
for(let i=0;i<40&&!location.pathname.includes('product-details');i++) await sl(1000);
return [layers, location.pathname];
