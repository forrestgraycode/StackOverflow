import mongoose from 'mongoose'
import { IQuestion } from './types/types'
import QuestionSchema from './schema/question'

const Question = mongoose.model<IQuestion>('Question', QuestionSchema)

export default Question