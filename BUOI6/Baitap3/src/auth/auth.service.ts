import * as crypto from 'crypto';

// Hàm tạo cặp token mới và lưu refresh token vào DB
async getTokens(user: any) {
  const payload = {
    sub: user.id,
    email: user.email,
    departmentId: user.departmentId,
    avatarUrl: user.avatarUrl,
  };

  // Access token ngắn hạn (15 phút)
  const accessToken = await this.jwtService.signAsync(payload, {
    secret: process.env.JWT_SECRET,
    expiresIn: '15m',
  });

  // Tạo chuỗi ngẫu nhiên an toàn làm Refresh Token
  const refreshToken = crypto.randomBytes(40).toString('hex');
  const hashedRefreshToken = await argon2.hash(refreshToken);

  // Lưu bản hash vào DB
  await this.usersService.updateRefreshToken(user.id, hashedRefreshToken);

  return {
    access_token: accessToken,
    refresh_token: refreshToken,
  };
}

// Hàm xử lý API Refresh Token Rotation
async refreshTokens(userId: number, rt: string) {
  const user = await this.usersService.findById(userId);
  if (!user || !user.hashedRefreshToken) {
    throw new ForbiddenException('Truy cập bị từ chối');
  }

  // So sánh RT gửi lên với bản hash trong DB
  const rtMatches = await argon2.verify(user.hashedRefreshToken, rt);
  if (!rtMatches) {
    // Phát hiện token giả mạo hoặc token cũ bị dùng lại -> Xóa trắng RT trong DB để ép đăng nhập lại
    await this.usersService.updateRefreshToken(user.id, null);
    throw new ForbiddenException('Refresh token không hợp lệ hoặc đã được sử dụng');
  }

  // Rotation: Cấp cặp access_token & refresh_token hoàn toàn mới
  return this.getTokens(user);
}