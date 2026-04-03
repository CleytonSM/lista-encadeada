import React, { useState } from 'react';
import { Plus } from 'lucide-react';

export default function AddSongForm({ onAdd, listSize }) {
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    album: '',
    duration: '',
    genre: '',
    year: '',
    position: 'end',
    index: 0
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.artist) return;
    
    // Generate random cover color
    const colors = ['#22d3ee', '#a78bfa', '#f472b6', '#fbbf24', '#34d399', '#f87171', '#818cf8'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    const newSong = {
      id: Date.now().toString(),
      title: formData.title,
      artist: formData.artist,
      album: formData.album || 'Unknown Album',
      duration: formData.duration || '3:00',
      genre: formData.genre || 'Unknown',
      year: formData.year || new Date().getFullYear(),
      coverColor: randomColor
    };

    onAdd(newSong, formData.position, formData.index);
    
    setFormData({
      title: '',
      artist: '',
      album: '',
      duration: '',
      genre: '',
      year: '',
      position: 'end',
      index: 0
    });
  };

  return (
    <div className="bg-surface rounded-xl p-5 border border-white/10 shadow-lg group hover:border-primary/30 transition-colors">
      <h2 className="text-lg font-semibold mb-4 text-white">Adicionar nova faixa</h2>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 text-sm">
        <input 
          required 
          name="title" 
          value={formData.title} 
          onChange={handleChange} 
          placeholder="Título da Música *"
          className="bg-background border border-white/10 rounded-lg p-2.5 outline-none focus:border-primary transition-colors text-white placeholder-gray-500" 
        />
        <input 
          required 
          name="artist" 
          value={formData.artist} 
          onChange={handleChange} 
          placeholder="Artista *"
          className="bg-background border border-white/10 rounded-lg p-2.5 outline-none focus:border-primary transition-colors text-white placeholder-gray-500" 
        />
        
        <div className="grid grid-cols-2 gap-3">
          <input 
            name="album" 
            value={formData.album} 
            onChange={handleChange} 
            placeholder="Álbum"
            className="bg-background border border-white/10 rounded-lg p-2.5 outline-none focus:border-primary transition-colors text-white placeholder-gray-500" 
          />
          <input 
            name="duration" 
            value={formData.duration} 
            onChange={handleChange} 
            placeholder="Duração (mm:ss)"
            pattern="[0-9]{1,2}:[0-9]{2}"
            className="bg-background border border-white/10 rounded-lg p-2.5 outline-none focus:border-primary transition-colors text-white placeholder-gray-500" 
          />
        </div>

        <div className="border-t border-white/10 my-1"></div>
        <label className="text-xs text-gray-400 font-mono">Modo de Inserção</label>
        
        <div className="flex gap-2">
          <select 
            name="position" 
            value={formData.position} 
            onChange={handleChange}
            className="flex-1 bg-background border border-white/10 rounded-lg p-2.5 outline-none focus:border-primary transition-colors text-white cursor-pointer hover:border-white/30"
          >
            <option value="end">Inserir no Final (Append)</option>
            <option value="start">Inserir no Início (Prepend)</option>
            <option value="index">Inserir na Posição</option>
          </select>
          
          {formData.position === 'index' && (
            <input 
              type="number" 
              name="index" 
              min="0" 
              max={listSize} 
              value={formData.index} 
              onChange={handleChange} 
              className="w-16 bg-background border border-white/10 rounded-lg p-2.5 outline-none focus:border-primary transition-colors text-center text-white" 
            />
          )}
        </div>

        <button 
          type="submit" 
          className="mt-2 w-full bg-primary hover:bg-primary-hover text-black font-semibold rounded-lg p-3 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:shadow-[0_0_25px_rgba(34,211,238,0.5)]"
        >
          <Plus size={18} />
          Adicionar à Playlist
        </button>
      </form>
    </div>
  );
}
