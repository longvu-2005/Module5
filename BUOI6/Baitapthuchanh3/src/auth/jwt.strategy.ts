import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'secretKey', // Khớp với secret ở Bài 2
    });
  }

  async validate(payload: any) {
    // Giá trị trả về sẽ được gắn vào req.user
    return { userId: payload.sub, role: payload.role };
  }
}