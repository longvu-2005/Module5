import * as DataLoader from 'dataloader';
import { Injectable } from '@nestjs/common';

export interface Author {
  id: number;
  name: string;
}

@Injectable()
export class AuthorLoader {
  createLoader(): DataLoader<number, Author> {
    return new DataLoader<number, Author>(async (authorIds: readonly number[]) => {
      const uniqueIds = Array.from(new Set(authorIds));

      // Gom thành 1 câu truy vấn duy nhất lấy toàn bộ author theo danh sách ID
      console.log('[SQL LOG] SELECT * FROM authors WHERE id IN (...)', uniqueIds);

      const authorsFromDb: Author[] = uniqueIds.map((id) => ({
        id,
        name: `Author ${id}`,
      }));

      const authorMap = new Map<number, Author>(
        authorsFromDb.map((author) => [author.id, author]),
      );

      return authorIds.map(
        (id) => authorMap.get(id) ?? new Error(`Không tìm thấy author id=${id}`),
      );
    });
  }
}