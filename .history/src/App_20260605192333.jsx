import React, { useState, useRef, useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { seedArtists, seedAlbums, seedTracks } from './data/seedData';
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

  // États persistés grâce au hook localstorage
  const [artists, setArtists] = useState(seedArtists);
  const [albums, setAlbums] = useState(seedAlbums);
  const [tracks, setTracks] = useState(seedTracks);
  
  const [loadingArtists, setLoadingArtists] = useState(true);
  const [loadingAlbums, setLoadingAlbums] = useState(true);
  const [loadingTracks, setLoadingTracks] = useState(true);

  // États Navigation Interne
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [selectedAlbum, setSelectedAlbum] = useState(null);

  // État Lecteur audio
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // États pour la modal d'édition
  const [editingItem, setEditingItem] = useState(null);
  const [editingType, setEditingType] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fonction pour recharger toutes les données depuis l'API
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
    } catch (error) {
      console.error("Erreur lors du rechargement des données:", error);
    }
  };

  // Charger les données depuis l'API au montage
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [artistsData, albumsData, tracksData] = await Promise.all([
          artisteService.getAll(),
          albumService.getAll(),
          morceauxService.getAll()
        ]);
        
        setArtists(artistsData);
        setLoadingArtists(false);
        
        setAlbums(albumsData);
        setLoadingAlbums(false);
        
        setTracks(tracksData);
        setLoadingTracks(false);
      } catch (error) {
        console.error("Erreur lors du chargement des données:", error);
        setLoadingArtists(false);
        setLoadingAlbums(false);
        setLoadingTracks(false);
        // Garder les données par défaut en cas d'erreur
      }
    };
    fetchAllData();

    // Recharger les données toutes les 3 secondes pour la synchronisation en temps réel
    const interval = setInterval(refetchAllData, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const resetNavigation = () => {
    setSelectedArtist(null);
    setSelectedAlbum(null);
  };

  // Handlers pour l'édition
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

  // Handlers pour la sauvegarde après édition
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
      await refetchAllData();
    } catch (error) {
      throw error;
    }
  };

  // Handlers pour la suppression
  const handleDeleteArtist = async (artist) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer l'artiste "${artist.nom}" ?`)) {
      try {
        await artisteService.delete(artist.id);
        await refetchAllData();
      } catch (error) {
        alert('Erreur lors de la suppression: ' + error.message);
      }
    }
  };

  const handleDeleteAlbum = async (album) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer l'album "${album.titre}" ?`)) {
      try {
        await albumService.delete(album.id);
        await refetchAllData();
      } catch (error) {
        alert('Erreur lors de la suppression: ' + error.message);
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

  const handlePlayTrack = (track) => {
    if (!track.audio_url) {
      alert("Ce morceau d'exemple n'a pas de fichier MP3 relié. Allez sur 'Ajouter du contenu' pour créer une piste avec votre propre fichier audio !");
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

  // Traitement des Ajouts (Simule le controlleur)
  const handleAddArtist = (artistData) => {
    const newArt = { ...artistData, id: Date.now(), image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400' };
    setArtists([...artists, newArt]);
    setActivePage('artists');
  };

  const handleAddAlbum = (albumData) => {
    const newAlb = { ...albumData, id: Date.now(), cover_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400', artiste_id: parseInt(albumData.artiste_id) };
    setAlbums([...albums, newAlb]);
    setActivePage('albums');
  };

  const handleAddTrack = (trackData) => {
    const blobUrl = URL.createObjectURL(trackData.file);
    const newTrk = {
      id: Date.now(),
      titre: trackData.titre,
      numero_piste: parseInt(trackData.numero_piste),
      album_id: parseInt(trackData.album_id),
      audio_url: blobUrl
    };
    setTracks([...tracks, newTrk]);
    alert(`Le morceau "${trackData.titre}" a été ajouté localement !`);
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white font-sans overflow-hidden">
      
      {/* Élément natif HTML5 invisible */}
      <audio ref={audioRef} src={currentTrack?.audio_url} onEnded={() => setIsPlaying(false)} />

      <Sidebar activePage={activePage} setActivePage={setActivePage} resetNavigation={resetNavigation} />

      <main className="flex-1 overflow-y-auto pb-32 p-8 bg-gradient-to-b from-gray-900 to-gray-950">
        {activePage === 'dashboard' && (
          <Dashboard artistsCount={artists.length} albumsCount={albums.length} tracksCount={tracks.length} />
        )}

        {activePage === 'artists' && (
          <ArtistesCatalogue 
            artists={artists} albums={albums} tracks={tracks}
            selectedArtist={selectedArtist} setSelectedArtist={setSelectedArtist}
            selectedAlbum={selectedAlbum} setSelectedAlbum={setSelectedAlbum}
            onPlayTrack={handlePlayTrack} currentTrack={currentTrack} isPlaying={isPlaying}
            onEditArtist={handleEditArtist} onDeleteArtist={handleDeleteArtist}
          />
        )}

        {activePage === 'albums' && (
          <AlbumsListe 
            albums={albums} artists={artists} tracks={tracks}
            selectedAlbum={selectedAlbum} setSelectedAlbum={setSelectedAlbum}
            onPlayTrack={handlePlayTrack} currentTrack={currentTrack} isPlaying={isPlaying}
            onEditAlbum={handleEditAlbum} onDeleteAlbum={handleDeleteAlbum}
          />
        )}

        {activePage === 'add' && (
          <AjoutContenu artists={artists} albums={albums} onRefetchData={refetchAllData} />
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