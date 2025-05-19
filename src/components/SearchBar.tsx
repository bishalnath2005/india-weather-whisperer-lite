
import React, { useState, useEffect } from 'react';
import { City } from '../types/weather';
import { searchCities } from '../utils/weatherApi';
import { Input } from './ui/input';
import { Search } from 'lucide-react';
import { toast } from "@/hooks/use-toast";

interface SearchBarProps {
  onCitySelect: (city: City) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onCitySelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // Handle debounced search query
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => {
      clearTimeout(timerId);
    };
  }, [query]);

  // Auto-search when debounced query changes
  useEffect(() => {
    if (debouncedQuery) {
      performSearch(debouncedQuery);
    }
  }, [debouncedQuery]);

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    try {
      const cities = await searchCities(searchQuery);
      setResults(cities);
      setShowResults(cities.length > 0);
    } catch (error) {
      console.error('Error searching cities:', error);
      toast({
        title: "Search Error",
        description: "Failed to search cities. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearch = async (event: React.FormEvent) => {
    event.preventDefault();
    performSearch(query);
  };

  const handleCityClick = (city: City) => {
    onCitySelect(city);
    setQuery(city.name);
    setShowResults(false);
  };

  // Close results when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setShowResults(false);
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative w-full max-w-md" onClick={(e) => e.stopPropagation()}>
      <form onSubmit={handleSearch} className="flex">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <Input
            type="text"
            placeholder="Search for a city in India..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => results.length > 0 && setShowResults(true)}
            className="pl-10 w-full"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-700 text-white px-4 py-2 rounded-r-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-300 ml-[-1px]"
        >
          {isSearching ? (
            <div className="w-5 h-5 border-t-2 border-b-2 border-white rounded-full animate-spin"></div>
          ) : (
            'Search'
          )}
        </button>
      </form>

      {showResults && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-md shadow-lg z-10 max-h-60 overflow-y-auto">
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

      {showResults && results.length === 0 && query.trim() !== '' && !isSearching && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-md shadow-lg z-10">
          <p className="px-4 py-2 text-gray-500">No cities found</p>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
