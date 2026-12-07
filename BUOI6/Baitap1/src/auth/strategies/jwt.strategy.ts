async validate(payload: any) {
  return {
    userId: payload.sub,
    email: payload.email,
    role: payload.role,
    departmentId: payload.departmentId,
    avatarUrl: payload.avatarUrl,
  };
}