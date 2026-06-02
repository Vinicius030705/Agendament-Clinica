import { UsersService } from './users.service';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    findAll(status?: string): Promise<import("./user.entity").User[]>;
    approve(id: string): Promise<import("./user.entity").User>;
    reject(id: string): Promise<import("./user.entity").User>;
    remove(id: string): Promise<import("./user.entity").User>;
}
