/* dc-lite.js — plays a design page (x-dc template + Component class) as a normal web page.
   Supports {{ path }} in text and attributes, <sc-if value>, <sc-for list as>, on* handlers,
   this.state / this.setState and this.props (defaults from data-props). */
(function () {
  const RE = /\{\{\s*([\w$.]+)\s*\}\}/g;
  const ONE = /^\s*\{\{\s*([\w$.]+)\s*\}\}\s*$/;
  const get = (scope, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
  const str = v => (v == null || v === false ? '' : String(v));

  class DCLogic {
    constructor(props, rerender) { this.props = props; this.state = undefined; this._r = rerender; }
    setState(patch) { this.state = Object.assign({}, this.state || {}, typeof patch === 'function' ? patch(this.state || {}) : patch); this._r(); }
  }

  function boot() {
    const host = document.querySelector('x-dc');
    const code = document.querySelector('script[type="text/x-dc"]');
    if (!host || !code) return;
    const helmet = host.querySelector('helmet');
    if (helmet) { [...helmet.children].forEach(el => document.head.appendChild(el)); helmet.remove(); }
    const tpl = document.createElement('template');
    tpl.innerHTML = host.innerHTML;
    const mount = document.createElement('div');
    mount.className = 'dc-root';
    host.replaceWith(mount);

    let props = {};
    try {
      const spec = JSON.parse(code.getAttribute('data-props') || '{}');
      for (const k in spec) if (k[0] !== '$' && spec[k] && 'default' in spec[k]) props[k] = spec[k].default;
    } catch (e) {}

    const Component = new Function('DCLogic', code.textContent + '\n;return Component;')(DCLogic);
    let comp;
    const render = () => {
      // remember focus + caret so typing survives a re-render
      const a = document.activeElement, path = [];
      let caret = null;
      if (a && mount.contains(a) && a !== mount) {
        for (let n = a; n !== mount; n = n.parentNode) path.unshift([...n.parentNode.childNodes].indexOf(n));
        try { caret = [a.selectionStart, a.selectionEnd]; } catch (e) {}
      }
      const vals = comp.renderVals() || {};
      const frag = tpl.content.cloneNode(true);
      walk(frag, vals);
      mount.replaceChildren(frag);
      if (path.length) {
        let n = mount;
        for (const i of path) { n = n && n.childNodes[i]; }
        if (n && n.focus) { n.focus(); if (caret && n.setSelectionRange) try { n.setSelectionRange(caret[0], caret[1]); } catch (e) {} }
      }
    };
    comp = new Component(props, () => render());
    comp._r = render;
    render();
  }

  function walk(node, scope) {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === 3) {
        if (child.nodeValue.includes('{{')) child.nodeValue = child.nodeValue.replace(RE, (_, p) => str(get(scope, p)));
        continue;
      }
      if (child.nodeType !== 1) continue;
      const tag = child.tagName.toLowerCase();
      if (tag === 'sc-if') {
        const m = (child.getAttribute('value') || '').match(ONE);
        const ok = m ? get(scope, m[1]) : false;
        if (ok) { walk(child, scope); child.replaceWith(...child.childNodes); } else child.remove();
        continue;
      }
      if (tag === 'sc-for') {
        const m = (child.getAttribute('list') || '').match(ONE);
        const list = (m && get(scope, m[1])) || [];
        const as = child.getAttribute('as') || 'item';
        const out = [];
        list.forEach((item, i) => {
          const copy = document.createElement('div');
          for (const c of child.childNodes) copy.appendChild(c.cloneNode(true));
          walk(copy, Object.assign({}, scope, { [as]: item, index: i }));
          out.push(...copy.childNodes);
        });
        child.replaceWith(...out);
        continue;
      }
      for (const at of [...child.attributes]) {
        const name = at.name, v = at.value;
        if (name.startsWith('hint-placeholder')) { child.removeAttribute(name); continue; }
        if (!v.includes('{{')) continue;
        const one = v.match(ONE);
        if (name.startsWith('on')) {
          child.removeAttribute(name);
          const fn = one && get(scope, one[1]);
          if (typeof fn === 'function') child.addEventListener(name.slice(2), fn);
          continue;
        }
        if (one) {
          const val = get(scope, one[1]);
          if (name === 'value' && ('value' in child)) { child.removeAttribute(name); child.value = str(val); if (child.tagName === 'TEXTAREA') child.textContent = str(val); continue; }
          if (val === false || val == null) { child.removeAttribute(name); continue; }
          if (val === true) { child.setAttribute(name, ''); continue; }
          if (name === 'checked' || name === 'selected' || name === 'disabled') { child.setAttribute(name, ''); continue; }
        }
        child.setAttribute(name, v.replace(RE, (_, p) => str(get(scope, p))));
      }
      walk(child, scope);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
