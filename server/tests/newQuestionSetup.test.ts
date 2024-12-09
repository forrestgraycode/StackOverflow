import express from 'express';
import router from '../controller/question';
import { Server } from 'http';
import mongoose from 'mongoose';
import supertest from 'supertest';
import { getTagIds, saveQuestion } from '../models/application';

/**
 * @file newQuestion.test.ts
 * @description This file is the initial set up for new Question
 * Keeping this here for learning purposes to show how to mock
 */

// Mock application methods
jest.mock('../models/application', () => ({
    getTagIds: jest.fn(),
    saveQuestion: jest.fn(),
}));

// Mock validateSessionUser middleware
jest.mock('../utils/validateSessionUser', () => ({
    validateSessionUser: jest.fn((req, res, next) => {
    req.session = { user: { _id: 'mockUserId123' } }; // Mock a valid session user
    req.params.id = 'mockUserId123'; // Mock a matching ID in the request
    next(); // Simulate successful middleware execution
    }),
}));

let server: Server;
const app = express();
app.use(express.json());
app.use('/question', router);


const tag1 = {
    _id: new mongoose.Types.ObjectId('507f191e810c19729de860ea'),
    name: 'tag1'
};

const tag2 = {
    _id: new mongoose.Types.ObjectId('65e9a5c2b26199dbcc3e6dc8'),
    name: 'tag2'
};


/**
 * Testing the endpoint for POST question starts here
 * This just does posting for add question setup
 */
describe('POST /addQuestion', () => {
    beforeEach(() => {
        // server = require("../server");
        server = app.listen(0); // Start the server
    });

    afterEach(async () => {
        server.close();
        await mongoose.disconnect();
    });

    it('should add a new question', async () => {
        // Mock request body
        const mockQuestion = {
            _id: new mongoose.Types.ObjectId('65e9b58910afe6e94fc6e6fe'),
            title: 'New Question Title',
            text: 'New Question Text',
            tags: [tag1.name, tag2.name],
            ask_date_time: new Date('2024-06-06'),
            asked_by: 'mockUserId123', // This should match the mocked session user ID
        };

        (getTagIds as jest.Mock).mockResolvedValue([tag1._id, tag2._id]);
        (saveQuestion as jest.Mock).mockResolvedValueOnce(mockQuestion);
        
        // Making the request
        const response = await supertest(server)
        .post('/question/addQuestion/mockUserId123')
        .send(mockQuestion);

        expect(response.status).toBe(200);

        console.log("made the mock question,", mockQuestion);
    });
});
