# Online Store

[English](README.md) · **Français**

Application e-commerce front-end développée avec **React** : authentification, catalogue de produits, recherche, filtres, tri et panier persistant.

> Projet réalisé dans le cadre de ma recherche de stage. Il met en pratique une architecture React moderne, l'authentification Firebase, la consommation d'API et la gestion d'état avec les hooks.

## Démo locale

L'application se lance en local avec son API panier (`json-server`). Voir la section **Installation** ci-dessous.

## Fonctionnalités

- Inscription / connexion / déconnexion via **Firebase Authentication**
- Routes protégées (`PrivateRoute`) : seules les pages authentifiées sont accessibles
- Catalogue de produits (API [Fake Store API](https://fakestoreapi.com))
- Recherche par nom de produit
- Filtrage par catégorie
- Tri par prix (croissant / décroissant)
- Vue des produits en grille ou en carrousel
- Fiche produit détaillée (note, description, quantité)
- Panier persistant par utilisateur : ajout, mise à jour de la quantité, suppression
- Calcul automatique du total
- Interface responsive avec **SCSS**

## Captures d'écran

| Connexion | Catalogue | Panier |
|-----------|-----------|--------|
| ![Connexion](screenshots/login.png) | ![Catalogue](screenshots/products.png) | ![Panier](screenshots/cart.png) |

## Stack technique

| Catégorie | Technologies |
|-----------|--------------|
| Front-end | React 18, React Router 5, Bootstrap |
| Style | SCSS / Sass, icônes Lucide |
| Authentification | Firebase Auth |
| Requêtes HTTP | Axios |
| Back-end de démo | json-server |
| Outillage | Create React App, ESLint |

## Architecture

```
src/
├── components/     # Composants réutilisables (Navigation, ProductCard, PrivateRoute...)
├── pages/          # Pages de l'application (Login, Register, AllProducts, Cart...)
├── database/       # Base de données de démonstration (json-server)
├── styles/         # Feuilles de style SCSS
├── api.js          # Instance Axios centralisée
├── firebaseConfig.js
├── App.js          # Définition des routes
└── index.js        # Point d'entrée
```

## Installation

### 1. Cloner le projet

```bash
git clone https://github.com/ibrabacarndiaye/online-store.git
cd online-store
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. (Optionnel) Configurer vos propres identifiants Firebase

Le projet inclut une configuration Firebase de démonstration : il fonctionne donc **sans configuration supplémentaire**. Pour utiliser votre propre projet Firebase, copiez `.env.example` en `.env` et renseignez vos identifiants (ils surchargent la configuration par défaut) :

```bash
cp .env.example .env
```

```env
REACT_APP_FIREBASE_API_KEY=...
REACT_APP_FIREBASE_AUTH_DOMAIN=...
REACT_APP_FIREBASE_PROJECT_ID=...
REACT_APP_FIREBASE_STORAGE_BUCKET=...
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=...
REACT_APP_FIREBASE_APP_ID=...
REACT_APP_API_URL=http://localhost:3001
```

### 4. Lancer le backend de démonstration (panier)

```bash
npm run server
```

### 5. Lancer l'application

```bash
npm start
```

L'application est disponible sur [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm start` | Lance l'application en mode développement |
| `npm run server` | Lance l'API panier (json-server sur le port 3001) |
| `npm run build` | Génère la version de production |
| `npm test` | Lance les tests |
| `npm run eject` | Éjecte la configuration CRA (irréversible) |

## Notes techniques

- **`json-server` est un back-end de démonstration** : il tourne en local sur le port 3001 et sert à simuler l'API du panier.
- La configuration Firebase par défaut est incluse dans `src/firebaseConfig.js` (projet de démonstration) pour que le repo soit exécutable après un simple `clone` + `npm install`. Elle peut être surchargée via `.env`. La clé API web Firebase n'est pas un secret, mais il est recommandé de **restreindre la clé** dans la console Firebase (domaines autorisés, API).
- Le fichier `src/database/db.json` sert uniquement au `json-server` local.

## Tests

Les tests utilisent **Jest** et **React Testing Library** :

```bash
npm test
```

Couverture actuelle :

- rendu du formulaire de connexion, appel à Firebase et gestion des erreurs (`Login`)
- protection des routes avec/sans utilisateur (`PrivateRoute`)
- affichage d'un produit et navigation vers sa page détail (`ProductCard`)
- chargement des produits et filtrage par recherche (`AllProducts`)

## Pistes d'amélioration

- Migrer le panier vers Firestore (persistance réelle)
- Étendre la couverture de tests (panier, catégories, tri)
- Mettre en place le paiement (Stripe)
- Ajouter un back-office d'administration

## Licence

Distribué sous licence **MIT** — voir le fichier [LICENSE](LICENSE).

## Auteur

**Ibra Bacar Ndiaye** — projet de portfolio pour candidature en stage.
