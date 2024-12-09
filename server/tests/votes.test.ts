import supertest from 'supertest';
import mongoose from 'mongoose';
import { fetchQuestionUserVote } from '../models/application';
import { Server } from 'http';
import express from 'express';
import router from '../controller/question';
import { Request, Response, NextFunction } from 'express';
import session, { SessionData } from 'express-session';

/**
 * @file votes.test.ts
 * @description This file tests vote requests. It intentionally calls POST in newVote
 * But it also takes care of GET votes and other request methods. It's intentionally modularized in a different file
 */

// Mock application methods
jest.mock('../models/application', () => ({
    fetchQuestionUserVote: jest.fn(),
}));

// // WARNING: 
// // This can be deleted but kept as comment for learning purposes
// // Mock validateSessionUser middleware. 
// // This should be in the newQuestion.test.ts or any of the question related ones 
// // But I put it in its own file so the graders can see this file
// jest.mock('../utils/validateSessionUser', () => ({
//     validateSessionUser: jest.fn((req, res, next) => {
//         req.session = {
//             user: { _id: 'mockUserId123', username: 'mockUser' },} as any; // I made it so the username must be taken from the req but there's strict typing for req.session
//         next();
//     }),
// }));
// import router from '../controller/question';

let server: Server;
const app = express();
app.use(express.json());
// I'm overriding the middleware directly here
// app.use((req: Request, res: Response, next: NextFunction) => {
//         req.session = {
//         user: { _id: 'mockUserId123', username: 'mockUser' },}; // I made it so the username must be taken from the req but there's strict typing for req.session
//     next();
// });

app.use((req: Request, res: Response, next: NextFunction) => {
    req.session = {
        user: { _id: 'mockUserId123', username: 'mockUser' },
        id: 'mockSessionId',
        cookie: new session.Cookie(),
        regenerate: (callback: (err?: Error) => void) => callback(),
        destroy: (callback: (err?: Error) => void) => callback(),
        reload: (callback: (err?: Error) => void) => callback(),
        save: (callback: (err?: Error) => void) => callback(),
        touch: () => {},
    } as SessionData & session.Session;
    next();
});

app.use('/question', router);

const mockQuestion = {
    _id: '65e9b58910afe6e94fc6e6dc',
    title: 'Question 1 Title',
    text: 'Question 1 Text',
    tags: [],
    answers: [],
    asked_by: 'question1_user',
    ask_date_time: '2024-06-03',
    views: 10,
    votes: 0,
};

/**
 * Tests for get votes start here
 */
describe('GET /vote/:qid', () => {
    beforeAll(() => {
        server = app.listen(0); // Start the test server
    });

    afterAll(async () => {
        server.close();
        await mongoose.disconnect();
    });

    it('should return the user vote since vote exists for question', async () => {
        const mockVoteType = 'up';

        (fetchQuestionUserVote as jest.Mock).mockResolvedValueOnce({
        vote_type: mockVoteType,
        });

        const response = await supertest(server).get(`/question/vote/${mockQuestion._id}`);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockVoteType);
    });

    it('should return null if no vote record exists for the user and question', async () => {
        (fetchQuestionUserVote as jest.Mock).mockResolvedValueOnce(null);

        const response = await supertest(server).get(`/question/vote/${mockQuestion._id}`);

        expect(response.status).toBe(200);
        expect(response.body).toBeNull();
    });

    it('should return 500 if fetching the user vote throws an error', async () => {
        // Could be a database error or something
        (fetchQuestionUserVote as jest.Mock).mockRejectedValueOnce(new Error('error'));

        const response = await supertest(server).get(`/question/vote/${mockQuestion._id}`);
        expect(response.status).toBe(500);
    });
});
