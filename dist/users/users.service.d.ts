import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
export declare class UsersService {
    private readonly prisma;
    private jwt;
    constructor(prisma: PrismaService, jwt: JwtService);
    private transporter;
    sendOtp(data: {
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
