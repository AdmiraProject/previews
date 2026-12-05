/* Grupo Vanzini v2 — interactions */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var mobile = function () { return window.matchMedia('(max-width: 991px)').matches; };

  /* nav dropdowns: hover on desktop, tap on mobile */
  $$('.dd').forEach(function (dd) {
    var t = $('.ndt', dd), timer;
    dd.addEventListener('mouseenter', function () { if (mobile()) return; clearTimeout(timer); $$('.dd.open').forEach(function (o) { if (o !== dd) o.classList.remove('open'); }); dd.classList.add('open'); t.setAttribute('aria-expanded', 'true'); });
    dd.addEventListener('mouseleave', function () { if (mobile()) return; timer = setTimeout(function () { dd.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); }, 120); });
    t.addEventListener('click', function (e) { e.preventDefault(); var o = !dd.classList.contains('open'); if (!mobile()) $$('.dd.open').forEach(function (x) { x.classList.remove('open'); }); dd.classList.toggle('open', o); t.setAttribute('aria-expanded', String(o)); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $$('.dd.open').forEach(function (x) { x.classList.remove('open'); }); });

  /* mobile menu */
  var nav = $('.nav'), mb = $('.mb');
  if (mb) mb.addEventListener('click', function () {
    var o = !nav.classList.contains('mopen');
    nav.classList.toggle('mopen', o); mb.setAttribute('aria-expanded', String(o));
    document.documentElement.style.overflow = o ? 'hidden' : '';
  });
  $$('.nm a').forEach(function (a) { a.addEventListener('click', function () { if (nav.classList.contains('mopen') && !a.hasAttribute('data-activate')) return; nav.classList.remove('mopen'); document.documentElement.style.overflow = ''; }); });

  /* logo marquee ~54.5px/s */
  $$('.mq').forEach(function (mq) {
    var trk = $('.trk', mq), set = $('.set', trk);
    if (!trk || !set) return;
    trk.appendChild(set.cloneNode(true)).setAttribute('aria-hidden', 'true');
    var x = 0, last = performance.now(), w = 0, gap = 52;
    function measure() { w = set.getBoundingClientRect().width + gap; }
    measure(); window.addEventListener('resize', measure);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    (function tick(now) {
      var dt = Math.min(64, now - last); last = now;
      x -= 54.5 * dt / 1000; if (w && -x >= w) x += w;
      trk.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
      requestAnimationFrame(tick);
    })(last);
  });

  /* FAQ accordion: height 0 -> auto, 400ms ease-out */
  $$('.fqi').forEach(function (it) {
    var q = $('.fqq', it), a = $('.fqa', it);
    q.addEventListener('click', function () {
      var open = !it.classList.contains('open');
      if (open) { it.classList.add('open'); a.style.height = a.scrollHeight + 'px'; a.addEventListener('transitionend', function f() { if (it.classList.contains('open')) a.style.height = 'auto'; a.removeEventListener('transitionend', f); }); }
      else { a.style.height = a.scrollHeight + 'px'; a.offsetHeight; a.style.height = '0px'; it.classList.remove('open'); }
      q.setAttribute('aria-expanded', String(open));
    });
  });

  /* centered carousels (hero stories + quotes): autoplay 5s, 1s cubic-bezier */
  $$('[data-sw]').forEach(function (sw) {
    var trk = $('[data-trk]', sw), sl = $$('[data-sl]', sw), dots = $$('.sdots button', sw), i = 0, timer;
    if (!sl.length) return;
    function go(n) {
      i = (n + sl.length) % sl.length;
      var s = sl[i], vw = sw.clientWidth, gap = parseFloat(getComputedStyle(trk).columnGap) || 24;
      var off = s.offsetLeft - (vw - s.offsetWidth) / 2;
      trk.style.transform = 'translate3d(' + (-off) + 'px,0,0)';
      sl.forEach(function (x, k) { x.classList.toggle('on', k === i); x.setAttribute('aria-hidden', String(k !== i)); });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === i); });
    }
    function auto() { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 5000); }
    dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); auto(); }); });
    var p = $('[data-prev]', sw), n = $('[data-next]', sw);
    if (p) p.addEventListener('click', function () { go(i - 1); auto(); });
    if (n) n.addEventListener('click', function () { go(i + 1); auto(); });
    var sx = null;
    trk.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    trk.addEventListener('touchend', function (e) { if (sx == null) return; var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) { go(i + (d < 0 ? 1 : -1)); auto(); } sx = null; });
    window.addEventListener('resize', function () { trk.style.transition = 'none'; go(i); trk.offsetHeight; trk.style.transition = ''; });
    trk.style.transition = 'none'; go(sw.hasAttribute('data-start') ? +sw.getAttribute('data-start') : 0); trk.offsetHeight; trk.style.transition = '';
    auto();
  });

  /* proyectos filters */
  var fil = $('.fil');
  if (fil) {
    var sels = $$('select', fil);
    sels.forEach(function (s) { s.addEventListener('change', function () {
      $$('.sc').forEach(function (c) {
        var ok = sels.every(function (x) { return !x.value || (c.getAttribute('data-' + x.name) || '').split(' ').indexOf(x.value) > -1; });
        c.classList.toggle('hide', !ok);
      });
    }); });
  }

  /* clientes tabs */
  $$('.tab').forEach(function (t) {
    t.addEventListener('click', function () {
      $$('.tab').forEach(function (x) { x.classList.toggle('on', x === t); x.setAttribute('aria-selected', String(x === t)); });
      var c = t.getAttribute('data-cat');
      $$('.pli').forEach(function (p) { p.classList.toggle('hide', c !== 'all' && (p.getAttribute('data-cat') || '').split(' ').indexOf(c) < 0); });
    });
  });

  /* clientes side modal */
  var mdl = $('.mdl');
  if (mdl) {
    var pn = $('.pn .bd', mdl), lastF;
    $$('.pc').forEach(function (c) {
      c.addEventListener('click', function () {
        lastF = c; pn.innerHTML = $('template', c.parentNode).innerHTML;
        mdl.classList.add('on'); mdl.setAttribute('aria-hidden', 'false'); $('.x', mdl).focus();
      });
    });
    var close = function () { mdl.classList.remove('on'); mdl.setAttribute('aria-hidden', 'true'); if (lastF) lastF.focus(); };
    $$('[data-mclose]', mdl).forEach(function (b) { b.addEventListener('click', close); });
    mdl.addEventListener('click', function (e) { if (e.target.closest('[data-activate]')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && mdl.classList.contains('on')) close(); });
  }

  /* video lightbox */
  $$('.lbx').forEach(function (b) {
    b.addEventListener('click', function () {
      var lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
      lb.innerHTML = '<button type="button" aria-label="Cerrar">&times;</button><video controls autoplay playsinline src="' + b.getAttribute('data-video') + '"></video>';
      document.body.appendChild(lb); lb.offsetHeight; lb.classList.add('on');
      var shut = function () { lb.classList.remove('on'); setTimeout(function () { lb.remove(); }, 300); document.removeEventListener('keydown', k); };
      var k = function (e) { if (e.key === 'Escape') shut(); };
      document.addEventListener('keydown', k);
      lb.addEventListener('click', function (e) { if (e.target === lb || e.target.tagName === 'BUTTON') shut(); });
    });
  });

  /* inline forms hand off to the activation flow */
  $$('form.frm').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (n) { var el = f.elements[n]; return el ? el.value.trim() : ''; };
      var name = (g('nombre') + ' ' + g('apellido')).trim(), email = g('correo'), phone = g('telefono');
      var bad = false;
      [['nombre', !!g('nombre')], ['correo', /.+@.+\..+/.test(email)], ['telefono', phone.replace(/\D/g, '').length >= 10]].forEach(function (c) {
        var el = f.elements[c[0]]; if (el) { el.classList.toggle('er', !c[1]); if (!c[1]) bad = true; }
      });
      if (bad) { var first = $('.er', f); if (first) first.focus(); return; }
      var svc = f.getAttribute('data-service') || 'Cotizar proyecto';
      if (window.VanziniActivate) window.VanziniActivate.open(svc, { name: name, email: email, phone: phone });
    });
  });

  /* pause offscreen videos */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { rootMargin: '200px' });
    $$('video[autoplay]').forEach(function (v) { io.observe(v); });
  }
})();
