import { useState } from "react";
import { updateQuestionVotes } from "../services/questionService";

/**
 * A hook to change a question's vote
 * @param qid 
 * @returns a question object
 */
export const useVote = (qid: string, initialVotes: number) => {
    const [votes, setVotes] = useState(initialVotes);

    const changeVote = async (newVotes: number) => {
        try {
            setVotes(newVotes);
            // update the question votes
            await updateQuestionVotes(qid, newVotes);
        } catch (error) {
            console.error("Error updating votes: ", error);
            setVotes(initialVotes);
        }
    }

    const upvote = () => changeVote(votes + 1);
    const downvote = () => changeVote(votes - 1);
    return { votes, upvote, downvote };
};
