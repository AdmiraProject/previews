
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';

  
  function drawMarks(mark, animate) {
    var host = mark.offsetParent; if (!host) return;
    if (mark._svg) mark._svg.remove();
    var hr = host.getBoundingClientRect();
    var fs = parseFloat(getComputedStyle(mark).fontSize);
    var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'mk-svg');
    svg.setAttribute('width', hr.width); svg.setAttribute('height', hr.height); svg.setAttribute('aria-hidden', 'true');
    var rects = Array.prototype.slice.call(mark.getClientRects()).filter(function (r) { return r.width > 2; });
    var t = .23;
    rects.forEach(function (r) {
      var x1 = r.left - hr.left + fs * .5, x2 = r.right - hr.left - fs * .5, y = r.top - hr.top + fs * .55;
      if (x2 < x1) x2 = x1 + 1;
      var p = document.createElementNS(NS, 'path'); var L = (x2 - x1) + fs;
      p.setAttribute('d', 'M' + x1.toFixed(1) + ',' + y.toFixed(1) + ' L' + x2.toFixed(1) + ',' + y.toFixed(1));
      p.style.strokeWidth = fs + 'px';
      if (animate && !RM) {
        p.style.strokeDasharray = L; p.style.strokeDashoffset = L;
        p.style.transition = 'stroke-dashoffset .52s ease-out ' + t.toFixed(2) + 's';
        t += .52;
      }
      svg.appendChild(p);
    });
    host.insertBefore(svg, host.firstChild); mark._svg = svg;
    if (animate && !RM) requestAnimationFrame(function () { requestAnimationFrame(function () { $$('path', svg).forEach(function (p) { p.style.strokeDashoffset = 0; }); }); });
  }
  var marks = [];

  
  function revealInit() {
    var els = $$('.rv,.rvf,.hr.dr,.draw,.mkt');
    var onIn = function (el) {
      el.classList.add('in');
      $$('mark.mk', el).concat(el.matches('mark.mk') ? [el] : []).forEach(function (m) { if (!m._done) { m._done = 1; drawMarks(m, true); } });
    };
    if (!('IntersectionObserver' in window) || RM) { els.forEach(onIn); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { onIn(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
    els.forEach(function (el) { io.observe(el); });
    // page end: elements in the bottom 10% of the last screen never cross the rootMargin line
    var endChk = function () {
      if (innerHeight + scrollY < document.documentElement.scrollHeight - 4) return;
      els.forEach(function (el) { if (!el.classList.contains('in') && el.getBoundingClientRect().top < innerHeight) { onIn(el); io.unobserve(el); } });
    };
    window.addEventListener('scroll', endChk, { passive: true }); endChk();
    // marks not inside a reveal element
    $$('mark.mk').forEach(function (m) { if (!m.closest('.rv,.rvf,.mkt')) { m.classList.add('mkt'); io.observe(m); } });
  }
  var rz;
  window.addEventListener('resize', function () {
    clearTimeout(rz); rz = setTimeout(function () { $$('mark.mk').forEach(function (m) { if (m._done) drawMarks(m, false); }); }, 120);
  });

  
  function annot() {
    $$('.draw path').forEach(function (p) { var L = p.getTotalLength ? p.getTotalLength() : 600; p.parentNode.parentNode.style.setProperty('--L', Math.ceil(L)); p.style.strokeDasharray = Math.ceil(L); p.style.strokeDashoffset = Math.ceil(L); });
    $$('.draw').forEach(function (d) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { $$('path', d).forEach(function (p) { p.style.transition = RM ? 'none' : 'stroke-dashoffset .6s ease-out .23s'; p.style.strokeDashoffset = 0; }); io.disconnect(); } }); }, { rootMargin: '0px 0px -10% 0px' }); io.observe(d); });
  }

  
  function marquees() {
    $$('.mq__t').forEach(function (t) {
      var unit = t.firstElementChild; if (!unit) return;
      var w = unit.getBoundingClientRect().width; if (!w) return;
      var need = Math.ceil((window.innerWidth * 2) / w) + 1;
      while (t.children.length < need) t.appendChild(unit.cloneNode(true));
      $$('span', t).forEach(function (s, i) { if (i) s.setAttribute('aria-hidden', 'true'); });
      var x = 0, last = performance.now();
      function step(now) { var dt = Math.min(64, now - last); last = now; if (!RM) { x -= dt * .03; if (x <= -w) x += w; t.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)'; } requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
  }

  
  function slideshows() {
    $$('.ss').forEach(function (ss) {
      var sl = $$('.ss__sl', ss), i = 0, busy = false; if (sl.length < 2) return;
      sl.forEach(function (s, k) { s.classList.toggle('on', k === 0); });
      function go(d) {
        if (busy) return; busy = true;
        var cur = sl[i], ni = (i + d + sl.length) % sl.length, nx = sl[ni];
        var vp = $('.ss__vp', ss); vp.style.height = cur.offsetHeight + 'px';
        nx.style.transition = 'none'; nx.style.visibility = 'visible'; nx.style.transform = 'translateX(' + (d > 0 ? 100 : -100) + '%)';
        nx.offsetWidth;
        var tr = RM ? 'none' : 'transform .6s cubic-bezier(.4,0,.2,1)';
        cur.style.transition = tr; nx.style.transition = tr;
        cur.style.position = 'absolute';
        nx.style.position = 'relative';
        cur.style.transform = 'translateX(' + (d > 0 ? -100 : 100) + '%)'; nx.style.transform = 'translateX(0)';
        vp.style.height = nx.offsetHeight + 'px';
        setTimeout(function () { cur.classList.remove('on'); cur.removeAttribute('style'); nx.classList.add('on'); nx.removeAttribute('style'); vp.style.height = ''; i = ni; busy = false; }, RM ? 0 : 620);
      }
      $$('.ss__btn.p', ss).forEach(function (b) { b.addEventListener('click', function () { go(-1); }); });
      $$('.ss__btn.n', ss).forEach(function (b) { b.addEventListener('click', function () { go(1); }); });
    });
  }

  
  function carousels() {
    $$('.car').forEach(function (c) {
      var tr = $('.car__tr', c), busy = false;
      function stepW() { var a = tr.children[0], b = tr.children[1]; return b ? b.getBoundingClientRect().left - a.getBoundingClientRect().left : 0; }
      function next() {
        if (busy) return; busy = true; var w = stepW();
        tr.style.transition = RM ? 'none' : ''; tr.style.transform = 'translateX(' + (-w) + 'px)';
        setTimeout(function () { tr.style.transition = 'none'; tr.appendChild(tr.firstElementChild); tr.style.transform = 'translateX(0)'; tr.offsetWidth; tr.style.transition = ''; busy = false; }, RM ? 0 : 620);
      }
      function prev() {
        if (busy) return; busy = true; var w = stepW();
        tr.style.transition = 'none'; tr.insertBefore(tr.lastElementChild, tr.firstElementChild); tr.style.transform = 'translateX(' + (-w) + 'px)'; tr.offsetWidth;
        tr.style.transition = RM ? 'none' : ''; tr.style.transform = 'translateX(0)';
        setTimeout(function () { busy = false; }, RM ? 0 : 620);
      }
      $$('[data-car=n]', c).forEach(function (b) { b.addEventListener('click', next); });
      $$('[data-car=p]', c).forEach(function (b) { b.addEventListener('click', prev); });
    });
  }

  
  function accordions() {
    $$('.acc').forEach(function (a) {
      $$('.acc__h', a).forEach(function (h) {
        h.addEventListener('click', function () {
          var it = h.parentNode, open = it.classList.contains('on');
          $$('.acc__i.on', a).forEach(function (o) { if (o !== it) { var b = $('.acc__b', o); b.style.height = b.scrollHeight + 'px'; b.offsetHeight; b.style.height = '0px'; o.classList.remove('on'); $('.acc__h', o).setAttribute('aria-expanded', 'false'); } });
          var b = $('.acc__b', it);
          if (open) { b.style.height = b.scrollHeight + 'px'; b.offsetHeight; b.style.height = '0px'; it.classList.remove('on'); h.setAttribute('aria-expanded', 'false'); }
          else { b.style.height = b.scrollHeight + 'px'; it.classList.add('on'); h.setAttribute('aria-expanded', 'true'); setTimeout(function () { if (it.classList.contains('on')) b.style.height = 'auto'; }, 260); }
        });
      });
    });
  }

  
  function menu() {
    var root = document.documentElement, burger = $('.hd__burger'); if (!burger) return;
    var main = $('.mm__main');
    function reset() { $$('.mm__sub').forEach(function (s) { s.classList.remove('on'); }); if (main) { main.classList.remove('off'); main.classList.add('on'); } }
    burger.addEventListener('click', function () {
      var on = !root.classList.contains('mm-open'); root.classList.toggle('mm-open', on);
      burger.setAttribute('aria-expanded', on ? 'true' : 'false'); if (!on) setTimeout(reset, 600); else reset();
    });
    $$('[data-mm]').forEach(function (b) { b.addEventListener('click', function () { var s = $('#' + b.getAttribute('data-mm')); main.classList.add('off'); main.classList.remove('on'); s.classList.add('on'); }); });
    $$('[data-mm-back]').forEach(function (b) { b.addEventListener('click', reset); });
    $$('.mm a').forEach(function (a) { a.addEventListener('click', function () { root.classList.remove('mm-open'); burger.setAttribute('aria-expanded', 'false'); }); });
  }

  
  function videos() {
    $$('.vid[data-yt]').forEach(function (v) {
      v.addEventListener('click', function () {
        if (v._on) return; v._on = 1;
        var f = document.createElement('iframe');
        f.src = 'https://www.youtube-nocookie.com/embed/' + v.getAttribute('data-yt') + '?autoplay=1&rel=0';
        f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.title = v.getAttribute('aria-label') || 'Video';
        v.innerHTML = ''; v.appendChild(f);
      });
      v.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); v.click(); } });
    });
  }

  
  function blobs() {
    var bs = $$('.blob svg'); if (!bs.length || RM) return;
    var tick = false;
    function upd() { tick = false; bs.forEach(function (b) { var r = b.getBoundingClientRect(); var p = (r.top + r.height / 2) / window.innerHeight - .5; b.style.transform = 'rotate(' + (p * -16).toFixed(2) + 'deg)'; }); }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
  }

  
  function inlineForms() {
    $$('form[data-inline]').forEach(function (f) {
      var tel = f.elements.phone;
      if (tel) tel.addEventListener('input', function () { var d = tel.value.replace(/\D/g, '').slice(0, 10); tel.value = d.length > 6 ? d.slice(0, 2) + ' ' + d.slice(2, 6) + ' ' + d.slice(6) : d.length > 2 ? d.slice(0, 2) + ' ' + d.slice(2) : d; });
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = { name: f.elements.name.value.trim(), email: f.elements.email.value.trim(), phone: (f.elements.phone.value || '').replace(/\D/g, '') };
        var ok = {
          name: v.name.split(/\s+/).filter(function (w) { return w.length > 1; }).length >= 2,
          email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email),
          phone: v.phone.length === 10
        };
        var good = true;
        Object.keys(ok).forEach(function (k) { var w = f.elements[k].closest('.fw'); if (w) w.classList.toggle('bad', !ok[k]); if (!ok[k]) good = false; });
        if (!good) return;
        var prev = {}; try { prev = JSON.parse(localStorage.getItem('mk-lead') || '{}') || {}; } catch (er) {}
        var lead = Object.assign(prev, v); if (f.elements.motivo && f.elements.motivo.value) lead.motivo = f.elements.motivo.value;
        try { localStorage.setItem('mk-lead', JSON.stringify(lead)); } catch (er) {}
        if (window.PXLead) { window.PXLead.open({ motivo: lead.motivo }); window.PXLead.go(2); }
      });
    });
  }

  
  function tallerCopy() {
    var H = 'Agenda tu diagnóstico gratis', P = 'Déjanos tus datos y elige el día y la hora de tu llamada';
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-book]'); if (!b) return;
      setTimeout(function () {
        var h = $('#lf-h'), p = h && h.nextElementSibling; if (!h) return;
        if (b.getAttribute('data-book-src') === 'taller') { h.textContent = 'Reserva tu lugar en el taller Planea tu 2027'; if (p) p.textContent = 'Déjanos tus datos y elige un horario para confirmar tu lugar por WhatsApp'; }
        else { h.textContent = H; if (p) p.textContent = P; }
      }, 0);
    });
  }

  function init() {
    revealInit(); annot(); marquees(); slideshows(); carousels(); accordions(); menu(); videos(); blobs(); inlineForms(); tallerCopy();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { $$('mark.mk').forEach(function (m) { if (m._done) drawMarks(m, false); }); });
})();
