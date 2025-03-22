/**
 * Configuração do Firebase
 * Este arquivo contém as configurações necessárias para conectar a aplicação ao Firebase
 */

import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

// Configurações do projeto Firebase
// Substitua estas configurações pelas suas próprias se necessário
const firebaseConfig = {
  apiKey: "AIzaSyA5NakSZglcB646CE3OwakD1e1vGx7aTOU",
  authDomain: "contactform-2e37b.firebaseapp.com",
  databaseURL: "https://contactform-2e37b-default-rtdb.firebaseio.com",
  projectId: "contactform-2e37b",
  storageBucket: "contactform-2e37b.firebasestorage.app",
  messagingSenderId: "964120235732",
  appId: "1:964120235732:web:8147ee32aa6efa1f70f541",
};

// Inicializa a aplicação Firebase com as configurações fornecidas
const app = initializeApp(firebaseConfig);

// Inicializa o Firestore (banco de dados) do Firebase
const db = getFirestore(app);

// Exporta as funções necessárias para interagir com o Firestore
export { db, collection, addDoc };