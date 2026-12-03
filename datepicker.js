/* datepicker.js : calendar popover for the date fields of the home screens (desktop #d1/#d2, mobile #ma/#mr).
   Source language is French; i18n.js translates the generated texts. Dates are stored as ISO strings
   in localStorage (depDate, retDate) and read by the pages' destOut(). */
(function () {
  var NAVY = '#0B3C75', INK = '#0F1F33', MUTED = '#4A5D73', LINE = '#D5DEE8', LIGHT = '#E3EEF9', ACCENT = '#F28C28', ORANGE = '#B8430E';
  var MFULL = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var MABBR = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  var WABBR = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
  var HEAD = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
  var DEF_DEP = '2027-03-13', DEF_RET = '2027-03-27';
  var DAY = 86400000;

  /* ---- date helpers (UTC, so no timezone drift) ---- */
  function iso(d) { return d.getUTCFullYear() + '-' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + d.getUTCDate()).slice(-2); }
  function parse(s) { var p = s.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function valid(s) { return /^\d{4}-\d{2}-\d{2}$/.test(s || ''); }
  function today() { var n = new Date(); return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())); }
  function shortFr(d) { return d.getUTCDate() + ' ' + MABBR[d.getUTCMonth()]; }
  function longFr(d) { return WABBR[d.getUTCDay()] + ' ' + shortFr(d) + ' ' + d.getUTCFullYear(); }
  function store(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }
  function load(k, def) { try { var v = localStorage.getItem(k); if (valid(v)) return v; } catch (e) {} return def; }

  var css = '.dp-pop{position:absolute;z-index:2000;background:#fff;border:1px solid ' + LINE + ';border-radius:14px;box-shadow:0 18px 48px rgba(15,31,51,.22);padding:18px 20px;font-family:Inter,sans-serif;color:' + INK + ';animation:dpin .18s ease-out}' +
    '@keyframes dpin{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}' +
    '.dp-sheet{position:absolute;left:0;right:0;bottom:0;z-index:2000;background:#fff;border-radius:16px 16px 0 0;box-shadow:0 -12px 40px rgba(15,31,51,.25);padding:16px 16px 18px;font-family:Inter,sans-serif;color:' + INK + ';animation:dpup .22s ease-out}' +
    '@keyframes dpup{from{transform:translateY(40px);opacity:.4}to{transform:none;opacity:1}}' +
    '.dp-veil{position:absolute;inset:0;z-index:1999;background:rgba(15,31,51,.4)}' +
    '.dp-months{display:flex;gap:28px}.dp-m{flex:1 1 0;min-width:238px}' +
    '.dp-h{display:flex;align-items:center;justify-content:space-between;min-height:44px;font:700 17px "Space Grotesk",sans-serif;text-transform:capitalize}' +
    '.dp-nav{width:44px;height:44px;border:1px solid ' + LINE + ';background:#fff;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:' + NAVY + ';font-size:18px;cursor:pointer;transition:background .15s,transform .15s}' +
    '.dp-nav:hover:not(:disabled){background:' + LIGHT + ';transform:translateY(-1px)}.dp-nav:disabled{opacity:.35;cursor:not-allowed}' +
    '.dp-grid{display:grid;grid-template-columns:repeat(7,1fr);row-gap:2px}' +
    '.dp-w{font-size:12px;font-weight:600;color:' + MUTED + ';text-align:center;padding:6px 0;text-transform:uppercase}' +
    '.dp-d{height:40px;border:0;background:transparent;font:500 15px Inter,sans-serif;color:' + INK + ';cursor:pointer;position:relative;transition:background .12s,color .12s}' +
    '.dp-d:hover:not(:disabled):not(.dp-sel){background:' + LIGHT + ';border-radius:8px}' +
    '.dp-d:disabled{color:#9FB0C2;cursor:not-allowed;text-decoration:line-through}' +
    '.dp-d.dp-in{background:' + LIGHT + '}' +
    '.dp-d.dp-sel{background:' + NAVY + ';color:#fff;font-weight:700;border-radius:8px}' +
    '.dp-d.dp-today::after{content:"";position:absolute;left:50%;bottom:4px;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:' + ACCENT + '}' +
    '.dp-d:focus-visible,.dp-nav:focus-visible,.dp-b:focus-visible{outline:3px solid ' + ORANGE + ';outline-offset:2px;z-index:1}' +
    '.dp-f{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between;margin-top:14px;padding-top:14px;border-top:1px solid ' + LINE + '}' +
    '.dp-s{font-size:14px;color:' + MUTED + ';min-height:20px}' +
    '.dp-b{min-height:48px;box-sizing:border-box;padding:0 20px;border-radius:8px;font:700 16px Inter,sans-serif;cursor:pointer;transition:background .18s,transform .18s,box-shadow .18s}' +
    '.dp-ok{background:' + ACCENT + ';color:' + INK + ';border:0}.dp-ok:hover:not(:disabled){background:#FFA245;transform:translateY(-2px);box-shadow:0 8px 16px rgba(242,140,40,.35)}' +
    '.dp-ok:disabled{background:#E8ECF1;color:#7C8B9C;cursor:not-allowed}' +
    '.dp-cl{background:#fff;color:' + NAVY + ';border:1px solid ' + NAVY + ';font-weight:600}.dp-cl:hover{background:' + LIGHT + '}' +
    '.dp-field{cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' fill=\'none\' stroke=\'%230B3C75\' stroke-width=\'1.6\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Crect x=\'3\' y=\'4.5\' width=\'14\' height=\'12.5\' rx=\'2\'/%3E%3Cpath d=\'M3 8.5h14M7 2.5v3M13 2.5v3\'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;padding-right:40px!important}' +
    '.dp-field:disabled{background-color:#F0F3F7;color:#7C8B9C;cursor:not-allowed}' +
    '@media (prefers-reduced-motion:reduce){.dp-pop,.dp-sheet{animation:none}}';

  var st = null; // state of the open popover

  function inject() {
    if (document.getElementById('dp-css')) return;
    var s = document.createElement('style'); s.id = 'dp-css'; s.textContent = css; document.head.appendChild(s);
  }

  function attach(cfg) {
    var a = document.getElementById(cfg.dep), b = document.getElementById(cfg.ret);
    if (!a || !b) return;
    var root = document.querySelector('[data-dc-root]');
    var framed = !!root && getComputedStyle(root).maxWidth === '390px';
    var ctl = { a: a, b: b, dep: load('depDate', DEF_DEP), ret: load('retDate', DEF_RET), oneWay: false, framed: framed, root: root };
    if (ctl.ret < ctl.dep) ctl.ret = ctl.dep;

    if (!framed) [a, b].forEach(function (el) { if (el.parentNode) el.parentNode.style.flex = '1 1 215px'; });
    [a, b].forEach(function (el) {
      el.readOnly = true; el.classList.add('dp-field');
      el.setAttribute('aria-haspopup', 'dialog'); el.setAttribute('aria-expanded', 'false'); el.setAttribute('autocomplete', 'off');
      el.addEventListener('click', function () { open(ctl, el === a ? 'dep' : 'ret'); });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); open(ctl, el === a ? 'dep' : 'ret'); }
      });
    });

    // trip type radios (round trip / one way / multi-city)
    var radios = document.querySelectorAll('input[type=radio]');
    var rt = Array.prototype.filter.call(radios, function (r) { return r.closest('label'); });
    rt.forEach(function (r, i) {
      r.addEventListener('change', function () { if (r.checked) { ctl.oneWay = i === 1; sync(ctl); } });
    });
    window.DatePicker.ctl = ctl;
    sync(ctl);
  }

  function sync(ctl) {
    ctl.a.value = longFrFor(ctl, ctl.dep);
    if (ctl.oneWay) { ctl.b.value = ''; ctl.b.disabled = true; ctl.b.setAttribute('placeholder', 'Aller simple'); }
    else { ctl.b.disabled = false; ctl.b.removeAttribute('placeholder'); ctl.b.value = longFrFor(ctl, ctl.ret); }
    if (window.I18N && I18N.refresh) I18N.refresh();
  }
  function longFrFor(ctl, s) { var d = parse(s); return ctl.framed ? shortFr(d) : longFr(d); }

  /* ---- popover ---- */
  function close(restore) {
    if (!st) return;
    var s = st; st = null;
    document.removeEventListener('mousedown', s.onDoc, true);
    document.removeEventListener('keydown', s.onKey, true);
    window.removeEventListener('resize', s.onResize);
    window.removeEventListener('i18nchange', s.onLang);
    if (s.pop.parentNode) s.pop.parentNode.removeChild(s.pop);
    if (s.veil && s.veil.parentNode) s.veil.parentNode.removeChild(s.veil);
    s.ctl.a.setAttribute('aria-expanded', 'false'); s.ctl.b.setAttribute('aria-expanded', 'false');
    if (restore) { var f = s.focusEl; if (f && !f.disabled) f.focus(); }
  }

  function open(ctl, which) {
    if (st) close(false);
    if (window.PaxPicker && PaxPicker.close) PaxPicker.close();
    inject();
    var pop = document.createElement('div');
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'false'); pop.setAttribute('aria-label', 'Choisir les dates');
    var min = today(), max = new Date(min.getTime() + 365 * DAY);
    var defd = parse(ctl.dep);
    var shown = new Date(Date.UTC(defd.getUTCFullYear(), defd.getUTCMonth(), 1));
    if (which === 'ret' && !ctl.oneWay) { var rd = parse(ctl.ret); shown = new Date(Date.UTC(rd.getUTCFullYear(), rd.getUTCMonth(), 1)); }
    st = { ctl: ctl, pop: pop, mode: which === 'ret' && !ctl.oneWay ? 'ret' : 'dep', dep: ctl.dep, ret: ctl.oneWay ? '' : ctl.ret, hover: '', shown: shown, min: min, max: max, focusEl: which === 'ret' && !ctl.oneWay ? ctl.b : ctl.a, focusIso: null };
    var el = which === 'ret' && !ctl.oneWay ? ctl.b : ctl.a;
    el.setAttribute('aria-expanded', 'true');

    if (ctl.framed) {
      ctl.root.style.position = 'relative';
      st.veil = document.createElement('div'); st.veil.className = 'dp-veil';
      st.veil.addEventListener('click', function () { close(true); });
      ctl.root.appendChild(st.veil);
      pop.className = 'dp-sheet'; ctl.root.appendChild(pop);
    } else {
      pop.className = 'dp-pop'; document.body.appendChild(pop);
    }
    st.onDoc = function (e) { if (!pop.contains(e.target) && e.target !== ctl.a && e.target !== ctl.b) close(false); };
    st.onKey = function (e) { if (e.key === 'Escape') { e.preventDefault(); close(true); } };
    st.onResize = function () { place(); render(); };
    st.onLang = function () { render(); };
    document.addEventListener('mousedown', st.onDoc, true);
    document.addEventListener('keydown', st.onKey, true);
    window.addEventListener('resize', st.onResize);
    window.addEventListener('i18nchange', st.onLang);
    render();
    place();
    var tgt = pop.querySelector('.dp-sel') || pop.querySelector('.dp-d:not(:disabled)');
    if (tgt) tgt.focus();
  }

  function place() {
    if (!st || st.ctl.framed) return;
    var r = st.ctl.a.getBoundingClientRect(), pop = st.pop;
    var vw = document.documentElement.clientWidth;
    var w = pop.offsetWidth;
    var left = Math.max(12, Math.min(r.left + window.scrollX, window.scrollX + vw - w - 12));
    pop.style.left = left + 'px';
    pop.style.top = (r.bottom + window.scrollY + 8) + 'px';
  }

  function nMonths() { return st.ctl.framed || document.documentElement.clientWidth < 760 ? 1 : 2; }

  function render() {
    var s = st, pop = s.pop, n = nMonths(), first = s.shown;
    var prevDis = first.getTime() <= new Date(Date.UTC(s.min.getUTCFullYear(), s.min.getUTCMonth(), 1)).getTime();
    var last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + n - 1, 1));
    var nextDis = new Date(Date.UTC(last.getUTCFullYear(), last.getUTCMonth() + 1, 1)).getTime() > s.max.getTime();
    var html = '<div class="dp-months">';
    for (var m = 0; m < n; m++) {
      var ms = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + m, 1));
      html += '<div class="dp-m"><div class="dp-h">' +
        (m === 0 ? '<button type="button" class="dp-nav" data-nav="-1" aria-label="Mois précédent"' + (prevDis ? ' disabled' : '') + '>‹</button>' : '<span style="width:44px"></span>') +
        '<span aria-live="polite">' + MFULL[ms.getUTCMonth()] + ' ' + ms.getUTCFullYear() + '</span>' +
        (m === n - 1 ? '<button type="button" class="dp-nav" data-nav="1" aria-label="Mois suivant"' + (nextDis ? ' disabled' : '') + '>›</button>' : '<span style="width:44px"></span>') +
        '</div><div class="dp-grid">';
      HEAD.forEach(function (h) { html += '<div class="dp-w">' + h + '</div>'; });
      var lead = (ms.getUTCDay() + 6) % 7, days = new Date(Date.UTC(ms.getUTCFullYear(), ms.getUTCMonth() + 1, 0)).getUTCDate();
      for (var i = 0; i < lead; i++) html += '<div></div>';
      for (var d = 1; d <= days; d++) {
        var cur = new Date(Date.UTC(ms.getUTCFullYear(), ms.getUTCMonth(), d)), k = iso(cur);
        var dis = cur < s.min || cur > s.max || (s.mode === 'ret' && s.dep && k < s.dep);
        var end = s.ret || (s.mode === 'ret' && s.hover > s.dep ? s.hover : '');
        var sel = k === s.dep || k === s.ret;
        var inr = s.dep && end && k > s.dep && k < end;
        var cls = 'dp-d' + (sel ? ' dp-sel' : '') + (inr ? ' dp-in' : '') + (k === iso(s.min) ? ' dp-today' : '');
        html += '<button type="button" class="' + cls + '" data-d="' + k + '" aria-label="' + longFr(cur) + '" aria-pressed="' + (sel ? 'true' : 'false') + '"' + (dis ? ' disabled' : '') + '>' + d + '</button>';
      }
      html += '</div></div>';
    }
    html += '</div>';
    var oneWay = s.ctl.oneWay;
    var msg;
    if (!s.dep) msg = 'Choisissez votre date de départ';
    else if (!oneWay && !s.ret) msg = 'Choisissez votre date de retour';
    else if (oneWay) msg = longFr(parse(s.dep));
    else { var nights = Math.round((parse(s.ret) - parse(s.dep)) / DAY); msg = shortFr(parse(s.dep)) + ' → ' + shortFr(parse(s.ret)) + ' · Séjour : ' + nights + (nights > 1 ? ' nuits' : ' nuit'); }
    var done = oneWay ? !!s.dep : (!!s.dep && !!s.ret);
    html += '<div class="dp-f"><div class="dp-s" aria-live="polite">' + msg + '</div><div style="display:flex;gap:10px;flex-wrap:wrap">' +
      (oneWay ? '' : '<button type="button" class="dp-b dp-cl" data-act="clear">Effacer</button>') +
      '<button type="button" class="dp-b dp-ok" data-act="ok"' + (done ? '' : ' disabled') + '>Valider les dates</button></div></div>';
    var hadFocus = pop.contains(document.activeElement) ? (document.activeElement.getAttribute('data-d') || document.activeElement.getAttribute('data-nav') || document.activeElement.getAttribute('data-act')) : null;
    pop.innerHTML = html;
    if (hadFocus) {
      var re = pop.querySelector('[data-d="' + hadFocus + '"],[data-nav="' + hadFocus + '"],[data-act="' + hadFocus + '"]');
      if (re && !re.disabled) re.focus();
    }
    if (window.I18N && I18N.refresh) I18N.refresh();
    bind();
  }

  function pick(k) {
    var s = st;
    if (s.ctl.oneWay) { s.dep = k; s.ret = ''; commit(); return; }
    if (s.mode === 'dep' || !s.dep || k < s.dep) { s.dep = k; s.ret = ''; s.mode = 'ret'; s.hover = ''; render(); focusDay(k); return; }
    s.ret = k; s.hover = ''; render(); focusDay(k);
    // both dates chosen: let the user confirm with the button
    var ok = s.pop.querySelector('[data-act="ok"]'); if (ok) ok.scrollIntoView && ok.scrollIntoView({ block: 'nearest' });
  }
  function focusDay(k) { var b = st.pop.querySelector('[data-d="' + k + '"]'); if (b) b.focus(); }

  function commit() {
    var s = st, ctl = s.ctl;
    if (!s.dep) return;
    ctl.dep = s.dep;
    if (!ctl.oneWay) ctl.ret = s.ret || s.dep;
    store('depDate', ctl.dep);
    if (!ctl.oneWay) store('retDate', ctl.ret);
    sync(ctl);
    s.focusEl = ctl.oneWay ? ctl.a : (s.ret ? ctl.b : ctl.a);
    close(true);
  }

  function bind() {
    var s = st, pop = s.pop;
    pop.querySelectorAll('[data-d]').forEach(function (b) {
      b.addEventListener('click', function () { pick(b.getAttribute('data-d')); });
      b.addEventListener('mouseenter', function () {
        if (s.mode === 'ret' && s.dep && !s.ret) {
          s.hover = b.getAttribute('data-d');
          pop.querySelectorAll('[data-d]').forEach(function (x) {
            var k = x.getAttribute('data-d');
            x.classList.toggle('dp-in', k > s.dep && k < s.hover);
          });
        }
      });
      b.addEventListener('keydown', function (e) { gridKey(e, b); });
    });
    pop.querySelectorAll('[data-nav]').forEach(function (b) {
      b.addEventListener('click', function () {
        var dir = +b.getAttribute('data-nav');
        s.shown = new Date(Date.UTC(s.shown.getUTCFullYear(), s.shown.getUTCMonth() + dir, 1));
        render(); place();
      });
    });
    var clr = pop.querySelector('[data-act="clear"]'); if (clr) clr.addEventListener('click', function () { s.dep = ''; s.ret = ''; s.mode = 'dep'; s.hover = ''; render(); });
    var ok = pop.querySelector('[data-act="ok"]'); if (ok) ok.addEventListener('click', commit);
  }

  function gridKey(e, b) {
    var s = st, k = b.getAttribute('data-d'), d = parse(k), step = 0;
    if (e.key === 'ArrowLeft') step = -1; else if (e.key === 'ArrowRight') step = 1;
    else if (e.key === 'ArrowUp') step = -7; else if (e.key === 'ArrowDown') step = 7;
    else if (e.key === 'Home') step = -((d.getUTCDay() + 6) % 7); else if (e.key === 'End') step = 6 - ((d.getUTCDay() + 6) % 7);
    else if (e.key === 'PageUp' || e.key === 'PageDown') {
      var t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + (e.key === 'PageUp' ? -1 : 1), Math.min(d.getUTCDate(), 28)));
      e.preventDefault(); goTo(t); return;
    } else return;
    e.preventDefault();
    goTo(new Date(d.getTime() + step * DAY));
  }
  function goTo(t) {
    var s = st;
    if (t < s.min || t > s.max) return;
    var n = nMonths(), start = s.shown, endM = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + n, 1));
    if (t < start || t >= endM) { s.shown = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), 1)); render(); place(); }
    var b = s.pop.querySelector('[data-d="' + iso(t) + '"]'); if (b && !b.disabled) b.focus();
  }

  window.DatePicker = {
    init: function () {
      attach({ dep: 'd1', ret: 'd2' });
      attach({ dep: 'ma', ret: 'mr' });
    },
    close: function () { close(false); }
  };
})();
