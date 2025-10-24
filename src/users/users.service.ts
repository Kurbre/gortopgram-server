import {
	BadRequestException,
	Injectable,
	NotFoundException
} from '@nestjs/common'
import { CreateUserInput } from './dto/create-user.input'
import { UpdateUserInput } from './dto/update-user.input'
import { Model } from 'mongoose'
import { User, UserDocument } from './users.model'
import { InjectModel } from '@nestjs/mongoose'
import { hash } from 'argon2'
import { type mongoId } from '../utils/types/mongo-id'

@Injectable()
export class UsersService {
	constructor(
		@InjectModel(User.name) private readonly usersModel: Model<UserDocument>
	) {}

	async create(createUserInput: CreateUserInput): Promise<UserDocument> {
		const phoneNumber = this.clearPhoneNumber(createUserInput.phoneNumber)

		const isThereUser = await this.usersModel
			.findOne({
				$or: [
					{
						login: createUserInput.login,
						email: createUserInput.email,
						phoneNumber
					}
				]
			})
			.exec()
		if (isThereUser)
			throw new BadRequestException('Пользователь уже существует.')

		return this.usersModel.create({
			...createUserInput,
			phoneNumber,
			password: await hash(createUserInput.password)
		})
	}

	async findOne(filter: string): Promise<UserDocument> {
		const user = await this.usersModel
			.findOne({
				$or: [
					{ login: { $regex: `^${filter}$`, $options: 'i' } },
					{
						email: {
							$regex: `^${filter}$`,
							$options: 'i'
						}
					},
					{ phoneNumber: filter }
				]
			})
			.exec()
		if (!user) throw new NotFoundException('Пользователь не найден.')

		return user
	}

	async findById(id: mongoId): Promise<UserDocument> {
		const user = await this.usersModel.findById(id).populate('posts').exec()
		if (!user) throw new NotFoundException('Пользователь не найден.')

		return user
	}

	async findOneAndSelectPassword(filter: string): Promise<
		UserDocument & {
			password: string
		}
	> {
		const user = await this.usersModel
			.findOne({
				$or: [
					{ login: { $regex: `^${filter}$`, $options: 'i' } },
					{ email: { $regex: `^${filter}$`, $options: 'i' } },
					{ phoneNumber: this.clearPhoneNumber(filter) }
				]
			})
			.select('+password')
			.exec()
		if (!user) throw new NotFoundException('Пользователь не найден.')

		return user
	}

	findAll() {
		return `This action returns all users`
	}

	update(id: number, updateUserInput: UpdateUserInput) {
		return `This action updates a #${id} user`
	}

	remove(id: number) {
		return `This action removes a #${id} user`
	}

	private clearPhoneNumber(phoneNumber: string): string {
		const array = phoneNumber.split('')
		const temp: number[] = []

		for (let i = 0; i < array.length; i++) {
			if (/\d/.test(array[i])) temp.push(Number(array[i]))
		}

		return temp.join('')
	}
}
