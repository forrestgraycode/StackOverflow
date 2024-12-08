import supertest from 'supertest';
import mongoose from 'mongoose';
import express from 'express';
import { getUserProfileQuestions, getUserProfileLikedQuestions, getUserProfileComments } from '../models/application';
import router from '../controller/user';
import { Server } from 'http';

// Mock the application methods
jest.mock('../models/application', () => ({
    getUserProfileQuestions: jest.fn(),
    getUserProfileLikedQuestions: jest.fn(),
    getUserProfileComments: jest.fn(),
}));

let server: Server;
const app = express();
app.use(express.json());
app.use((req, res, next) => {
    req.session = { user: { _id: 'mockUserId', username: 'mockUser' } } as any; // Mock session
    next();
});
app.use('/user', router);

describe('User Profile API Tests', () => {
    beforeAll(() => {
        server = app.listen(0); // Start the test server
    });

    afterAll(async () => {
        server.close();
        await mongoose.disconnect();
    });

    describe('GET /getQuestions/:id', () => {
        it('should return user profile questions', async () => {
        (getUserProfileQuestions as jest.Mock).mockResolvedValue([
            { title: 'Question 1', text: 'Details about Question 1' },
            { title: 'Question 2', text: 'Details about Question 2' },
        ]);

        const response = await supertest(server).get('/user/getQuestions/mockUserId');

        expect(response.status).toBe(200);
        expect(response.body.questions).toEqual([
            { title: 'Question 1', text: 'Details about Question 1' },
            { title: 'Question 2', text: 'Details about Question 2' },
        ]);
        });

        it('should return 404 if questions retrieval fails', async () => {
        (getUserProfileQuestions as jest.Mock).mockRejectedValue(new Error('Failed to fetch questions'));

        const response = await supertest(server).get('/user/getQuestions/mockUserId');

        expect(response.status).toBe(404);
        expect(response.body.message).toBe('Failed to fetch questions');
        });
    });

    describe('GET /getLikedQuestions/:id', () => {
        it('should return liked questions', async () => {
        (getUserProfileLikedQuestions as jest.Mock).mockResolvedValue([
            { title: 'Liked Question 1', text: 'Details about Liked Question 1' },
            { title: 'Liked Question 2', text: 'Details about Liked Question 2' },
        ]);

        const response = await supertest(server).get('/user/getLikedQuestions/mockUserId');

        expect(response.status).toBe(200);
        expect(response.body.likedQuestions).toEqual([
            { title: 'Liked Question 1', text: 'Details about Liked Question 1' },
            { title: 'Liked Question 2', text: 'Details about Liked Question 2' },
        ]);
        });

        it('should return 404 if liked questions retrieval fails', async () => {
        (getUserProfileLikedQuestions as jest.Mock).mockRejectedValue(new Error('Failed to fetch liked questions'));

        const response = await supertest(server).get('/user/getLikedQuestions/mockUserId');

        expect(response.status).toBe(404);
        expect(response.body.message).toBe('Failed to fetch liked questions');
        });
    });

    describe('GET /getComments/:id', () => {
        it('should return user profile comments', async () => {
        (getUserProfileComments as jest.Mock).mockResolvedValue([
            { text: 'Comment 1', question: 'Related Question 1' },
            { text: 'Comment 2', question: 'Related Question 2' },
        ]);

        const response = await supertest(server).get('/user/getComments/mockUserId');

        expect(response.status).toBe(200);
        expect(response.body.comments).toEqual([
            { text: 'Comment 1', question: 'Related Question 1' },
            { text: 'Comment 2', question: 'Related Question 2' },
        ]);
        });

        it('should return 404 if comments retrieval fails', async () => {
        (getUserProfileComments as jest.Mock).mockRejectedValue(new Error('Failed to fetch comments'));

        const response = await supertest(server).get('/user/getComments/mockUserId');

        expect(response.status).toBe(404);
        expect(response.body.message).toBe('Failed to fetch comments');
        });
    });
});
