import { REACT_APP_API_URL, api } from "./config";
import { QuestionResponseType } from "../types/entityTypes";
import { checkForUserSession } from "./userService";

const QUESTION_API_URL = `${REACT_APP_API_URL}/question`;

// Function to get the user vote type given the qid. Get the user_id from the session
const getQuestionUserVote = async(qid: string): Promise<'up' | 'down' | null> => {
    const response = await api.get(`${QUESTION_API_URL}/vote/${qid}`);
    if (response.status !== 200) {
        throw new Error("Error when getting vote");
    }
    return response.data;
}

/**
 * Function to update the total number of votes on a question
 * @param qid The question id
 * @param vote_type The type of vote i.e. up/down
 * @returns The updated question if successful
 */
const updateQuestionTotalVotes = async(qid: string, vote_type: 'up' | 'down' | null): Promise<  QuestionResponseType> => {
    try {
        // Checks user session 
        const user = await checkForUserSession();
        if(!user){
            alert("Please log in.");
            throw new Error("No active user session. User must be logged in.");
        }

        const res = await api.put(`${QUESTION_API_URL}/vote/${qid}`, { vote_type });
        if (res.status !== 200) {
        throw new Error("Error when fetching or filtering questions");
        }
        return res.data;
    } catch (error){
        console.error(`Error updating votes for a quesiton ${qid}:`, error);
        throw error;
    }
}


export { updateQuestionTotalVotes, getQuestionUserVote };
