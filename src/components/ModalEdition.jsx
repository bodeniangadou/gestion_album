import React, { useState, useEffect } from 'react';
import { X, AlertCircle, CheckCircle } from 'lucide-react';

export default function ModalEdition({ isOpen, item, type, onClose, onSave }) {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (item) {
      // Normalisation pour le formulaire React
      const normalized = {
        ...item,
        imageUrl: item.imageUrl || item.image_url,
        coverUrl: item.coverUrl || item.cover_url,
        dateSortie: item.dateSortie || item.date_sortie,
        audioUrl: item.audioUrl || item.audio_url
      };
      setFormData(normalized);
    }
  }, [item]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let dataToSend = {};

      if (type === 'album') {
        // Extraction de l'année si c'est un format de date complet (AAAA-MM-JJ)
        let annee = formData.dateSortie;
        if (formData.dateSortie && typeof formData.dateSortie === 'string' && formData.dateSortie.includes('-')) {
          annee = parseInt(formData.dateSortie.split('-')[0], 10);
        } else if (formData.dateSortie) {
          annee = parseInt(formData.dateSortie, 10);
        }

        // On construit l'objet STRICTEMENT avec le format attendu par Spring Boot
        dataToSend = {
          id: formData.id,
          titre: formData.titre,
          date_sortie: annee,          // 👈 Aligné sur @JsonProperty("date_sortie")
          cover_url: formData.coverUrl  // 👈 Aligné sur @JsonProperty("cover_url")
        };

        // Conservation de la relation avec l'artiste pour éviter de casser la contrainte MySQL
        if (formData.artiste) {
          dataToSend.artiste = formData.artiste;
        } else if (formData.artiste_id) {
          dataToSend.artiste = { id: parseInt(formData.artiste_id, 10) };
        }
      } 
      
      else if (type === 'artiste') {
        dataToSend = {
          id: formData.id,
          nom: formData.nom,
          genre: formData.genre,
          bio: formData.bio,
          image_url: formData.imageUrl // 👈 Aligné sur @JsonProperty("image_url")
        };
      } 
      
      else if (type === 'morceau') {
        dataToSend = {
          id: formData.id,
          titre: formData.titre,
          duree: formData.duree ? parseInt(formData.duree, 10) : null,
          audio_url: formData.audioUrl
        };
        if (formData.album) {
          dataToSend.album = formData.album;
        }
      }

      // Envoi du payload corrigé à la fonction de sauvegarde centrale de App.js
      await onSave(dataToSend);
      
      setMessage({ type: 'success', text: `${type} modifié(e) avec succès!` });
      setTimeout(() => {
        setMessage({ type: '', text: '' });
        onClose();
      }, 1500);
    } catch (error) {
      console.error('Erreur détaillée:', error);
      setMessage({ type: 'error', text: error.message || 'Une erreur est survenue' });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !item) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full mx-4 border border-gray-700">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold capitalize">Modifier {type}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {message.text && (
          <div className={`flex items-center gap-2 p-3 rounded-lg mb-4 ${
            message.type === 'success' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'
          }`}>
            {message.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
            <span className="text-sm">{message.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {type === 'artiste' && (
            <>
              <div>
                <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Nom</label>
                <input 
                  type="text" 
                  name="nom" 
                  value={formData.nom || ''} 
                  onChange={handleChange} 
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-emerald-500" 
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Genre</label>
                <input 
                  type="text" 
                  name="genre" 
                  value={formData.genre || ''} 
                  onChange={handleChange} 
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Bio</label>
                <textarea 
                  name="bio" 
                  value={formData.bio || ''} 
                  onChange={handleChange} 
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 resize-none h-20"
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">URL Image</label>
                <input 
                  type="url" 
                  name="imageUrl" 
                  value={formData.imageUrl || ''} 
                  onChange={handleChange} 
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                  disabled={loading}
                />
              </div>
            </>
          )}

          {type === 'album' && (
            <>
              <div>
                <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Titre</label>
                <input 
                  type="text" 
                  name="titre" 
                  value={formData.titre || ''} 
                  onChange={handleChange} 
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Date de sortie (Année)</label>
                <input 
                  type="number" 
                  name="dateSortie" 
                  placeholder="Ex: 2026"
                  value={formData.dateSortie || ''} 
                  onChange={handleChange} 
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">URL Couverture</label>
                <input 
                  type="url" 
                  name="coverUrl" 
                  value={formData.coverUrl || ''} 
                  onChange={handleChange} 
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  disabled={loading}
                />
              </div>
            </>
          )}

          {type === 'morceau' && (
            <>
              <div>
                <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Titre</label>
                <input 
                  type="text" 
                  name="titre" 
                  value={formData.titre || ''} 
                  onChange={handleChange} 
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Durée (secondes)</label>
                <input 
                  type="number" 
                  name="duree" 
                  value={formData.duree || ''} 
                  onChange={handleChange} 
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">URL Audio</label>
                <input 
                  type="url" 
                  name="audioUrl" 
                  value={formData.audioUrl || ''} 
                  onChange={handleChange} 
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                  disabled={loading}
                />
              </div>
            </>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-500 hover:to-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed p-2.5 rounded-xl text-sm font-bold transition"
          >
            {loading ? 'En cours...' : 'Enregistrer les modifications'}
          </button>
        </form>
      </div>
    </div>
  );
}