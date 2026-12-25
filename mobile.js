/* Layout measurements only: no app state, puzzle or game logic changes. */
(()=>{
 const root=document.documentElement,header=document.querySelector('header'),footer=document.querySelector('footer');
 let scheduled=false;
 function measure(){
  scheduled=false;
  if(!matchMedia('(max-width:760px)').matches)return;
  const v=window.visualViewport;
  root.style.setProperty('--mobile-header',header.getBoundingClientRect().height+'px');
  root.style.setProperty('--mobile-dock',footer.getBoundingClientRect().height+'px');
  root.style.setProperty('--mobile-vh',(v?v.height:innerHeight)+'px');
  root.style.setProperty('--mobile-vtop',(v?v.offsetTop:0)+'px');
  root.style.setProperty('--mobile-keyboard',Math.max(0,innerHeight-(v?v.height+v.offsetTop:innerHeight))+'px');
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(measure)}}
 new ResizeObserver(schedule).observe(header);
 new ResizeObserver(schedule).observe(footer);
 window.addEventListener('resize',schedule);
 window.visualViewport?.addEventListener('resize',schedule);
 window.visualViewport?.addEventListener('scroll',schedule);
 measure();
})();
