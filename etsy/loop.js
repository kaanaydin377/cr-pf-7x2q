const sl=ms=>new Promise(r=>setTimeout(r,ms));
const B='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/2e8a949b8d0b936e5ec2b74a991e8b6e9e487738/etsy/';
const RUN=await (await fetch(B+'run.js')).text();
const AF=Object.getPrototypeOf(async function(){}).constructor;
const out=[];
for(const pid of window.__LIST){
  const oldEl=document.querySelector('#pfy-input-1');
  history.pushState({},'', '/app/product-details/'+pid);
  dispatchEvent(new PopStateEvent('popstate',{state:{}}));
  let ok=false;
  for(let i=0;i<40;i++){ await sl(500); const e=document.querySelector('#pfy-input-1'); if(e&&e!==oldEl&&location.pathname.endsWith(pid)&&document.querySelector('textarea')?.value){ok=true;break;} }
  if(!ok){out.push({pid,err:'load'});break;}
  await sl(2500);
  window.__AUTO=1;
  let r; try{ r=await new AF(RUN)(); }catch(e){ r={err:String(e)}; }
  out.push({pid, ok:r.ok, confirm:r.confirm, tags:r.tags, boxes:r.boxes&&r.boxes.length, d:r.descLen, err:r.err});
  if(!r.ok||!r.confirm) break;
  await sl(window.__GAP||15000);
}
return out;
