import { Users, Album, Music } from 'lucide-react'

export default function Dashboard({ artistes, albums, morceaux }) {
  const stats = [
    { 
      title: 'Artistes', 
      value: artistes.length, 
      icon: Users, 
      color: 'bg-blue-500' 
    },
    { 
      title: 'Albums', 
      value: albums.length, 
      icon: Album, 
      color: 'bg-green-500' 
    },
    { 
      title: 'Morceaux', 
      value: morceaux.length, 
      icon: Music, 
      color: 'bg-purple-500' 
    },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Tableau de bord</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-gray-800 rounded-lg p-6 hover:bg-gray-750 transition">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <span className="text-3xl font-bold">{stat.value}</span>
            </div>
            <h3 className="text-gray-400">{stat.title}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}