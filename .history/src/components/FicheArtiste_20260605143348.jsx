export default function FicheArtiste({ artiste }) {
  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex gap-6">
        <img 
          src={artiste.image_url} 
          alt={artiste.nom}
          className="w-32 h-32 rounded-full object-cover"
        />
        <div>
          <h2 className="text-3xl font-bold">{artiste.nom}</h2>
          <p className="text-purple-400 mt-1">{artiste.genre}</p>
          <p className="text-gray-300 mt-4">{artiste.biographie}</p>
        </div>
      </div>
    </div>
  )
}