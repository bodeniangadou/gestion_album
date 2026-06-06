import React, { useState } from 'react';
import { Mic, Disc, FolderPlus, AlertCircle, CheckCircle } from 'lucide-react';
import { artisteService, albumService, morceauxService } from '../services/api';

export default function AjoutContenu({ artists, albums, onRefetchData }) {
  const [newArtist, setNewArtist] = useState({ nom: '', genre: '', bio: '', imageUrl: '' });
  const [newAlbum, setNewAlbum] = useState({ titre: '', artiste_id: '', dateSortie: '', coverUrl: '' });
  const [newTrack, setNewTrack] = useState({ titre: '', duree: '', artiste_id: '', album_id: '', audioUrl: '' });

  const [loadingArtist, setLoadingArtist] = useState(false);
  const [loadingAlbum, setLoadingAlbum] = useState(false);
  const [loadingTrack, setLoadingTrack] = useState(false);

  const [messageArtist, setMessageArtist] = useState({ type: '', text: '' });
  const [messageAlbum, setMessageAlbum] = useState({ type: '', text: '' });
  const [messageTrack, setMessageTrack] = useState({ type: '', text: '' });

  // Gérer la création d'artiste
  const handleAddArtist = async (e) => {
    e.preventDefault();
    if (!newArtist.nom || !newArtist.genre) {
      setMessageArtist({ type: 'error', text: 'Veuillez remplir tous les champs.' });
      return;
    }

    setLoadingArtist(true);
    try {
      const artistData = {
        nom: newArtist.nom,
        genre: newArtist.genre,
        bio: newArtist.bio || '',
        imageUrl: newArtist.imageUrl || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400'
      };
      
      await artisteService.create(artistData);
      setMessageArtist({ type: 'success', text: 'Artiste créé avec succès !' });
      setNewArtist({ nom: '', genre: '', bio: '', imageUrl: '' });
      setTimeout(() => setMessageArtist({ type: '', text: '' }), 3000);
      await onRefetchData();
    } catch (error) {
      setMessageArtist({ type: 'error', text: `Erreur: ${error.message}` });
    } finally {
      setLoadingArtist(false);
    }
  };

  // Gérer la création d'album
  const handleAddAlbum = async (e) => {
    e.preventDefault();
    
    if (!newAlbum.titre || !newAlbum.artiste_id) {
      setMessageAlbum({ type: 'error', text: 'Veuillez remplir au moins le titre et l\'artiste.' });
      return;
    }

    setLoadingAlbum(true);
    try {
      let annee = null;
      if (newAlbum.dateSortie) {
        if (typeof newAlbum.dateSortie === 'string' && newAlbum.dateSortie.includes('-')) {
          annee = parseInt(newAlbum.dateSortie.split('-')[0], 10);
        } else {
          annee = parseInt(newAlbum.dateSortie, 10);
        }
      }

      const albumData = {
        titre: newAlbum.titre,
        date_sortie: annee,                 // 👈 Aligné sur Java
        cover_url: newAlbum.coverUrl || '', // 👈 Aligné sur Java
        artiste: {
          id: parseInt(newAlbum.artiste_id, 10)
        }
      };
      
      await albumService.create(albumData);
      
      setMessageAlbum({ type: 'success', text: 'Album créé avec succès !' });
      setNewAlbum({ titre: '', artiste_id: '', dateSortie: '', coverUrl: '' }); // Nettoyage
      
      setTimeout(() => setMessageAlbum({ type: '', text: '' }), 3000);
      await onRefetchData();
    } catch (error) {
      setMessageAlbum({ type: 'error', text: `Erreur: ${error.message}` });
    } finally {
      setLoadingAlbum(false);
    }
  };

  // Gérer la création de morceau
  const handleAddTrack = async (e) => {
    e.preventDefault();

    // 1. Vérification : L'URL est-elle déjà dans la liste des morceaux ?
    // 'tracks' est la liste complète passée en props à ton composant
    const estDejaPresent = tracks.find(t => t.audioUrl === newTrack.audioUrl);

    if (estDejaPresent) {
      setMessageTrack({ 
        type: 'error', 
        text: '❌ Cette URL est déjà utilisée par le morceau "' + estDejaPresent.titre + '"' 
      });
      return; // On arrête tout ici, la requête n'est pas envoyée !
    }

    // 2. Vérification des champs vides
    if (!newTrack.titre || !newTrack.duree || !newTrack.artiste_id || !newTrack.album_id || !newTrack.audioUrl) {
      setMessageTrack({ type: 'error', text: 'Veuillez remplir tous les champs.' });
      return;
    }

    setLoadingTrack(true);
    try {
      const trackData = {
        titre: newTrack.titre,
        duree: parseInt(newTrack.duree),
        audioUrl: newTrack.audioUrl,
        album: { id: parseInt(newTrack.album_id) }
      };
      
      await morceauxService.create(trackData);
      
      setMessageTrack({ type: 'success', text: 'Morceau créé avec succès !' });
      setNewTrack({ titre: '', duree: '', artiste_id: '', album_id: '', audioUrl: '' });
      
      // On rafraîchit les données pour inclure le nouveau morceau
      await onRefetchData();
      
      setTimeout(() => setMessageTrack({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessageTrack({ type: 'error', text: `Erreur serveur: ${error.message}` });
    } finally {
      setLoadingTrack(false);
    }
  };

  const filteredAlbums = newTrack.artiste_id 
    ? albums.filter(alb => alb.artiste_id === parseInt(newTrack.artiste_id) || alb.artiste?.id === parseInt(newTrack.artiste_id))
    : [];

  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-6">Ajouter du contenu au catalogue</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* FORMULAIRE ARTISTE */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl">
          <h3 className="text-lg font-bold mb-4 text-emerald-400 flex items-center gap-2"><Mic size={18}/> Créer un Artiste</h3>
          
          {messageArtist.text && (
            <div className={`mb-4 p-3 rounded-lg flex items-center gap-2 text-sm ${messageArtist.type === 'success' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
              {messageArtist.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
              {messageArtist.text}
            </div>
          )}

          <form onSubmit={handleAddArtist} className="space-y-4">
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Nom</label>
              <input type="text" required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-emerald-500" value={newArtist.nom} onChange={(e) => setNewArtist({...newArtist, nom: e.target.value})} disabled={loadingArtist} />
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Genre</label>
              <input type="text" required placeholder="Ex: Rap, Mandingue" className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-emerald-500" value={newArtist.genre} onChange={(e) => setNewArtist({...newArtist, genre: e.target.value})} disabled={loadingArtist} />
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Bio</label>
              <textarea rows="2" className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-emerald-500" value={newArtist.bio} onChange={(e) => setNewArtist({...newArtist, bio: e.target.value})} disabled={loadingArtist}></textarea>
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">URL Image (optionnel)</label>
              <input type="url" placeholder="https://..." className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-emerald-500" value={newArtist.imageUrl} onChange={(e) => setNewArtist({...newArtist, imageUrl: e.target.value})} disabled={loadingArtist} />
            </div>
            <button type="submit" disabled={loadingArtist} className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-600 disabled:cursor-not-allowed p-2.5 rounded-xl text-sm font-bold transition">
              {loadingArtist ? 'En cours...' : 'Enregistrer'}
            </button>
          </form>
        </div>

        {/* FORMULAIRE ALBUM */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl">
          <h3 className="text-lg font-bold mb-4 text-blue-400 flex items-center gap-2"><Disc size={18}/> Créer un Album</h3>
          
          {messageAlbum.text && (
            <div className={`mb-4 p-3 rounded-lg flex items-center gap-2 text-sm ${messageAlbum.type === 'success' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
              {messageAlbum.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
              {messageAlbum.text}
            </div>
          )}

          <form onSubmit={handleAddAlbum} className="space-y-4">
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Titre de l'album</label>
              <input type="text" required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-blue-500" value={newAlbum.titre} onChange={(e) => setNewAlbum({...newAlbum, titre: e.target.value})} disabled={loadingAlbum} />
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Artiste</label>
              <select required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-blue-500" value={newAlbum.artiste_id} onChange={(e) => setNewAlbum({...newAlbum, artiste_id: e.target.value})} disabled={loadingAlbum}>
                <option value="">-- Sélectionner --</option>
                {artists.map(art => <option key={art.id} value={art.id}>{art.nom}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Année de sortie</label>
              <input 
                type="number" 
                placeholder="Ex: 2026"
                value={newAlbum.dateSortie || ''} 
                onChange={(e) => setNewAlbum({...newAlbum, dateSortie: e.target.value})} 
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                disabled={loadingAlbum}
              />
            </div>

            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">URL de la Couverture</label>
              <input 
                type="url" 
                placeholder="https://images.unsplash.com/..."
                value={newAlbum.coverUrl || ''} 
                onChange={(e) => setNewAlbum({...newAlbum, coverUrl: e.target.value})} 
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                disabled={loadingAlbum}
              />
            </div>
            <button type="submit" disabled={loadingAlbum} className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed p-2.5 rounded-xl text-sm font-bold transition">
              {loadingAlbum ? 'En cours...' : 'Enregistrer'}
            </button>
          </form>
        </div>

        {/* FORMULAIRE MORCEAU */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl">
          <h3 className="text-lg font-bold mb-4 text-purple-400 flex items-center gap-2"><FolderPlus size={18}/> Ajouter une Piste</h3>
          
          {messageTrack.text && (
            <div className={`mb-4 p-3 rounded-lg flex items-center gap-2 text-sm ${messageTrack.type === 'success' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
              {messageTrack.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
              {messageTrack.text}
            </div>
          )}

          <form onSubmit={handleAddTrack} className="space-y-4">
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Artiste</label>
              <select required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-purple-500" value={newTrack.artiste_id} onChange={(e) => setNewTrack({...newTrack, artiste_id: e.target.value, album_id: ''})} disabled={loadingTrack}>
                <option value="">-- Sélectionner un artiste --</option>
                {artists.map(art => <option key={art.id} value={art.id}>{art.nom}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Album</label>
              <select required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-purple-500" value={newTrack.album_id} onChange={(e) => setNewTrack({...newTrack, album_id: e.target.value})} disabled={loadingTrack || !newTrack.artiste_id}>
                <option value="">-- Choisir l'album --</option>
                {filteredAlbums.map(alb => <option key={alb.id} value={alb.id}>{alb.titre}</option>)}
              </select>
              {newTrack.artiste_id && filteredAlbums.length === 0 && (
                <p className="text-xs text-orange-400 mt-1">Aucun album pour cet artiste</p>
              )}
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Titre</label>
              <input type="text" required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-purple-500" value={newTrack.titre} onChange={(e) => setNewTrack({...newTrack, titre: e.target.value})} disabled={loadingTrack} />
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Durée (en secondes)</label>
              <input type="number" required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-purple-500" value={newTrack.duree} onChange={(e) => setNewTrack({...newTrack, duree: e.target.value})} disabled={loadingTrack} />
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">URL Audio</label>
              <input type="url" required placeholder="https://example.com/audio.mp3" className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-purple-500" value={newTrack.audioUrl} onChange={(e) => setNewTrack({...newTrack, audioUrl: e.target.value})} disabled={loadingTrack} />
            </div>
            <button type="submit" disabled={loadingTrack} className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-gray-600 disabled:cursor-not-allowed p-2.5 rounded-xl text-sm font-bold transition">
              {loadingTrack ? 'En cours...' : 'Créer le morceau'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}