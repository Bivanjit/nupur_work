const glow=document.querySelector('.cursor-glow');
window.addEventListener('pointermove',e=>{
  glow.animate({left:`${e.clientX}px`,top:`${e.clientY}px`},{duration:650,fill:'forwards'});
});
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const el=document.querySelector(a.getAttribute('href'));
    if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth'});}
  });
});

// V4: stagger process cards when they enter the viewport.
document.querySelectorAll('.process-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 90}ms`;
});
