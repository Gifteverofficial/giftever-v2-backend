import {
  Injectable,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import { PrismaService } from '../prisma/prisma.service';

import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

import { PasswordUtil } from '../common/utils/password.util';

import {
  InvalidCredentialsException,
  UserAlreadyExistsException,
} from '../common/exceptions/auth.exceptions';

import { AUTH_CONSTANTS } from './constants/auth.constants';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Generate Access Token
   */
  private async generateAccessToken(user: {
    id: string;
    email: string;
    role: string;
  }): Promise<string> {
    return this.jwtService.signAsync(
      {
        sub: user.id,
        email: user.email,
        role: user.role,
      },
      {
        expiresIn: AUTH_CONSTANTS.ACCESS_TOKEN_EXPIRES_IN,
      },
    );
  }

  /**
   * Generate Refresh Token
   */
  private async generateRefreshToken(
    userId: string,
  ): Promise<string> {
    return this.jwtService.signAsync(
      {
        sub: userId,
      },
      {
        expiresIn:
          AUTH_CONSTANTS.REFRESH_TOKEN_EXPIRES_IN,
      },
    );
  }

  /**
   * Save Refresh Session
   */
  private async saveRefreshSession(
    userId: string,
    refreshToken: string,
  ): Promise<void> {
    const expiresAt = new Date();

    expiresAt.setDate(
      expiresAt.getDate() + 7,
    );

    await this.prisma.refreshSession.create({
      data: {
        userId,
        refreshToken,
        expiresAt,
      },
    });
  }

  /**
   * Validate Login Credentials
   */
  private async validateUser(
    loginDto: LoginDto,
  ) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: loginDto.email,
      },
    });

    if (!user) {
      throw new InvalidCredentialsException();
    }

    const passwordMatched =
      await PasswordUtil.compare(
        loginDto.password,
        user.password,
      );

    if (!passwordMatched) {
      throw new InvalidCredentialsException();
    }

    return user;
  }
    /**
   * Register New User
   */
  async register(registerDto: RegisterDto) {
    const existingUser = await this.prisma.user.findFirst({
      where: {
        OR: [
          {
            email: registerDto.email,
          },
          ...(registerDto.phone
            ? [
                {
                  phone: registerDto.phone,
                },
              ]
            : []),
        ],
      },
    });

    if (existingUser) {
      throw new UserAlreadyExistsException();
    }

    const hashedPassword = await PasswordUtil.hash(
      registerDto.password,
    );

    const user = await this.prisma.user.create({
      data: {
        email: registerDto.email,
        phone: registerDto.phone,
        firstName: registerDto.firstName,
        lastName: registerDto.lastName,
        password: hashedPassword,
      },
    });

    const accessToken =
      await this.generateAccessToken({
        id: user.id,
        email: user.email,
        role: user.role,
      });

    const refreshToken =
      await this.generateRefreshToken(user.id);

    await this.saveRefreshSession(
      user.id,
      refreshToken,
    );

    return {
      success: true,
      message: 'Registration successful.',
      data: {
        user: {
          id: user.id,
          email: user.email,
          phone: user.phone,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          status: user.status,
          isVerified: user.isVerified,
        },
        accessToken,
        refreshToken,
      },
    };
  }
    /**
   * Login User
   */
  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto);

    await this.prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        lastLoginAt: new Date(),
      },
    });

    const accessToken =
      await this.generateAccessToken({
        id: user.id,
        email: user.email,
        role: user.role,
      });

    const refreshToken =
      await this.generateRefreshToken(user.id);

    await this.saveRefreshSession(
      user.id,
      refreshToken,
    );

    return {
      success: true,
      message: 'Login successful.',
      data: {
        user: {
          id: user.id,
          email: user.email,
          phone: user.phone,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          status: user.status,
          isVerified: user.isVerified,
          lastLoginAt: new Date(),
        },
        accessToken,
        refreshToken,
      },
    };
  }

  /**
   * Refresh Access Token
   */
  async refreshToken(refreshToken: string) {
    const session =
      await this.prisma.refreshSession.findUnique({
        where: {
          refreshToken,
        },
        include: {
          user: true,
        },
      });

    if (
      !session ||
      session.revokedAt ||
      session.expiresAt < new Date()
    ) {
      throw new InvalidCredentialsException();
    }

    const accessToken =
      await this.generateAccessToken({
        id: session.user.id,
        email: session.user.email,
        role: session.user.role,
      });

    return {
      success: true,
      message: 'Token refreshed successfully.',
      data: {
        accessToken,
      },
    };
  }

  /**
   * Logout User
   */
  async logout(refreshToken: string) {
    await this.prisma.refreshSession.update({
      where: {
        refreshToken,
      },
      data: {
        revokedAt: new Date(),
      },
    });

    return {
      success: true,
      message: 'Logout successful.',
    };
  }
}