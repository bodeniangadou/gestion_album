import React, { useState, useEffect } from 'react';
import { X, AlertCircle, CheckCircle } from 'lucide-react';

export default function ModalEdition({ isOpen, item, type, onClose, onSave }) {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
useEffect(() => {
    if (item) {
      // On normalise TOUT en camelCase pour que le formulaire React comprenne
      const normalized = {
        ...item,
        imageUrl: item.imageUrl || item.image_url,
        coverUrl: item.coverUrl || item.cover_url,
        dateSortie: item.dateSortie || item.date_sortie,
        audioUrl: item.audioUrl || item.audio_url // Ajouté aussi pour le morceau au cas où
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
      // 1. On prépare la copie propre des données
      let dataToSend = { ...formData };

      if (type === 'album') {
        // Si l'utilisateur a sélectionné une date complète (ex: "2026-06-05")
        // on extrait uniquement l'année pour correspondre à l'Integer attendu par Java
        if (formData.dateSortie && typeof formData.dateSortie === 'string' && formData.dateSortie.includes('-')) {
          dataToSend.dateSortie = parseInt(formData.dateSortie.split('-')[0], 10);
        } else if (formData.dateSortie) {
          dataToSend.dateSortie = parseInt(formData.dateSortie, 10);
        }

        // On s'assure que les variables camelCase attendues par Java reçoivent bien les bonnes valeurs
        dataToSend.coverUrl = formData.coverUrl;
        
        // On s'assure également de reconstruire la relation ManyToOne attendue par Hibernate
        if (formData.artiste_id) {
          dataToSend.artiste = { id: parseInt(formData.artiste_id, 10) };
        }
      }

      if (type === 'morceau') {
        dataToSend.audioUrl = formData.audioUrl;
        if (formData.duree) dataToSend.duree = parseInt(formData.duree, 10);
      }

      // ⚠️ IMPORTANT : On ne SUPPRIME PLUS dataToSend.coverUrl ni dataToSend.dateSortie !
      // On envoie l'objet contenant les variables camelCase à l'API.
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
const handleDelete = async (id) => {
  // Une petite confirmation de sécurité pour éviter les clics par erreur
  if (window.confirm("Voulez-vous vraiment supprimer cet artiste ?")) {
    try {
      // On appelle le service de ton fichier api.js
      await artisteService.delete(id);
      
      // Si ça réussit, on recharge la liste des artistes
      chargerArtistes(); 
      alert("Artiste supprimé avec succès !");
    } catch (error) {
      console.error("Erreur suppression:", error);
      
      // C'est ici que le message "Impossible de supprimer..." configuré dans Spring Boot va s'afficher !
      alert("Suppression impossible : Cet artiste possède des albums associés. Supprimez d'abord ses albums.");
    }
  }
};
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
w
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
                <label className="block text-xs uppercase text-gray-400 mb-1 font-bold">Date de sortie</label>
                <input 
                  type="date" 
                  name="dateSortie" 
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
