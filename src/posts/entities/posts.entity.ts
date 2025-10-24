import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql'
import { PostType as PostEnum } from '../posts.model'
import { UserEntity } from '../../users/entities/user.entity'

registerEnumType(PostEnum, {
	name: 'PostType',
	description: 'Тип поста: текст, картинка или видео'
})

@ObjectType()
export class PostEntity {
	@Field(() => ID)
	id: string

	@Field({ nullable: true })
	text?: string

	@Field({ nullable: true })
	imageUrl?: string

	@Field({ nullable: true })
	videoUrl?: string

	@Field(() => [String], { defaultValue: [] })
	tags: string[]

	@Field(() => UserEntity)
	user: UserEntity

	@Field(() => PostEnum)
	type: PostEnum

	@Field()
	createdAt: Date

	@Field()
	updatedAt: Date
}
