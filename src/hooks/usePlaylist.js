import { useState, useRef, useEffect } from 'react';
import { LinkedList } from '../lib/LinkedList';
import { mockSongs } from '../data/mockSongs';

export function usePlaylist() {
  const listRef = useRef(new LinkedList());
  const [playlist, setPlaylist] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Inicialização e persistência
  useEffect(() => {
    const savedData = localStorage.getItem('playlist_data');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        // Se por algum motivo estiver vazio, vamos pôr o mock
        if (parsed.length === 0) {
            listRef.current.fromArray(mockSongs);
        } else {
            listRef.current.fromArray(parsed);
        }
      } catch (e) {
        console.error("Error parsing playlist data", e);
        listRef.current.fromArray(mockSongs);
      }
    } else {
      listRef.current.fromArray(mockSongs);
    }
    
    syncState();
    setIsLoaded(true);
  }, []);

  const syncState = () => {
    const currentArray = listRef.current.toArray();
    setPlaylist(currentArray);
    localStorage.setItem('playlist_data', JSON.stringify(currentArray));
  };

  const addSong = (song, position = 'end', index = 0) => {
    if (position === 'start') {
      listRef.current.prepend(song);
    } else if (position === 'index') {
      listRef.current.insertAt(Number(index), song);
    } else {
      listRef.current.append(song);
    }
    syncState();
  };

  const removeSong = (index) => {
    listRef.current.removeAt(index);
    syncState();
  };

  const searchSong = (query) => {
    return listRef.current.search(query);
  }

  const moveSong = (fromIndex, toIndex) => {
    listRef.current.moveTo(fromIndex, toIndex);
    syncState();
  };

  const clearPlaylist = () => {
    listRef.current = new LinkedList();
    syncState();
  };

  const reloadMockData = () => {
    listRef.current.fromArray(mockSongs);
    syncState();
  };

  return {
    playlist,
    listRef,
    isLoaded,
    addSong,
    removeSong,
    searchSong,
    moveSong,
    clearPlaylist,
    reloadMockData,
  };
}
