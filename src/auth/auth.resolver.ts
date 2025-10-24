import { Args, Context, Mutation, Resolver } from '@nestjs/graphql'
import { AuthService } from './auth.service'
import { UserEntity } from '../users/entities/user.entity'
import { CreateUserInput } from '../users/dto/create-user.input'
import { LoginInput } from './dto/login.input'

@Resolver()
export class AuthResolver {
	constructor(private readonly authService: AuthService) {}

	@Mutation(() => UserEntity)
	register(
		@Args('createUserInput') createUserInput: CreateUserInput,
		@Context() context: any
	) {
		return this.authService.register(createUserInput, context.req)
	}

	@Mutation(() => UserEntity)
	login(@Args('loginInput') loginInput: LoginInput, @Context() context: any) {
		return this.authService.login(loginInput, context.req)
	}

	@Mutation(() => String)
	logout(@Context() context: any) {
		return this.authService.logout(context.req, context.res)
	}
}
