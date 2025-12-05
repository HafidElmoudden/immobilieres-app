import { Property } from '@/types/property';
import { Card } from '@/components/Card/Card';
import { Button } from '@/components/Button/Button';
import { useNavigate } from 'react-router-dom';
import { MapPin, Home, Bed, Bath } from 'lucide-react';
import './PropertyCard.css';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const typeLabel = property.type === 'sale' ? 'À vendre' : 'À louer';
  const priceLabel = property.type === 'sale' 
    ? formatPrice(property.price)
    : `${formatPrice(property.price)}/mois`;

  return (
    <Card hover className="property-card">
      <div className="property-card-header">
        <span className={`property-type property-type--${property.type}`}>
          {typeLabel}
        </span>
      </div>

      <h3 className="property-title">{property.title}</h3>

      <div className="property-location">
        <MapPin className="location-icon" size={16} />
        <span>{property.city}</span>
      </div>

      <p className="property-description">{property.description}</p>

      <div className="property-details">
        <div className="property-detail">
          <Home className="detail-icon" size={18} />
          <span>{property.surface} m²</span>
        </div>
        <div className="property-detail">
          <Bed className="detail-icon" size={18} />
          <span>{property.bedrooms} ch.</span>
        </div>
        <div className="property-detail">
          <Bath className="detail-icon" size={18} />
          <span>{property.bathrooms} sdb</span>
        </div>
      </div>

      <div className="property-price">{priceLabel}</div>

      <div className="property-actions">
        <Button
          variant="primary"
          fullWidth
          onClick={() => navigate(`/property/${property.id}`)}
        >
          Voir
        </Button>
        <Button
          variant="outline"
          fullWidth
          onClick={() => navigate(`/edit/${property.id}`)}
        >
          Modifier
        </Button>
      </div>
    </Card>
  );
}
