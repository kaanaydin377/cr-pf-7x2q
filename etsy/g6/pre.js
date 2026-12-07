const sl=ms=>new Promise(r=>setTimeout(r,ms));
let bs; for(let i=0;i<40&&!bs;i++){await sl(500); bs=[...document.querySelectorAll('button,[role=tab]')].find(b=>b.innerText.trim()==='Back side');}
bs.click(); await sl(2500);
const d=[...document.querySelectorAll('button')].find(b=>(b.getAttribute('aria-label')||b.innerText.trim())==='Delete'); if(d){d.click(); await sl(1200);}
return [!!d, document.body.innerText.match(/Print area size: [^\n]*/)?.[0]];
