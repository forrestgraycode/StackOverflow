import supertest from 'supertest';
import mongoose from 'mongoose';
import { saveAnswer, addAnswerToQuestion } from '../models/application';
import { Server } from 'http';
import express from 'express';
import router from '../controller/answer';

/**
 * @file newAnswerSetup.test.ts
 * @description This file is the initial set up for newAnswer
 * Keeping this here for learning purposes to show how to mock
 */

// Mock application methods
jest.mock('../models/application', () => ({
    saveAnswer: jest.fn(),
    addAnswerToQuestion: jest.fn(),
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
app.use('/answer', router);

/**
 * Testing the endpoint for POST answer starts here
 * This just does posting for add answer 
 */
describe("POST /addAnswer", () => {
    beforeEach(() => {
        server = app.listen(0); // Use a dynamic port
    });

    afterEach(async () => {
        server.close();
        await mongoose.disconnect();
    });

    it("should add a new answer to the question", async () => {
        const mockReqBody = {
            qid: "dummyQuestionId",
            ans: {
                text: "This is a test answer",
                ans_by: "mockUserId123",
                ans_date_time: "2024-06-03",
            },
        };

        const mockAnswer = {
            _id: "dummyAnswerId",
            text: "This is a test answer",
            ans_by: "mockUserId123",
            ans_date_time: "2024-06-03",
        };

        (saveAnswer as jest.Mock).mockResolvedValueOnce(mockAnswer);
        (addAnswerToQuestion as jest.Mock).mockResolvedValueOnce({
            _id: "dummyQuestionId",
            answers: ["dummyAnswerId"]
        });

        const response = await supertest(app) // Use app directly
            .post("/answer/addAnswer/mockUserId123")
            .send(mockReqBody);
        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockAnswer);
    });
});
