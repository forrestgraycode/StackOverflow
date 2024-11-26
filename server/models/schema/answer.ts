import mongoose from 'mongoose'

/**
 * @file AnswerSchema.js
 * @description This file defines the Mongoose schema for storing answer documents in the MongoDB collection.
 * The schema includes fields for the answer text, author, and the date and time when the answer was created.
 */

// Define Mongoose Schema for answers
/**
 * @typedef {Object} Answer
 * @property {string} text - The text content of the answer. This field is required.
 * @property {string} ans_by - The username or identifier of the person who provided the answer. This field is required.
 * @property {Date} ans_date_time - The date and time when the answer was submitted. This field is required.
 */const AnswerSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
  ans_by: {
    type: String,
    required: true,
  },
  ans_date_time: {
    type: Date,
    required: true,
  },
},
  { collection: 'Answer' }
)

export default AnswerSchema
