import mongoose from 'mongoose';
import UserVoteSchema from './schema/userVote';


/**
 * @file UserVoteModel.js
 * @description This file creates the Mongoose model for the UserVote collection based on the defined UserVoteSchema.
 */

// Create a model for the UserVotes based on UserVoteSchema
/**
 * The Mongoose model for the UserVote collection.
 * */
const UserVote = mongoose.model('UserVote', UserVoteSchema);

export default UserVote;
