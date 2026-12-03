/* EXPLAIN.mapsKit.cities: 40 approximate city-centre markers, lon/lat degrees,
   rounded to 0.01 degree. Manual reference values, NOT a downloaded gazetteer.
   Source links and per-row offline geographic checks: FACTS-MAPS.md and
   review/maps-check-*.json. External coordinate-source verification is pending
   because this task forbids network access. Not addresses/airports/city limits. */
(function () {
  'use strict';
  const rows = [
    ['new-york', 'New York', -74.01, 40.71, 'USA', 'New_York_City'],
    ['los-angeles', 'Los Angeles', -118.24, 34.05, 'USA', 'Los_Angeles'],
    ['mexico-city', 'Mexico City', -99.13, 19.43, 'MEX', 'Mexico_City'],
    ['toronto', 'Toronto', -79.38, 43.65, 'CAN', 'Toronto'],
    ['vancouver', 'Vancouver', -123.12, 49.28, 'CAN', 'Vancouver'],
    ['bogota', 'Bogotá', -74.07, 4.71, 'COL', 'Bogotá'],
    ['lima', 'Lima', -77.04, -12.05, 'PER', 'Lima'],
    ['santiago', 'Santiago', -70.67, -33.45, 'CHL', 'Santiago'],
    ['buenos-aires', 'Buenos Aires', -58.38, -34.60, 'ARG', 'Buenos_Aires'],
    ['rio', 'Rio de Janeiro', -43.17, -22.91, 'BRA', 'Rio_de_Janeiro'],
    ['sao-paulo', 'São Paulo', -46.63, -23.55, 'BRA', 'São_Paulo'],
    ['london', 'London', -0.13, 51.51, 'GBR', 'London'],
    ['paris', 'Paris', 2.35, 48.86, 'FRA', 'Paris'],
    ['madrid', 'Madrid', -3.70, 40.42, 'ESP', 'Madrid'],
    ['rome', 'Rome', 12.50, 41.90, 'ITA', 'Rome'],
    ['berlin', 'Berlin', 13.40, 52.52, 'DEU', 'Berlin'],
    ['moscow', 'Moscow', 37.62, 55.75, 'RUS', 'Moscow'],
    ['istanbul', 'Istanbul', 28.98, 41.01, 'TUR', 'Istanbul'],
    ['cairo', 'Cairo', 31.24, 30.04, 'EGY', 'Cairo'],
    ['lagos', 'Lagos', 3.38, 6.52, 'NGA', 'Lagos'],
    ['kinshasa', 'Kinshasa', 15.31, -4.32, 'COD', 'Kinshasa'],
    ['nairobi', 'Nairobi', 36.82, -1.29, 'KEN', 'Nairobi'],
    ['johannesburg', 'Johannesburg', 28.05, -26.20, 'ZAF', 'Johannesburg'],
    ['dubai', 'Dubai', 55.27, 25.20, 'ARE', 'Dubai'],
    ['riyadh', 'Riyadh', 46.68, 24.71, 'SAU', 'Riyadh'],
    ['mumbai', 'Mumbai', 72.88, 19.08, 'IND', 'Mumbai'],
    ['delhi', 'New Delhi', 77.21, 28.61, 'IND', 'New_Delhi'],
    ['dhaka', 'Dhaka', 90.41, 23.81, 'BGD', 'Dhaka'],
    ['karachi', 'Karachi', 67.01, 24.86, 'PAK', 'Karachi'],
    ['bangkok', 'Bangkok', 100.50, 13.76, 'THA', 'Bangkok'],
    ['singapore', 'Singapore', 103.82, 1.35, 'SGP', 'Singapore'],
    ['jakarta', 'Jakarta', 106.85, -6.21, 'IDN', 'Jakarta'],
    ['beijing', 'Beijing', 116.41, 39.90, 'CHN', 'Beijing'],
    ['shanghai', 'Shanghai', 121.47, 31.23, 'CHN', 'Shanghai'],
    ['tokyo', 'Tokyo', 139.69, 35.68, 'JPN', 'Tokyo'],
    ['seoul', 'Seoul', 126.98, 37.57, 'KOR', 'Seoul'],
    ['manila', 'Manila', 120.98, 14.60, 'PHL', 'Manila'],
    ['sydney', 'Sydney', 151.21, -33.87, 'AUS', 'Sydney'],
    ['melbourne', 'Melbourne', 144.96, -37.81, 'AUS', 'Melbourne'],
    ['auckland', 'Auckland', 174.76, -36.85, 'NZL', 'Auckland'],
  ];
  window.EXPLAIN.mapsKit.cities = rows.map(r => ({ id: r[0], name: r[1], point: [r[2], r[3]], country: r[4], reference: 'https://en.wikipedia.org/wiki/' + r[5], approximate: true, externalVerification: 'pending' }));
})();
