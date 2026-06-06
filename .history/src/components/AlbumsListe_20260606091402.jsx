import React, { useState } from 'react';
import FiltresTri from './FiltresTri';
import GrilleAlbums from './GrilleAlbums';
import DetailsAlbum from './DetailsAlbum';

export default function AlbumsListe({ albums, artists, tracks, selectedAlbum, setSelectedAlbum, onPlayTrack, currentTrack, isPlaying, onEditAlbum, onDeleteAlbum }) {
  const [search, setSearch] = useState('');
  
  const filteredAlbums = albums.filter(alb => 
    alb.titre.toLowerCase().includes(search.toLowerCase())
  );
if (selectedAlbum) {
    // Si l'objet 'artiste' est présent directement dans l'album (ce qui est le cas avec ton @ManyToOne)
    // On utilise soit selectedAlbum.artiste.nom, soit on cherche dans la liste si c'est nécessaire.
    const artistName = selectedAlbum.artiste ? selectedAlbum.artiste.nom : "Inconnu";

    return (
      <DetailsAlbum 
        album={selectedAlbum} 
        artistName={artistName} 
        tracks={tracks} 
        onBack={() => setSelectedAlbum(null)} 
        onPlayTrack={onPlayTrack}
        currentTrack={currentTrack}
        isPlaying={isPlaying}
      />
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-4">Tous les Albums</h2>
      <FiltresTri 
        genres={['Tous']} 
        selectedGenre='Tous' 
        setSelectedGenre={() => {}} 
        searchQuery={search} 
        setSearchQuery={setSearch} 
        placeholder="Rechercher un album..."
      />
      <GrilleAlbums albums={filteredAlbums} tracks={tracks} onSelectAlbum={setSelectedAlbum} onEdit={onEditAlbum} onDelete={onDeleteAlbum} />
    </div>
  );
}