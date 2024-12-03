import express from "express";
import { loginUser, registerUser } from "../models/application";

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

    return res.status(200).json({ user });
  } catch (err: any) {
    return res.status(404).json({ message: err.message });
  }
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
        return res.status(404).json({ message: "Username, email and password are required"});
    }

    try {
        const newUser = await registerUser(username, password, email);
        return res.status(200).json({ newUser });
    } catch (err: any) {
        return res.status(404).json({ message: err.message });
    }
});

export default router;
