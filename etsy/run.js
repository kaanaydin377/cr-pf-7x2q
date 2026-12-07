const sl=ms=>new Promise(r=>setTimeout(r,ms));
for(let i=0;i<30&&![...document.querySelectorAll('input[id^=pfy-input]')].find(i=>i.type==='text'&&i.placeholder!=='Add tag');i++) await sl(500);
await sl(1500);
const B='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/c496a30b1d8ad57cd1f65102dd7e5f64d082d26a/etsy/';
const ALL=await (await fetch(B+'yeni.json')).json();
const JS=(await (await fetch(B+'apply.js')).text()).replace(/\n\(\{title/,'\nreturn ({title');
const pid=location.pathname.split('/').pop(); window.__D=ALL[pid];
const AF=Object.getPrototypeOf(async function(){}).constructor;
const res=await new AF(JS)();
[...document.querySelectorAll('button')].find(b=>(b.getAttribute('aria-label')||b.innerText.trim())==='Close modal')?.click();
await sl(800);
const h=[...document.querySelectorAll('*')].find(e=>e.children.length===0&&e.textContent.trim()==='Details to publish'); let c=h; for(let i=0;i<6;i++){c=c.parentElement; if(c.querySelectorAll('input[type=checkbox]').length>3)break;}
res.boxes=[...c.querySelectorAll('input[type=checkbox]')].filter(i=>i.checked).map(i=>(i.closest('label,pfy-checkbox,div')?.innerText||'').replace('check','').trim());
const ok=JSON.stringify(res.boxes)===JSON.stringify(['Product title','Description','Tags'])&&res.tags==13&&res.title===window.__D.t;
res.ok=ok;
if(ok && window.__AUTO){
  [...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Publish').click(); await sl(2000);
  const cf=[...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Confirm'); res.confirm=!!cf; cf&&cf.click(); await sl(6000);
  res.url=location.pathname;
}
delete res.descHead; return res;
