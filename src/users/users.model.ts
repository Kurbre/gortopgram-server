import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import mongoose, { HydratedDocument } from 'mongoose'
import { Post } from '../posts/posts.model'

export type UserDocument = HydratedDocument<User>

@Schema({ timestamps: true })
export class User {
	@Prop({ unique: true, default: null })
	email: string

	@Prop({ unique: true })
	login: string

	@Prop({ select: false })
	password: string

	@Prop({ unique: true, default: null })
	phoneNumber: string

	@Prop()
	username: string

	@Prop({ default: null })
	dateBirthday: string

	@Prop({ default: null })
	avatarPath: string

	@Prop({ default: null })
	sex: 'Male' | 'Female'

	@Prop({ default: '' })
	description: string

	@Prop({ default: false })
	isActiveStatus: boolean

	@Prop({ default: null })
	webSite: string

	@Prop({ default: null })
	country: string

	@Prop({ default: null })
	city: string

	@Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Post' }] })
	posts: Post[]

	// TODO: Posts, Stories, Friends, Notification
}

export const UserSchema = SchemaFactory.createForClass(User)
