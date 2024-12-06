import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { User } from "../types/entityTypes";
import { checkForUserSession, logoutUser } from "../services/userService";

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

  const handleLogoutUser = async () => {
    await logoutUser();
    setUser(null);
  };

  useEffect(() => {
    const fetchUserData = async () => {
      const userData = await checkForUserSession();
      setUser(userData);
    };

    fetchUserData();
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
