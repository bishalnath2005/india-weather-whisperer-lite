
import React from 'react';
import { City } from '../types/weather';
import { getWeatherIcon, getWeatherDescription, getTemperature } from '../utils/weatherUtils';

interface WeatherCardProps {
  city: City;
  compact?: boolean;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ city, compact = false }) => {
  // In a real app, this would be fetched from an API
  const weatherData = {
    temp: getTemperature(city.name),
    condition: getWeatherDescription(city.name),
    humidity: Math.floor(Math.random() * 40) + 40, // Random between 40-80%
    windSpeed: Math.floor(Math.random() * 20) + 5, // Random between 5-25 km/h
  };

  const weatherIcon = getWeatherIcon(weatherData.condition);
  const bgColor = getBackgroundColor(weatherData.condition);

  if (compact) {
    return (
      <div className={`${bgColor} p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200`}>
        <h3 className="text-lg font-medium text-white">{city.name}</h3>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-white">{weatherData.temp}°C</span>
          <div className="text-3xl">{weatherIcon}</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${bgColor} p-6 rounded-lg shadow-lg`}>
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">{city.name}</h2>
          <p className="text-xl text-white opacity-90">{weatherData.condition}</p>
          <p className="text-5xl font-bold text-white mt-4">{weatherData.temp}°C</p>
        </div>
        <div className="mt-4 md:mt-0 text-8xl">{weatherIcon}</div>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-white bg-opacity-20 p-3 rounded-lg">
          <p className="text-sm text-white opacity-80">Humidity</p>
          <p className="text-xl font-semibold text-white">{weatherData.humidity}%</p>
        </div>
        <div className="bg-white bg-opacity-20 p-3 rounded-lg">
          <p className="text-sm text-white opacity-80">Wind Speed</p>
          <p className="text-xl font-semibold text-white">{weatherData.windSpeed} km/h</p>
        </div>
      </div>
    </div>
  );
};

// Helper function to determine background color based on weather condition
const getBackgroundColor = (condition: string) => {
  const lowerCondition = condition.toLowerCase();
  if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle')) {
    return 'bg-blue-600';
  } else if (lowerCondition.includes('cloud')) {
    return 'bg-gray-500';
  } else if (lowerCondition.includes('clear') || lowerCondition.includes('sunny')) {
    return 'bg-yellow-500';
  } else if (lowerCondition.includes('thunder') || lowerCondition.includes('storm')) {
    return 'bg-purple-700';
  } else if (lowerCondition.includes('snow') || lowerCondition.includes('sleet')) {
    return 'bg-blue-300';
  } else if (lowerCondition.includes('fog') || lowerCondition.includes('mist')) {
    return 'bg-gray-400';
  } else {
    return 'bg-blue-500'; // Default
  }
};

export default WeatherCard;
