// Run this script to test your schema
// Start the mongoDB service as a background process before running the script
// Pass URL of your mongoDB instance as first argument(e.g., mongodb://127.0.0.1:27017/fake_so)

import mongoose from 'mongoose';

import Answer from './models/answers';
import Question from './models/questions';
import Tag from './models/tags';
import Comment from './models/comments';
import User from './models/users';
import UserVote from './models/userVotes';
import { ITag, IAnswer, IQuestion, IComment, IUser, IUserVote } from './models/types/types'
import {
  Q1_DESC, Q1_TXT,
  Q2_DESC, Q2_TXT,
  Q3_DESC, Q3_TXT,
  Q4_DESC, Q4_TXT,
  A1_TXT, A2_TXT,
  A3_TXT, A4_TXT,
  A5_TXT, A6_TXT,
  A7_TXT, A8_TXT,
  C1_TXT, C2_TXT,
  C3_TXT
} from './data/posts_strings';

const userArgs = process.argv.slice(2);

if (!userArgs[0].startsWith('mongodb')) {
  console.log('ERROR: You need to specify a valid MongoDB URL as the first argument');
  process.exit(1);
}

const mongoDB = userArgs[0];

mongoose.connect(mongoDB);
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));


function tagCreate(name: string): Promise<ITag> {
  const tag = new Tag({ name });
  return tag.save();
}

function answerCreate(text: string, ans_by: string, ans_date_time: Date): Promise<IAnswer> {
  const answerDetail: IAnswer = { text, ans_by, ans_date_time };

  const answer = new Answer(answerDetail);
  return answer.save();
}

function questionCreate(title: string, text: string, tags: ITag[], answers: IAnswer[], comments: IComment[], asked_by: string, ask_date_time: Date, views: number, votes: number): Promise<IQuestion> {
  const qstnDetail: IQuestion = { title, text, tags, answers, comments, asked_by, ask_date_time, views, votes};
  if (ask_date_time) qstnDetail.ask_date_time = ask_date_time;
  if (views) qstnDetail.views = views;

  const qstn = new Question(qstnDetail);
  return qstn.save();
}

function commentCreate(text: string, commenter: string, comment_date_time: Date): Promise<IComment> {
  const comment = new Comment({ text, commenter, comment_date_time});
  return comment.save();
}

function userCreate(username: string, email: string, password: string, questions: IQuestion[], liked_questions: IQuestion[], comments: IComment[]): Promise<IUser> {
  const userDetail: IUser = { username, email, password, questions, liked_questions, comments};
  const user = new User(userDetail);
  return user.save();
}


function userVoteCreate(questionId: string, userId: string, vote_type: 'up' | 'down' | null): Promise<IUserVote> {
  const userVote = new UserVote({ questionId, userId, vote_type });
  return userVote.save();
}

const populate = async () => {
  try {
    const t1 = await tagCreate('react');
    const t2 = await tagCreate('javascript');
    const t3 = await tagCreate('android-studio');
    const t4 = await tagCreate('shared-preferences');
    const t5 = await tagCreate('storage');
    const t6 = await tagCreate('website');

    const a1 = await answerCreate(A1_TXT, 'hamkalo', new Date('2023-11-20T03:24:42'));
    const a2 = await answerCreate(A2_TXT, 'azad', new Date('2023-11-23T08:24:00'));
    const a3 = await answerCreate(A3_TXT, 'abaya', new Date('2023-11-18T09:24:00'));
    const a4 = await answerCreate(A4_TXT, 'alia', new Date('2023-11-12T03:30:00'));
    const a5 = await answerCreate(A5_TXT, 'sana', new Date('2023-11-01T15:24:19'));
    const a6 = await answerCreate(A6_TXT, 'abhi3241', new Date('2023-02-19T18:20:59'));
    const a7 = await answerCreate(A7_TXT, 'mackson3332', new Date('2023-02-22T17:19:00'));
    const a8 = await answerCreate(A8_TXT, 'ihba001', new Date('2023-03-22T21:17:53'));

    const c1 = await commentCreate(C1_TXT, 'desporous', new Date('2023-11-20T03:24:42'));
    const c2 = await commentCreate(C2_TXT, 'desporous', new Date('2023-11-20T03:24:42'));
    const c3 = await commentCreate(C3_TXT, 'desporous', new Date('2023-11-20T03:24:42'));
    
    const q1 = await questionCreate(Q1_DESC, Q1_TXT, [t1, t2], [a1, a2], [], 'Joji John', new Date('2022-01-20T03:00:00'), 10, -1);
    const q2= await questionCreate(Q2_DESC, Q2_TXT, [t3, t4, t2], [a3, a4, a5],[],  'saltyPeter', new Date('2023-01-10T11:24:30'), 121, 0);
    const q3= await questionCreate(Q3_DESC, Q3_TXT, [t5, t6], [a6, a7], [], 'monkeyABC', new Date('2023-02-18T01:02:15'), 200, 3);
    const q4= await questionCreate(Q4_DESC, Q4_TXT, [t3, t4, t5], [a8], [c1, c2, c3], 'elephantCDE', new Date('2023-03-10T14:28:01'), 103, 0);
    
    const u1 = await userCreate("User1", "User1@gmail.com", "123456", [], [], []);
    const u2 = await userCreate("User2", "User2@gmail.com", "123456", [], [], []);
    
    //TODO: replace with user id. user create is not working right now
    // if (!q1._id || !q2._id || !q3._id || !q4._id || !u1._id || !u2._id) {
    //   throw new Error("Invalid data: Missing _id or username");
    // }

    // await userVoteCreate(q1._id, u1._id, 'up');
    // await userVoteCreate(q3._id, u2._id, 'up');
    // await userVoteCreate(q2._id, u1._id, 'down');
    // await userVoteCreate(q4._id, u1._id, null);
    
    if (!q1._id || !q2._id || !q3._id || !q4._id || !u1._id || !u2._id ) {
      throw new Error("Invalid data: Missing _id for question");
    }

    await userVoteCreate(q1._id, u1._id, 'up');
    await userVoteCreate(q2._id, u1._id, 'down');
    await userVoteCreate(q3._id, u1._id, 'up');
    await userVoteCreate(q4._id, u1._id, null);
    // await userVoteCreate(q3._id, u1._id, 'up');
    // await userVoteCreate(q2._id, "woodstock", 'down');
    // await userVoteCreate(q4._id, "peanut", null);

    console.log('done');
  } catch (err) {
    console.error('ERROR:', err);
  } finally {
    db.close();
  }
};

populate();

console.log('processing ...');

