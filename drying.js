// Line-drying logic. wx = [{t, evap, rainP, rain, wind, sun, day}] per hour, t = start of hour (ms).
// evap is reference evapotranspiration (mm): how much water sun, wind, warmth and dry air remove in an hour.
const HOUR = 36e5;
// When would clothes hung at `from` be dry? null = not before dark or rain.
function dryBy(wx, from, need) {
  let sum = 0;
  for (let t = from; ; t += HOUR) {
    const h = wx.find(x => x.t === t);
    if (!h || !h.day || isWet(h)) return null;
    sum += h.evap;
    if (sum >= need) return t + HOUR;
  }
}
// Cheapest wash that still dries outside. Within `slack` cents, the earliest wins (more drying time).
function planWash(prices, wx, a, need, now, hourOf, slack = 3) {
  const opts = [];
  for (let i = 0; i + a.hours <= prices.length; i++) {
    const w = prices.slice(i, i + a.hours);
    if (w[0].t + HOUR <= now || w.at(-1).t - w[0].t !== (a.hours - 1) * HOUR) continue;
    const hang = w[0].t + a.hours * HOUR;
    if (hourOf(hang) < 8) continue;               // nobody hangs washing at 4am
    const dry = dryBy(wx, hang, need);
    if (dry) opts.push({ t: w[0].t, hang, dry, avg: w.reduce((s, p) => s + p.v, 0) / a.hours });
  }
  if (!opts.length) return null;
  const min = Math.min(...opts.map(o => o.avg / 10 * a.kwh));
  return opts.find(o => o.avg / 10 * a.kwh <= min + slack);
}
const isWet = h => h.rainP >= 40 || h.rain > 0.1;
// One day's drying: level 1-4 by the fastest time a load would dry, last time to hang out, and when rain is likely
function dayDrying(hours, need, hourOf) {
  const light = hours.filter(h => h.day);
  const opts = light.filter(h => hourOf(h.t) >= 8)
    .map(h => ({ t: h.t, dry: dryBy(hours, h.t, need) })).filter(o => o.dry);
  const hrs = opts.length ? Math.min(...opts.map(o => (o.dry - o.t) / HOUR)) : null;
  const level = hrs === null ? 1 : hrs >= 4 ? 2 : hrs === 3 ? 3 : 4;
  const wet = light.filter(isWet);
  let rain = null;
  if (wet.length) rain = { from: wet[0].t, to: wet.at(-1).t + HOUR,
    atStart: wet[0] === light[0], atEnd: wet.at(-1) === light.at(-1) };
  return { level, label: ['Poor', 'Fair', 'Good', 'Great'][level - 1], hrs,
    first: opts[0]?.t, last: opts.at(-1)?.t, rain };
}
