import mongoose, { Schema } from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    username: { type: String },
    email: { type: String },
    password: { type: String },
    questions: [{ type: Schema.Types.ObjectId, ref: "Question" }],
    liked_questions: [{ type: Schema.Types.ObjectId, ref: "Question" }],
    comments: [{ type: Schema.Types.ObjectId, ref: "Comment" }],
  },
  { collection: "User" }
);

export default UserSchema;
