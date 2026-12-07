const sl=ms=>new Promise(r=>setTimeout(r,ms));
const B='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/13c5c02b25c31e8593c18f7d668fa2a75c0cb035/etsy/n7/';
const N=await (await fetch(B+'n7.json')).json(); const D=N[window.__K];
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
return {title:ti.value===D.t, desc:ta.value===D.d, tags, cbs, sel:document.body.innerText.match(/\d+\s*\/\s*20\s*selected/)?.[0]};
