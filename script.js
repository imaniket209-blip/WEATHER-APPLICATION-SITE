const apiKey = "2c13938bbc038431b3f7f23989c25b7e"; // OpenWeather API key yahan paste karo

async function getWeather() {
    const city = document.getElementById("city").value;
    const weatherDiv = document.getElementById("weather");
    const errorDiv = document.getElementById("error");

    if (city === "") return;

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
        document.getElementById("cityName").innerText = data.name;
        document.getElementById("humidity").innerText = data.main.humidity + "%";
        document.getElementById("wind").innerText = data.wind.speed + " km/h";

        const iconCode = data.weather[0].icon;
        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        weatherDiv.style.display = "block";
        errorDiv.style.display = "none";

    } catch (error) {
        weatherDiv.style.display = "none";
        errorDiv.style.display = "block";
    }
}