import { useState } from 'react';
import { 
  User, Mail, Phone, GraduationCap, 
  Calendar, Star, Download, FileText,
  Settings, LogOut, Award, TrendingUp,
  Share2, Heart, Edit2, CheckCircle,
  ChevronRight, Bell, CreditCard, Shield
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Card, { CardHeader, CardBody, CardFooter } from '../components/Common/Card';

const Profile = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Si pas d'utilisateur
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center">
        <div className="text-center max-w-md p-8">
          <div className="size-20 bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <User className="size-10 text-primary-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Veuillez vous connecter
          </h1>
          <p className="text-gray-600 mb-8">
            Connectez-vous pour accéder à votre profil et à toutes les fonctionnalités
          </p>
          <div className="space-y-4">
            <a
              href="/login"
              className="inline-block w-full px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-xl hover:shadow-lg transition-all"
            >
              Se connecter
            </a>
            <a
              href="/register"
              className="inline-block w-full px-6 py-3 border-2 border-primary-500 text-primary-600 font-medium rounded-xl hover:bg-primary-50 transition-colors"
            >
              Créer un compte
            </a>
          </div>
        </div>
      </div>
    );
  }

  const stats = [
    { icon: <FileText size={20} />, label: 'Ressources partagées', value: '12', change: '+2', color: 'text-blue-600' },
    { icon: <Download size={20} />, label: 'Téléchargements', value: '45', change: '+12', color: 'text-emerald-600' },
    { icon: <Star size={20} />, label: 'Points de réputation', value: user.points || '150', change: '+25', color: 'text-amber-600' },
    { icon: <Award size={20} />, label: 'Niveau', value: 'Expert', change: '', color: 'text-purple-600' },
  ];

  const recentUploads = [
    { id: 1, titre: "Cours d'Algorithmique", date: "2024-01-15", downloads: 45, rating: 4.8 },
    { id: 2, titre: "TD Base de données", date: "2024-01-10", downloads: 32, rating: 4.5 },
    { id: 3, titre: "Présentation Marketing", date: "2024-01-05", downloads: 28, rating: 4.9 },
  ];

  const achievements = [
    { icon: <Share2 size={16} />, title: 'Première ressource', description: 'Vous avez partagé votre première ressource', unlocked: true },
    { icon: <Heart size={16} />, title: 'Popularité', description: 'Une de vos ressources a dépassé 50 téléchargements', unlocked: true },
    { icon: <TrendingUp size={16} />, title: 'Contributeur actif', description: 'Partagez 10 ressources', unlocked: false },
    { icon: <Star size={16} />, title: 'Étoile montante', description: 'Atteignez 500 points de réputation', unlocked: false },
  ];

  const quickActions = [
    { icon: <Upload size={20} />, label: 'Partager une ressource', href: '/upload', color: 'bg-blue-100 text-blue-600' },
    { icon: <FileText size={20} />, label: 'Mes ressources', href: '/profile?tab=resources', color: 'bg-emerald-100 text-emerald-600' },
    { icon: <Heart size={20} />, label: 'Favoris', href: '/favorites', color: 'bg-pink-100 text-pink-600' },
    { icon: <Settings size={20} />, label: 'Paramètres', href: '/settings', color: 'bg-gray-100 text-gray-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header Gradient */}
      <div className="bg-gradient-to-r from-primary-500 to-accent-500">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="size-24 bg-gradient-to-br from-white to-gray-100 rounded-2xl flex items-center justify-center">
                  <User className="size-12 text-primary-600" />
                </div>
                <button className="absolute -bottom-2 -right-2 size-10 bg-white border-2 border-gray-100 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                  <Edit2 size={16} className="text-gray-700" />
                </button>
              </div>
              
              <div>
                <h1 className="text-3xl font-bold text-white">
                  {user.prenom} {user.nom}
                </h1>
                <p className="text-primary-100 mt-2">{user.email}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/20 text-white text-sm font-medium rounded-full">
                    <GraduationCap size={14} />
                    {user.filiere}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/20 text-white text-sm font-medium rounded-full">
                    <Award size={14} />
                    Niveau Expert
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm text-white border border-white/20 font-medium rounded-xl hover:bg-white/20 transition-all">
                <Settings size={18} />
                Paramètres
              </button>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-medium rounded-xl hover:bg-gray-50 hover:shadow-lg transition-all"
              >
                <LogOut size={18} />
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            {/* Quick Stats */}
            <Card className="mb-6">
              <CardBody>
                <h3 className="text-lg font-semibold mb-6">Statistiques</h3>
                <div className="space-y-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`${stat.color}`}>
                          {stat.icon}
                        </div>
                        <span className="text-gray-700">{stat.label}</span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-900 text-lg">{stat.value}</span>
                          {stat.change && (
                            <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                              {stat.change}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            {/* Quick Actions */}
            <Card className="mb-6">
              <CardBody>
                <h3 className="text-lg font-semibold mb-6">Actions rapides</h3>
                <div className="space-y-3">
                  {quickActions.map((action, index) => (
                    <a
                      key={index}
                      href={action.href}
                      className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`${action.color} size-10 rounded-lg flex items-center justify-center`}>
                          {action.icon}
                        </div>
                        <span className="font-medium text-gray-900">{action.label}</span>
                      </div>
                      <ChevronRight size={18} className="text-gray-400 group-hover:text-gray-600" />
                    </a>
                  ))}
                </div>
              </CardBody>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader gradient>
                <h3 className="text-lg font-semibold text-white">Récompenses</h3>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className={`size-10 rounded-lg flex items-center justify-center ${
                        achievement.unlocked 
                          ? 'bg-gradient-to-br from-amber-100 to-yellow-100 text-amber-600' 
                          : 'bg-gray-100 text-gray-400'
                      }`}>
                        {achievement.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-medium ${
                          achievement.unlocked ? 'text-gray-900' : 'text-gray-400'
                        }`}>
                          {achievement.title}
                        </h4>
                        <p className="text-sm text-gray-500">{achievement.description}</p>
                      </div>
                      {achievement.unlocked ? (
                        <CheckCircle size={16} className="text-emerald-500" />
                      ) : (
                        <div className="size-6 border-2 border-gray-300 rounded-full"></div>
                      )}
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex overflow-x-auto mb-8">
              {['overview', 'resources', 'activity', 'settings'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 font-medium whitespace-nowrap ${
                    activeTab === tab
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab === 'overview' && 'Aperçu'}
                  {tab === 'resources' && 'Mes ressources'}
                  {tab === 'activity' && 'Activité'}
                  {tab === 'settings' && 'Paramètres'}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Welcome Card */}
                <Card>
                  <CardBody>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          Bon retour, {user.prenom} !
                        </h3>
                        <p className="text-gray-600">
                          Vous avez contribué à enrichir la communauté étudiante. Continuez comme ça !
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-gray-900">{user.points || '150'}</div>
                        <div className="text-sm text-gray-600">Points de réputation</div>
                      </div>
                    </div>
                  </CardBody>
                </Card>

                {/* Recent Uploads */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">Mes dernières ressources</h3>
                      <a href="/profile?tab=resources" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                        Voir tout
                      </a>
                    </div>
                  </CardHeader>
                  <CardBody>
                    {recentUploads.length > 0 ? (
                      <div className="space-y-4">
                        {recentUploads.map((upload) => (
                          <div key={upload.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-primary-300 hover:bg-gray-50 transition-colors">
                            <div>
                              <p className="font-medium text-gray-900">{upload.titre}</p>
                              <p className="text-sm text-gray-600">
                                Partagé le {new Date(upload.date).toLocaleDateString('fr-FR')}
                              </p>
                            </div>
                            <div className="flex items-center gap-6">
                              <div className="text-center">
                                <p className="font-bold">{upload.downloads}</p>
                                <p className="text-sm text-gray-600">téléchargements</p>
                              </div>
                              <div className="text-center">
                                <p className="font-bold">{upload.rating}/5</p>
                                <p className="text-sm text-gray-600">note</p>
                              </div>
                              <button className="p-2 hover:bg-gray-100 rounded-lg">
                                <ChevronRight size={20} className="text-gray-400" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="size-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <FileText className="size-8 text-gray-400" />
                        </div>
                        <p className="text-gray-500 mb-4">
                          Vous n'avez pas encore partagé de ressources
                        </p>
                        <a
                          href="/upload"
                          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-xl hover:shadow-lg transition-all"
                        >
                          <Upload size={18} />
                          Partager ma première ressource
                        </a>
                      </div>
                    )}
                  </CardBody>
                </Card>
              </div>
            )}

            {activeTab === 'resources' && (
              <Card>
                <CardBody>
                  <div className="text-center py-12">
                    <div className="size-20 bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <FileText className="size-10 text-primary-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      Gestion des ressources
                    </h3>
                    <p className="text-gray-600 mb-8 max-w-md mx-auto">
                      Gérez toutes les ressources que vous avez partagées avec la communauté
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <a
                        href="/upload"
                        className="px-8 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-xl hover:shadow-lg transition-all"
                      >
                        Partager une nouvelle ressource
                      </a>
                      <a
                        href="/browse"
                        className="px-8 py-3 border-2 border-primary-500 text-primary-600 font-medium rounded-xl hover:bg-primary-50 transition-colors"
                      >
                        Explorer les ressources
                      </a>
                    </div>
                  </div>
                </CardBody>
              </Card>
            )}

            {activeTab === 'settings' && (
              <Card>
                <CardBody>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Paramètres du compte</h3>
                  <div className="space-y-6">
                    {/* Personal Info */}
                    <div>
                      <h4 className="text-lg font-semibold mb-4">Informations personnelles</h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Nom
                          </label>
                          <input
                            type="text"
                            defaultValue={user.nom}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Prénom
                          </label>
                          <input
                            type="text"
                            defaultValue={user.prenom}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            defaultValue={user.email}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Filière
                          </label>
                          <select
                            defaultValue={user.filiere}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          >
                            <option>Informatique</option>
                            <option>Génie Civil</option>
                            <option>Commerce</option>
                            <option>Médecine</option>
                            <option>Droit</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Notifications */}
                    <div>
                      <h4 className="text-lg font-semibold mb-4">Notifications</h4>
                      <div className="space-y-3">
                        {[
                          { label: 'Nouvelles ressources dans ma filière', defaultChecked: true },
                          { label: 'Commentaires sur mes ressources', defaultChecked: true },
                          { label: 'Nouveaux téléchargements', defaultChecked: false },
                          { label: 'Annonces importantes', defaultChecked: true },
                        ].map((setting, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-gray-700">{setting.label}</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                defaultChecked={setting.defaultChecked}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="pt-6 border-t border-gray-200">
                      <h4 className="text-lg font-semibold mb-4 text-red-600">Zone de danger</h4>
                      <div className="space-y-4">
                        <button className="px-6 py-3 border border-red-300 text-red-600 rounded-xl hover:bg-red-50 transition-colors">
                          Supprimer mon compte
                        </button>
                        <p className="text-sm text-gray-500">
                          Cette action est irréversible. Toutes vos données seront supprimées définitivement.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardBody>
                <CardFooter>
                  <div className="flex justify-end">
                    <button className="px-8 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-xl hover:shadow-lg transition-all">
                      Enregistrer les modifications
                    </button>
                  </div>
                </CardFooter>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;