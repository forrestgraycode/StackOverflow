// import { updateUserVote } from '../../services/voteService';
import { VoteStrategy } from '../VoteStrategy';

export class DownvoteStrategy implements VoteStrategy {
    private qid: string;

    constructor(qid: string) {
        this.qid = qid;
    }

    async execute() {
        console.log("setting the strategy to down");
        // await updateUserVote(this.qid, 'down'); // Call API to downvote
    }
}
