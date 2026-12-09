/*
 * Nexora mini renderer.
 * Reads the page template (in <script type="text/x-template" id="nx-template">),
 * fills {{ holes }} from the Component's renderVals(), handles <sc-for> / <sc-if>,
 * and patches the live DOM in place whenever state changes, so CSS transitions
 * and animations keep running smoothly.
 */
(function () {
  'use strict';

  var VOID = { area: 1, base: 1, br: 1, col: 1, embed: 1, hr: 1, img: 1, input: 1, link: 1, meta: 1, source: 1, track: 1, wbr: 1 };
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var HOLE = /\{\{\s*([\w.$]+)\s*\}\}/g;
  var ONLY_HOLE = /^\s*\{\{\s*([\w.$]+)\s*\}\}\s*$/;

  var decoder = document.createElement('textarea');
  function decode(s) {
    if (s.indexOf('&') < 0) return s;
    decoder.innerHTML = s;
    return decoder.value;
  }

  // ---------- template parser ----------
  function parse(src) {
    var root = { tag: '#root', attrs: [], kids: [] }, stack = [root], i = 0, n = src.length;
    function top() { return stack[stack.length - 1]; }
    while (i < n) {
      if (src.startsWith('<!--', i)) {
        var e = src.indexOf('-->', i + 4); i = e < 0 ? n : e + 3; continue;
      }
      if (src.startsWith('</', i)) {
        var close = src.indexOf('>', i);
        var name = src.slice(i + 2, close).trim().toLowerCase();
        for (var k = stack.length - 1; k > 0; k--) {
          if (stack[k].tag === name) { stack.length = k; break; }
        }
        i = close + 1; continue;
      }
      if (src[i] === '<' && /[a-zA-Z]/.test(src[i + 1] || '')) {
        var j = i + 1;
        while (j < n && /[\w:-]/.test(src[j])) j++;
        var tag = src.slice(i + 1, j);
        var node = { tag: tag.toLowerCase(), rawTag: tag, attrs: [], kids: [] };
        // attributes
        while (j < n) {
          while (/\s/.test(src[j])) j++;
          if (src[j] === '>') { j++; break; }
          if (src[j] === '/' && src[j + 1] === '>') { j += 2; node.selfClose = true; break; }
          var a = j;
          while (j < n && !/[\s=>]/.test(src[j]) && !(src[j] === '/' && src[j + 1] === '>')) j++;
          var an = src.slice(a, j), av = '';
          while (/\s/.test(src[j])) j++;
          if (src[j] === '=') {
            j++;
            while (/\s/.test(src[j])) j++;
            var q = src[j];
            if (q === '"' || q === "'") { var end = src.indexOf(q, j + 1); av = src.slice(j + 1, end); j = end + 1; }
            else { var b = j; while (j < n && !/[\s>]/.test(src[j])) j++; av = src.slice(b, j); }
            av = decode(av);
          } else av = true;
          if (an) node.attrs.push([an, av]);
        }
        top().kids.push(node);
        if (node.tag === 'style' || node.tag === 'script' || node.tag === 'textarea') {
          var endTag = '</' + node.tag, ce = src.toLowerCase().indexOf(endTag, j);
          var raw = src.slice(j, ce);
          if (raw) node.kids.push({ text: node.tag === 'textarea' ? decode(raw) : raw });
          i = src.indexOf('>', ce) + 1; continue;
        }
        if (!VOID[node.tag] && !node.selfClose) stack.push(node);
        i = j; continue;
      }
      var nx = src.indexOf('<', i + 1); if (nx < 0) nx = n;
      top().kids.push({ text: decode(src.slice(i, nx)) });
      i = nx;
    }
    return root;
  }

  // ---------- building virtual nodes ----------
  function lookup(ctx, path) {
    var parts = path.split('.'), cur = ctx[parts[0]];
    for (var p = 1; p < parts.length; p++) { if (cur == null) return undefined; cur = cur[parts[p]]; }
    return cur;
  }
  function interp(ctx, s) {
    return s.replace(HOLE, function (_, p) { var v = lookup(ctx, p); return v == null ? '' : String(v); });
  }
  function value(ctx, s) {
    if (typeof s !== 'string') return s;
    var m = ONLY_HOLE.exec(s);
    if (m) return lookup(ctx, m[1]);
    return s.indexOf('{{') >= 0 ? interp(ctx, s) : s;
  }
  function attr(node, name) {
    for (var i = 0; i < node.attrs.length; i++) if (node.attrs[i][0] === name) return node.attrs[i][1];
    return undefined;
  }

  function build(node, ctx, out, svg) {
    if (node.text != null) { out.push({ text: node.text.indexOf('{{') >= 0 ? interp(ctx, node.text) : node.text }); return; }
    var kids = node.kids, i;
    if (node.tag === 'sc-for') {
      var list = value(ctx, attr(node, 'list')) || [], as = attr(node, 'as') || 'item';
      for (var li = 0; li < list.length; li++) {
        var c = Object.create(ctx); c[as] = list[li];
        for (i = 0; i < kids.length; i++) build(kids[i], c, out, svg);
      }
      return;
    }
    if (node.tag === 'sc-if') {
      if (value(ctx, attr(node, 'value'))) for (i = 0; i < kids.length; i++) build(kids[i], ctx, out, svg);
      return;
    }
    var isSvg = svg || node.tag === 'svg';
    var v = { tag: node.tag, rawTag: node.rawTag, svg: isSvg, props: {}, ev: {}, ref: null, kids: [] };
    for (i = 0; i < node.attrs.length; i++) {
      var an = node.attrs[i][0], av = value(ctx, node.attrs[i][1]);
      if (/^on[A-Z]/.test(an)) {
        var evn = an.slice(2).toLowerCase();
        if (evn === 'change' && (node.tag === 'textarea' || node.tag === 'input')) evn = 'input';
        v.ev[evn] = av;
      } else if (an === 'ref') v.ref = av;
      else v.props[an] = av;
    }
    for (i = 0; i < kids.length; i++) build(kids[i], ctx, v.kids, isSvg && node.tag !== 'foreignobject');
    out.push(v);
  }

  // ---------- patching the real DOM ----------
  function setProp(el, v, k, val, old) {
    if ((k === 'value' || k === 'checked') && (v.tag === 'input' || v.tag === 'textarea' || v.tag === 'select')) {
      if (k === 'value') { var s = val == null ? '' : String(val); if (el.value !== s) el.value = s; }
      else el.checked = !!val;
      return;
    }
    if (k === 'muted' && v.tag === 'video') {
      if (val === old) return;
      var isMuted = val !== false && val != null;
      el.muted = isMuted;
      if (isMuted) el.setAttribute(k, '');
      else el.removeAttribute(k);
      return;
    }
    if (val === old) return;
    if (val === false || val == null) el.removeAttribute(k);
    else el.setAttribute(k, val === true ? '' : String(val));
  }
  function bindEvents(el, v) {
    el.__ev = v.ev;
    el.__bound = el.__bound || {};
    for (var name in v.ev) {
      if (el.__bound[name]) continue;
      el.__bound[name] = true;
      el.addEventListener(name, (function (nm) {
        return function (e) { var f = el.__ev && el.__ev[nm]; if (typeof f === 'function') f(e); };
      })(name), name === 'pointerdown' ? { passive: false } : false);
    }
  }
  var pendingRefs = [];
  function create(v) {
    if (v.text != null) return (v.el = document.createTextNode(v.text));
    var el = v.svg ? document.createElementNS(SVG_NS, v.rawTag) : document.createElement(v.tag);
    v.el = el;
    var valueLater = null;
    for (var k in v.props) {
      if (k === 'value' && v.tag === 'select') { valueLater = v.props[k]; continue; }
      setProp(el, v, k, v.props[k], undefined);
    }
    for (var i = 0; i < v.kids.length; i++) el.appendChild(create(v.kids[i]));
    if (valueLater != null) el.value = String(valueLater);
    bindEvents(el, v);
    if (typeof v.ref === 'function') pendingRefs.push([v.ref, el]);
    return el;
  }
  function same(a, b) {
    if (a.text != null || b.text != null) return a.text != null && b.text != null;
    return a.tag === b.tag && a.svg === b.svg;
  }
  function patch(old, v) {
    var el = v.el = old.el;
    if (v.text != null) { if (old.text !== v.text) el.nodeValue = v.text; return; }
    var k;
    for (k in v.props) if (!(k === 'value' && v.tag === 'select')) setProp(el, v, k, v.props[k], old.props[k]);
    for (k in old.props) if (!(k in v.props)) el.removeAttribute(k);
    patchKids(el, old.kids, v.kids);
    if (v.tag === 'select' && 'value' in v.props) setProp(el, v, 'value', v.props.value);
    bindEvents(el, v);
    if (typeof v.ref === 'function' && v.ref !== old.ref) pendingRefs.push([v.ref, el]);
  }
  function patchKids(parent, oldK, newK) {
    var i, m = Math.min(oldK.length, newK.length);
    for (i = 0; i < m; i++) {
      if (same(oldK[i], newK[i])) patch(oldK[i], newK[i]);
      else parent.replaceChild(create(newK[i]), oldK[i].el);
    }
    for (i = oldK.length - 1; i >= m; i--) parent.removeChild(oldK[i].el);
    for (i = m; i < newK.length; i++) parent.appendChild(create(newK[i]));
  }

  // ---------- component base ----------
  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (u, cb) {
    var next = typeof u === 'function' ? u(this.state, this.props) : u;
    if (next) this.state = Object.assign({}, this.state, next);
    if (this.__mount) this.__mount.schedule(cb);
  };
  DCLogic.prototype.forceUpdate = function (cb) { if (this.__mount) this.__mount.schedule(cb); };
  window.DCLogic = DCLogic;

  // ---------- mount ----------
  window.NexoraMount = function (ComponentClass, templateSrc, host) {
    var tree = parse(templateSrc), inst = new ComponentClass({}), vkids = [], queued = false, cbs = [], mounted = false;
    function render() {
      queued = false;
      var vals = inst.renderVals(), out = [];
      for (var i = 0; i < tree.kids.length; i++) build(tree.kids[i], vals, out, false);
      patchKids(host, vkids, out);
      vkids = out;
      var refs = pendingRefs; pendingRefs = [];
      refs.forEach(function (r) { r[0](r[1]); });
      var c = cbs; cbs = [];
      c.forEach(function (f) { f(); });
      if (mounted && typeof inst.componentDidUpdate === 'function') inst.componentDidUpdate();
    }
    inst.__mount = {
      schedule: function (cb) {
        if (typeof cb === 'function') cbs.push(cb);
        if (!queued) { queued = true; Promise.resolve().then(render); }
      }
    };
    render();
    mounted = true;
    if (typeof inst.componentDidMount === 'function') inst.componentDidMount();
    window.addEventListener('pagehide', function () { if (typeof inst.componentWillUnmount === 'function') inst.componentWillUnmount(); });
    return inst;
  };
})();
