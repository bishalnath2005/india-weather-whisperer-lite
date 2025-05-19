
// This file contains utility functions for weather data

// Function to get weather icon based on condition
export const getWeatherIcon = (condition: string): string => {
  const lowerCondition = condition.toLowerCase();
  
  if (lowerCondition.includes('rain') && lowerCondition.includes('light')) {
    return '🌦️';
  } else if (lowerCondition.includes('rain')) {
    return '🌧️';
  } else if (lowerCondition.includes('thunder') || lowerCondition.includes('storm')) {
    return '⛈️';
  } else if (lowerCondition.includes('cloud') && lowerCondition.includes('part')) {
    return '⛅';
  } else if (lowerCondition.includes('cloud')) {
    return '☁️';
  } else if (lowerCondition.includes('clear') || lowerCondition.includes('sunny')) {
    return '☀️';
  } else if (lowerCondition.includes('snow')) {
    return '❄️';
  } else if (lowerCondition.includes('fog') || lowerCondition.includes('mist')) {
    return '🌫️';
  } else if (lowerCondition.includes('haze')) {
    return '🌫️';
  } else {
    return '🌤️'; // Default
  }
};

// Function to get temperature for a city (simulated based on city name for demo)
export const getTemperature = (cityName: string, daysFromNow = 0): number => {
  // This would normally come from an API with real forecast data
  // Here we're simulating temperature based on the city name's length and position
  // In a real app, this would be replaced by ML-based predictions from Python
  
  const baseTemp = 22; // Base temperature in Celsius
  const nameLength = cityName.length;
  const firstChar = cityName.charCodeAt(0);
  
  // Use the city name's characteristics to generate a "unique" but consistent temperature
  let temp = baseTemp + (nameLength % 10) + (firstChar % 15);
  
  // Add some variation based on the forecast day
  temp = temp + (daysFromNow * 0.5) - (daysFromNow * daysFromNow * 0.2);
  
  // Add some randomness to simulate natural variation
  temp = temp + (Math.random() * 2 - 1);
  
  return Math.round(temp);
};

// Function to get weather description for a city (simulated for demo)
export const getWeatherDescription = (cityName: string, daysFromNow = 0): string => {
  // In a real app, this would come from a weather API or ML model
  
  // Use the city name's characteristics to deterministically select a weather condition
  const nameSum = cityName.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const dayModifier = (daysFromNow * 7) % 100;
  const weatherSeed = (nameSum + dayModifier) % 100;
  
  if (weatherSeed < 15) {
    return 'Clear Sky';
  } else if (weatherSeed < 35) {
    return 'Sunny';
  } else if (weatherSeed < 50) {
    return 'Partly Cloudy';
  } else if (weatherSeed < 65) {
    return 'Cloudy';
  } else if (weatherSeed < 75) {
    return 'Light Rain';
  } else if (weatherSeed < 85) {
    return 'Rain';
  } else if (weatherSeed < 90) {
    return 'Thunderstorm';
  } else if (weatherSeed < 95) {
    return 'Foggy';
  } else {
    return 'Haze';
  }
};

// In a real app, the following function would make an API call to a Python backend
// that would run ML models to predict weather
export const getPythonWeatherPrediction = async (cityName: string, days: number) => {
  console.log(`[Simulated] Requesting Python ML prediction for ${cityName} for ${days} days`);
  
  // This is where the app would integrate with a Python backend
  // For the demo, we're simulating the response
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const forecast = [];
  
  for (let i = 0; i < days; i++) {
    forecast.push({
      day: i + 1,
      temperature: getTemperature(cityName, i + 1),
      condition: getWeatherDescription(cityName, i + 1),
      precipitation: Math.floor(Math.random() * 100),
      humidity: 40 + Math.floor(Math.random() * 40)
    });
  }
  
  return {
    city: cityName,
    forecast
  };
};
