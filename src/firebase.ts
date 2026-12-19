import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB6MO62lTlyLfjmhf4n6c-g0plLC1SIFN8",
  authDomain: "bladi-3d222.firebaseapp.com",
  projectId: "bladi-3d222",
  storageBucket: "bladi-3d222.firebasestorage.app",
  messagingSenderId: "140679954426",
  appId: "1:140679954426:web:837a4e3add0bb7468aae43",
};

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

export const auth = getAuth(app);
export default app