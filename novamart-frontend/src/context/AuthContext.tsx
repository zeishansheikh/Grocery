"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  User,
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signup: (email: string, password: string, name: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Save user doc in Firestore (fire-and-forget, never blocks auth)
  const saveUserDoc = (uid: string, data: Record<string, unknown>) => {
    const userRef = doc(db, "users", uid);
    setDoc(userRef, {
      ...data,
      updatedAt: serverTimestamp(),
    }, { merge: true }).catch((err) =>
      console.warn("Firestore write skipped:", err)
    );
  };

  const signup = async (email: string, password: string, name: string) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    // Don't await — let it save in background
    saveUserDoc(cred.user.uid, { name, email, photoURL: null });
  };

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    await signOut(auth);
  };

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    // Don't await — let it save in background
    saveUserDoc(result.user.uid, {
      name: result.user.displayName,
      email: result.user.email,
      photoURL: result.user.photoURL,
    });
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout, loginWithGoogle }}>
      {children}
    </AuthContext.Provider>
  );
}
