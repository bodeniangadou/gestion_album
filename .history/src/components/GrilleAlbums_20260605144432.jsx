import React from 'react';

export default function GrilleAlbums({ albums, onSelectAlbum }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {albums.map(album => (
        <div 
          key={album.id} 
          onClick={() => onSelectAlbum(album)} 
          className="bg-gray-800/60 p-4 rounded-2xl cursor-pointer hover:bg-gray-800 transition border border-gray-700/50 group shadow-md"
        >
          <img src={album.cover_url} alt={album.titre} className="rounded-xl w-full h-40 object-cover mb-4 group-hover:scale-105 transition duration-300 shadow-md" />
          <h4 className="font-bold truncate group-hover:text-blue-400 text-sm">{album.titre}</h4>
          <p className="text-xs text-gray-500 mt-0.5">Sortie : {album.date_sortie}</p>
        </div>
      ))}
    </div>
  );
}