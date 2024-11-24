import mongoose, { Schema } from 'mongoose'

const UserSchema = new mongoose.Schema(
    {
      username: { type: String },
      email: { type: String},
      password: { type: String },
      questions: [ { type: Schema.Types.ObjectId, ref: 'Question' } ],
      liked_questions: [ { type: Schema.Types.ObjectId, ref: 'Question' } ],
      liked_answers: [ { type: Schema.Types.ObjectId, ref: 'Answer '} ]
    },
    { collection: 'User' }
)

export default UserSchema