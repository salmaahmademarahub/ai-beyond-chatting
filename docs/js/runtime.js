/* Tiny template runtime. Each screen is a template plus a class with state and renderVals().
   {{ path }} looks up a value, <sc-if>/<sc-for> branch and repeat, <dc-import> mounts another screen. */
(() => {
  const SVG = 'http://www.w3.org/2000/svg';
  const HTML = 'http://www.w3.org/1999/xhtml';
  const BOOLEAN = new Set(['disabled', 'checked', 'inert', 'novalidate', 'required']);
  const registry = {};
  const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  const ONE_HOLE = /^\{\{\s*([^}]+?)\s*\}\}$/;

  const lookup = (path, scope) => {
    if (path === 'true') return true;
    if (path === 'false') return false;
    return path.split('.').reduce((v, k) => (v == null ? undefined : v[k]), scope);
  };
  const text = (v) => (v == null || typeof v === 'boolean' ? '' : String(v));
  const fill = (s, scope) => {
    const one = s.match(ONE_HOLE);
    return one ? lookup(one[1], scope) : s.replace(HOLE, (_, p) => text(lookup(p, scope)));
  };
  const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

  // Template nodes + scope -> flat list of keyed virtual nodes.
  function expand(nodes, scope, prefix, out) {
    nodes.forEach((n, i) => {
      const key = prefix + '.' + i;
      if (n.nodeType === 3) {
        out.push({ key, type: '#text', text: n.data.replace(HOLE, (_, p) => text(lookup(p, scope))) });
      } else if (n.nodeType === 1) {
        const tag = n.localName, kids = [...n.childNodes];
        if (tag === 'sc-if') {
          if (fill(n.getAttribute('value'), scope)) expand(kids, scope, key, out);
        } else if (tag === 'sc-for') {
          const as = n.getAttribute('as');
          (fill(n.getAttribute('list'), scope) || []).forEach((item, j) =>
            expand(kids, { ...scope, [as]: item, $index: j }, key + ':' + j, out));
        } else if (tag === 'dc-import') {
          const props = {};
          for (const a of n.attributes) if (a.name !== 'name' && !a.name.startsWith('hint-')) props[camel(a.name)] = fill(a.value, scope);
          out.push({ key, type: '#component', name: n.getAttribute('name'), props });
        } else {
          const attrs = {}, on = {};
          let ref = null;
          for (const a of n.attributes) {
            const v = fill(a.value, scope);
            if (a.name === 'ref') ref = v;
            else if (a.name.startsWith('on')) on[a.name.slice(2)] = v;
            else attrs[a.name] = v;
          }
          const children = [];
          expand(kids, scope, key, children);
          out.push({ key, type: tag, ns: n.namespaceURI, attrs, on, ref, children });
        }
      }
    });
    return out;
  }

  const eventName = (name, el) => {
    if (name !== 'change') return name;
    return el.localName === 'select' || el.type === 'checkbox' || el.type === 'radio' ? 'change' : 'input';
  };

  function create(v) {
    if (v.type === '#text') { v.el = document.createTextNode(v.text); return; }
    if (v.type === '#component') {
      v.el = document.createElement('div');
      v.el.style.display = 'contents';
      v.instance = mount(v.name, v.el, v.props);
      return;
    }
    v.el = v.ns === SVG ? document.createElementNS(SVG, v.type) : document.createElementNS(HTML, v.type);
    v.live = {};
    patchAttrs(v, { attrs: {} });
    for (const name of Object.keys(v.on)) {
      v.el.addEventListener(eventName(name, v.el), (e) => { const fn = v.live[name]; if (typeof fn === 'function') fn(e); });
    }
    v.live = Object.assign(v.live, v.on);
    patchChildren(v.el, [], v.children);
    patchValue(v);
    if (typeof v.ref === 'function') v.ref(v.el);
  }

  function patchAttrs(v, old) {
    for (const [name, value] of Object.entries(v.attrs)) {
      if (name === 'value' && v.type !== 'option') continue;
      if (old.attrs[name] === value) continue;
      if (name === 'checked') { v.el.checked = !!value; continue; }
      if (value == null || (BOOLEAN.has(name) && value === false)) v.el.removeAttribute(name);
      else v.el.setAttribute(name, BOOLEAN.has(name) ? '' : String(value));
    }
  }

  // Set after attributes and children, so ranges know min/max and selects have their options.
  function patchValue(v) {
    if (!('value' in v.attrs) || !['input', 'select', 'textarea'].includes(v.type)) return;
    const next = text(v.attrs.value);
    if (v.el.value !== next && !(v.el.type === 'number' && v.el.validity.badInput)) v.el.value = next;
  }

  function patch(old, v) {
    v.el = old.el;
    if (v.type === '#text') { if (old.text !== v.text) v.el.data = v.text; return; }
    if (v.type === '#component') { v.instance = old.instance; v.instance.props = v.props; v.instance._render(); return; }
    v.live = Object.assign(old.live, v.on);
    patchAttrs(v, old);
    patchChildren(v.el, old.children, v.children);
    patchValue(v);
  }

  function destroy(v) {
    if (v.type === '#component') v.instance._unmount();
    (v.children || []).forEach(destroy);
    if (typeof v.ref === 'function') v.ref(null);
  }

  function patchChildren(parent, before, after) {
    const old = new Map(before.map((v) => [v.key, v]));
    const same = (a, b) => a && a.type === b.type && a.name === b.name;
    after.forEach((v) => {
      const o = old.get(v.key);
      if (same(o, v)) { patch(o, v); old.delete(v.key); } else create(v);
    });
    old.forEach((v) => { destroy(v); v.el.remove(); });
    let next = null;
    for (let i = after.length - 1; i >= 0; i--) {
      const el = after[i].el;
      if (el.parentNode !== parent || el.nextSibling !== next) parent.insertBefore(el, next);
      next = el;
    }
  }

  class DCLogic {
    constructor(props) { this.props = props; this.state = {}; this._tree = []; this._callbacks = []; }
    setState(change, done) {
      const next = typeof change === 'function' ? change(this.state, this.props) : change;
      this.state = { ...this.state, ...next };
      if (done) this._callbacks.push(done);
      if (this._queued) return;
      this._queued = true;
      queueMicrotask(() => {
        this._queued = false;
        if (!this._dead) this._render();
        this._callbacks.splice(0).forEach((fn) => fn());
      });
    }
    _render() {
      const tree = expand([...this._template.childNodes], this.renderVals(), '', []);
      patchChildren(this._host, this._tree, tree);
      this._tree = tree;
    }
    _unmount() {
      this._dead = true;
      if (this.componentWillUnmount) this.componentWillUnmount();
      this._tree.forEach(destroy);
    }
  }

  function mount(name, host, props) {
    const { template, make } = registry[name];
    if (!registry[name].Class) registry[name].Class = make(DCLogic);
    if (!registry[name].parsed) {
      const t = document.createElement('template');
      t.innerHTML = template.trim();
      registry[name].parsed = t.content;
    }
    const c = new registry[name].Class(props);
    c._template = registry[name].parsed;
    c._host = host;
    c._render();
    if (c.componentDidMount) c.componentDidMount();
    return c;
  }

  window.Hub = { define(name, template, make) { registry[name] = { template, make }; }, mount };
})();
