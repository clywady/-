// Minimal carousel with auto-play and dots navigation
(function(){
  function initCarousel(root){
    if(!root) return;
    const track = root.querySelector('.carousel-track');
    const dotsWrap = root.parentElement.querySelector('#t-dots') || root.querySelector('.carousel-dots');
    const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll('.carousel-dot')) : [];
    if(!track) return;
    let index = 0; const total = dots.length || track.children.length;
    function go(i){
      index = (i + total) % total;
      track.style.transform = 'translateX(' + (index * -100) + '%)';
      dots.forEach((d,j)=> d.classList.toggle('active', j===index));
    }
    dots.forEach(d=> d.addEventListener('click', ()=> go(parseInt(d.dataset.index||'0',10))));
    setInterval(()=> go(index + 1), 5000);
  }
  document.addEventListener('DOMContentLoaded', function(){
    document.querySelectorAll('.carousel').forEach(initCarousel);
  });
})();

