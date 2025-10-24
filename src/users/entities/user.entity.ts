import { Field, ID, ObjectType } from '@nestjs/graphql'
import { PostEntity } from '../../posts/entities/posts.entity'

@ObjectType()
export class UserEntity {
	@Field(() => ID)
	_id: number

	@Field(() => String)
	email: number

	@Field(() => String)
	phoneNumber: string

	@Field(() => String)
	login: string

	@Field(() => String)
	username: string

	@Field(() => Number, { nullable: true })
	age: number | null

	@Field(() => [PostEntity])
	posts: PostEntity[]
}
