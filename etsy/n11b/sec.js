const sl=ms=>new Promise(r=>setTimeout(r,ms));
const G=[
 ['Quote Hoodies',/hoodie|sweatshirt/i],
 ['Quote Tees',/shirt|tee\b/i],
 ['Faith & Calm',/faith|cowboy|psalm|bible|god gave/i],
 ['Animal Quote Art',/lion|tiger|leopard|panther|penguin|crocodile|wolf|shark|cheetah|eagle/i],
 ['Car & Speed Art',/car canvas|race car|racing|sports car|supercar|motorsport|f1|classic car/i],
 ['Gym & Sports Art',/box|basketball|tennis|runner|football|soccer|sports|mma|snowboard|climb|gym|fight|athlete|court/i],
];
const rows=()=>{const m={}; document.querySelectorAll('a[href*="/listing-editor/edit/"]').forEach(a=>{const id=a.href.match(/edit\/(\d+)/)[1]; const t=(a.innerText||'').replace('Video\n','').trim().split('\n')[0]; if(t) m[id]={t,a};}); return m;};
const cbOf=a=>{let c=a; for(let i=0;i<10;i++){c=c.parentElement; if(c.querySelector('input[type=checkbox]')) break;} return c.querySelector('input[type=checkbox]');};
const groupOf=t=>{ if(/canvas|wall art/i.test(t)&&!/hoodie|shirt|tee\b/i.test(t)){ for(const [n,re] of G.slice(2)) if(re.test(t)) return n; return 'Quote Wall Art'; } if(/hoodie|sweatshirt/i.test(t)) return 'Quote Hoodies'; return 'Quote Tees'; };
const log=[];
const R=rows();
const plan={}; Object.entries(R).forEach(([id,o])=>{const g=groupOf(o.t); (plan[g]=plan[g]||[]).push(id);});
for(const [g,ids] of Object.entries(plan)){
  if(g==='Quote Wall Art'||g==='Quote Tees'){ log.push(g+': stays '+ids.length); continue; }
  Object.values(R).forEach(o=>{const cb=cbOf(o.a); if(cb.checked) cb.click();}); await sl(500);
  for(const id of ids){ const cb=cbOf(R[id].a); if(!cb.checked) cb.click(); await sl(150);} await sl(600);
  const trig=[...document.querySelectorAll('clg-button')].find(e=>/^Bulk edit$/.test((e.innerText||'').trim())); trig.click(); await sl(900);
  const mi=[...document.querySelectorAll('button')].find(e=>e.textContent.trim()==='Shop section'&&e.offsetParent); if(!mi){log.push(g+': no menu'); continue;} mi.click(); await sl(1800);
  const dlg=[...document.querySelectorAll('[role=dialog],dialog')].find(e=>e.offsetParent!==null||e.open);
  const cs=dlg.querySelector('clg-select'); const sel=cs?cs.shadowRoot.querySelector('select'):dlg.querySelector('select');
  const op=[...sel.options].find(o=>o.text.trim()===g); if(!op){log.push(g+': no option'); continue;}
  sel.value=op.value; sel.dispatchEvent(new Event('input',{bubbles:true,composed:true})); sel.dispatchEvent(new Event('change',{bubbles:true,composed:true})); await sl(700);
  const head=dlg.innerText.split('\n')[0];
  [...dlg.querySelectorAll('button')].find(b=>b.innerText.trim()==='Apply').click(); await sl(4500);
  log.push(g+': '+ids.length+' | '+head);
}
return JSON.stringify({log, plan:Object.fromEntries(Object.entries(plan).map(([g,ids])=>[g,ids.map(i=>R[i].t.split(',')[0].slice(0,28))]))});
