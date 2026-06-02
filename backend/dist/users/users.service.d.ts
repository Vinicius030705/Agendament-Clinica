import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class UsersService {
    private usersRepository;
    constructor(usersRepository: Repository<User>);
    findAll(status?: string): Promise<User[]>;
    approve(id: string): Promise<User>;
    reject(id: string): Promise<User>;
    remove(id: string): Promise<User>;
}
