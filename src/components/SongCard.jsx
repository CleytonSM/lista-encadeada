import React, { useState } from 'react';
import { Play, Pause, Trash2, ArrowUpDown, Music } from 'lucide-react';
import MoveModal from './MoveModal';

export default function SongCard({ song, onRemove, onMove, listSize, isMatch, isPlaying, onPlay, onDragStart, onDragOver, onDrop, isDragged }) {
  const [isMoveModalOpen, setIsMoveModalOpen] = useState(false);

  return (
    <>
      <div 
        draggable
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDrop={onDrop}
        className={`group flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg cursor-grab active:cursor-grabbing ${
          isDragged ? 'opacity-50 scale-95 border-primary/50' : ''
        } ${
          isPlaying 
            ? 'bg-surface/80 border-primary/50 shadow-[0_0_15px_rgba(34,211,238,0.15)]' 
            : isMatch === false 
              ? 'hidden' // hide totally if not matching
              : 'bg-surface/40 hover:bg-surface border-white/5 hover:border-white/10'
        }`}
      >
        <div className="w-8 flex items-center justify-center font-mono text-gray-500 text-sm group-hover:text-primary transition-colors">
          {isPlaying ? (
            <div className="relative flex items-center justify-center w-full h-full">
              <Music size={14} className="text-primary animate-pulse" />
              <div className="absolute inset-x-0 bottom-0 h-[2px] bg-primary animate-pulse"></div>
            </div>
          ) : (
            String(song.originalIndex).padStart(2, '0')
          )}
        </div>

        <div 
          className="w-12 h-12 rounded-lg flex items-center justify-center text-lg font-bold shadow-inner relative overflow-hidden group-hover:scale-105 transition-transform"
          style={{ backgroundColor: song.coverColor, color: '#000' }}
        >
          {song.title.charAt(0).toUpperCase()}
          {isPlaying && (
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white animate-ping"></div>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className={`font-semibold truncate ${isPlaying ? 'text-primary' : 'text-white'}`}>
            {song.title}
          </h3>
          <p className="text-sm text-gray-400 truncate">{song.artist}</p>
        </div>

        <div className="hidden md:block w-32 text-sm text-gray-400 truncate">
          {song.album}
        </div>
        
        <div className="w-16 text-right text-sm text-gray-400 font-mono">
          {song.duration}
        </div>

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={onPlay}
            className={`p-2 rounded-full transition-colors ${isPlaying ? 'bg-primary text-black' : 'hover:bg-white/10 text-white'}`}
            title={isPlaying ? 'Pausar' : 'Tocar'}
          >
            {isPlaying ? <Pause size={16} className="fill-current" /> : <Play size={16} className="fill-current translate-x-[1px]" />}
          </button>
          
          <button 
            onClick={() => setIsMoveModalOpen(true)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-white"
            title="Mover música"
          >
            <ArrowUpDown size={16} />
          </button>

          <button 
            onClick={() => {
              // inline confirmation without window.confirm? We can use a simple state or skip for now to maintain minimal ui
              onRemove(song.originalIndex);
            }}
            className="p-2 hover:bg-red-500/20 text-red-400 hover:text-red-500 rounded-full transition-colors"
            title="Remover da playlist"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      
      {isMoveModalOpen && (
        <MoveModal 
          isOpen={isMoveModalOpen} 
          onClose={() => setIsMoveModalOpen(false)}
          onMove={onMove}
          currentIndex={song.originalIndex}
          listSize={listSize}
          songTitle={song.title}
        />
      )}
    </>
  );
}
