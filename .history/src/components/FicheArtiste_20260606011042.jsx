import React from 'react';
import GrilleAlbums from './GrilleAlbums';
import DetailsAlbum from './DetailsAlbum';
import { Disc, Edit3 } from 'lucide-react'; // 👈 On utilise l'icône d'édition ici

export default function FicheArtiste({ artist, onEdit, albums, tracks, onBack, selectedAlbum, setSelectedAlbum, onPlayTrack, currentTrack, isPlaying }) {
  
  const artistAlbums = albums.filter(a => 
    a.artiste_id === artist.id || (a.artiste && a.artiste.id === artist.id)
  );

  if (selectedAlbum) {
    return (
      <DetailsAlbum 
        album={selectedAlbum} 
        artistName={artist.nom} 
        tracks={tracks} 
        onBack={() => setSelectedAlbum(null)} 
        onPlayTrack={onPlayTrack}
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onEdit={onEdit} // 👈 Déjà parfait ici !
      />
    );
  }

  return (
    <div>
      <button onClick={onBack} className="text-sm text-emerald-400 hover:underline mb-4">&larr; Retour au catalogue</button>
      
      <div className="flex gap-6 items-center mb-8 bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl">
        <img src={artist.imageUrl || artist.image_url} alt={artist.nom} className="w-24 h-24 rounded-full object-cover border-2 border-emerald-500 shadow-md" />
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-4xl font-black">{artist.nom}</h2>
            
            {/* 👈 AJOUT : Bouton pour éditer l'artiste lui-même */}
            <button 
              onClick={() => onEdit('artiste', artist)} 
              className="p-1.5 bg-gray-700 hover:bg-emerald-600 rounded-lg text-gray-300 hover:text-white transition"
              title="Modifier l'artiste"
            >
              <Edit3 size={16} />
            </button>
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded inline-block mt-1">{artist.genre}</span>
          <p className="text-gray-400 mt-2 text-sm max-w-2xl">{artist.bio}</p>
        </div>
      </div>
      
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Disc size={20} className="text-blue-400"/> Discographie</h3>
      {artistAlbums.length === 0 ? (
        <p className="text-gray-500 text-sm">Aucun album référencé pour cet artiste.</p>
      ) : (
        /* 👈 AJOUT : On passe une prop d'édition à la grille d'albums (selon comment elle est construite) */
        <GrilleAlbums 
          albums={artistAlbums} 
          onSelectAlbum={setSelectedAlbum} 
          onEditAlbum={(album) => onEdit('album', album)} 
        />
      )}
    </div>
  );
}