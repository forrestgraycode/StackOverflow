import express from 'express'
import {
} from '../models/application'
import {
    // IAnswer,
    AddAnswerRequest,
    AddAnswerResponse
} from '../models/types/types'

const router = express.Router();

router.post('/addAnswer', async (req: express.Request, res: express.Response) => addAnswer(req as AddAnswerRequest, res as AddAnswerResponse));

/**
 * POST Answer. Server side checking if tags already have been created
 * @param req the request as a AddAnswerRequest type
 * @param res the POST request's response
 * @returns a response holding the answer the user just added
 */
const addAnswer = async (req: AddAnswerRequest, res: AddAnswerResponse) => {
    res.send('Add an answer');
}

export default router
