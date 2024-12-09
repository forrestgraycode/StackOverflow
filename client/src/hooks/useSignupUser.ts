import { useState } from "react";
import { useAuth } from "../tool/AuthContext";
import { signUpUser } from "../services/userService";
import { validateInput } from "../utils/validateInput";

/**
 * A hook that handles the form state for signing up a user
 * @returns An object containing the form field values, and their state setter functions
 */
export const useSignupUser = () => {
  const { handleLoginUser } = useAuth();
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [passwordOne, setPasswordOne] = useState<string>("");
  const [passwordTwo, setPasswordTwo] = useState<string>("");
  const [usernameErr, setUsernameErr] = useState<string>("");
  const [emailErr, setEmailErr] = useState<string>("");
  const [passwordOneErr, setPasswordOneErr] = useState<string>("");
  const [passwordTwoErr, setPasswordTwoErr] = useState<string>("");

  /**
   * A function to handle sending a new user to the backend for persistence into the db
   * @param setPage A function that reroutes the user if the function is successful
   * @returns void
   */
  const handleSignup = async (setPage: () => void) => {
    let isValid = true;

    isValid =
      validateInput(username, setUsernameErr, "Username cannot be empty") ===
      false
        ? false
        : isValid;
    isValid =
      validateInput(email, setEmailErr, "Email cannot be empty") === false
        ? false
        : isValid;
    isValid =
      validateInput(
        passwordOne,
        setPasswordOneErr,
        "Password cannot be empty"
      ) === false
        ? false
        : isValid;
    isValid =
      validateInput(
        passwordTwo,
        setPasswordTwoErr,
        "Password confirm cannot be empty"
      ) === false
        ? false
        : isValid;

    if (passwordOne !== passwordTwo) {
      setPasswordOneErr("Passwords do not match");
    }

    if (passwordOne && passwordOne !== passwordTwo) {
      setPasswordTwoErr("Passwords do not match");
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    try {
      const response = await signUpUser(username, email, passwordOne);

      if (response.newUser?.message) {
        setUsernameErr("User with credentials already exists. Try again.");
        return;
      }
      handleLoginUser(response.newUser);
      setPage();
    } catch {
      console.error("Error creating new user");
    }
  };

  return {
    username,
    setUsername,
    email,
    setEmail,
    passwordOne,
    setPasswordOne,
    passwordTwo,
    setPasswordTwo,
    usernameErr,
    setUsernameErr,
    emailErr,
    setEmailErr,
    passwordOneErr,
    setPasswordOneErr,
    passwordTwoErr,
    setPasswordTwoErr,
    handleSignup,
  };
};
