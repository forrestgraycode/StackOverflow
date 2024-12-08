import { QuestionResponseType } from "../types/entityTypes";

export interface VoteStrategy {
    execute(): Promise<QuestionResponseType>;
}
