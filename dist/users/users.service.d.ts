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
