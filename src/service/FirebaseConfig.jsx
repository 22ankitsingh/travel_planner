// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDek9aZ9qgclfm3pzSq6zsSGdfaMJY0wpw",
  authDomain: "tripplannerai-1b4a8.firebaseapp.com",
  projectId: "tripplannerai-1b4a8",
  storageBucket: "tripplannerai-1b4a8.appspot.com",
  messagingSenderId: "596677918149",
  appId: "1:596677918149:web:0bd2f959b7f15140ea1fac"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db=getFirestore(app);