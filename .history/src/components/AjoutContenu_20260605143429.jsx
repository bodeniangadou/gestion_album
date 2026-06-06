import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

export default function AjoutContenu({ 
  artistes, setArtistes, 
  albums, setAlbums, 
  morceaux, setMorceaux 
}) {
  const [nouvelArtiste, setNouvelArtiste] = useState({
    nom: '', genre: '', biographie: '', image_url: ''
  })

  const handleAjoutArtiste = (e) => {
    e.preventDefault()
    const artiste = { ...nouvelArtiste, id: uuidv4() }
    setArtistes([...artistes, artiste])
    setNouvelArtiste({ nom: '', genre: '', biographie: '', image_url: '' })
    alert('Artiste ajouté !')
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold mb-8">Ajouter du contenu</h1>
      
      {/* Formulaire Artiste */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">Ajouter un artiste</h2>
        <form onSubmit={handleAjoutArtiste} className="space-y-4">
          <input
            type="text"
            placeholder="Nom"
            value={nouvelArtiste.nom}
            onChange={(e) => setNouvelArtiste({...nouvelArtiste, nom: e.target.value})}
            className="w-full p-2 rounded bg-gray-700 text-white"
            required
          />
          <input
            type="text"
            placeholder="Genre"
            value={nouvelArtiste.genre}
            onChange={(e) => setNouvelArtiste({...nouvelArtiste, genre: e.target.value})}
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
          <textarea
            placeholder="Biographie"
            value={nouvelArtiste.biographie}
            onChange={(e) => setNouvelArtiste({...nouvelArtiste, biographie: e.target.value})}
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
          <input
            type="text"
            placeholder="URL Image"
            value={nouvelArtiste.image_url}
            onChange={(e) => setNouvelArtiste({...nouvelArtiste, image_url: e.target.value})}
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
          <button type="submit" className="bg-purple-600 px-4 py-2 rounded hover:bg-purple-700">
            Ajouter l'artiste
          </button>
        </form>
      </div>
    </div>
  )
}