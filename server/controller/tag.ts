import express from 'express'
import { getTagCountMap } from '../models/application'

/**
 * @file tags.ts
 * @description This file is the controller for the tags. How to route to specific server side functions. The main method used for this routing is JSDOC commented but I found that Helper functions don't need to be JSDOC commented for readability sake.
 */

const router: express.Router = express.Router()

/**
 * Helper function to send error response
 * @param res 
 * @param status 
 * @param message 
 * @returns 
 */
const sendErrorResponse = (res: express.Response, status: number, message: string) => {
    return res.status(status).json({ success: false, message });
};

/**
 * GET Tags and their respective counts
 * @param req the request
 * @param res the GET request's response
 * @returns the array version of tag count map
 */
router.get('/getTagsWithQuestionNumber', async(req, res) => {
    try {
        const tagCountMap = await getTagCountMap();
        if(tagCountMap === null || 'error' in tagCountMap){
            return sendErrorResponse(res, 500, 'Failed to GET tags.');
        }

        const tagCountArray = Array.from(tagCountMap.entries()).map(([name, qcnt]) => ({
            name,
            qcnt,
        }));
        
        return res.status(200).json(tagCountArray);
    } catch {
        return sendErrorResponse(res, 500, 'Server-side error occured when getting the tag');
    }
});
export default router
