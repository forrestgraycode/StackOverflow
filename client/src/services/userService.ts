import { AxiosResponse } from "axios";
import { Question, Comment } from "../types/entityTypes";
import { api, REACT_APP_API_URL } from "./config";
import { useAuth } from "../tool/AuthContext";

const USER_API_URL = `${REACT_APP_API_URL}/user`;

/**
 * Logs a user into the system
 * @param username {string} the user's username
 * @param password {string} the user's password
 * @returns {User | {message: string}} Either the user object of an error message
 */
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

/**
 * Logs a user out of the system, and invalidates their user session
 * @returns {AxiosResponse | {message: string}} Either the response from the server application or an error message
 */
const logoutUser = async () => {
  try {
    const response = await api.post(`${USER_API_URL}/logout`);
    if (response.status >= 200 && response.status < 300) {
      return response;
    } else {
      console.error("Logout fialed with status: ", response.status);
      return { message: "Logout failed" };
    }
  } catch (err: any) {
    console.error("Error logging out: ", err.message);
  }
};

/**
 * Registers a user into the system and returns a new user object
 * @param username {string} the user's username
 * @param email {string} the user's email
 * @param password {string} the user's password
 * @returns {User | {message: "string"}} Either the new user object, or an error message if creation fails
 */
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
      return { newUser: response.data.newUser };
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

/**
 * Checks for a pre-existing user session on the application's initial render
 * @returns {User | null} Either the session's user or null if there is no user
 */
const checkForUserSession = async () => {
  try {
    const response = await api.get(`${USER_API_URL}/session`);
    if (response.status >= 200 && response.status < 300) {
      return response.data.user;
    } else {
      console.error("Error checking for user session: ", response.status);
      return null;
    }
  } catch (error: any) {
    console.error("Error checking for user: ", error.message);
    return null;
  }
};

/**
 * Fetches all questions created by the user to display on their user profile
 * @param username {string} the user's username
 * @param id {string} the user's id for route validation
 * @returns {Promise} A promise containing a list of questions
 */
const getUserProfileQuestions = async (
  id: string | undefined
): Promise<AxiosResponse<{ questions: Question[] }>> => {
  try {
    const response = await api.get(`${USER_API_URL}/getQuestions/${id}`);
    return response;
  } catch (err: any) {
    console.error("Error fetching user profile questions: ", err.message);
    return Promise.reject(err);
  }
};

/**
 * Fetches all comments created by the user to display on their user profile
 * @param username {string} the user's username
 * @param id {string} the user's id for route validation
 * @returns {Promise} A promise containing a list of comments
 */
const getUserProfileComments = async (
  id: string
): Promise<AxiosResponse<{ comments: Comment[] }>> => {
  try {
    const response = await api.get(`${USER_API_URL}/getComments/${id}`);
    console.log("look what i've caught: ", response);
    return response;
  } catch (err: any) {
    console.error("Error fetching user profile comments: ", err.message);
    return Promise.reject(err);
  }
};

/**
 * Deletes a question from the system
 * @param userId {string} the user's userId
 * @param qid {string} the question's id
 * @returns {Promise}
 */
const deleteUserQuestion = async (userId: string, qid: string) => {
  try {
    const response = await api.delete(
      `${USER_API_URL}/deleteQuestion/${userId}?id=${qid}`
    );
    if (response.data.success) {
      return response.data;
    }
  } catch (err: any) {
    console.error("Error deleting question: ", err.message);
  }
};

/**
 * Deletes a comment from the system
 * @param userId {string} the user's userId
 * @param qid {string} the question's id
 * @returns {Promise}
 */
const deleteUserComment = async (commentId: string, uid: string) => {
  try {
    const response = await api.delete(
      `${USER_API_URL}/deleteComment/${uid}?id=${commentId}`
    );
    if (response.data.success) {
      return response.data;
    }
  } catch (err: any) {
    console.error("Error deleting comment: ", err.message);
  }
};

const editUserQuestion = async (
  title: string,
  text: string,
  qid: string,
  userId: string
) => {
  try {
    const response = await api.post(`${USER_API_URL}/editQuestion/${userId}`, {
      title,
      text,
      qid,
    });
    if (response.data.success) {
      return response.data;
    }
  } catch (err: any) {
    console.error("Error editing question: ", err.message);
  }
};

const editUserComment = async (
  text: string,
  commentId: string,
  uid: string
) => {
  try {
    const response = await api.post(`${USER_API_URL}/editComment/${uid}`, {
      text,
      commentId,
    });
    if (response.data.success) {
      return response.data;
    }
  } catch (err: any) {
    console.error("Error editing comment: ", err.message);
  }
};

/**
 * Fetches all liked questions created by the user to display on their user profile
 * @param username {string} the user's username
 * @param id {string} the user's id for route validation
 * @returns {Promise} A promise containing a list of liked questions
 */
const getUserProfileLikedQuestions = async (
  id: string
): Promise<AxiosResponse<{ likedQuestions: Question[] }>> => {
  try {
    const response = await api.get(`${USER_API_URL}/getLikedQuestions/${id}`);
    console.log("this is what was returned ", response.data);
    return response;
  } catch (err: any) {
    console.error("Error fetching user profile liked questions: ", err.message);
    return Promise.reject(err);
  }
};

export {
  loginUser,
  logoutUser,
  signUpUser,
  checkForUserSession,
  getUserProfileQuestions,
  deleteUserQuestion,
  editUserQuestion,
  getUserProfileComments,
  deleteUserComment,
  editUserComment,
  getUserProfileLikedQuestions,
};
