import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { SequelizeModule } from '@nestjs/sequelize';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from '../users/entities/user.entity';
import { OtpModule } from '../otp/otp.module';
import { UsersModule } from '../users/user.module';

@Module({
  imports: [
    SequelizeModule.forFeature([User]),
    JwtModule,
    OtpModule,
    UsersModule,
  ],
  providers: [AuthService],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}