import express from "express";
import { saveComment, addCommentToQuestion } from "../models/application";
import {
  IComment,
  AddCommentRequest,
  AddCommentResponse,
} from "../models/types/types";
import { validateSessionUser } from "../utils/validateSessionUser";

/**
 * @file comment.ts
 * @description This file is the controller for the comments. How to route to specific server side functions. The main method used for this routing is JSDOC commented but I found that Helper functions don't need to be JSDOC commented for readability sake.
 */

const router = express.Router();

/**
 * Helper function for validating the request body
 * @param body 
 * @returns 
 */
const validateRequestBody = (
  body: AddCommentRequest["body"]
): { isValid: boolean; message?: string } => {
  if (
    !body ||
    !body.qid ||
    !body.comment ||
    !body.comment.commenter ||
    !body.comment.comment_date_time ||
    !body.comment.text
  ) {
    return { isValid: false, message: "Invalid comment" };
  }
  return { isValid: true };
};

/**
 *  Helper function to send error response
 * @param res 
 * @param status 
 * @param message 
 * @returns 
 */
const sendErrorResponse = (
  res: express.Response,
  status: number,
  message: string
) => {
  return res.status(status).json({ success: false, message });
};

/**
 * Function to handle saving the comment
 * @param comment 
 * @returns 
 */
const handleSaveComment = async (comment: IComment) => {
  const savedComment = await saveComment(comment);
  if ("error" in savedComment) {
    throw new Error(savedComment.error);
  }
  return savedComment;
};

/**
 * Function to handle adding comment to question
 * @param qid 
 * @param comment 
 * @returns 
 */
const handleAddCommentToQuestion = async (qid: string, comment: IComment) => {
  const questionUpdated = await addCommentToQuestion(qid, comment);
  if ("error" in questionUpdated) {
    throw new Error(questionUpdated.error);
  }
  return questionUpdated;
};

/**
 * POST Comment. Server side checking if tags already have been created
 * @param req the request as a AddCommentRequest type
 * @param res the POST request's response
 * @returns a response holding the comment the user just added
 */
const addComment = async (req: AddCommentRequest, res: AddCommentResponse) => {
  try {
    const userId = req.session?.user?._id;
    console.log("get user id:, ", userId);
    if (!userId) {
      return res.status(401).send("Unauthorized: User not logged in");
    }

    // Validate request body
    const { isValid } = validateRequestBody(req.body);
    if (!isValid) {
      return res.status(400).send("Invalid comment");
    }

    // Destructure the required data
    const { qid, comment } = req.body;
    // Save the comment and handle potential database errors
    const savedComment = await handleSaveComment(comment);

    // Add the comment to the question and handle potential database errors
    await handleAddCommentToQuestion(qid, savedComment);

    return res.status(200).json(savedComment);
  } catch {
    return sendErrorResponse(
      res,
      500,
      "Server-side error occurred when adding the comment."
    );
  }
};

/**
 * Router to add a new comment
 */
router.post(
  "/addComment/:id",
  validateSessionUser,
  async (req: express.Request, res: express.Response) =>
    addComment(req as AddCommentRequest, res as AddCommentResponse)
);

export default router;
