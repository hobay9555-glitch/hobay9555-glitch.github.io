const menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
async function loadPhotoPack(){
 try{
  if(!('DecompressionStream' in window))throw new Error('Trình duyệt không hỗ trợ giải nén ảnh');
  const response=await fetch('lang-ho/Dai_Bi_Lang_Ho_Website_CAP_NHAT_LOGO.zip');
  if(!response.ok)throw new Error('Không tải được gói ảnh');
  const bytes=new Uint8Array(await response.arrayBuffer()),view=new DataView(bytes.buffer);
  let end=-1;for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65558);i--){if(view.getUint32(i,true)===0x06054b50){end=i;break}}
  if(end<0)throw new Error('Gói ảnh không hợp lệ');
  const count=view.getUint16(end+10,true);let ptr=view.getUint32(end+16,true);const files=new Map();const decoder=new TextDecoder();
  for(let i=0;i<count;i++){
   if(view.getUint32(ptr,true)!==0x02014b50)break;
   const method=view.getUint16(ptr+10,true),compressed=view.getUint32(ptr+20,true),nameLen=view.getUint16(ptr+28,true),extraLen=view.getUint16(ptr+30,true),commentLen=view.getUint16(ptr+32,true),local=view.getUint32(ptr+42,true);
   const name=decoder.decode(bytes.slice(ptr+46,ptr+46+nameLen));ptr+=46+nameLen+extraLen+commentLen;
   if(!name.includes('/assets/'))continue;
   const localName=view.getUint16(local+26,true),localExtra=view.getUint16(local+28,true),start=local+30+localName+localExtra,chunk=bytes.slice(start,start+compressed);
   let raw;if(method===0)raw=chunk;else if(method===8){const stream=new Blob([chunk]).stream().pipeThrough(new DecompressionStream('deflate-raw'));raw=new Uint8Array(await new Response(stream).arrayBuffer())}else continue;
   const filename=name.split('/').pop(),mime=filename.endsWith('.png')?'image/png':'image/webp';
   files.set(filename,URL.createObjectURL(new Blob([raw],{type:mime})));
  }
  document.querySelectorAll('[data-asset]').forEach(img=>{const url=files.get(img.dataset.asset);if(url)img.src=url});
  const hero=files.get('lang-ho.webp');if(hero)document.querySelector('.hero').style.backgroundImage='url("'+hero+'")';
 }catch(err){console.warn('Ảnh trong bộ tài nguyên:',err.message);document.body.classList.add('assets-fallback')}
}
loadPhotoPack();