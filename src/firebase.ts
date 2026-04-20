import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCyujWfRKjc7-tbsYVWjLvl-gbIT3MsUz8",
  authDomain: "women-safety-3ca2e.firebaseapp.com",
  projectId: "women-safety-3ca2e",
  storageBucket: "women-safety-3ca2e.firebasestorage.app",
  messagingSenderId: "842891318933",
  appId: "1:842891318933:web:46ee3080aa58739e952d9c",
  measurementId: "G-B9TRJ42W56"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
