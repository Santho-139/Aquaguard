import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBl52BigkxAUNFc5Iiou1Tgv8lHwAE3G6c",
  authDomain: "aquaguard-ec5f7.firebaseapp.com",
  projectId: "aquaguard-ec5f7",
  storageBucket: "aquaguard-ec5f7.firebasestorage.app",
  messagingSenderId: "922646618385",
  appId: "1:922646618385:web:845005b01b22d68cf6ecb0",
  measurementId: "G-ZGB3XNDHW1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);