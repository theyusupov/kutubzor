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
        fullName: string;
        email: string;
        image: string | null;
        password: string;
        phoneNumber: string | null;
        id: string;
        isVerified: boolean;
        role: import("generated/prisma").$Enums.UserRole;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        fullName: string;
        email: string;
        image: string | null;
        password: string;
        phoneNumber: string | null;
        id: string;
        isVerified: boolean;
        role: import("generated/prisma").$Enums.UserRole;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<{
        fullName: string;
        email: string;
        image: string | null;
        password: string;
        phoneNumber: string | null;
        id: string;
        isVerified: boolean;
        role: import("generated/prisma").$Enums.UserRole;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
