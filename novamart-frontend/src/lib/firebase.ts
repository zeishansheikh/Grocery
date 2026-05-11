import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { initializeFirestore, memoryLocalCache } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCa7w1D2xxgEpmT_xwF_YkV1azoVf5ZmZY",
  authDomain: "grocery-91303.firebaseapp.com",
  databaseURL: "https://grocery-91303-default-rtdb.firebaseio.com",
  projectId: "grocery-91303",
  storageBucket: "grocery-91303.firebasestorage.app",
  messagingSenderId: "308504173387",
  appId: "1:308504173387:web:14c66cfc99ffdf010026ce",
  measurementId: "G-10THBVBEFV",
};

// Prevent re-initialization in dev hot-reload
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);

// Use memory-only cache to avoid "client is offline" errors
export const db = initializeFirestore(app, {
  localCache: memoryLocalCache(),
});

export default app;
