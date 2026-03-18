import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import ChartSection from "../components/ChartSection";
import MapSection from "../components/MapSection";
import { fetchWeather, fetchForecast } from "../services/api";
import { calculateRisk } from "../utils/riskCalculator";

export default function Dashboard() {
  const [city, setCity] = useState("Mumbai");
  const [data, setData] = useState(null);
  const [forecast, setForecast] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const weatherData = await fetchWeather(city);
        setData(weatherData);

        const forecastData = await fetchForecast(city);
        setForecast(forecastData);
      } catch (err) {
        console.error(err);
      }
    };

    loadData();
  }, [city]);

  const temp = data?.main?.temp;
  const wind = data?.wind?.speed;
  const condition = data?.weather?.[0]?.main;
  const risk = wind ? calculateRisk(wind, temp) : null;

  const lat = data?.coord?.lat;
  const lon = data?.coord?.lon;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <Navbar />

      <SearchBar setCity={setCity} />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <WeatherCard title="Temperature" value={temp !== undefined ? `${temp}°C` : "Loading..."} />
        <WeatherCard title="Wind Speed" value={wind !== undefined ? `${wind} m/s` : "Loading..."} />
        <WeatherCard title="Condition" value={condition || "Loading..."} />
        <WeatherCard
          title="Risk Level"
          value={
            risk
              ? risk === "HIGH"
                ? "HIGH ⚠️"
                : risk === "MEDIUM"
                ? "MEDIUM 🟡"
                : "LOW 🟢"
              : "Loading..."
          }
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ChartSection forecast={forecast} key={city} />
        <MapSection lat={lat} lon={lon} />
      </div>
    </div>
  );
}