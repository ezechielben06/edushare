import { Upload as UploadIcon, X, FileText } from 'lucide-react';
import UploadForm from '../components/Resources/UploadForm';
import { useState } from 'react';

const Upload = () => {
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = (formData) => {
    setIsUploading(true);
    // Simuler l'upload
    setTimeout(() => {
      setIsUploading(false);
      alert('Ressource uploadée avec succès !');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center size-16 bg-primary-100 rounded-full mb-4">
              <UploadIcon className="size-8 text-primary-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Partager une ressource
            </h1>
            <p className="text-gray-600">
              Partagez vos cours, TD, annales avec la communauté étudiante
            </p>
          </div>

          {/* Upload guidelines */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-blue-900 mb-3 flex items-center gap-2">
              <FileText className="size-5" />
              Recommandations
            </h3>
            <ul className="space-y-2 text-blue-800">
              <li className="flex items-start gap-2">
                <div className="size-5 rounded-full bg-blue-200 flex items-center justify-center mt-0.5">
                  <span className="text-blue-700 text-xs">1</span>
                </div>
                <span>Assurez-vous que la ressource est pertinente et de qualité</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="size-5 rounded-full bg-blue-200 flex items-center justify-center mt-0.5">
                  <span className="text-blue-700 text-xs">2</span>
                </div>
                <span>Les fichiers doivent être aux formats PDF, DOCX, PPTX (max 10MB)</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="size-5 rounded-full bg-blue-200 flex items-center justify-center mt-0.5">
                  <span className="text-blue-700 text-xs">3</span>
                </div>
                <span>Fournissez une description claire et des tags pertinents</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="size-5 rounded-full bg-blue-200 flex items-center justify-center mt-0.5">
                  <span className="text-blue-700 text-xs">4</span>
                </div>
                <span>Les ressources seront vérifiées par nos modérateurs</span>
              </li>
            </ul>
          </div>

          {/* Upload form */}
          <UploadForm onSubmit={handleUpload} loading={isUploading} />
        </div>
      </div>
    </div>
  );
};

export default Upload;