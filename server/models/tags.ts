import mongoose from 'mongoose'
import { ITag } from './types/types'
import TagSchema from './schema/tag'

/**
 * @file TagModel.js
 * @description This file creates the Mongoose model for the Tag collection based on the defined TagSchema.
 */

// Create a model for the tags based on TagSchema
/**
 * The Mongoose model for the Tag collection.
 * @type {mongoose.Model<ITag>}
 */
const Tag = mongoose.model<ITag>('Tag', TagSchema)

export default Tag
