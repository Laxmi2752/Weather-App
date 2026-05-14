import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [city, setCity] = useState("");

  const [weather, setWeather] = useState(null);

  const [error, setError] = useState("");

  const API_KEY = "a77ee5f2e73adb0f5f3f76f490904b04";

  async function getWeather() {

    if (city === "") return;

    try {

      setError("");

      const response = await axios.get(

        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

      );

      setWeather(response.data);

    } catch {

      setWeather(null);

      setError("City not found");

    }
  }

  return (

    <div className="app">

      <h1>🌦 Weather App</h1>

      <div className="search-box">

        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) =>
            setCity(e.target.value)
          }
        />

        <button onClick={getWeather}>
          Search
        </button>

      </div>

      {error && <p>{error}</p>}

      {weather && (

        <div className="card">

          <h2>{weather.name}</h2>

          <h1>
            {Math.round(weather.main.temp)}°C
          </h1>

          <p>
            {weather.weather[0].main}
          </p>

          <p>
            Humidity: {weather.main.humidity}%
          </p>

          <p>
            Wind Speed: {weather.wind.speed} km/h
          </p>

        </div>

      )}

    </div>
  );
}

export default App;