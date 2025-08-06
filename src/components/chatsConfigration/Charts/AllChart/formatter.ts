type Formatter = (num: number) => string;

const formatWithSuffix = (num: number, thresholds: [number, string][]): string => {
  for (const [value, suffix] of thresholds) {
    if (num >= value) {
      return (num / value).toFixed(1).replace(/\.0$/, '') + ' ' + suffix;
    }
  }
  return num.toString();
  };

const formatDataVolume: Formatter = (num) =>
  formatWithSuffix(num, [
    [1e24, 'YB'],
    [1e21, 'ZB'],
    [1e18, 'EB'],
    [1e15, 'PB'],
    [1e12, 'TB'],
    [1e9, 'GB'],
    [1e6, 'MB'],
    [1e3, 'KB'],
  ]) + (num < 1e3 ? ' B' : '');

const formatCurrency: Formatter = (num) =>
  formatWithSuffix(num, [
    [1e12, 'Tri'],
    [1e9, 'Bn'],
    [1e6, 'Mn'],
    [1e3, 'K'],
  ]);

const formatDuration: Formatter = (num) =>
  formatWithSuffix(num, [
    [31536000, 'Y'],
    [2592000, 'M'],
    [604800, 'W'],
    [86400, 'D'],
    [3600, 'H'],
    [60, 'M'],
  ]) + (num < 60 ? ` ${num} S` : '');

const formatLength: Formatter = (num) => {
  if (num >= 1.60934e3) return (num / 1.60934e3).toFixed(1).replace(/\.0$/, '') + ' mi';
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + ' km';
  if (num >= 1) return num.toFixed(1).replace(/\.0$/, '') + ' m';
  if (num >= 0.01) return (num * 100).toFixed(1).replace(/\.0$/, '') + ' cm';
  if (num >= 0.001) return (num * 1000).toFixed(1).replace(/\.0$/, '') + ' mm';
  return ((num * 1000) / 2.54).toFixed(1).replace(/\.0$/, '') + ' in';
  };

const formatArea: Formatter = (num) => {
  if (num >= 1e6) return (num / 1e6).toFixed(1).replace(/\.0$/, '') + ' km²';
  if (num >= 4046.86) return (num / 4046.86).toFixed(1).replace(/\.0$/, '') + ' ac';
  if (num >= 10000) return (num / 10000).toFixed(1).replace(/\.0$/, '') + ' ha';
  if (num >= 1) return num.toFixed(1).replace(/\.0$/, '') + ' m²';
  return (num * 10000).toFixed(1).replace(/\.0$/, '') + ' cm²';
  };

const formatVolume: Formatter = (num) => {
  if (num >= 1) return num.toFixed(1).replace(/\.0$/, '') + ' m³';
  if (num >= 0.001) return (num * 1000).toFixed(1).replace(/\.0$/, '') + ' L';
  if (num >= 1e-6) return (num * 1e6).toFixed(1).replace(/\.0$/, '') + ' cm³';
  if (num >= 0.00378541) return (num / 0.00378541).toFixed(1).replace(/\.0$/, '') + ' gal (US)';
  if (num >= 0.000946353) return (num / 0.000946353).toFixed(1).replace(/\.0$/, '') + ' qt (US)';
  if (num >= 0.000473176) return (num / 0.000473176).toFixed(1).replace(/\.0$/, '') + ' pt (US)';
  return num.toString();
  };

const formatWeightMass: Formatter = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + ' Mt';
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + ' kg';
  if (num >= 1) return num.toFixed(1).replace(/\.0$/, '') + ' g';
  return (num * 1000).toFixed(1).replace(/\.0$/, '') + ' mg';
  };

const formatEnergy: Formatter = (num) => {
  if (num >= 3600000) return (num / 3600000).toFixed(1).replace(/\.0$/, '') + ' kWh';
  if (num >= 1055) return (num / 1055).toFixed(1).replace(/\.0$/, '') + ' BTU';
  if (num >= 4.184) return (num / 4.184).toFixed(1).replace(/\.0$/, '') + ' cal';
  return num.toFixed(1).replace(/\.0$/, '') + ' J';
  };

export const formatNumberBasedOnGivenUnit = (unitType: string, number: string): string => {
  const num = Number(number);

  const formatters: Record<string, Formatter> = {
    number: () => number,
    currency: formatCurrency,
    datavolume: formatDataVolume,
    duration: formatDuration,
    length: formatLength,
    area: formatArea,
    volume: formatVolume,
    weightmass: formatWeightMass,
    tempreture: (num) => ((num * 9) / 5 + 32).toFixed(1) + '°F',
    energy: formatEnergy,
  };

  return formatters[unitType]?.(num) ?? number;
};