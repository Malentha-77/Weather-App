const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");

const errorMessage = document.getElementById("errorMessage");

searchButton.addEventListener("click", searchWeather);

async function searchWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        errorMessage.textContent = "Please enter a city name.";
        return;
    }

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!data.results) {
            errorMessage.textContent = "City not found.";
            return;
        }

        const location = data.results[0];

        console.log(location);

        const latitude = location.latitude;
        const longitude = location.longitude;

        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`;

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        cityName.textContent = location.name;
        temperature.textContent = `Temperature: ${current.temperature_2m}°C`;
        description.textContent = `Feels like: ${current.apparent_temperature}°C`;
        humidity.textContent = `Humidity: ${current.relative_humidity_2m}%`;
        windSpeed.textContent = `Wind speed: ${current.wind_speed_10m} km/h`;

    } catch (error) {
        errorMessage.textContent = "Something went wrong. Please try again.";
    }
}