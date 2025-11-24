import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
const firebaseConfig = {
  apiKey: "AIzaSyAF2FKIEPdsOOLmKtyAYlZ-qTfbq5deSfs",
  authDomain: "pokeapi-cacda.firebaseapp.com",
  projectId: "pokeapi-cacda",
  storageBucket: "pokeapi-cacda.firebasestorage.app",
  messagingSenderId: "46211977874",
  appId: "1:46211977874:web:d02c49a162bdf94894cc4b"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const db = getFirestore(app); // ✅ ¡Esto es necesario!
export { auth, db };