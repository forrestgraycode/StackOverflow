import mongoose, { Schema } from 'mongoose'

const CommentSchema = new mongoose.Schema(
  {
    text: { type: String },
    commenter: { type: Schema.Types.ObjectId, ref: 'User' },
    posted_date: { type: Date }
  }
)

export default CommentSchema;

