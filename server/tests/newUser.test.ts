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
app.use('/user', router);

describe('User API Tests', () => {
    beforeEach(() => {
        server = app.listen(0); // Start the server
    });

    afterEach(async () => {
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

        it('should return 404 if user is not found', async () => {
        const mockUser = {
            username: 'testuser',
            password: 'password123',
        };

        (loginUser as jest.Mock).mockResolvedValue(null);

        const response = await supertest(server)
            .post('/user/login')
            .send(mockUser);

        expect(response.status).toBe(404);
        expect(response.body.message).toBe('User not found');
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
        server.close();
        server = app.listen(0, () => {
            app.use((req, res, next) => {
            req.session = {} as any; 
            next();
            });
        });

        const response = await supertest(server).post('/user/logout');

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('No user session found');
        });
    });

});
