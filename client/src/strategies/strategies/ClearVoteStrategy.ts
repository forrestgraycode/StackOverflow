// import { updateUserVote } from '../../services/questionService';
import { VoteStrategy } from '../VoteStrategy';

//This is how we'll set the strategy back to clear
export class ClearVoteStrategy implements VoteStrategy {
    private qid: string;

    constructor(qid: string) {
        this.qid = qid;
    }

    async execute() {
        console.log("clearing the strategy");
        // await updateUserVote(this.qid, null); // Call API to clear the vote
    }
}
