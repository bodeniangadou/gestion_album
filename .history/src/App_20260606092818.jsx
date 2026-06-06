import React, { useState, useRef, useEffect } from 'react';
import { artisteService, albumService, morceauxService } from './services/api';

// Imports Composants Modulaires
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ArtistesCatalogue from './components/ArtistesCatalogue';
import AlbumsListe from './components/AlbumsListe';
import AjoutContenu from './components/AjoutContenu';
import LecteurAudio from './components/LecteurAudio';
import ModalEdition from './components/ModalEdition';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');

  // 1. COMMENCE PAR DES TABLEAUX VIDES POUR FORCER LA LECTURE DE MYSQL
  const [artists, setArtists] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [tracks, setTracks] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // États Navigation Interne
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [selectedAlbum, setSelectedAlbum] = useState(null);

  // État Lecteur audio
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // États pour la modal d'édition
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [editingType, setEditingType] = useState(null);

  // Fonction centrale pour récupérer toutes les données réelles de la base
  const refetchAllData = async () => {
    try {
      const [artistsData, albumsData, tracksData] = await Promise.all([
        artisteService.getAll(),
        albumService.getAll(),
        morceauxService.getAll()
      ]);
      
      setArtists(artistsData);
      setAlbums(albumsData);
      setTracks(tracksData);
      setError(null);
    } catch (err) {
      console.error("Erreur lors de la synchronisation MySQL:", err);
      setError("Impossible de charger les données. Vérifie que XAMPP et Spring Boot sont allumés.");
    } finally {
      setLoading(false);
    }
  };

  // Charger les données de la base au démarrage de l'application
  useEffect(() => {
    refetchAllData();
  }, []);

  const resetNavigation = () => {
    setSelectedArtist(null);
    setSelectedAlbum(null);
  };

  // Handlers pour l'édition (Ouvre le Modal)
  const handleEditArtist = (artist) => {
    setEditingItem(artist);
    setEditingType('artiste');
    setIsModalOpen(true);
  };

  const handleEditAlbum = (album) => {
    setEditingItem(album);
    setEditingType('album');
    setIsModalOpen(true);
  };

  const handleEditTrack = (track) => {
    setEditingItem(track);
    setEditingType('morceau');
    setIsModalOpen(true);
  };

  // Sauvegarde après édition dans le Modal
  const handleSaveEdit = async (updatedData) => {
    try {
      if (editingType === 'artiste') {
        await artisteService.update(editingItem.id, updatedData);
      } else if (editingType === 'album') {
        await albumService.update(editingItem.id, updatedData);
      } else if (editingType === 'morceau') {
        await morceauxService.update(editingItem.id, updatedData);
      }
      setIsModalOpen(false);
      setEditingItem(null);
      setEditingType(null);
      // RECHARGE IMMÉDIATEMENT LA BASE APRÈS MODIFICATION
      await refetchAllData(); 
    } catch (error) {
      throw error;
    }
  };

 const handleDeleteAlbum = async (album) => {
    console.log("Tentative de suppression de l'album ID:", album.id); // <--- AJOUTE ÇA
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer l'album "${album.titre}" ?`)) {
      try {
        await albumService.delete(album.id);
        console.log("Suppression réussie !"); // <--- AJOUTE ÇA
        await refetchAllData();
      } catch (error) {
        console.error("Erreur capturée:", error); // <--- AJOUTE ÇA
        alert('Erreur: ' + error.message);
      }
    }
  };
// Ajoute cette fonction à côté de handleDeleteAlbum
const handleDeleteArtist = async (artist) => {
  if (window.confirm(`Êtes-vous sûr de vouloir supprimer l'artiste "${artist.nom}" ?`)) {
    try {
      const response = await artisteService.delete(artist.id); 
      // Si ton artisteService.delete fait un fetch, assure-toi qu'il renvoie response
      
      // Pas besoin d'alerte de succès si c'est intuitif, 
      // mais si tu en veux une, elle doit être ici, après la réussite.
      
      await refetchAllData(); // Recharge les données proprement
      
    } catch (error) {
      // Si ça passe par ici, c'est une VRAIE erreur (ex: 409 Conflict)
      // Affiche le message envoyé par le backend Java
      alert(error.message || "Une erreur est survenue lors de la suppression.");
    }
  }
};
 

  const handleDeleteTrack = async (track) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer le morceau "${track.titre}" ?`)) {
      try {
        await morceauxService.delete(track.id);
        await refetchAllData();
      } catch (error) {
        alert('Erreur lors de la suppression: ' + error.message);
      }
    }
  };

  // Gestion du lecteur audio
  const handlePlayTrack = (track) => {
    if (!track.audio_url) {
      alert("Ce morceau n'a pas de fichier MP3 valide.");
      return;
    }

    if (currentTrack?.id === track.id) {
      togglePlay();
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
      setTimeout(() => { audioRef.current.play(); }, 50);
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white font-sans overflow-hidden">
      
      <audio ref={audioRef} src={currentTrack?.audio_url} onEnded={() => setIsPlaying(false)} />

      <Sidebar activePage={activePage} setActivePage={setActivePage} resetNavigation={resetNavigation} />

      <main className="flex-1 overflow-y-auto pb-32 p-8 bg-gradient-to-b from-gray-900 to-gray-950">
        
        {/* Écrans de transition */}
        {loading && (
          <div className="text-emerald-400 font-bold">Connexion à la base de données examen_project...</div>
        )}
        
        {error && (
          <div className="bg-red-900/20 text-red-400 p-4 rounded-xl border border-red-700/50 mb-4">{error}</div>
        )}

        {!loading && activePage === 'dashboard' && (
          <Dashboard artistsCount={artists.length} albumsCount={albums.length} tracksCount={tracks.length} />
        )}

        {!loading && activePage === 'artists' && (
          <ArtistesCatalogue 
            artists={artists} 
            albums={albums} 
            tracks={tracks}
            selectedArtist={selectedArtist} 
            setSelectedArtist={setSelectedArtist}
            selectedAlbum={selectedAlbum} 
            setSelectedAlbum={setSelectedAlbum}
            onPlayTrack={handlePlayTrack} 
            currentTrack={currentTrack} 
            isPlaying={isPlaying}
            
            // 👈 On utilise des fonctions fléchées pour aiguiller automatiquement l'action
            onEdit={(type, item) => {
              if (type === 'artiste') handleEditArtist(item);
              else if (type === 'album') handleEditAlbum(item);
              else if (type === 'morceau') handleEditTrack(item);
            }}

            onDelete={(type, item) => {
              if (type === 'artiste') handleDeleteArtist(item);
              else if (type === 'album') handleDeleteAlbum(item);
              else if (type === 'morceau') handleDeleteTrack(item);
            }}
          />
        )}

        {!loading && activePage === 'albums' && (
  <AlbumsListe 
    albums={albums} 
    artists={artists} 
    tracks={tracks}
    selectedAlbum={selectedAlbum} 
    setSelectedAlbum={setSelectedAlbum}
    onPlayTrack={handlePlayTrack} 
    currentTrack={currentTrack} 
    isPlaying={isPlaying}
    onEditAlbum={handleEditAlbum} 
    // 👈 AJOUTE CETTE LIGNE
    onDeleteAlbum={handleDeleteAlbum} 
  />
)}
        {!loading && activePage === 'add' && (
          <AjoutContenu artists={artists} albums={albums} tracks={tracks}   onRefetchData={refetchAllData} />
        )}
      </main>

      <LecteurAudio currentTrack={currentTrack} isPlaying={isPlaying} onTogglePlay={togglePlay} />

      <ModalEdition 
        isOpen={isModalOpen} 
        item={editingItem} 
        type={editingType} 
        onClose={() => { setIsModalOpen(false); setEditingItem(null); setEditingType(null); }} 
        onSave={handleSaveEdit} 
      />

    </div>
  );
}