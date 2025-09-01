// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

// Create context
const AuthContext = createContext(null);

// Provider component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Restore session from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("preview:user");
      if (raw) setUser(JSON.parse(raw));
    } catch {
      setUser(null);
    }
  }, []);

  // Save session to localStorage
  useEffect(() => {
    if (!user) {
      localStorage.removeItem("preview:user");
    } else {
      localStorage.setItem("preview:user", JSON.stringify(user));
    }
  }, [user]);

  const signIn = (userData) => {
    setUser(userData);
  };

  const signOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use AuthContext
export function useAuth() {
  return useContext(AuthContext);
}