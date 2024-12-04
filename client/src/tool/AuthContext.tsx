import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { User } from "../types/entityTypes";
import { checkForUserSession, logoutUser } from "../services/userService";

interface AuthContextProps {
  user: { user: { _id?: string, username: string } } | null | User;
  handleLoginUser: (user: User) => void;
  handleLogoutUser: () => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<{ user: { _id?: string, username: string } } | null | User >(null);

  const handleLoginUser = (user: User) => {
    setUser(user);
    console.log(user);
  };

  const handleLogoutUser = async () => {
    setUser(null)
    await logoutUser();
};

  const handleUserOnLoad = async () => {
    const user = await checkForUserSession();
    setUser(user);
    console.log(user);
  }

  useEffect(() => {
    handleUserOnLoad();
  }, []);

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
