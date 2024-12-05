import mongoose from 'mongoose';

/**
 * @file userVoteSchema.js
 * @description This file defines the Mongoose schema for storing question documents in the MongoDB collection.
 * The schema includes fields for the question title, body, author, date and time of submission, views, answers, and tags.
 */

// Define Mongoose Schema for user votes
/**
 * @typedef {Object} UserVote
 * @property {ObjectId} questionId - The ID of the question associated with this vote. This field is required.
 * @property {ObjectId} userId - The ID of the user who cast the vote. This field is required.
 * @property {string} vote_type - The type of vote ('up', 'down', or null). This field is required.
 * @property {Date} createdAt - The date and time when the vote was created. Automatically made
 * @property {Date} updatedAt - The date and time when the vote was last updated. Automatically made
 */
const UserVoteSchema = new mongoose.Schema(
    {
        questionId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Question',
            required: true,
        },
        // userId: {
        //     type: mongoose.Schema.Types.ObjectId,
        //     ref: 'User',
        //     required: true,
        // },
        //TODO: make this userId into User
        userId: {
            type: String,
            required: true,
        },
        vote_type: {
            type: String,
            enum: ['up', 'down', null],
            default: null, // Default value for vote_type
        },
    },
    {
      timestamps: true, // Automatically creates `createdAt` and `updatedAt` fields
      collection: 'UserVote', // Explicitly define collection name
    }
);

export default UserVoteSchema;