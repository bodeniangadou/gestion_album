import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import ArtistesCatalogue from './components/ArtistesCatalogue'
import AlbumsListe from './components/AlbumsListe'
import AjoutContenu from './components/AjoutContenu'
import { useLocalStorage } from './hooks/useLocalStorage'
import { artistesInitiaux, albumsInitiaux, morceauxInitiaux } from './data/seedData'

function App() {
  const [vueActuelle, setVueActuelle] = useState('dashboard')
  const [artistes, setArtistes] = useLocalStorage('artistes', artistesInitiaux)
  const [albums, setAlbums] = useLocalStorage('albums', albumsInitiaux)
  const [morceaux, setMorceaux] = useLocalStorage('morceaux', morceauxInitiaux)

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar vueActuelle={vueActuelle} setVueActuelle={setVueActuelle} />
      
      <div className="flex-1 overflow-y-auto p-6">
        {vueActuelle === 'dashboard' && (
          <Dashboard artistes={artistes} albums={albums} morceaux={morceaux} />
        )}
        {vueActuelle === 'catalogue' && (
          <ArtistesCatalogue artistes={artistes} albums={albums} morceaux={morceaux} />
        )}
        {vueActuelle === 'albums' && (
          <AlbumsListe albums={albums} artistes={artistes} />
        )}
        {vueActuelle === 'ajout' && (
          <AjoutContenu 
            artistes={artistes} 
            setArtistes={setArtistes}
            albums={albums}
            setAlbums={setAlbums}
            morceaux={morceaux}
            setMorceaux={setMorceaux}
          />
        )}
      </div>
    </div>
  )
}

export default App