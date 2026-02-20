function getWeather() {
  let city = document.getElementById("city").value;
  let apiKey = "d2407df4dd884befd3901e176299b95d";
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  fetch(url)
    .then(response => response.json())
    .then(data => {
      document.getElementById("weatherResult").innerHTML = `
        <p>🌍 City: ${data.name}</p>
        <p>🌡 Temperature: ${data.main.temp} °C</p>
        <p>☁ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
      `;
    })
    .catch(error => {
      document.getElementById("weatherResult").innerHTML = "❌ City not found";
    });
}