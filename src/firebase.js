import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyANKxDKUR85vpn3dgujVDywWIkjjJc3brA",
  authDomain: "chat-76fb2.firebaseapp.com",
  projectId: "chat-76fb2",
  storageBucket: "chat-76fb2.firebasestorage.app",
  messagingSenderId: "239759923652",
  appId: "1:239759923652:web:2ef67242b5901c5c1eec91",
  measurementId: "G-6EH4HW30LM"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

