import { useState } from 'react';
import { Search, Filter, X, FileText, Star, Download } from 'lucide-react';

const Browse = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    filiere: '',
    semestre: '',
    type: '',
    sort: 'recent'
  });

  const resources = [
    {
      id: 1,
      titre: "Cours d'Algorithmique avancée",
      description: "Algorithmes de tri, recherche et graphes avec exercices corrigés.",
      filiere: "Informatique",
      semestre: "S3",
      type_fichier: "PDF",
      views_count: 345,
      downloads_count: 210,
      avg_rating: 4.8,
      is_verified: true
    },
    // Ajoute plus de ressources ici...
  ];

  const filieres = ['Informatique', 'Génie Civil', 'Commerce', 'Médecine', 'Droit'];
  const semestres = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-2">Parcourir les ressources</h1>
        <p className="text-gray-600 mb-8">
          Découvrez des milliers de ressources académiques partagées par la communauté
        </p>

        {/* Barre de recherche et filtres */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher des cours, TD, annales..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Filter className="size-5" />
              Filtres
            </button>
            <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium">
              Rechercher
            </button>
          </div>

          {/* Filtres avancés */}
          {showFilters && (
            <div className="border-t border-gray-200 pt-6 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Filière
                  </label>
                  <select
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"
                    value={filters.filiere}
                    onChange={(e) => setFilters({...filters, filiere: e.target.value})}
                  >
                    <option value="">Toutes les filières</option>
                    {filieres.map(filiere => (
                      <option key={filiere} value={filiere}>{filiere}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Semestre
                  </label>
                  <select
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"
                    value={filters.semestre}
                    onChange={(e) => setFilters({...filters, semestre: e.target.value})}
                  >
                    <option value="">Tous les semestres</option>
                    {semestres.map(sem => (
                      <option key={sem} value={sem}>{sem}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type de fichier
                  </label>
                  <select
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"
                    value={filters.type}
                    onChange={(e) => setFilters({...filters, type: e.target.value})}
                  >
                    <option value="">Tous les types</option>
                    <option value="PDF">PDF</option>
                    <option value="PPTX">PowerPoint</option>
                    <option value="DOCX">Word</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Résultats */}
        <div className="grid md:grid-cols-3 gap-6">
          {resources.map((resource) => (
            <div key={resource.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    resource.filiere === 'Informatique' ? 'bg-primary-100 text-primary-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {resource.filiere}
                  </span>
                  <span className="text-sm text-gray-500">{resource.semestre}</span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                  {resource.titre}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {resource.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Download className="size-4" />
                      {resource.downloads_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="size-4 text-yellow-500" />
                      {resource.avg_rating}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FileText className="size-4" />
                    <span>{resource.type_fichier}</span>
                  </div>
                </div>
                
                <button className="w-full mt-4 bg-primary-600 hover:bg-primary-700 text-white py-2.5 rounded-lg font-medium transition-colors">
                  Voir la ressource
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-12">
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Précédent
            </button>
            <button className="px-4 py-2 bg-primary-600 text-white rounded-lg">
              1
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              2
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              3
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Suivant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Browse;