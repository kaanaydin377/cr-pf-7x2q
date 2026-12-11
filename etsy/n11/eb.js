const sl=ms=>new Promise(r=>setTimeout(r,ms));
const ids=window.__IDS, item=window.__ITEM, val=window.__VAL;
const res=[];
for(const id of ids){ const a=document.querySelector('a[href*="/listing-editor/edit/'+id+'"]'); if(!a){res.push(id+':nf');continue;} let c=a; for(let i=0;i<10;i++){c=c.parentElement; if(c.querySelector('input[type=checkbox]')) break;} const cb=c.querySelector('input[type=checkbox]'); if(!cb.checked) cb.click(); await sl(250); res.push(cb.checked);}
const be=[...document.querySelectorAll('button,[role=button],div,span')].filter(b=>b.offsetParent&&b.innerText&&b.innerText.trim()==='Bulk edit').pop(); be.click(); await sl(900);
const items=[...document.querySelectorAll('[role=menuitem],button,a,li')].filter(b=>b.offsetParent&&b.innerText.trim().length<40);
const mi=items.filter(b=>b.innerText.trim().toLowerCase().startsWith(item.toLowerCase())).pop();
if(!mi) return {res, items:items.map(b=>b.innerText.trim()).slice(0,40)};
mi.click(); await sl(1800);
const dlg=[...document.querySelectorAll('[role=dialog],dialog')].find(e=>e.offsetParent!==null||e.open);
const cs=dlg.querySelector('clg-select'); const sel=cs?cs.shadowRoot.querySelector('select'):dlg.querySelector('select');
const opts=[...sel.options].map(o=>o.value+'='+o.text.slice(0,50));
if(val){ sel.value=val; sel.dispatchEvent(new Event('input',{bubbles:true,composed:true})); sel.dispatchEvent(new Event('change',{bubbles:true,composed:true})); await sl(800); }
const head=dlg.innerText.slice(0,80);
const ap=[...dlg.querySelectorAll('button')].find(b=>/^(Apply|Save|Move)$/.test(b.innerText.trim()));
if(window.__GO&&val){ ap.click(); await sl(5000);} else { const cn=[...dlg.querySelectorAll('button')].find(b=>b.innerText.trim()==='Cancel'); cn&&cn.click(); }
return {res, head, opts, done:!!(window.__GO&&val)};
