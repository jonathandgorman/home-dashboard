// Turns the current weather into class names for the picture at the top
function sceneFor(c) {
  const code = c.weather_code, out = [], is = (...r) => r.includes(code);
  if (code === 2) out.push('partly');
  if (code >= 3) out.push('cloudy');
  if (is(45, 48)) out.push('fog');
  if (is(71, 73, 75, 77, 85, 86)) out.push('snow');
  else if (code >= 51) out.push('rain');
  if (code >= 95) out.push('storm');
  if (c.wind_speed_10m >= 25 || c.wind_gusts_10m >= 45) out.push('windy');
  else if (c.wind_speed_10m >= 12) out.push('breezy');
  return out;
}
// Rain and snow are drawn once, then shown or hidden by those classes
function fillSky(svg) {
  const add = (g, tag, attrs, delay, dur) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    e.style.animationDelay = `-${delay}s`; e.style.animationDuration = `${dur}s`;
    svg.querySelector(g).append(e);
  };
  for (let i = 0; i < 30; i++) {
    const x = 15 + i * 30, r = (i * 37 % 30) / 30; // scattered, but the same every time
    add('.drops', 'path', { d: `M${x} -14l-3 12` }, r * .9, .8 + r * .3);
    add('.flakes', 'circle', { cx: x, cy: -6, r: 2.2 + r * 1.6 }, r * 6, 5 + r * 2);
  }
}
// Little adventures: the rider cycles away and returns as someone else, the bird goes for a fly
const RIDERS = ['cat', 'bunny', 'bear'];
function livenScene(svg, okToRide, isNight) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rider = svg.querySelector('#rider'), bird = svg.querySelector('#bird'), hill = svg.querySelector('#hill');
  const HOME = 744, len = hill.getTotalLength(), pts = [];
  for (let i = 0; i <= 120; i++) { const p = hill.getPointAtLength(len * i / 120); if (!pts.length || p.x > pts.at(-1).x) pts.push(p); }
  const ground = x => (pts.find(p => p.x >= x) || pts.at(-1)).y;
  const path = (a, b) => Array.from({ length: 25 }, (_, i) => {
    const x = a + (b - a) * i / 24;
    return { transform: `translate(${x - HOME}px, ${ground(Math.max(20, Math.min(880, x))) - ground(HOME)}px)` };
  });
  const move = async (frames, ms, easing) => { const a = rider.animate(frames, { duration: ms, easing }); await a.finished; };
  let riding = false, flying = false;
  const ride = async () => {
    if (riding) return;
    riding = true; rider.classList.add('go');
    try {
      await move(path(HOME, 1010), 3000, 'ease-in');
      const next = RIDERS[(RIDERS.findIndex(r => rider.classList.contains(r)) + 1) % RIDERS.length];
      rider.classList.remove(...RIDERS); rider.classList.add(next);
      await move(path(-110, HOME), 9000, 'ease-out');
    } finally { rider.classList.remove('go'); riding = false; }
  };
  const fly = async () => {
    if (flying) return;
    flying = true; bird.classList.add('go');
    const at = (x, y, flip = 1) => ({ transform: `translate(${x}px, ${y}px) scaleX(${flip})` });
    try {
      await bird.animate([at(0, 0), at(70, -8), at(170, 14), at(172, 14, -1), at(20, -6, -1), at(-190, 4, -1), at(-330, 18, -1), at(-332, 18), at(-170, -4), at(-40, -10), at(0, 0)],
        { duration: 11000, easing: 'ease-in-out' }).finished;
    } finally { bird.classList.remove('go'); flying = false; }
  };
  rider.addEventListener('click', ride); bird.addEventListener('click', fly);
  setInterval(() => { if (!document.hidden && okToRide()) ride(); }, 60e3);
  setTimeout(() => setInterval(() => { if (!document.hidden && okToRide() && !isNight()) fly(); }, 60e3), 30e3);
}
