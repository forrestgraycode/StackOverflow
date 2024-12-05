// import { updateUserVote } from '../services/voteService';
import { VoteStrategy } from '../VoteStrategy';

export class UpvoteStrategy implements VoteStrategy {
    private qid: string;

    constructor(qid: string) {
        this.qid = qid;
    }

    async execute() {
        console.log("updating vote to up");
        // await updateUserVote(this.qid, 'up'); // Call API to upvote
    }
}
