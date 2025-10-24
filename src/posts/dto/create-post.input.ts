import { Field, InputType } from '@nestjs/graphql'
import { PostType } from '../posts.model'

@InputType()
export class CreatePostInput {
	@Field({ nullable: true })
	text?: string

	@Field({ nullable: true })
	imageUrl?: string

	@Field({ nullable: true })
	videoUrl?: string

	@Field(() => [String], { defaultValue: [] })
	tags?: string[]

	@Field(() => PostType, { defaultValue: PostType.TEXT })
	type?: PostType
}
