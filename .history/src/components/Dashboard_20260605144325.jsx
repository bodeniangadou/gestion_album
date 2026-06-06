import React from 'react';

export default function Dashboard({ artistsCount, albumsCount, tracksCount }) {
  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-6">Tableau de Bord</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl">
          <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Artistes enregistrés</p>
          <p className="text-5xl font-black mt-2 text-emerald-400">{artistsCount}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl">
          <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Albums créés</p>
          <p className="text-5xl font-black mt-2 text-blue-400">{albumsCount}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl">
          <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Morceaux audios</p>
          <p className="text-5xl font-black mt-2 text-purple-400">{tracksCount}</p>
        </div>
      </div>

      <div className="bg-gray-800/40 p-6 rounded-2xl border border-gray-700/50">
        <h3 className="text-lg font-bold mb-2 text-emerald-400">🚀 Prototype d'Architecture découplée</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Cette interface respecte le découpage modulaire demandé. Elle utilise le <code className="text-emerald-400">LocalStorage</code> pour mimer la persistance des données. Au prochain sprint, les hooks de données effectueront des requêtes HTTP (Axios/Fetch) vers l'API REST Spring Boot.
        </p>
      </div>
    </div>
  );
}