import { useState } from 'react';
import { Filter, X } from 'lucide-react';

const FilterPanel = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    filiere: '',
    semestre: '',
    type: '',
    verified: false,
  });

  const filieres = ['Informatique', 'Génie Civil', 'Commerce', 'Médecine', 'Droit'];
  const semestres = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];
  const types = ['PDF', 'DOCX', 'PPTX', 'VIDEO'];

  const handleChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      filiere: '',
      semestre: '',
      type: '',
      verified: false,
    };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== '' && value !== false
  );

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Filter size={20} />
          Filtres
        </h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
          >
            <X size={16} />
            Effacer
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Filière */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filière
          </label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            value={filters.filiere}
            onChange={(e) => handleChange('filiere', e.target.value)}
          >
            <option value="">Toutes les filières</option>
            {filieres.map((filiere) => (
              <option key={filiere} value={filiere}>
                {filiere}
              </option>
            ))}
          </select>
        </div>

        {/* Semestre */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Semestre
          </label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            value={filters.semestre}
            onChange={(e) => handleChange('semestre', e.target.value)}
          >
            <option value="">Tous les semestres</option>
            {semestres.map((semestre) => (
              <option key={semestre} value={semestre}>
                {semestre}
              </option>
            ))}
          </select>
        </div>

        {/* Type de fichier */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Type de fichier
          </label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            value={filters.type}
            onChange={(e) => handleChange('type', e.target.value)}
          >
            <option value="">Tous les types</option>
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Vérifié uniquement */}
        <div className="flex items-center">
          <input
            type="checkbox"
            id="verified"
            checked={filters.verified}
            onChange={(e) => handleChange('verified', e.target.checked)}
            className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
          />
          <label htmlFor="verified" className="ml-2 text-sm text-gray-700">
            Ressources vérifiées uniquement
          </label>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;