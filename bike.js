// Bike advice for one trip. h = the wx hour of the ride, before = the few hours leading up to it.
const has = (h, codes) => (h.codes || []).some(c => codes.includes(c));
function rideCheck(h, before = []) {
  const avoid = [], care = [];
  const damp = [...before, h].some(x => x.rain > 0.1);
  if (has(h, [95, 96, 99])) avoid.push('thunderstorm');
  if (has(h, [71, 73, 75, 77, 85, 86])) avoid.push('snow');
  if (has(h, [56, 57, 66, 67]) || (h.temp <= 1 && damp)) avoid.push('icy roads likely');
  else if (h.temp <= 2) care.push('possible ice');
  if (h.rain >= 2) avoid.push('heavy rain');
  else if (h.rain > 0.1 || h.rainP >= 40) care.push('rain likely');
  else if (damp) care.push('wet roads');
  if (h.gust >= 60) avoid.push(`gusts of ${Math.round(h.gust)} km/h`);
  else if (h.gust >= 40) care.push(`gusts of ${Math.round(h.gust)} km/h`);
  if (has(h, [45, 48])) care.push('fog');
  if (h.aqi > 60) care.push('poor air');
  return { level: avoid.length ? 2 : care.length ? 1 : 0, why: [...avoid, ...care] };
}
// What to wear and bring for the day's rides, going by the coldest "feels like" plus rain, wind, sun and dark
function whatToWear(rides) {
  const min = Math.min(...rides.map(h => h.feels)), max = Math.max(...rides.map(h => h.feels)), w = [];
  if (min <= 2) w.push('thermal layer', 'winter coat', 'warm gloves', 'hat or ear warmer');
  else if (min <= 8) w.push('warm coat', 'gloves', 'neck warmer');
  else if (min <= 14) w.push('jacket');
  else if (min <= 19) w.push('light layer');
  else w.push('light clothes');
  if (rides.some(h => h.rain > 0.1 || h.rainP >= 40)) w.push('waterproof jacket and trousers');
  else if (rides.some(h => h.wind >= 25 || h.gust >= 40)) w.push('windproof outer layer');
  if (max - min >= 8) w.push('layers you can take off');
  if (max >= 28) w.push('water');
  if (rides.some(h => h.sun >= 450)) w.push('sunscreen');
  if (rides.some(h => !h.day)) w.push('lights');
  return w;
}
