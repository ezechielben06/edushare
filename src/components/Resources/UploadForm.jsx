import { useState } from 'react';
import { Upload as UploadIcon, FileText, X } from 'lucide-react';
import Input from '../Common/Input';
import Button from '../Common/Button';

const UploadForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    filiere: '',
    semestre: '',
    matiere: '',
    type: 'PDF',
  });
  
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});

  const filieres = [
    'Informatique',
    'Génie Civil',
    'Commerce International',
    'Gestion',
    'Médecine',
    'Droit',
  ];

  const semestres = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];
  const types = ['PDF', 'DOCX', 'PPTX', 'VIDEO', 'IMAGE'];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) {
        setErrors({ ...errors, file: 'Le fichier doit faire moins de 10MB' });
        return;
      }
      setFile(selectedFile);
      if (errors.file) setErrors({ ...errors, file: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.titre.trim()) newErrors.titre = 'Titre requis';
    if (!formData.filiere) newErrors.filiere = 'Filière requise';
    if (!formData.semestre) newErrors.semestre = 'Semestre requis';
    if (!formData.matiere.trim()) newErrors.matiere = 'Matière requise';
    if (!file) newErrors.file = 'Fichier requis';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const dataToSubmit = {
      ...formData,
      file,
      fileName: file.name,
      fileSize: file.size,
    };

    onSubmit(dataToSubmit);
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6">
      <div className="space-y-6">
        {/* Titre */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Titre de la ressource *
          </label>
          <Input
            value={formData.titre}
            onChange={(e) => handleChange('titre', e.target.value)}
            error={errors.titre}
            placeholder="Ex: Cours d'Algorithmique avancée"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent min-h-[120px]"
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Décrivez votre ressource..."
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Filière */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filière *
            </label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              value={formData.filiere}
              onChange={(e) => handleChange('filiere', e.target.value)}
            >
              <option value="">Sélectionnez une filière</option>
              {filieres.map((filiere) => (
                <option key={filiere} value={filiere}>
                  {filiere}
                </option>
              ))}
            </select>
            {errors.filiere && (
              <p className="mt-1 text-sm text-red-600">{errors.filiere}</p>
            )}
          </div>

          {/* Semestre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Semestre *
            </label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              value={formData.semestre}
              onChange={(e) => handleChange('semestre', e.target.value)}
            >
              <option value="">Sélectionnez un semestre</option>
              {semestres.map((semestre) => (
                <option key={semestre} value={semestre}>
                  {semestre}
                </option>
              ))}
            </select>
            {errors.semestre && (
              <p className="mt-1 text-sm text-red-600">{errors.semestre}</p>
            )}
          </div>

          {/* Type de fichier */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type de fichier
            </label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              value={formData.type}
              onChange={(e) => handleChange('type', e.target.value)}
            >
              {types.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Matière */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Matière *
          </label>
          <Input
            value={formData.matiere}
            onChange={(e) => handleChange('matiere', e.target.value)}
            error={errors.matiere}
            placeholder="Ex: Algorithmique, Mathématiques, Physique..."
          />
        </div>

        {/* Fichier */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Fichier * (Max 10MB)
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition-colors">
            {file ? (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3">
                  <FileText className="size-8 text-green-500" />
                  <div className="text-left">
                    <p className="font-medium text-gray-900">{file.name}</p>
                    <p className="text-sm text-gray-500">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFile(null)}
                    className="p-1 hover:bg-gray-100 rounded"
                  >
                    <X className="size-5 text-gray-500" />
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <UploadIcon className="size-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">
                  Glissez-déposez votre fichier ou
                </p>
                <label className="inline-block cursor-pointer">
                  <span className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-lg font-medium">
                    Parcourir les fichiers
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                    accept=".pdf,.docx,.pptx,.jpg,.png,.mp4"
                  />
                </label>
                <p className="text-sm text-gray-500 mt-3">
                  PDF, DOCX, PPTX, JPG, PNG, MP4
                </p>
              </div>
            )}
            {errors.file && (
              <p className="mt-2 text-sm text-red-600">{errors.file}</p>
            )}
          </div>
        </div>

        {/* Bouton de soumission */}
        <Button
          type="submit"
          className="w-full"
          size="large"
          disabled={loading}
        >
          {loading ? 'Envoi en cours...' : 'Publier la ressource'}
        </Button>

        <p className="text-sm text-gray-500 text-center">
          Votre ressource sera vérifiée par nos modérateurs avant d'être publiée
        </p>
      </div>
    </form>
  );
};

export default UploadForm; // <-- ASSURE-TOI QUE C'EST BIEN export default