const API_KEY = '6af254087d0244ea86e163520261912';
const CITY = 'Madrid';
const API_URL = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${CITY}&aqi=no&lang=es`;

// Elementos del HTML que vamos a usar
const locationEl = document.getElementById('weather-location');
const conditionEl = document.getElementById('weather-condition');
const iconEl = document.getElementById('weather-icon');
const tempEl = document.getElementById('weather-temp');
const precipEl = document.getElementById('weather-precip');
const humidityEl = document.getElementById('weather-humidity');
const windEl = document.getElementById('weather-wind');
const forecastEl = document.getElementById('weather-forecast');
const weatherErrorEl = document.getElementById('weather-error');

const renderCurrent = (data) => {
  locationEl.textContent = `${data.location.name}, ${data.location.country}`;
  conditionEl.textContent = data.current.condition.text;
  iconEl.src = `https:${data.current.condition.icon}`;
  iconEl.alt = data.current.condition.text;
  tempEl.textContent = `${data.current.temp_c} °C`;
  precipEl.textContent = `${data.current.precip_mm} mm`;
  humidityEl.textContent = `${data.current.humidity} %`;
  windEl.textContent = `${data.current.wind_kph} km/h`;
};

// Recibe el array con las 24 horas del día y crea una tarjeta por cada hora
// Vaciar la lista, recorrer el array con forEach y, por cada elemento, crear un <li> con sus partes y meterlo en la lista
const renderForecast = (hours) => {
  forecastEl.innerHTML = '';

  hours.forEach((hour) => {
    const item = document.createElement('li');
    item.classList.add('weather__hour');

    // hour.time viene como "2026-12-22 14:00": nos quedamos con la parte de la hora
    // split(' ') corta el texto por el espacio, y [1] coge el segundo trozo (la hora)
    const time = document.createElement('span');
    time.classList.add('weather__hour-time');
    time.textContent = hour.time.split(' ')[1];

    const icon = document.createElement('img');
    icon.classList.add('weather__hour-icon');
    icon.src = `https:${hour.condition.icon}`;
    icon.alt = hour.condition.text;

    const temp = document.createElement('span');
    temp.classList.add('weather__hour-temp');
    temp.textContent = `${hour.temp_c} °C`;

    item.appendChild(time);
    item.appendChild(icon);
    item.appendChild(temp);
    forecastEl.appendChild(item);
  });
};

const getWeather = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Error ${response.status}`);
    }
    const data = await response.json();
    renderCurrent(data);
    renderForecast(data.forecast.forecastday[0].hour);
  } catch (error) {
    locationEl.textContent = 'El tiempo';
    weatherErrorEl.textContent =
      'No se ha podido cargar el tiempo. Inténtalo más tarde';
    console.log(error);
  }
};

getWeather();
