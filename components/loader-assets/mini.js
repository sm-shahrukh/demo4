/* TravelDeals mini loaders.
   Real site:  TDMini.show('orbit', { label:'Loading', theme:'dark' })  ...  TDMini.hide()
   Inside a box:  TDMini.show('pulse', { target: someElement })   (element needs position:relative) */
window.TDMini = (() => {
  const P = [
    "M0 0H86L139.11 53.11L96.11 96.11Z",
    "M0 200H86L139.11 146.89L96.11 103.89Z",
    "M100 100L143 57L186 100L143 143Z",
  ];
  const rot = (from, dur, r, op) =>
    `<g opacity="${op}"><animateTransform attributeName="transform" type="rotate" from="${from} 93 100" to="${from + 360} 93 100" dur="${dur}" repeatCount="indefinite"/><circle cx="93" cy="-12" r="${r}" class="m3"/></g>`;
  const base = `<path class="m1" pathLength="1" d="${P[0]}"/><path class="m2" pathLength="1" d="${P[1]}"/><path class="m3" pathLength="1" d="${P[2]}"/>`;
  const V = {
    orbit: {
      c: "orbit",
      b: `<circle class="trk" cx="93" cy="100" r="112"/>${base}${rot(-40, "1.7s", 4, 0.35)}${rot(-20, "1.7s", 6, 0.6)}${rot(0, "1.7s", 8, 1)}`,
    },
    pulse: {
      c: "pulse",
      b: `${base}<circle class="rg" cx="143" cy="100" r="22"/>`,
    },
    assemble: { c: "assemble", b: base },
    flight: {
      c: "flight",
      b: `<path id="tdfp" class="trk" d="M-20 190 C 40 -40, 190 -40, 143 100"/>${base}<circle r="5" fill="#FFD966"><animateMotion dur="1.8s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".45 0 .25 1"><mpath href="#tdfp"/></animateMotion></circle>`,
    },
    trace: { c: "trace", b: base },
  };
  const svg = (n) =>
    `<svg class="mk" viewBox="0 0 246 244" role="img" aria-label="Loading"><g transform="translate(30 22)">${V[n].b}</g></svg>`;
  const html = (n, label, theme) =>
    `<div class="mini ${V[n].c} ${theme}" role="status" aria-live="polite">${svg(n)}${label ? `<div class="lbl">${label}</div>` : ""}</div>`;
  let ov = null;
  function show(
    name = "orbit",
    { label = "Loading", theme = "light", target } = {},
  ) {
    hide(true);
    ov = document.createElement("div");
    ov.className = `mini-ov ${theme}${target ? " local" : ""}`;
    ov.innerHTML = html(name, label, theme);
    (target || document.body).append(ov);
    void ov.offsetWidth;
    ov.classList.add("on");
  }
  function hide(now) {
    if (!ov) return;
    const o = ov;
    ov = null;
    if (now) return o.remove();
    o.classList.remove("on");
    setTimeout(() => o.remove(), 400);
  }
  return { show, hide, html, names: Object.keys(V) };
})();
