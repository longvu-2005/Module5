import { Args, Int, Query, Resolver } from '@nestjs/graphql';
import { Category } from './models/category.model';

@Resolver(() => Category)
export class CategoryResolver {
  private readonly categories: Category[] = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Books' },
  ];

  @Query(() => [Category])
  getAllCategories(): Category[] {
    return this.categories;
  }

  @Query(() => Category, { nullable: true })
  getCategoryById(@Args('id', { type: () => Int }) id: number): Category | undefined {
    return this.categories.find((item) => item.id === id);
  }
}