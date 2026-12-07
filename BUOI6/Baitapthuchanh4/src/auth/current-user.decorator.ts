import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    // Nếu truyền tên thuộc tính như @CurrentUser('role') thì trả về thuộc tính đó
    return data ? user?.[data] : user;
  },
);