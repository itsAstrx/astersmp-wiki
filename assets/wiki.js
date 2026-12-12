// Phone menu
(function(){
  var btn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function(){
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && nav.classList.contains('open')){
      nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus();
    }
  });
})();

// "On this page": highlight the section in view
(function(){
  var links = document.querySelectorAll('.toc a[href^="#"]');
  if (!links.length || !('IntersectionObserver' in window)) return;
  var map = {};
  links.forEach(function(a){ map[a.getAttribute('href').slice(1)] = a; });
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (!en.isIntersecting) return;
      links.forEach(function(a){ a.classList.remove('active'); });
      var a = map[en.target.id]; if (a) a.classList.add('active');
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  Object.keys(map).forEach(function(id){ var el = document.getElementById(id); if (el) io.observe(el); });
})();

// Commands page: filter rows and feature cards as you type
(function(){
  var input = document.getElementById('cmd-filter');
  if (!input) return;
  var items = document.querySelectorAll('[data-filter]');
  var count = document.getElementById('cmd-count');
  function run(){
    var q = input.value.trim().toLowerCase();
    var shown = 0;
    items.forEach(function(el){
      var hit = !q || el.textContent.toLowerCase().indexOf(q) !== -1;
      el.hidden = !hit; if (hit) shown++;
    });
    document.querySelectorAll('[data-filter-group]').forEach(function(g){
      g.hidden = !g.querySelector('[data-filter]:not([hidden])');
    });
    if (count) count.textContent = q ? shown + ' match' + (shown === 1 ? '' : 'es') : '';
  }
  input.addEventListener('input', run);
})();
