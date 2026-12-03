// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { GoogleAuthProvider, getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDvw8tBm8bsi6RVtsyEM7Y-4TIqxMLmJjM",
  authDomain: "r-esiear.firebaseapp.com",
  projectId: "r-esiear",
  storageBucket: "r-esiear.appspot.com",
  messagingSenderId: "693448276345",
  appId: "1:693448276345:web:5b46ff62fe4fda324b97a8",
  measurementId: "G-4E6HW0C2Q5",
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);

const storage = getStorage(app);

const googleprovider = new GoogleAuthProvider();

export { db, auth, googleprovider, storage };
