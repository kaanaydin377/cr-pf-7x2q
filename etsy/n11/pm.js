const sl=ms=>new Promise(r=>setTimeout(r,ms));
const B='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/a0a6c57e1c98e1a0e19f57f8b384a8b08a2e9d65/etsy/n11/';
const N7='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/13c5c02b25c31e8593c18f7d668fa2a75c0cb035/etsy/n7/';
const G6='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/9f1cf132f28c968042a7f6b102edaf160cc65b5e/etsy/g6/';
const k=window.__K, pid=location.pathname.split('/').pop();
let srcs, kind, base, want;
if(!k.includes('_')){ kind='tablo'; base=k; srcs=[B+k+'_kapak.jpg',B+k+'_olcu.jpg',B+k+'_duz.jpg',N7+'size_canvas.jpg','https://images.printify.com/mockup/'+pid+'/91652/60185/x.jpg?camera_label=front&s=2048']; }
else { kind=k.split('_')[0]; base=k.split('_')[1].slice(1); const hd=kind==='hd'; const V=hd?'32920':'103520'; const C=hd?['98425','98424','110151']:['100286','100285','118045'];
 const P=c=>'https://images.printify.com/mockup/'+pid+'/'+V+'/'+c+'/x.jpg?camera_label='+(c===C[0]?'back':c===C[1]?'front':'size-chart')+'&s=2048';
 srcs=[B+base+'_fl_'+kind+'.png',B+base+'_bq_'+kind+'.png',P(C[0]),P(C[1]),P(C[2]),G6+(hd?'size_hoodie.jpg':'size_tee.jpg')]; }
want=srcs.length+'/20 selected';
for(let i=0;i<30&&!document.querySelector('textarea');i++) await sl(500); await sl(1500);
const dlg=()=>[...document.querySelectorAll('mat-dialog-container,[role=dialog]')].find(e=>e.innerText.includes('Upload mockups'));
const log=[];
if(!window.__SKIPMK){
for(let t=0;t<3&&!dlg();t++){ const u=[...document.querySelectorAll('button,div[role=button],a')].find(b=>b.innerText.trim().replace(/\s+/g,' ').match(/^(upload )?Upload$/i)&&b.offsetParent); if(u){u.click();} await sl(1500);}
if(!dlg()) return 'nodialog';
const cnt=()=>{const d=dlg(); return d?d.querySelectorAll('img').length:-1;};
for(let i=0;i<srcs.length;i++){
  const r=await fetch(srcs[i]); if(!r.ok){log.push('fetchfail '+i+' '+r.status); continue;}
  const b=await r.blob(); const f=new File([b],`m${i+1}_${k}.${b.type.includes('png')?'png':'jpg'}`,{type:b.type||'image/jpeg'});
  const inp=dlg().querySelector('input[type=file]'); const before=cnt();
  const dt=new DataTransfer(); dt.items.add(f); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
  let ok=false; for(let j=0;j<90;j++){await sl(1000); if(cnt()>before && !/progress|Uploading/i.test(dlg().innerText)){ok=true;break;}}
  log.push(i+':'+ok+':'+cnt()); await sl(1500);
}
for(let t=0;t<8&&dlg();t++){ const cfb=[...dlg().querySelectorAll('button')].find(b=>b.innerText.trim()==='Confirm'); cfb&&cfb.click(); await sl(2500);} await sl(1500);
}
const N=await (await fetch(B.replace('a0a6c57e1c98e1a0e19f57f8b384a8b08a2e9d65',window.__TXTC||'6df9501a8f67953e793b2c99b86a31cd33ca4bac')+'n11.json')).json(); const D=N[k];
let ti; for(let i=0;i<30&&!ti;i++){await sl(500); ti=[...document.querySelectorAll('input[id^=pfy-input]')].find(i=>i.type==='text'&&i.placeholder!=='Add tag');}
const ta=document.querySelector('textarea'); const oldD=ta.value;
if(kind!=='tablo'){ const pi=oldD.indexOf('PRODUCT DETAILS'); if(pi>=0) D.d=D.d+'\n\n'+oldD.slice(pi); }
const setv=(el,v)=>{el.focus();el.select();document.execCommand('insertText',false,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('blur',{bubbles:true}));};
setv(ti,D.t); await sl(300); setv(ta,D.d); await sl(300);
const clr=[...document.querySelectorAll('button,a,span')].find(e=>e.textContent.trim()==='Clear all'); clr&&clr.click(); await sl(500);
const tin=document.querySelector('input[placeholder="Add tag"]');
for(const g of D.g){tin.focus();document.execCommand('insertText',false,g);tin.dispatchEvent(new Event('input',{bubbles:true}));tin.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,bubbles:true}));await sl(150);}
await sl(800);
const cbs=[...document.querySelectorAll('input[type=checkbox]')].map(c=>[(c.closest('label,pfy-checkbox,div')?.innerText||'').replace('check','').trim().slice(0,32),c.checked]).filter(x=>/Hide in store|Product title|Description|Mockups|Colors|^Tags|Shipping profile|Category/.test(x[0]));
const tags=[...new Set([...document.querySelectorAll('*')].filter(e=>e.children.length===0&&D.g.includes(e.textContent.trim())).map(e=>e.textContent.trim()))].length;
const RES={title:ti.value===D.t, desc:ta.value===D.d, tags, cbs, sel:document.body.innerText.match(/\d+\s*\/\s*20\s*selected/)?.[0], mk:log, pdet:oldD.includes('PRODUCT DETAILS')};
const hide=RES.cbs.find(x=>x[0]==='Hide in store');
RES.ok=RES.title&&RES.desc&&RES.tags==13&&RES.sel===want&&hide&&hide[1]===false;
if(RES.ok&&window.__PUB){ [...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Publish').click(); await sl(7000); RES.after=document.body.innerText.match(/Publish[^\n]{0,60}/g)?.slice(0,4); RES.url=location.pathname; }
return JSON.stringify(RES);
