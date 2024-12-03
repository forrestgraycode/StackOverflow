import { api, REACT_APP_API_URL } from "./config";

const USER_API_URL = `${REACT_APP_API_URL}/user`;

const loginUser = async (username: string, password: string) => {
  const user = { username, password };
  try {
    const response = await api.post(`${USER_API_URL}/login`, user);
    if (response.status >= 200 && response.status < 300) {
      return response.data.user;
    } else {
      console.error("Login failed with status:", response.status);
      return { message: "Login failed." };
    }
  } catch (error: any) {
    console.error("Error logging in:", error.response?.data || error.message);
    return { message: error.message };
  }
};

const signUpUser = async (
  username: string,
  email: string,
  password: string
) => {
  const user = { username, email, password };
  try {
    const response = await api.post(`${USER_API_URL}/signup`, user);
    console.log("Sign up response: ", response);
    if (response.status >= 200 && response.status < 300) {
      return { newUser: response.data.newUser};
    } else {
      console.error("Signup failed with status: ", response.status);
      return { message: "Signup failed." };
    }
  } catch (err: any) {
    console.error(
      "Error registering user: ",
      err.response?.data || err.message
    );
    return { message: err.message };
  }
};

export { loginUser, signUpUser };
