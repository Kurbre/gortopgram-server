import {Module} from '@nestjs/common';
import {UsersService} from './users.service';
import {UsersResolver} from './users.resolver';
import {MongooseModule} from "@nestjs/mongoose";
import {User, UserSchema} from "./users.model";
import {JwtModule} from "@nestjs/jwt";
import {ConfigModule, ConfigService} from "@nestjs/config";
import {jwtConfig} from "../configs/jwt.config";

@Module({
    providers: [UsersResolver, UsersService],
    imports: [
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: jwtConfig,
        }),
        MongooseModule.forFeature([{name: User.name, schema: UserSchema}]),
    ],
    exports: [UsersService],

})
export class UsersModule {
}
