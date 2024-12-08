import mongoose, { Schema } from "mongoose";

/**
 * @typedef {Object} User
 * @property {string} username
 * @property {string} email
 * @property {string} password
 * @property {ObjectId[]} questions
 * @property {ObjectId[]} liked_questions
 * @property {ObjectId[]} comments
 */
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
