import { Request, Response } from 'express';
/**
 * @typedef ITag - Interface for Tag
 * @property {string} name.required - Name of the tag
 * @property {string} _id - Unique identifier of the tag
 */
export interface ITag {
    _id?: string
    name: string
}

/**
 * @typedef IAnswer - Interface for Answer
 * @property {string} text.required - Text of the answer
 * @property {string} ans_by.required - Answered by
 * @property {string} _id - Unique identifier of the answer
 * @property {Date} ans_date_time.required - Date and time of the answer
 */
export interface IAnswer {
    _id?: string
    text: string
    ans_by: string
    ans_date_time: Date
}


/**
 * @typedef IUserVote - Interface for Vote
 * @property {'up' | "down" | null} vote_type.required - type of vote: up, down or null
 */
export interface IUserVote {
    vote_type: 'up' | 'down' | null
}


/**
 * @typedef IQuestion - Interface for Question
 * @property {string} title.required - Title of the question
 * @property {string} text.required - Text of the question
 * @property tags - Tags of the question
 * @property answers - Answers of the question
 * @property {string} asked_by - Asked by
 * @property {Date} ask_date_time.required - Date and time of the question
 * @property {number} views - Views of the question
 * @property {string} _id - Unique identifier of the question
 */
export interface IQuestion {
    _id?: string
    title: string
    text: string
    tags: ITag[]
    answers: IAnswer[],
    comments: IComment[],
    asked_by?: string
    ask_date_time: Date
    views: number
    votes: number
}

/**
 * @typedef IUser
 * @property {string} username - The user's username
 * @property {string} email - The user's email
 * @property {string} password - The user's password
 */
export interface IUser {
    _id?: string,
    username: string,
    email: string,
    password: string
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
 * @typedef HTTP Request parameter for adding an comment
 * @property {string} qid.required - Question ID
 * @property {IComment} comment.required - Comment
 */
export interface AddCommentRequest extends Request {
    body: {
        qid: string;
        comment: IComment;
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

/**
 * @typedef HTTP Response for adding a comment
 * @property {string} commenter - Answered by
 * @property {string} comment_date_time - Date and time of the answer
 * @property {string} text - Text of the answer
 * @property {string} _id - Unique identifier of the answer
 */
export interface AddCommentResponse extends Response {
    commenter: string;
    comment_date_time: string;
    text: string;
    _id: string;
}

/**
 * @typedef HTTP Request parameter for getting questions by search string and order
 * @property {string} order - Order of the questions
 * @property {string} search - Search query
 */
export interface GetQuestionsByFilterRequest extends Request {
    query: {
        order?: string;
        search?: string;
    };
}

/**
 * @typedef HTTP Request parameter for getting questions by question id
 * @property {string} qid - Question ID
 */
export interface GetQuestionByIdRequest extends Request {
    params: {
        qid: string;
    };
}

/**
 * @typedef HTTP Request parameter for updating question's vote count by question id and the vote_type
 * @property {string} qid - Question ID
 */
export interface UpdateQuestionVoteRequest extends Request {
    params: {
        qid: string;
    };
    body: {
        vote_type: 'up' | 'down' | null;
    };
}


/**
 * @typedef HTTP Request for adding a new question
 * @property {IQuestion} body.required - Question
 */
export interface AddQuestionRequest extends Request {
    body: IQuestion;
}

/**
 * @typedef HTTP Response for adding a new question
 * @property {string} _id - Unique identifier of the question
 * @property {string} title - Title of the question
 * @property {string} text - Text of the question
 * @property {ITag[]} tags - Tags of the question
 * @property {IAnswer[]} answers - Answers of the question
 * @property {IComment[]} comments - Comments of the question
 * @property {string} asked_by - Asked by
 * @property {string} ask_date_time - Date and time of the question
 * @property {number} views - Views of the question
 * @property {number} votes - Votes on a question
 */
export interface QuestionAPIResponse extends Response {
    _id: string;
    title: string;
    text: string;
    tags: ITag[];
    answers: IAnswer[];
    comments: IComment[];
    asked_by: string;
    ask_date_time: string;
    views: number;
    votes: number;
}

export interface VoteTypeResponse extends Response {
    vote_type: 'up' | 'down' | null;
}


/**
 * @typedef IComment - Interface for a Comment
 * @property {string} id - id for comment
 * @property {string} text.required - text for the comment
 * @property {string} commenter.required - user name for the commenter
 * @property {string} Date.required - date for the comment when it got posted
 */
//TODO: change the commenter to IUser once it's been implemented
export interface IComment {
    _id?: string,
    text: string,
    // commenter: IUser,
    commenter: string,
    comment_date_time: Date
}

/**
 * @typedef IUser - Interface for a User
 * @property {string} id - id for a user
 * @property {string} username - username for a user
 * @property {string} password - password for a user
 * @property {IQuestion[]} questions - questions created by the user
 * @property {IQuestion[]} liked_questions - questions liked by the user
 * @property {IComment[]} comments - comments created by the user
 */
export interface IUser {
    _id?: string,
    username: string,
    email: string,
    password: string,
    questions: IQuestion[],
    liked_questions: IQuestion[],
    comments: IComment[]
}
