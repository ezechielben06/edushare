import { 
  BookOpen, Star, History, Download, 
  TrendingUp, Clock, Award, Zap,
  ChevronRight, Filter, Users, Calendar
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  
  const mainMenuItems = [
    { 
      icon: <BookOpen size={20} />, 
      label: 'Explorer', 
      path: '/browse',
      count: '1,250+'
    },
    { 
      icon: <TrendingUp size={20} />, 
      label: 'Tendances', 
      path: '/browse?sort=trending',
      badge: '🔥'
    },
    { 
      icon: <Star size={20} />, 
      label: 'Favoris', 
      path: '/favorites',
      count: '12'
    },
    { 
      icon: <History size={20} />, 
      label: 'Historique', 
      path: '/history'
    },
    { 
      icon: <Download size={20} />, 
      label: 'Mes téléchargements', 
      path: '/downloads',
      count: '45'
    },
    { 
      icon: <Award size={20} />, 
      label: 'Mes contributions', 
      path: '/profile?tab=resources',
      count: '12'
    },
  ];

  const quickFilters = [
    { label: 'Informatique', count: 342, color: 'bg-blue-500' },
    { label: 'Génie Civil', count: 215, color: 'bg-emerald-500' },
    { label: 'Commerce', count: 187, color: 'bg-purple-500' },
    { label: 'Médecine', count: 156, color: 'bg-red-500' },
    { label: 'Droit', count: 98, color: 'bg-amber-500' },
  ];

  const recentSearches = [
    'Algorithmique',
    'Base de données',
    'Marketing digital',
    'Mécanique des fluides'
  ];

  const isActive = (path) => {
    if (path === '/browse' && location.pathname === '/browse') return true;
    if (path.includes('?') && location.pathname + location.search === path) return true;
    return location.pathname === path;
  };

  return (
    <aside className="w-80 bg-gradient-to-b from-white to-gray-50 rounded-2xl shadow-soft p-6">
      {/* User Stats */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="size-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
            <Zap className="size-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Bon retour !</h3>
            <p className="text-sm text-gray-600">150 points de réputation</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
            <div className="text-xl font-bold text-blue-600">12</div>
            <div className="text-xs text-blue-800">Partagés</div>
          </div>
          <div className="text-center p-3 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl">
            <div className="text-xl font-bold text-emerald-600">45</div>
            <div className="text-xs text-emerald-800">Téléchargés</div>
          </div>
          <div className="text-center p-3 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl">
            <div className="text-xl font-bold text-amber-600">8</div>
            <div className="text-xs text-amber-800">Favoris</div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="space-y-1 mb-8">
        {mainMenuItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all group ${
              isActive(item.path)
                ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`${isActive(item.path) ? 'text-white' : 'text-gray-500'}`}>
                {item.icon}
              </div>
              <span className="font-medium">{item.label}</span>
            </div>
            
            <div className="flex items-center gap-2">
              {item.badge && (
                <span className="text-xs">{item.badge}</span>
              )}
              {item.count && (
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  isActive(item.path)
                    ? 'bg-white/20'
                    : 'bg-gray-200 text-gray-700'
                }`}>
                  {item.count}
                </span>
              )}
              <ChevronRight 
                size={16} 
                className={`transition-transform group-hover:translate-x-1 ${
                  isActive(item.path) ? 'text-white' : 'text-gray-400'
                }`}
              />
            </div>
          </Link>
        ))}
      </nav>

      {/* Quick Filters */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
            <Filter size={16} />
            FILTRES RAPIDES
          </h3>
          <button className="text-xs text-primary-600 hover:text-primary-700">
            Tout voir
          </button>
        </div>
        
        <div className="space-y-2">
          {quickFilters.map((filter, index) => (
            <button
              key={index}
              className="flex items-center justify-between w-full px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className={`${filter.color} size-2 rounded-full`} />
                <span>{filter.label}</span>
              </div>
              <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full">
                {filter.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Searches */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Clock size={16} />
          RECHERCHES RÉCENTES
        </h3>
        
        <div className="space-y-2">
          {recentSearches.map((search, index) => (
            <button
              key={index}
              className="flex items-center justify-between w-full px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Calendar size={14} className="text-gray-400" />
                <span>{search}</span>
              </div>
              <ChevronRight size={14} className="text-gray-400 group-hover:text-gray-600" />
            </button>
          ))}
        </div>
      </div>

      {/* Community Stats */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-700">Communauté active</span>
          <Users size={14} className="text-gray-400" />
        </div>
        <div className="flex -space-x-2 mb-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div 
              key={i}
              className="size-8 bg-gradient-to-br from-primary-100 to-accent-100 rounded-full border-2 border-white"
            />
          ))}
          <div className="size-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center text-xs font-medium text-gray-700">
            5k+
          </div>
        </div>
        <p className="text-xs text-gray-500">
          Rejoignez 5,000+ étudiants actifs
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;