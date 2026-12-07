import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';
import { TokenBlacklistService } from '../token-blacklist.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly blacklistService: TokenBlacklistService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET,
      passReqToCallback: true, // Cho phép truyền object Request vào hàm validate
    });
  }

  async validate(req: Request, payload: any) {
    // Lấy chuỗi token từ header "Bearer <token>"
    const token = ExtractJwt.fromAuthHeaderAsBearerToken()(req);

    if (token && this.blacklistService.isBlacklisted(token)) {
      throw new UnauthorizedException('Token đã bị vô hiệu hóa (Đã đăng xuất)');
    }

    return {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  }
}