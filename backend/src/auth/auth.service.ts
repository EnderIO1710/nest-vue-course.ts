import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegisterRequest } from './dto/register.dto';
import { hash, verify } from 'argon2';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { JwtPayload } from './interfaces/jwt.interface';
import { LoginRequest } from './dto/login.dto';
import type { Request, Response } from 'express';
import { isDev } from 'src/utils/is-dev.util';

@Injectable()
export class AuthService {
  private readonly JWT_ACCESS_TOKEN_TTL: string;
  private readonly JWT_REFRESH_TOKEN_TTL: string;

  private readonly COOKIE_DOMAIN: string;

  constructor(
    private readonly prismaService: PrismaService,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {
    this.JWT_ACCESS_TOKEN_TTL = configService.getOrThrow<string>('JWT_ACCESS_TOKEN_TTL');
    this.JWT_REFRESH_TOKEN_TTL = configService.getOrThrow<string>('JWT_REFRESH_TOKEN_TTL');
    this.COOKIE_DOMAIN = configService.getOrThrow<string>('COOKIE_DOMAIN');
  }

  async register(res: Response, dto: RegisterRequest) {
    const { username, email, password } = dto;

    const existUser = await this.prismaService.user.findUnique({
      where: {
        email,
      },
    });

    if(existUser) { throw new ConflictException('Пользователь с такой почтой уже существует')};

    const user = await this.prismaService.user.create({
      data: {
        username,
        email,
        password: await hash(password),
      },
    });

    return this.auth(res, user.id, user.username)
  };

  async login(res: Response, dto: LoginRequest) {
    const { email, password } = dto;

    const user = await this.prismaService.user.findUnique({
      where: {
        email,
      },
      select: {
        id: true,
        password: true,
        username: true,
      },
    });

    if(!user) { throw new NotFoundException('Пользователь не найден')}

    const isValidPassword = await verify(user.password, password);

    if(!isValidPassword) { throw new NotFoundException('Пользователь не найден') }

    //  jwt
    return this.auth(res, user.id, user.username)
    
    // return { // Возвращаем данные
    //   user
    // };
  }

  async refresh(req: Request, res: Response) {
    const refreshToken = req.cookies['refreshToken'];

    if(!refreshToken) { throw new UnauthorizedException('Не действительный рефреш токен')};

    const payload: JwtPayload = await this.jwtService.verifyAsync(refreshToken)

    if(payload) {
      const user = await this.prismaService.user.findUnique({
        where: {
          id: payload.id,
        },
        select: {
          id: true,
          username: true,
        },
      });

      if(!user) { throw new NotFoundException('Пользователь не найден')};

      return this.auth(res, user.id, user.username);
    }
  }

  async logout(res: Response) {
    this.setCookie(res, 'refreshToken', new Date(0))
  }

  async validate(id: string) {
    const user = await this.prismaService.user.findUnique({
      where: {
        id,
      },
    });

    if(!user) { throw new NotFoundException('Пользователь не найден')};

    return user
  }

  // todo TTL преобразование, нужно создать утилиту
  private auth(res: Response, id: string, username: string) {
    const {accessToken, refreshToken} = this.generateTokens(id, username);

    this.setCookie(res, refreshToken, new Date(Date.now() + (60*60*24*7)));

    return {accessToken, refreshToken};
  }

  private generateTokens(id: string, username: string) {
    const payload: JwtPayload = { id };
    // const payload = { sub: id, username: username };

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: this.JWT_ACCESS_TOKEN_TTL
    });
    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: this.JWT_REFRESH_TOKEN_TTL
    });
    return {
      accessToken,
      refreshToken,
    };
  };

  private setCookie(res: Response, value: string, expires: Date) {
    res.cookie('refreshToken', value, {
      httpOnly: true,
      domain: this.COOKIE_DOMAIN,
      expires,
      secure: !isDev(this.configService),
      sameSite: isDev(this.configService) ? 'none' : 'lax',
    })
  }
}
