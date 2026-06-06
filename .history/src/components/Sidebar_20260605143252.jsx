import { LayoutDashboard, Users, Disc, PlusCircle } from 'lucide-react'

const menuItems = [
  { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { id: 'catalogue', label: 'Artistes & Catalogue', icon: Users },
  { id: 'albums', label: 'Albums', icon: Disc },
  { id: 'ajout', label: 'Ajouter du contenu', icon: PlusCircle },
]

export default function Sidebar({ vueActuelle, setVueActuelle }) {
  return (
    <div className="w-64 bg-gray-800 p-4 flex flex-col">
      <h1 className="text-2xl font-bold mb-8 text-center">
        🎵 Mon Catalogue
      </h1>
      
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setVueActuelle(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              vueActuelle === item.id 
                ? 'bg-purple-600 text-white' 
                : 'hover:bg-gray-700 text-gray-300'
            }`}
          >
            <item.icon size={20} />
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  )
}