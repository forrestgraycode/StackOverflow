import express from 'express';
import router from '../controller/question';

// Mock validateSessionUser middleware
jest.mock('../utils/validateSessionUser', () => ({
    validateSessionUser: jest.fn((req, res, next) => {
    req.session = { user: { _id: 'mockUserId123' } }; // Mock a valid session user
    req.params.id = 'mockUserId123'; // Mock a matching ID in the request
    next(); // Simulate successful middleware execution
    }),
}));

describe('Router and Middleware Mocking', () => {
const app = express();
app.use(express.json());
app.use('/question', router);

});
