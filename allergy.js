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
// Common Catalan allergens the forecast doesn't include, by usual season (months 1-12)
const NOT_COVERED = [['Cypress', [11, 12, 1, 2, 3]], ['Plane tree', [3, 4]], ['Pellitory', [4, 5, 6, 7, 8, 9]]];
const missingNow = month => NOT_COVERED.filter(([, m]) => m.includes(month)).map(([n]) => n);
