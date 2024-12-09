import express from "express";
import {
  getQuestionsByOrder,
  filterQuestionsBySearch,
  fetchAndIncrementQuestionViewsById,
  fetchQuestionUserVote,
  fetchAndChangeQuestionVotes,
  saveQuestion,
  SortOrder,
} from "../models/application";
import {
  IQuestion,
  GetQuestionsByFilterRequest,
  GetQuestionByIdRequest,
  AddQuestionRequest,
  QuestionAPIResponse,
  VoteTypeResponse,
  UpdateQuestionVoteRequest,
} from "../models/types/types";
import { validateSessionUser } from "../utils/validateSessionUser";

/**
 * @file question.ts
 * @description This file is the controller for the questions. How to route to specific server side functions. The main method used for this routing is JSDOC commented but I found that Helper functions don't need to be JSDOC commented for readability sake.
 */

const router = express.Router();
// =================== ALL FUNCTIONS USE THIS ===================

/**
 * Helper function to send error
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

//=================== VALIDATE REQUEST PARAMS AND BODY ===================
/**
 * Helper function for validating the request body
 * @param body 
 * @returns 
 */
const validateRequestBody = (
  body: AddQuestionRequest["body"]
): { isValid: boolean; message?: string } => {
  if (
    !body ||
    !body.asked_by ||
    !body.tags ||
    body.tags.length === 0 ||
    !body.text ||
    !body.title ||
    !body.ask_date_time
  ) {
    return { isValid: false, message: "Invalid question body" };
  }
  return { isValid: true };
};

/**
 * Helper function for validating the GET request to retrieve question
 * @param params 
 * @returns 
 */
const validateGetByIdRequest = (
  params: GetQuestionByIdRequest["params"]
): { isValid: boolean; message?: string } => {
  if (!params.qid) {
    return { isValid: false, message: "Invalid question body" };
  }
  return { isValid: true };
};

/**
 * Helper function for validating the votes body request
 * @param params 
 * @param body 
 * @returns 
 */
const validateVoteRequestParamsBody = (
  params: UpdateQuestionVoteRequest["params"],
  body: UpdateQuestionVoteRequest["body"]
): { isValid: boolean; message?: string } => {
  if (!params.qid && !body.vote_type) {
    return { isValid: false, message: "Invalid update vote params or body" };
  }
  return { isValid: true };
};

//=================== HANDLE WITH APPLICATION / BUSINESS LOGIC ===================
/**
 * Function to handle adding a question
 * @param question 
 * @returns 
 */
const handleAddQuestion = async (question: IQuestion) => {
  const savedQuestion = await saveQuestion(question);

  if ("error" in savedQuestion) {
    throw new Error(savedQuestion.error);
  }
  return savedQuestion;
};

/**
 * Function to getting one specific question and increment the view
 * @param qid 
 * @returns 
 */
const handleGetQuestion = async (qid: string) => {
  const question = await fetchAndIncrementQuestionViewsById(qid);
  if (question == null) {
    throw new Error("Question with that qid is not found in the database");
  }
  if (question == null || "error" in question) {
    throw new Error(question.error);
  }
  return question;
};

/**
 * Function to update the vote count for a question
 * @param qid 
 * @param userId 
 * @returns 
 */
const handleGetQuestionUserVote = async (qid: string, userId: string) => {
  const questionVote = await fetchQuestionUserVote(qid, userId);
  // Handle case where questionVote is null
  if (!questionVote) {
    return null; // No vote record found for this question and user. That's fine
  }

  if ("error" in questionVote) {
    throw new Error(questionVote.error);
  }
  return questionVote.vote_type; //should be either up or down here
};

/**
 * Function to update the vote count for a question
 * @param qid 
 * @param userId 
 * @param vote_type 
 * @returns 
 */
const handleUpdateVote = async (
  qid: string,
  userId: string,
  vote_type: "up" | "down" | null
) => {
  const question = await fetchAndChangeQuestionVotes(qid, userId, vote_type);
  if (question == null) {
    throw new Error("Question with that qid is not found in the database");
  }
  if (question == null || "error" in question) {
    throw new Error(question.error);
  }
  return question;
};

//=================== MAIN FUNCTIONS TO PUT EVERYTHING TOGETHER  ===================
/**
 * POST to add a singular Question
 * @param req the request as a AddQuestionRequest type
 * @param res the POST request's response
 * @returns a response holding the just added question
 */
const addQuestion = async (
  req: AddQuestionRequest,
  res: QuestionAPIResponse
) => {
  try {
    //Validate request body
    const { isValid } = validateRequestBody(req.body);
    if (!isValid) {
      return res.status(400).send("Invalid question body");
    }

    //Destructure the required data
    const question = req.body;

    const savedQuestion = await handleAddQuestion(question);

    return res.status(200).json(savedQuestion);
  } catch {
    return sendErrorResponse(
      res,
      500,
      "Server-side error occured when adding the question."
    );
  }
};

/**
 * GET a singular Question given an ID
 * @param req the request as a GetQuestionByIdRequest type
 * @param res the GET request's response
 * @returns a response holding the specific question
 */
const getQuestionById = async (
  req: GetQuestionByIdRequest,
  res: QuestionAPIResponse
) => {
  try {
    // Validate the GET request body
    const { isValid } = validateGetByIdRequest(req.params);
    if (!isValid) {
      return res.status(400).send("Failed to get question by id");
    }
    const { qid } = req.params;

    const question = await handleGetQuestion(qid);

    // Add a delay for testing purposes
    res.status(200).json(question);
  } catch {
    return sendErrorResponse(
      res,
      500,
      "Server-side error occured when getting the question by the qid"
    );
  }
};

/**
 * Updates a singular Question's vote count
 * @param req the request as a UpdateQuestionVoteRequest type
 * @param res the PUT request's response
 * @returns a response holding the specific question with the vote count
 */
const updateQuestionVotes = async (
  req: UpdateQuestionVoteRequest,
  res: QuestionAPIResponse
) => {
  try {
    // Validate that the user is logged in
    const userId = req.session?.user?._id;
    console.log("this is the user id from session: ", userId);
    if (!userId) {
      return res.status(401).send("Unauthorized: User not logged in");
    }

    // Validate the GET request body
    const { isValid } = validateVoteRequestParamsBody(req.params, req.body);
    if (!isValid) {
      return res.status(400).send("Failed to get question by id");
    }
    const { qid } = req.params;
    const { vote_type } = req.body;
    
    const question = await handleUpdateVote(qid, userId, vote_type);

    // Add a delay for testing purposes
    res.status(200).json(question);
  } catch {
    return sendErrorResponse(
      res,
      500,
      "Server-side error occured when getting the question by the qid"
    );
  }
};

/**
 * Gets a singular Question's vote type for a user
 * @param req the request as a GetQuestionVoteRequest type
 * @param res the GET request's response
 * @returns a response holding the vote type
 */
const getQuestionUserVote = async (
  req: GetQuestionByIdRequest,
  res: VoteTypeResponse
) => {
  try {
    // Validate that the user is logged in
    const userId = req.session?.user?._id;
    console.log("get user id:, ", userId);
    if (!userId) {
      return res.status(401).send("Unauthorized: User not logged in");
    }

    // Validate the GET request body
    const { isValid } = validateGetByIdRequest(req.params);
    if (!isValid) {
      return res.status(400).send("Failed to get question by id");
    }
    const { qid } = req.params;

    const vote_type = await handleGetQuestionUserVote(qid, userId);
    // Add a delay for testing purposes
    res.status(200).json(vote_type);
  } catch {
    return sendErrorResponse(
      res,
      500,
      "Server-side error occured when getting the question by the qid"
    );
  }
};

/**
 * GET Questions
 * @param req the request as a GetQuestionsByFilterRequest type
 * @param res the GET request's response
 * @returns a response holding the question list
 */
const getQuestionsByFilter = async (
  req: GetQuestionsByFilterRequest,
  res: QuestionAPIResponse
) => {
  const { order, search } = req.query as { order: SortOrder; search: string };
  try {
    const qlist = await getQuestionsByOrder(order);
    // Check if the result is an error
    if ("error" in qlist) {
      return sendErrorResponse(res, 500, qlist.error);
    }
    const questionsSearched = filterQuestionsBySearch(qlist, search);
    res.json(questionsSearched);
  } catch {
    return sendErrorResponse(res, 500, "Error getting all questions");
  }
};

// =================== ALL THE ENDPOINTS =====================

/**
 * Router to add question
 */
router.post(
  "/addQuestion/:id",
  validateSessionUser,
  (req: express.Request, res: express.Response) =>
    addQuestion(req as AddQuestionRequest, res as QuestionAPIResponse)
);


/**
 * Router to get question by filter
 */
router.get(
  "/getQuestion",
  async (req: express.Request, res: express.Response) =>
    getQuestionsByFilter(
      req as GetQuestionsByFilterRequest,
      res as QuestionAPIResponse
    )
);


/**
 * Router to get question by id
 */
router.get(
  "/getQuestionById/:qid",
  async (req: express.Request, res: express.Response) =>
    getQuestionById(req as GetQuestionByIdRequest, res as QuestionAPIResponse)
);

/**
 * Router to get question by id and user id from session to get the vote type (e.g. up, down or null)
 */
router.get("/vote/:qid", async (req: express.Request, res: express.Response) =>
  getQuestionUserVote(req as GetQuestionByIdRequest, res as VoteTypeResponse)
);

/**
 * Router to get question by id then update its vote count
 */
router.put("/vote/:qid", async (req: express.Request, res: express.Response) =>
  updateQuestionVotes(
    req as UpdateQuestionVoteRequest,
    res as QuestionAPIResponse
  )
);

export default router;
