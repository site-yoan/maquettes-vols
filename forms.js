/* forms.js : small helpers shared by the form pages.
   1. Date of birth (#dob): digits are formatted as JJ/MM/AAAA while typing (slashes optional),
      plus a calendar that starts with the year, then the month, then the day.
   2. After a submit attempt, scroll to and focus the first invalid field.
   Source language is French; i18n.js translates the generated texts. */
(function () {
  var NAVY = '#0B3C75', INK = '#0F1F33', MUTED = '#4A5D73', LINE = '#D5DEE8', LIGHT = '#E3EEF9', ORANGE = '#B8430E';
  var MABBR = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  var MFULL = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var HEAD = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
  var NOW = new Date(), MAXY = NOW.getFullYear(), MINY = MAXY - 119;

  /* ---------- 1a. formatting ---------- */
  function fmtDob(raw, inserting) {
    var out, i;
    if (/[\/.\-\s]/.test(raw)) {
      var p = raw.replace(/^[\/.\-\s]+/, '').split(/[\/.\-\s]+/).map(function (x) { return x.replace(/\D/g, ''); }), parts = [];
      for (i = 0; i < p.length && i < 3; i++) {
        var max = i < 2 ? 2 : 4;
        if (p[i].length > max && i < 2) { p.splice(i + 1, 0, p[i].slice(max)); p[i] = p[i].slice(0, max); }
        var d = p[i].slice(0, max);
        if (i < p.length - 1 && i < 2 && d.length === 1) d = '0' + d;
        parts.push(d);
      }
      out = parts.join('/');
      var lastP = parts[parts.length - 1];
      if (inserting && parts.length < 3 && lastP.length === 2 && !/[\/.\-\s]$/.test(raw)) out += '/';
      return out;
    }
    var dg = raw.replace(/\D/g, '').slice(0, 8), pos = 0, seg = [];
    function take(max, padAbove) {
      if (pos >= dg.length) return null;
      if (inserting && dg.charAt(pos) > padAbove && pos === dg.length - 1) { pos += 1; return '0' + dg.charAt(pos - 1); }
      var r = dg.substr(pos, max); pos += r.length; return r;
    }
    var day = take(2, '3'); if (day !== null) seg.push(day);
    var mon = day !== null && day.length === 2 ? take(2, '1') : null; if (mon !== null) seg.push(mon);
    var yr = mon !== null && mon.length === 2 ? take(4, '9') : null; if (yr !== null) seg.push(yr);
    out = seg.join('/');
    if (inserting && ((seg.length === 1 && seg[0].length === 2) || (seg.length === 2 && seg[1].length === 2))) out += '/';
    return out;
  }
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || el.id !== 'dob') return;
    var ins = !e.inputType || e.inputType.indexOf('insert') === 0;
    var v = fmtDob(el.value, ins);
    if (v !== el.value) el.value = v;
  }, true);

  /* ---------- 1b. calendar (year -> month -> day) ---------- */
  var css = '.db-btn{position:absolute;right:6px;width:40px;height:40px;border:0;background:transparent;border-radius:8px;cursor:pointer;display:flex;align-items:center;justify-content:center;color:' + NAVY + '}' +
    '.db-btn:hover{background:' + LIGHT + '}' +
    '.db-pop{position:absolute;z-index:2000;width:320px;max-width:calc(100vw - 24px);box-sizing:border-box;background:#fff;border:1px solid ' + LINE + ';border-radius:14px;box-shadow:0 18px 48px rgba(15,31,51,.22);padding:14px 16px 16px;font-family:Inter,sans-serif;color:' + INK + ';animation:dbin .18s ease-out}' +
    '@keyframes dbin{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}' +
    '.db-h{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px}' +
    '.db-t{flex:1;min-height:44px;border:0;background:transparent;font:700 17px "Space Grotesk",sans-serif;color:' + INK + ';cursor:pointer;border-radius:8px;text-transform:capitalize}' +
    '.db-t:hover{background:' + LIGHT + '}.db-t[data-a]::after{content:" \\25BE";font-size:13px;color:' + MUTED + '}' +
    '.db-nav{width:44px;height:44px;border:1px solid ' + LINE + ';background:#fff;border-radius:50%;cursor:pointer;color:' + NAVY + ';font-size:18px;line-height:1}' +
    '.db-nav:hover:not(:disabled){background:' + LIGHT + '}.db-nav:disabled{opacity:.35;cursor:not-allowed}' +
    '.db-g{display:grid;gap:6px;margin-top:8px}.db-g.y,.db-g.m{grid-template-columns:repeat(3,1fr)}.db-g.d{grid-template-columns:repeat(7,1fr);gap:2px}' +
    '.db-c{min-height:44px;border:1px solid transparent;background:#fff;border-radius:10px;font:500 15px Inter,sans-serif;color:' + INK + ';cursor:pointer}' +
    '.db-g.y .db-c,.db-g.m .db-c{border-color:' + LINE + '}' +
    '.db-c:hover:not(:disabled){background:' + LIGHT + '}.db-c.on{background:' + NAVY + ';border-color:' + NAVY + ';color:#fff;font-weight:700}' +
    '.db-c:disabled{opacity:.3;cursor:not-allowed}' +
    '.db-w{text-align:center;font-size:12px;font-weight:600;color:' + MUTED + ';padding:6px 0;text-transform:capitalize}' +
    '.db-btn:focus-visible,.db-t:focus-visible,.db-nav:focus-visible,.db-c:focus-visible{outline:3px solid ' + ORANGE + ';outline-offset:2px}' +
    '@media (prefers-reduced-motion:reduce){.db-pop{animation:none}}';
  var CAL = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="14" height="12.5" rx="2"/><path d="M3 8.5h14M7 3v3M13 3v3"/></svg>';
  var pop = null, ctl = null;

  function parseDob(s) {
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s || '');
    return m ? { d: +m[1], m: +m[2], y: +m[3] } : null;
  }
  function pad(n) { return ('0' + n).slice(-2); }
  function close(refocus) {
    if (pop) { pop.remove(); pop = null; }
    if (ctl) { ctl.btn.setAttribute('aria-expanded', 'false'); if (refocus) ctl.btn.focus(); }
    document.removeEventListener('mousedown', outside, true);
    document.removeEventListener('keydown', onKey, true);
  }
  function outside(e) { if (pop && !pop.contains(e.target) && !ctl.btn.contains(e.target)) close(false); }
  function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); close(true); } }

  function place() {
    var r = ctl.el.getBoundingClientRect(), sx = window.pageXOffset, sy = window.pageYOffset;
    var w = Math.min(320, window.innerWidth - 24);
    var left = Math.min(Math.max(12 + sx, r.left + sx), sx + window.innerWidth - w - 12);
    var top = r.bottom + sy + 6;
    pop.style.left = left + 'px'; pop.style.top = top + 'px';
  }

  function open() {
    if (pop) { close(true); return; }
    var cur = parseDob(ctl.el.value);
    var state = { view: 'year', page: 0, y: cur ? cur.y : null, m: cur ? cur.m : null };
    var anchor = cur && cur.y >= MINY && cur.y <= MAXY ? cur.y : 1990;
    // pages of 12 years, newest first; page 0 ends at MAXY
    state.page = Math.floor((MAXY - anchor) / 12);
    pop = document.createElement('div'); pop.className = 'db-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Choisir la date de naissance');
    document.body.appendChild(pop);
    ctl.btn.setAttribute('aria-expanded', 'true');
    paint(state); place();
    document.addEventListener('mousedown', outside, true);
    document.addEventListener('keydown', onKey, true);
    var f = pop.querySelector('.db-c.on') || pop.querySelector('.db-c:not(:disabled)'); if (f) f.focus();
  }

  function choose(state, d) {
    var v = pad(d) + '/' + pad(state.m) + '/' + state.y;
    ctl.el.value = v;
    ctl.el.dispatchEvent(new Event('input', { bubbles: true }));
    ctl.el.dispatchEvent(new Event('change', { bubbles: true }));
    close(true);
    ctl.el.focus();
  }

  function paint(st) {
    var h = '', i;
    if (st.view === 'year') {
      var hi = MAXY - st.page * 12, lo = hi - 11;
      h += '<div class="db-h"><button type="button" class="db-nav" data-a="older" aria-label="Années précédentes"' + (lo <= MINY ? ' disabled' : '') + '>‹</button>' +
        '<span class="db-t" style="display:flex;align-items:center;justify-content:center;cursor:default" aria-live="polite">' + Math.max(lo, MINY) + ' – ' + hi + '</span>' +
        '<button type="button" class="db-nav" data-a="newer" aria-label="Années suivantes"' + (st.page === 0 ? ' disabled' : '') + '>›</button></div>' +
        '<div class="db-g y" role="group" aria-label="Année de naissance">';
      for (i = hi; i >= lo; i--) {
        h += '<button type="button" class="db-c' + (i === st.y ? ' on' : '') + '" data-y="' + i + '"' + (i < MINY ? ' disabled' : '') + '>' + i + '</button>';
      }
      h += '</div>';
    } else if (st.view === 'month') {
      h += '<div class="db-h"><button type="button" class="db-t" data-a="toyear" aria-label="Changer d\'année">' + st.y + '</button></div><div class="db-g m" role="group" aria-label="Mois de naissance">';
      for (i = 0; i < 12; i++) {
        var future = st.y === MAXY && i > NOW.getMonth();
        h += '<button type="button" class="db-c' + (st.m === i + 1 ? ' on' : '') + '" data-m="' + (i + 1) + '"' + (future ? ' disabled' : '') + '>' + MABBR[i] + '</button>';
      }
      h += '</div>';
    } else {
      var first = new Date(st.y, st.m - 1, 1), lead = (first.getDay() + 6) % 7, nd = new Date(st.y, st.m, 0).getDate();
      h += '<div class="db-h"><button type="button" class="db-t" data-a="tomonth" aria-label="Changer de mois">' + MFULL[st.m - 1] + ' ' + st.y + '</button></div><div class="db-g d" role="grid">';
      for (i = 0; i < 7; i++) h += '<div class="db-w">' + HEAD[i] + '</div>';
      for (i = 0; i < lead; i++) h += '<span></span>';
      var cur = parseDob(ctl.el.value);
      for (i = 1; i <= nd; i++) {
        var fut = new Date(st.y, st.m - 1, i) > NOW;
        var on = cur && cur.y === st.y && cur.m === st.m && cur.d === i;
        h += '<button type="button" class="db-c' + (on ? ' on' : '') + '" data-d="' + i + '"' + (fut ? ' disabled' : '') + '>' + i + '</button>';
      }
      h += '</div>';
    }
    pop.innerHTML = h;
    var hdr = pop.querySelector('.db-t');
    pop.onclick = function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      var a = b.getAttribute('data-a');
      if (a === 'older') { st.page++; paint(st); focusFirst(); }
      else if (a === 'newer') { st.page--; paint(st); focusFirst(); }
      else if (a === 'toyear') { st.view = 'year'; st.page = Math.floor((MAXY - st.y) / 12); paint(st); focusFirst(); }
      else if (a === 'tomonth') { st.view = 'month'; paint(st); focusFirst(); }
      else if (b.hasAttribute('data-y')) { st.y = +b.getAttribute('data-y'); st.view = 'month'; paint(st); focusFirst(); }
      else if (b.hasAttribute('data-m')) { st.m = +b.getAttribute('data-m'); st.view = 'day'; paint(st); focusFirst(); }
      else if (b.hasAttribute('data-d')) choose(st, +b.getAttribute('data-d'));
    };
    if (window.I18N && I18N.refresh) I18N.refresh();
    place();
  }
  function focusFirst() { var f = pop && (pop.querySelector('.db-c.on') || pop.querySelector('.db-c:not(:disabled)')); if (f) f.focus(); }

  function initDob() {
    var el = document.getElementById('dob');
    if (!el || el.getAttribute('data-db')) return;
    el.setAttribute('data-db', '1');
    if (!document.getElementById('db-css')) { var s = document.createElement('style'); s.id = 'db-css'; s.textContent = css; document.head.appendChild(s); }
    var wrap = el.parentNode; wrap.style.position = 'relative';
    el.style.paddingRight = '52px'; el.setAttribute('inputmode', 'numeric'); el.setAttribute('maxlength', '10');
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'db-btn'; btn.innerHTML = CAL;
    btn.setAttribute('aria-label', 'Ouvrir le calendrier'); btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false');
    wrap.insertBefore(btn, el.nextSibling);
    function pos() { btn.style.top = (el.offsetTop + (el.offsetHeight - 40) / 2) + 'px'; }
    pos(); window.addEventListener('resize', pos); setTimeout(pos, 300);
    ctl = { el: el, btn: btn };
    btn.addEventListener('click', function () { ctl = { el: el, btn: btn }; open(); });
  }

  /* ---------- 2. focus the first invalid field after a submit attempt ---------- */
  function focusInvalid() {
    var el = document.querySelector('[aria-invalid="true"]');
    if (!el || document.activeElement === el) return;
    try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.focus({ preventScroll: true }); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button,a');
    if (b && (b.type === 'submit' || /(^|\s)btn(\s|$)/.test(b.className))) setTimeout(focusInvalid, 120);
  });
  document.addEventListener('submit', function () { setTimeout(focusInvalid, 120); });

  /* ---------- 3. date fields: type digits only, the slashes are added automatically ---------- */
  var DATE_SEL = 'input[id$="dob"],input[id$="pexp"]';
  function fmtDate(v) {
    var d = String(v || '').replace(/\D/g, '').slice(0, 8);
    return d.slice(0, 2) + (d.length > 2 ? '/' + d.slice(2, 4) : '') + (d.length > 4 ? '/' + d.slice(4) : '');
  }
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || !el.matches || !el.matches(DATE_SEL)) return;
    var f = fmtDate(el.value);
    if (el.value !== f) { el.value = f; try { el.setSelectionRange(f.length, f.length); } catch (x) {} }
  }, true); /* capture: runs before the page's own input handler, which then reads the formatted value */
  function initDates() {
    Array.prototype.forEach.call(document.querySelectorAll(DATE_SEL), function (el) {
      el.setAttribute('inputmode', 'numeric'); el.setAttribute('maxlength', '10'); el.setAttribute('autocomplete', 'off');
    });
  }

  window.FormHelpers = { init: function () { initDob(); initDates(); } };
})();
