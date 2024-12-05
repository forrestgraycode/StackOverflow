import { updateQuestionTotalVotes } from '../../services/voteService';
import { VoteStrategy } from '../VoteStrategy';

export class UpvoteStrategy implements VoteStrategy {
    private qid: string;

    constructor(qid: string) {
        this.qid = qid;
    }

    async execute() {
        const result = await updateQuestionTotalVotes(this.qid, 'up'); // Call API to upvote
        console.log("updating vote to up, this is the result", result);

        return result;
    }
}
