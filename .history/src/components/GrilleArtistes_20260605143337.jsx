export default function GrilleArtistes({ artistes, onSelectArtist }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {artistes.map((artiste) => (
        <div 
          key={artiste.id}
          onClick={() => onSelectArtist(artiste)}
          className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-200"
        >
          <img 
            src={artiste.image_url} 
            alt={artiste.nom}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold">{artiste.nom}</h3>
            <p className="text-gray-400">{artiste.genre}</p>
          </div>
        </div>
      ))}
    </div>
  )
}