/* UAP desk: a small stand-in for the dashboard runtime, so the desk page runs as a plain static page.
   Data comes from ../data/<id>.json (the files the scheduled runs publish). */
(function () {
  const BASE = '../data/';
  const cache = {}, calcs = {}, draws = {}, onData = [], mounted = new WeakMap();
  let params = {};
  const load = (id) => {
    if (cache[id]) return cache[id];
    if (calcs[id]) {
      const c = calcs[id];
      const ins = c.inputs.map((i) => { const d = load(i); return d.status === 'ok' ? d.data : []; });
      let v = null; try { v = c.fn(...ins); } catch (e) { return { status: 'error', data: null, message: String(e) }; }
      return { status: 'ok', data: v, columns: Array.isArray(v) && v[0] ? Object.keys(v[0]) : [] };
    }
    try {
      const x = new XMLHttpRequest(); x.open('GET', BASE + id + '.json?v=' + (window.UAP_V || ''), false); x.send();
      if (x.status !== 200) throw new Error('HTTP ' + x.status);
      const data = JSON.parse(x.responseText);
      return (cache[id] = { status: 'ok', data, columns: Array.isArray(data) && data[0] ? Object.keys(data[0]) : [], refreshing: false, truncated: false });
    } catch (e) { return (cache[id] = { status: 'error', data: [], message: String(e) }); }
  };
  const run = (name) => {
    const d = draws[name]; if (!d) return;
    document.querySelectorAll('[data-draw="' + name + '"]').forEach((el) => {
      try {
        if (typeof d === 'function') d(el);
        else { let m = mounted.get(el); if (!m) { el.replaceChildren(); m = { made: d.mount ? d.mount(el) : undefined }; mounted.set(el, m); } if (d.update) d.update(el, m.made); }
      } catch (e) { console.error('draw ' + name, e); }
    });
  };
  const runAll = () => { onData.forEach((f) => { try { f(); } catch (e) { console.error(e); } }); Object.keys(draws).forEach(run); };
  window.dash = {
    data: load,
    calc: (id, o) => { calcs[id] = o; },
    loader: () => {},
    draw: (name, fn) => { if (fn === undefined) { run(name); return; } draws[name] = fn; if (window.__uapReady) run(name); },
    onData: (fn) => { onData.push(fn); if (window.__uapReady) fn(); },
    colors: ['#5fe0d0', '#f29a4a', '#a1e6e1', '#ff6a5f', '#3ddc9c', '#93a4a6'],
    refresh: () => {},
    params: () => ({ ...params }),
    setParams: (p) => { params = { ...params, ...p }; runAll(); },
    resetParams: () => { params = {}; runAll(); },
    setLink: (id) => { try { history.replaceState(null, '', '#' + id); } catch (e) {} },
  };
  window.claude = { use: () => Promise.reject(new Error('not available on the standalone site')) };
  document.addEventListener('DOMContentLoaded', () => {
    window.__uapReady = true; runAll();
    let w = window.innerWidth, t;
    window.addEventListener('resize', () => { if (window.innerWidth === w) return; w = window.innerWidth; clearTimeout(t); t = setTimeout(runAll, 150); });
  });
})();
