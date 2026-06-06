import React from 'react';
import { Search } from 'lucide-react';

export default function FiltresTri({ genres, selectedGenre, setSelectedGenre, searchQuery, setSearchQuery, placeholder }) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 mb-6 bg-gray-800/40 p-4 rounded-xl border border-gray-800">
      <div className="w-full sm:w-auto">
        <select 
          className="bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-emerald-500 w-full"
          value={selectedGenre} 
          onChange={(e) => setSelectedGenre(e.target.value)}
        >
          {genres.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>
      
      <div className="flex bg-gray-900 rounded-xl px-3 py-2 items-center gap-2 border border-gray-700 w-full sm:w-72 focus-within:border-emerald-500 transition">
        <Search size={16} className="text-gray-400" />
        <input 
          type="text" 
          placeholder={placeholder || "Rechercher..."} 
          className="bg-transparent border-none outline-none text-sm w-full text-white" 
          value={searchQuery} 
          onChange={(e) => setSearchQuery(e.target.value)} 
        />
      </div>
    </div>
  );
}