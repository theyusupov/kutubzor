"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
const bcrypt = require("bcrypt");
const jwt_1 = require("@nestjs/jwt");
const functions_1 = require("../shared/functions");
dotenv.config();
const storeOtp = {};
let UsersService = class UsersService {
    prisma;
    jwt;
    constructor(prisma, jwt) {
        this.prisma = prisma;
        this.jwt = jwt;
    }
    transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.USER,
            pass: process.env.PASS,
        },
    });
    async sendOtp(data) {
        const { email } = data;
        const otp = (0, functions_1.generateOtp)();
        storeOtp[email] = otp;
        setTimeout(() => {
            delete storeOtp[email];
        }, 10 * 60 * 1000);
        const options = {
            from: process.env.USER,
            to: email,
            subject: 'Your OTP Code',
            html: `
      <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
        <h1 style="font-size: 28px; color: #333;">Your OTP Code</h1>
        <p style="font-size: 22px; color: #555;">Use the code below to verify your account:</p>
        <div style="margin: 20px 0; font-size: 36px; font-weight: bold; color: #007BFF;">
          ${otp}
        </div>
        <p style="color: #999; font-size: 14px;">This code will expire in 10 minutes.</p>
      </div>
    `,
        };
        try {
            await this.transporter.sendMail(options);
            await this.prisma.users.create({ data: { email, fullName: "", image: "", isVerified: false, password: "", role: 'USER', phoneNumber: "" } });
            return { message: 'OTP sent successfully' };
        }
        catch (error) {
            throw new Error('Failed to send OTP: ' + error.message);
        }
    }
    async verifyOtp(data) {
        let { email, otp } = data;
        if (storeOtp[email] === otp) {
            await this.prisma.users.update({ where: { email }, data: { isVerified: true } });
            delete storeOtp[email];
            return { message: "Otp verified successfully!" };
        }
        return { error: "Wrong otp!" };
    }
    async register(createUserDto) {
        const { email, password } = createUserDto;
        const isUserExist = await this.prisma.users.findFirst({ where: { email } });
        if (!isUserExist) {
            throw new common_1.BadRequestException("This email has not verified yet");
        }
        const hashedPassword = bcrypt.hashSync(password, 10);
        const newUser = await this.prisma.users.update({ where: { email }, data: { ...createUserDto, password: hashedPassword } });
    }
    async login(data) {
        const { email, password } = data;
        const isExists = await this.prisma.users.findFirst({ where: { email } });
        if (!isExists) {
            throw new common_1.BadRequestException("This email not registered yet!");
        }
        const comparedPass = bcrypt.compareSync(password, isExists.password);
        if (!comparedPass) {
            throw new common_1.BadRequestException("Wrong password!");
        }
        const accessToken = this.jwt.sign({ id: isExists.id, role: isExists.role });
        const refreshToken = this.jwt.sign({ id: isExists.id, role: isExists.role });
        return { accessToken, refreshToken };
    }
    async findAll() {
        return await this.prisma.users.findMany();
    }
    async findOne(id) {
        const isExists = await this.prisma.users.findFirst({ where: { id } });
        if (!isExists) {
            throw new common_1.BadRequestException("User not found!");
        }
        return isExists;
    }
    async update(id, updateUserDto) {
        const isExists = await this.prisma.users.findFirst({ where: { id } });
        if (!isExists) {
            throw new common_1.BadRequestException("User not found!");
        }
        const updatedUser = await this.prisma.users.update({ where: { id }, data: updateUserDto });
        return updatedUser;
    }
    async remove(id) {
        const isExists = await this.prisma.users.findFirst({ where: { id } });
        if (!isExists) {
            throw new common_1.BadRequestException("User not found!");
        }
        await this.prisma.users.delete({ where: { id } });
        return { message: "User deleted successfully" };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, jwt_1.JwtService])
], UsersService);
//# sourceMappingURL=users.service.js.map