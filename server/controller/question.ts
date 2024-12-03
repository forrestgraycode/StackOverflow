import express from 'express'
import {
  getQuestionsByOrder,
  filterQuestionsBySearch,
  fetchAndIncrementQuestionViewsById,
  saveQuestion,
  SortOrder
} from '../models/application'
import {
  IQuestion,
  GetQuestionsByFilterRequest,
  GetQuestionByIdRequest,
  AddQuestionRequest,
  QuestionAPIResponse,
} from '../models/types/types'

/**
 * @file question.ts
 * @description This file is the controller for the questions. How to route to specific server side functions. The main method used for this routing is JSDOC commented but I found that Helper functions don't need to be JSDOC commented for readability sake.
 */

const router = express.Router();

// Helper function to send error
const sendErrorResponse = (res: express.Response, status: number, message:string) => {
  return res.status(status).json({success: false, message});
}

// Helper function for validating the request body
const validateRequestBody = (body: AddQuestionRequest['body']): {isValid: boolean; message?: string} => {
  if(!body || !body.asked_by || !body.tags  || body.tags.length === 0 || !body.text || !body.title || !body.ask_date_time) {
    return {isValid : false, message: "Invalid question body"};
  }
  return {isValid: true};
}

// Function to handle adding a question
const handleAddQuestion = async (question: IQuestion) => {
  const savedQuestion = await saveQuestion(question);

  if('error' in savedQuestion){
    throw new Error(savedQuestion.error);
  }
  return savedQuestion;
}

/**
 * POST to add a singular Question
 * @param req the request as a AddQuestionRequest type
 * @param res the POST request's response
 * @returns a response holding the just added question
 */
const addQuestion = async (req: AddQuestionRequest, res: QuestionAPIResponse) => {
  try {
    //Validate request body
    const {isValid} = validateRequestBody(req.body);
    if (!isValid) {
      return res.status(400).send('Invalid question body');
    }

    //Destructure the required data
    const question = req.body;

    const savedQuestion = await handleAddQuestion(question);
    
    return res.status(200).json(savedQuestion)
  }
  catch{
    return sendErrorResponse(res, 500, 'Server-side error occured when adding the question.')
  }
}

// Router to add question
router.post('/addQuestion', (req: express.Request, res: express.Response) => addQuestion(req as AddQuestionRequest, res as QuestionAPIResponse));


// Helper function for validating the GET request to retrieve question
const validateGetRequestBody = (params: GetQuestionByIdRequest['params']): {isValid: boolean; message?: string} => {
  if(!params.qid) {
    return {isValid : false, message: "Invalid question body"};
  }
  return {isValid: true};
}

// Function to getting one specific question and increment the view
const handleGetQuestion = async (qid: string) => {
  const question = await fetchAndIncrementQuestionViewsById(qid);
  if(question == null){
    throw new Error("Question with that qid is not found in the database");
  }
  if(question == null || 'error' in question){
    throw new Error(question.error);
  }
  return question;
};


/**
 * GET a singular Question given an ID
 * @param req the request as a GetQuestionByIdRequest type
 * @param res the GET request's response
 * @returns a response holding the specific question
 */
const getQuestionById = async (req: GetQuestionByIdRequest, res: QuestionAPIResponse) => {
  try {
    // Validate the GET request body
    const {isValid} = validateGetRequestBody(req.params);
    if(!isValid) {
      return res.status(400).send('Failed to get question by id');
    }
    const {qid} = req.params;

    const question = await handleGetQuestion(qid);
  
    // Add a delay for testing purposes
    res.status(200).json(question);
  } catch {
    return sendErrorResponse(res, 500, 'Server-side error occured when getting the question by the qid');
  }
}

// Router to get question by id
router.get('/getQuestionById/:qid', async(req: express.Request, res: express.Response) => getQuestionById(req as GetQuestionByIdRequest, res as QuestionAPIResponse));

/**
 * GET Questions
 * @param req the request as a GetQuestionsByFilterRequest type
 * @param res the GET request's response
 * @returns a response holding the question list
 */
const getQuestionsByFilter = async (req: GetQuestionsByFilterRequest, res: QuestionAPIResponse) => {
  const {order, search} = req.query as {order: SortOrder, search: string};
  console.log("these are the comments" , res.comments);
  try {
    const qlist = await getQuestionsByOrder(order);
    const questionsSearched = filterQuestionsBySearch(qlist, search);
    res.json(questionsSearched)
  } catch {
    return sendErrorResponse(res, 500, 'Error getting all questions');
  }
}

// Router to get question by filter
router.get('/getQuestion', async(req: express.Request, res:express.Response) => getQuestionsByFilter(req as GetQuestionsByFilterRequest, res as QuestionAPIResponse));

export default router
