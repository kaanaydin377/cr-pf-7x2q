const sl=ms=>new Promise(r=>setTimeout(r,ms));
for(let i=0;i<30&&!document.querySelector('textarea');i++) await sl(500); await sl(2000);
const dlgf=()=>[...document.querySelectorAll('mat-dialog-container,[role=dialog]')].find(e=>e.innerText.includes('Upload mockups'));
for(let t=0;t<3&&!dlgf();t++){ const u=[...document.querySelectorAll('button,div[role=button],a')].find(b=>b.innerText.trim().replace(/\s+/g,' ').match(/^(upload )?Upload$/i)&&b.offsetParent); if(u){u.click();} await sl(1500);}
if(!dlgf()) return 'nodialog';
const AF=Object.getPrototypeOf(async function(){}).constructor; const code=await (await fetch('https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/31d9722ab4dbfb6a01e3f64ecec362186a9dd94d/etsy/g6/gall.js')).text();
window.__RES=null; new AF(code)().catch(e=>window.__RES={err:String(e)});
return 'started';
