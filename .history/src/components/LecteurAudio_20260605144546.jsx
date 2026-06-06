import React from 'react';
import { Music, Play, Pause, Volume2 } from 'lucide-react';

export default function LecteurAudio({ currentTrack, isPlaying, onTogglePlay }) {
  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-gray-950 border-t border-gray-800 px-8 flex items-center justify-between shadow-2xl z-50 animate-slide-up">
      <div className="flex items-center gap-4 w-1/4">
        <div className="bg-emerald-600 p-3 rounded-xl text-white animate-pulse">
          <Music size={20} />
        </div>
        <div className="truncate">
          <p className="font-bold text-sm text-white truncate">{currentTrack.titre}</p>
          <p className="text-xs text-gray-400 truncate">Fichier chargé en local</p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2 w-2/4">
        <button 
          onClick={onTogglePlay} 
          className="p-3 bg-white text-black rounded-full hover:scale-105 transition active:scale-95 shadow-md"
        >
          {isPlaying ? <Pause size={18} fill="black" /> : <Play size={18} fill="black" />}
        </button>
      </div>

      <div className="flex items-center justify-end gap-2 w-1/4 text-gray-400">
        <Volume2 size={16} />
        <div className="w-20 bg-gray-800 h-1 rounded-full overflow-hidden">
          <div className="bg-emerald-500 h-full w-3/4"></div>
        </div>
      </div>
    </div>
  );
}