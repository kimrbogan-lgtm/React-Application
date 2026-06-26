import React, { createContext, useState, useEffect } from "react";
// Create a Context for user data
export const UserContext = createContext();
// Provider component to wrap the app and provide user state/functions
export function UserProvider({ children }) {
  const [user, setUser] = useState(null); // store the currently logged-in user
// Load user from localStorage on app startup
  useEffect(() => {
    const raw = localStorage.getItem("pep_user");
    if (raw) setUser(JSON.parse(raw));
  }, []);
// Save or remove user from localStorage whenever it changes
  useEffect(() => {
    if (user) localStorage.setItem("pep_user", JSON.stringify(user));
    else localStorage.removeItem("pep_user"); // clear storage on logout
  }, [user]);
// Function to log in a user
  const login = (userObj) => setUser(userObj);
// Function to log out the user
  const logout = () => setUser(null);
// Provide user data and login/logout functions to all child components
  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}
