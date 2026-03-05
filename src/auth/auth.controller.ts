import {
    Body,
    Controller,
    Post,
    Req,
    UseGuards,
    HttpCode,
    HttpStatus,
    Get,
  } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDTO, LoginDTO } from './dto/create-auth-dto';
import { Request } from 'express';
import { AuthGuard } from './auth-guards';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
  
  @ApiTags('Auth') 
  @Controller('auth')
  export class AuthController {
    constructor(private readonly authService: AuthService) {}
  
    @Post('register')
    @ApiOperation({ summary: 'Register a new user' })
    @ApiBody({ type: CreateAuthDTO })
    async register(@Body() dto: CreateAuthDTO) {
      return this.authService.register(dto);
    }
  
    @Post('login')
    @ApiOperation({ summary: 'User login' })
    @ApiBody({ type: LoginDTO })
    @HttpCode(HttpStatus.OK)
    async login(@Body() dto: LoginDTO) {
      
      return this.authService.userValidation(dto);
    }
  
    @Post('refresh')
    @ApiOperation({ summary: 'Refresh access token' })
    @ApiBody({
      schema: {
        type: 'object',
        properties: {
          refreshToken: { type: 'string' },
        },
      },
    })
    @HttpCode(HttpStatus.OK)
    async refresh(@Body('refreshToken') refreshToken: string) {
      return this.authService.refreshToken(refreshToken);
    }
  
    @HttpCode(HttpStatus.OK)
    @Post('logout')
    @ApiOperation({ summary: 'Logout user' })
    @ApiBody({
      schema: {
        type: 'object',
        properties: {
          refreshToken: { type: 'string' },
        },
      },
    })
    @ApiResponse({ status: 200, description: 'Logged out successfully' })
    //@UseGuards(AuthGuard)
    async logout(@Body('refreshToken') refreshToken: string) {
        await this.authService.logout(refreshToken);
        console.log("Logout successful");

        return { message: 'Logged out successfully' };
    }

    @Get('me')
    @UseGuards(AuthGuard)
    @ApiBearerAuth() // Enables token input in Swagger
    @ApiOperation({ summary: 'Get logged-in user info' })
    @ApiResponse({ status: 200, description: 'Returns user data' })
    async getMe(@Req() req) {//for hiding button purpose in the frontend
        const user = req.user; 


        return {
            id: user.id,
            name: user.name,
            email: user.email,
            roles: user.roles,
        };
    }

  }
  