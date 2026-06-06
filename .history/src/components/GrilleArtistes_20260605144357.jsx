import React from 'react';

export default function GrilleArtistes({ artists, onSelectArtist }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {artists.map(artist => (
        <div 
          key={artist.id} 
          onClick={() => onSelectArtist(artist)} 
          className="bg-gray-800/60 p-4 rounded-2xl cursor-pointer hover:bg-gray-800 border border-gray-700/50 transition duration-300 group shadow-lg"
        >
          <img src={artist.image_url} alt={artist.nom} className="rounded-xl w-full h-40 object-cover mb-4 shadow-md" />
          <h3 className="font-bold text-base group-hover:text-emerald-400 transition truncate">{artist.nom}</h3>
          <span className="text-[10px] uppercase tracking-wider font-bold bg-gray-900 text-emerald-400 px-2 py-0.5 rounded mt-2 inline-block">
            {artist.genre}
          </span>
        </div>
      ))}
    </div>
  );
}