import { useState, ChangeEvent } from "react";
import { loginUser } from "../services/userService";
import { useAuth } from "../tool/AuthContext";
import { validateInput } from "../utils/validateInput";

/**
 * A hook to handle logging in a user
 * @returns An object containing the user, password, error messages, and their setter functions
 */
export const useLoginUser = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [usernameErr, setUsernameErr] = useState<string>("");
  const [passwordErr, setPasswordErr] = useState<string>("");
  const { handleLoginUser } = useAuth();

  /**
   * Handles the backend request for logging in a user and setting them into application state
   * @param setPage A function that reroutes the user on successful login
   * @returns void
   */
  const handleLogin = async (setPage: () => void) => {
    let isValid = true;

    isValid =
      validateInput(username, setUsernameErr, "Username cannot be empty") ===
      false
        ? false
        : isValid;
    isValid =
      validateInput(password, setPasswordErr, "Password cannot be empty") ===
      false
        ? false
        : isValid;

    if (!isValid) {
      return;
    }

    try {
      const response = await loginUser(username, password);

      if (response.message) {
        setUsernameErr("*Invalid login credentials.");
        return;
      }
      handleLoginUser(await response);
      setPage();
    } catch {
      console.error("Error logging in user");
    }
  };

  /**
   * Handles the setter logic for the form field input
   * @param e An event value
   */
  const handleSetUsername = (e: ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
  };

  /**
   * Handles the setter logic for the form field input
   * @param e An event value
   */
  const handleSetPassword = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  return {
    username,
    handleSetUsername,
    password,
    handleSetPassword,
    usernameErr,
    setUsernameErr,
    passwordErr,
    setPasswordErr,
    handleLogin,
  };
};
