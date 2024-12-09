import mongoose from 'mongoose'
import { IUser } from './types/types'
import UserSchema from './schema/user'

/**
 * @file UserModel.js
 * @description This file creates the Mongoose model for the User collection based on the defined UserSchema.
 */

// Create a model for the Users based on UserSchema
/**
 * The Mongoose model for the User collection.
 * @type {mongoose.Model<IUser>}
 */
const User = mongoose.model<IUser>('User', UserSchema)

export default User