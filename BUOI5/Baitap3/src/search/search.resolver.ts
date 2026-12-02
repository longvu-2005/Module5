import { Args, Query, Resolver } from '@nestjs/graphql';
import { SearchResultUnion } from './models/search-result.union';
import { Post } from './models/post.model';
import { User } from './models/user.model';

@Resolver()
export class SearchResolver {
  @Query(() => [SearchResultUnion])
  search(@Args('keyword', { nullable: true }) keyword?: string): Array<Post | User> {
    const post: Post = {
      id: 'p-1',
      title: keyword ? `Bài viết về ${keyword}` : 'Hướng dẫn NestJS GraphQL',
      content: 'Nội dung chi tiết bài viết...',
    };

    const user: User = {
      id: 'u-1',
      username: 'gia_long',
      email: 'long@example.com',
    };

    const items: Array<Post | User> = [post, user];
    return Math.random() >= 0.5 ? items : [...items].reverse();
  }
}