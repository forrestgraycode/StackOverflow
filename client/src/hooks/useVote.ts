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
                console.log("this is the user vote: " ,response);
            } catch (error){
                console.log("Error fetching user votes: ", error);
            }
        };
        fetchUserVote();
    }, [qid]);
    


    const executeVote = async (strategy: UpvoteStrategy | DownvoteStrategy | ClearVoteStrategy) => {
        voteContext.setStrategy(strategy);

        try {
            const updatedVotes = await voteContext.executeStrategy(); //testing with this first
            console.log("this is the returned question: ", updatedVotes);
            console.log("this is the returned question: ", updatedVotes);
            setVotes(updatedVotes.votes); // Update total votes based on strategy result
        } catch (error) {
            console.error("Error executing vote strategy:", error);
        }
    };

    const upvote = async () => {
        const strategy =
        userVote === 'up' ? new ClearVoteStrategy(qid) : new UpvoteStrategy(qid);
        setUserVote(userVote === 'up' ? null : 'up');

        await executeVote(strategy); 
    };

    const downvote = async () => {
        const strategy =
        userVote === 'down' ? new ClearVoteStrategy(qid) : new DownvoteStrategy(qid);
        setUserVote(userVote === 'down' ? null : 'down');

        await executeVote(strategy); 
    };

    return { votes, userVote, upvote, downvote };
};
