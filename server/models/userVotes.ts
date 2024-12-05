import mongoose from 'mongoose';
import UserVoteSchema from './schema/userVote';

/**
 * @file models/userVote.js
 * @description This file creates and exports the Mongoose model for the UserVote collection.
 */

const UserVote = mongoose.model('UserVote', UserVoteSchema);

export default UserVote;
