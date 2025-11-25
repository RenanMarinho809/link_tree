import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDtI0JZ9ix75vaR72weexYkLczZQp3zXUE",
    authDomain: "reactlinks-c619f.firebaseapp.com",
    projectId: "reactlinks-c619f",
    storageBucket: "reactlinks-c619f.firebasestorage.app",
    messagingSenderId: "82158164788",
    appId: "1:82158164788:web:cab0a2def47d49724b2361"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };