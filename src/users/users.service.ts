import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as nodemailer from 'nodemailer';
import * as dotenv from 'dotenv'
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';
import { generateOtp } from 'src/shared/functions';
dotenv.config()


const storeOtp: Record<string, string> = {};



@Injectable()
export class UsersService {
  constructor(private readonly prisma:PrismaService, private jwt: JwtService){}

  private transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.USER,
      pass: process.env.PASS,
    },
  });

  async sendOtp(data: { email: string }): Promise<{ message: string }> {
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
      await this.prisma.users.create({data:{email, fullName:"",image:"",isVerified:false,password:"",role:'USER',phoneNumber:""}})
      return { message: 'OTP sent successfully' };
    } catch (error) {
      throw new Error('Failed to send OTP: ' + error.message);
    }
  }

  async verifyOtp(data:any){
    let {email, otp} = data;    
    if (storeOtp[email] === otp) {
      await this.prisma.users.update({where:{email},data:{isVerified:true}})
      delete storeOtp[email]
    return {message:"Otp verified successfully!"};
    }
    return {error:"Wrong otp!"}; 
  }

  async register(createUserDto: CreateUserDto) {
    const {email, password} = createUserDto
    const isUserExist = await this.prisma.users.findFirst({where:{email}})
    if(!isUserExist){
      throw new BadRequestException("This email has not verified yet")
    }
    const hashedPassword = bcrypt.hashSync(password, 10)
    const newUser = await this.prisma.users.update({where:{email},data:{...createUserDto, password:hashedPassword}})
  }

  async login(data:any){
    const {email, password} = data
    const isExists = await this.prisma.users.findFirst({where:{email}})
    if(!isExists){
      throw new BadRequestException("This email not registered yet!");
    }
    const comparedPass = bcrypt.compareSync(password, isExists.password)
    if(!comparedPass){
      throw new BadRequestException("Wrong password!");
    }

    const accessToken = this.jwt.sign({id:isExists.id, role:isExists.role})
    const refreshToken = this.jwt.sign({id:isExists.id, role:isExists.role})
    return {accessToken, refreshToken}
  }

  async findAll() {
    return await this.prisma.users.findMany();
  }

  async findOne(id: string) {
    const isExists = await this.prisma.users.findFirst({where:{id}})
    if(!isExists){
      throw new BadRequestException("User not found!")
    }
    return isExists;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const isExists = await this.prisma.users.findFirst({where:{id}})
    if(!isExists){
      throw new BadRequestException("User not found!")
    }
    const updatedUser = await this.prisma.users.update({where:{id},data:updateUserDto})
    return updatedUser
  }

  async remove(id: string) {
    const isExists = await this.prisma.users.findFirst({where:{id}})
    if(!isExists){
      throw new BadRequestException("User not found!")
    }
    await this.prisma.users.delete({where:{id}})
    return {message:"User deleted successfully"}
  }
}
