
import React from 'react';
import { FilterState } from '../types';
import { PROPERTY_TYPES, CITIES } from '../constants';

interface FilterBarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, setFilters }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: name === 'minPrice' || name === 'maxPrice' ? Number(value) : value
    }));
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 -mt-16 relative z-10 max-w-6xl mx-auto border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Search Input */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Search Destinations</label>
          <div className="relative">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-indigo-400"></i>
            <input
              type="text"
              name="search"
              placeholder="e.g. Goa, Sea View..."
              className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
              value={filters.search}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* City Filter */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Location</label>
          <div className="relative">
            <i className="fas fa-map-marker-alt absolute left-3 top-1/2 -translate-y-1/2 text-indigo-400 pointer-events-none z-10"></i>
            <select
              name="city"
              className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 outline-none transition-all appearance-none cursor-pointer"
              value={filters.city}
              onChange={handleChange}
            >
              <option value="">Pan India</option>
              {CITIES.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Type Filter */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Stay Type</label>
          <div className="relative">
            <i className="fas fa-building absolute left-3 top-1/2 -translate-y-1/2 text-indigo-400 pointer-events-none z-10"></i>
            <select
              name="propertyType"
              className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 outline-none transition-all appearance-none cursor-pointer"
              value={filters.propertyType}
              onChange={handleChange}
            >
              <option value="">All Collections</option>
              {PROPERTY_TYPES.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Price Range */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Budget (per night)</label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              name="maxPrice"
              min="5000"
              max="100000"
              step="5000"
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              value={filters.maxPrice}
              onChange={handleChange}
            />
            <span className="text-sm font-bold text-indigo-700 min-w-[85px]">₹{filters.maxPrice.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
