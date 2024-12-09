import express from "express";
import { saveAnswer, addAnswerToQuestion } from "../models/application";
import {
  IAnswer,
  AddAnswerRequest,
  AddAnswerResponse,
} from "../models/types/types";
import { validateSessionUser } from "../utils/validateSessionUser";

/**
 * @file answer.ts
 * @description This file is the controller for the answers. How to route to specific server side functions. The main method used for this routing is JSDOC commented but I found that Helper functions don't need to be JSDOC commented for readability sake.
 */

const router = express.Router();

/**
 * Helper function for validating the request body
 * @param body 
 * @returns 
 */
const validateRequestBody = (
  body: AddAnswerRequest["body"]
): { isValid: boolean; message?: string } => {
  if (
    !body ||
    !body.qid ||
    !body.ans ||
    !body.ans.ans_by ||
    !body.ans.ans_date_time ||
    !body.ans.text
  ) {
    return { isValid: false, message: "Invalid answer" };
  }
  return { isValid: true };
};

/**
 * Helper function to send error response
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
 * Function to handle saving the answer
 * @param ans 
 * @returns 
 */
const handleSaveAnswer = async (ans: IAnswer) => {
  const savedAnswer = await saveAnswer(ans);
  if ("error" in savedAnswer) {
    throw new Error(savedAnswer.error);
  }
  return savedAnswer;
};

/**
 * Function to handle adding answer to question
 * @param qid 
 * @param answer 
 * @returns 
 */
const handleAddAnswerToQuestion = async (qid: string, answer: IAnswer) => {
  const questionUpdated = await addAnswerToQuestion(qid, answer);
  if ("error" in questionUpdated) {
    throw new Error(questionUpdated.error);
  }
  return questionUpdated;
};

/**
 * POST Answer. Server side checking if tags already have been created
 * @param req the request as a AddAnswerRequest type
 * @param res the POST request's response
 * @returns a response holding the answer the user just added
 */
const addAnswer = async (req: AddAnswerRequest, res: AddAnswerResponse) => {
  try {
    // Validate request body
    const { isValid } = validateRequestBody(req.body);
    if (!isValid) {
      return res.status(400).send("Invalid answer");
    }

    // Destructure the required data
    const { qid, ans } = req.body;

    // Save the answer and handle potential database errors
    const savedAnswer = await handleSaveAnswer(ans);

    // Add the answer to the question and handle potential database errors
    await handleAddAnswerToQuestion(qid, savedAnswer);

    return res.status(200).json(savedAnswer);
  } catch {
    return sendErrorResponse(
      res,
      500,
      "Server-side error occurred when adding the answer."
    );
  }
};

/**
 * Router to add a new answer
 */
router.post(
  "/addAnswer/:id",
  validateSessionUser,
  async (req: express.Request, res: express.Response) =>
    addAnswer(req as AddAnswerRequest, res as AddAnswerResponse)
);

export default router;
