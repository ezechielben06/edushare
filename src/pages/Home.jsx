import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, Upload, BookOpen, Users, Award, Zap, 
  ChevronRight, Star, Download, Eye, Shield,
  TrendingUp, Clock, CheckCircle
} from 'lucide-react';
import ResourceGrid from '../components/Resources/ResourceGrid';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const stats = [
    { icon: <BookOpen size={24} />, label: 'Ressources', value: '1,250+', color: 'text-primary-500' },
    { icon: <Users size={24} />, label: 'Étudiants', value: '5,000+', color: 'text-accent-500' },
    { icon: <Award size={24} />, label: 'Filières', value: '15+', color: 'text-amber-500' },
    { icon: <Zap size={24} />, label: 'Téléchargements', value: '25k+', color: 'text-emerald-500' },
  ];

  const features = [
    {
      icon: <Shield size={24} />,
      title: 'Contenu vérifié',
      description: 'Toutes les ressources sont validées par nos modérateurs',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: <TrendingUp size={24} />,
      title: 'Organisé par filière',
      description: 'Trouvez facilement le contenu pour votre spécialité',
      color: 'bg-emerald-100 text-emerald-600'
    },
    {
      icon: <Clock size={24} />,
      title: 'Accès permanent',
      description: 'Téléchargez quand vous voulez, où vous voulez',
      color: 'bg-amber-100 text-amber-600'
    },
    {
      icon: <CheckCircle size={24} />,
      title: 'Communauté active',
      description: 'Échangez avec d\'autres étudiants et enseignants',
      color: 'bg-purple-100 text-purple-600'
    },
  ];

  const trendingResources = [
    {
      id: 1,
      titre: "Cours complet d'Algorithmique avancée",
      description: "Algorithmes de tri, recherche et graphes avec exercices corrigés",
      filiere: "Informatique",
      semestre: "S3",
      type_fichier: "PDF",
      views_count: 345,
      downloads_count: 210,
      avg_rating: 4.8,
      is_verified: true,
      created_at: "2024-01-15",
      uploader_nom: "Doe",
      uploader_prenom: "John"
    },
    {
      id: 2,
      titre: "Mécanique des fluides - TD corrigés",
      description: "Série d'exercices avec solutions détaillées",
      filiere: "Génie Civil",
      semestre: "S4",
      type_fichier: "PDF",
      views_count: 289,
      downloads_count: 187,
      avg_rating: 4.6,
      is_verified: true,
      created_at: "2024-01-10",
      uploader_nom: "Smith",
      uploader_prenom: "Jane"
    },
    {
      id: 3,
      titre: "Introduction au Marketing Digital",
      description: "Présentation complète des bases du marketing en ligne",
      filiere: "Commerce",
      semestre: "S2",
      type_fichier: "PPTX",
      views_count: 421,
      downloads_count: 256,
      avg_rating: 4.9,
      is_verified: true,
      created_at: "2024-01-05",
      uploader_nom: "Johnson",
      uploader_prenom: "Robert"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50">
        {/* Background grid pattern - version corrigée */}
<div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%239C92AC\\' fill-opacity=\\'0.05\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] bg-[size:20px_20px]" />        
        <div className="container relative mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 font-medium text-sm mb-6">
              <Star size={14} />
              Plateforme officielle de l'Université de Parakou
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Partagez, apprenez,{' '}
              <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                excellez
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              La bibliothèque numérique collaborative des étudiants de l'Université de Parakou.
              Accédez à des milliers de ressources académiques gratuites.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-12">
              <div className="relative shadow-xl rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl blur-xl opacity-30" />
                <div className="relative bg-white rounded-2xl p-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1">
                      <div className="flex items-center px-4 py-3">
                        <Search className="text-gray-400 mr-3" size={20} />
                        <input
                          type="text"
                          placeholder="Rechercher des cours, TD, annales..."
                          className="w-full focus:outline-none text-lg"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                    </div>
                    <button className="px-8 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-primary-500/25 transition-all">
                      Rechercher
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap justify-center gap-3 mt-6">
                {['Informatique', 'Génie Civil', 'Médecine', 'Commerce', 'Droit'].map((filiere) => (
                  <button
                    key={filiere}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-md transition-all text-sm"
                  >
                    {filiere}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/upload"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-xl hover:shadow-xl hover:shadow-primary-500/30 transition-all group"
              >
                <Upload size={20} />
                <span>Partager une ressource</span>
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/browse"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-800 border border-gray-300 font-medium rounded-xl hover:border-primary-300 hover:shadow-lg transition-all"
              >
                <BookOpen size={20} />
                <span>Explorer la bibliothèque</span>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Animated shapes */}
        <div className="absolute top-20 left-10 size-72 bg-gradient-to-r from-primary-300/20 to-accent-300/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 size-96 bg-gradient-to-r from-primary-200/10 to-accent-200/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="glass p-6 rounded-2xl card-hover"
              >
                <div className={`${stat.color} mb-4`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Pourquoi choisir EduShare ?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Une plateforme conçue spécifiquement pour les besoins des étudiants universitaires
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-primary-200 card-hover"
              >
                <div className={`${feature.color} size-12 rounded-xl flex items-center justify-center mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Resources */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Ressources tendances
              </h2>
              <p className="text-gray-600">
                Les ressources les plus populaires cette semaine
              </p>
            </div>
            <Link
              to="/browse"
              className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              Voir tout
              <ChevronRight size={20} />
            </Link>
          </div>
          
          <ResourceGrid resources={trendingResources} loading={false} />
          
          <div className="text-center mt-12">
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-primary-500/25 transition-all"
            >
              <BookOpen size={20} />
              Explorer toutes les ressources
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-500 to-accent-600">
            {/* Pattern background - version simplifiée */}
            <div className="absolute inset-0 opacity-10" 
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '20px 20px'
              }}
            />
            
            <div className="relative px-8 py-16 text-center">
              <h2 className="text-4xl font-bold text-white mb-6">
                Prêt à partager vos connaissances ?
              </h2>
              <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
                Rejoignez notre communauté de plus de 5,000 étudiants et contribuez à l'enrichissement
                des ressources académiques.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/register"
                  className="px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-gray-100 hover:shadow-2xl transition-all"
                >
                  Commencer gratuitement
                </Link>
                <Link
                  to="/upload"
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/20 font-bold rounded-xl hover:bg-white/20 transition-all"
                >
                  Partager une ressource
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;