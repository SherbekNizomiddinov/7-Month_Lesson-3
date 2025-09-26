import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { OTP } from './entities/otp.entity';
import { User } from '../users/entities/user.entity';
import * as crypto from 'crypto';

@Injectable()
export class OtpService {
  constructor(
    @InjectModel(OTP)
    private otpModel: typeof OTP,
  ) {}

  generateOTP(): string {
    return crypto.randomInt(100000, 999999).toString();
  }

  async createOTP(userId: string): Promise<string> {
    const code = this.generateOTP();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    await this.otpModel.create({
      userId,
      code,
      expiresAt,
    });

    return code;
  }

  async verifyOTP(email: string, code: string): Promise<boolean> {
    const otp = await this.otpModel.findOne({
      include: [{
        model: User,
        where: { email },
        attributes: ['id', 'email']
      }],
      where: { 
        code, 
        isUsed: false,
        expiresAt: { $gt: new Date() }
      },
    });

    if (!otp) {
      return false;
    }

    await otp.update({ isUsed: true });
    await User.update({ isVerified: true }, { where: { id: otp.userId } });

    return true;
  }

  async cleanupExpiredOTPs(): Promise<void> {
    await this.otpModel.destroy({
      where: {
        expiresAt: { $lt: new Date() }
      }
    });
  }
}