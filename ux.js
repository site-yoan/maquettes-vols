/* ux.js : small interaction helpers shared by all mockup pages (feedback, expand in place, success pop). */
(function () {
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1) Instant feedback on navigation buttons (Doherty): the button reacts in < 100 ms, before the next page loads.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.btn[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    var h = a.getAttribute('href') || '';
    if (!h || h.charAt(0) === '#' || /^(javascript|mailto|tel):/.test(h)) return;
    a.classList.add('is-busy');
    a.setAttribute('aria-busy', 'true');
  });
  window.addEventListener('pageshow', function () {
    document.querySelectorAll('.is-busy').forEach(function (el) { el.classList.remove('is-busy'); el.removeAttribute('aria-busy'); });
  });

  // 2) A card expands in place instead of opening something else (data-xp buttons control a .xp block).
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-xp]');
    if (!b) return;
    var t = document.getElementById(b.getAttribute('aria-controls'));
    if (!t) return;
    var open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    t.classList.toggle('open', open);
    var lab = b.querySelector('span:not(.icn)');
    if (lab) lab.setAttribute('data-open', open ? '1' : '0');
  });

  // 3) Success confirmation: a status message starting with a check mark pops in.
  function pop(el) {
    if (rm || !el.getAttribute) return;
    var now = Date.now();
    if (el._okAt && now - el._okAt < 900) return;
    el._okAt = now;
    el.classList.remove('okmsg'); void el.offsetWidth; el.classList.add('okmsg');
  }
  function scan(n) {
    var el = n.nodeType === 3 ? n.parentElement : n;
    if (!el || !el.closest) return;
    var s = el.closest('[role=status],[aria-live]');
    if (s && /^\s*✓/.test(s.textContent || '')) pop(s);
  }
  new MutationObserver(function (list) { list.forEach(function (m) { scan(m.target); m.addedNodes && m.addedNodes.forEach(scan); }); })
    .observe(document.documentElement, { subtree: true, childList: true, characterData: true });
})();
