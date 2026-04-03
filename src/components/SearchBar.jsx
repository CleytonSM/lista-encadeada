import React from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({ query, onSearch }) {
  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search size={18} className="text-gray-400 group-focus-within:text-primary transition-colors" />
      </div>
      <input
        type="text"
        placeholder="Buscar música ou artista..."
        value={query}
        onChange={(e) => onSearch(e.target.value)}
        className="w-full bg-surface border border-white/10 rounded-full pl-10 pr-4 py-2.5 outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-white placeholder-gray-500 shadow-sm"
      />
    </div>
  );
}
