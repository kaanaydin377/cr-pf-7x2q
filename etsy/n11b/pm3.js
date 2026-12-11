const sl=ms=>new Promise(r=>setTimeout(r,ms));
const B=window.__B;
const k=window.__K, pid=location.pathname.split('/').pop();
const srcs=[B+k+'_kapak.jpg',B+k+'_olcu.jpg',B+k+'_duz.jpg','https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/13c5c02b25c31e8593c18f7d668fa2a75c0cb035/etsy/n7/size_canvas.jpg','https://images.printify.com/mockup/'+pid+'/91652/60185/x.jpg?camera_label=front&s=2048&t='+Date.now()];
for(let i=0;i<30&&!document.querySelector('textarea');i++) await sl(500); await sl(1500);
const dlg=()=>[...document.querySelectorAll('mat-dialog-container,[role=dialog]')].find(e=>e.innerText.includes('Upload mockups'));
for(let t=0;t<3&&!dlg();t++){ const u=[...document.querySelectorAll('button,div[role=button],a')].find(b=>b.innerText.trim().replace(/\s+/g,' ').match(/^(upload )?Upload$/i)&&b.offsetParent); if(u){u.click();} await sl(1500);}
if(!dlg()) return 'nodialog';
const rep=[...dlg().querySelectorAll('input[type=checkbox]')].map(c=>[(c.closest('label,div')?.innerText||'').trim().slice(0,40),c.checked]);
const cnt=()=>{const d=dlg(); return d?d.querySelectorAll('img').length:-1;};
const log=[];
for(let i=0;i<srcs.length;i++){
  const r=await fetch(srcs[i]); if(!r.ok){log.push('fetchfail '+i+' '+r.status); continue;}
  const b=await r.blob(); const f=new File([b],`m${i+1}_${k}_v2.jpg`,{type:'image/jpeg'});
  const inp=dlg().querySelector('input[type=file]'); const before=cnt();
  const dt=new DataTransfer(); dt.items.add(f); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
  let ok=false; for(let j=0;j<90;j++){await sl(1000); if(cnt()>before && !/progress|Uploading/i.test(dlg().innerText)){ok=true;break;}}
  log.push(i+':'+ok+':'+cnt()); await sl(1500);
}
for(let t=0;t<8&&dlg();t++){ const cfb=[...dlg().querySelectorAll('button')].find(b=>b.innerText.trim()==='Confirm'); cfb&&cfb.click(); await sl(2500);} await sl(2000);
const sel=document.body.innerText.match(/\d+\s*\/\s*20\s*selected/)?.[0];
const cbs=[...document.querySelectorAll('input[type=checkbox]')].map(c=>[(c.closest('label,pfy-checkbox,div')?.innerText||'').replace('check','').trim().slice(0,32),c.checked]).filter(x=>/Hide in store|Product title|Description|Mockups|Colors|^Tags|Shipping profile|Category/.test(x[0]));
const hide=cbs.find(x=>x[0]==='Hide in store');
let pubd=false;
if(sel==='5/20 selected'&&hide&&hide[1]===false&&log.every(x=>x.includes(':true:'))){ [...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Publish').click(); await sl(3000);
 for(let t=0;t<10;t++){ const c=[...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Confirm'&&b.offsetParent); if(c){c.click(); pubd=true; break;} await sl(1000);} await sl(5000);}
return JSON.stringify({log, sel, hide, pubd, url:location.pathname});
