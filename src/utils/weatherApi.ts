
import { City } from '../types/weather';

// This file would normally contain actual API calls to a weather service
// For this demo, we're simulating API responses with static data

// Mock data of Indian cities
const INDIAN_CITIES: City[] = [
  { id: 'mumbai', name: 'Mumbai' },
  { id: 'delhi', name: 'Delhi' },
  { id: 'bangalore', name: 'Bangalore' },
  { id: 'hyderabad', name: 'Hyderabad' },
  { id: 'chennai', name: 'Chennai' },
  { id: 'kolkata', name: 'Kolkata' },
  { id: 'pune', name: 'Pune' },
  { id: 'ahmedabad', name: 'Ahmedabad' },
  { id: 'jaipur', name: 'Jaipur' },
  { id: 'lucknow', name: 'Lucknow' },
  { id: 'kochi', name: 'Kochi' },
  { id: 'chandigarh', name: 'Chandigarh' },
  { id: 'coimbatore', name: 'Coimbatore' },
  { id: 'goa', name: 'Goa' },
  { id: 'shimla', name: 'Shimla' },
  { id: 'varanasi', name: 'Varanasi' },
  { id: 'srinagar', name: 'Srinagar' },
  { id: 'bhopal', name: 'Bhopal' },
  { id: 'indore', name: 'Indore' },
  { id: 'dehradun', name: 'Dehradun' },
];

// Simulate API call to search for cities
export const searchCities = async (query: string): Promise<City[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Filter cities based on query
  const filteredCities = INDIAN_CITIES.filter(city => 
    city.name.toLowerCase().includes(query.toLowerCase())
  );
  
  return filteredCities;
};

// Simulate API call to fetch weather data for a city
export const fetchWeatherData = async (cityId: string) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 700));
  
  // In a real app, this would be an API call to get actual weather data
  // For now, we'll return mock data with simulated Python prediction
  
  return {
    // The actual weather data would come from the API
    // This is where the Python backend would integrate
    temperature: 28 + Math.floor(Math.random() * 10),
    condition: getRandomCondition(),
    humidity: 40 + Math.floor(Math.random() * 40),
    windSpeed: 5 + Math.floor(Math.random() * 15),
  };
};

// Helper function to get random weather condition
const getRandomCondition = () => {
  const conditions = [
    'Sunny', 'Partly Cloudy', 'Cloudy', 
    'Light Rain', 'Heavy Rain', 'Thunderstorm',
    'Clear', 'Fog', 'Haze'
  ];
  
  return conditions[Math.floor(Math.random() * conditions.length)];
};
