// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCJF6vljPLIvpgI1Mxy1-R7Hegy925uDbw",
  authDomain: "aulafirebasebd3.firebaseapp.com",
  projectId: "aulafirebasebd3",
  storageBucket: "aulafirebasebd3.firebasestorage.app",
  messagingSenderId: "413548247947",
  appId: "1:413548247947:web:c37d7aee384ca12ae30d8e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

export {db}