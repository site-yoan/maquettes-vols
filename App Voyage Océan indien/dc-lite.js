/* dc-lite.js : mini runtime for the mockup pages (templates with {{ holes }}, state, events). */
(function () {
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; this._m = false; }
    setState(p) {
      var n = typeof p === 'function' ? p(this.state, this.props) : p;
      this.state = Object.assign({}, this.state, n);
      if (this._render) this._render();
    }
    forceUpdate() { if (this._render) this._render(); }
  }
  window.DCLogic = DCLogic;

  var HOLE = /\{\{\s*([\w.$]+)\s*\}\}/g;
  var WHOLE = /^\s*\{\{\s*([\w.$]+)\s*\}\}\s*$/;

  function get(vals, path) {
    var v = vals;
    var parts = path.split('.');
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function fill(tpl, vals) {
    return tpl.replace(HOLE, function (m, k) { var v = get(vals, k); return v == null ? '' : String(v); });
  }

  function mount(root, Comp) {
    var comp = new Comp({});
    var texts = [], attrs = [], events = [], ifs = [];
    var vals = {};

    // text nodes
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = tw.nextNode())) { if (n.nodeValue.indexOf('{{') >= 0) texts.push({ node: n, tpl: n.nodeValue }); }

    // elements
    var els = root.querySelectorAll('*');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var tag = el.tagName.toLowerCase();
      var list = Array.prototype.slice.call(el.attributes);
      for (var j = 0; j < list.length; j++) {
        var a = list[j], name = a.name, val = a.value;
        if (val.indexOf('{{') < 0) continue;
        var whole = val.match(WHOLE);
        if (tag === 'sc-if' && name === 'value') { ifs.push({ el: el, key: whole ? whole[1] : null }); el.removeAttribute(name); continue; }
        if (name.slice(0, 2) === 'on' && whole) {
          var ev = name.slice(2).toLowerCase();
          if (ev === 'change' && (tag === 'input' || tag === 'textarea')) ev = 'input';
          el.removeAttribute(name);
          events.push({ el: el, ev: ev, key: whole[1] });
          continue;
        }
        attrs.push({ el: el, name: name, key: whole ? whole[1] : null, tpl: val });
        if (name !== 'value') el.removeAttribute(name);
      }
    }

    events.forEach(function (e) {
      e.el.addEventListener(e.ev, function (evt) {
        var fn = get(vals, e.key);
        if (typeof fn === 'function') fn(evt);
      });
    });

    function apply() {
      vals = comp.renderVals() || {};
      texts.forEach(function (t) { var s = fill(t.tpl, vals); if (t.node.nodeValue !== s) t.node.nodeValue = s; });
      attrs.forEach(function (a) {
        var el = a.el, tag = el.tagName.toLowerCase();
        if (a.key) {
          var v = get(vals, a.key);
          if (a.name === 'value' && (tag === 'input' || tag === 'select' || tag === 'textarea')) {
            var sv = v == null ? '' : String(v);
            if (el.value !== sv) el.value = sv;
          } else if (a.name === 'disabled') {
            el.disabled = !!v;
          } else if (v === false || v == null) {
            el.removeAttribute(a.name);
          } else {
            el.setAttribute(a.name, String(v));
          }
        } else {
          el.setAttribute(a.name, fill(a.tpl, vals));
        }
      });
      ifs.forEach(function (c) {
        var on = c.key ? !!get(vals, c.key) : true;
        c.el.style.display = on ? 'contents' : 'none';
      });
    }
    comp._render = apply;
    apply();
    root.style.visibility = 'visible';
    if (typeof comp.componentDidMount === 'function') comp.componentDidMount();
    window.addEventListener('pagehide', function () { if (typeof comp.componentWillUnmount === 'function') comp.componentWillUnmount(); });
    return comp;
  }
  window.DCLite = { mount: mount };
})();
