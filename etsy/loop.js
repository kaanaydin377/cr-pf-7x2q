const sl=ms=>new Promise(r=>setTimeout(r,ms));
const B='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/81f8cb59de4a4d7bf156a8a97eed414a5657b6e1/etsy/';
const RUN=await (await fetch(B+'run.js')).text();
const AF=Object.getPrototypeOf(async function(){}).constructor;
const out=window.__OUT=[]; window.__DONE=false;
(async()=>{
for(const pid of window.__LIST){
  let a=null;
  for(let pg=0;pg<9&&!a;pg++){
    for(let i=0;i<20;i++){ a=document.querySelector('a[href*="product-details/'+pid+'"]'); if(a||document.querySelectorAll('a[href*="product-details"]').length) break; await sl(500);}
    a=document.querySelector('a[href*="product-details/'+pid+'"]');
    if(!a){ const nums=[...document.querySelectorAll('a.page-number')]; const cur=nums.findIndex(x=>x.classList.contains('active')||x.getAttribute('aria-current')); const n=nums.find(x=>x.textContent.trim()===String(pg+1)); if(!n)break; n.click(); await sl(3500);} }
  if(!a){out.push({pid,err:'notfound'});break;}
  a.click();
  let ok=false;
  for(let i=0;i<40;i++){ await sl(500); if(location.pathname.endsWith(pid)&&[...document.querySelectorAll('input[id^=pfy-input]')].find(i=>i.type==='text'&&i.placeholder!=='Add tag')&&document.querySelector('textarea')?.value){ok=true;break;} }
  if(!ok){out.push({pid,err:'load'});break;}
  await sl(2500);
  window.__AUTO=1;
  let r; try{ r=await new AF(RUN)(); }catch(e){ r={err:String(e)}; }
  out.push({pid, ok:r.ok, confirm:r.confirm, tags:r.tags, boxes:r.boxes&&r.boxes.length, d:r.descLen, err:r.err});
  if(!r.ok||!r.confirm) break;
  await sl(window.__GAP||15000);
}
window.__DONE=true;})();
return 'started';
