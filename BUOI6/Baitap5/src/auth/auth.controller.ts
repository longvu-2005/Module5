@UseGuards(JwtAuthGuard)
@Post('logout')
logout(@Req() req: Request) {
  const authHeader = req.headers['authorization'];
  const token = authHeader?.split(' ')[1];

  if (token) {
    this.blacklistService.addToBlacklist(token);
  }

  return { message: 'Đăng xuất thành công. Token đã bị vô hiệu hóa.' };
}