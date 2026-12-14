// components/AuthContext.js – kto je prihlásený (token, uid, email)
import React, { createContext, useState } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // dostane odpoveď z Firebase a vyberie z nej, čo potrebujeme
  function authenticate(data) {
    setUser({ token: data.idToken, uid: data.localId, email: data.email });
  }

  function logout() {
    setUser(null);
  }

  const value = { user, isAuthenticated: !!user, authenticate, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
