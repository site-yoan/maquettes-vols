/* currency.js : display-currency switcher for the mockup (EUR / USD / GBP). Indicative only: payment is always in EUR. */
(function () {
  var KEY = 'cur', RATES = { EUR: 1, USD: 1.08, GBP: 0.86 }, SYM = { EUR: '€', USD: '$', GBP: '£' }, LIST = ['EUR', 'USD', 'GBP'];
  var cur = 'EUR';
  try { var v = localStorage.getItem(KEY); if (RATES[v]) cur = v; } catch (e) {}
  var RE = /(\d{1,3}(?: \d{3})+|\d+)(?:,(\d+))? ?€/g;
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function conv(m, i, d) { var n = parseFloat(i.replace(/ /g, '') + (d ? '.' + d : '')); return '≈ ' + fmt(n * RATES[cur]) + ' ' + SYM[cur]; }
  function isAdmin() { return /admin/i.test(location.pathname) || /Admin/.test(document.title); }
  function walk(root) {
    if (cur === 'EUR' || !document.querySelector('.hdr-eur') || document.getElementById('curNote') || isAdmin()) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) { if (n.nodeValue.indexOf('€') >= 0 && !(n.parentNode && /^(SCRIPT|STYLE|OPTION)$/.test(n.parentNode.nodeName))) list.push(n); }
    list.forEach(function (t) { var nv = t.nodeValue.replace(RE, conv); if (nv !== t.nodeValue) t.nodeValue = nv; });
  }
  function note() {
    var el = document.getElementById('curNote'); if (!el) return;
    if (cur === 'EUR') { el.style.display = 'none'; return; }
    el.textContent = "Devise d'affichage : " + cur + ' ' + SYM[cur] + '. Vous êtes débité en EUR, les montants en ' + cur + ' sont indicatifs.';
    el.style.display = 'block';
  }
  function setCur(c) { try { localStorage.setItem(KEY, c); } catch (e) {} location.reload(); }
  function build(btn) {
    btn.textContent = cur + ' ' + SYM[cur];
    btn.setAttribute('aria-haspopup', 'menu'); btn.setAttribute('aria-expanded', 'false');
    var wrap = document.createElement('span'); wrap.style.cssText = 'position:relative;display:inline-block';
    btn.parentNode.insertBefore(wrap, btn); wrap.appendChild(btn);
    var menu = document.createElement('div'); menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', "Devise d'affichage");
    menu.style.cssText = 'display:none;position:absolute;right:0;top:calc(100% + 6px);z-index:70;min-width:200px;background:#fff;border:1px solid #D5DEE8;border-radius:10px;box-shadow:0 12px 28px rgba(15,31,51,.18);padding:6px';
    LIST.forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'menuitemradio'); b.setAttribute('aria-checked', c === cur ? 'true' : 'false');
      b.style.cssText = 'display:flex;width:100%;justify-content:space-between;align-items:center;min-height:44px;padding:0 12px;border:0;border-radius:8px;background:' + (c === cur ? '#E3EEF9' : '#fff') + ';font:500 15px Inter,sans-serif;color:#0F1F33;cursor:pointer;text-align:left';
      b.innerHTML = '<span>' + c + ' ' + SYM[c] + '</span>' + (c === cur ? '<span aria-hidden="true">✓</span>' : '');
      b.addEventListener('click', function () { if (c !== cur) setCur(c); else close(); });
      menu.appendChild(b);
    });
    var hint = document.createElement('div'); hint.style.cssText = 'padding:8px 12px 6px;font:12px/1.5 Inter,sans-serif;color:#4A5D73;border-top:1px solid #D5DEE8;margin-top:4px';
    hint.textContent = 'Affichage indicatif. Le paiement se fait toujours en EUR.'; menu.appendChild(hint);
    wrap.appendChild(menu);
    function open() { menu.style.display = 'block'; btn.setAttribute('aria-expanded', 'true'); }
    function close() { menu.style.display = 'none'; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); menu.style.display === 'block' ? close() : open(); });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); btn.focus(); } });
  }
  function init() {
    document.querySelectorAll('button.hdr-eur').forEach(build);
    walk(document.body); note();
    new MutationObserver(function (ms) { if (cur === 'EUR') return; ms.forEach(function (m) { if (m.type === 'characterData') walk(m.target.parentNode || document.body); else m.addedNodes.forEach(function (n) { if (n.nodeType === 1) walk(n); else if (n.nodeType === 3 && n.parentNode) walk(n.parentNode); }); }); }).observe(document.body, { subtree: true, childList: true, characterData: true });
  }
  window.Currency = { init: init };
})();
