import React, { useState, useRef } from "react";
import "./Weather.css";
import search_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";
import humidity_icon from "../assets/humidity.png";
import precipitation_icon from "../assets/precipitation.png";
import visibility_icon from "../assets/visibility.png";

const API_KEY = "9de8a9aea75641852681f3f631e93c64";

const Weather = () => {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(null);

  const allIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "03d": cloud_icon,
    "03n": cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  };

  const search = async (city) => {
    if (!city) {
      alert("Enter city name");
      return;
    }

    try {
      // Step 1: get coordinates
      const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`;
      const geoRes = await fetch(geoUrl);
      const geoData = await geoRes.json();

      if (!geoData.length) {
        alert("City not found");
        return;
      }

      const { lat, lon, name } = geoData[0];

      // Step 2: fetch weather data
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
      const response = await fetch(weatherUrl);
      const data = await response.json();

      const icon = allIcons[data.weather[0].icon] || clear_icon;

      setWeatherData({
        temperature: Math.floor(data.main.temp),
        location: name,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        visibility: (data.visibility / 1000).toFixed(1),
        precipitation:
          data.rain?.["1h"] || data.snow?.["1h"]
            ? (data.rain?.["1h"] || data.snow?.["1h"]) + " mm"
            : "0 mm",
        icon,
      });
    } catch (error) {
      console.error("Error fetching weather data:", error);
      alert("Something went wrong. Try again.");
    }
  };

  const resetSearch = () => {
    setWeatherData(null);
    inputRef.current.value = "";
  };

  return (
    <div className={`weather ${weatherData ? "expanded" : "collapsed"}`}>
      {/* SEARCH BAR */}
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder="Enter city name..." />
        <img
          src={search_icon}
          alt="search"
          onClick={() => search(inputRef.current.value)}
        />
      </div>

      {/* WEATHER CARD */}
      {weatherData && (
        <div className="weather-card">
          <img src={weatherData.icon} alt="weather" className="weather-icon" />
          <p className="temperature">{weatherData.temperature}°c</p>
          <p className="location">{weatherData.location}</p>

          <div className="weather-data">
            <div className="col">
              <img src={humidity_icon} alt="humidity" />
              <p>{weatherData.humidity}%</p>
              <span>Humidity</span>
            </div>
            <div className="col">
              <img src={wind_icon} alt="wind" />
              <p>{weatherData.windSpeed} km/h</p>
              <span>Wind Speed</span>
            </div>
            <div className="col">
              <img src={visibility_icon} alt="visibility" />
              <p>{weatherData.visibility} km</p>
              <span>Visibility</span>
            </div>
            <div className="col">
              <img src={precipitation_icon} alt="precipitation" />
              <p>{weatherData.precipitation}</p>
              <span>Precipitation</span>
            </div>
          </div>

          <button className="new-search-btn" onClick={resetSearch}>
            New Search
          </button>
        </div>
      )}
    </div>
  );
};

export default Weather;
