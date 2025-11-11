import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { FirebaseAuthController } from './firebase-auth.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import { FirebaseAuthGuard } from './firebase.guard';
import { User } from '../users/user.entity';
import { License } from '../licenses/license.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, License]),
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'default-secret-change-me',
      signOptions: { expiresIn: '24h' },
    }),
  ],
  controllers: [AuthController, FirebaseAuthController],
  providers: [AuthService, JwtStrategy, FirebaseAuthGuard],
  exports: [AuthService, FirebaseAuthGuard],
})
export class AuthModule {}
