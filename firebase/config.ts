import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAW1M-gvMoDjLZ1DkfSKy_ZGMjMCKh9jio",
  authDomain: "bece-challenge-ghana-app.firebaseapp.com",
  projectId: "bece-challenge-ghana-app",
  storageBucket: "bece-challenge-ghana-app.firebasestorage.app",
  messagingSenderId: "209389207558",
  appId: "1:209389207558:web:28deda31abb0b982ee8387",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
