import React, { useState } from 'react';
import FiltresTri from './FiltresTri';
import GrilleArtistes from './GrilleArtistes';
import FicheArtiste from './FicheArtiste';

// 👈 CORRECTION : On récupère onEdit et onDelete envoyés par App.jsx
export default function ArtistesCatalogue({ artists, albums, tracks, selectedArtist, setSelectedArtist, selectedAlbum, setSelectedAlbum, onPlayTrack, currentTrack, isPlaying, onEdit, onDelete }) {
  const [genre, setGenre] = useState('Tous');
  const [search, setSearch] = useState('');

  const genresList = ['Tous', ...new Set(artists.map(a => a.genre))];

  const filteredArtists = artists
    .filter(a => genre === 'Tous' || a.genre === genre)
    .filter(a => a.nom.toLowerCase().includes(search.toLowerCase()));

  if (selectedArtist) {
    return (
      <FicheArtiste 
        artist={selectedArtist} 
        albums={albums} 
        tracks={tracks}
        onBack={() => { setSelectedArtist(null); setSelectedAlbum(null); }} // Réinitialise proprement au retour
        onSelectAlbum={setSelectedAlbum}
        selectedAlbum={selectedAlbum}
        setSelectedAlbum={setSelectedAlbum}
        onPlayTrack={onPlayTrack}
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onEdit={onEdit}     // 👈 AJOUT : Transmet la fonction d'édition à la FicheArtiste
        onDelete={onDelete} // 👈 AJOUT : Transmet la fonction de suppression à la FicheArtiste
      />
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-4">Catalogue des Artistes</h2>
      <FiltresTri 
        genres={genresList} 
        selectedGenre={genre} 
        setSelectedGenre={setGenre} 
        searchQuery={search} 
        setSearchQuery={setSearch} 
        placeholder="Rechercher un artiste..."
      />
      {filteredArtists.length === 0 ? (
        <p className="text-gray-500 text-sm">Aucun artiste ne correspond à vos critères.</p>
      ) : (
        /* 👈 CORRECTION : On passe aussi les fonctions à la grille pour la liste d'accueil */
        <GrilleArtistes 
          artists={filteredArtists} 
          onSelectArtist={setSelectedArtist} 
          onEdit={(artist) => onEdit('artiste', artist)} 
          onDelete={(artist) => onDelete('artiste', artist)} 
        />
      )}
    </div>
  );
}