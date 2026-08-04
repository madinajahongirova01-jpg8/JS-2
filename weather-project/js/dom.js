
import { getCoordinates, getWeather, describeWeather } from './api.js';

export function initWeatherApp() {
  const input = document.querySelector('#cityInput');
  const searchBtn = document.querySelector('#searchBtn');

  const cityName = document.querySelector('#cityName');
  const tempEl = document.querySelector('#temperature');
  const descEl = document.querySelector('#description');
  const iconEl = document.querySelector('#weatherIcon');
  const windEl = document.querySelector('#wind');
  const dayEl = document.querySelector('#dayName');
  const dateEl = document.querySelector('#dateValue');
  const weatherContent = document.querySelector('#weatherContent');
  const notFound = document.querySelector('#notFound');
  const locationBox = document.querySelector('#locationBox');
  const dateBox = document.querySelector('#dateBox');

  showToday();

  searchBtn.onclick = () => {
    search();
  };

  input.onkeydown = (e) => {
    if (e.key === 'Enter') {
      search();
    }
  };

  async function search() {
    const city = input.value.trim();
    if (!city) return;

    try {
      const place = await getCoordinates(city);
      const weather = await getWeather(place.lat, place.lon);
      const info = describeWeather(weather.code);

      cityName.innerText = `${place.name}, ${place.country}`;
      tempEl.innerText = weather.temperature;
      descEl.innerText = info.text;
      iconEl.innerText = info.icon;
      windEl.innerText = `Бод: ${weather.wind} км/с`;

      weatherContent.style.display = 'block';
      locationBox.style.display = 'flex';
      dateBox.style.display = 'block';
      notFound.classList.remove('show');
    } catch (error) {
      weatherContent.style.display = 'none';
      locationBox.style.display = 'none';
      dateBox.style.display = 'none';
      notFound.classList.add('show');
    }
  }

  function showToday() {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const now = new Date();
    dayEl.innerText = days[now.getDay()];
    dateEl.innerText = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
  }
}
