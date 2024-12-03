import mongoose from 'mongoose'
import { IAnswer } from './types/types'
import AnswerSchema from './schema/answer'

/**
 * @file AnswerModel.js
 * @description This file creates the Mongoose model for the Answer collection based on the defined AnswerSchema.
 */

// Create a model for the answers based on AnswerSchema
/**
 * The Mongoose model for the Answer collection.
 * @type {mongoose.Model<IAnswer>}
 */const Answer = mongoose.model<IAnswer>('Answer', AnswerSchema)
console.log(Answer);
export default Answer
