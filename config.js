// Everything you'll want to change lives here. null = "not known yet".
const CONFIG = {
  language: "en",            // "en" or "ca" until someone uses the button

  place: { name: "Igualada", lat: 41.58, lon: 1.62,
    warningZone: "ES180" },   // Prelitoral de Barcelona, AEMET's warning zone for Igualada

  // Keep only the ones you react to. Available: grass, olive, birch, alder, mugwort, ragweed
  allergies: ["grass", "olive", "birch", "alder", "mugwort", "ragweed"],

  vat: 0.21,                 // luz and gas, December 2026

  electricity: {
    supplier: "Energía XXI",
    contractedKw: 4.6,       // common size for a flat
    provisional: true,       // set to false once supplier and kW are really yours
    tax: 0.0511269,          // electricity tax, charged before VAT
    powerPerKwYear: 31.55,   // EUR, PVPC 2026: 30.82 peak + 0.73 off-peak, before taxes
  },

  gas: {
    supplier: "Energía XXI",
    provisional: true,
    tariff: "TUR.2",         // regulated, 5,000-15,000 kWh/year. TUR.1 (under 5,000): 3.83 and 0.05252590
    fixedPerMonth: 8.17,     // EUR, before taxes, from 1 Oct 2026 (BOE-A-2026-20389)
    perKwh: 0.05042762,      // EUR, before taxes
    tax: 0.00234,            // EUR per kWh, usual hydrocarbon tax: check against a real bill
    validUntil: "2026-12-31",
    // Rough guesses for a mid-sized flat. Adjust once you have a bill or two.
    heatingBelow: 15,        // average outdoor temperature (°C) under which you'd heat
    kwhPerDegree: 3.5,       // gas per day for each degree below that
    hotWaterKwh: 5,          // gas per day for hot water
  },

  bike: {
    there: "09:00",          // rough hours only: this file is public
    back: "17:00",
    weekdays: [1, 2, 3, 4, 5], // Monday to Friday
    daysOff: [],             // e.g. ["2027-01-06"]
  },

  // kWh and hours per run are typical figures: check your own appliances
  appliances: [
    { name: "Washing machine", hours: 2, kwh: 0.8, lineDry: true },
    { name: "Dishwasher", hours: 3, kwh: 1.0 },
  ],

  // Evaporation (mm) needed to dry a load outside. A rough starting guess:
  // raise it if clothes are still damp at the time shown, lower it if they dry sooner.
  dryingNeed: 0.6,
};
