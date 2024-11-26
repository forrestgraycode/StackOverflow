import Answers from '../models/answers'
import { IAnswer} from '../models/types/types'

/**
 * @file application.ts
 * @description This file has the server side code for doing things like adding tags, getting questions, etc
 */
export type ErrorWrapped<T> = { error: string } | T

/**
 * saves an answer to the database
 * @param a answer object to save
 * @returns the answer object saved to the database
 * or an object with an error message if the save failed
 * @throws an error if the answer is invalid
 */
const saveAnswer = async (a: IAnswer): Promise<ErrorWrapped<IAnswer>> => {
    try {
        if(!a || !a.ans_by || !a.ans_date_time || !a.text){
            return {error: "One of the parameters is empty"}
        }
        const savedAnswer = await Answers.create(a);
        return savedAnswer;
        } catch {
        return {error: "Error occured when saving answer"}
        }
}
