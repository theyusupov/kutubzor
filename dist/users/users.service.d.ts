import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    findOne(id: number): string;
    update(id: number, updateUserDto: UpdateUserDto): string;
    remove(id: number): string;
}
