import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [input, setInput] = useState("");
  const [found, setFound] = useState("");

 
  const cityImages = {
    delhi:
      "https://upload.wikimedia.org/wikipedia/commons/3/35/Old_Delhi_city_skyline_from_Jama_Masjid%2C_Delhi%2C_India.jpg",
    mumbai:
      "https://images.unsplash.com/photo-1547019657-9b853b11cc27", 
    
  };

  async function weatherApp() {
    const API_KEY = "6b9bc59cba536a5bf53d4a9aafac0951";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    const result = await response.json();

    if (result.cod === 200) {
      setWeather(result);
      setFound("");
    } else {
      setWeather(null);
      setFound("City Not Found");
    }
  }

  
  const bgUrl =
    weather &&
    cityImages[weather.name.toLowerCase()] &&
    cityImages[weather.name.toLowerCase()];

  return (
    <div
      className="app-container"
      style={bgUrl ? { backgroundImage: `url(${bgUrl})` } : {}}
    >
      <h1 className="app-title">Weather App</h1>
      <div className="input-section">
        <label className="input-label" htmlFor="city">
          Enter City Name:
        </label>
        <input
          id="city"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          className="weather-input"
          placeholder="e.g., Delhi, Mumbai"
        />
        <button onClick={weatherApp} className="weather-button">
          Get Weather
        </button>
      </div>

      {weather && (
        <div className="weather-result">
          <h3 className="weather-city">🌍 {weather.name}</h3>
          <p className="weather-temp">
            🌡️ Temperature: {weather.main.temp} °C
          </p>
          <p className="weather-desc">
            ☁️ Condition: {weather.weather[0].description}
          </p>
          <p className="weather-humidity">
            💧 Humidity: {weather.main.humidity}%
          </p>
        </div>
      )}

      {found && <h2 className="error-text">{found}</h2>}
    </div>
  );
}

export default App;
