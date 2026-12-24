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
// The two lists of the header, sections and languages: a click elsewhere or Escape closes them.
const lists=document.querySelectorAll('.menu,.lang'),shut=not=>lists.forEach(d=>{if(d!==not)d.open=false});
addEventListener('click',e=>shut(e.target.closest('header details a')?null:e.target.closest('header details')));
addEventListener('keydown',e=>{if(e.key==='Escape')shut()});

// A large play button over the trailer.
(() => {
  const video = document.querySelector('.player video');
  if (!video) return;
  const play = document.createElement('button');
  play.className = 'play';
  play.type = 'button';
  play.setAttribute('aria-label', video.dataset.play);
  video.controls = false;                       // shown again once it plays
  play.onclick = () => { video.controls = true; video.play(); video.focus(); };
  video.addEventListener('play', () => { video.controls = true; play.remove(); });
  video.parentNode.append(play);
})();
