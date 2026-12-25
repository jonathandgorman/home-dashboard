// Heating outlook from hourly weather. wx entries as in drying.js, plus temp (outdoor °C).
const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
// Rough gas use for one day: the colder it is outside, the more heat the flat loses, plus hot water
const gasKwh = (hours, g) => Math.max(0, g.heatingBelow - mean(hours.map(h => h.temp))) * g.kwhPerDegree + g.hotWaterKwh;

function heatingOutlook(wx, now, hourOf, dayOf) {
  const ahead = wx.filter(h => h.t + 36e5 > now), today = dayOf(now);
  const evening = ahead.filter(h => hourOf(h.t) >= 18 && hourOf(h.t) <= 22);
  const evDay = evening.length && dayOf(evening[0].t), ev = evening.filter(h => dayOf(h.t) === evDay);
  const temp = ev.length ? mean(ev.map(h => h.temp)) : null;
  // Daytime advice is for today until 14:00, then for tomorrow
  const days = [...new Set(ahead.map(h => dayOf(h.t)))], d = hourOf(now) < 14 ? today : days.find(x => x > today);
  const midday = ahead.filter(h => dayOf(h.t) === d && h.day);
  const dry = midday.filter(h => h.rainP < 40 && h.rain <= 0.1), pool = dry.length ? dry : midday;
  // Air at the warmest time in cool weather, but at the coolest time when the day is hot
  const hot = pool.some(h => h.temp > 24);
  const air = pool.length ? pool.reduce((a, b) => (hot ? b.temp < a.temp : b.temp > a.temp) ? b : a) : null;
  const strong = midday.filter(h => hourOf(h.t) >= 11 && hourOf(h.t) < 16);
  return { evening: evDay === today ? 'this evening' : 'tomorrow evening', temp,
    need: temp === null ? null : temp < 12 ? 2 : temp < 16 ? 1 : 0,
    dayName: d === today ? 'today' : 'tomorrow', air,
    sunny: strong.length > 0 && mean(strong.map(h => h.sun)) > 250 };
}
// Summer: when to shut the heat out and when to let cool air in. null unless a hot day is coming.
function coolPlan(wx, now, hourOf, dayOf) {
  const ahead = wx.filter(h => h.t + 36e5 > now), today = dayOf(now);
  const d = hourOf(now) < 19 ? today : [...new Set(ahead.map(h => dayOf(h.t)))].find(x => x > today);
  const day = wx.filter(h => dayOf(h.t) === d), hot = day.filter(h => h.temp > 25 && hourOf(h.t) >= 6);
  if (!day.length || Math.max(...day.map(h => h.temp)) < 27) return null;
  const end = hot.at(-1).t + 36e5, night = wx.filter(h => h.t >= end && h.t < end + 12 * 36e5);
  return { dayName: d === today ? 'today' : 'tomorrow', close: hot[0].t, open: end,
    max: Math.max(...day.map(h => h.temp)), low: night.length ? Math.min(...night.map(h => h.temp)) : null };
}
