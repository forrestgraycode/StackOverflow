import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { User } from "../types/entityTypes";
import { checkForUserSession, logoutUser } from "../services/userService";
import { QuestionsPageQueryFuntionType } from "../types/functionTypes";

/**
 * An interface that defines the required structure of the auth context
 */
interface AuthContextProps {
  user: User | null;
  handleLoginUser: (user: User) => void;
  handleLogoutUser: (setPage: QuestionsPageQueryFuntionType) => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);


export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  /**
   * Sets the user state to a newly logged in user
   * @param user A user instance
   */
  const handleLoginUser = (user: User) => {
    setUser(user);
  };

  /**
   * Handles the logging out of a user by clearing user state and destroying their backend session
   * @param setPage Redirects a user to the homepage after logging out
   */
  const handleLogoutUser = async (setPage: QuestionsPageQueryFuntionType) => {
    await logoutUser();
    setUser(null);
    setPage("", "Home");
  };

  /**
   * On load this fetches for an existing session to check if a user is already logged in
   */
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

/**
 * Provides the context to components that call this function
 * @returns An object containing the user state and its setter functions
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
