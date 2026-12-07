import * as argon2 from 'argon2';
import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
  // ... constructor

  // 1. Khi đăng ký (Register)
  async register(dto: RegisterDto) {
    const hashedPassword = await argon2.hash(dto.password);
    // Lưu user với hashedPassword vào DB...
  }

  // 2. Khi kiểm tra đăng nhập (Validate User)
  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Sai thông tin đăng nhập');
    }

    // Tham số 1: Mật khẩu đã mã hóa trong DB | Tham số 2: Mật khẩu người dùng nhập
    const isPasswordValid = await argon2.verify(user.password, pass);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Sai thông tin đăng nhập');
    }

    return user;
  }
}