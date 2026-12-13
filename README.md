# Online Store

**English** · [Français](README.fr.md)

A front-end e-commerce application built with **React**: authentication, product catalog, search, filters, sorting and a persistent cart.

> Project built as part of my internship search. It demonstrates a modern React architecture, Firebase authentication, API consumption and state management with hooks.

## Local demo

The app runs locally with its cart API (`json-server`). See the **Installation** section below.

## Features

- Sign up / sign in / sign out via **Firebase Authentication**
- Protected routes (`PrivateRoute`): only authenticated pages are accessible
- Product catalog ([Fake Store API](https://fakestoreapi.com))
- Search by product name
- Filter by category
- Sort by price (low to high / high to low)
- Grid or carousel product views
- Detailed product page (rating, description, quantity)
- Per-user persistent cart: add, update quantity, remove
- Automatic total calculation
- Responsive UI built with **SCSS**

## Screenshots

| Login | Catalog | Cart |
|-------|---------|------|
| ![Login](screenshots/login.png) | ![Catalog](screenshots/products.png) | ![Cart](screenshots/cart.png) |

## Tech stack

| Category | Technologies |
|----------|--------------|
| Front-end | React 18, React Router 5, Bootstrap |
| Styling | SCSS / Sass, Lucide icons |
| Authentication | Firebase Auth |
| HTTP requests | Axios |
| Demo backend | json-server |
| Tooling | Create React App, ESLint |

## Architecture

```
src/
├── components/     # Reusable components (Navigation, ProductCard, PrivateRoute...)
├── pages/          # Application pages (Login, Register, AllProducts, Cart...)
├── database/       # Demo database (json-server)
├── styles/         # SCSS stylesheets
├── api.js          # Centralized Axios instance
├── firebaseConfig.js
├── App.js          # Route definitions
└── index.js        # Entry point
```

## Installation

### 1. Clone the project

```bash
git clone https://github.com/ibrabacarndiaye/online-store.git
cd online-store
```

### 2. Install dependencies

```bash
npm install
```

### 3. (Optional) Configure your own Firebase credentials

The project ships with a demo Firebase configuration, so it works **without any extra configuration**. To use your own Firebase project, copy `.env.example` to `.env` and fill in your credentials (they override the default configuration):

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

### 4. Start the demo backend (cart)

```bash
npm run server
```

### 5. Start the application

```bash
npm start
```

The app is available at [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the app in development mode |
| `npm run server` | Start the cart API (json-server on port 3001) |
| `npm run build` | Build the production version |
| `npm test` | Run the tests |
| `npm run eject` | Eject the CRA configuration (irreversible) |

## Technical notes

- **`json-server` is a demo backend**: it runs locally on port 3001 and simulates the cart API.
- The default Firebase configuration is included in `src/firebaseConfig.js` (demo project) so the repo runs after a simple `clone` + `npm install`. It can be overridden via `.env`. The Firebase web API key is not a secret, but it is recommended to **restrict the key** in the Firebase console (authorized domains, APIs).
- `src/database/db.json` is only used by the local `json-server`.

## Tests

Tests use **Jest** and **React Testing Library**:

```bash
npm test
```

Current coverage:

- login form rendering, Firebase call and error handling (`Login`)
- route protection with/without a user (`PrivateRoute`)
- product display and navigation to its detail page (`ProductCard`)
- product loading and search filtering (`AllProducts`)

## Possible improvements

- Migrate the cart to Firestore (real persistence)
- Extend test coverage (cart, categories, sorting)
- Add payments (Stripe)
- Add an admin back office

## License

Distributed under the **MIT** license — see the [LICENSE](LICENSE) file.

## Author

**Ibra Bacar Ndiaye** — portfolio project for an internship application.
