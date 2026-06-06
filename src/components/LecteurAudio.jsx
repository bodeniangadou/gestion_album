import React from 'react';
import { Music, Play, Pause, Volume2, Download } from 'lucide-react';

export default function LecteurAudio({ currentTrack, isPlaying, onTogglePlay }) {
  // Si aucun morceau n'est sélectionné, on ne renvoie rien
  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-gray-950 border-t border-gray-800 px-8 flex items-center justify-between shadow-2xl z-50">
      
      {/* Partie gauche : Infos morceau */}
      <div className="flex items-center gap-4 w-1/4">
        <div className="bg-emerald-600 p-3 rounded-xl text-white">
          <Music size={20} />
        </div>
        <div className="truncate">
          <p className="font-bold text-sm text-white truncate">{currentTrack.titre || "Titre inconnu"}</p>
          <p className="text-xs text-gray-400 truncate">En lecture</p>
        </div>
      </div>

      {/* Partie centrale : Contrôles */}
      <div className="flex flex-col items-center gap-2 w-2/4">
        <button 
          onClick={onTogglePlay} 
          className="p-3 bg-white text-black rounded-full hover:scale-105 transition active:scale-95 shadow-md"
        >
          {isPlaying ? <Pause size={18} fill="black" /> : <Play size={18} fill="black" />}
        </button>
      </div>

      {/* Partie droite : Téléchargement et Volume */}
     {/* Partie droite : Téléchargement et Volume */}
<div className="flex items-center justify-end gap-6 w-1/4 text-gray-400">
  
  {/* Bouton Télécharger robuste */}
  <button 
    onClick={async () => {
      try {
        const response = await fetch(currentTrack.audioUrl, { mode: 'cors' });
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = currentTrack.titre || 'download';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        a.remove();
      } catch (err) {
        window.open(currentTrack.audioUrl, '_blank');
      }
    }}
    className="hover:text-emerald-400 transition"
    title="Télécharger ce morceau"
  >
    <Download size={20} />
  </button>

  {/* Témoin de volume */}
  <div className="flex items-center gap-2">
    <Volume2 size={16} />
    <div className="w-20 bg-gray-800 h-1 rounded-full overflow-hidden">
      <div className="bg-emerald-500 h-full w-3/4"></div>
    </div>
  </div>
</div>
    </div>
  );
}