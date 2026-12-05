

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    onSnapshot,
    doc,
    updateDoc,
    deleteDoc,
    query,
    where,
    
  
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import {
    getAuth,
    signInAnonymously,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBHOxiCr8rbVMSA7JhAIFUIF5K_3LwSWis",
    authDomain: "my-todo-app-bf8d0.firebaseapp.com",
    projectId: "my-todo-app-bf8d0",
    storageBucket: "my-todo-app-bf8d0.firebasestorage.app",
    messagingSenderId: "960759405863",
    appId: "1:960759405863:web:25e5fd8269706977b1dd02",
    measurementId: "G-81YXG1JM9Y"
  };

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);

export {
  auth,
  getAuth,
   getFirestore,
    collection,
    addDoc,
    onSnapshot,
    doc,
    updateDoc,
    deleteDoc,
    query,
    where,
    db,
    signInAnonymously,
    onAuthStateChanged
  };