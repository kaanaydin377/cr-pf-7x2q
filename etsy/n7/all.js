const sl=ms=>new Promise(r=>setTimeout(r,ms));
const B='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/13c5c02b25c31e8593c18f7d668fa2a75c0cb035/etsy/n7/';
const k=window.__K, pid=location.pathname.split('/').pop();
const srcs=[B+'kapak_'+k+'.jpg',B+'olcu_'+k+'.jpg',B+'duz_'+k+'.jpg',B+'size_canvas.jpg','https://images.printify.com/mockup/'+pid+'/91652/60185/x.jpg?camera_label=front&s=2048'];
const dlg=()=>[...document.querySelectorAll('mat-dialog-container,[role=dialog]')].find(e=>e.innerText.includes('Upload mockups'));
const cnt=()=>{const d=dlg(); return d?d.querySelectorAll('img').length:-1;};
const log=[];
for(let i=0;i<srcs.length;i++){
  const r=await fetch(srcs[i]); if(!r.ok){log.push('fetchfail '+i+' '+r.status); continue;}
  const b=await r.blob(); const f=new File([b],`m${i+1}_${k}.jpg`,{type:'image/jpeg'});
  const inp=dlg().querySelector('input[type=file]'); const before=cnt();
  const dt=new DataTransfer(); dt.items.add(f); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
  let ok=false; for(let j=0;j<60;j++){await sl(1000); if(cnt()>before && !/progress|Uploading/i.test(dlg().innerText)){ok=true;break;}}
  log.push(i+':'+ok+':'+cnt()); await sl(1500);
}


for(let t=0;t<8&&dlg();t++){ const cfb=[...dlg().querySelectorAll('button')].find(b=>b.innerText.trim()==='Confirm'); cfb&&cfb.click(); await sl(2500);} await sl(1500);
const B2='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/13c5c02b25c31e8593c18f7d668fa2a75c0cb035/etsy/n7/';
const N=await (await fetch(B2+'n7.json')).json(); const D=N[window.__K];
let ti; for(let i=0;i<30&&!ti;i++){await sl(500); ti=[...document.querySelectorAll('input[id^=pfy-input]')].find(i=>i.type==='text'&&i.placeholder!=='Add tag');}
const ta=document.querySelector('textarea');
const setv=(el,v)=>{el.focus();el.select();document.execCommand('insertText',false,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('blur',{bubbles:true}));};
setv(ti,D.t); await sl(300); setv(ta,D.d); await sl(300);
const clr=[...document.querySelectorAll('button,a,span')].find(e=>e.textContent.trim()==='Clear all'); clr&&clr.click(); await sl(500);
const tin=document.querySelector('input[placeholder="Add tag"]');
for(const g of D.g){tin.focus();document.execCommand('insertText',false,g);tin.dispatchEvent(new Event('input',{bubbles:true}));tin.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,bubbles:true}));await sl(150);}
await sl(600);
const cbs=[...document.querySelectorAll('input[type=checkbox]')].map(c=>[(c.closest('label,pfy-checkbox,div')?.innerText||'').replace('check','').trim().slice(0,32),c.checked]).filter(x=>/Hide in store|Product title|Description|Mockups|Colors|^Tags|Shipping profile|Category/.test(x[0]));
const tags=[...new Set([...document.querySelectorAll('*')].filter(e=>e.children.length===0&&D.g.includes(e.textContent.trim())).map(e=>e.textContent.trim()))].length;
const RES={title:ti.value===D.t, desc:ta.value===D.d, tags, cbs, sel:document.body.innerText.match(/\d+\s*\/\s*20\s*selected/)?.[0]};

RES.mk=log;
const ok=RES.title&&RES.desc&&RES.tags==13&&RES.sel==='5/20 selected'&&RES.cbs.find(x=>x[0]==='Hide in store')[1]===false;
RES.ok=ok;
if(ok){ [...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Publish').click(); await sl(6000); RES.url=location.pathname; }
window.__RES=RES;
