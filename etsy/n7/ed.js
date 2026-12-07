const sl=ms=>new Promise(r=>setTimeout(r,ms));
const B='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/13c5c02b25c31e8593c18f7d668fa2a75c0cb035/etsy/n7/';
const k=window.__K;
let inp; for(let i=0;i<20&&!inp;i++){await sl(500); inp=document.querySelector('input[type=file]');}
if(!inp) return 'noinput';
const b=await (await fetch(B+'baski_'+k+'.jpg')).blob();
const f=new File([b],'CR_'+k+'.jpg',{type:'image/jpeg'}); const dt=new DataTransfer(); dt.items.add(f); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
let fill; for(let i=0;i<60&&!fill;i++){await sl(1000); fill=[...document.querySelectorAll('button')].find(x=>/Fill to placeholder/i.test(x.getAttribute('aria-label')||x.innerText));}
if(!fill) return 'nofill';
fill.click(); await sl(2000);
const sv=[...document.querySelectorAll('button')].find(x=>x.innerText.trim()==='Save product'); sv.click();
for(let i=0;i<40&&!location.pathname.includes('product-details');i++) await sl(1000);
return location.pathname;
