import { updateQuestionTotalVotes } from '../../services/voteService';
import { VoteStrategy } from '../VoteStrategy';

/**
 * A strategy subclass that defines a down-voting strategy for voting execution
 */
export class DownvoteStrategy implements VoteStrategy {
    private qid: string;

    constructor(qid: string) {
        this.qid = qid;
    }

    /**
     * A method that executes the downvote strategy
     * @returns the result of the voting operation
     */
    async execute() {
        const result = await updateQuestionTotalVotes(this.qid, 'down'); // Call API to downvote

        return result;
    }
}
