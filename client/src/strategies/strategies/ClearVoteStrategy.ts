import { updateQuestionTotalVotes } from '../../services/voteService';
import { VoteStrategy } from '../VoteStrategy';

/**
 * A strategy sublcass that provides logic for clearing a vote
 */
export class ClearVoteStrategy implements VoteStrategy {
    private qid: string;

    constructor(qid: string) {
        this.qid = qid;
    }

    /**
     * A method that executes the clear-vote strategy
     * @returns The result of the vote clearing operation
     */
    async execute() {
        const result = await updateQuestionTotalVotes(this.qid, null); // Call API to clear the vote

        return result; // Call API to clear the vote
    }
}
