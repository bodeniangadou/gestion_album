import React from 'react';
import { Play, Pause, Download } from 'lucide-react';

export default function DetailsAlbum({ album, artistName, tracks, onBack, onPlayTrack, currentTrack, isPlaying }) {
  
  // Filtrage sécurisé des pistes de l'album
  const albumTracks = (tracks || []).filter(t => 
    t.album_id === album.id || (t.album && t.album.id === album.id)
  );

  return (
    <div>
      <button onClick={onBack} className="text-sm text-emerald-400 hover:underline mb-4">&larr; Retour</button>
      
      {/* En-tête Album */}
      <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-end mb-8 bg-gradient-to-r from-gray-800/40 to-transparent p-5 rounded-2xl border border-gray-800">
        <img src={album.cover_url} alt={album.titre} className="w-40 h-40 rounded-xl shadow-2xl object-cover border border-gray-700" />
        <div className="text-center sm:text-left">
          <p className="text-xs uppercase tracking-widest text-emerald-400 font-bold">Album</p>
          <h2 className="text-4xl font-black mt-1">{album.titre}</h2>
          <p className="text-gray-400 mt-2 text-sm">Par <span className="text-white font-semibold">{artistName}</span> &bull; {album.date_sortie}</p>
        </div>
      </div>

      {/* Liste des pistes */}
      <div className="bg-gray-800/80 rounded-2xl p-4 border border-gray-700 shadow-xl">
        <h3 className="text-md font-bold mb-3 border-b border-gray-700 pb-2 text-gray-400 uppercase tracking-wider text-xs">Pistes de l'album</h3>
        <div className="space-y-1">
          {albumTracks.length === 0 ? (
            <p className="text-gray-500 text-xs p-2">Aucun morceau enregistré dans cet album.</p>
          ) : (
            albumTracks.map((track) => (
              <div 
                key={track.id} 
                className={`flex justify-between items-center p-3 rounded-xl transition duration-200 group ${currentTrack?.id === track.id ? 'bg-emerald-600/30 text-emerald-400 border border-emerald-500/30' : 'hover:bg-gray-700/50'}`}
              >
                {/* Zone de lecture (cliquable) */}
                <div 
                  onClick={() => onPlayTrack(track)} 
                  className="flex items-center gap-4 cursor-pointer flex-1"
                >
                  <span className="text-gray-500 w-5 text-center font-mono text-sm group-hover:hidden">{track.numero_piste}</span>
                  <div className="hidden group-hover:block text-emerald-400 w-5">
                    {currentTrack?.id === track.id && isPlaying ? <Pause size={14} fill="currentColor"/> : <Play size={14} fill="currentColor"/>}
                  </div>
                  <span className="font-medium text-white group-hover:text-emerald-400 transition">{track.titre}</span>
                </div>

                {/* Zone de téléchargement */}
                <div className="flex items-center gap-4">
                  {track.audio_url ? (
                    <a 
                      href={track.audio_url} 
                      download 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-emerald-400 transition"
                      title="Télécharger"
                      onClick={(e) => e.stopPropagation()} // Important pour ne pas lancer la lecture
                    >
                      <Download size={18} />
                    </a>
                  ) : (
                    <span className="text-[10px] text-amber-500 font-bold bg-amber-500/10 px-2 py-0.5 rounded">Pas de fichier</span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}