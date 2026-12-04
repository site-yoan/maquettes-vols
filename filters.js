/* filters.js : results page. Filters are hidden behind a "Filtres" button; flights show straight away.
   Desktop: the panel expands in place. Mobile: full-screen drawer with a "Voir N vols" button in thumb reach. */
(function () {
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mob = window.matchMedia ? matchMedia('(max-width:820px)') : { matches: false };

  function init() {
    var panel = $('#fpanel'), btn = $('#fbtn');
    if (!panel || !btn) return;
    var list = $('#vlist'), cards = list ? $$('article.vol', list) : [];
    var hasList = !!list && panel.getAttribute('data-list') === '1';
    var inputs = $$('[data-f]', panel);
    function inp(k) { return $('[data-f="' + k + '"]', panel); }
    var timer = null, sortKey = 'rec', open = false, lastFocus = null;

    function read() {
      var o = { stops: [], air: [], bag: inp('bag').checked, price: +inp('price').value, hour: +inp('hour').value };
      if (inp('direct').checked) o.stops.push('0');
      if (inp('one').checked) o.stops.push('1');
      if (inp('two').checked) o.stops.push('2');
      inputs.forEach(function (i) { if (i.type === 'checkbox' && i.checked && i.getAttribute('data-f').indexOf('c-') === 0) o.air.push(i.getAttribute('data-f').slice(2)); });
      return o;
    }
    function groups(o) { return (o.stops.length ? 1 : 0) + (o.air.length ? 1 : 0) + (o.bag ? 1 : 0) + (o.price < 1200 ? 1 : 0) + (o.hour < 24 ? 1 : 0); }
    function ok(c, o) {
      var st = Math.min(2, +c.getAttribute('data-stops'));
      if (o.stops.length && o.stops.indexOf(String(st)) < 0) return false;
      if (o.air.length && o.air.indexOf(c.getAttribute('data-air')) < 0) return false;
      if (o.bag && c.getAttribute('data-bag') !== '1') return false;
      if (o.price < 1200 && +c.getAttribute('data-price') > o.price) return false;
      if (o.hour < 24 && +c.getAttribute('data-dep') >= o.hour) return false;
      return true;
    }
    function plural(n) { return n + (n === 1 ? ' vol' : ' vols'); }

    // immediate part: runs synchronously on every change (button states, badge, labels)
    function sync() {
      var o = read(), g = groups(o), n = cards.filter(function (c) { return ok(c, o); }).length;
      var b = $('#fbadge'); b.textContent = String(g); b.classList.toggle('on', g > 0);
      $('#fclear').classList.toggle('on', g > 0); $('#fclear2').style.visibility = g > 0 ? 'visible' : 'hidden';
      $$('[data-q]').forEach(function (q) {
        var k = q.getAttribute('data-q');
        q.setAttribute('aria-pressed', (k === 'direct' ? (o.stops.length === 1 && o.stops[0] === '0') : o.price <= 600) ? 'true' : 'false');
      });
      $('#fpriceTxt').textContent = o.price >= 1200 ? 'Pas de limite' : "Jusqu'à " + o.price + ' €';
      $('#fhourTxt').textContent = o.hour >= 24 ? 'À toute heure' : 'Départ avant ' + o.hour + ' h';
      if (hasList) {
        var l = $('#fapplyN'); if (l) l.textContent = n === 0 ? 'Aucun vol' : 'Voir ' + plural(n);
        var btnA = $('#fapply'); if (btnA) btnA.disabled = false;
      }
      return { o: o, n: n };
    }
    // deferred part: the list (dim for a very short time, then cards re-enter one after the other)
    function applyList() {
      var r = sync(), shown = 0;
      cards.forEach(function (c) {
        var on = ok(c, r.o); c.hidden = !on; c.style.display = on ? '' : 'none';
        if (on) {
          if (!rm) { c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; c.style.animationDelay = (shown * 0.07) + 's'; }
          shown++;
        }
      });
      $('#vcount').textContent = String(r.n); $('#vword').textContent = r.n === 1 ? 'vol' : 'vols';
      $('#vnone').classList.toggle('on', r.n === 0);
      list.classList.remove('busy'); list.removeAttribute('aria-busy');
    }
    function order() {
      var idx = cards.slice(), key = { rec: null, cheap: 'data-price', fast: 'data-dur' }[sortKey];
      if (key) idx.sort(function (a, b) { return +a.getAttribute(key) - +b.getAttribute(key); });
      idx.forEach(function (c, i) { c.style.order = i; });
    }
    function change() {
      sync();
      if (!hasList) return;
      list.classList.add('busy'); list.setAttribute('aria-busy', 'true');
      clearTimeout(timer); timer = setTimeout(applyList, rm ? 0 : 170);
    }

    function setOpen(v) {
      if (v === open) return; open = v;
      btn.setAttribute('aria-expanded', v ? 'true' : 'false');
      panel.classList.toggle('open', v);
      if (mob.matches) {
        document.body.style.overflow = v ? 'hidden' : '';
        if (v) { panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); } else { panel.removeAttribute('role'); panel.removeAttribute('aria-modal'); }
        if (v) { lastFocus = document.activeElement; setTimeout(function () { var c = $('[data-fclose]', panel); c && c.focus(); }, 60); }
        else if (lastFocus) lastFocus.focus();
      } else { panel.setAttribute('role', 'region'); panel.removeAttribute('aria-modal'); }
    }
    btn.addEventListener('click', function () { setOpen(!open); });
    $$('[data-fclose]', panel).forEach(function (b) { b.addEventListener('click', function () { setOpen(false); }); });
    $('#fapply').addEventListener('click', function () { setOpen(false); });
    panel.addEventListener('click', function (e) { if (e.target === panel && mob.matches) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) { setOpen(false); btn.focus(); } });
    if (mob.addEventListener) mob.addEventListener('change', function () { document.body.style.overflow = ''; open = !open; setOpen(!open); panel.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); open = false; });

    // "more filters" expands in place (fewer choices at once)
    var mb = $('#fmorebtn'), mo = $('#fmore');
    mb.addEventListener('click', function () { var v = mb.getAttribute('aria-expanded') !== 'true'; mb.setAttribute('aria-expanded', v ? 'true' : 'false'); mo.classList.toggle('open', v); });

    inputs.forEach(function (i) { i.addEventListener('input', change); i.addEventListener('change', change); });
    $$('[data-q]').forEach(function (q) {
      q.addEventListener('click', function () {
        var k = q.getAttribute('data-q'), on = q.getAttribute('aria-pressed') === 'true';
        if (k === 'direct') { inp('direct').checked = !on; if (!on) { inp('one').checked = false; inp('two').checked = false; } }
        else inp('price').value = on ? 1200 : 600;
        change();
      });
    });
    function clearAll() {
      inputs.forEach(function (i) { if (i.type === 'checkbox') i.checked = false; });
      inp('price').value = 1200; inp('hour').value = 24; change();
    }
    $('#fclear').addEventListener('click', clearAll); $('#fclear2').addEventListener('click', clearAll);
    var vr = $('#vreset'); if (vr) vr.addEventListener('click', clearAll);

    // sort tabs (always visible: most used)
    $$('[data-sort]').forEach(function (t) {
      t.addEventListener('click', function (e) {
        e.preventDefault(); sortKey = t.getAttribute('data-sort');
        $$('[data-sort]').forEach(function (x) { var on = x === t; x.setAttribute('aria-pressed', on ? 'true' : 'false'); x.style.borderBottomColor = on ? '#0B3C75' : 'transparent'; });
        order(); if (hasList) { sync(); applyList(); }
      });
    });
    order(); sync();
    var ds = $('.dscroll'), sel = ds && $('.chipd[style*="background:#0B3C75"]', ds);
    if (sel && ds.scrollWidth > ds.clientWidth) ds.scrollLeft = sel.offsetLeft - (ds.clientWidth - sel.offsetWidth) / 2;
  }
  window.ResultFilters = { init: init };
})();
