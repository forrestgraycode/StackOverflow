import { REACT_APP_API_URL, api } from "./config";
import { QuestionVoteResponseType } from "../types/entityTypes";

const QUESTION_API_URL = `${REACT_APP_API_URL}/question`;

// Function to get the user vote type given the qid. Get the user_id from the session
const getQuestionUserVote = async(qid: string): Promise<'up' | 'down' | null> => {
    const response = await api.get(`${QUESTION_API_URL}/vote/${qid}`);
    if (response.status !== 200) {
        throw new Error("Error when getting vote");
    }
    return response.data;
}

// Function to update the total number of votes based on the user's vote type
const updateQuestionTotalVotes = async(qid: string, voteType: 'up' | 'down' | null): Promise<  QuestionVoteResponseType> => {
    try {
        const res = await api.put(`${QUESTION_API_URL}/vote/${qid}`, { voteType });
        if (res.status !== 200) {
        throw new Error("Error when fetching or filtering questions");
        }
        console.log("caught data");
        return res.data;
    } catch (error){
        console.error(`Error updating votes for a quesiton ${qid}:`, error);
        throw error;
    }
}

export { updateQuestionTotalVotes, getQuestionUserVote };
