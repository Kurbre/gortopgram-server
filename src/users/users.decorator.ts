import {createParamDecorator, ExecutionContext} from '@nestjs/common'
import {UserDocument} from './users.model'
import {GqlExecutionContext} from "@nestjs/graphql";

export const CurrentUser = createParamDecorator(
    (data: keyof Pick<UserDocument, '_id'>, context: ExecutionContext) => {
        const ctx = GqlExecutionContext.create(context)
        const req = ctx.getContext().req
        const user = req.user

        return data ? user[data] : user
    }
)