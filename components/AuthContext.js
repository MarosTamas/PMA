import React, { useState } from "react";

export const AuthContext = React.createContext(null);

export function AuthProvider({ children }) {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [registeredUser, setRegisteredUser] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  function signUp(name, email, password) {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanEmail || !password) {
      return "Vyplň všetky polia.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return "Zadaj platnú e-mailovú adresu.";
    }

    if (password.length < 6) {
      return "Heslo musí mať aspoň 6 znakov.";
    }

    if (registeredUser?.email === cleanEmail) {
      return "Účet s týmto e-mailom už existuje.";
    }

    const newUser = {
      name: cleanName,
      email: cleanEmail,
      password: password,
    };

    setRegisteredUser(newUser);

    return null;
  }

  function signIn(email, password) {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      return "Vyplň e-mail a heslo.";
    }

    if (
      !registeredUser ||
      registeredUser.email !== cleanEmail ||
      registeredUser.password !== password
    ) {
      return "Nesprávny e-mail alebo heslo.";
    }

    setCurrentUser(registeredUser);
    setIsSignedIn(true);

    return null;
  }

  function signOut() {
    setIsSignedIn(false);
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        isSignedIn,
        currentUser,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
