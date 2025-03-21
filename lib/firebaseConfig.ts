// firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA5NakSZglcB646CE3OwakD1e1vGx7aTOU",
  authDomain: "contactform-2e37b.firebaseapp.com",
  databaseURL: "https://contactform-2e37b-default-rtdb.firebaseio.com",
  projectId: "contactform-2e37b",
  storageBucket: "contactform-2e37b.firebasestorage.app",
  messagingSenderId: "964120235732",
  appId: "1:964120235732:web:8147ee32aa6efa1f70f541",
};

// Inicialize o Firebase
const app = initializeApp(firebaseConfig);

// Inicialize o Firestore
const db = getFirestore(app);

export { db, collection, addDoc };