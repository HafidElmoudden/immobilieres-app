import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePropertyStore } from '@/store/propertyStore';
import { Button } from '@/components/Button/Button';
import { Card } from '@/components/Card/Card';
import { MapPin, Home, Bed, Bath, AlertTriangle } from 'lucide-react';
import './DetailPage.css';

export function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentProperty, loading, error, fetchPropertyById, deleteProperty } = usePropertyStore();

  useEffect(() => {
    if (id) {
      fetchPropertyById(id);
    }
  }, [id, fetchPropertyById]);

  const handleDelete = async () => {
    if (!id) return;
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) return;

    try {
      await deleteProperty(id);
      navigate('/');
    } catch (err) {
      console.error('Failed to delete property');
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Chargement...</p>
        </div>
      </div>
    );
  }

  if (error || !currentProperty) {
    return (
      <div className="page-container">
        <div className="error-state">
          <AlertTriangle className="error-icon" size={48} />
          <h2>Annonce introuvable</h2>
          <p>{error || "Cette annonce n'existe pas ou a été supprimée"}</p>
          <Button onClick={() => navigate('/')}>Retour aux annonces</Button>
        </div>
      </div>
    );
  }

  const property = currentProperty;
  const typeLabel = property.type === 'sale' ? 'À vendre' : 'À louer';
  const priceLabel = property.type === 'sale'
    ? formatPrice(property.price)
    : `${formatPrice(property.price)}/mois`;

  return (
    <div className="page-container">
      <div className="detail-header">
        <Button variant="ghost" onClick={() => navigate('/')}>
          ← Retour
        </Button>
      </div>

      <div className="detail-content">
        <Card className="detail-card">
          <div className="detail-badge">
            <span className={`property-type property-type--${property.type}`}>
              {typeLabel}
            </span>
          </div>

          <h1 className="detail-title">{property.title}</h1>

          <div className="detail-location">
            <MapPin className="location-icon" size={20} />
            <span className="location-text">{property.address}, {property.city}</span>
          </div>

          <div className="detail-price">{priceLabel}</div>

          <div className="detail-stats">
            <div className="stat-item">
              <Home className="stat-icon" size={32} />
              <div>
                <div className="stat-label">Surface</div>
                <div className="stat-value">{property.surface} m²</div>
              </div>
            </div>
            <div className="stat-item">
              <Bed className="stat-icon" size={32} />
              <div>
                <div className="stat-label">Chambres</div>
                <div className="stat-value">{property.bedrooms}</div>
              </div>
            </div>
            <div className="stat-item">
              <Bath className="stat-icon" size={32} />
              <div>
                <div className="stat-label">Salles de bain</div>
                <div className="stat-value">{property.bathrooms}</div>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h2 className="section-title">Description</h2>
            <p className="section-text">{property.description}</p>
          </div>

          <div className="detail-meta">
            <div className="meta-item">
              <span className="meta-label">Publié le</span>
              <span className="meta-value">{formatDate(property.createdAt)}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Mis à jour le</span>
              <span className="meta-value">{formatDate(property.updatedAt)}</span>
            </div>
          </div>

          <div className="detail-actions">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate(`/edit/${property.id}`)}
            >
              Modifier l'annonce
            </Button>
            <Button
              variant="danger"
              size="lg"
              onClick={handleDelete}
            >
              Supprimer
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
