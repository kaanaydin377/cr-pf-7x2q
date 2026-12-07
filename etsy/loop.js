const sl=ms=>new Promise(r=>setTimeout(r,ms));
const B='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/26c641438612905b874ee5e5fa1d210e3b75edb7/etsy/';
const RUN=await (await fetch(B+'run.js')).text();
const AF=Object.getPrototypeOf(async function(){}).constructor;
const out=window.__OUT=[]; window.__DONE=false;
(async()=>{
for(const pid of window.__LIST){
  let a=null;
  const find=()=>document.querySelector('a[href*="product-details/'+pid+'"]');
  const curp=()=>+(location.pathname.match(/products\/(\d+)/)||[0,0])[1];
  const clickNum=async n=>{const x=[...document.querySelectorAll('a.page-number')].find(e=>e.textContent.trim()===String(n)); if(!x) return false; x.click(); for(let i=0;i<20;i++){await sl(500); if(curp()===n&&document.querySelectorAll('a[href*="product-details"]').length) break;} await sl(1500); return true;};
  for(let i=0;i<20&&!document.querySelectorAll('a[href*="product-details"]').length;i++) await sl(500);
  a=find();
  if(!a&&curp()!==1){ await clickNum(1); a=find(); }
  for(let k=0;k<10&&!a;k++){ if(!(await clickNum(curp()+1))) break; a=find(); }
  if(!a){out.push({pid,err:'notfound'});continue;}
  a.click();
  let ok=false;
  for(let i=0;i<60;i++){ await sl(500); if(document.body.innerText.includes("couldn't load this product")) break; if(location.pathname.endsWith(pid)&&[...document.querySelectorAll('input[id^=pfy-input]')].find(i=>i.type==='text'&&i.placeholder!=='Add tag')&&document.querySelector('textarea')?.value){ok=true;break;} }
  if(!ok){out.push({pid,err:'load'}); const bb=[...document.querySelectorAll('a,button')].find(x=>x.innerText.trim()==='Back to products'); if(bb){bb.click(); await sl(5000); continue;} break;}
  await sl(2500);
  window.__AUTO=1;
  let r; try{ r=await new AF(RUN)(); }catch(e){ r={err:String(e)}; }
  out.push({pid, ok:r.ok, confirm:r.confirm, tags:r.tags, boxes:r.boxes&&r.boxes.length, d:r.descLen, err:r.err});
  if(!r.ok||!r.confirm){ const bb=[...document.querySelectorAll('a,button')].find(x=>/Back to products|^Products$/.test(x.innerText.trim())); history.back(); await sl(5000); if(!document.querySelectorAll('a.page-number').length) break; }
  await sl(window.__GAP||15000);
}
window.__DONE=true;})();
return 'started';
