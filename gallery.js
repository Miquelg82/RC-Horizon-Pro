// Opens the circuits' and the gallery's pictures over the page. Without it each picture is a plain link.
const links=[...document.querySelectorAll('.shots a,.zoom')],box=document.querySelector('#viewer');
if(box&&box.showModal){
  const pic=box.querySelector('img'),text=box.querySelector('p');let at=0;
  const show=i=>{at=(i+links.length)%links.length;const s=links[at].querySelector('img');pic.src=links[at].href;pic.alt=s.alt;text.textContent=s.alt};
  links.forEach((a,i)=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();show(i);box.showModal()}));
  box.querySelector('.prev').onclick=()=>show(at-1);
  box.querySelector('.next').onclick=()=>show(at+1);
  box.querySelector('.x').onclick=()=>box.close();
  box.addEventListener('click',e=>{if(e.target===box)box.close()});
  box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)});
}
document.querySelectorAll('.menu nav a').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false));
