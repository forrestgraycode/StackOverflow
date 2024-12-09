import supertest from 'supertest';
import mongoose from 'mongoose';
import express from 'express';
import { Server } from 'http';
import router from '../controller/user';
import { Request, Response, NextFunction } from 'express';
import session, { SessionData } from 'express-session';

/**
 * @file user.test.ts
 * @description This file tests user requests. 
 */

// Mock application methods
jest.mock('../models/application', () => ({
    registerUser: jest.fn(),
    loginUser: jest.fn(),
}));

let server: Server;
const app = express();
app.use(express.json());
// // I'm overriding the middleware directly here
// app.use((req: Request, res: Response, next: NextFunction) => {
//     req.session = {
//         user: { _id: 'mockUserId123', username: 'mockUser' },
//         destroy: jest.fn((callback) => callback(null)), // Mock destroy method
//     }; // I made it so the username must be taken from the req but there's strict typing for req.session
//     next();
// });
app.use((req: Request, res: Response, next: NextFunction) => {
    req.session = {
        user: { _id: 'mockUserId123', username: 'mockUser' },
        id: 'mockSessionId',
        cookie: new session.Cookie(),
        regenerate: (callback: (err?: Error) => void) => callback(),
        destroy: jest.fn((callback) => callback(null)),
        reload: (callback: (err?: Error) => void) => callback(),
        save: (callback: (err?: Error) => void) => callback(),
        touch: () => {},
    } as unknown as SessionData & session.Session;
    next();
});


app.use('/user', router);

/**
 * Tests for the user start here
 */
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
    });
});
