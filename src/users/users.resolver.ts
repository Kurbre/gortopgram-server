import {Args, Mutation, Query, Resolver} from '@nestjs/graphql';
import {UsersService} from './users.service';
import {User} from './entities/user.entity';
import {UpdateUserInput} from './dto/update-user.input';
import {CurrentUser} from "./users.decorator";
import {type mongoId} from "../utils/types/mongo-id";
import {Auth} from "../auth/auth.guard";

@Resolver(() => User)
export class UsersResolver {
    constructor(private readonly usersService: UsersService) {
    }

    @Query(() => User)
    @Auth()
    getProfile(@CurrentUser('_id') id: mongoId) {
        return this.usersService.findById(id);
    }

    @Mutation(() => User)
    updateUser(@Args('updateUserInput') updateUserInput: UpdateUserInput) {
        return this.usersService.update(updateUserInput.id, updateUserInput);
    }
}
