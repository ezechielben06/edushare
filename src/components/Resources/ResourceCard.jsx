// src/components/Resources/ResourceCard.jsx
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FileText,
  File,
  Presentation,
  Image as ImageIcon,
  Video,
  Download,
  Star,
  Eye,
  Clock,
  User,
  CheckCircle
} from 'lucide-react';

const ResourceCard = ({ resource, index }) => {
  // Icône selon le type de fichier
  const getFileIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'pdf':
        return <FileText className="size-5 text-red-500" />;
      case 'docx':
        return <File className="size-5 text-blue-500" />;
      case 'pptx':
        return <Presentation className="size-5 text-orange-500" />;
      case 'jpg':
      case 'png':
        return <ImageIcon className="size-5 text-green-500" />;
      case 'video':
        return <Video className="size-5 text-purple-500" />;
      default:
        return <File className="size-5 text-gray-500" />;
    }
  };

  // Formater la date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
    });
  };

  // Formater la taille
  const formatFileSize = (bytes) => {
    if (!bytes) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden"
    >
      <Link to={`/resource/${resource.id}`}>
        <div className="p-5">
          {/* En-tête avec badges */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                resource.filiere === 'Informatique' ? 'bg-primary-100 text-primary-800' :
                resource.filiere === 'Génie Civil' ? 'bg-blue-100 text-blue-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {resource.filiere}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800">
                {resource.semestre}
              </span>
              {resource.is_verified && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
                  <CheckCircle className="size-4" />
                  Vérifié
                </span>
              )}
            </div>
            <div className="flex items-center">
              {getFileIcon(resource.type_fichier)}
              <span className="ml-1 text-xs text-gray-500 uppercase">
                {resource.type_fichier}
              </span>
            </div>
          </div>

          {/* Titre et description */}
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {resource.titre}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {resource.description || 'Aucune description'}
          </p>

          {/* Métadonnées */}
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
            <div className="flex items-center gap-1">
              <Eye className="size-4" />
              <span>{resource.views_count || 0}</span>
            </div>
            <div className="flex items-center gap-1">
              <Download className="size-4" />
              <span>{resource.downloads_count || 0}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="size-4" />
              <span>{formatFileSize(resource.file_size)}</span>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`size-4 ${
                    star <= (resource.avg_rating || 0)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-700">
              {resource.avg_rating ? resource.avg_rating.toFixed(1) : '0.0'}
              <span className="text-gray-500 ml-1">
                ({resource.review_count || 0})
              </span>
            </span>
          </div>

          {/* Uploader et date */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center">
              {resource.uploader_avatar ? (
                <img
                  src={resource.uploader_avatar}
                  alt={resource.uploader_nom}
                  className="size-8 rounded-full object-cover mr-2"
                />
              ) : (
                <div className="size-8 rounded-full bg-gray-200 flex items-center justify-center mr-2">
                  <User className="size-5 text-gray-500" />
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {resource.uploader_prenom} {resource.uploader_nom}
                </p>
                <p className="text-xs text-gray-500">
                  {formatDate(resource.created_at)}
                </p>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-colors"
            >
              Voir
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ResourceCard;