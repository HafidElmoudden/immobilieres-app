# Immobilières App

Cette application web permet de gérer des annonces immobilières avec un CRUD complet. Elle a été développée en React avec TypeScript pour le frontend et Fastify pour le backend.

## Structure du projet

Le projet est divisé en deux parties :

```
immobilieres-app/
├── backend/         
└── frontend/         
```

### Backend

L'API est organisée en couches pour faciliter la maintenance :

- **Routes** : Définissent les endpoints et gèrent les requêtes HTTP
- **Services** : Contiennent la logique métier
- **Models** : Gèrent l'accès aux données (pour l'instant en mémoire)
- **Schemas** : Validation des données avec Zod
- **Types** : Définitions TypeScript partagées

```
backend/src/
├── server.ts
├── routes/property.routes.ts
├── services/property.service.ts
├── models/property.model.ts
├── schemas/property.schema.ts
└── types/property.types.ts
```

### Frontend

Interface utilisateur organisée en composants réutilisables :

- **Pages** : Les 3 écrans principaux (liste, détail, formulaire)
- **Components** : Composants UI réutilisables
- **Store** : Gestion d'état avec Zustand
- **Services** : Client API
- **Styles** : Design system avec variables CSS

```
frontend/src/
├── pages/
├── components/
├── store/
├── services/
├── types/
└── styles/
```

## Fonctionnalités

L'application permet de :
- Consulter la liste des annonces avec filtres
- Voir le détail d'une annonce
- Créer une nouvelle annonce
- Modifier une annonce existante
- Supprimer une annonce

### Filtres disponibles
- Type de bien (vente/location)
- Ville
- Fourchette de prix
- Surface minimale/maximale

## Screenshots

### Vue Desktop

#### Page d'accueil - Liste des annonces
![Page d'accueil Desktop](screenshots/accueil.png)

#### Filtres avancés
![Filtres avancés](screenshots/filtres%20avancee.png)

#### Détail d'une annonce
![Voir annonce](screenshots/voir%20annonce.png)

#### Formulaire de création
![Créer une annonce Desktop](screenshots/creer%20annonce.png)

#### Formulaire de modification
![Modifier une annonce Desktop](screenshots/modifier%20annonce.png)

### Vue Mobile

#### Page d'accueil - Mobile
![Page d'accueil Mobile](screenshots/accueil%20mobile.png)

#### Formulaire de création - Mobile
![Créer une annonce Mobile](screenshots/creer%20annonce%20mobile.png)

#### Formulaire de modification - Mobile
![Modifier une annonce Mobile](screenshots/modifier%20annonce%20mobile.png)

## Technologies utilisées

**Backend :**
- Fastify
- TypeScript
- Zod

**Frontend :**
- React 18
- TypeScript
- Zustand
- React Router
- Vite
- Lucide React

## Installation
### Étapes
2. Installer les dépendances du backend :
```bash
cd backend
npm install
```

3. Installer les dépendances du frontend :
```bash
cd frontend
npm install
```

## Lancement

Il faut démarrer les deux serveurs :

**Backend** (port 3001) :
```bash
cd backend
npm run dev
```

**Frontend** (port 3000) :
```bash
cd frontend
npm run dev
```

L'application sera accessible sur http://localhost:3000

## API

### Endpoints

- `GET /api/properties` - Récupère toutes les annonces
- `GET /api/properties/:id` - Récupère une annonce par ID
- `POST /api/properties` - Crée une nouvelle annonce
- `PUT /api/properties/:id` - Met à jour une annonce
- `DELETE /api/properties/:id` - Supprime une annonce

Les filtres peuvent être passés en query parameters sur l'endpoint GET.

### Format des données

```typescript
interface Property {
  id: string;
  title: string;
  city: string;
  price: number;
  surface: number;
  type: 'sale' | 'rent';
  description: string;
  bedrooms: number;
  bathrooms: number;
  address: string;
  createdAt: Date;
  updatedAt: Date;
}
```