import { useState, useEffect, FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { usePropertyStore } from '@/store/propertyStore';
import { Input } from '@/components/Input/Input';
import { Button } from '@/components/Button/Button';
import { Card } from '@/components/Card/Card';
import { CreatePropertyDTO } from '@/types/property';
import { AlertTriangle } from 'lucide-react';
import './FormPage.css';

export function FormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentProperty, loading, createProperty, updateProperty, fetchPropertyById } = usePropertyStore();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState<CreatePropertyDTO>({
    title: '',
    city: '',
    price: 0,
    surface: 0,
    type: 'sale',
    description: '',
    bedrooms: 0,
    bathrooms: 0,
    address: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit && id) {
      fetchPropertyById(id);
    }
  }, [isEdit, id, fetchPropertyById]);

  useEffect(() => {
    if (isEdit && currentProperty) {
      setFormData({
        title: currentProperty.title,
        city: currentProperty.city,
        price: currentProperty.price,
        surface: currentProperty.surface,
        type: currentProperty.type,
        description: currentProperty.description,
        bedrooms: currentProperty.bedrooms,
        bathrooms: currentProperty.bathrooms,
        address: currentProperty.address
      });
    }
  }, [isEdit, currentProperty]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title || formData.title.length < 3) {
      newErrors.title = 'Le titre doit contenir au moins 3 caractères';
    }

    if (!formData.city || formData.city.length < 2) {
      newErrors.city = 'La ville doit contenir au moins 2 caractères';
    }

    if (!formData.price || formData.price <= 0) {
      newErrors.price = 'Le prix doit être supérieur à 0';
    }

    if (!formData.surface || formData.surface <= 0) {
      newErrors.surface = 'La surface doit être supérieure à 0';
    }

    if (!formData.description || formData.description.length < 10) {
      newErrors.description = 'La description doit contenir au moins 10 caractères';
    }

    if (!formData.address || formData.address.length < 5) {
      newErrors.address = "L'adresse doit contenir au moins 5 caractères";
    }

    if (formData.bedrooms < 0) {
      newErrors.bedrooms = 'Le nombre de chambres ne peut pas être négatif';
    }

    if (formData.bathrooms < 0) {
      newErrors.bathrooms = 'Le nombre de salles de bain ne peut pas être négatif';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setSubmitting(true);

    try {
      if (isEdit && id) {
        await updateProperty(id, formData);
      } else {
        await createProperty(formData);
      }
      navigate('/');
    } catch (error) {
      setErrors({ submit: 'Une erreur est survenue lors de la sauvegarde' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field: keyof CreatePropertyDTO, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  if (isEdit && loading && !currentProperty) {
    return (
      <div className="page-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="form-header">
        <Button variant="ghost" onClick={() => navigate(-1)}>
          ← Retour
        </Button>
      </div>

      <div className="form-content">
        <Card className="form-card">
          <h1 className="form-title">
            {isEdit ? 'Modifier l\'annonce' : 'Créer une annonce'}
          </h1>
          <p className="form-subtitle">
            {isEdit ? 'Modifiez les informations de votre bien' : 'Remplissez les informations de votre bien'}
          </p>

          <form onSubmit={handleSubmit} className="property-form">
            <Input
              label="Titre *"
              type="text"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              error={errors.title}
              fullWidth
              placeholder="Ex: Appartement moderne avec vue panoramique"
            />

            <div className="form-row">
              <Input
                label="Ville *"
                type="text"
                value={formData.city}
                onChange={(e) => handleChange('city', e.target.value)}
                error={errors.city}
                fullWidth
                placeholder="Ex: Paris"
              />

              <Input
                label="Adresse complète *"
                type="text"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                error={errors.address}
                fullWidth
                placeholder="Ex: 15 Avenue Montaigne, 75008"
              />
            </div>

            <div className="form-row">
              <Input
                label="Type de bien *"
                as="select"
                value={formData.type}
                onChange={(e) => handleChange('type', e.target.value as 'sale' | 'rent')}
                fullWidth
              >
                <option value="sale">À vendre</option>
                <option value="rent">À louer</option>
              </Input>

              <Input
                label={`Prix ${formData.type === 'sale' ? '(€)' : '(€/mois)'} *`}
                type="number"
                value={formData.price}
                onChange={(e) => handleChange('price', Number(e.target.value))}
                error={errors.price}
                fullWidth
                placeholder="Ex: 850000"
              />
            </div>

            <div className="form-row">
              <Input
                label="Surface (m²) *"
                type="number"
                value={formData.surface}
                onChange={(e) => handleChange('surface', Number(e.target.value))}
                error={errors.surface}
                fullWidth
                placeholder="Ex: 95"
              />

              <Input
                label="Nombre de chambres *"
                type="number"
                value={formData.bedrooms}
                onChange={(e) => handleChange('bedrooms', Number(e.target.value))}
                error={errors.bedrooms}
                fullWidth
                placeholder="Ex: 3"
              />

              <Input
                label="Nombre de salles de bain *"
                type="number"
                value={formData.bathrooms}
                onChange={(e) => handleChange('bathrooms', Number(e.target.value))}
                error={errors.bathrooms}
                fullWidth
                placeholder="Ex: 2"
              />
            </div>

            <Input
              label="Description *"
              as="textarea"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              error={errors.description}
              fullWidth
              placeholder="Décrivez votre bien en détail..."
              rows={5}
            />

            {errors.submit && (
              <div className="form-error">
                <AlertTriangle className="error-icon" size={20} />
                <span>{errors.submit}</span>
              </div>
            )}

            <div className="form-actions">
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => navigate(-1)}
              >
                Annuler
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={submitting}
              >
                {submitting ? 'Sauvegarde...' : isEdit ? 'Mettre à jour' : 'Créer l\'annonce'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
