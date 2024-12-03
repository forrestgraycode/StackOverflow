import mongoose from 'mongoose'

/**
 * @file QuestionSchema.js
 * @description This file defines the Mongoose schema for storing question documents in the MongoDB collection.
 * The schema includes fields for the question title, body, author, date and time of submission, views, answers, and tags.
 */

// Define Mongoose Schema for questions
/**
 * @typedef {Object} Question
 * @property {string} title - The title of the question. This field is required.
 * @property {string} text - The main content or body of the question. This field is required.
 * @property {string} [asked_by] - The username or identifier of the person who asked the question. This field is optional.
 * @property {Date} ask_date_time - The date and time when the question was submitted. This field is required.
 * @property {number} [views=0] - The number of times the question has been viewed. Defaults to 0.
 * @property {number} [votes=0] - The number of votes on a question. Defaults to 0.
 * @property {ObjectId[]} answers - Array of ObjectId references to the answers associated with this question.
 * @property {ObjectID[]} comments - Array of ObjectId references to the comments associated with the question
 * @property {ObjectId[]} tags - Array of ObjectId references to the tags associated with this question.
 */const QuestionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  asked_by: {
    type: String,
  },
  ask_date_time: {
    type: Date,
    required: true,
  },
  views: {
    type: Number,
    default: 0,
  },
  votes: {
    type: Number,
    default: 0,
  },
  answers:[{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Answer',
  }],
  comments:[{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment',
  }],
  tags:[{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tag',
  }],
},
  { collection: 'Question' }
)

export default QuestionSchema
