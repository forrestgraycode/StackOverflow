import { useState, useEffect } from "react";
import { getQuestionUserVote } from "../services/voteService";
import { VoteContext } from '../strategies/VoteContext';
import { UpvoteStrategy } from '../strategies/strategies/UpvoteStrategy';
import { DownvoteStrategy } from '../strategies/strategies/DownvoteStrategy';
import { ClearVoteStrategy } from '../strategies/strategies/ClearVoteStrategy';

/**
 * A hook to change a question's vote
 * @param qid 
 * @returns a question object
 */
export const useVote = (qid: string, initialVotes: number) => {
    const [votes, setVotes] = useState(initialVotes); //total votes
    const [userVote, setUserVote] = useState<'up' | 'down' | null>(null);
    const voteContext = new VoteContext();
    useEffect(() => {
        const fetchUserVote = async () => {
            try {
                const response = await getQuestionUserVote(qid);
                const vote_type = response;
                setUserVote(vote_type); //sets the user's vote type
            } catch (error){
                console.log("Error fetching user votes: ", error);
            }
        };
        fetchUserVote();
    }, [qid]);
    

    /**
     * Executes an upvote or downvote on a question
     * @param strategy The strategy to use based on the voting type selected
     */
    const executeVote = async (strategy: UpvoteStrategy | DownvoteStrategy | ClearVoteStrategy) => {
        voteContext.setStrategy(strategy);

        try {
            const updatedVotes = await voteContext.executeStrategy(); //testing with this first
            setVotes(updatedVotes.votes); // Update total votes based on strategy result
        } catch (error) {
            console.error("Error executing vote strategy:", error);
        }
    };

    /**
     * Handles the upvote operation on a question
     */
    const upvote = async () => {
        const strategy =
        userVote === 'up' ? new ClearVoteStrategy(qid) : new UpvoteStrategy(qid);
        setUserVote(userVote === 'up' ? null : 'up');

        await executeVote(strategy); 
    };

    /**
     * Handles the downvote operation on a question
     */
    const downvote = async () => {
        const strategy =
        userVote === 'down' ? new ClearVoteStrategy(qid) : new DownvoteStrategy(qid);
        setUserVote(userVote === 'down' ? null : 'down');

        await executeVote(strategy); 
    };

    return { votes, userVote, upvote, downvote };
};
