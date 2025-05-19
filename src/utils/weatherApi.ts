
import { City } from '../types/weather';

const API_KEY = ''; // Replace with your OpenWeatherMap API key

// List of popular Indian cities for search suggestions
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

// Search for cities using OpenWeatherMap API's geocoding
export const searchCities = async (query: string): Promise<City[]> => {
  if (!query.trim()) return [];
  
  try {
    // For demo, filter from predefined list first (for Indian cities focus)
    const filteredCities = INDIAN_CITIES.filter(city => 
      city.name.toLowerCase().includes(query.toLowerCase())
    );

    // If API key is provided, try to use real API
    if (API_KEY) {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)},IN&limit=5&appid=${API_KEY}`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch cities');
        }
        
        const data = await response.json();
        
        // Map API response to our City type
        return data.map((item: any) => ({
          id: `${item.lat},${item.lon}`,
          name: item.name + (item.state ? `, ${item.state}` : ''),
        }));
      } catch (error) {
        console.error('Error fetching from API, using fallback data:', error);
        return filteredCities;
      }
    }
    
    return filteredCities;
  } catch (error) {
    console.error('Error searching cities:', error);
    return [];
  }
};

// Fetch real weather data from OpenWeatherMap API
export const fetchWeatherData = async (cityId: string) => {
  try {
    // If API_KEY is empty, use mock data
    if (!API_KEY) {
      return getMockWeatherData(cityId);
    }
    
    // Check if cityId is a lat,lon pair (from API) or a city name (from our predefined list)
    let url;
    if (cityId.includes(',')) {
      // It's a lat,lon pair
      const [lat, lon] = cityId.split(',');
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
    } else {
      // It's a city name from our predefined list
      url = `https://api.openweathermap.org/data/2.5/weather?q=${cityId},IN&units=metric&appid=${API_KEY}`;
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }
    
    const data = await response.json();
    
    return {
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    // Fallback to mock data
    return getMockWeatherData(cityId);
  }
};

// Function to generate mock weather data when API key is not provided
const getMockWeatherData = (cityId: string) => {
  console.log('Using mock data for', cityId);
  
  // Find the actual city name if it's one of our predefined cities
  const city = INDIAN_CITIES.find(c => c.id === cityId)?.name || cityId;
  
  return {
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
