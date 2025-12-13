// src/config/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Replace with your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBkjVDw5Vs1sXlAjvDxSswK5rgEQxQ6bwM",
  authDomain: "pathguard-a14d5.firebaseapp.com",
  databaseURL:"https://pathguard-a14d5-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "pathguard-a14d5",
  storageBucket: "pathguard-a14d5.firebasestorage.app",
  messagingSenderId: "942815993544",
  appId: "1:942815993544:web:d15eb0bc026bcf0d13cffd",
  measurementId: "G-QSZ001X41K",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);
export default app;
