import mongoose from 'mongoose'
import { IComment } from './types/types'
import CommentSchema from './schema/comment'

/**
 * @file CommentModel.js
 * @description This file creates the Mongoose model for the Comments collection based on the defined CommentSchema.
 */

// Create a model for the comments based on CommentSchema
/**
 * The Mongoose model for the Comment collection.
 * @type {mongoose.Model<IComment>}
 */
const Comment = mongoose.model<IComment>('Comment', CommentSchema);

export default Comment;