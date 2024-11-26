import mongoose, { Schema } from 'mongoose'

const QuestionSchema = new mongoose.Schema(
    {
      title: { type: String },
      text: { type: String },
      // asked_by: { type: Schema.Types.ObjectId, ref: 'User' },
      asked_by: { type: String },
      views: { type: Number, default: 0 },
      likes: { type: Number, default: 0 },
      answers: [
        { type: Schema.Types.ObjectId, ref: 'Answer' }
      ],
      tags: [
        { type: Schema.Types.ObjectId, ref: 'Tag' }
      ],
      comments: [
        { type: Schema.Types.ObjectId, ref: 'Comment'}
      ]
    },
    { collection: 'Question' }
)

export default QuestionSchema