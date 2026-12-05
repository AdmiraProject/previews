/* Grupo Vanzini activation flow — shared by every version.
   Step 1 form (nombre, correo, teléfono) → Step 2 agenda (Calendly embed if window.VANZINI_CALENDLY is set, else native picker)
   → Step 3 confirmation. Every tel: link opens the same form first, then dials.
   Usage: any element with [data-activate] opens it; data-activate="Pavimentación" tags the lead with the service.
   Skin: set CSS custom properties --ra-* on :root (see activate.css). Language from <html lang>. */
(function () {
  'use strict';
  var TEL = '+524646472915', TEL_LABEL = '+52 (464) 647-2915';
  var LANG = (document.documentElement.lang || 'es').slice(0, 2) === 'en' ? 'en' : 'es';
  var MODELS = [];
  var T = {
    es: {
      s1k: 'Paso 1 de 3', s1t: 'Cotiza tu proyecto con un ejecutivo', s1d: 'Déjanos tus datos y agenda una llamada de 30 minutos. Te armamos una propuesta con alcance, tiempos y costos.',
      name: 'Nombre completo', email: 'Correo electrónico', phone: 'Teléfono', model: '¿Qué modelo te interesa?',
      unsure: 'Aún no lo sé', next: 'Continuar', priv: 'Usamos tus datos solo para darte seguimiento a tu cotización.',
      errName: 'Escribe tu nombre.', errEmail: 'Escribe un correo válido.', errPhone: 'Revisa tu teléfono (10 dígitos en MX/US).',
      s2k: 'Paso 2 de 3', s2t: 'Elige día y hora para tu llamada', s2d: 'Hora del centro de México. 30 minutos con un ejecutivo de Grupo Vanzini.',
      video: 'Videollamada', visit: 'Llamada telefónica', back: 'Atrás', confirm: 'Confirmar cita', pick: 'Elige un horario',
      s3k: 'Paso 3 de 3', s3t: '¡Listo, {name}!', s3d: 'Tu llamada quedó para el {when}. Un ejecutivo de Grupo Vanzini te contactará a esa hora con las preguntas de alcance y ubicación de tu obra.',
      open: 'Volver al sitio', close: 'Cerrar',
      c1k: 'Paso 1 de 2', c1t: 'Habla con un ejecutivo', c1d: 'Déjanos tus datos y te comunicamos de inmediato con un ejecutivo de Grupo Vanzini.', cNext: 'Llamar ahora',
      c2k: 'Paso 2 de 2', c2t: 'Llamando a Grupo Vanzini…', c2d: 'Si la llamada no inicia sola, toca el botón para marcar al {tel}.', cBtn: 'Llamar al {tel}',
      msg: 'Hola Grupo Vanzini, soy {name}. Agendé {when} ({mode}) para conocer {model}. Mi correo: {email}. Mi teléfono: {phone}.',
      modelAny: 'los modelos', days: ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'],
      months: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
      wd: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], at: 'a las'
    },
    en: {
      s1k: 'Step 1 of 3', s1t: 'Get a quote', s1d: 'Leave your details and pick a day. We confirm on WhatsApp.',
      name: 'Full name', email: 'Email', phone: 'Phone (WhatsApp)', model: 'Which home are you interested in?',
      unsure: 'Not sure yet', next: 'Continue', priv: 'We only use your details to contact you about Grupo Vanzini.',
      errName: 'Please enter your name.', errEmail: 'Please enter a valid email.', errPhone: 'Please check your phone number (10 digits in US/MX).',
      s2k: 'Step 2 of 3', s2t: 'Pick a day and time', s2d: 'Los Cabos time (MST). 30 minutes.',
      video: 'Video call', visit: 'On-site tour', back: 'Back', confirm: 'Confirm booking', pick: 'Pick a time',
      s3k: 'Step 3 of 3', s3t: "You're set, {name}!", s3d: 'Your appointment is on {when}. Taking you to WhatsApp to confirm it with an advisor.',
      open: 'Open WhatsApp', close: 'Close',
      c1k: 'Step 1 of 2', c1t: 'Talk to a Grupo Vanzini advisor', c1d: 'Leave your details and we connect you with an advisor right away.', cNext: 'Call now',
      c2k: 'Step 2 of 2', c2t: 'Calling Grupo Vanzini…', c2d: "If the call doesn't start on its own, tap the button to dial {tel}.", cBtn: 'Call {tel}',
      msg: 'Hi Grupo Vanzini, this is {name}. I booked {when} ({mode}) to see {model}. My email: {email}. My phone: {phone}.',
      modelAny: 'the homes', days: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      wd: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], at: 'at'
    }
  }[LANG];
  var COUNTRIES = [['+52', 'MX'], ['+1', 'US/CA'], ['+34', 'ES'], ['+44', 'UK'], ['', '+ Otro']];
  var lead = {}, slot = null, mode = 'visit', flow = 'visit', root, lastFocus, closeTimer, calWaiting = false;
  window.addEventListener('message', function (e) {
    if (calWaiting && e.data && e.data.event === 'calendly.event_scheduled') { calWaiting = false; slot = null; finish(); }
  });

  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  function track(ev, data) { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: ev, lang: LANG }, data || {})); }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function build() {
    root = el('<div class="ra" role="dialog" aria-modal="true" aria-labelledby="ra-title" hidden>' +
      '<div class="ra-scrim" data-ra-close></div>' +
      '<div class="ra-panel" tabindex="-1"><button class="ra-x" type="button" data-ra-close aria-label="' + T.close + '">' +
      '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.5"/></svg></button>' +
      '<div class="ra-progress"><i></i></div><div class="ra-body"></div></div></div>');
    document.body.appendChild(root);
    root.addEventListener('click', function (e) { if (e.target.closest('[data-ra-close]')) close(); });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { // focus trap
        var f = root.querySelectorAll('button,input,select,iframe,[tabindex]:not([tabindex="-1"])');
        f = Array.prototype.filter.call(f, function (n) { return !n.disabled && n.offsetParent; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  function setStep(n, html) {
    root.querySelector('.ra-progress i').style.width = (n / (flow === 'call' ? 2 : 3) * 100) + '%';
    var body = root.querySelector('.ra-body'), same = body.dataset.step == n;
    var sl = body.querySelector('.ra-slots'), st = sl ? sl.scrollTop : 0;
    body.dataset.step = n;
    if (same) { body.classList.remove('ra-in'); body.innerHTML = html; sl = body.querySelector('.ra-slots'); if (sl) sl.scrollTop = st; return; }
    body.classList.remove('ra-in'); body.innerHTML = html; void body.offsetWidth; body.classList.add('ra-in');
    var first = body.querySelector('input,button:not(.ra-x)'); if (first && n !== 3) setTimeout(function () { first.focus(); }, 60);
  }

  function step1() {
    var opts = MODELS.map(function (m) { return '<option' + (lead.model === m ? ' selected' : '') + '>' + m + '</option>'; }).join('');
    var cc = COUNTRIES.map(function (c) { return '<option value="' + c[0] + '"' + ((lead.cc || (LANG === 'en' ? '+1' : '+52')) === c[0] ? ' selected' : '') + '>' + (c[0] ? c[1] + ' ' + c[0] : c[1]) + '</option>'; }).join('');
    var isCall = flow === 'call';
    setStep(1, '<p class="ra-kicker">' + (isCall ? T.c1k : T.s1k) + '</p><h2 class="ra-title" id="ra-title">' + (isCall ? T.c1t : T.s1t) + '</h2><p class="ra-desc">' + (isCall ? T.c1d : T.s1d) + '</p>' +
      '<form class="ra-form" novalidate>' +
      '<label class="ra-field"><span>' + T.name + '</span><input name="name" autocomplete="name" value="' + esc(lead.name || '') + '" required><em></em></label>' +
      '<label class="ra-field"><span>' + T.email + '</span><input name="email" type="email" autocomplete="email" value="' + esc(lead.email || '') + '" required><em></em></label>' +
      '<label class="ra-field ra-phone"><span>' + T.phone + '</span><div><select name="cc" aria-label="Lada">' + cc + '</select><input name="phone" type="tel" inputmode="tel" autocomplete="tel-national" value="' + esc(lead.phone || '') + '" required></div><em></em></label>' +
            '<button class="ra-btn" type="submit">' + (isCall ? T.cNext : T.next) + '</button><p class="ra-priv">' + T.priv + '</p></form>');
    root.querySelector('form').addEventListener('input', function (e) { var fl = e.target.closest('.ra-field'); if (fl && e.target.getAttribute('aria-invalid') === 'true') { e.target.setAttribute('aria-invalid', 'false'); fl.querySelector('em').textContent = ''; } });
    root.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, ok = true;
      function err(name, msg) { var em = f[name].closest('.ra-field').querySelector('em'); em.textContent = msg || ''; if (msg) { ok = false; } f[name].setAttribute('aria-invalid', msg ? 'true' : 'false'); }
      var digits = f.phone.value.replace(/\D/g, '');
      err('name', f.name.value.trim().length < 2 ? T.errName : '');
      err('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()) ? '' : T.errEmail);
      var need = (f.cc.value === '+52' || f.cc.value === '+1') ? 10 : 7;
      err('phone', digits.length >= need && digits.length <= 15 ? '' : T.errPhone);
      if (!ok) { var bad = f.querySelector('[aria-invalid="true"]'); bad && bad.focus(); return; }
      lead = { name: f.name.value.trim(), email: f.email.value.trim(), cc: f.cc.value, phone: digits, model: lead.model || '' };
      try { localStorage.setItem('vanzini_lead', JSON.stringify(lead)); } catch (x) { }
      track('lead_submit', { model: lead.model || 'any', flow: flow });
      if (flow === 'call') callFinish(); else step2();
    });
  }

  function step2() {
    var cal = window.VANZINI_CALENDLY;
    if (cal) {
      var u = cal + (cal.indexOf('?') < 0 ? '?' : '&') + 'hide_gdpr_banner=1&name=' + encodeURIComponent(lead.name) + '&email=' + encodeURIComponent(lead.email) + '&a1=' + encodeURIComponent(lead.cc + lead.phone);
      setStep(2, '<p class="ra-kicker">' + T.s2k + '</p><h2 class="ra-title" id="ra-title">' + T.s2t + '</h2><iframe class="ra-cal" src="' + u + '" title="Calendly"></iframe><button class="ra-link" type="button" data-back>' + T.back + '</button>');
      root.querySelector('[data-back]').onclick = step1;
      calWaiting = true;
      return;
    }
    var days = [], d = new Date();
    try { var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Mexico_City', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d).split('-'); d = new Date(+p[0], +p[1] - 1, +p[2]); } catch (x) { d.setHours(0, 0, 0, 0); }
    while (days.length < 14) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) days.push(new Date(d)); }
    var first = days[0], month = first.getMonth(), year = first.getFullYear();
    function calHTML(m, y) {
      var start = new Date(y, m, 1), pad = start.getDay(), n = new Date(y, m + 1, 0).getDate(), cells = '';
      for (var i = 0; i < pad; i++) cells += '<span></span>';
      for (var k = 1; k <= n; k++) {
        var dt = new Date(y, m, k), on = days.some(function (x) { return +x === +dt; });
        var sel = slot && +slot.day === +dt;
        cells += on ? '<button type="button" class="ra-day' + (sel ? ' is-sel' : '') + '" data-day="' + (+dt) + '">' + k + '</button>' : '<span class="ra-off">' + k + '</span>';
      }
      var hasPrev = days.some(function (x) { return x.getMonth() !== m && x < new Date(y, m, 1); }), hasNext = days.some(function (x) { return x > new Date(y, m + 1, 0); });
      return '<div class="ra-calhead"><button type="button" class="ra-nav" data-mv="-1"' + (hasPrev ? '' : ' disabled') + ' aria-label="prev">‹</button><strong>' + T.months[m] + ' ' + y + '</strong><button type="button" class="ra-nav" data-mv="1"' + (hasNext ? '' : ' disabled') + ' aria-label="next">›</button></div>' +
        '<div class="ra-dow">' + T.days.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div><div class="ra-grid">' + cells + '</div>';
    }
    function slotsHTML() {
      if (!slot || !slot.day) return '<p class="ra-hint">' + T.pick + '</p>';
      var out = '';
      for (var h = 9; h < 18; h++) for (var mm = 0; mm < 60; mm += 30) {
        var lbl = (LANG === 'en' ? ((h % 12) || 12) + ':' + (mm ? '30' : '00') + (h < 12 ? ' am' : ' pm') : h + ':' + (mm ? '30' : '00'));
        out += '<button type="button" class="ra-slot' + (slot.time === lbl ? ' is-sel' : '') + '" data-time="' + lbl + '">' + lbl + '</button>';
      }
      return out;
    }
    function render() {
      setStep(2, '<p class="ra-kicker">' + T.s2k + '</p><h2 class="ra-title" id="ra-title">' + T.s2t + '</h2><p class="ra-desc">' + T.s2d + '</p>' +
        '<div class="ra-mode" role="radiogroup"><button type="button" role="radio" aria-checked="' + (mode === 'visit') + '" data-mode="visit">' + T.visit + '</button><button type="button" role="radio" aria-checked="' + (mode === 'video') + '" data-mode="video">' + T.video + '</button></div>' +
        '<div class="ra-sched"><div class="ra-cal-native">' + calHTML(month, year) + '</div><div class="ra-slots">' + slotsHTML() + '</div></div>' +
        '<div class="ra-actions"><button class="ra-link" type="button" data-back>' + T.back + '</button><button class="ra-btn" type="button" data-confirm' + (slot && slot.time ? '' : ' disabled') + '>' + T.confirm + '</button></div>');
      var b = root.querySelector('.ra-body');
      b.querySelector('[data-back]').onclick = step1;
      b.querySelectorAll('[data-mode]').forEach(function (x) { x.onclick = function () { mode = x.dataset.mode; render(); }; });
      b.querySelectorAll('[data-mv]').forEach(function (x) { x.onclick = function () { month += +x.dataset.mv; if (month > 11) { month = 0; year++; } if (month < 0) { month = 11; year--; } render(); }; });
      b.querySelectorAll('[data-day]').forEach(function (x) { x.onclick = function () { slot = { day: new Date(+x.dataset.day) }; render(); var s = root.querySelector('.ra-slot'); s && s.focus(); }; });
      b.querySelectorAll('[data-time]').forEach(function (x) { x.onclick = function () { slot.time = x.dataset.time; track('schedule_select', { mode: mode }); render(); root.querySelector('[data-confirm]').focus(); }; });
      var c = b.querySelector('[data-confirm]'); if (c) c.onclick = finish;
    }
    render();
  }

  function callFinish() {
    track('call_redirect', { model: lead.model || 'any' });
    var t = fmt(T.cBtn, { tel: TEL_LABEL });
    setStep(2, '<div class="ra-done"><span class="ra-check ra-check-call" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.25 1z"/></svg></span>' +
      '<p class="ra-kicker">' + T.c2k + '</p><h2 class="ra-title" id="ra-title">' + T.c2t + '</h2><p class="ra-desc">' + fmt(T.c2d, { tel: '<strong>' + TEL_LABEL + '</strong>' }) + '</p>' +
      '<a class="ra-btn" href="tel:' + TEL + '">' + esc(t) + '</a></div>');
    try { window.location.href = 'tel:' + TEL; } catch (x) { }
  }
  function finish(ev) {
    var fromClick = !!(ev && ev.isTrusted);
    var when = slot && slot.day ? (LANG === 'en' ? T.wd[slot.day.getDay()] + ', ' + T.months[slot.day.getMonth()] + ' ' + slot.day.getDate() : T.wd[slot.day.getDay()] + ' ' + slot.day.getDate() + ' de ' + T.months[slot.day.getMonth()]) + ' ' + T.at + ' ' + slot.time : (LANG === 'en' ? 'my Calendly booking' : 'mi cita en Calendly');
    var first = lead.name.split(' ')[0];
    var text = fmt(T.msg, { name: lead.name, when: when, mode: mode === 'video' ? T.video.toLowerCase() : T.visit.toLowerCase(), model: lead.model || T.modelAny, email: lead.email, phone: (lead.cc || '') + ' ' + lead.phone });
    track('schedule_confirm', { service: lead.model || 'any', mode: mode });
    setStep(3, '<div class="ra-done"><span class="ra-check" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2"/></svg></span>' +
      '<p class="ra-kicker">' + T.s3k + '</p><h2 class="ra-title" id="ra-title">' + fmt(T.s3t, { name: esc(first) }) + '</h2><p class="ra-desc">' + fmt(T.s3d, { when: '<strong>' + esc(when) + '</strong>' }) + '</p>' +
      '<button class="ra-btn" type="button" data-ra-close>' + T.open + '</button></div>');
  }

  function open(model, prefill, f) {
    flow = f === 'call' ? 'call' : 'visit';
    if (!root) build();
    clearTimeout(closeTimer);
    lastFocus = document.activeElement;
    try { var saved = JSON.parse(localStorage.getItem('vanzini_lead') || 'null'); if (saved) lead = Object.assign({}, lead, saved); } catch (x) { }
    if (prefill) lead = Object.assign({}, lead, prefill);
    lead.model = model || (prefill && prefill.model) || '';
    slot = null; root.querySelector('.ra-body').dataset.step = ''; root.hidden = false; document.documentElement.classList.add('ra-lock');
    requestAnimationFrame(function () { root.classList.add('is-open'); });
    track('activation_open', { model: model || 'any', flow: flow });
    step1();
  }
  function close() {
    if (!root) return;
    root.classList.remove('is-open'); document.documentElement.classList.remove('ra-lock');
    calWaiting = false; closeTimer = setTimeout(function () { root.hidden = true; }, parseFloat(getComputedStyle(root).getPropertyValue('--ra-close-ms')) || 320);
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('a[href^="tel:"], [data-activate-call]');
    if (c && !c.closest('.ra')) { e.preventDefault(); open(c.getAttribute('data-activate-call') || c.getAttribute('data-activate') || '', null, 'call'); return; }
    var t = e.target.closest('[data-activate]'); if (!t) return;
    e.preventDefault(); open(t.getAttribute('data-activate'));
  });
  window.VanziniActivate = { open: open, close: close };
})();
