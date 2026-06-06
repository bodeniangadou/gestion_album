import { useState } from 'react'
import GrilleArtistes from './GrilleArtistes'
import FicheArtiste from './FicheArtiste'
import GrilleAlbums from './GrilleAlbums'

export default function ArtistesCatalogue({ artistes, albums, morceaux }) {
  const [selectedArtist, setSelectedArtist] = useState(null)
  const [selectedAlbum, setSelectedAlbum] = useState(null)

  if (selectedAlbum) {
    return (
      <div>
        <button 
          onClick={() => setSelectedAlbum(null)}
          className="mb-4 text-purple-400 hover:text-purple-300"
        >
          ← Retour à l'artiste
        </button>
        {/* Ici on ajoutera DetailsAlbum plus tard */}
        <div>Détails de l'album: {selectedAlbum.titre}</div>
      </div>
    )
  }

  if (selectedArtist) {
    const artistAlbums = albums.filter(album => album.artiste_id === selectedArtist.id)
    return (
      <div>
        <button 
          onClick={() => setSelectedArtist(null)}
          className="mb-4 text-purple-400 hover:text-purple-300"
        >
          ← Retour aux artistes
        </button>
        <FicheArtiste artiste={selectedArtist} />
        <h2 className="text-2xl font-bold mt-8 mb-4">Albums</h2>
        <GrilleAlbums 
          albums={artistAlbums} 
          onSelectAlbum={setSelectedAlbum}
        />
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Artistes & Catalogue</h1>
      <GrilleArtistes 
        artistes={artistes} 
        onSelectArtist={setSelectedArtist}
      />
    </div>
  )
}