import { randomUUID } from 'node:crypto';
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import {
  REDIS_CACHE_ADAPTER,
  type CacheAdapter,
} from '../../shared/cache/interfaces/cache-adapter.interface.js';
import { AppConfigService } from '../../config/config.service.js';
import { type SafeUser } from '../users/users.interface.js';
import { UsersService } from '../users/users.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import {
  type AuthTokens,
  type JwtAccessPayload,
  type JwtRefreshPayload,
} from './interfaces/jwt-payload.interface.js';

const REFRESH_KEY_PREFIX = 'refresh';

export interface AuthResult {
  user: SafeUser;
  tokens: AuthTokens;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: AppConfigService,
    @Inject(REDIS_CACHE_ADAPTER)
    private readonly redisCache: CacheAdapter,
  ) {}

  async register(registerDto: RegisterDto): Promise<AuthResult> {
    const passwordHash = await this.hashPassword(registerDto.password);

    const user = await this.usersService.create({
      firstname: registerDto.firstname,
      lastname: registerDto.lastname ?? null,
      email: registerDto.email,
      passwordHash,
    });

    const tokens = await this.issueTokens(user.id, user.email);
    return { user, tokens };
  }

  async login(loginDto: LoginDto): Promise<AuthResult> {
    const user = await this.usersService.findByEmailWithPassword(
      loginDto.email,
    );
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await this.verifyPassword(
      loginDto.password,
      user.passwordHash,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    await this.usersService.updateLastLogin(user.id);

    const { passwordHash: _passwordHash, ...safeUser } = user;
    const tokens = await this.issueTokens(user.id, user.email);
    return { user: safeUser, tokens };
  }

  async refresh(refreshToken: string): Promise<AuthTokens> {
    const payload = await this.verifyRefreshToken(refreshToken);
    const cacheKey = this.buildRefreshKey(payload.sub, payload.jti);

    const isActive = await this.redisCache.get<boolean>(cacheKey);
    if (!isActive) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    // Rotate refresh token: revoke the old jti before issuing a fresh pair
    await this.redisCache.del(cacheKey);

    const user = await this.usersService.findById(payload.sub);
    return this.issueTokens(user.id, user.email);
  }

  async logout(refreshToken: string): Promise<void> {
    try {
      const payload = await this.verifyRefreshToken(refreshToken);
      await this.redisCache.del(this.buildRefreshKey(payload.sub, payload.jti));
    } catch {
      // Logout is idempotent even if the token is already expired or invalid
    }
  }

  async logoutAll(userId: string): Promise<void> {
    await this.redisCache.delByPattern(`${REFRESH_KEY_PREFIX}:${userId}:*`);
  }

  private async issueTokens(
    userId: string,
    email: string,
  ): Promise<AuthTokens> {
    const jti = randomUUID();
    const { jwt } = this.configService;

    const accessPayload: JwtAccessPayload = {
      sub: userId,
      email,
      type: 'access',
    };

    const refreshPayload: JwtRefreshPayload = {
      sub: userId,
      email,
      jti,
      type: 'refresh',
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(accessPayload, {
        secret: jwt.accessSecret,
        expiresIn: jwt.accessExpiresIn,
      }),
      this.jwtService.signAsync(refreshPayload, {
        secret: jwt.refreshSecret,
        expiresIn: jwt.refreshExpiresIn,
      }),
    ]);

    const refreshTtlSeconds = this.parseDurationToSeconds(
      String(jwt.refreshExpiresIn),
    );
    await this.redisCache.set(
      this.buildRefreshKey(userId, jti),
      true,
      refreshTtlSeconds,
    );

    return { accessToken, refreshToken };
  }

  private async verifyRefreshToken(token: string): Promise<JwtRefreshPayload> {
    try {
      const payload = await this.jwtService.verifyAsync<JwtRefreshPayload>(
        token,
        { secret: this.configService.jwt.refreshSecret },
      );

      if (payload.type !== 'refresh' || !payload.jti || !payload.sub) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      return payload;
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }

  private hashPassword(password: string): Promise<string> {
    return argon2.hash(password, {
      type: argon2.argon2id,
      memoryCost: 19_456, // 19 MiB (OWASP minimum recommendation)
      timeCost: 2,
      parallelism: 1,
    });
  }

  private async verifyPassword(
    password: string,
    storedHash: string,
  ): Promise<boolean> {
    try {
      return await argon2.verify(storedHash, password);
    } catch {
      return false;
    }
  }

  private buildRefreshKey(userId: string, jti: string): string {
    return `${REFRESH_KEY_PREFIX}:${userId}:${jti}`;
  }

  private parseDurationToSeconds(duration: string): number {
    const match = /^(\d+)(s|m|h|d)$/.exec(duration);
    if (!match) {
      return 7 * 24 * 60 * 60;
    }

    const value = Number(match[1]);
    const unit = match[2];
    const multipliers: Record<string, number> = {
      s: 1,
      m: 60,
      h: 3_600,
      d: 86_400,
    };

    return value * multipliers[unit];
  }
}
