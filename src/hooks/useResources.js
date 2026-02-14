import { useState, useCallback } from 'react';

export const useResources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    totalItems: 0,
  });

  const searchResources = useCallback(async (filters = {}, page = 1) => {
    setLoading(true);
    setError(null);
    
    try {
      // Simuler une API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Mock data
      const mockResources = [
        {
          id: 1,
          titre: "Cours d'Algorithmique avancée",
          description: "Algorithmes de tri, recherche et graphes avec exercices.",
          filiere: "Informatique",
          semestre: "S3",
          type_fichier: "PDF",
          views_count: 345,
          downloads_count: 210,
          avg_rating: 4.8,
          is_verified: true,
          created_at: "2024-01-15",
        },
        // Ajouter plus de ressources mock...
      ];
      
      setResources(mockResources);
      setPagination({
        page,
        totalPages: 5,
        totalItems: 45,
      });
      
      return mockResources;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getResourceById = useCallback(async (id) => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock resource
      const mockResource = {
        id,
        titre: "Cours complet d'Algorithmique avancée",
        description: "Support de cours complet...",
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
        tags: ["algorithmes", "tri", "recherche"],
      };
      
      return mockResource;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    resources,
    loading,
    error,
    pagination,
    searchResources,
    getResourceById,
  };
};