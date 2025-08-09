import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as nodemailer from 'nodemailer';
import * as dotenv from 'dotenv'
import * as bcrypt from 'bcrypt'
dotenv.config()


const storeOtp: Record<string, string> = {};

function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

@Injectable()
export class UsersService {
  constructor(private readonly prisma:PrismaService){}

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

  findAll() {
    return this.prisma.users.findMany();
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
