import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

export default function GrilleAlbums({ albums, onSelectAlbum, onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {albums.map(album => (
        <div 
          key={album.id} 
          className="bg-gray-800/60 p-4 rounded-2xl transition border border-gray-700/50 group shadow-md relative"
        >
          <img src={album.cover_url} alt={album.titre} className="rounded-xl w-full h-40 object-cover mb-4 group-hover:scale-105 transition duration-300 shadow-md cursor-pointer" onClick={() => onSelectAlbum(album)} />
          
          {/* Boutons d'action au hover */}
          <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition duration-300">
            <button 
              onClick={(e) => { e.stopPropagation(); onEdit(album); }}
              className="bg-blue-600/90 hover:bg-blue-500 p-2 rounded-lg transition"
              title="Modifier"
            >
              <Edit2 size={16} />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(album); }}
              className="bg-red-600/90 hover:bg-red-500 p-2 rounded-lg transition"
              title="Supprimer"
            >
              <Trash2 size={16} />
            </button>
          </div>

          <h4 className="font-bold truncate group-hover:text-blue-400 text-sm cursor-pointer" onClick={() => onSelectAlbum(album)}>{album.titre}</h4>
          <p className="text-xs text-gray-500 mt-0.5">Sortie : {album.date_sortie}</p>
        </div>
      ))}
    </div>
  );
}