import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { UserEntity } from '../users/user.entity';
import { UserRole } from '../users/user-role.enum';
export declare class AuthService {
    private readonly usersRepo;
    private readonly cfg;
    constructor(usersRepo: Repository<UserEntity>, cfg: ConfigService);
    register(email: string, plainPassword: string): Promise<{
        id: string;
        email: string;
        role: UserRole;
    }>;
    login(email: string, plainPassword: string): Promise<{
        id: string;
        email: string;
        role: UserRole;
    }>;
}
