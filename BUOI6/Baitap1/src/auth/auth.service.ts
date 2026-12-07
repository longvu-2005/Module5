// src/auth/auth.service.ts
async login(user: any) {
  const payload = {
    sub: user.id,
    email: user.email,
    role: user.role,
    departmentId: user.departmentId, // Thêm mới
    avatarUrl: user.avatarUrl,       // Thêm mới
  };

  return {
    access_token: await this.jwtService.signAsync(payload),
  };
}