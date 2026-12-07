const D=window.__D;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ti=[...document.querySelectorAll('input[id^=pfy-input]')].find(i=>i.type==='text'&&i.placeholder!=='Add tag'), ta=document.querySelector('textarea');
const old=ta.value;
const P=old.split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean);
const seg1=D.t.split(',')[0];
const sec=h=>{const p=P.find(x=>x.toUpperCase().startsWith(h));return p?p.slice(h.length).trim():''};
let desc;
if(D.k==='tablo'){
  const quote=P[0], scene=P[1];
  let gift=sec('AS A GIFT');
  const studio=sec('FROM THE STUDIO'); const sig=(studio.match(/A small CR signature[^.]*\./)||[''])[0];
  desc=`${seg1} with the quote ${quote}\n\n${scene}\n\nGREAT FOR\n${gift} Looks right in a home gym, office, bedroom or dorm.\n\nSIZES\n8x10, 11x14, 12x16, 16x20, 18x24, 20x30, 24x32 and 24x36 in (20x25 to 61x91 cm). Choose yours from the menu. The first photo shows the 24x32 in size above a 220 cm sofa.\n\nDETAILS\n- Matte, glare-free canvas with rich color\n- 1.25" wooden frame with black wrapped edges\n- Arrives ready to hang\n- Made to order, free shipping\n- Arrived damaged? Send us a photo and we will replace it\n\nABOUT THE DESIGN\nOriginal CRDistrict design, made with the help of AI image tools and finished by hand. No real person, team or brand is shown. ${sig?sig+' ':''}Colors may vary slightly between screen and canvas.\n\nCRDistrict, discipline you can see.`;
} else {
  const hi=P.findIndex(x=>/^Honesty note/i.test(x));
  let head=P.slice(0,hi>0?hi:3).filter(x=>!/^Made to order/i.test(x));
  const specs=old.split('\n').filter(l=>/^\.:/.test(l.trim())).map(l=>'- '+l.trim().slice(2).trim());
  const what=D.k==='tee'?'shirt':'hoodie';
  desc=`${seg1}. ${head.join('\n\n')}\n\nMade to order just for you, with free shipping. See the size chart in the photos before you order.\n\nABOUT THE DESIGN\nOriginal CRDistrict design, made with the help of AI tools and finished by hand. No real person or brand is shown. Print placement may vary slightly because each ${what} is printed by hand.${specs.length?'\n\nPRODUCT DETAILS\n'+specs.join('\n'):''}`;
}
const setv=(el,v)=>{el.focus();el.select();document.execCommand('insertText',false,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('blur',{bubbles:true}));};
setv(ti,D.t); await sleep(300); setv(ta,desc); await sleep(300);
const clr=[...document.querySelectorAll('button,a,span')].find(e=>e.textContent.trim()==='Clear all'); clr&&clr.click(); await sleep(500);
const tin=document.querySelector('input[placeholder="Add tag"]');
for(const g of D.g){tin.focus();document.execCommand('insertText',false,g);tin.dispatchEvent(new Event('input',{bubbles:true}));tin.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,bubbles:true}));tin.dispatchEvent(new KeyboardEvent('keyup',{key:'Enter',code:'Enter',keyCode:13,bubbles:true}));await sleep(150);}
await sleep(500);
const tags=[...document.querySelectorAll('*')].filter(e=>e.children.length===0&&D.g.includes(e.textContent.trim())).map(e=>e.textContent.trim());
({title:ti.value, oldStart:old.slice(0,60), descLen:desc.length, oldLen:old.length, tags:[...new Set(tags)].length, left:(document.body.innerText.match(/(\d+) left/)||[])[1], descHead:desc.slice(0,250)})
