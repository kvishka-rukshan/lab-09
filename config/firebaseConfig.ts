// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAD_Jlel59qhW_GUKlzCZ_tvE8iY0bPeV0",
  authDomain: "campuslostandfound-ff7c1.firebaseapp.com",
  projectId: "campuslostandfound-ff7c1",
  storageBucket: "campuslostandfound-ff7c1.firebasestorage.app",
  messagingSenderId: "326920921349",
  appId: "1:326920921349:web:c9869fc86c27486dded76c",
  measurementId: "G-14WQV4861E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);