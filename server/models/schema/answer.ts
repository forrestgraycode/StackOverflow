import mongoose, { Schema } from 'mongoose'

const AnswerSchema = new mongoose.Schema(
    {
      text: { type: String },
      // ans_by: { type: Schema.Types.ObjectId, ref: 'User' },
      ans_by: { type: String },
      ans_date_time: { type: Date },
      likes: { type: Number, default: 0 }
    },
    { collection: 'Answer' }
)

export default AnswerSchema