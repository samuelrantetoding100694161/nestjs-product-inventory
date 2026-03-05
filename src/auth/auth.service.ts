import {
    BadRequestException,
    HttpException,
    HttpStatus,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
  import { CreateAuthDTO, LoginDTO } from './dto/create-auth-dto';
  import { JwtService } from '@nestjs/jwt';
  import * as bcrypt from 'bcryptjs';
  import { decryptPassword } from 'src/common/utils/crypto.utils';
  import { Auth } from './entities/auth.entity';
  import { AuthRepository } from './auth.repository'; 
  
  @Injectable()
  export class AuthService {
    constructor(
      private readonly authRepository: AuthRepository,
      private readonly jwtService: JwtService,
    ) {}
  
    async register(register: CreateAuthDTO): Promise<{ message: string; token: Auth }> {
      const { email, name, password, roles } = register;
  
      if (!email || !name || !password || !roles) {
        throw new HttpException('Missing required fields', HttpStatus.BAD_REQUEST);
      }
  
      const existingName = await this.authRepository.findByName(name);
      if (existingName) {
        throw new HttpException('Username already exists', HttpStatus.BAD_REQUEST);
      }
  
      const existingEmail = await this.authRepository.findByEmail(email);
      if (existingEmail) {
        throw new HttpException('Email already registered', HttpStatus.BAD_REQUEST);
      }
  
      const decrypted = decryptPassword(password);
      const hashed = await bcrypt.hash(decrypted, 16);
  
      const user = await this.authRepository.createUser(email, name, hashed, roles);
  
      const tokens = await this.generateJwtToken(user);
  
      await this.authRepository.saveRefreshToken(
        user.id,
        tokens.refreshToken,
        new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day
      );
  
      return {
        message: 'New registration has been added!',
        token: tokens,
      };
    }
  
    async userValidation(validateUser: LoginDTO): Promise<{ message: string; token: Auth }> {
      const { name, password } = validateUser;
  
      const user = await this.authRepository.findByName(name);
      console.log("the name is ",name);
      console.log(user?.name);
      if (!user) {
        throw new UnauthorizedException(`Username ${name} does not exist.`);
      }
  
      const decrypted = decryptPassword(password);
      const valid = await bcrypt.compare(decrypted, user.password);
  
      if (!valid) {
        throw new UnauthorizedException('incorrect password!');
      }
  
      const tokens = await this.generateJwtToken({
        id: user.id,
        name: user.name,
        email: user.email,
        roles: user.role, // using "roles" in payload for consistency
      });
  
      await this.authRepository.saveRefreshToken(
        user.id,
        tokens.refreshToken,
        new Date(Date.now() + 24 * 60 * 60 * 1000),
      );
  
      return {
        message: 'Login successful!',
        token: tokens,
      };
    }
  
    async refreshToken(refreshToken: string): Promise<Auth> {
      let payload;
      try {
        payload = this.jwtService.verify(refreshToken, {
          secret: process.env.JWT_REFRESH_SECRET,
        });
      } catch (e) {
        throw new UnauthorizedException('Invalid or expired refresh token');
      }
  
      const stored = await this.authRepository.findByName(payload.name);
      if (!stored) throw new UnauthorizedException('User not found');
  
      const newAccessToken = await this.jwtService.signAsync(
        {
          id: stored.id,
          email: stored.email,
          name: stored.name,
          roles: stored.role,
        },
        {
          secret: process.env.JWT_SECRET,
          expiresIn: '30m',
        },
      );
  
      return {
        accessToken: newAccessToken,
        refreshToken,
      };
    }
  
    async logout(refresh_token: string): Promise<void> {
      await this.authRepository.logout(refresh_token);
    }
  
    async generateJwtToken(user: {
      id: string;
      name: string;
      email: string;
      roles: string;
    }): Promise<Auth> {
      const payload = {
        id: user.id,
        email: user.email,
        name: user.name,
        roles: user.roles,
      };
  
      const accessToken = await this.jwtService.signAsync(payload, {
        secret: process.env.JWT_SECRET,
        expiresIn: '30m',
      });
  
      const refreshToken = await this.jwtService.signAsync(payload, {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: '1d',
      });
  
      return {
        accessToken,
        refreshToken,
      };
    }

   
  }
  