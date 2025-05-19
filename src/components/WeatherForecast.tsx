
import React from 'react';
import { City } from '../types/weather';
import { getWeatherIcon, getWeatherDescription, getTemperature } from '../utils/weatherUtils';

interface WeatherForecastProps {
  city: City;
}

const WeatherForecast: React.FC<WeatherForecastProps> = ({ city }) => {
  // In a real app, this data would be fetched from an API
  const forecast = generateForecast(city.name);

  return (
    <div className="overflow-x-auto">
      <div className="flex space-x-4 py-4 min-w-max">
        {forecast.map((day, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-4 min-w-[150px]">
            <p className="text-sm font-semibold text-gray-600 mb-2">{day.date}</p>
            <div className="text-4xl mb-2">{getWeatherIcon(day.condition)}</div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-xl font-bold">{day.maxTemp}°</span>
              <span className="text-gray-500">{day.minTemp}°</span>
            </div>
            <p className="text-sm text-gray-600 mt-2">{day.condition}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Helper function to generate a 5-day weather forecast
const generateForecast = (cityName: string) => {
  const today = new Date();
  const forecast = [];

  for (let i = 1; i <= 5; i++) {
    const forecastDate = new Date(today);
    forecastDate.setDate(today.getDate() + i);
    
    const condition = getWeatherDescription(cityName, i);
    const baseTemp = getTemperature(cityName, i);
    
    forecast.push({
      date: forecastDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      condition: condition,
      maxTemp: Math.round(baseTemp + Math.random() * 2),
      minTemp: Math.round(baseTemp - Math.random() * 3),
    });
  }

  return forecast;
};

export default WeatherForecast;
