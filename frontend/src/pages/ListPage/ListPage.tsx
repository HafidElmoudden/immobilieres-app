import { useEffect } from 'react';
import { usePropertyStore } from '@/store/propertyStore';
import { PropertyCard } from '@/components/PropertyCard/PropertyCard';
import { FilterBar } from '@/components/FilterBar/FilterBar';
import { PropertyFilters } from '@/types/property';
import { AlertTriangle, Building2 } from 'lucide-react';
import './ListPage.css';

export function ListPage() {
  const { properties, loading, error, fetchProperties, setFilters } = usePropertyStore();

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const handleFilter = (filters: PropertyFilters) => {
    setFilters(filters);
  };

  if (loading && properties.length === 0) {
    return (
      <div className="page-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Chargement des annonces...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Découvrez nos biens d'exception</h1>
        <p className="page-subtitle">
          {properties.length} {properties.length > 1 ? 'annonces disponibles' : 'annonce disponible'}
        </p>
      </div>

      <FilterBar onFilter={handleFilter} />

      {error && (
        <div className="error-message">
          <AlertTriangle className="error-icon" size={24} />
          <span>{error}</span>
        </div>
      )}

      {properties.length === 0 && !loading && (
        <div className="empty-state">
          <Building2 className="empty-icon" size={64} />
          <h2>Aucune annonce trouvée</h2>
          <p>Essayez de modifier vos critères de recherche</p>
        </div>
      )}

      <div className="properties-grid">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}
