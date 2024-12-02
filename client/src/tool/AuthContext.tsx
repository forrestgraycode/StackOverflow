import React, { createContext, useContext, useState, ReactNode } from "react";
import { User } from "../types/entityTypes";

interface AuthContextProps {
  user: User | null;
  handleLoginUser: (user: User) => void;
  handleLogoutUser: () => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const handleLoginUser = (user: User) => {
    setUser(user);
    console.log(user);
  };

  const handleLogoutUser = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, handleLoginUser, handleLogoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
