/* Rafael Air Conditioning — site script */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Preloader ---------- */
  var pre = document.getElementById('preloader');
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (pre) pre.classList.add('hide');
      document.body.classList.add('loaded');
    }, 350);
  });
  // fail-safe in case load event already fired
  setTimeout(function () { if (pre) pre.classList.add('hide'); }, 2000);

  /* ---------- Sticky header + scroll progress ---------- */
  var header = document.querySelector('.site-header');
  var progress = document.querySelector('.scroll-progress');
  function onScroll() {
    if (window.scrollY > 30) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');

    if (progress) {
      var h = document.documentElement;
      var scrolled = (h.scrollTop || document.body.scrollTop);
      var height = h.scrollHeight - h.clientHeight;
      var pct = height > 0 ? (scrolled / height) * 100 : 0;
      progress.style.width = pct + '%';
    }

    var backTop = document.querySelector('.back-top');
    if (backTop) {
      if (window.scrollY > 500) backTop.classList.add('show');
      else backTop.classList.remove('show');
    }
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  var scrim = document.querySelector('.nav-scrim');
  function closeNav() {
    toggle.classList.remove('active');
    nav.classList.remove('open');
    scrim.classList.remove('show');
  }
  if (toggle) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('active');
      nav.classList.toggle('open');
      scrim.classList.toggle('show');
    });
  }
  if (scrim) scrim.addEventListener('click', closeNav);

  /* dropdown toggle (mobile taps / desktop click for touch devices) */
  document.querySelectorAll('.main-nav > ul > li').forEach(function (li) {
    var link = li.querySelector(':scope > a');
    var hasDropdown = li.querySelector('.dropdown');
    if (!hasDropdown) return;
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 1080 || link.getAttribute('href') === '#') {
        e.preventDefault();
        var isOpen = li.classList.contains('open');
        document.querySelectorAll('.main-nav > ul > li.open').forEach(function (o) { if (o !== li) o.classList.remove('open'); });
        li.classList.toggle('open', !isOpen);
      }
    });
  });

  /* close mobile nav when a real (leaf) link is clicked —
     but never on a top-level link that owns a dropdown, since
     that link's only job on mobile is to expand/collapse its
     submenu (handled above), not navigate away. */
  document.querySelectorAll('.main-nav a[href]:not([href="#"])').forEach(function (a) {
    var ownsDropdown = a.nextElementSibling && a.nextElementSibling.classList.contains('dropdown');
    if (ownsDropdown) return;
    a.addEventListener('click', function () { if (window.innerWidth <= 1080) closeNav(); });
  });

  /* ---------- Back to top ---------- */
  var backTop = document.querySelector('.back-top');
  if (backTop) backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

/* ---------- Reveal on scroll ---------- */
var reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && reveals.length) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });
  reveals.forEach(function (el) { io.observe(el); });
} else {
  reveals.forEach(function (el) { el.classList.add('in'); });
}
  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-count'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        var start = 0;
        var duration = 1400;
        var startTime = null;
        function step(ts) {
          if (!startTime) startTime = ts;
          var progress = Math.min((ts - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        cio.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- Hero cooling gauge ---------- */
  var gaugeNeedle = document.getElementById('gaugeNeedle');
  var gaugeTemp = document.getElementById('gaugeTemp');
  if (gaugeNeedle && gaugeTemp) {
    var startTemp = 95, endTemp = 72;
    var minAngle = -120, maxAngle = 120; // 95F -> -120deg(hot/right), 72F -> 120? we'll map hot->right, cool->left
    var duration = 2600, startT = null;
    function angleFor(t) {
      // map temp range 95..72 to angle -120..120
      var ratio = (startTemp - t) / (startTemp - endTemp);
      return -120 + ratio * 240;
    }
    function frame(ts) {
      if (!startT) startT = ts;
      var p = Math.min((ts - startT) / duration, 1);
      var eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      var currentTemp = startTemp - (startTemp - endTemp) * eased;
      gaugeTemp.textContent = Math.round(currentTemp);
      gaugeNeedle.setAttribute('transform', 'rotate(' + angleFor(currentTemp) + ' 100 100)');
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (o) {
        if (o !== item) { o.classList.remove('open'); o.querySelector('.faq-a').style.maxHeight = null; }
      });
      if (isOpen) { item.classList.remove('open'); a.style.maxHeight = null; }
      else { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
    });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll('.js-year').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Contact form (demo only, no backend) ---------- */
  var form = document.querySelector('.js-quote-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var original = btn.textContent;
      btn.textContent = 'Request Sent ✓';
      btn.style.background = '#0FB4C6';
      setTimeout(function () { btn.textContent = original; btn.style.background = ''; form.reset(); }, 2600);
    });
  }

});
