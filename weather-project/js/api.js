
const CITY_ALIASES = {
  'душанбе': 'Dushanbe',
  'хучанд': 'Khujand',
  'хуҷанд': 'Khujand',
  'кулоб': 'Kulob',
  'кӯлоб': 'Kulob',
  'бухоро': 'Bukhara',
  'самарканд': 'Samarkand',
  'тошкент': 'Tashkent',
  'москва': 'Moscow',
  'санктпетербург': 'Saint Petersburg',
  'питер': 'Saint Petersburg',
  'алмаато': 'Almaty',
  'бишкек': 'Bishkek',
};

function normalizeCityName(city) {
  const key = city.trim().toLowerCase();
  return CITY_ALIASES[key] || city;
}

export async function getCoordinates(city) {
  const searchName = normalizeCityName(city);
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchName)}&count=1`;
  const response = await fetch(url);
  const data = await response.json();

  if (!data.results) {
    throw new Error('Шаҳр ёфт нашуд');
  }

  const place = data.results[0];
  return {
    lat: place.latitude,
    lon: place.longitude,
    name: place.name,
    country: place.country_code,
  };
}

export function describeWeather(code) {
  if (code === 0) return { text: 'Sunny', icon: '☀️' };
  if (code >= 1 && code <= 3) return { text: 'Cloudy', icon: '⛅' };
  if (code >= 45 && code <= 48) return { text: 'Foggy', icon: '🌫️' };
  if (code >= 51 && code <= 67) return { text: 'Rainy', icon: '🌧️' };
  if (code >= 71 && code <= 77) return { text: 'Snowy', icon: '❄️' };
  if (code >= 80 && code <= 99) return { text: 'Stormy', icon: '⛈️' };
  return { text: 'Unknown', icon: '❔' };
}

export async function getWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,weather_code`;
  const response = await fetch(url);
  const data = await response.json();

  return {
    temperature: Math.round(data.current.temperature_2m),
    wind: Math.round(data.current.wind_speed_10m),
    code: data.current.weather_code,
  };
}
