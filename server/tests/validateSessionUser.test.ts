import express, { Request, Response } from 'express';
import supertest from 'supertest';
import { validateSessionUser } from '../utils/validateSessionUser';


/**
 * @file validateSessionUser.test.ts
 * @description This file tests for validation of session users and tests the middleware
 */

// Function to create a new app instance for each test
const createApp = () => {
    const app = express();
    app.use(express.json());

    // Dummy route to apply middleware for testing
    app.get('/protected-route/:id', validateSessionUser, (req: Request, res: Response) => {
        res.status(200).json({ message: 'Access granted' });
    });

    return app;
};

/**
 * Tests for validating the middleware start here
 */
describe('validateSessionUser Middleware', () => {
    it('should return 401 Unauthorized if session or user is missing', async () => {
        const app = createApp(); // Create a fresh app instance

        const response = await supertest(app)
            .get('/protected-route/mockUserId123') // Test with a sample request ID
            .send(); // No session provided

        expect(response.status).toBe(401); // Expect 401
        expect(response.body).toEqual({ message: 'Unauthorized: No user session found' });
    });

});
