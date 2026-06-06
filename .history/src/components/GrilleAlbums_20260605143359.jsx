export default function GrilleAlbums({ albums, onSelectAlbum }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {albums.map((album) => (
        <div 
          key={album.id}
          onClick={() => onSelectAlbum(album)}
          className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-200"
        >
          <img 
            src={album.cover_url} 
            alt={album.titre}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold">{album.titre}</h3>
            <p className="text-gray-400">Sortie: {album.date_sortie}</p>
          </div>
        </div>
      ))}
    </div>
  )
}