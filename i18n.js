// Text is written in English in the code; other languages map from that. {0}, {1}... are filled in.
const CATALAN = {
  'Electricity now': 'Electricitat ara', 'When to switch on': 'Quan posar-ho en marxa', 'Biking': 'Bicicleta', 'Heating': 'Calefacció',
  'Keeping cool': 'Contra la calor', 'Drying clothes outside': 'Estendre la roba a fora', 'Allergies': 'Al·lèrgies', 'Air quality': 'Qualitat de l’aire', 'Copernicus forecast for the {0} area, not a local sensor': 'Previsió de Copernicus per a la zona d’{0}, no és un sensor local', 'Air quality unavailable': 'Qualitat de l’aire no disponible',
  'Loading weather': 'Carregant el temps', 'Loading prices': 'Carregant els preus', 'Home dashboard': 'Tauler de casa',
  '{0}° now. Tomorrow {1}° to {2}°, {3}% chance of rain': '{0}° ara. Demà de {1}° a {2}°, {3}% de probabilitat de pluja',
  'Weather unavailable': 'El temps no està disponible',
  'Cheap! Go for it': 'Barat! Aprofita-ho', 'So-so price': 'Preu normalet', 'Pricey! Let the laundry wait': 'Car! La bugada pot esperar',
  'No price available': 'Preu no disponible',
  'Range {0} to {1} c ': 'De {0} a {1} c ', ' (provisional)': ' (provisional)',
  'with taxes. {0} PVPC, {1} kW{2}: about €{3} a month fixed.': 'amb impostos. {0} PVPC, {1} kW{2}: uns {3} € fixos al mes.',
  'Today': 'Avui', 'Tomorrow': 'Demà', 'today': 'avui', 'tomorrow': 'demà', 'Now': 'Ara', 'now': 'ara',
  'Prices usually appear after about 20:30.': 'Els preus solen sortir cap a les 20:30.', 'Prices unavailable.': 'Preus no disponibles.',
  'cheapest at {0} ({1} c), dearest at {2} ({3} c)': 'mínim {0} ({1} c), màxim {2} ({3} c)',
  'Washing machine': 'Rentadora', 'Dishwasher': 'Rentaplats', 'Waiting for prices': 'Esperant els preus',
  'No weather forecast, so this is the cheapest time': 'Sense previsió del temps: aquesta és l’hora més barata',
  'Hang out at {0}, dry by about {1}. {2}, wind {3} km/h': 'Estén a les {0}, seca cap a les {1}. {2}, vent {3} km/h',
  'Sunny': 'Sol', 'Some sun': 'Una mica de sol', 'Little sun': 'Poc sol',
  'No good outdoor drying slot yet, so dry indoors': 'Encara no hi ha cap bona estona per estendre a fora: millor a dins',
  'High pollen: dry this one indoors': 'Molt pol·len: aquesta, estén-la a dins',
  'Recommended': 'Recomanat', 'Cheapest': 'Més barat', 'Worst': 'Pitjor', 'about {0}': 'uns {0}',
  '{0} out of 4': '{0} de 4', 'Poor': 'Dolent', 'Fair': 'Regular', 'Good': 'Bo', 'Great': 'Molt bo',
  'No rain expected': 'Sense pluja', 'Rain likely on and off all day': 'Pluja probable a estones tot el dia',
  'Rain likely until {0}': 'Pluja probable fins a les {0}', 'Rain likely from {0}': 'Pluja probable a partir de les {0}',
  'Rain likely {0} to {1}': 'Pluja probable de {0} a {1}',
  'Dries in about {0} h': 'Seca en unes {0} h', 'Will not dry outside': 'A fora no s’eixugarà',
  'Hang out at {0}': 'Estén a les {0}', 'Hang out {0} to {1}': 'Estén {0}–{1}',
  'Gas rate has expired: update config.js': 'La tarifa de gas ha caducat: actualitza config.js',
  '{0} {1}{2}: {3} c/kWh plus €{4} a month': '{0} {1}{2}: {3} c/kWh més {4} € al mes',
  'Waiting for the forecast': 'Esperant la previsió', '€{0}': '{0} €', '{0} to {1}': '{0} a {1}',
  'No evening forecast': 'Sense previsió per al vespre', 'No heating needed': 'No cal calefacció',
  'Maybe a little heating': 'Potser una mica de calefacció', 'Heating likely': 'Calefacció probable',
  'this evening': 'aquest vespre', 'tomorrow evening': 'demà al vespre',
  'Up to {0} {1}': 'Fins a {0} {1}', 'Close blinds and windows from {0}. Open up from {1}': 'Tanca persianes i finestres a partir de les {0}. Obre a partir de les {1}',
  ', though the night stays warm ({0})': ', tot i que la nit serà càlida ({0})', ' to cool the flat (down to {0})': ' per refrescar el pis (fins a {0})',
  'Sunny and up to {0} {1}, so you may not need it by day. ': 'Sol i fins a {0} {1}: de dia potser no caldrà. ',
  'Best time to air the flat: {0} around {1} ({2}).': 'Millor hora per ventilar: {0} cap a les {1} ({2}).',
  'Rough gas cost per day, about €{0} in total, with taxes': 'Cost aproximat del gas per dia, uns {0} € en total, amb impostos',
  'Hop on!': 'Som-hi!', 'Ride with care': 'Amb compte', 'Leave the bike at home': 'Deixa la bici a casa',
  '{0}: feels like {1}°, wind {2} km/h': '{0}: sensació de {1}°, vent {2} km/h', 'No rides in the forecast': 'Cap trajecte a la previsió',
  'thunderstorm': 'tempesta', 'snow': 'neu', 'icy roads likely': 'gel probable a la calçada', 'possible ice': 'possible gel',
  'heavy rain': 'pluja forta', 'rain likely': 'pluja probable', 'wet roads': 'calçada mullada', 'gusts of {0} km/h': 'ratxes de {0} km/h', 'fog': 'boira',
  'thermal layer': 'roba tèrmica', 'winter coat': 'abric d’hivern', 'warm gloves': 'guants gruixuts', 'hat or ear warmer': 'gorra o cinta per a les orelles',
  'warm coat': 'abric', 'gloves': 'guants', 'neck warmer': 'escalfacolls', 'jacket': 'jaqueta', 'light layer': 'una capa fina', 'light clothes': 'roba lleugera',
  'waterproof jacket and trousers': 'jaqueta i pantalons impermeables', 'windproof outer layer': 'tallavent', 'layers you can take off': 'capes per anar traient',
  'water': 'aigua', 'sunscreen': 'crema solar', 'lights': 'llums',
  'from {0}': 'inici {0}', '{0}: {1} until {2}.': '{0}: {1}, final {2}.', 'Heads-up: {0}': 'Atenció: {0}',
  'Yellow warning, {0}': 'Avís groc, {0}', 'Orange warning, {0}': 'Avís taronja, {0}', 'Red warning, {0}': 'Avís vermell, {0}',
  'strong gusts': 'ratxes fortes', 'very heavy rain': 'pluja molt forta', 'thunderstorms': 'tempestes', 'extreme heat': 'calor extrema', 'hard frost': 'glaçada forta',
  'wind': 'vent', 'rain': 'pluja', 'snow-ice': 'neu i gel', 'high-temperature': 'temperatures altes', 'low-temperature': 'temperatures baixes',
  'forest-fire': 'incendi forestal', 'avalanches': 'allaus', 'flooding': 'inundacions', 'rain-flood': 'pluja i inundacions', 'coastalevent': 'mala mar',
  'Pollen forecast unavailable': 'Previsió de pol·len no disponible', 'No tracked pollen {0}': 'Cap pol·len dels seguits {0}',
  'Low pollen {0}': 'Pol·len baix {0}', 'Moderate pollen {0}': 'Pol·len moderat {0}', 'High pollen {0}': 'Pol·len alt {0}',
  'none': 'cap', 'low': 'baix', 'moderate': 'moderat', 'high': 'alt',
  'Grass': 'Gramínies', 'Olive': 'Olivera', 'Birch': 'Bedoll', 'Alder': 'Vern', 'Mugwort': 'Artemísia', 'Ragweed': 'Ambròsia',
  'Cypress': 'Xiprer', 'Plane tree': 'Plàtan', 'Pellitory': 'Parietària',
  'Dry clothes inside, windows shut by day': 'Estén a dins i tanca finestres de dia',
  '{0} now': '{0} ara', 'good': 'bo', 'fair': 'acceptable', 'poor': 'dolent', 'very poor': 'molt dolent', 'extremely poor': 'pèssim',
  'Fine dust': 'Pols fina', 'Dust': 'Pols', 'Traffic': 'Trànsit', 'Ozone': 'Ozó', 'poor air': 'aire dolent',
  'Cleanest {0} around {1}, worst {2}': 'Més net {0} cap a les {1}, pitjor {2}', 'Much the same all day {0}': 'Semblant tot el dia {0}',
  'Poor air: keep windows shut and take it easy outside': 'Aire dolent: tanca les finestres i no facis esforços a fora', ', with Saharan dust': ', amb pols del Sàhara',
  'Next: {0}': 'Després: {0}', 'In season but not in this forecast: {0}': 'En temporada però fora d’aquesta previsió: {0}',
  'Official warnings unavailable, using the forecast instead. ': 'Avisos oficials no disponibles: es fa servir la previsió. ',
  'Could not refresh prices, showing the last saved ones. ': 'No s’han pogut actualitzar els preus: es mostren els últims desats. ',
  'Prices updated {0}. ': 'Preus actualitzats: {0}. ', ', AEMET via MeteoAlarm': ', AEMET via MeteoAlarm',
  'Sources: Red Eléctrica, BOE, Open-Meteo, Copernicus (air, pollen)': 'Fonts: Red Eléctrica, BOE, Open-Meteo, Copernicus (aire, pol·len)',
  '. Appliance, drying, heating and cooling figures are estimates.': '. Les xifres d’electrodomèstics, assecat, calefacció i calor són estimacions.',
};
// The official feed only comes in English and Spanish, so its usual phrases are translated here
const WARNING_TEXT = [[/^Maximum gust of wind/, 'Ratxa màxima'], [/^Visibility/, 'Visibilitat'], [/^Maximum temperature/, 'Temperatura màxima'],
  [/^Minimum temperature/, 'Temperatura mínima'], [/^One-hour accumulated precipitation/, 'Pluja en una hora'],
  [/^Twelve-hours? accumulated precipitation/, 'Pluja en dotze hores'], [/^24-hours? accumulated snowfall/, 'Neu en 24 hores']];
let lang = 'en';
const missingText = new Set();
// T('Hang out at {0}', '11:00'), or the same thing as L`Hang out at ${time}`
function T(key, ...args) {
  let s = key;
  if (lang === 'ca') { if (key in CATALAN) s = CATALAN[key]; else missingText.add(key); }
  return s.replace(/\{(\d)\}/g, (_, i) => args[i]);
}
const L = (parts, ...args) => T(parts.reduce((s, p, i) => s + `{${i - 1}}` + p), ...args);
const num = (v, d) => lang === 'ca' ? v.toFixed(d).replace('.', ',') : v.toFixed(d);
const capital = s => s && s[0].toUpperCase() + s.slice(1);
const officialText = s => lang !== 'ca' ? s : WARNING_TEXT.reduce((x, [a, b]) => x.replace(a, b), s);
