const apiKey = "ea7c2a0d7d61467195c25456262403";

// Load last searched city
window.onload = () => {
    const lastCity = localStorage.getItem("city");
    if (lastCity) {
        getWeather(lastCity);
    }
};

async function getWeather(cityInput) {
    const city = cityInput || document.getElementById("city").value;

    if (!city) {
        showError("Please enter a city name");
        return;
    }

    showLoader(true);
    showError("");

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            showError("City not found");
            showLoader(false);
            return;
        }

        // Save city
        localStorage.setItem("city", city);

        document.getElementById("location").innerText =
            `${data.location.name}, ${data.location.country}`;

        document.getElementById("date").innerText =
            new Date(data.location.localtime).toLocaleString();

        document.getElementById("temp").innerText =
            `🌡 ${data.current.temp_c}°C`;

        document.getElementById("condition").innerText =
            `☁ ${data.current.condition.text}`;

        document.getElementById("humidity").innerText =
            `💧 Humidity: ${data.current.humidity}%`;

        document.getElementById("wind").innerText =
            `🌬 Wind: ${data.current.wind_kph} kph`;

        document.getElementById("icon").src =
            "https:" + data.current.condition.icon;

    } catch (error) {
        showError("Something went wrong!");
    }

    showLoader(false);
}

//  Get current location
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;
            getWeather(`${lat},${lon}`);
        });
    } else {
        showError("Geolocation not supported");
    }
}

//  Dark mode
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

// Loader
function showLoader(show) {
    document.getElementById("loader").style.display = show ? "block" : "none";
}

// Error message
function showError(msg) {
    document.getElementById("error").innerText = msg;
}