import React, { useState } from 'react';
import SongCard from './SongCard';
import { AlertCircle } from 'lucide-react';

export default function PlaylistView({ playlist, onRemove, onMove, listSize, currentPlaying, setCurrentPlaying }) {
  const [draggedIndex, setDraggedIndex] = useState(null);

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    if (draggedIndex === null) return;
    if (draggedIndex !== targetIndex) {
      onMove(draggedIndex, targetIndex);
    }
    setDraggedIndex(null);
  };

  if (playlist.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-gray-500 border border-dashed border-white/10 rounded-xl bg-surface/30">
        <AlertCircle size={48} className="mb-4 text-gray-600" />
        <h3 className="text-xl font-semibold text-gray-400 mb-2">Sua playlist está vazia</h3>
        <p className="text-sm">Adicione algumas faixas usando o formulário ao lado.</p>
        <p className="text-xs font-mono mt-4 text-gray-600">// listRef.current.head === null</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 relative pb-20">
      <div className="flex items-center gap-4 px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 border-b border-white/5">
        <div className="w-8 text-center">#</div>
        <div className="w-12">Capa</div>
        <div className="flex-1">Título</div>
        <div className="hidden md:block w-32">Álbum</div>
        <div className="w-16 text-right">Dur</div>
        <div className="w-[120px] text-center">Ações</div>
      </div>

      <div className="absolute left-8 top-12 bottom-20 w-0.5 bg-white/5 -z-10 border-l border-dashed border-white/10"></div>

      {playlist.map((song) => (
        <SongCard 
          key={song.id} 
          song={song} 
          onRemove={onRemove}
          onMove={onMove}
          listSize={listSize}
          isMatch={song.isMatch}
          isPlaying={currentPlaying === song.originalIndex}
          onPlay={() => setCurrentPlaying(currentPlaying === song.originalIndex ? -1 : song.originalIndex)}
          onDragStart={(e) => handleDragStart(e, song.originalIndex)}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, song.originalIndex)}
          isDragged={draggedIndex === song.originalIndex}
        />
      ))}
      
      <div className="mt-8 flex items-center justify-center text-sm font-mono text-gray-600 gap-3 border border-white/5 rounded-full px-6 py-2 bg-surface/30 w-max mx-auto shadow-sm">
        <span className="text-purple-400">tail</span>
        <span className="text-gray-500">.next</span>
        <span className="text-primary/50">===</span>
        <span className="text-pink-400">null</span>
      </div>
    </div>
  );
}
