import mongoose from 'mongoose'

const TagSchema = new mongoose.Schema(
    { 
      name: { type: String }
    },
    { collection: 'Tag' }
)

export default TagSchema