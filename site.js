/* site.js — nav scroll state, mobile drawer, scroll reveal, contact form */
(function () {
  // sticky nav solid-on-scroll
  var nav = document.querySelector('.nav');
  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 24) nav.classList.add('nav--solid');
    else nav.classList.remove('nav--solid');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // mobile drawer
  var burger = document.querySelector('.nav__burger');
  var drawer = document.querySelector('.drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      document.body.style.overflow = open ? 'hidden' : '';
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        drawer.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // scroll reveal (rect-based — robust across embedding contexts)
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduce) {
    els.forEach(function (el) { el.classList.add('in'); });
  } else {
    var check = function () {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      for (var i = els.length - 1; i >= 0; i--) {
        var el = els[i];
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) {
          el.classList.add('in');
          els.splice(i, 1);
        }
      }
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });
    window.addEventListener('load', check);
    // safety: never leave content hidden
    setTimeout(function () { els.forEach(function (el) { el.classList.add('in'); }); }, 1600);
  }

  // contact form (opens a pre-filled email to the company inbox)
  var form = document.querySelector('form[data-interest]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (n) { var el = form.elements[n]; return el ? String(el.value || '').trim() : ''; };
      var first = get('firstName'), last = get('lastName');
      var name = (first + ' ' + last).trim();
      var subject = 'Investment interest' + (name ? ' — ' + name : '');
      var lines = [
        'Name: ' + name,
        'Email: ' + get('email'),
        'Phone: ' + get('phone'),
        'Firm / entity: ' + get('firm'),
        'Accredited investor: ' + get('accredited'),
        'Indicative interest: ' + get('ticket'),
        '',
        'Message:',
        get('message')
      ];
      var href = 'mailto:montecito.re.partners@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(lines.join('\n'));
      window.location.href = href;
      form.classList.add('sent');
      var ok = form.querySelector('.form-success');
      if (ok) ok.classList.add('show');
      window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' });
    });
  }
})();
