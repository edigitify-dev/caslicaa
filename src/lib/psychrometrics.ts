const STANDARD_PRESSURE_HPA = 1013.25;
// (1000 * molar mass of water) / gas constant, for vapor pressure in hPa -> density in g/m³
const WATER_VAPOR_DENSITY_CONSTANT = 216.68;

export type PsychrometricResult = {
  dewPointC: number;
  humidityRatioGPerKg: number;
  absoluteHumidityGPerM3: number;
};

/**
 * Magnus-Tetens approximation — accurate to roughly ±0.4°C for dew point
 * across -45°C to 60°C, well within tolerance for scoping estimates.
 */
export function calculatePsychrometrics(dryBulbC: number, relativeHumidityPct: number): PsychrometricResult {
  const rh = Math.min(Math.max(relativeHumidityPct, 0.1), 100);

  const saturationVaporPressureHpa =
    6.112 * Math.exp((17.62 * dryBulbC) / (243.12 + dryBulbC));
  const vaporPressureHpa = (rh / 100) * saturationVaporPressureHpa;

  const gamma = Math.log(rh / 100) + (17.62 * dryBulbC) / (243.12 + dryBulbC);
  const dewPointC = (243.12 * gamma) / (17.62 - gamma);

  const humidityRatioGPerKg =
    0.622 * (vaporPressureHpa / (STANDARD_PRESSURE_HPA - vaporPressureHpa)) * 1000;

  const dryBulbKelvin = dryBulbC + 273.15;
  const absoluteHumidityGPerM3 =
    (WATER_VAPOR_DENSITY_CONSTANT * vaporPressureHpa) / dryBulbKelvin;

  return { dewPointC, humidityRatioGPerKg, absoluteHumidityGPerM3 };
}
