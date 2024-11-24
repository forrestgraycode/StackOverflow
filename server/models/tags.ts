import mongoose from 'mongoose'
import { ITag } from './types/types'
import TagSchema from './schema/tag'

const Tag = mongoose.model<ITag>('Tag', TagSchema)

export default Tag