import { Module } from '@nestjs/common'
import { UsersService } from './users.service'
import { UsersResolver } from './users.resolver'
import { MongooseModule } from '@nestjs/mongoose'
import { User, UserSchema } from './users.model'
import { AuthModule } from '../auth/auth.module'

@Module({
	providers: [UsersResolver, UsersService],
	imports: [
		AuthModule,
		MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])
	],
	exports: [UsersService]
})
export class UsersModule {}
