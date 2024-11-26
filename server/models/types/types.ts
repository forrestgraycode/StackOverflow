import { Request, Response } from 'express';

/**
 * @typedef IUser - Interface for a User
 * @property {string} username - The User's username
 * @property {string} email - The User's email
 * @property {string} password - The User's password
 */
export interface IUser {
    _id?: string
    username: string
    email: string
    password: string
}

/**
 * @typedef ITag - Interface for a Tag
 * @property {string} name - The Tag's name
 */
export interface ITag {
    _id?: string
    name: string
}

/**
 * @typedef IAnswer - Interface for an Answer
 * @property {string} text - The Answer's body text
//  * @property {IUser} ans_by - The User who provided the answer
 * @property {string} ans_by - The User who provided the answer
 * @property {Date} ans_date_time - The time the answer was provided
 */
export interface IAnswer {
    _id?: string
    text: string
    // ans_by: IUser
    ans_by: string
    ans_date_time: Date
}

/**
 * @typedef IQuestion - Interface for a Question
 * @property {string} title - The Question's title text
 * @property {string} text - The Question's body text
 * @property {ITag[]} tags - The Questions's associated tags
 * @property {IAnswer[]} answers - The Question's answers
//  * @property {IUser} asked_by - The User that provided the question
 * @property {string} asked_by - The User that provided the question
 * @property {Date} ask_date_time - The time the question was submitted
 */
export interface IQuestion {
    _id?: string
    title: string
    text: string
    tags: ITag[]
    answers: IAnswer[]
    // asked_by: IUser
    asked_by: string
    ask_date_time: Date
    views: number
}

/**
 * @typedef HTTP Request parameter for adding an answer
 * @property {string} qid.required - Question ID
 * @property {IAnswer} ans.required - Answer
 */
export interface AddAnswerRequest extends Request {
    body: {
        qid: string;
        ans: IAnswer;
    };
}

/**
 * @typedef HTTP Response for adding an answer
 * @property {string} ans_by - Answered by
 * @property {string} ans_date_time - Date and time of the answer
 * @property {string} text - Text of the answer
 * @property {string} _id - Unique identifier of the answer
 */
export interface AddAnswerResponse extends Response {
    ans_by: string;
    ans_date_time: string;
    text: string;
    _id: string;
}

export interface IComment {
    _id?: string,
    text: string,
    // commenter: IUser,
    commenter: string,
    posted_date: Date
}