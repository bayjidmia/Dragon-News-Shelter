// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBhHpPC-BEAnqgxMlIDNWftMDEVdHroJjc",
  authDomain: "dragon-news-shelter.firebaseapp.com",
  projectId: "dragon-news-shelter",
  storageBucket: "dragon-news-shelter.firebasestorage.app",
  messagingSenderId: "1062845371721",
  appId: "1:1062845371721:web:6ef1da27812df61511f698",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;
