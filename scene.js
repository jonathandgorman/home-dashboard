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
  if (c.apparent_temperature <= 8) out.push('cold');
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
