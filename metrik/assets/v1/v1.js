
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  
  const Hs = window.METRIK && window.METRIK.hours;
  if (Hs && Array.isArray(Hs.days)) {
    const pad = n => String(n).padStart(2, '0') + ':00', map = {};
    Hs.days.forEach(d => { map[d] = [pad(Hs.start ?? 9), pad(Hs.end ?? 18)]; });
    window.METRIK.hours = map;
  }

  
  $$('.navbar30_menu-dropdown').forEach(dd => {
    let t;
    const open = () => { clearTimeout(t); dd.classList.add('is-open'); $('.navbar30_dropdown-toggle', dd).setAttribute('aria-expanded', 'true'); };
    const close = () => { t = setTimeout(() => { dd.classList.remove('is-open'); $('.navbar30_dropdown-toggle', dd).setAttribute('aria-expanded', 'false'); }, 60); };
    dd.addEventListener('mouseenter', open); dd.addEventListener('mouseleave', close);
    const tg = $('.navbar30_dropdown-toggle', dd);
    tg.addEventListener('click', e => { e.preventDefault(); dd.classList.contains('is-open') ? (dd.classList.remove('is-open'), tg.setAttribute('aria-expanded', 'false')) : open(); });
    tg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tg.click(); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { dd.classList.remove('is-open'); } });
  });

  
  const burger = $('.burguer-menu'), ov = $('.menu-overlay');
  if (burger && ov) {
    const items = () => $$('.menu-overlay__link, .menu-overlay__cta', ov);
    const openM = () => {
      document.documentElement.classList.add('menu-open'); ov.classList.add('is-shown'); burger.setAttribute('aria-expanded', 'true');
      ov.animate([{ width: '0%' }, { width: '100%' }], { duration: reduce ? 0 : 400, easing: 'cubic-bezier(0,0,.58,1)', fill: 'forwards' });
      items().forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateX(20%)' }, { opacity: 1, transform: 'translateX(0)' }],
        { duration: reduce ? 0 : 500, delay: reduce ? 0 : 700 + i * 100, easing: 'cubic-bezier(0,0,.58,1)', fill: 'forwards' }));
    };
    const closeM = () => {
      burger.setAttribute('aria-expanded', 'false');
      const a = ov.animate([{ width: '100%' }, { width: '0%' }], { duration: reduce ? 0 : 400, easing: 'cubic-bezier(.42,0,1,1)', fill: 'forwards' });
      a.onfinish = () => { ov.classList.remove('is-shown'); document.documentElement.classList.remove('menu-open'); items().forEach(el => el.getAnimations().forEach(x => x.cancel())); };
    };
    burger.addEventListener('click', () => document.documentElement.classList.contains('menu-open') ? closeM() : openM());
    ov.addEventListener('click', e => { if (e.target.closest('a[href]') || e.target.closest('[data-book]')) closeM(); });
    $$('.menu-overlay__toggle', ov).forEach(b => b.addEventListener('click', () => {
      const sub = b.nextElementSibling, on = !sub.classList.contains('is-open');
      sub.classList.toggle('is-open', on); b.setAttribute('aria-expanded', on);
    }));
  }

  
  function slide(el, open, dIn, dOut) {
    const start = el.getBoundingClientRect().height;
    el.style.height = 'auto'; const end = open ? el.scrollHeight : 0;
    el.style.height = start + 'px'; el.offsetHeight; // reflow
    el.style.transition = `height ${(open ? dIn : dOut) || 400}ms ease`;
    el.style.height = end + 'px';
    const done = e => { if (e && e.propertyName !== 'height') return; el.removeEventListener('transitionend', done); if (open) el.style.height = 'auto'; };
    el.addEventListener('transitionend', done);
    if (reduce) done();
  }

  
  $$('.faq2-mh_accordion').forEach(it => {
    const q = $('.faq2-mh_question', it), a = $('.faq2-mh_answer', it);
    q.addEventListener('click', () => { const on = !it.classList.contains('is-open'); it.classList.toggle('is-open', on); q.setAttribute('aria-expanded', on); slide(a, on, 400, 400); });
  });

  
  $$('[data-tabs]').forEach(tabs => {
    const links = $$('.layout491-mh_tab-link', tabs), panes = $$('.layout491-mh_tab-pane', tabs);
    links.forEach((l, i) => {
      const p = $('.layout491-mh_paragraph', l); if (p && l.classList.contains('w--current')) p.style.height = 'auto';
      l.addEventListener('click', e => {
        e.preventDefault(); if (l.classList.contains('w--current')) return;
        links.forEach((o, j) => { if (o.classList.contains('w--current')) { o.classList.remove('w--current'); o.setAttribute('aria-selected', 'false'); const op = $('.layout491-mh_paragraph', o); if (op) slide(op, false, 500, 400); } });
        l.classList.add('w--current'); l.setAttribute('aria-selected', 'true'); if (p) slide(p, true, 500, 400);
        panes.forEach((pn, j) => pn.classList.toggle('w--tab-active', j === i));
      });
    });
  });

  
  $$('.blog67_group').forEach(g => {
    const track = $('.blog67_track', g), slides = $$('.blog67_slide', g), dots = $$('.slider-nav button', g); let i = 0;
    const go = n => { i = (n + slides.length) % slides.length; track.style.transform = `translateX(${-slides[0].offsetWidth * i}px)`; dots.forEach((d, j) => d.classList.toggle('is-on', j === i)); };
    $('.slider-arrow.is-prev', g)?.addEventListener('click', () => go(i - 1));
    $('.slider-arrow.is-next', g)?.addEventListener('click', () => go(i + 1));
    dots.forEach((d, j) => d.addEventListener('click', () => go(j)));
    addEventListener('resize', () => go(i));
  });

  
  $$('[data-autoslider]').forEach(s => {
    const imgs = s.classList.contains('case-slider') ? $$(':scope > .case-slide', s) : $$('img', s); let i = 0; if (imgs.length < 2) return;
    setInterval(() => { imgs[i].style.opacity = 0; i = (i + 1) % imgs.length; imgs[i].style.opacity = 1; }, 4000);
  });

  
  const rows = $$('[data-parallax]');
  if (rows.length && !reduce) {
    const st = rows.map(el => ({ el, from: parseFloat(el.dataset.from), to: parseFloat(el.dataset.to), cur: parseFloat(el.dataset.from) }));
    const tick = () => {
      st.forEach(s => {
        const r = s.el.getBoundingClientRect(), vh = innerHeight;
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        const target = s.from + (s.to - s.from) * p; s.cur += (target - s.cur) * .5;
        s.el.style.transform = `translateX(${s.cur.toFixed(3)}%)`;
      });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  
  const side = $('.filters1_sidebar');
  if (side) {
    $('.filters-mobile-btn')?.addEventListener('click', () => side.classList.add('is-open'));
    $$('.filters-modal-close').forEach(b => b.addEventListener('click', () => side.classList.remove('is-open')));
    $$('.filter-group').forEach(g => { const h = $('.filter-group__head', g), b = $('.filter-group__body', g);
      h.addEventListener('click', () => { const on = !g.classList.contains('is-open'); g.classList.toggle('is-open', on); h.setAttribute('aria-expanded', on); slide(b, on, 500, 400); }); });
    const items = $$('[data-feed] [data-tags]'), count = $('.filters1_count'), tagsBox = $('.filters1_tags');
    const apply = () => {
      const on = $$('.filter-check input:checked', side).map(x => x.value);
      const groups = $$('.filter-group', side).map(g => $$('.filter-check input:checked', g).map(x => x.value)).filter(g => g.length);
      let n = 0; items.forEach(it => { const tags = it.dataset.tags.split('|'); const ok = groups.every(g => g.some(v => tags.includes(v)));  it.style.display = ok ? '' : 'none'; if (ok) n++; });
      if (count) count.textContent = `Mostrando ${n} de ${items.length}`;
      if (tagsBox) tagsBox.innerHTML = on.map(v => `<button type="button" class="filters1_tag" data-v="${v}">${v} ✕</button>`).join('');
    };
    side.addEventListener('change', apply);
    tagsBox?.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; const i = $$('.filter-check input', side).find(x => x.value === b.dataset.v); if (i) { i.checked = false; apply(); } });
    $('.filters1_clear')?.addEventListener('click', () => { $$('.filter-check input', side).forEach(x => x.checked = false); apply(); });
    apply();
  }

  
  $$('[data-blog-filter]').forEach(p => p.addEventListener('click', () => {
    const c = p.dataset.blogFilter; $$('[data-blog-filter]').forEach(x => x.classList.toggle('is-on', x === p));
    $$('[data-cat]').forEach(card => { card.style.display = (c === 'todos' || card.dataset.cat.includes(c)) ? '' : 'none'; });
  }));

  
  const H1 = 'Agenda tu diagnóstico gratis', P1 = 'Déjanos tus datos y elige el día y la hora de tu llamada';
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-book]'); if (!b) return;
    const lf = document.getElementById('lf'); if (!lf) return;
    const h = lf.querySelector('#lf-h'), p = lf.querySelector('.lf__pane[data-pane="1"] .lf__p');
    const taller = b.dataset.bookSrc === 'taller';
    if (h) h.textContent = taller ? 'Reserva tu lugar en Planea tu 2027' : H1;
    if (p) p.textContent = taller ? 'Taller en línea para dueños de empresa. Déjanos tus datos y te confirmamos por WhatsApp.' : P1;
    lf.dataset.src = taller ? 'taller' : 'diagnostico';
    
    const meta = lf.querySelector('.lf__p--meta'); const tn = meta && [...meta.childNodes].find(n => n.nodeType === 3 && /videollamada/.test(n.textContent)); if (tn) tn.textContent = ' · Diagnóstico gratuito';
    const em = b.closest('form')?.querySelector('input[type=email]');
    if (em && em.value.trim()) { const f = lf.querySelector('#lf-email'); if (f) f.value = em.value.trim(); }
  });

  
  $$('form[data-prefill]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.querySelector('[data-book]')?.click(); }));

  
  $$('.tf-opt').forEach(o => o.addEventListener('keydown', e => { if (e.key === 'Enter') o.click(); }));
  document.addEventListener('keydown', e => {
    if (!$('.tf-screen') || document.documentElement.classList.contains('lf-lock') || /input|select|textarea/i.test(document.activeElement?.tagName || '')) return;
    const o = $$('.tf-opt').find(x => x.dataset.key === e.key.toUpperCase()); if (o) o.click();
  });
})();
