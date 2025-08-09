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
dotenv.config();
const storeOtp = {};
function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}
let UsersService = class UsersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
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
        const otp = generateOtp();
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
    findAll() {
        return this.prisma.users.findMany();
    }
    findOne(id) {
        return `This action returns a #${id} user`;
    }
    update(id, updateUserDto) {
        return `This action updates a #${id} user`;
    }
    remove(id) {
        return `This action removes a #${id} user`;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map