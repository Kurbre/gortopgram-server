import {CanActivate, ExecutionContext, Injectable, UnauthorizedException, UseGuards} from '@nestjs/common'
import {JwtService} from "@nestjs/jwt";
import {UsersService} from "../users/users.service";
import {GqlExecutionContext} from "@nestjs/graphql";

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(private readonly jwtService: JwtService, private readonly usersService: UsersService) {
    }

    async canActivate(context: ExecutionContext) {
        const ctx = GqlExecutionContext.create(context)
        const req = ctx.getContext().req

        const token = req.session?.token
        if (!token) throw new UnauthorizedException("Вы не авторизованы.")

        try {
            const payload = await this.jwtService.verifyAsync(token)

            req.user = await this.usersService.findById(payload._id)
            
            return true
        } catch (error) {
            throw new UnauthorizedException("Вы не авторизованы.")
        }
    }
}

export const Auth = () => UseGuards(JwtAuthGuard)