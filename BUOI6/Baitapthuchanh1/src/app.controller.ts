import { Controller, Get } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

@Controller()
export class AppController {
  @Get('test-bcrypt')
  async testBcrypt() {
    const plainPassword = 'mypassword';
    const saltRounds = 10;

    // Mã hóa mật khẩu
    const hash = await bcrypt.hash(plainPassword, saltRounds);
    console.log('Generated Hash:', hash);

    // Kiểm tra mật khẩu gốc với hash
    const isMatch = await bcrypt.compare(plainPassword, hash);
    console.log('Is Password Match:', isMatch);

    return { hash, isMatch };
  }
}