import express from "express";
import { validateSessionUser } from "../utils/validateSessionUser";
import {
  deleteUserQuestion,
  editUserQuestion,
  getUserProfileQuestions,
  loginUser,
  registerUser,
  getUserProfileComments, 
  editUserComment,
  deleteUserComment,
  getUserProfileLikedQuestions
} from "../models/application";

/**
 * @file user.ts
 * @description This file is the controller for all user interactions with the server.
 */
const router: express.Router = express.Router();

/**
 * POST request to login an existing user
 * @param req the request object
 * @param res the POST request's response
 * @returns the logged-in user, or an error if login fails
 */
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }

  try {
    const user = await loginUser(username, password);
    if ("_id" in user && "username" in user) {
      req.session.user = { _id: user._id, username: user.username };
      return res.status(200).json({ user: req.session.user });
    }
    return res.status(404).json({ message: "User not found" });
  } catch (err: unknown) {
    if (err instanceof Error) {
      return res.status(500).json({ message: err.message });
    }
  }
});

/**
 * POST request for logging out an existing user
 */
router.post("/logout", async (req, res) => {
  if (!req.session) {
    return res.status(400).json({ message: "No user session found" });
  }

  req.session.destroy((err) => {
    if (err) {
      return res
        .status(500)
        .json({ message: "Failed to logout. Please try again. " });
    }

    res.clearCookie("connect.sid");

    return res.status(200).json({ message: "Logout successful" });
  });
});

/**
 * POST request to sign up a new user
 * @param req the request object
 * @param res the POST request's response
 * @returns the newly created user, or an error if creation fails
 */
router.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !password || !email) {
    return res
      .status(404)
      .json({ message: "Username, email and password are required" });
  }

  try {
    const newUser = await registerUser(username, password, email);
    return res.status(200).json({ newUser });
  } catch (err: unknown) {
    if (err instanceof Error){
      return res.status(404).json({ message: err.message });
    }
  }
});

/**
 * GET request to check for a user session
 * @param req the request object
 * @param res the GET request's response
 * @returns the session user, or an error if session retrieval fails
 */
router.get("/session", async (req, res) => {
  if (req.session.user) {
    return res.status(200).json({ user: req.session.user });
  } else {
    return res.status(401).json({ message: "No active session" });
  }
});

/**
 * GET request for a user's questions
 * @param req the request object
 * @param res the GET request's response
 * @returns the session user's questions, or an error if retrieval fails
 */
router.get(
  "/getQuestions/:id",
  validateSessionUser,
  async (req, res) => {

    if (!req.session.user?.username) {
        throw new Error("User is not logged in or username is undefined");
      }

    const username: string = req.session.user?.username;
    try {
      const questions = await getUserProfileQuestions(username);
      return res.status(200).json({ questions });
    } catch (err: unknown) {
      if (err instanceof Error){
        console.log("this is the error for getQuestions", err.message);
        return res.status(404).json({ message: err.message });
      }
    }
  }
);

/**
 * DELETE request for a user's question
 * @param req the request object
 * @param res the DELETE request's response
 * @returns A response object indicating success or failure of the operation
 */
router.delete("/deleteQuestion/:id", validateSessionUser, async (req, res) => {
  const id = req.query.id as string;

  if (!id) {
    return res.status(404).json({ message: "Question ID query is required" });
  }

  try {
    const result = await deleteUserQuestion(id);

    if (result.data) {
      return res.status(200).json({
        success: true,
        message: result.message,
        data: result.data,
      });
    } else {
      return res.status(404).json({
        success: false,
        message: result.message,
      });
    }
  } catch (err: unknown) {
    if (err instanceof Error){
      console.error("Error in deleteQuestion route", err);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: err.message,
      });
    }
  }
});

/**
 * POST request to edit a user's question
 * @param req the request object
 * @param res the POST request's response
 * @returns the edited question, or an error if the operation fails
 */
router.post("/editQuestion/:id", validateSessionUser, async (req, res) => {
  const { title, text, qid } = req.body;
  if (!qid || !title || !text) {
    return res
      .status(404)
      .json({ message: "Title, text, and qid required for operation" });
  }

  try {
    const result = await editUserQuestion(title, text, qid);
    if (result.data) {
      return res.status(200).json({
        success: true,
        message: result.message,
        data: result.data,
      });
    } else {
      return res.status(404).json({
        success: false,
        message: result.message,
      });
    }
  } catch (err: unknown) {
    if(err instanceof Error){
      console.error("Error editing question: ", err.message);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: err.message,
      });
    }
  }
});


/**
 * GET request for a user's comments
 * @param req the request object
 * @param res the GET request's response
 * @returns the session user's comments, or an error if retrieval fails
 */
router.get(
  "/getComments/:id",
  validateSessionUser,
  async (req, res) => {
    const sessionUser = req.session.user;
    if(!sessionUser || !sessionUser.username) {
      return res.status(401).json({ message: "Unauthorized: No user session found"});
    }
    try {
      const comments = await getUserProfileComments(sessionUser.username);
      return res.status(200).json({ comments });
    } catch (err: unknown) {
      if (err instanceof Error){
        return res.status(404).json({ message: err.message });
      }
    }
  }
);

/**
 * POST request to edit a user's comment
 * @param req the request object
 * @param res the POST request's response
 * @returns the edited comment, or an error if the operation fails
 */
router.post("/editComment/:id", validateSessionUser, async (req, res) => {
  const { text, commentId } = req.body;

  if (!commentId || !text) {
    return res
      .status(404)
      .json({ message: "Text and commentId required for operation" });
  }

  try {
    const result = await editUserComment(text, commentId);
    if (result.data) {
      return res.status(200).json({
        success: true,
        message: result.message,
        data: result.data,
      });
    } else {
      return res.status(404).json({
        success: false,
        message: result.message,
      });
    }
  } catch (err: unknown) {
    if (err instanceof Error){
      console.error("Error editing comment: ", err.message);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: err.message,
      });
    }
  }
});


/**
 * DELETE request for a user's question
 * @param req the request object
 * @param res the DELETE request's response
 * @returns A response object indicating success or failure of the operation
 */
router.delete("/deleteComment/:id", validateSessionUser, async (req, res) => {
  const id = req.query.id as string;
  if (!id) {
    return res.status(404).json({ message: "Comment ID query is required" });
  }

  try {
    const result = await deleteUserComment(id);
    if (result.data) {
      return res.status(200).json({
        success: true,
        message: result.message,
        data: result.data,
      });
    } else {
      return res.status(404).json({
        success: false,
        message: result.message,
      });
    }
  } catch (err: unknown) {
    if (err instanceof Error){
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: err.message,
      });
    }
    }
});


/**
 * GET request for a user's liked questions
 * @param req the request object
 * @param res the GET request's response
 * @returns the session user's liked questions, or an error if retrieval fails
 */
router.get(
  "/getLikedQuestions/:id",
  validateSessionUser,
  async (req, res) => {
    const sessionUser = req.session.user;
    if(!sessionUser || !sessionUser._id){
      return res.status(404).json({ message: "Comment ID query is required" });
    }
    try {
      const likedQuestions = await getUserProfileLikedQuestions(sessionUser?._id);
      return res.status(200).json({ likedQuestions });
    } catch (err: unknown) {
      if (err instanceof Error){
        return res.status(404).json({ message: err.message });
      }
    }
  }
);


export default router;
