import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Post } from './posts.model'
import { CreatePostInput } from './dto/create-post.input'
import { User } from '../users/users.model'

@Injectable()
export class PostsService {
	constructor(
		@InjectModel(Post.name) private readonly postModel: Model<Post>,
		@InjectModel(User.name) private readonly userModel: Model<User>
	) {}

	async create(dto: CreatePostInput, userId: string) {
		const post = await this.postModel.create({
			...dto,
			user: userId
		})

		await this.userModel.updateOne(
			{ _id: userId },
			{
				$push: {
					posts: post
				}
			}
		)

		return post
	}

	async findById(id: string) {
		const post = await this.postModel.findById(id).populate('user').exec()
		if (!post) throw new NotFoundException('Пост не найден.')

		return post
	}

	async findAll(userId?: string, limit?: number, skip?: number) {
		let options: any = {}

		if (userId) options.user = userId

		const post = await this.postModel
			.find({
				...options
			})
			.skip(skip ?? 0)
			.limit(limit ?? 0)
			.populate('user')
			.exec()
		if (!post) throw new NotFoundException('Пост не найден.')

		return post
	}

	async delete(postId: string, userId: string) {
		await this.findById(postId)

		const post = await this.postModel.deleteOne({
			_id: postId
		})

		await this.userModel.updateOne(
			{ _id: userId },
			{
				$pull: {
					posts: postId
				}
			}
		)

		return 'Пост успешно удалён.'
	}
}
