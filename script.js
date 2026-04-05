const btn = document.getElementById("search-button");
const input = document.getElementById("search-input");


function fetchWeather() {
  const city = input.value.trim();
  if (!city) return;
  
const load = document.getElementById("load");
load.style.display = "block";

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=62ece3b928cfa78835a4b403a8458acf&units=metric`)
    .then(res => res.json())
    .then(data => {
        
      if (data.cod === 200) {
        load.style.display = "none";
       
        document.getElementById("weather-container").innerHTML = `
        <div class="weather-info">
    <h2 id="city-name">
        ${data.name} 
        <span class="country-tag">
            <i class="fa-solid fa-earth-europe"></i> ${data.sys.country}
        </span>
    </h2>

    <div class="main-temp">
        <i class="fa-solid fa-cloud-sun"></i> <h1>${Math.round(data.main.temp)}°C</h1>
        <p class="weather-desc">${data.weather[0].description}</p>
    </div>

    <div class="des">
        <div class="info-card">
            <i class="fa-solid fa-wind"></i>
            <span>Wind</span>
            <strong>${data.wind.speed} m/s</strong>
        </div>
        <div class="info-card">
            <i class="fa-solid fa-droplet"></i>
            <span>Humidity</span>
            <strong>${data.main.humidity}%</strong>
        </div>
        <div class="info-card">
            <i class="fa-solid fa-temperature-half"></i>
            <span>Feels Like</span>
            <strong>${Math.round(data.main.feels_like)}°C</strong>
        </div>
        <div class="info-card">
            <i class="fa-solid fa-gauge-high"></i>
            <span>Pressure</span>
            <strong>${data.main.pressure} hPa</strong>
        </div>
    </div>
</div>
        `;
       
       
      } else {
        load.style.display = "none";
        document.getElementById("weather-container").innerHTML = `
          <div class="weather-info">
            <h2>City not found</h2>
          </div>
        `;
      }
       
    })
    .catch(error => {
      console.error('Error fetching weather data:', error);
      load.style.display = "none";
      document.getElementById("weather-container").innerHTML = `
        <div class="weather-info">
          <h2>Error fetching data</h2>
        </div>
      `;
    });
}

btn.addEventListener("click", () => {
  fetchWeather();
  input.value = "";
});
input.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    fetchWeather();
    input.value = "";
  }
});
