const sl=ms=>new Promise(r=>setTimeout(r,ms));
const ids=window.__IDS, item=window.__ITEM, val=window.__VAL;
// clear selection
for(const cb of document.querySelectorAll('input[type=checkbox]')){ if(cb.checked && cb.closest('[data-listing-id],li,div') && cb.offsetParent && !cb.closest('aside')) {} }
const res=[];
for(const id of ids){ const a=document.querySelector('a[href*="/listing-editor/edit/'+id+'"]'); if(!a){res.push(id+':nf');continue;} let c=a; for(let i=0;i<10;i++){c=c.parentElement; if(c.querySelector('input[type=checkbox]')) break;} const cb=c.querySelector('input[type=checkbox]'); if(!cb.checked) cb.click(); await sl(250); res.push(cb.checked);}
const be=[...document.querySelectorAll('button')].find(b=>b.innerText.trim().startsWith('Bulk edit')); be.click(); await sl(800);
const mi=[...document.querySelectorAll('[role=menuitem]')].find(b=>b.innerText.trim().startsWith(item)); mi.click(); await sl(1500);
const dlg=[...document.querySelectorAll('[role=dialog],dialog')].find(e=>/Editing|Move|section|shipping/i.test(e.innerText)&&e.offsetParent!==null||e.open);
const head=dlg&&dlg.innerText.split('\n')[0];
const cs=dlg.querySelector('clg-select'); const inner=cs.shadowRoot.querySelector('select'); inner.value=val; inner.dispatchEvent(new Event('input',{bubbles:true,composed:true})); inner.dispatchEvent(new Event('change',{bubbles:true,composed:true})); await sl(800);
const ap=[...dlg.querySelectorAll('button')].find(b=>/^(Apply|Save|Move)$/.test(b.innerText.trim()));
const body=dlg.innerText.slice(0,300);
if(window.__GO){ ap.click(); await sl(4000);} 
return {res, head, body, btn:ap&&ap.innerText};
