import { updateQuestionTotalVotes } from '../../services/voteService';
import { VoteStrategy } from '../VoteStrategy';

//This is how we'll set the strategy back to clear
export class ClearVoteStrategy implements VoteStrategy {
    private qid: string;

    constructor(qid: string) {
        this.qid = qid;
    }

    async execute() {
        const result = await updateQuestionTotalVotes(this.qid, null); // Call API to clear the vote
        console.log("updating vote to clear, this is the result", result);

        return result; // Call API to clear the vote
    }
}
