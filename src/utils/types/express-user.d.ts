import {UserDocument} from '../../users/users.model'

declare global {
    namespace Express {
        interface Request {
            user?: UserDocument
        }
    }
}