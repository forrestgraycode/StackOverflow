import mongoose from "mongoose";
/**
 * @file CommentSchema.js
 * @description This file defines the Mongoose schema for storing comment documents in the MongoDB collection.
 * The schema includes fields for the comment text, comment author, and the date and time when the comment was created.
 */

// Define Mongoose Schema for comment
/**
 * @typedef {Object} Comment
 * @property {string} text.required - The text content of the answer. This field is required.
 * @property {string} commenter - The username or identifier of the person who provided the comment. This field is required.
 * @property {Date} comment_date_time - The date and time when the answer was submitted. This field is required.
 */
//TODO: string to User
const CommentSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
    },
    // commenter: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: 'User',
    //   required: true,
    // },
    commenter: {
      type: String,
      required: true,
    },
    comment_date_time: {
      type: Date,
      required: true,
    },
  },
  { collection: "Comment" }
);

export default CommentSchema;
