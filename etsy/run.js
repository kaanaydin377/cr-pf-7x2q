const sl=ms=>new Promise(r=>setTimeout(r,ms));
for(let i=0;i<30&&![...document.querySelectorAll('input[id^=pfy-input]')].find(i=>i.type==='text'&&i.placeholder!=='Add tag');i++) await sl(500);
await sl(1500);
const B='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/4a88fed913f0dffd8e5e88e1739f60b7acbf1fb4/etsy/';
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
  let cf; for(let t=0;t<3&&!cf;t++){ [...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Publish').click(); for(let i=0;i<16&&!cf;i++){await sl(500); cf=[...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Confirm');} } res.confirm=!!cf; cf&&cf.click(); await sl(6000);
  res.url=location.pathname;
}
delete res.descHead; return res;
