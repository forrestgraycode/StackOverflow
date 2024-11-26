import mongoose from 'mongoose';
import User from "./models/users";
import Tag from './models/tags';
import Answer from './models/answers';
import Question from './models/questions';
import { IUser, ITag, IAnswer, IQuestion } from "./models/types/types";

const userArgs = process.argv.slice(2);

if (!userArgs[0].startsWith('mongodb')) {
    console.log('Error: invalid database input');
    process.exit(1);
}

const mongoDB = userArgs[0];

mongoose.connect(mongoDB);
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error: '));

const createUser = async (username: string, email: string, password: string) => {
    const user: IUser = { username, email, password };
    const saveUser = new User(user);
    return saveUser.save();
}

const createTag = (name: string) => {
    const tag = new Tag({ name });
    return tag.save();
}

const createAnswer = (text: string, ans_by: IUser, ans_date_time: Date) => {
    const answerDetails: IAnswer = { text, ans_by, ans_date_time };
    const answer = new Answer(answerDetails);
    return answer.save();
}

// const createQuestion = (title: string, text: string, tags: ITag[], answers: IAnswer[], asked_by: IUser, ask_date_time: Date, views: number) => {
const createQuestion = (title: string, text: string, tags: ITag[], answers: IAnswer[], asked_by: string, ask_date_time: Date, views: number) => {
    const questionDetails: IQuestion = { title, text, tags, answers, asked_by, ask_date_time, views };
    if (ask_date_time) questionDetails.ask_date_time = ask_date_time;
    if (views) questionDetails.views = views;

    const question = new Question(questionDetails);
    return question.save();
}

const populate = async () => {
    try {
        // const u1 = await createUser('test1', 'test1@gmail.com', '123456');
        // const u2 = await createUser('test2', 'test2@gmail.com', '123456');
        // const u3 = await createUser('test3', 'test3@gmail.com', '123456');
        // const u4 = await createUser('test4', 'test4@gmail.com', '123456');

        const t1 = await createTag("react");
        const t2 = await createTag("javascript");
        const t4 = await createTag("servers");

        const a1 = await createAnswer("Mongoose is the best solution.", u1, new Date('2024-10-24T03:00:00'));
        const a2 = await createAnswer("Try using TypeScript.", u2, new Date('2024-10-04T05:00:00'));
        const a3 = await createAnswer("Consider adding middleware to your endpoints using Express", u3, new Date('2024-11-12T05:00:00'));

        const q1 = await createQuestion("Best solution for connecting my React app to my MongoDB database?", "What are the best solutions for doing this?", [t1], [a1], u2, new Date('2024-10-01T00:15:00'), 5);
        const q2 = await createQuestion("How can I make JavaScript more like Java?", "I like JavaScript, but I LOVE Java. How can I mix the two?", [t2], [a2], u3, new Date('2024-10-30T00:12:00'), 15);
        const q3 = await createQuestion("Adding a function call to every endpoint ping?", "I want to implement a function that runs every time an endpoint is pinged in my server, is there a way to do this?", [t4], [a3], u1, new Date('2024-09-30T00:12:00'), 4);

    } catch (err) {
        console.error('Error: ', err);
    } finally {
        db.close();
    }
}

populate();

console.log('processing...');