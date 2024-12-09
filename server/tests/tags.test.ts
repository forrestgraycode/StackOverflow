import supertest from 'supertest';
import mongoose from 'mongoose';
import { getTagCountMap } from '../models/application';
import { Server } from 'http';
import express from 'express';
import router from '../controller/tag';
import { Request, Response, NextFunction } from 'express';
import session, { SessionData } from 'express-session';

/**
 * @file tags.test.ts
 * @description This file tests for tag requests, namely for the tag count map
 */

jest.mock('../models/application', () => ({
    getTagCountMap: jest.fn(),
}));

let server: Server;
const app = express();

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
app.use('/tag', router);

/**
 * Tests for getting the tag count map belong here
 */
describe('GET /getTagsWithQuestionNumber', () => {
    beforeEach(() => {
        // server = require("../server")
        server = app.listen(0); // Start the server
    });

    afterEach(async () => {
        server.close();
        await mongoose.disconnect();
    });

    it('should return tags with question numbers', async () => {
        const mockTagCountMap = new Map<string, number>();
        mockTagCountMap.set('tag1', 2);
        mockTagCountMap.set('tag2', 1);
        (getTagCountMap as jest.Mock).mockResolvedValueOnce(mockTagCountMap);

        // Making the request
        const response = await supertest(server).get('/tag/getTagsWithQuestionNumber');

        // Asserting the response
        expect(response.status).toBe(200);

        // Asserting the response body
        expect(response.body).toEqual([
            { name: 'tag1', qcnt: 2 },
            { name: 'tag2', qcnt: 1 },
        ]);
    });

    it('should return error 500 if getTagCountMap returns null', async () => {
        (getTagCountMap as jest.Mock).mockResolvedValueOnce(null);

        // Making the request
        const response = await supertest(server).get('/tag/getTagsWithQuestionNumber');

        // Asserting the response
        expect(response.status).toBe(500);
    });

    it('should return error 500 if getTagCountMap throws an error', async () => {
        (getTagCountMap as jest.Mock).mockRejectedValueOnce(new Error('Error fetching tags'));

        // Making the request
        const response = await supertest(server).get('/tag/getTagsWithQuestionNumber');

        // Asserting the response
        expect(response.status).toBe(500);
    });
});
