// Type definitions for entities such as questions, answers, tags, requests, and responses

interface AnswerType {
  text: string;
  ans_by: string;
  ans_date_time: Date;
}

interface AnswerResponseType {
  ans_by: string;
  ans_date_time: string;
  text: string;
  _id: string;
}

interface CommentType {
  text: string;
  commenter: string;
  comment_date_time: Date;
}

interface CommentResponseType {
  commenter: string;
  comment_date_time: string;
  text: string;
  _id: string;
}

interface QuestionType {
  title: string;
  text: string;
  tags: Tag[];
  asked_by: string;
  ask_date_time: Date;
}

interface QuestionResponseType {
  _id: string;
  answers: AnswerType[];
  comments: CommentType[];
  views: number;
  votes: number;
  title: string;
  tags: { name: string }[];
  asked_by: string;
  ask_date_time: string;
  text: string;
}
interface QuestionVoteResponseType {
  question: QuestionResponseType; // The updated global question data
  userVote: 'up' | 'down' | null; // The user's specific vote type for this question
}

interface Question {
  _id?: string
  answers: {
    text: string;
    ans_by: string;
    ans_date_time: string;
  }[];
  comments: {
    text: string;
    commenter: string;
    comment_date_time: string;
  }[];
  tags: {
    _id: string;
    name: string;
  }[];
  title: string;
  views: number;
  votes: number; 
  text: string;
  asked_by: string;
  ask_date_time: string;
}


interface Tag {
  name: string;
}

interface TagResponseType {
  name: string;
  _id: string;
  qcnt: number;
}

interface Answer {
  _id?: string
  text: string
  ans_by: string
  ans_date_time: Date
}

interface IQuestion {
  _id?: string
  title: string
  text: string
  tags: Tag[]
  answers: Answer[]
  comments: Comment[]
  asked_by?: string
  ask_date_time: Date
  views: number
  votes: number
}

interface Comment {
  _id?: string,
  text: string,
  // commenter: IUser,
  commenter: string,
  comment_date_time: Date
}

interface User {
  _id?: string,
  username: string,
  email: string,
  password: string,
  questions: IQuestion[],
  liked_questions: IQuestion[],
  comments: Comment[]
}

export type {
  AnswerType,
  QuestionType,
  CommentType,
  Question,
  Tag,
  AnswerResponseType,
  CommentResponseType,
  QuestionResponseType,
  QuestionVoteResponseType,
  TagResponseType,
  User,
  Comment,
};
