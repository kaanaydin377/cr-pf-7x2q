const sl=ms=>new Promise(r=>setTimeout(r,ms));
const B='https://raw.githubusercontent.com/kaanaydin377/cr-pf-7x2q/13c5c02b25c31e8593c18f7d668fa2a75c0cb035/etsy/n7/';
const k=window.__K, pid=location.pathname.split('/').pop();
const srcs=[B+'kapak_'+k+'.jpg',B+'olcu_'+k+'.jpg',B+'duz_'+k+'.jpg',B+'size_canvas.jpg','https://images.printify.com/mockup/'+pid+'/91652/60185/x.jpg?camera_label=front&s=2048'];
const dlg=()=>[...document.querySelectorAll('mat-dialog-container,[role=dialog]')].find(e=>e.innerText.includes('Upload mockups'));
const cnt=()=>{const d=dlg(); return d?d.querySelectorAll('img').length:-1;};
const log=[];
for(let i=0;i<srcs.length;i++){
  const r=await fetch(srcs[i]); if(!r.ok){log.push('fetchfail '+i+' '+r.status); continue;}
  const b=await r.blob(); const f=new File([b],`m${i+1}_${k}.jpg`,{type:'image/jpeg'});
  const inp=dlg().querySelector('input[type=file]'); const before=cnt();
  const dt=new DataTransfer(); dt.items.add(f); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
  let ok=false; for(let j=0;j<60;j++){await sl(1000); if(cnt()>before && !/progress|Uploading/i.test(dlg().innerText)){ok=true;break;}}
  log.push(i+':'+ok+':'+cnt()); await sl(1500);
}
return log;
