const apiKey = "ccad77caf0e7565461e9b536e6849c55";

const whetData = document.querySelector(".wheather-data");
const cityName = document.querySelector("#city-name");
const formLe = document.querySelector("#weather-form");
const iconImg = document.querySelector(".icon");
const detailsContainer = document.querySelector(".details");
const unitToggle = document.querySelector("#unit-toggle");

let currentUnit = "C"; // "C" or "F"
let lastData = null;   // cache last fetched data so toggle doesn't need a new API call

// Map OpenWeatherMap condition codes to reliable local icons (emoji-based SVG-free, always renders)
const weatherIcons = {
  "01d": "☀️", "01n": "🌙",
  "02d": "⛅", "02n": "☁️",
  "03d": "☁️", "03n": "☁️",
  "04d": "☁️", "04n": "☁️",
  "09d": "🌧️", "09n": "🌧️",
  "10d": "🌦️", "10n": "🌧️",
  "11d": "⛈️", "11n": "⛈️",
  "13d": "❄️", "13n": "❄️",
  "50d": "🌫️", "50n": "🌫️",
};

formLe.addEventListener("submit", (e) => {
  e.preventDefault();
  const cityValue = cityName.value.trim();
  if (cityValue) getWeatherData(cityValue);
});

unitToggle.addEventListener("click", () => {
  if (!lastData) return; // nothing fetched yet
  currentUnit = currentUnit === "C" ? "F" : "C";
  unitToggle.textContent = currentUnit === "C" ? "°F" : "°C";
  renderWeather(lastData);
});

async function getWeatherData(cityValue) {
  try {
    whetData.querySelector(".desc").textContent = "Loading...";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityValue)}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    lastData = data;
    currentUnit = "C";
    unitToggle.textContent = "°F";
    renderWeather(data);
  } catch (err) {
    console.error("Error fetching weather data:", err);
    whetData.querySelector(".desc").textContent = "City not found ⚠️";
    whetData.querySelector(".temp").textContent = "";
    iconImg.innerHTML = "";
    detailsContainer.innerHTML = "";
  }
}

function celsiusToFahrenheit(c) {
  return Math.round((c * 9) / 5 + 32);
}

function renderWeather(data) {
  const tempC = data.main.temp;
  const feelsC = data.main.feels_like;
  const description = data.weather[0].description;
  const iconCode = data.weather[0].icon;

  const displayTemp = currentUnit === "C" ? Math.round(tempC) : celsiusToFahrenheit(tempC);
  const displayFeels = currentUnit === "C" ? Math.round(feelsC) : celsiusToFahrenheit(feelsC);
  const unitSymbol = currentUnit === "C" ? "°C" : "°F";

  whetData.querySelector(".temp").textContent = `${displayTemp}${unitSymbol}`;
  whetData.querySelector(".desc").textContent = description;

  // Reliable emoji-based icon, falls back to a generic cloud if code is unrecognized
  const emoji = weatherIcons[iconCode] || "🌡️";
  iconImg.innerHTML = `<span class="weather-emoji">${emoji}</span>`;

  const details = [
    `Feels like: ${displayFeels}${unitSymbol}`,
    `Humidity: ${data.main.humidity}%`,
    `Wind: ${data.wind.speed} m/s`,
  ];

  detailsContainer.innerHTML = details.map(detail => `<div>${detail}</div>`).join("");
}