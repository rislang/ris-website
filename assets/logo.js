// Writes the logo's three tape tracks as pixel cells: dark, light, dark,
// light, 10 seconds apart, then stays still.
(() => {
  const svg = document.querySelector(".logo");
  if (!svg) return;
  const ns = "http://www.w3.org/2000/svg", cells = svg.querySelector(".cells");
  const lanes = [...svg.querySelectorAll(".tracks rect")].map(t => {
    const x0 = +t.getAttribute("x"), end = x0 + +t.getAttribute("width"), lane = [];
    for (let x = x0; x + 1.5 <= end + .01; x += 2) {
      const r = document.createElementNS(ns, "rect");
      r.setAttribute("x", x); r.setAttribute("y", t.getAttribute("y"));
      r.setAttribute("width", 1.5); r.setAttribute("height", 7);
      r.style.opacity = 0;
      cells.appendChild(r); lane.push(r);
    }
    return lane;
  });
  svg.classList.add("live");
  const all = lanes.flat();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    all.forEach(r => r.style.opacity = 1);
    return;
  }
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const steps = Math.max(...lanes.map(l => l.length));
  const pass = async dark => {
    for (let i = 0; i < steps; i++) {
      lanes.forEach(l => {
        if (!l[i]) return;
        l[i].classList.toggle("dk", dark); l[i].style.opacity = 1;
      });
      await sleep(30);
    }
  };
  (async () => {
    for (const [i, dark] of [true, false, true, false].entries()) {
      if (i) await sleep(10000);
      await pass(dark);
    }
  })();
})();
