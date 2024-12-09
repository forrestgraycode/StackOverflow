import { QuestionResponseType } from "../types/entityTypes";

/**
 * A type definition to describe the structure a votestrategy should have
 */
export interface VoteStrategy {
    execute(): Promise<QuestionResponseType>;
}
