import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    sendOtp(body: {
        email: string;
    }): Promise<{
        message: string;
    }>;
    verifyOtp(data: any): Promise<{
        message: string;
        error?: undefined;
    } | {
        error: string;
        message?: undefined;
    }>;
    create(createUserDto: CreateUserDto): Promise<void>;
    findAll(): import("generated/prisma").Prisma.PrismaPromise<{
        id: string;
        fullName: string;
        image: string | null;
        email: string;
        isVerified: boolean;
        password: string;
        role: import("generated/prisma").$Enums.UserRole;
        phoneNumber: string | null;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): string;
    update(id: string, updateUserDto: UpdateUserDto): string;
    remove(id: string): string;
}
