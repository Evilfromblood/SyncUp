import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD_o19RhEhVRB3MCRbay25ppkvW0FIAYEk",
  authDomain: "syncup-25d55.firebaseapp.com",
  projectId: "syncup-25d55",
  storageBucket: "syncup-25d55.firebasestorage.app",
  messagingSenderId: "713990410203",
  appId: "1:713990410203:web:bc9fe220b64fb2fe97e1fe"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
