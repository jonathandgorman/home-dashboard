// Used only when official warnings can't be reached: plain heads-ups from the forecast for the next 36 hours
function headsUps(wx, now) {
  const next = wx.filter(h => h.t + 36e5 > now && h.t < now + 36 * 36e5), out = [];
  const add = (hours, text) => hours.length && out.push({ level: 'yellow', from: hours[0].t, to: hours.at(-1).t + 36e5, text });
  const code = (...c) => next.filter(h => (h.codes || []).some(x => c.includes(x)));
  add(next.filter(h => h.gust >= 70), 'Strong gusts'); add(next.filter(h => h.rain >= 15), 'Very heavy rain');
  add(code(95, 96, 99), 'Thunderstorms'); add(code(71, 73, 75, 77, 85, 86), 'Snow');
  add(next.filter(h => h.temp >= 36), 'Extreme heat'); add(next.filter(h => h.temp <= -4), 'Hard frost');
  return out;
}
