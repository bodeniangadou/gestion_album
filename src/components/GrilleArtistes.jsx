import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

// 1. Ajoute 'albums' dans les props
export default function GrilleArtistes({ artists, albums, onSelectArtist, onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {artists.map(artist => {
        // 2. Logique : Vérifie si cet artiste possède au moins un album
        const aDesAlbums = albums.some(alb => alb.artiste?.id === artist.id);

        return (
          <div 
            key={artist.id} 
            className="bg-gray-800/60 p-4 rounded-2xl border border-gray-700/50 transition duration-300 group shadow-lg relative"
          >
            <img 
              src={artist.image_url} 
              alt={artist.nom} 
              className="rounded-xl w-full h-40 object-cover mb-4 shadow-md cursor-pointer hover:opacity-80 transition" 
              onClick={() => onSelectArtist(artist)} 
            />
            
            {/* Boutons d'action au hover */}
            <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition duration-300">
              <button 
                onClick={(e) => { e.stopPropagation(); onEdit(artist); }}
                className="bg-blue-600/90 hover:bg-blue-500 p-2 rounded-lg transition"
                title="Modifier"
              >
                <Edit2 size={16} />
              </button>

              {/* 3. Bouton de suppression avec condition 'disabled' */}
              <button 
                onClick={(e) => { e.stopPropagation(); onDelete(artist); }}
                disabled={aDesAlbums}
                title={aDesAlbums ? "Impossible de supprimer : cet artiste possède des albums" : "Supprimer"}
                className={`p-2 rounded-lg transition ${
                  aDesAlbums 
                    ? "bg-gray-600 cursor-not-allowed opacity-50 text-gray-400" 
                    : "bg-red-600 hover:bg-red-500 text-white"
                }`}
              >
                <Trash2 size={16} />
              </button>
            </div>

            <h3 className="font-bold text-base group-hover:text-emerald-400 transition truncate cursor-pointer" onClick={() => onSelectArtist(artist)}>
              {artist.nom}
            </h3>
            <span className="text-[10px] uppercase tracking-wider font-bold bg-gray-900 text-emerald-400 px-2 py-0.5 rounded mt-2 inline-block">
              {artist.genre}
            </span>
          </div>
        );
      })}
    </div>
  );
}