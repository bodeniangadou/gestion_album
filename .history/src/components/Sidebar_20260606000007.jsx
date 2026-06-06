import React from 'react';
import { Music, Mic, PlusCircle, LayoutDashboard, Disc } from 'lucide-react';

export default function Sidebar({ activePage, setActivePage, resetNavigation }) {
  return (
    <aside className="w-64 bg-gray-950 p-6 flex flex-col justify-between border-r border-gray-800 h-screen sticky top-0">
      <div>
        <div className="flex items-center gap-3 mb-10">
          <Music className="text-emerald-500 w-8 h-8" />
          <h5 className="text-xl font-black tracking-wider text-emerald-400">Gestion d'albums</h6>
        </div>
        
        <nav className="space-y-2">
          <button 
            onClick={() => { setActivePage('dashboard'); resetNavigation(); }} 
            className={`flex items-center gap-4 w-full p-3 rounded-xl font-medium transition ${activePage === 'dashboard' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:bg-gray-900'}`}
          >
            <LayoutDashboard size={20} /> Tableau de bord
          </button>
          
          <button 
            onClick={() => { setActivePage('artists'); resetNavigation(); }} 
            className={`flex items-center gap-4 w-full p-3 rounded-xl font-medium transition ${activePage === 'artists' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:bg-gray-900'}`}
          >
            <Mic size={20} /> Artistes
          </button>

          <button 
            onClick={() => { setActivePage('albums'); resetNavigation(); }} 
            className={`flex items-center gap-4 w-full p-3 rounded-xl font-medium transition ${activePage === 'albums' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:bg-gray-900'}`}
          >
            <Disc size={20} /> Tous les Albums
          </button>
          
          <button 
            onClick={() => setActivePage('add')} 
            className={`flex items-center gap-4 w-full p-3 rounded-xl font-medium transition ${activePage === 'add' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:bg-gray-900'}`}
          >
            <PlusCircle size={20} /> Ajouter du contenu
          </button>
        </nav>
      </div>
      <div className="text-xs text-gray-600 text-center border-t border-gray-800 pt-4 font-mono">
        Projet Tutoré • Licence II
      </div>
    </aside>
  );
}