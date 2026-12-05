
(function () {
  var D = window.METRIK || {};
  // 1) Taller CTA: same 3-step flow, taller heading + motivo.
  var DEF = null;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-book]');
    if (!b) return;
    setTimeout(function () {
      var h = document.getElementById('lf-h'); if (!h) return;
      var p = h.nextElementSibling;
      if (!DEF) DEF = { h: h.textContent, p: p ? p.textContent : '' };
      if (b.getAttribute('data-book-src') === 'taller') {
        var t = (D.useCases || []).filter(function (u) { return u.slug === 'planea-tu-2027'; })[0];
        h.textContent = 'Reserva tu lugar';
        if (p) p.textContent = 'Taller en línea “Planea tu 2027”' + (t && t.taller ? ' · ' + t.taller.date + ' (' + t.taller.dateNote.toLowerCase() + ')' : '') + '. Déjanos tus datos y elige un horario para confirmar.';
      } else { h.textContent = DEF.h; if (p) p.textContent = DEF.p; }
    }, 0);
  }, false);
  // 2) Inline lead cards: <form data-inline-lead [data-book-src] [data-motivo]> name/email/phone → popup prefilled.
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f.matches || !f.matches('form[data-inline-lead]')) return;
    e.preventDefault();
    var g = function (n) { var el = f.elements[n]; return el ? el.value.trim() : ''; };
    try { var L = JSON.parse(localStorage.getItem('mk-lead') || '{}') || {}; ['name', 'email', 'phone'].forEach(function (k) { if (g(k)) L[k] = g(k); }); localStorage.setItem('mk-lead', JSON.stringify(L)); } catch (x) {}
    var proxy = document.createElement('button'); proxy.type = 'button'; proxy.hidden = true; proxy.setAttribute('data-book', '');
    if (f.dataset.bookSrc) proxy.setAttribute('data-book-src', f.dataset.bookSrc);
    if (f.dataset.motivo) proxy.setAttribute('data-motivo', f.dataset.motivo);
    f.appendChild(proxy); proxy.click(); proxy.remove();
  });
  // 3) Mock reviews renderer: <div data-mock-reviews="r01,r02,r03" data-tpl="id-of-template">.
  window.V3 = {
    review: function (id) { return (window.METRIK_REVIEWS || []).filter(function (r) { return r.id === id; })[0]; },
    icon: function (p) { return '../assets/mock/icons/' + p + '.svg'; },
    stars: function (n) { return '<span class="v3-stars" aria-label="' + n + ' de 5">' + '★★★★★'.slice(0, n) + '</span>'; }
  };
})();
