import supertest from 'supertest';
import mongoose from 'mongoose';
import { saveComment, addCommentToQuestion } from '../models/application';
import { Server } from 'http';
import express from 'express';
import router from '../controller/comment';

/**
 * @file newComment.test.ts
 * @description This file tests for making a new comment. 
 */

// Mock application methods
jest.mock('../models/application', () => ({
    saveComment: jest.fn(),
    addCommentToQuestion: jest.fn(),
}));

// Mock validateSessionUser middleware
jest.mock('../utils/validateSessionUser', () => ({
    validateSessionUser: jest.fn((req, res, next) => {
    req.session = { user: { _id: 'mockUserId123' } }; // Mock a valid session user
    next(); // Simulate successful middleware execution
    }),
}));

let server: Server;
const app = express();
app.use(express.json());
app.use('/comment', router);


/**
 * Testing the endpoint for POST comment starts here
 */
describe("POST /addComment", () => {

    beforeEach(() => {
        // server = require("../server"); //WARNING: for some reason this was hanging forever
        server = app.listen(0); // Start the server

    });

    afterEach(async () => {
        server.close();
        await mongoose.disconnect();
    });

    it("should add a new comment to the question", async () => {
        // Mocking the request body
        const mockReqBody = {
        qid: "dummyQuestionId",
        comment: {
            text: "This is a test comment",
            commenter: "mockUserId123",
            comment_date_time: "2024-06-03"
        }
        };

        const mockComment = {
        _id: "dummyCommentId",
        text: "This is a test comment",
        commenter: "mockUserId123",
        comment_date_time: "2024-06-03"
        };

        // Mock the create method of the Comment model
        (saveComment as jest.Mock).mockResolvedValueOnce(mockComment);
        (addCommentToQuestion as jest.Mock).mockResolvedValueOnce({
        _id: "dummyQuestionId",
        comments: ["dummyCommentId"]
        });

        // Making the request
        const response = await supertest(server)
        .post("/comment/addComment/mockUserId123")
        .send(mockReqBody);

        // Asserting the response
        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockComment);
    });

    it("should return bad request error if comment text property is missing", async () => {
        // Mocking the request body
        const mockReqBody = {
        qid: "dummyQuestionId",
        comment: {
            commenter: "mockUserId123",
            comment_date_time: "2024-06-03"
        }
        };

        // Making the request
        const response = await supertest(server)
        .post("/comment/addComment/mockUserId123")
        .send(mockReqBody);

        // Asserting the response
        expect(response.status).toBe(400);
        expect(response.text).toBe("Invalid comment");
    });

    it("should return bad request error if request body has qid property missing", async () => {
        // Mocking the request body
        const mockReqBody = {
        comment: {
            commenter: "mockUserId123",
            comment_date_time: "2024-06-03"
        }
        };

        // Making the request
        const response = await supertest(server)
        .post("/comment/addComment/mockUserId123")
        .send(mockReqBody);

        // Asserting the response
        expect(response.status).toBe(400);
    });

    it("should return bad request error if comment object has ans_by property missing", async () => {
        // Mocking the request body
        const mockReqBody = {
        qid: "dummyQuestionId",
        comment: {
            text: "This is a test comment",
            comment_date_time: "2024-06-03"
        }
        };

        // Making the request
        const response = await supertest(server)
        .post("/comment/addComment/mockUserId123")
        .send(mockReqBody);

        // Asserting the response
        expect(response.status).toBe(400);
    });

    it("should return bad request error if comment object has comment_date_time property missing", async () => {
        // Mocking the request body
        const mockReqBody = {
        qid: "dummyQuestionId",
        comment: {
            text: "This is a test comment",
            commenter: "mockUserId123"
        }
        };

        // Making the request
        const response = await supertest(server)
        .post("/comment/addComment/mockUserId123")
        .send(mockReqBody);

        // Asserting the response
        expect(response.status).toBe(400);
    });

    it("should return bad request error if request body is missing", async () => {
        // Making the request
        const response = await supertest(server)
        .post("/comment/addComment/mockUserId123");

        // Asserting the response
        expect(response.status).toBe(400);
    });

    it("should return database error in response if saveComment method throws an error", async () => {
        // Mocking the request body
        const mockReqBody = {
        qid: "dummyQuestionId",
        comment: {
            text: "This is a test comment",
            commenter: "mockUserId123",
            comment_date_time: "2024-06-03"
        }
        };

        (saveComment as jest.Mock).mockResolvedValueOnce({ error: "Database error" });

        // Making the request
        const response = await supertest(server)
        .post("/comment/addComment/mockUserId123")
        .send(mockReqBody);

        // Asserting the response
        expect(response.status).toBe(500);
    });

    it("should return database error in response if update question method throws an error", async () => {
        // Mocking the request body
        const mockReqBody = {
        qid: "dummyQuestionId",
        comment: {
            text: "This is a test comment",
            commenter: "mockUserId123",
            comment_date_time: "2024-06-03"
        }
        };

        const mockComment = {
        _id: "dummyCommentId",
        text: "This is a test comment",
        commenter: "mockUserId123",
        comment_date_time: "2024-06-03"
        };

        (saveComment as jest.Mock).mockResolvedValueOnce(mockComment);
        (addCommentToQuestion as jest.Mock).mockResolvedValueOnce({ error: "Database error" });

        // Making the request
        const response = await supertest(server)
        .post("/comment/addComment/mockUserId123")
        .send(mockReqBody);

        // Asserting the response
        expect(response.status).toBe(500);
    });
});
