import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import mongoose, { HydratedDocument } from 'mongoose'
import { User } from '../users/users.model'

export type PostDocument = HydratedDocument<Post>

export enum PostType {
	TEXT = 'text',
	IMAGE = 'image',
	VIDEO = 'video'
}

@Schema({ timestamps: true })
export class Post {
	@Prop({ required: false, default: null })
	text?: string

	@Prop({ required: false, default: null })
	imageUrl?: string

	@Prop({ required: false, default: null })
	videoUrl?: string

	@Prop({ type: [String], default: [] })
	tags: string[]

	@Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
	user: User

	@Prop({ enum: PostType, default: PostType.TEXT })
	type: PostType
}

export const PostSchema = SchemaFactory.createForClass(Post)
