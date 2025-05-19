
import React, { useState } from 'react';
import { City } from '../types/weather';
import { searchCities } from '../utils/weatherApi';

interface SearchBarProps {
  onCitySelect: (city: City) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onCitySelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    try {
      // In a real app, we'd call an actual API
      const cities = await searchCities(query);
      setResults(cities);
      setShowResults(true);
    } catch (error) {
      console.error('Error searching cities:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleCityClick = (city: City) => {
    onCitySelect(city);
    setQuery(city.name);
    setShowResults(false);
  };

  return (
    <div className="relative w-full max-w-md">
      <form onSubmit={handleSearch} className="flex">
        <input
          type="text"
          placeholder="Search for a city in India..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setShowResults(true)}
          className="w-full px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <button
          type="submit"
          className="bg-blue-700 text-white px-4 py-2 rounded-r-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          {isSearching ? (
            <div className="w-5 h-5 border-t-2 border-b-2 border-white rounded-full animate-spin"></div>
          ) : (
            'Search'
          )}
        </button>
      </form>

      {showResults && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-md shadow-lg z-10">
          <ul>
            {results.map((city) => (
              <li
                key={city.id}
                className="px-4 py-2 hover:bg-blue-50 cursor-pointer"
                onClick={() => handleCityClick(city)}
              >
                {city.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
