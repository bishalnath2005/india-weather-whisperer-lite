
import { useState, useEffect } from 'react';
import WeatherCard from '../components/WeatherCard';
import SearchBar from '../components/SearchBar';
import WeatherForecast from '../components/WeatherForecast';
import { fetchWeatherData } from '../utils/weatherApi';
import { City } from '../types/weather';
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [popularCities, setPopularCities] = useState<City[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const defaultCities = [
    { name: 'Mumbai', id: 'mumbai' },
    { name: 'Delhi', id: 'delhi' },
    { name: 'Bangalore', id: 'bangalore' },
    { name: 'Chennai', id: 'chennai' },
    { name: 'Kolkata', id: 'kolkata' },
  ];

  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      try {
        // In a real app, we would fetch this data from the API
        // For demo purposes, we're setting mock data
        setPopularCities(defaultCities);
        setSelectedCity(defaultCities[0]);
      } catch (err) {
        setError('Failed to load initial weather data. Please try again later.');
        console.error('Error loading initial data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();
  }, []);

  const handleCitySelect = (city: City) => {
    setSelectedCity(city);
    toast({
      title: "City Updated",
      description: `Weather information updated for ${city.name}`,
      duration: 3000,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-blue-50">
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <h1 className="text-3xl font-bold mb-4 md:mb-0">
            Weather India <span className="text-yellow-300">☀️</span>
          </h1>
          <SearchBar onCitySelect={handleCitySelect} />
        </div>
      </header>

      <main className="container mx-auto p-4">
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : error ? (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">Error! </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        ) : (
          <>
            {selectedCity && (
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-800">Current Weather</h2>
                <WeatherCard city={selectedCity} />
              </div>
            )}

            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">Forecast</h2>
              {selectedCity && <WeatherForecast city={selectedCity} />}
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">Popular Cities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {popularCities.map(city => (
                  <div 
                    key={city.id} 
                    className="cursor-pointer"
                    onClick={() => handleCitySelect(city)}
                  >
                    <WeatherCard city={city} compact />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </main>

      <footer className="bg-blue-800 text-white p-6 mt-12">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-semibold">Weather India</h3>
              <p className="text-blue-200">Simple weather predictions for Indian cities</p>
            </div>
            <div>
              <p className="text-blue-200">Powered by weather prediction algorithms</p>
              <p className="text-blue-200">© {new Date().getFullYear()} Weather India</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
