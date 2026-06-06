import GrilleAlbums from './GrilleAlbums'

export default function AlbumsListe({ albums, artistes }) {
  const albumsWithArtist = albums.map(album => ({
    ...album,
    artisteNom: artistes.find(a => a.id === album.artiste_id)?.nom || 'Inconnu'
  }))

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Tous les albums</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {albumsWithArtist.map((album) => (
          <div key={album.id} className="bg-gray-800 rounded-lg overflow-hidden">
            <img 
              src={album.cover_url} 
              alt={album.titre}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-bold">{album.titre}</h3>
              <p className="text-purple-400">{album.artisteNom}</p>
              <p className="text-gray-400">Sortie: {album.date_sortie}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}