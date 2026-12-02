import { Scalar, CustomScalar } from '@nestjs/graphql';
import { Kind, ValueNode, GraphQLError } from 'graphql';

function validateEmail(value: unknown): string {
  if (typeof value !== 'string' || !value.includes('@')) {
    throw new GraphQLError('Email không hợp lệ: bắt buộc phải chứa ký tự "@"');
  }
  return value.trim();
}

@Scalar('Email', () => String)
export class EmailScalar implements CustomScalar<string, string> {
  description = 'Kiểu dữ liệu Email yêu cầu có ký tự @';

  // Chuyển giá trị từ server ra response JSON cho client
  serialize(value: unknown): string {
    return validateEmail(value);
  }

  // Nhận giá trị từ biến (GraphQL variables) khi client gửi lên
  parseValue(value: unknown): string {
    return validateEmail(value);
  }

  // Nhận giá trị viết trực tiếp trong câu query/mutation AST (literal)
  parseLiteral(ast: ValueNode): string {
    if (ast.kind !== Kind.STRING) {
      throw new GraphQLError('Email phải là kiểu chuỗi ký tự (String)');
    }
    return validateEmail(ast.value);
  }
}