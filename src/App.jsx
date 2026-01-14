import React, { useState } from "react";
import "./App.css";
import searchIcon from "./assets/search.png";
import clearIcon from "./assets/clear.png";
import cloudsIcon from "./assets/clouds.png";
import drizzleIcon from "./assets/drizzle.png";
import humidityIcon from "./assets/humidity.png";
import mistIcon from "./assets/mist.png";
import rainIcon from "./assets/rain.png";
import snowIcon from "./assets/snow.png";
import windIcon from "./assets/wind.png";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(false);

  const apiKey = "46acfbf1368ad66fb901eab5ea85aa3f";
  const apiUrl =
    "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

  const checkWeather = async () => {
    if (!city) return;

    try {
      const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

      if (response.status === 404) {
        setError(true);
        setWeatherData(null);
      } else {
        const data = await response.json();

        let imagePath = clearIcon;
        if (data.weather[0].main === "Clouds") imagePath = cloudsIcon;
        else if (data.weather[0].main === "Clear") imagePath = clearIcon;
        else if (data.weather[0].main === "Rain") imagePath = rainIcon;
        else if (data.weather[0].main === "Drizzle") imagePath = drizzleIcon;
        else if (data.weather[0].main === "Mist") imagePath = mistIcon;
        else if (data.weather[0].main === "Snow") imagePath = snowIcon;

        setWeatherData({
          temp: Math.round(data.main.temp),
          city: data.name,
          humidity: data.main.humidity,
          wind: data.wind.speed,
          icon: imagePath,
        });
        setError(false);
      }
    } catch (err) {
      setError(true);
      setWeatherData(null);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") checkWeather();
  };

  return (
    <div
      className="
      w-[90%] max-w-[470px] 
      bg-[linear-gradient(135deg,#00feba,#5b548a)] 
      text-white 
      mx-auto 
      mt-10 md:mt-[100px] 
      rounded-[20px] 
      p-6 md:px-[35px] md:py-[40px] 
      text-center
    "
    >
      {/* Search Bar */}
      <div className="w-full flex items-center justify-between">
        <input
          type="text"
          placeholder="enter city name"
          spellCheck="false"
          className="
            border-0 outline-none 
            bg-[#ebfffc] text-[#555] 
            px-5 md:px-[25px] 
            py-[10px] 
            h-[50px] md:h-[60px] 
            rounded-[30px] 
            flex-1 
            mr-3 md:mr-[16px] 
            text-[16px] md:text-[18px]
          "
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={checkWeather}
          className="
            border-0 outline-none 
            bg-[#ebfffc] 
            rounded-[50%] 
            w-[50px] h-[50px] md:w-[60px] md:h-[60px] 
            cursor-pointer 
            flex items-center justify-center
            transition-transform active:scale-90
          "
        >
          <img src={searchIcon} alt="search" className="w-[14px] md:w-[16px]" />
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="text-left ml-[10px] text-[14px] mt-[10px] block text-red-300 font-medium">
          <p>Invalid city name</p>
        </div>
      )}

      {/* Weather Info */}
      {weatherData && (
        <div className="block">
          <img
            src={weatherData.icon}
            alt="weather"
            className="w-[120px] md:w-[170px] mt-[20px] md:mt-[30px] mx-auto"
          />

          <h1 className="text-[60px] md:text-[80px] font-[500] leading-none">
            {weatherData.temp}°c
          </h1>

          <h2 className="text-[35px] md:text-[45px] font-[400] mt-[-5px] md:mt-[-10px]">
            {weatherData.city}
          </h2>

          <div className="flex items-center justify-between px-2 md:px-[20px] mt-[30px] md:mt-[50px]">
            {/* Humidity Column */}
            <div className="flex items-center text-left">
              <img
                src={humidityIcon}
                alt="humidity"
                className="w-[30px] md:w-[40px] mr-[10px]"
              />
              <div>
                <p className="text-[24px] md:text-[28px] mt-[-4px] md:mt-[-6px]">
                  {weatherData.humidity}%
                </p>
                <p className="text-xs md:text-base">Humidity</p>
              </div>
            </div>

            {/* Wind Column */}
            <div className="flex items-center text-left">
              <img
                src={windIcon}
                alt="wind"
                className="w-[30px] md:w-[40px] mr-[10px]"
              />
              <div>
                <p className="text-[24px] md:text-[28px] mt-[-4px] md:mt-[-6px]">
                  {weatherData.wind} km/h
                </p>
                <p className="text-xs md:text-base">Wind Speed</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
