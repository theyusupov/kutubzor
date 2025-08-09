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
    register(createUserDto: CreateUserDto): Promise<void>;
    login(data: any): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    findAll(): Promise<{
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
    findOne(id: string): Promise<{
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
    }>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<{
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
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
