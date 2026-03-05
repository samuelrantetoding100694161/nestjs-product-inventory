import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RefreshToken, User } from '@prisma/client';

@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createUser(
    email: string,
    name: string,
    password: string,
    roles: string, // saving directly to 'role' field
  ): Promise<Omit<User, 'role'> & { roles: string }> {
    const user = await this.prisma.user.create({
      data: {
        email,
        name,
        password,
        role: roles, // saved directly
      },
    });
  
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      password: user.password,
      roles: user.role, // role from DB becomes roles in return object
    };
  }
  

  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async findByName(name: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { name } });
  }

  async saveRefreshToken(userId: string, token: string, expiresAt: Date): Promise<RefreshToken> {
    // Optional: delete existing tokens for that user
    await this.prisma.refreshToken.deleteMany({
      where: { userId },
    });
  
    // Then create a new token entry
    return this.prisma.refreshToken.create({
      data: {
        userId,
        token,
        expiresAt,
      },
    });
  }
  

  async logout(refreshToken: string) {
    if (!refreshToken) return;

    await this.prisma.refreshToken.deleteMany({
        where: { token: refreshToken },
    });
}
  

  async getAllUsers(): Promise<Omit<User, 'password'>[]> {
    const users = await this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
      orderBy: { id: 'asc' },
    });

    return users;
  }

  async getUsersPaginated(page: number, limit: number, filters?: { email?: string; role?: string }) {
    const skip = (page - 1) * limit;
    const where: any = {};

    if (filters?.email) where.email = { contains: filters.email, mode: 'insensitive' };
    if (filters?.role) where.role = filters.role;

    const users = await this.prisma.user.findMany({
      where,
      skip,
      take: limit,
      orderBy: { id: 'asc' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    const total = await this.prisma.user.count({ where });

    return {
      data: users,
      total,
      page,
      limit,
    };
  }
}
