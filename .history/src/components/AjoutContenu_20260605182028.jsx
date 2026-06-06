import React, { useState } from 'react';
import { Mic, Disc, FolderPlus, AlertCircle, CheckCircle } from 'lucide-react';
import { artisteService, albumService, morceauxService } from '../services/api';

export default function AjoutContenu({ artists, albums, onAddArtist, onAddAlbum, onAddTrack }) {
  const [newArtist, setNewArtist] = useState({ nom: '', genre: '', bio: '', imageUrl: '' });
  const [newAlbum, setNewAlbum] = useState({ titre: '', artiste_id: '' });
  const [newTrack, setNewTrack] = useState({ titre: '', duree: '', album_id: '' });

  const [loadingArtist, setLoadingArtist] = useState(false);
  const [loadingAlbum, setLoadingAlbum] = useState(false);
  const [loadingTrack, setLoadingTrack] = useState(false);

  const [messageArtist, setMessageArtist] = useState({ type: '', text: '' });
  const [messageAlbum, setMessageAlbum] = useState({ type: '', text: '' });
  const [messageTrack, setMessageTrack] = useState({ type: '', text: '' });

  return (
    <div>
      <h2 className="text-3xl font-extrabold mb-6">Ajouter du contenu au catalogue</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* FORMULAIRE ARTISTE */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl">
          <h3 className="text-lg font-bold mb-4 text-emerald-400 flex items-center gap-2"><Mic size={18}/> Créer un Artiste</h3>
          <form onSubmit={(e) => { e.preventDefault(); onAddArtist(newArtist); setNewArtist({ nom: '', genre: '', bio: '' }); }} className="space-y-4">
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Nom</label>
              <input type="text" required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-emerald-500" value={newArtist.nom} onChange={(e) => setNewArtist({...newArtist, nom: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Genre</label>
              <input type="text" required placeholder="Ex: Rap, Mandingue" className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-emerald-500" value={newArtist.genre} onChange={(e) => setNewArtist({...newArtist, genre: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Bio</label>
              <textarea rows="3" className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-emerald-500" value={newArtist.bio} onChange={(e) => setNewArtist({...newArtist, bio: e.target.value})}></textarea>
            </div>
            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 p-2.5 rounded-xl text-sm font-bold transition">Enregistrer</button>
          </form>
        </div>

        {/* FORMULAIRE ALBUM */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl">
          <h3 className="text-lg font-bold mb-4 text-blue-400 flex items-center gap-2"><Disc size={18}/> Créer un Album</h3>
          <form onSubmit={(e) => { e.preventDefault(); onAddAlbum(newAlbum); setNewAlbum({ titre: '', date_sortie: '', artiste_id: '' }); }} className="space-y-4">
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Titre de l'album</label>
              <input type="text" required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-blue-500" value={newAlbum.titre} onChange={(e) => setNewAlbum({...newAlbum, titre: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Année</label>
              <input type="number" required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-blue-500" value={newAlbum.date_sortie} onChange={(e) => setNewAlbum({...newAlbum, date_sortie: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Artiste</label>
              <select required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-blue-500" value={newAlbum.artiste_id} onChange={(e) => setNewAlbum({...newAlbum, artiste_id: e.target.value})}>
                <option value="">-- Sélectionner --</option>
                {artists.map(art => <option key={art.id} value={art.id}>{art.nom}</option>)}
              </select>
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 p-2.5 rounded-xl text-sm font-bold transition">Enregistrer</button>
          </form>
        </div>

        {/* FORMULAIRE MORCEAU */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl">
          <h3 className="text-lg font-bold mb-4 text-purple-400 flex items-center gap-2"><FolderPlus size={18}/> Ajouter une Piste</h3>
          <form onSubmit={(e) => { e.preventDefault(); if(newTrack.file) { onAddTrack(newTrack); setNewTrack({ titre: '', numero_piste: '', album_id: '', file: null }); } }} className="space-y-4">
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Titre</label>
              <input type="text" required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-purple-500" value={newTrack.titre} onChange={(e) => setNewTrack({...newTrack, titre: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">N° Piste</label>
              <input type="number" required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-purple-500" value={newTrack.numero_piste} onChange={(e) => setNewTrack({...newTrack, numero_piste: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Album cible</label>
              <select required className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-purple-500" value={newTrack.album_id} onChange={(e) => setNewTrack({...newTrack, album_id: e.target.value})}>
                <option value="">-- Choisir l'album --</option>
                {albums.map(alb => <option key={alb.id} value={alb.id}>{alb.titre}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Fichier (MP3)</label>
              <input type="file" accept="audio/*" required className="w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-purple-600/20 file:text-purple-400 cursor-pointer" onChange={(e) => setNewTrack({...newTrack, file: e.target.files[0]})} />
            </div>
            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-500 p-2.5 rounded-xl text-sm font-bold transition">Charger le son</button>
          </form>
        </div>

      </div>
    </div>
  );
}