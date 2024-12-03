import mongoose from 'mongoose'
import { IComment } from './types/types'
import CommentSchema from './schema/comment'

const Comment = mongoose.model<IComment>('Comment', CommentSchema);
console.log(Comment);

export default Comment;