import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCakfYHXweChBvuPLFXWdcifkRph69M5WU",
  authDomain: "alejandra-martinez-72fd9.firebaseapp.com",
  projectId: "alejandra-martinez-72fd9",
  storageBucket: "alejandra-martinez-72fd9.firebasestorage.app",
  messagingSenderId: "1034062204994",
  appId: "1:1034062204994:web:348fda0a48d4d65a0b1ddb",
  measurementId: "G-EQX90S86GX",
};

const app = initializeApp(firebaseConfig);

isSupported().then((supported) => {
  if (supported) {
    getAnalytics(app);
  }
});

export { app };
