import { updateQuestionTotalVotes } from '../../services/voteService';
import { VoteStrategy } from '../VoteStrategy';

export class DownvoteStrategy implements VoteStrategy {
    private qid: string;

    constructor(qid: string) {
        this.qid = qid;
    }

    async execute() {
        const result = await updateQuestionTotalVotes(this.qid, 'down'); // Call API to downvote
        console.log("updating vote to down, this is the result", result);

        return result;
    }
}
