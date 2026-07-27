
const apiKey = "ccad77caf0e7565461e9b536e6849c55";

const whetData = document.querySelector(".wheather-data");
const cityName = document.querySelector("#city-name");
const formLe = document.querySelector("#weather-form");
const iconImg = document.querySelector(".icon");
const detailsContainer = document.querySelector(".details");

formLe.addEventListener("submit", (e) => {
  e.preventDefault();
  const cityValue = cityName.value.trim();
  
    getWeatherData(cityValue);
  
});

async function getWeatherData(cityValue) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("net work response not working")
      
    }

    const data = await response.json();

    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;

    const details = [
      `Feels like: ${Math.round(data.main.feels_like)}°C`,
      `Humidity: ${data.main.humidity}%`,
      `Wind: ${data.wind.speed} m/s`,
    ];

    whetData.querySelector(".temp").textContent = `${temperature}°C`;
    whetData.querySelector(".desc").textContent = description;

    iconImg.innerHTML = `<img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather Icon">`;

    detailsContainer.innerHTML = details.map(detail => `<div>${detail}</div>`).join("");
  } catch (err) {
    console.error("Error fetching weather data:", err);
    whetData.querySelector(".desc").textContent = "Error fetching data ⚠️";
  }
}
