import { Global, Module } from '@nestjs/common'
import { AuthService } from './auth.service'
import { AuthResolver } from './auth.resolver'
import { UsersService } from '../users/users.service'
import { MongooseModule } from '@nestjs/mongoose'
import { User, UserSchema } from '../users/users.model'
import { JwtModule } from '@nestjs/jwt'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { jwtConfig } from '../configs/jwt.config'
import { JwtAuthGuard } from './auth.guard'

@Global()
@Module({
	providers: [AuthResolver, AuthService, UsersService, JwtAuthGuard],
	imports: [
		JwtModule.registerAsync({
			imports: [ConfigModule],
			inject: [ConfigService],
			useFactory: jwtConfig
		}),
		MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])
	],
	exports: [JwtModule, JwtAuthGuard, UsersService]
})
export class AuthModule {}
