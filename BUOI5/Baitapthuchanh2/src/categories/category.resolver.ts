import { Query, Resolver } from '@nestjs/graphql';
import { Category } from './models/category.model';

@Resolver(() => Category)
export class CategoryResolver {
  protected readonly categories: Category[] = [
    { id: 1, name: 'Electronics' },
  ];

  @Query(() => [Category], { name: 'getAllCategories' })
  getAllCategories(): Category[] {
    return this.categories;
  }
}