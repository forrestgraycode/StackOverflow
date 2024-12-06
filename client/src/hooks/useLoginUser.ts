import { useState, ChangeEvent } from "react";
import { loginUser } from "../services/userService";
import { useAuth } from "../tool/AuthContext";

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

  const handleLogin = async (setPage: () => void) => {
    let isValid = true;

    if (!username) {
      setUsernameErr("Username cannot be empty");
      isValid = false;
    } else {
      setUsernameErr("");
    }

    if (!password) {
      setPasswordErr("Password cannot be empty");
      isValid = false;
    } else {
      setPasswordErr("");
    }

    if (!isValid) {
      return;
    }

    try {
      const response = await loginUser(username, password);

      if (response.message) {
        setUsernameErr("*Invalid login credentials.");
        return
      }
      handleLoginUser(await response);
      setPage();
    } catch (err: any) {
        console.error("Error logging in user: ", err.message);
    }
  };

  const handleSetUsername = (e: ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
  };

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
