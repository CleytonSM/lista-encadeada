import React, { useState } from 'react';
import { usePlaylist } from './hooks/usePlaylist';
import PlaylistView from './components/PlaylistView';
import AddSongForm from './components/AddSongForm';
import SearchBar from './components/SearchBar';
import { ListMusic, Trash2, RefreshCw } from 'lucide-react';

function App() {
  const {
    playlist,
    addSong,
    removeSong,
    moveSong,
    clearPlaylist,
    reloadMockData,
    isLoaded
  } = usePlaylist();

  const [searchQuery, setSearchQuery] = useState('');
  const [currentPlaying, setCurrentPlaying] = useState(0);

  if (!isLoaded) return <div className="min-h-screen bg-background flex items-center justify-center text-primary">Carregando...</div>;

  // Calcula a duração total
  const totalSeconds = playlist.reduce((total, song) => {
    const [min, sec] = song.duration.split(':').map(Number);
    return total + (min * 60) + sec;
  }, 0);
  
  const totalDuration = `${Math.floor(totalSeconds / 60)}:${(totalSeconds % 60).toString().padStart(2, '0')}`;

  const filteredPlaylist = playlist.map((song, index) => ({
    ...song,
    originalIndex: index,
    isMatch: searchQuery && (song.title.toLowerCase().includes(searchQuery.toLowerCase()) || song.artist.toLowerCase().includes(searchQuery.toLowerCase()))
  }));

  return (
    <div className="min-h-screen bg-background text-white font-sans flex flex-col md:flex-row">
      <aside className="w-full md:w-80 bg-surface/50 border-r border-white/5 p-6 flex flex-col gap-6 hide-scrollbar overflow-y-auto">
        <div className="flex items-center gap-3 text-primary mb-2">
          <ListMusic size={32} />
          <h1 className="text-2xl font-bold tracking-tight text-white">Playlist<span className="text-primary tracking-normal">.js</span></h1>
        </div>

        <div className="bg-surface rounded-xl p-4 border border-white/10 shadow-lg group hover:border-primary/50 transition-colors">
          <h2 className="text-sm text-gray-400 mb-1 font-mono">Total de Faixas</h2>
          <p className="text-3xl font-semibold mb-3">{playlist.length}</p>
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-xs text-gray-400 mb-1 font-mono">Duração Total</h2>
              <p className="text-lg text-primary">{totalDuration}</p>
            </div>
            {playlist.length > 0 && <div className="flex gap-2">
              <button onClick={clearPlaylist} className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded transition-colors" title="Limpar Playlist">
                <Trash2 size={16} />
              </button>
            </div>}
            {playlist.length === 0 && <div className="flex gap-2">
              <button onClick={reloadMockData} className="p-2 bg-primary/10 text-primary hover:bg-primary/20 rounded transition-colors" title="Carregar Músicas">
                <RefreshCw size={16} />
              </button>
            </div>}
          </div>
        </div>

        <AddSongForm onAdd={addSong} listSize={playlist.length} />
      </aside>

      <main className="flex-1 p-6 md:p-10 hide-scrollbar overflow-y-auto relative">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <h2 className="text-2xl font-bold flex-1 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Próximas Faixas</h2>
            <div className="w-full sm:w-72">
              <SearchBar query={searchQuery} onSearch={setSearchQuery} />
            </div>
          </div>

          <PlaylistView 
            playlist={filteredPlaylist} 
            onRemove={removeSong}
            onMove={moveSong}
            listSize={playlist.length}
            currentPlaying={currentPlaying}
            setCurrentPlaying={setCurrentPlaying}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
