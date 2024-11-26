import mongoose, { Schema } from 'mongoose'

const CommentSchema = new mongoose.Schema(
  {
    text: { type: String },
    // commenter: { type: Schema.Types.ObjectId, ref: 'User' },
    commenter: { type: String },
    posted_date: { type: Date }
  }
)

export default CommentSchema;

