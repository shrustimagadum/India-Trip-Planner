import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyBlXUdJkvEPzMQNhgHcOnD61Rjb_ADeb8k",
  authDomain: "india-trip-planner-76e59.firebaseapp.com",
  projectId: "india-trip-planner-76e59",
  storageBucket: "india-trip-planner-76e59.firebasestorage.app",
  messagingSenderId: "432660864662",
  appId: "1:432660864662:web:235dac968f6e1c4c5eacb7",
  measurementId: "G-898S4DE2MF"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);