import supertest from 'supertest';
import mongoose from 'mongoose';
import { fetchAndChangeQuestionVotes } from '../models/application';
import { Server } from 'http';
import express from 'express';
import router from '../controller/question';
import { Request, Response, NextFunction } from 'express';
import session, { SessionData } from 'express-session';

/**
 * @file newVote.test.ts
 * @description This file tests for new Vote or changing a vote
 */

// Mock application methods
jest.mock('../models/application', () => ({
    fetchAndChangeQuestionVotes: jest.fn(),
}));

let server: Server;
const app = express();
app.use(express.json());
// I'm overriding the middleware directly here
// app.use((req, res, next) => {
//     req.session = {
//         user: { _id: 'mockUserId123', username: 'mockUser' },} as any; // I made it so the username must be taken from the req but there's strict typing for req.session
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

const mockUser = {
    _id: 'mockUserId123',
    email: 'mockUserId123@gmail.com',
    password: "123456",
    questions: [],
    liked_questions: [],
    comments: [],
}

/**
 * Tests for adding a new vote or changing a vote start here
 */
describe('PUT /vote/:qid', () => {
    beforeAll(() => {
        server = app.listen(0); // Start the test server
    });

    afterAll(async () => {
        server.close();
        await mongoose.disconnect();
    });

    it('should create a new vote', async () => {
        const mockVoteRequest = {
            questionId: mockQuestion._id,
            userId: mockUser._id,
            vote_type: 'up',
        };

        const mockVoteResponse = {
            _id: '60f7ad3b4f1a3e1a6cce59d7',
            ...mockVoteRequest,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
    };

    (fetchAndChangeQuestionVotes as jest.Mock).mockResolvedValue(mockVoteResponse);

    const response = await supertest(server)
        .put(`/question/vote/${mockQuestion._id}`)
        .send(mockVoteRequest);
        
    expect(response.status).toBe(200); // Assuming a new resource is created
    expect(response.body).toEqual(mockVoteResponse);
    });

    it('should return an error if vote creation fails', async () => {
    const mockVoteRequest = {
        questionId: mockQuestion._id,
        userId: mockUser._id,
        vote_type: 'up',
    };

    (fetchAndChangeQuestionVotes as jest.Mock).mockRejectedValue(new Error('Database error'));

    const response = await supertest(server)
        .put(`/question/vote/${mockQuestion._id}`)
        .send(mockVoteRequest);

    expect(response.status).toBe(500); // Internal server error
    expect(response.body).toEqual({
        success: false,
        message: 'Server-side error occured when getting the question by the qid',
    });
    });

    it('should return 500 if request is missing required fields', async () => {
    const mockInvalidVoteRequest = {
    };

    const response = await supertest(server)
        .put(`/question/vote/${mockQuestion._id}`)
        .send(mockInvalidVoteRequest);

    expect(response.status).toBe(500);
    });
    
});
