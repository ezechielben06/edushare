import { 
  ArrowLeft, Download, Star, Eye, Calendar, 
  FileText, User, CheckCircle 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ResourceDetail = () => {
  const resource = {
    id: 1,
    titre: "Cours complet d'Algorithmique avancée",
    description: "Support de cours complet couvrant les algorithmes de tri (tri à bulles, tri fusion, tri rapide), les algorithmes de recherche (linéaire, binaire) et les graphes (Parcours en largeur, Parcours en profondeur, Dijkstra). Inclut des exercices corrigés et des études de cas pratiques.",
    filiere: "Informatique",
    semestre: "S3",
    matiere: "Algorithmique",
    type_fichier: "PDF",
    file_size: 2456789,
    views_count: 345,
    downloads_count: 210,
    avg_rating: 4.8,
    review_count: 42,
    is_verified: true,
    uploader_nom: "Doe",
    uploader_prenom: "John",
    created_at: "2024-01-15",
    tags: ["algorithmes", "tri", "recherche", "graphes", "exercices"]
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link to="/browse" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4">
            <ArrowLeft className="mr-2" size={20} />
            Retour aux ressources
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{resource.titre}</h1>
          
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="badge-primary px-3 py-1 rounded-full text-sm">
              {resource.filiere}
            </span>
            <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
              {resource.semestre} • {resource.matiere}
            </span>
            {resource.is_verified && (
              <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                <CheckCircle size={14} />
                Ressource vérifiée
              </span>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Description</h2>
              <p className="text-gray-700 whitespace-pre-line">{resource.description}</p>
              
              {/* Tags */}
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {resource.tags.map((tag, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Reviews section */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-6">Avis ({resource.review_count})</h2>
              {/* Reviews would go here */}
              <p className="text-gray-500 text-center py-8">
                Aucun avis pour le moment. Soyez le premier à noter cette ressource.
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Eye className="text-gray-500" size={20} />
                  </div>
                  <p className="text-2xl font-bold">{resource.views_count}</p>
                  <p className="text-sm text-gray-600">vues</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Download className="text-gray-500" size={20} />
                  </div>
                  <p className="text-2xl font-bold">{resource.downloads_count}</p>
                  <p className="text-sm text-gray-600">téléchargements</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center justify-center mb-6">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`size-5 ${
                          star <= resource.avg_rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-2xl font-bold">{resource.avg_rating.toFixed(1)}/5</p>
                  <p className="text-sm text-gray-600">({resource.review_count} avis)</p>
                </div>
              </div>

              {/* File info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Type de fichier</span>
                  <span className="font-medium">{resource.type_fichier}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Taille</span>
                  <span className="font-medium">
                    {(resource.file_size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Date d'upload</span>
                  <span className="font-medium">
                    {new Date(resource.created_at).toLocaleDateString('fr-FR')}
                  </span>
                </div>
              </div>

              {/* Uploader */}
              <div className="border-t border-gray-200 pt-6 mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Uploadé par</h3>
                <div className="flex items-center">
                  <div className="size-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                    <User className="text-gray-500" />
                  </div>
                  <div>
                    <p className="font-medium">
                      {resource.uploader_prenom} {resource.uploader_nom}
                    </p>
                    <p className="text-sm text-gray-600">Étudiant {resource.filiere}</p>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <button className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-lg font-medium mb-3 flex items-center justify-center gap-2">
                <Download size={20} />
                Télécharger
              </button>
              <button className="w-full border border-primary-600 text-primary-600 hover:bg-primary-50 py-3 rounded-lg font-medium">
                Ajouter aux favoris
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceDetail;