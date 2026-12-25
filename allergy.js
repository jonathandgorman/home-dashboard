// Pollen levels in grains per m³: [moderate from, high from]. City of Zaragoza's thresholds for grass and trees;
// the weeds use the stricter grass ones.
const POLLEN = { grass: [26, 51], olive: [50, 200], birch: [50, 200], alder: [50, 200], mugwort: [26, 51], ragweed: [26, 51] };
const pollenLevel = (k, v) => v < 1 ? 0 : v < POLLEN[k][0] ? 1 : v < POLLEN[k][1] ? 2 : 3;
// hours = one day's entries {grass, olive, ..., aqi, dust}
function allergyDay(hours, kinds) {
  const peak = k => Math.max(0, ...hours.map(h => h[k] || 0));
  const found = kinds.map(k => ({ k, level: pollenLevel(k, peak(k)) })).filter(x => x.level).sort((a, b) => b.level - a.level);
  return { level: found[0]?.level || 0, found, aqi: peak('aqi'), dust: peak('dust') };
}
// European air quality index: lower is cleaner
const airBand = v => v <= 20 ? 0 : v <= 40 ? 1 : v <= 60 ? 2 : v <= 80 ? 3 : v <= 100 ? 4 : 5;
const AIR_NAMES = ['good', 'fair', 'moderate', 'poor', 'very poor', 'extremely poor'];
const AIR_PARTS = [['Fine dust', 'pm2_5'], ['Dust', 'pm10'], ['Traffic', 'nitrogen_dioxide'], ['Ozone', 'ozone']];
// Cleanest and dirtiest waking hours. null if the air hardly changes
function airSwing(hours, hourOf) {
  const h = hours.filter(x => hourOf(x.t) >= 7 && hourOf(x.t) <= 22 && x.aqi != null);
  if (h.length < 4) return null;
  const best = h.reduce((a, b) => b.aqi < a.aqi ? b : a), worst = h.reduce((a, b) => b.aqi > a.aqi ? b : a);
  return worst.aqi - best.aqi < 5 ? null : { best, worst };
}
// Common Catalan allergens the forecast doesn't include, by usual season (months 1-12)
const NOT_COVERED = [['Cypress', [11, 12, 1, 2, 3]], ['Plane tree', [3, 4]], ['Pellitory', [4, 5, 6, 7, 8, 9]]];
const missingNow = month => NOT_COVERED.filter(([, m]) => m.includes(month)).map(([n]) => n);
