import { updateQuestionTotalVotes } from '../../services/voteService';
import { VoteStrategy } from '../VoteStrategy';

/**
 * A strategy subclass that defines an up-voting strategy for voting execution
 */
export class UpvoteStrategy implements VoteStrategy {
    private qid: string;

    constructor(qid: string) {
        this.qid = qid;
    }

    /**
     * A method that executes the upvoting strategy
     * @returns the result of the voting operation
     */
    async execute() {
        const result = await updateQuestionTotalVotes(this.qid, 'up'); // Call API to upvote

        return result;
    }
}
