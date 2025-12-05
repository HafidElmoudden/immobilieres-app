import { useState } from 'react';
import { PropertyFilters } from '@/types/property';
import { Input } from '@/components/Input/Input';
import { Button } from '@/components/Button/Button';
import './FilterBar.css';

interface FilterBarProps {
  onFilter: (filters: PropertyFilters) => void;
}

export function FilterBar({ onFilter }: FilterBarProps) {
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilter(filters);
  };

  const handleReset = () => {
    setFilters({});
    onFilter({});
  };

  return (
    <div className="filter-bar">
      <form onSubmit={handleSubmit} className="filter-form">
        <div className="filter-row">
          <Input
            type="text"
            placeholder="Rechercher par ville..."
            value={filters.city || ''}
            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
            fullWidth
          />

          <select
            className="input"
            value={filters.type || ''}
            onChange={(e) => setFilters({ ...filters, type: e.target.value as any })}
          >
            <option value="">Tous les types</option>
            <option value="sale">À vendre</option>
            <option value="rent">À louer</option>
          </select>

          <Button
            type="button"
            variant="ghost"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Moins de filtres' : 'Plus de filtres'}
          </Button>
        </div>

        {isExpanded && (
          <div className="filter-expanded">
            <div className="filter-group">
              <h4 className="filter-group-title">Prix</h4>
              <div className="filter-row">
                <Input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice || ''}
                  onChange={(e) => setFilters({ ...filters, minPrice: Number(e.target.value) })}
                />
                <Input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice || ''}
                  onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
                />
              </div>
            </div>

            <div className="filter-group">
              <h4 className="filter-group-title">Surface (m²)</h4>
              <div className="filter-row">
                <Input
                  type="number"
                  placeholder="Min"
                  value={filters.minSurface || ''}
                  onChange={(e) => setFilters({ ...filters, minSurface: Number(e.target.value) })}
                />
                <Input
                  type="number"
                  placeholder="Max"
                  value={filters.maxSurface || ''}
                  onChange={(e) => setFilters({ ...filters, maxSurface: Number(e.target.value) })}
                />
              </div>
            </div>
          </div>
        )}

        <div className="filter-actions">
          <div className="filter-actions-left">
            <Button type="submit" variant="primary" fullWidth>
              Appliquer les filtres
            </Button>
          </div>
          <div className="filter-actions-right">
            <Button type="button" variant="ghost" fullWidth onClick={handleReset}>
              Réinitialiser
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
