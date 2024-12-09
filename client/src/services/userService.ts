import { AxiosResponse } from "axios";
import { Question, Comment } from "../types/entityTypes";
import { api, REACT_APP_API_URL } from "./config";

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
  } catch {
    console.error("Error logging in");
    return { message: "Error logging in" };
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
  } catch {
    console.error("Error logging out");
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
    if (response.status >= 200 && response.status < 300) {
      return { newUser: response.data.newUser };
    } else {
      console.error("Signup failed with status: ", response.status);
      return { message: "Signup failed." };
    }
  } catch {
    console.error("Error registering user");
    return { message: "Error registering user" };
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
  } catch {
    console.error("Caught error checking for user ");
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
  } catch {
    return Promise.reject("Caught error fetching user profile questions");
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
    return response;
  } catch {
    return Promise.reject("Caught error fetching user profile comments");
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
  } catch {
    return { error: "Caught error deleting question" };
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
  } catch {
    console.error("Error deleting comment");
  }
};

/**
 * A function to edit an existing user question
 * @param title The title text
 * @param text The body text
 * @param qid The id of the question
 * @param userId The uid for backend validation
 * @returns The newly edited question if successful
 */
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
  } catch {
    console.error("Error editing question");
  }
};

/**
 * Edits an existing user comment
 * @param text The text of the comment
 * @param commentId the id of the comment
 * @param uid the uid for backend validation
 * @returns The new comment if successful
 */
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
  } catch {
    console.error("Error editing comment");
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
    return response;
  } catch {
    console.error("Error fetching user profile liked questions");
    return Promise.reject("Error fetching user profile liked questions");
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
