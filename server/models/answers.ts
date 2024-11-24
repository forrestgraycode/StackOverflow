import mongoose from 'mongoose'
import { IAnswer } from './types/types'
import AnswerSchema from './schema/answer'

const Answer = mongoose.model<IAnswer>('Answer', AnswerSchema)

export default Answer