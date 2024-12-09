import supertest from 'supertest';
import mongoose from 'mongoose';
import express from 'express';
import { registerUser, loginUser } from '../models/application';
import { Server } from 'http';
import router from '../controller/user';
import { Request, Response, NextFunction } from 'express';
import session, { SessionData } from 'express-session';


/**
 * @file newUser.test.ts
 * @description This file tests for new Answer
 */

// Mock application methods
jest.mock('../models/application', () => ({
    registerUser: jest.fn(),
    loginUser: jest.fn(),
}));


let server: Server;
const app = express();
app.use(express.json());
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
 * Testing the endpoint for POST user starts here
 */
describe('User API Tests', () => {
    beforeAll(() => {
        server = app.listen(0); // Start the test server
    });

    afterAll(async () => {
        server.close();
        await mongoose.disconnect();
    });

    describe('POST /signup', () => {
        it('should register a new user', async () => {
        const mockUser = {
            username: 'testuser',
            email: 'testuser@example.com',
            password: 'password123',
        };

        (registerUser as jest.Mock).mockResolvedValue({
            _id: new mongoose.Types.ObjectId(),
            ...mockUser,
        });

        const response = await supertest(server)
            .post('/user/signup')
            .send(mockUser);

        expect(response.status).toBe(200);
        expect(response.body.newUser).toEqual(
            expect.objectContaining({
            username: 'testuser',
            email: 'testuser@example.com',
            })
        );
        });

        it('should return 404 if username, email, or password is missing', async () => {
        const response = await supertest(server)
            .post('/user/signup')
            .send({ username: 'testuser', password: 'password123' });

        expect(response.status).toBe(404);
        expect(response.body.message).toBe(
            'Username, email and password are required'
        );
        });

        it('should return 404 if user registration fails', async () => {
        const mockUser = {
            username: 'testuser',
            email: 'testuser@example.com',
            password: 'password123',
        };

        (registerUser as jest.Mock).mockRejectedValue(new Error('Registration failed'));

        const response = await supertest(server)
            .post('/user/signup')
            .send(mockUser);

        expect(response.status).toBe(404);
        expect(response.body.message).toBe('Registration failed');
        });
    });

    describe('POST /login', () => {
        it('should log in an existing user', async () => {
        const mockUser = {
            username: 'testuser',
            password: 'password123',
        };

        (loginUser as jest.Mock).mockResolvedValue({
            _id: 'mockUserId',
            username: 'testuser',
        });

        const response = await supertest(server)
            .post('/user/login')
            .send(mockUser);

        expect(response.status).toBe(200);
        expect(response.body.user).toEqual(
            expect.objectContaining({
            _id: 'mockUserId',
            username: 'testuser',
            })
        );
        });

        it('should return 400 if username or password is missing', async () => {
        const response = await supertest(server)
            .post('/user/login')
            .send({ username: 'testuser' });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe(
            'Username and password are required'
        );
        });

        it('should return 500 if login fails due to server error', async () => {
        const mockUser = {
            username: 'testuser',
            password: 'password123',
        };

        (loginUser as jest.Mock).mockRejectedValue(new Error('Login failed'));

        const response = await supertest(server)
            .post('/user/login')
            .send(mockUser);

        expect(response.status).toBe(500);
        expect(response.body.message).toBe('Login failed');
        });
    });

    describe('POST /logout', () => {
        it('should log out a user and destroy the session', async () => {
        const response = await supertest(server).post('/user/logout');
        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Logout successful');
        });

        it('should return 400 if no session is found', async () => {
            const tempApp = express();
            tempApp.use(express.json());
            tempApp.use('/user', (req, res, next) => {
                (req.session as unknown) = null;
                next();
            }, router);
    
            // Start a temporary server
            const tempServer = tempApp.listen(0);
    
            try {
                const response = await supertest(tempServer).post('/user/logout');
    
                // Assertions
                expect(response.status).toBe(400);
                expect(response.body.message).toBe('No user session found');
            } finally {
                // Properly close the server to avoid open handles
                await new Promise((resolve, reject) => {
                    tempServer.close((err) => {
                        if (err) reject(err);
                        else resolve(undefined);
                    });
                });
            }
        });
    });

});
