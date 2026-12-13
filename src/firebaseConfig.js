// Importer Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Configuration par défaut (projet de démonstration).
// La clé API web Firebase est publique par conception : elle identifie le projet,
// elle ne donne pas accès aux données. La sécurité repose sur les règles Firebase
// et les domaines autorisés (à restreindre dans la console Firebase).
// Ces valeurs peuvent être surchargées via un fichier .env (voir .env.example).
const firebaseConfig = {
  apiKey:
    process.env.REACT_APP_FIREBASE_API_KEY ||
    "AIzaSyD0n7YeKvkKwMtUsTrVtwMdBB5tRGU294E",
  authDomain:
    process.env.REACT_APP_FIREBASE_AUTH_DOMAIN ||
    "store-6d400.firebaseapp.com",
  projectId:
    process.env.REACT_APP_FIREBASE_PROJECT_ID || "store-6d400",
  storageBucket:
    process.env.REACT_APP_FIREBASE_STORAGE_BUCKET ||
    "store-6d400.firebasestorage.app",
  messagingSenderId:
    process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "937541286802",
  appId:
    process.env.REACT_APP_FIREBASE_APP_ID ||
    "1:937541286802:web:a50814413b40314ffb5f4b",
};

// Initialisation
const app = initializeApp(firebaseConfig);

// Exportation des services
export const auth = getAuth(app);
