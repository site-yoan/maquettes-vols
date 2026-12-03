/* paxpicker.js : travelers + cabin selector for the home screens (desktop #pax, mobile #mp).
   Stored in localStorage (adults, children, infants, cabin) and read by the pages' pax(). Source language: French. */
(function () {
  var NAVY = '#0B3C75', INK = '#0F1F33', MUTED = '#4A5D73', LINE = '#D5DEE8', LIGHT = '#E3EEF9', ACCENT = '#F28C28', ORANGE = '#B8430E';
  var CAB = ['Économique', 'Premium économique', 'Affaires', 'Première'];
  var MAXSEATS = 9;

  var css = '.pp-pop{position:absolute;z-index:2000;width:380px;max-width:calc(100vw - 24px);box-sizing:border-box;background:#fff;border:1px solid ' + LINE + ';border-radius:14px;box-shadow:0 18px 48px rgba(15,31,51,.22);padding:18px 20px;font-family:Inter,sans-serif;color:' + INK + ';animation:ppin .18s ease-out}' +
    '@keyframes ppin{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}' +
    '.pp-sheet{position:absolute;left:0;right:0;bottom:0;z-index:2000;background:#fff;border-radius:16px 16px 0 0;box-shadow:0 -12px 40px rgba(15,31,51,.25);padding:16px 16px 18px;font-family:Inter,sans-serif;color:' + INK + ';animation:ppup .22s ease-out;max-height:92%;overflow:auto}' +
    '@keyframes ppup{from{transform:translateY(40px);opacity:.4}to{transform:none;opacity:1}}' +
    '.pp-veil{position:absolute;inset:0;z-index:1999;background:rgba(15,31,51,.4)}' +
    '.pp-h{font:700 17px "Space Grotesk",sans-serif;margin:0 0 4px}' +
    '.pp-r{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid ' + LINE + '}.pp-r:first-of-type{border-top:0}' +
    '.pp-t{font-weight:600;font-size:15px}.pp-s{font-size:13px;color:' + MUTED + ';line-height:1.4}' +
    '.pp-c{display:flex;align-items:center;gap:12px}.pp-n{min-width:20px;text-align:center;font:700 18px "Space Grotesk",sans-serif}' +
    '.pp-b{width:44px;height:44px;border:1px solid #9FB0C2;background:#fff;border-radius:50%;font-size:20px;line-height:1;color:' + NAVY + ';cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:background .15s,transform .15s}' +
    '.pp-b:hover:not(:disabled){background:' + LIGHT + ';transform:translateY(-1px)}.pp-b:disabled{opacity:.35;cursor:not-allowed}' +
    '.pp-cab{display:flex;flex-direction:column;gap:6px;margin-top:8px}' +
    '.pp-o{display:flex;gap:10px;align-items:center;min-height:44px;padding:0 12px;border:2px solid ' + LINE + ';border-radius:10px;cursor:pointer;font-size:15px;transition:background .15s,border-color .15s}' +
    '.pp-o:hover{background:' + LIGHT + '}.pp-o.on{border-color:' + NAVY + ';background:' + LIGHT + ';font-weight:600}' +
    '.pp-m{min-height:18px;margin:6px 0 0;font-size:13px;color:' + MUTED + '}' +
    '.pp-f{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between;margin-top:12px;padding-top:14px;border-top:1px solid ' + LINE + '}' +
    '.pp-ok{min-height:48px;box-sizing:border-box;padding:0 20px;border-radius:8px;border:0;background:' + ACCENT + ';color:' + INK + ';font:700 16px Inter,sans-serif;cursor:pointer;transition:background .18s,transform .18s,box-shadow .18s}' +
    '.pp-ok:hover{background:#FFA245;transform:translateY(-2px);box-shadow:0 8px 16px rgba(242,140,40,.35)}' +
    '.pp-b:focus-visible,.pp-ok:focus-visible,.pp-o:focus-within{outline:3px solid ' + ORANGE + ';outline-offset:2px}' +
    '.pp-field{cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' fill=\'none\' stroke=\'%230B3C75\' stroke-width=\'1.8\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M5 8l5 5 5-5\'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;padding-right:40px!important;text-overflow:ellipsis}' +
    '@media (prefers-reduced-motion:reduce){.pp-pop,.pp-sheet{animation:none}}';

  function get(n, d) { try { var v = localStorage.getItem(n); if (v !== null && /^\d+$/.test(v)) return +v; } catch (e) {} return d; }
  function put(n, v) { try { localStorage.setItem(n, String(v)); } catch (e) {} }
  function clamp(v, lo, hi) { return Math.min(Math.max(v, lo), hi); }
  function read() {
    var a = clamp(get('adults', 2), 1, MAXSEATS), c = clamp(get('children', 0), 0, MAXSEATS - a);
    return { a: a, c: c, i: clamp(get('infants', 0), 0, a), k: clamp(get('cabin', 0), 0, 3) };
  }
  function label(s) {
    var p = [s.a + (s.a > 1 ? ' adultes' : ' adulte')];
    if (s.c) p.push(s.c + (s.c > 1 ? ' enfants' : ' enfant'));
    if (s.i) p.push(s.i + (s.i > 1 ? ' bébés' : ' bébé'));
    return p.join(', ') + ' · ' + CAB[s.k];
  }
  function save(s) { put('adults', s.a); put('children', s.c); put('infants', s.i); put('cabin', s.k); }

  var st = null;
  function inject() {
    if (document.getElementById('pp-css')) return;
    var e = document.createElement('style'); e.id = 'pp-css'; e.textContent = css; document.head.appendChild(e);
  }

  function attach(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var root = document.querySelector('[data-dc-root]');
    var ctl = { el: el, root: root, framed: !!root && getComputedStyle(root).maxWidth === '390px', s: read() };
    el.readOnly = true; el.classList.add('pp-field');
    el.setAttribute('aria-haspopup', 'dialog'); el.setAttribute('aria-expanded', 'false'); el.setAttribute('autocomplete', 'off');
    el.addEventListener('click', function () { open(ctl); });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); open(ctl); } });
    paint(ctl);
  }
  function paint(ctl) {
    ctl.el.value = label(ctl.s);
    if (window.I18N && I18N.refresh) I18N.refresh();
  }

  function close(restore) {
    if (!st) return;
    var s = st; st = null;
    document.removeEventListener('mousedown', s.onDoc, true);
    document.removeEventListener('keydown', s.onKey, true);
    window.removeEventListener('resize', s.onResize);
    window.removeEventListener('i18nchange', s.onLang);
    if (s.pop.parentNode) s.pop.parentNode.removeChild(s.pop);
    if (s.veil && s.veil.parentNode) s.veil.parentNode.removeChild(s.veil);
    s.ctl.el.setAttribute('aria-expanded', 'false');
    if (restore) s.ctl.el.focus();
  }

  function open(ctl) {
    if (st) close(false);
    if (window.DatePicker && DatePicker.close) DatePicker.close();
    inject();
    var pop = document.createElement('div');
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Voyageurs et cabine');
    st = { ctl: ctl, pop: pop, msg: '' };
    ctl.el.setAttribute('aria-expanded', 'true');
    if (ctl.framed) {
      ctl.root.style.position = 'relative';
      st.veil = document.createElement('div'); st.veil.className = 'pp-veil';
      st.veil.addEventListener('click', function () { close(true); });
      ctl.root.appendChild(st.veil);
      pop.className = 'pp-sheet'; ctl.root.appendChild(pop);
    } else { pop.className = 'pp-pop'; document.body.appendChild(pop); }
    st.onDoc = function (e) { if (!pop.contains(e.target) && e.target !== ctl.el) close(false); };
    st.onKey = function (e) { if (e.key === 'Escape') { e.preventDefault(); close(true); } };
    st.onResize = function () { place(); };
    st.onLang = function () { render(); };
    document.addEventListener('mousedown', st.onDoc, true);
    document.addEventListener('keydown', st.onKey, true);
    window.addEventListener('resize', st.onResize);
    window.addEventListener('i18nchange', st.onLang);
    render(); place();
    var f = pop.querySelector('.pp-b:not(:disabled)'); if (f) f.focus();
  }

  function place() {
    if (!st || st.ctl.framed) return;
    var r = st.ctl.el.getBoundingClientRect(), pop = st.pop, vw = document.documentElement.clientWidth, w = pop.offsetWidth;
    pop.style.left = Math.max(12, Math.min(r.left + window.scrollX, window.scrollX + vw - w - 12)) + 'px';
    pop.style.top = (r.bottom + window.scrollY + 8) + 'px';
  }

  var ROWS = [
    { k: 'a', t: 'Adultes', s: '12 ans et plus', one: 'un adulte' },
    { k: 'c', t: 'Enfants', s: '2 à 11 ans', one: 'un enfant' },
    { k: 'i', t: 'Bébés', s: 'Moins de 2 ans, sur les genoux d\'un adulte', one: 'un bébé' }
  ];

  function render() {
    var s = st.ctl.s, pop = st.pop, seats = s.a + s.c, html = '<h3 class="pp-h">Voyageurs</h3>';
    ROWS.forEach(function (r) {
      var v = s[r.k];
      var minus = r.k === 'a' ? v <= 1 : v <= 0;
      var plus = r.k === 'i' ? v >= s.a : seats >= MAXSEATS;
      html += '<div class="pp-r"><div><div class="pp-t">' + r.t + '</div><div class="pp-s">' + r.s + '</div></div><div class="pp-c">' +
        '<button type="button" class="pp-b" data-k="' + r.k + '" data-d="-1" aria-label="Retirer ' + r.one + '"' + (minus ? ' disabled' : '') + '>−</button>' +
        '<span class="pp-n" aria-live="polite">' + v + '</span>' +
        '<button type="button" class="pp-b" data-k="' + r.k + '" data-d="1" aria-label="Ajouter ' + r.one + '"' + (plus ? ' disabled' : '') + '>+</button></div></div>';
    });
    html += '<p class="pp-m" aria-live="polite">' + (st.msg || '') + '</p>';
    html += '<h3 class="pp-h" style="margin-top:10px">Cabine</h3><div class="pp-cab" role="radiogroup" aria-label="Cabine">';
    CAB.forEach(function (c, i) {
      html += '<label class="pp-o' + (s.k === i ? ' on' : '') + '"><input type="radio" name="pp-cabin" value="' + i + '"' + (s.k === i ? ' checked' : '') + '>' + c + '</label>';
    });
    html += '</div><div class="pp-f"><div class="pp-s" style="font-size:14px">' + label(s) + '</div><button type="button" class="pp-ok" data-ok>Valider les voyageurs</button></div>';
    var had = pop.contains(document.activeElement) ? (document.activeElement.getAttribute('data-k') ? document.activeElement.getAttribute('data-k') + document.activeElement.getAttribute('data-d') : null) : null;
    pop.innerHTML = html;
    if (had) { var re = pop.querySelector('[data-k="' + had.charAt(0) + '"][data-d="' + had.slice(1) + '"]'); if (re && !re.disabled) re.focus(); else { var any = pop.querySelector('.pp-b:not(:disabled)'); if (any) any.focus(); } }
    pop.querySelectorAll('.pp-b').forEach(function (b) {
      b.addEventListener('click', function () { change(b.getAttribute('data-k'), +b.getAttribute('data-d')); });
    });
    pop.querySelectorAll('input[name="pp-cabin"]').forEach(function (r) {
      r.addEventListener('change', function () { st.ctl.s.k = +r.value; commit(); });
    });
    pop.querySelector('[data-ok]').addEventListener('click', function () { close(true); });
    if (window.I18N && I18N.refresh) I18N.refresh();
  }

  function change(k, d) {
    var s = st.ctl.s;
    st.msg = '';
    s[k] += d;
    if (k === 'a') {
      if (s.i > s.a) { s.i = s.a; st.msg = 'Un bébé par adulte au maximum : nous avons retiré un bébé.'; }
      if (s.a + s.c > MAXSEATS) s.c = MAXSEATS - s.a;
    }
    if (s.a + s.c >= MAXSEATS && d > 0 && k !== 'i') st.msg = MAXSEATS + ' voyageurs maximum, hors bébés.';
    if (k === 'i' && s.i >= s.a && d > 0) st.msg = 'Un bébé par adulte au maximum.';
    commit();
  }
  function commit() { save(st.ctl.s); paint(st.ctl); render(); }

  window.PaxPicker = {
    init: function () { attach('pax'); attach('mp'); },
    close: function () { close(false); }
  };
})();
