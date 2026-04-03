import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';

export default function MoveModal({ isOpen, onClose, onMove, currentIndex, listSize, songTitle }) {
  const [targetIndex, setTargetIndex] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const to = parseInt(targetIndex, 10);
    if (!isNaN(to) && to >= 0 && to < listSize && to !== currentIndex) {
      onMove(currentIndex, to);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-surface border border-white/10 rounded-2xl p-6 w-full max-w-sm shadow-2xl transform scale-100 transition-transform">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-white">Mover Faixa</h3>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <p className="text-sm text-gray-400 mb-4">
          Movendo <span className="text-white font-medium">"{songTitle}"</span> da posição <span className="text-primary font-mono">{currentIndex}</span> para:
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-background border border-white/10 rounded-lg flex items-center justify-center text-gray-400 font-mono">
              {currentIndex}
            </div>
            <ArrowRight size={20} className="text-gray-600" />
            <input 
              type="number" 
              required
              min="0" 
              max={listSize - 1} 
              value={targetIndex}
              onChange={(e) => setTargetIndex(e.target.value)}
              placeholder="Nova posição"
              autoFocus
              className="flex-1 bg-background border border-primary/50 focus:border-primary rounded-lg p-3 outline-none transition-colors text-white font-mono text-center shadow-[0_0_10px_rgba(34,211,238,0.1)] focus:shadow-[0_0_15px_rgba(34,211,238,0.2)]"
            />
          </div>

          <div className="flex justify-end gap-2 mt-4 text-sm font-medium">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 hover:bg-white/5 rounded-lg text-gray-300 transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              className="px-4 py-2 bg-primary hover:bg-primary-hover text-black rounded-lg transition-transform transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(34,211,238,0.3)]"
            >
              Mover Agora
            </button>
          </div>
        </form>
        
        <div className="mt-6 pt-4 border-t border-white/5">
          <p className="text-xs text-gray-500 font-mono leading-relaxed">
            <span className="text-gray-400">// LinkedList operation</span><br/>
            <span className="text-pink-400">previous</span><span className="text-gray-300">.</span><span className="text-purple-400">next</span> = <span className="text-pink-400">current</span><span className="text-gray-300">.</span><span className="text-purple-400">next</span>;<br/>
            <span className="text-pink-400">nodeToMove</span><span className="text-gray-300">.</span><span className="text-purple-400">next</span> = <span className="text-pink-400">newPrev</span><span className="text-gray-300">.</span><span className="text-purple-400">next</span>;<br/>
            <span className="text-pink-400">newPrev</span><span className="text-gray-300">.</span><span className="text-purple-400">next</span> = <span className="text-pink-400">nodeToMove</span>;
          </p>
        </div>
      </div>
    </div>
  );
}
