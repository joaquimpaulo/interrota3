// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBzwV15ZBbyGSHbk3UZ9dW4ZZQQhkuLVFk",
  authDomain: "mais-facil-app.firebaseapp.com",
  projectId: "mais-facil-app",
  storageBucket: "mais-facil-app.firebasestorage.app",
  messagingSenderId: "1034809355689",
  appId: "1:1034809355689:web:ed8b50c2fa83e6d8a5e8b8",
  measurementId: "G-92ZTQ1Z6KW"
};

// Inicializa
const app = initializeApp(firebaseConfig);

// Exporta tudo
export { app };
export const auth = getAuth(app);
export const db = getFirestore(app);
