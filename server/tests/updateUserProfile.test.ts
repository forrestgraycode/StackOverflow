import supertest from 'supertest';
import mongoose from 'mongoose';
import express from 'express';
import { deleteUserQuestion, editUserQuestion, deleteUserComment, editUserComment } from '../models/application';
import router from '../controller/user';
import { Server } from 'http';
import { Request, Response, NextFunction } from 'express';
import session, { SessionData } from 'express-session';

/**
 * @file updateUserProfile.test.ts
 * @description This file tests PUT and DELETE user profile requests. 
 * Any tests for changes to user profile, aka to comments, likedQuestions, posts go here.
 */

// Mock application methods
jest.mock('../models/application', () => ({
    deleteUserQuestion: jest.fn(),
    editUserQuestion: jest.fn(),
    deleteUserComment: jest.fn(),
    editUserComment: jest.fn(),
}));

// Define the mock user
const mockUser = {
    _id: 'mockUserId123',
    username: 'mockUsername123',
    email: 'mockUserId123@gmail.com',
    password: '123456',
    questions: [],
    liked_questions: [],
    comments: [],
};

let server: Server;
const app = express();
app.use(express.json());
// app.use((req, res, next) => {
//     req.session = { user: { _id: mockUser._id, username: mockUser.username } } as any; // Use mockUser's _id and username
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
app.use('/user', router);

/**
 * Tests for DELETE and PUT for any questions, likedQuestions, and questions start here
 */
describe('User Actions API Tests', () => {
    beforeAll(() => {
        server = app.listen(0); // Start the test server
    });

    afterAll(async () => {
        server.close();
        await mongoose.disconnect();
    });

    describe('DELETE /deleteQuestion/:id', () => {
        it('should delete a question successfully', async () => {
            (deleteUserQuestion as jest.Mock).mockResolvedValue({
            data: true,
            message: 'Question deleted successfully',
            });
        
            const response = await supertest(server)
            .delete(`/user/deleteQuestion/${mockUser._id}`)
            .query({ id: 'mockQuestionId' }); // Send question ID as a query parameter
        
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.message).toBe('Question deleted successfully');
        });
        

        it('should return 404 if question deletion fails', async () => {
            (deleteUserQuestion as jest.Mock).mockResolvedValue({
                data: false,
                message: 'Failed to delete question',
            });

            const response = await supertest(server).delete(`/user/deleteQuestion/${mockUser._id}`).query({ id: 'mockQuestionId' });

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Failed to delete question');
        });

        it('should return 404 if no question ID is provided', async () => {
            const response = await supertest(server)
                .delete(`/user/deleteQuestion/${mockUser._id}`);
            
                expect(response.status).toBe(404);
                expect(response.body.message).toBe('Question ID query is required');
        });
    });

    describe('POST /editQuestion/:id', () => {
        it('should edit a question successfully', async () => {
            const mockRequest = { title: 'Updated Title', text: 'Updated Text', qid: mockUser._id };

            (editUserQuestion as jest.Mock).mockResolvedValue({
                data: true,
                message: 'Question updated successfully',
            });

            const response = await supertest(server).post(`/user/editQuestion/${mockUser._id}`).send(mockRequest);

            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.message).toBe('Question updated successfully');
        });

        it('should return 404 if required fields are missing', async () => {
            const response = await supertest(server).post(`/user/editQuestion/${mockUser._id}`).send({ title: 'Updated Title' });

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Title, text, and qid required for operation');
        });

        it('should return 404 if question editing fails', async () => {
            const mockRequest = { title: 'Updated Title', text: 'Updated Text', qid: mockUser._id };

            (editUserQuestion as jest.Mock).mockResolvedValue({
                data: false,
                message: 'Failed to update question',
            });

            const response = await supertest(server).post(`/user/editQuestion/${mockUser._id}`).send(mockRequest);

            expect(response.status).toBe(404);
            expect(response.body.success).toBe(false);
            expect(response.body.message).toBe('Failed to update question');
        });
    });

    describe('DELETE /deleteComment/:id', () => {
        it('should delete a comment successfully', async () => {
            (deleteUserComment as jest.Mock).mockResolvedValue({
                data: true,
                message: 'Comment deleted successfully',
            });

            const response = await supertest(server).delete(`/user/deleteComment/${mockUser._id}`).query({ id: 'mockCommentId' });

            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.message).toBe('Comment deleted successfully');
        });
        
        it('should return 404 if question deletion fails', async () => {
            (deleteUserQuestion as jest.Mock).mockResolvedValue({
            data: false,
            message: 'Failed to delete question',
            });
        
            const response = await supertest(server)
            .delete(`/user/deleteQuestion/${mockUser._id}`)
            .query({ id: 'mockQuestionId' });
        
            expect(response.status).toBe(404);
            expect(response.body.success).toBe(false);
            expect(response.body.message).toBe('Failed to delete question');
        });

        it('should return 404 if no comment ID is provided', async () => {
            const response = await supertest(server).delete(`/user/deleteComment/${mockUser._id}`);

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Comment ID query is required');
        });
    });

    describe('POST /editComment/:id', () => {
        it('should edit a comment successfully', async () => {
            const mockRequest = { text: 'Updated Comment', commentId: mockUser._id };

            (editUserComment as jest.Mock).mockResolvedValue({
                data: true,
                message: 'Comment updated successfully',
            });

            const response = await supertest(server).post(`/user/editComment/${mockUser._id}`).send(mockRequest);

            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.message).toBe('Comment updated successfully');
        });

        it('should return 404 if required fields are missing', async () => {
            const response = await supertest(server).post(`/user/editComment/${mockUser._id}`).send({ text: 'Updated Comment' });

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Text and commentId required for operation');
        });

        it('should return 404 if comment editing fails', async () => {
            const mockRequest = { text: 'Updated Comment', commentId: mockUser._id };

            (editUserComment as jest.Mock).mockResolvedValue({
                data: false,
                message: 'Failed to update comment',
            });

            const response = await supertest(server).post(`/user/editComment/${mockUser._id}`).send(mockRequest);

            expect(response.status).toBe(404);
            expect(response.body.success).toBe(false);
            expect(response.body.message).toBe('Failed to update comment');
        });
    });
});
