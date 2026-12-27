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

    } catch (error) {
        errorMessage.textContent = "Something went wrong. Please try again.";
    }
}