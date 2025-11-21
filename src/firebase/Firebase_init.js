// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBJ30enNjzHayWR-2Kow3Pfu8qX4hukZis",
  authDomain: "user-login-system-671aa.firebaseapp.com",
  projectId: "user-login-system-671aa",
  storageBucket: "user-login-system-671aa.firebasestorage.app",
  messagingSenderId: "107079514912",
  appId: "1:107079514912:web:a29d3480e9c234f1fdf545"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);