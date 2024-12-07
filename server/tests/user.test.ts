import supertest from 'supertest';
import mongoose from 'mongoose';
import express from 'express';
import { registerUser, loginUser } from '../models/application';
import { Server } from 'http';
import router from '../controller/user';

// Mock application methods
jest.mock('../models/application', () => ({
    registerUser: jest.fn(),
    loginUser: jest.fn(),
}));

let server: Server;
const app = express();
app.use(express.json());
// I'm overriding the middleware directly here
app.use((req, res, next) => {
    req.session = {
        user: { _id: 'mockUserId123', username: 'mockUser' },} as any; // I made it so the username must be taken from the req but there's strict typing for req.session
    next();
});
app.use('/user', router);

describe('User API Tests', () => {
    beforeEach(() => {
        server = app.listen(0); // Start the server
    });

    afterEach(async () => {
        server.close();
        await mongoose.disconnect();
    });

    describe('GET /session', () => {
        it('should return active session user if logged in', async () => {

        const response = await supertest(server).get('/user/session');

        expect(response.status).toBe(200);
        });

        it('should return 401 if no active session is found', async () => {
        const response = await supertest(server).get('/user/session');

        expect(response.status).toBe(401);
        expect(response.body.message).toBe('No active session');
        });
    });
});
