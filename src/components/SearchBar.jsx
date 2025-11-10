import React from 'react';

const SearchBar = ({ searchQuery, setSearchQuery, placeholder }) => {
  return (
    <div className="mb-8 max-w-2xl mx-auto">
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={placeholder || "Search by name, year, type..."}
          className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border border-indigo-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-300"
        />
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-indigo-400">
          🔍
        </div>
      </div>
      {searchQuery && (
        <p className="mt-2 text-sm text-gray-400 text-center">
          Press <kbd className="px-2 py-1 bg-white/10 rounded border border-white/20">Esc</kbd> to clear search
        </p>
      )}
    </div>
  );
};

export default SearchBar;
