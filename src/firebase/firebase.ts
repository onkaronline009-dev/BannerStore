import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig = {

  apiKey: "AIzaSyAyVJ6bTsFPLJ5Ec-PziP5VskJzyfoPDPE",

  authDomain: "banner-store.firebaseapp.com",

  projectId: "banner-store",

  storageBucket: "banner-store.appspot.com",

  messagingSenderId: "50938886936",

  appId: "1:50938886936:web:41e43e189408c3b38ebc6d",

  measurementId: "G-G8XFYFBWHV"

};


const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);

export const db = getFirestore(app);

export const storage = getStorage(app);

export default app;