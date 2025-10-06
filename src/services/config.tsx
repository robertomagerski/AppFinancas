import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
const firebaseConfig = {
  apiKey: "AIzaSyDY33SuPT8-OFWVYfJZD9-YmqBYdCKC-PI",
  authDomain: "appfinancas-6e942.firebaseapp.com",
  projectId: "appfinancas-6e942",
  storageBucket: "appfinancas-6e942.firebasestorage.app",
  messagingSenderId: "264788331657",
  appId: "1:264788331657:web:b427f12e919d3662e3ca58",
  measurementId: "G-RZLTH42JQY"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);