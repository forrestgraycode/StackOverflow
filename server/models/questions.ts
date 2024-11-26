import mongoose from 'mongoose'
import { IQuestion } from './types/types'
import QuestionSchema from './schema/question'

/**
 * @file QuestionModel.js
 * @description This file creates the Mongoose model for the Question collection based on the defined QuestionSchema.
 */

// Create a model for the questions based on QuestionSchema
/**
 * The Mongoose model for the Question collection.
 * @type {mongoose.Model<IQuestion>}
 */
const Question = mongoose.model<IQuestion>('Question', QuestionSchema)

export default Question
