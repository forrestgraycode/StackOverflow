import express from 'express'
import {
} from '../models/application'
import {
    IAnswer,
    // AddAnswerRequest,
    // AddAnswerResponse
} from '../models/types/types'

const router = express.Router();

// This is endpoint, or start, of our router. 
router.post('/addAnswer', async (req: express.Request, res: express.Response) => addAnswer(req, res));

// Helper function for validating the request body
const validateRequestBody = (body: 
    {qid: string;
    ans: IAnswer;}
): {isValid: boolean; message?: string } => {
    if (!body || !body.qid || !body.ans || !body.ans.ans_by || !body.ans.ans_date_time || !body.ans.text) {
        return { isValid: false, message: "Invalid answer" };
    }
    return { isValid: true };
}

/**
 * POST Answer. Server side checking if tags already have been created
 * @param req the request as a AddAnswerRequest type
 * @param res the POST request's response
 * @returns a response holding the answer the user just added
 */
const addAnswer = async (req: express.Request, res: express.Response) => {
    try {
        //Validate request body
        const {isValid} = validateRequestBody(req.body);
        if(!isValid){
            return res.status(400).send("Invalid answer");
        }
    }
}

export default router
