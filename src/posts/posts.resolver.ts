import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { PostsService } from './posts.service'
import { CreatePostInput } from './dto/create-post.input'
import { Auth } from '../auth/auth.guard'
import { CurrentUser } from '../users/users.decorator'
import { PostEntity } from './entities/posts.entity'

@Resolver()
export class PostsResolver {
	constructor(private readonly postsService: PostsService) {}

	@Mutation(() => PostEntity)
	@Auth()
	createPost(
		@Args('createPostInput') createPostInput: CreatePostInput,
		@CurrentUser('_id') id: string
	) {
		return this.postsService.create(createPostInput, id)
	}

	@Mutation(() => String)
	@Auth()
	deletePost(@Args('id') postId: string, @CurrentUser('_id') userId: string) {
		return this.postsService.delete(postId, userId)
	}

	@Query(() => PostEntity)
	findPostById(@Args('id') postId: string) {
		return this.postsService.findById(postId)
	}

	@Query(() => [PostEntity])
	findAllPosts(
		@Args('userId', { nullable: true }) userId?: string,
		@Args('skip', { nullable: true }) skip?: number,
		@Args('limit', { nullable: true }) limit?: number
	) {
		return this.postsService.findAll(userId, limit, skip)
	}
}
