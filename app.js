(function () {
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e, i) {
        if (e.isIntersecting) { setTimeout(function () { e.target.classList.add('in'); }, (i % 4) * 90); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }

  var b = document.querySelector('.burger'), m = document.querySelector('nav ul');
  if (b && m) b.addEventListener('click', function () {
    var o = m.classList.toggle('open'); b.setAttribute('aria-expanded', o);
  });

  var chips = document.querySelectorAll('.chip');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      c.setAttribute('aria-pressed', 'true');
      var f = c.dataset.f;
      document.querySelectorAll('.masonry figure').forEach(function (fig) {
        fig.hidden = f !== 'all' && fig.dataset.s.indexOf(f) < 0;
      });
    });
  });

  var f = document.getElementById('f');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault(); document.getElementById('ok').style.display = 'block';
  });
  var pg = document.querySelector('.progress');
  if (pg) window.addEventListener('scroll', function () {
    var h = document.documentElement.scrollHeight - innerHeight;
    pg.style.width = (h > 0 ? Math.min(100, scrollY / h * 100) : 0) + '%';
  }, { passive: true });
})();
