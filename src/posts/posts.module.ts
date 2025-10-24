import { Module } from '@nestjs/common'
import { PostsService } from './posts.service'
import { PostsResolver } from './posts.resolver'
import { MongooseModule } from '@nestjs/mongoose'
import { Post, PostSchema } from './posts.model'
import { AuthModule } from '../auth/auth.module'
import { User, UserSchema } from '../users/users.model'

@Module({
	providers: [PostsResolver, PostsService],
	imports: [
		AuthModule,
		MongooseModule.forFeature([
			{ name: Post.name, schema: PostSchema },
			{ name: User.name, schema: UserSchema }
		])
	]
})
export class PostsModule {}
