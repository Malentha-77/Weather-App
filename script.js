const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");

const errorMessage = document.getElementById("errorMessage");

const weatherDisplay = document.getElementById("weatherDisplay");

searchButton.addEventListener("click", searchWeather);

cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchWeather();
    }
});

async function searchWeather() {

    const city = cityInput.value.trim();
    errorMessage.textContent = "";
    weatherDisplay.style.display = "none";

    if (city === "") {
        errorMessage.textContent = "Please enter a city name.";
        return;
    }

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Location could not be retrieved.");
        }
        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            errorMessage.textContent = "City not found. Please try another city.";
            weatherDisplay.style.display = "none";
            return;
        }

        const location = data.results[0];
        errorMessage.textContent = "";

        const latitude = location.latitude;
        const longitude = location.longitude;

        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`;

        const weatherResponse = await fetch(weatherURL);
        if (!weatherResponse.ok) {
            throw new Error("Weather data could not be retrieved.");
        }
        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        weatherDisplay.style.display = "block";
        cityName.textContent = location.name;
        temperature.textContent = `Temperature: ${current.temperature_2m}°C`;
        description.textContent = getWeatherDescription(current.weather_code);
        humidity.textContent = `Humidity: ${current.relative_humidity_2m}%`;
        windSpeed.textContent = `Wind speed: ${current.wind_speed_10m} km/h`;

    } catch (error) {
        errorMessage.textContent = "Something went wrong. Please try again.";
    }
}

function getWeatherDescription(code) {

    if (code === 0) return "Clear sky";

    if (code >= 1 && code <= 3) return "Cloudy";

    if (code >= 45 && code <= 48) return "Foggy";

    if (code >= 51 && code <= 67) return "Rain";

    if (code >= 71 && code <= 77) return "Snow";

    if (code >= 80 && code <= 82) return "Rain showers";

    if (code >= 95 && code <= 99) return "Thunderstorm";

    return "Unknown weather conditions";
}