import mongoose from 'mongoose'

/**
 * @file TagSchema.js
 * @description This file defines the Mongoose schema for storing tag documents in the MongoDB collection.
 * The schema includes a single field for the tag name.
 */

// Define Mongoose Schema for tags
/**
 * @typedef {Object} Tag
 * @property {string} name - The name of the tag. This field is required.
 */const TagSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    }
  },
  { collection: 'Tag' }
)

export default TagSchema
