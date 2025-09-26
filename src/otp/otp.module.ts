import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { OtpService } from './otp.service';
import { OTP } from './entities/otp.entity';

@Module({
  imports: [SequelizeModule.forFeature([OTP])],
  providers: [OtpService],
  exports: [OtpService],
})
export class OtpModule {}