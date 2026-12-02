import { createUnionType } from '@nestjs/graphql';
import { Post } from './post.model';
import { User } from './user.model';

export const SearchResultUnion = createUnionType({
  name: 'SearchResultUnion',
  types: () => [Post, User] as const,
  resolveType(value) {
    if ('title' in value) {
      return Post;
    }
    if ('username' in value) {
      return User;
    }
    return null;
  },
});